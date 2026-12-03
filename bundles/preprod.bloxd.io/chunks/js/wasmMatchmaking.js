export const id = 82;
export const ids = [82, 192];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  39988: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => LU,
      e: () => sU
    });
    FU(36698);
    var tU = FU(55),
      aU = FU(1789),
      gU = FU(2400),
      pU = FU(2453),
      nU = FU(22),
      NU = FU(3888),
      dU = FU(39997),
      AU = FU(40004),
      oU = FU(36680),
      WU = FU(36691),
      KU = FU(36706),
      xU = FU(1548);
    const LU = (0, tU.memo)((function() {
      var UU;
      const {
        isTouchScreen: uU,
        clientEscMenuOptions: FU,
        scriptedCameraFacing: gU,
        crosshairShownOverride: LU,
        crosshairGameView: bU
      } = (0, nU.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), qU = (0, NU.i)("gunshotOrigin"), CU = (0, tU.useRef)(null), vU = (0, tU.useRef)(!1), [iU, GU] = (0, tU.useState)(eU);
      (0, aU.d)("cameraZoomSet", GU), (0, tU.useEffect)((() => {
        GU(eU())
      }), []);
      const PU = (0, pU.h)("heldItemAim"),
        EU = PU.gun,
        yU = (0, KU.h)(),
        cU = (0, tU.useRef)(yU);
      cU.current = yU;
      const [zU, JU] = (0, tU.useState)(!1);
      (0, tU.useEffect)((() => (0, AU.d)("crosshairAccuracy", sU)), []), (0, aU.d)("mouseState", (UU => {
        let {
          isDown: uU
        } = UU;
        vU.current = uU, CU.current && (CU.current.style.transform = (0, WU.f)(uU, cU.current.growOnClick)), "shapes" === cU.current.style && JU(uU)
      }));
      const SU = (0, oU.f)(uU, FU.touchActionButtons);
      return (null !== (UU = (0, dU.e)(bU, LU)) && void 0 !== UU ? UU : (0, dU.m)(PU, iU > 1, SU, qU)) ? "movement" === gU || "cursor" === gU ? null : (0, xU.jsxs)(xU.Fragment, {
        children: [EU && (0, xU.jsx)(hU, {
          custom: yU.forGuns && "shapes" === yU.style ? yU : null,
          touch: uU
        }), !EU && (0, xU.jsx)(WU.c, {
          settings: yU,
          touch: uU,
          pressRef: CU,
          pressed: "shapes" === yU.style ? zU : vU.current
        })]
      }) : null
    }));

    function eU() {
      return gU.gameBridge.lookup("cameraZoom", null)
    }
    const bU = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      qU = {
        current: null
      },
      CU = {
        current: null
      };
    let vU = 0,
      iU = 0;

    function sU(UU) {
      iU = UU, bU[0].current || qU.current || CU.current ? PU(UU) : vU = UU
    }

    function GU(UU) {
      return ((0, dU.i)(UU) - (0, dU.i)(0)) * window.innerHeight / 100
    }

    function PU(UU) {
      var uU;
      if (null === (uU = CU.current) || void 0 === uU || uU.call(CU, GU(UU)), bU[0].current) {
        const uU = `${(0,dU.i)(UU)}vh`;
        bU[0].current.style.transform = `translateX(calc(0px - ${uU}))`, bU[1].current.style.transform = `translateX(calc(0px + ${uU}))`, bU[2].current.style.transform = `translateY(calc(0px - ${uU}))`, bU[3].current.style.transform = `translateY(calc(0px + ${uU}))`
      }
      qU.current && (qU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
    }

    function hU(UU) {
      let {
        custom: uU,
        touch: FU
      } = UU;
      const gU = (0, aU.h)("aimingOverlay", "none"),
        pU = "1.2vh",
        nU = "0.3vh";
      (0, tU.useEffect)((() => {
        vU && PU(vU)
      }), []);
      const NU = (0, tU.useRef)(null !== uU);
      return (0, tU.useLayoutEffect)((() => {
        var UU;
        uU ? null === (UU = CU.current) || void 0 === UU || UU.call(CU, GU(iU)) : NU.current && PU(iU);
        NU.current = null !== uU
      }), [uU]), (0, xU.jsxs)(xU.Fragment, {
        children: ["sniper" === gU && (0, xU.jsxs)("div", {
          ref: qU,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, xU.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, xU.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, xU.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, xU.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, xU.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === gU ? 0 : 1
          },
          children: [uU && (0, xU.jsx)(WU.c, {
            settings: uU,
            touch: FU,
            spreadRef: CU
          }), !uU && (0, xU.jsxs)(xU.Fragment, {
            children: [(0, xU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pU,
                height: nU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: bU[0]
            }), (0, xU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pU,
                height: nU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: bU[1]
            }), (0, xU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: nU,
                height: pU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: bU[2]
            }), (0, xU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: nU,
                height: pU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: bU[3]
            })]
          })]
        })]
      })
    }
  },
  36691: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => LU,
      f: () => xU
    });
    FU(36698);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(36682);

    function nU(UU, uU) {
      return Math.max(1, Math.round(UU * uU))
    }

    function NU(UU, uU) {
      const FU = uU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tU = function(UU, uU) {
          if (UU.lines) return nU(UU.lineThickness, uU) % 2;
          if (UU.dot) return nU(UU.dotSize, uU) % 2;
          return dU(UU, uU) % 2
        }(UU, uU),
        aU = AU(UU.lineThickness * FU, tU),
        gU = nU(UU.lineLength, FU),
        pU = Math.round(UU.gap * FU),
        NU = UU.outline > 0 ? nU(UU.outline, FU) : 0,
        WU = [];
      if (UU.lines && (WU.push({
          x: aU + pU,
          y: 0,
          w: gU,
          h: aU,
          arm: "right"
        }), WU.push({
          x: -pU - gU,
          y: 0,
          w: gU,
          h: aU,
          arm: "left"
        }), WU.push({
          x: 0,
          y: aU + pU,
          w: aU,
          h: gU,
          arm: "down"
        }), UU.tStyle || WU.push({
          x: 0,
          y: -pU - gU,
          w: aU,
          h: gU,
          arm: "up"
        }), 0 === pU && WU.push({
          x: 0,
          y: 0,
          w: aU,
          h: aU
        })), UU.dot) {
        const uU = AU(UU.dotSize * FU, tU),
          gU = UU.lines && 0 === pU && UU.dotSize > UU.lineThickness ? Math.max(uU, aU + 2) : uU,
          nU = (aU - gU) / 2;
        WU.push({
          x: nU,
          y: nU,
          w: gU,
          h: gU
        })
      }
      const KU = WU.map((UU => ({
        ...UU,
        x: UU.x - NU,
        y: UU.y - NU,
        w: UU.w + 2 * NU,
        h: UU.h + 2 * NU
      })));
      let xU = null,
        LU = null;
      if (UU.circle) {
        const uU = nU(UU.circleThickness, FU),
          gU = function(UU, uU) {
            return UU + (UU % 2 === uU ? 0 : 1)
          }(dU(UU, FU), tU),
          pU = (aU - gU) / 2;
        xU = oU(pU, gU, uU), NU > 0 && (LU = oU(pU - NU, gU + 2 * NU, uU + 2 * NU))
      }
      return {
        cell: aU,
        fills: WU,
        outlines: NU > 0 ? KU : [],
        ring: xU,
        ringOutline: LU
      }
    }

    function dU(UU, uU) {
      return Math.round(UU.circleRadius * uU * 2 + nU(UU.circleThickness, uU))
    }

    function AU(UU, uU) {
      return Math.max(2 - uU, 2 * Math.round((UU - uU) / 2) + uU)
    }

    function oU(UU, uU, FU) {
      const tU = 2 * FU >= uU - 1;
      return {
        x: UU,
        y: UU,
        size: uU,
        border: Math.min(FU, Math.floor(uU / 2)),
        filled: tU
      }
    }
    var WU = FU(1548);
    const KU = 1.4;

    function xU(UU, uU) {
      return UU && uU ? `scale(${KU})` : "scale(1)"
    }

    function LU(UU) {
      return "classic" === UU.settings.style ? (0, WU.jsx)(qU, {
        ...UU
      }) : (0, WU.jsx)(hU, {
        ...UU
      })
    }
    const eU = .125;

    function bU(UU, uU) {
      const FU = {};
      if (UU.color !== pU.d.color && (FU.color = (0, pU.f)(UU.color)), UU.opacity !== pU.d.opacity && (FU.opacity = UU.opacity / 100), UU.outline !== pU.d.outline || UU.outlineColor !== pU.d.outlineColor) {
        const uU = UU.outline,
          tU = (0, pU.f)(UU.outlineColor);
        FU.textShadow = uU > 0 ? `-${uU}px 0 ${tU}, 0 ${uU}px ${tU}, ${uU}px 0 ${tU}, 0 -${uU}px ${tU}` : "none"
      }
      if (UU.size !== pU.d.size) {
        const tU = UU.size / 100;
        FU.fontSize = uU ? `calc(max(1.3rem, 18px) * ${tU})` : `calc(1.3rem * ${tU})`, FU.marginTop = `-${eU}em`, FU.transformOrigin = `50% calc(50% + ${eU}em)`
      }
      return FU
    }

    function qU(UU) {
      let {
        settings: uU,
        touch: FU,
        inPreview: tU,
        inEditor: gU,
        pressed: pU = !1,
        pressRef: nU
      } = UU;
      return (0, WU.jsx)("div", {
        className: aU()("Crosshair", {
          Touch: FU,
          CrosshairInPreview: tU,
          CrosshairInEditor: gU || tU
        }),
        ref: nU,
        style: {
          transform: xU(pU, uU.growOnClick),
          ...bU(uU, FU)
        },
        children: "+"
      })
    }

    function CU(UU, uU) {
      return UU / uU + "px"
    }

    function vU(UU, uU, FU, tU) {
      return {
        ...GU(UU, uU, FU),
        width: CU(UU.w, FU),
        height: CU(UU.h, FU),
        background: tU
      }
    }

    function iU(UU, uU, FU) {
      return {
        left: CU(UU.x, uU),
        top: CU(UU.y, uU),
        width: CU(UU.size, uU),
        height: CU(UU.size, uU),
        borderWidth: CU(UU.border, uU),
        borderColor: FU,
        background: UU.filled ? FU : void 0
      }
    }
    const sU = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function GU(UU, uU, FU) {
      const [tU, aU] = UU.arm ? sU[UU.arm] : [0, 0], gU = Math.round(uU * FU);
      return {
        left: CU(UU.x + tU * gU, FU),
        top: CU(UU.y + aU * gU, FU)
      }
    }

    function PU(UU) {
      return UU.arm ? {
        "data-arm": UU.arm,
        "data-x": UU.x,
        "data-y": UU.y
      } : {}
    }

    function hU(UU) {
      let {
        settings: uU,
        inPreview: FU,
        inEditor: tU,
        pressed: nU = !1,
        spread: dU,
        spreadRef: AU
      } = UU;
      const oU = (0, gU.useRef)(null),
        {
          box: xU,
          dpr: LU
        } = function(UU) {
          const [uU, FU] = (0, gU.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, gU.useLayoutEffect)((() => {
            const uU = UU.current;
            if (!uU) return;
            const tU = () => {
              const UU = uU.getBoundingClientRect(),
                tU = window.devicePixelRatio || 1;
              FU((uU => uU.dpr === tU && uU.box.left === UU.left && uU.box.top === UU.top && uU.box.width === UU.width && uU.box.height === UU.height ? uU : {
                box: {
                  left: UU.left,
                  top: UU.top,
                  width: UU.width,
                  height: UU.height
                },
                dpr: tU
              }))
            };
            tU();
            const aU = new ResizeObserver(tU);
            return aU.observe(uU), window.addEventListener("resize", tU), window.addEventListener("scroll", tU, !0), () => {
              aU.disconnect(), window.removeEventListener("resize", tU), window.removeEventListener("scroll", tU, !0)
            }
          }), [UU]), uU
        }(oU),
        eU = (0, gU.useRef)(LU);
      eU.current = LU;
      const bU = NU(uU, LU, nU && uU.growOnClick ? KU : 1),
        qU = function(UU, uU, FU) {
          const tU = Math.round((UU.left + UU.width / 2) * FU - uU / 2),
            aU = Math.round((UU.top + UU.height / 2) * FU - uU / 2);
          return {
            x: tU / FU - UU.left,
            y: aU / FU - UU.top
          }
        }(xU, bU.cell, LU),
        CU = (0, pU.f)(uU.color),
        sU = (0, pU.f)(uU.outlineColor),
        hU = (0, gU.useRef)(0);
      (0, gU.useLayoutEffect)((() => {
        if (AU) return AU.current = UU => {
          var uU;
          hU.current = UU, null === (uU = oU.current) || void 0 === uU || uU.querySelectorAll("[data-arm]").forEach((uU => {
            Object.assign(uU.style, GU(function(UU) {
              return {
                x: Number(UU.dataset.x),
                y: Number(UU.dataset.y),
                arm: UU.dataset.arm
              }
            }(uU), UU, eU.current))
          }))
        }, () => {
          AU.current = null
        }
      }), [AU]);
      const EU = null !== dU && void 0 !== dU ? dU : hU.current;
      return (0, WU.jsx)("div", {
        ref: oU,
        className: aU()("CrosshairShapes", {
          CrosshairInPreview: FU,
          CrosshairInEditor: tU || FU,
          CrosshairSpreads: void 0 !== AU
        }),
        children: (0, WU.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qU.x,
            top: qU.y,
            opacity: uU.opacity / 100
          },
          children: (0, WU.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bU.ringOutline && (0, WU.jsx)("div", {
              className: "CrosshairRing",
              style: iU(bU.ringOutline, LU, sU)
            }), bU.outlines.map(((UU, uU) => (0, WU.jsx)("div", {
              className: "CrosshairPart",
              ...PU(UU),
              style: vU(UU, EU, LU, sU)
            }, `o${uU}`))), bU.ring && (0, WU.jsx)("div", {
              className: "CrosshairRing",
              style: iU(bU.ring, LU, CU)
            }), bU.fills.map(((UU, uU) => (0, WU.jsx)("div", {
              className: "CrosshairPart",
              ...PU(UU),
              style: vU(UU, EU, LU, CU)
            }, `f${uU}`)))]
          })
        })
      })
    }
  },
  36700: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      e: () => eU,
      h: () => LU
    });
    var tU = FU(36682);
    const aU = "XH1-",
      gU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      pU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      nU = ["color", "outlineColor"],
      NU = 1 + 3 * nU.length + pU.length + 1,
      dU = Math.ceil(8 * NU / Math.log2(62)),
      AU = aU.length + dU;

    function oU(UU) {
      let uU = 90;
      for (const FU of UU) uU = 31 * uU + FU & 255;
      return uU
    }
    const WU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      KU = BigInt(WU.length);

    function xU(UU, uU) {
      let FU = 0n;
      for (const aU of UU) {
        const UU = WU.indexOf(aU);
        if (UU < 0) return null;
        FU = FU * KU + BigInt(UU)
      }
      if (FU >> BigInt(8 * uU) !== 0n) return null;
      const tU = [];
      for (let aU = 0; aU < uU; aU++) tU.unshift(Number(0xffn & FU)), FU >>= 8n;
      return tU
    }

    function LU(UU) {
      let uU = "shapes" === UU.style ? 1 : 0;
      gU.forEach(((FU, tU) => {
        UU[FU] && (uU |= 1 << tU + 1)
      }));
      const FU = [uU];
      for (const aU of nU) {
        const uU = (0, tU.e)(aU, UU[aU]);
        FU.push(uU >> 16 & 255, uU >> 8 & 255, 255 & uU)
      }
      for (const aU of pU) {
        const {
          min: uU,
          step: gU
        } = tU.b[aU];
        FU.push(Math.round(((0, tU.e)(aU, UU[aU]) - uU) / gU))
      }
      return FU.push(oU(FU)), aU + function(UU, uU) {
        let FU = 0n;
        for (const aU of UU) FU = FU << 8n | BigInt(aU);
        let tU = "";
        for (let aU = 0; aU < uU; aU++) tU = WU[Number(FU % KU)] + tU, FU /= KU;
        return tU
      }(FU, dU)
    }

    function eU(UU) {
      for (const uU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${dU}})`, "gi"))) {
        const UU = bU(xU(uU[1], NU));
        if (UU) return UU
      }
      return null
    }

    function bU(UU) {
      if (!UU || UU.length !== NU || oU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
      const uU = UU[0],
        FU = {
          ...tU.d,
          style: 1 & uU ? "shapes" : "classic"
        };
      gU.forEach(((UU, tU) => {
        FU[UU] = 0 !== (uU & 1 << tU + 1)
      }));
      let aU = 1;
      for (const tU of nU) FU[tU] = UU[aU] << 16 | UU[aU + 1] << 8 | UU[aU + 2], aU += 3;
      for (const gU of pU) {
        const {
          min: uU,
          step: pU
        } = tU.b[gU];
        FU[gU] = (0, tU.e)(gU, uU + UU[aU] * pU), aU++
      }
      return FU
    }
  },
  36682: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => aU,
      e: () => gU,
      f: () => dU,
      g: () => NU,
      j: () => AU,
      k: () => nU,
      m: () => pU
    });
    const tU = {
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
      aU = Object.freeze({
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

    function gU(UU, uU) {
      var FU;
      const {
        min: gU,
        max: pU,
        step: nU
      } = tU[UU];
      if (!Number.isFinite(uU)) return aU[UU];
      const NU = (null !== (FU = String(nU).split(".")[1]) && void 0 !== FU ? FU : "").length,
        dU = Number((Math.round(uU / nU) * nU).toFixed(NU));
      return Math.min(pU, Math.max(gU, dU))
    }

    function pU(UU, uU, FU) {
      const tU = "number" === typeof FU ? gU(uU, FU) : FU;
      return {
        ...UU,
        [uU]: tU
      }
    }

    function nU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aU).every((tU => FU.includes(tU) || UU[tU] === uU[tU]))
    }

    function NU(UU) {
      return nU(UU, aU)
    }

    function dU(UU) {
      return `#${UU.toString(16).padStart(6,"0")}`
    }

    function AU(UU) {
      const uU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
      return uU ? parseInt(uU[1], 16) : null
    }
  },
  36706: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      h: () => WU
    });
    var tU = FU(55),
      aU = FU(34),
      gU = FU(36700),
      pU = FU(36682);
    const nU = "crosshairCode";
    let NU = null;
    const dU = new Set;

    function AU() {
      if (null === NU) {
        var UU;
        const uU = aU.g.getItem(nU);
        NU = null !== (UU = "string" === typeof uU ? (0, gU.e)(uU) : null) && void 0 !== UU ? UU : pU.d
      }
      return NU
    }

    function oU(UU) {
      NU = UU, (0, pU.g)(UU) ? aU.g.removeItem(nU) : aU.g.setItem(nU, (0, gU.h)(UU));
      for (const uU of dU) uU()
    }

    function WU() {
      const [UU, uU] = (0, tU.useState)(AU);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          uU(AU())
        };
        return UU(), FU = UU, dU.add(FU), () => {
          dU.delete(FU)
        };
        var FU
      }), []), UU
    }
  },
  10974: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      f: () => pU
    });
    var tU = FU(209);
    class aU {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, uU)
      }
      marked() {
        return tU.R.flatMap((UU => {
          var uU;
          const FU = null !== (uU = this.marks.get(UU)) && void 0 !== uU ? uU : gU.marks.get(UU);
          return void 0 === FU ? [] : [
            [UU, FU]
          ]
        }))
      }
    }
    const gU = new aU;

    function pU(UU) {
      gU.mark(UU)
    }
  },
  39997: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU) {
      return !(FU && !UU.aimable) && (!uU || UU.gun && "head" !== tU)
    }

    function aU(UU) {
      return Math.max(.1 * UU, 1)
    }

    function gU(UU, uU) {
      return !UU && uU
    }
    FU.d(uU, {
      e: () => gU,
      i: () => aU,
      m: () => tU
    })
  },
  40004: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      d: () => pU
    });
    let tU = null;
    const aU = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      gU = {
        crosshairAccuracy: UU => {
          const uU = aU.crosshairAccuracy.at(-1);
          uU ? uU.hook(UU) : tU = UU
        },
        turnDamageIndicators: UU => {
          var uU;
          null === (uU = aU.turnDamageIndicators.at(-1)) || void 0 === uU || uU.hook(UU)
        },
        turnSoundCues: UU => {
          var uU;
          null === (uU = aU.turnSoundCues.at(-1)) || void 0 === uU || uU.hook(UU)
        }
      };

    function pU(UU, uU) {
      const FU = {
          hook: uU
        },
        pU = aU[UU];
      if (pU.push(FU), "crosshairAccuracy" === UU && null !== tU) {
        const UU = tU;
        tU = null, gU.crosshairAccuracy(UU)
      }
      return () => {
        const UU = pU.indexOf(FU); - 1 !== UU && pU.splice(UU, 1)
      }
    }

    function nU() {
      return gU
    }
  },
  36680: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    var tU = FU(22);

    function aU(UU, uU) {
      return UU && !uU
    }

    function gU() {
      return aU(tU.d.get("isTouchScreen"), tU.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  39668: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => dU,
      f: () => pU,
      i: () => nU
    });
    var tU = FU(721),
      aU = FU(2841);

    function gU(UU) {
      return UU === (0, aU.i)().FY ? (0, aU.i)().pY : UU
    }

    function pU(UU, uU) {
      const FU = gU(uU);
      return String(FU) === String(UU.pY) ? UU.pY : FU
    }

    function nU(UU) {
      return !(0, tU.Q)(UU) && gU(UU) === (0, aU.i)().pY
    }
    const NU = "gravity";

    function dU() {
      return (0, aU.i)().physics[NU][1]
    }
  },
  39767: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      InGameUi: () => EU.c,
      LobbyLeaderboard: () => SU.e,
      loadCharacterCustomisationUI: () => ZU,
      loadCharacterPreview: () => jU,
      loadGameAheadOfCode: () => JU,
      matchmakeAndPlay: () => kU,
      matchmakeForAhead: () => NU.g,
      setUpGame: () => QU
    });
    var tU = FU(1492),
      aU = FU(177),
      gU = FU(22),
      pU = FU(39770),
      nU = FU(39778),
      NU = FU(39784),
      dU = FU(2430),
      AU = FU(39807);

    function oU() {
      return !1 !== dU.d.get("canCustomiseChar")
    }
    let WU = !1;
    var KU = FU(1646),
      xU = FU(6208),
      LU = FU(1498),
      eU = FU(281),
      bU = FU(5589),
      qU = FU(6205),
      CU = FU(39776),
      vU = FU(10969);

    function iU() {
      return {
        joinStarted: qU.e,
        language: LU.h.get().getCurrentLanguageCode()
      }
    }

    function sU() {
      return new Promise((UU => {
        (0, xU.r)(UU)
      }))
    }

    function GU() {
      (0, qU.e)() || (0, vU.loadWasmPlayAhead)().catch((UU => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", UU)
      }))
    }
    var PU = FU(5441),
      hU = FU(966);
    var EU = FU(39821),
      yU = FU(341),
      cU = FU(1614);
    let zU = null;

    function JU(UU, uU) {
      (zU ??= (0, cU.g)(yU.n).then((UU => !0 === UU), (() => !1)), zU).then((async FU => {
        if (!FU || !uU()) return;
        const tU = await (0, vU.loadWasmPlay)();
        uU() && tU.loadGameAheadOfCode(UU, uU)
      })).catch((() => {}))
    }
    var SU = FU(40307);

    function ZU() {
      return FU.e(254).then((() => FU(56179)))
    }

    function jU() {
      return FU.e(645).then((() => FU(56184)))
    }
    async function QU() {
      return await async function() {
        if ((0, xU.f)()) {
          if ((0, CU.e)()) try {
            await (0, xU.q)("wasm loads ahead");
            const UU = await (0, vU.importClientLoad)();
            await Promise.race([UU.startLoadAheadOfJoin(iU()), sU()]), await (0, xU.q)("wasm previews");
            const {
              pagePreviews: uU
            } = await Promise.all([FU.e(176), FU.e(99), FU.e(242), FU.e(266), FU.e(160), FU.e(269), FU.e(159), FU.e(102), FU.e(241), FU.e(101), FU.e(55), FU.e(268), FU.e(79)]).then((() => FU(56196)));
            uU().prefetch((0, xU.f)() ? xU.q : void 0)
          } catch (UU) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", UU)
          }
          await sU()
        }
      }(), (0, vU.loadWasmPreviews)()
    }
    WU || (WU = !0, document.addEventListener("keydown", (UU => {
      (0, AU.c)(UU, oU)
    }))), (0, CU.e)() && (0, bU.g)((() => {
      (0, qU.e)() || (0, vU.importClientLoad)().then((async UU => {
        if ((0, qU.e)()) return;
        const uU = UU.startLoadAheadOfJoin(iU());
        (0, eU.e)((() => {
          (0, qU.e)() || UU.probeWebgl2AheadOfJoin()
        })), await uU, (0, eU.e)(GU)
      }), (UU => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", UU)
      }))
    }));
    const rU = gU.d.get("router");
    null === rU ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function UU(uU) {
      if ((0, hU.e)(uU.state.location.pathname)) return void(0, vU.loadWasmPlay)().catch((() => {}));
      const FU = uU.subscribe((tU => {
        (0, hU.e)(tU.location.pathname) && (FU(), (0, PU.d)().then((() => {
          UU(uU)
        })))
      }))
    }(rU), (0, nU.e)(), (0, pU.e)();
    const IU = (0, NU.c)((async function(UU, uU) {
      let {
        place: FU,
        userContext: gU,
        direct: pU,
        matchedAt: nU,
        rematch: NU
      } = UU;
      const dU = pU ? 1 / 0 : nU;
      let AU;
      try {
        AU = await (0, vU.loadWasmPlay)()
      } catch (oU) {
        return console.error("The wasm client did not load:", oU), (0, KU.n)({
          websocketUrl: null
        }), tU.e.errorWithCode(String(oU), aU.i.CONNECT_TO_GAME_SERVER, {
          error: oU,
          severity: uU.aborted ? "low" : "medium",
          oU: uU.aborted
        })
      }
      return AU.playWasmGame({
        userContext: gU,
        place: FU,
        matchedAt: dU,
        rematch: NU
      }, uU)
    }));

    function kU() {
      return (0, vU.loadWasmPlay)().catch((() => {})), IU(...arguments)
    }
  },
  10969: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      importClientLoad: () => oU,
      loadWasmPlay: () => xU,
      loadWasmPlayAhead: () => LU,
      loadWasmPreviews: () => eU
    });
    var tU = FU(5144),
      aU = FU(3472),
      gU = FU(2756),
      pU = FU(6175),
      nU = FU(5548),
      NU = FU(6205),
      dU = FU(10974);
    let AU = null;

    function oU() {
      return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
    }

    function WU() {
      return Promise.all([FU.e(95), FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(241), FU.e(188), FU.e(268), FU.e(114), FU.e(255), FU.e(271), FU.e(83)]).then((() => FU(44511)))
    }

    function KU() {
      Promise.all([FU.e(92), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(116), FU.e(113), FU.e(334), FU.e(335), FU.e(226), FU.e(307), FU.e(255), FU.e(60)]).then((() => FU(44653))).catch((() => {}))
    }

    function xU() {
      return pU.e.cancelDownloadForJoin(), (0, nU.e)(), (0, aU.e)(), (0, NU.g)(), (0, gU.h)(), KU(), oU().then((UU => {
        let {
          startJoinLoad: uU
        } = UU;
        uU()
      }), (() => {})), AU ??= WU().then((UU => ((0, dU.f)("phase_chunk"), UU.startWasmPlay(), (0, dU.f)("phase_start"), UU.followPageUiPack((UU => {
        tU.e.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function LU() {
      return KU(), FU.e(135).then((() => FU(44686))).catch((() => {})), WU().then((() => {
        (0, dU.f)("phase_chunk")
      }))
    }

    function eU() {
      return WU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  },
  39794: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      g: () => AU,
      k: () => KU,
      o: () => oU
    });
    var tU = FU(384),
      aU = FU(761),
      gU = FU(768),
      pU = FU(34);
    const nU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      NU = "playSessionGameNameWithVariation",
      dU = "wasMatchmakePlayer";

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      (0, gU.g)(UU, nU)
    }

    function oU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
    }

    function WU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      return (0, gU.d)(UU, nU)
    }

    function KU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
      const FU = (0, gU.d)(uU, nU),
        AU = function(UU) {
          const uU = UU.getItem(NU);
          return "string" !== typeof uU ? null : uU
        }(uU),
        oU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
        }(uU);
      let WU;
      return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
          const aU = (0, tU.Yb)(UU),
            gU = (0, tU.Yb)(uU),
            pU = (0, tU.Ub)(UU),
            nU = (0, tU.Ub)(uU);
          return !(aU !== gU || !FU) || aU === gU && pU === nU
        }(AU, UU, oU) ? FU : (0, aU.h)(), (0, gU.k)(uU, nU, WU), uU.setItem(NU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).removeItem(dU)
        }(uU), WU
    }
  },
  39786: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => sU,
      c: () => GU
    });
    var tU = FU(1299),
      aU = FU(229),
      gU = FU(380),
      pU = FU(726),
      nU = FU(3409),
      NU = FU(384),
      dU = FU(1307),
      AU = FU(755),
      oU = FU(781),
      WU = FU(6039),
      KU = FU(101),
      xU = FU(147),
      LU = FU(2155),
      eU = FU(121),
      bU = FU(39794),
      qU = FU(34),
      CU = FU(763),
      vU = FU(735),
      iU = FU(39287);

    function sU() {
      var UU, uU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (uU = navigator.language) && void 0 !== uU ? uU : "none"], "en-gb"]
    }

    function GU(UU, uU, FU, GU, PU) {
      const hU = (0, tU.g)(uU) ? (0, tU.o)(uU) : null,
        EU = UU.isLoggedIn() && void 0 !== (0, aU.b)(gU.o, xU.siteUsed) ? (0, vU.e)() : null,
        yU = {
          cookies: (0, LU.getAllCookiesForGameNameWithVariation)(uU),
          isMobile: (0, KU.isMobile)(),
          isUsingCustomGameTexturePack: null !== hU && PU(hU),
          generalCookies: {
            joinDiscord: !!qU.g.getItem("DiscordPressed"),
            newGo: WU.b,
            ...UU.getMetricsCookies(),
            trafficCode: GU,
            compliance: KU.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, KU.getBrowserName)(),
            version: (0, KU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, KU.getPlatformType)(),
            deviceType: (0, eU.d)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: FU,
          languages: sU(),
          version: pU.c,
          siteUsed: xU.siteUsed,
          subsiteUsed: xU.subsiteUsed,
          playSessionId: (0, bU.k)(uU),
          visitSessionId: (0, CU.getVisitSessionId)(),
          clientReason: AU.x.reason,
          budgetBasis: (0, iU.f)(),
          utcOffsetMinutes: (0, nU.k)(),
          ...null !== oU.s && {
            diagClaim: oU.s.claimId
          },
          ...null !== EU && {
            webGpuLoss: EU
          }
        };
      return null !== hU && (0, NU.Nc)(hU) ? (yU.lobbyName = (0, tU.f)(hU, (0, tU.k)(uU), FU), {
        roomName: `classic_${dU.f}`,
        joinOptions: yU
      }) : {
        roomName: uU,
        joinOptions: yU
      }
    }
  },
  39648: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => hU
    });
    var tU = FU(39651),
      aU = FU(221),
      gU = FU(6491),
      pU = FU(39653),
      nU = FU(39659),
      NU = FU(39721),
      dU = FU(39668),
      AU = FU(402),
      oU = FU.n(AU),
      WU = FU(2841),
      KU = FU(39715),
      xU = FU(25),
      LU = FU(22),
      eU = FU(39672),
      bU = FU(39676),
      qU = FU(39683),
      CU = FU(39687),
      vU = FU(39698),
      iU = FU(39706);
    const sU = new Set(["note"]);
    const GU = {
      stop: () => GU,
      fade: () => GU,
      rate: () => GU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => GU,
      setPannerAttr: () => GU,
      setPosition: () => GU
    };
    class PU {
      constructor(UU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new NU.h, this._howl = (0, nU.countDecodesAs)(new gU.Howl({
          src: [...(0, tU.t)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, uU);
        let FU = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), uU);
        const tU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(uU), tU
          },
          fade: (UU, FU, aU) => {
            var gU;
            return null === (gU = this.liveHowl()) || void 0 === gU || gU.fade(UU, FU, aU, uU), tU
          },
          rate: UU => {
            var FU;
            return null === (FU = this.liveHowl()) || void 0 === FU || FU.rate(UU, uU), tU
          },
          stopsAtOnce: () => this._howl.playing(uU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(uU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(uU) ? 1e3 * this._howl.duration(uU) / this._howl.rate(uU) : 0,
          getVolume: () => FU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FU,
          setRelativeVolume: UU => {
            var aU;
            if (UU > 1) throw new Error("Volume should be <= 1");
            return FU = LU.d.get("soundOnFromAd") ? UU : 0, null === (aU = this.liveHowl()) || void 0 === aU || aU.volume(Math.min(1, FU * this._volumeMultiplier.getTotalMultipliedVal()), uU), tU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: FU,
              coneOuterAngle: aU = 360,
              coneOuterGain: gU,
              distanceModel: pU,
              maxDistance: nU,
              panningModel: NU,
              refDistance: dU,
              rolloffFactor: AU
            } = UU;
            return this._setPannerAttr({
              id: uU,
              coneInnerAngle: FU,
              coneOuterAngle: aU,
              coneOuterGain: gU,
              distanceModel: pU,
              maxDistance: nU,
              panningModel: NU,
              refDistance: dU,
              rolloffFactor: AU
            }), tU
          },
          setPosition: UU => {
            var FU;
            return null === (FU = this.liveHowl()) || void 0 === FU || FU.pos(UU[2], UU[1], UU[0], uU), tU
          }
        };
        return tU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: uU,
          coneInnerAngle: FU = 360,
          coneOuterAngle: tU = 360,
          coneOuterGain: aU = 0,
          distanceModel: gU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: nU = "HRTF",
          refDistance: NU = KU.g,
          rolloffFactor: dU = 1
        } = UU;
        const AU = this.liveHowl();
        if (null === AU) return;
        AU.pannerAttr({
          coneOuterAngle: tU
        }, uU);
        const oU = {
          coneInnerAngle: FU,
          coneOuterAngle: tU,
          coneOuterGain: aU,
          distanceModel: gU,
          maxDistance: pU,
          panningModel: nU,
          refDistance: NU,
          rolloffFactor: dU
        };
        AU.pannerAttr(oU, uU)
      }
    }
    const hU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new eU.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, xU.h.subscribe("appManagerUpdated|soundVolume", (UU => {
          const uU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FU of uU) FU.setGlobalVolume(UU)
        }))
      }
      play(UU, uU) {
        var FU;
        let gU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FU = (0, WU.i)()) || void 0 === FU ? void 0 : FU.pY,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KU.e,
          NU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KU.g,
          AU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var xU;
        (0, WU.i)() ? gU = !!Array.isArray(pU) || (0, dU.d)(pU) !== (null === (xU = (0, WU.i)()) || void 0 === xU ? void 0 : xU.pY): gU = !1;
        const LU = (0, tU.m)(UU),
          bU = this.loadSound(gU ? this.spatialSounds : this.stereoSounds, UU);
        if (!gU) {
          const UU = bU.play(AU);
          return UU.setRelativeVolume(uU), UU
        }
        const qU = (0, WU.i)(),
          CU = Array.isArray(pU) ? pU : qU.Gy.mC(pU),
          vU = qU.Gy.mC(qU.pY);
        if (!CU || oU().sqrDist(CU, vU) > nU * nU) return GU;
        let PU;
        if (!AU) {
          if (!this.spatialVoices.admit({
              group: sU.has(LU) ? null : (0, eU.i)(UU),
              loudness: (0, eU.f)(uU, oU().Zp(CU, vU), NU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = PU) || void 0 === UU || UU.stop()
              }
            })) return GU
        }
        return PU = bU.play(AU), PU.setRelativeVolume(uU), PU.setPannerAttr({
          refDistance: NU
        }), PU.setPosition([CU[0], CU[1] + aU.e.Eb * aU.e.playerEyeToHeightRatio, CU[2]]), !AU && (0, iU.k)() && (0, iU.g)(LU, UU, CU[0] - vU[0], CU[2] - vU[2]), PU
      }
      preload(UU) {
        const uU = (0, tU.q)(UU) ? [UU] : (0, tU.u)(UU);
        if (0 === uU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const FU of uU) this.loadSound(this.stereoSounds, FU)
      }
      preloadAtIdle(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CU.b;
        const FU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const aU of FU) this.idlePreloads.add(aU);
        const tU = this.idlePreloadGeneration;
        (0, qU.c)(FU, {
          ...uU,
          oU: () => tU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (uU) {
              return Promise.reject(uU)
            }
          }
        })
      }
      loadSound(UU, uU) {
        const FU = UU[uU];
        if (FU) return FU;
        const aU = this.makeSound(UU, uU);
        for (const pU of null !== (gU = (0, tU.r)(uU)) && void 0 !== gU ? gU : []) {
          var gU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return aU
      }
      makeSound(UU, uU) {
        (0, CU.e)(uU);
        const FU = new PU(uU);
        return FU.setGlobalVolume(LU.d.get("soundVolume")), UU[uU] = FU, FU
      }
      freeSoundsAfterGame() {
        (0, vU.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [uU, FU] of Object.entries(UU)) !bU.c.has((0, tU.m)(uU)) && FU.loaded() && (FU.unloadOnceIdle(), delete UU[uU])
      }
    }
  },
  39198: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => eU,
      D: () => bU,
      H: () => CU,
      e: () => aU,
      i: () => KU,
      j: () => pU,
      l: () => xU,
      o: () => qU,
      p: () => WU,
      t: () => vU,
      v: () => gU,
      w: () => AU,
      x: () => oU,
      z: () => LU
    });
    var tU = FU(2358);
    const aU = [{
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

    function gU(UU) {
      return (0, tU.u)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pU(UU, uU) {
      const {
        numLines: FU,
        charsPerLine: tU
      } = aU[uU];
      return iU(UU, FU, tU, !1)
    }
    const nU = 7 / 8,
      NU = .25,
      dU = 8;

    function AU(UU, uU) {
      return {
        width: Math.min(UU, dU) - 2 * NU,
        height: Math.min(uU, dU) - 2 * NU
      }
    }

    function oU(UU, uU, FU) {
      const tU = AU(UU, uU),
        {
          numLines: gU,
          charsPerLine: pU
        } = aU[FU];
      return {
        numLines: Math.max(1, Math.floor(gU / nU * tU.height)),
        charsPerLine: Math.max(1, Math.floor(pU * tU.width))
      }
    }

    function WU(UU, uU, FU, tU) {
      const {
        numLines: aU,
        charsPerLine: gU
      } = oU(FU, tU, uU);
      return iU(UU, aU, gU, !1)
    }
    const KU = 32e3;

    function xU(UU) {
      return UU.slice(0, KU)
    }
    const LU = 512e3,
      eU = 64,
      bU = LU;

    function qU(UU, uU) {
      const FU = Math.max(0, bU - uU),
        tU = Math.min(LU, FU);
      return UU.slice(0, tU)
    }
    const CU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      vd: {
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

    function vU(UU, uU) {
      const {
        numLines: FU,
        charsPerLine: tU
      } = CU[uU];
      return iU(UU, FU, tU, !1)
    }

    function iU(UU, uU, FU, tU, aU) {
      (aU || tU) && (UU = UU.slice(0, null !== aU && void 0 !== aU ? aU : uU * FU));
      const gU = UU.split("\n");
      if (gU.length > uU && gU.splice(uU, gU.length - uU), !tU)
        for (let pU = 0; pU < gU.length; pU++) {
          const UU = gU[pU];
          UU.length > FU && (gU[pU] = UU.substring(0, FU), gU.length < uU && gU.splice(pU + 1, 0, UU.substring(FU)))
        }
      return gU.join("\n")
    }
  },
  40125: (UU, uU, FU) => {
    function tU(UU, uU) {
      var FU, tU, aU, gU, pU, nU, NU, dU;
      return UU.name === uU.name && ((null === (FU = UU.attributes) || void 0 === FU || null === (tU = FU.customAttributes) || void 0 === tU ? void 0 : tU.stackKey) === (null === (aU = uU.attributes) || void 0 === aU || null === (gU = aU.customAttributes) || void 0 === gU ? void 0 : gU.stackKey) && (!0 !== (null === (pU = UU.attributes) || void 0 === pU || null === (nU = pU.customAttributes) || void 0 === nU ? void 0 : nU.unstackable) && !0 !== (null === (NU = uU.attributes) || void 0 === NU || null === (dU = NU.customAttributes) || void 0 === dU ? void 0 : dU.unstackable)))
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  11425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU
    });
    var tU = FU(11361);
    const aU = "Air",
      gU = Object.freeze(new tU.g(aU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40242: (UU, uU, FU) => {
    function tU(UU) {
      return UU.includes("Leaf Bed")
    }

    function aU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
    }

    function gU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return tU(UU) || aU(UU) || gU(UU)
    }
    FU.d(uU, {
      e: () => pU,
      i: () => tU,
      k: () => gU,
      l: () => aU
    })
  },
  40237: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(40242),
      aU = FU(11314);
    const gU = [],
      pU = [],
      nU = [],
      NU = [];
    for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
    const dU = {
      leafBeds: gU,
      woolBeds: pU,
      strongBeds: nU,
      beds: [...gU, ...pU, ...nU],
      bedHeads: NU,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8141: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => aU,
      h: () => NU,
      i: () => gU,
      l: () => dU,
      o: () => tU,
      s: () => nU
    });
    let tU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      aU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      gU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      pU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      nU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      NU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    tU.DEFAULT, tU.BOAT, aU.SPEED, tU.GLIDER, gU.DIAMOND, tU.BALLOON, pU.BLACK, tU.SLEEPING, nU.ROTATION_4, tU.RIDING_MOB, tU.CAR, NU.MOONSTONE_MINING_DRILL, tU.HOVERCRAFT;
    let dU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  },
  36698: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);