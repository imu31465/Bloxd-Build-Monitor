export const id = 245;
export const ids = [245];
export const modules = {
  36604: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      f: () => fV,
      g: () => pV
    });
    let tV = "/";

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }
    let IV = !1;
    async function SV(VV, XV) {
      if (!IV) {
        IV = !0;
        try {
          const [{
            reloadBloxd: tV
          }, {
            NotificationProvider: pV
          }] = await Promise.all([Promise.resolve().then((() => PV(2068))), Promise.resolve().then((() => PV(1634)))]);
          if (!VV || !0 === await pV.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tV(XV)
        } catch (tV) {
          console.error("Leaving the replay failed", tV)
        }
        IV = !1
      }
    }
  },
  44042: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      i: () => IV,
      m: () => gV,
      o: () => fV,
      s: () => SV,
      t: () => jV
    });
    let tV = null,
      pV = null;

    function fV(VV, XV) {
      return tV = VV, pV = null, SV(XV), () => {
        tV === VV && (tV = null, pV = null)
      }
    }

    function IV() {
      return null === pV ? null : {
        ...pV
      }
    }

    function SV(VV) {
      var XV;
      null !== (XV = tV) && void 0 !== XV && XV(VV) && (pV = {
        ...VV
      })
    }

    function gV() {
      return "undefined" === typeof location ? null : function(VV) {
        const XV = new URLSearchParams(VV).get("renderDistanceMax");
        if (null === XV || !/^\d{1,2}$/.test(XV)) return null;
        const PV = Number(XV);
        return PV >= 1 && PV <= 64 ? PV : null
      }(location.search)
    }

    function jV(VV, XV) {
      return null === XV ? VV : {
        horizontal: Math.min(VV.horizontal, XV),
        vertical: VV.vertical
      }
    }

    function ZV(VV, XV) {
      return null === XV ? VV : jV(null !== VV && void 0 !== VV ? VV : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, XV)
    }
  },
  44056: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => fV
    });
    let tV = null;

    function pV(VV, XV) {
      tV = {
        conn: VV,
        reason: XV
      }
    }

    function fV(VV) {
      var XV;
      const PV = (null === (XV = tV) || void 0 === XV ? void 0 : XV.conn) === VV ? tV.reason : null;
      return tV = null, PV
    }
  },
  38892: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV,
      g: () => gV,
      i: () => SV,
      m: () => jV
    });
    var tV = PV(2312);
    let pV = null,
      fV = 0;
    const IV = new Set;

    function SV() {
      return pV
    }

    function gV() {
      return fV
    }

    function jV(VV) {
      pV = VV, fV++, (0, tV.d)();
      for (const XV of IV) XV()
    }

    function ZV(VV) {
      IV.add(VV)
    }
  },
  44099: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => pV
    });
    let tV = {
      fire: () => {},
      close: () => {}
    };

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);