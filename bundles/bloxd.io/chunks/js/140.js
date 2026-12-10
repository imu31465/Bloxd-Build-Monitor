export const id = 140;
export const ids = [140];
export const modules = {
  7408: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      e: () => VN
    });
    var tN = eN(1448),
      ON = eN(1862);
    async function VN(NN, nN) {
      try {
        return await ON.d.getGame(NN, nN, !0)
      } catch (eN) {
        if ((0, ON.h)(eN)) throw eN;
        return console.error("Failed to get game, asking again", eN), await ON.d.getGame(NN, nN, !0)
      }
    }
    async function uN(NN) {
      const nN = await fetch(`${tN.clientSideServerUrls.s3Url}/${NN}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === nN.status || 403 === nN.status) return null;
      if (!nN.ok) throw new Error(`Failed to download the texture pack (${nN.status})`);
      return await nN.json()
    }
  },
  45617: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      gamePackSource: () => ON
    });
    var tN = eN(7408);

    function ON(NN) {
      return {
        packKey: async nN => (await (0, tN.e)(NN, nN)).customTexturePackKey,
        fetchPack: tN.d
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);