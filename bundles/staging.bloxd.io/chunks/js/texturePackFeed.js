export const id = 81;
export const ids = [81];
export const modules = {
  56779: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startPageTexturePackFeed: () => pU
    });
    var nU = eU(1538),
      FU = eU(32),
      OU = eU(56763);

    function pU(UU, jU) {
      const eU = new OU.b({
        store: FU.d,
        warn: UU,
        oneShot: jU,
        fetchLatest: async UU => {
          const jU = await fetch(`${nU.clientSideServerUrls.texturePackUrl}/${UU}.json`, {
            cache: "reload"
          });
          if (!jU.ok) throw new Error(`fetching texture pack ${UU} answered HTTP ${jU.status}`);
          return await jU.json()
        }
      });
      return (0, OU.c)(eU), eU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);