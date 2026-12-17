export const id = 81;
export const ids = [81];
export const modules = {
  56555: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startPageTexturePackFeed: () => IO
    });
    var TO = MO(1501),
      SO = MO(27),
      HO = MO(56549);

    function IO(OO, DO) {
      const MO = new HO.b({
        store: SO.f,
        warn: OO,
        oneShot: DO,
        fetchLatest: async OO => {
          const DO = await fetch(`${TO.clientSideServerUrls.texturePackUrl}/${OO}.json`, {
            cache: "reload"
          });
          if (!DO.ok) throw new Error(`fetching texture pack ${OO} answered HTTP ${DO.status}`);
          return await DO.json()
        }
      });
      return (0, HO.f)(MO), MO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);