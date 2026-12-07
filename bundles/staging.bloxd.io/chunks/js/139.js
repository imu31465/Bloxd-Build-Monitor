export const id = 139;
export const ids = [139];
export const modules = {
  7037: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux
    });
    var Zx = gx(1444),
      Px = gx(1834);
    async function Ux(xx, px) {
      try {
        return await Px.e.getGame(xx, px, !0)
      } catch (gx) {
        if ((0, Px.h)(gx)) throw gx;
        return console.error("Failed to get game, asking again", gx), await Px.e.getGame(xx, px, !0)
      }
    }
    async function bx(xx) {
      const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === px.status || 403 === px.status) return null;
      if (!px.ok) throw new Error(`Failed to download the texture pack (${px.status})`);
      return await px.json()
    }
  },
  44979: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      gamePackSource: () => Px
    });
    var Zx = gx(7037);

    function Px(xx) {
      return {
        packKey: async px => (await (0, Zx.f)(xx, px)).customTexturePackKey,
        fetchPack: Zx.d
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);