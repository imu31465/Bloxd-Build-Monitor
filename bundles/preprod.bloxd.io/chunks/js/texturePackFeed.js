export const id = 74;
export const ids = [74];
export const modules = {
  57539: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startPageTexturePackFeed: () => Ys
    });
    var fs = xs(1429),
      Bs = xs(31),
      Gs = xs(57524);

    function Ys(ss, ds) {
      const xs = new Gs.c({
        store: Bs.g,
        warn: ss,
        oneShot: ds,
        fetchLatest: async ss => {
          const ds = await fetch(`${fs.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
            cache: "reload"
          });
          if (!ds.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${ds.status}`);
          return await ds.json()
        }
      });
      return (0, Gs.e)(xs), xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);