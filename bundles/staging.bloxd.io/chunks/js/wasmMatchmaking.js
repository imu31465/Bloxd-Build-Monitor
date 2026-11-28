export const id = 75;
export const ids = [75, 186];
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
  38203: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => tJ,
      i: () => LJ
    });
    cJ(35444);
    var eJ = cJ(45),
      sJ = cJ(1532),
      nJ = cJ(2085),
      WJ = cJ(2132),
      PJ = cJ(16),
      xJ = cJ(3482),
      FJ = cJ(38205),
      iJ = cJ(38207),
      hJ = cJ(35427),
      SJ = cJ(35442),
      RJ = cJ(35454),
      CJ = cJ(1317);
    const tJ = (0, eJ.memo)((function() {
      var JJ;
      const {
        isTouchScreen: ZJ,
        clientEscMenuOptions: cJ,
        scriptedCameraFacing: nJ,
        crosshairShownOverride: tJ,
        crosshairGameView: pJ
      } = (0, PJ.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), qJ = (0, xJ.h)("gunshotOrigin"), jJ = (0, eJ.useRef)(null), IJ = (0, eJ.useRef)(!1), [wJ, AJ] = (0, eJ.useState)(gJ);
      (0, sJ.f)("cameraZoomSet", AJ), (0, eJ.useEffect)((() => {
        AJ(gJ())
      }), []);
      const bJ = (0, WJ.g)("heldItemAim"),
        HJ = bJ.gun,
        aJ = (0, RJ.g)(),
        vJ = (0, eJ.useRef)(aJ);
      vJ.current = aJ;
      const [zJ, QJ] = (0, eJ.useState)(!1);
      (0, eJ.useEffect)((() => (0, iJ.g)("crosshairAccuracy", LJ)), []), (0, sJ.f)("mouseState", (JJ => {
        let {
          isDown: ZJ
        } = JJ;
        IJ.current = ZJ, jJ.current && (jJ.current.style.transform = (0, SJ.h)(ZJ, vJ.current.growOnClick)), "shapes" === vJ.current.style && QJ(ZJ)
      }));
      const VJ = (0, hJ.h)(ZJ, cJ.touchActionButtons);
      return (null !== (JJ = (0, FJ.d)(pJ, tJ)) && void 0 !== JJ ? JJ : (0, FJ.l)(bJ, wJ > 1, VJ, qJ)) ? "movement" === nJ || "cursor" === nJ ? null : (0, CJ.jsxs)(CJ.Fragment, {
        children: [HJ && (0, CJ.jsx)(EJ, {
          custom: aJ.forGuns && "shapes" === aJ.style ? aJ : null,
          touch: ZJ
        }), !HJ && (0, CJ.jsx)(SJ.d, {
          settings: aJ,
          touch: ZJ,
          pressRef: jJ,
          pressed: "shapes" === aJ.style ? zJ : IJ.current
        })]
      }) : null
    }));

    function gJ() {
      return nJ.gameBridge.lookup("cameraZoom", null)
    }
    const pJ = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      qJ = {
        current: null
      },
      jJ = {
        current: null
      };
    let IJ = 0,
      wJ = 0;

    function LJ(JJ) {
      wJ = JJ, pJ[0].current || qJ.current || jJ.current ? bJ(JJ) : IJ = JJ
    }

    function AJ(JJ) {
      return ((0, FJ.h)(JJ) - (0, FJ.h)(0)) * window.innerHeight / 100
    }

    function bJ(JJ) {
      var ZJ;
      if (null === (ZJ = jJ.current) || void 0 === ZJ || ZJ.call(jJ, AJ(JJ)), pJ[0].current) {
        const ZJ = `${(0,FJ.h)(JJ)}vh`;
        pJ[0].current.style.transform = `translateX(calc(0px - ${ZJ}))`, pJ[1].current.style.transform = `translateX(calc(0px + ${ZJ}))`, pJ[2].current.style.transform = `translateY(calc(0px - ${ZJ}))`, pJ[3].current.style.transform = `translateY(calc(0px + ${ZJ}))`
      }
      qJ.current && (qJ.current.style.filter = `blur(${Math.round(JJ/10)}px)`)
    }

    function EJ(JJ) {
      let {
        custom: ZJ,
        touch: cJ
      } = JJ;
      const nJ = (0, sJ.h)("aimingOverlay", "none"),
        WJ = "1.2vh",
        PJ = "0.3vh";
      (0, eJ.useEffect)((() => {
        IJ && bJ(IJ)
      }), []);
      const xJ = (0, eJ.useRef)(null !== ZJ);
      return (0, eJ.useLayoutEffect)((() => {
        var JJ;
        ZJ ? null === (JJ = jJ.current) || void 0 === JJ || JJ.call(jJ, AJ(wJ)) : xJ.current && bJ(wJ);
        xJ.current = null !== ZJ
      }), [ZJ]), (0, CJ.jsxs)(CJ.Fragment, {
        children: ["sniper" === nJ && (0, CJ.jsxs)("div", {
          ref: qJ,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, CJ.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, CJ.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, CJ.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, CJ.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, CJ.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === nJ ? 0 : 1
          },
          children: [ZJ && (0, CJ.jsx)(SJ.d, {
            settings: ZJ,
            touch: cJ,
            spreadRef: jJ
          }), !ZJ && (0, CJ.jsxs)(CJ.Fragment, {
            children: [(0, CJ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: WJ,
                height: PJ,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: pJ[0]
            }), (0, CJ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: WJ,
                height: PJ,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: pJ[1]
            }), (0, CJ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: PJ,
                height: WJ,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: pJ[2]
            }), (0, CJ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: PJ,
                height: WJ,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: pJ[3]
            })]
          })]
        })]
      })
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
  35442: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => tJ,
      h: () => CJ
    });
    cJ(35444);
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(35436);

    function PJ(JJ, ZJ) {
      return Math.max(1, Math.round(JJ * ZJ))
    }

    function xJ(JJ, ZJ) {
      const cJ = ZJ * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        eJ = function(JJ, ZJ) {
          if (JJ.lines) return PJ(JJ.lineThickness, ZJ) % 2;
          if (JJ.dot) return PJ(JJ.dotSize, ZJ) % 2;
          return FJ(JJ, ZJ) % 2
        }(JJ, ZJ),
        sJ = iJ(JJ.lineThickness * cJ, eJ),
        nJ = PJ(JJ.lineLength, cJ),
        WJ = Math.round(JJ.gap * cJ),
        xJ = JJ.outline > 0 ? PJ(JJ.outline, cJ) : 0,
        SJ = [];
      if (JJ.lines && (SJ.push({
          x: sJ + WJ,
          y: 0,
          w: nJ,
          h: sJ,
          arm: "right"
        }), SJ.push({
          x: -WJ - nJ,
          y: 0,
          w: nJ,
          h: sJ,
          arm: "left"
        }), SJ.push({
          x: 0,
          y: sJ + WJ,
          w: sJ,
          h: nJ,
          arm: "down"
        }), JJ.tStyle || SJ.push({
          x: 0,
          y: -WJ - nJ,
          w: sJ,
          h: nJ,
          arm: "up"
        }), 0 === WJ && SJ.push({
          x: 0,
          y: 0,
          w: sJ,
          h: sJ
        })), JJ.dot) {
        const ZJ = iJ(JJ.dotSize * cJ, eJ),
          nJ = JJ.lines && 0 === WJ && JJ.dotSize > JJ.lineThickness ? Math.max(ZJ, sJ + 2) : ZJ,
          PJ = (sJ - nJ) / 2;
        SJ.push({
          x: PJ,
          y: PJ,
          w: nJ,
          h: nJ
        })
      }
      const RJ = SJ.map((JJ => ({
        ...JJ,
        x: JJ.x - xJ,
        y: JJ.y - xJ,
        w: JJ.w + 2 * xJ,
        h: JJ.h + 2 * xJ
      })));
      let CJ = null,
        tJ = null;
      if (JJ.circle) {
        const ZJ = PJ(JJ.circleThickness, cJ),
          nJ = function(JJ, ZJ) {
            return JJ + (JJ % 2 === ZJ ? 0 : 1)
          }(FJ(JJ, cJ), eJ),
          WJ = (sJ - nJ) / 2;
        CJ = hJ(WJ, nJ, ZJ), xJ > 0 && (tJ = hJ(WJ - xJ, nJ + 2 * xJ, ZJ + 2 * xJ))
      }
      return {
        cell: sJ,
        fills: SJ,
        outlines: xJ > 0 ? RJ : [],
        ring: CJ,
        ringOutline: tJ
      }
    }

    function FJ(JJ, ZJ) {
      return Math.round(JJ.circleRadius * ZJ * 2 + PJ(JJ.circleThickness, ZJ))
    }

    function iJ(JJ, ZJ) {
      return Math.max(2 - ZJ, 2 * Math.round((JJ - ZJ) / 2) + ZJ)
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = 2 * cJ >= ZJ - 1;
      return {
        x: JJ,
        y: JJ,
        size: ZJ,
        border: Math.min(cJ, Math.floor(ZJ / 2)),
        filled: eJ
      }
    }
    var SJ = cJ(1317);
    const RJ = 1.4;

    function CJ(JJ, ZJ) {
      return JJ && ZJ ? `scale(${RJ})` : "scale(1)"
    }

    function tJ(JJ) {
      return "classic" === JJ.settings.style ? (0, SJ.jsx)(qJ, {
        ...JJ
      }) : (0, SJ.jsx)(EJ, {
        ...JJ
      })
    }
    const gJ = .125;

    function pJ(JJ, ZJ) {
      const cJ = {};
      if (JJ.color !== WJ.e.color && (cJ.color = (0, WJ.l)(JJ.color)), JJ.opacity !== WJ.e.opacity && (cJ.opacity = JJ.opacity / 100), JJ.outline !== WJ.e.outline || JJ.outlineColor !== WJ.e.outlineColor) {
        const ZJ = JJ.outline,
          eJ = (0, WJ.l)(JJ.outlineColor);
        cJ.textShadow = ZJ > 0 ? `-${ZJ}px 0 ${eJ}, 0 ${ZJ}px ${eJ}, ${ZJ}px 0 ${eJ}, 0 -${ZJ}px ${eJ}` : "none"
      }
      if (JJ.size !== WJ.e.size) {
        const eJ = JJ.size / 100;
        cJ.fontSize = ZJ ? `calc(max(1.3rem, 18px) * ${eJ})` : `calc(1.3rem * ${eJ})`, cJ.marginTop = `-${gJ}em`, cJ.transformOrigin = `50% calc(50% + ${gJ}em)`
      }
      return cJ
    }

    function qJ(JJ) {
      let {
        settings: ZJ,
        touch: cJ,
        inPreview: eJ,
        inEditor: nJ,
        pressed: WJ = !1,
        pressRef: PJ
      } = JJ;
      return (0, SJ.jsx)("div", {
        className: sJ()("Crosshair", {
          Touch: cJ,
          CrosshairInPreview: eJ,
          CrosshairInEditor: nJ || eJ
        }),
        ref: PJ,
        style: {
          transform: CJ(WJ, ZJ.growOnClick),
          ...pJ(ZJ, cJ)
        },
        children: "+"
      })
    }

    function jJ(JJ, ZJ) {
      return JJ / ZJ + "px"
    }

    function IJ(JJ, ZJ, cJ, eJ) {
      return {
        ...AJ(JJ, ZJ, cJ),
        width: jJ(JJ.w, cJ),
        height: jJ(JJ.h, cJ),
        background: eJ
      }
    }

    function wJ(JJ, ZJ, cJ) {
      return {
        left: jJ(JJ.x, ZJ),
        top: jJ(JJ.y, ZJ),
        width: jJ(JJ.size, ZJ),
        height: jJ(JJ.size, ZJ),
        borderWidth: jJ(JJ.border, ZJ),
        borderColor: cJ,
        background: JJ.filled ? cJ : void 0
      }
    }
    const LJ = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function AJ(JJ, ZJ, cJ) {
      const [eJ, sJ] = JJ.arm ? LJ[JJ.arm] : [0, 0], nJ = Math.round(ZJ * cJ);
      return {
        left: jJ(JJ.x + eJ * nJ, cJ),
        top: jJ(JJ.y + sJ * nJ, cJ)
      }
    }

    function bJ(JJ) {
      return JJ.arm ? {
        "data-arm": JJ.arm,
        "data-x": JJ.x,
        "data-y": JJ.y
      } : {}
    }

    function EJ(JJ) {
      let {
        settings: ZJ,
        inPreview: cJ,
        inEditor: eJ,
        pressed: PJ = !1,
        spread: FJ,
        spreadRef: iJ
      } = JJ;
      const hJ = (0, nJ.useRef)(null),
        {
          box: CJ,
          dpr: tJ
        } = function(JJ) {
          const [ZJ, cJ] = (0, nJ.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, nJ.useLayoutEffect)((() => {
            const ZJ = JJ.current;
            if (!ZJ) return;
            const eJ = () => {
              const JJ = ZJ.getBoundingClientRect(),
                eJ = window.devicePixelRatio || 1;
              cJ((ZJ => ZJ.dpr === eJ && ZJ.box.left === JJ.left && ZJ.box.top === JJ.top && ZJ.box.width === JJ.width && ZJ.box.height === JJ.height ? ZJ : {
                box: {
                  left: JJ.left,
                  top: JJ.top,
                  width: JJ.width,
                  height: JJ.height
                },
                dpr: eJ
              }))
            };
            eJ();
            const sJ = new ResizeObserver(eJ);
            return sJ.observe(ZJ), window.addEventListener("resize", eJ), window.addEventListener("scroll", eJ, !0), () => {
              sJ.disconnect(), window.removeEventListener("resize", eJ), window.removeEventListener("scroll", eJ, !0)
            }
          }), [JJ]), ZJ
        }(hJ),
        gJ = (0, nJ.useRef)(tJ);
      gJ.current = tJ;
      const pJ = xJ(ZJ, tJ, PJ && ZJ.growOnClick ? RJ : 1),
        qJ = function(JJ, ZJ, cJ) {
          const eJ = Math.round((JJ.left + JJ.width / 2) * cJ - ZJ / 2),
            sJ = Math.round((JJ.top + JJ.height / 2) * cJ - ZJ / 2);
          return {
            x: eJ / cJ - JJ.left,
            y: sJ / cJ - JJ.top
          }
        }(CJ, pJ.cell, tJ),
        jJ = (0, WJ.l)(ZJ.color),
        LJ = (0, WJ.l)(ZJ.outlineColor),
        EJ = (0, nJ.useRef)(0);
      (0, nJ.useLayoutEffect)((() => {
        if (iJ) return iJ.current = JJ => {
          var ZJ;
          EJ.current = JJ, null === (ZJ = hJ.current) || void 0 === ZJ || ZJ.querySelectorAll("[data-arm]").forEach((ZJ => {
            Object.assign(ZJ.style, AJ(function(JJ) {
              return {
                x: Number(JJ.dataset.x),
                y: Number(JJ.dataset.y),
                arm: JJ.dataset.arm
              }
            }(ZJ), JJ, gJ.current))
          }))
        }, () => {
          iJ.current = null
        }
      }), [iJ]);
      const HJ = null !== FJ && void 0 !== FJ ? FJ : EJ.current;
      return (0, SJ.jsx)("div", {
        ref: hJ,
        className: sJ()("CrosshairShapes", {
          CrosshairInPreview: cJ,
          CrosshairInEditor: eJ || cJ,
          CrosshairSpreads: void 0 !== iJ
        }),
        children: (0, SJ.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qJ.x,
            top: qJ.y,
            opacity: ZJ.opacity / 100
          },
          children: (0, SJ.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [pJ.ringOutline && (0, SJ.jsx)("div", {
              className: "CrosshairRing",
              style: wJ(pJ.ringOutline, tJ, LJ)
            }), pJ.outlines.map(((JJ, ZJ) => (0, SJ.jsx)("div", {
              className: "CrosshairPart",
              ...bJ(JJ),
              style: IJ(JJ, HJ, tJ, LJ)
            }, `o${ZJ}`))), pJ.ring && (0, SJ.jsx)("div", {
              className: "CrosshairRing",
              style: wJ(pJ.ring, tJ, jJ)
            }), pJ.fills.map(((JJ, ZJ) => (0, SJ.jsx)("div", {
              className: "CrosshairPart",
              ...bJ(JJ),
              style: IJ(JJ, HJ, tJ, jJ)
            }, `f${ZJ}`)))]
          })
        })
      })
    }
  },
  35446: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ,
      h: () => gJ,
      i: () => tJ
    });
    var eJ = cJ(35436);
    const sJ = "XH1-",
      nJ = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      WJ = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      PJ = ["color", "outlineColor"],
      xJ = 1 + 3 * PJ.length + WJ.length + 1,
      FJ = Math.ceil(8 * xJ / Math.log2(62)),
      iJ = sJ.length + FJ;

    function hJ(JJ) {
      let ZJ = 90;
      for (const cJ of JJ) ZJ = 31 * ZJ + cJ & 255;
      return ZJ
    }
    const SJ = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      RJ = BigInt(SJ.length);

    function CJ(JJ, ZJ) {
      let cJ = 0n;
      for (const sJ of JJ) {
        const JJ = SJ.indexOf(sJ);
        if (JJ < 0) return null;
        cJ = cJ * RJ + BigInt(JJ)
      }
      if (cJ >> BigInt(8 * ZJ) !== 0n) return null;
      const eJ = [];
      for (let sJ = 0; sJ < ZJ; sJ++) eJ.unshift(Number(0xffn & cJ)), cJ >>= 8n;
      return eJ
    }

    function tJ(JJ) {
      let ZJ = "shapes" === JJ.style ? 1 : 0;
      nJ.forEach(((cJ, eJ) => {
        JJ[cJ] && (ZJ |= 1 << eJ + 1)
      }));
      const cJ = [ZJ];
      for (const sJ of PJ) {
        const ZJ = (0, eJ.h)(sJ, JJ[sJ]);
        cJ.push(ZJ >> 16 & 255, ZJ >> 8 & 255, 255 & ZJ)
      }
      for (const sJ of WJ) {
        const {
          min: ZJ,
          step: nJ
        } = eJ.c[sJ];
        cJ.push(Math.round(((0, eJ.h)(sJ, JJ[sJ]) - ZJ) / nJ))
      }
      return cJ.push(hJ(cJ)), sJ + function(JJ, ZJ) {
        let cJ = 0n;
        for (const sJ of JJ) cJ = cJ << 8n | BigInt(sJ);
        let eJ = "";
        for (let sJ = 0; sJ < ZJ; sJ++) eJ = SJ[Number(cJ % RJ)] + eJ, cJ /= RJ;
        return eJ
      }(cJ, FJ)
    }

    function gJ(JJ) {
      for (const ZJ of JJ.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${FJ}})`, "gi"))) {
        const JJ = pJ(CJ(ZJ[1], xJ));
        if (JJ) return JJ
      }
      return null
    }

    function pJ(JJ) {
      if (!JJ || JJ.length !== xJ || hJ(JJ.slice(0, -1)) !== JJ[JJ.length - 1]) return null;
      const ZJ = JJ[0],
        cJ = {
          ...eJ.e,
          style: 1 & ZJ ? "shapes" : "classic"
        };
      nJ.forEach(((JJ, eJ) => {
        cJ[JJ] = 0 !== (ZJ & 1 << eJ + 1)
      }));
      let sJ = 1;
      for (const eJ of PJ) cJ[eJ] = JJ[sJ] << 16 | JJ[sJ + 1] << 8 | JJ[sJ + 2], sJ += 3;
      for (const nJ of WJ) {
        const {
          min: ZJ,
          step: WJ
        } = eJ.c[nJ];
        cJ[nJ] = (0, eJ.h)(nJ, ZJ + JJ[sJ] * WJ), sJ++
      }
      return cJ
    }
  },
  35436: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      e: () => sJ,
      h: () => nJ,
      l: () => FJ,
      o: () => xJ,
      p: () => iJ,
      t: () => PJ,
      v: () => WJ
    });
    const eJ = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      sJ = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function nJ(JJ, ZJ) {
      var cJ;
      const {
        min: nJ,
        max: WJ,
        step: PJ
      } = eJ[JJ];
      if (!Number.isFinite(ZJ)) return sJ[JJ];
      const xJ = (null !== (cJ = String(PJ).split(".")[1]) && void 0 !== cJ ? cJ : "").length,
        FJ = Number((Math.round(ZJ / PJ) * PJ).toFixed(xJ));
      return Math.min(WJ, Math.max(nJ, FJ))
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = "number" === typeof cJ ? nJ(ZJ, cJ) : cJ;
      return {
        ...JJ,
        [ZJ]: eJ
      }
    }

    function PJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sJ).every((eJ => cJ.includes(eJ) || JJ[eJ] === ZJ[eJ]))
    }

    function xJ(JJ) {
      return PJ(JJ, sJ)
    }

    function FJ(JJ) {
      return `#${JJ.toString(16).padStart(6,"0")}`
    }

    function iJ(JJ) {
      const ZJ = /^#?([0-9a-f]{6})$/i.exec(JJ.trim());
      return ZJ ? parseInt(ZJ[1], 16) : null
    }
  },
  35454: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => hJ,
      g: () => SJ
    });
    var eJ = cJ(45),
      sJ = cJ(31),
      nJ = cJ(35446),
      WJ = cJ(35436);
    const PJ = "crosshairCode";
    let xJ = null;
    const FJ = new Set;

    function iJ() {
      if (null === xJ) {
        var JJ;
        const ZJ = sJ.k.getItem(PJ);
        xJ = null !== (JJ = "string" === typeof ZJ ? (0, nJ.h)(ZJ) : null) && void 0 !== JJ ? JJ : WJ.e
      }
      return xJ
    }

    function hJ(JJ) {
      xJ = JJ, (0, WJ.o)(JJ) ? sJ.k.removeItem(PJ) : sJ.k.setItem(PJ, (0, nJ.i)(JJ));
      for (const ZJ of FJ) ZJ()
    }

    function SJ() {
      const [JJ, ZJ] = (0, eJ.useState)(iJ);
      return (0, eJ.useEffect)((() => {
        const JJ = () => {
          ZJ(iJ())
        };
        return JJ(), cJ = JJ, FJ.add(cJ), () => {
          FJ.delete(cJ)
        };
        var cJ
      }), []), JJ
    }
  },
  10266: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      e: () => WJ
    });
    var eJ = cJ(171);
    class sJ {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(JJ) || this.marks.set(JJ, ZJ)
      }
      marked() {
        return eJ.M.flatMap((JJ => {
          var ZJ;
          const cJ = null !== (ZJ = this.marks.get(JJ)) && void 0 !== ZJ ? ZJ : nJ.marks.get(JJ);
          return void 0 === cJ ? [] : [
            [JJ, cJ]
          ]
        }))
      }
    }
    const nJ = new sJ;

    function WJ(JJ) {
      nJ.mark(JJ)
    }
  },
  38205: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ) {
      return !(cJ && !JJ.aimable) && (!ZJ || JJ.gun && "head" !== eJ)
    }

    function sJ(JJ) {
      return Math.max(.1 * JJ, 1)
    }

    function nJ(JJ, ZJ) {
      return !JJ && ZJ
    }
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => sJ,
      l: () => eJ
    })
  },
  38207: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      g: () => WJ
    });
    let eJ = null;
    const sJ = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      nJ = {
        crosshairAccuracy: JJ => {
          const ZJ = sJ.crosshairAccuracy.at(-1);
          ZJ ? ZJ.hook(JJ) : eJ = JJ
        },
        turnDamageIndicators: JJ => {
          var ZJ;
          null === (ZJ = sJ.turnDamageIndicators.at(-1)) || void 0 === ZJ || ZJ.hook(JJ)
        },
        turnSoundCues: JJ => {
          var ZJ;
          null === (ZJ = sJ.turnSoundCues.at(-1)) || void 0 === ZJ || ZJ.hook(JJ)
        }
      };

    function WJ(JJ, ZJ) {
      const cJ = {
          hook: ZJ
        },
        WJ = sJ[JJ];
      if (WJ.push(cJ), "crosshairAccuracy" === JJ && null !== eJ) {
        const JJ = eJ;
        eJ = null, nJ.crosshairAccuracy(JJ)
      }
      return () => {
        const JJ = WJ.indexOf(cJ); - 1 !== JJ && WJ.splice(JJ, 1)
      }
    }

    function PJ() {
      return nJ
    }
  },
  35427: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => sJ
    });
    var eJ = cJ(16);

    function sJ(JJ, ZJ) {
      return JJ && !ZJ
    }

    function nJ() {
      return sJ(eJ.d.get("isTouchScreen"), eJ.d.get("clientEscMenuOptions").touchActionButtons)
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
  37909: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => xJ,
      j: () => WJ
    });
    var eJ = cJ(640),
      sJ = cJ(2396);

    function nJ(JJ) {
      return JJ === (0, sJ.e)().Vk ? (0, sJ.e)().Yk : JJ
    }

    function WJ(JJ) {
      return !(0, eJ.G)(JJ) && nJ(JJ) === (0, sJ.e)().Yk
    }
    const PJ = "gravity";

    function xJ() {
      return (0, sJ.e)().physics[PJ][1]
    }
  },
  38003: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      InGameUi: () => EJ.e,
      LobbyLeaderboard: () => HJ.d,
      loadCharacterCustomisationUI: () => aJ,
      loadCharacterPreview: () => vJ,
      matchmakeAndPlay: () => GJ,
      matchmakeForAhead: () => PJ.e,
      setUpGame: () => zJ
    });
    var eJ = cJ(1273),
      sJ = cJ(150),
      nJ = cJ(16),
      WJ = cJ(38008),
      PJ = cJ(38015),
      xJ = cJ(2113),
      FJ = cJ(38053);

    function iJ() {
      return !1 !== xJ.b.get("canCustomiseChar")
    }
    let hJ = !1;
    var SJ = cJ(1385),
      RJ = cJ(5495),
      CJ = cJ(1278),
      tJ = cJ(259),
      gJ = cJ(4897),
      pJ = cJ(5487),
      qJ = cJ(10258);

    function jJ() {
      return function(JJ) {
        var ZJ;
        return !0 !== (null === JJ || void 0 === JJ ? void 0 : JJ.saveData) && !/2g$/.test(null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.effectiveType) && void 0 !== ZJ ? ZJ : "")
      }(navigator.connection)
    }

    function IJ() {
      return {
        joinStarted: pJ.e,
        language: CJ.d.get().getCurrentLanguageCode()
      }
    }

    function wJ() {
      return new Promise((JJ => {
        (0, RJ.r)(JJ)
      }))
    }

    function LJ() {
      (0, pJ.e)() || (0, qJ.loadWasmPlayAhead)().catch((JJ => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", JJ)
      }))
    }
    var AJ = cJ(4764),
      bJ = cJ(795);
    var EJ = cJ(38068),
      HJ = cJ(38494);

    function aJ() {
      return cJ.e(252).then((() => cJ(45423)))
    }

    function vJ() {
      return cJ.e(611).then((() => cJ(45428)))
    }
    async function zJ() {
      return await async function() {
        if ((0, RJ.d)()) {
          if (jJ()) try {
            await (0, RJ.q)("wasm loads ahead");
            const JJ = await (0, qJ.importClientLoad)();
            await Promise.race([JJ.startLoadAheadOfJoin(IJ()), wJ()]), await (0, RJ.q)("wasm previews");
            const {
              pagePreviews: ZJ
            } = await Promise.all([cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(158), cJ.e(246), cJ.e(245), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(161), cJ.e(243), cJ.e(72)]).then((() => cJ(45433)));
            ZJ().prefetch((0, RJ.d)() ? RJ.q : void 0)
          } catch (JJ) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", JJ)
          }
          await wJ()
        }
      }(), (0, qJ.loadWasmPreviews)()
    }
    hJ || (hJ = !0, document.addEventListener("keydown", (JJ => {
      (0, FJ.b)(JJ, iJ)
    }))), jJ() && (0, gJ.g)((() => {
      (0, pJ.e)() || (0, qJ.importClientLoad)().then((async JJ => {
        if ((0, pJ.e)()) return;
        const ZJ = JJ.startLoadAheadOfJoin(IJ());
        (0, tJ.d)((() => {
          (0, pJ.e)() || JJ.probeWebgl2AheadOfJoin()
        })), await ZJ, (0, tJ.d)(LJ)
      }), (JJ => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", JJ)
      }))
    }));
    const QJ = nJ.d.get("router");
    null === QJ ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function JJ(ZJ) {
      if ((0, bJ.d)(ZJ.state.location.pathname)) return void(0, qJ.loadWasmPlay)().catch((() => {}));
      const cJ = ZJ.subscribe((eJ => {
        (0, bJ.d)(eJ.location.pathname) && (cJ(), (0, AJ.f)().then((() => {
          JJ(ZJ)
        })))
      }))
    }(QJ), (0, WJ.e)();
    const VJ = (0, PJ.d)((async function(JJ, ZJ) {
      let {
        place: cJ,
        userContext: nJ,
        direct: WJ,
        matchedAt: PJ,
        rematch: xJ
      } = JJ;
      const FJ = WJ ? 1 / 0 : PJ;
      let iJ;
      try {
        iJ = await (0, qJ.loadWasmPlay)()
      } catch (hJ) {
        return console.error("The wasm client did not load:", hJ), (0, SJ.p)({
          websocketUrl: null
        }), eJ.b.errorWithCode(String(hJ), sJ.j.CONNECT_TO_GAME_SERVER, {
          error: hJ,
          severity: ZJ.aborted ? "low" : "medium",
          QJ: ZJ.aborted
        })
      }
      return iJ.playWasmGame({
        userContext: nJ,
        place: cJ,
        matchedAt: FJ,
        rematch: xJ
      }, ZJ)
    }));

    function GJ() {
      return (0, qJ.loadWasmPlay)().catch((() => {})), VJ(...arguments)
    }
  },
  10258: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      importClientLoad: () => hJ,
      loadWasmPlay: () => CJ,
      loadWasmPlayAhead: () => tJ,
      loadWasmPreviews: () => gJ
    });
    var eJ = cJ(4468),
      sJ = cJ(3260),
      nJ = cJ(2315),
      WJ = cJ(5469),
      PJ = cJ(4847),
      xJ = cJ(5487),
      FJ = cJ(10266);
    let iJ = null;

    function hJ() {
      return Promise.all([cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(161), cJ.e(256), cJ.e(71)]).then((() => cJ(42647)))
    }

    function SJ() {
      return Promise.all([cJ.e(88), cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(223), cJ.e(161), cJ.e(251), cJ.e(243), cJ.e(103), cJ.e(247), cJ.e(256), cJ.e(76)]).then((() => cJ(42841)))
    }

    function RJ() {
      Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(105), cJ.e(102), cJ.e(307), cJ.e(127), cJ.e(281), cJ.e(255), cJ.e(247), cJ.e(55)]).then((() => cJ(42981))).catch((() => {}))
    }

    function CJ() {
      return WJ.e.cancelDownloadForJoin(), (0, PJ.c)(), (0, sJ.d)(), (0, xJ.f)(), (0, nJ.j)(), RJ(), hJ().then((JJ => {
        let {
          startJoinLoad: ZJ
        } = JJ;
        ZJ()
      }), (() => {})), iJ ??= SJ().then((JJ => ((0, FJ.e)("phase_chunk"), JJ.startWasmPlay(), (0, FJ.e)("phase_start"), JJ.followPageUiPack((JJ => {
        eJ.e.showGamePack(JJ)
      })), JJ)), (JJ => {
        throw iJ = null, JJ
      })), iJ
    }

    function tJ() {
      return RJ(), cJ.e(132).then((() => cJ(43023))).catch((() => {})), SJ().then((() => {
        (0, FJ.e)("phase_chunk")
      }))
    }

    function gJ() {
      return SJ().then((JJ => {
        JJ.startWasmPreviews(), JJ.prefetchWasmPreviews()
      }))
    }
  },
  37883: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => bJ
    });
    var eJ = cJ(37888),
      sJ = cJ(186),
      nJ = cJ(5730),
      WJ = cJ(37894),
      PJ = cJ(37902),
      xJ = cJ(37955),
      FJ = cJ(37909),
      iJ = cJ(387),
      hJ = cJ.n(iJ),
      SJ = cJ(2396),
      RJ = cJ(37946),
      CJ = cJ(18),
      tJ = cJ(16),
      gJ = cJ(37912),
      pJ = cJ(37916),
      qJ = cJ(37918),
      jJ = cJ(37927),
      IJ = cJ(37940);
    const wJ = new Set(["note"]);
    const LJ = {
      stop: () => LJ,
      fade: () => LJ,
      rate: () => LJ,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => LJ,
      setPannerAttr: () => LJ,
      setPosition: () => LJ
    };
    class AJ {
      constructor(JJ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new xJ.g, this._howl = (0, PJ.countDecodesAs)(new nJ.Howl({
          src: [...(0, eJ.q)(JJ).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = this._howl.play(WJ.b);
        JJ && this._howl.loop(!0, ZJ);
        let cJ = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ZJ);
        const eJ = {
          stop: () => {
            var JJ;
            return null === (JJ = this.liveHowl()) || void 0 === JJ || JJ.stop(ZJ), eJ
          },
          fade: (JJ, cJ, sJ) => {
            var nJ;
            return null === (nJ = this.liveHowl()) || void 0 === nJ || nJ.fade(JJ, cJ, sJ, ZJ), eJ
          },
          rate: JJ => {
            var cJ;
            return null === (cJ = this.liveHowl()) || void 0 === cJ || cJ.rate(JJ, ZJ), eJ
          },
          stopsAtOnce: () => this._howl.playing(ZJ) && !this._howl._playLock,
          isAlive: () => {
            const JJ = this._howl._soundById(ZJ);
            return !this._loadFailed && !!JJ && !JJ._ended
          },
          getDurationMs: () => this._howl._soundById(ZJ) ? 1e3 * this._howl.duration(ZJ) / this._howl.rate(ZJ) : 0,
          getVolume: () => cJ * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => cJ,
          setRelativeVolume: JJ => {
            var sJ;
            if (JJ > 1) throw new Error("Volume should be <= 1");
            return cJ = tJ.d.get("soundOnFromAd") ? JJ : 0, null === (sJ = this.liveHowl()) || void 0 === sJ || sJ.volume(Math.min(1, cJ * this._volumeMultiplier.getTotalMultipliedVal()), ZJ), eJ
          },
          setPannerAttr: JJ => {
            let {
              coneInnerAngle: cJ,
              coneOuterAngle: sJ = 360,
              coneOuterGain: nJ,
              distanceModel: WJ,
              maxDistance: PJ,
              panningModel: xJ,
              refDistance: FJ,
              rolloffFactor: iJ
            } = JJ;
            return this._setPannerAttr({
              id: ZJ,
              coneInnerAngle: cJ,
              coneOuterAngle: sJ,
              coneOuterGain: nJ,
              distanceModel: WJ,
              maxDistance: PJ,
              panningModel: xJ,
              refDistance: FJ,
              rolloffFactor: iJ
            }), eJ
          },
          setPosition: JJ => {
            var cJ;
            return null === (cJ = this.liveHowl()) || void 0 === cJ || cJ.pos(JJ[2], JJ[1], JJ[0], ZJ), eJ
          }
        };
        return eJ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, WJ.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(JJ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", JJ), this._howl.volume(JJ)
      }
      _setPannerAttr(JJ) {
        let {
          id: ZJ,
          coneInnerAngle: cJ = 360,
          coneOuterAngle: eJ = 360,
          coneOuterGain: sJ = 0,
          distanceModel: nJ = "inverse",
          maxDistance: WJ = 1e3,
          panningModel: PJ = "HRTF",
          refDistance: xJ = RJ.f,
          rolloffFactor: FJ = 1
        } = JJ;
        const iJ = this.liveHowl();
        if (null === iJ) return;
        iJ.pannerAttr({
          coneOuterAngle: eJ
        }, ZJ);
        const hJ = {
          coneInnerAngle: cJ,
          coneOuterAngle: eJ,
          coneOuterGain: sJ,
          distanceModel: nJ,
          maxDistance: WJ,
          panningModel: PJ,
          refDistance: xJ,
          rolloffFactor: FJ
        };
        iJ.pannerAttr(hJ, ZJ)
      }
    }
    const bJ = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new gJ.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, CJ.j.subscribe("appManagerUpdated|soundVolume", (JJ => {
          const ZJ = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const cJ of ZJ) cJ.setGlobalVolume(JJ)
        }))
      }
      play(JJ, ZJ) {
        var cJ;
        let nJ, WJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (cJ = (0, SJ.e)()) || void 0 === cJ ? void 0 : cJ.Yk,
          PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RJ.d,
          xJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RJ.f,
          iJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var CJ;
        (0, SJ.e)() ? nJ = !!Array.isArray(WJ) || (0, FJ.d)(WJ) !== (null === (CJ = (0, SJ.e)()) || void 0 === CJ ? void 0 : CJ.Yk): nJ = !1;
        const tJ = (0, eJ.f)(JJ),
          pJ = this.loadSound(nJ ? this.spatialSounds : this.stereoSounds, JJ);
        if (!nJ) {
          const JJ = pJ.play(iJ);
          return JJ.setRelativeVolume(ZJ), JJ
        }
        const qJ = (0, SJ.e)(),
          jJ = Array.isArray(WJ) ? WJ : qJ.aE.vI(WJ),
          AJ = qJ.aE.vI(qJ.Yk);
        if (!jJ || hJ().sqrDist(jJ, AJ) > PJ * PJ) return LJ;
        let bJ;
        if (!iJ) {
          if (!this.spatialVoices.admit({
              group: wJ.has(tJ) ? null : (0, gJ.i)(JJ),
              loudness: (0, gJ.e)(ZJ, hJ().NW(jJ, AJ), xJ),
              startMs: performance.now(),
              getDurationMs: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.getDurationMs()) && void 0 !== JJ ? JJ : 0
              },
              isAlive: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.isAlive()) && void 0 !== JJ && JJ
              },
              canStop: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = bJ) || void 0 === ZJ ? void 0 : ZJ.stopsAtOnce()) && void 0 !== JJ && JJ
              },
              stop: () => {
                var JJ;
                null === (JJ = bJ) || void 0 === JJ || JJ.stop()
              }
            })) return LJ
        }
        return bJ = pJ.play(iJ), bJ.setRelativeVolume(ZJ), bJ.setPannerAttr({
          refDistance: xJ
        }), bJ.setPosition([jJ[0], jJ[1] + sJ.h.Ip * sJ.h.playerEyeToHeightRatio, jJ[2]]), !iJ && (0, IJ.i)() && (0, IJ.h)(tJ, JJ, jJ[0] - AJ[0], jJ[2] - AJ[2]), bJ
      }
      preload(JJ) {
        const ZJ = (0, eJ.l)(JJ) ? [JJ] : (0, eJ.r)(JJ);
        if (0 === ZJ.length) throw new Error(`Invalid sound name ${JJ} (no sound has it or starts with it)`);
        for (const cJ of ZJ) this.loadSound(this.stereoSounds, cJ)
      }
      preloadAtIdle(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jJ.d;
        const cJ = JJ.filter((JJ => !this.idlePreloads.has(JJ)));
        for (const sJ of cJ) this.idlePreloads.add(sJ);
        const eJ = this.idlePreloadGeneration;
        (0, qJ.d)(cJ, {
          ...ZJ,
          QJ: () => eJ !== this.idlePreloadGeneration,
          fetchFile: JJ => {
            this.idlePreloads.delete(JJ);
            try {
              return this.preload(JJ), Promise.resolve()
            } catch (ZJ) {
              return Promise.reject(ZJ)
            }
          }
        })
      }
      loadSound(JJ, ZJ) {
        const cJ = JJ[ZJ];
        if (cJ) return cJ;
        const sJ = this.makeSound(JJ, ZJ);
        for (const WJ of null !== (nJ = (0, eJ.m)(ZJ)) && void 0 !== nJ ? nJ : []) {
          var nJ;
          JJ[WJ] || this.makeSound(JJ, WJ)
        }
        return sJ
      }
      makeSound(JJ, ZJ) {
        (0, jJ.f)(ZJ);
        const cJ = new AJ(ZJ);
        return cJ.setGlobalVolume(tJ.d.get("soundVolume")), JJ[ZJ] = cJ, cJ
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const JJ of [this.stereoSounds, this.spatialSounds])
          for (const [ZJ, cJ] of Object.entries(JJ)) !pJ.c.has((0, eJ.f)(ZJ)) && cJ.loaded() && (cJ.unloadOnceIdle(), delete JJ[ZJ])
      }
    }
  },
  37688: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => LJ,
      d: () => aJ,
      g: () => vJ,
      j: () => zJ
    });
    var eJ = cJ(37694),
      sJ = cJ(8030),
      nJ = cJ(8106),
      WJ = cJ(37698),
      PJ = cJ(37700),
      xJ = cJ(37705),
      FJ = cJ(8440),
      iJ = cJ(8570),
      hJ = cJ(37714),
      SJ = cJ(8789),
      RJ = cJ(7870),
      CJ = cJ(9051),
      tJ = cJ(37722),
      gJ = cJ(37725),
      pJ = cJ(9084),
      qJ = cJ(37732),
      jJ = cJ(37741),
      IJ = cJ(378);
    const wJ = {
        redTeam: nJ.h,
        blueTeam: gJ.g,
        greenTeam: jJ.g,
        yellowTeam: pJ.f,
        cyanTeam: xJ.e,
        whiteTeam: RJ.faPlus,
        pinkTeam: iJ.g,
        grayTeam: hJ.d,
        blackTeam: tJ.e,
        orangeTeam: qJ.f,
        lilacTeam: WJ.e,
        purpleTeam: SJ.f,
        magentaTeam: PJ.g,
        brownTeam: eJ.f,
        limeTeam: sJ.faBolt,
        lightGrayTeam: FJ.e,
        lightBlueTeam: CJ.f
      },
      LJ = Object.fromEntries(Object.values(wJ).map((JJ => [AJ(JJ), JJ])));

    function AJ(JJ) {
      return `team-${JJ.iconName}`
    }
    const bJ = new Map;
    for (const [QJ, VJ] of Object.entries(wJ)) {
      const JJ = AJ(VJ),
        ZJ = IJ.L[QJ];
      ZJ && bJ.set(ZJ.toLowerCase(), {
        icon: JJ,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let EJ = !1;
    const HJ = new Set;

    function aJ(JJ) {
      if (JJ !== EJ) {
        EJ = JJ;
        for (const JJ of HJ) JJ()
      }
    }

    function vJ(JJ) {
      var ZJ;
      return "string" === typeof JJ && EJ && null !== (ZJ = bJ.get(JJ.toLowerCase())) && void 0 !== ZJ ? ZJ : null
    }

    function zJ(JJ) {
      return HJ.add(JJ), () => {
        HJ.delete(JJ)
      }
    }
  },
  37753: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => gJ,
      D: () => pJ,
      H: () => jJ,
      b: () => sJ,
      c: () => RJ,
      e: () => WJ,
      i: () => CJ,
      j: () => qJ,
      m: () => SJ,
      o: () => IJ,
      r: () => nJ,
      v: () => iJ,
      w: () => hJ,
      z: () => tJ
    });
    var eJ = cJ(2040);
    const sJ = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function nJ(JJ) {
      return (0, eJ.s)(JJ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function WJ(JJ, ZJ) {
      const {
        numLines: cJ,
        charsPerLine: eJ
      } = sJ[ZJ];
      return wJ(JJ, cJ, eJ, !1)
    }
    const PJ = 7 / 8,
      xJ = .25,
      FJ = 8;

    function iJ(JJ, ZJ) {
      return {
        width: Math.min(JJ, FJ) - 2 * xJ,
        height: Math.min(ZJ, FJ) - 2 * xJ
      }
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = iJ(JJ, ZJ),
        {
          numLines: nJ,
          charsPerLine: WJ
        } = sJ[cJ];
      return {
        numLines: Math.max(1, Math.floor(nJ / PJ * eJ.height)),
        charsPerLine: Math.max(1, Math.floor(WJ * eJ.width))
      }
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      const {
        numLines: sJ,
        charsPerLine: nJ
      } = hJ(cJ, eJ, ZJ);
      return wJ(JJ, sJ, nJ, !1)
    }
    const RJ = 32e3;

    function CJ(JJ) {
      return JJ.slice(0, RJ)
    }
    const tJ = 512e3,
      gJ = 64,
      pJ = tJ;

    function qJ(JJ, ZJ) {
      const cJ = Math.max(0, pJ - ZJ),
        eJ = Math.min(tJ, cJ);
      return JJ.slice(0, eJ)
    }
    const jJ = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Mi: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function IJ(JJ, ZJ) {
      const {
        numLines: cJ,
        charsPerLine: eJ
      } = jJ[ZJ];
      return wJ(JJ, cJ, eJ, !1)
    }

    function wJ(JJ, ZJ, cJ, eJ, sJ) {
      (sJ || eJ) && (JJ = JJ.slice(0, null !== sJ && void 0 !== sJ ? sJ : ZJ * cJ));
      const nJ = JJ.split("\n");
      if (nJ.length > ZJ && nJ.splice(ZJ, nJ.length - ZJ), !eJ)
        for (let WJ = 0; WJ < nJ.length; WJ++) {
          const JJ = nJ[WJ];
          JJ.length > cJ && (nJ[WJ] = JJ.substring(0, cJ), nJ.length < ZJ && nJ.splice(WJ + 1, 0, JJ.substring(cJ)))
        }
      return nJ.join("\n")
    }
  },
  38313: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
      return JJ.name === ZJ.name && ((null === (cJ = JJ.attributes) || void 0 === cJ || null === (eJ = cJ.customAttributes) || void 0 === eJ ? void 0 : eJ.stackKey) === (null === (sJ = ZJ.attributes) || void 0 === sJ || null === (nJ = sJ.customAttributes) || void 0 === nJ ? void 0 : nJ.stackKey) && (!0 !== (null === (WJ = JJ.attributes) || void 0 === WJ || null === (PJ = WJ.customAttributes) || void 0 === PJ ? void 0 : PJ.unstackable) && !0 !== (null === (xJ = ZJ.attributes) || void 0 === xJ || null === (FJ = xJ.customAttributes) || void 0 === FJ ? void 0 : FJ.unstackable)))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  5932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(5875);
    const sJ = "Air",
      nJ = Object.freeze(new eJ.f(sJ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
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
  7537: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      f: () => xJ,
      i: () => nJ,
      k: () => FJ,
      o: () => eJ,
      r: () => PJ
    });
    let eJ = function(JJ) {
        return JJ[JJ.DEFAULT = 0] = "DEFAULT", JJ[JJ.BOAT = 1] = "BOAT", JJ[JJ.GLIDER = 2] = "GLIDER", JJ[JJ.BALLOON = 3] = "BALLOON", JJ[JJ.SLEEPING = 4] = "SLEEPING", JJ[JJ.RIDING_MOB = 5] = "RIDING_MOB", JJ[JJ.CAR = 6] = "CAR", JJ[JJ.HOVERCRAFT = 7] = "HOVERCRAFT", JJ
      }({}),
      sJ = function(JJ) {
        return JJ[JJ.WOOD = 0] = "WOOD", JJ[JJ.OBSIDIAN = 1] = "OBSIDIAN", JJ[JJ.SPEED = 2] = "SPEED", JJ
      }({}),
      nJ = function(JJ) {
        return JJ[JJ.WOOD = 0] = "WOOD", JJ[JJ.IRON = 1] = "IRON", JJ[JJ.GOLD = 2] = "GOLD", JJ[JJ.DIAMOND = 3] = "DIAMOND", JJ
      }({}),
      WJ = function(JJ) {
        return JJ[JJ.YELLOW = 0] = "YELLOW", JJ[JJ.WHITE = 1] = "WHITE", JJ[JJ.RED = 2] = "RED", JJ[JJ.PURPLE = 3] = "PURPLE", JJ[JJ.PINK = 4] = "PINK", JJ[JJ.ORANGE = 5] = "ORANGE", JJ[JJ.MAGENTA = 6] = "MAGENTA", JJ[JJ.LIME = 7] = "LIME", JJ[JJ.LIGHT_GRAY = 8] = "LIGHT_GRAY", JJ[JJ.LIGHT_BLUE = 9] = "LIGHT_BLUE", JJ[JJ.GREEN = 10] = "GREEN", JJ[JJ.GRAY = 11] = "GRAY", JJ[JJ.CYAN = 12] = "CYAN", JJ[JJ.BROWN = 13] = "BROWN", JJ[JJ.BLUE = 14] = "BLUE", JJ[JJ.BLACK = 15] = "BLACK", JJ
      }({}),
      PJ = function(JJ) {
        return JJ[JJ.ROTATION_1 = 0] = "ROTATION_1", JJ[JJ.ROTATION_2 = 1] = "ROTATION_2", JJ[JJ.ROTATION_3 = 2] = "ROTATION_3", JJ[JJ.ROTATION_4 = 3] = "ROTATION_4", JJ
      }({}),
      xJ = function(JJ) {
        return JJ[JJ.KART = 0] = "KART", JJ[JJ.OFF_ROADER = 1] = "OFF_ROADER", JJ[JJ.CAR = 2] = "CAR", JJ[JJ.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", JJ[JJ.ARMORED_CAR = 4] = "ARMORED_CAR", JJ[JJ.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", JJ[JJ.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", JJ[JJ.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", JJ
      }({});
    eJ.DEFAULT, eJ.BOAT, sJ.SPEED, eJ.GLIDER, nJ.DIAMOND, eJ.BALLOON, WJ.BLACK, eJ.SLEEPING, PJ.ROTATION_4, eJ.RIDING_MOB, eJ.CAR, xJ.MOONSTONE_MINING_DRILL, eJ.HOVERCRAFT;
    let FJ = function(JJ) {
      return JJ[JJ.NORMAL = 0] = "NORMAL", JJ[JJ.GLIDING = 1] = "GLIDING", JJ[JJ.FLOATING = 2] = "FLOATING", JJ
    }({})
  },
  35444: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);