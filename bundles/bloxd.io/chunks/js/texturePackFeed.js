export const id = 71;
export const ids = [71];
export const modules = {
  56336: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      startPageTexturePackFeed: () => Ne
    });
    var Be = Pe(1363),
      fe = Pe(36),
      Ee = Pe(56324);

    function Ne(ee, Me) {
      const Pe = new Ee.b({
        store: fe.g,
        warn: ee,
        oneShot: Me,
        fetchLatest: async ee => {
          const Me = await fetch(`${Be.clientSideServerUrls.texturePackUrl}/${ee}.json`, {
            cache: "reload"
          });
          if (!Me.ok) throw new Error(`fetching texture pack ${ee} answered HTTP ${Me.status}`);
          return await Me.json()
        }
      });
      return (0, Ee.d)(Pe), Pe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);