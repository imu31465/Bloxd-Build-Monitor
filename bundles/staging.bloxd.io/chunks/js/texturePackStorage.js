export const id = 77;
export const ids = [77];
export const modules = {
  38737: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      announceStoredTexturePack: () => HY.c,
      takeOneShotTexturePack: () => lY.i
    });
    var lY = bY(38746),
      HY = bY(38751)
  },
  38751: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY
    });
    var lY = bY(5895);

    function HY() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const YY = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const QY = new BroadcastChannel(lY.i);
        QY.postMessage({
          stored: YY
        }), QY.close()
      } catch {
        return null
      }
      return YY
    }

    function vY(YY) {
      const QY = "object" === typeof YY && null !== YY ? YY.stored : null;
      return "string" === typeof QY ? QY : null
    }
  },
  38746: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => HY,
      i: () => vY
    });
    var lY = bY(5895);
    async function HY(YY, QY, bY) {
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vY = qY(await YY.getItem(lY.e, QY));
      if (null === vY || HY()) return null;
      const BY = await YY.getItem(lY.f, QY);
      return HY() ? null : (await async function(YY) {
        await Promise.all([YY.removeItem(lY.e), YY.removeItem(lY.f)])
      }(YY).catch(bY), {
        pack: vY,
        source: "string" === typeof BY ? BY : null
      })
    }

    function vY(YY) {
      return (0, lY.n)() ? Promise.resolve(null) : HY(YY, !1, (YY => {
        console.error("Error removing temporary texture pack: ", YY)
      }), lY.n)
    }

    function qY(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const QY = YY.metaData;
      return "object" !== typeof QY || null === QY || "string" !== typeof QY.id ? null : YY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);