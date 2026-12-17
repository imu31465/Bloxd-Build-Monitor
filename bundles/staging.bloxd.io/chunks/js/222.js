export const id = 222;
export const ids = [222];
export const modules = {
  42433: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      g: () => fU,
      i: () => lU,
      l: () => HU,
      p: () => AU,
      r: () => tU,
      s: () => zU
    });
    var nU = eU(39368),
      FU = eU(4375),
      OU = eU(4383),
      pU = eU(12883),
      KU = eU(1970),
      TU = eU(6818),
      wU = eU(70),
      qU = eU(91),
      uU = eU(1435);

    function AU() {
      var UU;
      return (0, KU.i)(FU.f, (0, FU.z)()), (0, uU.jsx)(uU.Fragment, {
        children: null === (UU = (0, FU.z)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function lU(UU) {
      var jU;
      let {
        show: eU
      } = UU;
      (0, KU.i)(FU.f, (0, FU.z)());
      const TU = null === (jU = (0, FU.z)()) || void 0 === jU ? void 0 : jU.menu;
      return (0, wU.useEffect)((() => {
        var UU;
        eU || (null === TU || void 0 === TU || null === (UU = TU.onClose) || void 0 === UU || UU.call(TU), (0, OU.l)())
      }), [eU, TU]), (0, wU.useEffect)((() => eU ? (0, pU.f)(OU.t, OU.e) : void 0), [eU]), (0, uU.jsx)(nU.c, {
        showing: eU,
        globallyUniqueKey: "clientGameMenu",
        children: null === TU || void 0 === TU ? void 0 : TU.content
      })
    }
    const JU = new Map;

    function WU(UU) {
      let jU = JU.get(UU);
      return jU || (jU = new TU.d, JU.set(UU, jU)), jU
    }

    function aU(UU) {
      let {
        placement: jU = "bottom"
      } = UU;
      const eU = (0, wU.useRef)(null);
      return (0, wU.useLayoutEffect)((() => WU(jU).claim(eU.current)), [jU]), (0, uU.jsx)("div", {
        ref: eU,
        id: `clientGameHud-${jU}`,
        style: {
          display: "contents"
        }
      })
    }

    function zU(UU) {
      return (0, TU.f)(WU(UU))
    }

    function fU(UU) {
      let {
        children: jU,
        placement: eU = "bottom"
      } = UU;
      const nU = zU(eU);
      return nU ? (0, qU.createPortal)(jU, nU) : null
    }
    const tU = new TU.d;

    function HU() {
      const UU = (0, TU.f)(tU);
      return (0, uU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, uU.jsx)(aU, {
          placement: "topCentre"
        })
      })
    }
  },
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  66388: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      h: () => KU,
      i: () => wU,
      k: () => uU,
      l: () => AU,
      n: () => qU
    });
    const nU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      FU = [0, 1, 2, 0, 2, 3],
      OU = [4, 5];

    function pU(UU, jU, eU, nU, FU) {
      for (let pU = 0; pU < 6; pU++) OU.includes(pU) === FU && lU(UU, jU, eU, nU, pU)
    }

    function KU(UU, jU, eU, nU) {
      for (let FU = 0; FU < 6; FU++) lU(UU, jU, eU, nU, FU)
    }

    function TU(UU, jU, eU, nU, FU) {
      for (let OU = 0; OU < 3; OU++) {
        const [pU, TU] = [(OU + 1) % 3, (OU + 2) % 3];
        for (const wU of [-1, 1])
          for (const qU of [-1, 1]) {
            const uU = [eU[0], eU[1], eU[2]];
            uU[pU] += wU * nU[pU] / 2, uU[TU] += qU * nU[TU] / 2;
            const AU = [FU, FU, FU];
            AU[OU] = nU[OU] + FU, KU(UU, jU, uU, AU)
          }
      }
    }

    function wU(UU, jU, eU, OU, pU) {
      for (let KU = 0; KU < 6; KU++)
        for (const TU of [0, 1]) {
          const [wU, qU, uU] = [TU + 2, TU + 1, (TU + 3) % 4], AU = UU.length / 3;
          for (const [jU, FU] of [
              [TU, qU],
              [wU, qU],
              [wU, uU],
              [TU, uU]
            ])
            for (let TU = 0; TU < 3; TU++) {
              const wU = nU[3 * (4 * KU + jU) + TU],
                qU = nU[3 * (4 * KU + FU) + TU];
              UU.push((wU + (qU - wU) * pU) * OU / 2 + eU[TU])
            }
          for (const UU of FU) jU.push(AU + UU)
        }
    }

    function qU(UU, jU, eU) {
      const nU = [jU[0] - UU[0], jU[1] - UU[1], jU[2] - UU[2]],
        FU = [(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2],
        OU = [];
      for (let pU = 0; pU < 3; pU++) {
        const KU = (pU + 1) % 3,
          TU = (pU + 2) % 3;
        for (const wU of [UU[KU], jU[KU]])
          for (const qU of [UU[TU], jU[TU]]) {
            const UU = [0, 0, 0],
              jU = [eU, eU, eU];
            UU[pU] = FU[pU], jU[pU] = nU[pU] + eU, UU[KU] = wU, UU[TU] = qU, OU.push([UU, jU])
          }
      }
      return OU
    }

    function uU(UU, jU, eU) {
      const nU = jU[0][0],
        FU = [],
        OU = [];
      for (const [pU, TU] of jU) KU(FU, OU, [pU[0] - nU[0], pU[1] - nU[1], pU[2] - nU[2]], TU);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function AU(UU, jU, eU, nU) {
      const FU = [],
        OU = [];
      for (const [pU, TU, wU, qU, uU, AU] of jU) KU(FU, OU, [qU + .5, uU + .5, AU + .5], [pU, TU, wU]);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function lU(UU, jU, eU, OU, pU) {
      let [KU, TU, wU] = eU, [qU, uU, AU] = OU;
      const lU = UU.length / 3;
      for (let FU = 4 * pU; FU < 4 * pU + 4; FU++) UU.push(nU[3 * FU] * qU / 2 + KU, nU[3 * FU + 1] * uU / 2 + TU, nU[3 * FU + 2] * AU / 2 + wU);
      for (const nU of FU) jU.push(lU + nU)
    }
  },
  66585: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(66576);
    const FU = 5,
      OU = [0, 0, 0],
      pU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KU(UU, jU, eU, KU, TU, wU) {
      let [qU, uU, AU] = KU;
      const lU = (qU + .5 - eU[0]) ** 2 + (uU - eU[1]) ** 2 + (AU + .5 - eU[2]) ** 2;
      let JU = null;
      lU <= wU ** 2 && (OU[0] = qU + .5, OU[1] = uU + TU, OU[2] = AU + .5, JU = jU.projectWorldPosToViewport(OU));
      const WU = null !== JU && JU.x > -FU && JU.x < 100 + FU && JU.y > -FU && JU.y < 100 + FU;
      return (0, nU.h)(UU, !WU), WU ? (pU.x = JU.x, pU.y = JU.y, pU.distSq = lU, pU) : null
    }
  },
  66576: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU
    });
    const nU = new WeakMap;

    function FU(UU) {
      let jU = nU.get(UU);
      return jU || (jU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, nU.set(UU, jU)), jU
    }

    function OU(UU, jU) {
      const eU = FU(UU);
      eU.hidden !== jU && (eU.hidden = jU, UU.hidden = jU)
    }

    function pU(UU, jU, eU) {
      const nU = FU(UU);
      nU.x === jU && nU.y === eU || (nU.x = jU, nU.y = eU, UU.style.translate = `${jU}vw ${eU}vh`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);