export const id = 127;
export const ids = [127];
export const modules = {
  6185: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1373);
    async function Kx(xx) {
      const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hx.status || 403 === Hx.status) return null;
      if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
      return await Hx.json()
    }
  },
  43636: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      gamePackSource: () => hx
    });
    var rx = Ox(6185),
      Kx = Ox(1824);

    function hx(xx) {
      return {
        packKey: async Hx => (await Kx.b.getGame(xx, Hx, !0)).customTexturePackKey,
        fetchPack: rx.c
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);