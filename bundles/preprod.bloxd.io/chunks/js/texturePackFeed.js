export const id = 81;
export const ids = [81];
export const modules = {
  56066: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startPageTexturePackFeed: () => Ye
    });
    var Me = Ne(1541),
      qe = Ne(37),
      ye = Ne(56060);

    function Ye(ee, Pe) {
      const Ne = new ye.d({
        store: qe.i,
        warn: ee,
        oneShot: Pe,
        fetchLatest: async ee => {
          const Pe = await fetch(`${Me.clientSideServerUrls.texturePackUrl}/${ee}.json`, {
            cache: "reload"
          });
          if (!Pe.ok) throw new Error(`fetching texture pack ${ee} answered HTTP ${Pe.status}`);
          return await Pe.json()
        }
      });
      return (0, ye.h)(Ne), Ne
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);