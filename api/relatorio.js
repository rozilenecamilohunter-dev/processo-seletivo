function escHtml(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function textToEmailHtml(text) {
  var lines = String(text || '').split(/\r?\n/);
  var first = lines[0] || 'PROCESSO SELETIVO \u2014 RELAT\u00d3RIO DO CANDIDATO';
  var out = [];
  out.push('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>');
  out.push('<body style="margin:0;padding:0;background-color:#F7F5F0;">');
  out.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F7F5F0;"><tr><td align="center" style="padding:24px 12px;">');
  out.push('<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:640px;max-width:100%;background-color:#ffffff;border-radius:12px;border:1px solid #D7E2DF;">');
  out.push('<tr><td bgcolor="#0F766E" style="background-color:#0F766E;padding:28px 32px;"><div style="font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:1.35;color:#ffffff;font-weight:bold;">' + escHtml(first) + '</div></td></tr>');
  out.push('<tr><td bgcolor="#D97706" height="6" style="background-color:#D97706;font-size:6px;line-height:6px;">&nbsp;</td></tr>');
  out.push('<tr><td style="padding:24px 32px;font-family:Arial,Helvetica,sans-serif;color:#1F2937;font-size:15px;line-height:1.6;">');
  var inStar = false, inSituations = false, compTableOpen = false, situationOpen = false;
  function closeComp() { if (compTableOpen) { out.push('</table>'); compTableOpen = false; } }
  function closeSituation() { if (situationOpen) { out.push('</td></tr></table>'); situationOpen = false; } }
  for (var idx = 1; idx < lines.length; idx++) {
    var line = lines[idx];
    if (line === '') { out.push('<div style="height:10px;font-size:10px;line-height:10px;">&nbsp;</div>'); continue; }
    if (line.indexOf('PERGUNTAS SUGERIDAS PARA A ENTREVISTA') === 0) {
      closeComp(); closeSituation(); inStar = true;
      out.push('<div style="border-top:3px solid #D97706;margin:28px 0 16px 0;padding-top:18px;font-size:18px;line-height:1.35;font-weight:bold;color:#0F766E;">' + escHtml(line) + '</div>'); continue;
    }
    if (line.indexOf('RELAT\u00d3RIO DE COMPATIBILIDADE:') === 0) {
      closeComp(); closeSituation();
      out.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0;"><tr><td bgcolor="#ECFDF5" style="background-color:#ECFDF5;border:1px solid #0F766E;border-radius:10px;padding:18px 20px;"><div style="font-size:13px;letter-spacing:1px;color:#0F766E;font-weight:bold;">RELAT\u00d3RIO DE COMPATIBILIDADE</div><div style="font-size:28px;line-height:1.3;font-weight:bold;color:#0F766E;padding-top:4px;">' + escHtml(line.replace('RELAT\u00d3RIO DE COMPATIBILIDADE:', '').trim()) + '</div></td></tr></table>'); continue;
    }
    if (line.indexOf('\u2014 Situa\u00e7\u00e3o ') === 0) {
      closeComp(); closeSituation(); inSituations = true; situationOpen = true;
      out.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0;border:1px solid #D7E2DF;border-radius:10px;"><tr><td style="padding:16px 18px;"><div style="font-size:16px;line-height:1.4;font-weight:bold;color:#0F766E;border-left:4px solid #D97706;padding-left:10px;">' + escHtml(line) + '</div>'); continue;
    }
    if (!inStar && !inSituations && line.indexOf('- ') === 0) {
      if (!compTableOpen) { out.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0;">'); compTableOpen = true; }
      var bodyLine = line.slice(2); var colon = bodyLine.indexOf(': ');
      var skill = colon > -1 ? bodyLine.slice(0, colon) : bodyLine; var rest = colon > -1 ? bodyLine.slice(colon + 2) : '';
      out.push('<tr><td style="padding:10px 12px;border-bottom:1px solid #E5E7EB;border-left:4px solid #D97706;"><div style="font-weight:bold;color:#111827;">' + escHtml(skill) + '</div><div style="color:#374151;">' + escHtml(rest) + '</div></td></tr>'); continue;
    }
    closeComp();
    if (inStar && /^\d+\. /.test(line)) { out.push('<div style="font-weight:bold;color:#0F766E;margin-top:14px;">' + escHtml(line) + '</div>'); continue; }
    if (inStar && (line.indexOf('Situa\u00e7\u00e3o: ') === 0 || line.indexOf('Tarefa: ') === 0 || line.indexOf('A\u00e7\u00e3o: ') === 0 || line.indexOf('Resultado: ') === 0)) {
      var p = line.indexOf(': '); out.push('<div style="margin-left:12px;"><span style="font-weight:bold;color:#D97706;">' + escHtml(line.slice(0, p + 1)) + '</span> ' + escHtml(line.slice(p + 2)) + '</div>'); continue;
    }
    if (inStar && line.length < 80 && line.slice(-1) === ':') { out.push('<div style="font-weight:bold;color:#111827;margin-top:16px;">' + escHtml(line) + '</div>'); continue; }
    if (line.indexOf('Resultado: ACERTOU') === 0) { out.push('<div style="margin-top:8px;"><span style="background-color:#0F766E;color:#ffffff;font-weight:bold;padding:4px 10px;border-radius:999px;">' + escHtml(line) + '</span></div>'); continue; }
    if (line.indexOf('Resultado: N\u00c3O ACERTOU') === 0) { out.push('<div style="margin-top:8px;border-left:4px solid #D97706;padding:6px 10px;background-color:#FFFBEB;color:#374151;">' + escHtml(line) + '</div>'); continue; }
    if (line.indexOf('Por que a melhor resposta \u00e9 a ') === 0) {
      var q = line.indexOf(': '); out.push('<div style="margin-top:10px;background-color:#FFFBEB;border-left:4px solid #D97706;padding:10px 12px;color:#374151;"><span style="font-weight:bold;color:#92400E;">' + escHtml(line.slice(0, q + 2)) + '</span>' + escHtml(line.slice(q + 2)) + '</div>'); continue;
    }
    if (line.indexOf('Candidato(a): ') === 0 || line.indexOf('In\u00edcio: ') === 0 || line.indexOf('T\u00e9rmino: ') === 0 || line.indexOf('Status: ') === 0 || line.indexOf('Desafios resolvidos: ') === 0 || line.indexOf('Pontos finais do jogo: ') === 0) {
      var pp = line.indexOf(': '); out.push('<div style="margin:4px 0;"><span style="font-weight:bold;color:#0F766E;">' + escHtml(line.slice(0, pp + 1)) + '</span> ' + escHtml(line.slice(pp + 2)) + '</div>'); continue;
    }
    out.push('<div style="margin:6px 0;">' + escHtml(line) + '</div>');
  }
  closeComp(); closeSituation();
  out.push('</td></tr>');
  out.push('<tr><td bgcolor="#0F766E" height="18" style="background-color:#0F766E;font-size:18px;line-height:18px;">&nbsp;</td></tr>');
  out.push('</table></td></tr></table></body></html>');
  return out.join('');
}
module.exports = async (req, res) => {
  if (req.method === 'GET' && req.query && req.query.preview) {
    var amostra = ['PROCESSO SELETIVO \u2014 RELAT\u00d3RIO DO CANDIDATO', 'Candidato(a): Candidata de teste', 'In\u00edcio: 06/12/2026, 15:30', 'T\u00e9rmino: 06/12/2026, 15:32', 'Status: CONCLU\u00cdDO', 'Desafios resolvidos: 7 de 8', 'Pontos finais do jogo: 1730 (o candidato come\u00e7ou com 1.000)', 'RELAT\u00d3RIO DE COMPATIBILIDADE: 82% (Forte)', 'Perfil compat\u00edvel com a vaga.', '- Trabalho em equipe: 96 (Forte) \u2014 Acertou de 1\u00aa, sem pistas. Exemplo de explica\u00e7\u00e3o da compet\u00eancia.', '- Intelig\u00eancia emocional: 40 (A desenvolver) \u2014 N\u00e3o acertou de primeira. Exemplo de explica\u00e7\u00e3o da compet\u00eancia.', '', 'PERGUNTAS SUGERIDAS PARA A ENTREVISTA \u2014 M\u00c9TODO STAR (pontos a desenvolver ou que o candidato n\u00e3o acertou de primeira):', 'Pe\u00e7a um exemplo real do passado do candidato. Se a resposta ficar gen\u00e9rica, aprofunde com as perguntas de Situa\u00e7\u00e3o, Tarefa, A\u00e7\u00e3o e Resultado.', 'Intelig\u00eancia emocional:', '1. Conte uma situa\u00e7\u00e3o em que voc\u00ea precisou lidar com uma emo\u00e7\u00e3o forte no trabalho.', 'Situa\u00e7\u00e3o: Exemplo de situa\u00e7\u00e3o.', 'Tarefa: Exemplo de tarefa.', 'A\u00e7\u00e3o: Exemplo de a\u00e7\u00e3o.', 'Resultado: Exemplo de resultado.', '', '\u2014 Situa\u00e7\u00e3o 1: Exemplo de t\u00edtulo (Trabalho em equipe)', 'Linha de jogo: investimento 100, tentativas 1, pistas 0, tempo 30s', 'Resposta do candidato: C) Exemplo de resposta', 'Resultado: ACERTOU', 'Por que a melhor resposta \u00e9 a C: Exemplo de explica\u00e7\u00e3o.', '', '\u2014 Situa\u00e7\u00e3o 2: Outro exemplo de t\u00edtulo (Intelig\u00eancia emocional)', 'Linha de jogo: investimento 200, tentativas 2, pistas 1, tempo 45s', 'Resposta do candidato: A) Exemplo de resposta', 'Resultado: N\u00c3O ACERTOU \u2014 a melhor resposta era a B: Exemplo de resposta correta', 'Por que a melhor resposta \u00e9 a B: Exemplo de explica\u00e7\u00e3o.'].join('\n');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(textToEmailHtml(amostra));
    return;
  }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'M\u00e9todo n\u00e3o permitido' }); return; }
  const { to, subject, text, html } = req.body || {};
  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(200).json({ ok: false, motivo: 'Provedor de e-mail gratuito n\u00e3o configurado: defina RESEND_API_KEY nas vari\u00e1veis de ambiente da Vercel (plano gratuito do Resend) ou configure SMTP. O relat\u00f3rio est\u00e1 dispon\u00edvel para copiar no painel da recrutadora.' }); return; }
  try {
    const emailHtml = (typeof html === 'string' && html) ? html : textToEmailHtml(text || '');
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.EMAIL_FROM || 'Processo seletivo <onboarding@resend.dev>', to: [to || 'rozilenecamilohunter@gmail.com'], subject: subject || 'Processo seletivo \u2014 resultado', text: text || '', html: emailHtml }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { res.status(200).json({ ok: false, motivo: 'Resend: ' + (j.message || r.status) }); return; }
    res.status(200).json({ ok: true, id: j.id || null });
  } catch (e) { res.status(200).json({ ok: false, motivo: String(e && e.message || e) }); }
};
