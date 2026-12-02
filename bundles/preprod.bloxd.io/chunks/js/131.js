export const id = 131;
export const ids = [131];
export const modules = {
  6433: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => fV
    });
    var tV = PV(1351),
      pV = PV(1786);
    async function fV(VV, XV) {
      try {
        return await pV.e.getGame(VV, XV, !0)
      } catch (PV) {
        if ((0, pV.g)(PV)) throw PV;
        return console.error("Failed to get game, asking again", PV), await pV.e.getGame(VV, XV, !0)
      }
    }
    async function IV(VV) {
      const XV = await fetch(`${tV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === XV.status || 403 === XV.status) return null;
      if (!XV.ok) throw new Error(`Failed to download the texture pack (${XV.status})`);
      return await XV.json()
    }
  },
  44150: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      gamePackSource: () => pV
    });
    var tV = PV(6433);

    function pV(VV) {
      return {
        packKey: async XV => (await (0, tV.d)(VV, XV)).customTexturePackKey,
        fetchPack: tV.c
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);