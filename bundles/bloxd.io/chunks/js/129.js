export const id = 129;
export const ids = [129];
export const modules = {
  44271: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      g: () => pU
    });
    var nU = eU(22);
    let FU = !1;

    function OU() {
      return FU
    }

    function pU(UU) {
      FU !== UU && (FU = UU, nU.m.Au("replayViewer|videoExportChanged"))
    }
  },
  39633: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      i: () => OU,
      k: () => FU
    });
    let nU = "/";

    function FU(UU) {
      nU = UU
    }

    function OU() {
      return nU
    }
    let pU = !1;
    async function KU(UU, jU) {
      if (!pU) {
        pU = !0;
        try {
          const [{
            reloadBloxd: nU
          }, {
            NotificationProvider: FU
          }] = await Promise.all([Promise.resolve().then((() => eU(2427))), Promise.resolve().then((() => eU(1853)))]);
          if (!UU || !0 === await FU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void nU(jU)
        } catch (nU) {
          console.error("Leaving the replay failed", nU)
        }
        pU = !1
      }
    }
  },
  42199: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => qU,
      j: () => lU,
      l: () => uU
    });
    var nU = eU(474),
      FU = eU(1162),
      OU = eU(1252),
      pU = eU(32);
    const KU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      TU = "playSessionGameNameWithVariation",
      wU = "wasMatchmakePlayer";

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      (0, OU.g)(UU, KU)
    }

    function uU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).setItem(wU, !0)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      return (0, OU.e)(UU, KU)
    }

    function lU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.h;
      const eU = (0, OU.e)(jU, KU),
        qU = function(UU) {
          const jU = UU.getItem(TU);
          return "string" !== typeof jU ? null : jU
        }(jU),
        uU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).getItem(wU)
        }(jU);
      let AU;
      return AU = null !== eU && null !== qU && (0, OU.f)(jU, KU) && function(UU, jU, eU) {
          const FU = (0, nU.Nb)(UU),
            OU = (0, nU.Nb)(jU),
            pU = (0, nU.Ib)(UU),
            KU = (0, nU.Ib)(jU);
          return !(FU !== OU || !eU) || FU === OU && pU === KU
        }(qU, UU, uU) ? eU : (0, FU.d)(), (0, OU.k)(jU, KU, AU), jU.setItem(TU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).removeItem(wU)
        }(jU), AU
    }
  },
  44343: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      g: () => KU,
      j: () => qU,
      l: () => pU,
      p: () => TU,
      q: () => uU
    });
    var nU = eU(5924);
    let FU = null,
      OU = null;

    function pU(UU, jU) {
      return FU = UU, OU = null, TU(jU), () => {
        FU === UU && (FU = null, OU = null)
      }
    }

    function KU() {
      return null === OU ? null : {
        ...OU
      }
    }

    function TU(UU) {
      var jU;
      null !== (jU = FU) && void 0 !== jU && jU(UU) && (OU = {
        ...UU
      })
    }
    const wU = 1;

    function qU() {
      return function(UU, jU) {
        return null === UU ? jU : null === jU ? UU : Math.min(UU, jU)
      }("undefined" === typeof location ? null : function(UU) {
        const jU = new URLSearchParams(UU).get("renderDistanceMax");
        if (null === jU || !/^\d{1,2}$/.test(jU)) return null;
        const eU = Number(jU);
        return eU >= 1 && eU <= 64 ? eU : null
      }(location.search), (0, nU.p)() ? wU : null)
    }

    function uU(UU, jU) {
      return null === jU ? UU : {
        horizontal: Math.min(UU.horizontal, jU),
        vertical: UU.vertical
      }
    }

    function AU(UU, jU) {
      return null === jU ? UU : uU(null !== UU && void 0 !== UU ? UU : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, jU)
    }
  },
  7974: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      g: () => OU,
      h: () => KU
    });
    var nU = eU(4301),
      FU = eU(7981);

    function OU(UU) {
      let {
        action: jU,
        flags: eU
      } = UU;
      return "mid-fire" === jU && 0 !== (eU & nU.d.AltLeftClick)
    }
    const pU = new Set;

    function KU(UU) {
      return pU.add(UU), () => {
        pU.delete(UU)
      }
    }

    function TU(UU) {
      const jU = FU.d[255 & UU];
      if (void 0 === jU) return;
      const eU = UU >>> 8 & 255,
        OU = {
          action: jU,
          down: 0 !== (eU & nU.d.Down),
          flags: eU,
          press: UU >>> 16
        };
      for (const nU of pU) nU(OU)
    }
  },
  44356: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => OU
    });
    let nU = null;

    function FU(UU, jU) {
      nU = {
        conn: UU,
        reason: jU
      }
    }

    function OU(UU) {
      var jU;
      const eU = (null === (jU = nU) || void 0 === jU ? void 0 : jU.conn) === UU ? nU.reason : null;
      return nU = null, eU
    }
  },
  41762: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      h: () => TU,
      j: () => KU,
      n: () => wU
    });
    var nU = eU(2700);
    let FU = null,
      OU = 0;
    const pU = new Set;

    function KU() {
      return FU
    }

    function TU() {
      return OU
    }

    function wU(UU) {
      FU = UU, OU++, (0, nU.e)();
      for (const jU of pU) jU()
    }

    function qU(UU) {
      pU.add(UU)
    }
  },
  44430: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => FU
    });
    let nU = {
      fire: () => {},
      close: () => {}
    };

    function FU(UU) {
      nU = UU
    }

    function OU() {
      return nU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);