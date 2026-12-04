export const id = 74;
export const ids = [74];
export const modules = {
  57524: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startPageTexturePackFeed: () => bs
    });
    var Ps = qs(1480),
      as = qs(36),
      Ys = qs(57517);

    function bs(ss, Ms) {
      const qs = new Ys.c({
        store: as.f,
        warn: ss,
        oneShot: Ms,
        fetchLatest: async ss => {
          const Ms = await fetch(`${Ps.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
            cache: "reload"
          });
          if (!Ms.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${Ms.status}`);
          return await Ms.json()
        }
      });
      return (0, Ys.d)(qs), qs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);