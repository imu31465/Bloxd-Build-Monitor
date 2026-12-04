export const id = 255;
export const ids = [255];
export const modules = {
  36639: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      f: () => AF,
      g: () => sF
    });
    let KF = "/";

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }
    let uF = !1;
    async function iF(FF, cF) {
      if (!uF) {
        uF = !0;
        try {
          const [{
            reloadBloxd: KF
          }, {
            NotificationProvider: sF
          }] = await Promise.all([Promise.resolve().then((() => IF(2029))), Promise.resolve().then((() => IF(1590)))]);
          if (!FF || !0 === await sF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void KF(cF)
        } catch (KF) {
          console.error("Leaving the replay failed", KF)
        }
        uF = !1
      }
    }
  },
  44192: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      i: () => uF,
      k: () => bF,
      l: () => AF,
      o: () => iF,
      s: () => oF
    });
    let KF = null,
      sF = null;

    function AF(FF, cF) {
      return KF = FF, sF = null, iF(cF), () => {
        KF === FF && (KF = null, sF = null)
      }
    }

    function uF() {
      return null === sF ? null : {
        ...sF
      }
    }

    function iF(FF) {
      var cF;
      null !== (cF = KF) && void 0 !== cF && cF(FF) && (sF = {
        ...FF
      })
    }

    function bF() {
      return "undefined" === typeof location ? null : function(FF) {
        const cF = new URLSearchParams(FF).get("renderDistanceMax");
        if (null === cF || !/^\d{1,2}$/.test(cF)) return null;
        const IF = Number(cF);
        return IF >= 1 && IF <= 64 ? IF : null
      }(location.search)
    }

    function oF(FF, cF) {
      return null === cF ? FF : {
        horizontal: Math.min(FF.horizontal, cF),
        vertical: FF.vertical
      }
    }

    function rF(FF, cF) {
      return null === cF ? FF : oF(null !== FF && void 0 !== FF ? FF : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, cF)
    }
  },
  44198: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => AF
    });
    let KF = null;

    function sF(FF, cF) {
      KF = {
        conn: FF,
        reason: cF
      }
    }

    function AF(FF) {
      var cF;
      const IF = (null === (cF = KF) || void 0 === cF ? void 0 : cF.conn) === FF ? KF.reason : null;
      return KF = null, IF
    }
  },
  38913: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      h: () => bF,
      i: () => iF,
      j: () => oF
    });
    var KF = IF(2313);
    let sF = null,
      AF = 0;
    const uF = new Set;

    function iF() {
      return sF
    }

    function bF() {
      return AF
    }

    function oF(FF) {
      sF = FF, AF++, (0, KF.b)();
      for (const cF of uF) cF()
    }

    function rF(FF) {
      uF.add(FF)
    }
  },
  44237: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      e: () => sF
    });
    let KF = {
      fire: () => {},
      close: () => {}
    };

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);