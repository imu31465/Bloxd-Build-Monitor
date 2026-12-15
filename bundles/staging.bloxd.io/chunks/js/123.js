export const id = 123;
export const ids = [123];
export const modules = {
  42955: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => nO
    });
    var kO = EO(24);
    let LO = !1;

    function zO() {
      return LO
    }

    function nO(OO) {
      LO !== OO && (LO = OO, kO.l.Bh("replayViewer|videoExportChanged"))
    }
  },
  38404: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => zO,
      h: () => LO
    });
    let kO = "/";

    function LO(OO) {
      kO = OO
    }

    function zO() {
      return kO
    }
    let nO = !1;
    async function dO(OO, yO) {
      if (!nO) {
        nO = !0;
        try {
          const [{
            reloadBloxd: kO
          }, {
            NotificationProvider: LO
          }] = await Promise.all([Promise.resolve().then((() => EO(2158))), Promise.resolve().then((() => EO(1631)))]);
          if (!OO || !0 === await LO.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kO(yO)
        } catch (kO) {
          console.error("Leaving the replay failed", kO)
        }
        nO = !1
      }
    }
  },
  41126: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      h: () => QO,
      k: () => tO,
      n: () => hO
    });
    var kO = EO(404),
      LO = EO(1048),
      zO = EO(1140),
      nO = EO(32);
    const dO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      BO = "playSessionGameNameWithVariation",
      HO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      (0, zO.f)(OO, dO)
    }

    function hO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      return (0, zO.c)(OO, dO)
    }

    function tO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
      const EO = (0, zO.c)(yO, dO),
        QO = function(OO) {
          const yO = OO.getItem(BO);
          return "string" !== typeof yO ? null : yO
        }(yO),
        hO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
        }(yO);
      let VO;
      return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
          const LO = (0, kO.Cb)(OO),
            zO = (0, kO.Cb)(yO),
            nO = (0, kO.Ab)(OO),
            dO = (0, kO.Ab)(yO);
          return !(LO !== zO || !EO) || LO === zO && nO === dO
        }(QO, OO, hO) ? EO : (0, LO.g)(), (0, zO.i)(yO, dO, VO), yO.setItem(BO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).removeItem(HO)
        }(yO), VO
    }
  },
  43032: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      h: () => dO,
      i: () => QO,
      l: () => nO,
      o: () => BO,
      r: () => hO
    });
    var kO = EO(5445);
    let LO = null,
      zO = null;

    function nO(OO, yO) {
      return LO = OO, zO = null, BO(yO), () => {
        LO === OO && (LO = null, zO = null)
      }
    }

    function dO() {
      return null === zO ? null : {
        ...zO
      }
    }

    function BO(OO) {
      var yO;
      null !== (yO = LO) && void 0 !== yO && yO(OO) && (zO = {
        ...OO
      })
    }
    const HO = 1;

    function QO() {
      return function(OO, yO) {
        return null === OO ? yO : null === yO ? OO : Math.min(OO, yO)
      }("undefined" === typeof location ? null : function(OO) {
        const yO = new URLSearchParams(OO).get("renderDistanceMax");
        if (null === yO || !/^\d{1,2}$/.test(yO)) return null;
        const EO = Number(yO);
        return EO >= 1 && EO <= 64 ? EO : null
      }(location.search), (0, kO.k)() ? HO : null)
    }

    function hO(OO, yO) {
      return null === yO ? OO : {
        horizontal: Math.min(OO.horizontal, yO),
        vertical: OO.vertical
      }
    }

    function VO(OO, yO) {
      return null === yO ? OO : hO(null !== OO && void 0 !== OO ? OO : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, yO)
    }
  },
  7275: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      c: () => zO,
      f: () => dO
    });
    var kO = EO(4041),
      LO = EO(7279);

    function zO(OO) {
      let {
        action: yO,
        flags: EO
      } = OO;
      return "mid-fire" === yO && 0 !== (EO & kO.e.AltLeftClick)
    }
    const nO = new Set;

    function dO(OO) {
      return nO.add(OO), () => {
        nO.delete(OO)
      }
    }

    function BO(OO) {
      const yO = LO.d[255 & OO];
      if (void 0 === yO) return;
      const EO = OO >>> 8 & 255,
        zO = {
          action: yO,
          down: 0 !== (EO & kO.e.Down),
          flags: EO,
          press: OO >>> 16
        };
      for (const kO of nO) kO(zO)
    }
  },
  43049: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => zO
    });
    let kO = null;

    function LO(OO, yO) {
      kO = {
        conn: OO,
        reason: yO
      }
    }

    function zO(OO) {
      var yO;
      const EO = (null === (yO = kO) || void 0 === yO ? void 0 : yO.conn) === OO ? kO.reason : null;
      return kO = null, EO
    }
  },
  40608: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      f: () => BO,
      j: () => dO,
      l: () => HO
    });
    var kO = EO(2445);
    let LO = null,
      zO = 0;
    const nO = new Set;

    function dO() {
      return LO
    }

    function BO() {
      return zO
    }

    function HO(OO) {
      LO = OO, zO++, (0, kO.b)();
      for (const yO of nO) yO()
    }

    function QO(OO) {
      nO.add(OO)
    }
  },
  43130: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      d: () => LO
    });
    let kO = {
      fire: () => {},
      close: () => {}
    };

    function LO(OO) {
      kO = OO
    }

    function zO() {
      return kO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);