import { createServer } from "node:http";
import sirv from "sirv";
const files = sirv("docs", { dev: true });
const dev =
  process.env.NODE_ENV === "development" ? sirv(".dev", { dev: true }) : null;
const prefix = "/shadow-slave/";
const port = Number(process.env.PORT ?? 4173);
createServer((req, res) => {
  if (!req.url?.startsWith(prefix)) {
    res.writeHead(302, { Location: prefix }).end();
    return;
  }
  req.url = req.url.slice(prefix.length - 1);
  if (dev) dev(req, res, () => files(req, res));
  else files(req, res);
}).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port + prefix),
);
