export const id = 135;
export const ids = [135];
export const modules = {
  6691: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1480),
      as = qs(1831);
    async function Ys(ss, Ms) {
      try {
        return await as.e.getGame(ss, Ms, !0)
      } catch (qs) {
        if ((0, as.f)(qs)) throw qs;
        return console.error("Failed to get game, asking again", qs), await as.e.getGame(ss, Ms, !0)
      }
    }
    async function bs(ss) {
      const Ms = await fetch(`${Ps.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ms.status || 403 === Ms.status) return null;
      if (!Ms.ok) throw new Error(`Failed to download the texture pack (${Ms.status})`);
      return await Ms.json()
    }
  },
  44394: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      gamePackSource: () => as
    });
    var Ps = qs(6691);

    function as(ss) {
      return {
        packKey: async Ms => (await (0, Ps.d)(ss, Ms)).customTexturePackKey,
        fetchPack: Ps.b
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);