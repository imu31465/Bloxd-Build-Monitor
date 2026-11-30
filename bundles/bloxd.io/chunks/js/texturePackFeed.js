export const id = 68;
export const ids = [68];
export const modules = {
  55459: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      startPageTexturePackFeed: () => Ks
    });
    var Ts = fs(1272),
      ws = fs(34),
      Ds = fs(55441);

    function Ks(ss, Qs) {
      const fs = new Ds.c({
        store: ws.g,
        warn: ss,
        oneShot: Qs,
        fetchLatest: async ss => {
          const Qs = await fetch(`${Ts.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
            cache: "reload"
          });
          if (!Qs.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${Qs.status}`);
          return await Qs.json()
        }
      });
      return (0, Ds.f)(fs), fs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);