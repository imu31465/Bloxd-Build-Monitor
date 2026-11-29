export const id = 26;
export const ids = [26];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  38341: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => WX,
      h: () => SX,
      j: () => zX,
      k: () => GX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(82),
      oX = CX(1521),
      iX = CX(1590),
      LX = CX(1517),
      cX = CX(1356),
      dX = CX(1275),
      hX = CX(38349),
      PX = CX(1373);

    function GX(XX) {
      const [RX, CX] = (0, nX.useState)((() => (0, hX.p)(XX)));
      return (0, nX.useEffect)((() => (CX((0, hX.p)(XX)), (0, hX.L)((() => {
        CX((0, hX.p)(XX))
      })))), [XX]), RX
    }

    function NX(XX, RX) {
      "function" === typeof XX ? XX(RX) : XX && (XX.current = RX)
    }

    function eX(XX) {
      let {
        tutorial: RX,
        step: CX,
        enabled: fX = !0
      } = XX;
      const aX = GX(RX);
      return fX && aX === CX
    }

    function bX(XX, RX) {
      const CX = (0, hX.r)(XX),
        fX = CX.indexOf(RX);
      return !CX.slice(fX + 1).some((RX => (0, hX.y)(XX, RX)))
    }

    function QX(XX, RX, CX, fX) {
      let {
        tutorial: aX,
        step: nX,
        waitForClick: AX = !1,
        onPrevious: oX
      } = XX;
      const iX = RX && (0, hX.u)(aX, nX),
        LX = RX && !bX(aX, nX),
        dX = AX ? fX : CX;
      let PX = null;
      iX ? PX = () => {
        null === oX || void 0 === oX || oX(), (0, hX.t)(aX, nX)
      } : LX && (PX = () => {
        (0, hX.n)(aX)
      }), (0, cX.q)("popup", null !== dX && void 0 !== dX ? dX : CX, PX, RX && null !== dX, null, iX ? void 0 : "controller:menusSkipTutorial")
    }

    function TX(XX) {
      let {
        tutorial: RX,
        step: CX,
        text: fX,
        waitForClick: aX = !1,
        onPrevious: nX
      } = XX;
      const {
        t: AX
      } = (0, dX.E)(), oX = bX(RX, CX);
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, PX.jsx)("div", {
          className: "TutorialStepText",
          children: fX
        }), (0, PX.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hX.u)(RX, CX) && (0, PX.jsx)(iX.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === nX || void 0 === nX || nX(), (0, hX.t)(RX, CX)
            },
            children: AX("tutorial:back")
          }), !aX && (0, PX.jsx)(iX.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hX.g)(CX)
            },
            padDefaultFocus: !0,
            children: AX(oX ? "tutorial:done" : "tutorial:next")
          }), !oX && (0, PX.jsx)(iX.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hX.n)(RX)
            },
            children: AX("tutorial:skip")
          })]
        })]
      })
    }
    const uX = 6;

    function jX(XX) {
      let {
        rect: RX,
        margin: CX
      } = XX;
      const fX = Math.max(0, RX.top - CX),
        aX = RX.bottom + CX,
        nX = Math.max(0, RX.left - CX),
        AX = RX.right + CX;
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: fX
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aX,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fX,
            left: 0,
            width: nX,
            height: aX - fX
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fX,
            left: AX,
            right: 0,
            height: aX - fX
          }
        })]
      })
    }

    function SX(XX) {
      let {
        target: RX,
        placement: CX,
        boxRef: fX,
        className: iX,
        spotlight: cX = !0,
        spotlightMargin: dX = uX,
        children: hX
      } = XX;
      const {
        getArrowProps: GX,
        getTooltipProps: NX,
        setTooltipRef: eX,
        setTriggerRef: bX,
        update: QX
      } = (0, oX.e)({
        placement: CX,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dX]
      });
      (0, nX.useLayoutEffect)((() => {
        bX(RX)
      }), [RX, bX]);
      const TX = function(XX, RX) {
        const [CX, fX] = (0, nX.useState)(null);
        return (0, nX.useEffect)((() => {
          if (!RX || !XX) return void fX(null);
          let CX = 0,
            aX = null;
          const nX = () => {
            const RX = XX.getBoundingClientRect();
            aX && RX.left === aX.left && RX.top === aX.top && RX.width === aX.width && RX.height === aX.height || (aX = RX, fX(RX)), CX = requestAnimationFrame(nX)
          };
          return nX(), () => {
            cancelAnimationFrame(CX)
          }
        }), [XX, RX]), CX
      }(RX, cX);
      (0, nX.useEffect)((() => {
        null === QX || void 0 === QX || QX()
      }), [TX, QX]), (0, nX.useEffect)((() => {
        if (cX || !RX || !QX) return;
        const XX = new ResizeObserver((() => {
          QX()
        }));
        return XX.observe(RX), RX.parentElement && XX.observe(RX.parentElement), () => {
          XX.disconnect()
        }
      }), [RX, cX, QX]), (0, nX.useEffect)((() => {
        cX && (null === RX || void 0 === RX || RX.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [RX, cX]);
      const SX = (0, nX.useCallback)((XX => {
        eX(XX), fX && (fX.current = XX)
      }), [eX, fX]);
      return (0, AX.createPortal)((0, PX.jsxs)(PX.Fragment, {
        children: [TX && (0, PX.jsx)(jX, {
          rect: TX,
          margin: dX
        }), (0, PX.jsxs)("div", {
          ref: SX,
          ...NX({
            className: aX()("tooltip-container SmallTextLight TutorialStep", iX)
          }),
          children: [hX, (0, PX.jsx)("div", {
            ...GX({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, LX.i)())
    }
    const zX = (0, nX.forwardRef)((function(XX, RX) {
      let {
        placement: CX = "right",
        children: fX,
        ...aX
      } = XX;
      const AX = eX(aX),
        oX = (0, nX.useRef)(null),
        iX = (0, nX.useRef)(null);
      QX(aX, AX, oX, iX);
      const [LX, cX] = (0, nX.useState)(null), dX = fX.ref, hX = (0, nX.useCallback)((XX => {
        iX.current = XX, cX(XX), NX(RX, XX), NX(dX, XX)
      }), [RX, dX]);
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, nX.cloneElement)(fX, {
          ref: hX
        }), AX && (0, PX.jsx)(SX, {
          target: LX,
          placement: CX,
          boxRef: oX,
          children: (0, PX.jsx)(TX, {
            ...aX
          })
        })]
      })
    }));

    function WX(XX) {
      const RX = eX(XX),
        CX = (0, nX.useRef)(null);
      return QX(XX, RX, CX, null), RX ? (0, AX.createPortal)((0, PX.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, PX.jsx)("div", {
          ref: CX,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, PX.jsx)(TX, {
            ...XX
          })
        })
      }), (0, LX.i)()) : null
    }
  },
  38196: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => iX,
      k: () => LX,
      m: () => cX,
      p: () => GX
    });
    var fX = CX(58),
      aX = CX(4334),
      nX = CX(3570),
      AX = CX(27);
    const oX = 8,
      iX = "InGameHeaderContainer",
      LX = "TopRightElements";

    function cX(XX) {
      const [RX] = (0, aX.b)(), [CX, nX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const RX = document.querySelector(`.${iX}`),
          CX = document.querySelector(`.${LX}`),
          fX = () => {
            const fX = XX.getBoundingClientRect(),
              aX = RX ? RX.getBoundingClientRect().right : 0,
              AX = CX ? CX.getBoundingClientRect().left : window.innerWidth,
              iX = fX.left < aX + oX,
              LX = fX.right > AX - oX;
            nX(iX || LX)
          };
        fX();
        const aX = new ResizeObserver(fX);
        return aX.observe(XX), RX && aX.observe(RX), CX && aX.observe(CX), () => {
          aX.disconnect()
        }
      }), [XX, RX]), CX
    }
    const dX = `.InGameUi .${iX}`,
      hX = [dX, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PX = 1e3;

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aX, iX] = (0, fX.useState)(null);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const fX = new ResizeObserver((() => {
          LX()
        }));
        fX.observe(XX), RX && RX !== XX && fX.observe(RX);
        let aX = [];

        function LX() {
          var nX, AX, LX;
          const cX = XX.getBoundingClientRect(),
            PX = function() {
              const XX = hX.map((XX => document.querySelector(XX))).filter((XX => null !== XX));
              for (const RX of XX) aX.includes(RX) || fX.observe(RX);
              for (const RX of aX) XX.includes(RX) || fX.unobserve(RX);
              return aX = XX, XX
            }(),
            GX = PX.filter((XX => {
              const RX = XX.getBoundingClientRect();
              return RX.width > 0 && RX.height > 0 && cX.left < RX.right + oX && cX.right > RX.left - oX
            }));
          if (0 === GX.length && !CX) return void iX(null);
          const NX = PX.find((XX => XX.matches(dX))),
            eX = Math.max(null !== (nX = null === NX || void 0 === NX ? void 0 : NX.getBoundingClientRect().bottom) && void 0 !== nX ? nX : 0, ...GX.map((XX => XX.getBoundingClientRect().bottom))),
            bX = null !== (AX = null === RX || void 0 === RX || null === (LX = RX.offsetParent) || void 0 === LX ? void 0 : LX.getBoundingClientRect().top) && void 0 !== AX ? AX : 0;
          iX(Math.ceil(eX + oX / 2) - Math.round(bX))
        }
        const cX = setInterval(LX, PX);
        LX(), window.addEventListener("resize", LX);
        const GX = (0, AX.m)(nX.f, LX);
        return () => {
          fX.disconnect(), clearInterval(cX), window.removeEventListener("resize", LX), GX()
        }
      }), [XX, RX, CX]), aX
    }
  },
  39591: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX,
      d: () => fX,
      f: () => oX,
      h: () => aX,
      j: () => AX,
      l: () => nX
    });
    const fX = 1.001,
      aX = .501,
      nX = .025,
      AX = .75,
      oX = .08,
      iX = 4;

    function LX() {
      const XX = aX,
        RX = nX,
        CX = XX - RX / 2,
        fX = (2 * XX - 2 * RX) / (2 * iX - 1),
        AX = [];
      for (const aX of [-CX, CX])
        for (const nX of [-CX, CX])
          for (let CX = 0; CX < iX; CX++) {
            const oX = -XX + RX + fX * (2 * CX + .5);
            AX.push([fX, RX, RX, oX, aX, nX]), AX.push([RX, fX, RX, aX, oX, nX]), AX.push([RX, RX, fX, aX, nX, oX])
          }
      for (const aX of [-CX, CX])
        for (const XX of [-CX, CX])
          for (const fX of [-CX, CX]) AX.push([RX, RX, RX, aX, XX, fX]);
      return AX
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  40050: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => oX,
      i: () => iX
    });
    const fX = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aX = [0, 1, 2, 0, 2, 3],
      nX = [4, 5];

    function AX(XX, RX, CX, fX, aX) {
      for (let AX = 0; AX < 6; AX++) nX.includes(AX) === aX && LX(XX, RX, CX, fX, AX)
    }

    function oX(XX, RX, CX, fX) {
      for (let aX = 0; aX < 6; aX++) LX(XX, RX, CX, fX, aX)
    }

    function iX(XX, RX, CX, nX, AX) {
      for (let oX = 0; oX < 6; oX++)
        for (const iX of [0, 1]) {
          const [LX, cX, dX] = [iX + 2, iX + 1, (iX + 3) % 4], hX = XX.length / 3;
          for (const [RX, aX] of [
              [iX, cX],
              [LX, cX],
              [LX, dX],
              [iX, dX]
            ])
            for (let iX = 0; iX < 3; iX++) {
              const LX = fX[3 * (4 * oX + RX) + iX],
                cX = fX[3 * (4 * oX + aX) + iX];
              XX.push((LX + (cX - LX) * AX) * nX / 2 + CX[iX])
            }
          for (const XX of aX) RX.push(hX + XX)
        }
    }

    function LX(XX, RX, CX, nX, AX) {
      let [oX, iX, LX] = CX, [cX, dX, hX] = nX;
      const PX = XX.length / 3;
      for (let aX = 4 * AX; aX < 4 * AX + 4; aX++) XX.push(fX[3 * aX] * cX / 2 + oX, fX[3 * aX + 1] * dX / 2 + iX, fX[3 * aX + 2] * hX / 2 + LX);
      for (const fX of aX) RX.push(PX + fX)
    }
  },
  41201: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      f: () => iX,
      h: () => AX,
      j: () => LX,
      l: () => cX
    });
    var fX = CX(41207),
      aX = CX(40050);
    const nX = .35,
      AX = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      oX = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      iX = [.95, .2, .15];
    class LX {
      constructor() {
        this.groups = []
      }
      add(XX, RX, CX, aX, nX) {
        let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fX.c;
        for (const fX of this.groups)
          if (hX(fX, aX, nX)) return fX.cells.push(XX, RX, CX), void fX.boxes.push(AX);
        this.groups.push({
          rgb: aX,
          look: nX,
          cells: [XX, RX, CX],
          boxes: [AX]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class cX {
      constructor(XX) {
        this.api = XX, this.shown = []
      }
      show(XX) {
        const RX = [];
        for (const CX of XX) {
          const XX = this.shown.findIndex((XX => {
            let {
              group: RX
            } = XX;
            return hX(RX, CX.rgb, CX.look) && PX(RX, CX)
          })); - 1 === XX ? RX.push(this.build(CX)) : (RX.push(this.shown[XX]), this.shown.splice(XX, 1))
        }
        this.dispose(), this.shown = RX
      }
      dispose() {
        for (const {
            meshes: XX
          }
          of this.shown)
          for (const RX of XX) this.api.disposeGameMesh(RX);
        this.shown = []
      }
      build(XX) {
        const {
          rgb: RX,
          look: CX,
          boxes: fX
        } = XX, AX = [RX[0] + (1 - RX[0]) * nX, RX[1] + (1 - RX[1]) * nX, RX[2] + (1 - RX[2]) * nX], oX = [this.buildMesh(XX.cells, RX, CX.alpha, ((XX, RX, aX, nX) => {
          dX(XX, RX, aX, fX[nX], CX.size, !1)
        })), this.buildMesh(XX.cells, AX, CX.alpha, ((XX, RX, aX, nX) => {
          dX(XX, RX, aX, fX[nX], CX.size, !0)
        }))];
        return CX.crossed && oX.push(this.buildMesh(XX.cells, RX, .9, ((XX, RX, fX) => {
          (0, aX.i)(XX, RX, fX, CX.size + .01, .12)
        }))), {
          group: XX,
          meshes: oX
        }
      }
      buildMesh(XX, RX, CX, fX) {
        const aX = [XX[0], XX[1], XX[2]],
          nX = [],
          AX = [];
        for (let oX = 0; oX < XX.length; oX += 3) fX(nX, AX, [XX[oX] - aX[0] + .5, XX[oX + 1] - aX[1] + .5, XX[oX + 2] - aX[2] + .5], oX / 3);
        return this.api.createGameMesh({
          positions: nX,
          indices: AX
        }, {
          rgb: [RX[0], RX[1], RX[2]],
          alpha: CX
        }, aX)
      }
    }

    function dX(XX, RX, CX, fX, nX, AX) {
      for (let oX = 0; oX < fX.length; oX += 6) {
        const iX = [0, 0, 0],
          LX = [0, 0, 0];
        for (let XX = 0; XX < 3; XX++) iX[XX] = CX[XX] + ((fX[oX + XX] + fX[oX + XX + 3]) / 2 - .5) * nX, LX[XX] = (fX[oX + XX + 3] - fX[oX + XX]) * nX;
        (0, aX.c)(XX, RX, iX, LX, AX)
      }
    }

    function hX(XX, RX, CX) {
      return XX.rgb[0] === RX[0] && XX.rgb[1] === RX[1] && XX.rgb[2] === RX[2] && XX.look === CX
    }

    function PX(XX, RX) {
      if (XX.cells.length !== RX.cells.length) return !1;
      for (let CX = 0; CX < XX.cells.length; CX++)
        if (XX.cells[CX] !== RX.cells[CX]) return !1;
      return XX.boxes.every(((XX, CX) => XX === RX.boxes[CX]))
    }
  },
  41214: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => Pf
    });
    const fX = [0, 90, 180, 270],
      aX = "plotsblueprint";
    var nX = CX(58),
      AX = CX(3483),
      oX = CX(23),
      iX = CX(1585),
      LX = CX(2206),
      cX = CX(1275),
      dX = CX(1189),
      hX = CX.n(dX),
      PX = CX(1803),
      GX = CX(41221),
      NX = CX(38128),
      eX = CX(1482),
      bX = CX(2124),
      QX = CX(2204),
      TX = CX(4646),
      uX = CX(1926);

    function jX() {}
    const SX = (0, nX.createContext)({
      hint: null,
      journalRef: jX,
      placementCardRef: jX,
      buildRef: jX
    });
    var zX = CX(27);
    const WX = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ZX = {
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
      JX = ["small", "medium", "large"].flatMap((XX => WX.flat().filter((RX => ZX[RX].tier === XX))));

    function pX(XX) {
      return ZX[XX]
    }
    const BX = new Map(WX.flatMap((XX => XX.slice(1).map(((RX, CX) => [RX, XX[CX]])))));

    function VX(XX) {
      var RX;
      return null !== (RX = BX.get(XX)) && void 0 !== RX ? RX : null
    }
    const MX = {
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

    function UX(XX, RX) {
      const CX = new Set(XX),
        fX = function(XX) {
          const RX = new Set(XX);
          return new Set(JX.filter((XX => {
            const CX = VX(XX);
            return null === CX || RX.has(CX)
          })))
        }(CX);
      return JX.map((XX => {
        const aX = XX === RX;
        if (CX.has(XX)) return {
          id: XX,
          active: aX,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const nX = MX[XX],
          AX = void 0 === nX || nX.firstBuild && CX.size > 0 ? null : nX.key;
        return fX.has(XX) ? {
          id: XX,
          active: aX,
          note: AX,
          state: "open",
          unlockedBy: null
        } : {
          id: XX,
          active: aX,
          note: AX,
          state: "locked",
          unlockedBy: VX(XX)
        }
      }))
    }
    const FX = "plotsJournalChanged";
    class xX {
      constructor(XX, RX) {
        this.api = XX, this.placement = RX, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Wd(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = XX => {
          this.placement.start(XX), (0, AX.h)()
        }, this.putAway = () => {
          this.api.sendCommand(`${aX} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      ld(XX) {
        let [, RX, CX] = XX;
        this.pages = UX(RX, CX), zX.j.ed(FX, this.pages, !0)
      }
      openFromServer(XX) {
        let [, RX] = XX;
        this.openRequested = RX, this.Id()
      }
      Id() {
        const XX = this.openRequested;
        null === XX || oX.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, PX.p)() || (0, uX.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = XX, (0, AX.x)()))
      }
      Wd(XX) {
        this.reported.has(XX) || (this.reported.add(XX), this.api.sendCommand(`${aX} report ${XX}`))
      }
    }
    var yX = CX(1373);
    const kX = "KeyJ";

    function mX(XX) {
      let {
        journal: RX
      } = XX;
      const CX = (0, iX.d)(FX, RX.getPages()),
        {
          isTouchScreen: fX
        } = (0, oX.n)(["isTouchScreen"]),
        {
          t: aX
        } = (0, cX.E)(),
        LX = (0, nX.useContext)(SX),
        dX = null !== CX;
      return (0, nX.useEffect)((() => dX ? (0, GX.e)(kX) : void 0), [dX]), (0, TX.e)((XX => dX && XX.code === kX && !XX.repeat && !(0, uX.isTypingInInput)()), (XX => {
        (0, PX.F)(XX, !0, AX.x)
      })), null === CX ? null : (0, yX.jsx)(NX.c, {
        placement: "topRight",
        children: (0, yX.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, yX.jsxs)("button", {
            ref: LX.journalRef,
            type: "button",
            className: hX()("PlotsJournalButton SmallTextBold", {
              Touch: fX
            }),
            onClick: AX.x,
            children: [(0, yX.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, yX.jsx)(bX.b, {
                itemName: "Book",
                amount: 0
              })
            }), aX("plotsGame:journalButton"), !fX && (0, yX.jsx)(QX.b, {
              className: "PlotsJournalButtonKey",
              keyCode: kX
            }), "openJournal" === LX.hint && (0, yX.jsx)(eX.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var vX = CX(5691);
    const KX = [0, 90, 180, 270],
      qX = /^(meta\|rot\d)\|([lrud]+)$/,
      lX = "nesw",
      YX = /^meta\|([nesw]*)\|?(Stacked)?$/,
      DX = function(XX) {
        const RX = new WeakMap;
        return (CX, fX) => {
          let aX = RX.get(CX);
          return void 0 === aX && (aX = XX(CX, fX), RX.set(CX, aX)), aX
        }
      }((XX => new IX(XX)));
    class IX {
      constructor(XX) {
        this.blockMetadata = XX, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const RX = new Set(Object.keys(XX).map((RX => XX[RX].id)));
        RX.add(0), this.maxBlockId = Math.max(...RX)
      }
      static
      for (XX) {
        return DX(XX)
      }
      getBlockIdMapping(XX, RX) {
        const CX = this.getBlockIdMappingKey(XX, RX);
        let fX = this.blockIdMappings.get(CX);
        return void 0 === fX && KX.includes(XX) && (fX = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, XX, RX), this.blockIdMappings.set(CX, fX)), fX
      }
      turnBlockId(XX, RX, CX) {
        return this.mapBlockId(this.blockMetadata[XX], RX, this.getRotationMapping(RX, CX), CX)
      }
      getBlockIdMappingKey(XX, RX) {
        return `r${XX}|m${Number(RX)}`
      }
      createBlockIdMapping(XX, RX, CX, fX) {
        const aX = new Uint16Array(RX + 1),
          nX = this.getRotationMapping(CX, fX);
        for (const AX in XX) {
          const RX = XX[AX];
          aX[RX.id] = this.mapBlockId(RX, CX, nX, fX)
        }
        return aX
      }
      getRotationMapping(XX, RX) {
        const CX = Math.round(XX / 90),
          fX = new Uint8Array(4);
        for (let aX = 0; aX < 4; aX++) fX[aX] = (4 + aX - CX) % 4;
        if (RX) {
          let XX = fX[0];
          fX[0] = fX[1], fX[1] = XX, XX = fX[2], fX[2] = fX[3], fX[3] = XX
        }
        return fX
      }
      mapBlockId(XX, RX, CX, fX) {
        var aX;
        const {
          blockMetadata: nX
        } = this, AX = Math.round(RX / 90), {
          id: oX,
          meta: iX
        } = XX, {
          rot: LX,
          rootName: cX,
          metaStr: dX
        } = iX;
        let hX;
        const [, PX, GX] = null !== (aX = YX.exec(dX)) && void 0 !== aX ? aX : [];
        if (void 0 !== PX) {
          var NX, eX;
          hX = null !== (NX = null === (eX = nX[`${cX}|meta|${[lX.split("").filter(((XX,RX)=>PX.split("").some((XX=>{const CX=lX.indexOf(XX);return((fX?3-CX:CX)+AX)%4===RX})))).join(""),GX].filter(Boolean).join("|")}`]) || void 0 === eX ? void 0 : eX.id) && void 0 !== NX ? NX : oX
        } else if (null === LX) hX = oX;
        else {
          var bX, QX;
          const XX = CX[LX - 1] + 1;
          let RX = dX.replace(`rot${LX}`, `rot${XX}`);
          fX && iX.stairsCorner && (RX = RX.replace(/(Left|Right)$/, (XX => "Left" === XX ? "Right" : "Left"))), fX && "Chest" === cX && (RX = RX.replace(/\|(left|right)$/, ((XX, RX) => "left" === RX ? "|right" : "|left")));
          const aX = qX.exec(RX);
          if (fX && null !== aX) {
            const XX = "lrud".split("").filter((XX => aX[2].includes("l" === XX ? "r" : "r" === XX ? "l" : XX)));
            RX = `${aX[1]}|${XX.join("")}`
          }
          const AX = `${cX}|${RX}`;
          if (hX = null !== (bX = null === (QX = nX[AX]) || void 0 === QX ? void 0 : QX.id) && void 0 !== bX ? bX : null, null === hX) {
            const XX = nX[cX];
            hX = XX.rootMetaDesc === AX ? XX.id : oX
          }
        }
        return hX
      }
    }

    function wX(XX, RX, CX) {
      let {
        xRotationMappedOrigin: fX,
        shouldSwapXZ: aX
      } = CX;
      const nX = aX ? RX : XX;
      return null === fX ? nX : fX - nX
    }

    function HX(XX, RX, CX) {
      let {
        zRotationMappedOrigin: fX,
        shouldSwapXZ: aX
      } = CX;
      const nX = aX ? XX : RX;
      return null === fX ? nX : fX - nX
    }
    const sX = {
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
      OX = new Map;

    function gX(XX, RX) {
      const CX = `${XX}|${RX}`;
      let fX = OX.get(CX);
      if (void 0 === fX) {
        const {
          size: aX,
          palette: nX,
          layers: AX
        } = sX[XX], oX = 90 === RX || 270 === RX, [iX, LX] = oX ? [aX[2], aX[0]] : [aX[0], aX[2]], cX = function(XX, RX, CX) {
          let fX = null,
            aX = null,
            nX = !1;
          switch (XX) {
            case 0:
              break;
            case 90:
              fX = RX - 1, nX = !0;
              break;
            case 180:
              fX = RX - 1, aX = CX - 1;
              break;
            case 270:
              aX = CX - 1, nX = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${XX}`)
          }
          return {
            xRotationMappedOrigin: fX,
            zRotationMappedOrigin: aX,
            shouldSwapXZ: nX
          }
        }(RX, iX, LX), dX = IX.for(vX.k), hX = nX.map((XX => (0, vX.g)(dX.turnBlockId((0, vX.n)(XX), RX, !1)))), PX = [];
        AX.forEach(((XX, RX) => {
          XX.split(" ").forEach(((XX, CX) => {
            for (let fX = 0; fX < XX.length; fX++)
              if ("." !== XX[fX]) {
                const aX = [wX(fX, CX, cX), RX, HX(fX, CX, cX)];
                PX.push({
                  offset: aX,
                  block: hX[XX.charCodeAt(fX) - "a".charCodeAt(0)]
                })
              }
          }))
        })), fX = {
          size: [iX, aX[1], LX],
          cells: PX
        }, OX.set(CX, fX)
      }
      return fX
    }
    const EX = "plotsBuildProgressChanged",
      tX = new Map;

    function rX(XX, RX, CX) {
      let fX = 0,
        aX = 0;
      return function(XX) {
        let RX = tX.get(XX);
        if (void 0 === RX) {
          const fX = [];
          for (const {
              offset: RX
            }
            of gX(XX, 0).cells) {
            var CX;
            fX[RX[1]] = (null !== (CX = fX[RX[1]]) && void 0 !== CX ? CX : 0) + 1
          }
          RX = fX, tX.set(XX, RX)
        }
        return RX
      }(XX).forEach(((XX, CX) => {
        fX += XX, CX > RX && (aX += XX)
      })), {
        id: XX,
        filled: fX - aX - CX,
        total: fX
      }
    }
    class XR {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(XX) {
        this.shown = XX, this.topOpen = 0, null === XX && this.ed(null)
      }
      update(XX, RX, CX) {
        const fX = this.shown;
        null !== fX && (XX >= RX && (this.topOpen = CX), this.ed(rX(fX.id, RX - fX.y, XX >= RX ? CX : this.topOpen + CX)))
      }
      ed(XX) {
        const RX = this.progress;
        (null === XX || void 0 === XX ? void 0 : XX.id) === (null === RX || void 0 === RX ? void 0 : RX.id) && (null === XX || void 0 === XX ? void 0 : XX.filled) === (null === RX || void 0 === RX ? void 0 : RX.filled) && (null === XX || void 0 === XX ? void 0 : XX.total) === (null === RX || void 0 === RX ? void 0 : RX.total) || (this.progress = XX, zX.j.ed(EX, XX, !0))
      }
    }
    const RR = "plotsPlotChanged",
      CR = "plotsGuideChanged",
      fR = "plotsGuideDone";
    class aR {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(XX) {
        this.plot = XX, zX.j.ed(RR, XX, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(XX) {
        this.guide = XX, zX.j.ed(CR, XX, !0)
      }
      receiveGuideDone() {
        zX.j.ed(fR, void 0, !0)
      }
    }
    var nR = CX(1356),
      AR = CX(40097),
      oR = CX(38341),
      iR = CX(1616);

    function LR(XX) {
      let {
        onSkip: RX,
        className: CX
      } = XX;
      const {
        t: fX
      } = (0, cX.E)();
      return (0, yX.jsx)("button", {
        type: "button",
        className: hX()("PlotsGuideSkipButton", CX),
        ...(0, iR.i)(RX, "pointerup"),
        children: fX("tutorial:skip")
      })
    }

    function cR(XX) {
      let {
        target: RX,
        placement: CX,
        spotlight: fX = null,
        children: aX
      } = XX;
      const {
        t: AX
      } = (0, cX.E)(), oX = (0, nX.useRef)(RX);
      return oX.current = RX, (0, nR.q)("popup", oX, null === fX ? null : fX.onSkip, null !== fX, null, "controller:menusSkipTutorial"), (0, yX.jsxs)(oR.h, {
        target: RX,
        placement: CX,
        className: hX()("PlotsGuideBubble", {
          Passive: null === fX
        }),
        spotlight: null !== fX,
        spotlightMargin: 30,
        children: [(0, yX.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, yX.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: AR,
            alt: "",
            draggable: !1
          }), (0, yX.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: AX("plotsGame:maverickName")
          }), null !== fX && (0, yX.jsx)(LR, {
            onSkip: fX.onSkip
          })]
        }), (0, yX.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: aX
        })]
      })
    }

    function dR(XX) {
      let {
        className: RX,
        icon: CX,
        title: fX,
        children: aX
      } = XX;
      return (0, yX.jsxs)("div", {
        className: hX()("PlotsCard", RX),
        role: "status",
        children: [(0, yX.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, yX.jsx)(eX.c, {
            name: CX
          })
        }), (0, yX.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, yX.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: fX
          }), aX]
        })]
      })
    }

    function hR(XX) {
      let {
        progress: RX,
        goal: CX
      } = XX;
      const fX = Math.min(RX, CX);
      return (0, yX.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, yX.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": CX,
          "aria-valuenow": fX,
          children: (0, yX.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${fX/CX})`
            }
          })
        }), (0, yX.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [fX, "/", CX]
        })]
      })
    }

    function PR(XX) {
      let {
        progress: RX,
        guide: CX
      } = XX;
      const {
        t: fX
      } = (0, cX.E)(), {
        isTouchScreen: aX
      } = (0, oX.n)(["isTouchScreen"]), nX = RX.filled < 5;
      return (0, yX.jsxs)(yX.Fragment, {
        children: [(nX || RX.total - RX.filled <= 5) && (0, yX.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, yX.jsx)("div", {
            ref: CX.bindHand,
            className: "PlotsGuideHand",
            children: (0, yX.jsx)(eX.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, yX.jsx)(NX.c, {
          placement: "bottom",
          children: (0, yX.jsxs)(dR, {
            icon: "hammer",
            title: fX(pX(RX.id).displayName.translationKey),
            children: [nX && (0, yX.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: aX ? fX("plotsGame:guideBuildTouch") : GR(fX)
            }), (0, yX.jsx)(hR, {
              progress: RX.filled,
              goal: RX.total
            })]
          })
        })]
      })
    }

    function GR(XX) {
      const RX = LX.A["alt-fire"][0];
      return "Mouse3" === RX ? XX("plotsGame:guideBuildRightClick") : XX("plotsGame:guideBuildKeys", {
        key: (0, LX.s)(RX)
      })
    }

    function NR() {
      return (0, yX.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, yX.jsx)(eX.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var eR = CX(1385),
      bR = CX(3692),
      QR = CX(39922),
      TR = CX(39711),
      uR = CX(38391),
      jR = CX(5727),
      SR = CX(5748),
      zR = CX(395),
      WR = CX(39317);
    const ZR = new Map([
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
      JR = [...uR.b.blockRemoveActionRoots, ...TR.c, ...jR.g, "Board", "Code Block", "Custom Lobby Block"],
      pR = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let BR = null;

    function VR() {
      return BR ??= function() {
        const XX = MR(),
          RX = Math.max(...XX.map((XX => vX.k[XX].id))) + 1,
          CX = new Int32Array(RX),
          fX = new Int32Array(RX),
          aX = new Uint8Array(RX).fill(1),
          nX = new Uint8Array(RX),
          AX = new Uint8Array(RX),
          oX = new Array(RX).fill("Air"),
          iX = new Map,
          LX = XX => {
            let RX = iX.get(XX);
            return void 0 === RX && (RX = iX.size + 1, iX.set(XX, RX)), RX
          },
          cX = new Set(JR);
        for (const hX of XX) {
          var dX;
          const {
            id: XX,
            meta: RX,
            altActionable: iX,
            canBePlacedOver: PX
          } = vX.k[hX];
          CX[XX] = LX(UR(hX));
          const GX = RX.stairsCorner;
          if (null === GX) fX[XX] = CX[XX];
          else {
            const CX = GX.endsWith("Right");
            fX[XX] = LX(`${RX.rootName}|rot${CX?RX.rot%4+1:RX.rot}|${RX.halfblockPlacement}|${GX.replace("Right","Left")}`)
          }
          aX[XX] = PX ? 1 : 0, nX[XX] = iX || null !== RX.open || hX in WR.c || cX.has(RX.rootName) || void 0 !== (0, TR.e)(RX.rootName) ? 1 : 0;
          const {
            rootName: NX
          } = RX;
          AX[XX] = null !== RX.open || TR.c.includes(NX) || NX.includes("Bookshelf") || NX.includes("Mailbox") ? 1 : 0, oX[XX] = null !== (dX = (0, QR.f)(XX)) && void 0 !== dX ? dX : NX
        }
        return {
          kinds: CX,
          shapes: fX,
          empty: aX,
          inUse: nX,
          ownAltActionMessage: AX,
          placingItems: oX
        }
      }(), BR
    }

    function MR() {
      return Object.keys(vX.k).filter((XX => vX.k[XX].name === XX))
    }

    function UR(XX) {
      var RX;
      const CX = vX.k[XX],
        {
          rootName: fX,
          rot: aX
        } = CX.meta,
        [, ...nX] = (null !== (RX = CX.rootMetaDesc) && void 0 !== RX ? RX : XX).split("|"),
        AX = nX.filter((XX => !("meta" === XX || pR.test(XX) || (0, SR.A)(CX) && /^[nesw]+$/.test(XX) || jR.g.includes(fX) && /^[lrud]+$/.test(XX) || zR.Q.includes(fX) && /^(left|right)$/.test(XX))));
      return [fX, ...AX].map((XX => "fenceGate" === CX.model && XX === `rot${aX}` ? "rot" + ((aX - 1) % 2 + 1) : XX)).join("|")
    }

    function FR(XX, RX) {
      const {
        kinds: CX,
        shapes: fX
      } = VR();
      return CX[XX] === CX[RX] || fX[XX] === fX[RX]
    }

    function xR(XX) {
      return 1 === VR().empty[XX]
    }

    function yR(XX) {
      return VR().placingItems[XX]
    }

    function kR(XX) {
      return ZR.get(vX.k[XX].meta.rootName)
    }
    var mR = CX(41207),
      vR = CX(210);
    class KR {
      constructor(XX) {
        this.api = XX, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(XX) {
        const RX = vR.d.Ud;
        this.chunks = [];
        for (let CX = 0; CX < XX.length; CX += 3) {
          const fX = Math.floor(XX[CX] / RX),
            aX = Math.floor(XX[CX + 1] / RX),
            nX = Math.floor(XX[CX + 2] / RX);
          this.watches(fX, aX, nX) || this.chunks.push(fX, aX, nX)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const XX = performance.now();
        if (XX - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = XX;
        let RX = !1;
        for (let CX = 0; CX < this.chunks.length; CX += 3) {
          const XX = this.api.getChunkVersion(this.chunks[CX], this.chunks[CX + 1], this.chunks[CX + 2]);
          this.versions[CX / 3] !== XX && (this.versions[CX / 3] = XX, RX = !0)
        }
        return RX
      }
      watches(XX, RX, CX) {
        for (let fX = 0; fX < this.chunks.length; fX += 3)
          if (this.chunks[fX] === XX && this.chunks[fX + 1] === RX && this.chunks[fX + 2] === CX) return !0;
        return !1
      }
    }
    var qR = CX(41201);

    function lR(XX, RX, CX, fX, aX) {
      if (!XX.isBlockInLoadedChunk(RX, fX - 6, CX) || !XX.isBlockInLoadedChunk(RX, fX + 6 + aX, CX) || !XX.canModifyBlockAt(RX, fX, CX)) return NaN;
      let nX = fX - 1;
      if (0 !== XX.getBlockId(RX, nX, CX)) {
        for (; nX < fX + 6 && 0 !== XX.getBlockId(RX, nX + 1, CX);) nX++;
        return nX
      }
      for (; nX > fX - 6;)
        if (nX--, 0 !== XX.getBlockId(RX, nX, CX)) return nX;
      return NaN
    }

    function YR(XX, RX, CX, fX, aX) {
      let nX = 0;
      for (let AX = fX + 1; AX <= fX + aX; AX++) 0 !== XX.getBlockId(RX, AX, CX) && nX++;
      return nX
    }

    function DR(XX) {
      const RX = new Map;
      for (const AX of XX) {
        var CX;
        if (Number.isNaN(AX)) return null;
        RX.set(AX, (null !== (CX = RX.get(AX)) && void 0 !== CX ? CX : 0) + 1)
      }
      let fX = NaN,
        aX = 0;
      for (const [AX, oX] of RX)(oX > aX || oX === aX && AX < fX) && (fX = AX, aX = oX);
      let nX = 0;
      for (const AX of XX) nX += Math.abs(AX - fX);
      return nX
    }

    function IR(XX, RX, CX, fX) {
      const {
        eye: aX,
        forward: nX,
        tanHalfFovX: AX,
        tanHalfFovY: oX
      } = XX, [iX, LX] = function(XX) {
        let [RX, CX, fX] = XX;
        const aX = Math.hypot(RX, fX),
          [nX, AX] = [fX / aX, -RX / aX];
        return [
          [nX, 0, AX],
          [CX * AX, fX * nX - RX * AX, -CX * nX]
        ]
      }(nX), [cX, dX] = [RX * AX, CX * oX], hX = nX[0] + cX * iX[0] + dX * LX[0], PX = nX[1] + dX * LX[1], GX = nX[2] + cX * iX[2] + dX * LX[2], NX = (fX - aX[1]) / PX;
      return NX > 0 && NX < 1 / 0 ? [aX[0] + NX * hX, aX[2] + NX * GX] : null
    }
    const wR = "plotsBlueprintPlacementChanged",
      HR = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class sR {
      constructor(XX, RX) {
        this.api = XX, this.localPlayerId = RX, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = XX => {
          var RX, CX, fX, nX;
          const AX = null !== (RX = null === (CX = this.placing) || void 0 === CX ? void 0 : CX.rotation) && void 0 !== RX ? RX : 0,
            {
              size: oX
            } = gX(XX, AX),
            iX = this.api.iW(this.localPlayerId),
            [LX, cX] = null !== (fX = null !== (nX = function(XX, RX, CX, fX) {
              const [aX, nX, AX] = RX, [oX, iX, LX] = [Math.floor(CX[0]), Math.floor(CX[1]), Math.floor(CX[2])], cX = 6 + Math.max(aX, AX) / 2, [dX, hX] = [Math.ceil(cX + aX / 2), Math.ceil(cX + AX / 2)], [PX, GX] = [oX - dX, LX - hX], [NX, eX] = [2 * dX + 1, 2 * hX + 1], bX = new Float64Array(NX * eX), QX = new Uint16Array(NX * eX);
              for (let zX = 0; zX < NX; zX++)
                for (let RX = 0; RX < eX; RX++) {
                  const CX = lR(XX, PX + zX, GX + RX, iX, nX);
                  bX[zX * eX + RX] = CX, Number.isNaN(CX) || (QX[zX * eX + RX] = YR(XX, PX + zX, GX + RX, CX, nX))
                }
              const TX = Math.hypot(fX[0], fX[2]),
                uX = [];
              let jX = null,
                SX = 1 / 0;
              for (let zX = 0; zX + aX <= NX; zX++)
                for (let XX = 0; XX + AX <= eX; XX++) {
                  const [RX, nX] = [PX + zX, GX + XX], [iX, dX] = [RX + aX / 2 - CX[0], nX + AX / 2 - CX[2]], hX = Math.hypot(iX, dX);
                  if (hX > cX || oX >= RX - 2 && oX < RX + aX + 2 && LX >= nX - 2 && LX < nX + AX + 2) continue;
                  uX.length = 0;
                  let NX = 0;
                  for (let CX = 0; CX < aX; CX++)
                    for (let RX = 0; RX < AX; RX++) uX.push(bX[(zX + CX) * eX + XX + RX]), NX += QX[(zX + CX) * eX + XX + RX];
                  const WX = DR(uX);
                  if (null === WX) continue;
                  const ZX = hX + 3 * (WX + NX) + (1 - (0 === TX ? 1 : (iX * fX[0] + dX * fX[2]) / (hX * TX))) / 2 * 6;
                  ZX < SX && (SX = ZX, jX = [RX, nX])
                }
              return jX
            }(this.api, oX, iX, this.camera.forward)) && void 0 !== nX ? nX : this.cornerOnTarget(oX)) && void 0 !== fX ? fX : [Math.floor(iX[0]) + 2, Math.floor(iX[2])];
          this.placing = {
            id: XX,
            rotation: AX,
            corner: [LX, this.playerLevel(), cX],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${aX} preview`)
        }, this.rotate = () => {
          const {
            id: XX,
            rotation: RX,
            corner: CX
          } = this.placing, aX = fX[(fX.indexOf(RX) + 1) % fX.length], [nX, , AX] = gX(XX, RX).size, [oX, , iX] = gX(XX, aX).size;
          this.moveTo(CX[0] + Math.floor(nX / 2) - Math.floor(oX / 2), CX[2] + Math.floor(AX / 2) - Math.floor(iX / 2), aX)
        }, this.hoverAt = (XX, RX) => {
          this.placing.hover = [XX, RX], this.moveCentreTo(this.camera, XX, RX)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (XX, RX) => {
          const CX = this.placing,
            {
              eye: fX,
              forward: aX,
              tanHalfFovX: nX,
              tanHalfFovY: AX
            } = this.camera,
            oX = {
              eye: [fX[0], fX[1], fX[2]],
              forward: [aX[0], aX[1], aX[2]],
              tanHalfFovX: nX,
              tanHalfFovY: AX
            },
            iX = CX.corner[1],
            LX = IR(oX, XX, RX, iX);
          CX.hover = null, CX.drag = LX && {
            view: oX,
            ground: LX,
            corner: [CX.corner[0], CX.corner[2]],
            level: iX
          }
        }, this.dragTo = (XX, RX) => {
          const CX = this.placing.drag,
            fX = CX && IR(CX.view, XX, RX, CX.level);
          null !== CX && null !== fX && this.moveTo(CX.corner[0] + Math.round(fX[0] - CX.ground[0]), CX.corner[1] + Math.round(fX[1] - CX.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const XX = this.view;
          XX.waiting || (XX.blocked ? this.ed({
            ...XX,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const XX = this.placing,
            {
              id: RX,
              rotation: CX,
              corner: fX
            } = XX;
          this.api.sendCommand(`${aX} place ${RX} ${fX.join(" ")} ${CX}`), XX.sent = {
            atMs: performance.now(),
            corner: [...fX],
            rotation: CX,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${aX} preview off`))
        }, this.chunkWatch = new KR(XX), this.meshes = new qR.l(XX)
      }
      getView() {
        return this.view
      }
      Id() {
        const XX = this.placing;
        null !== XX && (null !== XX.sent && !XX.sent.timedOut && performance.now() - XX.sent.atMs > 3e3 ? (XX.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(XX) || this.chunkWatch.changed() || this.view.settled !== OR(XX, this.view.blocked)) && this.update())
      }
      afterRender(XX) {
        ! function(XX, RX) {
          for (let CX = 0; CX < 3; CX++) RX.eye[CX] = XX.cameraPosition[CX], RX.forward[CX] = XX.cameraDirection[CX];
          RX.tanHalfFovX = XX.tanHalfFovX, RX.tanHalfFovY = XX.tanHalfFovY
        }(XX, this.camera);
        const RX = this.placing;
        null !== RX && null !== RX.hover && this.moveCentreTo(this.camera, RX.hover[0], RX.hover[1])
      }
      ld(XX) {
        const RX = this.placing;
        if (null === RX || null === RX.sent || "active" !== XX[0]) return;
        const {
          sent: CX
        } = RX, [, fX, aX, nX, AX, oX, iX] = XX;
        aX && fX === RX.id && iX === CX.rotation && nX === CX.corner[0] && AX === CX.corner[1] && oX === CX.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(XX) {
        let [RX, , CX] = XX;
        const fX = this.api.getTargetedBlock();
        if (null === fX) return null;
        const [aX, , nX] = fX.position;
        return [aX - Math.floor(RX / 2), nX - Math.floor(CX / 2)]
      }
      playerLevel() {
        var XX;
        const [RX, CX, fX] = this.api.iW(this.localPlayerId);
        if (null !== (XX = this.api.getLocalPlayerMovement()) && void 0 !== XX && XX.onGround) return Math.ceil(CX - .01);
        const [aX, nX, AX] = [Math.floor(RX), Math.floor(CX), Math.floor(fX)];
        for (let oX = nX; oX >= nX - 2; oX--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(aX, oX, AX))) return oX + 1;
        return nX
      }
      followPlayerLevel(XX) {
        if (gR(XX)) return !1;
        const RX = this.playerLevel();
        return RX !== XX.corner[1] && (XX.corner[1] = RX, !0)
      }
      moveCentreTo(XX, RX, CX) {
        const fX = this.placing,
          aX = IR(XX, RX, CX, fX.corner[1]);
        if (null !== aX) {
          const [XX, , RX] = gX(fX.id, fX.rotation).size;
          this.moveTo(Math.round(aX[0] - XX / 2), Math.round(aX[1] - RX / 2))
        }
      }
      moveTo(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const fX = this.placing;
        if (gR(fX)) return;
        const [aX, nX, AX] = fX.corner;
        if (this.centreOnPlot(aX, AX) && !this.centreOnPlot(XX, RX, CX))
          if (this.centreOnPlot(XX, AX, CX)) RX = AX;
          else {
            if (!this.centreOnPlot(aX, RX, CX)) return;
            XX = aX
          } XX === aX && RX === AX && CX === fX.rotation || (fX.rotation = CX, fX.corner = [XX, nX, RX], fX.moved = !0, fX.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: fX,
          corner: aX
        } = this.placing, [nX, , AX] = gX(fX, CX).size;
        return this.api.canModifyBlockAt(XX + Math.floor(nX / 2), aX[1], RX + Math.floor(AX / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ed(null)
      }
      update() {
        const {
          id: XX,
          rotation: RX,
          corner: CX,
          refusals: fX
        } = this.placing, aX = new qR.j, nX = [];
        let AX = !1,
          oX = 0;
        for (const {
            offset: dX,
            block: hX
          }
          of gX(XX, RX).cells) {
          const [XX, RX, fX] = [CX[0] + dX[0], CX[1] + dX[1], CX[2] + dX[2]];
          nX.push(XX, RX, fX);
          const iX = !this.api.canModifyBlockAt(XX, RX, fX),
            LX = this.api.getBlockId(XX, RX, fX),
            cX = !xR(LX) && !FR(this.api.blockNameToBlockId(hX), LX);
          AX ||= iX, oX += cX ? 1 : 0, iX || cX ? aX.add(XX, RX, fX, qR.f, qR.c) : aX.add(XX, RX, fX, kR(hX), HR, (0, mR.g)(hX))
        }
        this.chunkWatch.watch(nX), this.meshes.show(aX.toArray());
        const iX = this.view,
          LX = gR(this.placing),
          cX = OR(this.placing, AX);
        (null === iX || void 0 === iX ? void 0 : iX.id) === XX && iX.blocked === AX && iX.toClear === oX && iX.waiting === LX && iX.refusals === fX && iX.settled === cX || this.ed({
          id: XX,
          blocked: AX,
          toClear: oX,
          waiting: LX,
          refusals: fX,
          settled: cX
        })
      }
      ed(XX) {
        this.view = XX, zX.j.ed(wR, XX, !0)
      }
    }

    function OR(XX, RX) {
      let {
        moved: CX,
        stillSinceMs: fX
      } = XX;
      return !RX && performance.now() - fX >= (CX ? 1500 : 6e3)
    }

    function gR(XX) {
      let {
        sent: RX
      } = XX;
      return null !== RX && !RX.timedOut
    }
    var ER = CX(5241);
    class tR {
      constructor(XX) {
        this.placement = XX, this.press = null
      }
      down(XX) {
        if (null !== this.press) return !1;
        const {
          id: RX,
          mouse: CX,
          x: fX,
          y: aX,
          atMs: nX
        } = XX;
        return this.press = {
          id: RX,
          mouse: CX,
          x: fX,
          y: aX,
          atMs: nX,
          moved: !1
        }, CX || this.placement.beginDrag(XX.ndcX, XX.ndcY), !0
      }
      move(XX) {
        const RX = this.press;
        null !== RX && RX.id === XX.id && (RX.moved ||= Math.hypot(XX.x - RX.x, XX.y - RX.y) > 8), XX.mouse ? this.placement.hoverAt(XX.ndcX, XX.ndcY) : (null === RX || void 0 === RX ? void 0 : RX.id) === XX.id && this.placement.dragTo(XX.ndcX, XX.ndcY)
      }
      up(XX) {
        const RX = this.press;
        (null === RX || void 0 === RX ? void 0 : RX.id) === XX.id && (this.move(XX), this.end(), !RX.moved && (RX.mouse || XX.atMs - RX.atMs <= 250) && this.placement.tap())
      }
      cancel(XX) {
        var RX;
        (null === (RX = this.press) || void 0 === RX ? void 0 : RX.id) === XX && this.end()
      }
      leave(XX) {
        let {
          id: RX,
          mouse: CX
        } = XX;
        CX && this.placement.endHover(), this.cancel(RX)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const rR = "PlotsPlacementLayer";

    function XC(XX) {
      let {
        placement: RX
      } = XX;
      return null === (0, iX.d)(wR, RX.getView()) ? null : (0, yX.jsx)(RC, {
        placement: RX
      })
    }

    function RC(XX) {
      let {
        placement: RX
      } = XX;
      (0, ER.d)(!0, !0, rR);
      const CX = (0, nX.useMemo)((() => new tR(RX)), [RX]);
      return (0, yX.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: XX => {
          "mouse" === XX.pointerType && 0 !== XX.button || !CX.down(CC(XX)) || XX.currentTarget.setPointerCapture(XX.pointerId)
        },
        onPointerMove: XX => {
          CX.move(CC(XX))
        },
        onPointerUp: XX => {
          CX.up(CC(XX))
        },
        onPointerCancel: XX => {
          CX.cancel(XX.pointerId)
        },
        onLostPointerCapture: XX => {
          CX.cancel(XX.pointerId)
        },
        onPointerLeave: XX => {
          CX.leave(CC(XX))
        },
        "aria-hidden": !0
      })
    }

    function CC(XX) {
      const {
        left: RX,
        top: CX,
        width: fX,
        height: aX
      } = XX.currentTarget.getBoundingClientRect();
      return {
        id: XX.pointerId,
        mouse: "mouse" === XX.pointerType,
        x: XX.clientX,
        y: XX.clientY,
        ndcX: (XX.clientX - RX) / fX * 2 - 1,
        ndcY: 1 - (XX.clientY - CX) / aX * 2,
        atMs: XX.timeStamp
      }
    }

    function fC() {
      return (0, eR.m)().some((XX => XX !== eR.c && XX !== rR))
    }
    const aC = 2500;

    function nC(XX) {
      let {
        hud: RX,
        guide: CX,
        tracker: fX,
        placement: aX,
        children: AX
      } = XX;
      const {
        t: dX
      } = (0, cX.E)(), {
        isTouchScreen: hX
      } = (0, oX.n)(["isTouchScreen"]), PX = (0, iX.d)(CR, RX.getGuide()), GX = (0, iX.d)(RR, RX.getPlot()), NX = (0, iX.d)(EX, fX.get()), eX = function(XX) {
        const {
          openInGameMenuName: RX,
          openEverythingMenuName: CX,
          loadingOverlayVisible: fX
        } = (0, oX.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), aX = (0, bR.e)(), [AX, LX] = (0, nX.useState)(fC);
        (0, nX.useEffect)((() => {
          const XX = () => {
            LX(fC())
          };
          XX();
          const RX = (0, eR.l)(XX),
            CX = (0, eR.k)(XX);
          return () => {
            RX(), CX()
          }
        }), []);
        const cX = (0, iX.d)(wR, XX.getView()),
          dX = "clientGame" === RX;
        return {
          hudHidden: aX || fX,
          journalOpen: dX,
          covered: AX || null !== CX || null !== RX && !dX,
          placing: null === cX ? null : cX.settled ? "placeBuild" : "placeSpot"
        }
      }(aX), bX = function(XX, RX, CX) {
        return "none" === XX[0] || CX.hudHidden || CX.journalOpen || CX.covered ? null : null !== CX.placing ? CX.placing : null !== RX ? "build" : "choose" === XX[1] ? "openJournal" : null
      }(PX, null === NX ? null : NX.id, eX), QX = function() {
        const [XX, RX] = (0, nX.useState)(null), [CX, fX] = (0, nX.useState)(!1);
        return (0, iX.c)(fR, (() => {
          RX(performance.now())
        })), (0, nX.useEffect)((() => {
          if (null === XX) return;
          const RX = window.setTimeout((() => {
              fX(!0)
            }), aC),
            CX = window.setTimeout((() => {
              fX(!1)
            }), 7500);
          return () => {
            window.clearTimeout(RX), window.clearTimeout(CX)
          }
        }), [XX]), CX
      }() && !eX.hudHidden && !eX.covered && !eX.journalOpen && null === eX.placing, [TX, uX] = (0, nX.useState)(!1);
      (0, nX.useEffect)((() => {
        eX.journalOpen && uX(!0)
      }), [eX.journalOpen]);
      const [jX, zX] = (0, nX.useState)(null), [WX, ZX] = (0, nX.useState)(null), [JX, pX] = (0, nX.useState)(null), BX = (0, nX.useMemo)((() => ({
        hint: bX,
        journalRef: zX,
        placementCardRef: ZX,
        buildRef: pX
      })), [bX]), VX = "plot" === GX[0] && "own" === GX[5], MX = hX && !TX && VX ? {
        onSkip: CX.skip
      } : null;
      return (0, yX.jsxs)(SX.Provider, {
        value: BX,
        children: [AX, "openJournal" === bX && null !== jX && (0, yX.jsx)(cR, {
          target: jX,
          placement: "left",
          spotlight: MX,
          children: hX ? dX("plotsGame:guideOpenJournal") : dX("plotsGame:guideOpenJournalKeys", {
            key: (0, LX.s)(kX)
          })
        }), "placeSpot" === bX && null !== WX && (0, yX.jsxs)(yX.Fragment, {
          children: [hX && (0, yX.jsx)(NR, {}), (0, yX.jsx)(cR, {
            target: WX,
            placement: "top",
            children: dX(hX ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === bX && null !== JX && null !== WX && (0, yX.jsx)(cR, {
          target: hX ? JX : WX,
          placement: "top",
          children: dX(hX ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === bX && null !== NX && (0, yX.jsx)(PR, {
          progress: NX,
          guide: CX
        }), QX && null !== jX && (0, yX.jsx)(cR, {
          target: jX,
          placement: "left",
          children: dX("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var AC = CX(40023),
      oC = CX(40029);
    class iC {
      constructor(XX, RX, CX) {
        this.api = XX, this.localPlayerId = RX, this.nextCell = CX, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = XX => {
          this.hand = XX
        }
      }
      afterRender(XX) {
        const RX = this.hand;
        if (null === RX) return;
        const CX = this.nextCell.get();
        if (null === CX) return void(0, AC.f)(RX, !0);
        const fX = (0, oC.b)(RX, XX, this.api.getPositionView(this.localPlayerId), CX, 1, 40);
        null !== fX && (0, AC.e)(RX, Math.round(100 * fX.x) / 100, Math.round(100 * fX.y) / 100)
      }
    }
    var LC = CX(1590),
      cC = CX(5233),
      dC = CX(1209);
    const hC = {
        farm_hut: CX.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: CX.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: CX.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: CX.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: CX.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: CX.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: CX.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: CX.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: CX.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: CX.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: CX.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: CX.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      PC = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      GC = ["market_stand", "rusticHome_tent", "farm_hut"].map((XX => ({
        id: XX,
        blocks: gX(XX, 0).cells.length
      }))).sort(((XX, RX) => XX.blocks - RX.blocks)).map(((XX, RX) => ({
        ...XX,
        effortKey: PC[RX]
      })));

    function NC(XX) {
      let {
        onBuild: RX
      } = XX;
      const {
        t: CX
      } = (0, cX.E)();
      return (0, yX.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, yX.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, yX.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: CX("plotsGame:guidePickTitle")
          }), (0, yX.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, yX.jsx)("img", {
              src: AR,
              alt: "",
              draggable: !1
            }), CX("plotsGame:guidePickNote")]
          }), (0, yX.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: GC.map((XX => {
              let {
                id: fX,
                blocks: aX,
                effortKey: nX
              } = XX;
              return (0, yX.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, yX.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    RX(fX)
                  },
                  children: (0, yX.jsx)("img", {
                    src: hC[fX],
                    alt: "",
                    draggable: !1
                  })
                }), (0, yX.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, yX.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, yX.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: CX(pX(fX).displayName.translationKey)
                    }), (0, yX.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: CX(nX)
                    }), (0, yX.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: CX("plotsGame:journalBlocks", {
                        blocks: String(aX)
                      })
                    })]
                  }), (0, yX.jsx)(LC.n, {
                    onClick: () => {
                      RX(fX)
                    },
                    children: CX("plotsGame:placementBuild")
                  })]
                })]
              }, fX)
            }))
          })]
        })
      })
    }

    function eC(XX) {
      let {
        direction: RX,
        disabled: CX,
        onTurn: fX
      } = XX;
      const {
        t: aX
      } = (0, cX.E)();
      return (0, yX.jsx)("div", {
        className: hX()("PlotsJournalArrow", RX),
        children: (0, yX.jsx)(LC.d, {
          disabled: CX,
          ariaLabel: aX("Forward" === RX ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            fX(RX)
          },
          children: (0, yX.jsx)(eX.c, {
            name: "angle-up"
          })
        })
      })
    }
    const bC = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function QC(XX) {
      let {
        page: RX,
        building: CX,
        onBuild: fX,
        onPutAway: aX
      } = XX;
      const {
        t: nX
      } = (0, cX.E)(), {
        displayName: AX,
        tier: oX
      } = pX(RX.id), iX = gX(RX.id, 0).cells.length, LX = "locked" === RX.state, dX = CX ? LC.d : LC.n;
      return (0, yX.jsxs)("article", {
        className: hX()("PlotsJournalPage", {
          Locked: LX
        }),
        children: [(0, yX.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: nX(AX.translationKey)
        }), (0, yX.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [nX(bC[oX]), " \xb7 ", nX("plotsGame:journalBlocks", {
            blocks: String(iX)
          })]
        }), (0, yX.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [JX.map((XX => (0, yX.jsx)("img", {
            className: hX()({
              Shown: XX === RX.id
            }),
            src: hC[XX],
            alt: "",
            draggable: !1
          }, XX))), "completed" === RX.state && (0, yX.jsx)("span", {
            className: "PlotsJournalStamp",
            children: nX("plotsGame:journalBuilt")
          }), LX && (0, yX.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, yX.jsx)(eX.c, {
              name: "lock"
            })
          })]
        }), null !== RX.note && (0, yX.jsx)("p", {
          className: "PlotsJournalNote",
          children: nX(RX.note)
        }), (0, yX.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === RX.state && (0, yX.jsx)("p", {
            className: "PlotsJournalHint",
            children: nX("plotsGame:journalLocked", {
              name: nX(pX(RX.unlockedBy).displayName.translationKey)
            })
          }), RX.active && (0, yX.jsxs)(yX.Fragment, {
            children: [(0, yX.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: nX("plotsGame:journalBuilding")
            }), (0, yX.jsx)(LC.h, {
              onClick: aX,
              children: nX("plotsGame:journalPutAway")
            })]
          }), !LX && !RX.active && (0, yX.jsx)(dX, {
            onClick: () => {
              fX(RX.id)
            },
            children: nX("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function TC(XX) {
      let {
        className: RX,
        page: CX,
        hidden: fX,
        building: aX,
        journal: nX
      } = XX;
      return (0, yX.jsxs)("div", {
        ref: XX => {
          null !== XX && (XX.inert = fX)
        },
        className: hX()("PlotsJournalSide", RX),
        children: [void 0 !== CX && (0, yX.jsx)(QC, {
          page: CX,
          building: aX,
          onBuild: nX.build,
          onPutAway: nX.putAway
        }), void 0 === CX && (0, yX.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var uC = CX(2110);

    function jC(XX) {
      return Math.cos((0, uC.l)(XX))
    }

    function SC(XX) {
      return (0, uC.D)(Math.acos(zR.e.clamp(XX, -1, 1)))
    }

    function zC(XX, RX, CX, fX, aX) {
      const nX = Math.abs(RX - XX),
        AX = (0, uC.D)(aX / (CX * Math.abs(Math.sin((0, uC.l)(XX))))),
        oX = 450 * Math.min(1, nX / fX),
        iX = AX > 0 ? 3 * nX / AX : 1 / 0;
      return Math.round(Math.max(120, Math.min(oX, iX)))
    }
    class WC {
      constructor() {
        this.samples = []
      }
      add(XX, RX) {
        for (this.samples.push({
            x: XX,
            at: RX
          }); RX - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const XX = this.samples[0],
          RX = this.samples[this.samples.length - 1];
        return RX.at > XX.at ? (RX.x - XX.x) / (RX.at - XX.at) : 0
      }
    }

    function ZC(XX) {
      return SC(new DOMMatrixReadOnly(getComputedStyle(XX).transform).m11)
    }

    function JC(XX, RX) {
      XX.style.transform = `rotateY(${-RX}deg)`, XX.classList.add("Turning")
    }

    function pC(XX, RX, CX) {
      const [fX, aX] = (0, nX.useState)(CX), AX = (0, nX.useRef)(null), oX = (0, nX.useRef)(null), iX = (0, nX.useRef)({
        Forward: null,
        Back: null
      }), LX = RX ? 2 : 1, cX = RX ? 180 : 90, dX = fX - fX % LX, hX = dX > 0, PX = dX + LX < XX, GX = (0, nX.useCallback)((() => {
        const XX = oX.current;
        return null === XX ? dX : (oX.current = null, XX.animation.cancel(), (RX = iX.current[XX.direction]).style.transform = "", RX.classList.remove("Turning"), null === XX.next ? dX : (aX(XX.next), XX.next));
        var RX
      }), [dX]), NX = (0, nX.useCallback)(((XX, RX, CX, fX) => {
        const aX = iX.current[XX],
          nX = ZC(aX),
          AX = RX === ("Forward" === XX) ? cX : 0;
        JC(aX, AX);
        const dX = aX.animate([{
          transform: `rotateY(${-nX}deg)`
        }, {
          transform: `rotateY(${-AX}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : zC(nX, AX, aX.offsetWidth, cX, AX > nX ? -CX : CX),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        oX.current = {
          direction: XX,
          animation: dX,
          next: RX ? fX + ("Forward" === XX ? LX : -LX) : null
        }, dX.onfinish = () => {
          var XX;
          (null === (XX = oX.current) || void 0 === XX ? void 0 : XX.animation) === dX && GX()
        }
      }), [LX, cX, GX]), eX = (0, nX.useCallback)((RX => {
        if (null !== AX.current) return;
        const CX = GX();
        ("Forward" === RX ? CX + LX < XX : CX > 0) && NX(RX, !0, 0, CX)
      }), [GX, NX, LX, XX]);
      (0, nX.useEffect)((() => () => {
        var XX;
        null === (XX = oX.current) || void 0 === XX || XX.animation.cancel()
      }), []), (0, nX.useEffect)((() => {
        const XX = XX => {
          var RX;
          XX.pointerId !== (null === (RX = AX.current) || void 0 === RX ? void 0 : RX.pointerId) || AX.current.following || (AX.current = null)
        };
        return window.addEventListener("pointerup", XX), () => {
          window.removeEventListener("pointerup", XX)
        }
      }), []);
      const bX = (XX, RX, CX) => {
          const fX = function(XX, RX, CX, fX) {
            return (XX < 0 ? CX : fX) ? zR.e.clampAbs(XX, RX) : Math.sign(XX) * RX * (1 - 1 / (.55 * Math.abs(XX) / RX + 1))
          }(XX.base + CX, LX * XX.width, PX, hX);
          return "Forward" === RX ? Math.min(fX, 0) : Math.max(fX, 0)
        },
        QX = (XX, RX) => {
          const CX = AX.current;
          if (AX.current = null, null === CX.direction) return;
          CX.speed.add(XX, RX);
          const fX = CX.speed.get(),
            aX = bX(CX, CX.direction, XX - CX.x);
          NX(CX.direction, null !== function(XX, RX, CX, fX, aX) {
            if (Math.abs(RX) >= .3 ? Math.sign(RX) !== Math.sign(XX) : Math.abs(XX) < .5 * CX) return null;
            const nX = XX < 0 ? "Forward" : "Back";
            return ("Forward" === nX ? fX : aX) ? nX : null
          }(aX, fX, LX * CX.width, PX, hX), fX, dX)
        },
        TX = {
          onPointerDown: XX => {
            var RX;
            if (!XX.isPrimary || 0 !== XX.button || null !== oX.current && null !== XX.target.closest("button")) return;
            const CX = new WC;
            CX.add(XX.clientX, XX.timeStamp);
            const fX = iX.current.Forward.offsetWidth,
              aX = oX.current;
            oX.current = null;
            let nX = 0;
            if (null !== aX) {
              const RX = iX.current[aX.direction],
                CX = ZC(RX);
              aX.animation.cancel(), JC(RX, CX), nX = function(XX, RX, CX, fX) {
                return (XX < 0 ? CX : fX) ? XX : Math.sign(XX) * RX * (1 / (1 - Math.min(Math.abs(XX) / RX, .99)) - 1) / .55
              }(function(XX, RX, CX, fX) {
                return CX * (jC(RX) - jC("Forward" === XX ? 0 : fX))
              }(aX.direction, CX, fX, cX), LX * fX, PX, hX), XX.currentTarget.setPointerCapture(XX.pointerId)
            }
            AX.current = {
              pointerId: XX.pointerId,
              x: XX.clientX,
              y: XX.clientY,
              base: nX,
              width: fX,
              following: null !== aX,
              direction: null !== (RX = null === aX || void 0 === aX ? void 0 : aX.direction) && void 0 !== RX ? RX : null,
              speed: CX
            }
          },
          onPointerMove: XX => {
            const RX = AX.current;
            if (null === RX || XX.pointerId !== RX.pointerId) return;
            if (0 === XX.buttons) return void QX(XX.clientX, XX.timeStamp);
            const CX = XX.clientX - RX.x;
            !RX.following && function(XX, RX) {
              return Math.abs(XX) > 8 && Math.abs(XX) > Math.abs(RX)
            }(CX, XX.clientY - RX.y) && (RX.following = !0, RX.direction = CX < 0 ? "Forward" : "Back", XX.currentTarget.setPointerCapture(XX.pointerId)), null !== RX.direction && (RX.speed.add(XX.clientX, XX.timeStamp), JC(iX.current[RX.direction], function(XX, RX, CX, fX) {
              const aX = CX * jC("Forward" === XX ? 0 : fX) + RX;
              return zR.e.clamp(SC(aX / CX), 0, fX)
            }(RX.direction, bX(RX, RX.direction, CX), RX.width, cX)))
          },
          onPointerUp: XX => {
            var RX;
            XX.pointerId === (null === (RX = AX.current) || void 0 === RX ? void 0 : RX.pointerId) && QX(XX.clientX, XX.timeStamp)
          },
          onPointerCancel: XX => {
            const RX = AX.current;
            XX.pointerId === (null === RX || void 0 === RX ? void 0 : RX.pointerId) && (AX.current = null, null !== RX.direction && NX(RX.direction, !1, 0, dX))
          }
        };
      return {
        first: dX,
        step: LX,
        canGoBack: hX,
        canGoForward: PX,
        turnPage: eX,
        leaves: iX,
        pagesHandlers: TX
      }
    }

    function BC(XX, RX) {
      return XX > RX && XX >= 600
    }

    function VC(XX) {
      let {
        journal: RX,
        hud: CX,
        guide: fX
      } = XX;
      const {
        t: aX
      } = (0, cX.E)(), oX = (0, iX.d)(FX, RX.getPages()), LX = (0, iX.d)(CR, CX.getGuide()), dX = oX.find((XX => XX.active)), PX = (GX = LX, NX = void 0 === dX ? null : dX.id, "active" === GX[0] && null === NX);
      var GX, NX;
      const eX = (0, dC.j)(BC),
        {
          first: bX,
          step: QX,
          canGoBack: jX,
          canGoForward: SX,
          turnPage: zX,
          leaves: WX,
          pagesHandlers: ZX
        } = pC(oX.length, eX, (() => function(XX) {
          const RX = XX.findIndex((XX => XX.active));
          return -1 !== RX ? RX : Math.max(0, XX.findIndex((XX => "open" === XX.state)))
        }(oX)));
      (0, nX.useEffect)((() => {
        RX.onOpened()
      }), [RX]), (0, TX.e)((XX => !PX && ("ArrowLeft" === XX.code || "ArrowRight" === XX.code) && !(0, uX.isTypingInInput)()), (XX => {
        XX.stopPropagation(), zX("ArrowLeft" === XX.code ? "Back" : "Forward")
      }));
      const JX = void 0 !== dX,
        pX = (XX, CX, fX) => (0, yX.jsx)(TC, {
          className: XX,
          page: CX >= 0 && CX < oX.length ? oX[CX] : void 0,
          hidden: fX,
          building: JX,
          journal: RX
        });
      return (0, yX.jsx)(cC.b, {
        close: AX.i,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, yX.jsxs)("section", {
          className: hX()("PlotsJournal", {
            Spread: eX
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": aX("plotsGame:journalTitle"),
          children: [(0, yX.jsx)(LC.j, {
            className: "PlotsJournalClose",
            onClick: AX.i
          }), "active" === LX[0] && (0, yX.jsx)(LR, {
            className: "PlotsJournalGuideSkip",
            onSkip: fX.skip
          }), PX && (0, yX.jsx)(NC, {
            onBuild: RX.build
          }), !PX && (0, yX.jsx)(eC, {
            direction: "Back",
            disabled: !jX,
            onTurn: zX
          }), (0, yX.jsx)("div", {
            hidden: PX,
            className: "PlotsJournalBookPages",
            ...ZX,
            children: (0, yX.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [eX && pX("Left", bX - 2, !0), pX("Right", bX + 2 * QX - 1, !0), (0, yX.jsxs)("div", {
                ref: XX => {
                  WX.current.Back = XX
                },
                className: "PlotsJournalLeaf Back",
                children: [pX("Recto", bX - 1, !0), eX && pX("Verso", bX, !1)]
              }), (0, yX.jsxs)("div", {
                ref: XX => {
                  WX.current.Forward = XX
                },
                className: "PlotsJournalLeaf Forward",
                children: [pX("Recto", bX + QX - 1, !1), eX && pX("Verso", bX + QX, !0)]
              })]
            })
          }), !PX && (0, yX.jsx)(eC, {
            direction: "Forward",
            disabled: !SX,
            onTurn: zX
          })]
        })
      })
    }

    function MC(XX, RX, CX, fX, aX) {
      const nX = Math.hypot(...RX.dir);
      if (!Number.isFinite(nX) || 0 === nX) return -1;
      const {
        from: AX,
        reach: oX,
        solid: iX
      } = RX, LX = [RX.dir[0] / nX, RX.dir[1] / nX, RX.dir[2] / nX], cX = null === iX ? oX : Math.min(oX, function(XX, RX, CX) {
        const fX = UC(XX, RX, CX);
        if (fX !== 1 / 0) return fX;
        return (CX[0] + .5 - XX[0]) * RX[0] + (CX[1] + .5 - XX[1]) * RX[1] + (CX[2] + .5 - XX[2]) * RX[2]
      }(AX, LX, iX) + .75);
      let dX = -1,
        hX = 1 / 0,
        PX = 1 / 0;
      for (let GX = 0; GX < XX.length; GX += 4) {
        const RX = [XX[GX], XX[GX + 1], XX[GX + 2]],
          nX = aX(GX) ? oX : cX;
        let iX = -1,
          NX = UC(AX, LX, RX);
        if (NX > nX) {
          const XX = [RX[0] + .5 - AX[0], RX[1] + .5 - AX[1], RX[2] + .5 - AX[2]];
          if (NX = XX[0] * LX[0] + XX[1] * LX[1] + XX[2] * LX[2], NX <= 0 || NX > nX) continue;
          if (iX = Math.hypot(XX[0] - NX * LX[0], XX[1] - NX * LX[1], XX[2] - NX * LX[2]), iX > .7 || !fX(GX)) continue
        }(iX < hX || iX === hX && NX < PX) && CX(GX) && (dX = GX, hX = iX, PX = NX)
      }
      return dX
    }

    function UC(XX, RX, CX) {
      let fX = 0,
        aX = 1 / 0;
      for (let nX = 0; nX < 3; nX++) {
        const AX = CX[nX] - XX[nX];
        if (0 === RX[nX]) {
          if (AX > 0 || AX + 1 < 0) return 1 / 0;
          continue
        }
        const oX = AX / RX[nX],
          iX = (AX + 1) / RX[nX];
        fX = Math.max(fX, Math.min(oX, iX)), aX = Math.min(aX, Math.max(oX, iX))
      }
      return fX <= aX ? fX : 1 / 0
    }
    var FC = CX(38355),
      xC = CX(39591),
      yC = CX(40050);
    const kC = [1, 1, 1];
    class mC {
      constructor(XX) {
        this.api = XX, this.meshes = null, this.shown = null
      }
      show(XX) {
        if (!(0, FC.f)(XX, this.shown))
          if (this.shown = null === XX ? null : [XX[0], XX[1], XX[2]], null !== this.meshes)
            for (const RX of this.meshes) this.api.setGameMesh(RX, null === XX ? {
              visible: !1
            } : {
              anchor: XX,
              visible: !0
            });
          else if (null !== XX) {
          const RX = [xC.d, xC.d, xC.d, 0, 0, 0];
          this.meshes = [this.build([RX], xC.f, XX), this.build((0, xC.c)(), xC.j, XX)]
        }
      }
      dispose() {
        for (const RX of null !== (XX = this.meshes) && void 0 !== XX ? XX : []) {
          var XX;
          this.api.disposeGameMesh(RX)
        }
        this.meshes = null, this.shown = null
      }
      build(XX, RX, CX) {
        const fX = [],
          aX = [];
        for (const [nX, AX, oX, iX, LX, cX] of XX)(0, yC.g)(fX, aX, [iX + .5, LX + .5, cX + .5], [nX, AX, oX]);
        return this.api.createGameMesh({
          positions: fX,
          indices: aX
        }, {
          rgb: kC,
          alpha: RX,
          onTop: !0
        }, CX)
      }
    }

    function vC(XX, RX) {
      const CX = vR.d.Gb / 2;
      return XX[0] < RX[0] + CX && XX[0] + 1 > RX[0] - CX && XX[1] < RX[1] + vR.d.Nb && XX[1] + 1 > RX[1] && XX[2] < RX[2] + CX && XX[2] + 1 > RX[2] - CX
    }

    function KC(XX, RX) {
      return XX.getClientOption(RX, "blockReach") + 1
    }
    class qC {
      constructor(XX, RX, CX) {
        this.api = XX, this.localPlayerId = RX, this.foreseen = CX, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(XX) {
        this.cells = XX
      }
      playerMoved() {
        return lC(this.api.getPositionView(this.localPlayerId)).some(((XX, RX) => XX !== this.playerCells[RX]))
      }
      UP(XX) {
        const RX = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lC(RX)), this.next = this.pickFrom(null === XX ? [RX[0], RX[1] + 1, RX[2]] : (0, FC.b)(XX), (() => !1)), this.next
      }
      pickFrom(XX, RX) {
        const CX = this.api.getPositionView(this.localPlayerId),
          fX = [CX[0], CX[1] + vR.d.Nb * vR.d.playerEyeToHeightRatio, CX[2]],
          aX = KC(this.api, this.localPlayerId),
          {
            cells: nX
          } = this,
          AX = XX => [nX[XX], nX[XX + 1], nX[XX + 2]],
          oX = function(XX, RX, CX, fX, aX, nX) {
            let AX = -1,
              oX = -1,
              iX = 1 / 0;
            for (let LX = 0; LX < XX.length; LX += RX) {
              const RX = (nX(LX) ? 2 : 0) + (fX(LX) ? 1 : 0);
              if (RX < oX || aX(LX)) continue;
              const cX = (XX[LX] + .5 - CX[0]) ** 2 + (XX[LX + 1] + .5 - CX[1]) ** 2 + (XX[LX + 2] + .5 - CX[2]) ** 2;
              (RX > oX || cX < iX) && (AX = LX, oX = RX, iX = cX)
            }
            return AX
          }(nX, 4, XX, (XX => 1 === nX[XX + 3]), (XX => {
            const fX = AX(XX);
            return vC(fX, CX) || this.foreseen.has(fX.join()) || RX(fX)
          }), (XX => function(XX, RX, CX) {
            return (RX[0] + .5 - XX[0]) ** 2 + (RX[1] + .5 - XX[1]) ** 2 + (RX[2] + .5 - XX[2]) ** 2 <= CX ** 2
          }(fX, AX(XX), aX)));
        return -1 === oX ? null : AX(oX)
      }
    }

    function lC(XX) {
      let [RX, CX, fX] = XX;
      const aX = vR.d.Gb / 2;
      return [Math.floor(RX), Math.floor(CX), Math.floor(fX), Math.floor(RX - aX), Math.floor(RX + aX), Math.floor(CX + vR.d.Nb), Math.floor(fX - aX), Math.floor(fX + aX)]
    }
    class YC {
      constructor(XX, RX, CX) {
        this.api = XX, this.localPlayerId = RX, this.pickNext = CX, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(XX) {
        const [RX, , CX] = XX.cameraDirection, fX = Math.hypot(RX, CX);
        fX > .001 && (this.heading = [RX / fX, CX / fX])
      }
      tapped(XX, RX, CX) {
        const fX = KC(this.api, this.localPlayerId),
          {
            origin: aX,
            direction: nX
          } = this.api.getActionRay(),
          AX = [...aX],
          oX = [
            [AX, [AX[0] + nX[0] * fX, AX[1] + nX[1] * fX, AX[2] + nX[2] * fX]]
          ];
        null !== XX && oX.push([AX, (0, FC.b)(XX)]), this.tap = {
          lines: oX,
          next: RX,
          ms: CX
        }
      }
      filled(XX, RX) {
        this.tap = null, this.turnFrom(XX, RX), this.retry(RX)
      }
      arrived(XX, RX) {
        const {
          tap: CX
        } = this;
        if (null === CX || RX - CX.ms > 1500) return null;
        const fX = (0, FC.b)(XX);
        return (0, FC.f)(CX.next, XX) || CX.lines.some((XX => {
          let [RX, CX] = XX;
          return function(XX, RX, CX) {
            const fX = [CX[0] - RX[0], CX[1] - RX[1], CX[2] - RX[2]],
              aX = [XX[0] - RX[0], XX[1] - RX[1], XX[2] - RX[2]],
              nX = fX[0] ** 2 + fX[1] ** 2 + fX[2] ** 2,
              AX = 0 === nX ? 0 : Math.min(1, Math.max(0, (aX[0] * fX[0] + aX[1] * fX[1] + aX[2] * fX[2]) / nX));
            return Math.hypot(aX[0] - fX[0] * AX, aX[1] - fX[1] * AX, aX[2] - fX[2] * AX)
          }(fX, RX, CX) <= .9
        })) ? (this.tap = null, this.turnFrom(XX, RX), CX.ms) : null
      }
      turnFrom(XX, RX) {
        this.pending = {
          from: XX,
          ms: RX,
          turnMs: Math.max(50, Math.min(250, RX - this.lastFillMs))
        }, this.lastFillMs = RX
      }
      retry(XX) {
        const {
          pending: RX
        } = this;
        if (null === RX) return;
        if (XX - RX.ms > 1500) return void(this.pending = null);
        const CX = this.pickNext((0, FC.b)(RX.from), (XX => (0, FC.f)(XX, RX.from)));
        if (null === CX) return;
        this.pending = null;
        const {
          turning: fX
        } = this;
        if (null !== fX && XX < fX.endMs && (0, FC.f)(fX.to, CX)) return;
        const aX = this.api.getActionRay().origin,
          nX = [CX[0] + .5 - aX[0], CX[1] + .5 - aX[1], CX[2] + .5 - aX[2]],
          AX = Math.hypot(nX[0], nX[2]);
        if (AX < .3) {
          const XX = Math.max(AX, .001);
          nX[0] = this.heading[0] * XX, nX[2] = this.heading[1] * XX
        }
        this.api.turnCamera(nX, RX.turnMs), this.turning = {
          to: CX,
          endMs: XX + RX.turnMs
        }
      }
    }
    class DC {
      constructor(XX, RX, CX, fX) {
        this.api = XX, this.localPlayerId = RX, this.juice = CX, this.tracker = fX, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new KR(XX), this.meshes = new qR.l(XX), this.outline = new mC(XX), this.nextCell = new qC(XX, RX, this.foreseen), this.turn = new YC(XX, RX, ((XX, RX) => this.nextCell.pickFrom(XX, RX)))
      }
      ld(XX) {
        const RX = "active" === XX[0] ? `${XX[1]}|${XX[3]}|${XX[4]}|${XX[5]}|${XX[6]}` : "";
        if ("active" !== XX[0]) "built" === XX[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , CX, fX, aX, nX] = XX;
          RX !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = CX) : CX === this.layerY ? this.burstUnlisted(fX) : CX > this.layerY && this.finishLayer(CX), this.layerY = CX, this.layerCells.has(CX) || this.layerCells.set(CX, fX.filter(IC)), this.ghostCells = fX, this.palette = aX, this.occupiedCells = nX
        }
        RX !== this.blueprint && (this.tracker.show("active" === XX[0] && XX[2] ? {
          id: XX[1],
          y: XX[4]
        } : null), this.blueprint = RX, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((XX => this.api.blockNameToBlockId(XX))), this.chunkWatch.watch([...this.ghostCells.filter(IC), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(XX) {
        this.burstUnlisted([]), XX > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = XX)
      }
      Id() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const XX = performance.now();
        let RX = !1;
        for (const [fX, aX] of this.foreseen) {
          var CX;
          if (XX - aX > 1e3) this.foreseen.delete(fX), RX = !0, (null === (CX = this.lastFilled) || void 0 === CX ? void 0 : CX.join()) === fX && (this.lastFilled = this.lastSeenFilled)
        }(RX || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(XX) {
        const RX = new Set;
        for (let aX = 0; aX < XX.length; aX += 4) RX.add(`${XX[aX]},${XX[aX+1]},${XX[aX+2]}`);
        const CX = [],
          {
            ghostCells: fX
          } = this;
        for (let aX = 0; aX < fX.length; aX += 4) {
          const XX = `${fX[aX]},${fX[aX+1]},${fX[aX+2]}`;
          !RX.has(XX) && this.open.delete(XX) && CX.push(this.filledCell(aX))
        }
        this.burst(CX)
      }
      refresh() {
        const {
          ghostCells: XX,
          palette: RX,
          occupiedCells: CX
        } = this, fX = new qR.j, aX = new Set, nX = [], AX = [];
        let oX = 0;
        for (let iX = 0; iX < XX.length; iX += 4) {
          const [CX, LX, cX, dX] = [XX[iX], XX[iX + 1], XX[iX + 2], XX[iX + 3]], hX = this.api.getBlockId(CX, LX, cX), PX = `${CX},${LX},${cX}`, GX = FR(this.blockIds[dX], hX);
          !GX && xR(hX) ? fX.add(CX, LX, cX, kR(RX[dX]), qR.h, (0, mR.g)(RX[dX])) : GX ? this.open.has(PX) && nX.push(this.filledCell(iX)) : fX.add(CX, LX, cX, qR.f, qR.c), GX || oX++, !GX && this.api.isBlockInLoadedChunk(CX, LX, cX) && (aX.add(PX), AX.push(CX, LX, cX, xR(hX) ? 0 : 1))
        }
        this.open = aX, this.nextCell.setCells(AX), this.tracker.update(this.layerY, this.topLayerY, oX);
        for (let iX = 0; iX < CX.length; iX += 3) {
          const [XX, RX, aX] = [CX[iX], CX[iX + 1], CX[iX + 2]];
          xR(this.api.getBlockId(XX, RX, aX)) || fX.add(XX, RX, aX, qR.f, qR.c)
        }
        this.meshes.show(fX.toArray()), this.burst(nX), this.showNext(), this.turn.retry(performance.now())
      }
      burst(XX) {
        const RX = performance.now(),
          CX = [];
        for (const [aX, nX, AX] of XX) {
          const XX = [aX, nX, AX];
          this.lastSeenFilled = XX, this.foreseen.delete(XX.join()) || CX.push(XX)
        }
        const fX = this.isHolding(RX);
        for (const aX of CX) {
          if (this.lastFilled = aX, fX && this.pressFilled) {
            this.turn.filled(aX, RX);
            continue
          }
          const XX = this.turn.arrived(aX, RX);
          if (null !== XX) {
            this.pressFilled = fX;
            for (const [RX, CX] of this.foreseen) CX <= XX && this.foreseen.delete(RX)
          }
        }
        this.juice.filled(XX)
      }
      showNext() {
        var XX;
        this.outline.show(null !== (XX = this.aimed) && void 0 !== XX ? XX : this.nextCell.UP(this.lastFilled))
      }
      afterRender(XX) {
        var RX;
        this.turn.look(XX);
        const CX = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === CX ? null : CX.position), this.outline.show(null !== (RX = this.aimed) && void 0 !== RX ? RX : this.nextCell.get())
      }
      isHolding(XX) {
        return null !== this.altMs && XX - this.altMs <= 500
      }
      attemptAltAction(XX) {
        const RX = performance.now();
        if (this.isHolding(RX) || (this.pressFilled = !1), this.altMs = RX, this.pressFilled) return "preventPlacement";
        const CX = this.findAimed(XX);
        if (null !== CX) return this.foreseen.set(CX.join(), RX), this.lastFilled = CX, this.aimed = null, this.showNext(), this.turn.filled(CX, RX), this.pressFilled = !0, "preventPlacement";
        {
          const CX = this.nextCell.get();
          null !== CX && this.turn.tapped(XX, CX, RX)
        }
      }
      holdPressOnEntity() {
        const XX = performance.now();
        this.pressFilled && this.isHolding(XX) && (this.altMs = XX)
      }
      findAimed(XX) {
        return function(XX, RX, CX, fX, aX, nX, AX) {
          const oX = XX.ACX(RX),
            iX = null === oX || null === XX.blockNameToBlockId(oX.name, !0) ? null : oX.name,
            LX = XX.getPositionView(RX),
            {
              origin: cX,
              direction: dX
            } = XX.getActionRay(),
            hX = MC(fX, {
              from: cX,
              dir: dX,
              reach: KC(XX, RX),
              solid: CX
            }, (RX => {
              const CX = [fX[RX], fX[RX + 1], fX[RX + 2]];
              return !FR(aX[fX[RX + 3]], XX.getBlockId(...CX)) && !AX.has(CX.join()) && XX.isBlockInLoadedChunk(...CX) && !vC(CX, LX)
            }), (XX => null === iX || iX === yR(aX[fX[XX + 3]])), (XX => null !== nX && fX[XX] === nX[0] && fX[XX + 1] === nX[1] && fX[XX + 2] === nX[2]));
          return -1 === hX ? null : [fX[hX], fX[hX + 1], fX[hX + 2]]
        }(this.api, this.localPlayerId, XX, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(XX) {
        const {
          ghostCells: RX
        } = this, [CX, fX, aX] = kR(this.palette[RX[XX + 3]]);
        return [RX[XX], RX[XX + 1], RX[XX + 2], CX, fX, aX]
      }
    }

    function IC(XX, RX) {
      return RX % 4 !== 3
    }
    class wC {
      constructor(XX) {
        this.api = XX, this.sent = !1
      }
      Id() {
        this.sent || oX.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var HC = CX(3047),
      sC = CX(40786);

    function OC(XX, RX, CX) {
      const fX = [255 * XX, 255 * RX, 255 * CX],
        [aX, nX, AX] = fX.map((XX => XX + .4 * (255 - XX)));
      return {
        texture: "square_particle",
        dh: 48,
        minLifeTime: .3 / sC.e,
        maxLifeTime: .55 / sC.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * sC.e * sC.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...fX, 1],
          maxColor: [aX, nX, AX, 1]
        }, {
          timeFraction: 1,
          minColor: [...fX, 0],
          maxColor: [aX, nX, AX, 0]
        }],
        blendMode: HC.g.Standard
      }
    }
    const gC = {
      texture: "glint",
      mipmaps: !1,
      dh: 96,
      minLifeTime: .5 / sC.e,
      maxLifeTime: .9 / sC.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * sC.e * sC.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: HC.g.OneOne
    };
    class EC {
      constructor(XX, RX) {
        this.api = XX, this.localPlayerId = RX, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(XX) {
        if (this.api.particlesEnabled())
          for (const [RX, CX, fX, aX, nX, AX] of XX.slice(0, 3)) {
            const XX = `${aX},${nX},${AX}`;
            let oX = this.chips.get(XX);
            void 0 === oX && (oX = this.api.createParticles(OC(aX, nX, AX), {
              pos: [RX + .5, CX + .5, fX + .5]
            }), this.chips.set(XX, oX));
            for (let RX = 0; RX < 8; RX++) this.setPoint(RX, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            oX.emitPoints([RX + .5, CX + .5, fX + .5], this.points, 8)
          }
      }
      layerDone(XX) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const RX = XX.length / 3;
        if (0 === RX || !this.api.particlesEnabled()) return;
        const CX = Math.min(RX, 48),
          [fX, aX, nX] = [XX[0] + .5, XX[1] + 1, XX[2] + .5];
        let AX = 0;
        for (let oX = 0; oX < CX; oX++) {
          const iX = 3 * Math.floor(oX * RX / CX);
          for (let RX = 0; RX < 2; RX++) this.setPoint(AX++, XX[iX] + Math.random() - fX, XX[iX + 1] + 1 - aX, XX[iX + 2] + Math.random() - nX, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(gC, {
          pos: [fX, aX, nX]
        }), this.sparkles.emitPoints([fX, aX, nX], this.points, AX)
      }
      dispose() {
        var XX;
        for (const RX of this.chips.values()) RX.stop();
        this.chips.clear(), null === (XX = this.sparkles) || void 0 === XX || XX.stop(), this.sparkles = null
      }
      setPoint(XX, RX, CX, fX, aX) {
        const nX = 4 * XX;
        this.points[nX] = RX, this.points[nX + 1] = CX, this.points[nX + 2] = fX, this.points[nX + 3] = aX
      }
    }
    const tC = "SpecialAction1",
      rC = "KeyY",
      Xf = "KeyX";

    function Rf(XX) {
      let {
        placement: RX
      } = XX;
      const CX = (0, iX.d)(wR, RX.getView()),
        {
          t: fX
        } = (0, cX.E)(),
        {
          isTouchScreen: aX
        } = (0, oX.n)(["isTouchScreen"]),
        AX = (0, nX.useContext)(SX),
        dX = null !== CX,
        GX = dX && !CX.blocked && !CX.waiting;
      if ((0, TX.e)((XX => dX && !XX.repeat && !(0, uX.isTypingInInput)() && !(0, PX.p)() && !aX), (XX => {
          const CX = function(XX, RX, CX) {
            if (XX === Xf) return RX.stop;
            if (XX === rC) return CX ? RX.build : ff;
            return LX.A[tC].includes(XX) ? RX.rotate : null
          }(XX.code, RX, GX);
          null !== CX && (XX.stopPropagation(), CX())
        })), !dX) return null;
      let eX = aX ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return CX.blocked ? eX = "plotsGame:placementOffPlot" : CX.toClear > 0 ? eX = "plotsGame:placementClear" : "placeSpot" !== AX.hint && "placeBuild" !== AX.hint || (eX = null), (0, yX.jsx)(NX.c, {
        placement: "bottom",
        children: (0, yX.jsxs)("div", {
          ref: AX.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, yX.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: fX(pX(CX.id).displayName.translationKey)
          }), null !== eX && (0, yX.jsx)("div", {
            className: hX()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: CX.refusals > 0
            }),
            children: fX(eX)
          }, CX.refusals), (0, yX.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, yX.jsxs)(LC.d, {
              onClick: RX.rotate,
              children: [(0, yX.jsx)(Cf, {
                noaAction: tC
              }), fX("plotsGame:placementRotate")]
            }), (0, yX.jsxs)(LC.I, {
              onClick: RX.stop,
              children: [(0, yX.jsx)(Cf, {
                keyCode: Xf
              }), fX("general:cancel")]
            }), (0, yX.jsx)("span", {
              ref: AX.buildRef,
              className: hX()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === AX.hint && GX && aX
              }),
              children: (0, yX.jsxs)(LC.n, {
                disabled: !GX,
                onClick: RX.build,
                children: [(0, yX.jsx)(Cf, {
                  keyCode: rC
                }), fX("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Cf(XX) {
      return (0, yX.jsx)(QX.b, {
        className: "PlotsPlacementKey",
        ...XX
      })
    }

    function ff() {}
    var af = CX(3374),
      nf = CX(38196),
      Af = CX(2188),
      of = CX(1344);
    const Lf = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function df(XX) {
      let {
        hud: RX
      } = XX;
      const CX = (0, iX.d)(RR, RX.getPlot()),
        [fX, aX] = (0, nX.useState)(null),
        AX = (0, nf.m)(fX);
      if ("none" === CX[0]) return null;
      const [, oX, LX, cX, dX, PX] = CX;
      return (0, yX.jsx)("div", {
        className: hX()("PlotsPlotBannerContainer", {
          Below: AX
        }),
        children: (0, yX.jsx)(hf, {
          plotX: oX,
          plotZ: LX,
          ownerName: cX,
          ownerId: dX,
          relation: PX,
          plaqueRef: aX
        }, `${oX},${LX}`)
      })
    }

    function hf(XX) {
      var RX, CX;
      let {
        plotX: fX,
        plotZ: aX,
        ownerName: nX,
        ownerId: AX,
        relation: oX,
        plaqueRef: iX
      } = XX;
      const {
        t: LX
      } = (0, cX.E)(), dX = (0, Af.h)("hiddenPlayerNames"), PX = (0, Af.h)("players"), GX = null === AX ? null : null !== (RX = null === (CX = PX.byId[AX]) || void 0 === CX ? void 0 : CX.cosmetics) && void 0 !== RX ? RX : null, NX = LX("plotsGame:plotBannerCoords", {
        x: fX,
        z: aX
      }), bX = "own" === oX || null !== nX;
      return (0, yX.jsxs)("div", {
        ref: iX,
        className: hX()("PlotsPlotBanner", {
          Own: "own" === oX,
          Shared: "shared" === oX
        }),
        role: "status",
        children: [(0, yX.jsxs)("span", {
          className: hX()("PlotsPlotBannerSeal", {
            Face: null !== GX
          }),
          children: [null !== GX && (0, yX.jsx)(af.c, {
            cosmetics: GX
          }), null === GX && (0, yX.jsx)(eX.c, {
            name: Lf[oX]
          })]
        }), (0, yX.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, yX.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === oX && LX("plotsGame:plotBannerYours"), "own" !== oX && null !== nX && LX("plotsGame:plotBannerOwner", {
              name: (0, of.e)(nX, dX)
            }), !bX && NX]
          }), bX && (0, yX.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [NX, "shared" === oX && (0, yX.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: LX("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Pf = function(XX, RX, CX, fX) {
      let {
        localPlayerId: aX
      } = fX;
      const oX = new aR;
      let iX = null,
        LX = null,
        cX = null,
        dX = null,
        hX = null,
        PX = null;
      const GX = [];
      return {
        onCreate: XX => {
          iX = new EC(XX, aX);
          const RX = new XR;
          LX = new DC(XX, aX, iX, RX), cX = new sR(XX, aX), dX = new xX(XX, cX), hX = new iC(XX, aX, LX.nextCell), PX = new wC(XX), GX.push((0, AX.J)((0, nX.createElement)(nC, {
            hud: oX,
            guide: hX,
            tracker: RX,
            placement: cX
          }, (0, nX.createElement)(df, {
            hud: oX
          }), (0, nX.createElement)(mX, {
            journal: dX
          }), (0, nX.createElement)(XC, {
            placement: cX
          }), (0, nX.createElement)(Rf, {
            placement: cX
          })), {
            content: (0, nX.createElement)(VC, {
              journal: dX,
              hud: oX,
              guide: hX
            })
          }))
        },
        Id: () => {
          PX.Id(), LX.Id(), cX.Id(), dX.Id()
        },
        onPlayerAttemptAltAction: (XX, RX, CX, fX, aX, nX) => {
          if (null !== nX) return void LX.holdPressOnEntity();
          const AX = void 0 === RX ? null : [RX, CX, fX];
          return LX.attemptAltAction(AX)
        },
        onPlayerClickUp: () => {
          LX.endPress()
        },
        onAfterRender: (XX, RX) => {
          cX.afterRender(RX), LX.afterRender(RX), hX.afterRender(RX)
        },
        onClose: () => {
          for (const XX of GX) XX();
          iX.dispose(), LX.dispose(), cX.dispose(), iX = null, LX = null, cX = null, dX = null, hX = null, PX = null
        },
        onReceivedMessageFromServer: (XX, RX) => {
          if ("plotsPlot" === XX) oX.receivePlot(RX);
          else if ("plotsBlueprint" === XX) {
            const XX = RX;
            LX.ld(XX), cX.ld(XX)
          } else "plotsJournal" === XX ? dX.ld(RX) : "plotsJournalOpen" === XX ? dX.openFromServer(RX) : "plotsPreviewEnd" === XX ? cX.endFromServer() : "plotsGuide" === XX ? oX.receiveGuide(RX) : "plotsGuideDone" === XX && oX.receiveGuideDone()
        }
      }
    }
  },
  40029: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(40023);
    const aX = 5,
      nX = [0, 0, 0],
      AX = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function oX(XX, RX, CX, oX, iX, LX) {
      let [cX, dX, hX] = oX;
      const PX = (cX + .5 - CX[0]) ** 2 + (dX - CX[1]) ** 2 + (hX + .5 - CX[2]) ** 2;
      let GX = null;
      PX <= LX ** 2 && (nX[0] = cX + .5, nX[1] = dX + iX, nX[2] = hX + .5, GX = RX.projectWorldPosToViewport(nX));
      const NX = null !== GX && GX.x > -aX && GX.x < 100 + aX && GX.y > -aX && GX.y < 100 + aX;
      return (0, fX.f)(XX, !NX), NX ? (AX.x = GX.x, AX.y = GX.y, AX.distSq = PX, AX) : null
    }
  },
  40786: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      h: () => nX
    });
    const fX = 1 / .6,
      aX = {
        kind: "smokePuff"
      };
    class nX {
      constructor(XX, RX, CX) {
        this.style = XX, this.dh = RX, this.half = CX, this.particles = null, this.lastFrame = -1
      }
      emit(XX, RX, CX) {
        let nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return CX !== this.lastFrame && (this.lastFrame = CX, this.particles || (this.particles = XX.createParticles(function(XX, RX) {
          const [
            [CX, nX, AX],
            [oX, iX, LX]
          ] = XX.colours;
          return {
            texture: XX.soft ? aX : "square_particle",
            dh: RX,
            minLifeTime: XX.life[0] / fX,
            maxLifeTime: XX.life[1] / fX,
            minEmitPower: XX.power[0] * fX,
            maxEmitPower: XX.power[1] * fX,
            minSize: XX.size[0],
            maxSize: XX.size[1],
            emitRate: 0,
            gravity: [0, XX.lift * fX * fX, 0],
            dir1: [-XX.spread, 1, -XX.spread],
            dir2: [XX.spread, 1, XX.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [CX, nX, AX, XX.alpha],
              maxColor: [oX, iX, LX, XX.alpha]
            }, {
              timeFraction: 1,
              minColor: [CX, nX, AX, 0],
              maxColor: [oX, iX, LX, 0]
            }],
            blendMode: XX.blendMode
          }
        }(this.style, this.dh), {
          pos: RX,
          half: this.half
        })), this.particles.moveTo(RX, this.half), this.particles.emit(nX), !0)
      }
      dispose() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.stop(), this.particles = null
      }
    }
  },
  41221: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX,
      h: () => iX
    });
    const fX = new Map,
      aX = [];

    function nX() {
      for (const XX of aX) XX()
    }

    function AX(XX) {
      var RX;
      return fX.set(XX, (null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : 0) + 1), nX(), () => {
        const RX = fX.get(XX) - 1;
        0 === RX ? fX.delete(XX) : fX.set(XX, RX), nX()
      }
    }

    function oX() {
      return [...fX.keys()]
    }

    function iX(XX) {
      aX.push(XX)
    }
  },
  38349: (XX, RX, CX) => {
    CX.d(RX, {
      D: () => kX,
      H: () => mX,
      K: () => xX,
      L: () => vX,
      c: () => iX,
      g: () => BX,
      k: () => oX,
      n: () => FX,
      p: () => JX,
      r: () => SX,
      t: () => UX,
      u: () => MX,
      y: () => ZX,
      z: () => yX
    });
    var fX = CX(34);
    const aX = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      nX = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      AX = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      oX = nX.filter((XX => "docsButton" !== XX)),
      iX = AX.filter((XX => "aiHelperButton" !== XX)),
      LX = "codeEditorTutorials",
      cX = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dX = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hX = null,
      PX = null;
    const GX = new Set,
      NX = new Set;
    let eX = null;
    const bX = new Set,
      QX = new Set;

    function TX() {
      QX.forEach((XX => {
        XX()
      }))
    }

    function uX() {
      if (!hX) {
        const XX = fX.k.getItem(LX);
        hX = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof XX && null !== XX ? XX : {}
        }
      }
      return hX
    }

    function jX(XX) {
      const RX = uX();
      RX[XX] || (hX = {
        ...RX,
        [XX]: !0
      }, fX.k.setItem(LX, hX))
    }

    function SX(XX) {
      return "docsOverview" === XX ? nX : "aiHelperOverview" === XX ? AX : PX ? aX[PX] : []
    }

    function zX(XX) {
      return ("worldCodeButton" !== XX || !uX().worldCodeIntroShown) && !bX.has(XX)
    }

    function WX(XX) {
      var RX;
      return (null === (RX = eX) || void 0 === RX ? void 0 : RX.name) === XX ? eX.stepsDone : GX
    }

    function ZX(XX, RX) {
      if (! function(XX) {
          return eX ? eX.name === XX : "welcome" === XX
        }(XX) || !zX(RX) || WX(XX).has(RX)) return !1;
      if (eX) return !0;
      const CX = cX[RX];
      return CX ? !uX()[CX] || NX.has(RX) : !uX()[dX[XX]]
    }

    function JX(XX) {
      var RX;
      return null !== (RX = SX(XX).find((RX => ZX(XX, RX)))) && void 0 !== RX ? RX : null
    }

    function pX(XX) {
      var RX;
      jX(dX[XX]), (null === (RX = eX) || void 0 === RX ? void 0 : RX.name) === XX && (eX = null)
    }

    function BX(XX) {
      const RX = (eX ? [eX.name] : ["welcome", "docsOverview"]).find((RX => JX(RX) === XX));
      if (!RX) return;
      WX(RX).add(XX);
      const CX = cX[XX];
      CX && (jX(CX), eX || NX.add(XX)), null === JX(RX) && pX(RX), TX()
    }

    function VX(XX, RX) {
      const CX = SX(XX),
        fX = WX(XX);
      for (let aX = CX.indexOf(RX) - 1; aX >= 0; aX--)
        if (fX.has(CX[aX]) && zX(CX[aX])) return CX[aX];
      return null
    }

    function MX(XX, RX) {
      return null !== VX(XX, RX)
    }

    function UX(XX, RX) {
      const CX = VX(XX, RX);
      CX && (WX(XX).delete(CX), TX())
    }

    function FX(XX) {
      pX(XX), "welcome" === XX && SX("welcome").forEach((XX => {
        const RX = cX[XX];
        RX && jX(RX)
      })), TX()
    }

    function xX(XX) {
      eX = {
        name: XX,
        stepsDone: new Set
      }, TX()
    }

    function yX() {
      (eX || 0 !== GX.size || 0 !== NX.size) && (eX = null, GX.clear(), NX.clear(), TX())
    }

    function kX(XX, RX) {
      const CX = RX ? XX : PX === XX ? null : PX;
      CX !== PX && (PX = CX, TX())
    }

    function mX(XX, RX) {
      bX.has(XX) === RX && (RX ? bX.delete(XX) : bX.add(XX), TX())
    }

    function vX(XX) {
      return QX.add(XX), () => {
        QX.delete(XX)
      }
    }
  },
  40023: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      f: () => nX
    });
    const fX = new WeakMap;

    function aX(XX) {
      let RX = fX.get(XX);
      return RX || (RX = {
        hidden: XX.hidden,
        x: NaN,
        y: NaN
      }, fX.set(XX, RX)), RX
    }

    function nX(XX, RX) {
      const CX = aX(XX);
      CX.hidden !== RX && (CX.hidden = RX, XX.hidden = RX)
    }

    function AX(XX, RX, CX) {
      const fX = aX(XX);
      fX.x === RX && fX.y === CX || (fX.x = RX, fX.y = CX, XX.style.translate = `${RX}vw ${CX}vh`)
    }
  },
  39930: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => jX,
      C: () => uX,
      G: () => hX,
      H: () => NX,
      L: () => bX,
      O: () => aX,
      b: () => cX,
      c: () => iX,
      e: () => TX,
      f: () => LX,
      i: () => oX,
      k: () => AX,
      l: () => nX,
      o: () => zX,
      r: () => PX,
      v: () => SX,
      w: () => WX
    });
    var fX = CX(5776);

    function aX(XX) {
      return Math.floor(XX).toLocaleString("en-US")
    }
    const nX = 2e3,
      AX = .005,
      oX = .001,
      iX = 2,
      LX = "Fluid Tank",
      cX = "Coolant Mixer",
      dX = 144;

    function hX(XX) {
      const RX = XX.split("|")[0];
      return (0, fX.j)(RX) ? RX === fX.e ? "cryo" : "water" : null
    }
    const PX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      GX = 63;

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const CX = RX ? function(XX, RX, CX) {
        const fX = PX.findIndex((fX => {
          let [aX, nX, AX] = fX;
          return aX === XX && nX === RX && AX === CX
        }));
        return fX < 0 ? 0 : 1 << fX
      }(RX[0], RX[1], RX[2]) : 0;
      return "maker" === XX ? {
        kind: XX,
        faces: CX
      } : "user" === XX ? {
        kind: XX,
        faces: GX & ~CX
      } : {
        kind: XX,
        faces: GX
      }
    }

    function eX(XX) {
      return "pipe" === XX || "tank" === XX || "maker" === XX
    }

    function bX(XX, RX, CX) {
      return 0 !== (XX.faces & 1 << CX) && 0 !== (RX.faces & 1 << (1 ^ CX)) && (eX(XX.kind) || eX(RX.kind))
    }
    const QX = (XX, RX, CX, fX) => ({
        input: XX,
        inputAmount: fX,
        output: RX,
        outputAmount: CX
      }),
      TX = {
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
          recipes: [QX("Uranium Grit", "Uranium Pellet", 1, 12), QX("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [QX("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: dX,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function uX(XX, RX) {
      return 1e3 * (null !== RX && void 0 !== RX ? RX : 0) / XX.opMs
    }

    function jX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const CX = uX(TX["Coolant Mixer"], dX) * RX;
      return XX <= 0 ? 0 : Math.ceil(XX / CX - 1e-9)
    }
    const SX = "baf2Water",
      zX = "baf2waterclose",
      WX = "baf2wateropen"
  },
  41207: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => dX
    });
    var fX = CX(5691),
      aX = CX(5721),
      nX = CX(5745);
    const AX = [0, 0, 0, 1, 1, 1],
      oX = (0, aX.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      iX = (0, aX.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      LX = (0, aX.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      cX = [0, 1, 2, 3].map((XX => (0, aX.c)((0, aX.o)([
        [3, 2, 0, 5, 7, 3]
      ], XX))));

    function dX(XX) {
      const {
        pe: RX,
        model: CX,
        blockModel: aX,
        meta: dX
      } = fX.k[XX];
      return void 0 !== RX ? RX : "CentreCross" === CX ? oX : null !== aX && void 0 !== aX && aX.startsWith("torch") ? dX.halfblockPlacement === nX.b.side ? cX[dX.rot - 1] : dX.halfblockPlacement === nX.b.top ? LX : iX : AX
    }
  },
  39922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => FX,
      f: () => xX
    });
    var fX = CX(5691),
      aX = CX(5727);
    const nX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var AX = CX(5748),
      oX = CX(39754),
      iX = CX(5745);
    const LX = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function cX(XX) {
      let [RX, CX] = XX;
      return [-CX, RX]
    }

    function dX(XX, RX) {
      return XX[0] === RX[0] && XX[1] === RX[1]
    }

    function hX(XX, RX) {
      return XX[0] * RX[0] + XX[1] * RX[1] === 0
    }
    const PX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var GX = CX(5774);

    function NX(XX, RX, CX, fX, aX) {
      return RX < GX.p || RX >= GX.p + GX.q || Math.floor(XX / GX.w) === Math.floor(fX / GX.w) && Math.floor(CX / GX.w) === Math.floor(aX / GX.w)
    }
    const eX = "Splitter",
      bX = "Sorting Gate",
      QX = new Set(GX.M),
      TX = new Set([...GX.M, "Belt Loader", "Fast Loader", bX]),
      uX = new Set(GX.u),
      jX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function SX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.meta.rootName) && void 0 !== RX ? RX : ""
    }

    function zX(XX) {
      return SX(XX) === GX.k && (0, GX.V)(fX.k[XX].name)
    }
    var WX = CX(5736),
      ZX = CX(5756);
    const JX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function pX(XX) {
      var RX, CX;
      const aX = null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.meta;
      return (null === aX || void 0 === aX ? void 0 : aX.rootName) !== ZX.q ? null : {
        rot: null !== (CX = aX.rot) && void 0 !== CX ? CX : 1,
        half: (0, ZX.f)(aX.rootName, aX.metaStr)
      }
    }

    function BX(XX, RX, CX, fX) {
      return pX(XX(RX, CX, fX))
    }

    function VX(XX, RX, CX, fX, aX) {
      let {
        rot: nX,
        half: AX
      } = aX;
      const [oX, iX] = (0, ZX.m)(nX, AX), LX = BX(XX, RX + oX, CX, fX + iX);
      return null !== LX && LX.rot === nX && LX.half === ZX.t[AX]
    }
    var MX = CX(39926);
    const UX = [new class {
      constructor() {
        this.reshapeOffsets = PX
      }
      handles(XX) {
        var RX;
        return "Stairs" === (null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.model)
      }
      affects(XX) {
        return this.handles(XX)
      }
      shape(XX, RX, CX, aX, nX) {
        const AX = this.stairsOf(nX),
          oX = this.cornerAt(XX, RX, CX, aX, AX),
          LX = AX.half === iX.b.top ? "top" : "bot";
        return (0, fX.n)(`${fX.k[nX].meta.rootName}|meta|rot${AX.rot}|${LX}${null===oX?"":`|${oX}`}`)
      }
      stairsOf(XX) {
        const {
          rot: RX,
          halfblockPlacement: CX
        } = fX.k[XX].meta;
        return {
          rot: RX,
          half: CX
        }
      }
      stairsAt(XX, RX, CX, fX) {
        const aX = XX(RX, CX, fX);
        return this.handles(aX) ? this.stairsOf(aX) : null
      }
      cornerAt(XX, RX, CX, fX, aX) {
        let {
          rot: nX,
          half: AX
        } = aX;
        const oX = LX[nX],
          iX = aX => {
            let [oX, iX] = aX;
            const LX = this.stairsAt(XX, RX + oX, CX, fX + iX);
            return null !== LX && LX.rot === nX && LX.half === AX
          },
          PX = this.stairsAt(XX, RX + oX[0], CX, fX + oX[1]);
        if (null !== PX && PX.half === AX) {
          const XX = LX[PX.rot];
          if (hX(oX, XX) && !iX([-XX[0], -XX[1]])) return dX(XX, cX(oX)) ? "outerLeft" : "outerRight"
        }
        const GX = this.stairsAt(XX, RX - oX[0], CX, fX - oX[1]);
        if (null !== GX && GX.half === AX) {
          const XX = LX[GX.rot];
          if (hX(oX, XX) && !iX(XX)) return dX(XX, cX(oX)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = nX, this.rootIds = new Set(aX.g.map((XX => (0, fX.n)(XX))))
      }
      handles(XX) {
        var RX;
        const CX = null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.meta;
        return void 0 !== CX && this.rootIds.has(CX.rootId)
      }
      affects(XX) {
        return this.handles(XX)
      }
      placedBy(XX) {
        return fX.k[XX].meta.rootName === aX.m ? null : aX.m
      }
      shape(XX, RX, CX, nX, AX) {
        const {
          rootId: oX,
          rootName: iX,
          rot: LX
        } = fX.k[AX].meta;
        let cX = 0;
        return aX.s[LX].forEach(((aX, AX) => {
          var iX;
          let [dX, hX, PX] = aX;
          const GX = null === (iX = fX.k[XX(RX + dX, CX + hX, nX + PX)]) || void 0 === iX ? void 0 : iX.meta;
          (null === GX || void 0 === GX ? void 0 : GX.rootId) === oX && GX.rot === LX && (cX |= 1 << AX)
        })), (0, fX.n)((0, aX.e)(iX, LX, cX))
      }
    }, ...AX.e.map((XX => new oX.c(XX))), new class {
      constructor() {
        this.reshapeOffsets = jX
      }
      handles(XX) {
        const RX = SX(XX);
        return QX.has(RX) || RX === GX.k
      }
      affects(XX) {
        const RX = SX(XX);
        return TX.has(RX) || uX.has(RX) || RX === eX || RX === GX.k || void 0 !== GX.d[RX]
      }
      shape(XX, RX, CX, aX, nX, AX) {
        const {
          rootName: oX,
          rot: iX
        } = fX.k[nX].meta;
        return oX === GX.k ? AX ? nX : function(XX, RX, CX, aX, nX) {
          const [AX, oX] = GX.h[nX - 1];
          for (let iX = 1; iX <= GX.I; iX++) {
            const [LX, cX] = [RX - AX * iX, aX - oX * iX], dX = XX(LX, CX, cX);
            if (SX(dX) === GX.k && fX.k[dX].meta.rot === nX && NX(RX, CX, aX, LX, cX)) return (0, fX.n)((0, GX.cb)(nX, !zX(dX)))
          }
          return (0, fX.n)((0, GX.cb)(nX, !1))
        }(XX, RX, CX, aX, iX) : (0, fX.n)((0, GX.N)(oX, iX, function(XX, RX, CX, aX, nX) {
          const [AX, oX] = GX.h[nX - 1], iX = (nX, AX) => function(XX, RX, CX) {
            var aX;
            const nX = null === (aX = fX.k[XX]) || void 0 === aX ? void 0 : aX.meta;
            if (!nX) return !1;
            const AX = nX.rootName,
              oX = TX.has(AX) || zX(XX);
            if (!oX && !uX.has(AX) && AX !== eX) return !1;
            const [iX, LX] = GX.h[nX.rot - 1];
            if (oX && iX === -RX && LX === -CX) return !0;
            if (uX.has(AX)) return iX === RX && LX === CX;
            const cX = fX.k[XX].name;
            return (AX === eX ? (0, GX.bb)(cX, iX, LX) : AX === bX ? [(0, GX.R)(cX, iX, LX)] : []).some((XX => {
              let [fX, aX] = XX;
              return fX === -RX && aX === -CX
            }))
          }(XX(RX + nX, CX, aX + AX), nX, AX), LX = XX(RX - AX, CX, aX - oX), cX = SX(LX) === eX && fX.k[LX].meta.rot === nX, dX = 1 === GX.d[SX(XX(RX, CX - 1, aX))] || -1 === GX.d[SX(XX(RX, CX + 1, aX))];
          if (dX || cX || iX(-AX, -oX)) return null;
          const hX = iX(-oX, AX),
            PX = iX(oX, -AX);
          if (hX === PX) return null;
          return hX ? "turnLeft" : "turnRight"
        }(XX, RX, CX, aX, iX)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = JX, this.rootId = (0, fX.n)(ZX.q)
      }
      handles(XX) {
        var RX;
        return (null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.meta.rootId) === this.rootId
      }
      affects(XX) {
        return this.handles(XX)
      }
      shape(XX, RX, CX, aX, nX, AX) {
        const oX = pX(nX);
        return (0, fX.n)((iX = oX.rot, null !== (LX = AX ? this.reshapedHalf(XX, RX, CX, aX, oX) : this.placedHalf(XX, RX, CX, aX, oX.rot)) ? (0, ZX.b)(ZX.q, iX, LX) : 1 === iX ? ZX.q : `${ZX.q}|meta|rot${iX}`));
        var iX, LX
      }
      placedHalf(XX, RX, CX, fX, aX) {
        const [nX, AX] = WX.d[aX];
        for (const [oX, iX] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const LX = RX + iX * nX,
            cX = fX + iX * AX,
            dX = BX(XX, LX, CX, cX);
          if (null !== dX && dX.rot === aX && (null === dX.half || !VX(XX, LX, CX, cX, dX))) return oX
        }
        return null
      }
      reshapedHalf(XX, RX, CX, fX, aX) {
        if (null !== aX.half && VX(XX, RX, CX, fX, aX)) return aX.half;
        for (const nX of ["right", "left"]) {
          const [AX, oX] = (0, ZX.m)(aX.rot, nX), iX = BX(XX, RX + AX, CX, fX + oX);
          if (null !== iX && iX.rot === aX.rot && iX.half === ZX.t[nX]) return nX
        }
        return null
      }
    }, new MX.c];

    function FX(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const AX of UX)
        if (AX.handles(aX)) return AX.shape(XX, RX, CX, fX, aX, nX);
      return aX
    }

    function xX(XX) {
      for (const fX of UX) {
        var RX, CX;
        if (fX.handles(XX)) return null !== (RX = null === (CX = fX.placedBy) || void 0 === CX ? void 0 : CX.call(fX, XX)) && void 0 !== RX ? RX : null
      }
      return null
    }
  },
  39926: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => ZX,
      e: () => uX,
      h: () => TX
    });
    var fX = CX(5691),
      aX = CX(5714),
      nX = CX(5776),
      AX = CX(39930),
      oX = CX(5774);
    const iX = (0, AX.H)("pipe"),
      LX = (0, AX.H)("tank"),
      cX = (0, AX.H)("port"),
      dX = "Reactor Port";

    function hX(XX, RX, CX) {
      const fX = new Set([nX.f, nX.e, dX, ...RX, ...CX, ...XX ? [AX.f] : []]);
      return {
        makers: new Set(RX),
        roots: fX
      }
    }
    const PX = {
        water: hX(!0, ["Condenser"], ["Centrifuge", "Synthesizer", AX.b]),
        cryo: hX(!1, [AX.b], [])
      },
      GX = new Set([...PX.water.roots, ...PX.cryo.roots]),
      NX = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eX = aX.e.map((XX => NX[XX])),
      bX = eX.map((XX => {
        let [RX, CX, fX] = XX;
        return AX.r.findIndex((XX => {
          let [aX, nX, AX] = XX;
          return aX === RX && nX === CX && AX === fX
        }))
      }));

    function QX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const CX = fX.k[XX],
        aX = null === CX || void 0 === CX ? void 0 : CX.meta.rootName,
        hX = PX[RX];
      if (!aX || !hX.roots.has(aX)) return null;
      if ((0, nX.j)(aX)) return (0, AX.G)(CX.name) === RX ? iX : null;
      if (aX === AX.f) return LX;
      if (aX === dX) return CX.name.endsWith("|Water") ? cX : null;
      const [GX, NX] = oX.h[(CX.meta.rot || 1) - 1];
      return (0, AX.H)(hX.makers.has(aX) ? "maker" : "user", [-GX, 0, -NX])
    }

    function TX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: oX
      } = PX[nX];
      return eX.some(((LX, cX) => {
        var dX, hX;
        let [PX, GX, NX] = LX;
        const eX = XX(RX + PX, CX + GX, aX + NX),
          TX = QX(eX, nX);
        return null !== TX && oX.has(null !== (dX = null === (hX = fX.k[eX]) || void 0 === hX ? void 0 : hX.meta.rootName) && void 0 !== dX ? dX : "") && !(0, AX.L)(iX, TX, bX[cX])
      }))
    }

    function uX(XX) {
      const RX = fX.k[XX];
      return RX ? (0, AX.G)(RX.name) : null
    }
    let jX = null;

    function SX(XX) {
      if (!jX) {
        jX = new Map;
        for (const XX of ["water", "cryo"])
          for (let RX = 0; RX < 64; RX++)
            for (const CX of [!1, !0]) jX.set((0, nX.k)(XX, RX, CX), {
              DP: XX,
              mask: RX,
              full: CX
            })
      }
      return jX.get(XX)
    }
    const zX = new Map(Array.from({
      length: nX.h + 1
    }, ((XX, RX) => [(0, nX.o)(RX), RX])));

    function WX(XX, RX, CX, aX, nX, AX) {
      return eX.some(((oX, iX) => {
        var LX, cX, dX;
        let [hX, PX, GX] = oX;
        if (0 === (AX >> iX & 1)) return !1;
        const NX = null !== (LX = null === (cX = fX.k[XX(RX + hX, CX + PX, aX + GX)]) || void 0 === cX ? void 0 : cX.name) && void 0 !== LX ? LX : "",
          eX = SX(NX);
        return eX ? eX.DP === nX && eX.full : (null !== (dX = function(XX) {
          var RX;
          return null !== (RX = zX.get(XX)) && void 0 !== RX ? RX : null
        }(NX)) && void 0 !== dX ? dX : 0) > 0
      }))
    }
    class ZX {
      constructor() {
        this.reshapeOffsets = eX
      }
      handles(XX) {
        return null !== uX(XX)
      }
      affects(XX) {
        var RX, CX;
        return GX.has(null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.meta.rootName) && void 0 !== RX ? RX : "")
      }
      placedBy(XX) {
        var RX;
        return (null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.meta.rootName) === nX.e ? nX.f : null
      }
      shape(XX, RX, CX, aX, oX, LX) {
        var cX, dX, hX;
        const PX = null !== (cX = null === (dX = fX.k[oX]) || void 0 === dX ? void 0 : dX.name) && void 0 !== cX ? cX : "",
          GX = LX || PX !== nX.f ? null !== (hX = (0, AX.G)(PX)) && void 0 !== hX ? hX : "water" : function(XX, RX, CX, fX) {
            return eX.some(((aX, nX) => {
              let [oX, LX, cX] = aX;
              const dX = QX(XX(RX + oX, CX + LX, fX + cX), "cryo");
              return null !== dX && "port" !== dX.kind && (0, AX.L)(iX, dX, bX[nX])
            })) ? "cryo" : "water"
          }(XX, RX, CX, aX),
          NX = function(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              nX = 0;
            return eX.forEach(((oX, LX) => {
              let [cX, dX, hX] = oX;
              const PX = QX(XX(RX + cX, CX + dX, fX + hX), aX);
              PX && (0, AX.L)(iX, PX, bX[LX]) && (nX |= 1 << LX)
            })), nX
          }(XX, RX, CX, aX, GX),
          TX = LX ? function(XX) {
            var RX;
            return !0 === (null === (RX = SX(XX)) || void 0 === RX ? void 0 : RX.full)
          }(PX) : WX(XX, RX, CX, aX, GX, NX);
        return (0, fX.n)((0, nX.k)(GX, NX, TX))
      }
    }
  },
  38355: (XX, RX, CX) => {
    function fX(XX, RX) {
      return null === XX || null === RX ? XX === RX : XX[0] === RX[0] && XX[1] === RX[1] && XX[2] === RX[2]
    }

    function aX(XX) {
      return [XX[0] + .5, XX[1] + .5, XX[2] + .5]
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  39711: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => nX
    });
    const fX = ["Chest", "Loot Chest", "Moonstone Chest"],
      aX = [{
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

    function nX(XX) {
      return aX.find((RX => RX.exactMatch ? XX === RX.name : XX.includes(RX.name)))
    }
  },
  38396: (XX, RX, CX) => {
    function fX(XX) {
      return XX.includes("Leaf Bed")
    }

    function aX(XX) {
      return / Bed(?: Head)?(?:\||$)/.test(XX) && !fX(XX)
    }

    function nX(XX) {
      return XX.includes(" Strongbed")
    }

    function AX(XX) {
      return fX(XX) || aX(XX) || nX(XX)
    }
    CX.d(RX, {
      e: () => AX,
      g: () => fX,
      h: () => nX,
      j: () => aX
    })
  },
  38391: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX
    });
    var fX = CX(38396),
      aX = CX(5691);
    const nX = [],
      AX = [],
      oX = [],
      iX = [];
    for (const cX of Object.keys(aX.o))(0, fX.g)(cX) ? nX.push(cX) : (0, fX.j)(cX) && AX.push(cX), (0, fX.h)(cX) && oX.push(cX), (cX.includes(" Bed Head") || cX.includes(" Strongbed Head")) && iX.push(cX);
    const LX = {
      leafBeds: nX,
      woolBeds: AX,
      strongBeds: oX,
      beds: [...nX, ...AX, ...oX],
      bedHeads: iX,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40097: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);