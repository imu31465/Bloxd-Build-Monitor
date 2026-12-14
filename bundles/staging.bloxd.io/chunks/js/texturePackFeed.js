export const id = 76;
export const ids = [76];
export const modules = {
  55806: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startPageTexturePackFeed: () => qY
    });
    var lY = bY(1521),
      HY = bY(29),
      vY = bY(55800);

    function qY(YY, QY) {
      const bY = new vY.e({
        store: HY.h,
        warn: YY,
        oneShot: QY,
        fetchLatest: async YY => {
          const QY = await fetch(`${lY.clientSideServerUrls.texturePackUrl}/${YY}.json`, {
            cache: "reload"
          });
          if (!QY.ok) throw new Error(`fetching texture pack ${YY} answered HTTP ${QY.status}`);
          return await QY.json()
        }
      });
      return (0, vY.h)(bY), bY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);