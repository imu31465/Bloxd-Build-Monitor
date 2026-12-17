export const id = 227;
export const ids = [227];
export const modules = {
  39336: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => zU
    });
    eU(39341);
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(39330);

    function KU(UU, jU) {
      return Math.max(1, Math.round(UU * jU))
    }

    function TU(UU, jU) {
      const eU = jU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        nU = function(UU, jU) {
          if (UU.lines) return KU(UU.lineThickness, jU) % 2;
          if (UU.dot) return KU(UU.dotSize, jU) % 2;
          return wU(UU, jU) % 2
        }(UU, jU),
        FU = qU(UU.lineThickness * eU, nU),
        OU = KU(UU.lineLength, eU),
        pU = Math.round(UU.gap * eU),
        TU = UU.outline > 0 ? KU(UU.outline, eU) : 0,
        AU = [];
      if (UU.lines && (AU.push({
          x: FU + pU,
          y: 0,
          w: OU,
          h: FU,
          arm: "right"
        }), AU.push({
          x: -pU - OU,
          y: 0,
          w: OU,
          h: FU,
          arm: "left"
        }), AU.push({
          x: 0,
          y: FU + pU,
          w: FU,
          h: OU,
          arm: "down"
        }), UU.tStyle || AU.push({
          x: 0,
          y: -pU - OU,
          w: FU,
          h: OU,
          arm: "up"
        }), 0 === pU && AU.push({
          x: 0,
          y: 0,
          w: FU,
          h: FU
        })), UU.dot) {
        const jU = qU(UU.dotSize * eU, nU),
          OU = UU.lines && 0 === pU && UU.dotSize > UU.lineThickness ? Math.max(jU, FU + 2) : jU,
          KU = (FU - OU) / 2;
        AU.push({
          x: KU,
          y: KU,
          w: OU,
          h: OU
        })
      }
      const lU = AU.map((UU => ({
        ...UU,
        x: UU.x - TU,
        y: UU.y - TU,
        w: UU.w + 2 * TU,
        h: UU.h + 2 * TU
      })));
      let JU = null,
        WU = null;
      if (UU.circle) {
        const jU = KU(UU.circleThickness, eU),
          OU = function(UU, jU) {
            return UU + (UU % 2 === jU ? 0 : 1)
          }(wU(UU, eU), nU),
          pU = (FU - OU) / 2;
        JU = uU(pU, OU, jU), TU > 0 && (WU = uU(pU - TU, OU + 2 * TU, jU + 2 * TU))
      }
      return {
        cell: FU,
        fills: AU,
        outlines: TU > 0 ? lU : [],
        ring: JU,
        ringOutline: WU
      }
    }

    function wU(UU, jU) {
      return Math.round(UU.circleRadius * jU * 2 + KU(UU.circleThickness, jU))
    }

    function qU(UU, jU) {
      return Math.max(2 - jU, 2 * Math.round((UU - jU) / 2) + jU)
    }

    function uU(UU, jU, eU) {
      const nU = 2 * eU >= jU - 1;
      return {
        x: UU,
        y: UU,
        size: jU,
        border: Math.min(eU, Math.floor(jU / 2)),
        filled: nU
      }
    }
    var AU = eU(1435);
    const lU = 1.4,
      JU = .999,
      WU = .001;

    function aU(UU) {
      return String(UU ? JU : WU)
    }

    function zU(UU) {
      return "classic" === UU.settings.style ? (0, AU.jsx)(HU, {
        ...UU
      }) : (0, AU.jsx)(XU, {
        ...UU
      })
    }
    const fU = .125;

    function tU(UU, jU) {
      const eU = {};
      if (UU.color !== pU.g.color && (eU.color = (0, pU.n)(UU.color)), UU.opacity !== pU.g.opacity && (eU.opacity = UU.opacity / 100), UU.outline !== pU.g.outline || UU.outlineColor !== pU.g.outlineColor) {
        const jU = UU.outline,
          nU = (0, pU.n)(UU.outlineColor);
        eU.textShadow = jU > 0 ? `-${jU}px 0 ${nU}, 0 ${jU}px ${nU}, ${jU}px 0 ${nU}, 0 -${jU}px ${nU}` : "none"
      }
      if (UU.size !== pU.g.size) {
        const nU = UU.size / 100;
        eU.fontSize = jU ? `calc(max(1.3rem, 18px) * ${nU})` : `calc(1.3rem * ${nU})`, eU.marginTop = `-${fU}em`, eU.transformOrigin = `50% calc(50% + ${fU}em)`
      }
      return eU
    }

    function HU(UU) {
      let {
        settings: jU,
        touch: eU,
        inPreview: nU,
        inEditor: pU,
        pressed: KU = !1,
        pressRef: TU
      } = UU;
      const wU = (0, OU.useRef)(null),
        qU = (0, OU.useRef)(null),
        uU = void 0 !== TU && jU.growOnClick;
      (0, OU.useLayoutEffect)((() => {
        if (TU && uU) return TU.current = UU => {
          wU.current && qU.current && (wU.current.style.opacity = aU(!UU), qU.current.style.opacity = aU(UU))
        }, () => {
          TU.current = null
        }
      }), [TU, uU]);
      const JU = UU => (0, AU.jsx)("div", {
        className: FU()("Crosshair", {
          Touch: eU,
          CrosshairInPreview: nU,
          CrosshairInEditor: pU || nU
        }),
        style: {
          transform: UU ? `scale(${lU})` : "scale(1)",
          ...tU(jU, eU)
        },
        children: "+"
      });
      return uU ? (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: wU,
          style: {
            opacity: aU(!KU)
          },
          children: JU(!1)
        }), (0, AU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: qU,
          style: {
            opacity: aU(KU)
          },
          children: JU(!0)
        })]
      }) : JU(KU && jU.growOnClick)
    }

    function DU(UU, jU) {
      return UU / jU + "px"
    }

    function RU(UU, jU, eU, nU) {
      return {
        ...cU(UU, jU, eU),
        width: DU(UU.w, eU),
        height: DU(UU.h, eU),
        background: nU
      }
    }

    function LU(UU, jU, eU) {
      return {
        left: DU(UU.x, jU),
        top: DU(UU.y, jU),
        width: DU(UU.size, jU),
        height: DU(UU.size, jU),
        borderWidth: DU(UU.border, jU),
        borderColor: eU,
        background: UU.filled ? eU : void 0
      }
    }
    const SU = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function cU(UU, jU, eU) {
      const [nU, FU] = UU.arm ? SU[UU.arm] : [0, 0], OU = Math.round(jU * eU);
      return {
        left: DU(UU.x + nU * OU, eU),
        top: DU(UU.y + FU * OU, eU)
      }
    }

    function NU(UU) {
      return UU.arm ? {
        "data-arm": UU.arm,
        "data-x": UU.x,
        "data-y": UU.y
      } : {}
    }

    function XU(UU) {
      let {
        settings: jU,
        inPreview: eU,
        inEditor: nU,
        pressed: KU = !1,
        spread: wU,
        spreadRef: qU
      } = UU;
      const uU = (0, OU.useRef)(null),
        {
          box: JU,
          dpr: WU
        } = function(UU) {
          const [jU, eU] = (0, OU.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, OU.useLayoutEffect)((() => {
            const jU = UU.current;
            if (!jU) return;
            const nU = () => {
              const UU = jU.getBoundingClientRect(),
                nU = window.devicePixelRatio || 1;
              eU((jU => jU.dpr === nU && jU.box.left === UU.left && jU.box.top === UU.top && jU.box.width === UU.width && jU.box.height === UU.height ? jU : {
                box: {
                  left: UU.left,
                  top: UU.top,
                  width: UU.width,
                  height: UU.height
                },
                dpr: nU
              }))
            };
            nU();
            const FU = new ResizeObserver(nU);
            return FU.observe(jU), window.addEventListener("resize", nU), window.addEventListener("scroll", nU, !0), () => {
              FU.disconnect(), window.removeEventListener("resize", nU), window.removeEventListener("scroll", nU, !0)
            }
          }), [UU]), jU
        }(uU),
        aU = (0, OU.useRef)(WU);
      aU.current = WU;
      const zU = TU(jU, WU, KU && jU.growOnClick ? lU : 1),
        fU = function(UU, jU, eU) {
          const nU = Math.round((UU.left + UU.width / 2) * eU - jU / 2),
            FU = Math.round((UU.top + UU.height / 2) * eU - jU / 2);
          return {
            x: nU / eU - UU.left,
            y: FU / eU - UU.top
          }
        }(JU, zU.cell, WU),
        tU = (0, pU.n)(jU.color),
        HU = (0, pU.n)(jU.outlineColor),
        DU = (0, OU.useRef)(0);
      (0, OU.useLayoutEffect)((() => {
        if (qU) return qU.current = UU => {
          var jU;
          DU.current = UU, null === (jU = uU.current) || void 0 === jU || jU.querySelectorAll("[data-arm]").forEach((jU => {
            Object.assign(jU.style, cU(function(UU) {
              return {
                x: Number(UU.dataset.x),
                y: Number(UU.dataset.y),
                arm: UU.dataset.arm
              }
            }(jU), UU, aU.current))
          }))
        }, () => {
          qU.current = null
        }
      }), [qU]);
      const SU = null !== wU && void 0 !== wU ? wU : DU.current;
      return (0, AU.jsx)("div", {
        ref: uU,
        className: FU()("CrosshairShapes", {
          CrosshairInPreview: eU,
          CrosshairInEditor: nU || eU,
          CrosshairSpreads: void 0 !== qU
        }),
        children: (0, AU.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: fU.x,
            top: fU.y,
            opacity: jU.opacity / 100
          },
          children: (0, AU.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [zU.ringOutline && (0, AU.jsx)("div", {
              className: "CrosshairRing",
              style: LU(zU.ringOutline, WU, HU)
            }), zU.outlines.map(((UU, jU) => (0, AU.jsx)("div", {
              className: "CrosshairPart",
              ...NU(UU),
              style: RU(UU, SU, WU, HU)
            }, `o${jU}`))), zU.ring && (0, AU.jsx)("div", {
              className: "CrosshairRing",
              style: LU(zU.ring, WU, tU)
            }), zU.fills.map(((UU, jU) => (0, AU.jsx)("div", {
              className: "CrosshairPart",
              ...NU(UU),
              style: RU(UU, SU, WU, tU)
            }, `f${jU}`)))]
          })
        })
      })
    }
  },
  39345: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      g: () => aU,
      h: () => WU
    });
    var nU = eU(39330);
    const FU = "XH1-",
      OU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      pU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KU = ["color", "outlineColor"],
      TU = 1 + 3 * KU.length + pU.length + 1,
      wU = Math.ceil(8 * TU / Math.log2(62)),
      qU = FU.length + wU;

    function uU(UU) {
      let jU = 90;
      for (const eU of UU) jU = 31 * jU + eU & 255;
      return jU
    }
    const AU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      lU = BigInt(AU.length);

    function JU(UU, jU) {
      let eU = 0n;
      for (const FU of UU) {
        const UU = AU.indexOf(FU);
        if (UU < 0) return null;
        eU = eU * lU + BigInt(UU)
      }
      if (eU >> BigInt(8 * jU) !== 0n) return null;
      const nU = [];
      for (let FU = 0; FU < jU; FU++) nU.unshift(Number(0xffn & eU)), eU >>= 8n;
      return nU
    }

    function WU(UU) {
      let jU = "shapes" === UU.style ? 1 : 0;
      OU.forEach(((eU, nU) => {
        UU[eU] && (jU |= 1 << nU + 1)
      }));
      const eU = [jU];
      for (const FU of KU) {
        const jU = (0, nU.j)(FU, UU[FU]);
        eU.push(jU >> 16 & 255, jU >> 8 & 255, 255 & jU)
      }
      for (const FU of pU) {
        const {
          min: jU,
          step: OU
        } = nU.e[FU];
        eU.push(Math.round(((0, nU.j)(FU, UU[FU]) - jU) / OU))
      }
      return eU.push(uU(eU)), FU + function(UU, jU) {
        let eU = 0n;
        for (const FU of UU) eU = eU << 8n | BigInt(FU);
        let nU = "";
        for (let FU = 0; FU < jU; FU++) nU = AU[Number(eU % lU)] + nU, eU /= lU;
        return nU
      }(eU, wU)
    }

    function aU(UU) {
      for (const jU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${wU}})`, "gi"))) {
        const UU = zU(JU(jU[1], TU));
        if (UU) return UU
      }
      return null
    }

    function zU(UU) {
      if (!UU || UU.length !== TU || uU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
      const jU = UU[0],
        eU = {
          ...nU.g,
          style: 1 & jU ? "shapes" : "classic"
        };
      OU.forEach(((UU, nU) => {
        eU[UU] = 0 !== (jU & 1 << nU + 1)
      }));
      let FU = 1;
      for (const nU of KU) eU[nU] = UU[FU] << 16 | UU[FU + 1] << 8 | UU[FU + 2], FU += 3;
      for (const OU of pU) {
        const {
          min: jU,
          step: pU
        } = nU.e[OU];
        eU[OU] = (0, nU.j)(OU, jU + UU[FU] * pU), FU++
      }
      return eU
    }
  },
  39330: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      j: () => OU,
      n: () => wU,
      q: () => TU,
      s: () => qU,
      t: () => KU,
      u: () => pU
    });
    const nU = {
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
      FU = Object.freeze({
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

    function OU(UU, jU) {
      var eU;
      const {
        min: OU,
        max: pU,
        step: KU
      } = nU[UU];
      if (!Number.isFinite(jU)) return FU[UU];
      const TU = (null !== (eU = String(KU).split(".")[1]) && void 0 !== eU ? eU : "").length,
        wU = Number((Math.round(jU / KU) * KU).toFixed(TU));
      return Math.min(pU, Math.max(OU, wU))
    }

    function pU(UU, jU, eU) {
      const nU = "number" === typeof eU ? OU(jU, eU) : eU;
      return {
        ...UU,
        [jU]: nU
      }
    }

    function KU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(FU).every((nU => eU.includes(nU) || UU[nU] === jU[nU]))
    }

    function TU(UU) {
      return KU(UU, FU)
    }

    function wU(UU) {
      return `#${UU.toString(16).padStart(6,"0")}`
    }

    function qU(UU) {
      const jU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
      return jU ? parseInt(jU[1], 16) : null
    }
  },
  39350: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      f: () => uU,
      j: () => AU,
      l: () => lU
    });
    var nU = eU(70),
      FU = eU(32),
      OU = eU(39345),
      pU = eU(39330);
    const KU = "crosshairCode";
    let TU = null;
    const wU = new Set;

    function qU() {
      if (null === TU) {
        var UU;
        const jU = FU.g.getItem(KU);
        TU = null !== (UU = "string" === typeof jU ? (0, OU.g)(jU) : null) && void 0 !== UU ? UU : pU.g
      }
      return TU
    }

    function uU(UU) {
      TU = UU, (0, pU.q)(UU) ? FU.g.removeItem(KU) : FU.g.setItem(KU, (0, OU.h)(UU));
      for (const jU of wU) jU()
    }

    function AU(UU) {
      return wU.add(UU), () => {
        wU.delete(UU)
      }
    }

    function lU() {
      const [UU, jU] = (0, nU.useState)(qU);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          jU(qU())
        };
        return UU(), AU(UU)
      }), []), UU
    }
  },
  39323: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => FU
    });
    var nU = eU(15);

    function FU(UU, jU) {
      return UU && !jU
    }

    function OU() {
      return FU(nU.e.get("isTouchScreen"), nU.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  13095: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => pU,
      k: () => KU,
      m: () => TU
    });
    var nU = eU(22);
    const FU = "touchSprintChanged";
    let OU = !0;

    function pU() {
      return OU
    }

    function KU(UU) {
      UU !== OU && (OU = UU, nU.m.Au(FU, UU))
    }

    function TU(UU, jU) {
      return null !== UU && null !== jU && UU > jU
    }
  },
  39458: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU
    });
    var nU = eU(144);
    const FU = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function OU(UU) {
      return (0, nU.c)(FU, UU)
    }
  },
  39341: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);