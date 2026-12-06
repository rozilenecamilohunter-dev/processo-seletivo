# Processo seletivo

Teste de seleção em 7 situações (formato Repense), hospedado gratuitamente na Vercel (plano Hobby) com banco no Supabase (plano gratuito).

## Links

- Candidato: index.html
- Painel do recrutador(a): recrutadora.html (código keevo-rh-2026)

## Supabase

1. Crie um projeto gratuito no Supabase.
2. Execute o conteúdo de supabase.sql no SQL Editor.
3. Em Settings > API, copie a Project URL e a chave anon (publishable).
4. Substitua SUPABASE_URL_AQUI e SUPABASE_ANON_AQUI em index.html e em recrutadora.html e faça commit.

A tabela public.attempts guarda nome, início, término, status, pontos, respostas (JSON), última alternativa tentada e o rastreamento do e-mail. As políticas RLS permitem insert/select/update anon para o funcionamento do teste gratuito; para produção, restrinja com Edge Function e service role.

## E-mail do relatório

O relatório em texto puro para rozilenecamilohunter@gmail.com é gerado no Painel do recrutador(a) (copiar ou baixar .txt). O envio automático usa a rota api/relatorio.js na Vercel: defina RESEND_API_KEY (plano gratuito do Resend) nas variáveis de ambiente da Vercel para habilitar o envio; sem essa chave, o status fica como pendente/falhou com o motivo registrado, sem custo.

## Vercel

Importe este repositório em vercel.com (plano Hobby), framework Other, sem build. O arquivo api/relatorio.js é uma função serverless da Vercel.
