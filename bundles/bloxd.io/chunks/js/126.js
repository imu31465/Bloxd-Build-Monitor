export const id = 126;
export const ids = [126];
export const modules = {
  43960: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      e: () => xD
    });
    var kD = FD(22);
    let sD = !1;

    function UD() {
      return sD
    }

    function xD(DD) {
      sD !== DD && (sD = DD, kD.h.zj("replayViewer|videoExportChanged"))
    }
  },
  39050: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      e: () => UD,
      g: () => sD
    });
    let kD = "/";

    function sD(DD) {
      kD = DD
    }

    function UD() {
      return kD
    }
    let xD = !1;
    async function dD(DD, JD) {
      if (!xD) {
        xD = !0;
        try {
          const [{
            reloadBloxd: kD
          }, {
            NotificationProvider: sD
          }] = await Promise.all([Promise.resolve().then((() => FD(2481))), Promise.resolve().then((() => FD(1748)))]);
          if (!DD || !0 === await sD.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kD(JD)
        } catch (kD) {
          console.error("Leaving the replay failed", kD)
        }
        xD = !1
      }
    }
  },
  41849: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      i: () => zD,
      j: () => eD,
      m: () => jD
    });
    var kD = FD(424),
      sD = FD(1098),
      UD = FD(1194),
      xD = FD(27);
    const dD = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      uD = "playSessionGameNameWithVariation",
      pD = "wasMatchmakePlayer";

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      (0, UD.h)(DD, dD)
    }

    function jD() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      return (0, UD.b)(DD, dD)
    }

    function eD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
      const FD = (0, UD.b)(JD, dD),
        zD = function(DD) {
          const JD = DD.getItem(uD);
          return "string" !== typeof JD ? null : JD
        }(JD),
        jD = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
        }(JD);
      let tD;
      return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
          const sD = (0, kD.cc)(DD),
            UD = (0, kD.cc)(JD),
            xD = (0, kD.Zb)(DD),
            dD = (0, kD.Zb)(JD);
          return !(sD !== UD || !FD) || sD === UD && xD === dD
        }(zD, DD, jD) ? FD : (0, sD.e)(), (0, UD.k)(JD, dD, tD), JD.setItem(uD, DD),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).removeItem(pD)
        }(JD), tD
    }
  },
  44028: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      h: () => dD,
      j: () => zD,
      l: () => xD,
      p: () => uD,
      r: () => jD
    });
    var kD = FD(5625);
    let sD = null,
      UD = null;

    function xD(DD, JD) {
      return sD = DD, UD = null, uD(JD), () => {
        sD === DD && (sD = null, UD = null)
      }
    }

    function dD() {
      return null === UD ? null : {
        ...UD
      }
    }

    function uD(DD) {
      var JD;
      null !== (JD = sD) && void 0 !== JD && JD(DD) && (UD = {
        ...DD
      })
    }
    const pD = 1;

    function zD() {
      return function(DD, JD) {
        return null === DD ? JD : null === JD ? DD : Math.min(DD, JD)
      }("undefined" === typeof location ? null : function(DD) {
        const JD = new URLSearchParams(DD).get("renderDistanceMax");
        if (null === JD || !/^\d{1,2}$/.test(JD)) return null;
        const FD = Number(JD);
        return FD >= 1 && FD <= 64 ? FD : null
      }(location.search), (0, kD.o)() ? pD : null)
    }

    function jD(DD, JD) {
      return null === JD ? DD : {
        horizontal: Math.min(DD.horizontal, JD),
        vertical: DD.vertical
      }
    }

    function tD(DD, JD) {
      return null === JD ? DD : jD(null !== DD && void 0 !== DD ? DD : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, JD)
    }
  },
  7553: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => UD,
      k: () => dD
    });
    var kD = FD(4121),
      sD = FD(7559);

    function UD(DD) {
      let {
        action: JD,
        flags: FD
      } = DD;
      return "mid-fire" === JD && 0 !== (FD & kD.b.AltLeftClick)
    }
    const xD = new Set;

    function dD(DD) {
      return xD.add(DD), () => {
        xD.delete(DD)
      }
    }

    function uD(DD) {
      const JD = sD.e[255 & DD];
      if (void 0 === JD) return;
      const FD = DD >>> 8 & 255,
        UD = {
          action: JD,
          down: 0 !== (FD & kD.b.Down),
          flags: FD,
          press: DD >>> 16
        };
      for (const kD of xD) kD(UD)
    }
  },
  44046: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      i: () => UD
    });
    let kD = null;

    function sD(DD, JD) {
      kD = {
        conn: DD,
        reason: JD
      }
    }

    function UD(DD) {
      var JD;
      const FD = (null === (JD = kD) || void 0 === JD ? void 0 : JD.conn) === DD ? kD.reason : null;
      return kD = null, FD
    }
  },
  41343: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      g: () => uD,
      k: () => dD,
      n: () => pD
    });
    var kD = FD(2724);
    let sD = null,
      UD = 0;
    const xD = new Set;

    function dD() {
      return sD
    }

    function uD() {
      return UD
    }

    function pD(DD) {
      sD = DD, UD++, (0, kD.d)();
      for (const JD of xD) JD()
    }

    function zD(DD) {
      xD.add(DD)
    }
  },
  44111: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = {
      fire: () => {},
      close: () => {}
    };

    function sD(DD) {
      kD = DD
    }

    function UD() {
      return kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);