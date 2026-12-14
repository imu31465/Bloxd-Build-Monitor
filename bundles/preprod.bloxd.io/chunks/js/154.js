export const id = 154;
export const ids = [154, 249];
export const modules = {
  40503: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT,
      e: () => XT
    });
    NT(37305);
    var dT = NT(78),
      yT = NT(1826),
      rT = NT(2496),
      xT = NT(2541),
      YT = NT(26),
      GT = NT(4081),
      oT = NT(40507),
      VT = NT(40515),
      hT = NT(37289),
      mT = NT(37299),
      WT = NT(37321),
      BT = NT(37312);
    var FT = NT(1513);
    const RT = (0, dT.memo)((function() {
      var TT;
      const {
        isTouchScreen: wT,
        clientEscMenuOptions: NT,
        scriptedCameraFacing: rT,
        crosshairShownOverride: RT,
        crosshairGameView: AT
      } = (0, YT.i)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), DT = (0, GT.l)("gunshotOrigin"), MT = (0, dT.useRef)(null), uT = (0, dT.useRef)(!1), [fT, kT] = (0, dT.useState)(ST);
      (0, yT.i)("cameraZoomSet", kT), (0, dT.useEffect)((() => {
        kT(ST())
      }), []);
      const UT = (0, xT.m)("heldItemAim"),
        lT = (0, WT.n)(),
        bT = (0, GT.l)("_spectatorHud"),
        eT = null !== (TT = null === bT || void 0 === bT ? void 0 : bT.watchingId) && void 0 !== TT ? TT : null,
        LT = !0 === (null === bT || void 0 === bT ? void 0 : bT.close),
        ET = null === bT || void 0 === bT ? void 0 : bT.viewedCrosshair,
        iT = null === bT || void 0 === bT ? void 0 : bT.holdsGun,
        cT = (0, dT.useMemo)((() => function(TT, wT) {
          if (null === TT || void 0 === TT || null === TT.watchingId || !TT.close) return null;
          const NT = void 0 === TT.viewedCrosshair ? null : (0, BT.e)(TT.viewedCrosshair);
          return {
            settings: null !== NT && void 0 !== NT ? NT : wT,
            gun: !0 === TT.holdsGun
          }
        }({
          watchingId: eT,
          close: LT,
          viewedCrosshair: ET,
          holdsGun: iT
        }, lT)), [eT, LT, ET, iT, lT]),
        KT = null === cT ? UT.gun : cT.gun,
        jT = null === cT ? lT : cT.settings,
        PT = (0, dT.useRef)(jT);
      PT.current = jT;
      const qT = (0, dT.useRef)(!0);
      qT.current = null === cT;
      const [zT, sT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => (0, VT.f)("crosshairAccuracy", XT)), []), (0, yT.i)("mouseState", (TT => {
        let {
          isDown: wT
        } = TT;
        const NT = wT && qT.current;
        uT.current = NT, MT.current && (MT.current.style.transform = (0, mT.i)(NT, PT.current.growOnClick)), "shapes" === PT.current.style && sT(NT)
      }));
      const aT = (0, hT.i)(wT, NT.touchActionButtons),
        pT = (0, oT.c)(AT, RT);
      if (null !== cT) {
        if (!1 === pT) return null
      } else {
        if (!(null !== pT && void 0 !== pT ? pT : (0, oT.i)(UT, fT > 1, aT, DT))) return null;
        if ("movement" === rT || "cursor" === rT) return null
      }
      return (0, FT.jsxs)(FT.Fragment, {
        children: [KT && (0, FT.jsx)(gT, {
          custom: jT.forGuns && "shapes" === jT.style ? jT : null,
          touch: wT,
          watched: null !== cT
        }), !KT && (0, FT.jsx)(mT.e, {
          settings: jT,
          touch: wT,
          pressRef: MT,
          pressed: "shapes" === jT.style ? zT : uT.current
        })]
      })
    }));

    function ST() {
      return rT.gameBridge.lookup("cameraZoom", null)
    }
    const AT = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      DT = {
        current: null
      },
      MT = {
        current: null
      };
    let uT = 0,
      fT = 0,
      kT = !1;

    function XT(TT) {
      fT = TT, AT[0].current || DT.current || MT.current ? bT(UT()) : uT = TT
    }

    function UT() {
      return kT ? 0 : fT
    }

    function lT(TT) {
      return ((0, oT.g)(TT) - (0, oT.g)(0)) * window.innerHeight / 100
    }

    function bT(TT) {
      var wT;
      if (null === (wT = MT.current) || void 0 === wT || wT.call(MT, lT(TT)), AT[0].current) {
        const wT = `${(0,oT.g)(TT)}vh`;
        AT[0].current.style.transform = `translateX(calc(0px - ${wT}))`, AT[1].current.style.transform = `translateX(calc(0px + ${wT}))`, AT[2].current.style.transform = `translateY(calc(0px - ${wT}))`, AT[3].current.style.transform = `translateY(calc(0px + ${wT}))`
      }
      DT.current && (DT.current.style.filter = `blur(${Math.round(TT/10)}px)`)
    }

    function gT(TT) {
      let {
        custom: wT,
        touch: NT,
        watched: rT
      } = TT;
      const xT = (0, yT.j)("aimingOverlay", "none"),
        YT = "1.2vh",
        GT = "0.3vh";
      (0, dT.useEffect)((() => {
        uT && !kT && bT(uT)
      }), []);
      const oT = (0, dT.useRef)(null !== wT),
        VT = (0, dT.useRef)(!1);
      return (0, dT.useLayoutEffect)((() => {
        var TT;
        (kT = rT, wT) ? null === (TT = MT.current) || void 0 === TT || TT.call(MT, lT(UT())): (oT.current || rT || VT.current) && bT(UT());
        oT.current = null !== wT, VT.current = rT
      }), [wT, rT]), (0, dT.useLayoutEffect)((() => () => {
        kT = !1
      }), []), (0, FT.jsxs)(FT.Fragment, {
        children: ["sniper" === xT && (0, FT.jsxs)("div", {
          ref: DT,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, FT.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, FT.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, FT.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, FT.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, FT.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === xT ? 0 : 1
          },
          children: [wT && (0, FT.jsx)(mT.e, {
            settings: wT,
            touch: NT,
            spreadRef: MT
          }), !wT && (0, FT.jsxs)(FT.Fragment, {
            children: [(0, FT.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: YT,
                height: GT,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: AT[0]
            }), (0, FT.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: YT,
                height: GT,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: AT[1]
            }), (0, FT.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: GT,
                height: YT,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: AT[2]
            }), (0, FT.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: GT,
                height: YT,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: AT[3]
            })]
          })]
        })]
      })
    }
  },
  37299: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => BT
    });
    NT(37305);
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(37291);

    function YT(TT, wT) {
      return Math.max(1, Math.round(TT * wT))
    }

    function GT(TT, wT) {
      const NT = wT * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        dT = function(TT, wT) {
          if (TT.lines) return YT(TT.lineThickness, wT) % 2;
          if (TT.dot) return YT(TT.dotSize, wT) % 2;
          return oT(TT, wT) % 2
        }(TT, wT),
        yT = VT(TT.lineThickness * NT, dT),
        rT = YT(TT.lineLength, NT),
        xT = Math.round(TT.gap * NT),
        GT = TT.outline > 0 ? YT(TT.outline, NT) : 0,
        mT = [];
      if (TT.lines && (mT.push({
          x: yT + xT,
          y: 0,
          w: rT,
          h: yT,
          arm: "right"
        }), mT.push({
          x: -xT - rT,
          y: 0,
          w: rT,
          h: yT,
          arm: "left"
        }), mT.push({
          x: 0,
          y: yT + xT,
          w: yT,
          h: rT,
          arm: "down"
        }), TT.tStyle || mT.push({
          x: 0,
          y: -xT - rT,
          w: yT,
          h: rT,
          arm: "up"
        }), 0 === xT && mT.push({
          x: 0,
          y: 0,
          w: yT,
          h: yT
        })), TT.dot) {
        const wT = VT(TT.dotSize * NT, dT),
          rT = TT.lines && 0 === xT && TT.dotSize > TT.lineThickness ? Math.max(wT, yT + 2) : wT,
          YT = (yT - rT) / 2;
        mT.push({
          x: YT,
          y: YT,
          w: rT,
          h: rT
        })
      }
      const WT = mT.map((TT => ({
        ...TT,
        x: TT.x - GT,
        y: TT.y - GT,
        w: TT.w + 2 * GT,
        h: TT.h + 2 * GT
      })));
      let BT = null,
        FT = null;
      if (TT.circle) {
        const wT = YT(TT.circleThickness, NT),
          rT = function(TT, wT) {
            return TT + (TT % 2 === wT ? 0 : 1)
          }(oT(TT, NT), dT),
          xT = (yT - rT) / 2;
        BT = hT(xT, rT, wT), GT > 0 && (FT = hT(xT - GT, rT + 2 * GT, wT + 2 * GT))
      }
      return {
        cell: yT,
        fills: mT,
        outlines: GT > 0 ? WT : [],
        ring: BT,
        ringOutline: FT
      }
    }

    function oT(TT, wT) {
      return Math.round(TT.circleRadius * wT * 2 + YT(TT.circleThickness, wT))
    }

    function VT(TT, wT) {
      return Math.max(2 - wT, 2 * Math.round((TT - wT) / 2) + wT)
    }

    function hT(TT, wT, NT) {
      const dT = 2 * NT >= wT - 1;
      return {
        x: TT,
        y: TT,
        size: wT,
        border: Math.min(NT, Math.floor(wT / 2)),
        filled: dT
      }
    }
    var mT = NT(1513);
    const WT = 1.4;

    function BT(TT, wT) {
      return TT && wT ? `scale(${WT})` : "scale(1)"
    }

    function FT(TT) {
      return "classic" === TT.settings.style ? (0, mT.jsx)(AT, {
        ...TT
      }) : (0, mT.jsx)(UT, {
        ...TT
      })
    }
    const RT = .125;

    function ST(TT, wT) {
      const NT = {};
      if (TT.color !== xT.f.color && (NT.color = (0, xT.h)(TT.color)), TT.opacity !== xT.f.opacity && (NT.opacity = TT.opacity / 100), TT.outline !== xT.f.outline || TT.outlineColor !== xT.f.outlineColor) {
        const wT = TT.outline,
          dT = (0, xT.h)(TT.outlineColor);
        NT.textShadow = wT > 0 ? `-${wT}px 0 ${dT}, 0 ${wT}px ${dT}, ${wT}px 0 ${dT}, 0 -${wT}px ${dT}` : "none"
      }
      if (TT.size !== xT.f.size) {
        const dT = TT.size / 100;
        NT.fontSize = wT ? `calc(max(1.3rem, 18px) * ${dT})` : `calc(1.3rem * ${dT})`, NT.marginTop = `-${RT}em`, NT.transformOrigin = `50% calc(50% + ${RT}em)`
      }
      return NT
    }

    function AT(TT) {
      let {
        settings: wT,
        touch: NT,
        inPreview: dT,
        inEditor: rT,
        pressed: xT = !1,
        pressRef: YT
      } = TT;
      return (0, mT.jsx)("div", {
        className: yT()("Crosshair", {
          Touch: NT,
          CrosshairInPreview: dT,
          CrosshairInEditor: rT || dT
        }),
        ref: YT,
        style: {
          transform: BT(xT, wT.growOnClick),
          ...ST(wT, NT)
        },
        children: "+"
      })
    }

    function DT(TT, wT) {
      return TT / wT + "px"
    }

    function MT(TT, wT, NT, dT) {
      return {
        ...kT(TT, wT, NT),
        width: DT(TT.w, NT),
        height: DT(TT.h, NT),
        background: dT
      }
    }

    function uT(TT, wT, NT) {
      return {
        left: DT(TT.x, wT),
        top: DT(TT.y, wT),
        width: DT(TT.size, wT),
        height: DT(TT.size, wT),
        borderWidth: DT(TT.border, wT),
        borderColor: NT,
        background: TT.filled ? NT : void 0
      }
    }
    const fT = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function kT(TT, wT, NT) {
      const [dT, yT] = TT.arm ? fT[TT.arm] : [0, 0], rT = Math.round(wT * NT);
      return {
        left: DT(TT.x + dT * rT, NT),
        top: DT(TT.y + yT * rT, NT)
      }
    }

    function XT(TT) {
      return TT.arm ? {
        "data-arm": TT.arm,
        "data-x": TT.x,
        "data-y": TT.y
      } : {}
    }

    function UT(TT) {
      let {
        settings: wT,
        inPreview: NT,
        inEditor: dT,
        pressed: YT = !1,
        spread: oT,
        spreadRef: VT
      } = TT;
      const hT = (0, rT.useRef)(null),
        {
          box: BT,
          dpr: FT
        } = function(TT) {
          const [wT, NT] = (0, rT.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, rT.useLayoutEffect)((() => {
            const wT = TT.current;
            if (!wT) return;
            const dT = () => {
              const TT = wT.getBoundingClientRect(),
                dT = window.devicePixelRatio || 1;
              NT((wT => wT.dpr === dT && wT.box.left === TT.left && wT.box.top === TT.top && wT.box.width === TT.width && wT.box.height === TT.height ? wT : {
                box: {
                  left: TT.left,
                  top: TT.top,
                  width: TT.width,
                  height: TT.height
                },
                dpr: dT
              }))
            };
            dT();
            const yT = new ResizeObserver(dT);
            return yT.observe(wT), window.addEventListener("resize", dT), window.addEventListener("scroll", dT, !0), () => {
              yT.disconnect(), window.removeEventListener("resize", dT), window.removeEventListener("scroll", dT, !0)
            }
          }), [TT]), wT
        }(hT),
        RT = (0, rT.useRef)(FT);
      RT.current = FT;
      const ST = GT(wT, FT, YT && wT.growOnClick ? WT : 1),
        AT = function(TT, wT, NT) {
          const dT = Math.round((TT.left + TT.width / 2) * NT - wT / 2),
            yT = Math.round((TT.top + TT.height / 2) * NT - wT / 2);
          return {
            x: dT / NT - TT.left,
            y: yT / NT - TT.top
          }
        }(BT, ST.cell, FT),
        DT = (0, xT.h)(wT.color),
        fT = (0, xT.h)(wT.outlineColor),
        UT = (0, rT.useRef)(0);
      (0, rT.useLayoutEffect)((() => {
        if (VT) return VT.current = TT => {
          var wT;
          UT.current = TT, null === (wT = hT.current) || void 0 === wT || wT.querySelectorAll("[data-arm]").forEach((wT => {
            Object.assign(wT.style, kT(function(TT) {
              return {
                x: Number(TT.dataset.x),
                y: Number(TT.dataset.y),
                arm: TT.dataset.arm
              }
            }(wT), TT, RT.current))
          }))
        }, () => {
          VT.current = null
        }
      }), [VT]);
      const lT = null !== oT && void 0 !== oT ? oT : UT.current;
      return (0, mT.jsx)("div", {
        ref: hT,
        className: yT()("CrosshairShapes", {
          CrosshairInPreview: NT,
          CrosshairInEditor: dT || NT,
          CrosshairSpreads: void 0 !== VT
        }),
        children: (0, mT.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: AT.x,
            top: AT.y,
            opacity: wT.opacity / 100
          },
          children: (0, mT.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ST.ringOutline && (0, mT.jsx)("div", {
              className: "CrosshairRing",
              style: uT(ST.ringOutline, FT, fT)
            }), ST.outlines.map(((TT, wT) => (0, mT.jsx)("div", {
              className: "CrosshairPart",
              ...XT(TT),
              style: MT(TT, lT, FT, fT)
            }, `o${wT}`))), ST.ring && (0, mT.jsx)("div", {
              className: "CrosshairRing",
              style: uT(ST.ring, FT, DT)
            }), ST.fills.map(((TT, wT) => (0, mT.jsx)("div", {
              className: "CrosshairPart",
              ...XT(TT),
              style: MT(TT, lT, FT, DT)
            }, `f${wT}`)))]
          })
        })
      })
    }
  },
  37312: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      e: () => RT,
      h: () => FT
    });
    var dT = NT(37291);
    const yT = "XH1-",
      rT = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      xT = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      YT = ["color", "outlineColor"],
      GT = 1 + 3 * YT.length + xT.length + 1,
      oT = Math.ceil(8 * GT / Math.log2(62)),
      VT = yT.length + oT;

    function hT(TT) {
      let wT = 90;
      for (const NT of TT) wT = 31 * wT + NT & 255;
      return wT
    }
    const mT = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      WT = BigInt(mT.length);

    function BT(TT, wT) {
      let NT = 0n;
      for (const yT of TT) {
        const TT = mT.indexOf(yT);
        if (TT < 0) return null;
        NT = NT * WT + BigInt(TT)
      }
      if (NT >> BigInt(8 * wT) !== 0n) return null;
      const dT = [];
      for (let yT = 0; yT < wT; yT++) dT.unshift(Number(0xffn & NT)), NT >>= 8n;
      return dT
    }

    function FT(TT) {
      let wT = "shapes" === TT.style ? 1 : 0;
      rT.forEach(((NT, dT) => {
        TT[NT] && (wT |= 1 << dT + 1)
      }));
      const NT = [wT];
      for (const yT of YT) {
        const wT = (0, dT.g)(yT, TT[yT]);
        NT.push(wT >> 16 & 255, wT >> 8 & 255, 255 & wT)
      }
      for (const yT of xT) {
        const {
          min: wT,
          step: rT
        } = dT.e[yT];
        NT.push(Math.round(((0, dT.g)(yT, TT[yT]) - wT) / rT))
      }
      return NT.push(hT(NT)), yT + function(TT, wT) {
        let NT = 0n;
        for (const yT of TT) NT = NT << 8n | BigInt(yT);
        let dT = "";
        for (let yT = 0; yT < wT; yT++) dT = mT[Number(NT % WT)] + dT, NT /= WT;
        return dT
      }(NT, oT)
    }

    function RT(TT) {
      for (const wT of TT.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oT}})`, "gi"))) {
        const TT = ST(BT(wT[1], GT));
        if (TT) return TT
      }
      return null
    }

    function ST(TT) {
      if (!TT || TT.length !== GT || hT(TT.slice(0, -1)) !== TT[TT.length - 1]) return null;
      const wT = TT[0],
        NT = {
          ...dT.f,
          style: 1 & wT ? "shapes" : "classic"
        };
      rT.forEach(((TT, dT) => {
        NT[TT] = 0 !== (wT & 1 << dT + 1)
      }));
      let yT = 1;
      for (const dT of YT) NT[dT] = TT[yT] << 16 | TT[yT + 1] << 8 | TT[yT + 2], yT += 3;
      for (const rT of xT) {
        const {
          min: wT,
          step: xT
        } = dT.e[rT];
        NT[rT] = (0, dT.g)(rT, wT + TT[yT] * xT), yT++
      }
      return NT
    }
  },
  37291: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      f: () => yT,
      g: () => rT,
      h: () => oT,
      k: () => GT,
      m: () => VT,
      n: () => YT,
      o: () => xT
    });
    const dT = {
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
      yT = Object.freeze({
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

    function rT(TT, wT) {
      var NT;
      const {
        min: rT,
        max: xT,
        step: YT
      } = dT[TT];
      if (!Number.isFinite(wT)) return yT[TT];
      const GT = (null !== (NT = String(YT).split(".")[1]) && void 0 !== NT ? NT : "").length,
        oT = Number((Math.round(wT / YT) * YT).toFixed(GT));
      return Math.min(xT, Math.max(rT, oT))
    }

    function xT(TT, wT, NT) {
      const dT = "number" === typeof NT ? rT(wT, NT) : NT;
      return {
        ...TT,
        [wT]: dT
      }
    }

    function YT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(yT).every((dT => NT.includes(dT) || TT[dT] === wT[dT]))
    }

    function GT(TT) {
      return YT(TT, yT)
    }

    function oT(TT) {
      return `#${TT.toString(16).padStart(6,"0")}`
    }

    function VT(TT) {
      const wT = /^#?([0-9a-f]{6})$/i.exec(TT.trim());
      return wT ? parseInt(wT[1], 16) : null
    }
  },
  37321: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      h: () => hT,
      k: () => mT,
      n: () => WT
    });
    var dT = NT(78),
      yT = NT(46),
      rT = NT(37312),
      xT = NT(37291);
    const YT = "crosshairCode";
    let GT = null;
    const oT = new Set;

    function VT() {
      if (null === GT) {
        var TT;
        const wT = yT.i.getItem(YT);
        GT = null !== (TT = "string" === typeof wT ? (0, rT.e)(wT) : null) && void 0 !== TT ? TT : xT.f
      }
      return GT
    }

    function hT(TT) {
      GT = TT, (0, xT.k)(TT) ? yT.i.removeItem(YT) : yT.i.setItem(YT, (0, rT.h)(TT));
      for (const wT of oT) wT()
    }

    function mT(TT) {
      return oT.add(TT), () => {
        oT.delete(TT)
      }
    }

    function WT() {
      const [TT, wT] = (0, dT.useState)(VT);
      return (0, dT.useEffect)((() => {
        const TT = () => {
          wT(VT())
        };
        return TT(), mT(TT)
      }), []), TT
    }
  },
  40507: (TT, wT, NT) => {
    function dT(TT, wT, NT, dT) {
      return !(NT && !TT.aimable) && (!wT || TT.gun && "head" !== dT)
    }

    function yT(TT) {
      return Math.max(.1 * TT, 1)
    }

    function rT(TT, wT) {
      return !TT && wT
    }
    NT.d(wT, {
      c: () => rT,
      g: () => yT,
      i: () => dT
    })
  },
  40515: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT
    });
    let dT = null;
    const yT = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      rT = {
        crosshairAccuracy: TT => {
          const wT = yT.crosshairAccuracy.at(-1);
          wT ? wT.hook(TT) : dT = TT
        },
        turnDamageIndicators: TT => {
          var wT;
          null === (wT = yT.turnDamageIndicators.at(-1)) || void 0 === wT || wT.hook(TT)
        },
        turnSoundCues: TT => {
          var wT;
          null === (wT = yT.turnSoundCues.at(-1)) || void 0 === wT || wT.hook(TT)
        }
      };

    function xT(TT, wT) {
      const NT = {
          hook: wT
        },
        xT = yT[TT];
      if (xT.push(NT), "crosshairAccuracy" === TT && null !== dT) {
        const TT = dT;
        dT = null, rT.crosshairAccuracy(TT)
      }
      return () => {
        const TT = xT.indexOf(NT); - 1 !== TT && xT.splice(TT, 1)
      }
    }

    function YT() {
      return rT
    }
  },
  37289: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      i: () => yT
    });
    var dT = NT(26);

    function yT(TT, wT) {
      return TT && !wT
    }

    function rT() {
      return yT(dT.b.get("isTouchScreen"), dT.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11539: (TT, wT, NT) => {
    function dT(TT, wT) {
      return 0 === TT.length ? 0 : TT[Math.min(TT.length - 1, Math.floor(wT * TT.length))]
    }

    function yT(TT) {
      return TT.toFixed(1)
    }
    NT.d(wT, {
      d: () => yT,
      e: () => dT
    })
  },
  37048: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(3200);

    function yT(TT) {
      return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
    }
  },
  37034: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      soundManager: () => bT,
      soundVolumes: () => XT
    });
    var dT = NT(12045),
      yT = NT(884),
      rT = NT(7311),
      xT = NT(12043),
      YT = NT(37039),
      GT = NT(37087),
      oT = NT(37048),
      VT = NT(443),
      hT = NT.n(VT),
      mT = NT(3200),
      WT = NT(37079),
      BT = NT(32),
      FT = NT(26),
      RT = NT(37052),
      ST = NT(37054),
      AT = NT(37056),
      DT = NT(37058),
      MT = NT(37073),
      uT = NT(37075),
      fT = NT(37077);
    const kT = new Set(["note"]),
      XT = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const UT = {
      stop: () => UT,
      fade: () => UT,
      rate: () => UT,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => UT,
      setPannerAttr: () => UT,
      setPosition: () => UT,
      setMuffle: () => UT
    };
    class lT {
      constructor(TT, wT) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new GT.h, this._volumeMultiplier.setMultiplierType("globalVolume", wT), this._howl = (0, YT.countDecodesAs)(new rT.Howl({
          src: [...(0, dT.q)(TT).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = this._howl.play(xT.b);
        TT && this._howl.loop(!0, wT);
        let NT = 1;
        (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
        const dT = {
          stop: () => {
            var TT;
            return null === (TT = this.liveHowl()) || void 0 === TT || TT.stop(wT), dT
          },
          fade: (TT, NT, yT) => {
            var rT;
            return null === (rT = this.liveHowl()) || void 0 === rT || rT.fade(TT, NT, yT, wT), dT
          },
          rate: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.rate(TT, wT), dT
          },
          stopsAtOnce: () => this._howl.playing(wT) && !this._howl._playLock,
          isAlive: () => {
            const TT = this._howl._soundById(wT);
            return !this._loadFailed && !!TT && !TT._ended
          },
          getDurationMs: () => this._howl._soundById(wT) ? 1e3 * this._howl.duration(wT) / this._howl.rate(wT) : 0,
          getVolume: () => NT * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => NT,
          setRelativeVolume: TT => {
            if (TT > 1) throw new Error("Volume should be <= 1");
            NT = FT.b.get("soundOnFromAd") ? TT : 0;
            const yT = this.liveHowl();
            return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
          },
          setPannerAttr: TT => {
            let {
              coneInnerAngle: NT,
              coneOuterAngle: yT = 360,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            } = TT;
            return this._setPannerAttr({
              id: wT,
              coneInnerAngle: NT,
              coneOuterAngle: yT,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            }), dT
          },
          setPosition: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
          },
          setMuffle: TT => {
            const NT = this.liveHowl();
            return NT && (0, fT.d)(NT, wT, TT), dT
          }
        };
        return dT
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xT.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(TT) {
        this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
      }
      _setPannerAttr(TT) {
        let {
          id: wT,
          coneInnerAngle: NT = 360,
          coneOuterAngle: dT = 360,
          coneOuterGain: yT = 0,
          distanceModel: rT = "inverse",
          maxDistance: xT = 1e3,
          panningModel: YT = "HRTF",
          refDistance: GT = WT.d,
          rolloffFactor: oT = 1
        } = TT;
        const VT = this.liveHowl();
        if (null === VT) return;
        VT.pannerAttr({
          coneOuterAngle: dT
        }, wT);
        const hT = {
          coneInnerAngle: NT,
          coneOuterAngle: dT,
          coneOuterGain: yT,
          distanceModel: rT,
          maxDistance: xT,
          panningModel: YT,
          refDistance: GT,
          rolloffFactor: oT
        };
        VT.pannerAttr(hT, wT)
      }
    }
    const bT = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
          const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const NT of wT) NT.setGlobalVolume(TT)
        }))
      }
      play(TT, wT) {
        var NT;
        let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
          YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
          GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
          VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BT;
        (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
        const FT = (0, dT.k)(TT),
          ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
        if (!rT) {
          const TT = ST.play(VT);
          return TT.setRelativeVolume(wT), TT
        }
        const AT = (0, mT.e)(),
          DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
          MT = AT.lK.XM(AT.wZ);
        if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
        let fT;
        if (!VT) {
          if (!this.spatialVoices.admit({
              group: kT.has(FT) ? null : (0, RT.m)(TT),
              loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
              startMs: performance.now(),
              getDurationMs: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
              },
              isAlive: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.isAlive()) && void 0 !== TT && TT
              },
              canStop: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.stopsAtOnce()) && void 0 !== TT && TT
              },
              stop: () => {
                var TT;
                null === (TT = fT) || void 0 === TT || TT.stop()
              }
            })) return UT
        }
        return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
          refDistance: GT
        }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
      }
      preload(TT) {
        const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
        if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
        for (const NT of wT) this.loadSound(this.stereoSounds, NT)
      }
      preloadAtIdle(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
        const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
        for (const yT of NT) this.idlePreloads.add(yT);
        const dT = this.idlePreloadGeneration;
        (0, AT.b)(NT, {
          ...wT,
          Vd: () => dT !== this.idlePreloadGeneration,
          fetchFile: TT => {
            this.idlePreloads.delete(TT);
            try {
              return this.preload(TT), Promise.resolve()
            } catch (wT) {
              return Promise.reject(wT)
            }
          }
        })
      }
      loadSound(TT, wT) {
        const NT = TT[wT];
        if (NT) return NT;
        const yT = this.makeSound(TT, wT);
        for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
          var rT;
          TT[xT] || this.makeSound(TT, xT)
        }
        return yT
      }
      makeSound(TT, wT) {
        (0, DT.f)(wT);
        const NT = new lT(wT, FT.b.get("soundVolume"));
        return TT[wT] = NT, NT
      }
      freeSoundsAfterGame() {
        (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const TT of [this.stereoSounds, this.spatialSounds])
          for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
      }
    }
  },
  40615: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(147);
    const yT = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function rT(TT) {
      return (0, dT.b)(yT, TT)
    }
  },
  40608: (TT, wT, NT) => {
    function dT(TT, wT) {
      var NT, dT, yT, rT, xT, YT, GT, oT;
      return TT.name === wT.name && ((null === (NT = TT.attributes) || void 0 === NT || null === (dT = NT.customAttributes) || void 0 === dT ? void 0 : dT.stackKey) === (null === (yT = wT.attributes) || void 0 === yT || null === (rT = yT.customAttributes) || void 0 === rT ? void 0 : rT.stackKey) && (!0 !== (null === (xT = TT.attributes) || void 0 === xT || null === (YT = xT.customAttributes) || void 0 === YT ? void 0 : YT.unstackable) && !0 !== (null === (GT = wT.attributes) || void 0 === GT || null === (oT = GT.customAttributes) || void 0 === oT ? void 0 : oT.unstackable)))
    }
    NT.d(wT, {
      e: () => dT
    })
  },
  40729: (TT, wT, NT) => {
    function dT(TT) {
      return TT.includes("Leaf Bed")
    }

    function yT(TT) {
      return / Bed(?: Head)?(?:\||$)/.test(TT) && !dT(TT)
    }

    function rT(TT) {
      return TT.includes(" Strongbed")
    }

    function xT(TT) {
      return dT(TT) || yT(TT) || rT(TT)
    }
    NT.d(wT, {
      e: () => xT,
      i: () => dT,
      j: () => rT,
      k: () => yT
    })
  },
  40726: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(40729),
      yT = NT(12068);
    let rT = null;

    function xT() {
      if (null !== rT) return rT;
      const TT = [],
        wT = [],
        NT = [],
        xT = [];
      for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
      return rT = {
        leafBeds: TT,
        woolBeds: wT,
        strongBeds: NT,
        beds: [...TT, ...wT, ...NT],
        bedHeads: xT
      }, rT
    }
    const YT = {
      get leafBeds() {
        return xT().leafBeds
      },
      get woolBeds() {
        return xT().woolBeds
      },
      get strongBeds() {
        return xT().strongBeds
      },
      get beds() {
        return xT().beds
      },
      get bedHeads() {
        return xT().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8822: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      f: () => yT,
      i: () => GT,
      j: () => rT,
      m: () => oT,
      q: () => dT,
      r: () => YT
    });
    let dT = function(TT) {
        return TT[TT.DEFAULT = 0] = "DEFAULT", TT[TT.BOAT = 1] = "BOAT", TT[TT.GLIDER = 2] = "GLIDER", TT[TT.BALLOON = 3] = "BALLOON", TT[TT.SLEEPING = 4] = "SLEEPING", TT[TT.RIDING_MOB = 5] = "RIDING_MOB", TT[TT.CAR = 6] = "CAR", TT[TT.HOVERCRAFT = 7] = "HOVERCRAFT", TT
      }({}),
      yT = function(TT) {
        return TT[TT.WOOD = 0] = "WOOD", TT[TT.OBSIDIAN = 1] = "OBSIDIAN", TT[TT.SPEED = 2] = "SPEED", TT
      }({}),
      rT = function(TT) {
        return TT[TT.WOOD = 0] = "WOOD", TT[TT.IRON = 1] = "IRON", TT[TT.GOLD = 2] = "GOLD", TT[TT.DIAMOND = 3] = "DIAMOND", TT
      }({}),
      xT = function(TT) {
        return TT[TT.YELLOW = 0] = "YELLOW", TT[TT.WHITE = 1] = "WHITE", TT[TT.RED = 2] = "RED", TT[TT.PURPLE = 3] = "PURPLE", TT[TT.PINK = 4] = "PINK", TT[TT.ORANGE = 5] = "ORANGE", TT[TT.MAGENTA = 6] = "MAGENTA", TT[TT.LIME = 7] = "LIME", TT[TT.LIGHT_GRAY = 8] = "LIGHT_GRAY", TT[TT.LIGHT_BLUE = 9] = "LIGHT_BLUE", TT[TT.GREEN = 10] = "GREEN", TT[TT.GRAY = 11] = "GRAY", TT[TT.CYAN = 12] = "CYAN", TT[TT.BROWN = 13] = "BROWN", TT[TT.BLUE = 14] = "BLUE", TT[TT.BLACK = 15] = "BLACK", TT
      }({}),
      YT = function(TT) {
        return TT[TT.ROTATION_1 = 0] = "ROTATION_1", TT[TT.ROTATION_2 = 1] = "ROTATION_2", TT[TT.ROTATION_3 = 2] = "ROTATION_3", TT[TT.ROTATION_4 = 3] = "ROTATION_4", TT
      }({}),
      GT = function(TT) {
        return TT[TT.KART = 0] = "KART", TT[TT.OFF_ROADER = 1] = "OFF_ROADER", TT[TT.CAR = 2] = "CAR", TT[TT.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", TT[TT.ARMORED_CAR = 4] = "ARMORED_CAR", TT[TT.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", TT[TT.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", TT[TT.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", TT
      }({});
    dT.DEFAULT, dT.BOAT, yT.SPEED, dT.GLIDER, rT.DIAMOND, dT.BALLOON, xT.BLACK, dT.SLEEPING, YT.ROTATION_4, dT.RIDING_MOB, dT.CAR, GT.MOONSTONE_MINING_DRILL, dT.HOVERCRAFT;
    let oT = function(TT) {
      return TT[TT.NORMAL = 0] = "NORMAL", TT[TT.GLIDING = 1] = "GLIDING", TT[TT.FLOATING = 2] = "FLOATING", TT
    }({})
  },
  37305: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);