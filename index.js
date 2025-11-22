// Minimal Express webhook listener for Loce Zap (Railway-ready)
const express = require('express');
const { LoceZap } = require('loce-zap');

const apiKey = 'lz_3cd3c3e612ac71afd6730cd6113e0158121f303d6557ea27d040c0513e743a39';
const port = process.env.PORT || 3000;

if (!apiKey) {
  console.error('Defina LOCE_ZAP_API_KEY nas variáveis de ambiente.');
  process.exit(1);
}

const zap = new LoceZap({ apiKey });
const app = express();

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Loce Zap webhook tester' });
});

app.post(
  '/webhooks/loce-zap',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    /** @type {Buffer} */
    const rawBody = req.body;

    try {
      const valid = zap.webhooks.verifySignature({
        headers: req.headers,
        rawBody,
      });
      if (!valid) {
        console.warn('Assinatura inválida');
        return res.status(401).json({ error: 'invalid signature' });
      }

      /** @type {import('loce-zap').WebhookEvent} */
      const event = zap.webhooks.parseEvent(rawBody);
      console.log(`Evento: ${event.type}`);

      switch (event.type) {
        case 'SESSION-CONNECTED':
          console.log(event.payload);
          break;
        case 'SESSION-DISCONNECTED':
          console.log(event.payload);
          break;
        case 'MESSAGE-RECEIVED':
          console.log(event.payload);
          break;
        case 'MESSAGE-SENT':
          console.log(event.payload);
          break;
        case 'MESSAGE-DELIVERED':
          console.log(event.payload);
          break;
        case 'MESSAGE-READ':
          console.log(event.payload);
          break;
        case 'MESSAGE-DISCARDED':
          console.log(event.payload);
          break;
        case 'MESSAGE-EDITED':
          console.log(event.payload);
          break;
        case 'MESSAGE-DELETED':
          console.log(event.payload);
          break;
        case 'REACTION-MESSAGE':
          console.log(event.payload);
          break;
        default:
          console.log('Evento não mapeado:', event);
      }

      res.status(200).json({ received: true });
    } catch (error) {
      console.error('Erro ao processar webhook', error);
      res.status(400).json({ error: 'invalid payload' });
    }
  }
);

app.listen(port, () => {
  console.log(`Webhook tester rodando na porta ${port}`);
});
