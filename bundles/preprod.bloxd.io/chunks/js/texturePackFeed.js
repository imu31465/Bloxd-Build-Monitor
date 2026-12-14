export const id = 76;
export const ids = [76];
export const modules = {
  55614: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startPageTexturePackFeed: () => Op
    });
    var Zp = gp(1531),
      Tp = gp(33),
      zp = gp(55603);

    function Op(pp, op) {
      const gp = new zp.c({
        store: Tp.h,
        warn: pp,
        oneShot: op,
        fetchLatest: async pp => {
          const op = await fetch(`${Zp.clientSideServerUrls.texturePackUrl}/${pp}.json`, {
            cache: "reload"
          });
          if (!op.ok) throw new Error(`fetching texture pack ${pp} answered HTTP ${op.status}`);
          return await op.json()
        }
      });
      return (0, zp.e)(gp), gp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);