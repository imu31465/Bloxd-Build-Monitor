export const id = 81;
export const ids = [81];
export const modules = {
  56458: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startPageTexturePackFeed: () => jw
    });
    var Fw = Uw(1538),
      Dw = Uw(36),
      uw = Uw(56444);

    function jw(ww, Pw) {
      const Uw = new uw.c({
        store: Dw.e,
        warn: ww,
        oneShot: Pw,
        fetchLatest: async ww => {
          const Pw = await fetch(`${Fw.clientSideServerUrls.texturePackUrl}/${ww}.json`, {
            cache: "reload"
          });
          if (!Pw.ok) throw new Error(`fetching texture pack ${ww} answered HTTP ${Pw.status}`);
          return await Pw.json()
        }
      });
      return (0, uw.f)(Uw), Uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);