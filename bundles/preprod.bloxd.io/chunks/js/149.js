export const id = 149;
export const ids = [149];
export const modules = {
  7195: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(1343),
      xr = or(1793);
    async function Vr(rr, Wr) {
      try {
        return await xr.e.getGame(rr, Wr, !0)
      } catch (or) {
        if ((0, xr.g)(or)) throw or;
        return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
      }
    }
    async function Zr(rr) {
      const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Wr.status || 403 === Wr.status) return null;
      if (!Wr.ok) throw new Error(`Failed to download the texture pack (${Wr.status})`);
      return await Wr.json()
    }
  },
  42300: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      gamePackSource: () => xr
    });
    var mr = or(7195);

    function xr(rr) {
      return {
        packKey: async Wr => (await (0, mr.d)(rr, Wr)).customTexturePackKey,
        fetchPack: mr.c
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);