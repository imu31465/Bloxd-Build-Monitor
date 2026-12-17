export const id = 164;
export const ids = [164];
export const modules = {
  7928: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(1501),
      SO = MO(1989);
    async function HO(OO, DO) {
      try {
        return await SO.d.getGame(OO, DO, !0)
      } catch (MO) {
        if ((0, SO.f)(MO)) throw MO;
        return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
      }
    }
    async function IO(OO) {
      const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DO.status || 403 === DO.status) return null;
      if (!DO.ok) throw new Error(`Failed to download the texture pack (${DO.status})`);
      return await DO.json()
    }
  },
  44219: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      gamePackSource: () => SO
    });
    var TO = MO(7928);

    function SO(OO) {
      return {
        packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
        fetchPack: TO.e
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);