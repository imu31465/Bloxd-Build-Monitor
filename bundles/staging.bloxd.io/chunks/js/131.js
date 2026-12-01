export const id = 131;
export const ids = [131];
export const modules = {
  6247: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr
    });
    var pr = tr(1330),
      sr = tr(1716);
    async function Kr(rr, Lr) {
      try {
        return await sr.c.getGame(rr, Lr, !0)
      } catch (tr) {
        if ((0, sr.d)(tr)) throw tr;
        return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
      }
    }
    async function Cr(rr) {
      const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lr.status || 403 === Lr.status) return null;
      if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
      return await Lr.json()
    }
  },
  43646: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      gamePackSource: () => sr
    });
    var pr = tr(6247);

    function sr(rr) {
      return {
        packKey: async Lr => (await (0, pr.f)(rr, Lr)).customTexturePackKey,
        fetchPack: pr.c
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);