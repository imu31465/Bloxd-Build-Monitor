export const id = 20;
export const ids = [20];
export const modules = {
  38197: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(45);

    function sJ(JJ) {
      return PJ(JJ, xJ)
    }

    function nJ(JJ) {
      return PJ(JJ, FJ)
    }

    function WJ(JJ) {
      return `${Math.floor(JJ/60)}:${String(JJ%60).padStart(2,"0")}`
    }

    function PJ(JJ, ZJ) {
      const [, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        if (0 === JJ) return;
        const eJ = window.setInterval((() => {
          const eJ = ZJ(JJ);
          cJ((ZJ => (null === ZJ || void 0 === ZJ ? void 0 : ZJ.endsAt) === JJ && ZJ.value === eJ ? ZJ : {
            endsAt: JJ,
            value: eJ
          }))
        }), 250);
        return () => {
          window.clearInterval(eJ)
        }
      }), [JJ, ZJ]), ZJ(JJ)
    }

    function xJ(JJ) {
      return (JJ - performance.now()) / 1e3
    }

    function FJ(JJ) {
      return Math.max(0, Math.ceil(xJ(JJ)))
    }
  },
  38232: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    const eJ = [{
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

    function sJ(JJ, ZJ, cJ) {
      const sJ = Math.abs(JJ - ZJ),
        nJ = Date.now() - cJ;
      for (const WJ of eJ)
        if (JJ < WJ.maxDist) return sJ >= WJ.hardUpdateDist || nJ > WJ.timeBetweenSoftChecks && sJ >= WJ.softUpdateDist;
      return !1
    }
  },
  39983: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(35483),
      nJ = cJ(4588);

    function WJ(JJ) {
      const ZJ = (0, nJ.d)(JJ);
      return (0, eJ.dc)(JJ, void 0 === ZJ ? void 0 : (0, sJ.displayNameOf)(ZJ))
    }

    function PJ(JJ, ZJ) {
      return JJ(WJ(ZJ))
    }
  },
  39988: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => PJ,
      g: () => WJ
    });
    var eJ = cJ(3606);
    const sJ = "(max-height: 420px), (max-width: 650px)";

    function nJ() {
      return (0, eJ.b)(sJ)
    }

    function WJ(JJ) {
      return (0, eJ.g)(sJ, JJ)
    }

    function PJ() {
      return (0, eJ.c)(sJ)
    }
  },
  39994: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ) {
      let ZJ = eJ.get(JJ);
      return ZJ || (ZJ = {
        hidden: JJ.hidden,
        x: NaN,
        y: NaN
      }, eJ.set(JJ, ZJ)), ZJ
    }

    function nJ(JJ, ZJ) {
      const cJ = sJ(JJ);
      cJ.hidden !== ZJ && (cJ.hidden = ZJ, JJ.hidden = ZJ)
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = sJ(JJ);
      eJ.x === ZJ && eJ.y === cJ || (eJ.x = ZJ, eJ.y = cJ, JJ.style.translate = `${ZJ}vw ${cJ}vh`)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);