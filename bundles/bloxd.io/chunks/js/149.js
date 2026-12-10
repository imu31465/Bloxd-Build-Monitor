export const id = 149;
export const ids = [149];
export const modules = {
  7162: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      g: () => Lf
    });
    var bf = If(1387),
      ef = If(1827);
    async function Lf(ff, tf) {
      try {
        return await ef.d.getGame(ff, tf, !0)
      } catch (If) {
        if ((0, ef.f)(If)) throw If;
        return console.error("Failed to get game, asking again", If), await ef.d.getGame(ff, tf, !0)
      }
    }
    async function nf(ff) {
      const tf = await fetch(`${bf.clientSideServerUrls.s3Url}/${ff}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === tf.status || 403 === tf.status) return null;
      if (!tf.ok) throw new Error(`Failed to download the texture pack (${tf.status})`);
      return await tf.json()
    }
  },
  42268: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      gamePackSource: () => ef
    });
    var bf = If(7162);

    function ef(ff) {
      return {
        packKey: async tf => (await (0, bf.g)(ff, tf)).customTexturePackKey,
        fetchPack: bf.d
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);