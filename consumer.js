const stompit = require('stompit');

const connectOptions = {
  host: 'localhost',
  port: 61613
};

stompit.connect(connectOptions, (error, client) => {
  if (error) {
    console.log('Erro:', error);
    return;
  }

  const headers = {
    destination: '/queue/pedidos',
    ack: 'auto'
  };

  client.subscribe(headers, (error, message) => {
    if (error) {
      console.log('Erro:', error);
      return;
    }

    message.readString('utf-8', (error, body) => {
      if (!error) {
        console.log(" Nova notificação:", body);
      }
    });
  });
  console.log(" Aguardando notificações...");
});