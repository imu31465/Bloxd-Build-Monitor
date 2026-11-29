export const id = 132;
export const ids = [132];
export const modules = {
  5858: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(1288);
    async function aX(XX) {
      const RX = await fetch(`${fX.clientSideServerUrls.s3Url}/${XX}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RX.status || 403 === RX.status) return null;
      if (!RX.ok) throw new Error(`Failed to download the texture pack (${RX.status})`);
      return await RX.json()
    }
  },
  43052: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      gamePackSource: () => nX
    });
    var fX = CX(5858),
      aX = CX(1649);

    function nX(XX) {
      return {
        packKey: async RX => (await aX.b.getGame(XX, RX, !0)).customTexturePackKey,
        fetchPack: fX.e
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);