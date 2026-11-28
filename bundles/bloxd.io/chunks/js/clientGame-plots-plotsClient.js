export const id = 26;
export const ids = [26];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  38352: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => bJ,
      h: () => LJ,
      l: () => AJ,
      n: () => CJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(56),
      PJ = cJ(1447),
      xJ = cJ(1536),
      FJ = cJ(1440),
      iJ = cJ(1308),
      hJ = cJ(1201),
      SJ = cJ(38361),
      RJ = cJ(1317);

    function CJ(JJ) {
      const [ZJ, cJ] = (0, nJ.useState)((() => (0, SJ.j)(JJ)));
      return (0, nJ.useEffect)((() => (cJ((0, SJ.j)(JJ)), (0, SJ.I)((() => {
        cJ((0, SJ.j)(JJ))
      })))), [JJ]), ZJ
    }

    function tJ(JJ, ZJ) {
      "function" === typeof JJ ? JJ(ZJ) : JJ && (JJ.current = ZJ)
    }

    function gJ(JJ) {
      let {
        tutorial: ZJ,
        step: cJ,
        enabled: eJ = !0
      } = JJ;
      const sJ = CJ(ZJ);
      return eJ && sJ === cJ
    }

    function pJ(JJ, ZJ) {
      const cJ = (0, SJ.m)(JJ),
        eJ = cJ.indexOf(ZJ);
      return !cJ.slice(eJ + 1).some((ZJ => (0, SJ.v)(JJ, ZJ)))
    }

    function qJ(JJ, ZJ, cJ, eJ) {
      let {
        tutorial: sJ,
        step: nJ,
        waitForClick: WJ = !1,
        onPrevious: PJ
      } = JJ;
      const xJ = ZJ && (0, SJ.r)(sJ, nJ),
        FJ = ZJ && !pJ(sJ, nJ),
        hJ = WJ ? eJ : cJ;
      let RJ = null;
      xJ ? RJ = () => {
        null === PJ || void 0 === PJ || PJ(), (0, SJ.q)(sJ, nJ)
      } : FJ && (RJ = () => {
        (0, SJ.h)(sJ)
      }), (0, iJ.r)("popup", null !== hJ && void 0 !== hJ ? hJ : cJ, RJ, ZJ && null !== hJ, null, xJ ? void 0 : "controller:menusSkipTutorial")
    }

    function jJ(JJ) {
      let {
        tutorial: ZJ,
        step: cJ,
        text: eJ,
        waitForClick: sJ = !1,
        onPrevious: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, hJ.y)(), PJ = pJ(ZJ, cJ);
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, RJ.jsx)("div", {
          className: "TutorialStepText",
          children: eJ
        }), (0, RJ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, SJ.r)(ZJ, cJ) && (0, RJ.jsx)(xJ.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === nJ || void 0 === nJ || nJ(), (0, SJ.q)(ZJ, cJ)
            },
            children: WJ("tutorial:back")
          }), !sJ && (0, RJ.jsx)(xJ.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, SJ.d)(cJ)
            },
            padDefaultFocus: !0,
            children: WJ(PJ ? "tutorial:done" : "tutorial:next")
          }), !PJ && (0, RJ.jsx)(xJ.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, SJ.h)(ZJ)
            },
            children: WJ("tutorial:skip")
          })]
        })]
      })
    }
    const IJ = 6;

    function wJ(JJ) {
      let {
        rect: ZJ,
        margin: cJ
      } = JJ;
      const eJ = Math.max(0, ZJ.top - cJ),
        sJ = ZJ.bottom + cJ,
        nJ = Math.max(0, ZJ.left - cJ),
        WJ = ZJ.right + cJ;
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: eJ
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sJ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: eJ,
            left: 0,
            width: nJ,
            height: sJ - eJ
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: eJ,
            left: WJ,
            right: 0,
            height: sJ - eJ
          }
        })]
      })
    }

    function LJ(JJ) {
      let {
        target: ZJ,
        placement: cJ,
        boxRef: eJ,
        className: xJ,
        spotlight: iJ = !0,
        spotlightMargin: hJ = IJ,
        children: SJ
      } = JJ;
      const {
        getArrowProps: CJ,
        getTooltipProps: tJ,
        setTooltipRef: gJ,
        setTriggerRef: pJ,
        update: qJ
      } = (0, PJ.e)({
        placement: cJ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hJ]
      });
      (0, nJ.useLayoutEffect)((() => {
        pJ(ZJ)
      }), [ZJ, pJ]);
      const jJ = function(JJ, ZJ) {
        const [cJ, eJ] = (0, nJ.useState)(null);
        return (0, nJ.useEffect)((() => {
          if (!ZJ || !JJ) return void eJ(null);
          let cJ = 0,
            sJ = null;
          const nJ = () => {
            const ZJ = JJ.getBoundingClientRect();
            sJ && ZJ.left === sJ.left && ZJ.top === sJ.top && ZJ.width === sJ.width && ZJ.height === sJ.height || (sJ = ZJ, eJ(ZJ)), cJ = requestAnimationFrame(nJ)
          };
          return nJ(), () => {
            cancelAnimationFrame(cJ)
          }
        }), [JJ, ZJ]), cJ
      }(ZJ, iJ);
      (0, nJ.useEffect)((() => {
        null === qJ || void 0 === qJ || qJ()
      }), [jJ, qJ]), (0, nJ.useEffect)((() => {
        if (iJ || !ZJ || !qJ) return;
        const JJ = new ResizeObserver((() => {
          qJ()
        }));
        return JJ.observe(ZJ), ZJ.parentElement && JJ.observe(ZJ.parentElement), () => {
          JJ.disconnect()
        }
      }), [ZJ, iJ, qJ]), (0, nJ.useEffect)((() => {
        iJ && (null === ZJ || void 0 === ZJ || ZJ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ZJ, iJ]);
      const LJ = (0, nJ.useCallback)((JJ => {
        gJ(JJ), eJ && (eJ.current = JJ)
      }), [gJ, eJ]);
      return (0, WJ.createPortal)((0, RJ.jsxs)(RJ.Fragment, {
        children: [jJ && (0, RJ.jsx)(wJ, {
          rect: jJ,
          margin: hJ
        }), (0, RJ.jsxs)("div", {
          ref: LJ,
          ...tJ({
            className: sJ()("tooltip-container SmallTextLight TutorialStep", xJ)
          }),
          children: [SJ, (0, RJ.jsx)("div", {
            ...CJ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, FJ.h)())
    }
    const AJ = (0, nJ.forwardRef)((function(JJ, ZJ) {
      let {
        placement: cJ = "right",
        children: eJ,
        ...sJ
      } = JJ;
      const WJ = gJ(sJ),
        PJ = (0, nJ.useRef)(null),
        xJ = (0, nJ.useRef)(null);
      qJ(sJ, WJ, PJ, xJ);
      const [FJ, iJ] = (0, nJ.useState)(null), hJ = eJ.ref, SJ = (0, nJ.useCallback)((JJ => {
        xJ.current = JJ, iJ(JJ), tJ(ZJ, JJ), tJ(hJ, JJ)
      }), [ZJ, hJ]);
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, nJ.cloneElement)(eJ, {
          ref: SJ
        }), WJ && (0, RJ.jsx)(LJ, {
          target: FJ,
          placement: cJ,
          boxRef: PJ,
          children: (0, RJ.jsx)(jJ, {
            ...sJ
          })
        })]
      })
    }));

    function bJ(JJ) {
      const ZJ = gJ(JJ),
        cJ = (0, nJ.useRef)(null);
      return qJ(JJ, ZJ, cJ, null), ZJ ? (0, WJ.createPortal)((0, RJ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, RJ.jsx)("div", {
          ref: cJ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, RJ.jsx)(jJ, {
            ...JJ
          })
        })
      }), (0, FJ.h)()) : null
    }
  },
  38239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => xJ,
      i: () => FJ,
      k: () => iJ,
      o: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(4417),
      nJ = cJ(3608),
      WJ = cJ(18);
    const PJ = 8,
      xJ = "InGameHeaderContainer",
      FJ = "TopRightElements";

    function iJ(JJ) {
      const [ZJ] = (0, sJ.b)(), [cJ, nJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const ZJ = document.querySelector(`.${xJ}`),
          cJ = document.querySelector(`.${FJ}`),
          eJ = () => {
            const eJ = JJ.getBoundingClientRect(),
              sJ = ZJ ? ZJ.getBoundingClientRect().right : 0,
              WJ = cJ ? cJ.getBoundingClientRect().left : window.innerWidth,
              xJ = eJ.left < sJ + PJ,
              FJ = eJ.right > WJ - PJ;
            nJ(xJ || FJ)
          };
        eJ();
        const sJ = new ResizeObserver(eJ);
        return sJ.observe(JJ), ZJ && sJ.observe(ZJ), cJ && sJ.observe(cJ), () => {
          sJ.disconnect()
        }
      }), [JJ, ZJ]), cJ
    }
    const hJ = `.InGameUi .${xJ}`,
      SJ = [hJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RJ = 1e3;

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sJ, xJ] = (0, eJ.useState)(null);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const eJ = new ResizeObserver((() => {
          FJ()
        }));
        eJ.observe(JJ), ZJ && ZJ !== JJ && eJ.observe(ZJ);
        let sJ = [];

        function FJ() {
          var nJ, WJ, FJ;
          const iJ = JJ.getBoundingClientRect(),
            RJ = function() {
              const JJ = SJ.map((JJ => document.querySelector(JJ))).filter((JJ => null !== JJ));
              for (const ZJ of JJ) sJ.includes(ZJ) || eJ.observe(ZJ);
              for (const ZJ of sJ) JJ.includes(ZJ) || eJ.unobserve(ZJ);
              return sJ = JJ, JJ
            }(),
            CJ = RJ.filter((JJ => {
              const ZJ = JJ.getBoundingClientRect();
              return ZJ.width > 0 && ZJ.height > 0 && iJ.left < ZJ.right + PJ && iJ.right > ZJ.left - PJ
            }));
          if (0 === CJ.length && !cJ) return void xJ(null);
          const tJ = RJ.find((JJ => JJ.matches(hJ))),
            gJ = Math.max(null !== (nJ = null === tJ || void 0 === tJ ? void 0 : tJ.getBoundingClientRect().bottom) && void 0 !== nJ ? nJ : 0, ...CJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            pJ = null !== (WJ = null === ZJ || void 0 === ZJ || null === (FJ = ZJ.offsetParent) || void 0 === FJ ? void 0 : FJ.getBoundingClientRect().top) && void 0 !== WJ ? WJ : 0;
          xJ(Math.ceil(gJ + PJ / 2) - Math.round(pJ))
        }
        const iJ = setInterval(FJ, RJ);
        FJ(), window.addEventListener("resize", FJ);
        const CJ = (0, WJ.k)(nJ.f, FJ);
        return () => {
          eJ.disconnect(), clearInterval(iJ), window.removeEventListener("resize", FJ), CJ()
        }
      }), [JJ, ZJ, cJ]), sJ
    }
  },
  39548: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      f: () => eJ,
      j: () => PJ,
      l: () => sJ,
      n: () => WJ,
      r: () => nJ
    });
    const eJ = 1.001,
      sJ = .501,
      nJ = .025,
      WJ = .75,
      PJ = .08,
      xJ = 4;

    function FJ() {
      const JJ = sJ,
        ZJ = nJ,
        cJ = JJ - ZJ / 2,
        eJ = (2 * JJ - 2 * ZJ) / (2 * xJ - 1),
        WJ = [];
      for (const sJ of [-cJ, cJ])
        for (const nJ of [-cJ, cJ])
          for (let cJ = 0; cJ < xJ; cJ++) {
            const PJ = -JJ + ZJ + eJ * (2 * cJ + .5);
            WJ.push([eJ, ZJ, ZJ, PJ, sJ, nJ]), WJ.push([ZJ, eJ, ZJ, sJ, PJ, nJ]), WJ.push([ZJ, ZJ, eJ, sJ, nJ, PJ])
          }
      for (const sJ of [-cJ, cJ])
        for (const JJ of [-cJ, cJ])
          for (const eJ of [-cJ, cJ]) WJ.push([ZJ, ZJ, ZJ, sJ, JJ, eJ]);
      return WJ
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  40025: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      e: () => PJ,
      f: () => xJ
    });
    const eJ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sJ = [0, 1, 2, 0, 2, 3],
      nJ = [4, 5];

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      for (let WJ = 0; WJ < 6; WJ++) nJ.includes(WJ) === sJ && FJ(JJ, ZJ, cJ, eJ, WJ)
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0; sJ < 6; sJ++) FJ(JJ, ZJ, cJ, eJ, sJ)
    }

    function xJ(JJ, ZJ, cJ, nJ, WJ) {
      for (let PJ = 0; PJ < 6; PJ++)
        for (const xJ of [0, 1]) {
          const [FJ, iJ, hJ] = [xJ + 2, xJ + 1, (xJ + 3) % 4], SJ = JJ.length / 3;
          for (const [ZJ, sJ] of [
              [xJ, iJ],
              [FJ, iJ],
              [FJ, hJ],
              [xJ, hJ]
            ])
            for (let xJ = 0; xJ < 3; xJ++) {
              const FJ = eJ[3 * (4 * PJ + ZJ) + xJ],
                iJ = eJ[3 * (4 * PJ + sJ) + xJ];
              JJ.push((FJ + (iJ - FJ) * WJ) * nJ / 2 + cJ[xJ])
            }
          for (const JJ of sJ) ZJ.push(SJ + JJ)
        }
    }

    function FJ(JJ, ZJ, cJ, nJ, WJ) {
      let [PJ, xJ, FJ] = cJ, [iJ, hJ, SJ] = nJ;
      const RJ = JJ.length / 3;
      for (let sJ = 4 * WJ; sJ < 4 * WJ + 4; sJ++) JJ.push(eJ[3 * sJ] * iJ / 2 + PJ, eJ[3 * sJ + 1] * hJ / 2 + xJ, eJ[3 * sJ + 2] * SJ / 2 + FJ);
      for (const eJ of sJ) ZJ.push(RJ + eJ)
    }
  },
  41168: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      f: () => xJ,
      j: () => WJ,
      k: () => FJ,
      n: () => iJ
    });
    var eJ = cJ(41170),
      sJ = cJ(40025);
    const nJ = .35,
      WJ = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      PJ = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      xJ = [.95, .2, .15];
    class FJ {
      constructor() {
        this.groups = []
      }
      add(JJ, ZJ, cJ, sJ, nJ) {
        let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eJ.b;
        for (const eJ of this.groups)
          if (SJ(eJ, sJ, nJ)) return eJ.cells.push(JJ, ZJ, cJ), void eJ.boxes.push(WJ);
        this.groups.push({
          rgb: sJ,
          look: nJ,
          cells: [JJ, ZJ, cJ],
          boxes: [WJ]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class iJ {
      constructor(JJ) {
        this.api = JJ, this.shown = []
      }
      show(JJ) {
        const ZJ = [];
        for (const cJ of JJ) {
          const JJ = this.shown.findIndex((JJ => {
            let {
              group: ZJ
            } = JJ;
            return SJ(ZJ, cJ.rgb, cJ.look) && RJ(ZJ, cJ)
          })); - 1 === JJ ? ZJ.push(this.build(cJ)) : (ZJ.push(this.shown[JJ]), this.shown.splice(JJ, 1))
        }
        this.dispose(), this.shown = ZJ
      }
      dispose() {
        for (const {
            meshes: JJ
          }
          of this.shown)
          for (const ZJ of JJ) this.api.disposeGameMesh(ZJ);
        this.shown = []
      }
      build(JJ) {
        const {
          rgb: ZJ,
          look: cJ,
          boxes: eJ
        } = JJ, WJ = [ZJ[0] + (1 - ZJ[0]) * nJ, ZJ[1] + (1 - ZJ[1]) * nJ, ZJ[2] + (1 - ZJ[2]) * nJ], PJ = [this.buildMesh(JJ.cells, ZJ, cJ.alpha, ((JJ, ZJ, sJ, nJ) => {
          hJ(JJ, ZJ, sJ, eJ[nJ], cJ.size, !1)
        })), this.buildMesh(JJ.cells, WJ, cJ.alpha, ((JJ, ZJ, sJ, nJ) => {
          hJ(JJ, ZJ, sJ, eJ[nJ], cJ.size, !0)
        }))];
        return cJ.crossed && PJ.push(this.buildMesh(JJ.cells, ZJ, .9, ((JJ, ZJ, eJ) => {
          (0, sJ.f)(JJ, ZJ, eJ, cJ.size + .01, .12)
        }))), {
          group: JJ,
          meshes: PJ
        }
      }
      buildMesh(JJ, ZJ, cJ, eJ) {
        const sJ = [JJ[0], JJ[1], JJ[2]],
          nJ = [],
          WJ = [];
        for (let PJ = 0; PJ < JJ.length; PJ += 3) eJ(nJ, WJ, [JJ[PJ] - sJ[0] + .5, JJ[PJ + 1] - sJ[1] + .5, JJ[PJ + 2] - sJ[2] + .5], PJ / 3);
        return this.api.createGameMesh({
          positions: nJ,
          indices: WJ
        }, {
          rgb: [ZJ[0], ZJ[1], ZJ[2]],
          alpha: cJ
        }, sJ)
      }
    }

    function hJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      for (let PJ = 0; PJ < eJ.length; PJ += 6) {
        const xJ = [0, 0, 0],
          FJ = [0, 0, 0];
        for (let JJ = 0; JJ < 3; JJ++) xJ[JJ] = cJ[JJ] + ((eJ[PJ + JJ] + eJ[PJ + JJ + 3]) / 2 - .5) * nJ, FJ[JJ] = (eJ[PJ + JJ + 3] - eJ[PJ + JJ]) * nJ;
        (0, sJ.d)(JJ, ZJ, xJ, FJ, WJ)
      }
    }

    function SJ(JJ, ZJ, cJ) {
      return JJ.rgb[0] === ZJ[0] && JJ.rgb[1] === ZJ[1] && JJ.rgb[2] === ZJ[2] && JJ.look === cJ
    }

    function RJ(JJ, ZJ) {
      if (JJ.cells.length !== ZJ.cells.length) return !1;
      for (let cJ = 0; cJ < JJ.cells.length; cJ++)
        if (JJ.cells[cJ] !== ZJ.cells[cJ]) return !1;
      return JJ.boxes.every(((JJ, cJ) => JJ === ZJ.boxes[cJ]))
    }
  },
  41173: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => he
    });
    const eJ = [0, 90, 180, 270],
      sJ = "plotsblueprint";
    var nJ = cJ(45),
      WJ = cJ(3511),
      PJ = cJ(16),
      xJ = cJ(1532),
      FJ = cJ(2149),
      iJ = cJ(1201),
      hJ = cJ(1116),
      SJ = cJ.n(hJ),
      RJ = cJ(1748),
      CJ = cJ(41180),
      tJ = cJ(38177),
      gJ = cJ(1409),
      pJ = cJ(2072),
      qJ = cJ(2143),
      jJ = cJ(4740),
      IJ = cJ(1880);

    function wJ() {}
    const LJ = (0, nJ.createContext)({
      hint: null,
      journalRef: wJ,
      placementCardRef: wJ,
      buildRef: wJ
    });
    var AJ = cJ(18);
    const bJ = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      EJ = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      HJ = ["small", "medium", "large"].flatMap((JJ => bJ.flat().filter((ZJ => EJ[ZJ].tier === JJ))));

    function aJ(JJ) {
      return EJ[JJ]
    }
    const vJ = new Map(bJ.flatMap((JJ => JJ.slice(1).map(((ZJ, cJ) => [ZJ, JJ[cJ]])))));

    function zJ(JJ) {
      var ZJ;
      return null !== (ZJ = vJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
    const QJ = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function VJ(JJ, ZJ) {
      const cJ = new Set(JJ),
        eJ = function(JJ) {
          const ZJ = new Set(JJ);
          return new Set(HJ.filter((JJ => {
            const cJ = zJ(JJ);
            return null === cJ || ZJ.has(cJ)
          })))
        }(cJ);
      return HJ.map((JJ => {
        const sJ = JJ === ZJ;
        if (cJ.has(JJ)) return {
          id: JJ,
          active: sJ,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const nJ = QJ[JJ],
          WJ = void 0 === nJ || nJ.firstBuild && cJ.size > 0 ? null : nJ.key;
        return eJ.has(JJ) ? {
          id: JJ,
          active: sJ,
          note: WJ,
          state: "open",
          unlockedBy: null
        } : {
          id: JJ,
          active: sJ,
          note: WJ,
          state: "locked",
          unlockedBy: zJ(JJ)
        }
      }))
    }
    const GJ = "plotsJournalChanged";
    class kJ {
      constructor(JJ, ZJ) {
        this.api = JJ, this.placement = ZJ, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Eh(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = JJ => {
          this.placement.start(JJ), (0, WJ.n)()
        }, this.putAway = () => {
          this.api.sendCommand(`${sJ} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      yh(JJ) {
        let [, ZJ, cJ] = JJ;
        this.pages = VJ(ZJ, cJ), AJ.j.ph(GJ, this.pages, !0)
      }
      openFromServer(JJ) {
        let [, ZJ] = JJ;
        this.openRequested = ZJ, this.rh()
      }
      rh() {
        const JJ = this.openRequested;
        null === JJ || PJ.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, RJ.l)() || (0, IJ.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = JJ, (0, WJ.C)()))
      }
      Eh(JJ) {
        this.reported.has(JJ) || (this.reported.add(JJ), this.api.sendCommand(`${sJ} report ${JJ}`))
      }
    }
    var dJ = cJ(1317);
    const MJ = "KeyJ";

    function YJ(JJ) {
      let {
        journal: ZJ
      } = JJ;
      const cJ = (0, xJ.h)(GJ, ZJ.getPages()),
        {
          isTouchScreen: eJ
        } = (0, PJ.n)(["isTouchScreen"]),
        {
          t: sJ
        } = (0, iJ.y)(),
        FJ = (0, nJ.useContext)(LJ),
        hJ = null !== cJ;
      return (0, nJ.useEffect)((() => hJ ? (0, CJ.e)(MJ) : void 0), [hJ]), (0, jJ.c)((JJ => hJ && JJ.code === MJ && !JJ.repeat && !(0, IJ.isTypingInInput)()), (JJ => {
        (0, RJ.u)(JJ, !0, WJ.C)
      })), null === cJ ? null : (0, dJ.jsx)(tJ.g, {
        placement: "topRight",
        children: (0, dJ.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, dJ.jsxs)("button", {
            ref: FJ.journalRef,
            type: "button",
            className: SJ()("PlotsJournalButton SmallTextBold", {
              Touch: eJ
            }),
            onClick: WJ.C,
            children: [(0, dJ.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, dJ.jsx)(pJ.b, {
                itemName: "Book",
                amount: 0
              })
            }), sJ("plotsGame:journalButton"), !eJ && (0, dJ.jsx)(qJ.b, {
              className: "PlotsJournalButtonKey",
              keyCode: MJ
            }), "openJournal" === FJ.hint && (0, dJ.jsx)(gJ.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var uJ = cJ(5835);
    const OJ = [0, 90, 180, 270],
      KJ = /^(meta\|rot\d)\|([lrud]+)$/,
      lJ = "nesw",
      NJ = /^meta\|([nesw]*)\|?(Stacked)?$/,
      yJ = function(JJ) {
        const ZJ = new WeakMap;
        return (cJ, eJ) => {
          let sJ = ZJ.get(cJ);
          return void 0 === sJ && (sJ = JJ(cJ, eJ), ZJ.set(cJ, sJ)), sJ
        }
      }((JJ => new DJ(JJ)));
    class DJ {
      constructor(JJ) {
        this.blockMetadata = JJ, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ZJ = new Set(Object.keys(JJ).map((ZJ => JJ[ZJ].id)));
        ZJ.add(0), this.maxBlockId = Math.max(...ZJ)
      }
      static
      for (JJ) {
        return yJ(JJ)
      }
      getBlockIdMapping(JJ, ZJ) {
        const cJ = this.getBlockIdMappingKey(JJ, ZJ);
        let eJ = this.blockIdMappings.get(cJ);
        return void 0 === eJ && OJ.includes(JJ) && (eJ = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, JJ, ZJ), this.blockIdMappings.set(cJ, eJ)), eJ
      }
      turnBlockId(JJ, ZJ, cJ) {
        return this.mapBlockId(this.blockMetadata[JJ], ZJ, this.getRotationMapping(ZJ, cJ), cJ)
      }
      getBlockIdMappingKey(JJ, ZJ) {
        return `r${JJ}|m${Number(ZJ)}`
      }
      createBlockIdMapping(JJ, ZJ, cJ, eJ) {
        const sJ = new Uint16Array(ZJ + 1),
          nJ = this.getRotationMapping(cJ, eJ);
        for (const WJ in JJ) {
          const ZJ = JJ[WJ];
          sJ[ZJ.id] = this.mapBlockId(ZJ, cJ, nJ, eJ)
        }
        return sJ
      }
      getRotationMapping(JJ, ZJ) {
        const cJ = Math.round(JJ / 90),
          eJ = new Uint8Array(4);
        for (let sJ = 0; sJ < 4; sJ++) eJ[sJ] = (4 + sJ - cJ) % 4;
        if (ZJ) {
          let JJ = eJ[0];
          eJ[0] = eJ[1], eJ[1] = JJ, JJ = eJ[2], eJ[2] = eJ[3], eJ[3] = JJ
        }
        return eJ
      }
      mapBlockId(JJ, ZJ, cJ, eJ) {
        var sJ;
        const {
          blockMetadata: nJ
        } = this, WJ = Math.round(ZJ / 90), {
          id: PJ,
          meta: xJ
        } = JJ, {
          rot: FJ,
          rootName: iJ,
          metaStr: hJ
        } = xJ;
        let SJ;
        const [, RJ, CJ] = null !== (sJ = NJ.exec(hJ)) && void 0 !== sJ ? sJ : [];
        if (void 0 !== RJ) {
          var tJ, gJ;
          SJ = null !== (tJ = null === (gJ = nJ[`${iJ}|meta|${[lJ.split("").filter(((JJ,ZJ)=>RJ.split("").some((JJ=>{const cJ=lJ.indexOf(JJ);return((eJ?3-cJ:cJ)+WJ)%4===ZJ})))).join(""),CJ].filter(Boolean).join("|")}`]) || void 0 === gJ ? void 0 : gJ.id) && void 0 !== tJ ? tJ : PJ
        } else if (null === FJ) SJ = PJ;
        else {
          var pJ, qJ;
          const JJ = cJ[FJ - 1] + 1;
          let ZJ = hJ.replace(`rot${FJ}`, `rot${JJ}`);
          eJ && xJ.stairsCorner && (ZJ = ZJ.replace(/(Left|Right)$/, (JJ => "Left" === JJ ? "Right" : "Left"))), eJ && "Chest" === iJ && (ZJ = ZJ.replace(/\|(left|right)$/, ((JJ, ZJ) => "left" === ZJ ? "|right" : "|left")));
          const sJ = KJ.exec(ZJ);
          if (eJ && null !== sJ) {
            const JJ = "lrud".split("").filter((JJ => sJ[2].includes("l" === JJ ? "r" : "r" === JJ ? "l" : JJ)));
            ZJ = `${sJ[1]}|${JJ.join("")}`
          }
          const WJ = `${iJ}|${ZJ}`;
          if (SJ = null !== (pJ = null === (qJ = nJ[WJ]) || void 0 === qJ ? void 0 : qJ.id) && void 0 !== pJ ? pJ : null, null === SJ) {
            const JJ = nJ[iJ];
            SJ = JJ.rootMetaDesc === WJ ? JJ.id : PJ
          }
        }
        return SJ
      }
    }

    function BJ(JJ, ZJ, cJ) {
      let {
        xRotationMappedOrigin: eJ,
        shouldSwapXZ: sJ
      } = cJ;
      const nJ = sJ ? ZJ : JJ;
      return null === eJ ? nJ : eJ - nJ
    }

    function rJ(JJ, ZJ, cJ) {
      let {
        zRotationMappedOrigin: eJ,
        shouldSwapXZ: sJ
      } = cJ;
      const nJ = sJ ? JJ : ZJ;
      return null === eJ ? nJ : eJ - nJ
    }
    const mJ = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      fJ = new Map;

    function XJ(JJ, ZJ) {
      const cJ = `${JJ}|${ZJ}`;
      let eJ = fJ.get(cJ);
      if (void 0 === eJ) {
        const {
          size: sJ,
          palette: nJ,
          layers: WJ
        } = mJ[JJ], PJ = 90 === ZJ || 270 === ZJ, [xJ, FJ] = PJ ? [sJ[2], sJ[0]] : [sJ[0], sJ[2]], iJ = function(JJ, ZJ, cJ) {
          let eJ = null,
            sJ = null,
            nJ = !1;
          switch (JJ) {
            case 0:
              break;
            case 90:
              eJ = ZJ - 1, nJ = !0;
              break;
            case 180:
              eJ = ZJ - 1, sJ = cJ - 1;
              break;
            case 270:
              sJ = cJ - 1, nJ = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${JJ}`)
          }
          return {
            xRotationMappedOrigin: eJ,
            zRotationMappedOrigin: sJ,
            shouldSwapXZ: nJ
          }
        }(ZJ, xJ, FJ), hJ = DJ.for(uJ.k), SJ = nJ.map((JJ => (0, uJ.g)(hJ.turnBlockId((0, uJ.m)(JJ), ZJ, !1)))), RJ = [];
        WJ.forEach(((JJ, ZJ) => {
          JJ.split(" ").forEach(((JJ, cJ) => {
            for (let eJ = 0; eJ < JJ.length; eJ++)
              if ("." !== JJ[eJ]) {
                const sJ = [BJ(eJ, cJ, iJ), ZJ, rJ(eJ, cJ, iJ)];
                RJ.push({
                  offset: sJ,
                  block: SJ[JJ.charCodeAt(eJ) - "a".charCodeAt(0)]
                })
              }
          }))
        })), eJ = {
          size: [xJ, sJ[1], FJ],
          cells: RJ
        }, fJ.set(cJ, eJ)
      }
      return eJ
    }
    const UJ = "plotsBuildProgressChanged",
      TJ = new Map;

    function oJ(JJ, ZJ, cJ) {
      let eJ = 0,
        sJ = 0;
      return function(JJ) {
        let ZJ = TJ.get(JJ);
        if (void 0 === ZJ) {
          const eJ = [];
          for (const {
              offset: ZJ
            }
            of XJ(JJ, 0).cells) {
            var cJ;
            eJ[ZJ[1]] = (null !== (cJ = eJ[ZJ[1]]) && void 0 !== cJ ? cJ : 0) + 1
          }
          ZJ = eJ, TJ.set(JJ, ZJ)
        }
        return ZJ
      }(JJ).forEach(((JJ, cJ) => {
        eJ += JJ, cJ > ZJ && (sJ += JJ)
      })), {
        id: JJ,
        filled: eJ - sJ - cJ,
        total: eJ
      }
    }
    class JZ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(JJ) {
        this.shown = JJ, this.topOpen = 0, null === JJ && this.ph(null)
      }
      update(JJ, ZJ, cJ) {
        const eJ = this.shown;
        null !== eJ && (JJ >= ZJ && (this.topOpen = cJ), this.ph(oJ(eJ.id, ZJ - eJ.y, JJ >= ZJ ? cJ : this.topOpen + cJ)))
      }
      ph(JJ) {
        const ZJ = this.progress;
        (null === JJ || void 0 === JJ ? void 0 : JJ.id) === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.id) && (null === JJ || void 0 === JJ ? void 0 : JJ.filled) === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.filled) && (null === JJ || void 0 === JJ ? void 0 : JJ.total) === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.total) || (this.progress = JJ, AJ.j.ph(UJ, JJ, !0))
      }
    }
    const ZZ = "plotsPlotChanged",
      cZ = "plotsGuideChanged",
      eZ = "plotsGuideDone";
    class sZ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(JJ) {
        this.plot = JJ, AJ.j.ph(ZZ, JJ, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(JJ) {
        this.guide = JJ, AJ.j.ph(cZ, JJ, !0)
      }
      receiveGuideDone() {
        AJ.j.ph(eZ, void 0, !0)
      }
    }
    var nZ = cJ(1308),
      WZ = cJ(40075),
      PZ = cJ(38352),
      xZ = cJ(1564);

    function FZ(JJ) {
      let {
        onSkip: ZJ,
        className: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, iJ.y)();
      return (0, dJ.jsx)("button", {
        type: "button",
        className: SJ()("PlotsGuideSkipButton", cJ),
        ...(0, xZ.g)(ZJ, "pointerup"),
        children: eJ("tutorial:skip")
      })
    }

    function iZ(JJ) {
      let {
        target: ZJ,
        placement: cJ,
        spotlight: eJ = null,
        children: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, iJ.y)(), PJ = (0, nJ.useRef)(ZJ);
      return PJ.current = ZJ, (0, nZ.r)("popup", PJ, null === eJ ? null : eJ.onSkip, null !== eJ, null, "controller:menusSkipTutorial"), (0, dJ.jsxs)(PZ.h, {
        target: ZJ,
        placement: cJ,
        className: SJ()("PlotsGuideBubble", {
          Passive: null === eJ
        }),
        spotlight: null !== eJ,
        spotlightMargin: 30,
        children: [(0, dJ.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, dJ.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: WZ,
            alt: "",
            draggable: !1
          }), (0, dJ.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: WJ("plotsGame:maverickName")
          }), null !== eJ && (0, dJ.jsx)(FZ, {
            onSkip: eJ.onSkip
          })]
        }), (0, dJ.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: sJ
        })]
      })
    }

    function hZ(JJ) {
      let {
        className: ZJ,
        icon: cJ,
        title: eJ,
        children: sJ
      } = JJ;
      return (0, dJ.jsxs)("div", {
        className: SJ()("PlotsCard", ZJ),
        role: "status",
        children: [(0, dJ.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, dJ.jsx)(gJ.e, {
            name: cJ
          })
        }), (0, dJ.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, dJ.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: eJ
          }), sJ]
        })]
      })
    }

    function SZ(JJ) {
      let {
        progress: ZJ,
        goal: cJ
      } = JJ;
      const eJ = Math.min(ZJ, cJ);
      return (0, dJ.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, dJ.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": cJ,
          "aria-valuenow": eJ,
          children: (0, dJ.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${eJ/cJ})`
            }
          })
        }), (0, dJ.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [eJ, "/", cJ]
        })]
      })
    }

    function RZ(JJ) {
      let {
        progress: ZJ,
        guide: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, iJ.y)(), {
        isTouchScreen: sJ
      } = (0, PJ.n)(["isTouchScreen"]), nJ = ZJ.filled < 5;
      return (0, dJ.jsxs)(dJ.Fragment, {
        children: [(nJ || ZJ.total - ZJ.filled <= 5) && (0, dJ.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, dJ.jsx)("div", {
            ref: cJ.bindHand,
            className: "PlotsGuideHand",
            children: (0, dJ.jsx)(gJ.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, dJ.jsx)(tJ.g, {
          placement: "bottom",
          children: (0, dJ.jsxs)(hZ, {
            icon: "hammer",
            title: eJ(aJ(ZJ.id).displayName.translationKey),
            children: [nJ && (0, dJ.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: sJ ? eJ("plotsGame:guideBuildTouch") : CZ(eJ)
            }), (0, dJ.jsx)(SZ, {
              progress: ZJ.filled,
              goal: ZJ.total
            })]
          })
        })]
      })
    }

    function CZ(JJ) {
      const ZJ = FJ.u["alt-fire"][0];
      return "Mouse3" === ZJ ? JJ("plotsGame:guideBuildRightClick") : JJ("plotsGame:guideBuildKeys", {
        key: (0, FJ.p)(ZJ)
      })
    }

    function tZ() {
      return (0, dJ.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, dJ.jsx)(gJ.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var gZ = cJ(1325),
      pZ = cJ(3742),
      qZ = cJ(39906),
      jZ = cJ(39671),
      IZ = cJ(38407),
      wZ = cJ(5866),
      LZ = cJ(5878),
      AZ = cJ(378),
      bZ = cJ(39314);
    const EZ = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      HZ = [...IZ.c.blockRemoveActionRoots, ...jZ.c, ...wZ.d, "Board", "Code Block", "Custom Lobby Block"],
      aZ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let vZ = null;

    function zZ() {
      return vZ ??= function() {
        const JJ = QZ(),
          ZJ = Math.max(...JJ.map((JJ => uJ.k[JJ].id))) + 1,
          cJ = new Int32Array(ZJ),
          eJ = new Int32Array(ZJ),
          sJ = new Uint8Array(ZJ).fill(1),
          nJ = new Uint8Array(ZJ),
          WJ = new Uint8Array(ZJ),
          PJ = new Array(ZJ).fill("Air"),
          xJ = new Map,
          FJ = JJ => {
            let ZJ = xJ.get(JJ);
            return void 0 === ZJ && (ZJ = xJ.size + 1, xJ.set(JJ, ZJ)), ZJ
          },
          iJ = new Set(HZ);
        for (const SJ of JJ) {
          var hJ;
          const {
            id: JJ,
            meta: ZJ,
            altActionable: xJ,
            canBePlacedOver: RJ
          } = uJ.k[SJ];
          cJ[JJ] = FJ(VZ(SJ));
          const CJ = ZJ.stairsCorner;
          if (null === CJ) eJ[JJ] = cJ[JJ];
          else {
            const cJ = CJ.endsWith("Right");
            eJ[JJ] = FJ(`${ZJ.rootName}|rot${cJ?ZJ.rot%4+1:ZJ.rot}|${ZJ.halfblockPlacement}|${CJ.replace("Right","Left")}`)
          }
          sJ[JJ] = RJ ? 1 : 0, nJ[JJ] = xJ || null !== ZJ.open || SJ in bZ.d || iJ.has(ZJ.rootName) || void 0 !== (0, jZ.d)(ZJ.rootName) ? 1 : 0;
          const {
            rootName: tJ
          } = ZJ;
          WJ[JJ] = null !== ZJ.open || jZ.c.includes(tJ) || tJ.includes("Bookshelf") || tJ.includes("Mailbox") ? 1 : 0, PJ[JJ] = null !== (hJ = (0, qZ.f)(JJ)) && void 0 !== hJ ? hJ : tJ
        }
        return {
          kinds: cJ,
          shapes: eJ,
          empty: sJ,
          inUse: nJ,
          ownAltActionMessage: WJ,
          placingItems: PJ
        }
      }(), vZ
    }

    function QZ() {
      return Object.keys(uJ.k).filter((JJ => uJ.k[JJ].name === JJ))
    }

    function VZ(JJ) {
      var ZJ;
      const cJ = uJ.k[JJ],
        {
          rootName: eJ,
          rot: sJ
        } = cJ.meta,
        [, ...nJ] = (null !== (ZJ = cJ.rootMetaDesc) && void 0 !== ZJ ? ZJ : JJ).split("|"),
        WJ = nJ.filter((JJ => !("meta" === JJ || aZ.test(JJ) || (0, LZ.B)(cJ) && /^[nesw]+$/.test(JJ) || wZ.d.includes(eJ) && /^[lrud]+$/.test(JJ) || AZ.K.includes(eJ) && /^(left|right)$/.test(JJ))));
      return [eJ, ...WJ].map((JJ => "fenceGate" === cJ.model && JJ === `rot${sJ}` ? "rot" + ((sJ - 1) % 2 + 1) : JJ)).join("|")
    }

    function GZ(JJ, ZJ) {
      const {
        kinds: cJ,
        shapes: eJ
      } = zZ();
      return cJ[JJ] === cJ[ZJ] || eJ[JJ] === eJ[ZJ]
    }

    function kZ(JJ) {
      return 1 === zZ().empty[JJ]
    }

    function dZ(JJ) {
      return zZ().placingItems[JJ]
    }

    function MZ(JJ) {
      return EZ.get(uJ.k[JJ].meta.rootName)
    }
    var YZ = cJ(41170),
      uZ = cJ(186);
    class OZ {
      constructor(JJ) {
        this.api = JJ, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(JJ) {
        const ZJ = uZ.h.kh;
        this.chunks = [];
        for (let cJ = 0; cJ < JJ.length; cJ += 3) {
          const eJ = Math.floor(JJ[cJ] / ZJ),
            sJ = Math.floor(JJ[cJ + 1] / ZJ),
            nJ = Math.floor(JJ[cJ + 2] / ZJ);
          this.watches(eJ, sJ, nJ) || this.chunks.push(eJ, sJ, nJ)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const JJ = performance.now();
        if (JJ - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = JJ;
        let ZJ = !1;
        for (let cJ = 0; cJ < this.chunks.length; cJ += 3) {
          const JJ = this.api.getChunkVersion(this.chunks[cJ], this.chunks[cJ + 1], this.chunks[cJ + 2]);
          this.versions[cJ / 3] !== JJ && (this.versions[cJ / 3] = JJ, ZJ = !0)
        }
        return ZJ
      }
      watches(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < this.chunks.length; eJ += 3)
          if (this.chunks[eJ] === JJ && this.chunks[eJ + 1] === ZJ && this.chunks[eJ + 2] === cJ) return !0;
        return !1
      }
    }
    var KZ = cJ(41168);

    function lZ(JJ, ZJ, cJ, eJ, sJ) {
      if (!JJ.isBlockInLoadedChunk(ZJ, eJ - 6, cJ) || !JJ.isBlockInLoadedChunk(ZJ, eJ + 6 + sJ, cJ) || !JJ.canModifyBlockAt(ZJ, eJ, cJ)) return NaN;
      let nJ = eJ - 1;
      if (0 !== JJ.getBlockId(ZJ, nJ, cJ)) {
        for (; nJ < eJ + 6 && 0 !== JJ.getBlockId(ZJ, nJ + 1, cJ);) nJ++;
        return nJ
      }
      for (; nJ > eJ - 6;)
        if (nJ--, 0 !== JJ.getBlockId(ZJ, nJ, cJ)) return nJ;
      return NaN
    }

    function NZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = 0;
      for (let WJ = eJ + 1; WJ <= eJ + sJ; WJ++) 0 !== JJ.getBlockId(ZJ, WJ, cJ) && nJ++;
      return nJ
    }

    function yZ(JJ) {
      const ZJ = new Map;
      for (const WJ of JJ) {
        var cJ;
        if (Number.isNaN(WJ)) return null;
        ZJ.set(WJ, (null !== (cJ = ZJ.get(WJ)) && void 0 !== cJ ? cJ : 0) + 1)
      }
      let eJ = NaN,
        sJ = 0;
      for (const [WJ, PJ] of ZJ)(PJ > sJ || PJ === sJ && WJ < eJ) && (eJ = WJ, sJ = PJ);
      let nJ = 0;
      for (const WJ of JJ) nJ += Math.abs(WJ - eJ);
      return nJ
    }

    function DZ(JJ, ZJ, cJ, eJ) {
      const {
        eye: sJ,
        forward: nJ,
        tanHalfFovX: WJ,
        tanHalfFovY: PJ
      } = JJ, [xJ, FJ] = function(JJ) {
        let [ZJ, cJ, eJ] = JJ;
        const sJ = Math.hypot(ZJ, eJ),
          [nJ, WJ] = [eJ / sJ, -ZJ / sJ];
        return [
          [nJ, 0, WJ],
          [cJ * WJ, eJ * nJ - ZJ * WJ, -cJ * nJ]
        ]
      }(nJ), [iJ, hJ] = [ZJ * WJ, cJ * PJ], SJ = nJ[0] + iJ * xJ[0] + hJ * FJ[0], RJ = nJ[1] + hJ * FJ[1], CJ = nJ[2] + iJ * xJ[2] + hJ * FJ[2], tJ = (eJ - sJ[1]) / RJ;
      return tJ > 0 && tJ < 1 / 0 ? [sJ[0] + tJ * SJ, sJ[2] + tJ * CJ] : null
    }
    const BZ = "plotsBlueprintPlacementChanged",
      rZ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class mZ {
      constructor(JJ, ZJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = JJ => {
          var ZJ, cJ, eJ, nJ;
          const WJ = null !== (ZJ = null === (cJ = this.placing) || void 0 === cJ ? void 0 : cJ.rotation) && void 0 !== ZJ ? ZJ : 0,
            {
              size: PJ
            } = XJ(JJ, WJ),
            xJ = this.api.vI(this.localPlayerId),
            [FJ, iJ] = null !== (eJ = null !== (nJ = function(JJ, ZJ, cJ, eJ) {
              const [sJ, nJ, WJ] = ZJ, [PJ, xJ, FJ] = [Math.floor(cJ[0]), Math.floor(cJ[1]), Math.floor(cJ[2])], iJ = 6 + Math.max(sJ, WJ) / 2, [hJ, SJ] = [Math.ceil(iJ + sJ / 2), Math.ceil(iJ + WJ / 2)], [RJ, CJ] = [PJ - hJ, FJ - SJ], [tJ, gJ] = [2 * hJ + 1, 2 * SJ + 1], pJ = new Float64Array(tJ * gJ), qJ = new Uint16Array(tJ * gJ);
              for (let AJ = 0; AJ < tJ; AJ++)
                for (let ZJ = 0; ZJ < gJ; ZJ++) {
                  const cJ = lZ(JJ, RJ + AJ, CJ + ZJ, xJ, nJ);
                  pJ[AJ * gJ + ZJ] = cJ, Number.isNaN(cJ) || (qJ[AJ * gJ + ZJ] = NZ(JJ, RJ + AJ, CJ + ZJ, cJ, nJ))
                }
              const jJ = Math.hypot(eJ[0], eJ[2]),
                IJ = [];
              let wJ = null,
                LJ = 1 / 0;
              for (let AJ = 0; AJ + sJ <= tJ; AJ++)
                for (let JJ = 0; JJ + WJ <= gJ; JJ++) {
                  const [ZJ, nJ] = [RJ + AJ, CJ + JJ], [xJ, hJ] = [ZJ + sJ / 2 - cJ[0], nJ + WJ / 2 - cJ[2]], SJ = Math.hypot(xJ, hJ);
                  if (SJ > iJ || PJ >= ZJ - 2 && PJ < ZJ + sJ + 2 && FJ >= nJ - 2 && FJ < nJ + WJ + 2) continue;
                  IJ.length = 0;
                  let tJ = 0;
                  for (let cJ = 0; cJ < sJ; cJ++)
                    for (let ZJ = 0; ZJ < WJ; ZJ++) IJ.push(pJ[(AJ + cJ) * gJ + JJ + ZJ]), tJ += qJ[(AJ + cJ) * gJ + JJ + ZJ];
                  const bJ = yZ(IJ);
                  if (null === bJ) continue;
                  const EJ = SJ + 3 * (bJ + tJ) + (1 - (0 === jJ ? 1 : (xJ * eJ[0] + hJ * eJ[2]) / (SJ * jJ))) / 2 * 6;
                  EJ < LJ && (LJ = EJ, wJ = [ZJ, nJ])
                }
              return wJ
            }(this.api, PJ, xJ, this.camera.forward)) && void 0 !== nJ ? nJ : this.cornerOnTarget(PJ)) && void 0 !== eJ ? eJ : [Math.floor(xJ[0]) + 2, Math.floor(xJ[2])];
          this.placing = {
            id: JJ,
            rotation: WJ,
            corner: [FJ, this.playerLevel(), iJ],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${sJ} preview`)
        }, this.rotate = () => {
          const {
            id: JJ,
            rotation: ZJ,
            corner: cJ
          } = this.placing, sJ = eJ[(eJ.indexOf(ZJ) + 1) % eJ.length], [nJ, , WJ] = XJ(JJ, ZJ).size, [PJ, , xJ] = XJ(JJ, sJ).size;
          this.moveTo(cJ[0] + Math.floor(nJ / 2) - Math.floor(PJ / 2), cJ[2] + Math.floor(WJ / 2) - Math.floor(xJ / 2), sJ)
        }, this.hoverAt = (JJ, ZJ) => {
          this.placing.hover = [JJ, ZJ], this.moveCentreTo(this.camera, JJ, ZJ)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (JJ, ZJ) => {
          const cJ = this.placing,
            {
              eye: eJ,
              forward: sJ,
              tanHalfFovX: nJ,
              tanHalfFovY: WJ
            } = this.camera,
            PJ = {
              eye: [eJ[0], eJ[1], eJ[2]],
              forward: [sJ[0], sJ[1], sJ[2]],
              tanHalfFovX: nJ,
              tanHalfFovY: WJ
            },
            xJ = cJ.corner[1],
            FJ = DZ(PJ, JJ, ZJ, xJ);
          cJ.hover = null, cJ.drag = FJ && {
            view: PJ,
            ground: FJ,
            corner: [cJ.corner[0], cJ.corner[2]],
            level: xJ
          }
        }, this.dragTo = (JJ, ZJ) => {
          const cJ = this.placing.drag,
            eJ = cJ && DZ(cJ.view, JJ, ZJ, cJ.level);
          null !== cJ && null !== eJ && this.moveTo(cJ.corner[0] + Math.round(eJ[0] - cJ.ground[0]), cJ.corner[1] + Math.round(eJ[1] - cJ.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const JJ = this.view;
          JJ.waiting || (JJ.blocked ? this.ph({
            ...JJ,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const JJ = this.placing,
            {
              id: ZJ,
              rotation: cJ,
              corner: eJ
            } = JJ;
          this.api.sendCommand(`${sJ} place ${ZJ} ${eJ.join(" ")} ${cJ}`), JJ.sent = {
            atMs: performance.now(),
            corner: [...eJ],
            rotation: cJ,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${sJ} preview off`))
        }, this.chunkWatch = new OZ(JJ), this.meshes = new KZ.n(JJ)
      }
      getView() {
        return this.view
      }
      rh() {
        const JJ = this.placing;
        null !== JJ && (null !== JJ.sent && !JJ.sent.timedOut && performance.now() - JJ.sent.atMs > 3e3 ? (JJ.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(JJ) || this.chunkWatch.changed() || this.view.settled !== fZ(JJ, this.view.blocked)) && this.update())
      }
      afterRender(JJ) {
        ! function(JJ, ZJ) {
          for (let cJ = 0; cJ < 3; cJ++) ZJ.eye[cJ] = JJ.cameraPosition[cJ], ZJ.forward[cJ] = JJ.cameraDirection[cJ];
          ZJ.tanHalfFovX = JJ.tanHalfFovX, ZJ.tanHalfFovY = JJ.tanHalfFovY
        }(JJ, this.camera);
        const ZJ = this.placing;
        null !== ZJ && null !== ZJ.hover && this.moveCentreTo(this.camera, ZJ.hover[0], ZJ.hover[1])
      }
      yh(JJ) {
        const ZJ = this.placing;
        if (null === ZJ || null === ZJ.sent || "active" !== JJ[0]) return;
        const {
          sent: cJ
        } = ZJ, [, eJ, sJ, nJ, WJ, PJ, xJ] = JJ;
        sJ && eJ === ZJ.id && xJ === cJ.rotation && nJ === cJ.corner[0] && WJ === cJ.corner[1] && PJ === cJ.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(JJ) {
        let [ZJ, , cJ] = JJ;
        const eJ = this.api.getTargetedBlock();
        if (null === eJ) return null;
        const [sJ, , nJ] = eJ.position;
        return [sJ - Math.floor(ZJ / 2), nJ - Math.floor(cJ / 2)]
      }
      playerLevel() {
        var JJ;
        const [ZJ, cJ, eJ] = this.api.vI(this.localPlayerId);
        if (null !== (JJ = this.api.getLocalPlayerMovement()) && void 0 !== JJ && JJ.onGround) return Math.ceil(cJ - .01);
        const [sJ, nJ, WJ] = [Math.floor(ZJ), Math.floor(cJ), Math.floor(eJ)];
        for (let PJ = nJ; PJ >= nJ - 2; PJ--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(sJ, PJ, WJ))) return PJ + 1;
        return nJ
      }
      followPlayerLevel(JJ) {
        if (XZ(JJ)) return !1;
        const ZJ = this.playerLevel();
        return ZJ !== JJ.corner[1] && (JJ.corner[1] = ZJ, !0)
      }
      moveCentreTo(JJ, ZJ, cJ) {
        const eJ = this.placing,
          sJ = DZ(JJ, ZJ, cJ, eJ.corner[1]);
        if (null !== sJ) {
          const [JJ, , ZJ] = XJ(eJ.id, eJ.rotation).size;
          this.moveTo(Math.round(sJ[0] - JJ / 2), Math.round(sJ[1] - ZJ / 2))
        }
      }
      moveTo(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const eJ = this.placing;
        if (XZ(eJ)) return;
        const [sJ, nJ, WJ] = eJ.corner;
        if (this.centreOnPlot(sJ, WJ) && !this.centreOnPlot(JJ, ZJ, cJ))
          if (this.centreOnPlot(JJ, WJ, cJ)) ZJ = WJ;
          else {
            if (!this.centreOnPlot(sJ, ZJ, cJ)) return;
            JJ = sJ
          } JJ === sJ && ZJ === WJ && cJ === eJ.rotation || (eJ.rotation = cJ, eJ.corner = [JJ, nJ, ZJ], eJ.moved = !0, eJ.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: eJ,
          corner: sJ
        } = this.placing, [nJ, , WJ] = XJ(eJ, cJ).size;
        return this.api.canModifyBlockAt(JJ + Math.floor(nJ / 2), sJ[1], ZJ + Math.floor(WJ / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ph(null)
      }
      update() {
        const {
          id: JJ,
          rotation: ZJ,
          corner: cJ,
          refusals: eJ
        } = this.placing, sJ = new KZ.k, nJ = [];
        let WJ = !1,
          PJ = 0;
        for (const {
            offset: hJ,
            block: SJ
          }
          of XJ(JJ, ZJ).cells) {
          const [JJ, ZJ, eJ] = [cJ[0] + hJ[0], cJ[1] + hJ[1], cJ[2] + hJ[2]];
          nJ.push(JJ, ZJ, eJ);
          const xJ = !this.api.canModifyBlockAt(JJ, ZJ, eJ),
            FJ = this.api.getBlockId(JJ, ZJ, eJ),
            iJ = !kZ(FJ) && !GZ(this.api.blockNameToBlockId(SJ), FJ);
          WJ ||= xJ, PJ += iJ ? 1 : 0, xJ || iJ ? sJ.add(JJ, ZJ, eJ, KZ.f, KZ.b) : sJ.add(JJ, ZJ, eJ, MZ(SJ), rZ, (0, YZ.e)(SJ))
        }
        this.chunkWatch.watch(nJ), this.meshes.show(sJ.toArray());
        const xJ = this.view,
          FJ = XZ(this.placing),
          iJ = fZ(this.placing, WJ);
        (null === xJ || void 0 === xJ ? void 0 : xJ.id) === JJ && xJ.blocked === WJ && xJ.toClear === PJ && xJ.waiting === FJ && xJ.refusals === eJ && xJ.settled === iJ || this.ph({
          id: JJ,
          blocked: WJ,
          toClear: PJ,
          waiting: FJ,
          refusals: eJ,
          settled: iJ
        })
      }
      ph(JJ) {
        this.view = JJ, AJ.j.ph(BZ, JJ, !0)
      }
    }

    function fZ(JJ, ZJ) {
      let {
        moved: cJ,
        stillSinceMs: eJ
      } = JJ;
      return !ZJ && performance.now() - eJ >= (cJ ? 1500 : 6e3)
    }

    function XZ(JJ) {
      let {
        sent: ZJ
      } = JJ;
      return null !== ZJ && !ZJ.timedOut
    }
    var UZ = cJ(5353);
    class TZ {
      constructor(JJ) {
        this.placement = JJ, this.press = null
      }
      down(JJ) {
        if (null !== this.press) return !1;
        const {
          id: ZJ,
          mouse: cJ,
          x: eJ,
          y: sJ,
          atMs: nJ
        } = JJ;
        return this.press = {
          id: ZJ,
          mouse: cJ,
          x: eJ,
          y: sJ,
          atMs: nJ,
          moved: !1
        }, cJ || this.placement.beginDrag(JJ.ndcX, JJ.ndcY), !0
      }
      move(JJ) {
        const ZJ = this.press;
        null !== ZJ && ZJ.id === JJ.id && (ZJ.moved ||= Math.hypot(JJ.x - ZJ.x, JJ.y - ZJ.y) > 8), JJ.mouse ? this.placement.hoverAt(JJ.ndcX, JJ.ndcY) : (null === ZJ || void 0 === ZJ ? void 0 : ZJ.id) === JJ.id && this.placement.dragTo(JJ.ndcX, JJ.ndcY)
      }
      up(JJ) {
        const ZJ = this.press;
        (null === ZJ || void 0 === ZJ ? void 0 : ZJ.id) === JJ.id && (this.move(JJ), this.end(), !ZJ.moved && (ZJ.mouse || JJ.atMs - ZJ.atMs <= 250) && this.placement.tap())
      }
      cancel(JJ) {
        var ZJ;
        (null === (ZJ = this.press) || void 0 === ZJ ? void 0 : ZJ.id) === JJ && this.end()
      }
      leave(JJ) {
        let {
          id: ZJ,
          mouse: cJ
        } = JJ;
        cJ && this.placement.endHover(), this.cancel(ZJ)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const oZ = "PlotsPlacementLayer";

    function Jc(JJ) {
      let {
        placement: ZJ
      } = JJ;
      return null === (0, xJ.h)(BZ, ZJ.getView()) ? null : (0, dJ.jsx)(Zc, {
        placement: ZJ
      })
    }

    function Zc(JJ) {
      let {
        placement: ZJ
      } = JJ;
      (0, UZ.c)(!0, !0, oZ);
      const cJ = (0, nJ.useMemo)((() => new TZ(ZJ)), [ZJ]);
      return (0, dJ.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: JJ => {
          "mouse" === JJ.pointerType && 0 !== JJ.button || !cJ.down(cc(JJ)) || JJ.currentTarget.setPointerCapture(JJ.pointerId)
        },
        onPointerMove: JJ => {
          cJ.move(cc(JJ))
        },
        onPointerUp: JJ => {
          cJ.up(cc(JJ))
        },
        onPointerCancel: JJ => {
          cJ.cancel(JJ.pointerId)
        },
        onLostPointerCapture: JJ => {
          cJ.cancel(JJ.pointerId)
        },
        onPointerLeave: JJ => {
          cJ.leave(cc(JJ))
        },
        "aria-hidden": !0
      })
    }

    function cc(JJ) {
      const {
        left: ZJ,
        top: cJ,
        width: eJ,
        height: sJ
      } = JJ.currentTarget.getBoundingClientRect();
      return {
        id: JJ.pointerId,
        mouse: "mouse" === JJ.pointerType,
        x: JJ.clientX,
        y: JJ.clientY,
        ndcX: (JJ.clientX - ZJ) / eJ * 2 - 1,
        ndcY: 1 - (JJ.clientY - cJ) / sJ * 2,
        atMs: JJ.timeStamp
      }
    }

    function ec() {
      return (0, gZ.p)().some((JJ => JJ !== gZ.d && JJ !== oZ))
    }
    const sc = 2500;

    function nc(JJ) {
      let {
        hud: ZJ,
        guide: cJ,
        tracker: eJ,
        placement: sJ,
        children: WJ
      } = JJ;
      const {
        t: hJ
      } = (0, iJ.y)(), {
        isTouchScreen: SJ
      } = (0, PJ.n)(["isTouchScreen"]), RJ = (0, xJ.h)(cZ, ZJ.getGuide()), CJ = (0, xJ.h)(ZZ, ZJ.getPlot()), tJ = (0, xJ.h)(UJ, eJ.get()), gJ = function(JJ) {
        const {
          openInGameMenuName: ZJ,
          openEverythingMenuName: cJ,
          loadingOverlayVisible: eJ
        } = (0, PJ.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sJ = (0, pZ.e)(), [WJ, FJ] = (0, nJ.useState)(ec);
        (0, nJ.useEffect)((() => {
          const JJ = () => {
            FJ(ec())
          };
          JJ();
          const ZJ = (0, gZ.n)(JJ),
            cJ = (0, gZ.j)(JJ);
          return () => {
            ZJ(), cJ()
          }
        }), []);
        const iJ = (0, xJ.h)(BZ, JJ.getView()),
          hJ = "clientGame" === ZJ;
        return {
          hudHidden: sJ || eJ,
          journalOpen: hJ,
          covered: WJ || null !== cJ || null !== ZJ && !hJ,
          placing: null === iJ ? null : iJ.settled ? "placeBuild" : "placeSpot"
        }
      }(sJ), pJ = function(JJ, ZJ, cJ) {
        return "none" === JJ[0] || cJ.hudHidden || cJ.journalOpen || cJ.covered ? null : null !== cJ.placing ? cJ.placing : null !== ZJ ? "build" : "choose" === JJ[1] ? "openJournal" : null
      }(RJ, null === tJ ? null : tJ.id, gJ), qJ = function() {
        const [JJ, ZJ] = (0, nJ.useState)(null), [cJ, eJ] = (0, nJ.useState)(!1);
        return (0, xJ.f)(eZ, (() => {
          ZJ(performance.now())
        })), (0, nJ.useEffect)((() => {
          if (null === JJ) return;
          const ZJ = window.setTimeout((() => {
              eJ(!0)
            }), sc),
            cJ = window.setTimeout((() => {
              eJ(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ZJ), window.clearTimeout(cJ)
          }
        }), [JJ]), cJ
      }() && !gJ.hudHidden && !gJ.covered && !gJ.journalOpen && null === gJ.placing, [jJ, IJ] = (0, nJ.useState)(!1);
      (0, nJ.useEffect)((() => {
        gJ.journalOpen && IJ(!0)
      }), [gJ.journalOpen]);
      const [wJ, AJ] = (0, nJ.useState)(null), [bJ, EJ] = (0, nJ.useState)(null), [HJ, aJ] = (0, nJ.useState)(null), vJ = (0, nJ.useMemo)((() => ({
        hint: pJ,
        journalRef: AJ,
        placementCardRef: EJ,
        buildRef: aJ
      })), [pJ]), zJ = "plot" === CJ[0] && "own" === CJ[5], QJ = SJ && !jJ && zJ ? {
        onSkip: cJ.skip
      } : null;
      return (0, dJ.jsxs)(LJ.Provider, {
        value: vJ,
        children: [WJ, "openJournal" === pJ && null !== wJ && (0, dJ.jsx)(iZ, {
          target: wJ,
          placement: "left",
          spotlight: QJ,
          children: SJ ? hJ("plotsGame:guideOpenJournal") : hJ("plotsGame:guideOpenJournalKeys", {
            key: (0, FJ.p)(MJ)
          })
        }), "placeSpot" === pJ && null !== bJ && (0, dJ.jsxs)(dJ.Fragment, {
          children: [SJ && (0, dJ.jsx)(tZ, {}), (0, dJ.jsx)(iZ, {
            target: bJ,
            placement: "top",
            children: hJ(SJ ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === pJ && null !== HJ && null !== bJ && (0, dJ.jsx)(iZ, {
          target: SJ ? HJ : bJ,
          placement: "top",
          children: hJ(SJ ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === pJ && null !== tJ && (0, dJ.jsx)(RZ, {
          progress: tJ,
          guide: cJ
        }), qJ && null !== wJ && (0, dJ.jsx)(iZ, {
          target: wJ,
          placement: "left",
          children: hJ("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Wc = cJ(39994),
      Pc = cJ(39999);
    class xc {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.nextCell = cJ, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = JJ => {
          this.hand = JJ
        }
      }
      afterRender(JJ) {
        const ZJ = this.hand;
        if (null === ZJ) return;
        const cJ = this.nextCell.get();
        if (null === cJ) return void(0, Wc.d)(ZJ, !0);
        const eJ = (0, Pc.c)(ZJ, JJ, this.api.getPositionView(this.localPlayerId), cJ, 1, 40);
        null !== eJ && (0, Wc.b)(ZJ, Math.round(100 * eJ.x) / 100, Math.round(100 * eJ.y) / 100)
      }
    }
    var Fc = cJ(1536),
      ic = cJ(5337),
      hc = cJ(1134);
    const Sc = {
        farm_hut: cJ.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: cJ.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: cJ.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: cJ.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: cJ.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: cJ.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: cJ.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: cJ.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: cJ.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: cJ.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: cJ.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: cJ.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Rc = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Cc = ["market_stand", "rusticHome_tent", "farm_hut"].map((JJ => ({
        id: JJ,
        blocks: XJ(JJ, 0).cells.length
      }))).sort(((JJ, ZJ) => JJ.blocks - ZJ.blocks)).map(((JJ, ZJ) => ({
        ...JJ,
        effortKey: Rc[ZJ]
      })));

    function tc(JJ) {
      let {
        onBuild: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, iJ.y)();
      return (0, dJ.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, dJ.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, dJ.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: cJ("plotsGame:guidePickTitle")
          }), (0, dJ.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, dJ.jsx)("img", {
              src: WZ,
              alt: "",
              draggable: !1
            }), cJ("plotsGame:guidePickNote")]
          }), (0, dJ.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Cc.map((JJ => {
              let {
                id: eJ,
                blocks: sJ,
                effortKey: nJ
              } = JJ;
              return (0, dJ.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, dJ.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ZJ(eJ)
                  },
                  children: (0, dJ.jsx)("img", {
                    src: Sc[eJ],
                    alt: "",
                    draggable: !1
                  })
                }), (0, dJ.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, dJ.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, dJ.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: cJ(aJ(eJ).displayName.translationKey)
                    }), (0, dJ.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: cJ(nJ)
                    }), (0, dJ.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: cJ("plotsGame:journalBlocks", {
                        blocks: String(sJ)
                      })
                    })]
                  }), (0, dJ.jsx)(Fc.o, {
                    onClick: () => {
                      ZJ(eJ)
                    },
                    children: cJ("plotsGame:placementBuild")
                  })]
                })]
              }, eJ)
            }))
          })]
        })
      })
    }

    function gc(JJ) {
      let {
        direction: ZJ,
        disabled: cJ,
        onTurn: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, iJ.y)();
      return (0, dJ.jsx)("div", {
        className: SJ()("PlotsJournalArrow", ZJ),
        children: (0, dJ.jsx)(Fc.e, {
          disabled: cJ,
          ariaLabel: sJ("Forward" === ZJ ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            eJ(ZJ)
          },
          children: (0, dJ.jsx)(gJ.e, {
            name: "angle-up"
          })
        })
      })
    }
    const pc = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qc(JJ) {
      let {
        page: ZJ,
        building: cJ,
        onBuild: eJ,
        onPutAway: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, iJ.y)(), {
        displayName: WJ,
        tier: PJ
      } = aJ(ZJ.id), xJ = XJ(ZJ.id, 0).cells.length, FJ = "locked" === ZJ.state, hJ = cJ ? Fc.e : Fc.o;
      return (0, dJ.jsxs)("article", {
        className: SJ()("PlotsJournalPage", {
          Locked: FJ
        }),
        children: [(0, dJ.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: nJ(WJ.translationKey)
        }), (0, dJ.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [nJ(pc[PJ]), " \xb7 ", nJ("plotsGame:journalBlocks", {
            blocks: String(xJ)
          })]
        }), (0, dJ.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [HJ.map((JJ => (0, dJ.jsx)("img", {
            className: SJ()({
              Shown: JJ === ZJ.id
            }),
            src: Sc[JJ],
            alt: "",
            draggable: !1
          }, JJ))), "completed" === ZJ.state && (0, dJ.jsx)("span", {
            className: "PlotsJournalStamp",
            children: nJ("plotsGame:journalBuilt")
          }), FJ && (0, dJ.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, dJ.jsx)(gJ.e, {
              name: "lock"
            })
          })]
        }), null !== ZJ.note && (0, dJ.jsx)("p", {
          className: "PlotsJournalNote",
          children: nJ(ZJ.note)
        }), (0, dJ.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ZJ.state && (0, dJ.jsx)("p", {
            className: "PlotsJournalHint",
            children: nJ("plotsGame:journalLocked", {
              name: nJ(aJ(ZJ.unlockedBy).displayName.translationKey)
            })
          }), ZJ.active && (0, dJ.jsxs)(dJ.Fragment, {
            children: [(0, dJ.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: nJ("plotsGame:journalBuilding")
            }), (0, dJ.jsx)(Fc.i, {
              onClick: sJ,
              children: nJ("plotsGame:journalPutAway")
            })]
          }), !FJ && !ZJ.active && (0, dJ.jsx)(hJ, {
            onClick: () => {
              eJ(ZJ.id)
            },
            children: nJ("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function jc(JJ) {
      let {
        className: ZJ,
        page: cJ,
        hidden: eJ,
        building: sJ,
        journal: nJ
      } = JJ;
      return (0, dJ.jsxs)("div", {
        ref: JJ => {
          null !== JJ && (JJ.inert = eJ)
        },
        className: SJ()("PlotsJournalSide", ZJ),
        children: [void 0 !== cJ && (0, dJ.jsx)(qc, {
          page: cJ,
          building: sJ,
          onBuild: nJ.build,
          onPutAway: nJ.putAway
        }), void 0 === cJ && (0, dJ.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Ic = cJ(2040);

    function wc(JJ) {
      return Math.cos((0, Ic.i)(JJ))
    }

    function Lc(JJ) {
      return (0, Ic.C)(Math.acos(AZ.e.clamp(JJ, -1, 1)))
    }

    function Ac(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = Math.abs(ZJ - JJ),
        WJ = (0, Ic.C)(sJ / (cJ * Math.abs(Math.sin((0, Ic.i)(JJ))))),
        PJ = 450 * Math.min(1, nJ / eJ),
        xJ = WJ > 0 ? 3 * nJ / WJ : 1 / 0;
      return Math.round(Math.max(120, Math.min(PJ, xJ)))
    }
    class bc {
      constructor() {
        this.samples = []
      }
      add(JJ, ZJ) {
        for (this.samples.push({
            x: JJ,
            at: ZJ
          }); ZJ - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const JJ = this.samples[0],
          ZJ = this.samples[this.samples.length - 1];
        return ZJ.at > JJ.at ? (ZJ.x - JJ.x) / (ZJ.at - JJ.at) : 0
      }
    }

    function Ec(JJ) {
      return Lc(new DOMMatrixReadOnly(getComputedStyle(JJ).transform).m11)
    }

    function Hc(JJ, ZJ) {
      JJ.style.transform = `rotateY(${-ZJ}deg)`, JJ.classList.add("Turning")
    }

    function ac(JJ, ZJ, cJ) {
      const [eJ, sJ] = (0, nJ.useState)(cJ), WJ = (0, nJ.useRef)(null), PJ = (0, nJ.useRef)(null), xJ = (0, nJ.useRef)({
        Forward: null,
        Back: null
      }), FJ = ZJ ? 2 : 1, iJ = ZJ ? 180 : 90, hJ = eJ - eJ % FJ, SJ = hJ > 0, RJ = hJ + FJ < JJ, CJ = (0, nJ.useCallback)((() => {
        const JJ = PJ.current;
        return null === JJ ? hJ : (PJ.current = null, JJ.animation.cancel(), (ZJ = xJ.current[JJ.direction]).style.transform = "", ZJ.classList.remove("Turning"), null === JJ.next ? hJ : (sJ(JJ.next), JJ.next));
        var ZJ
      }), [hJ]), tJ = (0, nJ.useCallback)(((JJ, ZJ, cJ, eJ) => {
        const sJ = xJ.current[JJ],
          nJ = Ec(sJ),
          WJ = ZJ === ("Forward" === JJ) ? iJ : 0;
        Hc(sJ, WJ);
        const hJ = sJ.animate([{
          transform: `rotateY(${-nJ}deg)`
        }, {
          transform: `rotateY(${-WJ}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Ac(nJ, WJ, sJ.offsetWidth, iJ, WJ > nJ ? -cJ : cJ),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        PJ.current = {
          direction: JJ,
          animation: hJ,
          next: ZJ ? eJ + ("Forward" === JJ ? FJ : -FJ) : null
        }, hJ.onfinish = () => {
          var JJ;
          (null === (JJ = PJ.current) || void 0 === JJ ? void 0 : JJ.animation) === hJ && CJ()
        }
      }), [FJ, iJ, CJ]), gJ = (0, nJ.useCallback)((ZJ => {
        if (null !== WJ.current) return;
        const cJ = CJ();
        ("Forward" === ZJ ? cJ + FJ < JJ : cJ > 0) && tJ(ZJ, !0, 0, cJ)
      }), [CJ, tJ, FJ, JJ]);
      (0, nJ.useEffect)((() => () => {
        var JJ;
        null === (JJ = PJ.current) || void 0 === JJ || JJ.animation.cancel()
      }), []), (0, nJ.useEffect)((() => {
        const JJ = JJ => {
          var ZJ;
          JJ.pointerId !== (null === (ZJ = WJ.current) || void 0 === ZJ ? void 0 : ZJ.pointerId) || WJ.current.following || (WJ.current = null)
        };
        return window.addEventListener("pointerup", JJ), () => {
          window.removeEventListener("pointerup", JJ)
        }
      }), []);
      const pJ = (JJ, ZJ, cJ) => {
          const eJ = function(JJ, ZJ, cJ, eJ) {
            return (JJ < 0 ? cJ : eJ) ? AZ.e.clampAbs(JJ, ZJ) : Math.sign(JJ) * ZJ * (1 - 1 / (.55 * Math.abs(JJ) / ZJ + 1))
          }(JJ.base + cJ, FJ * JJ.width, RJ, SJ);
          return "Forward" === ZJ ? Math.min(eJ, 0) : Math.max(eJ, 0)
        },
        qJ = (JJ, ZJ) => {
          const cJ = WJ.current;
          if (WJ.current = null, null === cJ.direction) return;
          cJ.speed.add(JJ, ZJ);
          const eJ = cJ.speed.get(),
            sJ = pJ(cJ, cJ.direction, JJ - cJ.x);
          tJ(cJ.direction, null !== function(JJ, ZJ, cJ, eJ, sJ) {
            if (Math.abs(ZJ) >= .3 ? Math.sign(ZJ) !== Math.sign(JJ) : Math.abs(JJ) < .5 * cJ) return null;
            const nJ = JJ < 0 ? "Forward" : "Back";
            return ("Forward" === nJ ? eJ : sJ) ? nJ : null
          }(sJ, eJ, FJ * cJ.width, RJ, SJ), eJ, hJ)
        },
        jJ = {
          onPointerDown: JJ => {
            var ZJ;
            if (!JJ.isPrimary || 0 !== JJ.button || null !== PJ.current && null !== JJ.target.closest("button")) return;
            const cJ = new bc;
            cJ.add(JJ.clientX, JJ.timeStamp);
            const eJ = xJ.current.Forward.offsetWidth,
              sJ = PJ.current;
            PJ.current = null;
            let nJ = 0;
            if (null !== sJ) {
              const ZJ = xJ.current[sJ.direction],
                cJ = Ec(ZJ);
              sJ.animation.cancel(), Hc(ZJ, cJ), nJ = function(JJ, ZJ, cJ, eJ) {
                return (JJ < 0 ? cJ : eJ) ? JJ : Math.sign(JJ) * ZJ * (1 / (1 - Math.min(Math.abs(JJ) / ZJ, .99)) - 1) / .55
              }(function(JJ, ZJ, cJ, eJ) {
                return cJ * (wc(ZJ) - wc("Forward" === JJ ? 0 : eJ))
              }(sJ.direction, cJ, eJ, iJ), FJ * eJ, RJ, SJ), JJ.currentTarget.setPointerCapture(JJ.pointerId)
            }
            WJ.current = {
              pointerId: JJ.pointerId,
              x: JJ.clientX,
              y: JJ.clientY,
              base: nJ,
              width: eJ,
              following: null !== sJ,
              direction: null !== (ZJ = null === sJ || void 0 === sJ ? void 0 : sJ.direction) && void 0 !== ZJ ? ZJ : null,
              speed: cJ
            }
          },
          onPointerMove: JJ => {
            const ZJ = WJ.current;
            if (null === ZJ || JJ.pointerId !== ZJ.pointerId) return;
            if (0 === JJ.buttons) return void qJ(JJ.clientX, JJ.timeStamp);
            const cJ = JJ.clientX - ZJ.x;
            !ZJ.following && function(JJ, ZJ) {
              return Math.abs(JJ) > 8 && Math.abs(JJ) > Math.abs(ZJ)
            }(cJ, JJ.clientY - ZJ.y) && (ZJ.following = !0, ZJ.direction = cJ < 0 ? "Forward" : "Back", JJ.currentTarget.setPointerCapture(JJ.pointerId)), null !== ZJ.direction && (ZJ.speed.add(JJ.clientX, JJ.timeStamp), Hc(xJ.current[ZJ.direction], function(JJ, ZJ, cJ, eJ) {
              const sJ = cJ * wc("Forward" === JJ ? 0 : eJ) + ZJ;
              return AZ.e.clamp(Lc(sJ / cJ), 0, eJ)
            }(ZJ.direction, pJ(ZJ, ZJ.direction, cJ), ZJ.width, iJ)))
          },
          onPointerUp: JJ => {
            var ZJ;
            JJ.pointerId === (null === (ZJ = WJ.current) || void 0 === ZJ ? void 0 : ZJ.pointerId) && qJ(JJ.clientX, JJ.timeStamp)
          },
          onPointerCancel: JJ => {
            const ZJ = WJ.current;
            JJ.pointerId === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.pointerId) && (WJ.current = null, null !== ZJ.direction && tJ(ZJ.direction, !1, 0, hJ))
          }
        };
      return {
        first: hJ,
        step: FJ,
        canGoBack: SJ,
        canGoForward: RJ,
        turnPage: gJ,
        leaves: xJ,
        pagesHandlers: jJ
      }
    }

    function vc(JJ, ZJ) {
      return JJ > ZJ && JJ >= 600
    }

    function zc(JJ) {
      let {
        journal: ZJ,
        hud: cJ,
        guide: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, iJ.y)(), PJ = (0, xJ.h)(GJ, ZJ.getPages()), FJ = (0, xJ.h)(cZ, cJ.getGuide()), hJ = PJ.find((JJ => JJ.active)), RJ = (CJ = FJ, tJ = void 0 === hJ ? null : hJ.id, "active" === CJ[0] && null === tJ);
      var CJ, tJ;
      const gJ = (0, hc.k)(vc),
        {
          first: pJ,
          step: qJ,
          canGoBack: wJ,
          canGoForward: LJ,
          turnPage: AJ,
          leaves: bJ,
          pagesHandlers: EJ
        } = ac(PJ.length, gJ, (() => function(JJ) {
          const ZJ = JJ.findIndex((JJ => JJ.active));
          return -1 !== ZJ ? ZJ : Math.max(0, JJ.findIndex((JJ => "open" === JJ.state)))
        }(PJ)));
      (0, nJ.useEffect)((() => {
        ZJ.onOpened()
      }), [ZJ]), (0, jJ.c)((JJ => !RJ && ("ArrowLeft" === JJ.code || "ArrowRight" === JJ.code) && !(0, IJ.isTypingInInput)()), (JJ => {
        JJ.stopPropagation(), AJ("ArrowLeft" === JJ.code ? "Back" : "Forward")
      }));
      const HJ = void 0 !== hJ,
        aJ = (JJ, cJ, eJ) => (0, dJ.jsx)(jc, {
          className: JJ,
          page: cJ >= 0 && cJ < PJ.length ? PJ[cJ] : void 0,
          hidden: eJ,
          building: HJ,
          journal: ZJ
        });
      return (0, dJ.jsx)(ic.e, {
        close: WJ.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, dJ.jsxs)("section", {
          className: SJ()("PlotsJournal", {
            Spread: gJ
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sJ("plotsGame:journalTitle"),
          children: [(0, dJ.jsx)(Fc.m, {
            className: "PlotsJournalClose",
            onClick: WJ.r
          }), "active" === FJ[0] && (0, dJ.jsx)(FZ, {
            className: "PlotsJournalGuideSkip",
            onSkip: eJ.skip
          }), RJ && (0, dJ.jsx)(tc, {
            onBuild: ZJ.build
          }), !RJ && (0, dJ.jsx)(gc, {
            direction: "Back",
            disabled: !wJ,
            onTurn: AJ
          }), (0, dJ.jsx)("div", {
            hidden: RJ,
            className: "PlotsJournalBookPages",
            ...EJ,
            children: (0, dJ.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [gJ && aJ("Left", pJ - 2, !0), aJ("Right", pJ + 2 * qJ - 1, !0), (0, dJ.jsxs)("div", {
                ref: JJ => {
                  bJ.current.Back = JJ
                },
                className: "PlotsJournalLeaf Back",
                children: [aJ("Recto", pJ - 1, !0), gJ && aJ("Verso", pJ, !1)]
              }), (0, dJ.jsxs)("div", {
                ref: JJ => {
                  bJ.current.Forward = JJ
                },
                className: "PlotsJournalLeaf Forward",
                children: [aJ("Recto", pJ + qJ - 1, !1), gJ && aJ("Verso", pJ + qJ, !0)]
              })]
            })
          }), !RJ && (0, dJ.jsx)(gc, {
            direction: "Forward",
            disabled: !LJ,
            onTurn: AJ
          })]
        })
      })
    }

    function Qc(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = Math.hypot(...ZJ.dir);
      if (!Number.isFinite(nJ) || 0 === nJ) return -1;
      const {
        from: WJ,
        reach: PJ,
        solid: xJ
      } = ZJ, FJ = [ZJ.dir[0] / nJ, ZJ.dir[1] / nJ, ZJ.dir[2] / nJ], iJ = null === xJ ? PJ : Math.min(PJ, function(JJ, ZJ, cJ) {
        const eJ = Vc(JJ, ZJ, cJ);
        if (eJ !== 1 / 0) return eJ;
        return (cJ[0] + .5 - JJ[0]) * ZJ[0] + (cJ[1] + .5 - JJ[1]) * ZJ[1] + (cJ[2] + .5 - JJ[2]) * ZJ[2]
      }(WJ, FJ, xJ) + .75);
      let hJ = -1,
        SJ = 1 / 0,
        RJ = 1 / 0;
      for (let CJ = 0; CJ < JJ.length; CJ += 4) {
        const ZJ = [JJ[CJ], JJ[CJ + 1], JJ[CJ + 2]],
          nJ = sJ(CJ) ? PJ : iJ;
        let xJ = -1,
          tJ = Vc(WJ, FJ, ZJ);
        if (tJ > nJ) {
          const JJ = [ZJ[0] + .5 - WJ[0], ZJ[1] + .5 - WJ[1], ZJ[2] + .5 - WJ[2]];
          if (tJ = JJ[0] * FJ[0] + JJ[1] * FJ[1] + JJ[2] * FJ[2], tJ <= 0 || tJ > nJ) continue;
          if (xJ = Math.hypot(JJ[0] - tJ * FJ[0], JJ[1] - tJ * FJ[1], JJ[2] - tJ * FJ[2]), xJ > .7 || !eJ(CJ)) continue
        }(xJ < SJ || xJ === SJ && tJ < RJ) && cJ(CJ) && (hJ = CJ, SJ = xJ, RJ = tJ)
      }
      return hJ
    }

    function Vc(JJ, ZJ, cJ) {
      let eJ = 0,
        sJ = 1 / 0;
      for (let nJ = 0; nJ < 3; nJ++) {
        const WJ = cJ[nJ] - JJ[nJ];
        if (0 === ZJ[nJ]) {
          if (WJ > 0 || WJ + 1 < 0) return 1 / 0;
          continue
        }
        const PJ = WJ / ZJ[nJ],
          xJ = (WJ + 1) / ZJ[nJ];
        eJ = Math.max(eJ, Math.min(PJ, xJ)), sJ = Math.min(sJ, Math.max(PJ, xJ))
      }
      return eJ <= sJ ? eJ : 1 / 0
    }
    var Gc = cJ(38375),
      kc = cJ(39548),
      dc = cJ(40025);
    const Mc = [1, 1, 1];
    class Yc {
      constructor(JJ) {
        this.api = JJ, this.meshes = null, this.shown = null
      }
      show(JJ) {
        if (!(0, Gc.g)(JJ, this.shown))
          if (this.shown = null === JJ ? null : [JJ[0], JJ[1], JJ[2]], null !== this.meshes)
            for (const ZJ of this.meshes) this.api.setGameMesh(ZJ, null === JJ ? {
              visible: !1
            } : {
              anchor: JJ,
              visible: !0
            });
          else if (null !== JJ) {
          const ZJ = [kc.f, kc.f, kc.f, 0, 0, 0];
          this.meshes = [this.build([ZJ], kc.j, JJ), this.build((0, kc.c)(), kc.n, JJ)]
        }
      }
      dispose() {
        for (const ZJ of null !== (JJ = this.meshes) && void 0 !== JJ ? JJ : []) {
          var JJ;
          this.api.disposeGameMesh(ZJ)
        }
        this.meshes = null, this.shown = null
      }
      build(JJ, ZJ, cJ) {
        const eJ = [],
          sJ = [];
        for (const [nJ, WJ, PJ, xJ, FJ, iJ] of JJ)(0, dc.e)(eJ, sJ, [xJ + .5, FJ + .5, iJ + .5], [nJ, WJ, PJ]);
        return this.api.createGameMesh({
          positions: eJ,
          indices: sJ
        }, {
          rgb: Mc,
          alpha: ZJ,
          onTop: !0
        }, cJ)
      }
    }

    function uc(JJ, ZJ) {
      const cJ = uZ.h.jp / 2;
      return JJ[0] < ZJ[0] + cJ && JJ[0] + 1 > ZJ[0] - cJ && JJ[1] < ZJ[1] + uZ.h.Ip && JJ[1] + 1 > ZJ[1] && JJ[2] < ZJ[2] + cJ && JJ[2] + 1 > ZJ[2] - cJ
    }

    function Oc(JJ, ZJ) {
      return JJ.getClientOption(ZJ, "blockReach") + 1
    }
    class Kc {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.foreseen = cJ, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(JJ) {
        this.cells = JJ
      }
      playerMoved() {
        return lc(this.api.getPositionView(this.localPlayerId)).some(((JJ, ZJ) => JJ !== this.playerCells[ZJ]))
      }
      GR(JJ) {
        const ZJ = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lc(ZJ)), this.next = this.pickFrom(null === JJ ? [ZJ[0], ZJ[1] + 1, ZJ[2]] : (0, Gc.d)(JJ), (() => !1)), this.next
      }
      pickFrom(JJ, ZJ) {
        const cJ = this.api.getPositionView(this.localPlayerId),
          eJ = [cJ[0], cJ[1] + uZ.h.Ip * uZ.h.playerEyeToHeightRatio, cJ[2]],
          sJ = Oc(this.api, this.localPlayerId),
          {
            cells: nJ
          } = this,
          WJ = JJ => [nJ[JJ], nJ[JJ + 1], nJ[JJ + 2]],
          PJ = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            let WJ = -1,
              PJ = -1,
              xJ = 1 / 0;
            for (let FJ = 0; FJ < JJ.length; FJ += ZJ) {
              const ZJ = (nJ(FJ) ? 2 : 0) + (eJ(FJ) ? 1 : 0);
              if (ZJ < PJ || sJ(FJ)) continue;
              const iJ = (JJ[FJ] + .5 - cJ[0]) ** 2 + (JJ[FJ + 1] + .5 - cJ[1]) ** 2 + (JJ[FJ + 2] + .5 - cJ[2]) ** 2;
              (ZJ > PJ || iJ < xJ) && (WJ = FJ, PJ = ZJ, xJ = iJ)
            }
            return WJ
          }(nJ, 4, JJ, (JJ => 1 === nJ[JJ + 3]), (JJ => {
            const eJ = WJ(JJ);
            return uc(eJ, cJ) || this.foreseen.has(eJ.join()) || ZJ(eJ)
          }), (JJ => function(JJ, ZJ, cJ) {
            return (ZJ[0] + .5 - JJ[0]) ** 2 + (ZJ[1] + .5 - JJ[1]) ** 2 + (ZJ[2] + .5 - JJ[2]) ** 2 <= cJ ** 2
          }(eJ, WJ(JJ), sJ)));
        return -1 === PJ ? null : WJ(PJ)
      }
    }

    function lc(JJ) {
      let [ZJ, cJ, eJ] = JJ;
      const sJ = uZ.h.jp / 2;
      return [Math.floor(ZJ), Math.floor(cJ), Math.floor(eJ), Math.floor(ZJ - sJ), Math.floor(ZJ + sJ), Math.floor(cJ + uZ.h.Ip), Math.floor(eJ - sJ), Math.floor(eJ + sJ)]
    }
    class Nc {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.pickNext = cJ, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(JJ) {
        const [ZJ, , cJ] = JJ.cameraDirection, eJ = Math.hypot(ZJ, cJ);
        eJ > .001 && (this.heading = [ZJ / eJ, cJ / eJ])
      }
      tapped(JJ, ZJ, cJ) {
        const eJ = Oc(this.api, this.localPlayerId),
          {
            origin: sJ,
            direction: nJ
          } = this.api.getActionRay(),
          WJ = [...sJ],
          PJ = [
            [WJ, [WJ[0] + nJ[0] * eJ, WJ[1] + nJ[1] * eJ, WJ[2] + nJ[2] * eJ]]
          ];
        null !== JJ && PJ.push([WJ, (0, Gc.d)(JJ)]), this.tap = {
          lines: PJ,
          next: ZJ,
          ms: cJ
        }
      }
      filled(JJ, ZJ) {
        this.tap = null, this.turnFrom(JJ, ZJ), this.retry(ZJ)
      }
      arrived(JJ, ZJ) {
        const {
          tap: cJ
        } = this;
        if (null === cJ || ZJ - cJ.ms > 1500) return null;
        const eJ = (0, Gc.d)(JJ);
        return (0, Gc.g)(cJ.next, JJ) || cJ.lines.some((JJ => {
          let [ZJ, cJ] = JJ;
          return function(JJ, ZJ, cJ) {
            const eJ = [cJ[0] - ZJ[0], cJ[1] - ZJ[1], cJ[2] - ZJ[2]],
              sJ = [JJ[0] - ZJ[0], JJ[1] - ZJ[1], JJ[2] - ZJ[2]],
              nJ = eJ[0] ** 2 + eJ[1] ** 2 + eJ[2] ** 2,
              WJ = 0 === nJ ? 0 : Math.min(1, Math.max(0, (sJ[0] * eJ[0] + sJ[1] * eJ[1] + sJ[2] * eJ[2]) / nJ));
            return Math.hypot(sJ[0] - eJ[0] * WJ, sJ[1] - eJ[1] * WJ, sJ[2] - eJ[2] * WJ)
          }(eJ, ZJ, cJ) <= .9
        })) ? (this.tap = null, this.turnFrom(JJ, ZJ), cJ.ms) : null
      }
      turnFrom(JJ, ZJ) {
        this.pending = {
          from: JJ,
          ms: ZJ,
          turnMs: Math.max(50, Math.min(250, ZJ - this.lastFillMs))
        }, this.lastFillMs = ZJ
      }
      retry(JJ) {
        const {
          pending: ZJ
        } = this;
        if (null === ZJ) return;
        if (JJ - ZJ.ms > 1500) return void(this.pending = null);
        const cJ = this.pickNext((0, Gc.d)(ZJ.from), (JJ => (0, Gc.g)(JJ, ZJ.from)));
        if (null === cJ) return;
        this.pending = null;
        const {
          turning: eJ
        } = this;
        if (null !== eJ && JJ < eJ.endMs && (0, Gc.g)(eJ.to, cJ)) return;
        const sJ = this.api.getActionRay().origin,
          nJ = [cJ[0] + .5 - sJ[0], cJ[1] + .5 - sJ[1], cJ[2] + .5 - sJ[2]],
          WJ = Math.hypot(nJ[0], nJ[2]);
        if (WJ < .3) {
          const JJ = Math.max(WJ, .001);
          nJ[0] = this.heading[0] * JJ, nJ[2] = this.heading[1] * JJ
        }
        this.api.turnCamera(nJ, ZJ.turnMs), this.turning = {
          to: cJ,
          endMs: JJ + ZJ.turnMs
        }
      }
    }
    class yc {
      constructor(JJ, ZJ, cJ, eJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.juice = cJ, this.tracker = eJ, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new OZ(JJ), this.meshes = new KZ.n(JJ), this.outline = new Yc(JJ), this.nextCell = new Kc(JJ, ZJ, this.foreseen), this.turn = new Nc(JJ, ZJ, ((JJ, ZJ) => this.nextCell.pickFrom(JJ, ZJ)))
      }
      yh(JJ) {
        const ZJ = "active" === JJ[0] ? `${JJ[1]}|${JJ[3]}|${JJ[4]}|${JJ[5]}|${JJ[6]}` : "";
        if ("active" !== JJ[0]) "built" === JJ[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , cJ, eJ, sJ, nJ] = JJ;
          ZJ !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = cJ) : cJ === this.layerY ? this.burstUnlisted(eJ) : cJ > this.layerY && this.finishLayer(cJ), this.layerY = cJ, this.layerCells.has(cJ) || this.layerCells.set(cJ, eJ.filter(Dc)), this.ghostCells = eJ, this.palette = sJ, this.occupiedCells = nJ
        }
        ZJ !== this.blueprint && (this.tracker.show("active" === JJ[0] && JJ[2] ? {
          id: JJ[1],
          y: JJ[4]
        } : null), this.blueprint = ZJ, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((JJ => this.api.blockNameToBlockId(JJ))), this.chunkWatch.watch([...this.ghostCells.filter(Dc), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(JJ) {
        this.burstUnlisted([]), JJ > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = JJ)
      }
      rh() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const JJ = performance.now();
        let ZJ = !1;
        for (const [eJ, sJ] of this.foreseen) {
          var cJ;
          if (JJ - sJ > 1e3) this.foreseen.delete(eJ), ZJ = !0, (null === (cJ = this.lastFilled) || void 0 === cJ ? void 0 : cJ.join()) === eJ && (this.lastFilled = this.lastSeenFilled)
        }(ZJ || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(JJ) {
        const ZJ = new Set;
        for (let sJ = 0; sJ < JJ.length; sJ += 4) ZJ.add(`${JJ[sJ]},${JJ[sJ+1]},${JJ[sJ+2]}`);
        const cJ = [],
          {
            ghostCells: eJ
          } = this;
        for (let sJ = 0; sJ < eJ.length; sJ += 4) {
          const JJ = `${eJ[sJ]},${eJ[sJ+1]},${eJ[sJ+2]}`;
          !ZJ.has(JJ) && this.open.delete(JJ) && cJ.push(this.filledCell(sJ))
        }
        this.burst(cJ)
      }
      refresh() {
        const {
          ghostCells: JJ,
          palette: ZJ,
          occupiedCells: cJ
        } = this, eJ = new KZ.k, sJ = new Set, nJ = [], WJ = [];
        let PJ = 0;
        for (let xJ = 0; xJ < JJ.length; xJ += 4) {
          const [cJ, FJ, iJ, hJ] = [JJ[xJ], JJ[xJ + 1], JJ[xJ + 2], JJ[xJ + 3]], SJ = this.api.getBlockId(cJ, FJ, iJ), RJ = `${cJ},${FJ},${iJ}`, CJ = GZ(this.blockIds[hJ], SJ);
          !CJ && kZ(SJ) ? eJ.add(cJ, FJ, iJ, MZ(ZJ[hJ]), KZ.j, (0, YZ.e)(ZJ[hJ])) : CJ ? this.open.has(RJ) && nJ.push(this.filledCell(xJ)) : eJ.add(cJ, FJ, iJ, KZ.f, KZ.b), CJ || PJ++, !CJ && this.api.isBlockInLoadedChunk(cJ, FJ, iJ) && (sJ.add(RJ), WJ.push(cJ, FJ, iJ, kZ(SJ) ? 0 : 1))
        }
        this.open = sJ, this.nextCell.setCells(WJ), this.tracker.update(this.layerY, this.topLayerY, PJ);
        for (let xJ = 0; xJ < cJ.length; xJ += 3) {
          const [JJ, ZJ, sJ] = [cJ[xJ], cJ[xJ + 1], cJ[xJ + 2]];
          kZ(this.api.getBlockId(JJ, ZJ, sJ)) || eJ.add(JJ, ZJ, sJ, KZ.f, KZ.b)
        }
        this.meshes.show(eJ.toArray()), this.burst(nJ), this.showNext(), this.turn.retry(performance.now())
      }
      burst(JJ) {
        const ZJ = performance.now(),
          cJ = [];
        for (const [sJ, nJ, WJ] of JJ) {
          const JJ = [sJ, nJ, WJ];
          this.lastSeenFilled = JJ, this.foreseen.delete(JJ.join()) || cJ.push(JJ)
        }
        const eJ = this.isHolding(ZJ);
        for (const sJ of cJ) {
          if (this.lastFilled = sJ, eJ && this.pressFilled) {
            this.turn.filled(sJ, ZJ);
            continue
          }
          const JJ = this.turn.arrived(sJ, ZJ);
          if (null !== JJ) {
            this.pressFilled = eJ;
            for (const [ZJ, cJ] of this.foreseen) cJ <= JJ && this.foreseen.delete(ZJ)
          }
        }
        this.juice.filled(JJ)
      }
      showNext() {
        var JJ;
        this.outline.show(null !== (JJ = this.aimed) && void 0 !== JJ ? JJ : this.nextCell.GR(this.lastFilled))
      }
      afterRender(JJ) {
        var ZJ;
        this.turn.look(JJ);
        const cJ = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === cJ ? null : cJ.position), this.outline.show(null !== (ZJ = this.aimed) && void 0 !== ZJ ? ZJ : this.nextCell.get())
      }
      isHolding(JJ) {
        return null !== this.altMs && JJ - this.altMs <= 500
      }
      attemptAltAction(JJ) {
        const ZJ = performance.now();
        if (this.isHolding(ZJ) || (this.pressFilled = !1), this.altMs = ZJ, this.pressFilled) return "preventPlacement";
        const cJ = this.findAimed(JJ);
        if (null !== cJ) return this.foreseen.set(cJ.join(), ZJ), this.lastFilled = cJ, this.aimed = null, this.showNext(), this.turn.filled(cJ, ZJ), this.pressFilled = !0, "preventPlacement";
        {
          const cJ = this.nextCell.get();
          null !== cJ && this.turn.tapped(JJ, cJ, ZJ)
        }
      }
      holdPressOnEntity() {
        const JJ = performance.now();
        this.pressFilled && this.isHolding(JJ) && (this.altMs = JJ)
      }
      findAimed(JJ) {
        return function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
          const PJ = JJ.EcJ(ZJ),
            xJ = null === PJ || null === JJ.blockNameToBlockId(PJ.name, !0) ? null : PJ.name,
            FJ = JJ.getPositionView(ZJ),
            {
              origin: iJ,
              direction: hJ
            } = JJ.getActionRay(),
            SJ = Qc(eJ, {
              from: iJ,
              dir: hJ,
              reach: Oc(JJ, ZJ),
              solid: cJ
            }, (ZJ => {
              const cJ = [eJ[ZJ], eJ[ZJ + 1], eJ[ZJ + 2]];
              return !GZ(sJ[eJ[ZJ + 3]], JJ.getBlockId(...cJ)) && !WJ.has(cJ.join()) && JJ.isBlockInLoadedChunk(...cJ) && !uc(cJ, FJ)
            }), (JJ => null === xJ || xJ === dZ(sJ[eJ[JJ + 3]])), (JJ => null !== nJ && eJ[JJ] === nJ[0] && eJ[JJ + 1] === nJ[1] && eJ[JJ + 2] === nJ[2]));
          return -1 === SJ ? null : [eJ[SJ], eJ[SJ + 1], eJ[SJ + 2]]
        }(this.api, this.localPlayerId, JJ, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(JJ) {
        const {
          ghostCells: ZJ
        } = this, [cJ, eJ, sJ] = MZ(this.palette[ZJ[JJ + 3]]);
        return [ZJ[JJ], ZJ[JJ + 1], ZJ[JJ + 2], cJ, eJ, sJ]
      }
    }

    function Dc(JJ, ZJ) {
      return ZJ % 4 !== 3
    }
    class Bc {
      constructor(JJ) {
        this.api = JJ, this.sent = !1
      }
      rh() {
        this.sent || PJ.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var rc = cJ(3034),
      mc = cJ(40764);

    function fc(JJ, ZJ, cJ) {
      const eJ = [255 * JJ, 255 * ZJ, 255 * cJ],
        [sJ, nJ, WJ] = eJ.map((JJ => JJ + .4 * (255 - JJ)));
      return {
        texture: "square_particle",
        tS: 48,
        minLifeTime: .3 / mc.c,
        maxLifeTime: .55 / mc.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * mc.c * mc.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...eJ, 1],
          maxColor: [sJ, nJ, WJ, 1]
        }, {
          timeFraction: 1,
          minColor: [...eJ, 0],
          maxColor: [sJ, nJ, WJ, 0]
        }],
        blendMode: rc.g.Standard
      }
    }
    const Xc = {
      texture: "glint",
      mipmaps: !1,
      tS: 96,
      minLifeTime: .5 / mc.c,
      maxLifeTime: .9 / mc.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * mc.c * mc.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: rc.g.OneOne
    };
    class Uc {
      constructor(JJ, ZJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(JJ) {
        if (this.api.particlesEnabled())
          for (const [ZJ, cJ, eJ, sJ, nJ, WJ] of JJ.slice(0, 3)) {
            const JJ = `${sJ},${nJ},${WJ}`;
            let PJ = this.chips.get(JJ);
            void 0 === PJ && (PJ = this.api.createParticles(fc(sJ, nJ, WJ), {
              pos: [ZJ + .5, cJ + .5, eJ + .5]
            }), this.chips.set(JJ, PJ));
            for (let ZJ = 0; ZJ < 8; ZJ++) this.setPoint(ZJ, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            PJ.emitPoints([ZJ + .5, cJ + .5, eJ + .5], this.points, 8)
          }
      }
      layerDone(JJ) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ZJ = JJ.length / 3;
        if (0 === ZJ || !this.api.particlesEnabled()) return;
        const cJ = Math.min(ZJ, 48),
          [eJ, sJ, nJ] = [JJ[0] + .5, JJ[1] + 1, JJ[2] + .5];
        let WJ = 0;
        for (let PJ = 0; PJ < cJ; PJ++) {
          const xJ = 3 * Math.floor(PJ * ZJ / cJ);
          for (let ZJ = 0; ZJ < 2; ZJ++) this.setPoint(WJ++, JJ[xJ] + Math.random() - eJ, JJ[xJ + 1] + 1 - sJ, JJ[xJ + 2] + Math.random() - nJ, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Xc, {
          pos: [eJ, sJ, nJ]
        }), this.sparkles.emitPoints([eJ, sJ, nJ], this.points, WJ)
      }
      dispose() {
        var JJ;
        for (const ZJ of this.chips.values()) ZJ.stop();
        this.chips.clear(), null === (JJ = this.sparkles) || void 0 === JJ || JJ.stop(), this.sparkles = null
      }
      setPoint(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = 4 * JJ;
        this.points[nJ] = ZJ, this.points[nJ + 1] = cJ, this.points[nJ + 2] = eJ, this.points[nJ + 3] = sJ
      }
    }
    const Tc = "SpecialAction1",
      oc = "KeyY",
      Je = "KeyX";

    function Ze(JJ) {
      let {
        placement: ZJ
      } = JJ;
      const cJ = (0, xJ.h)(BZ, ZJ.getView()),
        {
          t: eJ
        } = (0, iJ.y)(),
        {
          isTouchScreen: sJ
        } = (0, PJ.n)(["isTouchScreen"]),
        WJ = (0, nJ.useContext)(LJ),
        hJ = null !== cJ,
        CJ = hJ && !cJ.blocked && !cJ.waiting;
      if ((0, jJ.c)((JJ => hJ && !JJ.repeat && !(0, IJ.isTypingInInput)() && !(0, RJ.l)() && !sJ), (JJ => {
          const cJ = function(JJ, ZJ, cJ) {
            if (JJ === Je) return ZJ.stop;
            if (JJ === oc) return cJ ? ZJ.build : ee;
            return FJ.u[Tc].includes(JJ) ? ZJ.rotate : null
          }(JJ.code, ZJ, CJ);
          null !== cJ && (JJ.stopPropagation(), cJ())
        })), !hJ) return null;
      let gJ = sJ ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return cJ.blocked ? gJ = "plotsGame:placementOffPlot" : cJ.toClear > 0 ? gJ = "plotsGame:placementClear" : "placeSpot" !== WJ.hint && "placeBuild" !== WJ.hint || (gJ = null), (0, dJ.jsx)(tJ.g, {
        placement: "bottom",
        children: (0, dJ.jsxs)("div", {
          ref: WJ.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, dJ.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: eJ(aJ(cJ.id).displayName.translationKey)
          }), null !== gJ && (0, dJ.jsx)("div", {
            className: SJ()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: cJ.refusals > 0
            }),
            children: eJ(gJ)
          }, cJ.refusals), (0, dJ.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, dJ.jsxs)(Fc.e, {
              onClick: ZJ.rotate,
              children: [(0, dJ.jsx)(ce, {
                noaAction: Tc
              }), eJ("plotsGame:placementRotate")]
            }), (0, dJ.jsxs)(Fc.Q, {
              onClick: ZJ.stop,
              children: [(0, dJ.jsx)(ce, {
                keyCode: Je
              }), eJ("general:cancel")]
            }), (0, dJ.jsx)("span", {
              ref: WJ.buildRef,
              className: SJ()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === WJ.hint && CJ && sJ
              }),
              children: (0, dJ.jsxs)(Fc.o, {
                disabled: !CJ,
                onClick: ZJ.build,
                children: [(0, dJ.jsx)(ce, {
                  keyCode: oc
                }), eJ("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function ce(JJ) {
      return (0, dJ.jsx)(qJ.b, {
        className: "PlotsPlacementKey",
        ...JJ
      })
    }

    function ee() {}
    var se = cJ(3380),
      ne = cJ(38239),
      We = cJ(2132),
      Pe = cJ(1294);
    const xe = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Fe(JJ) {
      let {
        hud: ZJ
      } = JJ;
      const cJ = (0, xJ.h)(ZZ, ZJ.getPlot()),
        [eJ, sJ] = (0, nJ.useState)(null),
        WJ = (0, ne.k)(eJ);
      if ("none" === cJ[0]) return null;
      const [, PJ, FJ, iJ, hJ, RJ] = cJ;
      return (0, dJ.jsx)("div", {
        className: SJ()("PlotsPlotBannerContainer", {
          Below: WJ
        }),
        children: (0, dJ.jsx)(ie, {
          plotX: PJ,
          plotZ: FJ,
          ownerName: iJ,
          ownerId: hJ,
          relation: RJ,
          plaqueRef: sJ
        }, `${PJ},${FJ}`)
      })
    }

    function ie(JJ) {
      var ZJ, cJ;
      let {
        plotX: eJ,
        plotZ: sJ,
        ownerName: nJ,
        ownerId: WJ,
        relation: PJ,
        plaqueRef: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, iJ.y)(), hJ = (0, We.g)("hiddenPlayerNames"), RJ = (0, We.g)("players"), CJ = null === WJ ? null : null !== (ZJ = null === (cJ = RJ.byId[WJ]) || void 0 === cJ ? void 0 : cJ.cosmetics) && void 0 !== ZJ ? ZJ : null, tJ = FJ("plotsGame:plotBannerCoords", {
        x: eJ,
        z: sJ
      }), pJ = "own" === PJ || null !== nJ;
      return (0, dJ.jsxs)("div", {
        ref: xJ,
        className: SJ()("PlotsPlotBanner", {
          Own: "own" === PJ,
          Shared: "shared" === PJ
        }),
        role: "status",
        children: [(0, dJ.jsxs)("span", {
          className: SJ()("PlotsPlotBannerSeal", {
            Face: null !== CJ
          }),
          children: [null !== CJ && (0, dJ.jsx)(se.b, {
            cosmetics: CJ
          }), null === CJ && (0, dJ.jsx)(gJ.e, {
            name: xe[PJ]
          })]
        }), (0, dJ.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, dJ.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === PJ && FJ("plotsGame:plotBannerYours"), "own" !== PJ && null !== nJ && FJ("plotsGame:plotBannerOwner", {
              name: (0, Pe.f)(nJ, hJ)
            }), !pJ && tJ]
          }), pJ && (0, dJ.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [tJ, "shared" === PJ && (0, dJ.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: FJ("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const he = function(JJ, ZJ, cJ, eJ) {
      let {
        localPlayerId: sJ
      } = eJ;
      const PJ = new sZ;
      let xJ = null,
        FJ = null,
        iJ = null,
        hJ = null,
        SJ = null,
        RJ = null;
      const CJ = [];
      return {
        onCreate: JJ => {
          xJ = new Uc(JJ, sJ);
          const ZJ = new JZ;
          FJ = new yc(JJ, sJ, xJ, ZJ), iJ = new mZ(JJ, sJ), hJ = new kJ(JJ, iJ), SJ = new xc(JJ, sJ, FJ.nextCell), RJ = new Bc(JJ), CJ.push((0, WJ.P)((0, nJ.createElement)(nc, {
            hud: PJ,
            guide: SJ,
            tracker: ZJ,
            placement: iJ
          }, (0, nJ.createElement)(Fe, {
            hud: PJ
          }), (0, nJ.createElement)(YJ, {
            journal: hJ
          }), (0, nJ.createElement)(Jc, {
            placement: iJ
          }), (0, nJ.createElement)(Ze, {
            placement: iJ
          })), {
            content: (0, nJ.createElement)(zc, {
              journal: hJ,
              hud: PJ,
              guide: SJ
            })
          }))
        },
        rh: () => {
          RJ.rh(), FJ.rh(), iJ.rh(), hJ.rh()
        },
        onPlayerAttemptAltAction: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
          if (null !== nJ) return void FJ.holdPressOnEntity();
          const WJ = void 0 === ZJ ? null : [ZJ, cJ, eJ];
          return FJ.attemptAltAction(WJ)
        },
        onPlayerClickUp: () => {
          FJ.endPress()
        },
        onAfterRender: (JJ, ZJ) => {
          iJ.afterRender(ZJ), FJ.afterRender(ZJ), SJ.afterRender(ZJ)
        },
        onClose: () => {
          for (const JJ of CJ) JJ();
          xJ.dispose(), FJ.dispose(), iJ.dispose(), xJ = null, FJ = null, iJ = null, hJ = null, SJ = null, RJ = null
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          if ("plotsPlot" === JJ) PJ.receivePlot(ZJ);
          else if ("plotsBlueprint" === JJ) {
            const JJ = ZJ;
            FJ.yh(JJ), iJ.yh(JJ)
          } else "plotsJournal" === JJ ? hJ.yh(ZJ) : "plotsJournalOpen" === JJ ? hJ.openFromServer(ZJ) : "plotsPreviewEnd" === JJ ? iJ.endFromServer() : "plotsGuide" === JJ ? PJ.receiveGuide(ZJ) : "plotsGuideDone" === JJ && PJ.receiveGuideDone()
        }
      }
    }
  },
  39999: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(39994);
    const sJ = 5,
      nJ = [0, 0, 0],
      WJ = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function PJ(JJ, ZJ, cJ, PJ, xJ, FJ) {
      let [iJ, hJ, SJ] = PJ;
      const RJ = (iJ + .5 - cJ[0]) ** 2 + (hJ - cJ[1]) ** 2 + (SJ + .5 - cJ[2]) ** 2;
      let CJ = null;
      RJ <= FJ ** 2 && (nJ[0] = iJ + .5, nJ[1] = hJ + xJ, nJ[2] = SJ + .5, CJ = ZJ.projectWorldPosToViewport(nJ));
      const tJ = null !== CJ && CJ.x > -sJ && CJ.x < 100 + sJ && CJ.y > -sJ && CJ.y < 100 + sJ;
      return (0, eJ.d)(JJ, !tJ), tJ ? (WJ.x = CJ.x, WJ.y = CJ.y, WJ.distSq = RJ, WJ) : null
    }
  },
  40764: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => nJ
    });
    const eJ = 1 / .6,
      sJ = {
        kind: "smokePuff"
      };
    class nJ {
      constructor(JJ, ZJ, cJ) {
        this.style = JJ, this.tS = ZJ, this.half = cJ, this.particles = null, this.lastFrame = -1
      }
      emit(JJ, ZJ, cJ) {
        let nJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return cJ !== this.lastFrame && (this.lastFrame = cJ, this.particles || (this.particles = JJ.createParticles(function(JJ, ZJ) {
          const [
            [cJ, nJ, WJ],
            [PJ, xJ, FJ]
          ] = JJ.colours;
          return {
            texture: JJ.soft ? sJ : "square_particle",
            tS: ZJ,
            minLifeTime: JJ.life[0] / eJ,
            maxLifeTime: JJ.life[1] / eJ,
            minEmitPower: JJ.power[0] * eJ,
            maxEmitPower: JJ.power[1] * eJ,
            minSize: JJ.size[0],
            maxSize: JJ.size[1],
            emitRate: 0,
            gravity: [0, JJ.lift * eJ * eJ, 0],
            dir1: [-JJ.spread, 1, -JJ.spread],
            dir2: [JJ.spread, 1, JJ.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cJ, nJ, WJ, JJ.alpha],
              maxColor: [PJ, xJ, FJ, JJ.alpha]
            }, {
              timeFraction: 1,
              minColor: [cJ, nJ, WJ, 0],
              maxColor: [PJ, xJ, FJ, 0]
            }],
            blendMode: JJ.blendMode
          }
        }(this.style, this.tS), {
          pos: ZJ,
          half: this.half
        })), this.particles.moveTo(ZJ, this.half), this.particles.emit(nJ), !0)
      }
      dispose() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.stop(), this.particles = null
      }
    }
  },
  41180: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => PJ,
      h: () => xJ
    });
    const eJ = new Map,
      sJ = [];

    function nJ() {
      for (const JJ of sJ) JJ()
    }

    function WJ(JJ) {
      var ZJ;
      return eJ.set(JJ, (null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : 0) + 1), nJ(), () => {
        const ZJ = eJ.get(JJ) - 1;
        0 === ZJ ? eJ.delete(JJ) : eJ.set(JJ, ZJ), nJ()
      }
    }

    function PJ() {
      return [...eJ.keys()]
    }

    function xJ(JJ) {
      sJ.push(JJ)
    }
  },
  38361: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      D: () => YJ,
      E: () => kJ,
      I: () => uJ,
      c: () => xJ,
      d: () => vJ,
      f: () => PJ,
      h: () => GJ,
      j: () => HJ,
      m: () => LJ,
      q: () => VJ,
      r: () => QJ,
      v: () => EJ,
      x: () => dJ,
      z: () => MJ
    });
    var eJ = cJ(31);
    const sJ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      nJ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      WJ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      PJ = nJ.filter((JJ => "docsButton" !== JJ)),
      xJ = WJ.filter((JJ => "aiHelperButton" !== JJ)),
      FJ = "codeEditorTutorials",
      iJ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hJ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let SJ = null,
      RJ = null;
    const CJ = new Set,
      tJ = new Set;
    let gJ = null;
    const pJ = new Set,
      qJ = new Set;

    function jJ() {
      qJ.forEach((JJ => {
        JJ()
      }))
    }

    function IJ() {
      if (!SJ) {
        const JJ = eJ.k.getItem(FJ);
        SJ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof JJ && null !== JJ ? JJ : {}
        }
      }
      return SJ
    }

    function wJ(JJ) {
      const ZJ = IJ();
      ZJ[JJ] || (SJ = {
        ...ZJ,
        [JJ]: !0
      }, eJ.k.setItem(FJ, SJ))
    }

    function LJ(JJ) {
      return "docsOverview" === JJ ? nJ : "aiHelperOverview" === JJ ? WJ : RJ ? sJ[RJ] : []
    }

    function AJ(JJ) {
      return ("worldCodeButton" !== JJ || !IJ().worldCodeIntroShown) && !pJ.has(JJ)
    }

    function bJ(JJ) {
      var ZJ;
      return (null === (ZJ = gJ) || void 0 === ZJ ? void 0 : ZJ.name) === JJ ? gJ.stepsDone : CJ
    }

    function EJ(JJ, ZJ) {
      if (! function(JJ) {
          return gJ ? gJ.name === JJ : "welcome" === JJ
        }(JJ) || !AJ(ZJ) || bJ(JJ).has(ZJ)) return !1;
      if (gJ) return !0;
      const cJ = iJ[ZJ];
      return cJ ? !IJ()[cJ] || tJ.has(ZJ) : !IJ()[hJ[JJ]]
    }

    function HJ(JJ) {
      var ZJ;
      return null !== (ZJ = LJ(JJ).find((ZJ => EJ(JJ, ZJ)))) && void 0 !== ZJ ? ZJ : null
    }

    function aJ(JJ) {
      var ZJ;
      wJ(hJ[JJ]), (null === (ZJ = gJ) || void 0 === ZJ ? void 0 : ZJ.name) === JJ && (gJ = null)
    }

    function vJ(JJ) {
      const ZJ = (gJ ? [gJ.name] : ["welcome", "docsOverview"]).find((ZJ => HJ(ZJ) === JJ));
      if (!ZJ) return;
      bJ(ZJ).add(JJ);
      const cJ = iJ[JJ];
      cJ && (wJ(cJ), gJ || tJ.add(JJ)), null === HJ(ZJ) && aJ(ZJ), jJ()
    }

    function zJ(JJ, ZJ) {
      const cJ = LJ(JJ),
        eJ = bJ(JJ);
      for (let sJ = cJ.indexOf(ZJ) - 1; sJ >= 0; sJ--)
        if (eJ.has(cJ[sJ]) && AJ(cJ[sJ])) return cJ[sJ];
      return null
    }

    function QJ(JJ, ZJ) {
      return null !== zJ(JJ, ZJ)
    }

    function VJ(JJ, ZJ) {
      const cJ = zJ(JJ, ZJ);
      cJ && (bJ(JJ).delete(cJ), jJ())
    }

    function GJ(JJ) {
      aJ(JJ), "welcome" === JJ && LJ("welcome").forEach((JJ => {
        const ZJ = iJ[JJ];
        ZJ && wJ(ZJ)
      })), jJ()
    }

    function kJ(JJ) {
      gJ = {
        name: JJ,
        stepsDone: new Set
      }, jJ()
    }

    function dJ() {
      (gJ || 0 !== CJ.size || 0 !== tJ.size) && (gJ = null, CJ.clear(), tJ.clear(), jJ())
    }

    function MJ(JJ, ZJ) {
      const cJ = ZJ ? JJ : RJ === JJ ? null : RJ;
      cJ !== RJ && (RJ = cJ, jJ())
    }

    function YJ(JJ, ZJ) {
      pJ.has(JJ) === ZJ && (ZJ ? pJ.delete(JJ) : pJ.add(JJ), jJ())
    }

    function uJ(JJ) {
      return qJ.add(JJ), () => {
        qJ.delete(JJ)
      }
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
  },
  39916: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => bJ,
      B: () => wJ,
      F: () => IJ,
      G: () => SJ,
      J: () => tJ,
      K: () => pJ,
      N: () => sJ,
      c: () => iJ,
      e: () => xJ,
      g: () => jJ,
      h: () => FJ,
      i: () => PJ,
      k: () => WJ,
      n: () => nJ,
      r: () => AJ,
      t: () => RJ,
      x: () => LJ
    });
    var eJ = cJ(5919);

    function sJ(JJ) {
      return Math.floor(JJ).toLocaleString("en-US")
    }
    const nJ = 2e3,
      WJ = .005,
      PJ = .001,
      xJ = 2,
      FJ = "Fluid Tank",
      iJ = "Coolant Mixer",
      hJ = 144;

    function SJ(JJ) {
      const ZJ = JJ.split("|")[0];
      return (0, eJ.m)(ZJ) ? ZJ === eJ.e ? "cryo" : "water" : null
    }
    const RJ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      CJ = 63;

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const cJ = ZJ ? function(JJ, ZJ, cJ) {
        const eJ = RJ.findIndex((eJ => {
          let [sJ, nJ, WJ] = eJ;
          return sJ === JJ && nJ === ZJ && WJ === cJ
        }));
        return eJ < 0 ? 0 : 1 << eJ
      }(ZJ[0], ZJ[1], ZJ[2]) : 0;
      return "maker" === JJ ? {
        kind: JJ,
        faces: cJ
      } : "user" === JJ ? {
        kind: JJ,
        faces: CJ & ~cJ
      } : {
        kind: JJ,
        faces: CJ
      }
    }

    function gJ(JJ) {
      return "pipe" === JJ || "tank" === JJ || "maker" === JJ
    }

    function pJ(JJ, ZJ, cJ) {
      return 0 !== (JJ.faces & 1 << cJ) && 0 !== (ZJ.faces & 1 << (1 ^ cJ)) && (gJ(JJ.kind) || gJ(ZJ.kind))
    }
    const qJ = (JJ, ZJ, cJ, eJ) => ({
        input: JJ,
        inputAmount: eJ,
        output: ZJ,
        outputAmount: cJ
      }),
      jJ = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [qJ("Uranium Grit", "Uranium Pellet", 1, 12), qJ("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [qJ("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hJ,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function IJ(JJ, ZJ) {
      return 1e3 * (null !== ZJ && void 0 !== ZJ ? ZJ : 0) / JJ.opMs
    }

    function wJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const cJ = IJ(jJ["Coolant Mixer"], hJ) * ZJ;
      return JJ <= 0 ? 0 : Math.ceil(JJ / cJ - 1e-9)
    }
    const LJ = "baf2Water",
      AJ = "baf2waterclose",
      bJ = "baf2wateropen"
  },
  41170: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      e: () => hJ
    });
    var eJ = cJ(5835),
      sJ = cJ(5858),
      nJ = cJ(5875);
    const WJ = [0, 0, 0, 1, 1, 1],
      PJ = (0, sJ.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      xJ = (0, sJ.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      FJ = (0, sJ.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      iJ = [0, 1, 2, 3].map((JJ => (0, sJ.e)((0, sJ.p)([
        [3, 2, 0, 5, 7, 3]
      ], JJ))));

    function hJ(JJ) {
      const {
        Yg: ZJ,
        model: cJ,
        blockModel: sJ,
        meta: hJ
      } = eJ.k[JJ];
      return void 0 !== ZJ ? ZJ : "CentreCross" === cJ ? PJ : null !== sJ && void 0 !== sJ && sJ.startsWith("torch") ? hJ.halfblockPlacement === nJ.d.side ? iJ[hJ.rot - 1] : hJ.halfblockPlacement === nJ.d.top ? FJ : xJ : WJ
    }
  },
  39906: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => GJ,
      f: () => kJ
    });
    var eJ = cJ(5835),
      sJ = cJ(5866);
    const nJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var WJ = cJ(5878),
      PJ = cJ(39722),
      xJ = cJ(5875);
    const FJ = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function iJ(JJ) {
      let [ZJ, cJ] = JJ;
      return [-cJ, ZJ]
    }

    function hJ(JJ, ZJ) {
      return JJ[0] === ZJ[0] && JJ[1] === ZJ[1]
    }

    function SJ(JJ, ZJ) {
      return JJ[0] * ZJ[0] + JJ[1] * ZJ[1] === 0
    }
    const RJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var CJ = cJ(5910);

    function tJ(JJ, ZJ, cJ, eJ, sJ) {
      return ZJ < CJ.n || ZJ >= CJ.n + CJ.r || Math.floor(JJ / CJ.x) === Math.floor(eJ / CJ.x) && Math.floor(cJ / CJ.x) === Math.floor(sJ / CJ.x)
    }
    const gJ = "Splitter",
      pJ = "Sorting Gate",
      qJ = new Set(CJ.J),
      jJ = new Set([...CJ.J, "Belt Loader", "Fast Loader", pJ]),
      IJ = new Set(CJ.v),
      wJ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function LJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.meta.rootName) && void 0 !== ZJ ? ZJ : ""
    }

    function AJ(JJ) {
      return LJ(JJ) === CJ.g && (0, CJ.R)(eJ.k[JJ].name)
    }
    var bJ = cJ(5870),
      EJ = cJ(5890);
    const HJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function aJ(JJ) {
      var ZJ, cJ;
      const sJ = null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta;
      return (null === sJ || void 0 === sJ ? void 0 : sJ.rootName) !== EJ.n ? null : {
        rot: null !== (cJ = sJ.rot) && void 0 !== cJ ? cJ : 1,
        half: (0, EJ.d)(sJ.rootName, sJ.metaStr)
      }
    }

    function vJ(JJ, ZJ, cJ, eJ) {
      return aJ(JJ(ZJ, cJ, eJ))
    }

    function zJ(JJ, ZJ, cJ, eJ, sJ) {
      let {
        rot: nJ,
        half: WJ
      } = sJ;
      const [PJ, xJ] = (0, EJ.j)(nJ, WJ), FJ = vJ(JJ, ZJ + PJ, cJ, eJ + xJ);
      return null !== FJ && FJ.rot === nJ && FJ.half === EJ.r[WJ]
    }
    var QJ = cJ(39914);
    const VJ = [new class {
      constructor() {
        this.reshapeOffsets = RJ
      }
      handles(JJ) {
        var ZJ;
        return "Stairs" === (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.model)
      }
      affects(JJ) {
        return this.handles(JJ)
      }
      shape(JJ, ZJ, cJ, sJ, nJ) {
        const WJ = this.stairsOf(nJ),
          PJ = this.cornerAt(JJ, ZJ, cJ, sJ, WJ),
          FJ = WJ.half === xJ.d.top ? "top" : "bot";
        return (0, eJ.m)(`${eJ.k[nJ].meta.rootName}|meta|rot${WJ.rot}|${FJ}${null===PJ?"":`|${PJ}`}`)
      }
      stairsOf(JJ) {
        const {
          rot: ZJ,
          halfblockPlacement: cJ
        } = eJ.k[JJ].meta;
        return {
          rot: ZJ,
          half: cJ
        }
      }
      stairsAt(JJ, ZJ, cJ, eJ) {
        const sJ = JJ(ZJ, cJ, eJ);
        return this.handles(sJ) ? this.stairsOf(sJ) : null
      }
      cornerAt(JJ, ZJ, cJ, eJ, sJ) {
        let {
          rot: nJ,
          half: WJ
        } = sJ;
        const PJ = FJ[nJ],
          xJ = sJ => {
            let [PJ, xJ] = sJ;
            const FJ = this.stairsAt(JJ, ZJ + PJ, cJ, eJ + xJ);
            return null !== FJ && FJ.rot === nJ && FJ.half === WJ
          },
          RJ = this.stairsAt(JJ, ZJ + PJ[0], cJ, eJ + PJ[1]);
        if (null !== RJ && RJ.half === WJ) {
          const JJ = FJ[RJ.rot];
          if (SJ(PJ, JJ) && !xJ([-JJ[0], -JJ[1]])) return hJ(JJ, iJ(PJ)) ? "outerLeft" : "outerRight"
        }
        const CJ = this.stairsAt(JJ, ZJ - PJ[0], cJ, eJ - PJ[1]);
        if (null !== CJ && CJ.half === WJ) {
          const JJ = FJ[CJ.rot];
          if (SJ(PJ, JJ) && !xJ(JJ)) return hJ(JJ, iJ(PJ)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = nJ, this.rootIds = new Set(sJ.d.map((JJ => (0, eJ.m)(JJ))))
      }
      handles(JJ) {
        var ZJ;
        const cJ = null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta;
        return void 0 !== cJ && this.rootIds.has(cJ.rootId)
      }
      affects(JJ) {
        return this.handles(JJ)
      }
      placedBy(JJ) {
        return eJ.k[JJ].meta.rootName === sJ.l ? null : sJ.l
      }
      shape(JJ, ZJ, cJ, nJ, WJ) {
        const {
          rootId: PJ,
          rootName: xJ,
          rot: FJ
        } = eJ.k[WJ].meta;
        let iJ = 0;
        return sJ.r[FJ].forEach(((sJ, WJ) => {
          var xJ;
          let [hJ, SJ, RJ] = sJ;
          const CJ = null === (xJ = eJ.k[JJ(ZJ + hJ, cJ + SJ, nJ + RJ)]) || void 0 === xJ ? void 0 : xJ.meta;
          (null === CJ || void 0 === CJ ? void 0 : CJ.rootId) === PJ && CJ.rot === FJ && (iJ |= 1 << WJ)
        })), (0, eJ.m)((0, sJ.c)(xJ, FJ, iJ))
      }
    }, ...WJ.d.map((JJ => new PJ.d(JJ))), new class {
      constructor() {
        this.reshapeOffsets = wJ
      }
      handles(JJ) {
        const ZJ = LJ(JJ);
        return qJ.has(ZJ) || ZJ === CJ.g
      }
      affects(JJ) {
        const ZJ = LJ(JJ);
        return jJ.has(ZJ) || IJ.has(ZJ) || ZJ === gJ || ZJ === CJ.g || void 0 !== CJ.b[ZJ]
      }
      shape(JJ, ZJ, cJ, sJ, nJ, WJ) {
        const {
          rootName: PJ,
          rot: xJ
        } = eJ.k[nJ].meta;
        return PJ === CJ.g ? WJ ? nJ : function(JJ, ZJ, cJ, sJ, nJ) {
          const [WJ, PJ] = CJ.e[nJ - 1];
          for (let xJ = 1; xJ <= CJ.I; xJ++) {
            const [FJ, iJ] = [ZJ - WJ * xJ, sJ - PJ * xJ], hJ = JJ(FJ, cJ, iJ);
            if (LJ(hJ) === CJ.g && eJ.k[hJ].meta.rot === nJ && tJ(ZJ, cJ, sJ, FJ, iJ)) return (0, eJ.m)((0, CJ.$)(nJ, !AJ(hJ)))
          }
          return (0, eJ.m)((0, CJ.$)(nJ, !1))
        }(JJ, ZJ, cJ, sJ, xJ) : (0, eJ.m)((0, CJ.K)(PJ, xJ, function(JJ, ZJ, cJ, sJ, nJ) {
          const [WJ, PJ] = CJ.e[nJ - 1], xJ = (nJ, WJ) => function(JJ, ZJ, cJ) {
            var sJ;
            const nJ = null === (sJ = eJ.k[JJ]) || void 0 === sJ ? void 0 : sJ.meta;
            if (!nJ) return !1;
            const WJ = nJ.rootName,
              PJ = jJ.has(WJ) || AJ(JJ);
            if (!PJ && !IJ.has(WJ) && WJ !== gJ) return !1;
            const [xJ, FJ] = CJ.e[nJ.rot - 1];
            if (PJ && xJ === -ZJ && FJ === -cJ) return !0;
            if (IJ.has(WJ)) return xJ === ZJ && FJ === cJ;
            const iJ = eJ.k[JJ].name;
            return (WJ === gJ ? (0, CJ.X)(iJ, xJ, FJ) : WJ === pJ ? [(0, CJ.M)(iJ, xJ, FJ)] : []).some((JJ => {
              let [eJ, sJ] = JJ;
              return eJ === -ZJ && sJ === -cJ
            }))
          }(JJ(ZJ + nJ, cJ, sJ + WJ), nJ, WJ), FJ = JJ(ZJ - WJ, cJ, sJ - PJ), iJ = LJ(FJ) === gJ && eJ.k[FJ].meta.rot === nJ, hJ = 1 === CJ.b[LJ(JJ(ZJ, cJ - 1, sJ))] || -1 === CJ.b[LJ(JJ(ZJ, cJ + 1, sJ))];
          if (hJ || iJ || xJ(-WJ, -PJ)) return null;
          const SJ = xJ(-PJ, WJ),
            RJ = xJ(PJ, -WJ);
          if (SJ === RJ) return null;
          return SJ ? "turnLeft" : "turnRight"
        }(JJ, ZJ, cJ, sJ, xJ)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = HJ, this.rootId = (0, eJ.m)(EJ.n)
      }
      handles(JJ) {
        var ZJ;
        return (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta.rootId) === this.rootId
      }
      affects(JJ) {
        return this.handles(JJ)
      }
      shape(JJ, ZJ, cJ, sJ, nJ, WJ) {
        const PJ = aJ(nJ);
        return (0, eJ.m)((xJ = PJ.rot, null !== (FJ = WJ ? this.reshapedHalf(JJ, ZJ, cJ, sJ, PJ) : this.placedHalf(JJ, ZJ, cJ, sJ, PJ.rot)) ? (0, EJ.b)(EJ.n, xJ, FJ) : 1 === xJ ? EJ.n : `${EJ.n}|meta|rot${xJ}`));
        var xJ, FJ
      }
      placedHalf(JJ, ZJ, cJ, eJ, sJ) {
        const [nJ, WJ] = bJ.c[sJ];
        for (const [PJ, xJ] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const FJ = ZJ + xJ * nJ,
            iJ = eJ + xJ * WJ,
            hJ = vJ(JJ, FJ, cJ, iJ);
          if (null !== hJ && hJ.rot === sJ && (null === hJ.half || !zJ(JJ, FJ, cJ, iJ, hJ))) return PJ
        }
        return null
      }
      reshapedHalf(JJ, ZJ, cJ, eJ, sJ) {
        if (null !== sJ.half && zJ(JJ, ZJ, cJ, eJ, sJ)) return sJ.half;
        for (const nJ of ["right", "left"]) {
          const [WJ, PJ] = (0, EJ.j)(sJ.rot, nJ), xJ = vJ(JJ, ZJ + WJ, cJ, eJ + PJ);
          if (null !== xJ && xJ.rot === sJ.rot && xJ.half === EJ.r[nJ]) return nJ
        }
        return null
      }
    }, new QJ.d];

    function GJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const WJ of VJ)
        if (WJ.handles(sJ)) return WJ.shape(JJ, ZJ, cJ, eJ, sJ, nJ);
      return sJ
    }

    function kJ(JJ) {
      for (const eJ of VJ) {
        var ZJ, cJ;
        if (eJ.handles(JJ)) return null !== (ZJ = null === (cJ = eJ.placedBy) || void 0 === cJ ? void 0 : cJ.call(eJ, JJ)) && void 0 !== ZJ ? ZJ : null
      }
      return null
    }
  },
  39914: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => EJ,
      g: () => IJ,
      j: () => jJ
    });
    var eJ = cJ(5835),
      sJ = cJ(5851),
      nJ = cJ(5919),
      WJ = cJ(39916),
      PJ = cJ(5910);
    const xJ = (0, WJ.J)("pipe"),
      FJ = (0, WJ.J)("tank"),
      iJ = (0, WJ.J)("port"),
      hJ = "Reactor Port";

    function SJ(JJ, ZJ, cJ) {
      const eJ = new Set([nJ.h, nJ.e, hJ, ...ZJ, ...cJ, ...JJ ? [WJ.h] : []]);
      return {
        makers: new Set(ZJ),
        roots: eJ
      }
    }
    const RJ = {
        water: SJ(!0, ["Condenser"], ["Centrifuge", "Synthesizer", WJ.c]),
        cryo: SJ(!1, [WJ.c], [])
      },
      CJ = new Set([...RJ.water.roots, ...RJ.cryo.roots]),
      tJ = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      gJ = sJ.d.map((JJ => tJ[JJ])),
      pJ = gJ.map((JJ => {
        let [ZJ, cJ, eJ] = JJ;
        return WJ.t.findIndex((JJ => {
          let [sJ, nJ, WJ] = JJ;
          return sJ === ZJ && nJ === cJ && WJ === eJ
        }))
      }));

    function qJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const cJ = eJ.k[JJ],
        sJ = null === cJ || void 0 === cJ ? void 0 : cJ.meta.rootName,
        SJ = RJ[ZJ];
      if (!sJ || !SJ.roots.has(sJ)) return null;
      if ((0, nJ.m)(sJ)) return (0, WJ.G)(cJ.name) === ZJ ? xJ : null;
      if (sJ === WJ.h) return FJ;
      if (sJ === hJ) return cJ.name.endsWith("|Water") ? iJ : null;
      const [CJ, tJ] = PJ.e[(cJ.meta.rot || 1) - 1];
      return (0, WJ.J)(SJ.makers.has(sJ) ? "maker" : "user", [-CJ, 0, -tJ])
    }

    function jJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: PJ
      } = RJ[nJ];
      return gJ.some(((FJ, iJ) => {
        var hJ, SJ;
        let [RJ, CJ, tJ] = FJ;
        const gJ = JJ(ZJ + RJ, cJ + CJ, sJ + tJ),
          jJ = qJ(gJ, nJ);
        return null !== jJ && PJ.has(null !== (hJ = null === (SJ = eJ.k[gJ]) || void 0 === SJ ? void 0 : SJ.meta.rootName) && void 0 !== hJ ? hJ : "") && !(0, WJ.K)(xJ, jJ, pJ[iJ])
      }))
    }

    function IJ(JJ) {
      const ZJ = eJ.k[JJ];
      return ZJ ? (0, WJ.G)(ZJ.name) : null
    }
    let wJ = null;

    function LJ(JJ) {
      if (!wJ) {
        wJ = new Map;
        for (const JJ of ["water", "cryo"])
          for (let ZJ = 0; ZJ < 64; ZJ++)
            for (const cJ of [!1, !0]) wJ.set((0, nJ.o)(JJ, ZJ, cJ), {
              BR: JJ,
              mask: ZJ,
              full: cJ
            })
      }
      return wJ.get(JJ)
    }
    const AJ = new Map(Array.from({
      length: nJ.j + 1
    }, ((JJ, ZJ) => [(0, nJ.q)(ZJ), ZJ])));

    function bJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
      return gJ.some(((PJ, xJ) => {
        var FJ, iJ, hJ;
        let [SJ, RJ, CJ] = PJ;
        if (0 === (WJ >> xJ & 1)) return !1;
        const tJ = null !== (FJ = null === (iJ = eJ.k[JJ(ZJ + SJ, cJ + RJ, sJ + CJ)]) || void 0 === iJ ? void 0 : iJ.name) && void 0 !== FJ ? FJ : "",
          gJ = LJ(tJ);
        return gJ ? gJ.BR === nJ && gJ.full : (null !== (hJ = function(JJ) {
          var ZJ;
          return null !== (ZJ = AJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
        }(tJ)) && void 0 !== hJ ? hJ : 0) > 0
      }))
    }
    class EJ {
      constructor() {
        this.reshapeOffsets = gJ
      }
      handles(JJ) {
        return null !== IJ(JJ)
      }
      affects(JJ) {
        var ZJ, cJ;
        return CJ.has(null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.meta.rootName) && void 0 !== ZJ ? ZJ : "")
      }
      placedBy(JJ) {
        var ZJ;
        return (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta.rootName) === nJ.e ? nJ.h : null
      }
      shape(JJ, ZJ, cJ, sJ, PJ, FJ) {
        var iJ, hJ, SJ;
        const RJ = null !== (iJ = null === (hJ = eJ.k[PJ]) || void 0 === hJ ? void 0 : hJ.name) && void 0 !== iJ ? iJ : "",
          CJ = FJ || RJ !== nJ.h ? null !== (SJ = (0, WJ.G)(RJ)) && void 0 !== SJ ? SJ : "water" : function(JJ, ZJ, cJ, eJ) {
            return gJ.some(((sJ, nJ) => {
              let [PJ, FJ, iJ] = sJ;
              const hJ = qJ(JJ(ZJ + PJ, cJ + FJ, eJ + iJ), "cryo");
              return null !== hJ && "port" !== hJ.kind && (0, WJ.K)(xJ, hJ, pJ[nJ])
            })) ? "cryo" : "water"
          }(JJ, ZJ, cJ, sJ),
          tJ = function(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              nJ = 0;
            return gJ.forEach(((PJ, FJ) => {
              let [iJ, hJ, SJ] = PJ;
              const RJ = qJ(JJ(ZJ + iJ, cJ + hJ, eJ + SJ), sJ);
              RJ && (0, WJ.K)(xJ, RJ, pJ[FJ]) && (nJ |= 1 << FJ)
            })), nJ
          }(JJ, ZJ, cJ, sJ, CJ),
          jJ = FJ ? function(JJ) {
            var ZJ;
            return !0 === (null === (ZJ = LJ(JJ)) || void 0 === ZJ ? void 0 : ZJ.full)
          }(RJ) : bJ(JJ, ZJ, cJ, sJ, CJ, tJ);
        return (0, eJ.m)((0, nJ.o)(CJ, tJ, jJ))
      }
    }
  },
  38375: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return null === JJ || null === ZJ ? JJ === ZJ : JJ[0] === ZJ[0] && JJ[1] === ZJ[1] && JJ[2] === ZJ[2]
    }

    function sJ(JJ) {
      return [JJ[0] + .5, JJ[1] + .5, JJ[2] + .5]
    }
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    })
  },
  39671: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      d: () => nJ
    });
    const eJ = ["Chest", "Loot Chest", "Moonstone Chest"],
      sJ = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function nJ(JJ) {
      return sJ.find((ZJ => ZJ.exactMatch ? JJ === ZJ.name : JJ.includes(ZJ.name)))
    }
  },
  38413: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return JJ.includes("Leaf Bed")
    }

    function sJ(JJ) {
      return / Bed(?: Head)?(?:\||$)/.test(JJ) && !eJ(JJ)
    }

    function nJ(JJ) {
      return JJ.includes(" Strongbed")
    }

    function WJ(JJ) {
      return eJ(JJ) || sJ(JJ) || nJ(JJ)
    }
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => eJ,
      g: () => nJ,
      j: () => sJ
    })
  },
  38407: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ
    });
    var eJ = cJ(38413),
      sJ = cJ(5835);
    const nJ = [],
      WJ = [],
      PJ = [],
      xJ = [];
    for (const iJ of Object.keys(sJ.q))(0, eJ.f)(iJ) ? nJ.push(iJ) : (0, eJ.j)(iJ) && WJ.push(iJ), (0, eJ.g)(iJ) && PJ.push(iJ), (iJ.includes(" Bed Head") || iJ.includes(" Strongbed Head")) && xJ.push(iJ);
    const FJ = {
      leafBeds: nJ,
      woolBeds: WJ,
      strongBeds: PJ,
      beds: [...nJ, ...WJ, ...PJ],
      bedHeads: xJ,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40075: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);