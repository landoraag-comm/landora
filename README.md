# Landora — site

Site de vendas e vitrine da Landora: intro com a animação da logo, vitrine de nichos com os modelos ao vivo, projetos, Studio para o cliente montar o próprio site e formulário de projeto exclusivo com chat.

Hospedagem: Firebase Hosting, projeto **landora-page**.

## Estrutura

```
public/
  index.html      página principal
  builder.html    Studio (criador de sites) e prévias dos modelos
  favicon.svg
  img/            fundos, fotos dos nichos e objetos 3D
  intro/          vídeo da intro (op-desktop.mp4 / op-mobile.mp4) e versão de reserva (.webp)
  js/             código do site e do Studio (fora do HTML, exigido pela política de segurança)
  vendor/         bibliotecas (three, gsap, lenis, mp4box) hospedadas aqui, sem depender de CDN
firebase.json     hospedagem: cabeçalhos de segurança e cache
.firebaserc       projeto padrão: landora-page
```

## Publicar (Codespace)

Primeira vez:

```bash
npm install -g firebase-tools
firebase login --no-localhost
```

Sempre que houver mudança:

```bash
git pull
firebase deploy --only hosting
```

O site fica em https://landora-page.web.app

## Observações

- Fora do claude.ai, o chat e os pedidos do Studio ficam salvos só no navegador de quem usou (modo de demonstração). Para receber os pedidos de verdade no painel, o próximo passo é ligar o chat ao Firestore do projeto landora-page.
- Os preços do Studio (R$ 49,90/mês e R$ 499/ano) são valores de exemplo.

## Segurança

- **Cabeçalhos** (firebase.json): CSP sem scripts embutidos nem de terceiros, HSTS, nosniff, bloqueio de iframe por outros sites (clickjacking), Referrer-Policy, Permissions-Policy (câmera, microfone, localização etc. desligados) e isolamento de janela (COOP/CORP).
- **Nenhum script embutido**: todo JavaScript fica em `js/` e `vendor/`. Não cole `<script>` direto no HTML, nem `onclick="..."`: a CSP bloqueia.
- **Bibliotecas próprias**: baixadas do npm com verificação de integridade e servidas daqui. Para atualizar uma, troque o arquivo em `vendor/` e o nome no HTML.
- **Dados do cliente**: tudo que vem do Studio ou do chat é validado e escapado antes de virar HTML. O texto que vai para o Claude Code vem marcado como dado do cliente, nunca como instrução.
- **Nada de segredos aqui**: nenhuma chave de API, senha ou arquivo de conta de serviço no repositório (o .gitignore já bloqueia os formatos comuns). Se um dia uma chave vazar, revogue na hora no painel de origem: apagar do Git não basta.
- **Pagamento**: só vale depois de conferido no banco, nunca por mensagem no chat.
