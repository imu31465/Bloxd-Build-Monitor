export const id = 259;
export const ids = [259];
export const modules = {
  37289: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      f: () => sP,
      i: () => fP
    });
    let AP = "/";

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }
    let SP = !1;
    async function GP(PP, JP) {
      if (!SP) {
        SP = !0;
        try {
          const [{
            reloadBloxd: AP
          }, {
            NotificationProvider: fP
          }] = await Promise.all([Promise.resolve().then((() => RP(2160))), Promise.resolve().then((() => RP(1658)))]);
          if (!PP || !0 === await fP.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void AP(JP)
        } catch (AP) {
          console.error("Leaving the replay failed", AP)
        }
        SP = !1
      }
    }
  },
  45279: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      g: () => SP,
      k: () => lP,
      l: () => sP,
      m: () => GP,
      q: () => wP
    });
    let AP = null,
      fP = null;

    function sP(PP, JP) {
      return AP = PP, fP = null, GP(JP), () => {
        AP === PP && (AP = null, fP = null)
      }
    }

    function SP() {
      return null === fP ? null : {
        ...fP
      }
    }

    function GP(PP) {
      var JP;
      null !== (JP = AP) && void 0 !== JP && JP(PP) && (fP = {
        ...PP
      })
    }

    function lP() {
      return "undefined" === typeof location ? null : function(PP) {
        const JP = new URLSearchParams(PP).get("renderDistanceMax");
        if (null === JP || !/^\d{1,2}$/.test(JP)) return null;
        const RP = Number(JP);
        return RP >= 1 && RP <= 64 ? RP : null
      }(location.search)
    }

    function wP(PP, JP) {
      return null === JP ? PP : {
        horizontal: Math.min(PP.horizontal, JP),
        vertical: PP.vertical
      }
    }

    function IP(PP, JP) {
      return null === JP ? PP : wP(null !== PP && void 0 !== PP ? PP : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, JP)
    }
  },
  45294: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      h: () => sP
    });
    let AP = null;

    function fP(PP, JP) {
      AP = {
        conn: PP,
        reason: JP
      }
    }

    function sP(PP) {
      var JP;
      const RP = (null === (JP = AP) || void 0 === JP ? void 0 : JP.conn) === PP ? AP.reason : null;
      return AP = null, RP
    }
  },
  39617: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      i: () => lP,
      k: () => GP,
      o: () => wP
    });
    var AP = RP(2419);
    let fP = null,
      sP = 0;
    const SP = new Set;

    function GP() {
      return fP
    }

    function lP() {
      return sP
    }

    function wP(PP) {
      fP = PP, sP++, (0, AP.d)();
      for (const JP of SP) JP()
    }

    function IP(PP) {
      SP.add(PP)
    }
  },
  45356: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => fP
    });
    let AP = {
      fire: () => {},
      close: () => {}
    };

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);