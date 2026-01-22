import amqp, { Channel, ChannelModel } from 'amqplib';
class RabbitMQ {
  connection: ChannelModel | null
  channel: Channel | null
  subscribedQueue: any
  consumerTag: string | null
  constructor() {
    this.channel = null
    this.connection = null
    this.subscribedQueue = new Map()
    this.consumerTag = null
  }
  async connect(): Promise<{ connection: ChannelModel, channel: Channel }> {
    if (this.connection && this.channel) { return { connection: this.connection, channel: this.channel } }
    this.connection = await amqp.connect('amqp://localhost')
    this.channel = await this.connection.createChannel()
    return { connection: this.connection, channel: this.channel }
  }

  async declareOwnExchange(exchangeName: string, type: string = "direct", options: any = {}) {
    try {
      if (!this.channel) throw new Error('Channel is not initialized')
      const exchangeOption = {
        durable: true,
        autoDelete: false,
        ...options
      }
      await this.channel.assertExchange(exchangeName, type, exchangeOption)

      console.log(`declare exchange: ${exchangeName} with type: ${type}`);
    } catch (err) {
      console.log('Error:', err);
    }
  }

  async publish(exchangeName: string, routingKey: string, msg: any, options: any = {}) {
    try {
      if (!this.channel) throw new Error('Channel is not initialized');
      const payload = JSON.stringify({
        data: msg,
        metadata: {
          //source: this.serviceName,
          eventType: routingKey,
          timestamp: new Date().toISOString(),
          eventId: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        }
      });
      const defaultOptions = {
        persistent: true,
        contentType: 'application/json',
        ...options
      }

      const success = this.channel.publish(exchangeName, routingKey, Buffer.from(payload), defaultOptions)

      if (success) {
        console.log(`Message  published to ${exchangeName}::${routingKey}`);
      } else {
        console.log(`Message Failed to  published to ${exchangeName}::${routingKey}`);
      }
      return success

    } catch (err) {
      console.error('Error:', err);

    }
  }
  async subscribe(exchangeName: string, routingKey: string, callback: (data: any, metaData: any) => void, queueOptions: any = {}) {
    try {
      if (!this.channel) throw new Error('Channel is not initialized')
      // create exchange if not exist
      await this.channel.assertExchange(exchangeName, 'direct', { durable: true })
      const queueName = queueOptions.queue || `${exchangeName}_${routingKey}`.replace(/[^A-Za-z0-9._-]/g, '_')
      const defautQueueOptions = {
        durable: true,
        exclusive: false,
        arguments: {
          'x-queue-type': "quorum"
        },
        ...queueOptions
      }
      const q = await this.channel.assertQueue(queueName, defautQueueOptions)
      // bind queue 
      await this.channel.bindQueue(q.queue, exchangeName, routingKey)
      console.log(`Subscribed to ${exchangeName}::${routingKey} on queue: ${q.queue}`);

      // setup consumer 
      const consumerTags = this.channel.consume(q.queue, async (msg) => {
        if (msg === null) {
          console.log('Message is not received');
          return
        }
        try {
          const content = JSON.parse(msg.content.toString());
          console.log(` 📥 Received ${routingKey} from ${content.metadata.source}`);
          await callback(content.data, content.metadata);
          this.channel!.ack(msg)
        } catch (err) {
          console.log('Error:', err);

        }
      }, {
        noAck: false,
        // consumerTag: `${this.serviceName}_${exchangeName}_${routingKey}`
      })
      this.consumerTag = consumerTags.consumerTag
      //store queue info 
      this.subscribedQueue.set(`${exchangeName}_${routingKey}`, {
        queueName: q.queue,
        exchangeName,
        routingKey
      })
      return q.queue
    } catch (err) {
      console.error('Error:', err);
    }
  }
}
const rabbitMQ = new RabbitMQ()
export default rabbitMQ