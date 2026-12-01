export const id = 21;
export const ids = [21];
export const modules = {
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  39019: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      h: () => vF
    });
    var HF = pF(51);

    function oF(FF) {
      return tF(FF, KF)
    }

    function vF(FF) {
      return tF(FF, zF)
    }

    function WF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function tF(FF, jF) {
      const [, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        if (0 === FF) return;
        const HF = window.setInterval((() => {
          const HF = jF(FF);
          pF((jF => (null === jF || void 0 === jF ? void 0 : jF.endsAt) === FF && jF.value === HF ? jF : {
            endsAt: FF,
            value: HF
          }))
        }), 250);
        return () => {
          window.clearInterval(HF)
        }
      }), [FF, jF]), jF(FF)
    }

    function KF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function zF(FF) {
      return Math.max(0, Math.ceil(KF(FF)))
    }
  },
  39047: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    const HF = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function oF(FF, jF, pF) {
      const oF = Math.abs(FF - jF),
        vF = Date.now() - pF;
      for (const WF of HF)
        if (FF < WF.maxDist) return oF >= WF.hardUpdateDist || vF > WF.timeBetweenSoftChecks && oF >= WF.softUpdateDist;
      return !1
    }
  },
  40813: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      c: () => tF
    });
    var HF = pF(362),
      oF = pF(36058),
      vF = pF(4842);

    function WF(FF) {
      const jF = (0, vF.e)(FF);
      return (0, HF.Zb)(FF, void 0 === jF ? void 0 : (0, oF.displayNameOf)(jF))
    }

    function tF(FF, jF) {
      return FF(WF(jF))
    }
  },
  40822: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => tF,
      h: () => WF
    });
    var HF = pF(869);
    const oF = "(max-height: 420px), (max-width: 650px)";

    function vF() {
      return (0, HF.e)(oF)
    }

    function WF(FF) {
      return (0, HF.h)(oF, FF)
    }

    function tF() {
      return (0, HF.g)(oF)
    }
  },
  40825: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    const HF = new WeakMap;

    function oF(FF) {
      let jF = HF.get(FF);
      return jF || (jF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, HF.set(FF, jF)), jF
    }

    function vF(FF, jF) {
      const pF = oF(FF);
      pF.hidden !== jF && (pF.hidden = jF, FF.hidden = jF)
    }

    function WF(FF, jF, pF) {
      const HF = oF(FF);
      HF.x === jF && HF.y === pF || (HF.x = jF, HF.y = pF, FF.style.translate = `${jF}vw ${pF}vh`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);