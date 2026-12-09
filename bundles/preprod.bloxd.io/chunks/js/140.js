export const id = 140;
export const ids = [140];
export const modules = {
  7316: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => At
    });
    var Lt = ht(1429),
      Rt = ht(1823);
    async function At(tt, pt) {
      try {
        return await Rt.d.getGame(tt, pt, !0)
      } catch (ht) {
        if ((0, Rt.g)(ht)) throw ht;
        return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
      }
    }
    async function bt(tt) {
      const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pt.status || 403 === pt.status) return null;
      if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
      return await pt.json()
    }
  },
  45709: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      gamePackSource: () => Rt
    });
    var Lt = ht(7316);

    function Rt(tt) {
      return {
        packKey: async pt => (await (0, Lt.f)(tt, pt)).customTexturePackKey,
        fetchPack: Lt.e
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);