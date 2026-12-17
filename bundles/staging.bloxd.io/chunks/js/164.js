export const id = 164;
export const ids = [164];
export const modules = {
  8198: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => OU
    });
    var nU = eU(1538),
      FU = eU(2020);
    async function OU(UU, jU) {
      try {
        return await FU.e.getGame(UU, jU, !0)
      } catch (eU) {
        if ((0, FU.f)(eU)) throw eU;
        return console.error("Failed to get game, asking again", eU), await FU.e.getGame(UU, jU, !0)
      }
    }
    async function pU(UU) {
      const jU = await fetch(`${nU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jU.status || 403 === jU.status) return null;
      if (!jU.ok) throw new Error(`Failed to download the texture pack (${jU.status})`);
      return await jU.json()
    }
  },
  44522: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      gamePackSource: () => FU
    });
    var nU = eU(8198);

    function FU(UU) {
      return {
        packKey: async jU => (await (0, nU.d)(UU, jU)).customTexturePackKey,
        fetchPack: nU.b
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);