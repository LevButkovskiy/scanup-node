import { connect } from "node:net";
import Dns2 from "dns2";
import type { DnsRecordType } from "../types/dns-lookup.types";

interface ReadDnsOverTcpOptions {
  host: string;
  port: number;
  domain: string;
  type: DnsRecordType;
  signal: AbortSignal;
}

export async function readDnsOverTcp({
  host,
  port,
  domain,
  type,
  signal,
}: ReadDnsOverTcpOptions): Promise<Dns2.Packet> {
  signal.throwIfAborted();
  const query = new Dns2.Packet();
  query.header.id = Dns2.Packet.uuid();
  query.header.rd = 1;
  query.questions.push(
    new Dns2.Packet.Question(
      domain,
      Dns2.Packet.TYPE[type],
      Dns2.Packet.CLASS.IN,
    ),
  );
  const message = query.toBuffer();
  const length = Buffer.alloc(2);
  length.writeUInt16BE(message.length);

  const socket = connect({ host, port, signal });
  try {
    socket.write(Buffer.concat([length, message]));
    const response = Dns2.Packet.parse(await Dns2.Packet.readStream(socket));
    if (
      response.header.id !== query.header.id ||
      !response.header.qr ||
      response.header.tc
    ) {
      throw new Error("Invalid DNS response over TCP");
    }
    return response;
  } finally {
    socket.destroy();
  }
}
