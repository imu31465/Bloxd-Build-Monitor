export const id = 84;
export const ids = [84, 198];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  40826: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      e: () => wN
    });
    eN(37365);
    var tN = eN(77),
      ON = eN(1791),
      VN = eN(2428),
      uN = eN(2502),
      KN = eN(21),
      HN = eN(4004),
      FN = eN(40830),
      fN = eN(40834),
      rN = eN(37347),
      dN = eN(37359),
      LN = eN(37375),
      BN = eN(37372);
    var jN = eN(1521);
    const TN = (0, tN.memo)((function() {
      var NN;
      const {
        isTouchScreen: nN,
        clientEscMenuOptions: eN,
        scriptedCameraFacing: VN,
        crosshairShownOverride: TN,
        crosshairGameView: RN
      } = (0, KN.s)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), XN = (0, HN.k)("gunshotOrigin"), YN = (0, tN.useRef)(null), gN = (0, tN.useRef)(!1), [JN, iN] = (0, tN.useState)(hN);
      (0, ON.e)("cameraZoomSet", iN), (0, tN.useEffect)((() => {
        iN(hN())
      }), []);
      const ZN = (0, uN.k)("heldItemAim"),
        bN = (0, LN.l)(),
        GN = (0, HN.k)("_spectatorHud"),
        cN = null !== (NN = null === GN || void 0 === GN ? void 0 : GN.watchingId) && void 0 !== NN ? NN : null,
        oN = !0 === (null === GN || void 0 === GN ? void 0 : GN.close),
        yN = null === GN || void 0 === GN ? void 0 : GN.viewedCrosshair,
        CN = null === GN || void 0 === GN ? void 0 : GN.holdsGun,
        MN = (0, tN.useMemo)((() => function(NN, nN) {
          if (null === NN || void 0 === NN || null === NN.watchingId || !NN.close) return null;
          const eN = void 0 === NN.viewedCrosshair ? null : (0, BN.f)(NN.viewedCrosshair);
          return {
            settings: null !== eN && void 0 !== eN ? eN : nN,
            gun: !0 === NN.holdsGun
          }
        }({
          watchingId: cN,
          close: oN,
          viewedCrosshair: yN,
          holdsGun: CN
        }, bN)), [cN, oN, yN, CN, bN]),
        DN = null === MN ? ZN.gun : MN.gun,
        pN = null === MN ? bN : MN.settings,
        vN = (0, tN.useRef)(pN);
      vN.current = pN;
      const IN = (0, tN.useRef)(!0);
      IN.current = null === MN;
      const [SN, kN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => (0, fN.i)("crosshairAccuracy", wN)), []), (0, ON.e)("mouseState", (NN => {
        let {
          isDown: nN
        } = NN;
        const eN = nN && IN.current;
        gN.current = eN, YN.current && (YN.current.style.transform = (0, dN.g)(eN, vN.current.growOnClick)), "shapes" === vN.current.style && kN(eN)
      }));
      const UN = (0, rN.i)(nN, eN.touchActionButtons),
        QN = (0, FN.c)(RN, TN);
      if (null !== MN) {
        if (!1 === QN) return null
      } else {
        if (!(null !== QN && void 0 !== QN ? QN : (0, FN.i)(ZN, JN > 1, UN, XN))) return null;
        if ("movement" === VN || "cursor" === VN) return null
      }
      return (0, jN.jsxs)(jN.Fragment, {
        children: [DN && (0, jN.jsx)(sN, {
          custom: pN.forGuns && "shapes" === pN.style ? pN : null,
          touch: nN,
          watched: null !== MN
        }), !DN && (0, jN.jsx)(dN.e, {
          settings: pN,
          touch: nN,
          pressRef: YN,
          pressed: "shapes" === pN.style ? SN : gN.current
        })]
      })
    }));

    function hN() {
      return VN.gameBridge.lookup("cameraZoom", null)
    }
    const RN = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      XN = {
        current: null
      },
      YN = {
        current: null
      };
    let gN = 0,
      JN = 0,
      iN = !1;

    function wN(NN) {
      JN = NN, RN[0].current || XN.current || YN.current ? GN(ZN()) : gN = NN
    }

    function ZN() {
      return iN ? 0 : JN
    }

    function bN(NN) {
      return ((0, FN.f)(NN) - (0, FN.f)(0)) * window.innerHeight / 100
    }

    function GN(NN) {
      var nN;
      if (null === (nN = YN.current) || void 0 === nN || nN.call(YN, bN(NN)), RN[0].current) {
        const nN = `${(0,FN.f)(NN)}vh`;
        RN[0].current.style.transform = `translateX(calc(0px - ${nN}))`, RN[1].current.style.transform = `translateX(calc(0px + ${nN}))`, RN[2].current.style.transform = `translateY(calc(0px - ${nN}))`, RN[3].current.style.transform = `translateY(calc(0px + ${nN}))`
      }
      XN.current && (XN.current.style.filter = `blur(${Math.round(NN/10)}px)`)
    }

    function sN(NN) {
      let {
        custom: nN,
        touch: eN,
        watched: VN
      } = NN;
      const uN = (0, ON.f)("aimingOverlay", "none"),
        KN = "1.2vh",
        HN = "0.3vh";
      (0, tN.useEffect)((() => {
        gN && !iN && GN(gN)
      }), []);
      const FN = (0, tN.useRef)(null !== nN),
        fN = (0, tN.useRef)(!1);
      return (0, tN.useLayoutEffect)((() => {
        var NN;
        (iN = VN, nN) ? null === (NN = YN.current) || void 0 === NN || NN.call(YN, bN(ZN())): (FN.current || VN || fN.current) && GN(ZN());
        FN.current = null !== nN, fN.current = VN
      }), [nN, VN]), (0, tN.useLayoutEffect)((() => () => {
        iN = !1
      }), []), (0, jN.jsxs)(jN.Fragment, {
        children: ["sniper" === uN && (0, jN.jsxs)("div", {
          ref: XN,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, jN.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, jN.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, jN.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, jN.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, jN.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === uN ? 0 : 1
          },
          children: [nN && (0, jN.jsx)(dN.e, {
            settings: nN,
            touch: eN,
            spreadRef: YN
          }), !nN && (0, jN.jsxs)(jN.Fragment, {
            children: [(0, jN.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KN,
                height: HN,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: RN[0]
            }), (0, jN.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KN,
                height: HN,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: RN[1]
            }), (0, jN.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: HN,
                height: KN,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: RN[2]
            }), (0, jN.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: HN,
                height: KN,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: RN[3]
            })]
          })]
        })]
      })
    }
  },
  37359: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      g: () => BN
    });
    eN(37365);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(37350);

    function KN(NN, nN) {
      return Math.max(1, Math.round(NN * nN))
    }

    function HN(NN, nN) {
      const eN = nN * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tN = function(NN, nN) {
          if (NN.lines) return KN(NN.lineThickness, nN) % 2;
          if (NN.dot) return KN(NN.dotSize, nN) % 2;
          return FN(NN, nN) % 2
        }(NN, nN),
        ON = fN(NN.lineThickness * eN, tN),
        VN = KN(NN.lineLength, eN),
        uN = Math.round(NN.gap * eN),
        HN = NN.outline > 0 ? KN(NN.outline, eN) : 0,
        dN = [];
      if (NN.lines && (dN.push({
          x: ON + uN,
          y: 0,
          w: VN,
          h: ON,
          arm: "right"
        }), dN.push({
          x: -uN - VN,
          y: 0,
          w: VN,
          h: ON,
          arm: "left"
        }), dN.push({
          x: 0,
          y: ON + uN,
          w: ON,
          h: VN,
          arm: "down"
        }), NN.tStyle || dN.push({
          x: 0,
          y: -uN - VN,
          w: ON,
          h: VN,
          arm: "up"
        }), 0 === uN && dN.push({
          x: 0,
          y: 0,
          w: ON,
          h: ON
        })), NN.dot) {
        const nN = fN(NN.dotSize * eN, tN),
          VN = NN.lines && 0 === uN && NN.dotSize > NN.lineThickness ? Math.max(nN, ON + 2) : nN,
          KN = (ON - VN) / 2;
        dN.push({
          x: KN,
          y: KN,
          w: VN,
          h: VN
        })
      }
      const LN = dN.map((NN => ({
        ...NN,
        x: NN.x - HN,
        y: NN.y - HN,
        w: NN.w + 2 * HN,
        h: NN.h + 2 * HN
      })));
      let BN = null,
        jN = null;
      if (NN.circle) {
        const nN = KN(NN.circleThickness, eN),
          VN = function(NN, nN) {
            return NN + (NN % 2 === nN ? 0 : 1)
          }(FN(NN, eN), tN),
          uN = (ON - VN) / 2;
        BN = rN(uN, VN, nN), HN > 0 && (jN = rN(uN - HN, VN + 2 * HN, nN + 2 * HN))
      }
      return {
        cell: ON,
        fills: dN,
        outlines: HN > 0 ? LN : [],
        ring: BN,
        ringOutline: jN
      }
    }

    function FN(NN, nN) {
      return Math.round(NN.circleRadius * nN * 2 + KN(NN.circleThickness, nN))
    }

    function fN(NN, nN) {
      return Math.max(2 - nN, 2 * Math.round((NN - nN) / 2) + nN)
    }

    function rN(NN, nN, eN) {
      const tN = 2 * eN >= nN - 1;
      return {
        x: NN,
        y: NN,
        size: nN,
        border: Math.min(eN, Math.floor(nN / 2)),
        filled: tN
      }
    }
    var dN = eN(1521);
    const LN = 1.4;

    function BN(NN, nN) {
      return NN && nN ? `scale(${LN})` : "scale(1)"
    }

    function jN(NN) {
      return "classic" === NN.settings.style ? (0, dN.jsx)(RN, {
        ...NN
      }) : (0, dN.jsx)(ZN, {
        ...NN
      })
    }
    const TN = .125;

    function hN(NN, nN) {
      const eN = {};
      if (NN.color !== uN.e.color && (eN.color = (0, uN.h)(NN.color)), NN.opacity !== uN.e.opacity && (eN.opacity = NN.opacity / 100), NN.outline !== uN.e.outline || NN.outlineColor !== uN.e.outlineColor) {
        const nN = NN.outline,
          tN = (0, uN.h)(NN.outlineColor);
        eN.textShadow = nN > 0 ? `-${nN}px 0 ${tN}, 0 ${nN}px ${tN}, ${nN}px 0 ${tN}, 0 -${nN}px ${tN}` : "none"
      }
      if (NN.size !== uN.e.size) {
        const tN = NN.size / 100;
        eN.fontSize = nN ? `calc(max(1.3rem, 18px) * ${tN})` : `calc(1.3rem * ${tN})`, eN.marginTop = `-${TN}em`, eN.transformOrigin = `50% calc(50% + ${TN}em)`
      }
      return eN
    }

    function RN(NN) {
      let {
        settings: nN,
        touch: eN,
        inPreview: tN,
        inEditor: VN,
        pressed: uN = !1,
        pressRef: KN
      } = NN;
      return (0, dN.jsx)("div", {
        className: ON()("Crosshair", {
          Touch: eN,
          CrosshairInPreview: tN,
          CrosshairInEditor: VN || tN
        }),
        ref: KN,
        style: {
          transform: BN(uN, nN.growOnClick),
          ...hN(nN, eN)
        },
        children: "+"
      })
    }

    function XN(NN, nN) {
      return NN / nN + "px"
    }

    function YN(NN, nN, eN, tN) {
      return {
        ...iN(NN, nN, eN),
        width: XN(NN.w, eN),
        height: XN(NN.h, eN),
        background: tN
      }
    }

    function gN(NN, nN, eN) {
      return {
        left: XN(NN.x, nN),
        top: XN(NN.y, nN),
        width: XN(NN.size, nN),
        height: XN(NN.size, nN),
        borderWidth: XN(NN.border, nN),
        borderColor: eN,
        background: NN.filled ? eN : void 0
      }
    }
    const JN = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function iN(NN, nN, eN) {
      const [tN, ON] = NN.arm ? JN[NN.arm] : [0, 0], VN = Math.round(nN * eN);
      return {
        left: XN(NN.x + tN * VN, eN),
        top: XN(NN.y + ON * VN, eN)
      }
    }

    function wN(NN) {
      return NN.arm ? {
        "data-arm": NN.arm,
        "data-x": NN.x,
        "data-y": NN.y
      } : {}
    }

    function ZN(NN) {
      let {
        settings: nN,
        inPreview: eN,
        inEditor: tN,
        pressed: KN = !1,
        spread: FN,
        spreadRef: fN
      } = NN;
      const rN = (0, VN.useRef)(null),
        {
          box: BN,
          dpr: jN
        } = function(NN) {
          const [nN, eN] = (0, VN.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, VN.useLayoutEffect)((() => {
            const nN = NN.current;
            if (!nN) return;
            const tN = () => {
              const NN = nN.getBoundingClientRect(),
                tN = window.devicePixelRatio || 1;
              eN((nN => nN.dpr === tN && nN.box.left === NN.left && nN.box.top === NN.top && nN.box.width === NN.width && nN.box.height === NN.height ? nN : {
                box: {
                  left: NN.left,
                  top: NN.top,
                  width: NN.width,
                  height: NN.height
                },
                dpr: tN
              }))
            };
            tN();
            const ON = new ResizeObserver(tN);
            return ON.observe(nN), window.addEventListener("resize", tN), window.addEventListener("scroll", tN, !0), () => {
              ON.disconnect(), window.removeEventListener("resize", tN), window.removeEventListener("scroll", tN, !0)
            }
          }), [NN]), nN
        }(rN),
        TN = (0, VN.useRef)(jN);
      TN.current = jN;
      const hN = HN(nN, jN, KN && nN.growOnClick ? LN : 1),
        RN = function(NN, nN, eN) {
          const tN = Math.round((NN.left + NN.width / 2) * eN - nN / 2),
            ON = Math.round((NN.top + NN.height / 2) * eN - nN / 2);
          return {
            x: tN / eN - NN.left,
            y: ON / eN - NN.top
          }
        }(BN, hN.cell, jN),
        XN = (0, uN.h)(nN.color),
        JN = (0, uN.h)(nN.outlineColor),
        ZN = (0, VN.useRef)(0);
      (0, VN.useLayoutEffect)((() => {
        if (fN) return fN.current = NN => {
          var nN;
          ZN.current = NN, null === (nN = rN.current) || void 0 === nN || nN.querySelectorAll("[data-arm]").forEach((nN => {
            Object.assign(nN.style, iN(function(NN) {
              return {
                x: Number(NN.dataset.x),
                y: Number(NN.dataset.y),
                arm: NN.dataset.arm
              }
            }(nN), NN, TN.current))
          }))
        }, () => {
          fN.current = null
        }
      }), [fN]);
      const bN = null !== FN && void 0 !== FN ? FN : ZN.current;
      return (0, dN.jsx)("div", {
        ref: rN,
        className: ON()("CrosshairShapes", {
          CrosshairInPreview: eN,
          CrosshairInEditor: tN || eN,
          CrosshairSpreads: void 0 !== fN
        }),
        children: (0, dN.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: RN.x,
            top: RN.y,
            opacity: nN.opacity / 100
          },
          children: (0, dN.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [hN.ringOutline && (0, dN.jsx)("div", {
              className: "CrosshairRing",
              style: gN(hN.ringOutline, jN, JN)
            }), hN.outlines.map(((NN, nN) => (0, dN.jsx)("div", {
              className: "CrosshairPart",
              ...wN(NN),
              style: YN(NN, bN, jN, JN)
            }, `o${nN}`))), hN.ring && (0, dN.jsx)("div", {
              className: "CrosshairRing",
              style: gN(hN.ring, jN, XN)
            }), hN.fills.map(((NN, nN) => (0, dN.jsx)("div", {
              className: "CrosshairPart",
              ...wN(NN),
              style: YN(NN, bN, jN, XN)
            }, `f${nN}`)))]
          })
        })
      })
    }
  },
  37372: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      f: () => TN,
      j: () => jN
    });
    var tN = eN(37350);
    const ON = "XH1-",
      VN = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      uN = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KN = ["color", "outlineColor"],
      HN = 1 + 3 * KN.length + uN.length + 1,
      FN = Math.ceil(8 * HN / Math.log2(62)),
      fN = ON.length + FN;

    function rN(NN) {
      let nN = 90;
      for (const eN of NN) nN = 31 * nN + eN & 255;
      return nN
    }
    const dN = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      LN = BigInt(dN.length);

    function BN(NN, nN) {
      let eN = 0n;
      for (const ON of NN) {
        const NN = dN.indexOf(ON);
        if (NN < 0) return null;
        eN = eN * LN + BigInt(NN)
      }
      if (eN >> BigInt(8 * nN) !== 0n) return null;
      const tN = [];
      for (let ON = 0; ON < nN; ON++) tN.unshift(Number(0xffn & eN)), eN >>= 8n;
      return tN
    }

    function jN(NN) {
      let nN = "shapes" === NN.style ? 1 : 0;
      VN.forEach(((eN, tN) => {
        NN[eN] && (nN |= 1 << tN + 1)
      }));
      const eN = [nN];
      for (const ON of KN) {
        const nN = (0, tN.g)(ON, NN[ON]);
        eN.push(nN >> 16 & 255, nN >> 8 & 255, 255 & nN)
      }
      for (const ON of uN) {
        const {
          min: nN,
          step: VN
        } = tN.d[ON];
        eN.push(Math.round(((0, tN.g)(ON, NN[ON]) - nN) / VN))
      }
      return eN.push(rN(eN)), ON + function(NN, nN) {
        let eN = 0n;
        for (const ON of NN) eN = eN << 8n | BigInt(ON);
        let tN = "";
        for (let ON = 0; ON < nN; ON++) tN = dN[Number(eN % LN)] + tN, eN /= LN;
        return tN
      }(eN, FN)
    }

    function TN(NN) {
      for (const nN of NN.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${FN}})`, "gi"))) {
        const NN = hN(BN(nN[1], HN));
        if (NN) return NN
      }
      return null
    }

    function hN(NN) {
      if (!NN || NN.length !== HN || rN(NN.slice(0, -1)) !== NN[NN.length - 1]) return null;
      const nN = NN[0],
        eN = {
          ...tN.e,
          style: 1 & nN ? "shapes" : "classic"
        };
      VN.forEach(((NN, tN) => {
        eN[NN] = 0 !== (nN & 1 << tN + 1)
      }));
      let ON = 1;
      for (const tN of KN) eN[tN] = NN[ON] << 16 | NN[ON + 1] << 8 | NN[ON + 2], ON += 3;
      for (const VN of uN) {
        const {
          min: nN,
          step: uN
        } = tN.d[VN];
        eN[VN] = (0, tN.g)(VN, nN + NN[ON] * uN), ON++
      }
      return eN
    }
  },
  37350: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => ON,
      g: () => VN,
      h: () => FN,
      k: () => HN,
      l: () => fN,
      p: () => KN,
      s: () => uN
    });
    const tN = {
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
      ON = Object.freeze({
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

    function VN(NN, nN) {
      var eN;
      const {
        min: VN,
        max: uN,
        step: KN
      } = tN[NN];
      if (!Number.isFinite(nN)) return ON[NN];
      const HN = (null !== (eN = String(KN).split(".")[1]) && void 0 !== eN ? eN : "").length,
        FN = Number((Math.round(nN / KN) * KN).toFixed(HN));
      return Math.min(uN, Math.max(VN, FN))
    }

    function uN(NN, nN, eN) {
      const tN = "number" === typeof eN ? VN(nN, eN) : eN;
      return {
        ...NN,
        [nN]: tN
      }
    }

    function KN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ON).every((tN => eN.includes(tN) || NN[tN] === nN[tN]))
    }

    function HN(NN) {
      return KN(NN, ON)
    }

    function FN(NN) {
      return `#${NN.toString(16).padStart(6,"0")}`
    }

    function fN(NN) {
      const nN = /^#?([0-9a-f]{6})$/i.exec(NN.trim());
      return nN ? parseInt(nN[1], 16) : null
    }
  },
  37375: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      h: () => rN,
      j: () => dN,
      l: () => LN
    });
    var tN = eN(77),
      ON = eN(40),
      VN = eN(37372),
      uN = eN(37350);
    const KN = "crosshairCode";
    let HN = null;
    const FN = new Set;

    function fN() {
      if (null === HN) {
        var NN;
        const nN = ON.h.getItem(KN);
        HN = null !== (NN = "string" === typeof nN ? (0, VN.f)(nN) : null) && void 0 !== NN ? NN : uN.e
      }
      return HN
    }

    function rN(NN) {
      HN = NN, (0, uN.k)(NN) ? ON.h.removeItem(KN) : ON.h.setItem(KN, (0, VN.j)(NN));
      for (const nN of FN) nN()
    }

    function dN(NN) {
      return FN.add(NN), () => {
        FN.delete(NN)
      }
    }

    function LN() {
      const [NN, nN] = (0, tN.useState)(fN);
      return (0, tN.useEffect)((() => {
        const NN = () => {
          nN(fN())
        };
        return NN(), dN(NN)
      }), []), NN
    }
  },
  11819: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      c: () => KN
    });
    var tN = eN(880),
      ON = eN(2070);
    class VN {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(NN) || this.marks.set(NN, nN)
      }
      markAnswer(NN, nN) {
        this.mark("ahead" === NN ? "phase_ahead_answered" : "phase_own_answered", nN.at);
        const eN = "ahead" === NN ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === nN.askedAt || this.asks.has(eN) || this.asks.set(eN, {
          sentAtMs: nN.askedAt,
          readAtMs: nN.at
        })
      }
      arrivals() {
        return tN.M.flatMap((NN => {
          const nN = this.asks.get(NN),
            eN = void 0 === nN ? void 0 : (0, ON.d)(nN.sentAtMs, nN.readAtMs);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
      marked() {
        return tN.M.flatMap((NN => {
          var nN;
          const eN = null !== (nN = this.marks.get(NN)) && void 0 !== nN ? nN : uN.marks.get(NN);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
    }
    const uN = new VN;

    function KN(NN) {
      uN.mark(NN)
    }
  },
  40830: (NN, nN, eN) => {
    function tN(NN, nN, eN, tN) {
      return !(eN && !NN.aimable) && (!nN || NN.gun && "head" !== tN)
    }

    function ON(NN) {
      return Math.max(.1 * NN, 1)
    }

    function VN(NN, nN) {
      return !NN && nN
    }
    eN.d(nN, {
      c: () => VN,
      f: () => ON,
      i: () => tN
    })
  },
  40834: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      i: () => uN
    });
    let tN = null;
    const ON = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      VN = {
        crosshairAccuracy: NN => {
          const nN = ON.crosshairAccuracy.at(-1);
          nN ? nN.hook(NN) : tN = NN
        },
        turnDamageIndicators: NN => {
          var nN;
          null === (nN = ON.turnDamageIndicators.at(-1)) || void 0 === nN || nN.hook(NN)
        },
        turnSoundCues: NN => {
          var nN;
          null === (nN = ON.turnSoundCues.at(-1)) || void 0 === nN || nN.hook(NN)
        }
      };

    function uN(NN, nN) {
      const eN = {
          hook: nN
        },
        uN = ON[NN];
      if (uN.push(eN), "crosshairAccuracy" === NN && null !== tN) {
        const NN = tN;
        tN = null, VN.crosshairAccuracy(NN)
      }
      return () => {
        const NN = uN.indexOf(eN); - 1 !== NN && uN.splice(NN, 1)
      }
    }

    function KN() {
      return VN
    }
  },
  37347: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      i: () => ON
    });
    var tN = eN(21);

    function ON(NN, nN) {
      return NN && !nN
    }

    function VN() {
      return ON(tN.d.get("isTouchScreen"), tN.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  40340: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => FN,
      h: () => uN,
      j: () => KN
    });
    var tN = eN(742),
      ON = eN(3125);

    function VN(NN) {
      return NN === (0, ON.g)().wW ? (0, ON.g)().cW : NN
    }

    function uN(NN, nN) {
      const eN = VN(nN);
      return String(eN) === String(NN.cW) ? NN.cW : eN
    }

    function KN(NN) {
      return !(0, tN.G)(NN) && VN(NN) === (0, ON.g)().cW
    }
    const HN = "gravity";

    function FN() {
      return (0, ON.g)().physics[HN][1]
    }
  },
  40511: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      InGameUi: () => bN.d,
      LobbyLeaderboard: () => yN.c,
      loadCharacterCustomisationUI: () => CN,
      loadCharacterPreview: () => MN,
      loadGameAheadOfCode: () => oN,
      matchmakeAndPlay: () => IN,
      matchmakeForAhead: () => HN.h,
      setUpGame: () => DN
    });
    var tN = eN(1478),
      ON = eN(730),
      VN = eN(21),
      uN = eN(40515),
      KN = eN(40523),
      HN = eN(40529),
      FN = eN(2468),
      fN = eN(40553);

    function rN() {
      return !1 !== FN.e.get("canCustomiseChar")
    }
    let dN = !1;
    var LN = eN(1650),
      BN = eN(6710),
      jN = eN(1485),
      TN = eN(906),
      hN = eN(6060),
      RN = eN(6705),
      XN = eN(40517),
      YN = eN(11817);

    function gN() {
      return {
        joinStarted: RN.e,
        language: jN.f.get().getCurrentLanguageCode()
      }
    }

    function JN() {
      return new Promise((NN => {
        (0, BN.y)(NN)
      }))
    }

    function iN() {
      (0, RN.e)() || (0, YN.loadWasmPlayAhead)().catch((NN => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", NN)
      }))
    }
    var wN = eN(5911),
      ZN = eN(1271);
    var bN = eN(40569),
      GN = eN(980),
      sN = eN(1596);
    let cN = null;

    function oN(NN, nN) {
      (cN ??= (0, sN.i)(GN.p).then((NN => !0 === NN), (() => !1)), cN).then((async eN => {
        if (!eN || !nN()) return;
        const tN = await (0, YN.loadWasmPlay)();
        nN() && tN.loadGameAheadOfCode(NN, nN)
      })).catch((() => {}))
    }
    var yN = eN(41165);

    function CN() {
      return eN.e(263).then((() => eN(57347)))
    }

    function MN() {
      return eN.e(658).then((() => eN(57356)))
    }
    async function DN() {
      return await async function() {
        if ((0, BN.i)()) {
          if ((0, XN.d)()) try {
            await (0, BN.w)("wasm loads ahead");
            const NN = await (0, YN.importClientLoad)();
            await Promise.race([NN.startLoadAheadOfJoin(gN()), JN()]), await (0, BN.w)("wasm previews");
            const {
              pagePreviews: nN
            } = await Promise.all([eN.e(180), eN.e(101), eN.e(251), eN.e(280), eN.e(105), eN.e(104), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(55), eN.e(313), eN.e(81)]).then((() => eN(57366)));
            nN().prefetch((0, BN.i)() ? BN.w : void 0)
          } catch (NN) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", NN)
          }
          await JN()
        }
      }(), (0, YN.loadWasmPreviews)()
    }
    dN || (dN = !0, document.addEventListener("keydown", (NN => {
      (0, fN.e)(NN, rN)
    }))), (0, XN.d)() && (0, hN.c)((() => {
      (0, RN.e)() || (0, YN.importClientLoad)().then((async NN => {
        if ((0, RN.e)()) return;
        const nN = NN.startLoadAheadOfJoin(gN());
        (0, TN.b)((() => {
          (0, RN.e)() || NN.probeWebgl2AheadOfJoin()
        })), await nN, (0, TN.b)(iN)
      }), (NN => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", NN)
      }))
    }));
    const pN = VN.d.get("router");
    null === pN ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function NN(nN) {
      if ((0, ZN.f)(nN.state.location.pathname)) return void(0, YN.loadWasmPlay)().catch((() => {}));
      const eN = nN.subscribe((tN => {
        (0, ZN.f)(tN.location.pathname) && (eN(), (0, wN.d)().then((() => {
          NN(nN)
        })))
      }))
    }(pN), (0, KN.e)(), (0, uN.e)();
    const vN = (0, HN.e)((async function(NN, nN) {
      let {
        place: eN,
        userContext: VN,
        direct: uN,
        matchedAt: KN,
        rematch: HN
      } = NN;
      const FN = uN ? 1 / 0 : KN;
      let fN;
      try {
        fN = await (0, YN.loadWasmPlay)()
      } catch (rN) {
        return console.error("The wasm client did not load:", rN), (0, LN.q)({
          websocketUrl: null
        }), tN.c.errorWithCode(String(rN), ON.n.CONNECT_TO_GAME_SERVER, {
          error: rN,
          severity: nN.aborted ? "low" : "medium",
          HV: nN.aborted
        })
      }
      return fN.playWasmGame({
        userContext: VN,
        place: eN,
        matchedAt: FN,
        rematch: HN
      }, nN)
    }));

    function IN() {
      return (0, YN.loadWasmPlay)().catch((() => {})), vN(...arguments)
    }
  },
  11817: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      importClientLoad: () => rN,
      loadWasmPlay: () => BN,
      loadWasmPlayAhead: () => jN,
      loadWasmPreviews: () => TN
    });
    var tN = eN(5629),
      ON = eN(3015),
      VN = eN(2768),
      uN = eN(6673),
      KN = eN(4788),
      HN = eN(6705),
      FN = eN(11819);
    let fN = null;

    function rN() {
      return Promise.all([eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(281), eN.e(80)]).then((() => eN(45411)))
    }

    function dN() {
      return Promise.all([eN.e(97), eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(194), eN.e(313), eN.e(119), eN.e(281), eN.e(264), eN.e(348), eN.e(85)]).then((() => eN(45442)))
    }

    function LN() {
      Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(120), eN.e(346), eN.e(347), eN.e(116), eN.e(232), eN.e(282), eN.e(264), eN.e(60)]).then((() => eN(45579))).catch((() => {}))
    }

    function BN() {
      return uN.c.cancelDownloadForJoin(), (0, KN.e)(), (0, ON.e)(), (0, HN.i)(), (0, VN.g)(), LN(), rN().then((NN => {
        let {
          startJoinLoad: nN
        } = NN;
        nN()
      }), (() => {})), fN ??= dN().then((NN => ((0, FN.c)("phase_chunk"), NN.startWasmPlay(), (0, FN.c)("phase_start"), NN.followPageUiPack((NN => {
        tN.c.showGamePack(NN)
      })), NN)), (NN => {
        throw fN = null, NN
      })), fN
    }

    function jN() {
      return LN(), eN.e(140).then((() => eN(45617))).catch((() => {})), dN().then((() => {
        (0, FN.c)("phase_chunk")
      }))
    }

    function TN() {
      return dN().then((NN => {
        NN.startWasmPreviews(), NN.prefetchWasmPreviews()
      }))
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  40539: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      i: () => fN,
      j: () => LN,
      l: () => rN
    });
    var tN = eN(448),
      ON = eN(1071),
      VN = eN(1085),
      uN = eN(40);
    const KN = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      HN = "playSessionGameNameWithVariation",
      FN = "wasMatchmakePlayer";

    function fN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      (0, VN.k)(NN, KN)
    }

    function rN() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).setItem(FN, !0)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      return (0, VN.e)(NN, KN)
    }

    function LN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.i;
      const eN = (0, VN.e)(nN, KN),
        fN = function(NN) {
          const nN = NN.getItem(HN);
          return "string" !== typeof nN ? null : nN
        }(nN),
        rN = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).getItem(FN)
        }(nN);
      let dN;
      return dN = null !== eN && null !== fN && (0, VN.h)(nN, KN) && function(NN, nN, eN) {
          const ON = (0, tN.sc)(NN),
            VN = (0, tN.sc)(nN),
            uN = (0, tN.mc)(NN),
            KN = (0, tN.mc)(nN);
          return !(ON !== VN || !eN) || ON === VN && uN === KN
        }(fN, NN, rN) ? eN : (0, ON.g)(), (0, VN.n)(nN, KN, dN), nN.setItem(HN, NN),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).removeItem(FN)
        }(nN), dN
    }
  },
  40531: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => iN,
      g: () => wN
    });
    var tN = eN(757),
      ON = eN(145),
      VN = eN(1024),
      uN = eN(748),
      KN = eN(3708),
      HN = eN(448),
      FN = eN(762),
      fN = eN(1060),
      rN = eN(1100),
      dN = eN(6476),
      LN = eN(125),
      BN = eN(817),
      jN = eN(2152),
      TN = eN(787),
      hN = eN(40539),
      RN = eN(40),
      XN = eN(1079),
      YN = eN(1029),
      gN = eN(39967),
      JN = eN(1650);

    function iN() {
      var NN, nN;
      return [...null !== (NN = navigator.languages) && void 0 !== NN ? NN : [null !== (nN = navigator.language) && void 0 !== nN ? nN : "none"], "EN-gb"]
    }

    function wN(NN, nN, eN, wN, ZN) {
      const bN = (0, tN.k)(nN) ? (0, tN.o)(nN) : null,
        GN = NN.isLoggedIn() && void 0 !== (0, ON.c)(VN.l, BN.siteUsed) ? (0, YN.g)() : null,
        {
          review: sN
        } = (0, JN.b)(),
        cN = {
          cookies: (0, jN.getAllCookiesForGameNameWithVariation)(nN),
          isMobile: (0, LN.isMobile)(),
          isUsingCustomGameTexturePack: null !== bN && ZN(bN),
          generalCookies: {
            joinDiscord: !!RN.h.getItem("DiscordPressed"),
            newGo: dN.d,
            ...NN.getMetricsCookies(),
            trafficCode: wN,
            compliance: LN.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, LN.getBrowserName)(),
            version: (0, LN.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, LN.getPlatformType)(),
            deviceType: (0, TN.b)()
          },
          isLoggedIn: NN.isLoggedIn(),
          lobbyName: eN,
          languages: iN(),
          version: uN.b,
          siteUsed: BN.siteUsed,
          subsiteUsed: BN.subsiteUsed,
          playSessionId: (0, hN.j)(nN),
          visitSessionId: (0, XN.getVisitSessionId)(),
          clientReason: fN.q.reason,
          budgetBasis: (0, gN.h)(),
          utcOffsetMinutes: (0, KN.l)(),
          ...null !== rN.k && {
            diagClaim: rN.k.claimId
          },
          ...null !== GN && {
            webGpuLoss: GN
          },
          ...null !== sN && {
            review: sN
          }
        };
      return null !== bN && (0, HN.md)(bN) ? (cN.lobbyName = (0, tN.h)(bN, (0, tN.n)(nN), eN), {
        roomName: `classic_${FN.d}`,
        joinOptions: cN
      }) : {
        roomName: nN,
        joinOptions: cN
      }
    }
  },
  40316: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => bN
    });
    var tN = eN(40324),
      ON = eN(888),
      VN = eN(7287),
      uN = eN(40327),
      KN = eN(40333),
      HN = eN(40394),
      FN = eN(40340),
      fN = eN(456),
      rN = eN.n(fN),
      dN = eN(3125),
      LN = eN(40391),
      BN = eN(27),
      jN = eN(21),
      TN = eN(40342),
      hN = eN(40344),
      RN = eN(40352),
      XN = eN(40355),
      YN = eN(40369),
      gN = eN(40378),
      JN = eN(40387);
    const iN = new Set(["note"]);
    const wN = {
      stop: () => wN,
      fade: () => wN,
      rate: () => wN,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => wN,
      setPannerAttr: () => wN,
      setPosition: () => wN,
      setMuffle: () => wN
    };
    class ZN {
      constructor(NN) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new HN.h, this._howl = (0, KN.countDecodesAs)(new VN.Howl({
          src: [...(0, tN.q)(NN).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = this._howl.play(uN.b);
        NN && this._howl.loop(!0, nN);
        let eN = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), nN);
        const tN = {
          stop: () => {
            var NN;
            return null === (NN = this.liveHowl()) || void 0 === NN || NN.stop(nN), tN
          },
          fade: (NN, eN, ON) => {
            var VN;
            return null === (VN = this.liveHowl()) || void 0 === VN || VN.fade(NN, eN, ON, nN), tN
          },
          rate: NN => {
            var eN;
            return null === (eN = this.liveHowl()) || void 0 === eN || eN.rate(NN, nN), tN
          },
          stopsAtOnce: () => this._howl.playing(nN) && !this._howl._playLock,
          isAlive: () => {
            const NN = this._howl._soundById(nN);
            return !this._loadFailed && !!NN && !NN._ended
          },
          getDurationMs: () => this._howl._soundById(nN) ? 1e3 * this._howl.duration(nN) / this._howl.rate(nN) : 0,
          getVolume: () => eN * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eN,
          setRelativeVolume: NN => {
            var ON;
            if (NN > 1) throw new Error("Volume should be <= 1");
            return eN = jN.d.get("soundOnFromAd") ? NN : 0, null === (ON = this.liveHowl()) || void 0 === ON || ON.volume(Math.min(1, eN * this._volumeMultiplier.getTotalMultipliedVal()), nN), tN
          },
          setPannerAttr: NN => {
            let {
              coneInnerAngle: eN,
              coneOuterAngle: ON = 360,
              coneOuterGain: VN,
              distanceModel: uN,
              maxDistance: KN,
              panningModel: HN,
              refDistance: FN,
              rolloffFactor: fN
            } = NN;
            return this._setPannerAttr({
              id: nN,
              coneInnerAngle: eN,
              coneOuterAngle: ON,
              coneOuterGain: VN,
              distanceModel: uN,
              maxDistance: KN,
              panningModel: HN,
              refDistance: FN,
              rolloffFactor: fN
            }), tN
          },
          setPosition: NN => {
            var eN;
            return null === (eN = this.liveHowl()) || void 0 === eN || eN.pos(NN[2], NN[1], NN[0], nN), tN
          },
          setMuffle: NN => {
            const eN = this.liveHowl();
            return eN && (0, JN.e)(eN, nN, NN), tN
          }
        };
        return tN
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, uN.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(NN) {
        this._volumeMultiplier.setMultiplierType("globalVolume", NN), this._howl.volume(NN)
      }
      _setPannerAttr(NN) {
        let {
          id: nN,
          coneInnerAngle: eN = 360,
          coneOuterAngle: tN = 360,
          coneOuterGain: ON = 0,
          distanceModel: VN = "inverse",
          maxDistance: uN = 1e3,
          panningModel: KN = "HRTF",
          refDistance: HN = LN.g,
          rolloffFactor: FN = 1
        } = NN;
        const fN = this.liveHowl();
        if (null === fN) return;
        fN.pannerAttr({
          coneOuterAngle: tN
        }, nN);
        const rN = {
          coneInnerAngle: eN,
          coneOuterAngle: tN,
          coneOuterGain: ON,
          distanceModel: VN,
          maxDistance: uN,
          panningModel: KN,
          refDistance: HN,
          rolloffFactor: FN
        };
        fN.pannerAttr(rN, nN)
      }
    }
    const bN = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new TN.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BN.k.subscribe("appManagerUpdated|soundVolume", (NN => {
          const nN = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eN of nN) eN.setGlobalVolume(NN)
        }))
      }
      play(NN, nN) {
        var eN;
        let VN, uN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eN = (0, dN.g)()) || void 0 === eN ? void 0 : eN.cW,
          KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LN.f,
          HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LN.g,
          fN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BN;
        (0, dN.g)() ? VN = !!Array.isArray(uN) || (0, FN.c)(uN) !== (null === (BN = (0, dN.g)()) || void 0 === BN ? void 0 : BN.cW): VN = !1;
        const jN = (0, tN.i)(NN),
          hN = this.loadSound(VN ? this.spatialSounds : this.stereoSounds, NN);
        if (!VN) {
          const NN = hN.play(fN);
          return NN.setRelativeVolume(nN), NN
        }
        const RN = (0, dN.g)(),
          XN = Array.isArray(uN) ? uN : RN.pG.EY(uN),
          YN = RN.pG.EY(RN.cW);
        if (!XN || rN().sqrDist(XN, YN) > KN * KN) return wN;
        let JN;
        if (!fN) {
          if (!this.spatialVoices.admit({
              group: iN.has(jN) ? null : (0, TN.h)(NN),
              loudness: (0, TN.g)(nN, rN().Uu(XN, YN), HN),
              startMs: performance.now(),
              getDurationMs: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.getDurationMs()) && void 0 !== NN ? NN : 0
              },
              isAlive: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.isAlive()) && void 0 !== NN && NN
              },
              canStop: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.stopsAtOnce()) && void 0 !== NN && NN
              },
              stop: () => {
                var NN;
                null === (NN = JN) || void 0 === NN || NN.stop()
              }
            })) return wN
        }
        return JN = hN.play(fN), JN.setRelativeVolume(nN), JN.setPannerAttr({
          refDistance: HN
        }), JN.setPosition([XN[0], XN[1] + ON.d.Xh * ON.d.playerEyeToHeightRatio, XN[2]]), !fN && (0, gN.g)() && (0, gN.f)(jN, NN, XN[0] - YN[0], XN[2] - YN[2]), JN
      }
      preload(NN) {
        const nN = (0, tN.l)(NN) ? [NN] : (0, tN.u)(NN);
        if (0 === nN.length) throw new Error(`Invalid sound name ${NN} (no sound has it or starts with it)`);
        for (const eN of nN) this.loadSound(this.stereoSounds, eN)
      }
      preloadAtIdle(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XN.e;
        const eN = NN.filter((NN => !this.idlePreloads.has(NN)));
        for (const ON of eN) this.idlePreloads.add(ON);
        const tN = this.idlePreloadGeneration;
        (0, RN.c)(eN, {
          ...nN,
          HV: () => tN !== this.idlePreloadGeneration,
          fetchFile: NN => {
            this.idlePreloads.delete(NN);
            try {
              return this.preload(NN), Promise.resolve()
            } catch (nN) {
              return Promise.reject(nN)
            }
          }
        })
      }
      loadSound(NN, nN) {
        const eN = NN[nN];
        if (eN) return eN;
        const ON = this.makeSound(NN, nN);
        for (const uN of null !== (VN = (0, tN.o)(nN)) && void 0 !== VN ? VN : []) {
          var VN;
          NN[uN] || this.makeSound(NN, uN)
        }
        return ON
      }
      makeSound(NN, nN) {
        (0, XN.h)(nN);
        const eN = new ZN(nN);
        return eN.setGlobalVolume(jN.d.get("soundVolume")), NN[nN] = eN, eN
      }
      freeSoundsAfterGame() {
        (0, YN.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const NN of [this.stereoSounds, this.spatialSounds])
          for (const [nN, eN] of Object.entries(NN)) !hN.e.has((0, tN.i)(nN)) && eN.loaded() && (eN.unloadOnceIdle(), delete NN[nN])
      }
    }
  },
  40982: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(145);
    const ON = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function VN(NN) {
      return (0, tN.c)(ON, NN)
    }
  },
  39877: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => TN,
      E: () => hN,
      F: () => XN,
      b: () => ON,
      d: () => LN,
      e: () => uN,
      i: () => BN,
      j: () => RN,
      m: () => dN,
      p: () => YN,
      q: () => VN,
      r: () => fN,
      t: () => rN,
      x: () => jN
    });
    var tN = eN(2378);
    const ON = [{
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

    function VN(NN) {
      return (0, tN.s)(NN.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function uN(NN, nN) {
      const {
        numLines: eN,
        charsPerLine: tN
      } = ON[nN];
      return gN(NN, eN, tN, !1)
    }
    const KN = 7 / 8,
      HN = .25,
      FN = 8;

    function fN(NN, nN) {
      return {
        width: Math.min(NN, FN) - 2 * HN,
        height: Math.min(nN, FN) - 2 * HN
      }
    }

    function rN(NN, nN, eN) {
      const tN = fN(NN, nN),
        {
          numLines: VN,
          charsPerLine: uN
        } = ON[eN];
      return {
        numLines: Math.max(1, Math.floor(VN / KN * tN.height)),
        charsPerLine: Math.max(1, Math.floor(uN * tN.width))
      }
    }

    function dN(NN, nN, eN, tN) {
      const {
        numLines: ON,
        charsPerLine: VN
      } = rN(eN, tN, nN);
      return gN(NN, ON, VN, !1)
    }
    const LN = 32e3;

    function BN(NN) {
      return NN.slice(0, LN)
    }
    const jN = 512e3,
      TN = 64,
      hN = jN;

    function RN(NN, nN) {
      const eN = Math.max(0, hN - nN),
        tN = Math.min(jN, eN);
      return NN.slice(0, tN)
    }
    const XN = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      cu: {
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

    function YN(NN, nN) {
      const {
        numLines: eN,
        charsPerLine: tN
      } = XN[nN];
      return gN(NN, eN, tN, !1)
    }

    function gN(NN, nN, eN, tN, ON) {
      (ON || tN) && (NN = NN.slice(0, null !== ON && void 0 !== ON ? ON : nN * eN));
      const VN = NN.split("\n");
      if (VN.length > nN && VN.splice(nN, VN.length - nN), !tN)
        for (let uN = 0; uN < VN.length; uN++) {
          const NN = VN[uN];
          NN.length > eN && (VN[uN] = NN.substring(0, eN), VN.length < nN && VN.splice(uN + 1, 0, NN.substring(eN)))
        }
      return VN.join("\n")
    }
  },
  40975: (NN, nN, eN) => {
    function tN(NN, nN) {
      var eN, tN, ON, VN, uN, KN, HN, FN;
      return NN.name === nN.name && ((null === (eN = NN.attributes) || void 0 === eN || null === (tN = eN.customAttributes) || void 0 === tN ? void 0 : tN.stackKey) === (null === (ON = nN.attributes) || void 0 === ON || null === (VN = ON.customAttributes) || void 0 === VN ? void 0 : VN.stackKey) && (!0 !== (null === (uN = NN.attributes) || void 0 === uN || null === (KN = uN.customAttributes) || void 0 === KN ? void 0 : KN.unstackable) && !0 !== (null === (HN = nN.attributes) || void 0 === HN || null === (FN = HN.customAttributes) || void 0 === FN ? void 0 : FN.unstackable)))
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  12255: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    var tN = eN(12191);
    const ON = "Air",
      VN = Object.freeze(new tN.h(ON, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41098: (NN, nN, eN) => {
    function tN(NN) {
      return NN.includes("Leaf Bed")
    }

    function ON(NN) {
      return / Bed(?: Head)?(?:\||$)/.test(NN) && !tN(NN)
    }

    function VN(NN) {
      return NN.includes(" Strongbed")
    }

    function uN(NN) {
      return tN(NN) || ON(NN) || VN(NN)
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      e: () => VN,
      i: () => ON
    })
  },
  41094: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(41098),
      ON = eN(12141);
    const VN = [],
      uN = [],
      KN = [],
      HN = [];
    for (const fN of Object.keys(ON.q))(0, tN.c)(fN) ? VN.push(fN) : (0, tN.i)(fN) && uN.push(fN), (0, tN.e)(fN) && KN.push(fN), (fN.includes(" Bed Head") || fN.includes(" Strongbed Head")) && HN.push(fN);
    const FN = {
      leafBeds: VN,
      woolBeds: uN,
      strongBeds: KN,
      beds: [...VN, ...uN, ...KN],
      bedHeads: HN,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8931: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => ON,
      h: () => HN,
      k: () => VN,
      m: () => FN,
      p: () => tN,
      r: () => KN
    });
    let tN = function(NN) {
        return NN[NN.DEFAULT = 0] = "DEFAULT", NN[NN.BOAT = 1] = "BOAT", NN[NN.GLIDER = 2] = "GLIDER", NN[NN.BALLOON = 3] = "BALLOON", NN[NN.SLEEPING = 4] = "SLEEPING", NN[NN.RIDING_MOB = 5] = "RIDING_MOB", NN[NN.CAR = 6] = "CAR", NN[NN.HOVERCRAFT = 7] = "HOVERCRAFT", NN
      }({}),
      ON = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.OBSIDIAN = 1] = "OBSIDIAN", NN[NN.SPEED = 2] = "SPEED", NN
      }({}),
      VN = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.IRON = 1] = "IRON", NN[NN.GOLD = 2] = "GOLD", NN[NN.DIAMOND = 3] = "DIAMOND", NN
      }({}),
      uN = function(NN) {
        return NN[NN.YELLOW = 0] = "YELLOW", NN[NN.WHITE = 1] = "WHITE", NN[NN.RED = 2] = "RED", NN[NN.PURPLE = 3] = "PURPLE", NN[NN.PINK = 4] = "PINK", NN[NN.ORANGE = 5] = "ORANGE", NN[NN.MAGENTA = 6] = "MAGENTA", NN[NN.LIME = 7] = "LIME", NN[NN.LIGHT_GRAY = 8] = "LIGHT_GRAY", NN[NN.LIGHT_BLUE = 9] = "LIGHT_BLUE", NN[NN.GREEN = 10] = "GREEN", NN[NN.GRAY = 11] = "GRAY", NN[NN.CYAN = 12] = "CYAN", NN[NN.BROWN = 13] = "BROWN", NN[NN.BLUE = 14] = "BLUE", NN[NN.BLACK = 15] = "BLACK", NN
      }({}),
      KN = function(NN) {
        return NN[NN.ROTATION_1 = 0] = "ROTATION_1", NN[NN.ROTATION_2 = 1] = "ROTATION_2", NN[NN.ROTATION_3 = 2] = "ROTATION_3", NN[NN.ROTATION_4 = 3] = "ROTATION_4", NN
      }({}),
      HN = function(NN) {
        return NN[NN.KART = 0] = "KART", NN[NN.OFF_ROADER = 1] = "OFF_ROADER", NN[NN.CAR = 2] = "CAR", NN[NN.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", NN[NN.ARMORED_CAR = 4] = "ARMORED_CAR", NN[NN.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", NN[NN.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", NN[NN.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", NN
      }({});
    tN.DEFAULT, tN.BOAT, ON.SPEED, tN.GLIDER, VN.DIAMOND, tN.BALLOON, uN.BLACK, tN.SLEEPING, KN.ROTATION_4, tN.RIDING_MOB, tN.CAR, HN.MOONSTONE_MINING_DRILL, tN.HOVERCRAFT;
    let FN = function(NN) {
      return NN[NN.NORMAL = 0] = "NORMAL", NN[NN.GLIDING = 1] = "GLIDING", NN[NN.FLOATING = 2] = "FLOATING", NN
    }({})
  },
  37365: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);