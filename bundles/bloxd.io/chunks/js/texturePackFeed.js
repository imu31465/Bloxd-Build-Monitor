export const id = 67;
export const ids = [67];
export const modules = {
  55306: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      startPageTexturePackFeed: () => WJ
    });
    var eJ = cJ(1215),
      sJ = cJ(31),
      nJ = cJ(55299);

    function WJ(JJ, ZJ) {
      const cJ = new nJ.e({
        store: sJ.h,
        warn: JJ,
        oneShot: ZJ,
        fetchLatest: async JJ => {
          const ZJ = await fetch(`${eJ.clientSideServerUrls.texturePackUrl}/${JJ}.json`, {
            cache: "reload"
          });
          if (!ZJ.ok) throw new Error(`fetching texture pack ${JJ} answered HTTP ${ZJ.status}`);
          return await ZJ.json()
        }
      });
      return (0, nJ.f)(cJ), cJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);