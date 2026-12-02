export const id = 79;
export const ids = [79, 187];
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
  39559: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV,
      f: () => CV
    });
    PV(36391);
    var tV = PV(70),
      pV = PV(1728),
      fV = PV(2298),
      IV = PV(2337),
      SV = PV(24),
      gV = PV(3727),
      jV = PV(39564),
      ZV = PV(39571),
      cV = PV(36374),
      bV = PV(36385),
      kV = PV(36406),
      LV = PV(1452);
    const TV = (0, tV.memo)((function() {
      var VV;
      const {
        isTouchScreen: XV,
        clientEscMenuOptions: PV,
        scriptedCameraFacing: fV,
        crosshairShownOverride: TV,
        crosshairGameView: nV
      } = (0, SV.k)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), eV = (0, gV.k)("gunshotOrigin"), sV = (0, tV.useRef)(null), YV = (0, tV.useRef)(!1), [UV, lV] = (0, tV.useState)(wV);
      (0, pV.f)("cameraZoomSet", lV), (0, tV.useEffect)((() => {
        lV(wV())
      }), []);
      const EV = (0, IV.h)("heldItemAim"),
        FV = EV.gun,
        KV = (0, kV.e)(),
        rV = (0, tV.useRef)(KV);
      rV.current = KV;
      const [WV, dV] = (0, tV.useState)(!1);
      (0, tV.useEffect)((() => (0, ZV.e)("crosshairAccuracy", CV)), []), (0, pV.f)("mouseState", (VV => {
        let {
          isDown: XV
        } = VV;
        YV.current = XV, sV.current && (sV.current.style.transform = (0, bV.e)(XV, rV.current.growOnClick)), "shapes" === rV.current.style && dV(XV)
      }));
      const aV = (0, cV.e)(XV, PV.touchActionButtons);
      return (null !== (VV = (0, jV.c)(nV, TV)) && void 0 !== VV ? VV : (0, jV.e)(EV, UV > 1, aV, eV)) ? "movement" === fV || "cursor" === fV ? null : (0, LV.jsxs)(LV.Fragment, {
        children: [FV && (0, LV.jsx)(OV, {
          custom: KV.forGuns && "shapes" === KV.style ? KV : null,
          touch: XV
        }), !FV && (0, LV.jsx)(bV.c, {
          settings: KV,
          touch: XV,
          pressRef: sV,
          pressed: "shapes" === KV.style ? WV : YV.current
        })]
      }) : null
    }));

    function wV() {
      return fV.gameBridge.lookup("cameraZoom", null)
    }
    const nV = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      eV = {
        current: null
      },
      sV = {
        current: null
      };
    let YV = 0,
      UV = 0;

    function CV(VV) {
      UV = VV, nV[0].current || eV.current || sV.current ? EV(VV) : YV = VV
    }

    function lV(VV) {
      return ((0, jV.d)(VV) - (0, jV.d)(0)) * window.innerHeight / 100
    }

    function EV(VV) {
      var XV;
      if (null === (XV = sV.current) || void 0 === XV || XV.call(sV, lV(VV)), nV[0].current) {
        const XV = `${(0,jV.d)(VV)}vh`;
        nV[0].current.style.transform = `translateX(calc(0px - ${XV}))`, nV[1].current.style.transform = `translateX(calc(0px + ${XV}))`, nV[2].current.style.transform = `translateY(calc(0px - ${XV}))`, nV[3].current.style.transform = `translateY(calc(0px + ${XV}))`
      }
      eV.current && (eV.current.style.filter = `blur(${Math.round(VV/10)}px)`)
    }

    function OV(VV) {
      let {
        custom: XV,
        touch: PV
      } = VV;
      const fV = (0, pV.j)("aimingOverlay", "none"),
        IV = "1.2vh",
        SV = "0.3vh";
      (0, tV.useEffect)((() => {
        YV && EV(YV)
      }), []);
      const gV = (0, tV.useRef)(null !== XV);
      return (0, tV.useLayoutEffect)((() => {
        var VV;
        XV ? null === (VV = sV.current) || void 0 === VV || VV.call(sV, lV(UV)) : gV.current && EV(UV);
        gV.current = null !== XV
      }), [XV]), (0, LV.jsxs)(LV.Fragment, {
        children: ["sniper" === fV && (0, LV.jsxs)("div", {
          ref: eV,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, LV.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, LV.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, LV.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, LV.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, LV.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === fV ? 0 : 1
          },
          children: [XV && (0, LV.jsx)(bV.c, {
            settings: XV,
            touch: PV,
            spreadRef: sV
          }), !XV && (0, LV.jsxs)(LV.Fragment, {
            children: [(0, LV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: IV,
                height: SV,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: nV[0]
            }), (0, LV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: IV,
                height: SV,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: nV[1]
            }), (0, LV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: SV,
                height: IV,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: nV[2]
            }), (0, LV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: SV,
                height: IV,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: nV[3]
            })]
          })]
        })]
      })
    }
  },
  36385: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV,
      e: () => LV
    });
    PV(36391);
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(36379);

    function SV(VV, XV) {
      return Math.max(1, Math.round(VV * XV))
    }

    function gV(VV, XV) {
      const PV = XV * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tV = function(VV, XV) {
          if (VV.lines) return SV(VV.lineThickness, XV) % 2;
          if (VV.dot) return SV(VV.dotSize, XV) % 2;
          return jV(VV, XV) % 2
        }(VV, XV),
        pV = ZV(VV.lineThickness * PV, tV),
        fV = SV(VV.lineLength, PV),
        IV = Math.round(VV.gap * PV),
        gV = VV.outline > 0 ? SV(VV.outline, PV) : 0,
        bV = [];
      if (VV.lines && (bV.push({
          x: pV + IV,
          y: 0,
          w: fV,
          h: pV,
          arm: "right"
        }), bV.push({
          x: -IV - fV,
          y: 0,
          w: fV,
          h: pV,
          arm: "left"
        }), bV.push({
          x: 0,
          y: pV + IV,
          w: pV,
          h: fV,
          arm: "down"
        }), VV.tStyle || bV.push({
          x: 0,
          y: -IV - fV,
          w: pV,
          h: fV,
          arm: "up"
        }), 0 === IV && bV.push({
          x: 0,
          y: 0,
          w: pV,
          h: pV
        })), VV.dot) {
        const XV = ZV(VV.dotSize * PV, tV),
          fV = VV.lines && 0 === IV && VV.dotSize > VV.lineThickness ? Math.max(XV, pV + 2) : XV,
          SV = (pV - fV) / 2;
        bV.push({
          x: SV,
          y: SV,
          w: fV,
          h: fV
        })
      }
      const kV = bV.map((VV => ({
        ...VV,
        x: VV.x - gV,
        y: VV.y - gV,
        w: VV.w + 2 * gV,
        h: VV.h + 2 * gV
      })));
      let LV = null,
        TV = null;
      if (VV.circle) {
        const XV = SV(VV.circleThickness, PV),
          fV = function(VV, XV) {
            return VV + (VV % 2 === XV ? 0 : 1)
          }(jV(VV, PV), tV),
          IV = (pV - fV) / 2;
        LV = cV(IV, fV, XV), gV > 0 && (TV = cV(IV - gV, fV + 2 * gV, XV + 2 * gV))
      }
      return {
        cell: pV,
        fills: bV,
        outlines: gV > 0 ? kV : [],
        ring: LV,
        ringOutline: TV
      }
    }

    function jV(VV, XV) {
      return Math.round(VV.circleRadius * XV * 2 + SV(VV.circleThickness, XV))
    }

    function ZV(VV, XV) {
      return Math.max(2 - XV, 2 * Math.round((VV - XV) / 2) + XV)
    }

    function cV(VV, XV, PV) {
      const tV = 2 * PV >= XV - 1;
      return {
        x: VV,
        y: VV,
        size: XV,
        border: Math.min(PV, Math.floor(XV / 2)),
        filled: tV
      }
    }
    var bV = PV(1452);
    const kV = 1.4;

    function LV(VV, XV) {
      return VV && XV ? `scale(${kV})` : "scale(1)"
    }

    function TV(VV) {
      return "classic" === VV.settings.style ? (0, bV.jsx)(eV, {
        ...VV
      }) : (0, bV.jsx)(OV, {
        ...VV
      })
    }
    const wV = .125;

    function nV(VV, XV) {
      const PV = {};
      if (VV.color !== IV.f.color && (PV.color = (0, IV.l)(VV.color)), VV.opacity !== IV.f.opacity && (PV.opacity = VV.opacity / 100), VV.outline !== IV.f.outline || VV.outlineColor !== IV.f.outlineColor) {
        const XV = VV.outline,
          tV = (0, IV.l)(VV.outlineColor);
        PV.textShadow = XV > 0 ? `-${XV}px 0 ${tV}, 0 ${XV}px ${tV}, ${XV}px 0 ${tV}, 0 -${XV}px ${tV}` : "none"
      }
      if (VV.size !== IV.f.size) {
        const tV = VV.size / 100;
        PV.fontSize = XV ? `calc(max(1.3rem, 18px) * ${tV})` : `calc(1.3rem * ${tV})`, PV.marginTop = `-${wV}em`, PV.transformOrigin = `50% calc(50% + ${wV}em)`
      }
      return PV
    }

    function eV(VV) {
      let {
        settings: XV,
        touch: PV,
        inPreview: tV,
        inEditor: fV,
        pressed: IV = !1,
        pressRef: SV
      } = VV;
      return (0, bV.jsx)("div", {
        className: pV()("Crosshair", {
          Touch: PV,
          CrosshairInPreview: tV,
          CrosshairInEditor: fV || tV
        }),
        ref: SV,
        style: {
          transform: LV(IV, XV.growOnClick),
          ...nV(XV, PV)
        },
        children: "+"
      })
    }

    function sV(VV, XV) {
      return VV / XV + "px"
    }

    function YV(VV, XV, PV, tV) {
      return {
        ...lV(VV, XV, PV),
        width: sV(VV.w, PV),
        height: sV(VV.h, PV),
        background: tV
      }
    }

    function UV(VV, XV, PV) {
      return {
        left: sV(VV.x, XV),
        top: sV(VV.y, XV),
        width: sV(VV.size, XV),
        height: sV(VV.size, XV),
        borderWidth: sV(VV.border, XV),
        borderColor: PV,
        background: VV.filled ? PV : void 0
      }
    }
    const CV = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function lV(VV, XV, PV) {
      const [tV, pV] = VV.arm ? CV[VV.arm] : [0, 0], fV = Math.round(XV * PV);
      return {
        left: sV(VV.x + tV * fV, PV),
        top: sV(VV.y + pV * fV, PV)
      }
    }

    function EV(VV) {
      return VV.arm ? {
        "data-arm": VV.arm,
        "data-x": VV.x,
        "data-y": VV.y
      } : {}
    }

    function OV(VV) {
      let {
        settings: XV,
        inPreview: PV,
        inEditor: tV,
        pressed: SV = !1,
        spread: jV,
        spreadRef: ZV
      } = VV;
      const cV = (0, fV.useRef)(null),
        {
          box: LV,
          dpr: TV
        } = function(VV) {
          const [XV, PV] = (0, fV.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, fV.useLayoutEffect)((() => {
            const XV = VV.current;
            if (!XV) return;
            const tV = () => {
              const VV = XV.getBoundingClientRect(),
                tV = window.devicePixelRatio || 1;
              PV((XV => XV.dpr === tV && XV.box.left === VV.left && XV.box.top === VV.top && XV.box.width === VV.width && XV.box.height === VV.height ? XV : {
                box: {
                  left: VV.left,
                  top: VV.top,
                  width: VV.width,
                  height: VV.height
                },
                dpr: tV
              }))
            };
            tV();
            const pV = new ResizeObserver(tV);
            return pV.observe(XV), window.addEventListener("resize", tV), window.addEventListener("scroll", tV, !0), () => {
              pV.disconnect(), window.removeEventListener("resize", tV), window.removeEventListener("scroll", tV, !0)
            }
          }), [VV]), XV
        }(cV),
        wV = (0, fV.useRef)(TV);
      wV.current = TV;
      const nV = gV(XV, TV, SV && XV.growOnClick ? kV : 1),
        eV = function(VV, XV, PV) {
          const tV = Math.round((VV.left + VV.width / 2) * PV - XV / 2),
            pV = Math.round((VV.top + VV.height / 2) * PV - XV / 2);
          return {
            x: tV / PV - VV.left,
            y: pV / PV - VV.top
          }
        }(LV, nV.cell, TV),
        sV = (0, IV.l)(XV.color),
        CV = (0, IV.l)(XV.outlineColor),
        OV = (0, fV.useRef)(0);
      (0, fV.useLayoutEffect)((() => {
        if (ZV) return ZV.current = VV => {
          var XV;
          OV.current = VV, null === (XV = cV.current) || void 0 === XV || XV.querySelectorAll("[data-arm]").forEach((XV => {
            Object.assign(XV.style, lV(function(VV) {
              return {
                x: Number(VV.dataset.x),
                y: Number(VV.dataset.y),
                arm: VV.dataset.arm
              }
            }(XV), VV, wV.current))
          }))
        }, () => {
          ZV.current = null
        }
      }), [ZV]);
      const FV = null !== jV && void 0 !== jV ? jV : OV.current;
      return (0, bV.jsx)("div", {
        ref: cV,
        className: pV()("CrosshairShapes", {
          CrosshairInPreview: PV,
          CrosshairInEditor: tV || PV,
          CrosshairSpreads: void 0 !== ZV
        }),
        children: (0, bV.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: eV.x,
            top: eV.y,
            opacity: XV.opacity / 100
          },
          children: (0, bV.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [nV.ringOutline && (0, bV.jsx)("div", {
              className: "CrosshairRing",
              style: UV(nV.ringOutline, TV, CV)
            }), nV.outlines.map(((VV, XV) => (0, bV.jsx)("div", {
              className: "CrosshairPart",
              ...EV(VV),
              style: YV(VV, FV, TV, CV)
            }, `o${XV}`))), nV.ring && (0, bV.jsx)("div", {
              className: "CrosshairRing",
              style: UV(nV.ring, TV, sV)
            }), nV.fills.map(((VV, XV) => (0, bV.jsx)("div", {
              className: "CrosshairPart",
              ...EV(VV),
              style: YV(VV, FV, TV, sV)
            }, `f${XV}`)))]
          })
        })
      })
    }
  },
  36399: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      e: () => wV,
      i: () => TV
    });
    var tV = PV(36379);
    const pV = "XH1-",
      fV = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      IV = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      SV = ["color", "outlineColor"],
      gV = 1 + 3 * SV.length + IV.length + 1,
      jV = Math.ceil(8 * gV / Math.log2(62)),
      ZV = pV.length + jV;

    function cV(VV) {
      let XV = 90;
      for (const PV of VV) XV = 31 * XV + PV & 255;
      return XV
    }
    const bV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      kV = BigInt(bV.length);

    function LV(VV, XV) {
      let PV = 0n;
      for (const pV of VV) {
        const VV = bV.indexOf(pV);
        if (VV < 0) return null;
        PV = PV * kV + BigInt(VV)
      }
      if (PV >> BigInt(8 * XV) !== 0n) return null;
      const tV = [];
      for (let pV = 0; pV < XV; pV++) tV.unshift(Number(0xffn & PV)), PV >>= 8n;
      return tV
    }

    function TV(VV) {
      let XV = "shapes" === VV.style ? 1 : 0;
      fV.forEach(((PV, tV) => {
        VV[PV] && (XV |= 1 << tV + 1)
      }));
      const PV = [XV];
      for (const pV of SV) {
        const XV = (0, tV.j)(pV, VV[pV]);
        PV.push(XV >> 16 & 255, XV >> 8 & 255, 255 & XV)
      }
      for (const pV of IV) {
        const {
          min: XV,
          step: fV
        } = tV.d[pV];
        PV.push(Math.round(((0, tV.j)(pV, VV[pV]) - XV) / fV))
      }
      return PV.push(cV(PV)), pV + function(VV, XV) {
        let PV = 0n;
        for (const pV of VV) PV = PV << 8n | BigInt(pV);
        let tV = "";
        for (let pV = 0; pV < XV; pV++) tV = bV[Number(PV % kV)] + tV, PV /= kV;
        return tV
      }(PV, jV)
    }

    function wV(VV) {
      for (const XV of VV.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${jV}})`, "gi"))) {
        const VV = nV(LV(XV[1], gV));
        if (VV) return VV
      }
      return null
    }

    function nV(VV) {
      if (!VV || VV.length !== gV || cV(VV.slice(0, -1)) !== VV[VV.length - 1]) return null;
      const XV = VV[0],
        PV = {
          ...tV.f,
          style: 1 & XV ? "shapes" : "classic"
        };
      fV.forEach(((VV, tV) => {
        PV[VV] = 0 !== (XV & 1 << tV + 1)
      }));
      let pV = 1;
      for (const tV of SV) PV[tV] = VV[pV] << 16 | VV[pV + 1] << 8 | VV[pV + 2], pV += 3;
      for (const fV of IV) {
        const {
          min: XV,
          step: IV
        } = tV.d[fV];
        PV[fV] = (0, tV.j)(fV, XV + VV[pV] * IV), pV++
      }
      return PV
    }
  },
  36379: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => pV,
      j: () => fV,
      l: () => jV,
      p: () => gV,
      s: () => ZV,
      v: () => SV,
      z: () => IV
    });
    const tV = {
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
      pV = Object.freeze({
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

    function fV(VV, XV) {
      var PV;
      const {
        min: fV,
        max: IV,
        step: SV
      } = tV[VV];
      if (!Number.isFinite(XV)) return pV[VV];
      const gV = (null !== (PV = String(SV).split(".")[1]) && void 0 !== PV ? PV : "").length,
        jV = Number((Math.round(XV / SV) * SV).toFixed(gV));
      return Math.min(IV, Math.max(fV, jV))
    }

    function IV(VV, XV, PV) {
      const tV = "number" === typeof PV ? fV(XV, PV) : PV;
      return {
        ...VV,
        [XV]: tV
      }
    }

    function SV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(pV).every((tV => PV.includes(tV) || VV[tV] === XV[tV]))
    }

    function gV(VV) {
      return SV(VV, pV)
    }

    function jV(VV) {
      return `#${VV.toString(16).padStart(6,"0")}`
    }

    function ZV(VV) {
      const XV = /^#?([0-9a-f]{6})$/i.exec(VV.trim());
      return XV ? parseInt(XV[1], 16) : null
    }
  },
  36406: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => cV,
      e: () => bV
    });
    var tV = PV(70),
      pV = PV(42),
      fV = PV(36399),
      IV = PV(36379);
    const SV = "crosshairCode";
    let gV = null;
    const jV = new Set;

    function ZV() {
      if (null === gV) {
        var VV;
        const XV = pV.l.getItem(SV);
        gV = null !== (VV = "string" === typeof XV ? (0, fV.e)(XV) : null) && void 0 !== VV ? VV : IV.f
      }
      return gV
    }

    function cV(VV) {
      gV = VV, (0, IV.p)(VV) ? pV.l.removeItem(SV) : pV.l.setItem(SV, (0, fV.i)(VV));
      for (const XV of jV) XV()
    }

    function bV() {
      const [VV, XV] = (0, tV.useState)(ZV);
      return (0, tV.useEffect)((() => {
        const VV = () => {
          XV(ZV())
        };
        return VV(), PV = VV, jV.add(PV), () => {
          jV.delete(PV)
        };
        var PV
      }), []), VV
    }
  },
  10725: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => IV
    });
    var tV = PV(207);
    class pV {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(VV) || this.marks.set(VV, XV)
      }
      marked() {
        return tV.S.flatMap((VV => {
          var XV;
          const PV = null !== (XV = this.marks.get(VV)) && void 0 !== XV ? XV : fV.marks.get(VV);
          return void 0 === PV ? [] : [
            [VV, PV]
          ]
        }))
      }
    }
    const fV = new pV;

    function IV(VV) {
      fV.mark(VV)
    }
  },
  39564: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV) {
      return !(PV && !VV.aimable) && (!XV || VV.gun && "head" !== tV)
    }

    function pV(VV) {
      return Math.max(.1 * VV, 1)
    }

    function fV(VV, XV) {
      return !VV && XV
    }
    PV.d(XV, {
      c: () => fV,
      d: () => pV,
      e: () => tV
    })
  },
  39571: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      e: () => IV
    });
    let tV = null;
    const pV = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      fV = {
        crosshairAccuracy: VV => {
          const XV = pV.crosshairAccuracy.at(-1);
          XV ? XV.hook(VV) : tV = VV
        },
        turnDamageIndicators: VV => {
          var XV;
          null === (XV = pV.turnDamageIndicators.at(-1)) || void 0 === XV || XV.hook(VV)
        },
        turnSoundCues: VV => {
          var XV;
          null === (XV = pV.turnSoundCues.at(-1)) || void 0 === XV || XV.hook(VV)
        }
      };

    function IV(VV, XV) {
      const PV = {
          hook: XV
        },
        IV = pV[VV];
      if (IV.push(PV), "crosshairAccuracy" === VV && null !== tV) {
        const VV = tV;
        tV = null, fV.crosshairAccuracy(VV)
      }
      return () => {
        const VV = IV.indexOf(PV); - 1 !== VV && IV.splice(VV, 1)
      }
    }

    function SV() {
      return fV
    }
  },
  36374: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      e: () => pV
    });
    var tV = PV(24);

    function pV(VV, XV) {
      return VV && !XV
    }

    function fV() {
      return pV(tV.b.get("isTouchScreen"), tV.b.get("clientEscMenuOptions").touchActionButtons)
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
  39230: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      f: () => jV,
      i: () => IV,
      j: () => SV
    });
    var tV = PV(674),
      pV = PV(2718);

    function fV(VV) {
      return VV === (0, pV.f)().QJ ? (0, pV.f)().GJ : VV
    }

    function IV(VV, XV) {
      const PV = fV(XV);
      return String(PV) === String(VV.GJ) ? VV.GJ : PV
    }

    function SV(VV) {
      return !(0, tV.K)(VV) && fV(VV) === (0, pV.f)().GJ
    }
    const gV = "gravity";

    function jV() {
      return (0, pV.f)().physics[gV][1]
    }
  },
  39337: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      InGameUi: () => OV.c,
      LobbyLeaderboard: () => dV.d,
      loadCharacterCustomisationUI: () => aV,
      loadCharacterPreview: () => iV,
      loadGameAheadOfCode: () => WV,
      matchmakeAndPlay: () => DV,
      matchmakeForAhead: () => SV.g,
      setUpGame: () => zV
    });
    var tV = PV(1403),
      pV = PV(185),
      fV = PV(24),
      IV = PV(39345),
      SV = PV(39349),
      gV = PV(2323),
      jV = PV(39373);

    function ZV() {
      return !1 !== gV.c.get("canCustomiseChar")
    }
    let cV = !1;
    var bV = PV(1559),
      kV = PV(6017),
      LV = PV(1406),
      TV = PV(278),
      wV = PV(5377),
      nV = PV(6015),
      eV = PV(10719);

    function sV() {
      return function(VV) {
        var XV;
        return !0 !== (null === VV || void 0 === VV ? void 0 : VV.saveData) && !/2g$/.test(null !== (XV = null === VV || void 0 === VV ? void 0 : VV.effectiveType) && void 0 !== XV ? XV : "")
      }(navigator.connection)
    }

    function YV() {
      return {
        joinStarted: nV.b,
        language: LV.h.get().getCurrentLanguageCode()
      }
    }

    function UV() {
      return new Promise((VV => {
        (0, kV.y)(VV)
      }))
    }

    function CV() {
      (0, nV.b)() || (0, eV.loadWasmPlayAhead)().catch((VV => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", VV)
      }))
    }
    var lV = PV(5249),
      EV = PV(936);
    var OV = PV(39384),
      FV = PV(366),
      KV = PV(1516);
    let rV = null;

    function WV(VV, XV) {
      (rV ??= (0, KV.k)(FV.q).then((VV => !0 === VV), (() => !1)), rV).then((async PV => {
        if (!PV || !XV()) return;
        const tV = await (0, eV.loadWasmPlay)();
        XV() && tV.loadGameAheadOfCode(VV, XV)
      })).catch((() => {}))
    }
    var dV = PV(39888);

    function aV() {
      return PV.e(244).then((() => PV(55063)))
    }

    function iV() {
      return PV.e(628).then((() => PV(55068)))
    }
    async function zV() {
      return await async function() {
        if ((0, kV.h)()) {
          if (sV()) try {
            await (0, kV.u)("wasm loads ahead");
            const VV = await (0, eV.importClientLoad)();
            await Promise.race([VV.startLoadAheadOfJoin(YV()), UV()]), await (0, kV.u)("wasm previews");
            const {
              pagePreviews: XV
            } = await Promise.all([PV.e(174), PV.e(95), PV.e(236), PV.e(256), PV.e(157), PV.e(259), PV.e(156), PV.e(98), PV.e(235), PV.e(97), PV.e(53), PV.e(258), PV.e(76)]).then((() => PV(55076)));
            XV().prefetch((0, kV.h)() ? kV.u : void 0)
          } catch (VV) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", VV)
          }
          await UV()
        }
      }(), (0, eV.loadWasmPreviews)()
    }
    cV || (cV = !0, document.addEventListener("keydown", (VV => {
      (0, jV.e)(VV, ZV)
    }))), sV() && (0, wV.d)((() => {
      (0, nV.b)() || (0, eV.importClientLoad)().then((async VV => {
        if ((0, nV.b)()) return;
        const XV = VV.startLoadAheadOfJoin(YV());
        (0, TV.c)((() => {
          (0, nV.b)() || VV.probeWebgl2AheadOfJoin()
        })), await XV, (0, TV.c)(CV)
      }), (VV => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", VV)
      }))
    }));
    const uV = fV.b.get("router");
    null === uV ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(XV) {
      if ((0, EV.g)(XV.state.location.pathname)) return void(0, eV.loadWasmPlay)().catch((() => {}));
      const PV = XV.subscribe((tV => {
        (0, EV.g)(tV.location.pathname) && (PV(), (0, lV.d)().then((() => {
          VV(XV)
        })))
      }))
    }(uV), (0, IV.c)();
    const vV = (0, SV.e)((async function(VV, XV) {
      let {
        place: PV,
        userContext: fV,
        direct: IV,
        matchedAt: SV,
        rematch: gV
      } = VV;
      const jV = IV ? 1 / 0 : SV;
      let ZV;
      try {
        ZV = await (0, eV.loadWasmPlay)()
      } catch (cV) {
        return console.error("The wasm client did not load:", cV), (0, bV.n)({
          websocketUrl: null
        }), tV.b.errorWithCode(String(cV), pV.m.CONNECT_TO_GAME_SERVER, {
          error: cV,
          severity: XV.aborted ? "low" : "medium",
          iV: XV.aborted
        })
      }
      return ZV.playWasmGame({
        userContext: fV,
        place: PV,
        matchedAt: jV,
        rematch: gV
      }, XV)
    }));

    function DV() {
      return (0, eV.loadWasmPlay)().catch((() => {})), vV(...arguments)
    }
  },
  10719: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      importClientLoad: () => cV,
      loadWasmPlay: () => LV,
      loadWasmPlayAhead: () => TV,
      loadWasmPreviews: () => wV
    });
    var tV = PV(4986),
      pV = PV(3369),
      fV = PV(2625),
      IV = PV(5986),
      SV = PV(5337),
      gV = PV(6015),
      jV = PV(10725);
    let ZV = null;

    function cV() {
      return Promise.all([PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(262), PV.e(75)]).then((() => PV(43972)))
    }

    function bV() {
      return Promise.all([PV.e(92), PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(235), PV.e(183), PV.e(258), PV.e(110), PV.e(245), PV.e(262), PV.e(80)]).then((() => PV(43993)))
    }

    function kV() {
      Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(112), PV.e(109), PV.e(322), PV.e(222), PV.e(295), PV.e(260), PV.e(245), PV.e(58)]).then((() => PV(44113))).catch((() => {}))
    }

    function LV() {
      return IV.d.cancelDownloadForJoin(), (0, SV.b)(), (0, pV.d)(), (0, gV.f)(), (0, fV.h)(), kV(), cV().then((VV => {
        let {
          startJoinLoad: XV
        } = VV;
        XV()
      }), (() => {})), ZV ??= bV().then((VV => ((0, jV.e)("phase_chunk"), VV.startWasmPlay(), (0, jV.e)("phase_start"), VV.followPageUiPack((VV => {
        tV.e.showGamePack(VV)
      })), VV)), (VV => {
        throw ZV = null, VV
      })), ZV
    }

    function TV() {
      return kV(), PV.e(131).then((() => PV(44150))).catch((() => {})), bV().then((() => {
        (0, jV.e)("phase_chunk")
      }))
    }

    function wV() {
      return bV().then((VV => {
        VV.startWasmPreviews(), VV.prefetchWasmPreviews()
      }))
    }
  },
  39358: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      h: () => ZV,
      k: () => kV,
      l: () => cV
    });
    var tV = PV(411),
      pV = PV(715),
      fV = PV(725),
      IV = PV(42);
    const SV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      gV = "playSessionGameNameWithVariation",
      jV = "wasMatchmakePlayer";

    function ZV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      (0, fV.h)(VV, SV)
    }

    function cV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).setItem(jV, !0)
    }

    function bV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      return (0, fV.c)(VV, SV)
    }

    function kV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV.p;
      const PV = (0, fV.c)(XV, SV),
        ZV = function(VV) {
          const XV = VV.getItem(gV);
          return "string" !== typeof XV ? null : XV
        }(XV),
        cV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).getItem(jV)
        }(XV);
      let bV;
      return bV = null !== PV && null !== ZV && (0, fV.d)(XV, SV) && function(VV, XV, PV) {
          const pV = (0, tV.bc)(VV),
            fV = (0, tV.bc)(XV),
            IV = (0, tV.Vb)(VV),
            SV = (0, tV.Vb)(XV);
          return !(pV !== fV || !PV) || pV === fV && IV === SV
        }(ZV, VV, cV) ? PV : (0, pV.f)(), (0, fV.l)(XV, SV, bV), XV.setItem(gV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).removeItem(jV)
        }(XV), bV
    }
  },
  39352: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => CV,
      d: () => lV
    });
    var tV = PV(1232),
      pV = PV(230),
      fV = PV(405),
      IV = PV(676),
      SV = PV(3314),
      gV = PV(411),
      jV = PV(1236),
      ZV = PV(701),
      cV = PV(749),
      bV = PV(5834),
      kV = PV(112),
      LV = PV(146),
      TV = PV(2068),
      wV = PV(124),
      nV = PV(39358),
      eV = PV(42),
      sV = PV(717),
      YV = PV(682),
      UV = PV(38967);

    function CV() {
      var VV, XV;
      return [...null !== (VV = navigator.languages) && void 0 !== VV ? VV : [null !== (XV = navigator.language) && void 0 !== XV ? XV : "none"], "en-Gb"]
    }

    function lV(VV, XV, PV, lV, EV) {
      const OV = (0, tV.k)(XV) ? (0, tV.p)(XV) : null,
        FV = VV.isLoggedIn() && void 0 !== (0, pV.b)(fV.p, LV.siteUsed) ? (0, YV.e)() : null,
        KV = {
          cookies: (0, TV.getAllCookiesForGameNameWithVariation)(XV),
          isMobile: (0, kV.isMobile)(),
          isUsingCustomGameTexturePack: null !== OV && EV(OV),
          generalCookies: {
            joinDiscord: !!eV.l.getItem("DiscordPressed"),
            newGo: bV.b,
            ...VV.getMetricsCookies(),
            trafficCode: lV,
            compliance: kV.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, kV.getBrowserName)(),
            version: (0, kV.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, kV.getPlatformType)(),
            deviceType: (0, wV.c)()
          },
          isLoggedIn: VV.isLoggedIn(),
          lobbyName: PV,
          languages: CV(),
          version: IV.c,
          siteUsed: LV.siteUsed,
          subsiteUsed: LV.subsiteUsed,
          playSessionId: (0, nV.k)(XV),
          visitSessionId: (0, sV.getVisitSessionId)(),
          clientReason: ZV.v.reason,
          budgetBasis: (0, UV.k)(),
          utcOffsetMinutes: (0, SV.j)(),
          ...null !== cV.p && {
            diagClaim: cV.p.claimId
          },
          ...null !== FV && {
            webGpuLoss: FV
          }
        };
      return null !== OV && (0, gV.Wc)(OV) ? (KV.lobbyName = (0, tV.h)(OV, (0, tV.l)(XV), PV), {
        roomName: `classic_${jV.f}`,
        joinOptions: KV
      }) : {
        roomName: XV,
        joinOptions: KV
      }
    }
  },
  39210: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => OV
    });
    var tV = PV(39215),
      pV = PV(219),
      fV = PV(6303),
      IV = PV(39218),
      SV = PV(39224),
      gV = PV(39278),
      jV = PV(39230),
      ZV = PV(420),
      cV = PV.n(ZV),
      bV = PV(2718),
      kV = PV(39269),
      LV = PV(32),
      TV = PV(24),
      wV = PV(39232),
      nV = PV(39238),
      eV = PV(39244),
      sV = PV(39248),
      YV = PV(39254),
      UV = PV(39261);
    const CV = new Set(["note"]);
    const lV = {
      stop: () => lV,
      fade: () => lV,
      rate: () => lV,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => lV,
      setPannerAttr: () => lV,
      setPosition: () => lV
    };
    class EV {
      constructor(VV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new gV.f, this._howl = (0, SV.countDecodesAs)(new fV.Howl({
          src: [...(0, tV.y)(VV).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = this._howl.play(IV.e);
        VV && this._howl.loop(!0, XV);
        let PV = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), XV);
        const tV = {
          stop: () => {
            var VV;
            return null === (VV = this.liveHowl()) || void 0 === VV || VV.stop(XV), tV
          },
          fade: (VV, PV, pV) => {
            var fV;
            return null === (fV = this.liveHowl()) || void 0 === fV || fV.fade(VV, PV, pV, XV), tV
          },
          rate: VV => {
            var PV;
            return null === (PV = this.liveHowl()) || void 0 === PV || PV.rate(VV, XV), tV
          },
          stopsAtOnce: () => this._howl.playing(XV) && !this._howl._playLock,
          isAlive: () => {
            const VV = this._howl._soundById(XV);
            return !this._loadFailed && !!VV && !VV._ended
          },
          getDurationMs: () => this._howl._soundById(XV) ? 1e3 * this._howl.duration(XV) / this._howl.rate(XV) : 0,
          getVolume: () => PV * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => PV,
          setRelativeVolume: VV => {
            var pV;
            if (VV > 1) throw new Error("Volume should be <= 1");
            return PV = TV.b.get("soundOnFromAd") ? VV : 0, null === (pV = this.liveHowl()) || void 0 === pV || pV.volume(Math.min(1, PV * this._volumeMultiplier.getTotalMultipliedVal()), XV), tV
          },
          setPannerAttr: VV => {
            let {
              coneInnerAngle: PV,
              coneOuterAngle: pV = 360,
              coneOuterGain: fV,
              distanceModel: IV,
              maxDistance: SV,
              panningModel: gV,
              refDistance: jV,
              rolloffFactor: ZV
            } = VV;
            return this._setPannerAttr({
              id: XV,
              coneInnerAngle: PV,
              coneOuterAngle: pV,
              coneOuterGain: fV,
              distanceModel: IV,
              maxDistance: SV,
              panningModel: gV,
              refDistance: jV,
              rolloffFactor: ZV
            }), tV
          },
          setPosition: VV => {
            var PV;
            return null === (PV = this.liveHowl()) || void 0 === PV || PV.pos(VV[2], VV[1], VV[0], XV), tV
          }
        };
        return tV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
      _setPannerAttr(VV) {
        let {
          id: XV,
          coneInnerAngle: PV = 360,
          coneOuterAngle: tV = 360,
          coneOuterGain: pV = 0,
          distanceModel: fV = "inverse",
          maxDistance: IV = 1e3,
          panningModel: SV = "HRTF",
          refDistance: gV = kV.i,
          rolloffFactor: jV = 1
        } = VV;
        const ZV = this.liveHowl();
        if (null === ZV) return;
        ZV.pannerAttr({
          coneOuterAngle: tV
        }, XV);
        const cV = {
          coneInnerAngle: PV,
          coneOuterAngle: tV,
          coneOuterGain: pV,
          distanceModel: fV,
          maxDistance: IV,
          panningModel: SV,
          refDistance: gV,
          rolloffFactor: jV
        };
        ZV.pannerAttr(cV, XV)
      }
    }
    const OV = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new wV.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, LV.j.subscribe("appManagerUpdated|soundVolume", (VV => {
          const XV = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const PV of XV) PV.setGlobalVolume(VV)
        }))
      }
      play(VV, XV) {
        var PV;
        let fV, IV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (PV = (0, bV.f)()) || void 0 === PV ? void 0 : PV.GJ,
          SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kV.h,
          gV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV.i,
          ZV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var LV;
        (0, bV.f)() ? fV = !!Array.isArray(IV) || (0, jV.e)(IV) !== (null === (LV = (0, bV.f)()) || void 0 === LV ? void 0 : LV.GJ): fV = !1;
        const TV = (0, tV.o)(VV),
          nV = this.loadSound(fV ? this.spatialSounds : this.stereoSounds, VV);
        if (!fV) {
          const VV = nV.play(ZV);
          return VV.setRelativeVolume(XV), VV
        }
        const eV = (0, bV.f)(),
          sV = Array.isArray(IV) ? IV : eV.QE.jU(IV),
          YV = eV.QE.jU(eV.GJ);
        if (!sV || cV().sqrDist(sV, YV) > SV * SV) return lV;
        let EV;
        if (!ZV) {
          if (!this.spatialVoices.admit({
              group: CV.has(TV) ? null : (0, wV.i)(VV),
              loudness: (0, wV.g)(XV, cV().FI(sV, YV), gV),
              startMs: performance.now(),
              getDurationMs: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.getDurationMs()) && void 0 !== VV ? VV : 0
              },
              isAlive: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.isAlive()) && void 0 !== VV && VV
              },
              canStop: () => {
                var VV, XV;
                return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.stopsAtOnce()) && void 0 !== VV && VV
              },
              stop: () => {
                var VV;
                null === (VV = EV) || void 0 === VV || VV.stop()
              }
            })) return lV
        }
        return EV = nV.play(ZV), EV.setRelativeVolume(XV), EV.setPannerAttr({
          refDistance: gV
        }), EV.setPosition([sV[0], sV[1] + pV.e.Ln * pV.e.playerEyeToHeightRatio, sV[2]]), !ZV && (0, UV.g)() && (0, UV.d)(TV, VV, sV[0] - YV[0], sV[2] - YV[2]), EV
      }
      preload(VV) {
        const XV = (0, tV.t)(VV) ? [VV] : (0, tV.C)(VV);
        if (0 === XV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const PV of XV) this.loadSound(this.stereoSounds, PV)
      }
      preloadAtIdle(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sV.d;
        const PV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const pV of PV) this.idlePreloads.add(pV);
        const tV = this.idlePreloadGeneration;
        (0, eV.e)(PV, {
          ...XV,
          iV: () => tV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (XV) {
              return Promise.reject(XV)
            }
          }
        })
      }
      loadSound(VV, XV) {
        const PV = VV[XV];
        if (PV) return PV;
        const pV = this.makeSound(VV, XV);
        for (const IV of null !== (fV = (0, tV.x)(XV)) && void 0 !== fV ? fV : []) {
          var fV;
          VV[IV] || this.makeSound(VV, IV)
        }
        return pV
      }
      makeSound(VV, XV) {
        (0, sV.e)(XV);
        const PV = new EV(XV);
        return PV.setGlobalVolume(TV.b.get("soundVolume")), VV[XV] = PV, PV
      }
      freeSoundsAfterGame() {
        (0, YV.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const VV of [this.stereoSounds, this.spatialSounds])
          for (const [XV, PV] of Object.entries(VV)) !nV.c.has((0, tV.o)(XV)) && PV.loaded() && (PV.unloadOnceIdle(), delete VV[XV])
      }
    }
  },
  38882: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => TV,
      B: () => wV,
      E: () => nV,
      F: () => sV,
      d: () => pV,
      g: () => kV,
      i: () => IV,
      l: () => LV,
      m: () => eV,
      p: () => bV,
      q: () => YV,
      s: () => fV,
      v: () => ZV,
      x: () => cV
    });
    var tV = PV(2263);
    const pV = [{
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

    function fV(VV) {
      return (0, tV.t)(VV.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function IV(VV, XV) {
      const {
        numLines: PV,
        charsPerLine: tV
      } = pV[XV];
      return UV(VV, PV, tV, !1)
    }
    const SV = 7 / 8,
      gV = .25,
      jV = 8;

    function ZV(VV, XV) {
      return {
        width: Math.min(VV, jV) - 2 * gV,
        height: Math.min(XV, jV) - 2 * gV
      }
    }

    function cV(VV, XV, PV) {
      const tV = ZV(VV, XV),
        {
          numLines: fV,
          charsPerLine: IV
        } = pV[PV];
      return {
        numLines: Math.max(1, Math.floor(fV / SV * tV.height)),
        charsPerLine: Math.max(1, Math.floor(IV * tV.width))
      }
    }

    function bV(VV, XV, PV, tV) {
      const {
        numLines: pV,
        charsPerLine: fV
      } = cV(PV, tV, XV);
      return UV(VV, pV, fV, !1)
    }
    const kV = 32e3;

    function LV(VV) {
      return VV.slice(0, kV)
    }
    const TV = 512e3,
      wV = 64,
      nV = TV;

    function eV(VV, XV) {
      const PV = Math.max(0, nV - XV),
        tV = Math.min(TV, PV);
      return VV.slice(0, tV)
    }
    const sV = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      HI: {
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

    function YV(VV, XV) {
      const {
        numLines: PV,
        charsPerLine: tV
      } = sV[XV];
      return UV(VV, PV, tV, !1)
    }

    function UV(VV, XV, PV, tV, pV) {
      (pV || tV) && (VV = VV.slice(0, null !== pV && void 0 !== pV ? pV : XV * PV));
      const fV = VV.split("\n");
      if (fV.length > XV && fV.splice(XV, fV.length - XV), !tV)
        for (let IV = 0; IV < fV.length; IV++) {
          const VV = fV[IV];
          VV.length > PV && (fV[IV] = VV.substring(0, PV), fV.length < XV && fV.splice(IV + 1, 0, VV.substring(PV)))
        }
      return fV.join("\n")
    }
  },
  39700: (VV, XV, PV) => {
    function tV(VV, XV) {
      var PV, tV, pV, fV, IV, SV, gV, jV;
      return VV.name === XV.name && ((null === (PV = VV.attributes) || void 0 === PV || null === (tV = PV.customAttributes) || void 0 === tV ? void 0 : tV.stackKey) === (null === (pV = XV.attributes) || void 0 === pV || null === (fV = pV.customAttributes) || void 0 === fV ? void 0 : fV.stackKey) && (!0 !== (null === (IV = VV.attributes) || void 0 === IV || null === (SV = IV.customAttributes) || void 0 === SV ? void 0 : SV.unstackable) && !0 !== (null === (gV = XV.attributes) || void 0 === gV || null === (jV = gV.customAttributes) || void 0 === jV ? void 0 : jV.unstackable)))
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  11134: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      d: () => fV
    });
    var tV = PV(11101);
    const pV = "Air",
      fV = Object.freeze(new tV.h(pV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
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
  7922: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => pV,
      i: () => gV,
      m: () => fV,
      n: () => jV,
      o: () => tV,
      s: () => SV
    });
    let tV = function(VV) {
        return VV[VV.DEFAULT = 0] = "DEFAULT", VV[VV.BOAT = 1] = "BOAT", VV[VV.GLIDER = 2] = "GLIDER", VV[VV.BALLOON = 3] = "BALLOON", VV[VV.SLEEPING = 4] = "SLEEPING", VV[VV.RIDING_MOB = 5] = "RIDING_MOB", VV[VV.CAR = 6] = "CAR", VV[VV.HOVERCRAFT = 7] = "HOVERCRAFT", VV
      }({}),
      pV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.OBSIDIAN = 1] = "OBSIDIAN", VV[VV.SPEED = 2] = "SPEED", VV
      }({}),
      fV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.IRON = 1] = "IRON", VV[VV.GOLD = 2] = "GOLD", VV[VV.DIAMOND = 3] = "DIAMOND", VV
      }({}),
      IV = function(VV) {
        return VV[VV.YELLOW = 0] = "YELLOW", VV[VV.WHITE = 1] = "WHITE", VV[VV.RED = 2] = "RED", VV[VV.PURPLE = 3] = "PURPLE", VV[VV.PINK = 4] = "PINK", VV[VV.ORANGE = 5] = "ORANGE", VV[VV.MAGENTA = 6] = "MAGENTA", VV[VV.LIME = 7] = "LIME", VV[VV.LIGHT_GRAY = 8] = "LIGHT_GRAY", VV[VV.LIGHT_BLUE = 9] = "LIGHT_BLUE", VV[VV.GREEN = 10] = "GREEN", VV[VV.GRAY = 11] = "GRAY", VV[VV.CYAN = 12] = "CYAN", VV[VV.BROWN = 13] = "BROWN", VV[VV.BLUE = 14] = "BLUE", VV[VV.BLACK = 15] = "BLACK", VV
      }({}),
      SV = function(VV) {
        return VV[VV.ROTATION_1 = 0] = "ROTATION_1", VV[VV.ROTATION_2 = 1] = "ROTATION_2", VV[VV.ROTATION_3 = 2] = "ROTATION_3", VV[VV.ROTATION_4 = 3] = "ROTATION_4", VV
      }({}),
      gV = function(VV) {
        return VV[VV.KART = 0] = "KART", VV[VV.OFF_ROADER = 1] = "OFF_ROADER", VV[VV.CAR = 2] = "CAR", VV[VV.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", VV[VV.ARMORED_CAR = 4] = "ARMORED_CAR", VV[VV.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", VV[VV.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", VV[VV.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", VV
      }({});
    tV.DEFAULT, tV.BOAT, pV.SPEED, tV.GLIDER, fV.DIAMOND, tV.BALLOON, IV.BLACK, tV.SLEEPING, SV.ROTATION_4, tV.RIDING_MOB, tV.CAR, gV.MOONSTONE_MINING_DRILL, tV.HOVERCRAFT;
    let jV = function(VV) {
      return VV[VV.NORMAL = 0] = "NORMAL", VV[VV.GLIDING = 1] = "GLIDING", VV[VV.FLOATING = 2] = "FLOATING", VV
    }({})
  },
  36391: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);