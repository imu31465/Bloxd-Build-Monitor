export const id = 74;
export const ids = [74];
export const modules = {
  57698: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startPageTexturePackFeed: () => pU
    });
    var tU = FU(1437),
      aU = FU(34),
      gU = FU(57689);

    function pU(UU, uU) {
      const FU = new gU.b({
        store: aU.e,
        warn: UU,
        oneShot: uU,
        fetchLatest: async UU => {
          const uU = await fetch(`${tU.clientSideServerUrls.texturePackUrl}/${UU}.json`, {
            cache: "reload"
          });
          if (!uU.ok) throw new Error(`fetching texture pack ${UU} answered HTTP ${uU.status}`);
          return await uU.json()
        }
      });
      return (0, gU.e)(FU), FU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);