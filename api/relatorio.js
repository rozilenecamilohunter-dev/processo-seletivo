module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'Método não permitido' }); return; }
  const { to, subject, text } = req.body || {};
  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(200).json({ ok: false, motivo: 'Provedor de e-mail gratuito não configurado: defina RESEND_API_KEY nas variáveis de ambiente da Vercel (plano gratuito do Resend) ou configure SMTP. O relatório está disponível para copiar no painel da recrutadora.' }); return; }
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.EMAIL_FROM || 'Processo seletivo <onboarding@resend.dev>', to: [to || 'rozilenecamilohunter@gmail.com'], subject: subject || 'Processo seletivo — resultado', text: text || '' }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { res.status(200).json({ ok: false, motivo: 'Resend: ' + (j.message || r.status) }); return; }
    res.status(200).json({ ok: true, id: j.id || null });
  } catch (e) { res.status(200).json({ ok: false, motivo: String(e && e.message || e) }); }
};
