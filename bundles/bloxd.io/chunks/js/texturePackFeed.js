export const id = 74;
export const ids = [74];
export const modules = {
  57492: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startPageTexturePackFeed: () => Ps
    });
    var ks = ts(1438),
      os = ts(21),
      Es = ts(57483);

    function Ps(ss, Cs) {
      const ts = new Es.b({
        store: os.f,
        warn: ss,
        oneShot: Cs,
        fetchLatest: async ss => {
          const Cs = await fetch(`${ks.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
            cache: "reload"
          });
          if (!Cs.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${Cs.status}`);
          return await Cs.json()
        }
      });
      return (0, Es.e)(ts), ts
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);