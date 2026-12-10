export const id = 75;
export const ids = [75];
export const modules = {
  58491: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startPageTexturePackFeed: () => Es
    });
    var us = Gs(1396),
      ns = Gs(41),
      cs = Gs(58482);

    function Es(ss, ws) {
      const Gs = new cs.d({
        store: ns.e,
        warn: ss,
        oneShot: ws,
        fetchLatest: async ss => {
          const ws = await fetch(`${us.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
            cache: "reload"
          });
          if (!ws.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${ws.status}`);
          return await ws.json()
        }
      });
      return (0, cs.e)(Gs), Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);