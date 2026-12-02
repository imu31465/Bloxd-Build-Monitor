export const id = 22;
export const ids = [22];
export const modules = {
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  39579: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => RU,
      m: () => DU
    });
    var qU = yU(68);

    function RU(UU) {
      return kU(UU, MU)
    }

    function DU(UU) {
      return kU(UU, ZU)
    }

    function VU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function kU(UU, oU) {
      const [, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        if (0 === UU) return;
        const qU = window.setInterval((() => {
          const qU = oU(UU);
          yU((oU => (null === oU || void 0 === oU ? void 0 : oU.endsAt) === UU && oU.value === qU ? oU : {
            endsAt: UU,
            value: qU
          }))
        }), 250);
        return () => {
          window.clearInterval(qU)
        }
      }), [UU, oU]), oU(UU)
    }

    function MU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function ZU(UU) {
      return Math.max(0, Math.ceil(MU(UU)))
    }
  },
  39602: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU
    });
    const qU = [{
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

    function RU(UU, oU, yU) {
      const RU = Math.abs(UU - oU),
        DU = Date.now() - yU;
      for (const VU of qU)
        if (UU < VU.maxDist) return RU >= VU.hardUpdateDist || DU > VU.timeBetweenSoftChecks && RU >= VU.softUpdateDist;
      return !1
    }
  },
  41417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      f: () => kU
    });
    var qU = yU(411),
      RU = yU(36456),
      DU = yU(5132);

    function VU(UU) {
      const oU = (0, DU.e)(UU);
      return (0, qU.yc)(UU, void 0 === oU ? void 0 : (0, RU.displayNameOf)(oU))
    }

    function kU(UU, oU) {
      return UU(VU(oU))
    }
  },
  41421: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      d: () => kU,
      f: () => VU
    });
    var qU = yU(928);
    const RU = "(max-height: 420px), (max-width: 650px)";

    function DU() {
      return (0, qU.c)(RU)
    }

    function VU(UU) {
      return (0, qU.h)(RU, UU)
    }

    function kU() {
      return (0, qU.e)(RU)
    }
  },
  41426: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    const qU = new WeakMap;

    function RU(UU) {
      let oU = qU.get(UU);
      return oU || (oU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, qU.set(UU, oU)), oU
    }

    function DU(UU, oU) {
      const yU = RU(UU);
      yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
    }

    function VU(UU, oU, yU) {
      const qU = RU(UU);
      qU.x === oU && qU.y === yU || (qU.x = oU, qU.y = yU, UU.style.translate = `${oU}vw ${yU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);