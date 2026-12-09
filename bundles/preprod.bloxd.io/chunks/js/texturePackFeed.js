export const id = 75;
export const ids = [75];
export const modules = {
  58796: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startPageTexturePackFeed: () => bt
    });
    var Lt = ht(1429),
      Rt = ht(39),
      At = ht(58780);

    function bt(tt, pt) {
      const ht = new At.d({
        store: Rt.f,
        warn: tt,
        oneShot: pt,
        fetchLatest: async tt => {
          const pt = await fetch(`${Lt.clientSideServerUrls.texturePackUrl}/${tt}.json`, {
            cache: "reload"
          });
          if (!pt.ok) throw new Error(`fetching texture pack ${tt} answered HTTP ${pt.status}`);
          return await pt.json()
        }
      });
      return (0, At.g)(ht), ht
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);