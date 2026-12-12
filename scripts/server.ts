import { createServer } from "node:http";
import sirv from "sirv";
export const prefix = "/shadow-slave/";
export function createSiteServer(development = false) {
  const files = sirv("docs", { dev: true });
  const dev = development ? sirv(".dev", { dev: true }) : null;
  return createServer((req, res) => {
    if (!req.url?.startsWith(prefix)) {
      res.writeHead(302, { Location: prefix }).end();
      return;
    }
    req.url = req.url.slice(prefix.length - 1);
    if (dev) dev(req, res, () => files(req, res));
    else files(req, res);
  });
}
