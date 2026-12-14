export const id = 150;
export const ids = [150];
export const modules = {
  7447: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(1424),
      yT = NT(1876);
    async function rT(TT, wT) {
      try {
        return await yT.e.getGame(TT, wT, !0)
      } catch (NT) {
        if ((0, yT.h)(NT)) throw NT;
        return console.error("Failed to get game, asking again", NT), await yT.e.getGame(TT, wT, !0)
      }
    }
    async function xT(TT) {
      const wT = await fetch(`${dT.clientSideServerUrls.s3Url}/${TT}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wT.status || 403 === wT.status) return null;
      if (!wT.ok) throw new Error(`Failed to download the texture pack (${wT.status})`);
      return await wT.json()
    }
  },
  42238: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      gamePackSource: () => yT
    });
    var dT = NT(7447);

    function yT(TT) {
      return {
        packKey: async wT => (await (0, dT.g)(TT, wT)).customTexturePackKey,
        fetchPack: dT.d
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);