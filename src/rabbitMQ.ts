import amqp from 'amqplib';
const sendToQueue = async (routeKey: string, msg: string) => {
  try {
    const connection = await amqp.connect('amqp://localhost')
    const channel = await connection.createChannel()
    const exchange = "order"
    await channel.assertExchange(exchange, 'direct', { durable: true })
    channel.publish(exchange, routeKey, Buffer.from(msg))
    console.log(`[${routeKey}] Sent: ${msg}`);

    setTimeout(() => {
      connection.close()
      process.exit(0)
    }, 1000);
  } catch (err) {
    console.error('Error:', err);

  }
}
export default sendToQueue