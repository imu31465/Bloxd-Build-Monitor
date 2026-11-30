export const id = 68;
export const ids = [68];
export const modules = {
  55477: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      startPageTexturePackFeed: () => AC
    });
    var oC = lC(1321),
      aC = lC(46),
      PC = lC(55462);

    function AC(CC, DC) {
      const lC = new PC.e({
        store: aC.h,
        warn: CC,
        oneShot: DC,
        fetchLatest: async CC => {
          const DC = await fetch(`${oC.clientSideServerUrls.texturePackUrl}/${CC}.json`, {
            cache: "reload"
          });
          if (!DC.ok) throw new Error(`fetching texture pack ${CC} answered HTTP ${DC.status}`);
          return await DC.json()
        }
      });
      return (0, PC.i)(lC), lC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);