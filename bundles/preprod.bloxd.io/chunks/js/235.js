export const id = 235;
export const ids = [235];
export const modules = {
  35948: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => PC,
      f: () => aC
    });
    let oC = "/";

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }
    let AC = !1;
    async function KC(CC, DC) {
      if (!AC) {
        AC = !0;
        try {
          const [{
            reloadBloxd: oC
          }, {
            NotificationProvider: aC
          }] = await Promise.all([Promise.resolve().then((() => lC(2004))), Promise.resolve().then((() => lC(1607)))]);
          if (!CC || !0 === await aC.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void oC(DC)
        } catch (oC) {
          console.error("Leaving the replay failed", oC)
        }
        AC = !1
      }
    }
  },
  43269: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      e: () => AC,
      g: () => LC,
      i: () => PC,
      l: () => KC,
      m: () => vC
    });
    let oC = null,
      aC = null;

    function PC(CC, DC) {
      return oC = CC, aC = null, KC(DC), () => {
        oC === CC && (oC = null, aC = null)
      }
    }

    function AC() {
      return null === aC ? null : {
        ...aC
      }
    }

    function KC(CC) {
      var DC;
      null !== (DC = oC) && void 0 !== DC && DC(CC) && (aC = {
        ...CC
      })
    }

    function LC() {
      return "undefined" === typeof location ? null : function(CC) {
        const DC = new URLSearchParams(CC).get("renderDistanceMax");
        if (null === DC || !/^\d{1,2}$/.test(DC)) return null;
        const lC = Number(DC);
        return lC >= 1 && lC <= 64 ? lC : null
      }(location.search)
    }

    function vC(CC, DC) {
      return null === DC ? CC : {
        horizontal: Math.min(CC.horizontal, DC),
        vertical: CC.vertical
      }
    }

    function bC(CC, DC) {
      return null === DC ? CC : vC(null !== CC && void 0 !== CC ? CC : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, DC)
    }
  },
  43282: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      c: () => PC
    });
    let oC = null;

    function aC(CC, DC) {
      oC = {
        conn: CC,
        reason: DC
      }
    }

    function PC(CC) {
      var DC;
      const lC = (null === (DC = oC) || void 0 === DC ? void 0 : DC.conn) === CC ? oC.reason : null;
      return oC = null, lC
    }
  },
  38135: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => LC,
      j: () => KC,
      n: () => vC
    });
    var oC = lC(2223);
    let aC = null,
      PC = 0;
    const AC = new Set;

    function KC() {
      return aC
    }

    function LC() {
      return PC
    }

    function vC(CC) {
      aC = CC, PC++, (0, oC.d)();
      for (const DC of AC) DC()
    }

    function bC(CC) {
      AC.add(CC)
    }
  },
  43329: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      f: () => aC
    });
    let oC = {
      fire: () => {},
      close: () => {}
    };

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);