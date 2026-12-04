export const id = 74;
export const ids = [74];
export const modules = {
  57465: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startPageTexturePackFeed: () => uF
    });
    var KF = IF(1400),
      sF = IF(49),
      AF = IF(57458);

    function uF(FF, cF) {
      const IF = new AF.c({
        store: sF.e,
        warn: FF,
        oneShot: cF,
        fetchLatest: async FF => {
          const cF = await fetch(`${KF.clientSideServerUrls.texturePackUrl}/${FF}.json`, {
            cache: "reload"
          });
          if (!cF.ok) throw new Error(`fetching texture pack ${FF} answered HTTP ${cF.status}`);
          return await cF.json()
        }
      });
      return (0, AF.f)(IF), IF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);