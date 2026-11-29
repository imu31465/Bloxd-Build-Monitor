export const id = 67;
export const ids = [67];
export const modules = {
  55068: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      startPageTexturePackFeed: () => AX
    });
    var fX = CX(1288),
      aX = CX(34),
      nX = CX(55061);

    function AX(XX, RX) {
      const CX = new nX.d({
        store: aX.g,
        warn: XX,
        oneShot: RX,
        fetchLatest: async XX => {
          const RX = await fetch(`${fX.clientSideServerUrls.texturePackUrl}/${XX}.json`, {
            cache: "reload"
          });
          if (!RX.ok) throw new Error(`fetching texture pack ${XX} answered HTTP ${RX.status}`);
          return await RX.json()
        }
      });
      return (0, nX.e)(CX), CX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);