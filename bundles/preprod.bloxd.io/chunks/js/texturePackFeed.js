export const id = 76;
export const ids = [76];
export const modules = {
  54268: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startPageTexturePackFeed: () => Zr
    });
    var mr = or(1343),
      xr = or(37),
      Vr = or(54251);

    function Zr(rr, Wr) {
      const or = new Vr.c({
        store: xr.f,
        warn: rr,
        oneShot: Wr,
        fetchLatest: async rr => {
          const Wr = await fetch(`${mr.clientSideServerUrls.texturePackUrl}/${rr}.json`, {
            cache: "reload"
          });
          if (!Wr.ok) throw new Error(`fetching texture pack ${rr} answered HTTP ${Wr.status}`);
          return await Wr.json()
        }
      });
      return (0, Vr.e)(or), or
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);