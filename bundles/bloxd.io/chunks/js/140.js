export const id = 140;
export const ids = [140];
export const modules = {
  7266: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1396),
      ns = Gs(1798);
    async function cs(ss, ws) {
      try {
        return await ns.e.getGame(ss, ws, !0)
      } catch (Gs) {
        if ((0, ns.h)(Gs)) throw Gs;
        return console.error("Failed to get game, asking again", Gs), await ns.e.getGame(ss, ws, !0)
      }
    }
    async function Es(ss) {
      const ws = await fetch(`${us.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ws.status || 403 === ws.status) return null;
      if (!ws.ok) throw new Error(`Failed to download the texture pack (${ws.status})`);
      return await ws.json()
    }
  },
  45333: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      gamePackSource: () => ns
    });
    var us = Gs(7266);

    function ns(ss) {
      return {
        packKey: async ws => (await (0, us.e)(ss, ws)).customTexturePackKey,
        fetchPack: us.d
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);