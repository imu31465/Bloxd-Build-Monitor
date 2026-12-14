export const id = 76;
export const ids = [76];
export const modules = {
  54418: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startPageTexturePackFeed: () => xT
    });
    var dT = NT(1424),
      yT = NT(46),
      rT = NT(54408);

    function xT(TT, wT) {
      const NT = new rT.b({
        store: yT.e,
        warn: TT,
        oneShot: wT,
        fetchLatest: async TT => {
          const wT = await fetch(`${dT.clientSideServerUrls.texturePackUrl}/${TT}.json`, {
            cache: "reload"
          });
          if (!wT.ok) throw new Error(`fetching texture pack ${TT} answered HTTP ${wT.status}`);
          return await wT.json()
        }
      });
      return (0, rT.e)(NT), NT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);