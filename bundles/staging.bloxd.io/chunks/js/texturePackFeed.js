export const id = 81;
export const ids = [81];
export const modules = {
  56348: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startPageTexturePackFeed: () => wk
    });
    var rk = jk(1543),
      Yk = jk(39),
      Qk = jk(56343);

    function wk(kk, Rk) {
      const jk = new Qk.d({
        store: Yk.g,
        warn: kk,
        oneShot: Rk,
        fetchLatest: async kk => {
          const Rk = await fetch(`${rk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
            cache: "reload"
          });
          if (!Rk.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${Rk.status}`);
          return await Rk.json()
        }
      });
      return (0, Qk.e)(jk), jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);