export const id = 203;
export const ids = [203];
export const modules = {
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  38415: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => cO,
      B: () => VO,
      F: () => ZO,
      d: () => UO,
      e: () => DO,
      h: () => wO,
      k: () => bO,
      n: () => BO,
      r: () => HO,
      s: () => QO,
      t: () => hO,
      w: () => RO,
      z: () => KO
    });
    var kO = EO(58),
      LO = EO(4692),
      zO = EO(4185),
      nO = EO(24),
      dO = EO(6173);
    const BO = 8,
      HO = "InGameHeaderContainer",
      QO = "TopRightElements",
      hO = "TopRightAlerts";

    function VO(OO) {
      const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const yO = document.querySelector(`.${HO}`),
          EO = document.querySelector(`.${QO}`),
          kO = () => {
            const kO = OO.getBoundingClientRect(),
              LO = yO ? yO.getBoundingClientRect().right : 0,
              nO = EO ? EO.getBoundingClientRect().left : window.innerWidth,
              dO = kO.left < LO + BO,
              HO = kO.right > nO - BO;
            zO(dO || HO)
          };
        kO();
        const LO = new ResizeObserver(kO);
        return LO.observe(OO), yO && LO.observe(yO), EO && LO.observe(EO), () => {
          LO.disconnect()
        }
      }), [OO, yO]), EO
    }
    const tO = `.InGameUi .${HO}`,
      gO = [tO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      wO = `.InGameUi .${QO}`,
      bO = `${wO} .${dO.b}`,
      DO = "cornerPushed",
      UO = 1e3;

    function RO(OO, yO, EO) {
      for (const kO of EO) yO.includes(kO) || OO.observe(kO);
      for (const kO of yO) EO.includes(kO) || OO.unobserve(kO);
      return EO
    }

    function KO(OO, yO) {
      return FO(OO).some((OO => fO(OO, yO)))
    }

    function cO(OO, yO) {
      return FO(OO).some((OO => {
        var EO;
        return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
      }))
    }

    function FO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
    }

    function fO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
    }
    const GO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const kO = new ResizeObserver((() => {
          FO()
        }));
        kO.observe(OO), yO && yO !== OO && kO.observe(yO);
        let dO = [],
          VO = null;

        function DO(OO, yO, EO) {
          HO((kO => kO.top === OO && kO.bottom === yO && kO.belowToasts === EO ? kO : {
            top: OO,
            bottom: yO,
            belowToasts: EO
          }))
        }

        function cO(OO) {
          var EO, kO;
          const LO = null !== (EO = null === yO || void 0 === yO || null === (kO = yO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : 0;
          return Math.ceil(OO + BO / 2) - Math.round(LO)
        }

        function FO() {
          var yO;
          const zO = OO.getBoundingClientRect(),
            nO = Math.ceil(zO.bottom),
            HO = function() {
              var OO, yO;
              const EO = gO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              VO = LO ? document.querySelector(bO) : null;
              const zO = null === (OO = VO) || void 0 === OO ? void 0 : OO.closest(wO),
                nO = null === (yO = VO) || void 0 === yO ? void 0 : yO.closest(`.${hO}`);
              return dO = RO(kO, dO, VO && zO && nO ? [...EO, VO, zO, nO] : EO), EO
            }(),
            QO = function(OO) {
              if (!VO) return null;
              const yO = VO.getBoundingClientRect();
              return yO.height <= 0 ? null : KO(VO, OO) ? cO(yO.bottom) : null
            }(zO),
            UO = HO.filter((OO => {
              const yO = OO.getBoundingClientRect();
              return yO.width > 0 && yO.height > 0 && zO.left < yO.right + BO && zO.right > yO.left - BO
            }));
          if (0 === UO.length && !EO) return void DO(null, nO, QO);
          const FO = HO.find((OO => OO.matches(tO)));
          DO(cO(Math.max(null !== (yO = null === FO || void 0 === FO ? void 0 : FO.getBoundingClientRect().bottom) && void 0 !== yO ? yO : 0, ...UO.map((OO => OO.getBoundingClientRect().bottom)))), nO, QO)
        }
        QO.current = FO;
        const fO = setInterval(FO, UO);
        FO(), window.addEventListener("resize", FO);
        const GO = (0, nO.n)(zO.c, FO);
        return () => {
          QO.current = null, kO.disconnect(), clearInterval(fO), window.removeEventListener("resize", FO), GO()
        }
      }), [OO, yO, EO, LO]), (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [dO.top, dO.belowToasts]), dO
    }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  65138: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      g: () => nO,
      k: () => dO,
      n: () => HO,
      r: () => hO,
      t: () => VO,
      x: () => QO
    });
    const kO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      LO = [0, 1, 2, 0, 2, 3],
      zO = [4, 5];

    function nO(OO, yO, EO, kO, LO) {
      for (let nO = 0; nO < 6; nO++) zO.includes(nO) === LO && tO(OO, yO, EO, kO, nO)
    }

    function dO(OO, yO, EO, kO) {
      for (let LO = 0; LO < 6; LO++) tO(OO, yO, EO, kO, LO)
    }

    function BO(OO, yO, EO, kO, LO) {
      for (let zO = 0; zO < 3; zO++) {
        const [nO, BO] = [(zO + 1) % 3, (zO + 2) % 3];
        for (const HO of [-1, 1])
          for (const QO of [-1, 1]) {
            const hO = [EO[0], EO[1], EO[2]];
            hO[nO] += HO * kO[nO] / 2, hO[BO] += QO * kO[BO] / 2;
            const VO = [LO, LO, LO];
            VO[zO] = kO[zO] + LO, dO(OO, yO, hO, VO)
          }
      }
    }

    function HO(OO, yO, EO, zO, nO) {
      for (let dO = 0; dO < 6; dO++)
        for (const BO of [0, 1]) {
          const [HO, QO, hO] = [BO + 2, BO + 1, (BO + 3) % 4], VO = OO.length / 3;
          for (const [yO, LO] of [
              [BO, QO],
              [HO, QO],
              [HO, hO],
              [BO, hO]
            ])
            for (let BO = 0; BO < 3; BO++) {
              const HO = kO[3 * (4 * dO + yO) + BO],
                QO = kO[3 * (4 * dO + LO) + BO];
              OO.push((HO + (QO - HO) * nO) * zO / 2 + EO[BO])
            }
          for (const OO of LO) yO.push(VO + OO)
        }
    }

    function QO(OO, yO, EO) {
      const kO = [yO[0] - OO[0], yO[1] - OO[1], yO[2] - OO[2]],
        LO = [(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2],
        zO = [];
      for (let nO = 0; nO < 3; nO++) {
        const dO = (nO + 1) % 3,
          BO = (nO + 2) % 3;
        for (const HO of [OO[dO], yO[dO]])
          for (const QO of [OO[BO], yO[BO]]) {
            const OO = [0, 0, 0],
              yO = [EO, EO, EO];
            OO[nO] = LO[nO], yO[nO] = kO[nO] + EO, OO[dO] = HO, OO[BO] = QO, zO.push([OO, yO])
          }
      }
      return zO
    }

    function hO(OO, yO, EO) {
      const kO = yO[0][0],
        LO = [],
        zO = [];
      for (const [nO, BO] of yO) dO(LO, zO, [nO[0] - kO[0], nO[1] - kO[1], nO[2] - kO[2]], BO);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function VO(OO, yO, EO, kO) {
      const LO = [],
        zO = [];
      for (const [nO, BO, HO, QO, hO, VO] of yO) dO(LO, zO, [QO + .5, hO + .5, VO + .5], [nO, BO, HO]);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function tO(OO, yO, EO, zO, nO) {
      let [dO, BO, HO] = EO, [QO, hO, VO] = zO;
      const tO = OO.length / 3;
      for (let LO = 4 * nO; LO < 4 * nO + 4; LO++) OO.push(kO[3 * LO] * QO / 2 + dO, kO[3 * LO + 1] * hO / 2 + BO, kO[3 * LO + 2] * VO / 2 + HO);
      for (const kO of LO) yO.push(tO + kO)
    }
  },
  65324: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    var kO = EO(65316);
    const LO = 5,
      zO = [0, 0, 0],
      nO = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function dO(OO, yO, EO, dO, BO, HO) {
      let [QO, hO, VO] = dO;
      const tO = (QO + .5 - EO[0]) ** 2 + (hO - EO[1]) ** 2 + (VO + .5 - EO[2]) ** 2;
      let gO = null;
      tO <= HO ** 2 && (zO[0] = QO + .5, zO[1] = hO + BO, zO[2] = VO + .5, gO = yO.projectWorldPosToViewport(zO));
      const wO = null !== gO && gO.x > -LO && gO.x < 100 + LO && gO.y > -LO && gO.y < 100 + LO;
      return (0, kO.g)(OO, !wO), wO ? (nO.x = gO.x, nO.y = gO.y, nO.distSq = tO, nO) : null
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  65316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    const kO = new WeakMap;

    function LO(OO) {
      let yO = kO.get(OO);
      return yO || (yO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, kO.set(OO, yO)), yO
    }

    function zO(OO, yO) {
      const EO = LO(OO);
      EO.hidden !== yO && (EO.hidden = yO, OO.hidden = yO)
    }

    function nO(OO, yO, EO) {
      const kO = LO(OO);
      kO.x === yO && kO.y === EO || (kO.x = yO, kO.y = EO, OO.style.translate = `${yO}vw ${EO}vh`)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);