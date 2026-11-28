export const id = 132;
export const ids = [132];
export const modules = {
  5992: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(1215);
    async function sJ(JJ) {
      const ZJ = await fetch(`${eJ.clientSideServerUrls.s3Url}/${JJ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ZJ.status || 403 === ZJ.status) return null;
      if (!ZJ.ok) throw new Error(`Failed to download the texture pack (${ZJ.status})`);
      return await ZJ.json()
    }
  },
  43023: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      gamePackSource: () => nJ
    });
    var eJ = cJ(5992),
      sJ = cJ(1591);

    function nJ(JJ) {
      return {
        packKey: async ZJ => (await sJ.b.getGame(JJ, ZJ, !0)).customTexturePackKey,
        fetchPack: eJ.e
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);