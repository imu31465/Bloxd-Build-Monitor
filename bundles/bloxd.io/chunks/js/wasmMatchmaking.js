export const id = 76;
export const ids = [76, 185];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  38774: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => rC,
      c: () => nC
    });
    lC(35784);
    var oC = lC(81),
      aC = lC(1692),
      PC = lC(2215),
      AC = lC(2256),
      KC = lC(22),
      LC = lC(3564),
      vC = lC(38783),
      bC = lC(38785),
      cC = lC(35772),
      hC = lC(35778),
      kC = lC(35797),
      QC = lC(1431);
    const rC = (0, oC.memo)((function() {
      var CC;
      const {
        isTouchScreen: DC,
        clientEscMenuOptions: lC,
        scriptedCameraFacing: PC,
        crosshairShownOverride: rC,
        crosshairGameView: iC
      } = (0, KC.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), XC = (0, LC.h)("gunshotOrigin"), RC = (0, oC.useRef)(null), EC = (0, oC.useRef)(!1), [xC, wC] = (0, oC.useState)(yC);
      (0, aC.h)("cameraZoomSet", wC), (0, oC.useEffect)((() => {
        wC(yC())
      }), []);
      const uC = (0, AC.g)("heldItemAim"),
        SC = uC.gun,
        BC = (0, kC.h)(),
        sC = (0, oC.useRef)(BC);
      sC.current = BC;
      const [ZC, UC] = (0, oC.useState)(!1);
      (0, oC.useEffect)((() => (0, bC.d)("crosshairAccuracy", nC)), []), (0, aC.h)("mouseState", (CC => {
        let {
          isDown: DC
        } = CC;
        EC.current = DC, RC.current && (RC.current.style.transform = (0, hC.d)(DC, sC.current.growOnClick)), "shapes" === sC.current.style && UC(DC)
      }));
      const TC = (0, cC.d)(DC, lC.touchActionButtons);
      return (null !== (CC = (0, vC.e)(iC, rC)) && void 0 !== CC ? CC : (0, vC.j)(uC, xC > 1, TC, XC)) ? "movement" === PC || "cursor" === PC ? null : (0, QC.jsxs)(QC.Fragment, {
        children: [SC && (0, QC.jsx)(jC, {
          custom: BC.forGuns && "shapes" === BC.style ? BC : null,
          touch: DC
        }), !SC && (0, QC.jsx)(hC.c, {
          settings: BC,
          touch: DC,
          pressRef: RC,
          pressed: "shapes" === BC.style ? ZC : EC.current
        })]
      }) : null
    }));

    function yC() {
      return PC.gameBridge.lookup("cameraZoom", null)
    }
    const iC = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      XC = {
        current: null
      },
      RC = {
        current: null
      };
    let EC = 0,
      xC = 0;

    function nC(CC) {
      xC = CC, iC[0].current || XC.current || RC.current ? uC(CC) : EC = CC
    }

    function wC(CC) {
      return ((0, vC.h)(CC) - (0, vC.h)(0)) * window.innerHeight / 100
    }

    function uC(CC) {
      var DC;
      if (null === (DC = RC.current) || void 0 === DC || DC.call(RC, wC(CC)), iC[0].current) {
        const DC = `${(0,vC.h)(CC)}vh`;
        iC[0].current.style.transform = `translateX(calc(0px - ${DC}))`, iC[1].current.style.transform = `translateX(calc(0px + ${DC}))`, iC[2].current.style.transform = `translateY(calc(0px - ${DC}))`, iC[3].current.style.transform = `translateY(calc(0px + ${DC}))`
      }
      XC.current && (XC.current.style.filter = `blur(${Math.round(CC/10)}px)`)
    }

    function jC(CC) {
      let {
        custom: DC,
        touch: lC
      } = CC;
      const PC = (0, aC.k)("aimingOverlay", "none"),
        AC = "1.2vh",
        KC = "0.3vh";
      (0, oC.useEffect)((() => {
        EC && uC(EC)
      }), []);
      const LC = (0, oC.useRef)(null !== DC);
      return (0, oC.useLayoutEffect)((() => {
        var CC;
        DC ? null === (CC = RC.current) || void 0 === CC || CC.call(RC, wC(xC)) : LC.current && uC(xC);
        LC.current = null !== DC
      }), [DC]), (0, QC.jsxs)(QC.Fragment, {
        children: ["sniper" === PC && (0, QC.jsxs)("div", {
          ref: XC,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, QC.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, QC.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, QC.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, QC.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, QC.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === PC ? 0 : 1
          },
          children: [DC && (0, QC.jsx)(hC.c, {
            settings: DC,
            touch: lC,
            spreadRef: RC
          }), !DC && (0, QC.jsxs)(QC.Fragment, {
            children: [(0, QC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: AC,
                height: KC,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: iC[0]
            }), (0, QC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: AC,
                height: KC,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: iC[1]
            }), (0, QC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KC,
                height: AC,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: iC[2]
            }), (0, QC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KC,
                height: AC,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: iC[3]
            })]
          })]
        })]
      })
    }
  },
  35778: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => rC,
      d: () => QC
    });
    lC(35784);
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(35775);

    function KC(CC, DC) {
      return Math.max(1, Math.round(CC * DC))
    }

    function LC(CC, DC) {
      const lC = DC * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        oC = function(CC, DC) {
          if (CC.lines) return KC(CC.lineThickness, DC) % 2;
          if (CC.dot) return KC(CC.dotSize, DC) % 2;
          return vC(CC, DC) % 2
        }(CC, DC),
        aC = bC(CC.lineThickness * lC, oC),
        PC = KC(CC.lineLength, lC),
        AC = Math.round(CC.gap * lC),
        LC = CC.outline > 0 ? KC(CC.outline, lC) : 0,
        hC = [];
      if (CC.lines && (hC.push({
          x: aC + AC,
          y: 0,
          w: PC,
          h: aC,
          arm: "right"
        }), hC.push({
          x: -AC - PC,
          y: 0,
          w: PC,
          h: aC,
          arm: "left"
        }), hC.push({
          x: 0,
          y: aC + AC,
          w: aC,
          h: PC,
          arm: "down"
        }), CC.tStyle || hC.push({
          x: 0,
          y: -AC - PC,
          w: aC,
          h: PC,
          arm: "up"
        }), 0 === AC && hC.push({
          x: 0,
          y: 0,
          w: aC,
          h: aC
        })), CC.dot) {
        const DC = bC(CC.dotSize * lC, oC),
          PC = CC.lines && 0 === AC && CC.dotSize > CC.lineThickness ? Math.max(DC, aC + 2) : DC,
          KC = (aC - PC) / 2;
        hC.push({
          x: KC,
          y: KC,
          w: PC,
          h: PC
        })
      }
      const kC = hC.map((CC => ({
        ...CC,
        x: CC.x - LC,
        y: CC.y - LC,
        w: CC.w + 2 * LC,
        h: CC.h + 2 * LC
      })));
      let QC = null,
        rC = null;
      if (CC.circle) {
        const DC = KC(CC.circleThickness, lC),
          PC = function(CC, DC) {
            return CC + (CC % 2 === DC ? 0 : 1)
          }(vC(CC, lC), oC),
          AC = (aC - PC) / 2;
        QC = cC(AC, PC, DC), LC > 0 && (rC = cC(AC - LC, PC + 2 * LC, DC + 2 * LC))
      }
      return {
        cell: aC,
        fills: hC,
        outlines: LC > 0 ? kC : [],
        ring: QC,
        ringOutline: rC
      }
    }

    function vC(CC, DC) {
      return Math.round(CC.circleRadius * DC * 2 + KC(CC.circleThickness, DC))
    }

    function bC(CC, DC) {
      return Math.max(2 - DC, 2 * Math.round((CC - DC) / 2) + DC)
    }

    function cC(CC, DC, lC) {
      const oC = 2 * lC >= DC - 1;
      return {
        x: CC,
        y: CC,
        size: DC,
        border: Math.min(lC, Math.floor(DC / 2)),
        filled: oC
      }
    }
    var hC = lC(1431);
    const kC = 1.4;

    function QC(CC, DC) {
      return CC && DC ? `scale(${kC})` : "scale(1)"
    }

    function rC(CC) {
      return "classic" === CC.settings.style ? (0, hC.jsx)(XC, {
        ...CC
      }) : (0, hC.jsx)(jC, {
        ...CC
      })
    }
    const yC = .125;

    function iC(CC, DC) {
      const lC = {};
      if (CC.color !== AC.h.color && (lC.color = (0, AC.k)(CC.color)), CC.opacity !== AC.h.opacity && (lC.opacity = CC.opacity / 100), CC.outline !== AC.h.outline || CC.outlineColor !== AC.h.outlineColor) {
        const DC = CC.outline,
          oC = (0, AC.k)(CC.outlineColor);
        lC.textShadow = DC > 0 ? `-${DC}px 0 ${oC}, 0 ${DC}px ${oC}, ${DC}px 0 ${oC}, 0 -${DC}px ${oC}` : "none"
      }
      if (CC.size !== AC.h.size) {
        const oC = CC.size / 100;
        lC.fontSize = DC ? `calc(max(1.3rem, 18px) * ${oC})` : `calc(1.3rem * ${oC})`, lC.marginTop = `-${yC}em`, lC.transformOrigin = `50% calc(50% + ${yC}em)`
      }
      return lC
    }

    function XC(CC) {
      let {
        settings: DC,
        touch: lC,
        inPreview: oC,
        inEditor: PC,
        pressed: AC = !1,
        pressRef: KC
      } = CC;
      return (0, hC.jsx)("div", {
        className: aC()("Crosshair", {
          Touch: lC,
          CrosshairInPreview: oC,
          CrosshairInEditor: PC || oC
        }),
        ref: KC,
        style: {
          transform: QC(AC, DC.growOnClick),
          ...iC(DC, lC)
        },
        children: "+"
      })
    }

    function RC(CC, DC) {
      return CC / DC + "px"
    }

    function EC(CC, DC, lC, oC) {
      return {
        ...wC(CC, DC, lC),
        width: RC(CC.w, lC),
        height: RC(CC.h, lC),
        background: oC
      }
    }

    function xC(CC, DC, lC) {
      return {
        left: RC(CC.x, DC),
        top: RC(CC.y, DC),
        width: RC(CC.size, DC),
        height: RC(CC.size, DC),
        borderWidth: RC(CC.border, DC),
        borderColor: lC,
        background: CC.filled ? lC : void 0
      }
    }
    const nC = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function wC(CC, DC, lC) {
      const [oC, aC] = CC.arm ? nC[CC.arm] : [0, 0], PC = Math.round(DC * lC);
      return {
        left: RC(CC.x + oC * PC, lC),
        top: RC(CC.y + aC * PC, lC)
      }
    }

    function uC(CC) {
      return CC.arm ? {
        "data-arm": CC.arm,
        "data-x": CC.x,
        "data-y": CC.y
      } : {}
    }

    function jC(CC) {
      let {
        settings: DC,
        inPreview: lC,
        inEditor: oC,
        pressed: KC = !1,
        spread: vC,
        spreadRef: bC
      } = CC;
      const cC = (0, PC.useRef)(null),
        {
          box: QC,
          dpr: rC
        } = function(CC) {
          const [DC, lC] = (0, PC.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, PC.useLayoutEffect)((() => {
            const DC = CC.current;
            if (!DC) return;
            const oC = () => {
              const CC = DC.getBoundingClientRect(),
                oC = window.devicePixelRatio || 1;
              lC((DC => DC.dpr === oC && DC.box.left === CC.left && DC.box.top === CC.top && DC.box.width === CC.width && DC.box.height === CC.height ? DC : {
                box: {
                  left: CC.left,
                  top: CC.top,
                  width: CC.width,
                  height: CC.height
                },
                dpr: oC
              }))
            };
            oC();
            const aC = new ResizeObserver(oC);
            return aC.observe(DC), window.addEventListener("resize", oC), window.addEventListener("scroll", oC, !0), () => {
              aC.disconnect(), window.removeEventListener("resize", oC), window.removeEventListener("scroll", oC, !0)
            }
          }), [CC]), DC
        }(cC),
        yC = (0, PC.useRef)(rC);
      yC.current = rC;
      const iC = LC(DC, rC, KC && DC.growOnClick ? kC : 1),
        XC = function(CC, DC, lC) {
          const oC = Math.round((CC.left + CC.width / 2) * lC - DC / 2),
            aC = Math.round((CC.top + CC.height / 2) * lC - DC / 2);
          return {
            x: oC / lC - CC.left,
            y: aC / lC - CC.top
          }
        }(QC, iC.cell, rC),
        RC = (0, AC.k)(DC.color),
        nC = (0, AC.k)(DC.outlineColor),
        jC = (0, PC.useRef)(0);
      (0, PC.useLayoutEffect)((() => {
        if (bC) return bC.current = CC => {
          var DC;
          jC.current = CC, null === (DC = cC.current) || void 0 === DC || DC.querySelectorAll("[data-arm]").forEach((DC => {
            Object.assign(DC.style, wC(function(CC) {
              return {
                x: Number(CC.dataset.x),
                y: Number(CC.dataset.y),
                arm: CC.dataset.arm
              }
            }(DC), CC, yC.current))
          }))
        }, () => {
          bC.current = null
        }
      }), [bC]);
      const SC = null !== vC && void 0 !== vC ? vC : jC.current;
      return (0, hC.jsx)("div", {
        ref: cC,
        className: aC()("CrosshairShapes", {
          CrosshairInPreview: lC,
          CrosshairInEditor: oC || lC,
          CrosshairSpreads: void 0 !== bC
        }),
        children: (0, hC.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: XC.x,
            top: XC.y,
            opacity: DC.opacity / 100
          },
          children: (0, hC.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [iC.ringOutline && (0, hC.jsx)("div", {
              className: "CrosshairRing",
              style: xC(iC.ringOutline, rC, nC)
            }), iC.outlines.map(((CC, DC) => (0, hC.jsx)("div", {
              className: "CrosshairPart",
              ...uC(CC),
              style: EC(CC, SC, rC, nC)
            }, `o${DC}`))), iC.ring && (0, hC.jsx)("div", {
              className: "CrosshairRing",
              style: xC(iC.ring, rC, RC)
            }), iC.fills.map(((CC, DC) => (0, hC.jsx)("div", {
              className: "CrosshairPart",
              ...uC(CC),
              style: EC(CC, SC, rC, RC)
            }, `f${DC}`)))]
          })
        })
      })
    }
  },
  35788: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      h: () => yC,
      i: () => rC
    });
    var oC = lC(35775);
    const aC = "XH1-",
      PC = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      AC = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KC = ["color", "outlineColor"],
      LC = 1 + 3 * KC.length + AC.length + 1,
      vC = Math.ceil(8 * LC / Math.log2(62)),
      bC = aC.length + vC;

    function cC(CC) {
      let DC = 90;
      for (const lC of CC) DC = 31 * DC + lC & 255;
      return DC
    }
    const hC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      kC = BigInt(hC.length);

    function QC(CC, DC) {
      let lC = 0n;
      for (const aC of CC) {
        const CC = hC.indexOf(aC);
        if (CC < 0) return null;
        lC = lC * kC + BigInt(CC)
      }
      if (lC >> BigInt(8 * DC) !== 0n) return null;
      const oC = [];
      for (let aC = 0; aC < DC; aC++) oC.unshift(Number(0xffn & lC)), lC >>= 8n;
      return oC
    }

    function rC(CC) {
      let DC = "shapes" === CC.style ? 1 : 0;
      PC.forEach(((lC, oC) => {
        CC[lC] && (DC |= 1 << oC + 1)
      }));
      const lC = [DC];
      for (const aC of KC) {
        const DC = (0, oC.j)(aC, CC[aC]);
        lC.push(DC >> 16 & 255, DC >> 8 & 255, 255 & DC)
      }
      for (const aC of AC) {
        const {
          min: DC,
          step: PC
        } = oC.e[aC];
        lC.push(Math.round(((0, oC.j)(aC, CC[aC]) - DC) / PC))
      }
      return lC.push(cC(lC)), aC + function(CC, DC) {
        let lC = 0n;
        for (const aC of CC) lC = lC << 8n | BigInt(aC);
        let oC = "";
        for (let aC = 0; aC < DC; aC++) oC = hC[Number(lC % kC)] + oC, lC /= kC;
        return oC
      }(lC, vC)
    }

    function yC(CC) {
      for (const DC of CC.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${vC}})`, "gi"))) {
        const CC = iC(QC(DC[1], LC));
        if (CC) return CC
      }
      return null
    }

    function iC(CC) {
      if (!CC || CC.length !== LC || cC(CC.slice(0, -1)) !== CC[CC.length - 1]) return null;
      const DC = CC[0],
        lC = {
          ...oC.h,
          style: 1 & DC ? "shapes" : "classic"
        };
      PC.forEach(((CC, oC) => {
        lC[CC] = 0 !== (DC & 1 << oC + 1)
      }));
      let aC = 1;
      for (const oC of KC) lC[oC] = CC[aC] << 16 | CC[aC + 1] << 8 | CC[aC + 2], aC += 3;
      for (const PC of AC) {
        const {
          min: DC,
          step: AC
        } = oC.e[PC];
        lC[PC] = (0, oC.j)(PC, DC + CC[aC] * AC), aC++
      }
      return lC
    }
  },
  35775: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      h: () => aC,
      j: () => PC,
      k: () => vC,
      n: () => LC,
      r: () => bC,
      u: () => KC,
      v: () => AC
    });
    const oC = {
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
      aC = Object.freeze({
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

    function PC(CC, DC) {
      var lC;
      const {
        min: PC,
        max: AC,
        step: KC
      } = oC[CC];
      if (!Number.isFinite(DC)) return aC[CC];
      const LC = (null !== (lC = String(KC).split(".")[1]) && void 0 !== lC ? lC : "").length,
        vC = Number((Math.round(DC / KC) * KC).toFixed(LC));
      return Math.min(AC, Math.max(PC, vC))
    }

    function AC(CC, DC, lC) {
      const oC = "number" === typeof lC ? PC(DC, lC) : lC;
      return {
        ...CC,
        [DC]: oC
      }
    }

    function KC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aC).every((oC => lC.includes(oC) || CC[oC] === DC[oC]))
    }

    function LC(CC) {
      return KC(CC, aC)
    }

    function vC(CC) {
      return `#${CC.toString(16).padStart(6,"0")}`
    }

    function bC(CC) {
      const DC = /^#?([0-9a-f]{6})$/i.exec(CC.trim());
      return DC ? parseInt(DC[1], 16) : null
    }
  },
  35797: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC,
      h: () => hC
    });
    var oC = lC(81),
      aC = lC(46),
      PC = lC(35788),
      AC = lC(35775);
    const KC = "crosshairCode";
    let LC = null;
    const vC = new Set;

    function bC() {
      if (null === LC) {
        var CC;
        const DC = aC.i.getItem(KC);
        LC = null !== (CC = "string" === typeof DC ? (0, PC.h)(DC) : null) && void 0 !== CC ? CC : AC.h
      }
      return LC
    }

    function cC(CC) {
      LC = CC, (0, AC.n)(CC) ? aC.i.removeItem(KC) : aC.i.setItem(KC, (0, PC.i)(CC));
      for (const DC of vC) DC()
    }

    function hC() {
      const [CC, DC] = (0, oC.useState)(bC);
      return (0, oC.useEffect)((() => {
        const CC = () => {
          DC(bC())
        };
        return CC(), lC = CC, vC.add(lC), () => {
          vC.delete(lC)
        };
        var lC
      }), []), CC
    }
  },
  10352: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      g: () => AC
    });
    var oC = lC(216);
    class aC {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(CC) || this.marks.set(CC, DC)
      }
      marked() {
        return oC.T.flatMap((CC => {
          var DC;
          const lC = null !== (DC = this.marks.get(CC)) && void 0 !== DC ? DC : PC.marks.get(CC);
          return void 0 === lC ? [] : [
            [CC, lC]
          ]
        }))
      }
    }
    const PC = new aC;

    function AC(CC) {
      PC.mark(CC)
    }
  },
  38783: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC) {
      return !(lC && !CC.aimable) && (!DC || CC.gun && "head" !== oC)
    }

    function aC(CC) {
      return Math.max(.1 * CC, 1)
    }

    function PC(CC, DC) {
      return !CC && DC
    }
    lC.d(DC, {
      e: () => PC,
      h: () => aC,
      j: () => oC
    })
  },
  38785: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      d: () => AC
    });
    let oC = null;
    const aC = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      PC = {
        crosshairAccuracy: CC => {
          const DC = aC.crosshairAccuracy.at(-1);
          DC ? DC.hook(CC) : oC = CC
        },
        turnDamageIndicators: CC => {
          var DC;
          null === (DC = aC.turnDamageIndicators.at(-1)) || void 0 === DC || DC.hook(CC)
        },
        turnSoundCues: CC => {
          var DC;
          null === (DC = aC.turnSoundCues.at(-1)) || void 0 === DC || DC.hook(CC)
        }
      };

    function AC(CC, DC) {
      const lC = {
          hook: DC
        },
        AC = aC[CC];
      if (AC.push(lC), "crosshairAccuracy" === CC && null !== oC) {
        const CC = oC;
        oC = null, PC.crosshairAccuracy(CC)
      }
      return () => {
        const CC = AC.indexOf(lC); - 1 !== CC && AC.splice(CC, 1)
      }
    }

    function KC() {
      return PC
    }
  },
  35772: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => aC
    });
    var oC = lC(22);

    function aC(CC, DC) {
      return CC && !DC
    }

    function PC() {
      return aC(oC.e.get("isTouchScreen"), oC.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  38498: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      f: () => vC,
      i: () => AC,
      j: () => KC
    });
    var oC = lC(702),
      aC = lC(2551);

    function PC(CC) {
      return CC === (0, aC.e)().HV ? (0, aC.e)().GV : CC
    }

    function AC(CC, DC) {
      const lC = PC(DC);
      return String(lC) === String(CC.GV) ? CC.GV : lC
    }

    function KC(CC) {
      return !(0, oC.O)(CC) && PC(CC) === (0, aC.e)().GV
    }
    const LC = "gravity";

    function vC() {
      return (0, aC.e)().physics[LC][1]
    }
  },
  38599: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      InGameUi: () => jC.c,
      LobbyLeaderboard: () => UC.d,
      loadCharacterCustomisationUI: () => TC,
      loadCharacterPreview: () => dC,
      loadGameAheadOfCode: () => ZC,
      matchmakeAndPlay: () => qC,
      matchmakeForAhead: () => KC.i,
      setUpGame: () => MC
    });
    var oC = lC(1378),
      aC = lC(191),
      PC = lC(22),
      AC = lC(38606),
      KC = lC(38608),
      LC = lC(2238),
      vC = lC(38636);

    function bC() {
      return !1 !== LC.d.get("canCustomiseChar")
    }
    let cC = !1;
    var hC = lC(1541),
      kC = lC(5733),
      QC = lC(1386),
      rC = lC(284),
      yC = lC(5096),
      iC = lC(5731),
      XC = lC(10349);

    function RC() {
      return function(CC) {
        var DC;
        return !0 !== (null === CC || void 0 === CC ? void 0 : CC.saveData) && !/2g$/.test(null !== (DC = null === CC || void 0 === CC ? void 0 : CC.effectiveType) && void 0 !== DC ? DC : "")
      }(navigator.connection)
    }

    function EC() {
      return {
        joinStarted: iC.c,
        language: QC.e.get().getCurrentLanguageCode()
      }
    }

    function xC() {
      return new Promise((CC => {
        (0, kC.w)(CC)
      }))
    }

    function nC() {
      (0, iC.c)() || (0, XC.loadWasmPlayAhead)().catch((CC => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", CC)
      }))
    }
    var wC = lC(4928),
      uC = lC(885);
    var jC = lC(38643),
      SC = lC(341),
      BC = lC(5315);
    let sC = null;

    function ZC(CC, DC) {
      (sC ??= (0, BC.h)(SC.q).then((CC => !0 === CC), (() => !1)), sC).then((async lC => {
        if (!lC || !DC()) return;
        const oC = await (0, XC.loadWasmPlay)();
        DC() && oC.loadGameAheadOfCode(CC, DC)
      })).catch((() => {}))
    }
    var UC = lC(39065);

    function TC() {
      return lC.e(259).then((() => lC(54153)))
    }

    function dC() {
      return lC.e(615).then((() => lC(54157)))
    }
    async function MC() {
      return await async function() {
        if ((0, kC.g)()) {
          if (RC()) try {
            await (0, kC.s)("wasm loads ahead");
            const CC = await (0, XC.importClientLoad)();
            await Promise.race([CC.startLoadAheadOfJoin(EC()), xC()]), await (0, kC.s)("wasm previews");
            const {
              pagePreviews: DC
            } = await Promise.all([lC.e(173), lC.e(92), lC.e(227), lC.e(246), lC.e(157), lC.e(154), lC.e(251), lC.e(250), lC.e(226), lC.e(51), lC.e(249), lC.e(73)]).then((() => lC(54161)));
            DC().prefetch((0, kC.g)() ? kC.s : void 0)
          } catch (CC) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", CC)
          }
          await xC()
        }
      }(), (0, XC.loadWasmPreviews)()
    }
    cC || (cC = !0, document.addEventListener("keydown", (CC => {
      (0, vC.b)(CC, bC)
    }))), RC() && (0, yC.g)((() => {
      (0, iC.c)() || (0, XC.importClientLoad)().then((async CC => {
        if ((0, iC.c)()) return;
        const DC = CC.startLoadAheadOfJoin(EC());
        (0, rC.e)((() => {
          (0, iC.c)() || CC.probeWebgl2AheadOfJoin()
        })), await DC, (0, rC.e)(nC)
      }), (CC => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", CC)
      }))
    }));
    const IC = PC.e.get("router");
    null === IC ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function CC(DC) {
      if ((0, uC.f)(DC.state.location.pathname)) return void(0, XC.loadWasmPlay)().catch((() => {}));
      const lC = DC.subscribe((oC => {
        (0, uC.f)(oC.location.pathname) && (lC(), (0, wC.f)().then((() => {
          CC(DC)
        })))
      }))
    }(IC), (0, AC.b)();
    const eC = (0, KC.e)((async function(CC, DC) {
      let {
        place: lC,
        userContext: PC,
        direct: AC,
        matchedAt: KC,
        rematch: LC
      } = CC;
      const vC = AC ? 1 / 0 : KC;
      let bC;
      try {
        bC = await (0, XC.loadWasmPlay)()
      } catch (cC) {
        return console.error("The wasm client did not load:", cC), (0, hC.r)({
          websocketUrl: null
        }), oC.d.errorWithCode(String(cC), aC.k.CONNECT_TO_GAME_SERVER, {
          error: cC,
          severity: DC.aborted ? "low" : "medium",
          NC: DC.aborted
        })
      }
      return bC.playWasmGame({
        userContext: PC,
        place: lC,
        matchedAt: vC,
        rematch: LC
      }, DC)
    }));

    function qC() {
      return (0, XC.loadWasmPlay)().catch((() => {})), eC(...arguments)
    }
  },
  10349: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      importClientLoad: () => cC,
      loadWasmPlay: () => QC,
      loadWasmPlayAhead: () => rC,
      loadWasmPreviews: () => yC
    });
    var oC = lC(4595),
      aC = lC(3237),
      PC = lC(2462),
      AC = lC(5711),
      KC = lC(5039),
      LC = lC(5731),
      vC = lC(10352);
    let bC = null;

    function cC() {
      return Promise.all([lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(254), lC.e(72)]).then((() => lC(43183)))
    }

    function hC() {
      return Promise.all([lC.e(89), lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(226), lC.e(182), lC.e(249), lC.e(104), lC.e(235), lC.e(254), lC.e(77)]).then((() => lC(43210)))
    }

    function kC() {
      Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(106), lC.e(103), lC.e(313), lC.e(216), lC.e(287), lC.e(252), lC.e(235), lC.e(56)]).then((() => lC(43341))).catch((() => {}))
    }

    function QC() {
      return AC.b.cancelDownloadForJoin(), (0, KC.e)(), (0, aC.i)(), (0, LC.g)(), (0, PC.k)(), kC(), cC().then((CC => {
        let {
          startJoinLoad: DC
        } = CC;
        DC()
      }), (() => {})), bC ??= hC().then((CC => ((0, vC.g)("phase_chunk"), CC.startWasmPlay(), (0, vC.g)("phase_start"), CC.followPageUiPack((CC => {
        oC.e.showGamePack(CC)
      })), CC)), (CC => {
        throw bC = null, CC
      })), bC
    }

    function rC() {
      return kC(), lC.e(127).then((() => lC(43390))).catch((() => {})), hC().then((() => {
        (0, vC.g)("phase_chunk")
      }))
    }

    function yC() {
      return hC().then((CC => {
        CC.startWasmPreviews(), CC.prefetchWasmPreviews()
      }))
    }
  },
  38623: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      c: () => bC,
      d: () => kC,
      e: () => cC
    });
    var oC = lC(382),
      aC = lC(741),
      PC = lC(751),
      AC = lC(46);
    const KC = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      LC = "playSessionGameNameWithVariation",
      vC = "wasMatchmakePlayer";

    function bC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      (0, PC.j)(CC, KC)
    }

    function cC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).setItem(vC, !0)
    }

    function hC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      return (0, PC.c)(CC, KC)
    }

    function kC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.m;
      const lC = (0, PC.c)(DC, KC),
        bC = function(CC) {
          const DC = CC.getItem(LC);
          return "string" !== typeof DC ? null : DC
        }(DC),
        cC = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).getItem(vC)
        }(DC);
      let hC;
      return hC = null !== lC && null !== bC && (0, PC.g)(DC, KC) && function(CC, DC, lC) {
          const aC = (0, oC._b)(CC),
            PC = (0, oC._b)(DC),
            AC = (0, oC.Vb)(CC),
            KC = (0, oC.Vb)(DC);
          return !(aC !== PC || !lC) || aC === PC && AC === KC
        }(bC, CC, cC) ? lC : (0, aC.h)(), (0, PC.k)(DC, KC, hC), DC.setItem(LC, CC),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).removeItem(vC)
        }(DC), hC
    }
  },
  38617: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => xC,
      g: () => nC
    });
    var oC = lC(1180),
      aC = lC(235),
      PC = lC(378),
      AC = lC(710),
      KC = lC(382),
      LC = lC(1185),
      vC = lC(728),
      bC = lC(775),
      cC = lC(5573),
      hC = lC(125),
      kC = lC(157),
      QC = lC(2004),
      rC = lC(141),
      yC = lC(38623),
      iC = lC(46),
      XC = lC(748),
      RC = lC(714),
      EC = lC(38221);

    function xC() {
      var CC, DC;
      return [...null !== (CC = navigator.languages) && void 0 !== CC ? CC : [null !== (DC = navigator.language) && void 0 !== DC ? DC : "none"], "en-Gb"]
    }

    function nC(CC, DC, lC, nC, wC) {
      const uC = (0, oC.l)(DC) ? (0, oC.n)(DC) : null,
        jC = CC.isLoggedIn() && void 0 !== (0, aC.d)(PC.l, kC.siteUsed) ? (0, RC.i)() : null,
        SC = {
          cookies: (0, QC.getAllCookiesForGameNameWithVariation)(DC),
          isMobile: (0, hC.isMobile)(),
          isUsingCustomGameTexturePack: null !== uC && wC(uC),
          generalCookies: {
            joinDiscord: !!iC.i.getItem("DiscordPressed"),
            newGo: cC.e,
            ...CC.getMetricsCookies(),
            trafficCode: nC,
            compliance: hC.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, hC.getBrowserName)(),
            version: (0, hC.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, hC.getPlatformType)(),
            deviceType: (0, rC.c)()
          },
          isLoggedIn: CC.isLoggedIn(),
          lobbyName: lC,
          languages: xC(),
          version: AC.c,
          siteUsed: kC.siteUsed,
          subsiteUsed: kC.subsiteUsed,
          playSessionId: (0, yC.d)(DC),
          visitSessionId: (0, XC.getVisitSessionId)(),
          clientReason: vC.y.reason,
          budgetBasis: (0, EC.j)(),
          ...null !== bC.t && {
            diagClaim: bC.t.claimId
          },
          ...null !== jC && {
            webGpuLoss: jC
          }
        };
      return null !== uC && (0, KC.Sc)(uC) ? (SC.lobbyName = (0, oC.h)(uC, (0, oC.m)(DC), lC), {
        roomName: `classic_${LC.d}`,
        joinOptions: SC
      }) : {
        roomName: DC,
        joinOptions: SC
      }
    }
  },
  38471: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => jC
    });
    var oC = lC(38480),
      aC = lC(226),
      PC = lC(5990),
      AC = lC(38488),
      KC = lC(38491),
      LC = lC(38541),
      vC = lC(38498),
      bC = lC(393),
      cC = lC.n(bC),
      hC = lC(2551),
      kC = lC(38534),
      QC = lC(29),
      rC = lC(22),
      yC = lC(38500),
      iC = lC(38504),
      XC = lC(38512),
      RC = lC(38521),
      EC = lC(38527),
      xC = lC(38529);
    const nC = new Set(["note"]);
    const wC = {
      stop: () => wC,
      fade: () => wC,
      rate: () => wC,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => wC,
      setPannerAttr: () => wC,
      setPosition: () => wC
    };
    class uC {
      constructor(CC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new LC.j, this._howl = (0, KC.countDecodesAs)(new PC.Howl({
          src: [...(0, oC.y)(CC).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = this._howl.play(AC.c);
        CC && this._howl.loop(!0, DC);
        let lC = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), DC);
        const oC = {
          stop: () => {
            var CC;
            return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(DC), oC
          },
          fade: (CC, lC, aC) => {
            var PC;
            return null === (PC = this.liveHowl()) || void 0 === PC || PC.fade(CC, lC, aC, DC), oC
          },
          rate: CC => {
            var lC;
            return null === (lC = this.liveHowl()) || void 0 === lC || lC.rate(CC, DC), oC
          },
          stopsAtOnce: () => this._howl.playing(DC) && !this._howl._playLock,
          isAlive: () => {
            const CC = this._howl._soundById(DC);
            return !this._loadFailed && !!CC && !CC._ended
          },
          getDurationMs: () => this._howl._soundById(DC) ? 1e3 * this._howl.duration(DC) / this._howl.rate(DC) : 0,
          getVolume: () => lC * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => lC,
          setRelativeVolume: CC => {
            var aC;
            if (CC > 1) throw new Error("Volume should be <= 1");
            return lC = rC.e.get("soundOnFromAd") ? CC : 0, null === (aC = this.liveHowl()) || void 0 === aC || aC.volume(Math.min(1, lC * this._volumeMultiplier.getTotalMultipliedVal()), DC), oC
          },
          setPannerAttr: CC => {
            let {
              coneInnerAngle: lC,
              coneOuterAngle: aC = 360,
              coneOuterGain: PC,
              distanceModel: AC,
              maxDistance: KC,
              panningModel: LC,
              refDistance: vC,
              rolloffFactor: bC
            } = CC;
            return this._setPannerAttr({
              id: DC,
              coneInnerAngle: lC,
              coneOuterAngle: aC,
              coneOuterGain: PC,
              distanceModel: AC,
              maxDistance: KC,
              panningModel: LC,
              refDistance: vC,
              rolloffFactor: bC
            }), oC
          },
          setPosition: CC => {
            var lC;
            return null === (lC = this.liveHowl()) || void 0 === lC || lC.pos(CC[2], CC[1], CC[0], DC), oC
          }
        };
        return oC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AC.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
      _setPannerAttr(CC) {
        let {
          id: DC,
          coneInnerAngle: lC = 360,
          coneOuterAngle: oC = 360,
          coneOuterGain: aC = 0,
          distanceModel: PC = "inverse",
          maxDistance: AC = 1e3,
          panningModel: KC = "HRTF",
          refDistance: LC = kC.i,
          rolloffFactor: vC = 1
        } = CC;
        const bC = this.liveHowl();
        if (null === bC) return;
        bC.pannerAttr({
          coneOuterAngle: oC
        }, DC);
        const cC = {
          coneInnerAngle: lC,
          coneOuterAngle: oC,
          coneOuterGain: aC,
          distanceModel: PC,
          maxDistance: AC,
          panningModel: KC,
          refDistance: LC,
          rolloffFactor: vC
        };
        bC.pannerAttr(cC, DC)
      }
    }
    const jC = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new yC.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, QC.h.subscribe("appManagerUpdated|soundVolume", (CC => {
          const DC = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const lC of DC) lC.setGlobalVolume(CC)
        }))
      }
      play(CC, DC) {
        var lC;
        let PC, AC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (lC = (0, hC.e)()) || void 0 === lC ? void 0 : lC.GV,
          KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kC.f,
          LC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kC.i,
          bC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var QC;
        (0, hC.e)() ? PC = !!Array.isArray(AC) || (0, vC.c)(AC) !== (null === (QC = (0, hC.e)()) || void 0 === QC ? void 0 : QC.GV): PC = !1;
        const rC = (0, oC.l)(CC),
          iC = this.loadSound(PC ? this.spatialSounds : this.stereoSounds, CC);
        if (!PC) {
          const CC = iC.play(bC);
          return CC.setRelativeVolume(DC), CC
        }
        const XC = (0, hC.e)(),
          RC = Array.isArray(AC) ? AC : XC.iZ.ZE(AC),
          EC = XC.iZ.ZE(XC.GV);
        if (!RC || cC().sqrDist(RC, EC) > KC * KC) return wC;
        let uC;
        if (!bC) {
          if (!this.spatialVoices.admit({
              group: nC.has(rC) ? null : (0, yC.m)(CC),
              loudness: (0, yC.i)(DC, cC().rL(RC, EC), LC),
              startMs: performance.now(),
              getDurationMs: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.getDurationMs()) && void 0 !== CC ? CC : 0
              },
              isAlive: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.isAlive()) && void 0 !== CC && CC
              },
              canStop: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.stopsAtOnce()) && void 0 !== CC && CC
              },
              stop: () => {
                var CC;
                null === (CC = uC) || void 0 === CC || CC.stop()
              }
            })) return wC
        }
        return uC = iC.play(bC), uC.setRelativeVolume(DC), uC.setPannerAttr({
          refDistance: LC
        }), uC.setPosition([RC[0], RC[1] + aC.c.Xi * aC.c.playerEyeToHeightRatio, RC[2]]), !bC && (0, xC.i)() && (0, xC.f)(rC, CC, RC[0] - EC[0], RC[2] - EC[2]), uC
      }
      preload(CC) {
        const DC = (0, oC.q)(CC) ? [CC] : (0, oC.B)(CC);
        if (0 === DC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const lC of DC) this.loadSound(this.stereoSounds, lC)
      }
      preloadAtIdle(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RC.b;
        const lC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const aC of lC) this.idlePreloads.add(aC);
        const oC = this.idlePreloadGeneration;
        (0, XC.b)(lC, {
          ...DC,
          NC: () => oC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (DC) {
              return Promise.reject(DC)
            }
          }
        })
      }
      loadSound(CC, DC) {
        const lC = CC[DC];
        if (lC) return lC;
        const aC = this.makeSound(CC, DC);
        for (const AC of null !== (PC = (0, oC.u)(DC)) && void 0 !== PC ? PC : []) {
          var PC;
          CC[AC] || this.makeSound(CC, AC)
        }
        return aC
      }
      makeSound(CC, DC) {
        (0, RC.d)(DC);
        const lC = new uC(DC);
        return lC.setGlobalVolume(rC.e.get("soundVolume")), CC[DC] = lC, lC
      }
      freeSoundsAfterGame() {
        (0, EC.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const CC of [this.stereoSounds, this.spatialSounds])
          for (const [DC, lC] of Object.entries(CC)) !iC.e.has((0, oC.l)(DC)) && lC.loaded() && (lC.unloadOnceIdle(), delete CC[DC])
      }
    }
  },
  38076: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC,
      e: () => BC,
      i: () => sC,
      j: () => ZC
    });
    var oC = lC(38082),
      aC = lC(8179),
      PC = lC(8267),
      AC = lC(38084),
      KC = lC(38088),
      LC = lC(38095),
      vC = lC(8593),
      bC = lC(8700),
      cC = lC(38102),
      hC = lC(8897),
      kC = lC(8034),
      QC = lC(9141),
      rC = lC(38105),
      yC = lC(38110),
      iC = lC(9167),
      XC = lC(38115),
      RC = lC(38119),
      EC = lC(382);
    const xC = {
        redTeam: PC.f,
        blueTeam: yC.e,
        greenTeam: RC.c,
        yellowTeam: iC.g,
        cyanTeam: LC.g,
        whiteTeam: kC.faPlus,
        pinkTeam: bC.h,
        grayTeam: cC.h,
        blackTeam: rC.f,
        orangeTeam: XC.f,
        lilacTeam: AC.f,
        purpleTeam: hC.d,
        magentaTeam: KC.e,
        brownTeam: oC.g,
        limeTeam: aC.faBolt,
        lightGrayTeam: vC.i,
        lightBlueTeam: QC.f
      },
      nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));

    function wC(CC) {
      return `team-${CC.iconName}`
    }
    const uC = new Map;
    for (const [UC, TC] of Object.entries(xC)) {
      const CC = wC(TC),
        DC = EC.I[UC];
      DC && uC.set(DC.toLowerCase(), {
        icon: CC,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jC = !1;
    const SC = new Set;

    function BC(CC) {
      if (CC !== jC) {
        jC = CC;
        for (const CC of SC) CC()
      }
    }

    function sC(CC) {
      var DC;
      return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
    }

    function ZC(CC) {
      return SC.add(CC), () => {
        SC.delete(CC)
      }
    }
  },
  38126: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => rC,
      E: () => yC,
      G: () => iC,
      J: () => RC,
      e: () => aC,
      f: () => kC,
      i: () => AC,
      m: () => QC,
      n: () => XC,
      q: () => hC,
      s: () => EC,
      v: () => PC,
      w: () => bC,
      x: () => cC
    });
    var oC = lC(2178);
    const aC = [{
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

    function PC(CC) {
      return (0, oC.A)(CC.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function AC(CC, DC) {
      const {
        numLines: lC,
        charsPerLine: oC
      } = aC[DC];
      return xC(CC, lC, oC, !1)
    }
    const KC = 7 / 8,
      LC = .25,
      vC = 8;

    function bC(CC, DC) {
      return {
        width: Math.min(CC, vC) - 2 * LC,
        height: Math.min(DC, vC) - 2 * LC
      }
    }

    function cC(CC, DC, lC) {
      const oC = bC(CC, DC),
        {
          numLines: PC,
          charsPerLine: AC
        } = aC[lC];
      return {
        numLines: Math.max(1, Math.floor(PC / KC * oC.height)),
        charsPerLine: Math.max(1, Math.floor(AC * oC.width))
      }
    }

    function hC(CC, DC, lC, oC) {
      const {
        numLines: aC,
        charsPerLine: PC
      } = cC(lC, oC, DC);
      return xC(CC, aC, PC, !1)
    }
    const kC = 32e3;

    function QC(CC) {
      return CC.slice(0, kC)
    }
    const rC = 512e3,
      yC = 64,
      iC = rC;

    function XC(CC, DC) {
      const lC = Math.max(0, iC - DC),
        oC = Math.min(rC, lC);
      return CC.slice(0, oC)
    }
    const RC = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      RA: {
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

    function EC(CC, DC) {
      const {
        numLines: lC,
        charsPerLine: oC
      } = RC[DC];
      return xC(CC, lC, oC, !1)
    }

    function xC(CC, DC, lC, oC, aC) {
      (aC || oC) && (CC = CC.slice(0, null !== aC && void 0 !== aC ? aC : DC * lC));
      const PC = CC.split("\n");
      if (PC.length > DC && PC.splice(DC, PC.length - DC), !oC)
        for (let AC = 0; AC < PC.length; AC++) {
          const CC = PC[AC];
          CC.length > lC && (PC[AC] = CC.substring(0, lC), PC.length < DC && PC.splice(AC + 1, 0, CC.substring(lC)))
        }
      return PC.join("\n")
    }
  },
  38894: (CC, DC, lC) => {
    function oC(CC, DC) {
      var lC, oC, aC, PC, AC, KC, LC, vC;
      return CC.name === DC.name && ((null === (lC = CC.attributes) || void 0 === lC || null === (oC = lC.customAttributes) || void 0 === oC ? void 0 : oC.stackKey) === (null === (aC = DC.attributes) || void 0 === aC || null === (PC = aC.customAttributes) || void 0 === PC ? void 0 : PC.stackKey) && (!0 !== (null === (AC = CC.attributes) || void 0 === AC || null === (KC = AC.customAttributes) || void 0 === KC ? void 0 : KC.unstackable) && !0 !== (null === (LC = DC.attributes) || void 0 === LC || null === (vC = LC.customAttributes) || void 0 === vC ? void 0 : vC.unstackable)))
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  10813: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => PC
    });
    var oC = lC(10749);
    const aC = "Air",
      PC = Object.freeze(new oC.c(aC, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  38996: (CC, DC, lC) => {
    function oC(CC) {
      return CC.includes("Leaf Bed")
    }

    function aC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
    }

    function PC(CC) {
      return CC.includes(" Strongbed")
    }

    function AC(CC) {
      return oC(CC) || aC(CC) || PC(CC)
    }
    lC.d(DC, {
      c: () => AC,
      f: () => oC,
      g: () => PC,
      k: () => aC
    })
  },
  38991: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(38996),
      aC = lC(10709);
    const PC = [],
      AC = [],
      KC = [],
      LC = [];
    for (const bC of Object.keys(aC.n))(0, oC.f)(bC) ? PC.push(bC) : (0, oC.k)(bC) && AC.push(bC), (0, oC.g)(bC) && KC.push(bC), (bC.includes(" Bed Head") || bC.includes(" Strongbed Head")) && LC.push(bC);
    const vC = {
      leafBeds: PC,
      woolBeds: AC,
      strongBeds: KC,
      beds: [...PC, ...AC, ...KC],
      bedHeads: LC,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7668: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => aC,
      g: () => LC,
      i: () => PC,
      j: () => vC,
      k: () => oC,
      l: () => KC
    });
    let oC = function(CC) {
        return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
      }({}),
      aC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.OBSIDIAN = 1] = "OBSIDIAN", CC[CC.SPEED = 2] = "SPEED", CC
      }({}),
      PC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.IRON = 1] = "IRON", CC[CC.GOLD = 2] = "GOLD", CC[CC.DIAMOND = 3] = "DIAMOND", CC
      }({}),
      AC = function(CC) {
        return CC[CC.YELLOW = 0] = "YELLOW", CC[CC.WHITE = 1] = "WHITE", CC[CC.RED = 2] = "RED", CC[CC.PURPLE = 3] = "PURPLE", CC[CC.PINK = 4] = "PINK", CC[CC.ORANGE = 5] = "ORANGE", CC[CC.MAGENTA = 6] = "MAGENTA", CC[CC.LIME = 7] = "LIME", CC[CC.LIGHT_GRAY = 8] = "LIGHT_GRAY", CC[CC.LIGHT_BLUE = 9] = "LIGHT_BLUE", CC[CC.GREEN = 10] = "GREEN", CC[CC.GRAY = 11] = "GRAY", CC[CC.CYAN = 12] = "CYAN", CC[CC.BROWN = 13] = "BROWN", CC[CC.BLUE = 14] = "BLUE", CC[CC.BLACK = 15] = "BLACK", CC
      }({}),
      KC = function(CC) {
        return CC[CC.ROTATION_1 = 0] = "ROTATION_1", CC[CC.ROTATION_2 = 1] = "ROTATION_2", CC[CC.ROTATION_3 = 2] = "ROTATION_3", CC[CC.ROTATION_4 = 3] = "ROTATION_4", CC
      }({}),
      LC = function(CC) {
        return CC[CC.KART = 0] = "KART", CC[CC.OFF_ROADER = 1] = "OFF_ROADER", CC[CC.CAR = 2] = "CAR", CC[CC.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", CC[CC.ARMORED_CAR = 4] = "ARMORED_CAR", CC[CC.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", CC[CC.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", CC[CC.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", CC
      }({});
    oC.DEFAULT, oC.BOAT, aC.SPEED, oC.GLIDER, PC.DIAMOND, oC.BALLOON, AC.BLACK, oC.SLEEPING, KC.ROTATION_4, oC.RIDING_MOB, oC.CAR, LC.MOONSTONE_MINING_DRILL, oC.HOVERCRAFT;
    let vC = function(CC) {
      return CC[CC.NORMAL = 0] = "NORMAL", CC[CC.GLIDING = 1] = "GLIDING", CC[CC.FLOATING = 2] = "FLOATING", CC
    }({})
  },
  35784: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);