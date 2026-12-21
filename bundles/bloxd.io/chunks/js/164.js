export const id = 164;
export const ids = [164];
export const modules = {
  8023: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    var rk = jk(1543),
      Yk = jk(2015);
    async function Qk(kk, Rk) {
      try {
        return await Yk.d.getGame(kk, Rk, !0)
      } catch (jk) {
        if ((0, Yk.e)(jk)) throw jk;
        return console.error("Failed to get game, asking again", jk), await Yk.d.getGame(kk, Rk, !0)
      }
    }
    async function wk(kk) {
      const Rk = await fetch(`${rk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Rk.status || 403 === Rk.status) return null;
      if (!Rk.ok) throw new Error(`Failed to download the texture pack (${Rk.status})`);
      return await Rk.json()
    }
  },
  44307: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      gamePackSource: () => Yk
    });
    var rk = jk(8023);

    function Yk(kk) {
      return {
        packKey: async Rk => (await (0, rk.d)(kk, Rk)).customTexturePackKey,
        fetchPack: rk.c
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);