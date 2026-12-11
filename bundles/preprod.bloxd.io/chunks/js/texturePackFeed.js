export const id = 76;
export const ids = [76];
export const modules = {
  54449: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startPageTexturePackFeed: () => Bx
    });
    var Kx = Hx(1404),
      rx = Hx(42),
      vx = Hx(54434);

    function Bx(xx, Ex) {
      const Hx = new vx.e({
        store: rx.h,
        warn: xx,
        oneShot: Ex,
        fetchLatest: async xx => {
          const Ex = await fetch(`${Kx.clientSideServerUrls.texturePackUrl}/${xx}.json`, {
            cache: "reload"
          });
          if (!Ex.ok) throw new Error(`fetching texture pack ${xx} answered HTTP ${Ex.status}`);
          return await Ex.json()
        }
      });
      return (0, vx.i)(Hx), Hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);