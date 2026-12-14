export const id = 151;
export const ids = [151];
export const modules = {
  7621: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => zp
    });
    var Zp = gp(1531),
      Tp = gp(2011);
    async function zp(pp, op) {
      try {
        return await Tp.d.getGame(pp, op, !0)
      } catch (gp) {
        if ((0, Tp.f)(gp)) throw gp;
        return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
      }
    }
    async function Op(pp) {
      const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === op.status || 403 === op.status) return null;
      if (!op.ok) throw new Error(`Failed to download the texture pack (${op.status})`);
      return await op.json()
    }
  },
  43279: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      gamePackSource: () => Tp
    });
    var Zp = gp(7621);

    function Tp(pp) {
      return {
        packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
        fetchPack: Zp.b
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);