export const id = 135;
export const ids = [135];
export const modules = {
  6785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Gs
    });
    var fs = xs(1429),
      Bs = xs(1831);
    async function Gs(ss, ds) {
      try {
        return await Bs.b.getGame(ss, ds, !0)
      } catch (xs) {
        if ((0, Bs.f)(xs)) throw xs;
        return console.error("Failed to get game, asking again", xs), await Bs.b.getGame(ss, ds, !0)
      }
    }
    async function Ys(ss) {
      const ds = await fetch(`${fs.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ds.status || 403 === ds.status) return null;
      if (!ds.ok) throw new Error(`Failed to download the texture pack (${ds.status})`);
      return await ds.json()
    }
  },
  44637: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      gamePackSource: () => Bs
    });
    var fs = xs(6785);

    function Bs(ss) {
      return {
        packKey: async ds => (await (0, fs.f)(ss, ds)).customTexturePackKey,
        fetchPack: fs.b
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);