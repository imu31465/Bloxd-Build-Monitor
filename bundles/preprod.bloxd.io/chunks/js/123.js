export const id = 123;
export const ids = [123];
export const modules = {
  41996: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => xT
    });
    var dT = NT(32);
    let yT = !1;

    function rT() {
      return yT
    }

    function xT(TT) {
      yT !== TT && (yT = TT, dT.h.Xh("replayViewer|videoExportChanged"))
    }
  },
  37567: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      g: () => rT,
      i: () => yT
    });
    let dT = "/";

    function yT(TT) {
      dT = TT
    }

    function rT() {
      return dT
    }
    let xT = !1;
    async function YT(TT, wT) {
      if (!xT) {
        xT = !0;
        try {
          const [{
            reloadBloxd: dT
          }, {
            NotificationProvider: yT
          }] = await Promise.all([Promise.resolve().then((() => NT(2230))), Promise.resolve().then((() => NT(1720)))]);
          if (!TT || !0 === await yT.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void dT(wT)
        } catch (dT) {
          console.error("Leaving the replay failed", dT)
        }
        xT = !1
      }
    }
  },
  40218: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      g: () => VT,
      k: () => WT,
      l: () => hT
    });
    var dT = NT(433),
      yT = NT(1111),
      rT = NT(1211),
      xT = NT(46);
    const YT = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      GT = "playSessionGameNameWithVariation",
      oT = "wasMatchmakePlayer";

    function VT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      (0, rT.j)(TT, YT)
    }

    function hT() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
    }

    function mT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      return (0, rT.d)(TT, YT)
    }

    function WT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
      const NT = (0, rT.d)(wT, YT),
        VT = function(TT) {
          const wT = TT.getItem(GT);
          return "string" !== typeof wT ? null : wT
        }(wT),
        hT = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
        }(wT);
      let mT;
      return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
          const yT = (0, dT._b)(TT),
            rT = (0, dT._b)(wT),
            xT = (0, dT.Ub)(TT),
            YT = (0, dT.Ub)(wT);
          return !(yT !== rT || !NT) || yT === rT && xT === YT
        }(VT, TT, hT) ? NT : (0, yT.e)(), (0, rT.k)(wT, YT, mT), wT.setItem(GT, TT),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).removeItem(oT)
        }(wT), mT
    }
  },
  42043: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      f: () => YT,
      i: () => VT,
      l: () => xT,
      m: () => GT,
      o: () => hT
    });
    var dT = NT(5456);
    let yT = null,
      rT = null;

    function xT(TT, wT) {
      return yT = TT, rT = null, GT(wT), () => {
        yT === TT && (yT = null, rT = null)
      }
    }

    function YT() {
      return null === rT ? null : {
        ...rT
      }
    }

    function GT(TT) {
      var wT;
      null !== (wT = yT) && void 0 !== wT && wT(TT) && (rT = {
        ...TT
      })
    }
    const oT = 1;

    function VT() {
      return function(TT, wT) {
        return null === TT ? wT : null === wT ? TT : Math.min(TT, wT)
      }("undefined" === typeof location ? null : function(TT) {
        const wT = new URLSearchParams(TT).get("renderDistanceMax");
        if (null === wT || !/^\d{1,2}$/.test(wT)) return null;
        const NT = Number(wT);
        return NT >= 1 && NT <= 64 ? NT : null
      }(location.search), (0, dT.n)() ? oT : null)
    }

    function hT(TT, wT) {
      return null === wT ? TT : {
        horizontal: Math.min(TT.horizontal, wT),
        vertical: TT.vertical
      }
    }

    function mT(TT, wT) {
      return null === wT ? TT : hT(null !== TT && void 0 !== TT ? TT : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, wT)
    }
  },
  7255: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      f: () => rT,
      g: () => YT
    });
    var dT = NT(4046),
      yT = NT(7258);

    function rT(TT) {
      let {
        action: wT,
        flags: NT
      } = TT;
      return "mid-fire" === wT && 0 !== (NT & dT.c.AltLeftClick)
    }
    const xT = new Set;

    function YT(TT) {
      return xT.add(TT), () => {
        xT.delete(TT)
      }
    }

    function GT(TT) {
      const wT = yT.d[255 & TT];
      if (void 0 === wT) return;
      const NT = TT >>> 8 & 255,
        rT = {
          action: wT,
          down: 0 !== (NT & dT.c.Down),
          flags: NT,
          press: TT >>> 16
        };
      for (const dT of xT) dT(rT)
    }
  },
  42060: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      i: () => rT
    });
    let dT = null;

    function yT(TT, wT) {
      dT = {
        conn: TT,
        reason: wT
      }
    }

    function rT(TT) {
      var wT;
      const NT = (null === (wT = dT) || void 0 === wT ? void 0 : wT.conn) === TT ? dT.reason : null;
      return dT = null, NT
    }
  },
  39702: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      g: () => GT,
      j: () => YT,
      n: () => oT
    });
    var dT = NT(2502);
    let yT = null,
      rT = 0;
    const xT = new Set;

    function YT() {
      return yT
    }

    function GT() {
      return rT
    }

    function oT(TT) {
      yT = TT, rT++, (0, dT.e)();
      for (const wT of xT) wT()
    }

    function VT(TT) {
      xT.add(TT)
    }
  },
  42139: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => yT
    });
    let dT = {
      fire: () => {},
      close: () => {}
    };

    function yT(TT) {
      dT = TT
    }

    function rT() {
      return dT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);