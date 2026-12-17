export const id = 227;
export const ids = [227];
export const modules = {
  38906: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO
    });
    MO(38915);
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(38900);

    function uO(OO, DO) {
      return Math.max(1, Math.round(OO * DO))
    }

    function kO(OO, DO) {
      const MO = DO * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        TO = function(OO, DO) {
          if (OO.lines) return uO(OO.lineThickness, DO) % 2;
          if (OO.dot) return uO(OO.dotSize, DO) % 2;
          return aO(OO, DO) % 2
        }(OO, DO),
        SO = QO(OO.lineThickness * MO, TO),
        HO = uO(OO.lineLength, MO),
        IO = Math.round(OO.gap * MO),
        kO = OO.outline > 0 ? uO(OO.outline, MO) : 0,
        gO = [];
      if (OO.lines && (gO.push({
          x: SO + IO,
          y: 0,
          w: HO,
          h: SO,
          arm: "right"
        }), gO.push({
          x: -IO - HO,
          y: 0,
          w: HO,
          h: SO,
          arm: "left"
        }), gO.push({
          x: 0,
          y: SO + IO,
          w: SO,
          h: HO,
          arm: "down"
        }), OO.tStyle || gO.push({
          x: 0,
          y: -IO - HO,
          w: SO,
          h: HO,
          arm: "up"
        }), 0 === IO && gO.push({
          x: 0,
          y: 0,
          w: SO,
          h: SO
        })), OO.dot) {
        const DO = QO(OO.dotSize * MO, TO),
          HO = OO.lines && 0 === IO && OO.dotSize > OO.lineThickness ? Math.max(DO, SO + 2) : DO,
          uO = (SO - HO) / 2;
        gO.push({
          x: uO,
          y: uO,
          w: HO,
          h: HO
        })
      }
      const zO = gO.map((OO => ({
        ...OO,
        x: OO.x - kO,
        y: OO.y - kO,
        w: OO.w + 2 * kO,
        h: OO.h + 2 * kO
      })));
      let EO = null,
        PO = null;
      if (OO.circle) {
        const DO = uO(OO.circleThickness, MO),
          HO = function(OO, DO) {
            return OO + (OO % 2 === DO ? 0 : 1)
          }(aO(OO, MO), TO),
          IO = (SO - HO) / 2;
        EO = LO(IO, HO, DO), kO > 0 && (PO = LO(IO - kO, HO + 2 * kO, DO + 2 * kO))
      }
      return {
        cell: SO,
        fills: gO,
        outlines: kO > 0 ? zO : [],
        ring: EO,
        ringOutline: PO
      }
    }

    function aO(OO, DO) {
      return Math.round(OO.circleRadius * DO * 2 + uO(OO.circleThickness, DO))
    }

    function QO(OO, DO) {
      return Math.max(2 - DO, 2 * Math.round((OO - DO) / 2) + DO)
    }

    function LO(OO, DO, MO) {
      const TO = 2 * MO >= DO - 1;
      return {
        x: OO,
        y: OO,
        size: DO,
        border: Math.min(MO, Math.floor(DO / 2)),
        filled: TO
      }
    }
    var gO = MO(1386);
    const zO = 1.4,
      EO = .999,
      PO = .001;

    function xO(OO) {
      return String(OO ? EO : PO)
    }

    function XO(OO) {
      return "classic" === OO.settings.style ? (0, gO.jsx)(CO, {
        ...OO
      }) : (0, gO.jsx)(jO, {
        ...OO
      })
    }
    const pO = .125;

    function wO(OO, DO) {
      const MO = {};
      if (OO.color !== IO.c.color && (MO.color = (0, IO.g)(OO.color)), OO.opacity !== IO.c.opacity && (MO.opacity = OO.opacity / 100), OO.outline !== IO.c.outline || OO.outlineColor !== IO.c.outlineColor) {
        const DO = OO.outline,
          TO = (0, IO.g)(OO.outlineColor);
        MO.textShadow = DO > 0 ? `-${DO}px 0 ${TO}, 0 ${DO}px ${TO}, ${DO}px 0 ${TO}, 0 -${DO}px ${TO}` : "none"
      }
      if (OO.size !== IO.c.size) {
        const TO = OO.size / 100;
        MO.fontSize = DO ? `calc(max(1.3rem, 18px) * ${TO})` : `calc(1.3rem * ${TO})`, MO.marginTop = `-${pO}em`, MO.transformOrigin = `50% calc(50% + ${pO}em)`
      }
      return MO
    }

    function CO(OO) {
      let {
        settings: DO,
        touch: MO,
        inPreview: TO,
        inEditor: IO,
        pressed: uO = !1,
        pressRef: kO
      } = OO;
      const aO = (0, HO.useRef)(null),
        QO = (0, HO.useRef)(null),
        LO = void 0 !== kO && DO.growOnClick;
      (0, HO.useLayoutEffect)((() => {
        if (kO && LO) return kO.current = OO => {
          aO.current && QO.current && (aO.current.style.opacity = xO(!OO), QO.current.style.opacity = xO(OO))
        }, () => {
          kO.current = null
        }
      }), [kO, LO]);
      const EO = OO => (0, gO.jsx)("div", {
        className: SO()("Crosshair", {
          Touch: MO,
          CrosshairInPreview: TO,
          CrosshairInEditor: IO || TO
        }),
        style: {
          transform: OO ? `scale(${zO})` : "scale(1)",
          ...wO(DO, MO)
        },
        children: "+"
      });
      return LO ? (0, gO.jsxs)(gO.Fragment, {
        children: [(0, gO.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: aO,
          style: {
            opacity: xO(!uO)
          },
          children: EO(!1)
        }), (0, gO.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: QO,
          style: {
            opacity: xO(uO)
          },
          children: EO(!0)
        })]
      }) : EO(uO && DO.growOnClick)
    }

    function ZO(OO, DO) {
      return OO / DO + "px"
    }

    function KO(OO, DO, MO, TO) {
      return {
        ...AO(OO, DO, MO),
        width: ZO(OO.w, MO),
        height: ZO(OO.h, MO),
        background: TO
      }
    }

    function UO(OO, DO, MO) {
      return {
        left: ZO(OO.x, DO),
        top: ZO(OO.y, DO),
        width: ZO(OO.size, DO),
        height: ZO(OO.size, DO),
        borderWidth: ZO(OO.border, DO),
        borderColor: MO,
        background: OO.filled ? MO : void 0
      }
    }
    const sO = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function AO(OO, DO, MO) {
      const [TO, SO] = OO.arm ? sO[OO.arm] : [0, 0], HO = Math.round(DO * MO);
      return {
        left: ZO(OO.x + TO * HO, MO),
        top: ZO(OO.y + SO * HO, MO)
      }
    }

    function RO(OO) {
      return OO.arm ? {
        "data-arm": OO.arm,
        "data-x": OO.x,
        "data-y": OO.y
      } : {}
    }

    function jO(OO) {
      let {
        settings: DO,
        inPreview: MO,
        inEditor: TO,
        pressed: uO = !1,
        spread: aO,
        spreadRef: QO
      } = OO;
      const LO = (0, HO.useRef)(null),
        {
          box: EO,
          dpr: PO
        } = function(OO) {
          const [DO, MO] = (0, HO.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, HO.useLayoutEffect)((() => {
            const DO = OO.current;
            if (!DO) return;
            const TO = () => {
              const OO = DO.getBoundingClientRect(),
                TO = window.devicePixelRatio || 1;
              MO((DO => DO.dpr === TO && DO.box.left === OO.left && DO.box.top === OO.top && DO.box.width === OO.width && DO.box.height === OO.height ? DO : {
                box: {
                  left: OO.left,
                  top: OO.top,
                  width: OO.width,
                  height: OO.height
                },
                dpr: TO
              }))
            };
            TO();
            const SO = new ResizeObserver(TO);
            return SO.observe(DO), window.addEventListener("resize", TO), window.addEventListener("scroll", TO, !0), () => {
              SO.disconnect(), window.removeEventListener("resize", TO), window.removeEventListener("scroll", TO, !0)
            }
          }), [OO]), DO
        }(LO),
        xO = (0, HO.useRef)(PO);
      xO.current = PO;
      const XO = kO(DO, PO, uO && DO.growOnClick ? zO : 1),
        pO = function(OO, DO, MO) {
          const TO = Math.round((OO.left + OO.width / 2) * MO - DO / 2),
            SO = Math.round((OO.top + OO.height / 2) * MO - DO / 2);
          return {
            x: TO / MO - OO.left,
            y: SO / MO - OO.top
          }
        }(EO, XO.cell, PO),
        wO = (0, IO.g)(DO.color),
        CO = (0, IO.g)(DO.outlineColor),
        ZO = (0, HO.useRef)(0);
      (0, HO.useLayoutEffect)((() => {
        if (QO) return QO.current = OO => {
          var DO;
          ZO.current = OO, null === (DO = LO.current) || void 0 === DO || DO.querySelectorAll("[data-arm]").forEach((DO => {
            Object.assign(DO.style, AO(function(OO) {
              return {
                x: Number(OO.dataset.x),
                y: Number(OO.dataset.y),
                arm: OO.dataset.arm
              }
            }(DO), OO, xO.current))
          }))
        }, () => {
          QO.current = null
        }
      }), [QO]);
      const sO = null !== aO && void 0 !== aO ? aO : ZO.current;
      return (0, gO.jsx)("div", {
        ref: LO,
        className: SO()("CrosshairShapes", {
          CrosshairInPreview: MO,
          CrosshairInEditor: TO || MO,
          CrosshairSpreads: void 0 !== QO
        }),
        children: (0, gO.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: pO.x,
            top: pO.y,
            opacity: DO.opacity / 100
          },
          children: (0, gO.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [XO.ringOutline && (0, gO.jsx)("div", {
              className: "CrosshairRing",
              style: UO(XO.ringOutline, PO, CO)
            }), XO.outlines.map(((OO, DO) => (0, gO.jsx)("div", {
              className: "CrosshairPart",
              ...RO(OO),
              style: KO(OO, sO, PO, CO)
            }, `o${DO}`))), XO.ring && (0, gO.jsx)("div", {
              className: "CrosshairRing",
              style: UO(XO.ring, PO, wO)
            }), XO.fills.map(((OO, DO) => (0, gO.jsx)("div", {
              className: "CrosshairPart",
              ...RO(OO),
              style: KO(OO, sO, PO, wO)
            }, `f${DO}`)))]
          })
        })
      })
    }
  },
  38917: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      i: () => xO,
      l: () => PO
    });
    var TO = MO(38900);
    const SO = "XH1-",
      HO = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      IO = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      uO = ["color", "outlineColor"],
      kO = 1 + 3 * uO.length + IO.length + 1,
      aO = Math.ceil(8 * kO / Math.log2(62)),
      QO = SO.length + aO;

    function LO(OO) {
      let DO = 90;
      for (const MO of OO) DO = 31 * DO + MO & 255;
      return DO
    }
    const gO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      zO = BigInt(gO.length);

    function EO(OO, DO) {
      let MO = 0n;
      for (const SO of OO) {
        const OO = gO.indexOf(SO);
        if (OO < 0) return null;
        MO = MO * zO + BigInt(OO)
      }
      if (MO >> BigInt(8 * DO) !== 0n) return null;
      const TO = [];
      for (let SO = 0; SO < DO; SO++) TO.unshift(Number(0xffn & MO)), MO >>= 8n;
      return TO
    }

    function PO(OO) {
      let DO = "shapes" === OO.style ? 1 : 0;
      HO.forEach(((MO, TO) => {
        OO[MO] && (DO |= 1 << TO + 1)
      }));
      const MO = [DO];
      for (const SO of uO) {
        const DO = (0, TO.e)(SO, OO[SO]);
        MO.push(DO >> 16 & 255, DO >> 8 & 255, 255 & DO)
      }
      for (const SO of IO) {
        const {
          min: DO,
          step: HO
        } = TO.b[SO];
        MO.push(Math.round(((0, TO.e)(SO, OO[SO]) - DO) / HO))
      }
      return MO.push(LO(MO)), SO + function(OO, DO) {
        let MO = 0n;
        for (const SO of OO) MO = MO << 8n | BigInt(SO);
        let TO = "";
        for (let SO = 0; SO < DO; SO++) TO = gO[Number(MO % zO)] + TO, MO /= zO;
        return TO
      }(MO, aO)
    }

    function xO(OO) {
      for (const DO of OO.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${aO}})`, "gi"))) {
        const OO = XO(EO(DO[1], kO));
        if (OO) return OO
      }
      return null
    }

    function XO(OO) {
      if (!OO || OO.length !== kO || LO(OO.slice(0, -1)) !== OO[OO.length - 1]) return null;
      const DO = OO[0],
        MO = {
          ...TO.c,
          style: 1 & DO ? "shapes" : "classic"
        };
      HO.forEach(((OO, TO) => {
        MO[OO] = 0 !== (DO & 1 << TO + 1)
      }));
      let SO = 1;
      for (const TO of uO) MO[TO] = OO[SO] << 16 | OO[SO + 1] << 8 | OO[SO + 2], SO += 3;
      for (const HO of IO) {
        const {
          min: DO,
          step: IO
        } = TO.b[HO];
        MO[HO] = (0, TO.e)(HO, DO + OO[SO] * IO), SO++
      }
      return MO
    }
  },
  38900: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => SO,
      e: () => HO,
      g: () => aO,
      k: () => kO,
      o: () => QO,
      s: () => uO,
      t: () => IO
    });
    const TO = {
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
      SO = Object.freeze({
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

    function HO(OO, DO) {
      var MO;
      const {
        min: HO,
        max: IO,
        step: uO
      } = TO[OO];
      if (!Number.isFinite(DO)) return SO[OO];
      const kO = (null !== (MO = String(uO).split(".")[1]) && void 0 !== MO ? MO : "").length,
        aO = Number((Math.round(DO / uO) * uO).toFixed(kO));
      return Math.min(IO, Math.max(HO, aO))
    }

    function IO(OO, DO, MO) {
      const TO = "number" === typeof MO ? HO(DO, MO) : MO;
      return {
        ...OO,
        [DO]: TO
      }
    }

    function uO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(SO).every((TO => MO.includes(TO) || OO[TO] === DO[TO]))
    }

    function kO(OO) {
      return uO(OO, SO)
    }

    function aO(OO) {
      return `#${OO.toString(16).padStart(6,"0")}`
    }

    function QO(OO) {
      const DO = /^#?([0-9a-f]{6})$/i.exec(OO.trim());
      return DO ? parseInt(DO[1], 16) : null
    }
  },
  38926: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => LO,
      f: () => gO,
      i: () => zO
    });
    var TO = MO(63),
      SO = MO(27),
      HO = MO(38917),
      IO = MO(38900);
    const uO = "crosshairCode";
    let kO = null;
    const aO = new Set;

    function QO() {
      if (null === kO) {
        var OO;
        const DO = SO.g.getItem(uO);
        kO = null !== (OO = "string" === typeof DO ? (0, HO.i)(DO) : null) && void 0 !== OO ? OO : IO.c
      }
      return kO
    }

    function LO(OO) {
      kO = OO, (0, IO.k)(OO) ? SO.g.removeItem(uO) : SO.g.setItem(uO, (0, HO.l)(OO));
      for (const DO of aO) DO()
    }

    function gO(OO) {
      return aO.add(OO), () => {
        aO.delete(OO)
      }
    }

    function zO() {
      const [OO, DO] = (0, TO.useState)(QO);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          DO(QO())
        };
        return OO(), gO(OO)
      }), []), OO
    }
  },
  38897: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => SO
    });
    var TO = MO(13);

    function SO(OO, DO) {
      return OO && !DO
    }

    function HO() {
      return SO(TO.e.get("isTouchScreen"), TO.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  12768: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      d: () => IO,
      e: () => uO,
      g: () => kO
    });
    var TO = MO(18);
    const SO = "touchSprintChanged";
    let HO = !0;

    function IO() {
      return HO
    }

    function uO(OO) {
      OO !== HO && (HO = OO, TO.k.kL(SO, OO))
    }

    function kO(OO, DO) {
      return null !== OO && null !== DO && OO > DO
    }
  },
  39032: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(115);
    const SO = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function HO(OO) {
      return (0, TO.e)(SO, OO)
    }
  },
  38915: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);