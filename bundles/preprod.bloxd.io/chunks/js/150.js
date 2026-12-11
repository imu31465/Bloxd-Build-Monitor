export const id = 150;
export const ids = [150];
export const modules = {
  7379: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(1404),
      rx = Hx(1834);
    async function vx(xx, Ex) {
      try {
        return await rx.d.getGame(xx, Ex, !0)
      } catch (Hx) {
        if ((0, rx.h)(Hx)) throw Hx;
        return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
      }
    }
    async function Bx(xx) {
      const Ex = await fetch(`${Kx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ex.status || 403 === Ex.status) return null;
      if (!Ex.ok) throw new Error(`Failed to download the texture pack (${Ex.status})`);
      return await Ex.json()
    }
  },
  42455: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      gamePackSource: () => rx
    });
    var Kx = Hx(7379);

    function rx(xx) {
      return {
        packKey: async Ex => (await (0, Kx.e)(xx, Ex)).customTexturePackKey,
        fetchPack: Kx.d
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);