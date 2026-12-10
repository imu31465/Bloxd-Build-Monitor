export const id = 22;
export const ids = [22];
export const modules = {
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  40859: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = [{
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

    function ON(NN, nN, eN) {
      const ON = Math.abs(NN - nN),
        VN = Date.now() - eN;
      for (const uN of tN)
        if (NN < uN.maxDist) return ON >= uN.hardUpdateDist || VN > uN.timeBetweenSoftChecks && ON >= uN.softUpdateDist;
      return !1
    }
  },
  42750: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => uN,
      m: () => KN,
      p: () => FN,
      r: () => rN,
      u: () => dN,
      y: () => fN
    });
    const tN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ON = [0, 1, 2, 0, 2, 3],
      VN = [4, 5];

    function uN(NN, nN, eN, tN, ON) {
      for (let uN = 0; uN < 6; uN++) VN.includes(uN) === ON && LN(NN, nN, eN, tN, uN)
    }

    function KN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 6; ON++) LN(NN, nN, eN, tN, ON)
    }

    function HN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 3; VN++) {
        const [uN, HN] = [(VN + 1) % 3, (VN + 2) % 3];
        for (const FN of [-1, 1])
          for (const fN of [-1, 1]) {
            const rN = [eN[0], eN[1], eN[2]];
            rN[uN] += FN * tN[uN] / 2, rN[HN] += fN * tN[HN] / 2;
            const dN = [ON, ON, ON];
            dN[VN] = tN[VN] + ON, KN(NN, nN, rN, dN)
          }
      }
    }

    function FN(NN, nN, eN, VN, uN) {
      for (let KN = 0; KN < 6; KN++)
        for (const HN of [0, 1]) {
          const [FN, fN, rN] = [HN + 2, HN + 1, (HN + 3) % 4], dN = NN.length / 3;
          for (const [nN, ON] of [
              [HN, fN],
              [FN, fN],
              [FN, rN],
              [HN, rN]
            ])
            for (let HN = 0; HN < 3; HN++) {
              const FN = tN[3 * (4 * KN + nN) + HN],
                fN = tN[3 * (4 * KN + ON) + HN];
              NN.push((FN + (fN - FN) * uN) * VN / 2 + eN[HN])
            }
          for (const NN of ON) nN.push(dN + NN)
        }
    }

    function fN(NN, nN, eN) {
      const tN = [nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2]],
        ON = [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2],
        VN = [];
      for (let uN = 0; uN < 3; uN++) {
        const KN = (uN + 1) % 3,
          HN = (uN + 2) % 3;
        for (const FN of [NN[KN], nN[KN]])
          for (const fN of [NN[HN], nN[HN]]) {
            const NN = [0, 0, 0],
              nN = [eN, eN, eN];
            NN[uN] = ON[uN], nN[uN] = tN[uN] + eN, NN[KN] = FN, NN[HN] = fN, VN.push([NN, nN])
          }
      }
      return VN
    }

    function rN(NN, nN, eN) {
      const tN = nN[0][0],
        ON = [],
        VN = [];
      for (const [uN, HN] of nN) KN(ON, VN, [uN[0] - tN[0], uN[1] - tN[1], uN[2] - tN[2]], HN);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function dN(NN, nN, eN, tN) {
      const ON = [],
        VN = [];
      for (const [uN, HN, FN, fN, rN, dN] of nN) KN(ON, VN, [fN + .5, rN + .5, dN + .5], [uN, HN, FN]);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function LN(NN, nN, eN, VN, uN) {
      let [KN, HN, FN] = eN, [fN, rN, dN] = VN;
      const LN = NN.length / 3;
      for (let ON = 4 * uN; ON < 4 * uN + 4; ON++) NN.push(tN[3 * ON] * fN / 2 + KN, tN[3 * ON + 1] * rN / 2 + HN, tN[3 * ON + 2] * dN / 2 + FN);
      for (const tN of ON) nN.push(LN + tN)
    }
  },
  42715: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      e: () => KN
    });
    var tN = eN(448),
      ON = eN(37438),
      VN = eN(5750);

    function uN(NN) {
      const nN = (0, VN.d)(NN);
      return (0, tN.wc)(NN, void 0 === nN ? void 0 : (0, ON.displayNameOf)(nN))
    }

    function KN(NN, nN) {
      return NN(uN(nN))
    }
  },
  42724: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => KN,
      h: () => uN
    });
    var tN = eN(1236);
    const ON = "(max-height: 420px), (max-width: 650px)";

    function VN() {
      return (0, tN.b)(ON)
    }

    function uN(NN) {
      return (0, tN.i)(ON, NN)
    }

    function KN() {
      return (0, tN.e)(ON)
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);