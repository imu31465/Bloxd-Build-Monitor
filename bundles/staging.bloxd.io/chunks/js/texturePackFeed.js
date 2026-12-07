export const id = 75;
export const ids = [75];
export const modules = {
  58242: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startPageTexturePackFeed: () => Sb
    });
    var Yb = Qb(1484),
      Vb = Qb(40),
      Hb = Qb(58227);

    function Sb(bb, Lb) {
      const Qb = new Hb.c({
        store: Vb.f,
        warn: bb,
        oneShot: Lb,
        fetchLatest: async bb => {
          const Lb = await fetch(`${Yb.clientSideServerUrls.texturePackUrl}/${bb}.json`, {
            cache: "reload"
          });
          if (!Lb.ok) throw new Error(`fetching texture pack ${bb} answered HTTP ${Lb.status}`);
          return await Lb.json()
        }
      });
      return (0, Hb.d)(Qb), Qb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);