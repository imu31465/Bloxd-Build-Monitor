export const id = 79;
export const ids = [79, 191];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  39023: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => sF,
      g: () => bF
    });
    pF(35998);
    var HF = pF(51),
      oF = pF(1659),
      vF = pF(2223),
      WF = pF(2259),
      tF = pF(20),
      KF = pF(3549),
      zF = pF(39029),
      CF = pF(39031),
      qF = pF(35989),
      gF = pF(35996),
      iF = pF(36010),
      lF = pF(1429);
    const sF = (0, HF.memo)((function() {
      var FF;
      const {
        isTouchScreen: jF,
        clientEscMenuOptions: pF,
        scriptedCameraFacing: vF,
        crosshairShownOverride: sF,
        crosshairGameView: yF
      } = (0, tF.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), JF = (0, KF.h)("gunshotOrigin"), RF = (0, HF.useRef)(null), DF = (0, HF.useRef)(!1), [hF, OF] = (0, HF.useState)(ZF);
      (0, oF.h)("cameraZoomSet", OF), (0, HF.useEffect)((() => {
        OF(ZF())
      }), []);
      const YF = (0, WF.h)("heldItemAim"),
        QF = YF.gun,
        mF = (0, iF.h)(),
        IF = (0, HF.useRef)(mF);
      IF.current = mF;
      const [MF, TF] = (0, HF.useState)(!1);
      (0, HF.useEffect)((() => (0, CF.e)("crosshairAccuracy", bF)), []), (0, oF.h)("mouseState", (FF => {
        let {
          isDown: jF
        } = FF;
        DF.current = jF, RF.current && (RF.current.style.transform = (0, gF.h)(jF, IF.current.growOnClick)), "shapes" === IF.current.style && TF(jF)
      }));
      const LF = (0, qF.f)(jF, pF.touchActionButtons);
      return (null !== (FF = (0, zF.e)(yF, sF)) && void 0 !== FF ? FF : (0, zF.i)(YF, hF > 1, LF, JF)) ? "movement" === vF || "cursor" === vF ? null : (0, lF.jsxs)(lF.Fragment, {
        children: [QF && (0, lF.jsx)(XF, {
          custom: mF.forGuns && "shapes" === mF.style ? mF : null,
          touch: jF
        }), !QF && (0, lF.jsx)(gF.e, {
          settings: mF,
          touch: jF,
          pressRef: RF,
          pressed: "shapes" === mF.style ? MF : DF.current
        })]
      }) : null
    }));

    function ZF() {
      return vF.gameBridge.lookup("cameraZoom", null)
    }
    const yF = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      JF = {
        current: null
      },
      RF = {
        current: null
      };
    let DF = 0,
      hF = 0;

    function bF(FF) {
      hF = FF, yF[0].current || JF.current || RF.current ? YF(FF) : DF = FF
    }

    function OF(FF) {
      return ((0, zF.h)(FF) - (0, zF.h)(0)) * window.innerHeight / 100
    }

    function YF(FF) {
      var jF;
      if (null === (jF = RF.current) || void 0 === jF || jF.call(RF, OF(FF)), yF[0].current) {
        const jF = `${(0,zF.h)(FF)}vh`;
        yF[0].current.style.transform = `translateX(calc(0px - ${jF}))`, yF[1].current.style.transform = `translateX(calc(0px + ${jF}))`, yF[2].current.style.transform = `translateY(calc(0px - ${jF}))`, yF[3].current.style.transform = `translateY(calc(0px + ${jF}))`
      }
      JF.current && (JF.current.style.filter = `blur(${Math.round(FF/10)}px)`)
    }

    function XF(FF) {
      let {
        custom: jF,
        touch: pF
      } = FF;
      const vF = (0, oF.j)("aimingOverlay", "none"),
        WF = "1.2vh",
        tF = "0.3vh";
      (0, HF.useEffect)((() => {
        DF && YF(DF)
      }), []);
      const KF = (0, HF.useRef)(null !== jF);
      return (0, HF.useLayoutEffect)((() => {
        var FF;
        jF ? null === (FF = RF.current) || void 0 === FF || FF.call(RF, OF(hF)) : KF.current && YF(hF);
        KF.current = null !== jF
      }), [jF]), (0, lF.jsxs)(lF.Fragment, {
        children: ["sniper" === vF && (0, lF.jsxs)("div", {
          ref: JF,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, lF.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, lF.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, lF.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, lF.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, lF.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === vF ? 0 : 1
          },
          children: [jF && (0, lF.jsx)(gF.e, {
            settings: jF,
            touch: pF,
            spreadRef: RF
          }), !jF && (0, lF.jsxs)(lF.Fragment, {
            children: [(0, lF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: WF,
                height: tF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: yF[0]
            }), (0, lF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: WF,
                height: tF,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: yF[1]
            }), (0, lF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: tF,
                height: WF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: yF[2]
            }), (0, lF.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: tF,
                height: WF,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: yF[3]
            })]
          })]
        })]
      })
    }
  },
  35996: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => sF,
      h: () => lF
    });
    pF(35998);
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(35993);

    function tF(FF, jF) {
      return Math.max(1, Math.round(FF * jF))
    }

    function KF(FF, jF) {
      const pF = jF * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        HF = function(FF, jF) {
          if (FF.lines) return tF(FF.lineThickness, jF) % 2;
          if (FF.dot) return tF(FF.dotSize, jF) % 2;
          return zF(FF, jF) % 2
        }(FF, jF),
        oF = CF(FF.lineThickness * pF, HF),
        vF = tF(FF.lineLength, pF),
        WF = Math.round(FF.gap * pF),
        KF = FF.outline > 0 ? tF(FF.outline, pF) : 0,
        gF = [];
      if (FF.lines && (gF.push({
          x: oF + WF,
          y: 0,
          w: vF,
          h: oF,
          arm: "right"
        }), gF.push({
          x: -WF - vF,
          y: 0,
          w: vF,
          h: oF,
          arm: "left"
        }), gF.push({
          x: 0,
          y: oF + WF,
          w: oF,
          h: vF,
          arm: "down"
        }), FF.tStyle || gF.push({
          x: 0,
          y: -WF - vF,
          w: oF,
          h: vF,
          arm: "up"
        }), 0 === WF && gF.push({
          x: 0,
          y: 0,
          w: oF,
          h: oF
        })), FF.dot) {
        const jF = CF(FF.dotSize * pF, HF),
          vF = FF.lines && 0 === WF && FF.dotSize > FF.lineThickness ? Math.max(jF, oF + 2) : jF,
          tF = (oF - vF) / 2;
        gF.push({
          x: tF,
          y: tF,
          w: vF,
          h: vF
        })
      }
      const iF = gF.map((FF => ({
        ...FF,
        x: FF.x - KF,
        y: FF.y - KF,
        w: FF.w + 2 * KF,
        h: FF.h + 2 * KF
      })));
      let lF = null,
        sF = null;
      if (FF.circle) {
        const jF = tF(FF.circleThickness, pF),
          vF = function(FF, jF) {
            return FF + (FF % 2 === jF ? 0 : 1)
          }(zF(FF, pF), HF),
          WF = (oF - vF) / 2;
        lF = qF(WF, vF, jF), KF > 0 && (sF = qF(WF - KF, vF + 2 * KF, jF + 2 * KF))
      }
      return {
        cell: oF,
        fills: gF,
        outlines: KF > 0 ? iF : [],
        ring: lF,
        ringOutline: sF
      }
    }

    function zF(FF, jF) {
      return Math.round(FF.circleRadius * jF * 2 + tF(FF.circleThickness, jF))
    }

    function CF(FF, jF) {
      return Math.max(2 - jF, 2 * Math.round((FF - jF) / 2) + jF)
    }

    function qF(FF, jF, pF) {
      const HF = 2 * pF >= jF - 1;
      return {
        x: FF,
        y: FF,
        size: jF,
        border: Math.min(pF, Math.floor(jF / 2)),
        filled: HF
      }
    }
    var gF = pF(1429);
    const iF = 1.4;

    function lF(FF, jF) {
      return FF && jF ? `scale(${iF})` : "scale(1)"
    }

    function sF(FF) {
      return "classic" === FF.settings.style ? (0, gF.jsx)(JF, {
        ...FF
      }) : (0, gF.jsx)(XF, {
        ...FF
      })
    }
    const ZF = .125;

    function yF(FF, jF) {
      const pF = {};
      if (FF.color !== WF.e.color && (pF.color = (0, WF.i)(FF.color)), FF.opacity !== WF.e.opacity && (pF.opacity = FF.opacity / 100), FF.outline !== WF.e.outline || FF.outlineColor !== WF.e.outlineColor) {
        const jF = FF.outline,
          HF = (0, WF.i)(FF.outlineColor);
        pF.textShadow = jF > 0 ? `-${jF}px 0 ${HF}, 0 ${jF}px ${HF}, ${jF}px 0 ${HF}, 0 -${jF}px ${HF}` : "none"
      }
      if (FF.size !== WF.e.size) {
        const HF = FF.size / 100;
        pF.fontSize = jF ? `calc(max(1.3rem, 18px) * ${HF})` : `calc(1.3rem * ${HF})`, pF.marginTop = `-${ZF}em`, pF.transformOrigin = `50% calc(50% + ${ZF}em)`
      }
      return pF
    }

    function JF(FF) {
      let {
        settings: jF,
        touch: pF,
        inPreview: HF,
        inEditor: vF,
        pressed: WF = !1,
        pressRef: tF
      } = FF;
      return (0, gF.jsx)("div", {
        className: oF()("Crosshair", {
          Touch: pF,
          CrosshairInPreview: HF,
          CrosshairInEditor: vF || HF
        }),
        ref: tF,
        style: {
          transform: lF(WF, jF.growOnClick),
          ...yF(jF, pF)
        },
        children: "+"
      })
    }

    function RF(FF, jF) {
      return FF / jF + "px"
    }

    function DF(FF, jF, pF, HF) {
      return {
        ...OF(FF, jF, pF),
        width: RF(FF.w, pF),
        height: RF(FF.h, pF),
        background: HF
      }
    }

    function hF(FF, jF, pF) {
      return {
        left: RF(FF.x, jF),
        top: RF(FF.y, jF),
        width: RF(FF.size, jF),
        height: RF(FF.size, jF),
        borderWidth: RF(FF.border, jF),
        borderColor: pF,
        background: FF.filled ? pF : void 0
      }
    }
    const bF = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function OF(FF, jF, pF) {
      const [HF, oF] = FF.arm ? bF[FF.arm] : [0, 0], vF = Math.round(jF * pF);
      return {
        left: RF(FF.x + HF * vF, pF),
        top: RF(FF.y + oF * vF, pF)
      }
    }

    function YF(FF) {
      return FF.arm ? {
        "data-arm": FF.arm,
        "data-x": FF.x,
        "data-y": FF.y
      } : {}
    }

    function XF(FF) {
      let {
        settings: jF,
        inPreview: pF,
        inEditor: HF,
        pressed: tF = !1,
        spread: zF,
        spreadRef: CF
      } = FF;
      const qF = (0, vF.useRef)(null),
        {
          box: lF,
          dpr: sF
        } = function(FF) {
          const [jF, pF] = (0, vF.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, vF.useLayoutEffect)((() => {
            const jF = FF.current;
            if (!jF) return;
            const HF = () => {
              const FF = jF.getBoundingClientRect(),
                HF = window.devicePixelRatio || 1;
              pF((jF => jF.dpr === HF && jF.box.left === FF.left && jF.box.top === FF.top && jF.box.width === FF.width && jF.box.height === FF.height ? jF : {
                box: {
                  left: FF.left,
                  top: FF.top,
                  width: FF.width,
                  height: FF.height
                },
                dpr: HF
              }))
            };
            HF();
            const oF = new ResizeObserver(HF);
            return oF.observe(jF), window.addEventListener("resize", HF), window.addEventListener("scroll", HF, !0), () => {
              oF.disconnect(), window.removeEventListener("resize", HF), window.removeEventListener("scroll", HF, !0)
            }
          }), [FF]), jF
        }(qF),
        ZF = (0, vF.useRef)(sF);
      ZF.current = sF;
      const yF = KF(jF, sF, tF && jF.growOnClick ? iF : 1),
        JF = function(FF, jF, pF) {
          const HF = Math.round((FF.left + FF.width / 2) * pF - jF / 2),
            oF = Math.round((FF.top + FF.height / 2) * pF - jF / 2);
          return {
            x: HF / pF - FF.left,
            y: oF / pF - FF.top
          }
        }(lF, yF.cell, sF),
        RF = (0, WF.i)(jF.color),
        bF = (0, WF.i)(jF.outlineColor),
        XF = (0, vF.useRef)(0);
      (0, vF.useLayoutEffect)((() => {
        if (CF) return CF.current = FF => {
          var jF;
          XF.current = FF, null === (jF = qF.current) || void 0 === jF || jF.querySelectorAll("[data-arm]").forEach((jF => {
            Object.assign(jF.style, OF(function(FF) {
              return {
                x: Number(FF.dataset.x),
                y: Number(FF.dataset.y),
                arm: FF.dataset.arm
              }
            }(jF), FF, ZF.current))
          }))
        }, () => {
          CF.current = null
        }
      }), [CF]);
      const QF = null !== zF && void 0 !== zF ? zF : XF.current;
      return (0, gF.jsx)("div", {
        ref: qF,
        className: oF()("CrosshairShapes", {
          CrosshairInPreview: pF,
          CrosshairInEditor: HF || pF,
          CrosshairSpreads: void 0 !== CF
        }),
        children: (0, gF.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: JF.x,
            top: JF.y,
            opacity: jF.opacity / 100
          },
          children: (0, gF.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [yF.ringOutline && (0, gF.jsx)("div", {
              className: "CrosshairRing",
              style: hF(yF.ringOutline, sF, bF)
            }), yF.outlines.map(((FF, jF) => (0, gF.jsx)("div", {
              className: "CrosshairPart",
              ...YF(FF),
              style: DF(FF, QF, sF, bF)
            }, `o${jF}`))), yF.ring && (0, gF.jsx)("div", {
              className: "CrosshairRing",
              style: hF(yF.ring, sF, RF)
            }), yF.fills.map(((FF, jF) => (0, gF.jsx)("div", {
              className: "CrosshairPart",
              ...YF(FF),
              style: DF(FF, QF, sF, RF)
            }, `f${jF}`)))]
          })
        })
      })
    }
  },
  36006: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      f: () => ZF,
      i: () => sF
    });
    var HF = pF(35993);
    const oF = "XH1-",
      vF = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      WF = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      tF = ["color", "outlineColor"],
      KF = 1 + 3 * tF.length + WF.length + 1,
      zF = Math.ceil(8 * KF / Math.log2(62)),
      CF = oF.length + zF;

    function qF(FF) {
      let jF = 90;
      for (const pF of FF) jF = 31 * jF + pF & 255;
      return jF
    }
    const gF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      iF = BigInt(gF.length);

    function lF(FF, jF) {
      let pF = 0n;
      for (const oF of FF) {
        const FF = gF.indexOf(oF);
        if (FF < 0) return null;
        pF = pF * iF + BigInt(FF)
      }
      if (pF >> BigInt(8 * jF) !== 0n) return null;
      const HF = [];
      for (let oF = 0; oF < jF; oF++) HF.unshift(Number(0xffn & pF)), pF >>= 8n;
      return HF
    }

    function sF(FF) {
      let jF = "shapes" === FF.style ? 1 : 0;
      vF.forEach(((pF, HF) => {
        FF[pF] && (jF |= 1 << HF + 1)
      }));
      const pF = [jF];
      for (const oF of tF) {
        const jF = (0, HF.g)(oF, FF[oF]);
        pF.push(jF >> 16 & 255, jF >> 8 & 255, 255 & jF)
      }
      for (const oF of WF) {
        const {
          min: jF,
          step: vF
        } = HF.c[oF];
        pF.push(Math.round(((0, HF.g)(oF, FF[oF]) - jF) / vF))
      }
      return pF.push(qF(pF)), oF + function(FF, jF) {
        let pF = 0n;
        for (const oF of FF) pF = pF << 8n | BigInt(oF);
        let HF = "";
        for (let oF = 0; oF < jF; oF++) HF = gF[Number(pF % iF)] + HF, pF /= iF;
        return HF
      }(pF, zF)
    }

    function ZF(FF) {
      for (const jF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${zF}})`, "gi"))) {
        const FF = yF(lF(jF[1], KF));
        if (FF) return FF
      }
      return null
    }

    function yF(FF) {
      if (!FF || FF.length !== KF || qF(FF.slice(0, -1)) !== FF[FF.length - 1]) return null;
      const jF = FF[0],
        pF = {
          ...HF.e,
          style: 1 & jF ? "shapes" : "classic"
        };
      vF.forEach(((FF, HF) => {
        pF[FF] = 0 !== (jF & 1 << HF + 1)
      }));
      let oF = 1;
      for (const HF of tF) pF[HF] = FF[oF] << 16 | FF[oF + 1] << 8 | FF[oF + 2], oF += 3;
      for (const vF of WF) {
        const {
          min: jF,
          step: WF
        } = HF.c[vF];
        pF[vF] = (0, HF.g)(vF, jF + FF[oF] * WF), oF++
      }
      return pF
    }
  },
  35993: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      e: () => oF,
      g: () => vF,
      i: () => zF,
      k: () => KF,
      n: () => CF,
      q: () => tF,
      t: () => WF
    });
    const HF = {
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
      oF = Object.freeze({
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

    function vF(FF, jF) {
      var pF;
      const {
        min: vF,
        max: WF,
        step: tF
      } = HF[FF];
      if (!Number.isFinite(jF)) return oF[FF];
      const KF = (null !== (pF = String(tF).split(".")[1]) && void 0 !== pF ? pF : "").length,
        zF = Number((Math.round(jF / tF) * tF).toFixed(KF));
      return Math.min(WF, Math.max(vF, zF))
    }

    function WF(FF, jF, pF) {
      const HF = "number" === typeof pF ? vF(jF, pF) : pF;
      return {
        ...FF,
        [jF]: HF
      }
    }

    function tF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(oF).every((HF => pF.includes(HF) || FF[HF] === jF[HF]))
    }

    function KF(FF) {
      return tF(FF, oF)
    }

    function zF(FF) {
      return `#${FF.toString(16).padStart(6,"0")}`
    }

    function CF(FF) {
      const jF = /^#?([0-9a-f]{6})$/i.exec(FF.trim());
      return jF ? parseInt(jF[1], 16) : null
    }
  },
  36010: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF,
      h: () => gF
    });
    var HF = pF(51),
      oF = pF(29),
      vF = pF(36006),
      WF = pF(35993);
    const tF = "crosshairCode";
    let KF = null;
    const zF = new Set;

    function CF() {
      if (null === KF) {
        var FF;
        const jF = oF.j.getItem(tF);
        KF = null !== (FF = "string" === typeof jF ? (0, vF.f)(jF) : null) && void 0 !== FF ? FF : WF.e
      }
      return KF
    }

    function qF(FF) {
      KF = FF, (0, WF.k)(FF) ? oF.j.removeItem(tF) : oF.j.setItem(tF, (0, vF.i)(FF));
      for (const jF of zF) jF()
    }

    function gF() {
      const [FF, jF] = (0, HF.useState)(CF);
      return (0, HF.useEffect)((() => {
        const FF = () => {
          jF(CF())
        };
        return FF(), pF = FF, zF.add(pF), () => {
          zF.delete(pF)
        };
        var pF
      }), []), FF
    }
  },
  10500: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF
    });
    var HF = pF(175);
    class oF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, jF)
      }
      marked() {
        return HF.K.flatMap((FF => {
          var jF;
          const pF = null !== (jF = this.marks.get(FF)) && void 0 !== jF ? jF : vF.marks.get(FF);
          return void 0 === pF ? [] : [
            [FF, pF]
          ]
        }))
      }
    }
    const vF = new oF;

    function WF(FF) {
      vF.mark(FF)
    }
  },
  39029: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF) {
      return !(pF && !FF.aimable) && (!jF || FF.gun && "head" !== HF)
    }

    function oF(FF) {
      return Math.max(.1 * FF, 1)
    }

    function vF(FF, jF) {
      return !FF && jF
    }
    pF.d(jF, {
      e: () => vF,
      h: () => oF,
      i: () => HF
    })
  },
  39031: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      e: () => WF
    });
    let HF = null;
    const oF = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      vF = {
        crosshairAccuracy: FF => {
          const jF = oF.crosshairAccuracy.at(-1);
          jF ? jF.hook(FF) : HF = FF
        },
        turnDamageIndicators: FF => {
          var jF;
          null === (jF = oF.turnDamageIndicators.at(-1)) || void 0 === jF || jF.hook(FF)
        },
        turnSoundCues: FF => {
          var jF;
          null === (jF = oF.turnSoundCues.at(-1)) || void 0 === jF || jF.hook(FF)
        }
      };

    function WF(FF, jF) {
      const pF = {
          hook: jF
        },
        WF = oF[FF];
      if (WF.push(pF), "crosshairAccuracy" === FF && null !== HF) {
        const FF = HF;
        HF = null, vF.crosshairAccuracy(FF)
      }
      return () => {
        const FF = WF.indexOf(pF); - 1 !== FF && WF.splice(FF, 1)
      }
    }

    function tF() {
      return vF
    }
  },
  35989: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      f: () => oF
    });
    var HF = pF(20);

    function oF(FF, jF) {
      return FF && !jF
    }

    function vF() {
      return oF(HF.e.get("isTouchScreen"), HF.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  38745: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      h: () => zF,
      i: () => WF,
      l: () => tF
    });
    var HF = pF(654),
      oF = pF(2511);

    function vF(FF) {
      return FF === (0, oF.g)().OE ? (0, oF.g)().XE : FF
    }

    function WF(FF, jF) {
      const pF = vF(jF);
      return String(pF) === String(FF.XE) ? FF.XE : pF
    }

    function tF(FF) {
      return !(0, HF.P)(FF) && vF(FF) === (0, oF.g)().XE
    }
    const KF = "gravity";

    function zF() {
      return (0, oF.g)().physics[KF][1]
    }
  },
  38843: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      InGameUi: () => XF.e,
      LobbyLeaderboard: () => TF.d,
      loadCharacterCustomisationUI: () => LF,
      loadCharacterPreview: () => xF,
      loadGameAheadOfCode: () => MF,
      matchmakeAndPlay: () => EF,
      matchmakeForAhead: () => tF.g,
      setUpGame: () => fF
    });
    var HF = pF(1380),
      oF = pF(147),
      vF = pF(20),
      WF = pF(38850),
      tF = pF(38852),
      KF = pF(2247),
      zF = pF(38870);

    function CF() {
      return !1 !== KF.c.get("canCustomiseChar")
    }
    let qF = !1;
    var gF = pF(1518),
      iF = pF(5852),
      lF = pF(1389),
      sF = pF(242),
      ZF = pF(5174),
      yF = pF(5849),
      JF = pF(10495);

    function RF() {
      return function(FF) {
        var jF;
        return !0 !== (null === FF || void 0 === FF ? void 0 : FF.saveData) && !/2g$/.test(null !== (jF = null === FF || void 0 === FF ? void 0 : FF.effectiveType) && void 0 !== jF ? jF : "")
      }(navigator.connection)
    }

    function DF() {
      return {
        joinStarted: yF.b,
        language: lF.h.get().getCurrentLanguageCode()
      }
    }

    function hF() {
      return new Promise((FF => {
        (0, iF.s)(FF)
      }))
    }

    function bF() {
      (0, yF.b)() || (0, JF.loadWasmPlayAhead)().catch((FF => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", FF)
      }))
    }
    var OF = pF(5023),
      YF = pF(916);
    var XF = pF(38877),
      QF = pF(312),
      mF = pF(4562);
    let IF = null;

    function MF(FF, jF) {
      (IF ??= (0, mF.e)(QF.k).then((FF => !0 === FF), (() => !1)), IF).then((async pF => {
        if (!pF || !jF()) return;
        const HF = await (0, JF.loadWasmPlay)();
        jF() && HF.loadGameAheadOfCode(FF, jF)
      })).catch((() => {}))
    }
    var TF = pF(39339);

    function LF() {
      return pF.e(244).then((() => pF(54648)))
    }

    function xF() {
      return pF.e(625).then((() => pF(54652)))
    }
    async function fF() {
      return await async function() {
        if ((0, iF.g)()) {
          if (RF()) try {
            await (0, iF.r)("wasm loads ahead");
            const FF = await (0, JF.importClientLoad)();
            await Promise.race([FF.startLoadAheadOfJoin(DF()), hF()]), await (0, iF.r)("wasm previews");
            const {
              pagePreviews: jF
            } = await Promise.all([pF.e(177), pF.e(95), pF.e(236), pF.e(256), pF.e(160), pF.e(159), pF.e(98), pF.e(97), pF.e(235), pF.e(53), pF.e(258), pF.e(76)]).then((() => pF(54660)));
            jF().prefetch((0, iF.g)() ? iF.r : void 0)
          } catch (FF) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", FF)
          }
          await hF()
        }
      }(), (0, JF.loadWasmPreviews)()
    }
    qF || (qF = !0, document.addEventListener("keydown", (FF => {
      (0, zF.d)(FF, CF)
    }))), RF() && (0, ZF.e)((() => {
      (0, yF.b)() || (0, JF.importClientLoad)().then((async FF => {
        if ((0, yF.b)()) return;
        const jF = FF.startLoadAheadOfJoin(DF());
        (0, sF.d)((() => {
          (0, yF.b)() || FF.probeWebgl2AheadOfJoin()
        })), await jF, (0, sF.d)(bF)
      }), (FF => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", FF)
      }))
    }));
    const aF = vF.e.get("router");
    null === aF ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function FF(jF) {
      if ((0, YF.e)(jF.state.location.pathname)) return void(0, JF.loadWasmPlay)().catch((() => {}));
      const pF = jF.subscribe((HF => {
        (0, YF.e)(HF.location.pathname) && (pF(), (0, OF.d)().then((() => {
          FF(jF)
        })))
      }))
    }(aF), (0, WF.b)();
    const VF = (0, tF.c)((async function(FF, jF) {
      let {
        place: pF,
        userContext: vF,
        direct: WF,
        matchedAt: tF,
        rematch: KF
      } = FF;
      const zF = WF ? 1 / 0 : tF;
      let CF;
      try {
        CF = await (0, JF.loadWasmPlay)()
      } catch (qF) {
        return console.error("The wasm client did not load:", qF), (0, gF.q)({
          websocketUrl: null
        }), HF.e.errorWithCode(String(qF), oF.j.CONNECT_TO_GAME_SERVER, {
          error: qF,
          severity: jF.aborted ? "low" : "medium",
          xF: jF.aborted
        })
      }
      return CF.playWasmGame({
        userContext: vF,
        place: pF,
        matchedAt: zF,
        rematch: KF
      }, jF)
    }));

    function EF() {
      return (0, JF.loadWasmPlay)().catch((() => {})), VF(...arguments)
    }
  },
  10495: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      importClientLoad: () => qF,
      loadWasmPlay: () => lF,
      loadWasmPlayAhead: () => sF,
      loadWasmPreviews: () => ZF
    });
    var HF = pF(4678),
      oF = pF(3177),
      vF = pF(2424),
      WF = pF(5831),
      tF = pF(5129),
      KF = pF(5849),
      zF = pF(10500);
    let CF = null;

    function qF() {
      return Promise.all([pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(261), pF.e(75)]).then((() => pF(43439)))
    }

    function gF() {
      return Promise.all([pF.e(92), pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(235), pF.e(187), pF.e(258), pF.e(110), pF.e(245), pF.e(261), pF.e(80)]).then((() => pF(43468)))
    }

    function iF() {
      Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(112), pF.e(109), pF.e(319), pF.e(222), pF.e(292), pF.e(259), pF.e(245), pF.e(58)]).then((() => pF(43624))).catch((() => {}))
    }

    function lF() {
      return WF.c.cancelDownloadForJoin(), (0, tF.b)(), (0, oF.d)(), (0, KF.e)(), (0, vF.g)(), iF(), qF().then((FF => {
        let {
          startJoinLoad: jF
        } = FF;
        jF()
      }), (() => {})), CF ??= gF().then((FF => ((0, zF.f)("phase_chunk"), FF.startWasmPlay(), (0, zF.f)("phase_start"), FF.followPageUiPack((FF => {
        HF.d.showGamePack(FF)
      })), FF)), (FF => {
        throw CF = null, FF
      })), CF
    }

    function sF() {
      return iF(), pF.e(131).then((() => pF(43665))).catch((() => {})), gF().then((() => {
        (0, zF.f)("phase_chunk")
      }))
    }

    function ZF() {
      return gF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  },
  38862: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      f: () => CF,
      g: () => iF,
      i: () => qF
    });
    var HF = pF(362),
      oF = pF(700),
      vF = pF(715),
      WF = pF(29);
    const tF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      KF = "playSessionGameNameWithVariation",
      zF = "wasMatchmakePlayer";

    function CF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      (0, vF.i)(FF, tF)
    }

    function qF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).setItem(zF, !0)
    }

    function gF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      return (0, vF.c)(FF, tF)
    }

    function iF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF.l;
      const pF = (0, vF.c)(jF, tF),
        CF = function(FF) {
          const jF = FF.getItem(KF);
          return "string" !== typeof jF ? null : jF
        }(jF),
        qF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).getItem(zF)
        }(jF);
      let gF;
      return gF = null !== pF && null !== CF && (0, vF.f)(jF, tF) && function(FF, jF, pF) {
          const oF = (0, HF.Yb)(FF),
            vF = (0, HF.Yb)(jF),
            WF = (0, HF.Tb)(FF),
            tF = (0, HF.Tb)(jF);
          return !(oF !== vF || !pF) || oF === vF && WF === tF
        }(CF, FF, qF) ? pF : (0, oF.c)(), (0, vF.k)(jF, tF, gF), jF.setItem(KF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).removeItem(zF)
        }(jF), gF
    }
  },
  38854: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => bF,
      e: () => OF
    });
    var HF = pF(1200),
      oF = pF(192),
      vF = pF(358),
      WF = pF(657),
      tF = pF(3100),
      KF = pF(362),
      zF = pF(1209),
      CF = pF(691),
      qF = pF(739),
      gF = pF(5675),
      iF = pF(84),
      lF = pF(121),
      sF = pF(2007),
      ZF = pF(101),
      yF = pF(38862),
      JF = pF(29),
      RF = pF(708),
      DF = pF(663),
      hF = pF(38493);

    function bF() {
      var FF, jF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (jF = navigator.language) && void 0 !== jF ? jF : "none"], "en-Gb"]
    }

    function OF(FF, jF, pF, OF, YF) {
      const XF = (0, HF.k)(jF) ? (0, HF.m)(jF) : null,
        QF = FF.isLoggedIn() && void 0 !== (0, oF.b)(vF.o, lF.siteUsed) ? (0, DF.c)() : null,
        mF = {
          cookies: (0, sF.getAllCookiesForGameNameWithVariation)(jF),
          isMobile: (0, iF.isMobile)(),
          isUsingCustomGameTexturePack: null !== XF && YF(XF),
          generalCookies: {
            joinDiscord: !!JF.j.getItem("DiscordPressed"),
            newGo: gF.c,
            ...FF.getMetricsCookies(),
            trafficCode: OF,
            compliance: iF.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, iF.getBrowserName)(),
            version: (0, iF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, iF.getPlatformType)(),
            deviceType: (0, ZF.b)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: pF,
          languages: bF(),
          version: WF.e,
          siteUsed: lF.siteUsed,
          subsiteUsed: lF.subsiteUsed,
          playSessionId: (0, yF.g)(jF),
          visitSessionId: (0, RF.getVisitSessionId)(),
          clientReason: CF.t.reason,
          budgetBasis: (0, hF.h)(),
          utcOffsetMinutes: (0, tF.l)(),
          ...null !== qF.p && {
            diagClaim: qF.p.claimId
          },
          ...null !== QF && {
            webGpuLoss: QF
          }
        };
      return null !== XF && (0, KF.Sc)(XF) ? (mF.lobbyName = (0, HF.h)(XF, (0, HF.l)(jF), pF), {
        roomName: `classic_${zF.f}`,
        joinOptions: mF
      }) : {
        roomName: jF,
        joinOptions: mF
      }
    }
  },
  38721: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => XF
    });
    var HF = pF(38723),
      oF = pF(182),
      vF = pF(6131),
      WF = pF(38729),
      tF = pF(38736),
      KF = pF(38795),
      zF = pF(38745),
      CF = pF(375),
      qF = pF.n(CF),
      gF = pF(2511),
      iF = pF(38790),
      lF = pF(23),
      sF = pF(20),
      ZF = pF(38748),
      yF = pF(38753),
      JF = pF(38756),
      RF = pF(38758),
      DF = pF(38772),
      hF = pF(38781);
    const bF = new Set(["note"]);
    const OF = {
      stop: () => OF,
      fade: () => OF,
      rate: () => OF,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => OF,
      setPannerAttr: () => OF,
      setPosition: () => OF
    };
    class YF {
      constructor(FF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new KF.h, this._howl = (0, tF.countDecodesAs)(new vF.Howl({
          src: [...(0, HF.q)(FF).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = this._howl.play(WF.e);
        FF && this._howl.loop(!0, jF);
        let pF = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), jF);
        const HF = {
          stop: () => {
            var FF;
            return null === (FF = this.liveHowl()) || void 0 === FF || FF.stop(jF), HF
          },
          fade: (FF, pF, oF) => {
            var vF;
            return null === (vF = this.liveHowl()) || void 0 === vF || vF.fade(FF, pF, oF, jF), HF
          },
          rate: FF => {
            var pF;
            return null === (pF = this.liveHowl()) || void 0 === pF || pF.rate(FF, jF), HF
          },
          stopsAtOnce: () => this._howl.playing(jF) && !this._howl._playLock,
          isAlive: () => {
            const FF = this._howl._soundById(jF);
            return !this._loadFailed && !!FF && !FF._ended
          },
          getDurationMs: () => this._howl._soundById(jF) ? 1e3 * this._howl.duration(jF) / this._howl.rate(jF) : 0,
          getVolume: () => pF * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => pF,
          setRelativeVolume: FF => {
            var oF;
            if (FF > 1) throw new Error("Volume should be <= 1");
            return pF = sF.e.get("soundOnFromAd") ? FF : 0, null === (oF = this.liveHowl()) || void 0 === oF || oF.volume(Math.min(1, pF * this._volumeMultiplier.getTotalMultipliedVal()), jF), HF
          },
          setPannerAttr: FF => {
            let {
              coneInnerAngle: pF,
              coneOuterAngle: oF = 360,
              coneOuterGain: vF,
              distanceModel: WF,
              maxDistance: tF,
              panningModel: KF,
              refDistance: zF,
              rolloffFactor: CF
            } = FF;
            return this._setPannerAttr({
              id: jF,
              coneInnerAngle: pF,
              coneOuterAngle: oF,
              coneOuterGain: vF,
              distanceModel: WF,
              maxDistance: tF,
              panningModel: KF,
              refDistance: zF,
              rolloffFactor: CF
            }), HF
          },
          setPosition: FF => {
            var pF;
            return null === (pF = this.liveHowl()) || void 0 === pF || pF.pos(FF[2], FF[1], FF[0], jF), HF
          }
        };
        return HF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, WF.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
      _setPannerAttr(FF) {
        let {
          id: jF,
          coneInnerAngle: pF = 360,
          coneOuterAngle: HF = 360,
          coneOuterGain: oF = 0,
          distanceModel: vF = "inverse",
          maxDistance: WF = 1e3,
          panningModel: tF = "HRTF",
          refDistance: KF = iF.i,
          rolloffFactor: zF = 1
        } = FF;
        const CF = this.liveHowl();
        if (null === CF) return;
        CF.pannerAttr({
          coneOuterAngle: HF
        }, jF);
        const qF = {
          coneInnerAngle: pF,
          coneOuterAngle: HF,
          coneOuterGain: oF,
          distanceModel: vF,
          maxDistance: WF,
          panningModel: tF,
          refDistance: KF,
          rolloffFactor: zF
        };
        CF.pannerAttr(qF, jF)
      }
    }
    const XF = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ZF.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, lF.l.subscribe("appManagerUpdated|soundVolume", (FF => {
          const jF = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const pF of jF) pF.setGlobalVolume(FF)
        }))
      }
      play(FF, jF) {
        var pF;
        let vF, WF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (pF = (0, gF.g)()) || void 0 === pF ? void 0 : pF.XE,
          tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iF.e,
          KF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : iF.i,
          CF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var lF;
        (0, gF.g)() ? vF = !!Array.isArray(WF) || (0, zF.d)(WF) !== (null === (lF = (0, gF.g)()) || void 0 === lF ? void 0 : lF.XE): vF = !1;
        const sF = (0, HF.i)(FF),
          yF = this.loadSound(vF ? this.spatialSounds : this.stereoSounds, FF);
        if (!vF) {
          const FF = yF.play(CF);
          return FF.setRelativeVolume(jF), FF
        }
        const JF = (0, gF.g)(),
          RF = Array.isArray(WF) ? WF : JF.HO.LJ(WF),
          DF = JF.HO.LJ(JF.XE);
        if (!RF || qF().sqrDist(RF, DF) > tF * tF) return OF;
        let YF;
        if (!CF) {
          if (!this.spatialVoices.admit({
              group: bF.has(sF) ? null : (0, ZF.g)(FF),
              loudness: (0, ZF.e)(jF, qF().gt(RF, DF), KF),
              startMs: performance.now(),
              getDurationMs: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.getDurationMs()) && void 0 !== FF ? FF : 0
              },
              isAlive: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.isAlive()) && void 0 !== FF && FF
              },
              canStop: () => {
                var FF, jF;
                return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.stopsAtOnce()) && void 0 !== FF && FF
              },
              stop: () => {
                var FF;
                null === (FF = YF) || void 0 === FF || FF.stop()
              }
            })) return OF
        }
        return YF = yF.play(CF), YF.setRelativeVolume(jF), YF.setPannerAttr({
          refDistance: KF
        }), YF.setPosition([RF[0], RF[1] + oF.i.Jy * oF.i.playerEyeToHeightRatio, RF[2]]), !CF && (0, hF.i)() && (0, hF.g)(sF, FF, RF[0] - DF[0], RF[2] - DF[2]), YF
      }
      preload(FF) {
        const jF = (0, HF.m)(FF) ? [FF] : (0, HF.s)(FF);
        if (0 === jF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const pF of jF) this.loadSound(this.stereoSounds, pF)
      }
      preloadAtIdle(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RF.e;
        const pF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const oF of pF) this.idlePreloads.add(oF);
        const HF = this.idlePreloadGeneration;
        (0, JF.c)(pF, {
          ...jF,
          xF: () => HF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (jF) {
              return Promise.reject(jF)
            }
          }
        })
      }
      loadSound(FF, jF) {
        const pF = FF[jF];
        if (pF) return pF;
        const oF = this.makeSound(FF, jF);
        for (const WF of null !== (vF = (0, HF.n)(jF)) && void 0 !== vF ? vF : []) {
          var vF;
          FF[WF] || this.makeSound(FF, WF)
        }
        return oF
      }
      makeSound(FF, jF) {
        (0, RF.h)(jF);
        const pF = new YF(jF);
        return pF.setGlobalVolume(sF.e.get("soundVolume")), FF[jF] = pF, pF
      }
      freeSoundsAfterGame() {
        (0, DF.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const FF of [this.stereoSounds, this.spatialSounds])
          for (const [jF, pF] of Object.entries(FF)) !yF.c.has((0, HF.i)(jF)) && pF.loaded() && (pF.unloadOnceIdle(), delete FF[jF])
      }
    }
  },
  38329: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => bF,
      f: () => mF,
      i: () => IF,
      j: () => MF
    });
    var HF = pF(38336),
      oF = pF(8284),
      vF = pF(8373),
      WF = pF(38345),
      tF = pF(38354),
      KF = pF(38361),
      zF = pF(8653),
      CF = pF(8791),
      qF = pF(38368),
      gF = pF(9009),
      iF = pF(8123),
      lF = pF(9284),
      sF = pF(38371),
      ZF = pF(38380),
      yF = pF(9315),
      JF = pF(38382),
      RF = pF(38384),
      DF = pF(362);
    const hF = {
        redTeam: vF.e,
        blueTeam: ZF.e,
        greenTeam: RF.f,
        yellowTeam: yF.c,
        cyanTeam: KF.h,
        whiteTeam: iF.faPlus,
        pinkTeam: CF.f,
        grayTeam: qF.c,
        blackTeam: sF.e,
        orangeTeam: JF.e,
        lilacTeam: WF.c,
        purpleTeam: gF.f,
        magentaTeam: tF.f,
        brownTeam: HF.f,
        limeTeam: oF.faBolt,
        lightGrayTeam: zF.h,
        lightBlueTeam: lF.f
      },
      bF = Object.fromEntries(Object.values(hF).map((FF => [OF(FF), FF])));

    function OF(FF) {
      return `team-${FF.iconName}`
    }
    const YF = new Map;
    for (const [TF, LF] of Object.entries(hF)) {
      const FF = OF(LF),
        jF = DF.H[TF];
      jF && YF.set(jF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let XF = !1;
    const QF = new Set;

    function mF(FF) {
      if (FF !== XF) {
        XF = FF;
        for (const FF of QF) FF()
      }
    }

    function IF(FF) {
      var jF;
      return "string" === typeof FF && XF && null !== (jF = YF.get(FF.toLowerCase())) && void 0 !== jF ? jF : null
    }

    function MF(FF) {
      return QF.add(FF), () => {
        QF.delete(FF)
      }
    }
  },
  38399: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => vF,
      B: () => CF,
      F: () => qF,
      H: () => sF,
      K: () => ZF,
      L: () => yF,
      N: () => RF,
      c: () => oF,
      f: () => iF,
      j: () => WF,
      l: () => lF,
      o: () => JF,
      s: () => gF,
      w: () => DF
    });
    var HF = pF(2197);
    const oF = [{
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

    function vF(FF) {
      return (0, HF.x)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function WF(FF, jF) {
      const {
        numLines: pF,
        charsPerLine: HF
      } = oF[jF];
      return hF(FF, pF, HF, !1)
    }
    const tF = 7 / 8,
      KF = .25,
      zF = 8;

    function CF(FF, jF) {
      return {
        width: Math.min(FF, zF) - 2 * KF,
        height: Math.min(jF, zF) - 2 * KF
      }
    }

    function qF(FF, jF, pF) {
      const HF = CF(FF, jF),
        {
          numLines: vF,
          charsPerLine: WF
        } = oF[pF];
      return {
        numLines: Math.max(1, Math.floor(vF / tF * HF.height)),
        charsPerLine: Math.max(1, Math.floor(WF * HF.width))
      }
    }

    function gF(FF, jF, pF, HF) {
      const {
        numLines: oF,
        charsPerLine: vF
      } = qF(pF, HF, jF);
      return hF(FF, oF, vF, !1)
    }
    const iF = 32e3;

    function lF(FF) {
      return FF.slice(0, iF)
    }
    const sF = 512e3,
      ZF = 64,
      yF = sF;

    function JF(FF, jF) {
      const pF = Math.max(0, yF - jF),
        HF = Math.min(sF, pF);
      return FF.slice(0, HF)
    }
    const RF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      LW: {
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

    function DF(FF, jF) {
      const {
        numLines: pF,
        charsPerLine: HF
      } = RF[jF];
      return hF(FF, pF, HF, !1)
    }

    function hF(FF, jF, pF, HF, oF) {
      (oF || HF) && (FF = FF.slice(0, null !== oF && void 0 !== oF ? oF : jF * pF));
      const vF = FF.split("\n");
      if (vF.length > jF && vF.splice(jF, vF.length - jF), !HF)
        for (let WF = 0; WF < vF.length; WF++) {
          const FF = vF[WF];
          FF.length > pF && (vF[WF] = FF.substring(0, pF), vF.length < jF && vF.splice(WF + 1, 0, FF.substring(pF)))
        }
      return vF.join("\n")
    }
  },
  39138: (FF, jF, pF) => {
    function HF(FF, jF) {
      var pF, HF, oF, vF, WF, tF, KF, zF;
      return FF.name === jF.name && ((null === (pF = FF.attributes) || void 0 === pF || null === (HF = pF.customAttributes) || void 0 === HF ? void 0 : HF.stackKey) === (null === (oF = jF.attributes) || void 0 === oF || null === (vF = oF.customAttributes) || void 0 === vF ? void 0 : vF.stackKey) && (!0 !== (null === (WF = FF.attributes) || void 0 === WF || null === (tF = WF.customAttributes) || void 0 === tF ? void 0 : tF.unstackable) && !0 !== (null === (KF = jF.attributes) || void 0 === KF || null === (zF = KF.customAttributes) || void 0 === zF ? void 0 : zF.unstackable)))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  10911: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => vF
    });
    var HF = pF(10849);
    const oF = "Air",
      vF = Object.freeze(new HF.c(oF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39274: (FF, jF, pF) => {
    function HF(FF) {
      return FF.includes("Leaf Bed")
    }

    function oF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !HF(FF)
    }

    function vF(FF) {
      return FF.includes(" Strongbed")
    }

    function WF(FF) {
      return HF(FF) || oF(FF) || vF(FF)
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      i: () => vF,
      l: () => oF
    })
  },
  39268: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39274),
      oF = pF(10797);
    const vF = [],
      WF = [],
      tF = [],
      KF = [];
    for (const CF of Object.keys(oF.n))(0, HF.f)(CF) ? vF.push(CF) : (0, HF.l)(CF) && WF.push(CF), (0, HF.i)(CF) && tF.push(CF), (CF.includes(" Bed Head") || CF.includes(" Strongbed Head")) && KF.push(CF);
    const zF = {
      leafBeds: vF,
      woolBeds: WF,
      strongBeds: tF,
      beds: [...vF, ...WF, ...tF],
      bedHeads: KF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7759: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => oF,
      h: () => KF,
      j: () => vF,
      l: () => zF,
      o: () => HF,
      s: () => tF
    });
    let HF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      oF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      vF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      WF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      tF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      KF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    HF.DEFAULT, HF.BOAT, oF.SPEED, HF.GLIDER, vF.DIAMOND, HF.BALLOON, WF.BLACK, HF.SLEEPING, tF.ROTATION_4, HF.RIDING_MOB, HF.CAR, KF.MOONSTONE_MINING_DRILL, HF.HOVERCRAFT;
    let zF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  },
  35998: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);