export const id = 135;
export const ids = [135];
export const modules = {
  6703: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => AF
    });
    var KF = IF(1400),
      sF = IF(1756);
    async function AF(FF, cF) {
      try {
        return await sF.d.getGame(FF, cF, !0)
      } catch (IF) {
        if ((0, sF.g)(IF)) throw IF;
        return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
      }
    }
    async function uF(FF) {
      const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === cF.status || 403 === cF.status) return null;
      if (!cF.ok) throw new Error(`Failed to download the texture pack (${cF.status})`);
      return await cF.json()
    }
  },
  44289: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      gamePackSource: () => sF
    });
    var KF = IF(6703);

    function sF(FF) {
      return {
        packKey: async cF => (await (0, KF.f)(FF, cF)).customTexturePackKey,
        fetchPack: KF.d
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);