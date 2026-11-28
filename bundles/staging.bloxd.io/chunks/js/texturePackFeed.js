export const id = 67;
export const ids = [67];
export const modules = {
  55069: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      startPageTexturePackFeed: () => Wt
    });
    var dt = bt(1215),
      qt = bt(27),
      Kt = bt(55057);

    function Wt(tt, jt) {
      const bt = new Kt.d({
        store: qt.e,
        warn: tt,
        oneShot: jt,
        fetchLatest: async tt => {
          const jt = await fetch(`${dt.clientSideServerUrls.texturePackUrl}/${tt}.json`, {
            cache: "reload"
          });
          if (!jt.ok) throw new Error(`fetching texture pack ${tt} answered HTTP ${jt.status}`);
          return await jt.json()
        }
      });
      return (0, Kt.g)(bt), bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);