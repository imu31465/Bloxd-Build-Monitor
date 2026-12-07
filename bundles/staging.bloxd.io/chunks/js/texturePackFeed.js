export const id = 75;
export const ids = [75];
export const modules = {
  58060: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startPageTexturePackFeed: () => bx
    });
    var Zx = gx(1444),
      Px = gx(47),
      Ux = gx(58042);

    function bx(xx, px) {
      const gx = new Ux.b({
        store: Px.d,
        warn: xx,
        oneShot: px,
        fetchLatest: async xx => {
          const px = await fetch(`${Zx.clientSideServerUrls.texturePackUrl}/${xx}.json`, {
            cache: "reload"
          });
          if (!px.ok) throw new Error(`fetching texture pack ${xx} answered HTTP ${px.status}`);
          return await px.json()
        }
      });
      return (0, Ux.d)(gx), gx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);