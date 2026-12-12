import { createSiteServer, prefix } from "./server";
const port = Number(process.env.PORT ?? 4173);
createSiteServer(process.env.NODE_ENV === "development").listen(
  port,
  "127.0.0.1",
  () => console.log("http://127.0.0.1:" + port + prefix),
);
