import { copy } from "https://deno.land/std@0.224.0/io/copy.ts";

const LISTEN_PORT = 8080;
const TARGET_IP = "192.168.1.50";
const TARGET_PORT = 9000;

const listener = Deno.listen({ port: LISTEN_PORT });

for await (const inboundConn of listener) {
  (async () => {
    try {
      const outboundConn = await Deno.connect({
        hostname: TARGET_IP,
        port: TARGET_PORT,
      });

      await Promise.all([
        copy(inboundConn, outboundConn),
        copy(outboundConn, inboundConn),
      ]);
    } catch {
    } finally {
      try { inboundConn.close(); } catch {}
    }
  })();
}
