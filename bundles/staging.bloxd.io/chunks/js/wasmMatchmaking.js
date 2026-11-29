export const id = 75;
export const ids = [75, 186];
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
  38151: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => NX,
      g: () => SX
    });
    CX(35465);
    var fX = CX(58),
      aX = CX(1585),
      nX = CX(2140),
      AX = CX(2188),
      oX = CX(23),
      iX = CX(3460),
      LX = CX(38155),
      cX = CX(38163),
      dX = CX(35451),
      hX = CX(35462),
      PX = CX(35482),
      GX = CX(1373);
    const NX = (0, fX.memo)((function() {
      var XX;
      const {
        isTouchScreen: RX,
        clientEscMenuOptions: CX,
        scriptedCameraFacing: nX,
        crosshairShownOverride: NX,
        crosshairGameView: bX
      } = (0, oX.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), QX = (0, iX.k)("gunshotOrigin"), TX = (0, fX.useRef)(null), uX = (0, fX.useRef)(!1), [jX, zX] = (0, fX.useState)(eX);
      (0, aX.c)("cameraZoomSet", zX), (0, fX.useEffect)((() => {
        zX(eX())
      }), []);
      const WX = (0, AX.h)("heldItemAim"),
        JX = WX.gun,
        pX = (0, PX.e)(),
        BX = (0, fX.useRef)(pX);
      BX.current = pX;
      const [VX, MX] = (0, fX.useState)(!1);
      (0, fX.useEffect)((() => (0, cX.e)("crosshairAccuracy", SX)), []), (0, aX.c)("mouseState", (XX => {
        let {
          isDown: RX
        } = XX;
        uX.current = RX, TX.current && (TX.current.style.transform = (0, hX.c)(RX, BX.current.growOnClick)), "shapes" === BX.current.style && MX(RX)
      }));
      const UX = (0, dX.g)(RX, CX.touchActionButtons);
      return (null !== (XX = (0, LX.b)(bX, NX)) && void 0 !== XX ? XX : (0, LX.e)(WX, jX > 1, UX, QX)) ? "movement" === nX || "cursor" === nX ? null : (0, GX.jsxs)(GX.Fragment, {
        children: [JX && (0, GX.jsx)(ZX, {
          custom: pX.forGuns && "shapes" === pX.style ? pX : null,
          touch: RX
        }), !JX && (0, GX.jsx)(hX.b, {
          settings: pX,
          touch: RX,
          pressRef: TX,
          pressed: "shapes" === pX.style ? VX : uX.current
        })]
      }) : null
    }));

    function eX() {
      return nX.gameBridge.lookup("cameraZoom", null)
    }
    const bX = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      QX = {
        current: null
      },
      TX = {
        current: null
      };
    let uX = 0,
      jX = 0;

    function SX(XX) {
      jX = XX, bX[0].current || QX.current || TX.current ? WX(XX) : uX = XX
    }

    function zX(XX) {
      return ((0, LX.d)(XX) - (0, LX.d)(0)) * window.innerHeight / 100
    }

    function WX(XX) {
      var RX;
      if (null === (RX = TX.current) || void 0 === RX || RX.call(TX, zX(XX)), bX[0].current) {
        const RX = `${(0,LX.d)(XX)}vh`;
        bX[0].current.style.transform = `translateX(calc(0px - ${RX}))`, bX[1].current.style.transform = `translateX(calc(0px + ${RX}))`, bX[2].current.style.transform = `translateY(calc(0px - ${RX}))`, bX[3].current.style.transform = `translateY(calc(0px + ${RX}))`
      }
      QX.current && (QX.current.style.filter = `blur(${Math.round(XX/10)}px)`)
    }

    function ZX(XX) {
      let {
        custom: RX,
        touch: CX
      } = XX;
      const nX = (0, aX.d)("aimingOverlay", "none"),
        AX = "1.2vh",
        oX = "0.3vh";
      (0, fX.useEffect)((() => {
        uX && WX(uX)
      }), []);
      const iX = (0, fX.useRef)(null !== RX);
      return (0, fX.useLayoutEffect)((() => {
        var XX;
        RX ? null === (XX = TX.current) || void 0 === XX || XX.call(TX, zX(jX)) : iX.current && WX(jX);
        iX.current = null !== RX
      }), [RX]), (0, GX.jsxs)(GX.Fragment, {
        children: ["sniper" === nX && (0, GX.jsxs)("div", {
          ref: QX,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, GX.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, GX.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, GX.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, GX.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, GX.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === nX ? 0 : 1
          },
          children: [RX && (0, GX.jsx)(hX.b, {
            settings: RX,
            touch: CX,
            spreadRef: TX
          }), !RX && (0, GX.jsxs)(GX.Fragment, {
            children: [(0, GX.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: AX,
                height: oX,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: bX[0]
            }), (0, GX.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: AX,
                height: oX,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: bX[1]
            }), (0, GX.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: oX,
                height: AX,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: bX[2]
            }), (0, GX.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: oX,
                height: AX,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: bX[3]
            })]
          })]
        })]
      })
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
  35462: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => NX,
      c: () => GX
    });
    CX(35465);
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(35454);

    function oX(XX, RX) {
      return Math.max(1, Math.round(XX * RX))
    }

    function iX(XX, RX) {
      const CX = RX * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        fX = function(XX, RX) {
          if (XX.lines) return oX(XX.lineThickness, RX) % 2;
          if (XX.dot) return oX(XX.dotSize, RX) % 2;
          return LX(XX, RX) % 2
        }(XX, RX),
        aX = cX(XX.lineThickness * CX, fX),
        nX = oX(XX.lineLength, CX),
        AX = Math.round(XX.gap * CX),
        iX = XX.outline > 0 ? oX(XX.outline, CX) : 0,
        hX = [];
      if (XX.lines && (hX.push({
          x: aX + AX,
          y: 0,
          w: nX,
          h: aX,
          arm: "right"
        }), hX.push({
          x: -AX - nX,
          y: 0,
          w: nX,
          h: aX,
          arm: "left"
        }), hX.push({
          x: 0,
          y: aX + AX,
          w: aX,
          h: nX,
          arm: "down"
        }), XX.tStyle || hX.push({
          x: 0,
          y: -AX - nX,
          w: aX,
          h: nX,
          arm: "up"
        }), 0 === AX && hX.push({
          x: 0,
          y: 0,
          w: aX,
          h: aX
        })), XX.dot) {
        const RX = cX(XX.dotSize * CX, fX),
          nX = XX.lines && 0 === AX && XX.dotSize > XX.lineThickness ? Math.max(RX, aX + 2) : RX,
          oX = (aX - nX) / 2;
        hX.push({
          x: oX,
          y: oX,
          w: nX,
          h: nX
        })
      }
      const PX = hX.map((XX => ({
        ...XX,
        x: XX.x - iX,
        y: XX.y - iX,
        w: XX.w + 2 * iX,
        h: XX.h + 2 * iX
      })));
      let GX = null,
        NX = null;
      if (XX.circle) {
        const RX = oX(XX.circleThickness, CX),
          nX = function(XX, RX) {
            return XX + (XX % 2 === RX ? 0 : 1)
          }(LX(XX, CX), fX),
          AX = (aX - nX) / 2;
        GX = dX(AX, nX, RX), iX > 0 && (NX = dX(AX - iX, nX + 2 * iX, RX + 2 * iX))
      }
      return {
        cell: aX,
        fills: hX,
        outlines: iX > 0 ? PX : [],
        ring: GX,
        ringOutline: NX
      }
    }

    function LX(XX, RX) {
      return Math.round(XX.circleRadius * RX * 2 + oX(XX.circleThickness, RX))
    }

    function cX(XX, RX) {
      return Math.max(2 - RX, 2 * Math.round((XX - RX) / 2) + RX)
    }

    function dX(XX, RX, CX) {
      const fX = 2 * CX >= RX - 1;
      return {
        x: XX,
        y: XX,
        size: RX,
        border: Math.min(CX, Math.floor(RX / 2)),
        filled: fX
      }
    }
    var hX = CX(1373);
    const PX = 1.4;

    function GX(XX, RX) {
      return XX && RX ? `scale(${PX})` : "scale(1)"
    }

    function NX(XX) {
      return "classic" === XX.settings.style ? (0, hX.jsx)(QX, {
        ...XX
      }) : (0, hX.jsx)(ZX, {
        ...XX
      })
    }
    const eX = .125;

    function bX(XX, RX) {
      const CX = {};
      if (XX.color !== AX.g.color && (CX.color = (0, AX.l)(XX.color)), XX.opacity !== AX.g.opacity && (CX.opacity = XX.opacity / 100), XX.outline !== AX.g.outline || XX.outlineColor !== AX.g.outlineColor) {
        const RX = XX.outline,
          fX = (0, AX.l)(XX.outlineColor);
        CX.textShadow = RX > 0 ? `-${RX}px 0 ${fX}, 0 ${RX}px ${fX}, ${RX}px 0 ${fX}, 0 -${RX}px ${fX}` : "none"
      }
      if (XX.size !== AX.g.size) {
        const fX = XX.size / 100;
        CX.fontSize = RX ? `calc(max(1.3rem, 18px) * ${fX})` : `calc(1.3rem * ${fX})`, CX.marginTop = `-${eX}em`, CX.transformOrigin = `50% calc(50% + ${eX}em)`
      }
      return CX
    }

    function QX(XX) {
      let {
        settings: RX,
        touch: CX,
        inPreview: fX,
        inEditor: nX,
        pressed: AX = !1,
        pressRef: oX
      } = XX;
      return (0, hX.jsx)("div", {
        className: aX()("Crosshair", {
          Touch: CX,
          CrosshairInPreview: fX,
          CrosshairInEditor: nX || fX
        }),
        ref: oX,
        style: {
          transform: GX(AX, RX.growOnClick),
          ...bX(RX, CX)
        },
        children: "+"
      })
    }

    function TX(XX, RX) {
      return XX / RX + "px"
    }

    function uX(XX, RX, CX, fX) {
      return {
        ...zX(XX, RX, CX),
        width: TX(XX.w, CX),
        height: TX(XX.h, CX),
        background: fX
      }
    }

    function jX(XX, RX, CX) {
      return {
        left: TX(XX.x, RX),
        top: TX(XX.y, RX),
        width: TX(XX.size, RX),
        height: TX(XX.size, RX),
        borderWidth: TX(XX.border, RX),
        borderColor: CX,
        background: XX.filled ? CX : void 0
      }
    }
    const SX = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function zX(XX, RX, CX) {
      const [fX, aX] = XX.arm ? SX[XX.arm] : [0, 0], nX = Math.round(RX * CX);
      return {
        left: TX(XX.x + fX * nX, CX),
        top: TX(XX.y + aX * nX, CX)
      }
    }

    function WX(XX) {
      return XX.arm ? {
        "data-arm": XX.arm,
        "data-x": XX.x,
        "data-y": XX.y
      } : {}
    }

    function ZX(XX) {
      let {
        settings: RX,
        inPreview: CX,
        inEditor: fX,
        pressed: oX = !1,
        spread: LX,
        spreadRef: cX
      } = XX;
      const dX = (0, nX.useRef)(null),
        {
          box: GX,
          dpr: NX
        } = function(XX) {
          const [RX, CX] = (0, nX.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, nX.useLayoutEffect)((() => {
            const RX = XX.current;
            if (!RX) return;
            const fX = () => {
              const XX = RX.getBoundingClientRect(),
                fX = window.devicePixelRatio || 1;
              CX((RX => RX.dpr === fX && RX.box.left === XX.left && RX.box.top === XX.top && RX.box.width === XX.width && RX.box.height === XX.height ? RX : {
                box: {
                  left: XX.left,
                  top: XX.top,
                  width: XX.width,
                  height: XX.height
                },
                dpr: fX
              }))
            };
            fX();
            const aX = new ResizeObserver(fX);
            return aX.observe(RX), window.addEventListener("resize", fX), window.addEventListener("scroll", fX, !0), () => {
              aX.disconnect(), window.removeEventListener("resize", fX), window.removeEventListener("scroll", fX, !0)
            }
          }), [XX]), RX
        }(dX),
        eX = (0, nX.useRef)(NX);
      eX.current = NX;
      const bX = iX(RX, NX, oX && RX.growOnClick ? PX : 1),
        QX = function(XX, RX, CX) {
          const fX = Math.round((XX.left + XX.width / 2) * CX - RX / 2),
            aX = Math.round((XX.top + XX.height / 2) * CX - RX / 2);
          return {
            x: fX / CX - XX.left,
            y: aX / CX - XX.top
          }
        }(GX, bX.cell, NX),
        TX = (0, AX.l)(RX.color),
        SX = (0, AX.l)(RX.outlineColor),
        ZX = (0, nX.useRef)(0);
      (0, nX.useLayoutEffect)((() => {
        if (cX) return cX.current = XX => {
          var RX;
          ZX.current = XX, null === (RX = dX.current) || void 0 === RX || RX.querySelectorAll("[data-arm]").forEach((RX => {
            Object.assign(RX.style, zX(function(XX) {
              return {
                x: Number(XX.dataset.x),
                y: Number(XX.dataset.y),
                arm: XX.dataset.arm
              }
            }(RX), XX, eX.current))
          }))
        }, () => {
          cX.current = null
        }
      }), [cX]);
      const JX = null !== LX && void 0 !== LX ? LX : ZX.current;
      return (0, hX.jsx)("div", {
        ref: dX,
        className: aX()("CrosshairShapes", {
          CrosshairInPreview: CX,
          CrosshairInEditor: fX || CX,
          CrosshairSpreads: void 0 !== cX
        }),
        children: (0, hX.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: QX.x,
            top: QX.y,
            opacity: RX.opacity / 100
          },
          children: (0, hX.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bX.ringOutline && (0, hX.jsx)("div", {
              className: "CrosshairRing",
              style: jX(bX.ringOutline, NX, SX)
            }), bX.outlines.map(((XX, RX) => (0, hX.jsx)("div", {
              className: "CrosshairPart",
              ...WX(XX),
              style: uX(XX, JX, NX, SX)
            }, `o${RX}`))), bX.ring && (0, hX.jsx)("div", {
              className: "CrosshairRing",
              style: jX(bX.ring, NX, TX)
            }), bX.fills.map(((XX, RX) => (0, hX.jsx)("div", {
              className: "CrosshairPart",
              ...WX(XX),
              style: uX(XX, JX, NX, TX)
            }, `f${RX}`)))]
          })
        })
      })
    }
  },
  35474: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      f: () => eX,
      i: () => NX
    });
    var fX = CX(35454);
    const aX = "XH1-",
      nX = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      AX = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      oX = ["color", "outlineColor"],
      iX = 1 + 3 * oX.length + AX.length + 1,
      LX = Math.ceil(8 * iX / Math.log2(62)),
      cX = aX.length + LX;

    function dX(XX) {
      let RX = 90;
      for (const CX of XX) RX = 31 * RX + CX & 255;
      return RX
    }
    const hX = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      PX = BigInt(hX.length);

    function GX(XX, RX) {
      let CX = 0n;
      for (const aX of XX) {
        const XX = hX.indexOf(aX);
        if (XX < 0) return null;
        CX = CX * PX + BigInt(XX)
      }
      if (CX >> BigInt(8 * RX) !== 0n) return null;
      const fX = [];
      for (let aX = 0; aX < RX; aX++) fX.unshift(Number(0xffn & CX)), CX >>= 8n;
      return fX
    }

    function NX(XX) {
      let RX = "shapes" === XX.style ? 1 : 0;
      nX.forEach(((CX, fX) => {
        XX[CX] && (RX |= 1 << fX + 1)
      }));
      const CX = [RX];
      for (const aX of oX) {
        const RX = (0, fX.j)(aX, XX[aX]);
        CX.push(RX >> 16 & 255, RX >> 8 & 255, 255 & RX)
      }
      for (const aX of AX) {
        const {
          min: RX,
          step: nX
        } = fX.c[aX];
        CX.push(Math.round(((0, fX.j)(aX, XX[aX]) - RX) / nX))
      }
      return CX.push(dX(CX)), aX + function(XX, RX) {
        let CX = 0n;
        for (const aX of XX) CX = CX << 8n | BigInt(aX);
        let fX = "";
        for (let aX = 0; aX < RX; aX++) fX = hX[Number(CX % PX)] + fX, CX /= PX;
        return fX
      }(CX, LX)
    }

    function eX(XX) {
      for (const RX of XX.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${LX}})`, "gi"))) {
        const XX = bX(GX(RX[1], iX));
        if (XX) return XX
      }
      return null
    }

    function bX(XX) {
      if (!XX || XX.length !== iX || dX(XX.slice(0, -1)) !== XX[XX.length - 1]) return null;
      const RX = XX[0],
        CX = {
          ...fX.g,
          style: 1 & RX ? "shapes" : "classic"
        };
      nX.forEach(((XX, fX) => {
        CX[XX] = 0 !== (RX & 1 << fX + 1)
      }));
      let aX = 1;
      for (const fX of oX) CX[fX] = XX[aX] << 16 | XX[aX + 1] << 8 | XX[aX + 2], aX += 3;
      for (const nX of AX) {
        const {
          min: RX,
          step: AX
        } = fX.c[nX];
        CX[nX] = (0, fX.j)(nX, RX + XX[aX] * AX), aX++
      }
      return CX
    }
  },
  35454: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      g: () => aX,
      j: () => nX,
      l: () => LX,
      m: () => iX,
      p: () => cX,
      q: () => oX,
      r: () => AX
    });
    const fX = {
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
      aX = Object.freeze({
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

    function nX(XX, RX) {
      var CX;
      const {
        min: nX,
        max: AX,
        step: oX
      } = fX[XX];
      if (!Number.isFinite(RX)) return aX[XX];
      const iX = (null !== (CX = String(oX).split(".")[1]) && void 0 !== CX ? CX : "").length,
        LX = Number((Math.round(RX / oX) * oX).toFixed(iX));
      return Math.min(AX, Math.max(nX, LX))
    }

    function AX(XX, RX, CX) {
      const fX = "number" === typeof CX ? nX(RX, CX) : CX;
      return {
        ...XX,
        [RX]: fX
      }
    }

    function oX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aX).every((fX => CX.includes(fX) || XX[fX] === RX[fX]))
    }

    function iX(XX) {
      return oX(XX, aX)
    }

    function LX(XX) {
      return `#${XX.toString(16).padStart(6,"0")}`
    }

    function cX(XX) {
      const RX = /^#?([0-9a-f]{6})$/i.exec(XX.trim());
      return RX ? parseInt(RX[1], 16) : null
    }
  },
  35482: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      e: () => hX
    });
    var fX = CX(58),
      aX = CX(34),
      nX = CX(35474),
      AX = CX(35454);
    const oX = "crosshairCode";
    let iX = null;
    const LX = new Set;

    function cX() {
      if (null === iX) {
        var XX;
        const RX = aX.k.getItem(oX);
        iX = null !== (XX = "string" === typeof RX ? (0, nX.f)(RX) : null) && void 0 !== XX ? XX : AX.g
      }
      return iX
    }

    function dX(XX) {
      iX = XX, (0, AX.m)(XX) ? aX.k.removeItem(oX) : aX.k.setItem(oX, (0, nX.i)(XX));
      for (const RX of LX) RX()
    }

    function hX() {
      const [XX, RX] = (0, fX.useState)(cX);
      return (0, fX.useEffect)((() => {
        const XX = () => {
          RX(cX())
        };
        return XX(), CX = XX, LX.add(CX), () => {
          LX.delete(CX)
        };
        var CX
      }), []), XX
    }
  },
  10157: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      d: () => AX
    });
    var fX = CX(202);
    class aX {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(XX) || this.marks.set(XX, RX)
      }
      marked() {
        return fX.T.flatMap((XX => {
          var RX;
          const CX = null !== (RX = this.marks.get(XX)) && void 0 !== RX ? RX : nX.marks.get(XX);
          return void 0 === CX ? [] : [
            [XX, CX]
          ]
        }))
      }
    }
    const nX = new aX;

    function AX(XX) {
      nX.mark(XX)
    }
  },
  38155: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX) {
      return !(CX && !XX.aimable) && (!RX || XX.gun && "head" !== fX)
    }

    function aX(XX) {
      return Math.max(.1 * XX, 1)
    }

    function nX(XX, RX) {
      return !XX && RX
    }
    CX.d(RX, {
      b: () => nX,
      d: () => aX,
      e: () => fX
    })
  },
  38163: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      e: () => AX
    });
    let fX = null;
    const aX = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      nX = {
        crosshairAccuracy: XX => {
          const RX = aX.crosshairAccuracy.at(-1);
          RX ? RX.hook(XX) : fX = XX
        },
        turnDamageIndicators: XX => {
          var RX;
          null === (RX = aX.turnDamageIndicators.at(-1)) || void 0 === RX || RX.hook(XX)
        },
        turnSoundCues: XX => {
          var RX;
          null === (RX = aX.turnSoundCues.at(-1)) || void 0 === RX || RX.hook(XX)
        }
      };

    function AX(XX, RX) {
      const CX = {
          hook: RX
        },
        AX = aX[XX];
      if (AX.push(CX), "crosshairAccuracy" === XX && null !== fX) {
        const XX = fX;
        fX = null, nX.crosshairAccuracy(XX)
      }
      return () => {
        const XX = AX.indexOf(CX); - 1 !== XX && AX.splice(XX, 1)
      }
    }

    function oX() {
      return nX
    }
  },
  35451: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      g: () => aX
    });
    var fX = CX(23);

    function aX(XX, RX) {
      return XX && !RX
    }

    function nX() {
      return aX(fX.d.get("isTouchScreen"), fX.d.get("clientEscMenuOptions").touchActionButtons)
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
  37854: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => iX,
      i: () => AX
    });
    var fX = CX(685),
      aX = CX(2458);

    function nX(XX) {
      return XX === (0, aX.f)().JF ? (0, aX.f)().kF : XX
    }

    function AX(XX) {
      return !(0, fX.E)(XX) && nX(XX) === (0, aX.f)().kF
    }
    const oX = "gravity";

    function iX() {
      return (0, aX.f)().physics[oX][1]
    }
  },
  37959: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      InGameUi: () => ZX.c,
      LobbyLeaderboard: () => JX.d,
      loadCharacterCustomisationUI: () => pX,
      loadCharacterPreview: () => BX,
      matchmakeAndPlay: () => FX,
      matchmakeForAhead: () => oX.h,
      setUpGame: () => VX
    });
    var fX = CX(1332),
      aX = CX(177),
      nX = CX(23),
      AX = CX(37964),
      oX = CX(37973),
      iX = CX(2165),
      LX = CX(38012);

    function cX() {
      return !1 !== iX.d.get("canCustomiseChar")
    }
    let dX = !1;
    var hX = CX(1459),
      PX = CX(5373),
      GX = CX(1335),
      NX = CX(266),
      eX = CX(4814),
      bX = CX(5367),
      QX = CX(10150);

    function TX() {
      return function(XX) {
        var RX;
        return !0 !== (null === XX || void 0 === XX ? void 0 : XX.saveData) && !/2g$/.test(null !== (RX = null === XX || void 0 === XX ? void 0 : XX.effectiveType) && void 0 !== RX ? RX : "")
      }(navigator.connection)
    }

    function uX() {
      return {
        joinStarted: bX.d,
        language: GX.d.get().getCurrentLanguageCode()
      }
    }

    function jX() {
      return new Promise((XX => {
        (0, PX.w)(XX)
      }))
    }

    function SX() {
      (0, bX.d)() || (0, QX.loadWasmPlayAhead)().catch((XX => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", XX)
      }))
    }
    var zX = CX(4674),
      WX = CX(846);
    var ZX = CX(38026),
      JX = CX(38470);

    function pX() {
      return CX.e(252).then((() => CX(45481)))
    }

    function BX() {
      return CX.e(611).then((() => CX(45487)))
    }
    async function VX() {
      return await async function() {
        if ((0, PX.f)()) {
          if (TX()) try {
            await (0, PX.t)("wasm loads ahead");
            const XX = await (0, QX.importClientLoad)();
            await Promise.race([XX.startLoadAheadOfJoin(uX()), jX()]), await (0, PX.t)("wasm previews");
            const {
              pagePreviews: RX
            } = await Promise.all([CX.e(177), CX.e(91), CX.e(225), CX.e(158), CX.e(246), CX.e(245), CX.e(244), CX.e(223), CX.e(50), CX.e(161), CX.e(243), CX.e(72)]).then((() => CX(45493)));
            RX().prefetch((0, PX.f)() ? PX.t : void 0)
          } catch (XX) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", XX)
          }
          await jX()
        }
      }(), (0, QX.loadWasmPreviews)()
    }
    dX || (dX = !0, document.addEventListener("keydown", (XX => {
      (0, LX.b)(XX, cX)
    }))), TX() && (0, eX.e)((() => {
      (0, bX.d)() || (0, QX.importClientLoad)().then((async XX => {
        if ((0, bX.d)()) return;
        const RX = XX.startLoadAheadOfJoin(uX());
        (0, NX.c)((() => {
          (0, bX.d)() || XX.probeWebgl2AheadOfJoin()
        })), await RX, (0, NX.c)(SX)
      }), (XX => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", XX)
      }))
    }));
    const MX = nX.d.get("router");
    null === MX ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function XX(RX) {
      if ((0, WX.c)(RX.state.location.pathname)) return void(0, QX.loadWasmPlay)().catch((() => {}));
      const CX = RX.subscribe((fX => {
        (0, WX.c)(fX.location.pathname) && (CX(), (0, zX.d)().then((() => {
          XX(RX)
        })))
      }))
    }(MX), (0, AX.e)();
    const UX = (0, oX.d)((async function(XX, RX) {
      let {
        place: CX,
        userContext: nX,
        direct: AX,
        matchedAt: oX,
        rematch: iX
      } = XX;
      const LX = AX ? 1 / 0 : oX;
      let cX;
      try {
        cX = await (0, QX.loadWasmPlay)()
      } catch (dX) {
        return console.error("The wasm client did not load:", dX), (0, hX.n)({
          websocketUrl: null
        }), fX.d.errorWithCode(String(dX), aX.l.CONNECT_TO_GAME_SERVER, {
          error: dX,
          severity: RX.aborted ? "low" : "medium",
          MX: RX.aborted
        })
      }
      return cX.playWasmGame({
        userContext: nX,
        place: CX,
        matchedAt: LX,
        rematch: iX
      }, RX)
    }));

    function FX() {
      return (0, QX.loadWasmPlay)().catch((() => {})), UX(...arguments)
    }
  },
  10150: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      importClientLoad: () => dX,
      loadWasmPlay: () => GX,
      loadWasmPlayAhead: () => NX,
      loadWasmPreviews: () => eX
    });
    var fX = CX(4389),
      aX = CX(3255),
      nX = CX(2364),
      AX = CX(5346),
      oX = CX(4750),
      iX = CX(5367),
      LX = CX(10157);
    let cX = null;

    function dX() {
      return Promise.all([CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(161), CX.e(256), CX.e(71)]).then((() => CX(42663)))
    }

    function hX() {
      return Promise.all([CX.e(88), CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(223), CX.e(161), CX.e(251), CX.e(243), CX.e(103), CX.e(247), CX.e(256), CX.e(76)]).then((() => CX(42867)))
    }

    function PX() {
      Promise.all([CX.e(85), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(105), CX.e(102), CX.e(307), CX.e(127), CX.e(281), CX.e(255), CX.e(247), CX.e(55)]).then((() => CX(43017))).catch((() => {}))
    }

    function GX() {
      return AX.b.cancelDownloadForJoin(), (0, oX.e)(), (0, aX.h)(), (0, iX.e)(), (0, nX.g)(), PX(), dX().then((XX => {
        let {
          startJoinLoad: RX
        } = XX;
        RX()
      }), (() => {})), cX ??= hX().then((XX => ((0, LX.d)("phase_chunk"), XX.startWasmPlay(), (0, LX.d)("phase_start"), XX.followPageUiPack((XX => {
        fX.d.showGamePack(XX)
      })), XX)), (XX => {
        throw cX = null, XX
      })), cX
    }

    function NX() {
      return PX(), CX.e(132).then((() => CX(43052))).catch((() => {})), hX().then((() => {
        (0, LX.d)("phase_chunk")
      }))
    }

    function eX() {
      return hX().then((XX => {
        XX.startWasmPreviews(), XX.prefetchWasmPreviews()
      }))
    }
  },
  37837: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => WX
    });
    var fX = CX(37839),
      aX = CX(210),
      nX = CX(5599),
      AX = CX(37846),
      oX = CX(37849),
      iX = CX(37899),
      LX = CX(37854),
      cX = CX(408),
      dX = CX.n(cX),
      hX = CX(2458),
      PX = CX(37890),
      GX = CX(27),
      NX = CX(23),
      eX = CX(37859),
      bX = CX(37867),
      QX = CX(37872),
      TX = CX(37877),
      uX = CX(37885);
    const jX = new Set(["note"]);
    const SX = {
      stop: () => SX,
      fade: () => SX,
      rate: () => SX,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => SX,
      setPannerAttr: () => SX,
      setPosition: () => SX
    };
    class zX {
      constructor(XX) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new iX.g, this._howl = (0, oX.countDecodesAs)(new nX.Howl({
          src: [...(0, fX.u)(XX).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = this._howl.play(AX.e);
        XX && this._howl.loop(!0, RX);
        let CX = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), RX);
        const fX = {
          stop: () => {
            var XX;
            return null === (XX = this.liveHowl()) || void 0 === XX || XX.stop(RX), fX
          },
          fade: (XX, CX, aX) => {
            var nX;
            return null === (nX = this.liveHowl()) || void 0 === nX || nX.fade(XX, CX, aX, RX), fX
          },
          rate: XX => {
            var CX;
            return null === (CX = this.liveHowl()) || void 0 === CX || CX.rate(XX, RX), fX
          },
          stopsAtOnce: () => this._howl.playing(RX) && !this._howl._playLock,
          isAlive: () => {
            const XX = this._howl._soundById(RX);
            return !this._loadFailed && !!XX && !XX._ended
          },
          getDurationMs: () => this._howl._soundById(RX) ? 1e3 * this._howl.duration(RX) / this._howl.rate(RX) : 0,
          getVolume: () => CX * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => CX,
          setRelativeVolume: XX => {
            var aX;
            if (XX > 1) throw new Error("Volume should be <= 1");
            return CX = NX.d.get("soundOnFromAd") ? XX : 0, null === (aX = this.liveHowl()) || void 0 === aX || aX.volume(Math.min(1, CX * this._volumeMultiplier.getTotalMultipliedVal()), RX), fX
          },
          setPannerAttr: XX => {
            let {
              coneInnerAngle: CX,
              coneOuterAngle: aX = 360,
              coneOuterGain: nX,
              distanceModel: AX,
              maxDistance: oX,
              panningModel: iX,
              refDistance: LX,
              rolloffFactor: cX
            } = XX;
            return this._setPannerAttr({
              id: RX,
              coneInnerAngle: CX,
              coneOuterAngle: aX,
              coneOuterGain: nX,
              distanceModel: AX,
              maxDistance: oX,
              panningModel: iX,
              refDistance: LX,
              rolloffFactor: cX
            }), fX
          },
          setPosition: XX => {
            var CX;
            return null === (CX = this.liveHowl()) || void 0 === CX || CX.pos(XX[2], XX[1], XX[0], RX), fX
          }
        };
        return fX
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AX.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(XX) {
        this._volumeMultiplier.setMultiplierType("globalVolume", XX), this._howl.volume(XX)
      }
      _setPannerAttr(XX) {
        let {
          id: RX,
          coneInnerAngle: CX = 360,
          coneOuterAngle: fX = 360,
          coneOuterGain: aX = 0,
          distanceModel: nX = "inverse",
          maxDistance: AX = 1e3,
          panningModel: oX = "HRTF",
          refDistance: iX = PX.g,
          rolloffFactor: LX = 1
        } = XX;
        const cX = this.liveHowl();
        if (null === cX) return;
        cX.pannerAttr({
          coneOuterAngle: fX
        }, RX);
        const dX = {
          coneInnerAngle: CX,
          coneOuterAngle: fX,
          coneOuterGain: aX,
          distanceModel: nX,
          maxDistance: AX,
          panningModel: oX,
          refDistance: iX,
          rolloffFactor: LX
        };
        cX.pannerAttr(dX, RX)
      }
    }
    const WX = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new eX.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, GX.j.subscribe("appManagerUpdated|soundVolume", (XX => {
          const RX = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const CX of RX) CX.setGlobalVolume(XX)
        }))
      }
      play(XX, RX) {
        var CX;
        let nX, AX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (CX = (0, hX.f)()) || void 0 === CX ? void 0 : CX.kF,
          oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PX.d,
          iX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PX.g,
          cX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var GX;
        (0, hX.f)() ? nX = !!Array.isArray(AX) || (0, LX.e)(AX) !== (null === (GX = (0, hX.f)()) || void 0 === GX ? void 0 : GX.kF): nX = !1;
        const NX = (0, fX.m)(XX),
          bX = this.loadSound(nX ? this.spatialSounds : this.stereoSounds, XX);
        if (!nX) {
          const XX = bX.play(cX);
          return XX.setRelativeVolume(RX), XX
        }
        const QX = (0, hX.f)(),
          TX = Array.isArray(AX) ? AX : QX.PJ.iW(AX),
          zX = QX.PJ.iW(QX.kF);
        if (!TX || dX().sqrDist(TX, zX) > oX * oX) return SX;
        let WX;
        if (!cX) {
          if (!this.spatialVoices.admit({
              group: jX.has(NX) ? null : (0, eX.f)(XX),
              loudness: (0, eX.e)(RX, dX().FA(TX, zX), iX),
              startMs: performance.now(),
              getDurationMs: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.getDurationMs()) && void 0 !== XX ? XX : 0
              },
              isAlive: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.isAlive()) && void 0 !== XX && XX
              },
              canStop: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.stopsAtOnce()) && void 0 !== XX && XX
              },
              stop: () => {
                var XX;
                null === (XX = WX) || void 0 === XX || XX.stop()
              }
            })) return SX
        }
        return WX = bX.play(cX), WX.setRelativeVolume(RX), WX.setPannerAttr({
          refDistance: iX
        }), WX.setPosition([TX[0], TX[1] + aX.d.Nb * aX.d.playerEyeToHeightRatio, TX[2]]), !cX && (0, uX.h)() && (0, uX.f)(NX, XX, TX[0] - zX[0], TX[2] - zX[2]), WX
      }
      preload(XX) {
        const RX = (0, fX.s)(XX) ? [XX] : (0, fX.y)(XX);
        if (0 === RX.length) throw new Error(`Invalid sound name ${XX} (no sound has it or starts with it)`);
        for (const CX of RX) this.loadSound(this.stereoSounds, CX)
      }
      preloadAtIdle(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TX.d;
        const CX = XX.filter((XX => !this.idlePreloads.has(XX)));
        for (const aX of CX) this.idlePreloads.add(aX);
        const fX = this.idlePreloadGeneration;
        (0, QX.e)(CX, {
          ...RX,
          MX: () => fX !== this.idlePreloadGeneration,
          fetchFile: XX => {
            this.idlePreloads.delete(XX);
            try {
              return this.preload(XX), Promise.resolve()
            } catch (RX) {
              return Promise.reject(RX)
            }
          }
        })
      }
      loadSound(XX, RX) {
        const CX = XX[RX];
        if (CX) return CX;
        const aX = this.makeSound(XX, RX);
        for (const AX of null !== (nX = (0, fX.t)(RX)) && void 0 !== nX ? nX : []) {
          var nX;
          XX[AX] || this.makeSound(XX, AX)
        }
        return aX
      }
      makeSound(XX, RX) {
        (0, TX.e)(RX);
        const CX = new zX(RX);
        return CX.setGlobalVolume(NX.d.get("soundVolume")), XX[RX] = CX, CX
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const XX of [this.stereoSounds, this.spatialSounds])
          for (const [RX, CX] of Object.entries(XX)) !bX.d.has((0, fX.m)(RX)) && CX.loaded() && (CX.unloadOnceIdle(), delete XX[RX])
      }
    }
  },
  37663: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => SX,
      e: () => pX,
      g: () => BX,
      h: () => VX
    });
    var fX = CX(37668),
      aX = CX(7899),
      nX = CX(7970),
      AX = CX(37673),
      oX = CX(37680),
      iX = CX(37689),
      LX = CX(8306),
      cX = CX(8439),
      dX = CX(37694),
      hX = CX(8649),
      PX = CX(7770),
      GX = CX(8924),
      NX = CX(37698),
      eX = CX(37705),
      bX = CX(8942),
      QX = CX(37711),
      TX = CX(37714),
      uX = CX(395);
    const jX = {
        redTeam: nX.e,
        blueTeam: eX.h,
        greenTeam: TX.g,
        yellowTeam: bX.c,
        cyanTeam: iX.d,
        whiteTeam: PX.faPlus,
        pinkTeam: cX.d,
        grayTeam: dX.e,
        blackTeam: NX.e,
        orangeTeam: QX.e,
        lilacTeam: AX.e,
        purpleTeam: hX.h,
        magentaTeam: oX.c,
        brownTeam: fX.g,
        limeTeam: aX.faBolt,
        lightGrayTeam: LX.e,
        lightBlueTeam: GX.g
      },
      SX = Object.fromEntries(Object.values(jX).map((XX => [zX(XX), XX])));

    function zX(XX) {
      return `team-${XX.iconName}`
    }
    const WX = new Map;
    for (const [MX, UX] of Object.entries(jX)) {
      const XX = zX(UX),
        RX = uX.T[MX];
      RX && WX.set(RX.toLowerCase(), {
        icon: XX,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ZX = !1;
    const JX = new Set;

    function pX(XX) {
      if (XX !== ZX) {
        ZX = XX;
        for (const XX of JX) XX()
      }
    }

    function BX(XX) {
      var RX;
      return "string" === typeof XX && ZX && null !== (RX = WX.get(XX.toLowerCase())) && void 0 !== RX ? RX : null
    }

    function VX(XX) {
      return JX.add(XX), () => {
        JX.delete(XX)
      }
    }
  },
  37719: (XX, RX, CX) => {
    CX.d(RX, {
      D: () => eX,
      G: () => bX,
      K: () => TX,
      b: () => aX,
      c: () => PX,
      f: () => AX,
      h: () => GX,
      l: () => QX,
      o: () => hX,
      q: () => uX,
      s: () => nX,
      v: () => cX,
      y: () => dX,
      z: () => NX
    });
    var fX = CX(2110);
    const aX = [{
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

    function nX(XX) {
      return (0, fX.w)(XX.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function AX(XX, RX) {
      const {
        numLines: CX,
        charsPerLine: fX
      } = aX[RX];
      return jX(XX, CX, fX, !1)
    }
    const oX = 7 / 8,
      iX = .25,
      LX = 8;

    function cX(XX, RX) {
      return {
        width: Math.min(XX, LX) - 2 * iX,
        height: Math.min(RX, LX) - 2 * iX
      }
    }

    function dX(XX, RX, CX) {
      const fX = cX(XX, RX),
        {
          numLines: nX,
          charsPerLine: AX
        } = aX[CX];
      return {
        numLines: Math.max(1, Math.floor(nX / oX * fX.height)),
        charsPerLine: Math.max(1, Math.floor(AX * fX.width))
      }
    }

    function hX(XX, RX, CX, fX) {
      const {
        numLines: aX,
        charsPerLine: nX
      } = dX(CX, fX, RX);
      return jX(XX, aX, nX, !1)
    }
    const PX = 32e3;

    function GX(XX) {
      return XX.slice(0, PX)
    }
    const NX = 512e3,
      eX = 64,
      bX = NX;

    function QX(XX, RX) {
      const CX = Math.max(0, bX - RX),
        fX = Math.min(NX, CX);
      return XX.slice(0, fX)
    }
    const TX = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      yc: {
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

    function uX(XX, RX) {
      const {
        numLines: CX,
        charsPerLine: fX
      } = TX[RX];
      return jX(XX, CX, fX, !1)
    }

    function jX(XX, RX, CX, fX, aX) {
      (aX || fX) && (XX = XX.slice(0, null !== aX && void 0 !== aX ? aX : RX * CX));
      const nX = XX.split("\n");
      if (nX.length > RX && nX.splice(RX, nX.length - RX), !fX)
        for (let AX = 0; AX < nX.length; AX++) {
          const XX = nX[AX];
          XX.length > CX && (nX[AX] = XX.substring(0, CX), nX.length < RX && nX.splice(AX + 1, 0, XX.substring(CX)))
        }
      return nX.join("\n")
    }
  },
  38300: (XX, RX, CX) => {
    function fX(XX, RX) {
      var CX, fX, aX, nX, AX, oX, iX, LX;
      return XX.name === RX.name && ((null === (CX = XX.attributes) || void 0 === CX || null === (fX = CX.customAttributes) || void 0 === fX ? void 0 : fX.stackKey) === (null === (aX = RX.attributes) || void 0 === aX || null === (nX = aX.customAttributes) || void 0 === nX ? void 0 : nX.stackKey) && (!0 !== (null === (AX = XX.attributes) || void 0 === AX || null === (oX = AX.customAttributes) || void 0 === oX ? void 0 : oX.unstackable) && !0 !== (null === (iX = RX.attributes) || void 0 === iX || null === (LX = iX.customAttributes) || void 0 === LX ? void 0 : LX.unstackable)))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  5786: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => nX
    });
    var fX = CX(5745);
    const aX = "Air",
      nX = Object.freeze(new fX.f(aX, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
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
  7402: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      f: () => aX,
      j: () => iX,
      l: () => nX,
      o: () => LX,
      p: () => fX,
      t: () => oX
    });
    let fX = function(XX) {
        return XX[XX.DEFAULT = 0] = "DEFAULT", XX[XX.BOAT = 1] = "BOAT", XX[XX.GLIDER = 2] = "GLIDER", XX[XX.BALLOON = 3] = "BALLOON", XX[XX.SLEEPING = 4] = "SLEEPING", XX[XX.RIDING_MOB = 5] = "RIDING_MOB", XX[XX.CAR = 6] = "CAR", XX[XX.HOVERCRAFT = 7] = "HOVERCRAFT", XX
      }({}),
      aX = function(XX) {
        return XX[XX.WOOD = 0] = "WOOD", XX[XX.OBSIDIAN = 1] = "OBSIDIAN", XX[XX.SPEED = 2] = "SPEED", XX
      }({}),
      nX = function(XX) {
        return XX[XX.WOOD = 0] = "WOOD", XX[XX.IRON = 1] = "IRON", XX[XX.GOLD = 2] = "GOLD", XX[XX.DIAMOND = 3] = "DIAMOND", XX
      }({}),
      AX = function(XX) {
        return XX[XX.YELLOW = 0] = "YELLOW", XX[XX.WHITE = 1] = "WHITE", XX[XX.RED = 2] = "RED", XX[XX.PURPLE = 3] = "PURPLE", XX[XX.PINK = 4] = "PINK", XX[XX.ORANGE = 5] = "ORANGE", XX[XX.MAGENTA = 6] = "MAGENTA", XX[XX.LIME = 7] = "LIME", XX[XX.LIGHT_GRAY = 8] = "LIGHT_GRAY", XX[XX.LIGHT_BLUE = 9] = "LIGHT_BLUE", XX[XX.GREEN = 10] = "GREEN", XX[XX.GRAY = 11] = "GRAY", XX[XX.CYAN = 12] = "CYAN", XX[XX.BROWN = 13] = "BROWN", XX[XX.BLUE = 14] = "BLUE", XX[XX.BLACK = 15] = "BLACK", XX
      }({}),
      oX = function(XX) {
        return XX[XX.ROTATION_1 = 0] = "ROTATION_1", XX[XX.ROTATION_2 = 1] = "ROTATION_2", XX[XX.ROTATION_3 = 2] = "ROTATION_3", XX[XX.ROTATION_4 = 3] = "ROTATION_4", XX
      }({}),
      iX = function(XX) {
        return XX[XX.KART = 0] = "KART", XX[XX.OFF_ROADER = 1] = "OFF_ROADER", XX[XX.CAR = 2] = "CAR", XX[XX.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", XX[XX.ARMORED_CAR = 4] = "ARMORED_CAR", XX[XX.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", XX[XX.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", XX[XX.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", XX
      }({});
    fX.DEFAULT, fX.BOAT, aX.SPEED, fX.GLIDER, nX.DIAMOND, fX.BALLOON, AX.BLACK, fX.SLEEPING, oX.ROTATION_4, fX.RIDING_MOB, fX.CAR, iX.MOONSTONE_MINING_DRILL, fX.HOVERCRAFT;
    let LX = function(XX) {
      return XX[XX.NORMAL = 0] = "NORMAL", XX[XX.GLIDING = 1] = "GLIDING", XX[XX.FLOATING = 2] = "FLOATING", XX
    }({})
  },
  35465: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);