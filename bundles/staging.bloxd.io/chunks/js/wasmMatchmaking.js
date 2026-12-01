export const id = 79;
export const ids = [79, 191];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  39174: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => me,
      e: () => Ie
    });
    Pe(36068);
    var Be = Pe(59),
      fe = Pe(1697),
      Ee = Pe(2269),
      Ne = Pe(2306),
      Qe = Pe(24),
      Fe = Pe(3529),
      ge = Pe(39177),
      Ue = Pe(39180),
      Ke = Pe(36055),
      ke = Pe(36065),
      ie = Pe(36078),
      de = Pe(1456);
    const me = (0, Be.memo)((function() {
      var ee;
      const {
        isTouchScreen: Me,
        clientEscMenuOptions: Pe,
        scriptedCameraFacing: Ee,
        crosshairShownOverride: me,
        crosshairGameView: Re
      } = (0, Qe.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ue = (0, Fe.k)("gunshotOrigin"), Ze = (0, Be.useRef)(null), Se = (0, Be.useRef)(!1), [re, De] = (0, Be.useState)(Oe);
      (0, fe.h)("cameraZoomSet", De), (0, Be.useEffect)((() => {
        De(Oe())
      }), []);
      const be = (0, Ne.h)("heldItemAim"),
        ne = be.gun,
        Ae = (0, ie.f)(),
        ae = (0, Be.useRef)(Ae);
      ae.current = Ae;
      const [oe, we] = (0, Be.useState)(!1);
      (0, Be.useEffect)((() => (0, Ue.g)("crosshairAccuracy", Ie)), []), (0, fe.h)("mouseState", (ee => {
        let {
          isDown: Me
        } = ee;
        Se.current = Me, Ze.current && (Ze.current.style.transform = (0, ke.e)(Me, ae.current.growOnClick)), "shapes" === ae.current.style && we(Me)
      }));
      const Je = (0, Ke.c)(Me, Pe.touchActionButtons);
      return (null !== (ee = (0, ge.e)(Re, me)) && void 0 !== ee ? ee : (0, ge.i)(be, re > 1, Je, ue)) ? "movement" === Ee || "cursor" === Ee ? null : (0, de.jsxs)(de.Fragment, {
        children: [ne && (0, de.jsx)(ve, {
          custom: Ae.forGuns && "shapes" === Ae.style ? Ae : null,
          touch: Me
        }), !ne && (0, de.jsx)(ke.d, {
          settings: Ae,
          touch: Me,
          pressRef: Ze,
          pressed: "shapes" === Ae.style ? oe : Se.current
        })]
      }) : null
    }));

    function Oe() {
      return Ee.gameBridge.lookup("cameraZoom", null)
    }
    const Re = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      ue = {
        current: null
      },
      Ze = {
        current: null
      };
    let Se = 0,
      re = 0;

    function Ie(ee) {
      re = ee, Re[0].current || ue.current || Ze.current ? be(ee) : Se = ee
    }

    function De(ee) {
      return ((0, ge.f)(ee) - (0, ge.f)(0)) * window.innerHeight / 100
    }

    function be(ee) {
      var Me;
      if (null === (Me = Ze.current) || void 0 === Me || Me.call(Ze, De(ee)), Re[0].current) {
        const Me = `${(0,ge.f)(ee)}vh`;
        Re[0].current.style.transform = `translateX(calc(0px - ${Me}))`, Re[1].current.style.transform = `translateX(calc(0px + ${Me}))`, Re[2].current.style.transform = `translateY(calc(0px - ${Me}))`, Re[3].current.style.transform = `translateY(calc(0px + ${Me}))`
      }
      ue.current && (ue.current.style.filter = `blur(${Math.round(ee/10)}px)`)
    }

    function ve(ee) {
      let {
        custom: Me,
        touch: Pe
      } = ee;
      const Ee = (0, fe.i)("aimingOverlay", "none"),
        Ne = "1.2vh",
        Qe = "0.3vh";
      (0, Be.useEffect)((() => {
        Se && be(Se)
      }), []);
      const Fe = (0, Be.useRef)(null !== Me);
      return (0, Be.useLayoutEffect)((() => {
        var ee;
        Me ? null === (ee = Ze.current) || void 0 === ee || ee.call(Ze, De(re)) : Fe.current && be(re);
        Fe.current = null !== Me
      }), [Me]), (0, de.jsxs)(de.Fragment, {
        children: ["sniper" === Ee && (0, de.jsxs)("div", {
          ref: ue,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, de.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, de.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, de.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, de.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, de.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Ee ? 0 : 1
          },
          children: [Me && (0, de.jsx)(ke.d, {
            settings: Me,
            touch: Pe,
            spreadRef: Ze
          }), !Me && (0, de.jsxs)(de.Fragment, {
            children: [(0, de.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ne,
                height: Qe,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Re[0]
            }), (0, de.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ne,
                height: Qe,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Re[1]
            }), (0, de.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Qe,
                height: Ne,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Re[2]
            }), (0, de.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Qe,
                height: Ne,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Re[3]
            })]
          })]
        })]
      })
    }
  },
  36065: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => me,
      e: () => de
    });
    Pe(36068);
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(36060);

    function Qe(ee, Me) {
      return Math.max(1, Math.round(ee * Me))
    }

    function Fe(ee, Me) {
      const Pe = Me * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Be = function(ee, Me) {
          if (ee.lines) return Qe(ee.lineThickness, Me) % 2;
          if (ee.dot) return Qe(ee.dotSize, Me) % 2;
          return ge(ee, Me) % 2
        }(ee, Me),
        fe = Ue(ee.lineThickness * Pe, Be),
        Ee = Qe(ee.lineLength, Pe),
        Ne = Math.round(ee.gap * Pe),
        Fe = ee.outline > 0 ? Qe(ee.outline, Pe) : 0,
        ke = [];
      if (ee.lines && (ke.push({
          x: fe + Ne,
          y: 0,
          w: Ee,
          h: fe,
          arm: "right"
        }), ke.push({
          x: -Ne - Ee,
          y: 0,
          w: Ee,
          h: fe,
          arm: "left"
        }), ke.push({
          x: 0,
          y: fe + Ne,
          w: fe,
          h: Ee,
          arm: "down"
        }), ee.tStyle || ke.push({
          x: 0,
          y: -Ne - Ee,
          w: fe,
          h: Ee,
          arm: "up"
        }), 0 === Ne && ke.push({
          x: 0,
          y: 0,
          w: fe,
          h: fe
        })), ee.dot) {
        const Me = Ue(ee.dotSize * Pe, Be),
          Ee = ee.lines && 0 === Ne && ee.dotSize > ee.lineThickness ? Math.max(Me, fe + 2) : Me,
          Qe = (fe - Ee) / 2;
        ke.push({
          x: Qe,
          y: Qe,
          w: Ee,
          h: Ee
        })
      }
      const ie = ke.map((ee => ({
        ...ee,
        x: ee.x - Fe,
        y: ee.y - Fe,
        w: ee.w + 2 * Fe,
        h: ee.h + 2 * Fe
      })));
      let de = null,
        me = null;
      if (ee.circle) {
        const Me = Qe(ee.circleThickness, Pe),
          Ee = function(ee, Me) {
            return ee + (ee % 2 === Me ? 0 : 1)
          }(ge(ee, Pe), Be),
          Ne = (fe - Ee) / 2;
        de = Ke(Ne, Ee, Me), Fe > 0 && (me = Ke(Ne - Fe, Ee + 2 * Fe, Me + 2 * Fe))
      }
      return {
        cell: fe,
        fills: ke,
        outlines: Fe > 0 ? ie : [],
        ring: de,
        ringOutline: me
      }
    }

    function ge(ee, Me) {
      return Math.round(ee.circleRadius * Me * 2 + Qe(ee.circleThickness, Me))
    }

    function Ue(ee, Me) {
      return Math.max(2 - Me, 2 * Math.round((ee - Me) / 2) + Me)
    }

    function Ke(ee, Me, Pe) {
      const Be = 2 * Pe >= Me - 1;
      return {
        x: ee,
        y: ee,
        size: Me,
        border: Math.min(Pe, Math.floor(Me / 2)),
        filled: Be
      }
    }
    var ke = Pe(1456);
    const ie = 1.4;

    function de(ee, Me) {
      return ee && Me ? `scale(${ie})` : "scale(1)"
    }

    function me(ee) {
      return "classic" === ee.settings.style ? (0, ke.jsx)(ue, {
        ...ee
      }) : (0, ke.jsx)(ve, {
        ...ee
      })
    }
    const Oe = .125;

    function Re(ee, Me) {
      const Pe = {};
      if (ee.color !== Ne.g.color && (Pe.color = (0, Ne.l)(ee.color)), ee.opacity !== Ne.g.opacity && (Pe.opacity = ee.opacity / 100), ee.outline !== Ne.g.outline || ee.outlineColor !== Ne.g.outlineColor) {
        const Me = ee.outline,
          Be = (0, Ne.l)(ee.outlineColor);
        Pe.textShadow = Me > 0 ? `-${Me}px 0 ${Be}, 0 ${Me}px ${Be}, ${Me}px 0 ${Be}, 0 -${Me}px ${Be}` : "none"
      }
      if (ee.size !== Ne.g.size) {
        const Be = ee.size / 100;
        Pe.fontSize = Me ? `calc(max(1.3rem, 18px) * ${Be})` : `calc(1.3rem * ${Be})`, Pe.marginTop = `-${Oe}em`, Pe.transformOrigin = `50% calc(50% + ${Oe}em)`
      }
      return Pe
    }

    function ue(ee) {
      let {
        settings: Me,
        touch: Pe,
        inPreview: Be,
        inEditor: Ee,
        pressed: Ne = !1,
        pressRef: Qe
      } = ee;
      return (0, ke.jsx)("div", {
        className: fe()("Crosshair", {
          Touch: Pe,
          CrosshairInPreview: Be,
          CrosshairInEditor: Ee || Be
        }),
        ref: Qe,
        style: {
          transform: de(Ne, Me.growOnClick),
          ...Re(Me, Pe)
        },
        children: "+"
      })
    }

    function Ze(ee, Me) {
      return ee / Me + "px"
    }

    function Se(ee, Me, Pe, Be) {
      return {
        ...De(ee, Me, Pe),
        width: Ze(ee.w, Pe),
        height: Ze(ee.h, Pe),
        background: Be
      }
    }

    function re(ee, Me, Pe) {
      return {
        left: Ze(ee.x, Me),
        top: Ze(ee.y, Me),
        width: Ze(ee.size, Me),
        height: Ze(ee.size, Me),
        borderWidth: Ze(ee.border, Me),
        borderColor: Pe,
        background: ee.filled ? Pe : void 0
      }
    }
    const Ie = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function De(ee, Me, Pe) {
      const [Be, fe] = ee.arm ? Ie[ee.arm] : [0, 0], Ee = Math.round(Me * Pe);
      return {
        left: Ze(ee.x + Be * Ee, Pe),
        top: Ze(ee.y + fe * Ee, Pe)
      }
    }

    function be(ee) {
      return ee.arm ? {
        "data-arm": ee.arm,
        "data-x": ee.x,
        "data-y": ee.y
      } : {}
    }

    function ve(ee) {
      let {
        settings: Me,
        inPreview: Pe,
        inEditor: Be,
        pressed: Qe = !1,
        spread: ge,
        spreadRef: Ue
      } = ee;
      const Ke = (0, Ee.useRef)(null),
        {
          box: de,
          dpr: me
        } = function(ee) {
          const [Me, Pe] = (0, Ee.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ee.useLayoutEffect)((() => {
            const Me = ee.current;
            if (!Me) return;
            const Be = () => {
              const ee = Me.getBoundingClientRect(),
                Be = window.devicePixelRatio || 1;
              Pe((Me => Me.dpr === Be && Me.box.left === ee.left && Me.box.top === ee.top && Me.box.width === ee.width && Me.box.height === ee.height ? Me : {
                box: {
                  left: ee.left,
                  top: ee.top,
                  width: ee.width,
                  height: ee.height
                },
                dpr: Be
              }))
            };
            Be();
            const fe = new ResizeObserver(Be);
            return fe.observe(Me), window.addEventListener("resize", Be), window.addEventListener("scroll", Be, !0), () => {
              fe.disconnect(), window.removeEventListener("resize", Be), window.removeEventListener("scroll", Be, !0)
            }
          }), [ee]), Me
        }(Ke),
        Oe = (0, Ee.useRef)(me);
      Oe.current = me;
      const Re = Fe(Me, me, Qe && Me.growOnClick ? ie : 1),
        ue = function(ee, Me, Pe) {
          const Be = Math.round((ee.left + ee.width / 2) * Pe - Me / 2),
            fe = Math.round((ee.top + ee.height / 2) * Pe - Me / 2);
          return {
            x: Be / Pe - ee.left,
            y: fe / Pe - ee.top
          }
        }(de, Re.cell, me),
        Ze = (0, Ne.l)(Me.color),
        Ie = (0, Ne.l)(Me.outlineColor),
        ve = (0, Ee.useRef)(0);
      (0, Ee.useLayoutEffect)((() => {
        if (Ue) return Ue.current = ee => {
          var Me;
          ve.current = ee, null === (Me = Ke.current) || void 0 === Me || Me.querySelectorAll("[data-arm]").forEach((Me => {
            Object.assign(Me.style, De(function(ee) {
              return {
                x: Number(ee.dataset.x),
                y: Number(ee.dataset.y),
                arm: ee.dataset.arm
              }
            }(Me), ee, Oe.current))
          }))
        }, () => {
          Ue.current = null
        }
      }), [Ue]);
      const ne = null !== ge && void 0 !== ge ? ge : ve.current;
      return (0, ke.jsx)("div", {
        ref: Ke,
        className: fe()("CrosshairShapes", {
          CrosshairInPreview: Pe,
          CrosshairInEditor: Be || Pe,
          CrosshairSpreads: void 0 !== Ue
        }),
        children: (0, ke.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ue.x,
            top: ue.y,
            opacity: Me.opacity / 100
          },
          children: (0, ke.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Re.ringOutline && (0, ke.jsx)("div", {
              className: "CrosshairRing",
              style: re(Re.ringOutline, me, Ie)
            }), Re.outlines.map(((ee, Me) => (0, ke.jsx)("div", {
              className: "CrosshairPart",
              ...be(ee),
              style: Se(ee, ne, me, Ie)
            }, `o${Me}`))), Re.ring && (0, ke.jsx)("div", {
              className: "CrosshairRing",
              style: re(Re.ring, me, Ze)
            }), Re.fills.map(((ee, Me) => (0, ke.jsx)("div", {
              className: "CrosshairPart",
              ...be(ee),
              style: Se(ee, ne, me, Ze)
            }, `f${Me}`)))]
          })
        })
      })
    }
  },
  36073: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      f: () => Oe,
      i: () => me
    });
    var Be = Pe(36060);
    const fe = "XH1-",
      Ee = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ne = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Qe = ["color", "outlineColor"],
      Fe = 1 + 3 * Qe.length + Ne.length + 1,
      ge = Math.ceil(8 * Fe / Math.log2(62)),
      Ue = fe.length + ge;

    function Ke(ee) {
      let Me = 90;
      for (const Pe of ee) Me = 31 * Me + Pe & 255;
      return Me
    }
    const ke = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      ie = BigInt(ke.length);

    function de(ee, Me) {
      let Pe = 0n;
      for (const fe of ee) {
        const ee = ke.indexOf(fe);
        if (ee < 0) return null;
        Pe = Pe * ie + BigInt(ee)
      }
      if (Pe >> BigInt(8 * Me) !== 0n) return null;
      const Be = [];
      for (let fe = 0; fe < Me; fe++) Be.unshift(Number(0xffn & Pe)), Pe >>= 8n;
      return Be
    }

    function me(ee) {
      let Me = "shapes" === ee.style ? 1 : 0;
      Ee.forEach(((Pe, Be) => {
        ee[Pe] && (Me |= 1 << Be + 1)
      }));
      const Pe = [Me];
      for (const fe of Qe) {
        const Me = (0, Be.h)(fe, ee[fe]);
        Pe.push(Me >> 16 & 255, Me >> 8 & 255, 255 & Me)
      }
      for (const fe of Ne) {
        const {
          min: Me,
          step: Ee
        } = Be.c[fe];
        Pe.push(Math.round(((0, Be.h)(fe, ee[fe]) - Me) / Ee))
      }
      return Pe.push(Ke(Pe)), fe + function(ee, Me) {
        let Pe = 0n;
        for (const fe of ee) Pe = Pe << 8n | BigInt(fe);
        let Be = "";
        for (let fe = 0; fe < Me; fe++) Be = ke[Number(Pe % ie)] + Be, Pe /= ie;
        return Be
      }(Pe, ge)
    }

    function Oe(ee) {
      for (const Me of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ge}})`, "gi"))) {
        const ee = Re(de(Me[1], Fe));
        if (ee) return ee
      }
      return null
    }

    function Re(ee) {
      if (!ee || ee.length !== Fe || Ke(ee.slice(0, -1)) !== ee[ee.length - 1]) return null;
      const Me = ee[0],
        Pe = {
          ...Be.g,
          style: 1 & Me ? "shapes" : "classic"
        };
      Ee.forEach(((ee, Be) => {
        Pe[ee] = 0 !== (Me & 1 << Be + 1)
      }));
      let fe = 1;
      for (const Be of Qe) Pe[Be] = ee[fe] << 16 | ee[fe + 1] << 8 | ee[fe + 2], fe += 3;
      for (const Ee of Ne) {
        const {
          min: Me,
          step: Ne
        } = Be.c[Ee];
        Pe[Ee] = (0, Be.h)(Ee, Me + ee[fe] * Ne), fe++
      }
      return Pe
    }
  },
  36060: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      g: () => fe,
      h: () => Ee,
      l: () => ge,
      n: () => Fe,
      o: () => Ue,
      s: () => Qe,
      t: () => Ne
    });
    const Be = {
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
      fe = Object.freeze({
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

    function Ee(ee, Me) {
      var Pe;
      const {
        min: Ee,
        max: Ne,
        step: Qe
      } = Be[ee];
      if (!Number.isFinite(Me)) return fe[ee];
      const Fe = (null !== (Pe = String(Qe).split(".")[1]) && void 0 !== Pe ? Pe : "").length,
        ge = Number((Math.round(Me / Qe) * Qe).toFixed(Fe));
      return Math.min(Ne, Math.max(Ee, ge))
    }

    function Ne(ee, Me, Pe) {
      const Be = "number" === typeof Pe ? Ee(Me, Pe) : Pe;
      return {
        ...ee,
        [Me]: Be
      }
    }

    function Qe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(fe).every((Be => Pe.includes(Be) || ee[Be] === Me[Be]))
    }

    function Fe(ee) {
      return Qe(ee, fe)
    }

    function ge(ee) {
      return `#${ee.toString(16).padStart(6,"0")}`
    }

    function Ue(ee) {
      const Me = /^#?([0-9a-f]{6})$/i.exec(ee.trim());
      return Me ? parseInt(Me[1], 16) : null
    }
  },
  36078: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke,
      f: () => ke
    });
    var Be = Pe(59),
      fe = Pe(36),
      Ee = Pe(36073),
      Ne = Pe(36060);
    const Qe = "crosshairCode";
    let Fe = null;
    const ge = new Set;

    function Ue() {
      if (null === Fe) {
        var ee;
        const Me = fe.k.getItem(Qe);
        Fe = null !== (ee = "string" === typeof Me ? (0, Ee.f)(Me) : null) && void 0 !== ee ? ee : Ne.g
      }
      return Fe
    }

    function Ke(ee) {
      Fe = ee, (0, Ne.n)(ee) ? fe.k.removeItem(Qe) : fe.k.setItem(Qe, (0, Ee.i)(ee));
      for (const Me of ge) Me()
    }

    function ke() {
      const [ee, Me] = (0, Be.useState)(Ue);
      return (0, Be.useEffect)((() => {
        const ee = () => {
          Me(Ue())
        };
        return ee(), Pe = ee, ge.add(Pe), () => {
          ge.delete(Pe)
        };
        var Pe
      }), []), ee
    }
  },
  10425: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      c: () => Ne
    });
    var Be = Pe(207);
    class fe {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Me)
      }
      marked() {
        return Be.T.flatMap((ee => {
          var Me;
          const Pe = null !== (Me = this.marks.get(ee)) && void 0 !== Me ? Me : Ee.marks.get(ee);
          return void 0 === Pe ? [] : [
            [ee, Pe]
          ]
        }))
      }
    }
    const Ee = new fe;

    function Ne(ee) {
      Ee.mark(ee)
    }
  },
  39177: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be) {
      return !(Pe && !ee.aimable) && (!Me || ee.gun && "head" !== Be)
    }

    function fe(ee) {
      return Math.max(.1 * ee, 1)
    }

    function Ee(ee, Me) {
      return !ee && Me
    }
    Pe.d(Me, {
      e: () => Ee,
      f: () => fe,
      i: () => Be
    })
  },
  39180: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      g: () => Ne
    });
    let Be = null;
    const fe = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ee = {
        crosshairAccuracy: ee => {
          const Me = fe.crosshairAccuracy.at(-1);
          Me ? Me.hook(ee) : Be = ee
        },
        turnDamageIndicators: ee => {
          var Me;
          null === (Me = fe.turnDamageIndicators.at(-1)) || void 0 === Me || Me.hook(ee)
        },
        turnSoundCues: ee => {
          var Me;
          null === (Me = fe.turnSoundCues.at(-1)) || void 0 === Me || Me.hook(ee)
        }
      };

    function Ne(ee, Me) {
      const Pe = {
          hook: Me
        },
        Ne = fe[ee];
      if (Ne.push(Pe), "crosshairAccuracy" === ee && null !== Be) {
        const ee = Be;
        Be = null, Ee.crosshairAccuracy(ee)
      }
      return () => {
        const ee = Ne.indexOf(Pe); - 1 !== ee && Ne.splice(ee, 1)
      }
    }

    function Qe() {
      return Ee
    }
  },
  36055: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => fe
    });
    var Be = Pe(24);

    function fe(ee, Me) {
      return ee && !Me
    }

    function Ee() {
      return fe(Be.d.get("isTouchScreen"), Be.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  38867: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => ge,
      i: () => Ne,
      m: () => Qe
    });
    var Be = Pe(666),
      fe = Pe(2595);

    function Ee(ee) {
      return ee === (0, fe.h)().OW ? (0, fe.h)().rW : ee
    }

    function Ne(ee, Me) {
      const Pe = Ee(Me);
      return String(Pe) === String(ee.rW) ? ee.rW : Pe
    }

    function Qe(ee) {
      return !(0, Be.M)(ee) && Ee(ee) === (0, fe.h)().rW
    }
    const Fe = "gravity";

    function ge() {
      return (0, fe.h)().physics[Fe][1]
    }
  },
  38967: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      InGameUi: () => ve.d,
      LobbyLeaderboard: () => we.e,
      loadCharacterCustomisationUI: () => Je,
      loadCharacterPreview: () => Xe,
      loadGameAheadOfCode: () => oe,
      matchmakeAndPlay: () => ye,
      matchmakeForAhead: () => Qe.f,
      setUpGame: () => le
    });
    var Be = Pe(1411),
      fe = Pe(177),
      Ee = Pe(24),
      Ne = Pe(38973),
      Qe = Pe(38980),
      Fe = Pe(2293),
      ge = Pe(39010);

    function Ue() {
      return !1 !== Fe.e.get("canCustomiseChar")
    }
    let Ke = !1;
    var ke = Pe(1551),
      ie = Pe(5693),
      de = Pe(1415),
      me = Pe(258),
      Oe = Pe(5015),
      Re = Pe(5685),
      ue = Pe(10419);

    function Ze() {
      return function(ee) {
        var Me;
        return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Me = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Me ? Me : "")
      }(navigator.connection)
    }

    function Se() {
      return {
        joinStarted: Re.b,
        language: de.e.get().getCurrentLanguageCode()
      }
    }

    function re() {
      return new Promise((ee => {
        (0, ie.v)(ee)
      }))
    }

    function Ie() {
      (0, Re.b)() || (0, ue.loadWasmPlayAhead)().catch((ee => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ee)
      }))
    }
    var De = Pe(4887),
      be = Pe(910);
    var ve = Pe(39021),
      ne = Pe(318),
      Ae = Pe(4505);
    let ae = null;

    function oe(ee, Me) {
      (ae ??= (0, Ae.g)(ne.n).then((ee => !0 === ee), (() => !1)), ae).then((async Pe => {
        if (!Pe || !Me()) return;
        const Be = await (0, ue.loadWasmPlay)();
        Me() && Be.loadGameAheadOfCode(ee, Me)
      })).catch((() => {}))
    }
    var we = Pe(39475);

    function Je() {
      return Pe.e(244).then((() => Pe(54905)))
    }

    function Xe() {
      return Pe.e(625).then((() => Pe(54912)))
    }
    async function le() {
      return await async function() {
        if ((0, ie.g)()) {
          if (Ze()) try {
            await (0, ie.s)("wasm loads ahead");
            const ee = await (0, ue.importClientLoad)();
            await Promise.race([ee.startLoadAheadOfJoin(Se()), re()]), await (0, ie.s)("wasm previews");
            const {
              pagePreviews: Me
            } = await Promise.all([Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(98), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(258), Pe.e(76)]).then((() => Pe(54928)));
            Me().prefetch((0, ie.g)() ? ie.s : void 0)
          } catch (ee) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ee)
          }
          await re()
        }
      }(), (0, ue.loadWasmPreviews)()
    }
    Ke || (Ke = !0, document.addEventListener("keydown", (ee => {
      (0, ge.d)(ee, Ue)
    }))), Ze() && (0, Oe.d)((() => {
      (0, Re.b)() || (0, ue.importClientLoad)().then((async ee => {
        if ((0, Re.b)()) return;
        const Me = ee.startLoadAheadOfJoin(Se());
        (0, me.b)((() => {
          (0, Re.b)() || ee.probeWebgl2AheadOfJoin()
        })), await Me, (0, me.b)(Ie)
      }), (ee => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ee)
      }))
    }));
    const Ge = Ee.d.get("router");
    null === Ge ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ee(Me) {
      if ((0, be.h)(Me.state.location.pathname)) return void(0, ue.loadWasmPlay)().catch((() => {}));
      const Pe = Me.subscribe((Be => {
        (0, be.h)(Be.location.pathname) && (Pe(), (0, De.e)().then((() => {
          ee(Me)
        })))
      }))
    }(Ge), (0, Ne.e)();
    const Ve = (0, Qe.c)((async function(ee, Me) {
      let {
        place: Pe,
        userContext: Ee,
        direct: Ne,
        matchedAt: Qe,
        rematch: Fe
      } = ee;
      const ge = Ne ? 1 / 0 : Qe;
      let Ue;
      try {
        Ue = await (0, ue.loadWasmPlay)()
      } catch (Ke) {
        return console.error("The wasm client did not load:", Ke), (0, ke.q)({
          websocketUrl: null
        }), Be.e.errorWithCode(String(Ke), fe.m.CONNECT_TO_GAME_SERVER, {
          error: Ke,
          severity: Me.aborted ? "low" : "medium",
          Le: Me.aborted
        })
      }
      return Ue.playWasmGame({
        userContext: Ee,
        place: Pe,
        matchedAt: ge,
        rematch: Fe
      }, Me)
    }));

    function ye() {
      return (0, ue.loadWasmPlay)().catch((() => {})), Ve(...arguments)
    }
  },
  10419: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => de,
      loadWasmPlayAhead: () => me,
      loadWasmPreviews: () => Oe
    });
    var Be = Pe(4601),
      fe = Pe(3206),
      Ee = Pe(2518),
      Ne = Pe(5659),
      Qe = Pe(4969),
      Fe = Pe(5685),
      ge = Pe(10425);
    let Ue = null;

    function Ke() {
      return Promise.all([Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(261), Pe.e(75)]).then((() => Pe(43647)))
    }

    function ke() {
      return Promise.all([Pe.e(92), Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(235), Pe.e(187), Pe.e(258), Pe.e(110), Pe.e(245), Pe.e(261), Pe.e(80)]).then((() => Pe(43680)))
    }

    function ie() {
      Promise.all([Pe.e(89), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(112), Pe.e(109), Pe.e(319), Pe.e(222), Pe.e(292), Pe.e(259), Pe.e(245), Pe.e(58)]).then((() => Pe(43820))).catch((() => {}))
    }

    function de() {
      return Ne.d.cancelDownloadForJoin(), (0, Qe.d)(), (0, fe.f)(), (0, Fe.f)(), (0, Ee.g)(), ie(), Ke().then((ee => {
        let {
          startJoinLoad: Me
        } = ee;
        Me()
      }), (() => {})), Ue ??= ke().then((ee => ((0, ge.c)("phase_chunk"), ee.startWasmPlay(), (0, ge.c)("phase_start"), ee.followPageUiPack((ee => {
        Be.e.showGamePack(ee)
      })), ee)), (ee => {
        throw Ue = null, ee
      })), Ue
    }

    function me() {
      return ie(), Pe.e(131).then((() => Pe(43853))).catch((() => {})), ke().then((() => {
        (0, ge.c)("phase_chunk")
      }))
    }

    function Oe() {
      return ke().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  },
  38992: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      f: () => Ue,
      h: () => ie,
      k: () => Ke
    });
    var Be = Pe(349),
      fe = Pe(704),
      Ee = Pe(719),
      Ne = Pe(36);
    const Qe = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fe = "playSessionGameNameWithVariation",
      ge = "wasMatchmakePlayer";

    function Ue() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      (0, Ee.f)(ee, Qe)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).setItem(ge, !0)
    }

    function ke() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      return (0, Ee.c)(ee, Qe)
    }

    function ie(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne.l;
      const Pe = (0, Ee.c)(Me, Qe),
        Ue = function(ee) {
          const Me = ee.getItem(Fe);
          return "string" !== typeof Me ? null : Me
        }(Me),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).getItem(ge)
        }(Me);
      let ke;
      return ke = null !== Pe && null !== Ue && (0, Ee.d)(Me, Qe) && function(ee, Me, Pe) {
          const fe = (0, Be.Sb)(ee),
            Ee = (0, Be.Sb)(Me),
            Ne = (0, Be.Mb)(ee),
            Qe = (0, Be.Mb)(Me);
          return !(fe !== Ee || !Pe) || fe === Ee && Ne === Qe
        }(Ue, ee, Ke) ? Pe : (0, fe.d)(), (0, Ee.h)(Me, Qe, ke), Me.setItem(Fe, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).removeItem(ge)
        }(Me), ke
    }
  },
  38984: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      f: () => De
    });
    var Be = Pe(1211),
      fe = Pe(228),
      Ee = Pe(347),
      Ne = Pe(669),
      Qe = Pe(3112),
      Fe = Pe(349),
      ge = Pe(1218),
      Ue = Pe(696),
      Ke = Pe(740),
      ke = Pe(5509),
      ie = Pe(105),
      de = Pe(151),
      me = Pe(2034),
      Oe = Pe(126),
      Re = Pe(38992),
      ue = Pe(36),
      Ze = Pe(712),
      Se = Pe(675),
      re = Pe(38601);

    function Ie() {
      var ee, Me;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Me = navigator.language) && void 0 !== Me ? Me : "none"], "en-Gb"]
    }

    function De(ee, Me, Pe, De, be) {
      const ve = (0, Be.m)(Me) ? (0, Be.s)(Me) : null,
        ne = ee.isLoggedIn() && void 0 !== (0, fe.c)(Ee.o, de.siteUsed) ? (0, Se.f)() : null,
        Ae = {
          cookies: (0, me.getAllCookiesForGameNameWithVariation)(Me),
          isMobile: (0, ie.isMobile)(),
          isUsingCustomGameTexturePack: null !== ve && be(ve),
          generalCookies: {
            joinDiscord: !!ue.k.getItem("DiscordPressed"),
            newGo: ke.e,
            ...ee.getMetricsCookies(),
            trafficCode: De,
            compliance: ie.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ie.getBrowserName)(),
            version: (0, ie.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ie.getPlatformType)(),
            deviceType: (0, Oe.b)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: Pe,
          languages: Ie(),
          version: Ne.d,
          siteUsed: de.siteUsed,
          subsiteUsed: de.subsiteUsed,
          playSessionId: (0, Re.h)(Me),
          visitSessionId: (0, Ze.getVisitSessionId)(),
          clientReason: Ue.v.reason,
          budgetBasis: (0, re.f)(),
          utcOffsetMinutes: (0, Qe.j)(),
          ...null !== Ke.o && {
            diagClaim: Ke.o.claimId
          },
          ...null !== ne && {
            webGpuLoss: ne
          }
        };
      return null !== ve && (0, Fe.Fc)(ve) ? (Ae.lobbyName = (0, Be.i)(ve, (0, Be.p)(Me), Pe), {
        roomName: `classic_${ge.f}`,
        joinOptions: Ae
      }) : {
        roomName: Me,
        joinOptions: Ae
      }
    }
  },
  38853: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ve
    });
    var Be = Pe(38855),
      fe = Pe(219),
      Ee = Pe(6016),
      Ne = Pe(38859),
      Qe = Pe(38862),
      Fe = Pe(38921),
      ge = Pe(38867),
      Ue = Pe(359),
      Ke = Pe.n(Ue),
      ke = Pe(2595),
      ie = Pe(38919),
      de = Pe(26),
      me = Pe(24),
      Oe = Pe(38875),
      Re = Pe(38883),
      ue = Pe(38885),
      Ze = Pe(38894),
      Se = Pe(38903),
      re = Pe(38910);
    const Ie = new Set(["note"]);
    const De = {
      stop: () => De,
      fade: () => De,
      rate: () => De,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => De,
      setPannerAttr: () => De,
      setPosition: () => De
    };
    class be {
      constructor(ee) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Fe.j, this._howl = (0, Qe.countDecodesAs)(new Ee.Howl({
          src: [...(0, Be.y)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = this._howl.play(Ne.b);
        ee && this._howl.loop(!0, Me);
        let Pe = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Me);
        const Be = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Me), Be
          },
          fade: (ee, Pe, fe) => {
            var Ee;
            return null === (Ee = this.liveHowl()) || void 0 === Ee || Ee.fade(ee, Pe, fe, Me), Be
          },
          rate: ee => {
            var Pe;
            return null === (Pe = this.liveHowl()) || void 0 === Pe || Pe.rate(ee, Me), Be
          },
          stopsAtOnce: () => this._howl.playing(Me) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Me);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Me) ? 1e3 * this._howl.duration(Me) / this._howl.rate(Me) : 0,
          getVolume: () => Pe * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Pe,
          setRelativeVolume: ee => {
            var fe;
            if (ee > 1) throw new Error("Volume should be <= 1");
            return Pe = me.d.get("soundOnFromAd") ? ee : 0, null === (fe = this.liveHowl()) || void 0 === fe || fe.volume(Math.min(1, Pe * this._volumeMultiplier.getTotalMultipliedVal()), Me), Be
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Pe,
              coneOuterAngle: fe = 360,
              coneOuterGain: Ee,
              distanceModel: Ne,
              maxDistance: Qe,
              panningModel: Fe,
              refDistance: ge,
              rolloffFactor: Ue
            } = ee;
            return this._setPannerAttr({
              id: Me,
              coneInnerAngle: Pe,
              coneOuterAngle: fe,
              coneOuterGain: Ee,
              distanceModel: Ne,
              maxDistance: Qe,
              panningModel: Fe,
              refDistance: ge,
              rolloffFactor: Ue
            }), Be
          },
          setPosition: ee => {
            var Pe;
            return null === (Pe = this.liveHowl()) || void 0 === Pe || Pe.pos(ee[2], ee[1], ee[0], Me), Be
          }
        };
        return Be
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ne.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Me,
          coneInnerAngle: Pe = 360,
          coneOuterAngle: Be = 360,
          coneOuterGain: fe = 0,
          distanceModel: Ee = "inverse",
          maxDistance: Ne = 1e3,
          panningModel: Qe = "HRTF",
          refDistance: Fe = ie.h,
          rolloffFactor: ge = 1
        } = ee;
        const Ue = this.liveHowl();
        if (null === Ue) return;
        Ue.pannerAttr({
          coneOuterAngle: Be
        }, Me);
        const Ke = {
          coneInnerAngle: Pe,
          coneOuterAngle: Be,
          coneOuterGain: fe,
          distanceModel: Ee,
          maxDistance: Ne,
          panningModel: Qe,
          refDistance: Fe,
          rolloffFactor: ge
        };
        Ue.pannerAttr(Ke, Me)
      }
    }
    const ve = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Oe.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, de.i.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Me = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Pe of Me) Pe.setGlobalVolume(ee)
        }))
      }
      play(ee, Me) {
        var Pe;
        let Ee, Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Pe = (0, ke.h)()) || void 0 === Pe ? void 0 : Pe.rW,
          Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie.g,
          Fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ie.h,
          Ue = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var de;
        (0, ke.h)() ? Ee = !!Array.isArray(Ne) || (0, ge.e)(Ne) !== (null === (de = (0, ke.h)()) || void 0 === de ? void 0 : de.rW): Ee = !1;
        const me = (0, Be.i)(ee),
          Re = this.loadSound(Ee ? this.spatialSounds : this.stereoSounds, ee);
        if (!Ee) {
          const ee = Re.play(Ue);
          return ee.setRelativeVolume(Me), ee
        }
        const ue = (0, ke.h)(),
          Ze = Array.isArray(Ne) ? Ne : ue.KJ.pI(Ne),
          Se = ue.KJ.pI(ue.rW);
        if (!Ze || Ke().sqrDist(Ze, Se) > Qe * Qe) return De;
        let be;
        if (!Ue) {
          if (!this.spatialVoices.admit({
              group: Ie.has(me) ? null : (0, Oe.j)(ee),
              loudness: (0, Oe.f)(Me, Ke().KQ(Ze, Se), Fe),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = be) || void 0 === ee || ee.stop()
              }
            })) return De
        }
        return be = Re.play(Ue), be.setRelativeVolume(Me), be.setPannerAttr({
          refDistance: Fe
        }), be.setPosition([Ze[0], Ze[1] + fe.e.UR * fe.e.playerEyeToHeightRatio, Ze[2]]), !Ue && (0, re.e)() && (0, re.d)(me, ee, Ze[0] - Se[0], Ze[2] - Se[2]), be
      }
      preload(ee) {
        const Me = (0, Be.q)(ee) ? [ee] : (0, Be.C)(ee);
        if (0 === Me.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Pe of Me) this.loadSound(this.stereoSounds, Pe)
      }
      preloadAtIdle(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ze.d;
        const Pe = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const fe of Pe) this.idlePreloads.add(fe);
        const Be = this.idlePreloadGeneration;
        (0, ue.c)(Pe, {
          ...Me,
          Le: () => Be !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Me) {
              return Promise.reject(Me)
            }
          }
        })
      }
      loadSound(ee, Me) {
        const Pe = ee[Me];
        if (Pe) return Pe;
        const fe = this.makeSound(ee, Me);
        for (const Ne of null !== (Ee = (0, Be.u)(Me)) && void 0 !== Ee ? Ee : []) {
          var Ee;
          ee[Ne] || this.makeSound(ee, Ne)
        }
        return fe
      }
      makeSound(ee, Me) {
        (0, Ze.f)(Me);
        const Pe = new be(Me);
        return Pe.setGlobalVolume(me.d.get("soundVolume")), ee[Me] = Pe, Pe
      }
      freeSoundsAfterGame() {
        (0, Se.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Me, Pe] of Object.entries(ee)) !Re.c.has((0, Be.i)(Me)) && Pe.loaded() && (Pe.unloadOnceIdle(), delete ee[Me])
      }
    }
  },
  38461: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      c: () => Ae,
      f: () => ae,
      i: () => oe
    });
    var Be = Pe(38468),
      fe = Pe(8119),
      Ee = Pe(8219),
      Ne = Pe(38476),
      Qe = Pe(38481),
      Fe = Pe(38488),
      ge = Pe(8546),
      Ue = Pe(8685),
      Ke = Pe(38495),
      ke = Pe(8900),
      ie = Pe(7970),
      de = Pe(9159),
      me = Pe(38504),
      Oe = Pe(38508),
      Re = Pe(9197),
      ue = Pe(38514),
      Ze = Pe(38520),
      Se = Pe(349);
    const re = {
        redTeam: Ee.e,
        blueTeam: Oe.h,
        greenTeam: Ze.e,
        yellowTeam: Re.f,
        cyanTeam: Fe.d,
        whiteTeam: ie.faPlus,
        pinkTeam: Ue.g,
        grayTeam: Ke.c,
        blackTeam: me.f,
        orangeTeam: ue.f,
        lilacTeam: Ne.f,
        purpleTeam: ke.f,
        magentaTeam: Qe.h,
        brownTeam: Be.f,
        limeTeam: fe.faBolt,
        lightGrayTeam: ge.f,
        lightBlueTeam: de.g
      },
      Ie = Object.fromEntries(Object.values(re).map((ee => [De(ee), ee])));

    function De(ee) {
      return `team-${ee.iconName}`
    }
    const be = new Map;
    for (const [we, Je] of Object.entries(re)) {
      const ee = De(Je),
        Me = Se.D[we];
      Me && be.set(Me.toLowerCase(), {
        icon: ee,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ve = !1;
    const ne = new Set;

    function Ae(ee) {
      if (ee !== ve) {
        ve = ee;
        for (const ee of ne) ee()
      }
    }

    function ae(ee) {
      var Me;
      return "string" === typeof ee && ve && null !== (Me = be.get(ee.toLowerCase())) && void 0 !== Me ? Me : null
    }

    function oe(ee) {
      return ne.add(ee), () => {
        ne.delete(ee)
      }
    }
  },
  38529: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => me,
      D: () => Oe,
      H: () => Re,
      K: () => Ze,
      e: () => fe,
      g: () => ie,
      i: () => Ne,
      j: () => de,
      m: () => ue,
      n: () => ke,
      q: () => Se,
      t: () => Ee,
      x: () => Ue,
      y: () => Ke
    });
    var Be = Pe(2239);
    const fe = [{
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

    function Ee(ee) {
      return (0, Be.w)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ne(ee, Me) {
      const {
        numLines: Pe,
        charsPerLine: Be
      } = fe[Me];
      return re(ee, Pe, Be, !1)
    }
    const Qe = 7 / 8,
      Fe = .25,
      ge = 8;

    function Ue(ee, Me) {
      return {
        width: Math.min(ee, ge) - 2 * Fe,
        height: Math.min(Me, ge) - 2 * Fe
      }
    }

    function Ke(ee, Me, Pe) {
      const Be = Ue(ee, Me),
        {
          numLines: Ee,
          charsPerLine: Ne
        } = fe[Pe];
      return {
        numLines: Math.max(1, Math.floor(Ee / Qe * Be.height)),
        charsPerLine: Math.max(1, Math.floor(Ne * Be.width))
      }
    }

    function ke(ee, Me, Pe, Be) {
      const {
        numLines: fe,
        charsPerLine: Ee
      } = Ke(Pe, Be, Me);
      return re(ee, fe, Ee, !1)
    }
    const ie = 32e3;

    function de(ee) {
      return ee.slice(0, ie)
    }
    const me = 512e3,
      Oe = 64,
      Re = me;

    function ue(ee, Me) {
      const Pe = Math.max(0, Re - Me),
        Be = Math.min(me, Pe);
      return ee.slice(0, Be)
    }
    const Ze = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      JN: {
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

    function Se(ee, Me) {
      const {
        numLines: Pe,
        charsPerLine: Be
      } = Ze[Me];
      return re(ee, Pe, Be, !1)
    }

    function re(ee, Me, Pe, Be, fe) {
      (fe || Be) && (ee = ee.slice(0, null !== fe && void 0 !== fe ? fe : Me * Pe));
      const Ee = ee.split("\n");
      if (Ee.length > Me && Ee.splice(Me, Ee.length - Me), !Be)
        for (let Ne = 0; Ne < Ee.length; Ne++) {
          const ee = Ee[Ne];
          ee.length > Pe && (Ee[Ne] = ee.substring(0, Pe), Ee.length < Me && Ee.splice(Ne + 1, 0, ee.substring(Pe)))
        }
      return Ee.join("\n")
    }
  },
  39300: (ee, Me, Pe) => {
    function Be(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
      return ee.name === Me.name && ((null === (Pe = ee.attributes) || void 0 === Pe || null === (Be = Pe.customAttributes) || void 0 === Be ? void 0 : Be.stackKey) === (null === (fe = Me.attributes) || void 0 === fe || null === (Ee = fe.customAttributes) || void 0 === Ee ? void 0 : Ee.stackKey) && (!0 !== (null === (Ne = ee.attributes) || void 0 === Ne || null === (Qe = Ne.customAttributes) || void 0 === Qe ? void 0 : Qe.unstackable) && !0 !== (null === (Fe = Me.attributes) || void 0 === Fe || null === (ge = Fe.customAttributes) || void 0 === ge ? void 0 : ge.unstackable)))
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  10812: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee
    });
    var Be = Pe(10752);
    const fe = "Air",
      Ee = Object.freeze(new Be.f(fe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39405: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.includes("Leaf Bed")
    }

    function fe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Be(ee)
    }

    function Ee(ee) {
      return ee.includes(" Strongbed")
    }

    function Ne(ee) {
      return Be(ee) || fe(ee) || Ee(ee)
    }
    Pe.d(Me, {
      e: () => Ne,
      g: () => Be,
      h: () => Ee,
      i: () => fe
    })
  },
  39400: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39405),
      fe = Pe(10699);
    const Ee = [],
      Ne = [],
      Qe = [],
      Fe = [];
    for (const Ue of Object.keys(fe.n))(0, Be.g)(Ue) ? Ee.push(Ue) : (0, Be.i)(Ue) && Ne.push(Ue), (0, Be.h)(Ue) && Qe.push(Ue), (Ue.includes(" Bed Head") || Ue.includes(" Strongbed Head")) && Fe.push(Ue);
    const ge = {
      leafBeds: Ee,
      woolBeds: Ne,
      strongBeds: Qe,
      beds: [...Ee, ...Ne, ...Qe],
      bedHeads: Fe,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7631: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      e: () => fe,
      h: () => Fe,
      j: () => Ee,
      n: () => ge,
      o: () => Be,
      r: () => Qe
    });
    let Be = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      fe = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      Ee = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Ne = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      Qe = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      Fe = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    Be.DEFAULT, Be.BOAT, fe.SPEED, Be.GLIDER, Ee.DIAMOND, Be.BALLOON, Ne.BLACK, Be.SLEEPING, Qe.ROTATION_4, Be.RIDING_MOB, Be.CAR, Fe.MOONSTONE_MINING_DRILL, Be.HOVERCRAFT;
    let ge = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  },
  36068: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);