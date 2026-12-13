import assert from "node:assert/strict";
import { EventEmitter, once } from "node:events";
import { createServer, type Socket } from "node:net";
import { it, type TestContext } from "node:test";
import Dns2 from "dns2";
import { readDnsOverTcp } from "./read-dns-over-tcp";

async function listen(
  t: TestContext,
  onConnect: (socket: Socket) => void,
): Promise<number> {
  const server = createServer(onConnect).listen(0, "127.0.0.1");
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");
  return address.port;
}

it("reads a complete DNS reply over TCP", async (t) => {
  const port = await listen(t, (socket) => {
    void Dns2.Packet.readStream(socket).then((request) => {
      const response = Dns2.Packet.createResponseFromRequest(
        Dns2.Packet.parse(request),
      );
      const message = response.toBuffer();
      const length = Buffer.alloc(2);
      length.writeUInt16BE(message.length);
      socket.end(Buffer.concat([length, message]));
    });
  });

  const response = await readDnsOverTcp({
    host: "127.0.0.1",
    port,
    domain: "example.test",
    type: "A",
    signal: AbortSignal.timeout(1000),
  });
  assert.equal(response.questions[0]?.name, "example.test");
});

it("cancels an open connection and closes the socket at the deadline", async (t) => {
  const controller = new AbortController();
  const events = new EventEmitter();
  const closed = once(events, "closed");
  const port = await listen(t, (socket) => {
    socket.once("close", () => events.emit("closed"));
    socket.resume();
    controller.abort(new Error("Fixture deadline exceeded"));
  });

  await assert.rejects(
    readDnsOverTcp({
      host: "127.0.0.1",
      port,
      domain: "example.test",
      type: "A",
      signal: controller.signal,
    }),
    { name: "AbortError" },
  );
  await closed;
});
