export const id = 27;
export const ids = [27];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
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
  39783: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => EV,
      d: () => CV,
      h: () => lV,
      l: () => LV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(87),
      SV = PV(1651),
      gV = PV(1736),
      jV = PV(1646),
      ZV = PV(1439),
      cV = PV(1338),
      bV = PV(39791),
      kV = PV(1452);

    function LV(VV) {
      const [XV, PV] = (0, fV.useState)((() => (0, bV.q)(VV)));
      return (0, fV.useEffect)((() => (PV((0, bV.q)(VV)), (0, bV.P)((() => {
        PV((0, bV.q)(VV))
      })))), [VV]), XV
    }

    function TV(VV, XV) {
      "function" === typeof VV ? VV(XV) : VV && (VV.current = XV)
    }

    function wV(VV) {
      let {
        tutorial: XV,
        step: PV,
        enabled: tV = !0
      } = VV;
      const pV = LV(XV);
      return tV && pV === PV
    }

    function nV(VV, XV) {
      const PV = (0, bV.s)(VV),
        tV = PV.indexOf(XV);
      return !PV.slice(tV + 1).some((XV => (0, bV.A)(VV, XV)))
    }

    function eV(VV, XV, PV, tV) {
      let {
        tutorial: pV,
        step: fV,
        waitForClick: IV = !1,
        onPrevious: SV
      } = VV;
      const gV = XV && (0, bV.x)(pV, fV),
        jV = XV && !nV(pV, fV),
        cV = IV ? tV : PV;
      let kV = null;
      gV ? kV = () => {
        null === SV || void 0 === SV || SV(), (0, bV.u)(pV, fV)
      } : jV && (kV = () => {
        (0, bV.m)(pV)
      }), (0, ZV.l)("popup", null !== cV && void 0 !== cV ? cV : PV, kV, XV && null !== cV, null, gV ? void 0 : "controller:menusSkipTutorial")
    }

    function sV(VV) {
      let {
        tutorial: XV,
        step: PV,
        text: tV,
        waitForClick: pV = !1,
        onPrevious: fV
      } = VV;
      const {
        t: IV
      } = (0, cV.F)(), SV = nV(XV, PV);
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, kV.jsx)("div", {
          className: "TutorialStepText",
          children: tV
        }), (0, kV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bV.x)(XV, PV) && (0, kV.jsx)(gV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === fV || void 0 === fV || fV(), (0, bV.u)(XV, PV)
            },
            children: IV("tutorial:back")
          }), !pV && (0, kV.jsx)(gV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bV.f)(PV)
            },
            padDefaultFocus: !0,
            children: IV(SV ? "tutorial:done" : "tutorial:next")
          }), !SV && (0, kV.jsx)(gV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bV.m)(XV)
            },
            children: IV("tutorial:skip")
          })]
        })]
      })
    }
    const YV = 6;

    function UV(VV) {
      let {
        rect: XV,
        margin: PV
      } = VV;
      const tV = Math.max(0, XV.top - PV),
        pV = XV.bottom + PV,
        fV = Math.max(0, XV.left - PV),
        IV = XV.right + PV;
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: tV
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tV,
            left: 0,
            width: fV,
            height: pV - tV
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tV,
            left: IV,
            right: 0,
            height: pV - tV
          }
        })]
      })
    }

    function CV(VV) {
      let {
        target: XV,
        placement: PV,
        boxRef: tV,
        className: gV,
        spotlight: ZV = !0,
        spotlightMargin: cV = YV,
        children: bV
      } = VV;
      const {
        getArrowProps: LV,
        getTooltipProps: TV,
        setTooltipRef: wV,
        setTriggerRef: nV,
        update: eV
      } = (0, SV.b)({
        placement: PV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, cV]
      });
      (0, fV.useLayoutEffect)((() => {
        nV(XV)
      }), [XV, nV]);
      const sV = function(VV, XV) {
        const [PV, tV] = (0, fV.useState)(null);
        return (0, fV.useEffect)((() => {
          if (!XV || !VV) return void tV(null);
          let PV = 0,
            pV = null;
          const fV = () => {
            const XV = VV.getBoundingClientRect();
            pV && XV.left === pV.left && XV.top === pV.top && XV.width === pV.width && XV.height === pV.height || (pV = XV, tV(XV)), PV = requestAnimationFrame(fV)
          };
          return fV(), () => {
            cancelAnimationFrame(PV)
          }
        }), [VV, XV]), PV
      }(XV, ZV);
      (0, fV.useEffect)((() => {
        null === eV || void 0 === eV || eV()
      }), [sV, eV]), (0, fV.useEffect)((() => {
        if (ZV || !XV || !eV) return;
        const VV = new ResizeObserver((() => {
          eV()
        }));
        return VV.observe(XV), XV.parentElement && VV.observe(XV.parentElement), () => {
          VV.disconnect()
        }
      }), [XV, ZV, eV]), (0, fV.useEffect)((() => {
        ZV && (null === XV || void 0 === XV || XV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [XV, ZV]);
      const CV = (0, fV.useCallback)((VV => {
        wV(VV), tV && (tV.current = VV)
      }), [wV, tV]);
      return (0, IV.createPortal)((0, kV.jsxs)(kV.Fragment, {
        children: [sV && (0, kV.jsx)(UV, {
          rect: sV,
          margin: cV
        }), (0, kV.jsxs)("div", {
          ref: CV,
          ...TV({
            className: pV()("tooltip-container SmallTextLight TutorialStep", gV)
          }),
          children: [bV, (0, kV.jsx)("div", {
            ...LV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, jV.k)())
    }
    const lV = (0, fV.forwardRef)((function(VV, XV) {
      let {
        placement: PV = "right",
        children: tV,
        ...pV
      } = VV;
      const IV = wV(pV),
        SV = (0, fV.useRef)(null),
        gV = (0, fV.useRef)(null);
      eV(pV, IV, SV, gV);
      const [jV, ZV] = (0, fV.useState)(null), cV = tV.ref, bV = (0, fV.useCallback)((VV => {
        gV.current = VV, ZV(VV), TV(XV, VV), TV(cV, VV)
      }), [XV, cV]);
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, fV.cloneElement)(tV, {
          ref: bV
        }), IV && (0, kV.jsx)(CV, {
          target: jV,
          placement: PV,
          boxRef: SV,
          children: (0, kV.jsx)(sV, {
            ...pV
          })
        })]
      })
    }));

    function EV(VV) {
      const XV = wV(VV),
        PV = (0, fV.useRef)(null);
      return eV(VV, XV, PV, null), XV ? (0, IV.createPortal)((0, kV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, kV.jsx)("div", {
          ref: PV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, kV.jsx)(sV, {
            ...VV
          })
        })
      }), (0, jV.k)()) : null
    }
  },
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  10675: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(70);

    function pV(VV, XV) {
      (0, tV.useEffect)((() => {
        var PV;
        null === (PV = VV.current) || void 0 === PV || PV.toggleAttribute("inert", XV)
      }), [VV, XV])
    }
  },
  40949: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      e: () => tV,
      i: () => SV,
      j: () => pV,
      m: () => IV,
      q: () => fV
    });
    const tV = 1.001,
      pV = .501,
      fV = .025,
      IV = .75,
      SV = .08,
      gV = 4;

    function jV() {
      const VV = pV,
        XV = fV,
        PV = VV - XV / 2,
        tV = (2 * VV - 2 * XV) / (2 * gV - 1),
        IV = [];
      for (const pV of [-PV, PV])
        for (const fV of [-PV, PV])
          for (let PV = 0; PV < gV; PV++) {
            const SV = -VV + XV + tV * (2 * PV + .5);
            IV.push([tV, XV, XV, SV, pV, fV]), IV.push([XV, tV, XV, pV, SV, fV]), IV.push([XV, XV, tV, pV, fV, SV])
          }
      for (const pV of [-PV, PV])
        for (const VV of [-PV, PV])
          for (const tV of [-PV, PV]) IV.push([XV, XV, XV, pV, VV, tV]);
      return IV
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  41461: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => SV,
      h: () => gV
    });
    const tV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      pV = [0, 1, 2, 0, 2, 3],
      fV = [4, 5];

    function IV(VV, XV, PV, tV, pV) {
      for (let IV = 0; IV < 6; IV++) fV.includes(IV) === pV && jV(VV, XV, PV, tV, IV)
    }

    function SV(VV, XV, PV, tV) {
      for (let pV = 0; pV < 6; pV++) jV(VV, XV, PV, tV, pV)
    }

    function gV(VV, XV, PV, fV, IV) {
      for (let SV = 0; SV < 6; SV++)
        for (const gV of [0, 1]) {
          const [jV, ZV, cV] = [gV + 2, gV + 1, (gV + 3) % 4], bV = VV.length / 3;
          for (const [XV, pV] of [
              [gV, ZV],
              [jV, ZV],
              [jV, cV],
              [gV, cV]
            ])
            for (let gV = 0; gV < 3; gV++) {
              const jV = tV[3 * (4 * SV + XV) + gV],
                ZV = tV[3 * (4 * SV + pV) + gV];
              VV.push((jV + (ZV - jV) * IV) * fV / 2 + PV[gV])
            }
          for (const VV of pV) XV.push(bV + VV)
        }
    }

    function jV(VV, XV, PV, fV, IV) {
      let [SV, gV, jV] = PV, [ZV, cV, bV] = fV;
      const kV = VV.length / 3;
      for (let pV = 4 * IV; pV < 4 * IV + 4; pV++) VV.push(tV[3 * pV] * ZV / 2 + SV, tV[3 * pV + 1] * cV / 2 + gV, tV[3 * pV + 2] * bV / 2 + jV);
      for (const tV of pV) XV.push(kV + tV)
    }
  },
  42582: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      g: () => gV,
      j: () => IV,
      m: () => jV,
      n: () => ZV
    });
    var tV = PV(42587),
      pV = PV(41461);
    const fV = .35,
      IV = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      SV = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      gV = [.95, .2, .15];
    class jV {
      constructor() {
        this.groups = []
      }
      add(VV, XV, PV, pV, fV) {
        let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tV.b;
        for (const tV of this.groups)
          if (bV(tV, pV, fV)) return tV.cells.push(VV, XV, PV), void tV.boxes.push(IV);
        this.groups.push({
          rgb: pV,
          look: fV,
          cells: [VV, XV, PV],
          boxes: [IV]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ZV {
      constructor(VV) {
        this.api = VV, this.shown = []
      }
      show(VV) {
        const XV = [];
        for (const PV of VV) {
          const VV = this.shown.findIndex((VV => {
            let {
              group: XV
            } = VV;
            return bV(XV, PV.rgb, PV.look) && kV(XV, PV)
          })); - 1 === VV ? XV.push(this.build(PV)) : (XV.push(this.shown[VV]), this.shown.splice(VV, 1))
        }
        this.dispose(), this.shown = XV
      }
      dispose() {
        for (const {
            meshes: VV
          }
          of this.shown)
          for (const XV of VV) this.api.disposeGameMesh(XV);
        this.shown = []
      }
      build(VV) {
        const {
          rgb: XV,
          look: PV,
          boxes: tV
        } = VV, IV = [XV[0] + (1 - XV[0]) * fV, XV[1] + (1 - XV[1]) * fV, XV[2] + (1 - XV[2]) * fV], SV = [this.buildMesh(VV.cells, XV, PV.alpha, ((VV, XV, pV, fV) => {
          cV(VV, XV, pV, tV[fV], PV.size, !1)
        })), this.buildMesh(VV.cells, IV, PV.alpha, ((VV, XV, pV, fV) => {
          cV(VV, XV, pV, tV[fV], PV.size, !0)
        }))];
        return PV.crossed && SV.push(this.buildMesh(VV.cells, XV, .9, ((VV, XV, tV) => {
          (0, pV.h)(VV, XV, tV, PV.size + .01, .12)
        }))), {
          group: VV,
          meshes: SV
        }
      }
      buildMesh(VV, XV, PV, tV) {
        const pV = [VV[0], VV[1], VV[2]],
          fV = [],
          IV = [];
        for (let SV = 0; SV < VV.length; SV += 3) tV(fV, IV, [VV[SV] - pV[0] + .5, VV[SV + 1] - pV[1] + .5, VV[SV + 2] - pV[2] + .5], SV / 3);
        return this.api.createGameMesh({
          positions: fV,
          indices: IV
        }, {
          rgb: [XV[0], XV[1], XV[2]],
          alpha: PV
        }, pV)
      }
    }

    function cV(VV, XV, PV, tV, fV, IV) {
      for (let SV = 0; SV < tV.length; SV += 6) {
        const gV = [0, 0, 0],
          jV = [0, 0, 0];
        for (let VV = 0; VV < 3; VV++) gV[VV] = PV[VV] + ((tV[SV + VV] + tV[SV + VV + 3]) / 2 - .5) * fV, jV[VV] = (tV[SV + VV + 3] - tV[SV + VV]) * fV;
        (0, pV.c)(VV, XV, gV, jV, IV)
      }
    }

    function bV(VV, XV, PV) {
      return VV.rgb[0] === XV[0] && VV.rgb[1] === XV[1] && VV.rgb[2] === XV[2] && VV.look === PV
    }

    function kV(VV, XV) {
      if (VV.cells.length !== XV.cells.length) return !1;
      for (let PV = 0; PV < VV.cells.length; PV++)
        if (VV.cells[PV] !== XV.cells[PV]) return !1;
      return VV.boxes.every(((VV, PV) => VV === XV.boxes[PV]))
    }
  },
  42591: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => Lt
    });
    const tV = [0, 90, 180, 270],
      pV = "plotsBlueprintRequest";
    var fV = PV(70),
      IV = PV(3750),
      SV = PV(24),
      gV = PV(1728),
      jV = PV(2363),
      ZV = PV(1338),
      cV = PV(1250),
      bV = PV.n(cV),
      kV = PV(1949),
      LV = PV(42599),
      TV = PV(39510),
      wV = PV(1596),
      nV = PV(2288),
      eV = PV(2349),
      sV = PV(5222),
      YV = PV(2068);

    function UV() {}
    const CV = (0, fV.createContext)({
      hint: null,
      journalRef: UV,
      placementCardRef: UV,
      buildRef: UV
    });
    var lV = PV(32);
    const EV = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      OV = {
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
      FV = ["small", "medium", "large"].flatMap((VV => EV.flat().filter((XV => OV[XV].tier === VV))));

    function KV(VV) {
      return OV[VV]
    }
    const rV = new Map(EV.flatMap((VV => VV.slice(1).map(((XV, PV) => [XV, VV[PV]])))));

    function WV(VV) {
      var XV;
      return null !== (XV = rV.get(VV)) && void 0 !== XV ? XV : null
    }
    const dV = {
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

    function aV(VV, XV) {
      const PV = new Set(VV),
        tV = function(VV) {
          const XV = new Set(VV);
          return new Set(FV.filter((VV => {
            const PV = WV(VV);
            return null === PV || XV.has(PV)
          })))
        }(PV);
      return FV.map((VV => {
        const pV = VV === XV;
        if (PV.has(VV)) return {
          id: VV,
          active: pV,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const fV = dV[VV],
          IV = void 0 === fV || fV.firstBuild && PV.size > 0 ? null : fV.key;
        return tV.has(VV) ? {
          id: VV,
          active: pV,
          note: IV,
          state: "open",
          unlockedBy: null
        } : {
          id: VV,
          active: pV,
          note: IV,
          state: "locked",
          unlockedBy: WV(VV)
        }
      }))
    }
    const iV = "plotsJournalChanged";
    class zV {
      constructor(VV, XV) {
        this.api = VV, this.placement = XV, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.gc(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = VV => {
          this.placement.start(VV), (0, IV.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(pV, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Oc(VV) {
        let [, XV, PV] = VV;
        this.pages = aV(XV, PV), lV.j.mZ(iV, this.pages, !0)
      }
      openFromServer(VV) {
        let [, XV] = VV;
        this.openRequested = XV, this.rc()
      }
      rc() {
        const VV = this.openRequested;
        null === VV || SV.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, kV.l)() || (0, YV.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = VV, (0, IV.G)()))
      }
      gc(VV) {
        this.reported.has(VV) || (this.reported.add(VV), this.api.sendMessageToServer(pV, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: VV
        }))
      }
    }
    var uV = PV(1452);
    const vV = "KeyJ";

    function DV(VV) {
      let {
        journal: XV
      } = VV;
      const PV = (0, gV.j)(iV, XV.getPages()),
        {
          isTouchScreen: tV
        } = (0, SV.k)(["isTouchScreen"]),
        {
          t: pV
        } = (0, ZV.F)(),
        jV = (0, fV.useContext)(CV),
        cV = null !== PV;
      return (0, fV.useEffect)((() => cV ? (0, LV.b)(vV) : void 0), [cV]), (0, sV.d)((VV => cV && VV.code === vV && !VV.repeat && !(0, YV.isTypingInInput)()), (VV => {
        (0, kV.J)(VV, !0, IV.G)
      })), null === PV ? null : (0, uV.jsx)(TV.g, {
        placement: "topRight",
        children: (0, uV.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, uV.jsxs)("button", {
            ref: jV.journalRef,
            type: "button",
            className: bV()("PlotsJournalButton SmallTextBold", {
              Touch: tV
            }),
            onClick: IV.G,
            children: [(0, uV.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, uV.jsx)(nV.e, {
                itemName: "Book",
                amount: 0
              })
            }), pV("plotsGame:journalButton"), !tV && (0, uV.jsx)(eV.d, {
              className: "PlotsJournalButtonKey",
              keyCode: vV
            }), "openJournal" === jV.hint && (0, uV.jsx)(wV.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var BV = PV(11060);
    const QV = [0, 90, 180, 270],
      oV = /^(meta\|rot\d)\|([lrud]+)$/,
      hV = "nesw",
      qV = /^meta\|([nesw]*)\|?(Stacked)?$/,
      GV = function(VV) {
        const XV = new WeakMap;
        return (PV, tV) => {
          let pV = XV.get(PV);
          return void 0 === pV && (pV = VV(PV, tV), XV.set(PV, pV)), pV
        }
      }((VV => new JV(VV)));
    class JV {
      constructor(VV) {
        this.blockMetadata = VV, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const XV = new Set(Object.keys(VV).map((XV => VV[XV].id)));
        XV.add(0), this.maxBlockId = Math.max(...XV)
      }
      static
      for (VV) {
        return GV(VV)
      }
      getBlockIdMapping(VV, XV) {
        const PV = this.getBlockIdMappingKey(VV, XV);
        let tV = this.blockIdMappings.get(PV);
        return void 0 === tV && QV.includes(VV) && (tV = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, VV, XV), this.blockIdMappings.set(PV, tV)), tV
      }
      turnBlockId(VV, XV, PV) {
        return this.mapBlockId(this.blockMetadata[VV], XV, this.getRotationMapping(XV, PV), PV)
      }
      getBlockIdMappingKey(VV, XV) {
        return `r${VV}|m${Number(XV)}`
      }
      createBlockIdMapping(VV, XV, PV, tV) {
        const pV = new Uint16Array(XV + 1),
          fV = this.getRotationMapping(PV, tV);
        for (const IV in VV) {
          const XV = VV[IV];
          pV[XV.id] = this.mapBlockId(XV, PV, fV, tV)
        }
        return pV
      }
      getRotationMapping(VV, XV) {
        const PV = Math.round(VV / 90),
          tV = new Uint8Array(4);
        for (let pV = 0; pV < 4; pV++) tV[pV] = (4 + pV - PV) % 4;
        if (XV) {
          let VV = tV[0];
          tV[0] = tV[1], tV[1] = VV, VV = tV[2], tV[2] = tV[3], tV[3] = VV
        }
        return tV
      }
      mapBlockId(VV, XV, PV, tV) {
        var pV;
        const {
          blockMetadata: fV
        } = this, IV = Math.round(XV / 90), {
          id: SV,
          meta: gV
        } = VV, {
          rot: jV,
          rootName: ZV,
          metaStr: cV
        } = gV;
        let bV;
        const [, kV, LV] = null !== (pV = qV.exec(cV)) && void 0 !== pV ? pV : [];
        if (void 0 !== kV) {
          var TV, wV;
          bV = null !== (TV = null === (wV = fV[`${ZV}|meta|${[hV.split("").filter(((VV,XV)=>kV.split("").some((VV=>{const PV=hV.indexOf(VV);return((tV?3-PV:PV)+IV)%4===XV})))).join(""),LV].filter(Boolean).join("|")}`]) || void 0 === wV ? void 0 : wV.id) && void 0 !== TV ? TV : SV
        } else if (null === jV) bV = SV;
        else {
          var nV, eV;
          const VV = PV[jV - 1] + 1;
          let XV = cV.replace(`rot${jV}`, `rot${VV}`);
          tV && gV.stairsCorner && (XV = XV.replace(/(Left|Right)$/, (VV => "Left" === VV ? "Right" : "Left"))), tV && "Chest" === ZV && (XV = XV.replace(/\|(left|right)$/, ((VV, XV) => "left" === XV ? "|right" : "|left")));
          const pV = oV.exec(XV);
          if (tV && null !== pV) {
            const VV = "lrud".split("").filter((VV => pV[2].includes("l" === VV ? "r" : "r" === VV ? "l" : VV)));
            XV = `${pV[1]}|${VV.join("")}`
          }
          const IV = `${ZV}|${XV}`;
          if (bV = null !== (nV = null === (eV = fV[IV]) || void 0 === eV ? void 0 : eV.id) && void 0 !== nV ? nV : null, null === bV) {
            const VV = fV[ZV];
            bV = VV.rootMetaDesc === IV ? VV.id : SV
          }
        }
        return bV
      }
    }

    function NV(VV, XV, PV) {
      let {
        xRotationMappedOrigin: tV,
        shouldSwapXZ: pV
      } = PV;
      const fV = pV ? XV : VV;
      return null === tV ? fV : tV - fV
    }

    function RV(VV, XV, PV) {
      let {
        zRotationMappedOrigin: tV,
        shouldSwapXZ: pV
      } = PV;
      const fV = pV ? VV : XV;
      return null === tV ? fV : tV - fV
    }
    const MV = {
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
      AV = new Map;

    function yV(VV, XV) {
      const PV = `${VV}|${XV}`;
      let tV = AV.get(PV);
      if (void 0 === tV) {
        const {
          size: pV,
          palette: fV,
          layers: IV
        } = MV[VV], SV = 90 === XV || 270 === XV, [gV, jV] = SV ? [pV[2], pV[0]] : [pV[0], pV[2]], ZV = function(VV, XV, PV) {
          let tV = null,
            pV = null,
            fV = !1;
          switch (VV) {
            case 0:
              break;
            case 90:
              tV = XV - 1, fV = !0;
              break;
            case 180:
              tV = XV - 1, pV = PV - 1;
              break;
            case 270:
              pV = PV - 1, fV = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${VV}`)
          }
          return {
            xRotationMappedOrigin: tV,
            zRotationMappedOrigin: pV,
            shouldSwapXZ: fV
          }
        }(XV, gV, jV), cV = JV.for(BV.j), bV = fV.map((VV => (0, BV.f)(cV.turnBlockId((0, BV.m)(VV), XV, !1)))), kV = [];
        IV.forEach(((VV, XV) => {
          VV.split(" ").forEach(((VV, PV) => {
            for (let tV = 0; tV < VV.length; tV++)
              if ("." !== VV[tV]) {
                const pV = [NV(tV, PV, ZV), XV, RV(tV, PV, ZV)];
                kV.push({
                  offset: pV,
                  block: bV[VV.charCodeAt(tV) - "a".charCodeAt(0)]
                })
              }
          }))
        })), tV = {
          size: [gV, pV[1], jV],
          cells: kV
        }, AV.set(PV, tV)
      }
      return tV
    }
    const xV = "plotsBuildProgressChanged",
      HV = new Map;

    function mV(VV, XV, PV) {
      let tV = 0,
        pV = 0;
      return function(VV) {
        let XV = HV.get(VV);
        if (void 0 === XV) {
          const tV = [];
          for (const {
              offset: XV
            }
            of yV(VV, 0).cells) {
            var PV;
            tV[XV[1]] = (null !== (PV = tV[XV[1]]) && void 0 !== PV ? PV : 0) + 1
          }
          XV = tV, HV.set(VV, XV)
        }
        return XV
      }(VV).forEach(((VV, PV) => {
        tV += VV, PV > XV && (pV += VV)
      })), {
        id: VV,
        filled: tV - pV - PV,
        total: tV
      }
    }
    class VX {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(VV) {
        this.shown = VV, this.topOpen = 0, null === VV && this.mZ(null)
      }
      update(VV, XV, PV) {
        const tV = this.shown;
        null !== tV && (VV >= XV && (this.topOpen = PV), this.mZ(mV(tV.id, XV - tV.y, VV >= XV ? PV : this.topOpen + PV)))
      }
      mZ(VV) {
        const XV = this.progress;
        (null === VV || void 0 === VV ? void 0 : VV.id) === (null === XV || void 0 === XV ? void 0 : XV.id) && (null === VV || void 0 === VV ? void 0 : VV.filled) === (null === XV || void 0 === XV ? void 0 : XV.filled) && (null === VV || void 0 === VV ? void 0 : VV.total) === (null === XV || void 0 === XV ? void 0 : XV.total) || (this.progress = VV, lV.j.mZ(xV, VV, !0))
      }
    }
    const XX = "plotsPlotChanged",
      PX = "plotsGuideChanged",
      tX = "plotsGuideDone";
    class pX {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(VV) {
        this.plot = VV, lV.j.mZ(XX, VV, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(VV) {
        this.guide = VV, lV.j.mZ(PX, VV, !0)
      }
      receiveGuideDone() {
        lV.j.mZ(tX, void 0, !0)
      }
    }
    var fX = PV(1439),
      IX = PV(41508),
      SX = PV(39783),
      gX = PV(1759);

    function jX(VV) {
      let {
        onSkip: XV,
        className: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)();
      return (0, uV.jsx)("button", {
        type: "button",
        className: bV()("PlotsGuideSkipButton", PV),
        ...(0, gX.f)(XV, "pointerup"),
        children: tV("tutorial:skip")
      })
    }

    function ZX(VV) {
      let {
        target: XV,
        placement: PV,
        spotlight: tV = null,
        children: pV
      } = VV;
      const {
        t: IV
      } = (0, ZV.F)(), SV = (0, fV.useRef)(XV);
      return SV.current = XV, (0, fX.l)("popup", SV, null === tV ? null : tV.onSkip, null !== tV, null, "controller:menusSkipTutorial"), (0, uV.jsxs)(SX.d, {
        target: XV,
        placement: PV,
        className: bV()("PlotsGuideBubble", {
          Passive: null === tV
        }),
        spotlight: null !== tV,
        spotlightMargin: 30,
        children: [(0, uV.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, uV.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: IX,
            alt: "",
            draggable: !1
          }), (0, uV.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: IV("plotsGame:maverickName")
          }), null !== tV && (0, uV.jsx)(jX, {
            onSkip: tV.onSkip
          })]
        }), (0, uV.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: pV
        })]
      })
    }

    function cX(VV) {
      let {
        className: XV,
        icon: PV,
        title: tV,
        children: pV
      } = VV;
      return (0, uV.jsxs)("div", {
        className: bV()("PlotsCard", XV),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, uV.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, uV.jsx)(wV.e, {
            name: PV
          })
        }), (0, uV.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, uV.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: tV
          }), pV]
        })]
      })
    }

    function bX(VV) {
      let {
        progress: XV,
        goal: PV
      } = VV;
      const tV = Math.min(XV, PV);
      return (0, uV.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, uV.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": PV,
          "aria-valuenow": tV,
          children: (0, uV.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${tV/PV})`
            }
          })
        }), (0, uV.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [tV, "/", PV]
        })]
      })
    }

    function kX(VV) {
      let {
        progress: XV,
        guide: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)(), {
        isTouchScreen: pV
      } = (0, SV.k)(["isTouchScreen"]), fV = XV.filled < 5;
      return (0, uV.jsxs)(uV.Fragment, {
        children: [(fV || XV.total - XV.filled <= 5) && (0, uV.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, uV.jsx)("div", {
            ref: PV.bindHand,
            className: "PlotsGuideHand",
            children: (0, uV.jsx)(wV.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, uV.jsx)(TV.g, {
          placement: "bottom",
          children: (0, uV.jsxs)(cX, {
            icon: "hammer",
            title: tV(KV(XV.id).displayName.translationKey),
            children: [fV && (0, uV.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: pV ? tV("plotsGame:guideBuildTouch") : LX(tV)
            }), (0, uV.jsx)(bX, {
              progress: XV.filled,
              goal: XV.total
            })]
          })
        })]
      })
    }

    function LX(VV) {
      const XV = jV.t["alt-fire"][0];
      return "Mouse3" === XV ? VV("plotsGame:guideBuildRightClick") : VV("plotsGame:guideBuildKeys", {
        key: (0, jV.o)(XV)
      })
    }

    function TX() {
      return (0, uV.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, uV.jsx)(wV.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var wX = PV(1458),
      nX = PV(4036),
      eX = PV(41418),
      sX = PV(41342),
      YX = PV(41071),
      UX = PV(39828),
      CX = PV(11089),
      lX = PV(11103),
      EX = PV(411),
      OX = PV(40689);
    const FX = new Map([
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
      KX = [...UX.e.blockRemoveActionRoots, ...YX.c, ...CX.g, "Board", "Code Block", "Custom Lobby Block"],
      rX = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let WX = null;

    function dX() {
      return WX ??= function() {
        const VV = aX(),
          XV = Math.max(...VV.map((VV => BV.j[VV].id))) + 1,
          PV = new Int32Array(XV),
          tV = new Int32Array(XV),
          pV = new Uint8Array(XV).fill(1),
          fV = new Uint8Array(XV),
          IV = new Uint8Array(XV),
          SV = new Array(XV).fill("Air"),
          gV = new Map,
          jV = VV => {
            let XV = gV.get(VV);
            return void 0 === XV && (XV = gV.size + 1, gV.set(VV, XV)), XV
          },
          ZV = new Set(KX);
        for (const bV of VV) {
          var cV;
          const {
            id: VV,
            meta: XV,
            altActionable: gV,
            canBePlacedOver: kV
          } = BV.j[bV];
          PV[VV] = jV(iX(bV));
          const LV = XV.stairsCorner;
          if (null === LV) tV[VV] = PV[VV];
          else {
            const PV = LV.endsWith("Right");
            tV[VV] = jV(`${XV.rootName}|rot${PV?XV.rot%4+1:XV.rot}|${XV.halfblockPlacement}|${LV.replace("Right","Left")}`)
          }
          pV[VV] = kV ? 1 : 0, fV[VV] = gV || null !== XV.open || bV in OX.e || ZV.has(XV.rootName) || void 0 !== (0, YX.d)(XV.rootName) ? 1 : 0;
          const {
            rootName: TV
          } = XV;
          IV[VV] = null !== XV.open || YX.c.includes(TV) || TV.includes("Bookshelf") || TV.includes("Mailbox") ? 1 : 0, SV[VV] = null !== (cV = (0, sX.i)(VV)) && void 0 !== cV ? cV : TV
        }
        return {
          kinds: PV,
          shapes: tV,
          empty: pV,
          inUse: fV,
          ownAltActionMessage: IV,
          placingItems: SV
        }
      }(), WX
    }

    function aX() {
      return Object.keys(BV.j).filter((VV => BV.j[VV].name === VV))
    }

    function iX(VV) {
      var XV;
      const PV = BV.j[VV],
        {
          rootName: tV,
          rot: pV
        } = PV.meta,
        [, ...fV] = (null !== (XV = PV.rootMetaDesc) && void 0 !== XV ? XV : VV).split("|"),
        IV = fV.filter((VV => !("meta" === VV || rX.test(VV) || (0, lX.H)(PV) && /^[nesw]+$/.test(VV) || CX.g.includes(tV) && /^[lrud]+$/.test(VV) || EX.I.includes(tV) && /^(left|right)$/.test(VV))));
      return [tV, ...IV].map((VV => "fenceGate" === PV.model && VV === `rot${pV}` ? "rot" + ((pV - 1) % 2 + 1) : VV)).join("|")
    }

    function zX(VV, XV) {
      const {
        kinds: PV,
        shapes: tV
      } = dX();
      return PV[VV] === PV[XV] || tV[VV] === tV[XV]
    }

    function uX(VV) {
      return 1 === dX().empty[VV]
    }

    function vX(VV) {
      return dX().placingItems[VV]
    }

    function DX(VV) {
      return FX.get(BV.j[VV].meta.rootName)
    }
    var BX = PV(42587),
      QX = PV(219);
    class oX {
      constructor(VV) {
        this.api = VV, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(VV) {
        const XV = QX.e.wc;
        this.chunks = [];
        for (let PV = 0; PV < VV.length; PV += 3) {
          const tV = Math.floor(VV[PV] / XV),
            pV = Math.floor(VV[PV + 1] / XV),
            fV = Math.floor(VV[PV + 2] / XV);
          this.watches(tV, pV, fV) || this.chunks.push(tV, pV, fV)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const VV = performance.now();
        if (VV - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = VV;
        let XV = !1;
        for (let PV = 0; PV < this.chunks.length; PV += 3) {
          const VV = this.api.getChunkVersion(this.chunks[PV], this.chunks[PV + 1], this.chunks[PV + 2]);
          this.versions[PV / 3] !== VV && (this.versions[PV / 3] = VV, XV = !0)
        }
        return XV
      }
      watches(VV, XV, PV) {
        for (let tV = 0; tV < this.chunks.length; tV += 3)
          if (this.chunks[tV] === VV && this.chunks[tV + 1] === XV && this.chunks[tV + 2] === PV) return !0;
        return !1
      }
    }
    var hX = PV(42582);

    function qX(VV, XV, PV, tV, pV) {
      if (!VV.isBlockInLoadedChunk(XV, tV - 6, PV) || !VV.isBlockInLoadedChunk(XV, tV + 6 + pV, PV) || !VV.canModifyBlockAt(XV, tV, PV)) return NaN;
      let fV = tV - 1;
      if (0 !== VV.getBlockId(XV, fV, PV)) {
        for (; fV < tV + 6 && 0 !== VV.getBlockId(XV, fV + 1, PV);) fV++;
        return fV
      }
      for (; fV > tV - 6;)
        if (fV--, 0 !== VV.getBlockId(XV, fV, PV)) return fV;
      return NaN
    }

    function GX(VV, XV, PV, tV, pV) {
      let fV = 0;
      for (let IV = tV + 1; IV <= tV + pV; IV++) 0 !== VV.getBlockId(XV, IV, PV) && fV++;
      return fV
    }

    function JX(VV) {
      const XV = new Map;
      for (const IV of VV) {
        var PV;
        if (Number.isNaN(IV)) return null;
        XV.set(IV, (null !== (PV = XV.get(IV)) && void 0 !== PV ? PV : 0) + 1)
      }
      let tV = NaN,
        pV = 0;
      for (const [IV, SV] of XV)(SV > pV || SV === pV && IV < tV) && (tV = IV, pV = SV);
      let fV = 0;
      for (const IV of VV) fV += Math.abs(IV - tV);
      return fV
    }

    function NX(VV, XV, PV, tV) {
      const {
        eye: pV,
        forward: fV,
        tanHalfFovX: IV,
        tanHalfFovY: SV
      } = VV, [gV, jV] = function(VV) {
        let [XV, PV, tV] = VV;
        const pV = Math.hypot(XV, tV),
          [fV, IV] = [tV / pV, -XV / pV];
        return [
          [fV, 0, IV],
          [PV * IV, tV * fV - XV * IV, -PV * fV]
        ]
      }(fV), [ZV, cV] = [XV * IV, PV * SV], bV = fV[0] + ZV * gV[0] + cV * jV[0], kV = fV[1] + cV * jV[1], LV = fV[2] + ZV * gV[2] + cV * jV[2], TV = (tV - pV[1]) / kV;
      return TV > 0 && TV < 1 / 0 ? [pV[0] + TV * bV, pV[2] + TV * LV] : null
    }
    const RX = "plotsBlueprintPlacementChanged",
      MX = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class AX {
      constructor(VV, XV) {
        this.api = VV, this.localPlayerId = XV, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = VV => {
          var XV, PV, tV, fV;
          const IV = null !== (XV = null === (PV = this.placing) || void 0 === PV ? void 0 : PV.rotation) && void 0 !== XV ? XV : 0,
            {
              size: SV
            } = yV(VV, IV),
            gV = this.api.jU(this.localPlayerId),
            [jV, ZV] = null !== (tV = null !== (fV = function(VV, XV, PV, tV) {
              const [pV, fV, IV] = XV, [SV, gV, jV] = [Math.floor(PV[0]), Math.floor(PV[1]), Math.floor(PV[2])], ZV = 6 + Math.max(pV, IV) / 2, [cV, bV] = [Math.ceil(ZV + pV / 2), Math.ceil(ZV + IV / 2)], [kV, LV] = [SV - cV, jV - bV], [TV, wV] = [2 * cV + 1, 2 * bV + 1], nV = new Float64Array(TV * wV), eV = new Uint16Array(TV * wV);
              for (let lV = 0; lV < TV; lV++)
                for (let XV = 0; XV < wV; XV++) {
                  const PV = qX(VV, kV + lV, LV + XV, gV, fV);
                  nV[lV * wV + XV] = PV, Number.isNaN(PV) || (eV[lV * wV + XV] = GX(VV, kV + lV, LV + XV, PV, fV))
                }
              const sV = Math.hypot(tV[0], tV[2]),
                YV = [];
              let UV = null,
                CV = 1 / 0;
              for (let lV = 0; lV + pV <= TV; lV++)
                for (let VV = 0; VV + IV <= wV; VV++) {
                  const [XV, fV] = [kV + lV, LV + VV], [gV, cV] = [XV + pV / 2 - PV[0], fV + IV / 2 - PV[2]], bV = Math.hypot(gV, cV);
                  if (bV > ZV || SV >= XV - 2 && SV < XV + pV + 2 && jV >= fV - 2 && jV < fV + IV + 2) continue;
                  YV.length = 0;
                  let TV = 0;
                  for (let PV = 0; PV < pV; PV++)
                    for (let XV = 0; XV < IV; XV++) YV.push(nV[(lV + PV) * wV + VV + XV]), TV += eV[(lV + PV) * wV + VV + XV];
                  const EV = JX(YV);
                  if (null === EV) continue;
                  const OV = bV + 3 * (EV + TV) + (1 - (0 === sV ? 1 : (gV * tV[0] + cV * tV[2]) / (bV * sV))) / 2 * 6;
                  OV < CV && (CV = OV, UV = [XV, fV])
                }
              return UV
            }(this.api, SV, gV, this.camera.forward)) && void 0 !== fV ? fV : this.cornerOnTarget(SV)) && void 0 !== tV ? tV : [Math.floor(gV[0]) + 2, Math.floor(gV[2])];
          this.placing = {
            id: VV,
            rotation: IV,
            corner: [jV, this.playerLevel(), ZV],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(pV, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: VV,
            rotation: XV,
            corner: PV
          } = this.placing, pV = tV[(tV.indexOf(XV) + 1) % tV.length], [fV, , IV] = yV(VV, XV).size, [SV, , gV] = yV(VV, pV).size;
          this.moveTo(PV[0] + Math.floor(fV / 2) - Math.floor(SV / 2), PV[2] + Math.floor(IV / 2) - Math.floor(gV / 2), pV)
        }, this.hoverAt = (VV, XV) => {
          this.placing.hover = [VV, XV], this.moveCentreTo(this.camera, VV, XV)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (VV, XV) => {
          const PV = this.placing,
            {
              eye: tV,
              forward: pV,
              tanHalfFovX: fV,
              tanHalfFovY: IV
            } = this.camera,
            SV = {
              eye: [tV[0], tV[1], tV[2]],
              forward: [pV[0], pV[1], pV[2]],
              tanHalfFovX: fV,
              tanHalfFovY: IV
            },
            gV = PV.corner[1],
            jV = NX(SV, VV, XV, gV);
          PV.hover = null, PV.drag = jV && {
            view: SV,
            ground: jV,
            corner: [PV.corner[0], PV.corner[2]],
            level: gV
          }
        }, this.dragTo = (VV, XV) => {
          const PV = this.placing.drag,
            tV = PV && NX(PV.view, VV, XV, PV.level);
          null !== PV && null !== tV && this.moveTo(PV.corner[0] + Math.round(tV[0] - PV.ground[0]), PV.corner[1] + Math.round(tV[1] - PV.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const VV = this.view;
          VV.waiting || (VV.blocked ? this.mZ({
            ...VV,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const VV = this.placing,
            {
              id: XV,
              rotation: PV,
              corner: tV
            } = VV;
          this.api.sendMessageToServer(pV, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: XV,
            plotsCornerX: tV[0],
            plotsCornerY: tV[1],
            plotsCornerZ: tV[2],
            plotsRotation: PV
          }), VV.sent = {
            atMs: performance.now(),
            corner: [...tV],
            rotation: PV,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(pV, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new oX(VV), this.meshes = new hX.n(VV)
      }
      getView() {
        return this.view
      }
      rc() {
        const VV = this.placing;
        null !== VV && (null !== VV.sent && !VV.sent.timedOut && performance.now() - VV.sent.atMs > eX.b ? (VV.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(VV) || this.chunkWatch.changed() || this.view.settled !== yX(VV, this.view.blocked)) && this.update())
      }
      afterRender(VV) {
        ! function(VV, XV) {
          for (let PV = 0; PV < 3; PV++) XV.eye[PV] = VV.cameraPosition[PV], XV.forward[PV] = VV.cameraDirection[PV];
          XV.tanHalfFovX = VV.tanHalfFovX, XV.tanHalfFovY = VV.tanHalfFovY
        }(VV, this.camera);
        const XV = this.placing;
        null !== XV && null !== XV.hover && this.moveCentreTo(this.camera, XV.hover[0], XV.hover[1])
      }
      Oc(VV) {
        const XV = this.placing;
        if (null === XV || null === XV.sent || "active" !== VV[0]) return;
        const {
          sent: PV
        } = XV, [, tV, pV, fV, IV, SV, gV] = VV;
        pV && tV === XV.id && gV === PV.rotation && fV === PV.corner[0] && IV === PV.corner[1] && SV === PV.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(VV) {
        let [XV, , PV] = VV;
        const tV = this.api.getTargetedBlock();
        if (null === tV) return null;
        const [pV, , fV] = tV.position;
        return [pV - Math.floor(XV / 2), fV - Math.floor(PV / 2)]
      }
      playerLevel() {
        var VV;
        const [XV, PV, tV] = this.api.jU(this.localPlayerId);
        if (null !== (VV = this.api.getLocalPlayerMovement()) && void 0 !== VV && VV.onGround) return Math.ceil(PV - .01);
        const [pV, fV, IV] = [Math.floor(XV), Math.floor(PV), Math.floor(tV)];
        for (let SV = fV; SV >= fV - 2; SV--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(pV, SV, IV))) return SV + 1;
        return fV
      }
      followPlayerLevel(VV) {
        if (xX(VV)) return !1;
        const XV = this.playerLevel();
        return XV !== VV.corner[1] && (VV.corner[1] = XV, !0)
      }
      moveCentreTo(VV, XV, PV) {
        const tV = this.placing,
          pV = NX(VV, XV, PV, tV.corner[1]);
        if (null !== pV) {
          const [VV, , XV] = yV(tV.id, tV.rotation).size;
          this.moveTo(Math.round(pV[0] - VV / 2), Math.round(pV[1] - XV / 2))
        }
      }
      moveTo(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const tV = this.placing;
        if (xX(tV)) return;
        const [pV, fV, IV] = tV.corner;
        if (this.centreOnPlot(pV, IV) && !this.centreOnPlot(VV, XV, PV))
          if (this.centreOnPlot(VV, IV, PV)) XV = IV;
          else {
            if (!this.centreOnPlot(pV, XV, PV)) return;
            VV = pV
          } VV === pV && XV === IV && PV === tV.rotation || (tV.rotation = PV, tV.corner = [VV, fV, XV], tV.moved = !0, tV.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: tV,
          corner: pV
        } = this.placing, [fV, , IV] = yV(tV, PV).size;
        return this.api.canModifyBlockAt(VV + Math.floor(fV / 2), pV[1], XV + Math.floor(IV / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.mZ(null)
      }
      update() {
        const {
          id: VV,
          rotation: XV,
          corner: PV,
          refusals: tV
        } = this.placing, pV = new hX.m, fV = [];
        let IV = !1,
          SV = 0;
        for (const {
            offset: cV,
            block: bV
          }
          of yV(VV, XV).cells) {
          const [VV, XV, tV] = [PV[0] + cV[0], PV[1] + cV[1], PV[2] + cV[2]];
          fV.push(VV, XV, tV);
          const gV = !this.api.canModifyBlockAt(VV, XV, tV),
            jV = this.api.getBlockId(VV, XV, tV),
            ZV = !uX(jV) && !zX(this.api.blockNameToBlockId(bV), jV);
          IV ||= gV, SV += ZV ? 1 : 0, gV || ZV ? pV.add(VV, XV, tV, hX.g, hX.c) : pV.add(VV, XV, tV, DX(bV), MX, (0, BX.c)(bV))
        }
        this.chunkWatch.watch(fV), this.meshes.show(pV.toArray());
        const gV = this.view,
          jV = xX(this.placing),
          ZV = yX(this.placing, IV);
        (null === gV || void 0 === gV ? void 0 : gV.id) === VV && gV.blocked === IV && gV.toClear === SV && gV.waiting === jV && gV.refusals === tV && gV.settled === ZV || this.mZ({
          id: VV,
          blocked: IV,
          toClear: SV,
          waiting: jV,
          refusals: tV,
          settled: ZV
        })
      }
      mZ(VV) {
        this.view = VV, lV.j.mZ(RX, VV, !0)
      }
    }

    function yX(VV, XV) {
      let {
        moved: PV,
        stillSinceMs: tV
      } = VV;
      return !XV && performance.now() - tV >= (PV ? 1500 : 6e3)
    }

    function xX(VV) {
      let {
        sent: XV
      } = VV;
      return null !== XV && !XV.timedOut
    }
    var HX = PV(5858);
    class mX {
      constructor(VV) {
        this.placement = VV, this.press = null
      }
      down(VV) {
        if (null !== this.press) return !1;
        const {
          id: XV,
          mouse: PV,
          x: tV,
          y: pV,
          atMs: fV
        } = VV;
        return this.press = {
          id: XV,
          mouse: PV,
          x: tV,
          y: pV,
          atMs: fV,
          moved: !1
        }, PV || this.placement.beginDrag(VV.ndcX, VV.ndcY), !0
      }
      move(VV) {
        const XV = this.press;
        null !== XV && XV.id === VV.id && (XV.moved ||= Math.hypot(VV.x - XV.x, VV.y - XV.y) > 8), VV.mouse ? this.placement.hoverAt(VV.ndcX, VV.ndcY) : (null === XV || void 0 === XV ? void 0 : XV.id) === VV.id && this.placement.dragTo(VV.ndcX, VV.ndcY)
      }
      up(VV) {
        const XV = this.press;
        (null === XV || void 0 === XV ? void 0 : XV.id) === VV.id && (this.move(VV), this.end(), !XV.moved && (XV.mouse || VV.atMs - XV.atMs <= 250) && this.placement.tap())
      }
      cancel(VV) {
        var XV;
        (null === (XV = this.press) || void 0 === XV ? void 0 : XV.id) === VV && this.end()
      }
      leave(VV) {
        let {
          id: XV,
          mouse: PV
        } = VV;
        PV && this.placement.endHover(), this.cancel(XV)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const VP = "PlotsPlacementLayer";

    function XP(VV) {
      let {
        placement: XV
      } = VV;
      return null === (0, gV.j)(RX, XV.getView()) ? null : (0, uV.jsx)(PP, {
        placement: XV
      })
    }

    function PP(VV) {
      let {
        placement: XV
      } = VV;
      (0, HX.b)(!0, !0, VP);
      const PV = (0, fV.useMemo)((() => new mX(XV)), [XV]);
      return (0, uV.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: VV => {
          "mouse" === VV.pointerType && 0 !== VV.button || !PV.down(tP(VV)) || VV.currentTarget.setPointerCapture(VV.pointerId)
        },
        onPointerMove: VV => {
          PV.move(tP(VV))
        },
        onPointerUp: VV => {
          PV.up(tP(VV))
        },
        onPointerCancel: VV => {
          PV.cancel(VV.pointerId)
        },
        onLostPointerCapture: VV => {
          PV.cancel(VV.pointerId)
        },
        onPointerLeave: VV => {
          PV.leave(tP(VV))
        },
        "aria-hidden": !0
      })
    }

    function tP(VV) {
      const {
        left: XV,
        top: PV,
        width: tV,
        height: pV
      } = VV.currentTarget.getBoundingClientRect();
      return {
        id: VV.pointerId,
        mouse: "mouse" === VV.pointerType,
        x: VV.clientX,
        y: VV.clientY,
        ndcX: (VV.clientX - XV) / tV * 2 - 1,
        ndcY: 1 - (VV.clientY - PV) / pV * 2,
        atMs: VV.timeStamp
      }
    }

    function pP() {
      return (0, wX.o)().some((VV => VV !== wX.c && VV !== VP))
    }
    const fP = 2500;

    function IP(VV) {
      let {
        hud: XV,
        guide: PV,
        tracker: tV,
        placement: pV,
        children: IV
      } = VV;
      const {
        t: cV
      } = (0, ZV.F)(), {
        isTouchScreen: bV
      } = (0, SV.k)(["isTouchScreen"]), kV = (0, gV.j)(PX, XV.getGuide()), LV = (0, gV.j)(XX, XV.getPlot()), TV = (0, gV.j)(xV, tV.get()), wV = function(VV) {
        const {
          openInGameMenuName: XV,
          openEverythingMenuName: PV,
          loadingOverlayVisible: tV
        } = (0, SV.k)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), pV = (0, nX.c)(), [IV, jV] = (0, fV.useState)(pP);
        (0, fV.useEffect)((() => {
          const VV = () => {
            jV(pP())
          };
          VV();
          const XV = (0, wX.l)(VV),
            PV = (0, wX.j)(VV);
          return () => {
            XV(), PV()
          }
        }), []);
        const ZV = (0, gV.j)(RX, VV.getView()),
          cV = "clientGame" === XV;
        return {
          hudHidden: pV || tV,
          journalOpen: cV,
          covered: IV || null !== PV || null !== XV && !cV,
          placing: null === ZV ? null : ZV.settled ? "placeBuild" : "placeSpot"
        }
      }(pV), nV = function(VV, XV, PV) {
        return "none" === VV[0] || PV.hudHidden || PV.journalOpen || PV.covered ? null : null !== PV.placing ? PV.placing : null !== XV ? "build" : "choose" === VV[1] ? "openJournal" : null
      }(kV, null === TV ? null : TV.id, wV), eV = function() {
        const [VV, XV] = (0, fV.useState)(null), [PV, tV] = (0, fV.useState)(!1);
        return (0, gV.f)(tX, (() => {
          XV(performance.now())
        })), (0, fV.useEffect)((() => {
          if (null === VV) return;
          const XV = window.setTimeout((() => {
              tV(!0)
            }), fP),
            PV = window.setTimeout((() => {
              tV(!1)
            }), 7500);
          return () => {
            window.clearTimeout(XV), window.clearTimeout(PV)
          }
        }), [VV]), PV
      }() && !wV.hudHidden && !wV.covered && !wV.journalOpen && null === wV.placing, [sV, YV] = (0, fV.useState)(!1);
      (0, fV.useEffect)((() => {
        wV.journalOpen && YV(!0)
      }), [wV.journalOpen]);
      const [UV, lV] = (0, fV.useState)(null), [EV, OV] = (0, fV.useState)(null), [FV, KV] = (0, fV.useState)(null), rV = (0, fV.useMemo)((() => ({
        hint: nV,
        journalRef: lV,
        placementCardRef: OV,
        buildRef: KV
      })), [nV]), WV = "plot" === LV[0] && "own" === LV[5], dV = bV && !sV && WV ? {
        onSkip: PV.skip
      } : null;
      return (0, uV.jsxs)(CV.Provider, {
        value: rV,
        children: [IV, "openJournal" === nV && null !== UV && (0, uV.jsx)(ZX, {
          target: UV,
          placement: "left",
          spotlight: dV,
          children: bV ? cV("plotsGame:guideOpenJournal") : cV("plotsGame:guideOpenJournalKeys", {
            key: (0, jV.o)(vV)
          })
        }), "placeSpot" === nV && null !== EV && (0, uV.jsxs)(uV.Fragment, {
          children: [bV && (0, uV.jsx)(TX, {}), (0, uV.jsx)(ZX, {
            target: EV,
            placement: "top",
            children: cV(bV ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === nV && null !== FV && null !== EV && (0, uV.jsx)(ZX, {
          target: bV ? FV : EV,
          placement: "top",
          children: cV(bV ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === nV && null !== TV && (0, uV.jsx)(kX, {
          progress: TV,
          guide: PV
        }), eV && null !== UV && (0, uV.jsx)(ZX, {
          target: UV,
          placement: "left",
          children: cV("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var SP = PV(41440),
      gP = PV(41444);
    class jP {
      constructor(VV, XV, PV) {
        this.api = VV, this.localPlayerId = XV, this.nextCell = PV, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = VV => {
          this.hand = VV
        }
      }
      afterRender(VV) {
        const XV = this.hand;
        if (null === XV) return;
        const PV = this.nextCell.get();
        if (null === PV) return void(0, SP.f)(XV, !0);
        const tV = (0, gP.d)(XV, VV, this.api.getPositionView(this.localPlayerId), PV, 1, 40);
        null !== tV && (0, SP.e)(XV, Math.round(100 * tV.x) / 100, Math.round(100 * tV.y) / 100)
      }
    }
    var ZP = PV(1736),
      cP = PV(5843),
      bP = PV(888);
    const kP = {
        farm_hut: PV.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: PV.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: PV.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: PV.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: PV.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: PV.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: PV.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: PV.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: PV.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: PV.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: PV.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: PV.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      LP = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      TP = ["market_stand", "rusticHome_tent", "farm_hut"].map((VV => ({
        id: VV,
        blocks: yV(VV, 0).cells.length
      }))).sort(((VV, XV) => VV.blocks - XV.blocks)).map(((VV, XV) => ({
        ...VV,
        effortKey: LP[XV]
      })));

    function wP(VV) {
      let {
        onBuild: XV
      } = VV;
      const {
        t: PV
      } = (0, ZV.F)();
      return (0, uV.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, uV.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, uV.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: PV("plotsGame:guidePickTitle")
          }), (0, uV.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, uV.jsx)("img", {
              src: IX,
              alt: "",
              draggable: !1
            }), PV("plotsGame:guidePickNote")]
          }), (0, uV.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: TP.map((VV => {
              let {
                id: tV,
                blocks: pV,
                effortKey: fV
              } = VV;
              return (0, uV.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, uV.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    XV(tV)
                  },
                  children: (0, uV.jsx)("img", {
                    src: kP[tV],
                    alt: "",
                    draggable: !1
                  })
                }), (0, uV.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, uV.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, uV.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: PV(KV(tV).displayName.translationKey)
                    }), (0, uV.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: PV(fV)
                    }), (0, uV.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: PV("plotsGame:journalBlocks", {
                        blocks: String(pV)
                      })
                    })]
                  }), (0, uV.jsx)(ZP.k, {
                    onClick: () => {
                      XV(tV)
                    },
                    children: PV("plotsGame:placementBuild")
                  })]
                })]
              }, tV)
            }))
          })]
        })
      })
    }

    function nP(VV) {
      let {
        direction: XV,
        disabled: PV,
        onTurn: tV
      } = VV;
      const {
        t: pV
      } = (0, ZV.F)();
      return (0, uV.jsx)("div", {
        className: bV()("PlotsJournalArrow", XV),
        children: (0, uV.jsx)(ZP.d, {
          disabled: PV,
          ariaLabel: pV("Forward" === XV ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            tV(XV)
          },
          children: (0, uV.jsx)(wV.e, {
            name: "angle-up"
          })
        })
      })
    }
    var eP = PV(10675);
    const sP = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function YP(VV) {
      let {
        page: XV,
        building: PV,
        onBuild: tV,
        onPutAway: pV
      } = VV;
      const {
        t: fV
      } = (0, ZV.F)(), {
        displayName: IV,
        tier: SV
      } = KV(XV.id), gV = yV(XV.id, 0).cells.length, jV = "locked" === XV.state, cV = PV ? ZP.d : ZP.k;
      return (0, uV.jsxs)("article", {
        className: bV()("PlotsJournalPage", {
          Locked: jV
        }),
        children: [(0, uV.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: fV(IV.translationKey)
        }), (0, uV.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [fV(sP[SV]), " \xb7 ", fV("plotsGame:journalBlocks", {
            blocks: String(gV)
          })]
        }), (0, uV.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [FV.map((VV => (0, uV.jsx)("img", {
            className: bV()({
              Shown: VV === XV.id
            }),
            src: kP[VV],
            alt: "",
            draggable: !1
          }, VV))), "completed" === XV.state && (0, uV.jsx)("span", {
            className: "PlotsJournalStamp",
            children: fV("plotsGame:journalBuilt")
          }), jV && (0, uV.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, uV.jsx)(wV.e, {
              name: "lock"
            })
          })]
        }), null !== XV.note && (0, uV.jsx)("p", {
          className: "PlotsJournalNote",
          children: fV(XV.note)
        }), (0, uV.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === XV.state && (0, uV.jsx)("p", {
            className: "PlotsJournalHint",
            children: fV("plotsGame:journalLocked", {
              name: fV(KV(XV.unlockedBy).displayName.translationKey)
            })
          }), XV.active && (0, uV.jsxs)(uV.Fragment, {
            children: [(0, uV.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: fV("plotsGame:journalBuilding")
            }), (0, uV.jsx)(ZP.e, {
              onClick: pV,
              children: fV("plotsGame:journalPutAway")
            })]
          }), !jV && !XV.active && (0, uV.jsx)(cV, {
            onClick: () => {
              tV(XV.id)
            },
            children: fV("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function UP(VV) {
      let {
        className: XV,
        page: PV,
        hidden: tV,
        building: pV,
        journal: IV
      } = VV;
      const SV = (0, fV.useRef)(null);
      return (0, eP.d)(SV, tV), (0, uV.jsxs)("div", {
        ref: SV,
        className: bV()("PlotsJournalSide", XV),
        children: [void 0 !== PV && (0, uV.jsx)(YP, {
          page: PV,
          building: pV,
          onBuild: IV.build,
          onPutAway: IV.putAway
        }), void 0 === PV && (0, uV.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var CP = PV(2263);

    function lP(VV) {
      return Math.cos((0, CP.k)(VV))
    }

    function EP(VV) {
      return (0, CP.G)(Math.acos(EX.e.clamp(VV, -1, 1)))
    }

    function OP(VV, XV, PV, tV, pV) {
      const fV = Math.abs(XV - VV),
        IV = (0, CP.G)(pV / (PV * Math.abs(Math.sin((0, CP.k)(VV))))),
        SV = 450 * Math.min(1, fV / tV),
        gV = IV > 0 ? 3 * fV / IV : 1 / 0;
      return Math.round(Math.max(120, Math.min(SV, gV)))
    }
    class FP {
      constructor() {
        this.samples = []
      }
      add(VV, XV) {
        for (this.samples.push({
            x: VV,
            at: XV
          }); XV - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const VV = this.samples[0],
          XV = this.samples[this.samples.length - 1];
        return XV.at > VV.at ? (XV.x - VV.x) / (XV.at - VV.at) : 0
      }
    }
    var KP = PV(4910);

    function rP(VV) {
      return EP(new DOMMatrixReadOnly(getComputedStyle(VV).transform).m11)
    }

    function WP(VV, XV) {
      VV.style.transform = `rotateY(${-XV}deg)`, VV.classList.add("Turning")
    }

    function dP(VV, XV, PV) {
      const [tV, pV] = (0, fV.useState)(PV), IV = (0, fV.useRef)(null), SV = (0, fV.useRef)(null), gV = (0, fV.useRef)({
        Forward: null,
        Back: null
      }), jV = XV ? 2 : 1, ZV = XV ? 180 : 90, cV = tV - tV % jV, bV = cV > 0, kV = cV + jV < VV, LV = (0, fV.useCallback)((() => {
        const VV = SV.current;
        return null === VV ? cV : (SV.current = null, VV.animation.cancel(), (XV = gV.current[VV.direction]).style.transform = "", XV.classList.remove("Turning"), null === VV.next ? cV : (pV(VV.next), VV.next));
        var XV
      }), [cV]), TV = (0, fV.useCallback)(((VV, XV, PV, tV) => {
        const pV = gV.current[VV],
          fV = rP(pV),
          IV = XV === ("Forward" === VV) ? ZV : 0;
        WP(pV, IV);
        const cV = pV.animate([{
          transform: `rotateY(${-fV}deg)`
        }, {
          transform: `rotateY(${-IV}deg)`
        }], {
          duration: (0, KP.b)() ? 0 : OP(fV, IV, pV.offsetWidth, ZV, IV > fV ? -PV : PV),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        SV.current = {
          direction: VV,
          animation: cV,
          next: XV ? tV + ("Forward" === VV ? jV : -jV) : null
        }, cV.onfinish = () => {
          var VV;
          (null === (VV = SV.current) || void 0 === VV ? void 0 : VV.animation) === cV && LV()
        }
      }), [jV, ZV, LV]), wV = (0, fV.useCallback)((XV => {
        if (null !== IV.current) return;
        const PV = LV();
        ("Forward" === XV ? PV + jV < VV : PV > 0) && TV(XV, !0, 0, PV)
      }), [LV, TV, jV, VV]);
      (0, fV.useEffect)((() => () => {
        var VV;
        null === (VV = SV.current) || void 0 === VV || VV.animation.cancel()
      }), []), (0, fV.useEffect)((() => {
        const VV = VV => {
          var XV;
          VV.pointerId !== (null === (XV = IV.current) || void 0 === XV ? void 0 : XV.pointerId) || IV.current.following || (IV.current = null)
        };
        return window.addEventListener("pointerup", VV), () => {
          window.removeEventListener("pointerup", VV)
        }
      }), []);
      const nV = (VV, XV, PV) => {
          const tV = function(VV, XV, PV, tV) {
            return (VV < 0 ? PV : tV) ? EX.e.clampAbs(VV, XV) : Math.sign(VV) * XV * (1 - 1 / (.55 * Math.abs(VV) / XV + 1))
          }(VV.base + PV, jV * VV.width, kV, bV);
          return "Forward" === XV ? Math.min(tV, 0) : Math.max(tV, 0)
        },
        eV = (VV, XV) => {
          const PV = IV.current;
          if (IV.current = null, null === PV.direction) return;
          PV.speed.add(VV, XV);
          const tV = PV.speed.get(),
            pV = nV(PV, PV.direction, VV - PV.x);
          TV(PV.direction, null !== function(VV, XV, PV, tV, pV) {
            if (Math.abs(XV) >= .3 ? Math.sign(XV) !== Math.sign(VV) : Math.abs(VV) < .5 * PV) return null;
            const fV = VV < 0 ? "Forward" : "Back";
            return ("Forward" === fV ? tV : pV) ? fV : null
          }(pV, tV, jV * PV.width, kV, bV), tV, cV)
        },
        sV = {
          onPointerDown: VV => {
            var XV;
            if (!VV.isPrimary || 0 !== VV.button || null !== SV.current && null !== VV.target.closest("button")) return;
            const PV = new FP;
            PV.add(VV.clientX, VV.timeStamp);
            const tV = gV.current.Forward.offsetWidth,
              pV = SV.current;
            SV.current = null;
            let fV = 0;
            if (null !== pV) {
              const XV = gV.current[pV.direction],
                PV = rP(XV);
              pV.animation.cancel(), WP(XV, PV), fV = function(VV, XV, PV, tV) {
                return (VV < 0 ? PV : tV) ? VV : Math.sign(VV) * XV * (1 / (1 - Math.min(Math.abs(VV) / XV, .99)) - 1) / .55
              }(function(VV, XV, PV, tV) {
                return PV * (lP(XV) - lP("Forward" === VV ? 0 : tV))
              }(pV.direction, PV, tV, ZV), jV * tV, kV, bV), VV.currentTarget.setPointerCapture(VV.pointerId)
            }
            IV.current = {
              pointerId: VV.pointerId,
              x: VV.clientX,
              y: VV.clientY,
              base: fV,
              width: tV,
              following: null !== pV,
              direction: null !== (XV = null === pV || void 0 === pV ? void 0 : pV.direction) && void 0 !== XV ? XV : null,
              speed: PV
            }
          },
          onPointerMove: VV => {
            const XV = IV.current;
            if (null === XV || VV.pointerId !== XV.pointerId) return;
            if (0 === VV.buttons) return void eV(VV.clientX, VV.timeStamp);
            const PV = VV.clientX - XV.x;
            !XV.following && function(VV, XV) {
              return Math.abs(VV) > 8 && Math.abs(VV) > Math.abs(XV)
            }(PV, VV.clientY - XV.y) && (XV.following = !0, XV.direction = PV < 0 ? "Forward" : "Back", VV.currentTarget.setPointerCapture(VV.pointerId)), null !== XV.direction && (XV.speed.add(VV.clientX, VV.timeStamp), WP(gV.current[XV.direction], function(VV, XV, PV, tV) {
              const pV = PV * lP("Forward" === VV ? 0 : tV) + XV;
              return EX.e.clamp(EP(pV / PV), 0, tV)
            }(XV.direction, nV(XV, XV.direction, PV), XV.width, ZV)))
          },
          onPointerUp: VV => {
            var XV;
            VV.pointerId === (null === (XV = IV.current) || void 0 === XV ? void 0 : XV.pointerId) && eV(VV.clientX, VV.timeStamp)
          },
          onPointerCancel: VV => {
            const XV = IV.current;
            VV.pointerId === (null === XV || void 0 === XV ? void 0 : XV.pointerId) && (IV.current = null, null !== XV.direction && TV(XV.direction, !1, 0, cV))
          }
        };
      return {
        first: cV,
        step: jV,
        canGoBack: bV,
        canGoForward: kV,
        turnPage: wV,
        leaves: gV,
        pagesHandlers: sV
      }
    }

    function aP(VV, XV) {
      return VV > XV && VV >= 600
    }

    function iP(VV) {
      let {
        journal: XV,
        hud: PV,
        guide: tV
      } = VV;
      const {
        t: pV
      } = (0, ZV.F)(), SV = (0, gV.j)(iV, XV.getPages()), jV = (0, gV.j)(PX, PV.getGuide()), cV = SV.find((VV => VV.active)), kV = (LV = jV, TV = void 0 === cV ? null : cV.id, "active" === LV[0] && null === TV);
      var LV, TV;
      const wV = (0, bP.l)(aP),
        {
          first: nV,
          step: eV,
          canGoBack: UV,
          canGoForward: CV,
          turnPage: lV,
          leaves: EV,
          pagesHandlers: OV
        } = dP(SV.length, wV, (() => function(VV) {
          const XV = VV.findIndex((VV => VV.active));
          return -1 !== XV ? XV : Math.max(0, VV.findIndex((VV => "open" === VV.state)))
        }(SV)));
      (0, fV.useEffect)((() => {
        XV.onOpened()
      }), [XV]), (0, sV.d)((VV => !kV && ("ArrowLeft" === VV.code || "ArrowRight" === VV.code) && !(0, YV.isTypingInInput)()), (VV => {
        VV.stopPropagation(), lV("ArrowLeft" === VV.code ? "Back" : "Forward")
      }));
      const FV = void 0 !== cV,
        KV = (VV, PV, tV) => (0, uV.jsx)(UP, {
          className: VV,
          page: PV >= 0 && PV < SV.length ? SV[PV] : void 0,
          hidden: tV,
          building: FV,
          journal: XV
        });
      return (0, uV.jsx)(cP.c, {
        close: IV.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, uV.jsxs)("section", {
          className: bV()("PlotsJournal", {
            Spread: wV
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": pV("plotsGame:journalTitle"),
          children: [(0, uV.jsx)(ZP.g, {
            className: "PlotsJournalClose",
            onClick: IV.o
          }), "active" === jV[0] && (0, uV.jsx)(jX, {
            className: "PlotsJournalGuideSkip",
            onSkip: tV.skip
          }), kV && (0, uV.jsx)(wP, {
            onBuild: XV.build
          }), !kV && (0, uV.jsx)(nP, {
            direction: "Back",
            disabled: !UV,
            onTurn: lV
          }), (0, uV.jsx)("div", {
            hidden: kV,
            className: "PlotsJournalBookPages",
            ...OV,
            children: (0, uV.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [wV && KV("Left", nV - 2, !0), KV("Right", nV + 2 * eV - 1, !0), (0, uV.jsxs)("div", {
                ref: VV => {
                  EV.current.Back = VV
                },
                className: "PlotsJournalLeaf Back",
                children: [KV("Recto", nV - 1, !0), wV && KV("Verso", nV, !1)]
              }), (0, uV.jsxs)("div", {
                ref: VV => {
                  EV.current.Forward = VV
                },
                className: "PlotsJournalLeaf Forward",
                children: [KV("Recto", nV + eV - 1, !1), wV && KV("Verso", nV + eV, !0)]
              })]
            })
          }), !kV && (0, uV.jsx)(nP, {
            direction: "Forward",
            disabled: !CV,
            onTurn: lV
          })]
        })
      })
    }

    function zP(VV, XV, PV, tV, pV) {
      const fV = Math.hypot(...XV.dir);
      if (!Number.isFinite(fV) || 0 === fV) return -1;
      const {
        from: IV,
        reach: SV,
        solid: gV
      } = XV, jV = [XV.dir[0] / fV, XV.dir[1] / fV, XV.dir[2] / fV], ZV = null === gV ? SV : Math.min(SV, function(VV, XV, PV) {
        const tV = uP(VV, XV, PV);
        if (tV !== 1 / 0) return tV;
        return (PV[0] + .5 - VV[0]) * XV[0] + (PV[1] + .5 - VV[1]) * XV[1] + (PV[2] + .5 - VV[2]) * XV[2]
      }(IV, jV, gV) + .75);
      let cV = -1,
        bV = 1 / 0,
        kV = 1 / 0;
      for (let LV = 0; LV < VV.length; LV += 4) {
        const XV = [VV[LV], VV[LV + 1], VV[LV + 2]],
          fV = pV(LV) ? SV : ZV;
        let gV = -1,
          TV = uP(IV, jV, XV);
        if (TV > fV) {
          const VV = [XV[0] + .5 - IV[0], XV[1] + .5 - IV[1], XV[2] + .5 - IV[2]];
          if (TV = VV[0] * jV[0] + VV[1] * jV[1] + VV[2] * jV[2], TV <= 0 || TV > fV) continue;
          if (gV = Math.hypot(VV[0] - TV * jV[0], VV[1] - TV * jV[1], VV[2] - TV * jV[2]), gV > .7 || !tV(LV)) continue
        }(gV < bV || gV === bV && TV < kV) && PV(LV) && (cV = LV, bV = gV, kV = TV)
      }
      return cV
    }

    function uP(VV, XV, PV) {
      let tV = 0,
        pV = 1 / 0;
      for (let fV = 0; fV < 3; fV++) {
        const IV = PV[fV] - VV[fV];
        if (0 === XV[fV]) {
          if (IV > 0 || IV + 1 < 0) return 1 / 0;
          continue
        }
        const SV = IV / XV[fV],
          gV = (IV + 1) / XV[fV];
        tV = Math.max(tV, Math.min(SV, gV)), pV = Math.min(pV, Math.max(SV, gV))
      }
      return tV <= pV ? tV : 1 / 0
    }
    var vP = PV(39797),
      DP = PV(40949),
      BP = PV(41461);
    const QP = [1, 1, 1];
    class oP {
      constructor(VV) {
        this.api = VV, this.meshes = null, this.shown = null
      }
      show(VV) {
        if (!(0, vP.e)(VV, this.shown))
          if (this.shown = null === VV ? null : [VV[0], VV[1], VV[2]], null !== this.meshes)
            for (const XV of this.meshes) this.api.setGameMesh(XV, null === VV ? {
              visible: !1
            } : {
              anchor: VV,
              visible: !0
            });
          else if (null !== VV) {
          const XV = [DP.e, DP.e, DP.e, 0, 0, 0];
          this.meshes = [this.build([XV], DP.i, VV), this.build((0, DP.c)(), DP.m, VV)]
        }
      }
      dispose() {
        for (const XV of null !== (VV = this.meshes) && void 0 !== VV ? VV : []) {
          var VV;
          this.api.disposeGameMesh(XV)
        }
        this.meshes = null, this.shown = null
      }
      build(VV, XV, PV) {
        const tV = [],
          pV = [];
        for (const [fV, IV, SV, gV, jV, ZV] of VV)(0, BP.g)(tV, pV, [gV + .5, jV + .5, ZV + .5], [fV, IV, SV]);
        return this.api.createGameMesh({
          positions: tV,
          indices: pV
        }, {
          rgb: QP,
          alpha: XV,
          onTop: !0
        }, PV)
      }
    }

    function hP(VV, XV) {
      const PV = QX.e.kn / 2;
      return VV[0] < XV[0] + PV && VV[0] + 1 > XV[0] - PV && VV[1] < XV[1] + QX.e.Ln && VV[1] + 1 > XV[1] && VV[2] < XV[2] + PV && VV[2] + 1 > XV[2] - PV
    }

    function qP(VV, XV) {
      return VV.getClientOption(XV, "blockReach") + 1
    }
    class GP {
      constructor(VV, XV, PV) {
        this.api = VV, this.localPlayerId = XV, this.foreseen = PV, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(VV) {
        this.cells = VV
      }
      playerMoved() {
        return JP(this.api.getPositionView(this.localPlayerId)).some(((VV, XV) => VV !== this.playerCells[XV]))
      }
      sk(VV) {
        const XV = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...JP(XV)), this.next = this.pickFrom(null === VV ? [XV[0], XV[1] + 1, XV[2]] : (0, vP.d)(VV), (() => !1)), this.next
      }
      pickFrom(VV, XV) {
        const PV = this.api.getPositionView(this.localPlayerId),
          tV = [PV[0], PV[1] + QX.e.Ln * QX.e.playerEyeToHeightRatio, PV[2]],
          pV = qP(this.api, this.localPlayerId),
          {
            cells: fV
          } = this,
          IV = VV => [fV[VV], fV[VV + 1], fV[VV + 2]],
          SV = function(VV, XV, PV, tV, pV, fV) {
            let IV = -1,
              SV = -1,
              gV = 1 / 0;
            for (let jV = 0; jV < VV.length; jV += XV) {
              const XV = (fV(jV) ? 2 : 0) + (tV(jV) ? 1 : 0);
              if (XV < SV || pV(jV)) continue;
              const ZV = (VV[jV] + .5 - PV[0]) ** 2 + (VV[jV + 1] + .5 - PV[1]) ** 2 + (VV[jV + 2] + .5 - PV[2]) ** 2;
              (XV > SV || ZV < gV) && (IV = jV, SV = XV, gV = ZV)
            }
            return IV
          }(fV, 4, VV, (VV => 1 === fV[VV + 3]), (VV => {
            const tV = IV(VV);
            return hP(tV, PV) || this.foreseen.has(tV.join()) || XV(tV)
          }), (VV => function(VV, XV, PV) {
            return (XV[0] + .5 - VV[0]) ** 2 + (XV[1] + .5 - VV[1]) ** 2 + (XV[2] + .5 - VV[2]) ** 2 <= PV ** 2
          }(tV, IV(VV), pV)));
        return -1 === SV ? null : IV(SV)
      }
    }

    function JP(VV) {
      let [XV, PV, tV] = VV;
      const pV = QX.e.kn / 2;
      return [Math.floor(XV), Math.floor(PV), Math.floor(tV), Math.floor(XV - pV), Math.floor(XV + pV), Math.floor(PV + QX.e.Ln), Math.floor(tV - pV), Math.floor(tV + pV)]
    }
    class NP {
      constructor(VV, XV, PV) {
        this.api = VV, this.localPlayerId = XV, this.pickNext = PV, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(VV) {
        const [XV, , PV] = VV.cameraDirection, tV = Math.hypot(XV, PV);
        tV > .001 && (this.heading = [XV / tV, PV / tV])
      }
      tapped(VV, XV, PV) {
        const tV = qP(this.api, this.localPlayerId),
          {
            origin: pV,
            direction: fV
          } = this.api.getActionRay(),
          IV = [...pV],
          SV = [
            [IV, [IV[0] + fV[0] * tV, IV[1] + fV[1] * tV, IV[2] + fV[2] * tV]]
          ];
        null !== VV && SV.push([IV, (0, vP.d)(VV)]), this.tap = {
          lines: SV,
          next: XV,
          ms: PV
        }
      }
      filled(VV, XV) {
        this.tap = null, this.turnFrom(VV, XV), this.retry(XV)
      }
      arrived(VV, XV) {
        const {
          tap: PV
        } = this;
        if (null === PV || XV - PV.ms > 1500) return null;
        const tV = (0, vP.d)(VV);
        return (0, vP.e)(PV.next, VV) || PV.lines.some((VV => {
          let [XV, PV] = VV;
          return function(VV, XV, PV) {
            const tV = [PV[0] - XV[0], PV[1] - XV[1], PV[2] - XV[2]],
              pV = [VV[0] - XV[0], VV[1] - XV[1], VV[2] - XV[2]],
              fV = tV[0] ** 2 + tV[1] ** 2 + tV[2] ** 2,
              IV = 0 === fV ? 0 : Math.min(1, Math.max(0, (pV[0] * tV[0] + pV[1] * tV[1] + pV[2] * tV[2]) / fV));
            return Math.hypot(pV[0] - tV[0] * IV, pV[1] - tV[1] * IV, pV[2] - tV[2] * IV)
          }(tV, XV, PV) <= .9
        })) ? (this.tap = null, this.turnFrom(VV, XV), PV.ms) : null
      }
      turnFrom(VV, XV) {
        this.pending = {
          from: VV,
          ms: XV,
          turnMs: Math.max(50, Math.min(250, XV - this.lastFillMs))
        }, this.lastFillMs = XV
      }
      retry(VV) {
        const {
          pending: XV
        } = this;
        if (null === XV) return;
        if (VV - XV.ms > 1500) return void(this.pending = null);
        const PV = this.pickNext((0, vP.d)(XV.from), (VV => (0, vP.e)(VV, XV.from)));
        if (null === PV) return;
        this.pending = null;
        const {
          turning: tV
        } = this;
        if (null !== tV && VV < tV.endMs && (0, vP.e)(tV.to, PV)) return;
        const pV = this.api.getActionRay().origin,
          fV = [PV[0] + .5 - pV[0], PV[1] + .5 - pV[1], PV[2] + .5 - pV[2]],
          IV = Math.hypot(fV[0], fV[2]);
        if (IV < .3) {
          const VV = Math.max(IV, .001);
          fV[0] = this.heading[0] * VV, fV[2] = this.heading[1] * VV
        }
        this.api.turnCamera(fV, XV.turnMs), this.turning = {
          to: PV,
          endMs: VV + XV.turnMs
        }
      }
    }
    class RP {
      constructor(VV, XV, PV, tV) {
        this.api = VV, this.localPlayerId = XV, this.juice = PV, this.tracker = tV, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new oX(VV), this.meshes = new hX.n(VV), this.outline = new oP(VV), this.nextCell = new GP(VV, XV, this.foreseen), this.turn = new NP(VV, XV, ((VV, XV) => this.nextCell.pickFrom(VV, XV)))
      }
      Oc(VV) {
        const XV = "active" === VV[0] ? `${VV[1]}|${VV[3]}|${VV[4]}|${VV[5]}|${VV[6]}` : "";
        if ("active" !== VV[0]) "built" === VV[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , PV, tV, pV, fV] = VV;
          XV !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = PV) : PV === this.layerY ? this.burstUnlisted(tV) : PV > this.layerY && this.finishLayer(PV), this.layerY = PV, this.layerCells.has(PV) || this.layerCells.set(PV, tV.filter(MP)), this.ghostCells = tV, this.palette = pV, this.occupiedCells = fV
        }
        XV !== this.blueprint && (this.tracker.show("active" === VV[0] && VV[2] ? {
          id: VV[1],
          y: VV[4]
        } : null), this.blueprint = XV, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((VV => this.api.blockNameToBlockId(VV))), this.chunkWatch.watch([...this.ghostCells.filter(MP), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(VV) {
        this.burstUnlisted([]), VV > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = VV)
      }
      rc() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const VV = performance.now();
        let XV = !1;
        for (const [tV, pV] of this.foreseen) {
          var PV;
          if (VV - pV > 1e3) this.foreseen.delete(tV), XV = !0, (null === (PV = this.lastFilled) || void 0 === PV ? void 0 : PV.join()) === tV && (this.lastFilled = this.lastSeenFilled)
        }(XV || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(VV) {
        const XV = new Set;
        for (let pV = 0; pV < VV.length; pV += 4) XV.add(`${VV[pV]},${VV[pV+1]},${VV[pV+2]}`);
        const PV = [],
          {
            ghostCells: tV
          } = this;
        for (let pV = 0; pV < tV.length; pV += 4) {
          const VV = `${tV[pV]},${tV[pV+1]},${tV[pV+2]}`;
          !XV.has(VV) && this.open.delete(VV) && PV.push(this.filledCell(pV))
        }
        this.burst(PV)
      }
      refresh() {
        const {
          ghostCells: VV,
          palette: XV,
          occupiedCells: PV
        } = this, tV = new hX.m, pV = new Set, fV = [], IV = [];
        let SV = 0;
        for (let gV = 0; gV < VV.length; gV += 4) {
          const [PV, jV, ZV, cV] = [VV[gV], VV[gV + 1], VV[gV + 2], VV[gV + 3]], bV = this.api.getBlockId(PV, jV, ZV), kV = `${PV},${jV},${ZV}`, LV = zX(this.blockIds[cV], bV);
          !LV && uX(bV) ? tV.add(PV, jV, ZV, DX(XV[cV]), hX.j, (0, BX.c)(XV[cV])) : LV ? this.open.has(kV) && fV.push(this.filledCell(gV)) : tV.add(PV, jV, ZV, hX.g, hX.c), LV || SV++, !LV && this.api.isBlockInLoadedChunk(PV, jV, ZV) && (pV.add(kV), IV.push(PV, jV, ZV, uX(bV) ? 0 : 1))
        }
        this.open = pV, this.nextCell.setCells(IV), this.tracker.update(this.layerY, this.topLayerY, SV);
        for (let gV = 0; gV < PV.length; gV += 3) {
          const [VV, XV, pV] = [PV[gV], PV[gV + 1], PV[gV + 2]];
          uX(this.api.getBlockId(VV, XV, pV)) || tV.add(VV, XV, pV, hX.g, hX.c)
        }
        this.meshes.show(tV.toArray()), this.burst(fV), this.showNext(), this.turn.retry(performance.now())
      }
      burst(VV) {
        const XV = performance.now(),
          PV = [];
        for (const [pV, fV, IV] of VV) {
          const VV = [pV, fV, IV];
          this.lastSeenFilled = VV, this.foreseen.delete(VV.join()) || PV.push(VV)
        }
        const tV = this.isHolding(XV);
        for (const pV of PV) {
          if (this.lastFilled = pV, tV && this.pressFilled) {
            this.turn.filled(pV, XV);
            continue
          }
          const VV = this.turn.arrived(pV, XV);
          if (null !== VV) {
            this.pressFilled = tV;
            for (const [XV, PV] of this.foreseen) PV <= VV && this.foreseen.delete(XV)
          }
        }
        this.juice.filled(VV)
      }
      showNext() {
        var VV;
        this.outline.show(null !== (VV = this.aimed) && void 0 !== VV ? VV : this.nextCell.sk(this.lastFilled))
      }
      afterRender(VV) {
        var XV;
        this.turn.look(VV);
        const PV = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === PV ? null : PV.position), this.outline.show(null !== (XV = this.aimed) && void 0 !== XV ? XV : this.nextCell.get())
      }
      isHolding(VV) {
        return null !== this.altMs && VV - this.altMs <= 500
      }
      attemptAltAction(VV) {
        const XV = performance.now();
        if (this.isHolding(XV) || (this.pressFilled = !1), this.altMs = XV, this.pressFilled) return "preventPlacement";
        const PV = this.findAimed(VV);
        if (null !== PV) return this.foreseen.set(PV.join(), XV), this.lastFilled = PV, this.aimed = null, this.showNext(), this.turn.filled(PV, XV), this.pressFilled = !0, "preventPlacement";
        {
          const PV = this.nextCell.get();
          null !== PV && this.turn.tapped(VV, PV, XV)
        }
      }
      holdPressOnEntity() {
        const VV = performance.now();
        this.pressFilled && this.isHolding(VV) && (this.altMs = VV)
      }
      findAimed(VV) {
        return function(VV, XV, PV, tV, pV, fV, IV) {
          const SV = VV.HtV(XV),
            gV = null === SV || null === VV.blockNameToBlockId(SV.name, !0) ? null : SV.name,
            jV = VV.getPositionView(XV),
            {
              origin: ZV,
              direction: cV
            } = VV.getActionRay(),
            bV = zP(tV, {
              from: ZV,
              dir: cV,
              reach: qP(VV, XV),
              solid: PV
            }, (XV => {
              const PV = [tV[XV], tV[XV + 1], tV[XV + 2]];
              return !zX(pV[tV[XV + 3]], VV.getBlockId(...PV)) && !IV.has(PV.join()) && VV.isBlockInLoadedChunk(...PV) && !hP(PV, jV)
            }), (VV => null === gV || gV === vX(pV[tV[VV + 3]])), (VV => null !== fV && tV[VV] === fV[0] && tV[VV + 1] === fV[1] && tV[VV + 2] === fV[2]));
          return -1 === bV ? null : [tV[bV], tV[bV + 1], tV[bV + 2]]
        }(this.api, this.localPlayerId, VV, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(VV) {
        const {
          ghostCells: XV
        } = this, [PV, tV, pV] = DX(this.palette[XV[VV + 3]]);
        return [XV[VV], XV[VV + 1], XV[VV + 2], PV, tV, pV]
      }
    }

    function MP(VV, XV) {
      return XV % 4 !== 3
    }
    class AP {
      constructor(VV) {
        this.api = VV, this.sent = !1
      }
      rc() {
        this.sent || SV.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var yP = PV(3333),
      xP = PV(42107);

    function HP(VV, XV, PV) {
      const tV = [255 * VV, 255 * XV, 255 * PV],
        [pV, fV, IV] = tV.map((VV => VV + .4 * (255 - VV)));
      return {
        texture: "square_particle",
        yc: 48,
        minLifeTime: .3 / xP.c,
        maxLifeTime: .55 / xP.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * xP.c * xP.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...tV, 1],
          maxColor: [pV, fV, IV, 1]
        }, {
          timeFraction: 1,
          minColor: [...tV, 0],
          maxColor: [pV, fV, IV, 0]
        }],
        blendMode: yP.g.Standard
      }
    }
    const mP = {
      texture: "glint",
      mipmaps: !1,
      yc: 96,
      minLifeTime: .5 / xP.c,
      maxLifeTime: .9 / xP.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * xP.c * xP.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: yP.g.OneOne
    };
    class Vt {
      constructor(VV, XV) {
        this.api = VV, this.localPlayerId = XV, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(VV) {
        if (this.api.particlesEnabled())
          for (const [XV, PV, tV, pV, fV, IV] of VV.slice(0, 3)) {
            const VV = `${pV},${fV},${IV}`;
            let SV = this.chips.get(VV);
            void 0 === SV && (SV = this.api.createParticles(HP(pV, fV, IV), {
              pos: [XV + .5, PV + .5, tV + .5]
            }), this.chips.set(VV, SV));
            for (let XV = 0; XV < 8; XV++) this.setPoint(XV, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            SV.emitPoints([XV + .5, PV + .5, tV + .5], this.points, 8)
          }
      }
      layerDone(VV) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const XV = VV.length / 3;
        if (0 === XV || !this.api.particlesEnabled()) return;
        const PV = Math.min(XV, 48),
          [tV, pV, fV] = [VV[0] + .5, VV[1] + 1, VV[2] + .5];
        let IV = 0;
        for (let SV = 0; SV < PV; SV++) {
          const gV = 3 * Math.floor(SV * XV / PV);
          for (let XV = 0; XV < 2; XV++) this.setPoint(IV++, VV[gV] + Math.random() - tV, VV[gV + 1] + 1 - pV, VV[gV + 2] + Math.random() - fV, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(mP, {
          pos: [tV, pV, fV]
        }), this.sparkles.emitPoints([tV, pV, fV], this.points, IV)
      }
      dispose() {
        var VV;
        for (const XV of this.chips.values()) XV.stop();
        this.chips.clear(), null === (VV = this.sparkles) || void 0 === VV || VV.stop(), this.sparkles = null
      }
      setPoint(VV, XV, PV, tV, pV) {
        const fV = 4 * VV;
        this.points[fV] = XV, this.points[fV + 1] = PV, this.points[fV + 2] = tV, this.points[fV + 3] = pV
      }
    }
    const Xt = "SpecialAction1",
      Pt = "KeyY",
      tt = "KeyX";

    function pt(VV) {
      let {
        placement: XV
      } = VV;
      const PV = (0, gV.j)(RX, XV.getView()),
        {
          t: tV
        } = (0, ZV.F)(),
        {
          isTouchScreen: pV
        } = (0, SV.k)(["isTouchScreen"]),
        IV = (0, fV.useContext)(CV),
        cV = null !== PV,
        LV = cV && !PV.blocked && !PV.waiting;
      if ((0, sV.d)((VV => cV && !VV.repeat && !(0, YV.isTypingInInput)() && !(0, kV.l)() && !pV), (VV => {
          const PV = function(VV, XV, PV) {
            if (VV === tt) return XV.stop;
            if (VV === Pt) return PV ? XV.build : It;
            return jV.t[Xt].includes(VV) ? XV.rotate : null
          }(VV.code, XV, LV);
          null !== PV && (VV.stopPropagation(), PV())
        })), !cV) return null;
      let wV = pV ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return PV.blocked ? wV = "plotsGame:placementOffPlot" : PV.toClear > 0 ? wV = "plotsGame:placementClear" : "placeSpot" !== IV.hint && "placeBuild" !== IV.hint || (wV = null), (0, uV.jsx)(TV.g, {
        placement: "bottom",
        children: (0, uV.jsxs)("div", {
          ref: IV.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, uV.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: tV(KV(PV.id).displayName.translationKey)
          }), null !== wV && (0, uV.jsx)("div", {
            className: bV()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: PV.refusals > 0
            }),
            children: tV(wV)
          }, PV.refusals), (0, uV.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, uV.jsxs)(ZP.d, {
              onClick: XV.rotate,
              children: [(0, uV.jsx)(ft, {
                noaAction: Xt
              }), tV("plotsGame:placementRotate")]
            }), (0, uV.jsxs)(ZP.I, {
              onClick: XV.stop,
              children: [(0, uV.jsx)(ft, {
                keyCode: tt
              }), tV("general:cancel")]
            }), (0, uV.jsx)("span", {
              ref: IV.buildRef,
              className: bV()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === IV.hint && LV && pV
              }),
              children: (0, uV.jsxs)(ZP.k, {
                disabled: !LV,
                onClick: XV.build,
                children: [(0, uV.jsx)(ft, {
                  keyCode: Pt
                }), tV("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function ft(VV) {
      return (0, uV.jsx)(eV.d, {
        className: "PlotsPlacementKey",
        ...VV
      })
    }

    function It() {}
    var St = PV(3633),
      gt = PV(36623),
      jt = PV(2337),
      Zt = PV(1422);
    const ct = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function bt(VV) {
      let {
        hud: XV
      } = VV;
      const PV = (0, gV.j)(XX, XV.getPlot()),
        [tV, pV] = (0, fV.useState)(null),
        IV = (0, gt.k)(tV);
      if ("none" === PV[0]) return null;
      const [, SV, jV, ZV, cV, kV] = PV;
      return (0, uV.jsx)("div", {
        className: bV()("PlotsPlotBannerContainer", {
          Below: IV
        }),
        children: (0, uV.jsx)(kt, {
          plotX: SV,
          plotZ: jV,
          ownerName: ZV,
          ownerId: cV,
          relation: kV,
          plaqueRef: pV
        }, `${SV},${jV}`)
      })
    }

    function kt(VV) {
      var XV, PV;
      let {
        plotX: tV,
        plotZ: pV,
        ownerName: fV,
        ownerId: IV,
        relation: SV,
        plaqueRef: gV
      } = VV;
      const {
        t: jV
      } = (0, ZV.F)(), cV = (0, jt.h)("hiddenPlayerNames"), kV = (0, jt.h)("players"), LV = null === IV ? null : null !== (XV = null === (PV = kV.byId[IV]) || void 0 === PV ? void 0 : PV.cosmetics) && void 0 !== XV ? XV : null, TV = jV("plotsGame:plotBannerCoords", {
        x: tV,
        z: pV
      }), nV = "own" === SV || null !== fV;
      return (0, uV.jsxs)("div", {
        ref: gV,
        className: bV()("PlotsPlotBanner", {
          Own: "own" === SV,
          Shared: "shared" === SV
        }),
        role: "status",
        children: [(0, uV.jsxs)("span", {
          className: bV()("PlotsPlotBannerSeal", {
            Face: null !== LV
          }),
          children: [null !== LV && (0, uV.jsx)(St.b, {
            cosmetics: LV
          }), null === LV && (0, uV.jsx)(wV.e, {
            name: ct[SV]
          })]
        }), (0, uV.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, uV.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === SV && jV("plotsGame:plotBannerYours"), "own" !== SV && null !== fV && jV("plotsGame:plotBannerOwner", {
              name: (0, Zt.g)(fV, cV)
            }), !nV && TV]
          }), nV && (0, uV.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [TV, "shared" === SV && (0, uV.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: jV("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Lt = function(VV, XV, PV, tV) {
      let {
        localPlayerId: pV
      } = tV;
      const SV = new pX;
      let gV = null,
        jV = null,
        ZV = null,
        cV = null,
        bV = null,
        kV = null;
      const LV = [];
      return {
        onCreate: VV => {
          gV = new Vt(VV, pV);
          const XV = new VX;
          jV = new RP(VV, pV, gV, XV), ZV = new AX(VV, pV), cV = new zV(VV, ZV), bV = new jP(VV, pV, jV.nextCell), kV = new AP(VV), LV.push((0, IV.U)((0, fV.createElement)(IP, {
            hud: SV,
            guide: bV,
            tracker: XV,
            placement: ZV
          }, (0, fV.createElement)(bt, {
            hud: SV
          }), (0, fV.createElement)(DV, {
            journal: cV
          }), (0, fV.createElement)(XP, {
            placement: ZV
          }), (0, fV.createElement)(pt, {
            placement: ZV
          })), {
            content: (0, fV.createElement)(iP, {
              journal: cV,
              hud: SV,
              guide: bV
            })
          }))
        },
        rc: () => {
          kV.rc(), jV.rc(), ZV.rc(), cV.rc()
        },
        onPlayerAttemptAltAction: (VV, XV, PV, tV, pV, fV) => {
          if (null !== fV) return void jV.holdPressOnEntity();
          const IV = void 0 === XV ? null : [XV, PV, tV];
          return jV.attemptAltAction(IV)
        },
        onPlayerClickUp: () => {
          jV.endPress()
        },
        onAfterRender: (VV, XV) => {
          ZV.afterRender(XV), jV.afterRender(XV), bV.afterRender(XV)
        },
        onClose: () => {
          for (const VV of LV) VV();
          gV.dispose(), jV.dispose(), ZV.dispose(), gV = null, jV = null, ZV = null, cV = null, bV = null, kV = null
        },
        onReceivedMessageFromServer: (VV, XV) => {
          if ("plotsPlot" === VV) SV.receivePlot(XV);
          else if ("plotsBlueprint" === VV) {
            const VV = XV;
            jV.Oc(VV), ZV.Oc(VV)
          } else "plotsJournal" === VV ? cV.Oc(XV) : "plotsJournalOpen" === VV ? cV.openFromServer(XV) : "plotsPreviewEnd" === VV ? ZV.endFromServer() : "plotsGuide" === VV ? SV.receiveGuide(XV) : "plotsGuideDone" === VV && SV.receiveGuideDone()
        }
      }
    }
  },
  41444: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(41440);
    const pV = 5,
      fV = [0, 0, 0],
      IV = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function SV(VV, XV, PV, SV, gV, jV) {
      let [ZV, cV, bV] = SV;
      const kV = (ZV + .5 - PV[0]) ** 2 + (cV - PV[1]) ** 2 + (bV + .5 - PV[2]) ** 2;
      let LV = null;
      kV <= jV ** 2 && (fV[0] = ZV + .5, fV[1] = cV + gV, fV[2] = bV + .5, LV = XV.projectWorldPosToViewport(fV));
      const TV = null !== LV && LV.x > -pV && LV.x < 100 + pV && LV.y > -pV && LV.y < 100 + pV;
      return (0, tV.f)(VV, !TV), TV ? (IV.x = LV.x, IV.y = LV.y, IV.distSq = kV, IV) : null
    }
  },
  42107: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => fV
    });
    const tV = 1 / .6,
      pV = {
        kind: "smokePuff"
      };
    class fV {
      constructor(VV, XV, PV) {
        this.style = VV, this.yc = XV, this.half = PV, this.particles = null, this.lastFrame = -1
      }
      emit(VV, XV, PV) {
        let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return PV !== this.lastFrame && (this.lastFrame = PV, this.particles || (this.particles = VV.createParticles(function(VV, XV) {
          const [
            [PV, fV, IV],
            [SV, gV, jV]
          ] = VV.colours;
          return {
            texture: VV.soft ? pV : "square_particle",
            yc: XV,
            minLifeTime: VV.life[0] / tV,
            maxLifeTime: VV.life[1] / tV,
            minEmitPower: VV.power[0] * tV,
            maxEmitPower: VV.power[1] * tV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * tV * tV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [PV, fV, IV, VV.alpha],
              maxColor: [SV, gV, jV, VV.alpha]
            }, {
              timeFraction: 1,
              minColor: [PV, fV, IV, 0],
              maxColor: [SV, gV, jV, 0]
            }],
            blendMode: VV.blendMode
          }
        }(this.style, this.yc), {
          pos: XV,
          half: this.half
        })), this.particles.moveTo(XV, this.half), this.particles.emit(fV), !0)
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
      }
    }
  },
  42599: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      e: () => SV,
      i: () => gV
    });
    const tV = new Map,
      pV = [];

    function fV() {
      for (const VV of pV) VV()
    }

    function IV(VV) {
      var XV;
      return tV.set(VV, (null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : 0) + 1), fV(), () => {
        const XV = tV.get(VV) - 1;
        0 === XV ? tV.delete(VV) : tV.set(VV, XV), fV()
      }
    }

    function SV() {
      return [...tV.keys()]
    }

    function gV(VV) {
      pV.push(VV)
    }
  },
  39791: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => OV,
      D: () => uV,
      H: () => vV,
      J: () => DV,
      M: () => zV,
      P: () => BV,
      d: () => gV,
      f: () => rV,
      i: () => SV,
      m: () => iV,
      q: () => FV,
      s: () => CV,
      u: () => aV,
      x: () => dV
    });
    var tV = PV(42);
    const pV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      fV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SV = fV.filter((VV => "docsButton" !== VV)),
      gV = IV.filter((VV => "aiHelperButton" !== VV)),
      jV = "codeEditorTutorials",
      ZV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      cV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bV = null,
      kV = null;
    const LV = new Set,
      TV = new Set;
    let wV = null;
    const nV = new Set,
      eV = new Set;

    function sV() {
      eV.forEach((VV => {
        VV()
      }))
    }

    function YV() {
      if (!bV) {
        const VV = tV.l.getItem(jV);
        bV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return bV
    }

    function UV(VV) {
      const XV = YV();
      XV[VV] || (bV = {
        ...XV,
        [VV]: !0
      }, tV.l.setItem(jV, bV))
    }

    function CV(VV) {
      return "docsOverview" === VV ? fV : "aiHelperOverview" === VV ? IV : kV ? pV[kV] : []
    }

    function lV(VV) {
      return ("worldCodeButton" !== VV || !YV().worldCodeIntroShown) && !nV.has(VV)
    }

    function EV(VV) {
      var XV;
      return (null === (XV = wV) || void 0 === XV ? void 0 : XV.name) === VV ? wV.stepsDone : LV
    }

    function OV(VV, XV) {
      if (! function(VV) {
          return wV ? wV.name === VV : "welcome" === VV
        }(VV) || !lV(XV) || EV(VV).has(XV)) return !1;
      if (wV) return !0;
      const PV = ZV[XV];
      return PV ? !YV()[PV] || TV.has(XV) : !YV()[cV[VV]]
    }

    function FV(VV) {
      var XV;
      return null !== (XV = CV(VV).find((XV => OV(VV, XV)))) && void 0 !== XV ? XV : null
    }

    function KV(VV) {
      var XV;
      UV(cV[VV]), (null === (XV = wV) || void 0 === XV ? void 0 : XV.name) === VV && (wV = null)
    }

    function rV(VV) {
      const XV = (wV ? [wV.name] : ["welcome", "docsOverview"]).find((XV => FV(XV) === VV));
      if (!XV) return;
      EV(XV).add(VV);
      const PV = ZV[VV];
      PV && (UV(PV), wV || TV.add(VV)), null === FV(XV) && KV(XV), sV()
    }

    function WV(VV, XV) {
      const PV = CV(VV),
        tV = EV(VV);
      for (let pV = PV.indexOf(XV) - 1; pV >= 0; pV--)
        if (tV.has(PV[pV]) && lV(PV[pV])) return PV[pV];
      return null
    }

    function dV(VV, XV) {
      return null !== WV(VV, XV)
    }

    function aV(VV, XV) {
      const PV = WV(VV, XV);
      PV && (EV(VV).delete(PV), sV())
    }

    function iV(VV) {
      KV(VV), "welcome" === VV && CV("welcome").forEach((VV => {
        const XV = ZV[VV];
        XV && UV(XV)
      })), sV()
    }

    function zV(VV) {
      wV = {
        name: VV,
        stepsDone: new Set
      }, sV()
    }

    function uV() {
      (wV || 0 !== LV.size || 0 !== TV.size) && (wV = null, LV.clear(), TV.clear(), sV())
    }

    function vV(VV, XV) {
      const PV = XV ? VV : kV === VV ? null : kV;
      PV !== kV && (kV = PV, sV())
    }

    function DV(VV, XV) {
      nV.has(VV) === XV && (XV ? nV.delete(VV) : nV.add(VV), sV())
    }

    function BV(VV) {
      return eV.add(VV), () => {
        eV.delete(VV)
      }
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
  },
  41347: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => YV,
      B: () => bV,
      E: () => TV,
      F: () => nV,
      J: () => pV,
      e: () => ZV,
      f: () => gV,
      g: () => sV,
      j: () => jV,
      n: () => SV,
      p: () => IV,
      r: () => fV,
      t: () => kV,
      v: () => CV,
      w: () => lV,
      y: () => UV
    });
    var tV = PV(11123);

    function pV(VV) {
      return Math.floor(VV).toLocaleString("en-US")
    }
    const fV = 2e3,
      IV = .005,
      SV = .001,
      gV = 2,
      jV = "Fluid Tank",
      ZV = "Coolant Mixer",
      cV = 144;

    function bV(VV) {
      const XV = VV.split("|")[0];
      return (0, tV.o)(XV) ? XV === tV.d ? "cryo" : "water" : null
    }
    const kV = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      LV = 63;

    function TV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const PV = XV ? function(VV, XV, PV) {
        const tV = kV.findIndex((tV => {
          let [pV, fV, IV] = tV;
          return pV === VV && fV === XV && IV === PV
        }));
        return tV < 0 ? 0 : 1 << tV
      }(XV[0], XV[1], XV[2]) : 0;
      return "maker" === VV ? {
        kind: VV,
        faces: PV
      } : "user" === VV ? {
        kind: VV,
        faces: LV & ~PV
      } : {
        kind: VV,
        faces: LV
      }
    }

    function wV(VV) {
      return "pipe" === VV || "tank" === VV || "maker" === VV
    }

    function nV(VV, XV, PV) {
      return 0 !== (VV.faces & 1 << PV) && 0 !== (XV.faces & 1 << (1 ^ PV)) && (wV(VV.kind) || wV(XV.kind))
    }
    const eV = (VV, XV, PV, tV) => ({
        input: VV,
        inputAmount: tV,
        output: XV,
        outputAmount: PV
      }),
      sV = {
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
          recipes: [eV("Uranium Grit", "Uranium Pellet", 1, 12), eV("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [eV("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: cV,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function YV(VV, XV) {
      return 1e3 * (null !== XV && void 0 !== XV ? XV : 0) / VV.opMs
    }

    function UV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const PV = YV(sV["Coolant Mixer"], cV) * XV;
      return VV <= 0 ? 0 : Math.ceil(VV / PV - 1e-9)
    }
    const CV = "baf2Water",
      lV = "baf2WaterRequest"
  },
  42587: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => cV
    });
    var tV = PV(11060),
      pV = PV(11085),
      fV = PV(11101);
    const IV = [0, 0, 0, 1, 1, 1],
      SV = (0, pV.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      gV = (0, pV.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      jV = (0, pV.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ZV = [0, 1, 2, 3].map((VV => (0, pV.e)((0, pV.p)([
        [3, 2, 0, 5, 7, 3]
      ], VV))));

    function cV(VV) {
      const {
        Tw: XV,
        model: PV,
        blockModel: pV,
        meta: cV
      } = tV.j[VV];
      return void 0 !== XV ? XV : "CentreCross" === PV ? SV : null !== pV && void 0 !== pV && pV.startsWith("torch") ? cV.halfblockPlacement === fV.e.side ? ZV[cV.rot - 1] : cV.halfblockPlacement === fV.e.top ? jV : gV : IV
    }
  },
  41342: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => zV,
      i: () => uV
    });
    var tV = PV(11060),
      pV = PV(11089);
    const fV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var IV = PV(11103),
      SV = PV(41117),
      gV = PV(11101);
    const jV = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function ZV(VV) {
      let [XV, PV] = VV;
      return [-PV, XV]
    }

    function cV(VV, XV) {
      return VV[0] === XV[0] && VV[1] === XV[1]
    }

    function bV(VV, XV) {
      return VV[0] * XV[0] + VV[1] * XV[1] === 0
    }
    const kV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var LV = PV(11119);

    function TV(VV, XV, PV, tV, pV) {
      return XV < LV.x || XV >= LV.x + LV.A || Math.floor(VV / LV.F) === Math.floor(tV / LV.F) && Math.floor(PV / LV.F) === Math.floor(pV / LV.F)
    }
    const wV = "Splitter",
      nV = "Sorting Gate",
      eV = new Set(LV.T),
      sV = new Set([...LV.T, "Belt Loader", "Fast Loader", nV]),
      YV = new Set(LV.B),
      UV = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function CV(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.meta.rootName) && void 0 !== XV ? XV : ""
    }

    function lV(VV) {
      return CV(VV) === LV.m && (0, LV.fb)(tV.j[VV].name)
    }
    var EV = PV(11093),
      OV = PV(11109);
    const FV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function KV(VV) {
      var XV, PV;
      const pV = null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta;
      return (null === pV || void 0 === pV ? void 0 : pV.rootName) !== OV.k ? null : {
        rot: null !== (PV = pV.rot) && void 0 !== PV ? PV : 1,
        half: (0, OV.d)(pV.rootName, pV.metaStr)
      }
    }

    function rV(VV, XV, PV, tV) {
      return KV(VV(XV, PV, tV))
    }

    function WV(VV, XV) {
      return null !== XV ? (0, OV.b)(OV.k, VV, XV) : 1 === VV ? OV.k : `${OV.k}|meta|rot${VV}`
    }

    function dV(VV, XV, PV, tV, pV) {
      let {
        rot: fV,
        half: IV
      } = pV;
      const [SV, gV] = (0, OV.i)(fV, IV), jV = rV(VV, XV + SV, PV, tV + gV);
      return null !== jV && jV.rot === fV && jV.half === OV.n[IV]
    }
    var aV = PV(41345);
    const iV = [new class {
      constructor() {
        this.reshapeOffsets = kV
      }
      handles(VV) {
        var XV;
        return "Stairs" === (null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.model)
      }
      affects(VV) {
        return this.handles(VV)
      }
      shape(VV, XV, PV, pV, fV) {
        const IV = this.stairsOf(fV),
          SV = this.cornerAt(VV, XV, PV, pV, IV),
          jV = IV.half === gV.e.top ? "top" : "bot";
        return (0, tV.m)(`${tV.j[fV].meta.rootName}|meta|rot${IV.rot}|${jV}${null===SV?"":`|${SV}`}`)
      }
      stairsOf(VV) {
        const {
          rot: XV,
          halfblockPlacement: PV
        } = tV.j[VV].meta;
        return {
          rot: XV,
          half: PV
        }
      }
      stairsAt(VV, XV, PV, tV) {
        const pV = VV(XV, PV, tV);
        return this.handles(pV) ? this.stairsOf(pV) : null
      }
      cornerAt(VV, XV, PV, tV, pV) {
        let {
          rot: fV,
          half: IV
        } = pV;
        const SV = jV[fV],
          gV = pV => {
            let [SV, gV] = pV;
            const jV = this.stairsAt(VV, XV + SV, PV, tV + gV);
            return null !== jV && jV.rot === fV && jV.half === IV
          },
          kV = this.stairsAt(VV, XV + SV[0], PV, tV + SV[1]);
        if (null !== kV && kV.half === IV) {
          const VV = jV[kV.rot];
          if (bV(SV, VV) && !gV([-VV[0], -VV[1]])) return cV(VV, ZV(SV)) ? "outerLeft" : "outerRight"
        }
        const LV = this.stairsAt(VV, XV - SV[0], PV, tV - SV[1]);
        if (null !== LV && LV.half === IV) {
          const VV = jV[LV.rot];
          if (bV(SV, VV) && !gV(VV)) return cV(VV, ZV(SV)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = fV, this.rootIds = new Set(pV.g.map((VV => (0, tV.m)(VV))))
      }
      handles(VV) {
        var XV;
        const PV = null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta;
        return void 0 !== PV && this.rootIds.has(PV.rootId)
      }
      affects(VV) {
        return this.handles(VV)
      }
      placedBy(VV) {
        return tV.j[VV].meta.rootName === pV.l ? null : pV.l
      }
      shape(VV, XV, PV, fV, IV) {
        const {
          rootId: SV,
          rootName: gV,
          rot: jV
        } = tV.j[IV].meta;
        let ZV = 0;
        return pV.u[jV].forEach(((pV, IV) => {
          var gV;
          let [cV, bV, kV] = pV;
          const LV = null === (gV = tV.j[VV(XV + cV, PV + bV, fV + kV)]) || void 0 === gV ? void 0 : gV.meta;
          (null === LV || void 0 === LV ? void 0 : LV.rootId) === SV && LV.rot === jV && (ZV |= 1 << IV)
        })), (0, tV.m)((0, pV.e)(gV, jV, ZV))
      }
    }, ...IV.b.map((VV => new SV.b(VV))), new class {
      constructor() {
        this.reshapeOffsets = UV
      }
      handles(VV) {
        const XV = CV(VV);
        return eV.has(XV) || XV === LV.m
      }
      affects(VV) {
        const XV = CV(VV);
        return sV.has(XV) || YV.has(XV) || XV === wV || XV === LV.m || void 0 !== LV.e[XV]
      }
      shape(VV, XV, PV, pV, fV, IV) {
        const {
          rootName: SV,
          rot: gV
        } = tV.j[fV].meta;
        return SV === LV.m ? IV ? fV : function(VV, XV, PV, pV, fV) {
          const [IV, SV] = LV.i[fV - 1];
          for (let gV = 1; gV <= LV.R; gV++) {
            const [jV, ZV] = [XV - IV * gV, pV - SV * gV], cV = VV(jV, PV, ZV);
            if (CV(cV) === LV.m && tV.j[cV].meta.rot === fV && TV(XV, PV, pV, jV, ZV)) return (0, tV.m)((0, LV.qb)(fV, !lV(cV)))
          }
          return (0, tV.m)((0, LV.qb)(fV, !1))
        }(VV, XV, PV, pV, gV) : (0, tV.m)((0, LV.X)(SV, gV, function(VV, XV, PV, pV, fV) {
          const [IV, SV] = LV.i[fV - 1], gV = (fV, IV) => function(VV, XV, PV) {
            var pV;
            const fV = null === (pV = tV.j[VV]) || void 0 === pV ? void 0 : pV.meta;
            if (!fV) return !1;
            const IV = fV.rootName,
              SV = sV.has(IV) || lV(VV);
            if (!SV && !YV.has(IV) && IV !== wV) return !1;
            const [gV, jV] = LV.i[fV.rot - 1];
            if (SV && gV === -XV && jV === -PV) return !0;
            if (YV.has(IV)) return gV === XV && jV === PV;
            const ZV = tV.j[VV].name;
            return (IV === wV ? (0, LV.nb)(ZV, gV, jV) : IV === nV ? [(0, LV._)(ZV, gV, jV)] : []).some((VV => {
              let [tV, pV] = VV;
              return tV === -XV && pV === -PV
            }))
          }(VV(XV + fV, PV, pV + IV), fV, IV), jV = VV(XV - IV, PV, pV - SV), ZV = CV(jV) === wV && tV.j[jV].meta.rot === fV, cV = 1 === LV.e[CV(VV(XV, PV - 1, pV))] || -1 === LV.e[CV(VV(XV, PV + 1, pV))];
          if (cV || ZV || gV(-IV, -SV)) return null;
          const bV = gV(-SV, IV),
            kV = gV(SV, -IV);
          if (bV === kV) return null;
          return bV ? "turnLeft" : "turnRight"
        }(VV, XV, PV, pV, gV)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = FV, this.rootId = (0, tV.m)(OV.k)
      }
      handles(VV) {
        var XV;
        return (null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta.rootId) === this.rootId
      }
      affects(VV) {
        return this.handles(VV)
      }
      shape(VV, XV, PV, pV, fV, IV, SV) {
        const gV = KV(fV);
        return IV ? (0, tV.m)(WV(gV.rot, this.reshapedHalf(VV, XV, PV, pV, gV))) : (0, tV.m)(WV(gV.rot, SV ? null : this.placedHalf(VV, XV, PV, pV, gV.rot)))
      }
      placedHalf(VV, XV, PV, tV, pV) {
        const [fV, IV] = EV.b[pV];
        for (const [SV, gV] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const jV = XV + gV * fV,
            ZV = tV + gV * IV,
            cV = rV(VV, jV, PV, ZV);
          if (null !== cV && cV.rot === pV && (null === cV.half || !dV(VV, jV, PV, ZV, cV))) return SV
        }
        return null
      }
      reshapedHalf(VV, XV, PV, tV, pV) {
        if (null !== pV.half && dV(VV, XV, PV, tV, pV)) return pV.half;
        for (const fV of ["right", "left"]) {
          const [IV, SV] = (0, OV.i)(pV.rot, fV), gV = rV(VV, XV + IV, PV, tV + SV);
          if (null !== gV && gV.rot === pV.rot && gV.half === OV.n[fV]) return fV
        }
        return null
      }
    }, new aV.d];

    function zV(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const SV of iV)
        if (SV.handles(pV)) return SV.shape(VV, XV, PV, tV, pV, fV, IV);
      return pV
    }

    function uV(VV) {
      for (const tV of iV) {
        var XV, PV;
        if (tV.handles(VV)) return null !== (XV = null === (PV = tV.placedBy) || void 0 === PV ? void 0 : PV.call(tV, VV)) && void 0 !== XV ? XV : null
      }
      return null
    }
  },
  41345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => OV,
      h: () => YV,
      k: () => sV
    });
    var tV = PV(11060),
      pV = PV(11082),
      fV = PV(11123),
      IV = PV(41347),
      SV = PV(11119);
    const gV = (0, IV.E)("pipe"),
      jV = (0, IV.E)("tank"),
      ZV = (0, IV.E)("port"),
      cV = "Reactor Port";

    function bV(VV, XV, PV) {
      const tV = new Set([fV.h, fV.d, cV, ...XV, ...PV, ...VV ? [IV.j] : []]);
      return {
        makers: new Set(XV),
        roots: tV
      }
    }
    const kV = {
        water: bV(!0, ["Condenser"], ["Centrifuge", "Synthesizer", IV.e]),
        cryo: bV(!1, [IV.e], [])
      },
      LV = new Set([...kV.water.roots, ...kV.cryo.roots]),
      TV = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      wV = pV.g.map((VV => TV[VV])),
      nV = wV.map((VV => {
        let [XV, PV, tV] = VV;
        return IV.t.findIndex((VV => {
          let [pV, fV, IV] = VV;
          return pV === XV && fV === PV && IV === tV
        }))
      }));

    function eV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const PV = tV.j[VV],
        pV = null === PV || void 0 === PV ? void 0 : PV.meta.rootName,
        bV = kV[XV];
      if (!pV || !bV.roots.has(pV)) return null;
      if ((0, fV.o)(pV)) return (0, IV.B)(PV.name) === XV ? gV : null;
      if (pV === IV.j) return jV;
      if (pV === cV) return PV.name.endsWith("|Water") ? ZV : null;
      const [LV, TV] = SV.i[(PV.meta.rot || 1) - 1];
      return (0, IV.E)(bV.makers.has(pV) ? "maker" : "user", [-LV, 0, -TV])
    }

    function sV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: SV
      } = kV[fV];
      return wV.some(((jV, ZV) => {
        var cV, bV;
        let [kV, LV, TV] = jV;
        const wV = VV(XV + kV, PV + LV, pV + TV),
          sV = eV(wV, fV);
        return null !== sV && SV.has(null !== (cV = null === (bV = tV.j[wV]) || void 0 === bV ? void 0 : bV.meta.rootName) && void 0 !== cV ? cV : "") && !(0, IV.F)(gV, sV, nV[ZV])
      }))
    }

    function YV(VV) {
      const XV = tV.j[VV];
      return XV ? (0, IV.B)(XV.name) : null
    }
    let UV = null;

    function CV(VV) {
      if (!UV) {
        UV = new Map;
        for (const VV of ["water", "cryo"])
          for (let XV = 0; XV < 64; XV++)
            for (const PV of [!1, !0]) UV.set((0, fV.s)(VV, XV, PV), {
              Fk: VV,
              mask: XV,
              full: PV
            })
      }
      return UV.get(VV)
    }
    const lV = new Map(Array.from({
      length: fV.l + 1
    }, ((VV, XV) => [(0, fV.u)(XV), XV])));

    function EV(VV, XV, PV, pV, fV, IV) {
      return wV.some(((SV, gV) => {
        var jV, ZV, cV;
        let [bV, kV, LV] = SV;
        if (0 === (IV >> gV & 1)) return !1;
        const TV = null !== (jV = null === (ZV = tV.j[VV(XV + bV, PV + kV, pV + LV)]) || void 0 === ZV ? void 0 : ZV.name) && void 0 !== jV ? jV : "",
          wV = CV(TV);
        return wV ? wV.Fk === fV && wV.full : (null !== (cV = function(VV) {
          var XV;
          return null !== (XV = lV.get(VV)) && void 0 !== XV ? XV : null
        }(TV)) && void 0 !== cV ? cV : 0) > 0
      }))
    }
    class OV {
      constructor() {
        this.reshapeOffsets = wV
      }
      handles(VV) {
        return null !== YV(VV)
      }
      affects(VV) {
        var XV, PV;
        return LV.has(null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.meta.rootName) && void 0 !== XV ? XV : "")
      }
      placedBy(VV) {
        var XV;
        return (null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta.rootName) === fV.d ? fV.h : null
      }
      shape(VV, XV, PV, pV, SV, jV) {
        var ZV, cV, bV;
        const kV = null !== (ZV = null === (cV = tV.j[SV]) || void 0 === cV ? void 0 : cV.name) && void 0 !== ZV ? ZV : "",
          LV = jV || kV !== fV.h ? null !== (bV = (0, IV.B)(kV)) && void 0 !== bV ? bV : "water" : function(VV, XV, PV, tV) {
            return wV.some(((pV, fV) => {
              let [SV, jV, ZV] = pV;
              const cV = eV(VV(XV + SV, PV + jV, tV + ZV), "cryo");
              return null !== cV && "port" !== cV.kind && (0, IV.F)(gV, cV, nV[fV])
            })) ? "cryo" : "water"
          }(VV, XV, PV, pV),
          TV = function(VV, XV, PV, tV) {
            let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              fV = 0;
            return wV.forEach(((SV, jV) => {
              let [ZV, cV, bV] = SV;
              const kV = eV(VV(XV + ZV, PV + cV, tV + bV), pV);
              kV && (0, IV.F)(gV, kV, nV[jV]) && (fV |= 1 << jV)
            })), fV
          }(VV, XV, PV, pV, LV),
          sV = jV ? function(VV) {
            var XV;
            return !0 === (null === (XV = CV(VV)) || void 0 === XV ? void 0 : XV.full)
          }(kV) : EV(VV, XV, PV, pV, LV, TV);
        return (0, tV.m)((0, fV.s)(LV, TV, sV))
      }
    }
  },
  39797: (VV, XV, PV) => {
    function tV(VV, XV) {
      return null === VV || null === XV ? VV === XV : VV[0] === XV[0] && VV[1] === XV[1] && VV[2] === XV[2]
    }

    function pV(VV) {
      return [VV[0] + .5, VV[1] + .5, VV[2] + .5]
    }
    PV.d(XV, {
      d: () => pV,
      e: () => tV
    })
  },
  41071: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      d: () => fV
    });
    const tV = ["Chest", "Loot Chest", "Moonstone Chest"],
      pV = [{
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

    function fV(VV) {
      return pV.find((XV => XV.exactMatch ? VV === XV.name : VV.includes(XV.name)))
    }
  },
  39830: (VV, XV, PV) => {
    function tV(VV) {
      return VV.includes("Leaf Bed")
    }

    function pV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !tV(VV)
    }

    function fV(VV) {
      return VV.includes(" Strongbed")
    }

    function IV(VV) {
      return tV(VV) || pV(VV) || fV(VV)
    }
    PV.d(XV, {
      e: () => IV,
      i: () => tV,
      m: () => fV,
      q: () => pV
    })
  },
  39828: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV
    });
    var tV = PV(39830),
      pV = PV(11060);
    const fV = [],
      IV = [],
      SV = [],
      gV = [];
    for (const ZV of Object.keys(pV.n))(0, tV.i)(ZV) ? fV.push(ZV) : (0, tV.q)(ZV) && IV.push(ZV), (0, tV.m)(ZV) && SV.push(ZV), (ZV.includes(" Bed Head") || ZV.includes(" Strongbed Head")) && gV.push(ZV);
    const jV = {
      leafBeds: fV,
      woolBeds: IV,
      strongBeds: SV,
      beds: [...fV, ...IV, ...SV],
      bedHeads: gV,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41508: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);