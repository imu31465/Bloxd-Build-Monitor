export const id = 68;
export const ids = [68];
export const modules = {
  56027: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      startPageTexturePackFeed: () => cx
    });
    var rx = Ox(1373),
      Kx = Ox(29),
      hx = Ox(56018);

    function cx(xx, Hx) {
      const Ox = new hx.b({
        store: Kx.e,
        warn: xx,
        oneShot: Hx,
        fetchLatest: async xx => {
          const Hx = await fetch(`${rx.clientSideServerUrls.texturePackUrl}/${xx}.json`, {
            cache: "reload"
          });
          if (!Hx.ok) throw new Error(`fetching texture pack ${xx} answered HTTP ${Hx.status}`);
          return await Hx.json()
        }
      });
      return (0, hx.c)(Ox), Ox
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);