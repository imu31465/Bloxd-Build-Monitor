export const id = 245;
export const ids = [245];
export const modules = {
  36199: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => vF,
      k: () => oF
    });
    let HF = "/";

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }
    let WF = !1;
    async function tF(FF, jF) {
      if (!WF) {
        WF = !0;
        try {
          const [{
            reloadBloxd: HF
          }, {
            NotificationProvider: oF
          }] = await Promise.all([Promise.resolve().then((() => pF(2007))), Promise.resolve().then((() => pF(1571)))]);
          if (!FF || !0 === await oF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void HF(jF)
        } catch (HF) {
          console.error("Leaving the replay failed", HF)
        }
        WF = !1
      }
    }
  },
  43534: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      f: () => WF,
      j: () => KF,
      k: () => vF,
      o: () => tF,
      r: () => zF
    });
    let HF = null,
      oF = null;

    function vF(FF, jF) {
      return HF = FF, oF = null, tF(jF), () => {
        HF === FF && (HF = null, oF = null)
      }
    }

    function WF() {
      return null === oF ? null : {
        ...oF
      }
    }

    function tF(FF) {
      var jF;
      null !== (jF = HF) && void 0 !== jF && jF(FF) && (oF = {
        ...FF
      })
    }

    function KF() {
      return "undefined" === typeof location ? null : function(FF) {
        const jF = new URLSearchParams(FF).get("renderDistanceMax");
        if (null === jF || !/^\d{1,2}$/.test(jF)) return null;
        const pF = Number(jF);
        return pF >= 1 && pF <= 64 ? pF : null
      }(location.search)
    }

    function zF(FF, jF) {
      return null === jF ? FF : {
        horizontal: Math.min(FF.horizontal, jF),
        vertical: FF.vertical
      }
    }

    function CF(FF, jF) {
      return null === jF ? FF : zF(null !== FF && void 0 !== FF ? FF : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, jF)
    }
  },
  43554: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      g: () => vF
    });
    let HF = null;

    function oF(FF, jF) {
      HF = {
        conn: FF,
        reason: jF
      }
    }

    function vF(FF) {
      var jF;
      const pF = (null === (jF = HF) || void 0 === jF ? void 0 : jF.conn) === FF ? HF.reason : null;
      return HF = null, pF
    }
  },
  38414: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF,
      f: () => KF,
      i: () => tF,
      k: () => zF
    });
    var HF = pF(2233);
    let oF = null,
      vF = 0;
    const WF = new Set;

    function tF() {
      return oF
    }

    function KF() {
      return vF
    }

    function zF(FF) {
      oF = FF, vF++, (0, HF.b)();
      for (const jF of WF) jF()
    }

    function CF(FF) {
      WF.add(FF)
    }
  },
  43605: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => oF
    });
    let HF = {
      fire: () => {},
      close: () => {}
    };

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);