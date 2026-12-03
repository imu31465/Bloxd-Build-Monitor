export const id = 82;
export const ids = [82, 192];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  39800: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      d: () => SI
    });
    sI(36555);
    var WI = sI(73),
      QI = sI(1825),
      TI = sI(2452),
      eI = sI(2488),
      gI = sI(30),
      MI = sI(3850),
      OI = sI(39809),
      lI = sI(39818),
      AI = sI(36537),
      cI = sI(36549),
      zI = sI(36566),
      JI = sI(1575);
    const qI = (0, WI.memo)((function() {
      var II;
      const {
        isTouchScreen: RI,
        clientEscMenuOptions: sI,
        scriptedCameraFacing: TI,
        crosshairShownOverride: qI,
        crosshairGameView: wI
      } = (0, gI.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), EI = (0, MI.f)("gunshotOrigin"), kI = (0, WI.useRef)(null), bI = (0, WI.useRef)(!1), [xI, HI] = (0, WI.useState)(XI);
      (0, QI.g)("cameraZoomSet", HI), (0, WI.useEffect)((() => {
        HI(XI())
      }), []);
      const pI = (0, eI.g)("heldItemAim"),
        KI = pI.gun,
        rI = (0, zI.h)(),
        dI = (0, WI.useRef)(rI);
      dI.current = rI;
      const [jI, nI] = (0, WI.useState)(!1);
      (0, WI.useEffect)((() => (0, lI.g)("crosshairAccuracy", SI)), []), (0, QI.g)("mouseState", (II => {
        let {
          isDown: RI
        } = II;
        bI.current = RI, kI.current && (kI.current.style.transform = (0, cI.g)(RI, dI.current.growOnClick)), "shapes" === dI.current.style && nI(RI)
      }));
      const ZI = (0, AI.g)(RI, sI.touchActionButtons);
      return (null !== (II = (0, OI.e)(wI, qI)) && void 0 !== II ? II : (0, OI.j)(pI, xI > 1, ZI, EI)) ? "movement" === TI || "cursor" === TI ? null : (0, JI.jsxs)(JI.Fragment, {
        children: [KI && (0, JI.jsx)(vI, {
          custom: rI.forGuns && "shapes" === rI.style ? rI : null,
          touch: RI
        }), !KI && (0, JI.jsx)(cI.c, {
          settings: rI,
          touch: RI,
          pressRef: kI,
          pressed: "shapes" === rI.style ? jI : bI.current
        })]
      }) : null
    }));

    function XI() {
      return TI.gameBridge.lookup("cameraZoom", null)
    }
    const wI = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      EI = {
        current: null
      },
      kI = {
        current: null
      };
    let bI = 0,
      xI = 0;

    function SI(II) {
      xI = II, wI[0].current || EI.current || kI.current ? pI(II) : bI = II
    }

    function HI(II) {
      return ((0, OI.h)(II) - (0, OI.h)(0)) * window.innerHeight / 100
    }

    function pI(II) {
      var RI;
      if (null === (RI = kI.current) || void 0 === RI || RI.call(kI, HI(II)), wI[0].current) {
        const RI = `${(0,OI.h)(II)}vh`;
        wI[0].current.style.transform = `translateX(calc(0px - ${RI}))`, wI[1].current.style.transform = `translateX(calc(0px + ${RI}))`, wI[2].current.style.transform = `translateY(calc(0px - ${RI}))`, wI[3].current.style.transform = `translateY(calc(0px + ${RI}))`
      }
      EI.current && (EI.current.style.filter = `blur(${Math.round(II/10)}px)`)
    }

    function vI(II) {
      let {
        custom: RI,
        touch: sI
      } = II;
      const TI = (0, QI.i)("aimingOverlay", "none"),
        eI = "1.2vh",
        gI = "0.3vh";
      (0, WI.useEffect)((() => {
        bI && pI(bI)
      }), []);
      const MI = (0, WI.useRef)(null !== RI);
      return (0, WI.useLayoutEffect)((() => {
        var II;
        RI ? null === (II = kI.current) || void 0 === II || II.call(kI, HI(xI)) : MI.current && pI(xI);
        MI.current = null !== RI
      }), [RI]), (0, JI.jsxs)(JI.Fragment, {
        children: ["sniper" === TI && (0, JI.jsxs)("div", {
          ref: EI,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, JI.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, JI.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, JI.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, JI.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, JI.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === TI ? 0 : 1
          },
          children: [RI && (0, JI.jsx)(cI.c, {
            settings: RI,
            touch: sI,
            spreadRef: kI
          }), !RI && (0, JI.jsxs)(JI.Fragment, {
            children: [(0, JI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: eI,
                height: gI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: wI[0]
            }), (0, JI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: eI,
                height: gI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: wI[1]
            }), (0, JI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gI,
                height: eI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: wI[2]
            }), (0, JI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gI,
                height: eI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: wI[3]
            })]
          })]
        })]
      })
    }
  },
  36549: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      g: () => JI
    });
    sI(36555);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(36546);

    function gI(II, RI) {
      return Math.max(1, Math.round(II * RI))
    }

    function MI(II, RI) {
      const sI = RI * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        WI = function(II, RI) {
          if (II.lines) return gI(II.lineThickness, RI) % 2;
          if (II.dot) return gI(II.dotSize, RI) % 2;
          return OI(II, RI) % 2
        }(II, RI),
        QI = lI(II.lineThickness * sI, WI),
        TI = gI(II.lineLength, sI),
        eI = Math.round(II.gap * sI),
        MI = II.outline > 0 ? gI(II.outline, sI) : 0,
        cI = [];
      if (II.lines && (cI.push({
          x: QI + eI,
          y: 0,
          w: TI,
          h: QI,
          arm: "right"
        }), cI.push({
          x: -eI - TI,
          y: 0,
          w: TI,
          h: QI,
          arm: "left"
        }), cI.push({
          x: 0,
          y: QI + eI,
          w: QI,
          h: TI,
          arm: "down"
        }), II.tStyle || cI.push({
          x: 0,
          y: -eI - TI,
          w: QI,
          h: TI,
          arm: "up"
        }), 0 === eI && cI.push({
          x: 0,
          y: 0,
          w: QI,
          h: QI
        })), II.dot) {
        const RI = lI(II.dotSize * sI, WI),
          TI = II.lines && 0 === eI && II.dotSize > II.lineThickness ? Math.max(RI, QI + 2) : RI,
          gI = (QI - TI) / 2;
        cI.push({
          x: gI,
          y: gI,
          w: TI,
          h: TI
        })
      }
      const zI = cI.map((II => ({
        ...II,
        x: II.x - MI,
        y: II.y - MI,
        w: II.w + 2 * MI,
        h: II.h + 2 * MI
      })));
      let JI = null,
        qI = null;
      if (II.circle) {
        const RI = gI(II.circleThickness, sI),
          TI = function(II, RI) {
            return II + (II % 2 === RI ? 0 : 1)
          }(OI(II, sI), WI),
          eI = (QI - TI) / 2;
        JI = AI(eI, TI, RI), MI > 0 && (qI = AI(eI - MI, TI + 2 * MI, RI + 2 * MI))
      }
      return {
        cell: QI,
        fills: cI,
        outlines: MI > 0 ? zI : [],
        ring: JI,
        ringOutline: qI
      }
    }

    function OI(II, RI) {
      return Math.round(II.circleRadius * RI * 2 + gI(II.circleThickness, RI))
    }

    function lI(II, RI) {
      return Math.max(2 - RI, 2 * Math.round((II - RI) / 2) + RI)
    }

    function AI(II, RI, sI) {
      const WI = 2 * sI >= RI - 1;
      return {
        x: II,
        y: II,
        size: RI,
        border: Math.min(sI, Math.floor(RI / 2)),
        filled: WI
      }
    }
    var cI = sI(1575);
    const zI = 1.4;

    function JI(II, RI) {
      return II && RI ? `scale(${zI})` : "scale(1)"
    }

    function qI(II) {
      return "classic" === II.settings.style ? (0, cI.jsx)(EI, {
        ...II
      }) : (0, cI.jsx)(vI, {
        ...II
      })
    }
    const XI = .125;

    function wI(II, RI) {
      const sI = {};
      if (II.color !== eI.g.color && (sI.color = (0, eI.j)(II.color)), II.opacity !== eI.g.opacity && (sI.opacity = II.opacity / 100), II.outline !== eI.g.outline || II.outlineColor !== eI.g.outlineColor) {
        const RI = II.outline,
          WI = (0, eI.j)(II.outlineColor);
        sI.textShadow = RI > 0 ? `-${RI}px 0 ${WI}, 0 ${RI}px ${WI}, ${RI}px 0 ${WI}, 0 -${RI}px ${WI}` : "none"
      }
      if (II.size !== eI.g.size) {
        const WI = II.size / 100;
        sI.fontSize = RI ? `calc(max(1.3rem, 18px) * ${WI})` : `calc(1.3rem * ${WI})`, sI.marginTop = `-${XI}em`, sI.transformOrigin = `50% calc(50% + ${XI}em)`
      }
      return sI
    }

    function EI(II) {
      let {
        settings: RI,
        touch: sI,
        inPreview: WI,
        inEditor: TI,
        pressed: eI = !1,
        pressRef: gI
      } = II;
      return (0, cI.jsx)("div", {
        className: QI()("Crosshair", {
          Touch: sI,
          CrosshairInPreview: WI,
          CrosshairInEditor: TI || WI
        }),
        ref: gI,
        style: {
          transform: JI(eI, RI.growOnClick),
          ...wI(RI, sI)
        },
        children: "+"
      })
    }

    function kI(II, RI) {
      return II / RI + "px"
    }

    function bI(II, RI, sI, WI) {
      return {
        ...HI(II, RI, sI),
        width: kI(II.w, sI),
        height: kI(II.h, sI),
        background: WI
      }
    }

    function xI(II, RI, sI) {
      return {
        left: kI(II.x, RI),
        top: kI(II.y, RI),
        width: kI(II.size, RI),
        height: kI(II.size, RI),
        borderWidth: kI(II.border, RI),
        borderColor: sI,
        background: II.filled ? sI : void 0
      }
    }
    const SI = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function HI(II, RI, sI) {
      const [WI, QI] = II.arm ? SI[II.arm] : [0, 0], TI = Math.round(RI * sI);
      return {
        left: kI(II.x + WI * TI, sI),
        top: kI(II.y + QI * TI, sI)
      }
    }

    function pI(II) {
      return II.arm ? {
        "data-arm": II.arm,
        "data-x": II.x,
        "data-y": II.y
      } : {}
    }

    function vI(II) {
      let {
        settings: RI,
        inPreview: sI,
        inEditor: WI,
        pressed: gI = !1,
        spread: OI,
        spreadRef: lI
      } = II;
      const AI = (0, TI.useRef)(null),
        {
          box: JI,
          dpr: qI
        } = function(II) {
          const [RI, sI] = (0, TI.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, TI.useLayoutEffect)((() => {
            const RI = II.current;
            if (!RI) return;
            const WI = () => {
              const II = RI.getBoundingClientRect(),
                WI = window.devicePixelRatio || 1;
              sI((RI => RI.dpr === WI && RI.box.left === II.left && RI.box.top === II.top && RI.box.width === II.width && RI.box.height === II.height ? RI : {
                box: {
                  left: II.left,
                  top: II.top,
                  width: II.width,
                  height: II.height
                },
                dpr: WI
              }))
            };
            WI();
            const QI = new ResizeObserver(WI);
            return QI.observe(RI), window.addEventListener("resize", WI), window.addEventListener("scroll", WI, !0), () => {
              QI.disconnect(), window.removeEventListener("resize", WI), window.removeEventListener("scroll", WI, !0)
            }
          }), [II]), RI
        }(AI),
        XI = (0, TI.useRef)(qI);
      XI.current = qI;
      const wI = MI(RI, qI, gI && RI.growOnClick ? zI : 1),
        EI = function(II, RI, sI) {
          const WI = Math.round((II.left + II.width / 2) * sI - RI / 2),
            QI = Math.round((II.top + II.height / 2) * sI - RI / 2);
          return {
            x: WI / sI - II.left,
            y: QI / sI - II.top
          }
        }(JI, wI.cell, qI),
        kI = (0, eI.j)(RI.color),
        SI = (0, eI.j)(RI.outlineColor),
        vI = (0, TI.useRef)(0);
      (0, TI.useLayoutEffect)((() => {
        if (lI) return lI.current = II => {
          var RI;
          vI.current = II, null === (RI = AI.current) || void 0 === RI || RI.querySelectorAll("[data-arm]").forEach((RI => {
            Object.assign(RI.style, HI(function(II) {
              return {
                x: Number(II.dataset.x),
                y: Number(II.dataset.y),
                arm: II.dataset.arm
              }
            }(RI), II, XI.current))
          }))
        }, () => {
          lI.current = null
        }
      }), [lI]);
      const KI = null !== OI && void 0 !== OI ? OI : vI.current;
      return (0, cI.jsx)("div", {
        ref: AI,
        className: QI()("CrosshairShapes", {
          CrosshairInPreview: sI,
          CrosshairInEditor: WI || sI,
          CrosshairSpreads: void 0 !== lI
        }),
        children: (0, cI.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: EI.x,
            top: EI.y,
            opacity: RI.opacity / 100
          },
          children: (0, cI.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [wI.ringOutline && (0, cI.jsx)("div", {
              className: "CrosshairRing",
              style: xI(wI.ringOutline, qI, SI)
            }), wI.outlines.map(((II, RI) => (0, cI.jsx)("div", {
              className: "CrosshairPart",
              ...pI(II),
              style: bI(II, KI, qI, SI)
            }, `o${RI}`))), wI.ring && (0, cI.jsx)("div", {
              className: "CrosshairRing",
              style: xI(wI.ring, qI, kI)
            }), wI.fills.map(((II, RI) => (0, cI.jsx)("div", {
              className: "CrosshairPart",
              ...pI(II),
              style: bI(II, KI, qI, kI)
            }, `f${RI}`)))]
          })
        })
      })
    }
  },
  36557: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      g: () => XI,
      i: () => qI
    });
    var WI = sI(36546);
    const QI = "XH1-",
      TI = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      eI = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gI = ["color", "outlineColor"],
      MI = 1 + 3 * gI.length + eI.length + 1,
      OI = Math.ceil(8 * MI / Math.log2(62)),
      lI = QI.length + OI;

    function AI(II) {
      let RI = 90;
      for (const sI of II) RI = 31 * RI + sI & 255;
      return RI
    }
    const cI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      zI = BigInt(cI.length);

    function JI(II, RI) {
      let sI = 0n;
      for (const QI of II) {
        const II = cI.indexOf(QI);
        if (II < 0) return null;
        sI = sI * zI + BigInt(II)
      }
      if (sI >> BigInt(8 * RI) !== 0n) return null;
      const WI = [];
      for (let QI = 0; QI < RI; QI++) WI.unshift(Number(0xffn & sI)), sI >>= 8n;
      return WI
    }

    function qI(II) {
      let RI = "shapes" === II.style ? 1 : 0;
      TI.forEach(((sI, WI) => {
        II[sI] && (RI |= 1 << WI + 1)
      }));
      const sI = [RI];
      for (const QI of gI) {
        const RI = (0, WI.i)(QI, II[QI]);
        sI.push(RI >> 16 & 255, RI >> 8 & 255, 255 & RI)
      }
      for (const QI of eI) {
        const {
          min: RI,
          step: TI
        } = WI.e[QI];
        sI.push(Math.round(((0, WI.i)(QI, II[QI]) - RI) / TI))
      }
      return sI.push(AI(sI)), QI + function(II, RI) {
        let sI = 0n;
        for (const QI of II) sI = sI << 8n | BigInt(QI);
        let WI = "";
        for (let QI = 0; QI < RI; QI++) WI = cI[Number(sI % zI)] + WI, sI /= zI;
        return WI
      }(sI, OI)
    }

    function XI(II) {
      for (const RI of II.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${OI}})`, "gi"))) {
        const II = wI(JI(RI[1], MI));
        if (II) return II
      }
      return null
    }

    function wI(II) {
      if (!II || II.length !== MI || AI(II.slice(0, -1)) !== II[II.length - 1]) return null;
      const RI = II[0],
        sI = {
          ...WI.g,
          style: 1 & RI ? "shapes" : "classic"
        };
      TI.forEach(((II, WI) => {
        sI[II] = 0 !== (RI & 1 << WI + 1)
      }));
      let QI = 1;
      for (const WI of gI) sI[WI] = II[QI] << 16 | II[QI + 1] << 8 | II[QI + 2], QI += 3;
      for (const TI of eI) {
        const {
          min: RI,
          step: eI
        } = WI.e[TI];
        sI[TI] = (0, WI.i)(TI, RI + II[QI] * eI), QI++
      }
      return sI
    }
  },
  36546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      g: () => QI,
      i: () => TI,
      j: () => OI,
      l: () => MI,
      m: () => lI,
      p: () => gI,
      q: () => eI
    });
    const WI = {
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
      QI = Object.freeze({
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

    function TI(II, RI) {
      var sI;
      const {
        min: TI,
        max: eI,
        step: gI
      } = WI[II];
      if (!Number.isFinite(RI)) return QI[II];
      const MI = (null !== (sI = String(gI).split(".")[1]) && void 0 !== sI ? sI : "").length,
        OI = Number((Math.round(RI / gI) * gI).toFixed(MI));
      return Math.min(eI, Math.max(TI, OI))
    }

    function eI(II, RI, sI) {
      const WI = "number" === typeof sI ? TI(RI, sI) : sI;
      return {
        ...II,
        [RI]: WI
      }
    }

    function gI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(QI).every((WI => sI.includes(WI) || II[WI] === RI[WI]))
    }

    function MI(II) {
      return gI(II, QI)
    }

    function OI(II) {
      return `#${II.toString(16).padStart(6,"0")}`
    }

    function lI(II) {
      const RI = /^#?([0-9a-f]{6})$/i.exec(II.trim());
      return RI ? parseInt(RI[1], 16) : null
    }
  },
  36566: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI,
      h: () => cI
    });
    var WI = sI(73),
      QI = sI(43),
      TI = sI(36557),
      eI = sI(36546);
    const gI = "crosshairCode";
    let MI = null;
    const OI = new Set;

    function lI() {
      if (null === MI) {
        var II;
        const RI = QI.j.getItem(gI);
        MI = null !== (II = "string" === typeof RI ? (0, TI.g)(RI) : null) && void 0 !== II ? II : eI.g
      }
      return MI
    }

    function AI(II) {
      MI = II, (0, eI.l)(II) ? QI.j.removeItem(gI) : QI.j.setItem(gI, (0, TI.i)(II));
      for (const RI of OI) RI()
    }

    function cI() {
      const [II, RI] = (0, WI.useState)(lI);
      return (0, WI.useEffect)((() => {
        const II = () => {
          RI(lI())
        };
        return II(), sI = II, OI.add(sI), () => {
          OI.delete(sI)
        };
        var sI
      }), []), II
    }
  },
  10974: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => eI
    });
    var WI = sI(226);
    class QI {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, RI)
      }
      marked() {
        return WI.P.flatMap((II => {
          var RI;
          const sI = null !== (RI = this.marks.get(II)) && void 0 !== RI ? RI : TI.marks.get(II);
          return void 0 === sI ? [] : [
            [II, sI]
          ]
        }))
      }
    }
    const TI = new QI;

    function eI(II) {
      TI.mark(II)
    }
  },
  39809: (II, RI, sI) => {
    function WI(II, RI, sI, WI) {
      return !(sI && !II.aimable) && (!RI || II.gun && "head" !== WI)
    }

    function QI(II) {
      return Math.max(.1 * II, 1)
    }

    function TI(II, RI) {
      return !II && RI
    }
    sI.d(RI, {
      e: () => TI,
      h: () => QI,
      j: () => WI
    })
  },
  39818: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      g: () => eI
    });
    let WI = null;
    const QI = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      TI = {
        crosshairAccuracy: II => {
          const RI = QI.crosshairAccuracy.at(-1);
          RI ? RI.hook(II) : WI = II
        },
        turnDamageIndicators: II => {
          var RI;
          null === (RI = QI.turnDamageIndicators.at(-1)) || void 0 === RI || RI.hook(II)
        },
        turnSoundCues: II => {
          var RI;
          null === (RI = QI.turnSoundCues.at(-1)) || void 0 === RI || RI.hook(II)
        }
      };

    function eI(II, RI) {
      const sI = {
          hook: RI
        },
        eI = QI[II];
      if (eI.push(sI), "crosshairAccuracy" === II && null !== WI) {
        const II = WI;
        WI = null, TI.crosshairAccuracy(II)
      }
      return () => {
        const II = eI.indexOf(sI); - 1 !== II && eI.splice(II, 1)
      }
    }

    function gI() {
      return TI
    }
  },
  36537: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    var WI = sI(30);

    function QI(II, RI) {
      return II && !RI
    }

    function TI() {
      return QI(WI.b.get("isTouchScreen"), WI.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  39459: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => OI,
      j: () => eI,
      n: () => gI
    });
    var WI = sI(744),
      QI = sI(2854);

    function TI(II) {
      return II === (0, QI.h)().WU ? (0, QI.h)().pU : II
    }

    function eI(II, RI) {
      const sI = TI(RI);
      return String(sI) === String(II.pU) ? II.pU : sI
    }

    function gI(II) {
      return !(0, WI.L)(II) && TI(II) === (0, QI.h)().pU
    }
    const MI = "gravity";

    function OI() {
      return (0, QI.h)().physics[MI][1]
    }
  },
  39567: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      InGameUi: () => KI.d,
      LobbyLeaderboard: () => ZI.e,
      loadCharacterCustomisationUI: () => LI,
      loadCharacterPreview: () => CI,
      loadGameAheadOfCode: () => nI,
      matchmakeAndPlay: () => VI,
      matchmakeForAhead: () => MI.d,
      setUpGame: () => FI
    });
    var WI = sI(1517),
      QI = sI(197),
      TI = sI(30),
      eI = sI(39571),
      gI = sI(39581),
      MI = sI(39586),
      OI = sI(2473),
      lI = sI(39613);

    function AI() {
      return !1 !== OI.c.get("canCustomiseChar")
    }
    let cI = !1;
    var zI = sI(1686),
      JI = sI(6201),
      qI = sI(1525),
      XI = sI(299),
      wI = sI(5513),
      EI = sI(6195),
      kI = sI(39578),
      bI = sI(10968);

    function xI() {
      return {
        joinStarted: EI.d,
        language: qI.e.get().getCurrentLanguageCode()
      }
    }

    function SI() {
      return new Promise((II => {
        (0, JI.s)(II)
      }))
    }

    function HI() {
      (0, EI.d)() || (0, bI.loadWasmPlayAhead)().catch((II => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
      }))
    }
    var pI = sI(5379),
      vI = sI(985);
    var KI = sI(39627),
      rI = sI(381),
      dI = sI(1650);
    let jI = null;

    function nI(II, RI) {
      (jI ??= (0, dI.h)(rI.k).then((II => !0 === II), (() => !1)), jI).then((async sI => {
        if (!sI || !RI()) return;
        const WI = await (0, bI.loadWasmPlay)();
        RI() && WI.loadGameAheadOfCode(II, RI)
      })).catch((() => {}))
    }
    var ZI = sI(40144);

    function LI() {
      return sI.e(254).then((() => sI(55996)))
    }

    function CI() {
      return sI.e(645).then((() => sI(56e3)))
    }
    async function FI() {
      return await async function() {
        if ((0, JI.g)()) {
          if ((0, kI.d)()) try {
            await (0, JI.o)("wasm loads ahead");
            const II = await (0, bI.importClientLoad)();
            await Promise.race([II.startLoadAheadOfJoin(xI()), SI()]), await (0, JI.o)("wasm previews");
            const {
              pagePreviews: RI
            } = await Promise.all([sI.e(176), sI.e(99), sI.e(242), sI.e(266), sI.e(160), sI.e(269), sI.e(159), sI.e(102), sI.e(241), sI.e(101), sI.e(55), sI.e(268), sI.e(79)]).then((() => sI(56016)));
            RI().prefetch((0, JI.g)() ? JI.o : void 0)
          } catch (II) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", II)
          }
          await SI()
        }
      }(), (0, bI.loadWasmPreviews)()
    }
    cI || (cI = !0, document.addEventListener("keydown", (II => {
      (0, lI.c)(II, AI)
    }))), (0, kI.d)() && (0, wI.g)((() => {
      (0, EI.d)() || (0, bI.importClientLoad)().then((async II => {
        if ((0, EI.d)()) return;
        const RI = II.startLoadAheadOfJoin(xI());
        (0, XI.e)((() => {
          (0, EI.d)() || II.probeWebgl2AheadOfJoin()
        })), await RI, (0, XI.e)(HI)
      }), (II => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", II)
      }))
    }));
    const iI = TI.b.get("router");
    null === iI ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function II(RI) {
      if ((0, vI.c)(RI.state.location.pathname)) return void(0, bI.loadWasmPlay)().catch((() => {}));
      const sI = RI.subscribe((WI => {
        (0, vI.c)(WI.location.pathname) && (sI(), (0, pI.d)().then((() => {
          II(RI)
        })))
      }))
    }(iI), (0, gI.d)(), (0, eI.c)();
    const mI = (0, MI.c)((async function(II, RI) {
      let {
        place: sI,
        userContext: TI,
        direct: eI,
        matchedAt: gI,
        rematch: MI
      } = II;
      const OI = eI ? 1 / 0 : gI;
      let lI;
      try {
        lI = await (0, bI.loadWasmPlay)()
      } catch (AI) {
        return console.error("The wasm client did not load:", AI), (0, zI.n)({
          websocketUrl: null
        }), WI.b.errorWithCode(String(AI), QI.k.CONNECT_TO_GAME_SERVER, {
          error: AI,
          severity: RI.aborted ? "low" : "medium",
          AI: RI.aborted
        })
      }
      return lI.playWasmGame({
        userContext: TI,
        place: sI,
        matchedAt: OI,
        rematch: MI
      }, RI)
    }));

    function VI() {
      return (0, bI.loadWasmPlay)().catch((() => {})), mI(...arguments)
    }
  },
  10968: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      importClientLoad: () => AI,
      loadWasmPlay: () => JI,
      loadWasmPlayAhead: () => qI,
      loadWasmPreviews: () => XI
    });
    var WI = sI(5109),
      QI = sI(3469),
      TI = sI(2770),
      eI = sI(6165),
      gI = sI(5471),
      MI = sI(6195),
      OI = sI(10974);
    let lI = null;

    function AI() {
      return Promise.all([sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(271), sI.e(78)]).then((() => sI(44282)))
    }

    function cI() {
      return Promise.all([sI.e(95), sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(241), sI.e(188), sI.e(268), sI.e(114), sI.e(255), sI.e(271), sI.e(83)]).then((() => sI(44310)))
    }

    function zI() {
      Promise.all([sI.e(92), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(116), sI.e(113), sI.e(334), sI.e(335), sI.e(226), sI.e(307), sI.e(255), sI.e(60)]).then((() => sI(44456))).catch((() => {}))
    }

    function JI() {
      return eI.e.cancelDownloadForJoin(), (0, gI.b)(), (0, QI.e)(), (0, MI.f)(), (0, TI.j)(), zI(), AI().then((II => {
        let {
          startJoinLoad: RI
        } = II;
        RI()
      }), (() => {})), lI ??= cI().then((II => ((0, OI.h)("phase_chunk"), II.startWasmPlay(), (0, OI.h)("phase_start"), II.followPageUiPack((II => {
        WI.c.showGamePack(II)
      })), II)), (II => {
        throw lI = null, II
      })), lI
    }

    function qI() {
      return zI(), sI.e(135).then((() => sI(44492))).catch((() => {})), cI().then((() => {
        (0, OI.h)("phase_chunk")
      }))
    }

    function XI() {
      return cI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  },
  39601: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      e: () => lI,
      h: () => zI,
      l: () => AI
    });
    var WI = sI(421),
      QI = sI(786),
      TI = sI(803),
      eI = sI(43);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      MI = "playSessionGameNameWithVariation",
      OI = "wasMatchmakePlayer";

    function lI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      (0, TI.h)(II, gI)
    }

    function AI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).setItem(OI, !0)
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      return (0, TI.b)(II, gI)
    }

    function zI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.n;
      const sI = (0, TI.b)(RI, gI),
        lI = function(II) {
          const RI = II.getItem(MI);
          return "string" !== typeof RI ? null : RI
        }(RI),
        AI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).getItem(OI)
        }(RI);
      let cI;
      return cI = null !== sI && null !== lI && (0, TI.d)(RI, gI) && function(II, RI, sI) {
          const QI = (0, WI.gc)(II),
            TI = (0, WI.gc)(RI),
            eI = (0, WI.bc)(II),
            gI = (0, WI.bc)(RI);
          return !(QI !== TI || !sI) || QI === TI && eI === gI
        }(lI, II, AI) ? sI : (0, QI.h)(), (0, TI.i)(RI, gI, cI), RI.setItem(MI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).removeItem(OI)
        }(RI), cI
    }
  },
  39593: (II, RI, sI) => {
    sI.d(RI, {
      e: () => SI,
      g: () => HI
    });
    var WI = sI(1326),
      QI = sI(252),
      TI = sI(414),
      eI = sI(747),
      gI = sI(3411),
      MI = sI(421),
      OI = sI(1333),
      lI = sI(777),
      AI = sI(823),
      cI = sI(6017),
      zI = sI(117),
      JI = sI(157),
      qI = sI(2200),
      XI = sI(138),
      wI = sI(39601),
      EI = sI(43),
      kI = sI(795),
      bI = sI(754),
      xI = sI(39152);

    function SI() {
      var II, RI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (RI = navigator.language) && void 0 !== RI ? RI : "none"], "en-gb"]
    }

    function HI(II, RI, sI, HI, pI) {
      const vI = (0, WI.k)(RI) ? (0, WI.o)(RI) : null,
        KI = II.isLoggedIn() && void 0 !== (0, QI.c)(TI.l, JI.siteUsed) ? (0, bI.g)() : null,
        rI = {
          cookies: (0, qI.getAllCookiesForGameNameWithVariation)(RI),
          isMobile: (0, zI.isMobile)(),
          isUsingCustomGameTexturePack: null !== vI && pI(vI),
          generalCookies: {
            joinDiscord: !!EI.j.getItem("DiscordPressed"),
            newGo: cI.b,
            ...II.getMetricsCookies(),
            trafficCode: HI,
            compliance: zI.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, zI.getBrowserName)(),
            version: (0, zI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, zI.getPlatformType)(),
            deviceType: (0, XI.e)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: sI,
          languages: SI(),
          version: eI.e,
          siteUsed: JI.siteUsed,
          subsiteUsed: JI.subsiteUsed,
          playSessionId: (0, wI.h)(RI),
          visitSessionId: (0, kI.getVisitSessionId)(),
          clientReason: lI.v.reason,
          budgetBasis: (0, xI.l)(),
          utcOffsetMinutes: (0, gI.e)(),
          ...null !== AI.u && {
            diagClaim: AI.u.claimId
          },
          ...null !== KI && {
            webGpuLoss: KI
          }
        };
      return null !== vI && (0, MI.cd)(vI) ? (rI.lobbyName = (0, WI.g)(vI, (0, WI.l)(RI), sI), {
        roomName: `classic_${OI.d}`,
        joinOptions: rI
      }) : {
        roomName: RI,
        joinOptions: rI
      }
    }
  },
  39442: (II, RI, sI) => {
    sI.d(RI, {
      e: () => vI
    });
    var WI = sI(39444),
      QI = sI(237),
      TI = sI(6515),
      eI = sI(39450),
      gI = sI(39456),
      MI = sI(39504),
      OI = sI(39459),
      lI = sI(437),
      AI = sI.n(lI),
      cI = sI(2854),
      zI = sI(39498),
      JI = sI(35),
      qI = sI(30),
      XI = sI(39461),
      wI = sI(39464),
      EI = sI(39469),
      kI = sI(39474),
      bI = sI(39491),
      xI = sI(39494);
    const SI = new Set(["note"]);
    const HI = {
      stop: () => HI,
      fade: () => HI,
      rate: () => HI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => HI,
      setPannerAttr: () => HI,
      setPosition: () => HI
    };
    class pI {
      constructor(II) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new MI.g, this._howl = (0, gI.countDecodesAs)(new TI.Howl({
          src: [...(0, WI.y)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = this._howl.play(eI.c);
        II && this._howl.loop(!0, RI);
        let sI = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), RI);
        const WI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(RI), WI
          },
          fade: (II, sI, QI) => {
            var TI;
            return null === (TI = this.liveHowl()) || void 0 === TI || TI.fade(II, sI, QI, RI), WI
          },
          rate: II => {
            var sI;
            return null === (sI = this.liveHowl()) || void 0 === sI || sI.rate(II, RI), WI
          },
          stopsAtOnce: () => this._howl.playing(RI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(RI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(RI) ? 1e3 * this._howl.duration(RI) / this._howl.rate(RI) : 0,
          getVolume: () => sI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => sI,
          setRelativeVolume: II => {
            var QI;
            if (II > 1) throw new Error("Volume should be <= 1");
            return sI = qI.b.get("soundOnFromAd") ? II : 0, null === (QI = this.liveHowl()) || void 0 === QI || QI.volume(Math.min(1, sI * this._volumeMultiplier.getTotalMultipliedVal()), RI), WI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: sI,
              coneOuterAngle: QI = 360,
              coneOuterGain: TI,
              distanceModel: eI,
              maxDistance: gI,
              panningModel: MI,
              refDistance: OI,
              rolloffFactor: lI
            } = II;
            return this._setPannerAttr({
              id: RI,
              coneInnerAngle: sI,
              coneOuterAngle: QI,
              coneOuterGain: TI,
              distanceModel: eI,
              maxDistance: gI,
              panningModel: MI,
              refDistance: OI,
              rolloffFactor: lI
            }), WI
          },
          setPosition: II => {
            var sI;
            return null === (sI = this.liveHowl()) || void 0 === sI || sI.pos(II[2], II[1], II[0], RI), WI
          }
        };
        return WI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, eI.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: RI,
          coneInnerAngle: sI = 360,
          coneOuterAngle: WI = 360,
          coneOuterGain: QI = 0,
          distanceModel: TI = "inverse",
          maxDistance: eI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: MI = zI.g,
          rolloffFactor: OI = 1
        } = II;
        const lI = this.liveHowl();
        if (null === lI) return;
        lI.pannerAttr({
          coneOuterAngle: WI
        }, RI);
        const AI = {
          coneInnerAngle: sI,
          coneOuterAngle: WI,
          coneOuterGain: QI,
          distanceModel: TI,
          maxDistance: eI,
          panningModel: gI,
          refDistance: MI,
          rolloffFactor: OI
        };
        lI.pannerAttr(AI, RI)
      }
    }
    const vI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new XI.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JI.m.subscribe("appManagerUpdated|soundVolume", (II => {
          const RI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const sI of RI) sI.setGlobalVolume(II)
        }))
      }
      play(II, RI) {
        var sI;
        let TI, eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (sI = (0, cI.h)()) || void 0 === sI ? void 0 : sI.pU,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zI.e,
          MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zI.g,
          lI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JI;
        (0, cI.h)() ? TI = !!Array.isArray(eI) || (0, OI.d)(eI) !== (null === (JI = (0, cI.h)()) || void 0 === JI ? void 0 : JI.pU): TI = !1;
        const qI = (0, WI.n)(II),
          wI = this.loadSound(TI ? this.spatialSounds : this.stereoSounds, II);
        if (!TI) {
          const II = wI.play(lI);
          return II.setRelativeVolume(RI), II
        }
        const EI = (0, cI.h)(),
          kI = Array.isArray(eI) ? eI : EI.zK.Fk(eI),
          bI = EI.zK.Fk(EI.pU);
        if (!kI || AI().sqrDist(kI, bI) > gI * gI) return HI;
        let pI;
        if (!lI) {
          if (!this.spatialVoices.admit({
              group: SI.has(qI) ? null : (0, XI.f)(II),
              loudness: (0, XI.e)(RI, AI().Ge(kI, bI), MI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = pI) || void 0 === II || II.stop()
              }
            })) return HI
        }
        return pI = wI.play(lI), pI.setRelativeVolume(RI), pI.setPannerAttr({
          refDistance: MI
        }), pI.setPosition([kI[0], kI[1] + QI.i.gw * QI.i.playerEyeToHeightRatio, kI[2]]), !lI && (0, xI.i)() && (0, xI.f)(qI, II, kI[0] - bI[0], kI[2] - bI[2]), pI
      }
      preload(II) {
        const RI = (0, WI.r)(II) ? [II] : (0, WI.A)(II);
        if (0 === RI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const sI of RI) this.loadSound(this.stereoSounds, sI)
      }
      preloadAtIdle(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI.e;
        const sI = II.filter((II => !this.idlePreloads.has(II)));
        for (const QI of sI) this.idlePreloads.add(QI);
        const WI = this.idlePreloadGeneration;
        (0, EI.b)(sI, {
          ...RI,
          AI: () => WI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (RI) {
              return Promise.reject(RI)
            }
          }
        })
      }
      loadSound(II, RI) {
        const sI = II[RI];
        if (sI) return sI;
        const QI = this.makeSound(II, RI);
        for (const eI of null !== (TI = (0, WI.v)(RI)) && void 0 !== TI ? TI : []) {
          var TI;
          II[eI] || this.makeSound(II, eI)
        }
        return QI
      }
      makeSound(II, RI) {
        (0, kI.f)(RI);
        const sI = new pI(RI);
        return sI.setGlobalVolume(qI.b.get("soundVolume")), II[RI] = sI, sI
      }
      freeSoundsAfterGame() {
        (0, bI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [RI, sI] of Object.entries(II)) !wI.b.has((0, WI.n)(RI)) && sI.loaded() && (sI.unloadOnceIdle(), delete II[RI])
      }
    }
  },
  39070: (II, RI, sI) => {
    sI.d(RI, {
      B: () => qI,
      E: () => XI,
      I: () => wI,
      K: () => kI,
      e: () => QI,
      i: () => zI,
      k: () => eI,
      m: () => JI,
      n: () => EI,
      q: () => cI,
      t: () => bI,
      v: () => TI,
      w: () => lI,
      y: () => AI
    });
    var WI = sI(2399);
    const QI = [{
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

    function TI(II) {
      return (0, WI.s)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function eI(II, RI) {
      const {
        numLines: sI,
        charsPerLine: WI
      } = QI[RI];
      return xI(II, sI, WI, !1)
    }
    const gI = 7 / 8,
      MI = .25,
      OI = 8;

    function lI(II, RI) {
      return {
        width: Math.min(II, OI) - 2 * MI,
        height: Math.min(RI, OI) - 2 * MI
      }
    }

    function AI(II, RI, sI) {
      const WI = lI(II, RI),
        {
          numLines: TI,
          charsPerLine: eI
        } = QI[sI];
      return {
        numLines: Math.max(1, Math.floor(TI / gI * WI.height)),
        charsPerLine: Math.max(1, Math.floor(eI * WI.width))
      }
    }

    function cI(II, RI, sI, WI) {
      const {
        numLines: QI,
        charsPerLine: TI
      } = AI(sI, WI, RI);
      return xI(II, QI, TI, !1)
    }
    const zI = 32e3;

    function JI(II) {
      return II.slice(0, zI)
    }
    const qI = 512e3,
      XI = 64,
      wI = qI;

    function EI(II, RI) {
      const sI = Math.max(0, wI - RI),
        WI = Math.min(qI, sI);
      return II.slice(0, WI)
    }
    const kI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      HO: {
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

    function bI(II, RI) {
      const {
        numLines: sI,
        charsPerLine: WI
      } = kI[RI];
      return xI(II, sI, WI, !1)
    }

    function xI(II, RI, sI, WI, QI) {
      (QI || WI) && (II = II.slice(0, null !== QI && void 0 !== QI ? QI : RI * sI));
      const TI = II.split("\n");
      if (TI.length > RI && TI.splice(RI, TI.length - RI), !WI)
        for (let eI = 0; eI < TI.length; eI++) {
          const II = TI[eI];
          II.length > sI && (TI[eI] = II.substring(0, sI), TI.length < RI && TI.splice(eI + 1, 0, II.substring(sI)))
        }
      return TI.join("\n")
    }
  },
  39956: (II, RI, sI) => {
    function WI(II, RI) {
      var sI, WI, QI, TI, eI, gI, MI, OI;
      return II.name === RI.name && ((null === (sI = II.attributes) || void 0 === sI || null === (WI = sI.customAttributes) || void 0 === WI ? void 0 : WI.stackKey) === (null === (QI = RI.attributes) || void 0 === QI || null === (TI = QI.customAttributes) || void 0 === TI ? void 0 : TI.stackKey) && (!0 !== (null === (eI = II.attributes) || void 0 === eI || null === (gI = eI.customAttributes) || void 0 === gI ? void 0 : gI.unstackable) && !0 !== (null === (MI = RI.attributes) || void 0 === MI || null === (OI = MI.customAttributes) || void 0 === OI ? void 0 : OI.unstackable)))
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  11395: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI
    });
    var WI = sI(11354);
    const QI = "Air",
      TI = Object.freeze(new WI.e(QI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40078: (II, RI, sI) => {
    function WI(II) {
      return II.includes("Leaf Bed")
    }

    function QI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !WI(II)
    }

    function TI(II) {
      return II.includes(" Strongbed")
    }

    function eI(II) {
      return WI(II) || QI(II) || TI(II)
    }
    sI.d(RI, {
      d: () => eI,
      g: () => WI,
      j: () => TI,
      m: () => QI
    })
  },
  40075: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(40078),
      QI = sI(11309);
    const TI = [],
      eI = [],
      gI = [],
      MI = [];
    for (const lI of Object.keys(QI.t))(0, WI.g)(lI) ? TI.push(lI) : (0, WI.m)(lI) && eI.push(lI), (0, WI.j)(lI) && gI.push(lI), (lI.includes(" Bed Head") || lI.includes(" Strongbed Head")) && MI.push(lI);
    const OI = {
      leafBeds: TI,
      woolBeds: eI,
      strongBeds: gI,
      beds: [...TI, ...eI, ...gI],
      bedHeads: MI,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8205: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      e: () => QI,
      h: () => MI,
      j: () => TI,
      m: () => OI,
      q: () => WI,
      t: () => gI
    });
    let WI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      QI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      TI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      eI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      gI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      MI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    WI.DEFAULT, WI.BOAT, QI.SPEED, WI.GLIDER, TI.DIAMOND, WI.BALLOON, eI.BLACK, WI.SLEEPING, gI.ROTATION_4, WI.RIDING_MOB, WI.CAR, MI.MOONSTONE_MINING_DRILL, WI.HOVERCRAFT;
    let OI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  },
  36555: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);