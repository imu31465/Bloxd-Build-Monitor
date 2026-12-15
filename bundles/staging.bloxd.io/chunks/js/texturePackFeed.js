export const id = 76;
export const ids = [76];
export const modules = {
  55484: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startPageTexturePackFeed: () => nO
    });
    var kO = EO(1363),
      LO = EO(32),
      zO = EO(55471);

    function nO(OO, yO) {
      const EO = new zO.d({
        store: LO.g,
        warn: OO,
        oneShot: yO,
        fetchLatest: async OO => {
          const yO = await fetch(`${kO.clientSideServerUrls.texturePackUrl}/${OO}.json`, {
            cache: "reload"
          });
          if (!yO.ok) throw new Error(`fetching texture pack ${OO} answered HTTP ${yO.status}`);
          return await yO.json()
        }
      });
      return (0, zO.e)(EO), EO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);