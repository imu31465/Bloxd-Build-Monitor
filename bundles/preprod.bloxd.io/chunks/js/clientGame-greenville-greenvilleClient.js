export const id = 21;
export const ids = [21];
export const modules = {
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  39555: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => pV,
      g: () => fV
    });
    var tV = PV(70);

    function pV(VV) {
      return SV(VV, gV)
    }

    function fV(VV) {
      return SV(VV, jV)
    }

    function IV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function SV(VV, XV) {
      const [, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (0 === VV) return;
        const tV = window.setInterval((() => {
          const tV = XV(VV);
          PV((XV => (null === XV || void 0 === XV ? void 0 : XV.endsAt) === VV && XV.value === tV ? XV : {
            endsAt: VV,
            value: tV
          }))
        }), 250);
        return () => {
          window.clearInterval(tV)
        }
      }), [VV, XV]), XV(VV)
    }

    function gV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function jV(VV) {
      return Math.max(0, Math.ceil(gV(VV)))
    }
  },
  39595: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    const tV = [{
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

    function pV(VV, XV, PV) {
      const pV = Math.abs(VV - XV),
        fV = Date.now() - PV;
      for (const IV of tV)
        if (VV < IV.maxDist) return pV >= IV.hardUpdateDist || fV > IV.timeBetweenSoftChecks && pV >= IV.softUpdateDist;
      return !1
    }
  },
  41423: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => SV
    });
    var tV = PV(411),
      pV = PV(36454),
      fV = PV(5095);

    function IV(VV) {
      const XV = (0, fV.d)(VV);
      return (0, tV.fc)(VV, void 0 === XV ? void 0 : (0, pV.displayNameOf)(XV))
    }

    function SV(VV, XV) {
      return VV(IV(XV))
    }
  },
  41432: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => SV,
      i: () => IV
    });
    var tV = PV(894);
    const pV = "(max-height: 420px), (max-width: 650px)";

    function fV() {
      return (0, tV.b)(pV)
    }

    function IV(VV) {
      return (0, tV.i)(pV, VV)
    }

    function SV() {
      return (0, tV.e)(pV)
    }
  },
  41440: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => fV
    });
    const tV = new WeakMap;

    function pV(VV) {
      let XV = tV.get(VV);
      return XV || (XV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, tV.set(VV, XV)), XV
    }

    function fV(VV, XV) {
      const PV = pV(VV);
      PV.hidden !== XV && (PV.hidden = XV, VV.hidden = XV)
    }

    function IV(VV, XV, PV) {
      const tV = pV(VV);
      tV.x === XV && tV.y === PV || (tV.x = XV, tV.y = PV, VV.style.translate = `${XV}vw ${PV}vh`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);