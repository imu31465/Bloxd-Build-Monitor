export const id = 22;
export const ids = [22];
export const modules = {
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  39982: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      j: () => gU
    });
    var tU = FU(55);

    function aU(UU) {
      return nU(UU, NU)
    }

    function gU(UU) {
      return nU(UU, dU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function nU(UU, uU) {
      const [, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (0 === UU) return;
        const tU = window.setInterval((() => {
          const tU = uU(UU);
          FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
            endsAt: UU,
            value: tU
          }))
        }), 250);
        return () => {
          window.clearInterval(tU)
        }
      }), [UU, uU]), uU(UU)
    }

    function NU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function dU(UU) {
      return Math.max(0, Math.ceil(NU(UU)))
    }
  },
  40031: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    const tU = [{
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

    function aU(UU, uU, FU) {
      const aU = Math.abs(UU - uU),
        gU = Date.now() - FU;
      for (const pU of tU)
        if (UU < pU.maxDist) return aU >= pU.hardUpdateDist || gU > pU.timeBetweenSoftChecks && aU >= pU.softUpdateDist;
      return !1
    }
  },
  41856: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => pU,
      g: () => nU,
      j: () => dU,
      m: () => oU,
      p: () => WU,
      t: () => AU
    });
    const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aU = [0, 1, 2, 0, 2, 3],
      gU = [4, 5];

    function pU(UU, uU, FU, tU, aU) {
      for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
    }

    function nU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
    }

    function NU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 3; gU++) {
        const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
        for (const dU of [-1, 1])
          for (const AU of [-1, 1]) {
            const oU = [FU[0], FU[1], FU[2]];
            oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
            const WU = [aU, aU, aU];
            WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
          }
      }
    }

    function dU(UU, uU, FU, gU, pU) {
      for (let nU = 0; nU < 6; nU++)
        for (const NU of [0, 1]) {
          const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
          for (const [uU, aU] of [
              [NU, AU],
              [dU, AU],
              [dU, oU],
              [NU, oU]
            ])
            for (let NU = 0; NU < 3; NU++) {
              const dU = tU[3 * (4 * nU + uU) + NU],
                AU = tU[3 * (4 * nU + aU) + NU];
              UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
            }
          for (const UU of aU) uU.push(WU + UU)
        }
    }

    function AU(UU, uU, FU) {
      const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
        aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
        gU = [];
      for (let pU = 0; pU < 3; pU++) {
        const nU = (pU + 1) % 3,
          NU = (pU + 2) % 3;
        for (const dU of [UU[nU], uU[nU]])
          for (const AU of [UU[NU], uU[NU]]) {
            const UU = [0, 0, 0],
              uU = [FU, FU, FU];
            UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
          }
      }
      return gU
    }

    function oU(UU, uU, FU) {
      const tU = uU[0][0],
        aU = [],
        gU = [];
      for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function WU(UU, uU, FU, tU) {
      const aU = [],
        gU = [];
      for (const [pU, NU, dU, AU, oU, WU] of uU) nU(aU, gU, [AU + .5, oU + .5, WU + .5], [pU, NU, dU]);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function KU(UU, uU, FU, gU, pU) {
      let [nU, NU, dU] = FU, [AU, oU, WU] = gU;
      const KU = UU.length / 3;
      for (let aU = 4 * pU; aU < 4 * pU + 4; aU++) UU.push(tU[3 * aU] * AU / 2 + nU, tU[3 * aU + 1] * oU / 2 + NU, tU[3 * aU + 2] * WU / 2 + dU);
      for (const tU of aU) uU.push(KU + tU)
    }
  },
  41809: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => nU
    });
    var tU = FU(384),
      aU = FU(36762),
      gU = FU(5294);

    function pU(UU) {
      const uU = (0, gU.c)(UU);
      return (0, tU.ac)(UU, void 0 === uU ? void 0 : (0, aU.displayNameOf)(uU))
    }

    function nU(UU, uU) {
      return UU(pU(uU))
    }
  },
  41812: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      g: () => nU,
      i: () => pU
    });
    var tU = FU(913);
    const aU = "(max-height: 420px), (max-width: 650px)";

    function gU() {
      return (0, tU.d)(aU)
    }

    function pU(UU) {
      return (0, tU.i)(aU, UU)
    }

    function nU() {
      return (0, tU.h)(aU)
    }
  },
  41820: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => gU
    });
    const tU = new WeakMap;

    function aU(UU) {
      let uU = tU.get(UU);
      return uU || (uU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, tU.set(UU, uU)), uU
    }

    function gU(UU, uU) {
      const FU = aU(UU);
      FU.hidden !== uU && (FU.hidden = uU, UU.hidden = uU)
    }

    function pU(UU, uU, FU) {
      const tU = aU(UU);
      tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);