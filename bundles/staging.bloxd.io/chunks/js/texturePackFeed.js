export const id = 75;
export const ids = [75];
export const modules = {
  58851: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startPageTexturePackFeed: () => uN
    });
    var tN = eN(1448),
      ON = eN(40),
      VN = eN(58839);

    function uN(NN, nN) {
      const eN = new VN.c({
        store: ON.e,
        warn: NN,
        oneShot: nN,
        fetchLatest: async NN => {
          const nN = await fetch(`${tN.clientSideServerUrls.texturePackUrl}/${NN}.json`, {
            cache: "reload"
          });
          if (!nN.ok) throw new Error(`fetching texture pack ${NN} answered HTTP ${nN.status}`);
          return await nN.json()
        }
      });
      return (0, VN.d)(eN), eN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);