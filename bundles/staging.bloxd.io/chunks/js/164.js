export const id = 164;
export const ids = [164];
export const modules = {
  8096: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      g: () => ye
    });
    var Me = Ne(1541),
      qe = Ne(2006);
    async function ye(ee, Pe) {
      try {
        return await qe.c.getGame(ee, Pe, !0)
      } catch (Ne) {
        if ((0, qe.e)(Ne)) throw Ne;
        return console.error("Failed to get game, asking again", Ne), await qe.c.getGame(ee, Pe, !0)
      }
    }
    async function Ye(ee) {
      const Pe = await fetch(`${Me.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pe.status || 403 === Pe.status) return null;
      if (!Pe.ok) throw new Error(`Failed to download the texture pack (${Pe.status})`);
      return await Pe.json()
    }
  },
  44108: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      gamePackSource: () => qe
    });
    var Me = Ne(8096);

    function qe(ee) {
      return {
        packKey: async Pe => (await (0, Me.g)(ee, Pe)).customTexturePackKey,
        fetchPack: Me.c
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);