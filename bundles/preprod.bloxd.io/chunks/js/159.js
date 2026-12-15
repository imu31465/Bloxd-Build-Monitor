export const id = 159;
export const ids = [159];
export const modules = {
  7748: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(1455),
      sD = FD(1927);
    async function UD(DD, JD) {
      try {
        return await sD.b.getGame(DD, JD, !0)
      } catch (FD) {
        if ((0, sD.e)(FD)) throw FD;
        return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
      }
    }
    async function xD(DD) {
      const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JD.status || 403 === JD.status) return null;
      if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
      return await JD.json()
    }
  },
  44226: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      gamePackSource: () => sD
    });
    var kD = FD(7748);

    function sD(DD) {
      return {
        packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
        fetchPack: kD.b
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);