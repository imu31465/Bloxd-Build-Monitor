export const id = 74;
export const ids = [74];
export const modules = {
  57510: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startPageTexturePackFeed: () => eI
    });
    var WI = sI(1475),
      QI = sI(43),
      TI = sI(57499);

    function eI(II, RI) {
      const sI = new TI.e({
        store: QI.i,
        warn: II,
        oneShot: RI,
        fetchLatest: async II => {
          const RI = await fetch(`${WI.clientSideServerUrls.texturePackUrl}/${II}.json`, {
            cache: "reload"
          });
          if (!RI.ok) throw new Error(`fetching texture pack ${II} answered HTTP ${RI.status}`);
          return await RI.json()
        }
      });
      return (0, TI.i)(sI), sI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);