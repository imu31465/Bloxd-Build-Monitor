export const id = 161;
export const ids = [161];
export const modules = {
  8836: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Tk
    });
    var Xk = Ck(1522),
      Sk = Ck(2058);
    async function Tk(kk, ek) {
      try {
        return await Sk.c.getGame(kk, ek, !0)
      } catch (Ck) {
        if ((0, Sk.e)(Ck)) throw Ck;
        return console.error("Failed to get game, asking again", Ck), await Sk.c.getGame(kk, ek, !0)
      }
    }
    async function wk(kk) {
      const ek = await fetch(`${Xk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ek.status || 403 === ek.status) return null;
      if (!ek.ok) throw new Error(`Failed to download the texture pack (${ek.status})`);
      return await ek.json()
    }
  },
  45113: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      gamePackSource: () => Sk
    });
    var Xk = Ck(8836);

    function Sk(kk) {
      return {
        packKey: async ek => (await (0, Xk.f)(kk, ek)).customTexturePackKey,
        fetchPack: Xk.e
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);