import { initEdgeStore } from "@edgestore/server";
import { createEdgeStoreNextHandler } from "@edgestore/server/adapters/next/app";

const es = initEdgeStore.create();

const edgeStoreRouter = es.router({
  publicFiles: es.fileBucket(),
});

const handler = process.env.EDGE_STORE_ACCESS_KEY && process.env.EDGE_STORE_SECRET_KEY
  ? createEdgeStoreNextHandler({ router: edgeStoreRouter })
  : () => Response.json({ error: "File uploads are unavailable." }, { status: 503 });

export { handler as GET, handler as POST };
