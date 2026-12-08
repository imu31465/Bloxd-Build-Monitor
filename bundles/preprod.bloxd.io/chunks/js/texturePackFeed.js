export const id = 75;
export const ids = [75];
export const modules = {
  58653: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startPageTexturePackFeed: () => SP
    });
    var AP = RP(1453),
      fP = RP(36),
      sP = RP(58640);

    function SP(PP, JP) {
      const RP = new sP.c({
        store: fP.g,
        warn: PP,
        oneShot: JP,
        fetchLatest: async PP => {
          const JP = await fetch(`${AP.clientSideServerUrls.texturePackUrl}/${PP}.json`, {
            cache: "reload"
          });
          if (!JP.ok) throw new Error(`fetching texture pack ${PP} answered HTTP ${JP.status}`);
          return await JP.json()
        }
      });
      return (0, sP.d)(RP), RP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);