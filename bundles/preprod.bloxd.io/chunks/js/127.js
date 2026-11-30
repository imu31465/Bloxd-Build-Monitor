export const id = 127;
export const ids = [127];
export const modules = {
  6143: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(1321);
    async function aC(CC) {
      const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DC.status || 403 === DC.status) return null;
      if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
      return await DC.json()
    }
  },
  43390: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      gamePackSource: () => PC
    });
    var oC = lC(6143),
      aC = lC(1750);

    function PC(CC) {
      return {
        packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
        fetchPack: oC.b
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);