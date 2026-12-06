export const id = 135;
export const ids = [135];
export const modules = {
  6861: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => Es
    });
    var ks = ts(1438),
      os = ts(1824);
    async function Es(ss, Cs) {
      try {
        return await os.e.getGame(ss, Cs, !0)
      } catch (ts) {
        if ((0, os.g)(ts)) throw ts;
        return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
      }
    }
    async function Ps(ss) {
      const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Cs.status || 403 === Cs.status) return null;
      if (!Cs.ok) throw new Error(`Failed to download the texture pack (${Cs.status})`);
      return await Cs.json()
    }
  },
  44445: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      gamePackSource: () => os
    });
    var ks = ts(6861);

    function os(ss) {
      return {
        packKey: async Cs => (await (0, ks.e)(ss, Cs)).customTexturePackKey,
        fetchPack: ks.b
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);