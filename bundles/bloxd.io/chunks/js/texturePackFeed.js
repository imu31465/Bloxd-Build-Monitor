export const id = 81;
export const ids = [81];
export const modules = {
  57207: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startPageTexturePackFeed: () => EI
    });
    var pI = iI(1574),
      rI = iI(32),
      mI = iI(57193);

    function EI(II, JI) {
      const iI = new mI.b({
        store: rI.d,
        warn: II,
        oneShot: JI,
        fetchLatest: async II => {
          const JI = await fetch(`${pI.clientSideServerUrls.texturePackUrl}/${II}.json`, {
            cache: "reload"
          });
          if (!JI.ok) throw new Error(`fetching texture pack ${II} answered HTTP ${JI.status}`);
          return await JI.json()
        }
      });
      return (0, mI.c)(iI), iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);