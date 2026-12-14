export const id = 151;
export const ids = [151];
export const modules = {
  7657: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      h: () => vY
    });
    var lY = bY(1521),
      HY = bY(1956);
    async function vY(YY, QY) {
      try {
        return await HY.c.getGame(YY, QY, !0)
      } catch (bY) {
        if ((0, HY.d)(bY)) throw bY;
        return console.error("Failed to get game, asking again", bY), await HY.c.getGame(YY, QY, !0)
      }
    }
    async function qY(YY) {
      const QY = await fetch(`${lY.clientSideServerUrls.s3Url}/${YY}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === QY.status || 403 === QY.status) return null;
      if (!QY.ok) throw new Error(`Failed to download the texture pack (${QY.status})`);
      return await QY.json()
    }
  },
  43523: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      gamePackSource: () => HY
    });
    var lY = bY(7657);

    function HY(YY) {
      return {
        packKey: async QY => (await (0, lY.h)(YY, QY)).customTexturePackKey,
        fetchPack: lY.d
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);