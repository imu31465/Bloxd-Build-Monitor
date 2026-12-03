export const id = 255;
export const ids = [255];
export const modules = {
  36768: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      c: () => TI,
      e: () => QI
    });
    let WI = "/";

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }
    let eI = !1;
    async function gI(II, RI) {
      if (!eI) {
        eI = !0;
        try {
          const [{
            reloadBloxd: WI
          }, {
            NotificationProvider: QI
          }] = await Promise.all([Promise.resolve().then((() => sI(2200))), Promise.resolve().then((() => sI(1703)))]);
          if (!II || !0 === await QI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void WI(RI)
        } catch (WI) {
          console.error("Leaving the replay failed", WI)
        }
        eI = !1
      }
    }
  },
  44364: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      f: () => eI,
      j: () => MI,
      m: () => TI,
      n: () => gI,
      o: () => OI
    });
    let WI = null,
      QI = null;

    function TI(II, RI) {
      return WI = II, QI = null, gI(RI), () => {
        WI === II && (WI = null, QI = null)
      }
    }

    function eI() {
      return null === QI ? null : {
        ...QI
      }
    }

    function gI(II) {
      var RI;
      null !== (RI = WI) && void 0 !== RI && RI(II) && (QI = {
        ...II
      })
    }

    function MI() {
      return "undefined" === typeof location ? null : function(II) {
        const RI = new URLSearchParams(II).get("renderDistanceMax");
        if (null === RI || !/^\d{1,2}$/.test(RI)) return null;
        const sI = Number(RI);
        return sI >= 1 && sI <= 64 ? sI : null
      }(location.search)
    }

    function OI(II, RI) {
      return null === RI ? II : {
        horizontal: Math.min(II.horizontal, RI),
        vertical: II.vertical
      }
    }

    function lI(II, RI) {
      return null === RI ? II : OI(null !== II && void 0 !== II ? II : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, RI)
    }
  },
  44382: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => TI
    });
    let WI = null;

    function QI(II, RI) {
      WI = {
        conn: II,
        reason: RI
      }
    }

    function TI(II) {
      var RI;
      const sI = (null === (RI = WI) || void 0 === RI ? void 0 : RI.conn) === II ? WI.reason : null;
      return WI = null, sI
    }
  },
  39083: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      f: () => MI,
      i: () => gI,
      m: () => OI
    });
    var WI = sI(2461);
    let QI = null,
      TI = 0;
    const eI = new Set;

    function gI() {
      return QI
    }

    function MI() {
      return TI
    }

    function OI(II) {
      QI = II, TI++, (0, WI.e)();
      for (const RI of eI) RI()
    }

    function lI(II) {
      eI.add(II)
    }
  },
  44433: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      i: () => QI
    });
    let WI = {
      fire: () => {},
      close: () => {}
    };

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);