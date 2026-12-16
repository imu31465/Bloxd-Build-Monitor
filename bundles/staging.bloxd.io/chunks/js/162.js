export const id = 162;
export const ids = [162];
export const modules = {
  7989: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => uw
    });
    var Fw = Uw(1538),
      Dw = Uw(1998);
    async function uw(ww, Pw) {
      try {
        return await Dw.e.getGame(ww, Pw, !0)
      } catch (Uw) {
        if ((0, Dw.i)(Uw)) throw Uw;
        return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
      }
    }
    async function jw(ww) {
      const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pw.status || 403 === Pw.status) return null;
      if (!Pw.ok) throw new Error(`Failed to download the texture pack (${Pw.status})`);
      return await Pw.json()
    }
  },
  44098: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      gamePackSource: () => Dw
    });
    var Fw = Uw(7989);

    function Dw(ww) {
      return {
        packKey: async Pw => (await (0, Fw.e)(ww, Pw)).customTexturePackKey,
        fetchPack: Fw.c
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);