export const id = 84;
export const ids = [84, 197];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  40520: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP,
      d: () => hP
    });
    RP(37055);
    var AP = RP(71),
      fP = RP(1781),
      sP = RP(2404),
      SP = RP(2460),
      GP = RP(16),
      lP = RP(3867),
      wP = RP(40528),
      IP = RP(40535),
      gP = RP(37037),
      jP = RP(37049),
      vP = RP(37067),
      yP = RP(37059);
    var zP = RP(1536);
    const pP = (0, AP.memo)((function() {
      var PP;
      const {
        isTouchScreen: JP,
        clientEscMenuOptions: RP,
        scriptedCameraFacing: sP,
        crosshairShownOverride: pP,
        crosshairGameView: LP
      } = (0, GP.q)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), HP = (0, lP.j)("gunshotOrigin"), ZP = (0, AP.useRef)(null), nP = (0, AP.useRef)(!1), [DP, TP] = (0, AP.useState)(xP);
      (0, fP.h)("cameraZoomSet", TP), (0, AP.useEffect)((() => {
        TP(xP())
      }), []);
      const aP = (0, SP.l)("heldItemAim"),
        YP = (0, vP.m)(),
        iP = (0, lP.j)("_spectatorHud"),
        mP = null !== (PP = null === iP || void 0 === iP ? void 0 : iP.watchingId) && void 0 !== PP ? PP : null,
        OP = !0 === (null === iP || void 0 === iP ? void 0 : iP.close),
        rP = null === iP || void 0 === iP ? void 0 : iP.viewedCrosshair,
        XP = null === iP || void 0 === iP ? void 0 : iP.holdsGun,
        oP = (0, AP.useMemo)((() => function(PP, JP) {
          if (null === PP || void 0 === PP || null === PP.watchingId || !PP.close) return null;
          const RP = void 0 === PP.viewedCrosshair ? null : (0, yP.g)(PP.viewedCrosshair);
          return {
            settings: null !== RP && void 0 !== RP ? RP : JP,
            gun: !0 === PP.holdsGun
          }
        }({
          watchingId: mP,
          close: OP,
          viewedCrosshair: rP,
          holdsGun: XP
        }, YP)), [mP, OP, rP, XP, YP]),
        NP = null === oP ? aP.gun : oP.gun,
        cP = null === oP ? YP : oP.settings,
        FP = (0, AP.useRef)(cP);
      FP.current = cP;
      const kP = (0, AP.useRef)(!0);
      kP.current = null === oP;
      const [qP, eP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => (0, IP.g)("crosshairAccuracy", hP)), []), (0, fP.h)("mouseState", (PP => {
        let {
          isDown: JP
        } = PP;
        const RP = JP && kP.current;
        nP.current = RP, ZP.current && (ZP.current.style.transform = (0, jP.i)(RP, FP.current.growOnClick)), "shapes" === FP.current.style && eP(RP)
      }));
      const dP = (0, gP.g)(JP, RP.touchActionButtons),
        KP = (0, wP.c)(LP, pP);
      if (null !== oP) {
        if (!1 === KP) return null
      } else {
        if (!(null !== KP && void 0 !== KP ? KP : (0, wP.h)(aP, DP > 1, dP, HP))) return null;
        if ("movement" === sP || "cursor" === sP) return null
      }
      return (0, zP.jsxs)(zP.Fragment, {
        children: [NP && (0, zP.jsx)(WP, {
          custom: cP.forGuns && "shapes" === cP.style ? cP : null,
          touch: JP,
          watched: null !== oP
        }), !NP && (0, zP.jsx)(jP.e, {
          settings: cP,
          touch: JP,
          pressRef: ZP,
          pressed: "shapes" === cP.style ? qP : nP.current
        })]
      })
    }));

    function xP() {
      return sP.gameBridge.lookup("cameraZoom", null)
    }
    const LP = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      HP = {
        current: null
      },
      ZP = {
        current: null
      };
    let nP = 0,
      DP = 0,
      TP = !1;

    function hP(PP) {
      DP = PP, LP[0].current || HP.current || ZP.current ? iP(aP()) : nP = PP
    }

    function aP() {
      return TP ? 0 : DP
    }

    function YP(PP) {
      return ((0, wP.d)(PP) - (0, wP.d)(0)) * window.innerHeight / 100
    }

    function iP(PP) {
      var JP;
      if (null === (JP = ZP.current) || void 0 === JP || JP.call(ZP, YP(PP)), LP[0].current) {
        const JP = `${(0,wP.d)(PP)}vh`;
        LP[0].current.style.transform = `translateX(calc(0px - ${JP}))`, LP[1].current.style.transform = `translateX(calc(0px + ${JP}))`, LP[2].current.style.transform = `translateY(calc(0px - ${JP}))`, LP[3].current.style.transform = `translateY(calc(0px + ${JP}))`
      }
      HP.current && (HP.current.style.filter = `blur(${Math.round(PP/10)}px)`)
    }

    function WP(PP) {
      let {
        custom: JP,
        touch: RP,
        watched: sP
      } = PP;
      const SP = (0, fP.l)("aimingOverlay", "none"),
        GP = "1.2vh",
        lP = "0.3vh";
      (0, AP.useEffect)((() => {
        nP && !TP && iP(nP)
      }), []);
      const wP = (0, AP.useRef)(null !== JP),
        IP = (0, AP.useRef)(!1);
      return (0, AP.useLayoutEffect)((() => {
        var PP;
        (TP = sP, JP) ? null === (PP = ZP.current) || void 0 === PP || PP.call(ZP, YP(aP())): (wP.current || sP || IP.current) && iP(aP());
        wP.current = null !== JP, IP.current = sP
      }), [JP, sP]), (0, AP.useLayoutEffect)((() => () => {
        TP = !1
      }), []), (0, zP.jsxs)(zP.Fragment, {
        children: ["sniper" === SP && (0, zP.jsxs)("div", {
          ref: HP,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, zP.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, zP.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, zP.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, zP.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, zP.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === SP ? 0 : 1
          },
          children: [JP && (0, zP.jsx)(jP.e, {
            settings: JP,
            touch: RP,
            spreadRef: ZP
          }), !JP && (0, zP.jsxs)(zP.Fragment, {
            children: [(0, zP.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: GP,
                height: lP,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: LP[0]
            }), (0, zP.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: GP,
                height: lP,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: LP[1]
            }), (0, zP.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: lP,
                height: GP,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: LP[2]
            }), (0, zP.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: lP,
                height: GP,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: LP[3]
            })]
          })]
        })]
      })
    }
  },
  37049: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      i: () => yP
    });
    RP(37055);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(37042);

    function GP(PP, JP) {
      return Math.max(1, Math.round(PP * JP))
    }

    function lP(PP, JP) {
      const RP = JP * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        AP = function(PP, JP) {
          if (PP.lines) return GP(PP.lineThickness, JP) % 2;
          if (PP.dot) return GP(PP.dotSize, JP) % 2;
          return wP(PP, JP) % 2
        }(PP, JP),
        fP = IP(PP.lineThickness * RP, AP),
        sP = GP(PP.lineLength, RP),
        SP = Math.round(PP.gap * RP),
        lP = PP.outline > 0 ? GP(PP.outline, RP) : 0,
        jP = [];
      if (PP.lines && (jP.push({
          x: fP + SP,
          y: 0,
          w: sP,
          h: fP,
          arm: "right"
        }), jP.push({
          x: -SP - sP,
          y: 0,
          w: sP,
          h: fP,
          arm: "left"
        }), jP.push({
          x: 0,
          y: fP + SP,
          w: fP,
          h: sP,
          arm: "down"
        }), PP.tStyle || jP.push({
          x: 0,
          y: -SP - sP,
          w: fP,
          h: sP,
          arm: "up"
        }), 0 === SP && jP.push({
          x: 0,
          y: 0,
          w: fP,
          h: fP
        })), PP.dot) {
        const JP = IP(PP.dotSize * RP, AP),
          sP = PP.lines && 0 === SP && PP.dotSize > PP.lineThickness ? Math.max(JP, fP + 2) : JP,
          GP = (fP - sP) / 2;
        jP.push({
          x: GP,
          y: GP,
          w: sP,
          h: sP
        })
      }
      const vP = jP.map((PP => ({
        ...PP,
        x: PP.x - lP,
        y: PP.y - lP,
        w: PP.w + 2 * lP,
        h: PP.h + 2 * lP
      })));
      let yP = null,
        zP = null;
      if (PP.circle) {
        const JP = GP(PP.circleThickness, RP),
          sP = function(PP, JP) {
            return PP + (PP % 2 === JP ? 0 : 1)
          }(wP(PP, RP), AP),
          SP = (fP - sP) / 2;
        yP = gP(SP, sP, JP), lP > 0 && (zP = gP(SP - lP, sP + 2 * lP, JP + 2 * lP))
      }
      return {
        cell: fP,
        fills: jP,
        outlines: lP > 0 ? vP : [],
        ring: yP,
        ringOutline: zP
      }
    }

    function wP(PP, JP) {
      return Math.round(PP.circleRadius * JP * 2 + GP(PP.circleThickness, JP))
    }

    function IP(PP, JP) {
      return Math.max(2 - JP, 2 * Math.round((PP - JP) / 2) + JP)
    }

    function gP(PP, JP, RP) {
      const AP = 2 * RP >= JP - 1;
      return {
        x: PP,
        y: PP,
        size: JP,
        border: Math.min(RP, Math.floor(JP / 2)),
        filled: AP
      }
    }
    var jP = RP(1536);
    const vP = 1.4;

    function yP(PP, JP) {
      return PP && JP ? `scale(${vP})` : "scale(1)"
    }

    function zP(PP) {
      return "classic" === PP.settings.style ? (0, jP.jsx)(LP, {
        ...PP
      }) : (0, jP.jsx)(aP, {
        ...PP
      })
    }
    const pP = .125;

    function xP(PP, JP) {
      const RP = {};
      if (PP.color !== SP.g.color && (RP.color = (0, SP.j)(PP.color)), PP.opacity !== SP.g.opacity && (RP.opacity = PP.opacity / 100), PP.outline !== SP.g.outline || PP.outlineColor !== SP.g.outlineColor) {
        const JP = PP.outline,
          AP = (0, SP.j)(PP.outlineColor);
        RP.textShadow = JP > 0 ? `-${JP}px 0 ${AP}, 0 ${JP}px ${AP}, ${JP}px 0 ${AP}, 0 -${JP}px ${AP}` : "none"
      }
      if (PP.size !== SP.g.size) {
        const AP = PP.size / 100;
        RP.fontSize = JP ? `calc(max(1.3rem, 18px) * ${AP})` : `calc(1.3rem * ${AP})`, RP.marginTop = `-${pP}em`, RP.transformOrigin = `50% calc(50% + ${pP}em)`
      }
      return RP
    }

    function LP(PP) {
      let {
        settings: JP,
        touch: RP,
        inPreview: AP,
        inEditor: sP,
        pressed: SP = !1,
        pressRef: GP
      } = PP;
      return (0, jP.jsx)("div", {
        className: fP()("Crosshair", {
          Touch: RP,
          CrosshairInPreview: AP,
          CrosshairInEditor: sP || AP
        }),
        ref: GP,
        style: {
          transform: yP(SP, JP.growOnClick),
          ...xP(JP, RP)
        },
        children: "+"
      })
    }

    function HP(PP, JP) {
      return PP / JP + "px"
    }

    function ZP(PP, JP, RP, AP) {
      return {
        ...TP(PP, JP, RP),
        width: HP(PP.w, RP),
        height: HP(PP.h, RP),
        background: AP
      }
    }

    function nP(PP, JP, RP) {
      return {
        left: HP(PP.x, JP),
        top: HP(PP.y, JP),
        width: HP(PP.size, JP),
        height: HP(PP.size, JP),
        borderWidth: HP(PP.border, JP),
        borderColor: RP,
        background: PP.filled ? RP : void 0
      }
    }
    const DP = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function TP(PP, JP, RP) {
      const [AP, fP] = PP.arm ? DP[PP.arm] : [0, 0], sP = Math.round(JP * RP);
      return {
        left: HP(PP.x + AP * sP, RP),
        top: HP(PP.y + fP * sP, RP)
      }
    }

    function hP(PP) {
      return PP.arm ? {
        "data-arm": PP.arm,
        "data-x": PP.x,
        "data-y": PP.y
      } : {}
    }

    function aP(PP) {
      let {
        settings: JP,
        inPreview: RP,
        inEditor: AP,
        pressed: GP = !1,
        spread: wP,
        spreadRef: IP
      } = PP;
      const gP = (0, sP.useRef)(null),
        {
          box: yP,
          dpr: zP
        } = function(PP) {
          const [JP, RP] = (0, sP.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, sP.useLayoutEffect)((() => {
            const JP = PP.current;
            if (!JP) return;
            const AP = () => {
              const PP = JP.getBoundingClientRect(),
                AP = window.devicePixelRatio || 1;
              RP((JP => JP.dpr === AP && JP.box.left === PP.left && JP.box.top === PP.top && JP.box.width === PP.width && JP.box.height === PP.height ? JP : {
                box: {
                  left: PP.left,
                  top: PP.top,
                  width: PP.width,
                  height: PP.height
                },
                dpr: AP
              }))
            };
            AP();
            const fP = new ResizeObserver(AP);
            return fP.observe(JP), window.addEventListener("resize", AP), window.addEventListener("scroll", AP, !0), () => {
              fP.disconnect(), window.removeEventListener("resize", AP), window.removeEventListener("scroll", AP, !0)
            }
          }), [PP]), JP
        }(gP),
        pP = (0, sP.useRef)(zP);
      pP.current = zP;
      const xP = lP(JP, zP, GP && JP.growOnClick ? vP : 1),
        LP = function(PP, JP, RP) {
          const AP = Math.round((PP.left + PP.width / 2) * RP - JP / 2),
            fP = Math.round((PP.top + PP.height / 2) * RP - JP / 2);
          return {
            x: AP / RP - PP.left,
            y: fP / RP - PP.top
          }
        }(yP, xP.cell, zP),
        HP = (0, SP.j)(JP.color),
        DP = (0, SP.j)(JP.outlineColor),
        aP = (0, sP.useRef)(0);
      (0, sP.useLayoutEffect)((() => {
        if (IP) return IP.current = PP => {
          var JP;
          aP.current = PP, null === (JP = gP.current) || void 0 === JP || JP.querySelectorAll("[data-arm]").forEach((JP => {
            Object.assign(JP.style, TP(function(PP) {
              return {
                x: Number(PP.dataset.x),
                y: Number(PP.dataset.y),
                arm: PP.dataset.arm
              }
            }(JP), PP, pP.current))
          }))
        }, () => {
          IP.current = null
        }
      }), [IP]);
      const YP = null !== wP && void 0 !== wP ? wP : aP.current;
      return (0, jP.jsx)("div", {
        ref: gP,
        className: fP()("CrosshairShapes", {
          CrosshairInPreview: RP,
          CrosshairInEditor: AP || RP,
          CrosshairSpreads: void 0 !== IP
        }),
        children: (0, jP.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: LP.x,
            top: LP.y,
            opacity: JP.opacity / 100
          },
          children: (0, jP.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [xP.ringOutline && (0, jP.jsx)("div", {
              className: "CrosshairRing",
              style: nP(xP.ringOutline, zP, DP)
            }), xP.outlines.map(((PP, JP) => (0, jP.jsx)("div", {
              className: "CrosshairPart",
              ...hP(PP),
              style: ZP(PP, YP, zP, DP)
            }, `o${JP}`))), xP.ring && (0, jP.jsx)("div", {
              className: "CrosshairRing",
              style: nP(xP.ring, zP, HP)
            }), xP.fills.map(((PP, JP) => (0, jP.jsx)("div", {
              className: "CrosshairPart",
              ...hP(PP),
              style: ZP(PP, YP, zP, HP)
            }, `f${JP}`)))]
          })
        })
      })
    }
  },
  37059: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => pP,
      k: () => zP
    });
    var AP = RP(37042);
    const fP = "XH1-",
      sP = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      SP = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      GP = ["color", "outlineColor"],
      lP = 1 + 3 * GP.length + SP.length + 1,
      wP = Math.ceil(8 * lP / Math.log2(62)),
      IP = fP.length + wP;

    function gP(PP) {
      let JP = 90;
      for (const RP of PP) JP = 31 * JP + RP & 255;
      return JP
    }
    const jP = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      vP = BigInt(jP.length);

    function yP(PP, JP) {
      let RP = 0n;
      for (const fP of PP) {
        const PP = jP.indexOf(fP);
        if (PP < 0) return null;
        RP = RP * vP + BigInt(PP)
      }
      if (RP >> BigInt(8 * JP) !== 0n) return null;
      const AP = [];
      for (let fP = 0; fP < JP; fP++) AP.unshift(Number(0xffn & RP)), RP >>= 8n;
      return AP
    }

    function zP(PP) {
      let JP = "shapes" === PP.style ? 1 : 0;
      sP.forEach(((RP, AP) => {
        PP[RP] && (JP |= 1 << AP + 1)
      }));
      const RP = [JP];
      for (const fP of GP) {
        const JP = (0, AP.h)(fP, PP[fP]);
        RP.push(JP >> 16 & 255, JP >> 8 & 255, 255 & JP)
      }
      for (const fP of SP) {
        const {
          min: JP,
          step: sP
        } = AP.c[fP];
        RP.push(Math.round(((0, AP.h)(fP, PP[fP]) - JP) / sP))
      }
      return RP.push(gP(RP)), fP + function(PP, JP) {
        let RP = 0n;
        for (const fP of PP) RP = RP << 8n | BigInt(fP);
        let AP = "";
        for (let fP = 0; fP < JP; fP++) AP = jP[Number(RP % vP)] + AP, RP /= vP;
        return AP
      }(RP, wP)
    }

    function pP(PP) {
      for (const JP of PP.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${wP}})`, "gi"))) {
        const PP = xP(yP(JP[1], lP));
        if (PP) return PP
      }
      return null
    }

    function xP(PP) {
      if (!PP || PP.length !== lP || gP(PP.slice(0, -1)) !== PP[PP.length - 1]) return null;
      const JP = PP[0],
        RP = {
          ...AP.g,
          style: 1 & JP ? "shapes" : "classic"
        };
      sP.forEach(((PP, AP) => {
        RP[PP] = 0 !== (JP & 1 << AP + 1)
      }));
      let fP = 1;
      for (const AP of GP) RP[AP] = PP[fP] << 16 | PP[fP + 1] << 8 | PP[fP + 2], fP += 3;
      for (const sP of SP) {
        const {
          min: JP,
          step: SP
        } = AP.c[sP];
        RP[sP] = (0, AP.h)(sP, JP + PP[fP] * SP), fP++
      }
      return RP
    }
  },
  37042: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      g: () => fP,
      h: () => sP,
      j: () => wP,
      m: () => lP,
      q: () => IP,
      r: () => GP,
      s: () => SP
    });
    const AP = {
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
      fP = Object.freeze({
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

    function sP(PP, JP) {
      var RP;
      const {
        min: sP,
        max: SP,
        step: GP
      } = AP[PP];
      if (!Number.isFinite(JP)) return fP[PP];
      const lP = (null !== (RP = String(GP).split(".")[1]) && void 0 !== RP ? RP : "").length,
        wP = Number((Math.round(JP / GP) * GP).toFixed(lP));
      return Math.min(SP, Math.max(sP, wP))
    }

    function SP(PP, JP, RP) {
      const AP = "number" === typeof RP ? sP(JP, RP) : RP;
      return {
        ...PP,
        [JP]: AP
      }
    }

    function GP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(fP).every((AP => RP.includes(AP) || PP[AP] === JP[AP]))
    }

    function lP(PP) {
      return GP(PP, fP)
    }

    function wP(PP) {
      return `#${PP.toString(16).padStart(6,"0")}`
    }

    function IP(PP) {
      const JP = /^#?([0-9a-f]{6})$/i.exec(PP.trim());
      return JP ? parseInt(JP[1], 16) : null
    }
  },
  37067: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      h: () => gP,
      j: () => jP,
      m: () => vP
    });
    var AP = RP(71),
      fP = RP(36),
      sP = RP(37059),
      SP = RP(37042);
    const GP = "crosshairCode";
    let lP = null;
    const wP = new Set;

    function IP() {
      if (null === lP) {
        var PP;
        const JP = fP.h.getItem(GP);
        lP = null !== (PP = "string" === typeof JP ? (0, sP.g)(JP) : null) && void 0 !== PP ? PP : SP.g
      }
      return lP
    }

    function gP(PP) {
      lP = PP, (0, SP.m)(PP) ? fP.h.removeItem(GP) : fP.h.setItem(GP, (0, sP.k)(PP));
      for (const JP of wP) JP()
    }

    function jP(PP) {
      return wP.add(PP), () => {
        wP.delete(PP)
      }
    }

    function vP() {
      const [PP, JP] = (0, AP.useState)(IP);
      return (0, AP.useEffect)((() => {
        const PP = () => {
          JP(IP())
        };
        return PP(), jP(PP)
      }), []), PP
    }
  },
  11328: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => GP
    });
    var AP = RP(886),
      fP = RP(2052);
    class sP {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(PP) || this.marks.set(PP, JP)
      }
      markAnswer(PP, JP) {
        this.mark("ahead" === PP ? "phase_ahead_answered" : "phase_own_answered", JP.at);
        const RP = "ahead" === PP ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JP.askedAt || this.asks.has(RP) || this.asks.set(RP, {
          sentAtMs: JP.askedAt,
          readAtMs: JP.at
        })
      }
      arrivals() {
        return AP.O.flatMap((PP => {
          const JP = this.asks.get(PP),
            RP = void 0 === JP ? void 0 : (0, fP.c)(JP.sentAtMs, JP.readAtMs);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
      marked() {
        return AP.O.flatMap((PP => {
          var JP;
          const RP = null !== (JP = this.marks.get(PP)) && void 0 !== JP ? JP : SP.marks.get(PP);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
    }
    const SP = new sP;

    function GP(PP) {
      SP.mark(PP)
    }
  },
  40528: (PP, JP, RP) => {
    function AP(PP, JP, RP, AP) {
      return !(RP && !PP.aimable) && (!JP || PP.gun && "head" !== AP)
    }

    function fP(PP) {
      return Math.max(.1 * PP, 1)
    }

    function sP(PP, JP) {
      return !PP && JP
    }
    RP.d(JP, {
      c: () => sP,
      d: () => fP,
      h: () => AP
    })
  },
  40535: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => SP
    });
    let AP = null;
    const fP = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      sP = {
        crosshairAccuracy: PP => {
          const JP = fP.crosshairAccuracy.at(-1);
          JP ? JP.hook(PP) : AP = PP
        },
        turnDamageIndicators: PP => {
          var JP;
          null === (JP = fP.turnDamageIndicators.at(-1)) || void 0 === JP || JP.hook(PP)
        },
        turnSoundCues: PP => {
          var JP;
          null === (JP = fP.turnSoundCues.at(-1)) || void 0 === JP || JP.hook(PP)
        }
      };

    function SP(PP, JP) {
      const RP = {
          hook: JP
        },
        SP = fP[PP];
      if (SP.push(RP), "crosshairAccuracy" === PP && null !== AP) {
        const PP = AP;
        AP = null, sP.crosshairAccuracy(PP)
      }
      return () => {
        const PP = SP.indexOf(RP); - 1 !== PP && SP.splice(PP, 1)
      }
    }

    function GP() {
      return sP
    }
  },
  37037: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => fP
    });
    var AP = RP(16);

    function fP(PP, JP) {
      return PP && !JP
    }

    function sP() {
      return fP(AP.e.get("isTouchScreen"), AP.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  36899: (PP, JP, RP) => {
    function AP(PP, JP) {
      return 0 === PP.length ? 0 : PP[Math.min(PP.length - 1, Math.floor(JP * PP.length))]
    }

    function fP(PP) {
      return PP.toFixed(1)
    }
    RP.d(JP, {
      c: () => fP,
      e: () => AP
    })
  },
  40022: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => wP,
      e: () => SP,
      i: () => GP
    });
    var AP = RP(766),
      fP = RP(3016);

    function sP(PP) {
      return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
    }

    function SP(PP, JP) {
      const RP = sP(JP);
      return String(RP) === String(PP.gM) ? PP.gM : RP
    }

    function GP(PP) {
      return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
    }
    const lP = "gravity";

    function wP() {
      return (0, fP.h)().physics[lP][1]
    }
  },
  40144: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      InGameUi: () => YP.d,
      LobbyLeaderboard: () => rP.b,
      loadCharacterCustomisationUI: () => XP,
      loadCharacterPreview: () => oP,
      loadGameAheadOfCode: () => OP,
      matchmakeAndPlay: () => kP,
      matchmakeForAhead: () => lP.e,
      setUpGame: () => NP
    });
    var AP = RP(1481),
      fP = RP(756),
      sP = RP(16),
      SP = RP(40146),
      GP = RP(40164),
      lP = RP(40167),
      wP = RP(2437),
      IP = RP(40194);

    function gP() {
      return !1 !== wP.b.get("canCustomiseChar")
    }
    let jP = !1;
    var vP = RP(1637),
      yP = RP(6362),
      zP = RP(1486),
      pP = RP(924),
      xP = RP(5724),
      LP = RP(6356),
      HP = RP(40155),
      ZP = RP(11324);

    function nP() {
      return {
        joinStarted: LP.e,
        language: zP.g.get().getCurrentLanguageCode()
      }
    }

    function DP() {
      return new Promise((PP => {
        (0, yP.s)(PP)
      }))
    }

    function TP() {
      (0, LP.e)() || (0, ZP.loadWasmPlayAhead)().catch((PP => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", PP)
      }))
    }
    var hP = RP(5610),
      aP = RP(1268);
    var YP = RP(40207),
      iP = RP(997),
      WP = RP(1600);
    let mP = null;

    function OP(PP, JP) {
      (mP ??= (0, WP.m)(iP.m).then((PP => !0 === PP), (() => !1)), mP).then((async RP => {
        if (!RP || !JP()) return;
        const AP = await (0, ZP.loadWasmPlay)();
        JP() && AP.loadGameAheadOfCode(PP, JP)
      })).catch((() => {}))
    }
    var rP = RP(40877);

    function XP() {
      return RP.e(258).then((() => RP(57163)))
    }

    function oP() {
      return RP.e(654).then((() => RP(57170)))
    }
    async function NP() {
      return await async function() {
        if ((0, yP.g)()) {
          if ((0, HP.e)()) try {
            await (0, yP.r)("wasm loads ahead");
            const PP = await (0, ZP.importClientLoad)();
            await Promise.race([PP.startLoadAheadOfJoin(nP()), DP()]), await (0, yP.r)("wasm previews");
            const {
              pagePreviews: JP
            } = await Promise.all([RP.e(181), RP.e(101), RP.e(246), RP.e(274), RP.e(105), RP.e(270), RP.e(165), RP.e(104), RP.e(166), RP.e(245), RP.e(55), RP.e(308), RP.e(81)]).then((() => RP(57179)));
            JP().prefetch((0, yP.g)() ? yP.r : void 0)
          } catch (PP) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", PP)
          }
          await DP()
        }
      }(), (0, ZP.loadWasmPreviews)()
    }
    jP || (jP = !0, document.addEventListener("keydown", (PP => {
      (0, IP.c)(PP, gP)
    }))), (0, HP.e)() && (0, xP.i)((() => {
      (0, LP.e)() || (0, ZP.importClientLoad)().then((async PP => {
        if ((0, LP.e)()) return;
        const JP = PP.startLoadAheadOfJoin(nP());
        (0, pP.d)((() => {
          (0, LP.e)() || PP.probeWebgl2AheadOfJoin()
        })), await JP, (0, pP.d)(TP)
      }), (PP => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", PP)
      }))
    }));
    const cP = sP.e.get("router");
    null === cP ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function PP(JP) {
      if ((0, aP.g)(JP.state.location.pathname)) return void(0, ZP.loadWasmPlay)().catch((() => {}));
      const RP = JP.subscribe((AP => {
        (0, aP.g)(AP.location.pathname) && (RP(), (0, hP.g)().then((() => {
          PP(JP)
        })))
      }))
    }(cP), (0, GP.c)(), (0, SP.e)();
    const FP = (0, lP.d)((async function(PP, JP) {
      let {
        place: RP,
        userContext: sP,
        direct: SP,
        matchedAt: GP,
        rematch: lP
      } = PP;
      const wP = SP ? 1 / 0 : GP;
      let IP;
      try {
        IP = await (0, ZP.loadWasmPlay)()
      } catch (gP) {
        return console.error("The wasm client did not load:", gP), (0, vP.r)({
          websocketUrl: null
        }), AP.e.errorWithCode(String(gP), fP.p.CONNECT_TO_GAME_SERVER, {
          error: gP,
          severity: JP.aborted ? "low" : "medium",
          NR: JP.aborted
        })
      }
      return IP.playWasmGame({
        userContext: sP,
        place: RP,
        matchedAt: wP,
        rematch: lP
      }, JP)
    }));

    function kP() {
      return (0, ZP.loadWasmPlay)().catch((() => {})), FP(...arguments)
    }
  },
  11324: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      importClientLoad: () => gP,
      loadWasmPlay: () => yP,
      loadWasmPlayAhead: () => zP,
      loadWasmPreviews: () => pP
    });
    var AP = RP(5319),
      fP = RP(2897),
      sP = RP(2772),
      SP = RP(6326),
      GP = RP(4639),
      lP = RP(6356),
      wP = RP(11328);
    let IP = null;

    function gP() {
      return Promise.all([RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(275), RP.e(80)]).then((() => RP(45198)))
    }

    function jP() {
      return Promise.all([RP.e(97), RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(245), RP.e(194), RP.e(308), RP.e(119), RP.e(275), RP.e(259), RP.e(344), RP.e(85)]).then((() => RP(45233)))
    }

    function vP() {
      Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).catch((() => {}))
    }

    function yP() {
      return SP.b.cancelDownloadForJoin(), (0, GP.b)(), (0, fP.f)(), (0, lP.f)(), (0, sP.i)(), vP(), gP().then((PP => {
        let {
          startJoinLoad: JP
        } = PP;
        JP()
      }), (() => {})), IP ??= jP().then((PP => ((0, wP.d)("phase_chunk"), PP.startWasmPlay(), (0, wP.d)("phase_start"), PP.followPageUiPack((PP => {
        AP.c.showGamePack(PP)
      })), PP)), (PP => {
        throw IP = null, PP
      })), IP
    }

    function zP() {
      return vP(), RP.e(140).then((() => RP(45425))).catch((() => {})), jP().then((() => {
        (0, wP.d)("phase_chunk")
      }))
    }

    function pP() {
      return jP().then((PP => {
        PP.startWasmPreviews(), PP.prefetchWasmPreviews()
      }))
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  40175: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      i: () => IP,
      m: () => vP,
      o: () => gP
    });
    var AP = RP(457),
      fP = RP(1066),
      sP = RP(1075),
      SP = RP(36);
    const GP = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      lP = "playSessionGameNameWithVariation",
      wP = "wasMatchmakePlayer";

    function IP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      (0, sP.h)(PP, GP)
    }

    function gP() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).setItem(wP, !0)
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      return (0, sP.e)(PP, GP)
    }

    function vP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
      const RP = (0, sP.e)(JP, GP),
        IP = function(PP) {
          const JP = PP.getItem(lP);
          return "string" !== typeof JP ? null : JP
        }(JP),
        gP = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
        }(JP);
      let jP;
      return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
          const fP = (0, AP.ec)(PP),
            sP = (0, AP.ec)(JP),
            SP = (0, AP.ac)(PP),
            GP = (0, AP.ac)(JP);
          return !(fP !== sP || !RP) || fP === sP && SP === GP
        }(IP, PP, gP) ? RP : (0, fP.d)(), (0, sP.k)(JP, GP, jP), JP.setItem(lP, PP),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).removeItem(wP)
        }(JP), jP
    }
  },
  40169: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => TP,
      g: () => hP
    });
    var AP = RP(779),
      fP = RP(151),
      sP = RP(1035),
      SP = RP(770),
      GP = RP(3565),
      lP = RP(457),
      wP = RP(784),
      IP = RP(1054),
      gP = RP(1102),
      jP = RP(6157),
      vP = RP(115),
      yP = RP(832),
      zP = RP(2160),
      pP = RP(805),
      xP = RP(40175),
      LP = RP(36),
      HP = RP(1070),
      ZP = RP(1040),
      nP = RP(39691),
      DP = RP(1637);

    function TP() {
      var PP, JP;
      return [...null !== (PP = navigator.languages) && void 0 !== PP ? PP : [null !== (JP = navigator.language) && void 0 !== JP ? JP : "none"], "en-Gb"]
    }

    function hP(PP, JP, RP, hP, aP) {
      const YP = (0, AP.o)(JP) ? (0, AP.u)(JP) : null,
        iP = PP.isLoggedIn() && void 0 !== (0, fP.b)(sP.q, yP.siteUsed) ? (0, ZP.i)() : null,
        {
          review: WP
        } = (0, DP.c)(),
        mP = {
          cookies: (0, zP.getAllCookiesForGameNameWithVariation)(JP),
          isMobile: (0, vP.isMobile)(),
          isUsingCustomGameTexturePack: null !== YP && aP(YP),
          generalCookies: {
            joinDiscord: !!LP.h.getItem("DiscordPressed"),
            newGo: jP.d,
            ...PP.getMetricsCookies(),
            trafficCode: hP,
            compliance: vP.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vP.getBrowserName)(),
            version: (0, vP.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vP.getPlatformType)(),
            deviceType: (0, pP.b)()
          },
          isLoggedIn: PP.isLoggedIn(),
          lobbyName: RP,
          languages: TP(),
          version: SP.c,
          siteUsed: yP.siteUsed,
          subsiteUsed: yP.subsiteUsed,
          playSessionId: (0, xP.m)(JP),
          visitSessionId: (0, HP.getVisitSessionId)(),
          clientReason: IP.v.reason,
          budgetBasis: (0, nP.h)(),
          utcOffsetMinutes: (0, GP.i)(),
          ...null !== gP.l && {
            diagClaim: gP.l.claimId
          },
          ...null !== iP && {
            webGpuLoss: iP
          },
          ...null !== WP && {
            review: WP
          }
        };
      return null !== YP && (0, lP.ed)(YP) ? (mP.lobbyName = (0, AP.l)(YP, (0, AP.s)(JP), RP), {
        roomName: `classic_${wP.d}`,
        joinOptions: mP
      }) : {
        roomName: JP,
        joinOptions: mP
      }
    }
  },
  4e4: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => YP
    });
    var AP = RP(40004),
      fP = RP(898),
      sP = RP(6921),
      SP = RP(40009),
      GP = RP(40015),
      lP = RP(40080),
      wP = RP(40022),
      IP = RP(467),
      gP = RP.n(IP),
      jP = RP(3016),
      vP = RP(40074),
      yP = RP(23),
      zP = RP(16),
      pP = RP(40027),
      xP = RP(40031),
      LP = RP(40039),
      HP = RP(40044),
      ZP = RP(40053),
      nP = RP(40057),
      DP = RP(40065);
    const TP = new Set(["note"]);
    const hP = {
      stop: () => hP,
      fade: () => hP,
      rate: () => hP,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => hP,
      setPannerAttr: () => hP,
      setPosition: () => hP,
      setMuffle: () => hP
    };
    class aP {
      constructor(PP) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new lP.i, this._howl = (0, GP.countDecodesAs)(new sP.Howl({
          src: [...(0, AP.w)(PP).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = this._howl.play(SP.c);
        PP && this._howl.loop(!0, JP);
        let RP = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), JP);
        const AP = {
          stop: () => {
            var PP;
            return null === (PP = this.liveHowl()) || void 0 === PP || PP.stop(JP), AP
          },
          fade: (PP, RP, fP) => {
            var sP;
            return null === (sP = this.liveHowl()) || void 0 === sP || sP.fade(PP, RP, fP, JP), AP
          },
          rate: PP => {
            var RP;
            return null === (RP = this.liveHowl()) || void 0 === RP || RP.rate(PP, JP), AP
          },
          stopsAtOnce: () => this._howl.playing(JP) && !this._howl._playLock,
          isAlive: () => {
            const PP = this._howl._soundById(JP);
            return !this._loadFailed && !!PP && !PP._ended
          },
          getDurationMs: () => this._howl._soundById(JP) ? 1e3 * this._howl.duration(JP) / this._howl.rate(JP) : 0,
          getVolume: () => RP * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => RP,
          setRelativeVolume: PP => {
            var fP;
            if (PP > 1) throw new Error("Volume should be <= 1");
            return RP = zP.e.get("soundOnFromAd") ? PP : 0, null === (fP = this.liveHowl()) || void 0 === fP || fP.volume(Math.min(1, RP * this._volumeMultiplier.getTotalMultipliedVal()), JP), AP
          },
          setPannerAttr: PP => {
            let {
              coneInnerAngle: RP,
              coneOuterAngle: fP = 360,
              coneOuterGain: sP,
              distanceModel: SP,
              maxDistance: GP,
              panningModel: lP,
              refDistance: wP,
              rolloffFactor: IP
            } = PP;
            return this._setPannerAttr({
              id: JP,
              coneInnerAngle: RP,
              coneOuterAngle: fP,
              coneOuterGain: sP,
              distanceModel: SP,
              maxDistance: GP,
              panningModel: lP,
              refDistance: wP,
              rolloffFactor: IP
            }), AP
          },
          setPosition: PP => {
            var RP;
            return null === (RP = this.liveHowl()) || void 0 === RP || RP.pos(PP[2], PP[1], PP[0], JP), AP
          },
          setMuffle: PP => {
            const RP = this.liveHowl();
            return RP && (0, DP.c)(RP, JP, PP), AP
          }
        };
        return AP
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, SP.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(PP) {
        this._volumeMultiplier.setMultiplierType("globalVolume", PP), this._howl.volume(PP)
      }
      _setPannerAttr(PP) {
        let {
          id: JP,
          coneInnerAngle: RP = 360,
          coneOuterAngle: AP = 360,
          coneOuterGain: fP = 0,
          distanceModel: sP = "inverse",
          maxDistance: SP = 1e3,
          panningModel: GP = "HRTF",
          refDistance: lP = vP.f,
          rolloffFactor: wP = 1
        } = PP;
        const IP = this.liveHowl();
        if (null === IP) return;
        IP.pannerAttr({
          coneOuterAngle: AP
        }, JP);
        const gP = {
          coneInnerAngle: RP,
          coneOuterAngle: AP,
          coneOuterGain: fP,
          distanceModel: sP,
          maxDistance: SP,
          panningModel: GP,
          refDistance: lP,
          rolloffFactor: wP
        };
        IP.pannerAttr(gP, JP)
      }
    }
    const YP = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new pP.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yP.m.subscribe("appManagerUpdated|soundVolume", (PP => {
          const JP = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const RP of JP) RP.setGlobalVolume(PP)
        }))
      }
      play(PP, JP) {
        var RP;
        let sP, SP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (RP = (0, jP.h)()) || void 0 === RP ? void 0 : RP.gM,
          GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vP.c,
          lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vP.f,
          IP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yP;
        (0, jP.h)() ? sP = !!Array.isArray(SP) || (0, wP.b)(SP) !== (null === (yP = (0, jP.h)()) || void 0 === yP ? void 0 : yP.gM): sP = !1;
        const zP = (0, AP.n)(PP),
          xP = this.loadSound(sP ? this.spatialSounds : this.stereoSounds, PP);
        if (!sP) {
          const PP = xP.play(IP);
          return PP.setRelativeVolume(JP), PP
        }
        const LP = (0, jP.h)(),
          HP = Array.isArray(SP) ? SP : LP.pY.YH(SP),
          ZP = LP.pY.YH(LP.gM);
        if (!HP || gP().sqrDist(HP, ZP) > GP * GP) return hP;
        let DP;
        if (!IP) {
          if (!this.spatialVoices.admit({
              group: TP.has(zP) ? null : (0, pP.k)(PP),
              loudness: (0, pP.g)(JP, gP().qS(HP, ZP), lP),
              startMs: performance.now(),
              getDurationMs: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.getDurationMs()) && void 0 !== PP ? PP : 0
              },
              isAlive: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.isAlive()) && void 0 !== PP && PP
              },
              canStop: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.stopsAtOnce()) && void 0 !== PP && PP
              },
              stop: () => {
                var PP;
                null === (PP = DP) || void 0 === PP || PP.stop()
              }
            })) return hP
        }
        return DP = xP.play(IP), DP.setRelativeVolume(JP), DP.setPannerAttr({
          refDistance: lP
        }), DP.setPosition([HP[0], HP[1] + fP.d.nx * fP.d.playerEyeToHeightRatio, HP[2]]), !IP && (0, nP.g)() && (0, nP.e)(zP, PP, HP[0] - ZP[0], HP[2] - ZP[2]), DP
      }
      preload(PP) {
        const JP = (0, AP.q)(PP) ? [PP] : (0, AP.y)(PP);
        if (0 === JP.length) throw new Error(`Invalid sound name ${PP} (no sound has it or starts with it)`);
        for (const RP of JP) this.loadSound(this.stereoSounds, RP)
      }
      preloadAtIdle(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP.b;
        const RP = PP.filter((PP => !this.idlePreloads.has(PP)));
        for (const fP of RP) this.idlePreloads.add(fP);
        const AP = this.idlePreloadGeneration;
        (0, LP.d)(RP, {
          ...JP,
          NR: () => AP !== this.idlePreloadGeneration,
          fetchFile: PP => {
            this.idlePreloads.delete(PP);
            try {
              return this.preload(PP), Promise.resolve()
            } catch (JP) {
              return Promise.reject(JP)
            }
          }
        })
      }
      loadSound(PP, JP) {
        const RP = PP[JP];
        if (RP) return RP;
        const fP = this.makeSound(PP, JP);
        for (const SP of null !== (sP = (0, AP.t)(JP)) && void 0 !== sP ? sP : []) {
          var sP;
          PP[SP] || this.makeSound(PP, SP)
        }
        return fP
      }
      makeSound(PP, JP) {
        (0, HP.c)(JP);
        const RP = new aP(JP);
        return RP.setGlobalVolume(zP.e.get("soundVolume")), PP[JP] = RP, RP
      }
      freeSoundsAfterGame() {
        (0, ZP.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const PP of [this.stereoSounds, this.spatialSounds])
          for (const [JP, RP] of Object.entries(PP)) !xP.b.has((0, AP.n)(JP)) && RP.loaded() && (RP.unloadOnceIdle(), delete PP[JP])
      }
    }
  },
  40683: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(151);
    const fP = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function sP(PP) {
      return (0, AP.b)(fP, PP)
    }
  },
  39603: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => zP,
      E: () => pP,
      I: () => xP,
      L: () => HP,
      c: () => fP,
      d: () => vP,
      g: () => SP,
      k: () => yP,
      l: () => LP,
      p: () => jP,
      s: () => ZP,
      t: () => sP,
      u: () => IP,
      w: () => gP
    });
    var AP = RP(2356);
    const fP = [{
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

    function sP(PP) {
      return (0, AP.w)(PP.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function SP(PP, JP) {
      const {
        numLines: RP,
        charsPerLine: AP
      } = fP[JP];
      return nP(PP, RP, AP, !1)
    }
    const GP = 7 / 8,
      lP = .25,
      wP = 8;

    function IP(PP, JP) {
      return {
        width: Math.min(PP, wP) - 2 * lP,
        height: Math.min(JP, wP) - 2 * lP
      }
    }

    function gP(PP, JP, RP) {
      const AP = IP(PP, JP),
        {
          numLines: sP,
          charsPerLine: SP
        } = fP[RP];
      return {
        numLines: Math.max(1, Math.floor(sP / GP * AP.height)),
        charsPerLine: Math.max(1, Math.floor(SP * AP.width))
      }
    }

    function jP(PP, JP, RP, AP) {
      const {
        numLines: fP,
        charsPerLine: sP
      } = gP(RP, AP, JP);
      return nP(PP, fP, sP, !1)
    }
    const vP = 32e3;

    function yP(PP) {
      return PP.slice(0, vP)
    }
    const zP = 512e3,
      pP = 64,
      xP = zP;

    function LP(PP, JP) {
      const RP = Math.max(0, xP - JP),
        AP = Math.min(zP, RP);
      return PP.slice(0, AP)
    }
    const HP = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      FI: {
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

    function ZP(PP, JP) {
      const {
        numLines: RP,
        charsPerLine: AP
      } = HP[JP];
      return nP(PP, RP, AP, !1)
    }

    function nP(PP, JP, RP, AP, fP) {
      (fP || AP) && (PP = PP.slice(0, null !== fP && void 0 !== fP ? fP : JP * RP));
      const sP = PP.split("\n");
      if (sP.length > JP && sP.splice(JP, sP.length - JP), !AP)
        for (let SP = 0; SP < sP.length; SP++) {
          const PP = sP[SP];
          PP.length > RP && (sP[SP] = PP.substring(0, RP), sP.length < JP && sP.splice(SP + 1, 0, PP.substring(RP)))
        }
      return sP.join("\n")
    }
  },
  40676: (PP, JP, RP) => {
    function AP(PP, JP) {
      var RP, AP, fP, sP, SP, GP, lP, wP;
      return PP.name === JP.name && ((null === (RP = PP.attributes) || void 0 === RP || null === (AP = RP.customAttributes) || void 0 === AP ? void 0 : AP.stackKey) === (null === (fP = JP.attributes) || void 0 === fP || null === (sP = fP.customAttributes) || void 0 === sP ? void 0 : sP.stackKey) && (!0 !== (null === (SP = PP.attributes) || void 0 === SP || null === (GP = SP.customAttributes) || void 0 === GP ? void 0 : GP.unstackable) && !0 !== (null === (lP = JP.attributes) || void 0 === lP || null === (wP = lP.customAttributes) || void 0 === wP ? void 0 : wP.unstackable)))
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  11763: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP
    });
    var AP = RP(11693);
    const fP = "Air",
      sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40815: (PP, JP, RP) => {
    function AP(PP) {
      return PP.includes("Leaf Bed")
    }

    function fP(PP) {
      return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
    }

    function sP(PP) {
      return PP.includes(" Strongbed")
    }

    function SP(PP) {
      return AP(PP) || fP(PP) || sP(PP)
    }
    RP.d(JP, {
      d: () => SP,
      g: () => AP,
      h: () => sP,
      j: () => fP
    })
  },
  40810: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP
    });
    var AP = RP(40815),
      fP = RP(11649);
    const sP = [],
      SP = [],
      GP = [],
      lP = [];
    for (const IP of Object.keys(fP.k))(0, AP.g)(IP) ? sP.push(IP) : (0, AP.j)(IP) && SP.push(IP), (0, AP.h)(IP) && GP.push(IP), (IP.includes(" Bed Head") || IP.includes(" Strongbed Head")) && lP.push(IP);
    const wP = {
      leafBeds: sP,
      woolBeds: SP,
      strongBeds: GP,
      beds: [...sP, ...SP, ...GP],
      bedHeads: lP,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8524: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => fP,
      k: () => lP,
      l: () => sP,
      o: () => wP,
      s: () => AP,
      w: () => GP
    });
    let AP = function(PP) {
        return PP[PP.DEFAULT = 0] = "DEFAULT", PP[PP.BOAT = 1] = "BOAT", PP[PP.GLIDER = 2] = "GLIDER", PP[PP.BALLOON = 3] = "BALLOON", PP[PP.SLEEPING = 4] = "SLEEPING", PP[PP.RIDING_MOB = 5] = "RIDING_MOB", PP[PP.CAR = 6] = "CAR", PP[PP.HOVERCRAFT = 7] = "HOVERCRAFT", PP
      }({}),
      fP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.OBSIDIAN = 1] = "OBSIDIAN", PP[PP.SPEED = 2] = "SPEED", PP
      }({}),
      sP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.IRON = 1] = "IRON", PP[PP.GOLD = 2] = "GOLD", PP[PP.DIAMOND = 3] = "DIAMOND", PP
      }({}),
      SP = function(PP) {
        return PP[PP.YELLOW = 0] = "YELLOW", PP[PP.WHITE = 1] = "WHITE", PP[PP.RED = 2] = "RED", PP[PP.PURPLE = 3] = "PURPLE", PP[PP.PINK = 4] = "PINK", PP[PP.ORANGE = 5] = "ORANGE", PP[PP.MAGENTA = 6] = "MAGENTA", PP[PP.LIME = 7] = "LIME", PP[PP.LIGHT_GRAY = 8] = "LIGHT_GRAY", PP[PP.LIGHT_BLUE = 9] = "LIGHT_BLUE", PP[PP.GREEN = 10] = "GREEN", PP[PP.GRAY = 11] = "GRAY", PP[PP.CYAN = 12] = "CYAN", PP[PP.BROWN = 13] = "BROWN", PP[PP.BLUE = 14] = "BLUE", PP[PP.BLACK = 15] = "BLACK", PP
      }({}),
      GP = function(PP) {
        return PP[PP.ROTATION_1 = 0] = "ROTATION_1", PP[PP.ROTATION_2 = 1] = "ROTATION_2", PP[PP.ROTATION_3 = 2] = "ROTATION_3", PP[PP.ROTATION_4 = 3] = "ROTATION_4", PP
      }({}),
      lP = function(PP) {
        return PP[PP.KART = 0] = "KART", PP[PP.OFF_ROADER = 1] = "OFF_ROADER", PP[PP.CAR = 2] = "CAR", PP[PP.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", PP[PP.ARMORED_CAR = 4] = "ARMORED_CAR", PP[PP.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", PP[PP.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", PP[PP.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", PP
      }({});
    AP.DEFAULT, AP.BOAT, fP.SPEED, AP.GLIDER, sP.DIAMOND, AP.BALLOON, SP.BLACK, AP.SLEEPING, GP.ROTATION_4, AP.RIDING_MOB, AP.CAR, lP.MOONSTONE_MINING_DRILL, AP.HOVERCRAFT;
    let wP = function(PP) {
      return PP[PP.NORMAL = 0] = "NORMAL", PP[PP.GLIDING = 1] = "GLIDING", PP[PP.FLOATING = 2] = "FLOATING", PP
    }({})
  },
  37055: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);