export const id = 227;
export const ids = [227];
export const modules = {
  38853: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => He
    });
    Ne(38858);
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(38851);

    function te(ee, Pe) {
      return Math.max(1, Math.round(ee * Pe))
    }

    function le(ee, Pe) {
      const Ne = Pe * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Me = function(ee, Pe) {
          if (ee.lines) return te(ee.lineThickness, Pe) % 2;
          if (ee.dot) return te(ee.dotSize, Pe) % 2;
          return se(ee, Pe) % 2
        }(ee, Pe),
        qe = Qe(ee.lineThickness * Ne, Me),
        ye = te(ee.lineLength, Ne),
        Ye = Math.round(ee.gap * Ne),
        le = ee.outline > 0 ? te(ee.outline, Ne) : 0,
        Re = [];
      if (ee.lines && (Re.push({
          x: qe + Ye,
          y: 0,
          w: ye,
          h: qe,
          arm: "right"
        }), Re.push({
          x: -Ye - ye,
          y: 0,
          w: ye,
          h: qe,
          arm: "left"
        }), Re.push({
          x: 0,
          y: qe + Ye,
          w: qe,
          h: ye,
          arm: "down"
        }), ee.tStyle || Re.push({
          x: 0,
          y: -Ye - ye,
          w: qe,
          h: ye,
          arm: "up"
        }), 0 === Ye && Re.push({
          x: 0,
          y: 0,
          w: qe,
          h: qe
        })), ee.dot) {
        const Pe = Qe(ee.dotSize * Ne, Me),
          ye = ee.lines && 0 === Ye && ee.dotSize > ee.lineThickness ? Math.max(Pe, qe + 2) : Pe,
          te = (qe - ye) / 2;
        Re.push({
          x: te,
          y: te,
          w: ye,
          h: ye
        })
      }
      const Le = Re.map((ee => ({
        ...ee,
        x: ee.x - le,
        y: ee.y - le,
        w: ee.w + 2 * le,
        h: ee.h + 2 * le
      })));
      let me = null,
        he = null;
      if (ee.circle) {
        const Pe = te(ee.circleThickness, Ne),
          ye = function(ee, Pe) {
            return ee + (ee % 2 === Pe ? 0 : 1)
          }(se(ee, Ne), Me),
          Ye = (qe - ye) / 2;
        me = xe(Ye, ye, Pe), le > 0 && (he = xe(Ye - le, ye + 2 * le, Pe + 2 * le))
      }
      return {
        cell: qe,
        fills: Re,
        outlines: le > 0 ? Le : [],
        ring: me,
        ringOutline: he
      }
    }

    function se(ee, Pe) {
      return Math.round(ee.circleRadius * Pe * 2 + te(ee.circleThickness, Pe))
    }

    function Qe(ee, Pe) {
      return Math.max(2 - Pe, 2 * Math.round((ee - Pe) / 2) + Pe)
    }

    function xe(ee, Pe, Ne) {
      const Me = 2 * Ne >= Pe - 1;
      return {
        x: ee,
        y: ee,
        size: Pe,
        border: Math.min(Ne, Math.floor(Pe / 2)),
        filled: Me
      }
    }
    var Re = Ne(1411);
    const Le = 1.4,
      me = .999,
      he = .001;

    function ue(ee) {
      return String(ee ? me : he)
    }

    function He(ee) {
      return "classic" === ee.settings.style ? (0, Re.jsx)(Ve, {
        ...ee
      }) : (0, Re.jsx)(We, {
        ...ee
      })
    }
    const Xe = .125;

    function de(ee, Pe) {
      const Ne = {};
      if (ee.color !== Ye.f.color && (Ne.color = (0, Ye.m)(ee.color)), ee.opacity !== Ye.f.opacity && (Ne.opacity = ee.opacity / 100), ee.outline !== Ye.f.outline || ee.outlineColor !== Ye.f.outlineColor) {
        const Pe = ee.outline,
          Me = (0, Ye.m)(ee.outlineColor);
        Ne.textShadow = Pe > 0 ? `-${Pe}px 0 ${Me}, 0 ${Pe}px ${Me}, ${Pe}px 0 ${Me}, 0 -${Pe}px ${Me}` : "none"
      }
      if (ee.size !== Ye.f.size) {
        const Me = ee.size / 100;
        Ne.fontSize = Pe ? `calc(max(1.3rem, 18px) * ${Me})` : `calc(1.3rem * ${Me})`, Ne.marginTop = `-${Xe}em`, Ne.transformOrigin = `50% calc(50% + ${Xe}em)`
      }
      return Ne
    }

    function Ve(ee) {
      let {
        settings: Pe,
        touch: Ne,
        inPreview: Me,
        inEditor: Ye,
        pressed: te = !1,
        pressRef: le
      } = ee;
      const se = (0, ye.useRef)(null),
        Qe = (0, ye.useRef)(null),
        xe = void 0 !== le && Pe.growOnClick;
      (0, ye.useLayoutEffect)((() => {
        if (le && xe) return le.current = ee => {
          se.current && Qe.current && (se.current.style.opacity = ue(!ee), Qe.current.style.opacity = ue(ee))
        }, () => {
          le.current = null
        }
      }), [le, xe]);
      const me = ee => (0, Re.jsx)("div", {
        className: qe()("Crosshair", {
          Touch: Ne,
          CrosshairInPreview: Me,
          CrosshairInEditor: Ye || Me
        }),
        style: {
          transform: ee ? `scale(${Le})` : "scale(1)",
          ...de(Pe, Ne)
        },
        children: "+"
      });
      return xe ? (0, Re.jsxs)(Re.Fragment, {
        children: [(0, Re.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: se,
          style: {
            opacity: ue(!te)
          },
          children: me(!1)
        }), (0, Re.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Qe,
          style: {
            opacity: ue(te)
          },
          children: me(!0)
        })]
      }) : me(te && Pe.growOnClick)
    }

    function Fe(ee, Pe) {
      return ee / Pe + "px"
    }

    function Se(ee, Pe, Ne, Me) {
      return {
        ...Ke(ee, Pe, Ne),
        width: Fe(ee.w, Ne),
        height: Fe(ee.h, Ne),
        background: Me
      }
    }

    function Ze(ee, Pe, Ne) {
      return {
        left: Fe(ee.x, Pe),
        top: Fe(ee.y, Pe),
        width: Fe(ee.size, Pe),
        height: Fe(ee.size, Pe),
        borderWidth: Fe(ee.border, Pe),
        borderColor: Ne,
        background: ee.filled ? Ne : void 0
      }
    }
    const je = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Ke(ee, Pe, Ne) {
      const [Me, qe] = ee.arm ? je[ee.arm] : [0, 0], ye = Math.round(Pe * Ne);
      return {
        left: Fe(ee.x + Me * ye, Ne),
        top: Fe(ee.y + qe * ye, Ne)
      }
    }

    function ze(ee) {
      return ee.arm ? {
        "data-arm": ee.arm,
        "data-x": ee.x,
        "data-y": ee.y
      } : {}
    }

    function We(ee) {
      let {
        settings: Pe,
        inPreview: Ne,
        inEditor: Me,
        pressed: te = !1,
        spread: se,
        spreadRef: Qe
      } = ee;
      const xe = (0, ye.useRef)(null),
        {
          box: me,
          dpr: he
        } = function(ee) {
          const [Pe, Ne] = (0, ye.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, ye.useLayoutEffect)((() => {
            const Pe = ee.current;
            if (!Pe) return;
            const Me = () => {
              const ee = Pe.getBoundingClientRect(),
                Me = window.devicePixelRatio || 1;
              Ne((Pe => Pe.dpr === Me && Pe.box.left === ee.left && Pe.box.top === ee.top && Pe.box.width === ee.width && Pe.box.height === ee.height ? Pe : {
                box: {
                  left: ee.left,
                  top: ee.top,
                  width: ee.width,
                  height: ee.height
                },
                dpr: Me
              }))
            };
            Me();
            const qe = new ResizeObserver(Me);
            return qe.observe(Pe), window.addEventListener("resize", Me), window.addEventListener("scroll", Me, !0), () => {
              qe.disconnect(), window.removeEventListener("resize", Me), window.removeEventListener("scroll", Me, !0)
            }
          }), [ee]), Pe
        }(xe),
        ue = (0, ye.useRef)(he);
      ue.current = he;
      const He = le(Pe, he, te && Pe.growOnClick ? Le : 1),
        Xe = function(ee, Pe, Ne) {
          const Me = Math.round((ee.left + ee.width / 2) * Ne - Pe / 2),
            qe = Math.round((ee.top + ee.height / 2) * Ne - Pe / 2);
          return {
            x: Me / Ne - ee.left,
            y: qe / Ne - ee.top
          }
        }(me, He.cell, he),
        de = (0, Ye.m)(Pe.color),
        Ve = (0, Ye.m)(Pe.outlineColor),
        Fe = (0, ye.useRef)(0);
      (0, ye.useLayoutEffect)((() => {
        if (Qe) return Qe.current = ee => {
          var Pe;
          Fe.current = ee, null === (Pe = xe.current) || void 0 === Pe || Pe.querySelectorAll("[data-arm]").forEach((Pe => {
            Object.assign(Pe.style, Ke(function(ee) {
              return {
                x: Number(ee.dataset.x),
                y: Number(ee.dataset.y),
                arm: ee.dataset.arm
              }
            }(Pe), ee, ue.current))
          }))
        }, () => {
          Qe.current = null
        }
      }), [Qe]);
      const je = null !== se && void 0 !== se ? se : Fe.current;
      return (0, Re.jsx)("div", {
        ref: xe,
        className: qe()("CrosshairShapes", {
          CrosshairInPreview: Ne,
          CrosshairInEditor: Me || Ne,
          CrosshairSpreads: void 0 !== Qe
        }),
        children: (0, Re.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Xe.x,
            top: Xe.y,
            opacity: Pe.opacity / 100
          },
          children: (0, Re.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [He.ringOutline && (0, Re.jsx)("div", {
              className: "CrosshairRing",
              style: Ze(He.ringOutline, he, Ve)
            }), He.outlines.map(((ee, Pe) => (0, Re.jsx)("div", {
              className: "CrosshairPart",
              ...ze(ee),
              style: Se(ee, je, he, Ve)
            }, `o${Pe}`))), He.ring && (0, Re.jsx)("div", {
              className: "CrosshairRing",
              style: Ze(He.ring, he, de)
            }), He.fills.map(((ee, Pe) => (0, Re.jsx)("div", {
              className: "CrosshairPart",
              ...ze(ee),
              style: Se(ee, je, he, de)
            }, `f${Pe}`)))]
          })
        })
      })
    }
  },
  38867: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      e: () => ue,
      f: () => he
    });
    var Me = Ne(38851);
    const qe = "XH1-",
      ye = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ye = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      te = ["color", "outlineColor"],
      le = 1 + 3 * te.length + Ye.length + 1,
      se = Math.ceil(8 * le / Math.log2(62)),
      Qe = qe.length + se;

    function xe(ee) {
      let Pe = 90;
      for (const Ne of ee) Pe = 31 * Pe + Ne & 255;
      return Pe
    }
    const Re = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Le = BigInt(Re.length);

    function me(ee, Pe) {
      let Ne = 0n;
      for (const qe of ee) {
        const ee = Re.indexOf(qe);
        if (ee < 0) return null;
        Ne = Ne * Le + BigInt(ee)
      }
      if (Ne >> BigInt(8 * Pe) !== 0n) return null;
      const Me = [];
      for (let qe = 0; qe < Pe; qe++) Me.unshift(Number(0xffn & Ne)), Ne >>= 8n;
      return Me
    }

    function he(ee) {
      let Pe = "shapes" === ee.style ? 1 : 0;
      ye.forEach(((Ne, Me) => {
        ee[Ne] && (Pe |= 1 << Me + 1)
      }));
      const Ne = [Pe];
      for (const qe of te) {
        const Pe = (0, Me.j)(qe, ee[qe]);
        Ne.push(Pe >> 16 & 255, Pe >> 8 & 255, 255 & Pe)
      }
      for (const qe of Ye) {
        const {
          min: Pe,
          step: ye
        } = Me.c[qe];
        Ne.push(Math.round(((0, Me.j)(qe, ee[qe]) - Pe) / ye))
      }
      return Ne.push(xe(Ne)), qe + function(ee, Pe) {
        let Ne = 0n;
        for (const qe of ee) Ne = Ne << 8n | BigInt(qe);
        let Me = "";
        for (let qe = 0; qe < Pe; qe++) Me = Re[Number(Ne % Le)] + Me, Ne /= Le;
        return Me
      }(Ne, se)
    }

    function ue(ee) {
      for (const Pe of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${se}})`, "gi"))) {
        const ee = He(me(Pe[1], le));
        if (ee) return ee
      }
      return null
    }

    function He(ee) {
      if (!ee || ee.length !== le || xe(ee.slice(0, -1)) !== ee[ee.length - 1]) return null;
      const Pe = ee[0],
        Ne = {
          ...Me.f,
          style: 1 & Pe ? "shapes" : "classic"
        };
      ye.forEach(((ee, Me) => {
        Ne[ee] = 0 !== (Pe & 1 << Me + 1)
      }));
      let qe = 1;
      for (const Me of te) Ne[Me] = ee[qe] << 16 | ee[qe + 1] << 8 | ee[qe + 2], qe += 3;
      for (const ye of Ye) {
        const {
          min: Pe,
          step: Ye
        } = Me.c[ye];
        Ne[ye] = (0, Me.j)(ye, Pe + ee[qe] * Ye), qe++
      }
      return Ne
    }
  },
  38851: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      f: () => qe,
      j: () => ye,
      m: () => se,
      q: () => le,
      r: () => Qe,
      v: () => te,
      z: () => Ye
    });
    const Me = {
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
      qe = Object.freeze({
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

    function ye(ee, Pe) {
      var Ne;
      const {
        min: ye,
        max: Ye,
        step: te
      } = Me[ee];
      if (!Number.isFinite(Pe)) return qe[ee];
      const le = (null !== (Ne = String(te).split(".")[1]) && void 0 !== Ne ? Ne : "").length,
        se = Number((Math.round(Pe / te) * te).toFixed(le));
      return Math.min(Ye, Math.max(ye, se))
    }

    function Ye(ee, Pe, Ne) {
      const Me = "number" === typeof Ne ? ye(Pe, Ne) : Ne;
      return {
        ...ee,
        [Pe]: Me
      }
    }

    function te(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(qe).every((Me => Ne.includes(Me) || ee[Me] === Pe[Me]))
    }

    function le(ee) {
      return te(ee, qe)
    }

    function se(ee) {
      return `#${ee.toString(16).padStart(6,"0")}`
    }

    function Qe(ee) {
      const Pe = /^#?([0-9a-f]{6})$/i.exec(ee.trim());
      return Pe ? parseInt(Pe[1], 16) : null
    }
  },
  38871: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      g: () => xe,
      i: () => Re,
      l: () => Le
    });
    var Me = Ne(64),
      qe = Ne(37),
      ye = Ne(38867),
      Ye = Ne(38851);
    const te = "crosshairCode";
    let le = null;
    const se = new Set;

    function Qe() {
      if (null === le) {
        var ee;
        const Pe = qe.k.getItem(te);
        le = null !== (ee = "string" === typeof Pe ? (0, ye.e)(Pe) : null) && void 0 !== ee ? ee : Ye.f
      }
      return le
    }

    function xe(ee) {
      le = ee, (0, Ye.q)(ee) ? qe.k.removeItem(te) : qe.k.setItem(te, (0, ye.f)(ee));
      for (const Pe of se) Pe()
    }

    function Re(ee) {
      return se.add(ee), () => {
        se.delete(ee)
      }
    }

    function Le() {
      const [ee, Pe] = (0, Me.useState)(Qe);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Pe(Qe())
        };
        return ee(), Re(ee)
      }), []), ee
    }
  },
  38968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      d: () => le,
      g: () => te
    });
    var Me = Ne(141);
    const qe = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ye = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ye = qe;
    new Map, new Map, new Map;

    function te(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function le(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(Ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function se(ee, Pe) {
      const Ne = ee[Pe];
      return void 0 === Ne || null === ("pet" === Pe ? te(Ne) : le(Ne)) ? null : Ne
    }
  },
  38843: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => qe
    });
    var Me = Ne(23);

    function qe(ee, Pe) {
      return ee && !Pe
    }

    function ye() {
      return qe(Me.d.get("isTouchScreen"), Me.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  12884: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      d: () => Ye,
      e: () => te,
      h: () => le
    });
    var Me = Ne(29);
    const qe = "touchSprintChanged";
    let ye = !0;

    function Ye() {
      return ye
    }

    function te(ee) {
      ee !== ye && (ye = ee, Me.l.Dx(qe, ee))
    }

    function le(ee, Pe) {
      return null !== ee && null !== Pe && ee > Pe
    }
  },
  38976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    var Me = Ne(141);
    const qe = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function ye(ee) {
      return (0, Me.e)(qe, ee)
    }
  },
  38858: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);