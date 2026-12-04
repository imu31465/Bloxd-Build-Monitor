export const id = 82;
export const ids = [82, 192];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  39690: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      f: () => pF
    });
    IF(36405);
    var KF = IF(83),
      sF = IF(1710),
      AF = IF(2300),
      uF = IF(2361),
      iF = IF(26),
      bF = IF(3761),
      oF = IF(39697),
      rF = IF(39704),
      GF = IF(36380),
      kF = IF(36397),
      QF = IF(36420),
      YF = IF(1490);
    const zF = (0, KF.memo)((function() {
      var FF;
      const {
        isTouchScreen: cF,
        clientEscMenuOptions: IF,
        scriptedCameraFacing: AF,
        crosshairShownOverride: zF,
        crosshairGameView: JF
      } = (0, iF.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), SF = (0, bF.e)("gunshotOrigin"), VF = (0, KF.useRef)(null), tF = (0, KF.useRef)(!1), [RF, fF] = (0, KF.useState)(BF);
      (0, sF.e)("cameraZoomSet", fF), (0, KF.useEffect)((() => {
        fF(BF())
      }), []);
      const MF = (0, uF.h)("heldItemAim"),
        DF = MF.gun,
        LF = (0, QF.g)(),
        CF = (0, KF.useRef)(LF);
      CF.current = LF;
      const [xF, aF] = (0, KF.useState)(!1);
      (0, KF.useEffect)((() => (0, rF.e)("crosshairAccuracy", pF)), []), (0, sF.e)("mouseState", (FF => {
        let {
          isDown: cF
        } = FF;
        tF.current = cF, VF.current && (VF.current.style.transform = (0, kF.i)(cF, CF.current.growOnClick)), "shapes" === CF.current.style && aF(cF)
      }));
      const qF = (0, GF.e)(cF, IF.touchActionButtons);
      return (null !== (FF = (0, oF.e)(JF, zF)) && void 0 !== FF ? FF : (0, oF.g)(MF, RF > 1, qF, SF)) ? "movement" === AF || "cursor" === AF ? null : (0, YF.jsxs)(YF.Fragment, {
        children: [DF && (0, YF.jsx)(eF, {
          custom: LF.forGuns && "shapes" === LF.style ? LF : null,
          touch: cF
        }), !DF && (0, YF.jsx)(kF.e, {
          settings: LF,
          touch: cF,
          pressRef: VF,
          pressed: "shapes" === LF.style ? xF : tF.current
        })]
      }) : null
    }));

    function BF() {
      return AF.gameBridge.lookup("cameraZoom", null)
    }
    const JF = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      SF = {
        current: null
      },
      VF = {
        current: null
      };
    let tF = 0,
      RF = 0;

    function pF(FF) {
      RF = FF, JF[0].current || SF.current || VF.current ? MF(FF) : tF = FF
    }

    function fF(FF) {
      return ((0, oF.f)(FF) - (0, oF.f)(0)) * window.innerHeight / 100
    }

    function MF(FF) {
      var cF;
      if (null === (cF = VF.current) || void 0 === cF || cF.call(VF, fF(FF)), JF[0].current) {
        const cF = `${(0,oF.f)(FF)}vh`;
        JF[0].current.style.transform = `translateX(calc(0px - ${cF}))`, JF[1].current.style.transform = `translateX(calc(0px + ${cF}))`, JF[2].current.style.transform = `translateY(calc(0px - ${cF}))`, JF[3].current.style.transform = `translateY(calc(0px + ${cF}))`
      }
      SF.current && (SF.current.style.filter = `blur(${Math.round(FF/10)}px)`)
    }

    function eF(FF) {
      let {
        custom: cF,
        touch: IF
      } = FF;
      const AF = (0, sF.g)("aimingOverlay", "none"),
        uF = "1.2vh",
        iF = "0.3vh";
      (0, KF.useEffect)((() => {
        tF && MF(tF)
      }), []);
      const bF = (0, KF.useRef)(null !== cF);
      return (0, KF.useLayoutEffect)((() => {
        var FF;
        cF ? null === (FF = VF.current) || void 0 === FF || FF.call(VF, fF(RF)) : bF.current && MF(RF);
        bF.current = null !== cF
      }), [cF]), (0, YF.jsxs)(YF.Fragment, {
        children: ["sniper" === AF && (0, YF.jsxs)("div", {
          ref: SF,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, YF.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, YF.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, YF.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, YF.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, YF.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === AF ? 0 : 1
          },
          children: [cF && (0, YF.jsx)(kF.e, {
            settings: cF,
            touch: IF,
            spreadRef: VF
          }), !cF && (0, YF.jsxs)(YF.Fragment, {
            children: [(0, YF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uF,
                height: iF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: JF[0]
            }), (0, YF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uF,
                height: iF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: JF[1]
            }), (0, YF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: iF,
                height: uF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: JF[2]
            }), (0, YF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: iF,
                height: uF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: JF[3]
            })]
          })]
        })]
      })
    }
  },
  36397: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      i: () => YF
    });
    IF(36405);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(36388);

    function iF(FF, cF) {
      return Math.max(1, Math.round(FF * cF))
    }

    function bF(FF, cF) {
      const IF = cF * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        KF = function(FF, cF) {
          if (FF.lines) return iF(FF.lineThickness, cF) % 2;
          if (FF.dot) return iF(FF.dotSize, cF) % 2;
          return oF(FF, cF) % 2
        }(FF, cF),
        sF = rF(FF.lineThickness * IF, KF),
        AF = iF(FF.lineLength, IF),
        uF = Math.round(FF.gap * IF),
        bF = FF.outline > 0 ? iF(FF.outline, IF) : 0,
        kF = [];
      if (FF.lines && (kF.push({
          x: sF + uF,
          y: 0,
          w: AF,
          h: sF,
          arm: "right"
        }), kF.push({
          x: -uF - AF,
          y: 0,
          w: AF,
          h: sF,
          arm: "left"
        }), kF.push({
          x: 0,
          y: sF + uF,
          w: sF,
          h: AF,
          arm: "down"
        }), FF.tStyle || kF.push({
          x: 0,
          y: -uF - AF,
          w: sF,
          h: AF,
          arm: "up"
        }), 0 === uF && kF.push({
          x: 0,
          y: 0,
          w: sF,
          h: sF
        })), FF.dot) {
        const cF = rF(FF.dotSize * IF, KF),
          AF = FF.lines && 0 === uF && FF.dotSize > FF.lineThickness ? Math.max(cF, sF + 2) : cF,
          iF = (sF - AF) / 2;
        kF.push({
          x: iF,
          y: iF,
          w: AF,
          h: AF
        })
      }
      const QF = kF.map((FF => ({
        ...FF,
        x: FF.x - bF,
        y: FF.y - bF,
        w: FF.w + 2 * bF,
        h: FF.h + 2 * bF
      })));
      let YF = null,
        zF = null;
      if (FF.circle) {
        const cF = iF(FF.circleThickness, IF),
          AF = function(FF, cF) {
            return FF + (FF % 2 === cF ? 0 : 1)
          }(oF(FF, IF), KF),
          uF = (sF - AF) / 2;
        YF = GF(uF, AF, cF), bF > 0 && (zF = GF(uF - bF, AF + 2 * bF, cF + 2 * bF))
      }
      return {
        cell: sF,
        fills: kF,
        outlines: bF > 0 ? QF : [],
        ring: YF,
        ringOutline: zF
      }
    }

    function oF(FF, cF) {
      return Math.round(FF.circleRadius * cF * 2 + iF(FF.circleThickness, cF))
    }

    function rF(FF, cF) {
      return Math.max(2 - cF, 2 * Math.round((FF - cF) / 2) + cF)
    }

    function GF(FF, cF, IF) {
      const KF = 2 * IF >= cF - 1;
      return {
        x: FF,
        y: FF,
        size: cF,
        border: Math.min(IF, Math.floor(cF / 2)),
        filled: KF
      }
    }
    var kF = IF(1490);
    const QF = 1.4;

    function YF(FF, cF) {
      return FF && cF ? `scale(${QF})` : "scale(1)"
    }

    function zF(FF) {
      return "classic" === FF.settings.style ? (0, kF.jsx)(SF, {
        ...FF
      }) : (0, kF.jsx)(eF, {
        ...FF
      })
    }
    const BF = .125;

    function JF(FF, cF) {
      const IF = {};
      if (FF.color !== uF.f.color && (IF.color = (0, uF.l)(FF.color)), FF.opacity !== uF.f.opacity && (IF.opacity = FF.opacity / 100), FF.outline !== uF.f.outline || FF.outlineColor !== uF.f.outlineColor) {
        const cF = FF.outline,
          KF = (0, uF.l)(FF.outlineColor);
        IF.textShadow = cF > 0 ? `-${cF}px 0 ${KF}, 0 ${cF}px ${KF}, ${cF}px 0 ${KF}, 0 -${cF}px ${KF}` : "none"
      }
      if (FF.size !== uF.f.size) {
        const KF = FF.size / 100;
        IF.fontSize = cF ? `calc(max(1.3rem, 18px) * ${KF})` : `calc(1.3rem * ${KF})`, IF.marginTop = `-${BF}em`, IF.transformOrigin = `50% calc(50% + ${BF}em)`
      }
      return IF
    }

    function SF(FF) {
      let {
        settings: cF,
        touch: IF,
        inPreview: KF,
        inEditor: AF,
        pressed: uF = !1,
        pressRef: iF
      } = FF;
      return (0, kF.jsx)("div", {
        className: sF()("Crosshair", {
          Touch: IF,
          CrosshairInPreview: KF,
          CrosshairInEditor: AF || KF
        }),
        ref: iF,
        style: {
          transform: YF(uF, cF.growOnClick),
          ...JF(cF, IF)
        },
        children: "+"
      })
    }

    function VF(FF, cF) {
      return FF / cF + "px"
    }

    function tF(FF, cF, IF, KF) {
      return {
        ...fF(FF, cF, IF),
        width: VF(FF.w, IF),
        height: VF(FF.h, IF),
        background: KF
      }
    }

    function RF(FF, cF, IF) {
      return {
        left: VF(FF.x, cF),
        top: VF(FF.y, cF),
        width: VF(FF.size, cF),
        height: VF(FF.size, cF),
        borderWidth: VF(FF.border, cF),
        borderColor: IF,
        background: FF.filled ? IF : void 0
      }
    }
    const pF = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function fF(FF, cF, IF) {
      const [KF, sF] = FF.arm ? pF[FF.arm] : [0, 0], AF = Math.round(cF * IF);
      return {
        left: VF(FF.x + KF * AF, IF),
        top: VF(FF.y + sF * AF, IF)
      }
    }

    function MF(FF) {
      return FF.arm ? {
        "data-arm": FF.arm,
        "data-x": FF.x,
        "data-y": FF.y
      } : {}
    }

    function eF(FF) {
      let {
        settings: cF,
        inPreview: IF,
        inEditor: KF,
        pressed: iF = !1,
        spread: oF,
        spreadRef: rF
      } = FF;
      const GF = (0, AF.useRef)(null),
        {
          box: YF,
          dpr: zF
        } = function(FF) {
          const [cF, IF] = (0, AF.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, AF.useLayoutEffect)((() => {
            const cF = FF.current;
            if (!cF) return;
            const KF = () => {
              const FF = cF.getBoundingClientRect(),
                KF = window.devicePixelRatio || 1;
              IF((cF => cF.dpr === KF && cF.box.left === FF.left && cF.box.top === FF.top && cF.box.width === FF.width && cF.box.height === FF.height ? cF : {
                box: {
                  left: FF.left,
                  top: FF.top,
                  width: FF.width,
                  height: FF.height
                },
                dpr: KF
              }))
            };
            KF();
            const sF = new ResizeObserver(KF);
            return sF.observe(cF), window.addEventListener("resize", KF), window.addEventListener("scroll", KF, !0), () => {
              sF.disconnect(), window.removeEventListener("resize", KF), window.removeEventListener("scroll", KF, !0)
            }
          }), [FF]), cF
        }(GF),
        BF = (0, AF.useRef)(zF);
      BF.current = zF;
      const JF = bF(cF, zF, iF && cF.growOnClick ? QF : 1),
        SF = function(FF, cF, IF) {
          const KF = Math.round((FF.left + FF.width / 2) * IF - cF / 2),
            sF = Math.round((FF.top + FF.height / 2) * IF - cF / 2);
          return {
            x: KF / IF - FF.left,
            y: sF / IF - FF.top
          }
        }(YF, JF.cell, zF),
        VF = (0, uF.l)(cF.color),
        pF = (0, uF.l)(cF.outlineColor),
        eF = (0, AF.useRef)(0);
      (0, AF.useLayoutEffect)((() => {
        if (rF) return rF.current = FF => {
          var cF;
          eF.current = FF, null === (cF = GF.current) || void 0 === cF || cF.querySelectorAll("[data-arm]").forEach((cF => {
            Object.assign(cF.style, fF(function(FF) {
              return {
                x: Number(FF.dataset.x),
                y: Number(FF.dataset.y),
                arm: FF.dataset.arm
              }
            }(cF), FF, BF.current))
          }))
        }, () => {
          rF.current = null
        }
      }), [rF]);
      const DF = null !== oF && void 0 !== oF ? oF : eF.current;
      return (0, kF.jsx)("div", {
        ref: GF,
        className: sF()("CrosshairShapes", {
          CrosshairInPreview: IF,
          CrosshairInEditor: KF || IF,
          CrosshairSpreads: void 0 !== rF
        }),
        children: (0, kF.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: SF.x,
            top: SF.y,
            opacity: cF.opacity / 100
          },
          children: (0, kF.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [JF.ringOutline && (0, kF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(JF.ringOutline, zF, pF)
            }), JF.outlines.map(((FF, cF) => (0, kF.jsx)("div", {
              className: "CrosshairPart",
              ...MF(FF),
              style: tF(FF, DF, zF, pF)
            }, `o${cF}`))), JF.ring && (0, kF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(JF.ring, zF, VF)
            }), JF.fills.map(((FF, cF) => (0, kF.jsx)("div", {
              className: "CrosshairPart",
              ...MF(FF),
              style: tF(FF, DF, zF, VF)
            }, `f${cF}`)))]
          })
        })
      })
    }
  },
  36412: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      g: () => BF,
      h: () => zF
    });
    var KF = IF(36388);
    const sF = "XH1-",
      AF = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      uF = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      iF = ["color", "outlineColor"],
      bF = 1 + 3 * iF.length + uF.length + 1,
      oF = Math.ceil(8 * bF / Math.log2(62)),
      rF = sF.length + oF;

    function GF(FF) {
      let cF = 90;
      for (const IF of FF) cF = 31 * cF + IF & 255;
      return cF
    }
    const kF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      QF = BigInt(kF.length);

    function YF(FF, cF) {
      let IF = 0n;
      for (const sF of FF) {
        const FF = kF.indexOf(sF);
        if (FF < 0) return null;
        IF = IF * QF + BigInt(FF)
      }
      if (IF >> BigInt(8 * cF) !== 0n) return null;
      const KF = [];
      for (let sF = 0; sF < cF; sF++) KF.unshift(Number(0xffn & IF)), IF >>= 8n;
      return KF
    }

    function zF(FF) {
      let cF = "shapes" === FF.style ? 1 : 0;
      AF.forEach(((IF, KF) => {
        FF[IF] && (cF |= 1 << KF + 1)
      }));
      const IF = [cF];
      for (const sF of iF) {
        const cF = (0, KF.j)(sF, FF[sF]);
        IF.push(cF >> 16 & 255, cF >> 8 & 255, 255 & cF)
      }
      for (const sF of uF) {
        const {
          min: cF,
          step: AF
        } = KF.e[sF];
        IF.push(Math.round(((0, KF.j)(sF, FF[sF]) - cF) / AF))
      }
      return IF.push(GF(IF)), sF + function(FF, cF) {
        let IF = 0n;
        for (const sF of FF) IF = IF << 8n | BigInt(sF);
        let KF = "";
        for (let sF = 0; sF < cF; sF++) KF = kF[Number(IF % QF)] + KF, IF /= QF;
        return KF
      }(IF, oF)
    }

    function BF(FF) {
      for (const cF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oF}})`, "gi"))) {
        const FF = JF(YF(cF[1], bF));
        if (FF) return FF
      }
      return null
    }

    function JF(FF) {
      if (!FF || FF.length !== bF || GF(FF.slice(0, -1)) !== FF[FF.length - 1]) return null;
      const cF = FF[0],
        IF = {
          ...KF.f,
          style: 1 & cF ? "shapes" : "classic"
        };
      AF.forEach(((FF, KF) => {
        IF[FF] = 0 !== (cF & 1 << KF + 1)
      }));
      let sF = 1;
      for (const KF of iF) IF[KF] = FF[sF] << 16 | FF[sF + 1] << 8 | FF[sF + 2], sF += 3;
      for (const AF of uF) {
        const {
          min: cF,
          step: uF
        } = KF.e[AF];
        IF[AF] = (0, KF.j)(AF, cF + FF[sF] * uF), sF++
      }
      return IF
    }
  },
  36388: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      f: () => sF,
      j: () => AF,
      l: () => oF,
      m: () => bF,
      n: () => rF,
      r: () => iF,
      s: () => uF
    });
    const KF = {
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
      sF = Object.freeze({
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

    function AF(FF, cF) {
      var IF;
      const {
        min: AF,
        max: uF,
        step: iF
      } = KF[FF];
      if (!Number.isFinite(cF)) return sF[FF];
      const bF = (null !== (IF = String(iF).split(".")[1]) && void 0 !== IF ? IF : "").length,
        oF = Number((Math.round(cF / iF) * iF).toFixed(bF));
      return Math.min(uF, Math.max(AF, oF))
    }

    function uF(FF, cF, IF) {
      const KF = "number" === typeof IF ? AF(cF, IF) : IF;
      return {
        ...FF,
        [cF]: KF
      }
    }

    function iF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sF).every((KF => IF.includes(KF) || FF[KF] === cF[KF]))
    }

    function bF(FF) {
      return iF(FF, sF)
    }

    function oF(FF) {
      return `#${FF.toString(16).padStart(6,"0")}`
    }

    function rF(FF) {
      const cF = /^#?([0-9a-f]{6})$/i.exec(FF.trim());
      return cF ? parseInt(cF[1], 16) : null
    }
  },
  36420: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF,
      g: () => kF
    });
    var KF = IF(83),
      sF = IF(49),
      AF = IF(36412),
      uF = IF(36388);
    const iF = "crosshairCode";
    let bF = null;
    const oF = new Set;

    function rF() {
      if (null === bF) {
        var FF;
        const cF = sF.g.getItem(iF);
        bF = null !== (FF = "string" === typeof cF ? (0, AF.g)(cF) : null) && void 0 !== FF ? FF : uF.f
      }
      return bF
    }

    function GF(FF) {
      bF = FF, (0, uF.m)(FF) ? sF.g.removeItem(iF) : sF.g.setItem(iF, (0, AF.h)(FF));
      for (const cF of oF) cF()
    }

    function kF() {
      const [FF, cF] = (0, KF.useState)(rF);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          cF(rF())
        };
        return FF(), IF = FF, oF.add(IF), () => {
          oF.delete(IF)
        };
        var IF
      }), []), FF
    }
  },
  10973: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => uF
    });
    var KF = IF(867);
    class sF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, cF)
      }
      marked() {
        return KF.J.flatMap((FF => {
          var cF;
          const IF = null !== (cF = this.marks.get(FF)) && void 0 !== cF ? cF : AF.marks.get(FF);
          return void 0 === IF ? [] : [
            [FF, IF]
          ]
        }))
      }
    }
    const AF = new sF;

    function uF(FF) {
      AF.mark(FF)
    }
  },
  39697: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF) {
      return !(IF && !FF.aimable) && (!cF || FF.gun && "head" !== KF)
    }

    function sF(FF) {
      return Math.max(.1 * FF, 1)
    }

    function AF(FF, cF) {
      return !FF && cF
    }
    IF.d(cF, {
      e: () => AF,
      f: () => sF,
      g: () => KF
    })
  },
  39704: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      e: () => uF
    });
    let KF = null;
    const sF = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      AF = {
        crosshairAccuracy: FF => {
          const cF = sF.crosshairAccuracy.at(-1);
          cF ? cF.hook(FF) : KF = FF
        },
        turnDamageIndicators: FF => {
          var cF;
          null === (cF = sF.turnDamageIndicators.at(-1)) || void 0 === cF || cF.hook(FF)
        },
        turnSoundCues: FF => {
          var cF;
          null === (cF = sF.turnSoundCues.at(-1)) || void 0 === cF || cF.hook(FF)
        }
      };

    function uF(FF, cF) {
      const IF = {
          hook: cF
        },
        uF = sF[FF];
      if (uF.push(IF), "crosshairAccuracy" === FF && null !== KF) {
        const FF = KF;
        KF = null, AF.crosshairAccuracy(FF)
      }
      return () => {
        const FF = uF.indexOf(IF); - 1 !== FF && uF.splice(FF, 1)
      }
    }

    function iF() {
      return AF
    }
  },
  36380: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      e: () => sF
    });
    var KF = IF(26);

    function sF(FF, cF) {
      return FF && !cF
    }

    function AF() {
      return sF(KF.c.get("isTouchScreen"), KF.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  39357: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      e: () => oF,
      g: () => uF,
      h: () => iF
    });
    var KF = IF(741),
      sF = IF(2707);

    function AF(FF) {
      return FF === (0, sF.h)().yN ? (0, sF.h)().lN : FF
    }

    function uF(FF, cF) {
      const IF = AF(cF);
      return String(IF) === String(FF.lN) ? FF.lN : IF
    }

    function iF(FF) {
      return !(0, KF.y)(FF) && AF(FF) === (0, sF.h)().lN
    }
    const bF = "gravity";

    function oF() {
      return (0, sF.h)().physics[bF][1]
    }
  },
  39465: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      InGameUi: () => DF.e,
      LobbyLeaderboard: () => qF.c,
      loadCharacterCustomisationUI: () => PF,
      loadCharacterPreview: () => TF,
      loadGameAheadOfCode: () => aF,
      matchmakeAndPlay: () => lF,
      matchmakeForAhead: () => bF.e,
      setUpGame: () => dF
    });
    var KF = IF(1434),
      sF = IF(727),
      AF = IF(26),
      uF = IF(39468),
      iF = IF(39476),
      bF = IF(39484),
      oF = IF(2331),
      rF = IF(39506);

    function GF() {
      return !1 !== oF.b.get("canCustomiseChar")
    }
    let kF = !1;
    var QF = IF(1582),
      YF = IF(6036),
      zF = IF(1442),
      BF = IF(907),
      JF = IF(5349),
      SF = IF(6034),
      VF = IF(39474),
      tF = IF(10970);

    function RF() {
      return {
        joinStarted: SF.b,
        language: zF.h.get().getCurrentLanguageCode()
      }
    }

    function pF() {
      return new Promise((FF => {
        (0, YF.x)(FF)
      }))
    }

    function fF() {
      (0, SF.b)() || (0, tF.loadWasmPlayAhead)().catch((FF => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", FF)
      }))
    }
    var MF = IF(5212),
      eF = IF(1234);
    var DF = IF(39518),
      LF = IF(975),
      CF = IF(1544);
    let xF = null;

    function aF(FF, cF) {
      (xF ??= (0, CF.i)(LF.k).then((FF => !0 === FF), (() => !1)), xF).then((async IF => {
        if (!IF || !cF()) return;
        const KF = await (0, tF.loadWasmPlay)();
        cF() && KF.loadGameAheadOfCode(FF, cF)
      })).catch((() => {}))
    }
    var qF = IF(39987);

    function PF() {
      return IF.e(254).then((() => IF(55873)))
    }

    function TF() {
      return IF.e(644).then((() => IF(55878)))
    }
    async function dF() {
      return await async function() {
        if ((0, YF.f)()) {
          if ((0, VF.h)()) try {
            await (0, YF.t)("wasm loads ahead");
            const FF = await (0, tF.importClientLoad)();
            await Promise.race([FF.startLoadAheadOfJoin(RF()), pF()]), await (0, YF.t)("wasm previews");
            const {
              pagePreviews: cF
            } = await Promise.all([IF.e(176), IF.e(99), IF.e(242), IF.e(266), IF.e(160), IF.e(269), IF.e(159), IF.e(102), IF.e(241), IF.e(101), IF.e(55), IF.e(268), IF.e(79)]).then((() => IF(55894)));
            cF().prefetch((0, YF.f)() ? YF.t : void 0)
          } catch (FF) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", FF)
          }
          await pF()
        }
      }(), (0, tF.loadWasmPreviews)()
    }
    kF || (kF = !0, document.addEventListener("keydown", (FF => {
      (0, rF.d)(FF, GF)
    }))), (0, VF.h)() && (0, JF.e)((() => {
      (0, SF.b)() || (0, tF.importClientLoad)().then((async FF => {
        if ((0, SF.b)()) return;
        const cF = FF.startLoadAheadOfJoin(RF());
        (0, BF.e)((() => {
          (0, SF.b)() || FF.probeWebgl2AheadOfJoin()
        })), await cF, (0, BF.e)(fF)
      }), (FF => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", FF)
      }))
    }));
    const XF = AF.c.get("router");
    null === XF ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function FF(cF) {
      if ((0, eF.f)(cF.state.location.pathname)) return void(0, tF.loadWasmPlay)().catch((() => {}));
      const IF = cF.subscribe((KF => {
        (0, eF.f)(KF.location.pathname) && (IF(), (0, MF.g)().then((() => {
          FF(cF)
        })))
      }))
    }(XF), (0, iF.e)(), (0, uF.e)();
    const yF = (0, bF.c)((async function(FF, cF) {
      let {
        place: IF,
        userContext: AF,
        direct: uF,
        matchedAt: iF,
        rematch: bF
      } = FF;
      const oF = uF ? 1 / 0 : iF;
      let rF;
      try {
        rF = await (0, tF.loadWasmPlay)()
      } catch (GF) {
        return console.error("The wasm client did not load:", GF), (0, QF.s)({
          websocketUrl: null
        }), KF.b.errorWithCode(String(GF), sF.j.CONNECT_TO_GAME_SERVER, {
          error: GF,
          severity: cF.aborted ? "low" : "medium",
          NF: cF.aborted
        })
      }
      return rF.playWasmGame({
        userContext: AF,
        place: IF,
        matchedAt: oF,
        rematch: bF
      }, cF)
    }));

    function lF() {
      return (0, tF.loadWasmPlay)().catch((() => {})), yF(...arguments)
    }
  },
  10970: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      importClientLoad: () => GF,
      loadWasmPlay: () => YF,
      loadWasmPlayAhead: () => zF,
      loadWasmPreviews: () => BF
    });
    var KF = IF(4970),
      sF = IF(3404),
      AF = IF(2623),
      uF = IF(6006),
      iF = IF(5310),
      bF = IF(6034),
      oF = IF(10973);
    let rF = null;

    function GF() {
      return Promise.all([IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(271), IF.e(78)]).then((() => IF(44113)))
    }

    function kF() {
      return Promise.all([IF.e(95), IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(241), IF.e(188), IF.e(268), IF.e(114), IF.e(255), IF.e(271), IF.e(83)]).then((() => IF(44134)))
    }

    function QF() {
      Promise.all([IF.e(92), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(116), IF.e(113), IF.e(333), IF.e(334), IF.e(226), IF.e(306), IF.e(255), IF.e(60)]).then((() => IF(44248))).catch((() => {}))
    }

    function YF() {
      return uF.e.cancelDownloadForJoin(), (0, iF.e)(), (0, sF.f)(), (0, bF.d)(), (0, AF.g)(), QF(), GF().then((FF => {
        let {
          startJoinLoad: cF
        } = FF;
        cF()
      }), (() => {})), rF ??= kF().then((FF => ((0, oF.f)("phase_chunk"), FF.startWasmPlay(), (0, oF.f)("phase_start"), FF.followPageUiPack((FF => {
        KF.b.showGamePack(FF)
      })), FF)), (FF => {
        throw rF = null, FF
      })), rF
    }

    function zF() {
      return QF(), IF.e(135).then((() => IF(44289))).catch((() => {})), kF().then((() => {
        (0, oF.f)("phase_chunk")
      }))
    }

    function BF() {
      return kF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  39494: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF,
      f: () => rF,
      j: () => QF,
      k: () => GF
    });
    var KF = IF(450),
      sF = IF(1046),
      AF = IF(1056),
      uF = IF(49);
    const iF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bF = "playSessionGameNameWithVariation",
      oF = "wasMatchmakePlayer";

    function rF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      (0, AF.e)(FF, iF)
    }

    function GF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).setItem(oF, !0)
    }

    function kF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      return (0, AF.c)(FF, iF)
    }

    function QF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.i;
      const IF = (0, AF.c)(cF, iF),
        rF = function(FF) {
          const cF = FF.getItem(bF);
          return "string" !== typeof cF ? null : cF
        }(cF),
        GF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).getItem(oF)
        }(cF);
      let kF;
      return kF = null !== IF && null !== rF && (0, AF.d)(cF, iF) && function(FF, cF, IF) {
          const sF = (0, KF.hc)(FF),
            AF = (0, KF.hc)(cF),
            uF = (0, KF.bc)(FF),
            iF = (0, KF.bc)(cF);
          return !(sF !== AF || !IF) || sF === AF && uF === iF
        }(rF, FF, GF) ? IF : (0, sF.e)(), (0, AF.i)(cF, iF, kF), cF.setItem(bF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).removeItem(oF)
        }(cF), kF
    }
  },
  39487: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => fF,
      g: () => MF
    });
    var KF = IF(759),
      sF = IF(147),
      AF = IF(1001),
      uF = IF(750),
      iF = IF(3316),
      bF = IF(450),
      oF = IF(766),
      rF = IF(1032),
      GF = IF(1066),
      kF = IF(5848),
      QF = IF(120),
      YF = IF(810),
      zF = IF(2029),
      BF = IF(785),
      JF = IF(39494),
      SF = IF(49),
      VF = IF(1048),
      tF = IF(1008),
      RF = IF(38993),
      pF = IF(1582);

    function fF() {
      var FF, cF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (cF = navigator.language) && void 0 !== cF ? cF : "none"], "en-gb"]
    }

    function MF(FF, cF, IF, MF, eF) {
      const DF = (0, KF.l)(cF) ? (0, KF.q)(cF) : null,
        LF = FF.isLoggedIn() && void 0 !== (0, sF.d)(AF.o, YF.siteUsed) ? (0, tF.f)() : null,
        {
          review: CF
        } = (0, pF.e)(),
        xF = {
          cookies: (0, zF.getAllCookiesForGameNameWithVariation)(cF),
          isMobile: (0, QF.isMobile)(),
          isUsingCustomGameTexturePack: null !== DF && eF(DF),
          generalCookies: {
            joinDiscord: !!SF.g.getItem("DiscordPressed"),
            newGo: kF.c,
            ...FF.getMetricsCookies(),
            trafficCode: MF,
            compliance: QF.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, QF.getBrowserName)(),
            version: (0, QF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, QF.getPlatformType)(),
            deviceType: (0, BF.d)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: IF,
          languages: fF(),
          version: uF.e,
          siteUsed: YF.siteUsed,
          subsiteUsed: YF.subsiteUsed,
          playSessionId: (0, JF.j)(cF),
          visitSessionId: (0, VF.getVisitSessionId)(),
          clientReason: rF.t.reason,
          budgetBasis: (0, RF.h)(),
          utcOffsetMinutes: (0, iF.g)(),
          ...null !== GF.p && {
            diagClaim: GF.p.claimId
          },
          ...null !== LF && {
            webGpuLoss: LF
          },
          ...null !== CF && {
            review: CF
          }
        };
      return null !== DF && (0, bF.Yc)(DF) ? (xF.lobbyName = (0, KF.j)(DF, (0, KF.m)(cF), IF), {
        roomName: `classic_${oF.c}`,
        joinOptions: xF
      }) : {
        roomName: cF,
        joinOptions: xF
      }
    }
  },
  39339: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => DF
    });
    var KF = IF(39344),
      sF = IF(879),
      AF = IF(6568),
      uF = IF(39346),
      iF = IF(39350),
      bF = IF(39411),
      oF = IF(39357),
      rF = IF(462),
      GF = IF.n(rF),
      kF = IF(2707),
      QF = IF(39404),
      YF = IF(34),
      zF = IF(26),
      BF = IF(39359),
      JF = IF(39364),
      SF = IF(39370),
      VF = IF(39378),
      tF = IF(39386),
      RF = IF(39391),
      pF = IF(39399);
    const fF = new Set(["note"]);
    const MF = {
      stop: () => MF,
      fade: () => MF,
      rate: () => MF,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => MF,
      setPannerAttr: () => MF,
      setPosition: () => MF,
      setMuffle: () => MF
    };
    class eF {
      constructor(FF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new bF.g, this._howl = (0, iF.countDecodesAs)(new AF.Howl({
          src: [...(0, KF.t)(FF).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = this._howl.play(uF.d);
        FF && this._howl.loop(!0, cF);
        let IF = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), cF);
        const KF = {
          stop: () => {
            var FF;
            return null === (FF = this.liveHowl()) || void 0 === FF || FF.stop(cF), KF
          },
          fade: (FF, IF, sF) => {
            var AF;
            return null === (AF = this.liveHowl()) || void 0 === AF || AF.fade(FF, IF, sF, cF), KF
          },
          rate: FF => {
            var IF;
            return null === (IF = this.liveHowl()) || void 0 === IF || IF.rate(FF, cF), KF
          },
          stopsAtOnce: () => this._howl.playing(cF) && !this._howl._playLock,
          isAlive: () => {
            const FF = this._howl._soundById(cF);
            return !this._loadFailed && !!FF && !FF._ended
          },
          getDurationMs: () => this._howl._soundById(cF) ? 1e3 * this._howl.duration(cF) / this._howl.rate(cF) : 0,
          getVolume: () => IF * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => IF,
          setRelativeVolume: FF => {
            var sF;
            if (FF > 1) throw new Error("Volume should be <= 1");
            return IF = zF.c.get("soundOnFromAd") ? FF : 0, null === (sF = this.liveHowl()) || void 0 === sF || sF.volume(Math.min(1, IF * this._volumeMultiplier.getTotalMultipliedVal()), cF), KF
          },
          setPannerAttr: FF => {
            let {
              coneInnerAngle: IF,
              coneOuterAngle: sF = 360,
              coneOuterGain: AF,
              distanceModel: uF,
              maxDistance: iF,
              panningModel: bF,
              refDistance: oF,
              rolloffFactor: rF
            } = FF;
            return this._setPannerAttr({
              id: cF,
              coneInnerAngle: IF,
              coneOuterAngle: sF,
              coneOuterGain: AF,
              distanceModel: uF,
              maxDistance: iF,
              panningModel: bF,
              refDistance: oF,
              rolloffFactor: rF
            }), KF
          },
          setPosition: FF => {
            var IF;
            return null === (IF = this.liveHowl()) || void 0 === IF || IF.pos(FF[2], FF[1], FF[0], cF), KF
          },
          setMuffle: FF => {
            const IF = this.liveHowl();
            return IF && (0, pF.e)(IF, cF, FF), KF
          }
        };
        return KF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, uF.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
      _setPannerAttr(FF) {
        let {
          id: cF,
          coneInnerAngle: IF = 360,
          coneOuterAngle: KF = 360,
          coneOuterGain: sF = 0,
          distanceModel: AF = "inverse",
          maxDistance: uF = 1e3,
          panningModel: iF = "HRTF",
          refDistance: bF = QF.h,
          rolloffFactor: oF = 1
        } = FF;
        const rF = this.liveHowl();
        if (null === rF) return;
        rF.pannerAttr({
          coneOuterAngle: KF
        }, cF);
        const GF = {
          coneInnerAngle: IF,
          coneOuterAngle: KF,
          coneOuterGain: sF,
          distanceModel: AF,
          maxDistance: uF,
          panningModel: iF,
          refDistance: bF,
          rolloffFactor: oF
        };
        rF.pannerAttr(GF, cF)
      }
    }
    const DF = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new BF.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, YF.k.subscribe("appManagerUpdated|soundVolume", (FF => {
          const cF = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const IF of cF) IF.setGlobalVolume(FF)
        }))
      }
      play(FF, cF) {
        var IF;
        let AF, uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (IF = (0, kF.h)()) || void 0 === IF ? void 0 : IF.lN,
          iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QF.f,
          bF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : QF.h,
          rF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var YF;
        (0, kF.h)() ? AF = !!Array.isArray(uF) || (0, oF.b)(uF) !== (null === (YF = (0, kF.h)()) || void 0 === YF ? void 0 : YF.lN): AF = !1;
        const zF = (0, KF.l)(FF),
          JF = this.loadSound(AF ? this.spatialSounds : this.stereoSounds, FF);
        if (!AF) {
          const FF = JF.play(rF);
          return FF.setRelativeVolume(cF), FF
        }
        const SF = (0, kF.h)(),
          VF = Array.isArray(uF) ? uF : SF.dD.VV(uF),
          tF = SF.dD.VV(SF.lN);
        if (!VF || GF().sqrDist(VF, tF) > iF * iF) return MF;
        let pF;
        if (!rF) {
          if (!this.spatialVoices.admit({
              group: fF.has(zF) ? null : (0, BF.g)(FF),
              loudness: (0, BF.d)(cF, GF().wr(VF, tF), bF),
              startMs: performance.now(),
              getDurationMs: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.getDurationMs()) && void 0 !== FF ? FF : 0
              },
              isAlive: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.isAlive()) && void 0 !== FF && FF
              },
              canStop: () => {
                var FF, cF;
                return null !== (FF = null === (cF = pF) || void 0 === cF ? void 0 : cF.stopsAtOnce()) && void 0 !== FF && FF
              },
              stop: () => {
                var FF;
                null === (FF = pF) || void 0 === FF || FF.stop()
              }
            })) return MF
        }
        return pF = JF.play(rF), pF.setRelativeVolume(cF), pF.setPannerAttr({
          refDistance: bF
        }), pF.setPosition([VF[0], VF[1] + sF.g.MJ * sF.g.playerEyeToHeightRatio, VF[2]]), !rF && (0, RF.g)() && (0, RF.e)(zF, FF, VF[0] - tF[0], VF[2] - tF[2]), pF
      }
      preload(FF) {
        const cF = (0, KF.o)(FF) ? [FF] : (0, KF.w)(FF);
        if (0 === cF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const IF of cF) this.loadSound(this.stereoSounds, IF)
      }
      preloadAtIdle(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF.c;
        const IF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const sF of IF) this.idlePreloads.add(sF);
        const KF = this.idlePreloadGeneration;
        (0, SF.c)(IF, {
          ...cF,
          NF: () => KF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (cF) {
              return Promise.reject(cF)
            }
          }
        })
      }
      loadSound(FF, cF) {
        const IF = FF[cF];
        if (IF) return IF;
        const sF = this.makeSound(FF, cF);
        for (const uF of null !== (AF = (0, KF.p)(cF)) && void 0 !== AF ? AF : []) {
          var AF;
          FF[uF] || this.makeSound(FF, uF)
        }
        return sF
      }
      makeSound(FF, cF) {
        (0, VF.d)(cF);
        const IF = new eF(cF);
        return IF.setGlobalVolume(zF.c.get("soundVolume")), FF[cF] = IF, IF
      }
      freeSoundsAfterGame() {
        (0, tF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const FF of [this.stereoSounds, this.spatialSounds])
          for (const [cF, IF] of Object.entries(FF)) !JF.d.has((0, KF.l)(cF)) && IF.loaded() && (IF.unloadOnceIdle(), delete FF[cF])
      }
    }
  },
  38905: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => BF,
      E: () => JF,
      H: () => VF,
      d: () => sF,
      e: () => QF,
      g: () => uF,
      h: () => YF,
      k: () => SF,
      n: () => kF,
      r: () => tF,
      s: () => AF,
      u: () => rF,
      v: () => GF,
      y: () => zF
    });
    var KF = IF(2240);
    const sF = [{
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

    function AF(FF) {
      return (0, KF.t)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function uF(FF, cF) {
      const {
        numLines: IF,
        charsPerLine: KF
      } = sF[cF];
      return RF(FF, IF, KF, !1)
    }
    const iF = 7 / 8,
      bF = .25,
      oF = 8;

    function rF(FF, cF) {
      return {
        width: Math.min(FF, oF) - 2 * bF,
        height: Math.min(cF, oF) - 2 * bF
      }
    }

    function GF(FF, cF, IF) {
      const KF = rF(FF, cF),
        {
          numLines: AF,
          charsPerLine: uF
        } = sF[IF];
      return {
        numLines: Math.max(1, Math.floor(AF / iF * KF.height)),
        charsPerLine: Math.max(1, Math.floor(uF * KF.width))
      }
    }

    function kF(FF, cF, IF, KF) {
      const {
        numLines: sF,
        charsPerLine: AF
      } = GF(IF, KF, cF);
      return RF(FF, sF, AF, !1)
    }
    const QF = 32e3;

    function YF(FF) {
      return FF.slice(0, QF)
    }
    const zF = 512e3,
      BF = 64,
      JF = zF;

    function SF(FF, cF) {
      const IF = Math.max(0, JF - cF),
        KF = Math.min(zF, IF);
      return FF.slice(0, KF)
    }
    const VF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ui: {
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

    function tF(FF, cF) {
      const {
        numLines: IF,
        charsPerLine: KF
      } = VF[cF];
      return RF(FF, IF, KF, !1)
    }

    function RF(FF, cF, IF, KF, sF) {
      (sF || KF) && (FF = FF.slice(0, null !== sF && void 0 !== sF ? sF : cF * IF));
      const AF = FF.split("\n");
      if (AF.length > cF && AF.splice(cF, AF.length - cF), !KF)
        for (let uF = 0; uF < AF.length; uF++) {
          const FF = AF[uF];
          FF.length > IF && (AF[uF] = FF.substring(0, IF), AF.length < cF && AF.splice(uF + 1, 0, FF.substring(IF)))
        }
      return AF.join("\n")
    }
  },
  39826: (FF, cF, IF) => {
    function KF(FF, cF) {
      var IF, KF, sF, AF, uF, iF, bF, oF;
      return FF.name === cF.name && ((null === (IF = FF.attributes) || void 0 === IF || null === (KF = IF.customAttributes) || void 0 === KF ? void 0 : KF.stackKey) === (null === (sF = cF.attributes) || void 0 === sF || null === (AF = sF.customAttributes) || void 0 === AF ? void 0 : AF.stackKey) && (!0 !== (null === (uF = FF.attributes) || void 0 === uF || null === (iF = uF.customAttributes) || void 0 === iF ? void 0 : iF.unstackable) && !0 !== (null === (bF = cF.attributes) || void 0 === bF || null === (oF = bF.customAttributes) || void 0 === oF ? void 0 : oF.unstackable)))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  11400: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => AF
    });
    var KF = IF(11338);
    const sF = "Air",
      AF = Object.freeze(new KF.e(sF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39930: (FF, cF, IF) => {
    function KF(FF) {
      return FF.includes("Leaf Bed")
    }

    function sF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !KF(FF)
    }

    function AF(FF) {
      return FF.includes(" Strongbed")
    }

    function uF(FF) {
      return KF(FF) || sF(FF) || AF(FF)
    }
    IF.d(cF, {
      b: () => uF,
      c: () => KF,
      e: () => AF,
      f: () => sF
    })
  },
  39926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(39930),
      sF = IF(11284);
    const AF = [],
      uF = [],
      iF = [],
      bF = [];
    for (const rF of Object.keys(sF.n))(0, KF.c)(rF) ? AF.push(rF) : (0, KF.f)(rF) && uF.push(rF), (0, KF.e)(rF) && iF.push(rF), (rF.includes(" Bed Head") || rF.includes(" Strongbed Head")) && bF.push(rF);
    const oF = {
      leafBeds: AF,
      woolBeds: uF,
      strongBeds: iF,
      beds: [...AF, ...uF, ...iF],
      bedHeads: bF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8275: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      g: () => sF,
      k: () => bF,
      l: () => AF,
      m: () => oF,
      n: () => KF,
      p: () => iF
    });
    let KF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      sF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      AF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      uF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      iF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      bF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    KF.DEFAULT, KF.BOAT, sF.SPEED, KF.GLIDER, AF.DIAMOND, KF.BALLOON, uF.BLACK, KF.SLEEPING, iF.ROTATION_4, KF.RIDING_MOB, KF.CAR, bF.MOONSTONE_MINING_DRILL, KF.HOVERCRAFT;
    let oF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  },
  36405: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);