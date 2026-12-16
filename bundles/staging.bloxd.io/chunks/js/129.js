export const id = 129;
export const ids = [129];
export const modules = {
  44341: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => EI
    });
    var pI = iI(19);
    let rI = !1;

    function mI() {
      return rI
    }

    function EI(II) {
      rI !== II && (rI = II, pI.p.Mx("replayViewer|videoExportChanged"))
    }
  },
  39455: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      d: () => mI,
      g: () => rI
    });
    let pI = "/";

    function rI(II) {
      pI = II
    }

    function mI() {
      return pI
    }
    let EI = !1;
    async function gI(II, JI) {
      if (!EI) {
        EI = !0;
        try {
          const [{
            reloadBloxd: pI
          }, {
            NotificationProvider: rI
          }] = await Promise.all([Promise.resolve().then((() => iI(2421))), Promise.resolve().then((() => iI(1857)))]);
          if (!II || !0 === await rI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pI(JI)
        } catch (pI) {
          console.error("Leaving the replay failed", pI)
        }
        EI = !1
      }
    }
  },
  42197: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      d: () => uI,
      e: () => eI,
      g: () => xI
    });
    var pI = iI(468),
      rI = iI(1167),
      mI = iI(1265),
      EI = iI(32);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      wI = "playSessionGameNameWithVariation",
      MI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      (0, mI.j)(II, gI)
    }

    function xI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      return (0, mI.d)(II, gI)
    }

    function eI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
      const iI = (0, mI.d)(JI, gI),
        uI = function(II) {
          const JI = II.getItem(wI);
          return "string" !== typeof JI ? null : JI
        }(JI),
        xI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
        }(JI);
      let kI;
      return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
          const rI = (0, pI.Xb)(II),
            mI = (0, pI.Xb)(JI),
            EI = (0, pI.Rb)(II),
            gI = (0, pI.Rb)(JI);
          return !(rI !== mI || !iI) || rI === mI && EI === gI
        }(uI, II, xI) ? iI : (0, rI.e)(), (0, mI.m)(JI, gI, kI), JI.setItem(wI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).removeItem(MI)
        }(JI), kI
    }
  },
  44398: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      e: () => gI,
      h: () => uI,
      l: () => EI,
      m: () => wI,
      p: () => xI
    });
    var pI = iI(5879);
    let rI = null,
      mI = null;

    function EI(II, JI) {
      return rI = II, mI = null, wI(JI), () => {
        rI === II && (rI = null, mI = null)
      }
    }

    function gI() {
      return null === mI ? null : {
        ...mI
      }
    }

    function wI(II) {
      var JI;
      null !== (JI = rI) && void 0 !== JI && JI(II) && (mI = {
        ...II
      })
    }
    const MI = 1;

    function uI() {
      return function(II, JI) {
        return null === II ? JI : null === JI ? II : Math.min(II, JI)
      }("undefined" === typeof location ? null : function(II) {
        const JI = new URLSearchParams(II).get("renderDistanceMax");
        if (null === JI || !/^\d{1,2}$/.test(JI)) return null;
        const iI = Number(JI);
        return iI >= 1 && iI <= 64 ? iI : null
      }(location.search), (0, pI.m)() ? MI : null)
    }

    function xI(II, JI) {
      return null === JI ? II : {
        horizontal: Math.min(II.horizontal, JI),
        vertical: II.vertical
      }
    }

    function kI(II, JI) {
      return null === JI ? II : xI(null !== II && void 0 !== II ? II : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, JI)
    }
  },
  7869: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      e: () => mI,
      f: () => gI
    });
    var pI = iI(4343),
      rI = iI(7873);

    function mI(II) {
      let {
        action: JI,
        flags: iI
      } = II;
      return "mid-fire" === JI && 0 !== (iI & pI.d.AltLeftClick)
    }
    const EI = new Set;

    function gI(II) {
      return EI.add(II), () => {
        EI.delete(II)
      }
    }

    function wI(II) {
      const JI = rI.e[255 & II];
      if (void 0 === JI) return;
      const iI = II >>> 8 & 255,
        mI = {
          action: JI,
          down: 0 !== (iI & pI.d.Down),
          flags: iI,
          press: II >>> 16
        };
      for (const pI of EI) pI(mI)
    }
  },
  44418: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      d: () => mI
    });
    let pI = null;

    function rI(II, JI) {
      pI = {
        conn: II,
        reason: JI
      }
    }

    function mI(II) {
      var JI;
      const iI = (null === (JI = pI) || void 0 === JI ? void 0 : JI.conn) === II ? pI.reason : null;
      return pI = null, iI
    }
  },
  41741: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => wI,
      j: () => gI,
      n: () => MI
    });
    var pI = iI(2692);
    let rI = null,
      mI = 0;
    const EI = new Set;

    function gI() {
      return rI
    }

    function wI() {
      return mI
    }

    function MI(II) {
      rI = II, mI++, (0, pI.e)();
      for (const JI of EI) JI()
    }

    function uI(II) {
      EI.add(II)
    }
  },
  44489: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = {
      fire: () => {},
      close: () => {}
    };

    function rI(II) {
      pI = II
    }

    function mI() {
      return pI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);