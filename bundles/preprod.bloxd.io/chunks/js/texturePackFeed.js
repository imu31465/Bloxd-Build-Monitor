export const id = 79;
export const ids = [79];
export const modules = {
  56516: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startPageTexturePackFeed: () => xD
    });
    var kD = FD(1455),
      sD = FD(27),
      UD = FD(56506);

    function xD(DD, JD) {
      const FD = new UD.d({
        store: sD.d,
        warn: DD,
        oneShot: JD,
        fetchLatest: async DD => {
          const JD = await fetch(`${kD.clientSideServerUrls.texturePackUrl}/${DD}.json`, {
            cache: "reload"
          });
          if (!JD.ok) throw new Error(`fetching texture pack ${DD} answered HTTP ${JD.status}`);
          return await JD.json()
        }
      });
      return (0, UD.e)(FD), FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);