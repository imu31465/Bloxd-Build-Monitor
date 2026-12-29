export const id = 79;
export const ids = [79];
export const modules = {
  56215: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startPageTexturePackFeed: () => wk
    });
    var Xk = Ck(1522),
      Sk = Ck(34),
      Tk = Ck(56206);

    function wk(kk, ek) {
      const Ck = new Tk.d({
        store: Sk.d,
        warn: kk,
        oneShot: ek,
        fetchLatest: async kk => {
          const ek = await fetch(`${Xk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
            cache: "reload"
          });
          if (!ek.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${ek.status}`);
          return await ek.json()
        }
      });
      return (0, Tk.h)(Ck), Ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);