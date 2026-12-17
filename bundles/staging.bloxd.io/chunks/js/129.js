export const id = 129;
export const ids = [129];
export const modules = {
  43923: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => IO
    });
    var TO = MO(18);
    let SO = !1;

    function HO() {
      return SO
    }

    function IO(OO) {
      SO !== OO && (SO = OO, TO.k.kL("replayViewer|videoExportChanged"))
    }
  },
  39193: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => HO,
      g: () => SO
    });
    let TO = "/";

    function SO(OO) {
      TO = OO
    }

    function HO() {
      return TO
    }
    let IO = !1;
    async function uO(OO, DO) {
      if (!IO) {
        IO = !0;
        try {
          const [{
            reloadBloxd: TO
          }, {
            NotificationProvider: SO
          }] = await Promise.all([Promise.resolve().then((() => MO(2341))), Promise.resolve().then((() => MO(1804)))]);
          if (!OO || !0 === await SO.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void TO(DO)
        } catch (TO) {
          console.error("Leaving the replay failed", TO)
        }
        IO = !1
      }
    }
  },
  41803: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      g: () => QO,
      j: () => zO,
      m: () => LO
    });
    var TO = MO(390),
      SO = MO(1086),
      HO = MO(1178),
      IO = MO(27);
    const uO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kO = "playSessionGameNameWithVariation",
      aO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      (0, HO.h)(OO, uO)
    }

    function LO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      return (0, HO.c)(OO, uO)
    }

    function zO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
      const MO = (0, HO.c)(DO, uO),
        QO = function(OO) {
          const DO = OO.getItem(kO);
          return "string" !== typeof DO ? null : DO
        }(DO),
        LO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
        }(DO);
      let gO;
      return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
          const SO = (0, TO.Xb)(OO),
            HO = (0, TO.Xb)(DO),
            IO = (0, TO.Rb)(OO),
            uO = (0, TO.Rb)(DO);
          return !(SO !== HO || !MO) || SO === HO && IO === uO
        }(QO, OO, LO) ? MO : (0, SO.d)(), (0, HO.i)(DO, uO, gO), DO.setItem(kO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).removeItem(aO)
        }(DO), gO
    }
  },
  43999: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      f: () => uO,
      g: () => QO,
      h: () => IO,
      i: () => kO,
      k: () => LO
    });
    var TO = MO(5733);
    let SO = null,
      HO = null;

    function IO(OO, DO) {
      return SO = OO, HO = null, kO(DO), () => {
        SO === OO && (SO = null, HO = null)
      }
    }

    function uO() {
      return null === HO ? null : {
        ...HO
      }
    }

    function kO(OO) {
      var DO;
      null !== (DO = SO) && void 0 !== DO && DO(OO) && (HO = {
        ...OO
      })
    }
    const aO = 1;

    function QO() {
      return function(OO, DO) {
        return null === OO ? DO : null === DO ? OO : Math.min(OO, DO)
      }("undefined" === typeof location ? null : function(OO) {
        const DO = new URLSearchParams(OO).get("renderDistanceMax");
        if (null === DO || !/^\d{1,2}$/.test(DO)) return null;
        const MO = Number(DO);
        return MO >= 1 && MO <= 64 ? MO : null
      }(location.search), (0, TO.m)() ? aO : null)
    }

    function LO(OO, DO) {
      return null === DO ? OO : {
        horizontal: Math.min(OO.horizontal, DO),
        vertical: OO.vertical
      }
    }

    function gO(OO, DO) {
      return null === DO ? OO : LO(null !== OO && void 0 !== OO ? OO : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, DO)
    }
  },
  7744: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      e: () => HO,
      g: () => uO
    });
    var TO = MO(4205),
      SO = MO(7749);

    function HO(OO) {
      let {
        action: DO,
        flags: MO
      } = OO;
      return "mid-fire" === DO && 0 !== (MO & TO.d.AltLeftClick)
    }
    const IO = new Set;

    function uO(OO) {
      return IO.add(OO), () => {
        IO.delete(OO)
      }
    }

    function kO(OO) {
      const DO = SO.e[255 & OO];
      if (void 0 === DO) return;
      const MO = OO >>> 8 & 255,
        HO = {
          action: DO,
          down: 0 !== (MO & TO.d.Down),
          flags: MO,
          press: OO >>> 16
        };
      for (const TO of IO) TO(HO)
    }
  },
  44018: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    let TO = null;

    function SO(OO, DO) {
      TO = {
        conn: OO,
        reason: DO
      }
    }

    function HO(OO) {
      var DO;
      const MO = (null === (DO = TO) || void 0 === DO ? void 0 : DO.conn) === OO ? TO.reason : null;
      return TO = null, MO
    }
  },
  41321: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      i: () => kO,
      k: () => uO,
      o: () => aO
    });
    var TO = MO(2612);
    let SO = null,
      HO = 0;
    const IO = new Set;

    function uO() {
      return SO
    }

    function kO() {
      return HO
    }

    function aO(OO) {
      SO = OO, HO++, (0, TO.b)();
      for (const DO of IO) DO()
    }

    function QO(OO) {
      IO.add(OO)
    }
  },
  44095: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => SO
    });
    let TO = {
      fire: () => {},
      close: () => {}
    };

    function SO(OO) {
      TO = OO
    }

    function HO() {
      return TO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);