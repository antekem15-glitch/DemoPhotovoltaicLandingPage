import crypto from 'node:crypto';

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  headers: Record<string, string | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => {
    json: (payload: Record<string, unknown>) => void;
    end: () => void;
  };
}

interface SanitizedLead {
  fullName: string;
  phone: string;
  email: string;
  eircode: string;
  propertyType: string;
  upgradeSystem: string;
  buildEra: string;
  timeline: string;
}

function isAllowedOrigin(origin: string, host: string): boolean {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    if (host && parsed.host === host) return true;
    return (
      parsed.hostname === 'grants.emeraldgrid-energy.ie' ||
      parsed.hostname === 'www.emeraldgrid-energy.ie' ||
      parsed.hostname.endsWith('.vercel.app') ||
      parsed.hostname === 'localhost'
    );
  } catch {
    return false;
  }
}

function sanitizeString(value: unknown, maxLen = 200): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

async function sendAdminAlert(subject: string, details: unknown): Promise<void> {
  const webhookUrl = process.env.ADMIN_ALERT_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `[CRITICAL FUNNEL ALERT] ${subject}\n${JSON.stringify(details, null, 2)}`
      })
    });
  } catch {
    // Prevent cascading failure
  }
}

async function checkPersistentRateLimit(ipHash: string): Promise<boolean> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!redisUrl || !redisToken) return true;

  const key = `rl:lead:${ipHash}`;
  const res = await fetch(`${redisUrl}/incr/${key}`, {
    headers: { Authorization: `Bearer ${redisToken}` }
  });
  const data = (await res.json()) as { result: number };
  if (data.result === 1) {
    await fetch(`${redisUrl}/expire/${key}/600`, {
      headers: { Authorization: `Bearer ${redisToken}` }
    });
  }
  return Number(data.result) <= 5;
}

function calculateLeadScore(lead: SanitizedLead): number {
  let score = 40;
  if (lead.buildEra === 'pre_2011') score += 25;
  if (lead.upgradeSystem === 'full_retrofit' || lead.upgradeSystem === 'solar_battery') score += 20;
  if (lead.timeline === 'asap_1_2m') score += 15;
  if (lead.eircode) score += 10;
  return Math.min(score, 100);
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.query?.event === 'client_error' && req.method === 'POST') {
    await sendAdminAlert('Client Funnel ErrorBoundary Triggered', req.body ?? {});
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method Not Allowed' });
    return;
  }

  try {
    const origin = req.headers.origin ?? '';
    const host = req.headers['x-forwarded-host'] ?? req.headers.host ?? '';
    if (!isAllowedOrigin(origin, host)) {
      res.status(403).json({ ok: false, error: 'Invalid request origin' });
      return;
    }

    const forwarded = req.headers['x-forwarded-for'] ?? 'unknown';
    const clientIp = forwarded.split(',')[0].trim();
    const ipHash = crypto.createHash('sha256').update(clientIp).digest('hex').slice(0, 24);

    const allowedRate = await checkPersistentRateLimit(ipHash);
    if (!allowedRate) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a few minutes.' });
      return;
    }

    const rawBody =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as Record<string, unknown>)
        : ((req.body as Record<string, unknown>) ?? {});

    if (rawBody.websiteUrlHoneypot) {
      res.status(200).json({ ok: true, leadId: 'EG-FILTERED' });
      return;
    }

    const leadInput = (rawBody.lead as Record<string, unknown>) ?? {};
    const consentInput = (rawBody.consent as Record<string, unknown>) ?? {};
    const experimentInput = (rawBody.experiment as Record<string, unknown>) ?? {};

    const lead: SanitizedLead = {
      fullName: sanitizeString(leadInput.fullName, 120),
      phone: sanitizeString(leadInput.phone, 30),
      email: sanitizeString(leadInput.email, 160).toLowerCase(),
      eircode: sanitizeString(leadInput.eircode, 10).toUpperCase(),
      propertyType: sanitizeString(leadInput.propertyType, 40),
      upgradeSystem: sanitizeString(leadInput.upgradeSystem, 40),
      buildEra: sanitizeString(leadInput.buildEra, 40),
      timeline: sanitizeString(leadInput.timeline, 40)
    };

    if (lead.fullName.length < 2 || !lead.phone || !lead.email.includes('@')) {
      res.status(400).json({ ok: false, error: 'Missing or invalid required contact fields.' });
      return;
    }

    if (!consentInput.privacyAcknowledged) {
      res.status(400).json({ ok: false, error: 'Privacy Policy acknowledgement is required.' });
      return;
    }

    const idempotencyKey =
      sanitizeString(req.headers['x-idempotency-key'], 80) || crypto.randomUUID();
    const leadId = `EG-${Date.now().toString(36).toUpperCase()}`;
    const leadScore = calculateLeadScore(lead);

    const record = {
      lead_id: leadId,
      idempotency_key: idempotencyKey,
      lead_score: leadScore,
      is_high_intent: leadScore >= 80,
      full_name: lead.fullName,
      phone: lead.phone,
      email: lead.email,
      eircode: lead.eircode || null,
      property_type: lead.propertyType,
      upgrade_system: lead.upgradeSystem,
      build_era: lead.buildEra,
      timeline: lead.timeline,
      privacy_acknowledged: true,
      marketing_opt_in: Boolean(consentInput.marketingOptIn),
      offer_id: sanitizeString(experimentInput.offerId, 80),
      variant_id: sanitizeString(experimentInput.variantId, 80),
      attribution: rawBody.attribution ?? {},
      crm_sync_status: 'pending',
      created_at: new Date().toISOString()
    };

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const dbRes = await fetch(`${supabaseUrl}/rest/v1/funnel_leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: 'resolution=ignore-duplicates,return=minimal'
        },
        body: JSON.stringify(record)
      });

      if (!dbRes.ok) {
        const dbErrText = await dbRes.text();
        await sendAdminAlert('Supabase Lead Persistence Failed', {
          leadId,
          status: dbRes.status,
          dbErrText
        });
        res.status(502).json({ ok: false, error: 'Temporary database error.' });
        return;
      }
    }

    const crmWebhookUrl = process.env.CRM_MAKE_WEBHOOK_URL;
    if (crmWebhookUrl) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4500);
        const crmRes = await fetch(crmWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: controller.signal
        });
        clearTimeout(timeout);

        if (!crmRes.ok) {
          await sendAdminAlert('CRM Webhook Returned Non-200 (Lead Safely Queued in DB)', {
            leadId,
            status: crmRes.status
          });
        }
      } catch (crmErr) {
        const msg = crmErr instanceof Error ? crmErr.message : 'Unknown CRM error';
        await sendAdminAlert('CRM Webhook Timeout/Error (Lead Safely Queued in DB)', {
          leadId,
          error: msg
        });
      }
    }

    res.status(200).json({
      ok: true,
      leadId,
      leadScore
    });
  } catch (fatalError) {
    const msg = fatalError instanceof Error ? fatalError.message : 'Unknown fatal error';
    await sendAdminAlert('Unhandled Exception in /api/lead-capture', { message: msg });
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
}