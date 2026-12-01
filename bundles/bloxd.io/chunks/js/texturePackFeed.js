export const id = 71;
export const ids = [71];
export const modules = {
  55871: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      startPageTexturePackFeed: () => Cr
    });
    var pr = tr(1330),
      sr = tr(50),
      Kr = tr(55867);

    function Cr(rr, Lr) {
      const tr = new Kr.d({
        store: sr.e,
        warn: rr,
        oneShot: Lr,
        fetchLatest: async rr => {
          const Lr = await fetch(`${pr.clientSideServerUrls.texturePackUrl}/${rr}.json`, {
            cache: "reload"
          });
          if (!Lr.ok) throw new Error(`fetching texture pack ${rr} answered HTTP ${Lr.status}`);
          return await Lr.json()
        }
      });
      return (0, Kr.f)(tr), tr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);