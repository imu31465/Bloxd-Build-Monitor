export const id = 139;
export const ids = [139];
export const modules = {
  7019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1484),
      Vb = Qb(1868);
    async function Hb(bb, Lb) {
      try {
        return await Vb.c.getGame(bb, Lb, !0)
      } catch (Qb) {
        if ((0, Vb.f)(Qb)) throw Qb;
        return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
      }
    }
    async function Sb(bb) {
      const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lb.status || 403 === Lb.status) return null;
      if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
      return await Lb.json()
    }
  },
  45021: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      gamePackSource: () => Vb
    });
    var Yb = Qb(7019);

    function Vb(bb) {
      return {
        packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
        fetchPack: Yb.b
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);