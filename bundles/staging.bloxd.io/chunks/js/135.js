export const id = 135;
export const ids = [135];
export const modules = {
  6609: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(1437),
      aU = FU(1849);
    async function gU(UU, uU) {
      try {
        return await aU.e.getGame(UU, uU, !0)
      } catch (FU) {
        if ((0, aU.g)(FU)) throw FU;
        return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
      }
    }
    async function pU(UU) {
      const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === uU.status || 403 === uU.status) return null;
      if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
      return await uU.json()
    }
  },
  44686: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      gamePackSource: () => aU
    });
    var tU = FU(6609);

    function aU(UU) {
      return {
        packKey: async uU => (await (0, tU.f)(UU, uU)).customTexturePackKey,
        fetchPack: tU.c
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);