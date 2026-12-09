export const id = 75;
export const ids = [75];
export const modules = {
  58395: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startPageTexturePackFeed: () => Re
    });
    var le = je(1426),
      Me = je(42),
      ae = je(58386);

    function Re(ee, Qe) {
      const je = new ae.b({
        store: Me.f,
        warn: ee,
        oneShot: Qe,
        fetchLatest: async ee => {
          const Qe = await fetch(`${le.clientSideServerUrls.texturePackUrl}/${ee}.json`, {
            cache: "reload"
          });
          if (!Qe.ok) throw new Error(`fetching texture pack ${ee} answered HTTP ${Qe.status}`);
          return await Qe.json()
        }
      });
      return (0, ae.e)(je), je
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);