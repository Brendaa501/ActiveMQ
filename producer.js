const stompit = require('stompit');
const readline = require('readline');

const connectOptions = {
  host: 'localhost',
  port: 61613
};

stompit.connect(connectOptions, (error, client) => {
  if (error) {
    console.log('Erro de conexão:', error);
    return;
  }

  console.log("Sistema de pedidos iniciado");
  console.log("Digite o status do pedido:");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.on('line', (status) => {

    const pedido = {
      usuario: "Cliente 1",
      status: status
    };

    const frame = client.send({
      destination: '/queue/pedidos'
    });

    frame.write(JSON.stringify(pedido));
    frame.end();

    console.log(" Notificação enviada:", pedido);
  });
});