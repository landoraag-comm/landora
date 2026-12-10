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
firebase.json     configuração da hospedagem (cache longo para imagens e vídeos)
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
