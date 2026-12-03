export const id = 255;
export const ids = [255];
export const modules = {
  36915: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      i: () => gU,
      m: () => aU
    });
    let tU = "/";

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }
    let pU = !1;
    async function nU(UU, uU) {
      if (!pU) {
        pU = !0;
        try {
          const [{
            reloadBloxd: tU
          }, {
            NotificationProvider: aU
          }] = await Promise.all([Promise.resolve().then((() => FU(2155))), Promise.resolve().then((() => FU(1667)))]);
          if (!UU || !0 === await aU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tU(uU)
        } catch (tU) {
          console.error("Leaving the replay failed", tU)
        }
        pU = !1
      }
    }
  },
  44574: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      g: () => pU,
      j: () => NU,
      n: () => gU,
      o: () => nU,
      q: () => dU
    });
    let tU = null,
      aU = null;

    function gU(UU, uU) {
      return tU = UU, aU = null, nU(uU), () => {
        tU === UU && (tU = null, aU = null)
      }
    }

    function pU() {
      return null === aU ? null : {
        ...aU
      }
    }

    function nU(UU) {
      var uU;
      null !== (uU = tU) && void 0 !== uU && uU(UU) && (aU = {
        ...UU
      })
    }

    function NU() {
      return "undefined" === typeof location ? null : function(UU) {
        const uU = new URLSearchParams(UU).get("renderDistanceMax");
        if (null === uU || !/^\d{1,2}$/.test(uU)) return null;
        const FU = Number(uU);
        return FU >= 1 && FU <= 64 ? FU : null
      }(location.search)
    }

    function dU(UU, uU) {
      return null === uU ? UU : {
        horizontal: Math.min(UU.horizontal, uU),
        vertical: UU.vertical
      }
    }

    function AU(UU, uU) {
      return null === uU ? UU : dU(null !== UU && void 0 !== UU ? UU : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, uU)
    }
  },
  44585: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => gU
    });
    let tU = null;

    function aU(UU, uU) {
      tU = {
        conn: UU,
        reason: uU
      }
    }

    function gU(UU) {
      var uU;
      const FU = (null === (uU = tU) || void 0 === uU ? void 0 : uU.conn) === UU ? tU.reason : null;
      return tU = null, FU
    }
  },
  39209: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      e: () => NU,
      i: () => nU,
      l: () => dU
    });
    var tU = FU(2408);
    let aU = null,
      gU = 0;
    const pU = new Set;

    function nU() {
      return aU
    }

    function NU() {
      return gU
    }

    function dU(UU) {
      aU = UU, gU++, (0, tU.e)();
      for (const uU of pU) uU()
    }

    function AU(UU) {
      pU.add(UU)
    }
  },
  44637: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => aU
    });
    let tU = {
      fire: () => {},
      close: () => {}
    };

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);