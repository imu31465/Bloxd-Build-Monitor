export const id = 123;
export const ids = [123];
export const modules = {
  43268: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      e: () => qY
    });
    var lY = bY(18);
    let HY = !1;

    function vY() {
      return HY
    }

    function qY(YY) {
      HY !== YY && (HY = YY, lY.n.Rp("replayViewer|videoExportChanged"))
    }
  },
  38704: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      g: () => vY,
      h: () => HY
    });
    let lY = "/";

    function HY(YY) {
      lY = YY
    }

    function vY() {
      return lY
    }
    let qY = !1;
    async function BY(YY, QY) {
      if (!qY) {
        qY = !0;
        try {
          const [{
            reloadBloxd: lY
          }, {
            NotificationProvider: HY
          }] = await Promise.all([Promise.resolve().then((() => bY(2297))), Promise.resolve().then((() => bY(1776)))]);
          if (!YY || !0 === await HY.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void lY(QY)
        } catch (lY) {
          console.error("Leaving the replay failed", lY)
        }
        qY = !1
      }
    }
  },
  41448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => pY,
      i: () => CY,
      m: () => ZY
    });
    var lY = bY(446),
      HY = bY(1171),
      vY = bY(1271),
      qY = bY(29);
    const BY = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      VY = "playSessionGameNameWithVariation",
      yY = "wasMatchmakePlayer";

    function pY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      (0, vY.i)(YY, BY)
    }

    function ZY() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).setItem(yY, !0)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      return (0, vY.d)(YY, BY)
    }

    function CY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.m;
      const bY = (0, vY.d)(QY, BY),
        pY = function(YY) {
          const QY = YY.getItem(VY);
          return "string" !== typeof QY ? null : QY
        }(QY),
        ZY = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).getItem(yY)
        }(QY);
      let fY;
      return fY = null !== bY && null !== pY && (0, vY.g)(QY, BY) && function(YY, QY, bY) {
          const HY = (0, lY.Wb)(YY),
            vY = (0, lY.Wb)(QY),
            qY = (0, lY.Pb)(YY),
            BY = (0, lY.Pb)(QY);
          return !(HY !== vY || !bY) || HY === vY && qY === BY
        }(pY, YY, ZY) ? bY : (0, HY.f)(), (0, vY.k)(QY, BY, fY), QY.setItem(VY, YY),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).removeItem(yY)
        }(QY), fY
    }
  },
  43336: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      f: () => BY,
      i: () => pY,
      j: () => qY,
      m: () => VY,
      p: () => ZY
    });
    var lY = bY(5570);
    let HY = null,
      vY = null;

    function qY(YY, QY) {
      return HY = YY, vY = null, VY(QY), () => {
        HY === YY && (HY = null, vY = null)
      }
    }

    function BY() {
      return null === vY ? null : {
        ...vY
      }
    }

    function VY(YY) {
      var QY;
      null !== (QY = HY) && void 0 !== QY && QY(YY) && (vY = {
        ...YY
      })
    }
    const yY = 1;

    function pY() {
      return function(YY, QY) {
        return null === YY ? QY : null === QY ? YY : Math.min(YY, QY)
      }("undefined" === typeof location ? null : function(YY) {
        const QY = new URLSearchParams(YY).get("renderDistanceMax");
        if (null === QY || !/^\d{1,2}$/.test(QY)) return null;
        const bY = Number(QY);
        return bY >= 1 && bY <= 64 ? bY : null
      }(location.search), (0, lY.k)() ? yY : null)
    }

    function ZY(YY, QY) {
      return null === QY ? YY : {
        horizontal: Math.min(YY.horizontal, QY),
        vertical: YY.vertical
      }
    }

    function fY(YY, QY) {
      return null === QY ? YY : ZY(null !== YY && void 0 !== YY ? YY : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, QY)
    }
  },
  7471: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      e: () => vY,
      h: () => BY
    });
    var lY = bY(4127),
      HY = bY(7479);

    function vY(YY) {
      let {
        action: QY,
        flags: bY
      } = YY;
      return "mid-fire" === QY && 0 !== (bY & lY.d.AltLeftClick)
    }
    const qY = new Set;

    function BY(YY) {
      return qY.add(YY), () => {
        qY.delete(YY)
      }
    }

    function VY(YY) {
      const QY = HY.c[255 & YY];
      if (void 0 === QY) return;
      const bY = YY >>> 8 & 255,
        vY = {
          action: QY,
          down: 0 !== (bY & lY.d.Down),
          flags: bY,
          press: YY >>> 16
        };
      for (const lY of qY) lY(vY)
    }
  },
  43359: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      e: () => vY
    });
    let lY = null;

    function HY(YY, QY) {
      lY = {
        conn: YY,
        reason: QY
      }
    }

    function vY(YY) {
      var QY;
      const bY = (null === (QY = lY) || void 0 === QY ? void 0 : QY.conn) === YY ? lY.reason : null;
      return lY = null, bY
    }
  },
  40960: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      h: () => VY,
      i: () => BY,
      m: () => yY
    });
    var lY = bY(2561);
    let HY = null,
      vY = 0;
    const qY = new Set;

    function BY() {
      return HY
    }

    function VY() {
      return vY
    }

    function yY(YY) {
      HY = YY, vY++, (0, lY.c)();
      for (const QY of qY) QY()
    }

    function pY(YY) {
      qY.add(YY)
    }
  },
  43439: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      g: () => HY
    });
    let lY = {
      fire: () => {},
      close: () => {}
    };

    function HY(YY) {
      lY = YY
    }

    function vY() {
      return lY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);