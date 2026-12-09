export const id = 84;
export const ids = [84, 197];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  40474: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne,
      e: () => Ge
    });
    je(37051);
    var le = je(69),
      Me = je(1765),
      ae = je(2379),
      Re = je(2434),
      ne = je(20),
      Ye = je(3888),
      re = je(40483),
      oe = je(40486),
      Ke = je(37037),
      ie = je(37047),
      Ae = je(37056),
      we = je(37054);
    var fe = je(1515);
    const Ne = (0, le.memo)((function() {
      var ee;
      const {
        isTouchScreen: Qe,
        clientEscMenuOptions: je,
        scriptedCameraFacing: ae,
        crosshairShownOverride: Ne,
        crosshairGameView: me
      } = (0, ne.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), pe = (0, Ye.k)("gunshotOrigin"), ce = (0, le.useRef)(null), ve = (0, le.useRef)(!1), [Se, he] = (0, le.useState)(Pe);
      (0, Me.e)("cameraZoomSet", he), (0, le.useEffect)((() => {
        he(Pe())
      }), []);
      const Fe = (0, Re.m)("heldItemAim"),
        ge = (0, Ae.i)(),
        te = (0, Ye.k)("_spectatorHud"),
        ze = null !== (ee = null === te || void 0 === te ? void 0 : te.watchingId) && void 0 !== ee ? ee : null,
        Le = !0 === (null === te || void 0 === te ? void 0 : te.close),
        Te = null === te || void 0 === te ? void 0 : te.viewedCrosshair,
        Ue = null === te || void 0 === te ? void 0 : te.holdsGun,
        qe = (0, le.useMemo)((() => function(ee, Qe) {
          if (null === ee || void 0 === ee || null === ee.watchingId || !ee.close) return null;
          const je = void 0 === ee.viewedCrosshair ? null : (0, we.h)(ee.viewedCrosshair);
          return {
            settings: null !== je && void 0 !== je ? je : Qe,
            gun: !0 === ee.holdsGun
          }
        }({
          watchingId: ze,
          close: Le,
          viewedCrosshair: Te,
          holdsGun: Ue
        }, ge)), [ze, Le, Te, Ue, ge]),
        Je = null === qe ? Fe.gun : qe.gun,
        We = null === qe ? ge : qe.settings,
        Ce = (0, le.useRef)(We);
      Ce.current = We;
      const ye = (0, le.useRef)(!0);
      ye.current = null === qe;
      const [Ie, He] = (0, le.useState)(!1);
      (0, le.useEffect)((() => (0, oe.f)("crosshairAccuracy", Ge)), []), (0, Me.e)("mouseState", (ee => {
        let {
          isDown: Qe
        } = ee;
        const je = Qe && ye.current;
        ve.current = je, ce.current && (ce.current.style.transform = (0, ie.h)(je, Ce.current.growOnClick)), "shapes" === Ce.current.style && He(je)
      }));
      const se = (0, Ke.g)(Qe, je.touchActionButtons),
        be = (0, re.c)(me, Ne);
      if (null !== qe) {
        if (!1 === be) return null
      } else {
        if (!(null !== be && void 0 !== be ? be : (0, re.f)(Fe, Se > 1, se, pe))) return null;
        if ("movement" === ae || "cursor" === ae) return null
      }
      return (0, fe.jsxs)(fe.Fragment, {
        children: [Je && (0, fe.jsx)(Be, {
          custom: We.forGuns && "shapes" === We.style ? We : null,
          touch: Qe,
          watched: null !== qe
        }), !Je && (0, fe.jsx)(ie.d, {
          settings: We,
          touch: Qe,
          pressRef: ce,
          pressed: "shapes" === We.style ? Ie : ve.current
        })]
      })
    }));

    function Pe() {
      return ae.gameBridge.lookup("cameraZoom", null)
    }
    const me = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      pe = {
        current: null
      },
      ce = {
        current: null
      };
    let ve = 0,
      Se = 0,
      he = !1;

    function Ge(ee) {
      Se = ee, me[0].current || pe.current || ce.current ? te(Fe()) : ve = ee
    }

    function Fe() {
      return he ? 0 : Se
    }

    function ge(ee) {
      return ((0, re.d)(ee) - (0, re.d)(0)) * window.innerHeight / 100
    }

    function te(ee) {
      var Qe;
      if (null === (Qe = ce.current) || void 0 === Qe || Qe.call(ce, ge(ee)), me[0].current) {
        const Qe = `${(0,re.d)(ee)}vh`;
        me[0].current.style.transform = `translateX(calc(0px - ${Qe}))`, me[1].current.style.transform = `translateX(calc(0px + ${Qe}))`, me[2].current.style.transform = `translateY(calc(0px - ${Qe}))`, me[3].current.style.transform = `translateY(calc(0px + ${Qe}))`
      }
      pe.current && (pe.current.style.filter = `blur(${Math.round(ee/10)}px)`)
    }

    function Be(ee) {
      let {
        custom: Qe,
        touch: je,
        watched: ae
      } = ee;
      const Re = (0, Me.f)("aimingOverlay", "none"),
        ne = "1.2vh",
        Ye = "0.3vh";
      (0, le.useEffect)((() => {
        ve && !he && te(ve)
      }), []);
      const re = (0, le.useRef)(null !== Qe),
        oe = (0, le.useRef)(!1);
      return (0, le.useLayoutEffect)((() => {
        var ee;
        (he = ae, Qe) ? null === (ee = ce.current) || void 0 === ee || ee.call(ce, ge(Fe())): (re.current || ae || oe.current) && te(Fe());
        re.current = null !== Qe, oe.current = ae
      }), [Qe, ae]), (0, le.useLayoutEffect)((() => () => {
        he = !1
      }), []), (0, fe.jsxs)(fe.Fragment, {
        children: ["sniper" === Re && (0, fe.jsxs)("div", {
          ref: pe,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, fe.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, fe.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, fe.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, fe.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, fe.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Re ? 0 : 1
          },
          children: [Qe && (0, fe.jsx)(ie.d, {
            settings: Qe,
            touch: je,
            spreadRef: ce
          }), !Qe && (0, fe.jsxs)(fe.Fragment, {
            children: [(0, fe.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ne,
                height: Ye,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: me[0]
            }), (0, fe.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ne,
                height: Ye,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: me[1]
            }), (0, fe.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ye,
                height: ne,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: me[2]
            }), (0, fe.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ye,
                height: ne,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: me[3]
            })]
          })]
        })]
      })
    }
  },
  37047: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => fe,
      h: () => we
    });
    je(37051);
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(37041);

    function ne(ee, Qe) {
      return Math.max(1, Math.round(ee * Qe))
    }

    function Ye(ee, Qe) {
      const je = Qe * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        le = function(ee, Qe) {
          if (ee.lines) return ne(ee.lineThickness, Qe) % 2;
          if (ee.dot) return ne(ee.dotSize, Qe) % 2;
          return re(ee, Qe) % 2
        }(ee, Qe),
        Me = oe(ee.lineThickness * je, le),
        ae = ne(ee.lineLength, je),
        Re = Math.round(ee.gap * je),
        Ye = ee.outline > 0 ? ne(ee.outline, je) : 0,
        ie = [];
      if (ee.lines && (ie.push({
          x: Me + Re,
          y: 0,
          w: ae,
          h: Me,
          arm: "right"
        }), ie.push({
          x: -Re - ae,
          y: 0,
          w: ae,
          h: Me,
          arm: "left"
        }), ie.push({
          x: 0,
          y: Me + Re,
          w: Me,
          h: ae,
          arm: "down"
        }), ee.tStyle || ie.push({
          x: 0,
          y: -Re - ae,
          w: Me,
          h: ae,
          arm: "up"
        }), 0 === Re && ie.push({
          x: 0,
          y: 0,
          w: Me,
          h: Me
        })), ee.dot) {
        const Qe = oe(ee.dotSize * je, le),
          ae = ee.lines && 0 === Re && ee.dotSize > ee.lineThickness ? Math.max(Qe, Me + 2) : Qe,
          ne = (Me - ae) / 2;
        ie.push({
          x: ne,
          y: ne,
          w: ae,
          h: ae
        })
      }
      const Ae = ie.map((ee => ({
        ...ee,
        x: ee.x - Ye,
        y: ee.y - Ye,
        w: ee.w + 2 * Ye,
        h: ee.h + 2 * Ye
      })));
      let we = null,
        fe = null;
      if (ee.circle) {
        const Qe = ne(ee.circleThickness, je),
          ae = function(ee, Qe) {
            return ee + (ee % 2 === Qe ? 0 : 1)
          }(re(ee, je), le),
          Re = (Me - ae) / 2;
        we = Ke(Re, ae, Qe), Ye > 0 && (fe = Ke(Re - Ye, ae + 2 * Ye, Qe + 2 * Ye))
      }
      return {
        cell: Me,
        fills: ie,
        outlines: Ye > 0 ? Ae : [],
        ring: we,
        ringOutline: fe
      }
    }

    function re(ee, Qe) {
      return Math.round(ee.circleRadius * Qe * 2 + ne(ee.circleThickness, Qe))
    }

    function oe(ee, Qe) {
      return Math.max(2 - Qe, 2 * Math.round((ee - Qe) / 2) + Qe)
    }

    function Ke(ee, Qe, je) {
      const le = 2 * je >= Qe - 1;
      return {
        x: ee,
        y: ee,
        size: Qe,
        border: Math.min(je, Math.floor(Qe / 2)),
        filled: le
      }
    }
    var ie = je(1515);
    const Ae = 1.4;

    function we(ee, Qe) {
      return ee && Qe ? `scale(${Ae})` : "scale(1)"
    }

    function fe(ee) {
      return "classic" === ee.settings.style ? (0, ie.jsx)(me, {
        ...ee
      }) : (0, ie.jsx)(Fe, {
        ...ee
      })
    }
    const Ne = .125;

    function Pe(ee, Qe) {
      const je = {};
      if (ee.color !== Re.g.color && (je.color = (0, Re.m)(ee.color)), ee.opacity !== Re.g.opacity && (je.opacity = ee.opacity / 100), ee.outline !== Re.g.outline || ee.outlineColor !== Re.g.outlineColor) {
        const Qe = ee.outline,
          le = (0, Re.m)(ee.outlineColor);
        je.textShadow = Qe > 0 ? `-${Qe}px 0 ${le}, 0 ${Qe}px ${le}, ${Qe}px 0 ${le}, 0 -${Qe}px ${le}` : "none"
      }
      if (ee.size !== Re.g.size) {
        const le = ee.size / 100;
        je.fontSize = Qe ? `calc(max(1.3rem, 18px) * ${le})` : `calc(1.3rem * ${le})`, je.marginTop = `-${Ne}em`, je.transformOrigin = `50% calc(50% + ${Ne}em)`
      }
      return je
    }

    function me(ee) {
      let {
        settings: Qe,
        touch: je,
        inPreview: le,
        inEditor: ae,
        pressed: Re = !1,
        pressRef: ne
      } = ee;
      return (0, ie.jsx)("div", {
        className: Me()("Crosshair", {
          Touch: je,
          CrosshairInPreview: le,
          CrosshairInEditor: ae || le
        }),
        ref: ne,
        style: {
          transform: we(Re, Qe.growOnClick),
          ...Pe(Qe, je)
        },
        children: "+"
      })
    }

    function pe(ee, Qe) {
      return ee / Qe + "px"
    }

    function ce(ee, Qe, je, le) {
      return {
        ...he(ee, Qe, je),
        width: pe(ee.w, je),
        height: pe(ee.h, je),
        background: le
      }
    }

    function ve(ee, Qe, je) {
      return {
        left: pe(ee.x, Qe),
        top: pe(ee.y, Qe),
        width: pe(ee.size, Qe),
        height: pe(ee.size, Qe),
        borderWidth: pe(ee.border, Qe),
        borderColor: je,
        background: ee.filled ? je : void 0
      }
    }
    const Se = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function he(ee, Qe, je) {
      const [le, Me] = ee.arm ? Se[ee.arm] : [0, 0], ae = Math.round(Qe * je);
      return {
        left: pe(ee.x + le * ae, je),
        top: pe(ee.y + Me * ae, je)
      }
    }

    function Ge(ee) {
      return ee.arm ? {
        "data-arm": ee.arm,
        "data-x": ee.x,
        "data-y": ee.y
      } : {}
    }

    function Fe(ee) {
      let {
        settings: Qe,
        inPreview: je,
        inEditor: le,
        pressed: ne = !1,
        spread: re,
        spreadRef: oe
      } = ee;
      const Ke = (0, ae.useRef)(null),
        {
          box: we,
          dpr: fe
        } = function(ee) {
          const [Qe, je] = (0, ae.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, ae.useLayoutEffect)((() => {
            const Qe = ee.current;
            if (!Qe) return;
            const le = () => {
              const ee = Qe.getBoundingClientRect(),
                le = window.devicePixelRatio || 1;
              je((Qe => Qe.dpr === le && Qe.box.left === ee.left && Qe.box.top === ee.top && Qe.box.width === ee.width && Qe.box.height === ee.height ? Qe : {
                box: {
                  left: ee.left,
                  top: ee.top,
                  width: ee.width,
                  height: ee.height
                },
                dpr: le
              }))
            };
            le();
            const Me = new ResizeObserver(le);
            return Me.observe(Qe), window.addEventListener("resize", le), window.addEventListener("scroll", le, !0), () => {
              Me.disconnect(), window.removeEventListener("resize", le), window.removeEventListener("scroll", le, !0)
            }
          }), [ee]), Qe
        }(Ke),
        Ne = (0, ae.useRef)(fe);
      Ne.current = fe;
      const Pe = Ye(Qe, fe, ne && Qe.growOnClick ? Ae : 1),
        me = function(ee, Qe, je) {
          const le = Math.round((ee.left + ee.width / 2) * je - Qe / 2),
            Me = Math.round((ee.top + ee.height / 2) * je - Qe / 2);
          return {
            x: le / je - ee.left,
            y: Me / je - ee.top
          }
        }(we, Pe.cell, fe),
        pe = (0, Re.m)(Qe.color),
        Se = (0, Re.m)(Qe.outlineColor),
        Fe = (0, ae.useRef)(0);
      (0, ae.useLayoutEffect)((() => {
        if (oe) return oe.current = ee => {
          var Qe;
          Fe.current = ee, null === (Qe = Ke.current) || void 0 === Qe || Qe.querySelectorAll("[data-arm]").forEach((Qe => {
            Object.assign(Qe.style, he(function(ee) {
              return {
                x: Number(ee.dataset.x),
                y: Number(ee.dataset.y),
                arm: ee.dataset.arm
              }
            }(Qe), ee, Ne.current))
          }))
        }, () => {
          oe.current = null
        }
      }), [oe]);
      const ge = null !== re && void 0 !== re ? re : Fe.current;
      return (0, ie.jsx)("div", {
        ref: Ke,
        className: Me()("CrosshairShapes", {
          CrosshairInPreview: je,
          CrosshairInEditor: le || je,
          CrosshairSpreads: void 0 !== oe
        }),
        children: (0, ie.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: me.x,
            top: me.y,
            opacity: Qe.opacity / 100
          },
          children: (0, ie.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Pe.ringOutline && (0, ie.jsx)("div", {
              className: "CrosshairRing",
              style: ve(Pe.ringOutline, fe, Se)
            }), Pe.outlines.map(((ee, Qe) => (0, ie.jsx)("div", {
              className: "CrosshairPart",
              ...Ge(ee),
              style: ce(ee, ge, fe, Se)
            }, `o${Qe}`))), Pe.ring && (0, ie.jsx)("div", {
              className: "CrosshairRing",
              style: ve(Pe.ring, fe, pe)
            }), Pe.fills.map(((ee, Qe) => (0, ie.jsx)("div", {
              className: "CrosshairPart",
              ...Ge(ee),
              style: ce(ee, ge, fe, pe)
            }, `f${Qe}`)))]
          })
        })
      })
    }
  },
  37054: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      h: () => Ne,
      l: () => fe
    });
    var le = je(37041);
    const Me = "XH1-",
      ae = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Re = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ne = ["color", "outlineColor"],
      Ye = 1 + 3 * ne.length + Re.length + 1,
      re = Math.ceil(8 * Ye / Math.log2(62)),
      oe = Me.length + re;

    function Ke(ee) {
      let Qe = 90;
      for (const je of ee) Qe = 31 * Qe + je & 255;
      return Qe
    }
    const ie = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ae = BigInt(ie.length);

    function we(ee, Qe) {
      let je = 0n;
      for (const Me of ee) {
        const ee = ie.indexOf(Me);
        if (ee < 0) return null;
        je = je * Ae + BigInt(ee)
      }
      if (je >> BigInt(8 * Qe) !== 0n) return null;
      const le = [];
      for (let Me = 0; Me < Qe; Me++) le.unshift(Number(0xffn & je)), je >>= 8n;
      return le
    }

    function fe(ee) {
      let Qe = "shapes" === ee.style ? 1 : 0;
      ae.forEach(((je, le) => {
        ee[je] && (Qe |= 1 << le + 1)
      }));
      const je = [Qe];
      for (const Me of ne) {
        const Qe = (0, le.k)(Me, ee[Me]);
        je.push(Qe >> 16 & 255, Qe >> 8 & 255, 255 & Qe)
      }
      for (const Me of Re) {
        const {
          min: Qe,
          step: ae
        } = le.e[Me];
        je.push(Math.round(((0, le.k)(Me, ee[Me]) - Qe) / ae))
      }
      return je.push(Ke(je)), Me + function(ee, Qe) {
        let je = 0n;
        for (const Me of ee) je = je << 8n | BigInt(Me);
        let le = "";
        for (let Me = 0; Me < Qe; Me++) le = ie[Number(je % Ae)] + le, je /= Ae;
        return le
      }(je, re)
    }

    function Ne(ee) {
      for (const Qe of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${re}})`, "gi"))) {
        const ee = Pe(we(Qe[1], Ye));
        if (ee) return ee
      }
      return null
    }

    function Pe(ee) {
      if (!ee || ee.length !== Ye || Ke(ee.slice(0, -1)) !== ee[ee.length - 1]) return null;
      const Qe = ee[0],
        je = {
          ...le.g,
          style: 1 & Qe ? "shapes" : "classic"
        };
      ae.forEach(((ee, le) => {
        je[ee] = 0 !== (Qe & 1 << le + 1)
      }));
      let Me = 1;
      for (const le of ne) je[le] = ee[Me] << 16 | ee[Me + 1] << 8 | ee[Me + 2], Me += 3;
      for (const ae of Re) {
        const {
          min: Qe,
          step: Re
        } = le.e[ae];
        je[ae] = (0, le.k)(ae, Qe + ee[Me] * Re), Me++
      }
      return je
    }
  },
  37041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      g: () => Me,
      k: () => ae,
      m: () => re,
      p: () => Ye,
      q: () => oe,
      r: () => ne,
      v: () => Re
    });
    const le = {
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
      Me = Object.freeze({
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

    function ae(ee, Qe) {
      var je;
      const {
        min: ae,
        max: Re,
        step: ne
      } = le[ee];
      if (!Number.isFinite(Qe)) return Me[ee];
      const Ye = (null !== (je = String(ne).split(".")[1]) && void 0 !== je ? je : "").length,
        re = Number((Math.round(Qe / ne) * ne).toFixed(Ye));
      return Math.min(Re, Math.max(ae, re))
    }

    function Re(ee, Qe, je) {
      const le = "number" === typeof je ? ae(Qe, je) : je;
      return {
        ...ee,
        [Qe]: le
      }
    }

    function ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Me).every((le => je.includes(le) || ee[le] === Qe[le]))
    }

    function Ye(ee) {
      return ne(ee, Me)
    }

    function re(ee) {
      return `#${ee.toString(16).padStart(6,"0")}`
    }

    function oe(ee) {
      const Qe = /^#?([0-9a-f]{6})$/i.exec(ee.trim());
      return Qe ? parseInt(Qe[1], 16) : null
    }
  },
  37056: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      d: () => Ke,
      g: () => ie,
      i: () => Ae
    });
    var le = je(69),
      Me = je(42),
      ae = je(37054),
      Re = je(37041);
    const ne = "crosshairCode";
    let Ye = null;
    const re = new Set;

    function oe() {
      if (null === Ye) {
        var ee;
        const Qe = Me.i.getItem(ne);
        Ye = null !== (ee = "string" === typeof Qe ? (0, ae.h)(Qe) : null) && void 0 !== ee ? ee : Re.g
      }
      return Ye
    }

    function Ke(ee) {
      Ye = ee, (0, Re.p)(ee) ? Me.i.removeItem(ne) : Me.i.setItem(ne, (0, ae.l)(ee));
      for (const Qe of re) Qe()
    }

    function ie(ee) {
      return re.add(ee), () => {
        re.delete(ee)
      }
    }

    function Ae() {
      const [ee, Qe] = (0, le.useState)(oe);
      return (0, le.useEffect)((() => {
        const ee = () => {
          Qe(oe())
        };
        return ee(), ie(ee)
      }), []), ee
    }
  },
  11338: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => ne
    });
    var le = je(856),
      Me = je(2033);
    class ae {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Qe)
      }
      markAnswer(ee, Qe) {
        this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Qe.at);
        const je = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Qe.askedAt || this.asks.has(je) || this.asks.set(je, {
          sentAtMs: Qe.askedAt,
          readAtMs: Qe.at
        })
      }
      arrivals() {
        return le.J.flatMap((ee => {
          const Qe = this.asks.get(ee),
            je = void 0 === Qe ? void 0 : (0, Me.h)(Qe.sentAtMs, Qe.readAtMs);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
      marked() {
        return le.J.flatMap((ee => {
          var Qe;
          const je = null !== (Qe = this.marks.get(ee)) && void 0 !== Qe ? Qe : Re.marks.get(ee);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
    }
    const Re = new ae;

    function ne(ee) {
      Re.mark(ee)
    }
  },
  40483: (ee, Qe, je) => {
    function le(ee, Qe, je, le) {
      return !(je && !ee.aimable) && (!Qe || ee.gun && "head" !== le)
    }

    function Me(ee) {
      return Math.max(.1 * ee, 1)
    }

    function ae(ee, Qe) {
      return !ee && Qe
    }
    je.d(Qe, {
      c: () => ae,
      d: () => Me,
      f: () => le
    })
  },
  40486: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => Re
    });
    let le = null;
    const Me = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      ae = {
        crosshairAccuracy: ee => {
          const Qe = Me.crosshairAccuracy.at(-1);
          Qe ? Qe.hook(ee) : le = ee
        },
        turnDamageIndicators: ee => {
          var Qe;
          null === (Qe = Me.turnDamageIndicators.at(-1)) || void 0 === Qe || Qe.hook(ee)
        },
        turnSoundCues: ee => {
          var Qe;
          null === (Qe = Me.turnSoundCues.at(-1)) || void 0 === Qe || Qe.hook(ee)
        }
      };

    function Re(ee, Qe) {
      const je = {
          hook: Qe
        },
        Re = Me[ee];
      if (Re.push(je), "crosshairAccuracy" === ee && null !== le) {
        const ee = le;
        le = null, ae.crosshairAccuracy(ee)
      }
      return () => {
        const ee = Re.indexOf(je); - 1 !== ee && Re.splice(ee, 1)
      }
    }

    function ne() {
      return ae
    }
  },
  37037: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Me
    });
    var le = je(20);

    function Me(ee, Qe) {
      return ee && !Qe
    }

    function ae() {
      return Me(le.d.get("isTouchScreen"), le.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  36927: (ee, Qe, je) => {
    function le(ee, Qe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Qe * ee.length))]
    }

    function Me(ee) {
      return ee.toFixed(1)
    }
    je.d(Qe, {
      e: () => Me,
      h: () => le
    })
  },
  39995: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => re,
      j: () => Re,
      k: () => ne
    });
    var le = je(735),
      Me = je(2981);

    function ae(ee) {
      return ee === (0, Me.i)().Ix ? (0, Me.i)().TE : ee
    }

    function Re(ee, Qe) {
      const je = ae(Qe);
      return String(je) === String(ee.TE) ? ee.TE : je
    }

    function ne(ee) {
      return !(0, le.F)(ee) && ae(ee) === (0, Me.i)().TE
    }
    const Ye = "gravity";

    function re() {
      return (0, Me.i)().physics[Ye][1]
    }
  },
  40133: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      InGameUi: () => ge.b,
      LobbyLeaderboard: () => Te.b,
      loadCharacterCustomisationUI: () => Ue,
      loadCharacterPreview: () => qe,
      loadGameAheadOfCode: () => Le,
      matchmakeAndPlay: () => ye,
      matchmakeForAhead: () => Ye.f,
      setUpGame: () => Je
    });
    var le = je(1465),
      Me = je(713),
      ae = je(20),
      Re = je(40142),
      ne = je(40153),
      Ye = je(40162),
      re = je(2407),
      oe = je(40191);

    function Ke() {
      return !1 !== re.e.get("canCustomiseChar")
    }
    let ie = !1;
    var Ae = je(1624),
      we = je(6355),
      fe = je(1474),
      Ne = je(893),
      Pe = je(5695),
      me = je(6353),
      pe = je(40151),
      ce = je(11330);

    function ve() {
      return {
        joinStarted: me.e,
        language: fe.h.get().getCurrentLanguageCode()
      }
    }

    function Se() {
      return new Promise((ee => {
        (0, we.t)(ee)
      }))
    }

    function he() {
      (0, me.e)() || (0, ce.loadWasmPlayAhead)().catch((ee => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ee)
      }))
    }
    var Ge = je(5582),
      Fe = je(1240);
    var ge = je(40203),
      te = je(957),
      Be = je(1583);
    let ze = null;

    function Le(ee, Qe) {
      (ze ??= (0, Be.n)(te.k).then((ee => !0 === ee), (() => !1)), ze).then((async je => {
        if (!je || !Qe()) return;
        const le = await (0, ce.loadWasmPlay)();
        Qe() && le.loadGameAheadOfCode(ee, Qe)
      })).catch((() => {}))
    }
    var Te = je(40808);

    function Ue() {
      return je.e(258).then((() => je(56890)))
    }

    function qe() {
      return je.e(654).then((() => je(56896)))
    }
    async function Je() {
      return await async function() {
        if ((0, we.f)()) {
          if ((0, pe.e)()) try {
            await (0, we.s)("wasm loads ahead");
            const ee = await (0, ce.importClientLoad)();
            await Promise.race([ee.startLoadAheadOfJoin(ve()), Se()]), await (0, we.s)("wasm previews");
            const {
              pagePreviews: Qe
            } = await Promise.all([je.e(181), je.e(101), je.e(246), je.e(274), je.e(105), je.e(270), je.e(165), je.e(104), je.e(166), je.e(245), je.e(55), je.e(308), je.e(81)]).then((() => je(56904)));
            Qe().prefetch((0, we.f)() ? we.s : void 0)
          } catch (ee) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ee)
          }
          await Se()
        }
      }(), (0, ce.loadWasmPreviews)()
    }
    ie || (ie = !0, document.addEventListener("keydown", (ee => {
      (0, oe.b)(ee, Ke)
    }))), (0, pe.e)() && (0, Pe.g)((() => {
      (0, me.e)() || (0, ce.importClientLoad)().then((async ee => {
        if ((0, me.e)()) return;
        const Qe = ee.startLoadAheadOfJoin(ve());
        (0, Ne.b)((() => {
          (0, me.e)() || ee.probeWebgl2AheadOfJoin()
        })), await Qe, (0, Ne.b)(he)
      }), (ee => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ee)
      }))
    }));
    const We = ae.d.get("router");
    null === We ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ee(Qe) {
      if ((0, Fe.e)(Qe.state.location.pathname)) return void(0, ce.loadWasmPlay)().catch((() => {}));
      const je = Qe.subscribe((le => {
        (0, Fe.e)(le.location.pathname) && (je(), (0, Ge.f)().then((() => {
          ee(Qe)
        })))
      }))
    }(We), (0, ne.d)(), (0, Re.e)();
    const Ce = (0, Ye.d)((async function(ee, Qe) {
      let {
        place: je,
        userContext: ae,
        direct: Re,
        matchedAt: ne,
        rematch: Ye
      } = ee;
      const re = Re ? 1 / 0 : ne;
      let oe;
      try {
        oe = await (0, ce.loadWasmPlay)()
      } catch (Ke) {
        return console.error("The wasm client did not load:", Ke), (0, Ae.t)({
          websocketUrl: null
        }), le.c.errorWithCode(String(Ke), Me.p.CONNECT_TO_GAME_SERVER, {
          error: Ke,
          severity: Qe.aborted ? "low" : "medium",
          sj: Qe.aborted
        })
      }
      return oe.playWasmGame({
        userContext: ae,
        place: je,
        matchedAt: re,
        rematch: Ye
      }, Qe)
    }));

    function ye() {
      return (0, ce.loadWasmPlay)().catch((() => {})), Ce(...arguments)
    }
  },
  11330: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => we,
      loadWasmPlayAhead: () => fe,
      loadWasmPreviews: () => Ne
    });
    var le = je(5312),
      Me = je(2870),
      ae = je(2724),
      Re = je(6330),
      ne = je(4625),
      Ye = je(6353),
      re = je(11338);
    let oe = null;

    function Ke() {
      return Promise.all([je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(275), je.e(80)]).then((() => je(45118)))
    }

    function ie() {
      return Promise.all([je.e(97), je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(245), je.e(194), je.e(308), je.e(119), je.e(275), je.e(259), je.e(344), je.e(85)]).then((() => je(45151)))
    }

    function Ae() {
      Promise.all([je.e(94), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(120), je.e(342), je.e(343), je.e(116), je.e(231), je.e(276), je.e(259), je.e(60)]).then((() => je(45277))).catch((() => {}))
    }

    function we() {
      return Re.c.cancelDownloadForJoin(), (0, ne.b)(), (0, Me.i)(), (0, Ye.g)(), (0, ae.k)(), Ae(), Ke().then((ee => {
        let {
          startJoinLoad: Qe
        } = ee;
        Qe()
      }), (() => {})), oe ??= ie().then((ee => ((0, re.f)("phase_chunk"), ee.startWasmPlay(), (0, re.f)("phase_start"), ee.followPageUiPack((ee => {
        le.d.showGamePack(ee)
      })), ee)), (ee => {
        throw oe = null, ee
      })), oe
    }

    function fe() {
      return Ae(), je.e(140).then((() => je(45324))).catch((() => {})), ie().then((() => {
        (0, re.f)("phase_chunk")
      }))
    }

    function Ne() {
      return ie().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  40175: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      c: () => oe,
      g: () => Ae,
      h: () => Ke
    });
    var le = je(450),
      Me = je(1033),
      ae = je(1045),
      Re = je(42);
    const ne = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ye = "playSessionGameNameWithVariation",
      re = "wasMatchmakePlayer";

    function oe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      (0, ae.i)(ee, ne)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).setItem(re, !0)
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      return (0, ae.b)(ee, ne)
    }

    function Ae(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
      const je = (0, ae.b)(Qe, ne),
        oe = function(ee) {
          const Qe = ee.getItem(Ye);
          return "string" !== typeof Qe ? null : Qe
        }(Qe),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
        }(Qe);
      let ie;
      return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
          const Me = (0, le.dc)(ee),
            ae = (0, le.dc)(Qe),
            Re = (0, le.Zb)(ee),
            ne = (0, le.Zb)(Qe);
          return !(Me !== ae || !je) || Me === ae && Re === ne
        }(oe, ee, Ke) ? je : (0, Me.g)(), (0, ae.k)(Qe, ne, ie), Qe.setItem(Ye, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).removeItem(re)
        }(Qe), ie
    }
  },
  40171: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => he,
      i: () => Ge
    });
    var le = je(746),
      Me = je(151),
      ae = je(999),
      Re = je(742),
      ne = je(3574),
      Ye = je(450),
      re = je(753),
      oe = je(1019),
      Ke = je(1065),
      ie = je(6142),
      Ae = je(117),
      we = je(799),
      fe = je(2119),
      Ne = je(782),
      Pe = je(40175),
      me = je(42),
      pe = je(1039),
      ce = je(1002),
      ve = je(39628),
      Se = je(1624);

    function he() {
      var ee, Qe;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Qe = navigator.language) && void 0 !== Qe ? Qe : "none"], "en-Gb"]
    }

    function Ge(ee, Qe, je, Ge, Fe) {
      const ge = (0, le.j)(Qe) ? (0, le.p)(Qe) : null,
        te = ee.isLoggedIn() && void 0 !== (0, Me.c)(ae.n, we.siteUsed) ? (0, ce.e)() : null,
        {
          review: Be
        } = (0, Se.d)(),
        ze = {
          cookies: (0, fe.getAllCookiesForGameNameWithVariation)(Qe),
          isMobile: (0, Ae.isMobile)(),
          isUsingCustomGameTexturePack: null !== ge && Fe(ge),
          generalCookies: {
            joinDiscord: !!me.i.getItem("DiscordPressed"),
            newGo: ie.b,
            ...ee.getMetricsCookies(),
            trafficCode: Ge,
            compliance: Ae.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ae.getBrowserName)(),
            version: (0, Ae.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ae.getPlatformType)(),
            deviceType: (0, Ne.c)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: je,
          languages: he(),
          version: Re.b,
          siteUsed: we.siteUsed,
          subsiteUsed: we.subsiteUsed,
          playSessionId: (0, Pe.g)(Qe),
          visitSessionId: (0, pe.getVisitSessionId)(),
          clientReason: oe.l.reason,
          budgetBasis: (0, ve.d)(),
          utcOffsetMinutes: (0, ne.l)(),
          ...null !== Ke.l && {
            diagClaim: Ke.l.claimId
          },
          ...null !== te && {
            webGpuLoss: te
          },
          ...null !== Be && {
            review: Be
          }
        };
      return null !== ge && (0, Ye.Mc)(ge) ? (ze.lobbyName = (0, le.h)(ge, (0, le.n)(Qe), je), {
        roomName: `classic_${re.h}`,
        joinOptions: ze
      }) : {
        roomName: Qe,
        joinOptions: ze
      }
    }
  },
  39972: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ge
    });
    var le = je(39981),
      Me = je(862),
      ae = je(6908),
      Re = je(39983),
      ne = je(39989),
      Ye = je(40057),
      re = je(39995),
      oe = je(458),
      Ke = je.n(oe),
      ie = je(2981),
      Ae = je(40048),
      we = je(28),
      fe = je(20),
      Ne = je(39998),
      Pe = je(40007),
      me = je(40016),
      pe = je(40019),
      ce = je(40030),
      ve = je(40037),
      Se = je(40042);
    const he = new Set(["note"]);
    const Ge = {
      stop: () => Ge,
      fade: () => Ge,
      rate: () => Ge,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ge,
      setPannerAttr: () => Ge,
      setPosition: () => Ge,
      setMuffle: () => Ge
    };
    class Fe {
      constructor(ee) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Ye.g, this._howl = (0, ne.countDecodesAs)(new ae.Howl({
          src: [...(0, le.u)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = this._howl.play(Re.b);
        ee && this._howl.loop(!0, Qe);
        let je = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Qe);
        const le = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Qe), le
          },
          fade: (ee, je, Me) => {
            var ae;
            return null === (ae = this.liveHowl()) || void 0 === ae || ae.fade(ee, je, Me, Qe), le
          },
          rate: ee => {
            var je;
            return null === (je = this.liveHowl()) || void 0 === je || je.rate(ee, Qe), le
          },
          stopsAtOnce: () => this._howl.playing(Qe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Qe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Qe) ? 1e3 * this._howl.duration(Qe) / this._howl.rate(Qe) : 0,
          getVolume: () => je * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => je,
          setRelativeVolume: ee => {
            var Me;
            if (ee > 1) throw new Error("Volume should be <= 1");
            return je = fe.d.get("soundOnFromAd") ? ee : 0, null === (Me = this.liveHowl()) || void 0 === Me || Me.volume(Math.min(1, je * this._volumeMultiplier.getTotalMultipliedVal()), Qe), le
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: je,
              coneOuterAngle: Me = 360,
              coneOuterGain: ae,
              distanceModel: Re,
              maxDistance: ne,
              panningModel: Ye,
              refDistance: re,
              rolloffFactor: oe
            } = ee;
            return this._setPannerAttr({
              id: Qe,
              coneInnerAngle: je,
              coneOuterAngle: Me,
              coneOuterGain: ae,
              distanceModel: Re,
              maxDistance: ne,
              panningModel: Ye,
              refDistance: re,
              rolloffFactor: oe
            }), le
          },
          setPosition: ee => {
            var je;
            return null === (je = this.liveHowl()) || void 0 === je || je.pos(ee[2], ee[1], ee[0], Qe), le
          },
          setMuffle: ee => {
            const je = this.liveHowl();
            return je && (0, Se.c)(je, Qe, ee), le
          }
        };
        return le
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Re.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Qe,
          coneInnerAngle: je = 360,
          coneOuterAngle: le = 360,
          coneOuterGain: Me = 0,
          distanceModel: ae = "inverse",
          maxDistance: Re = 1e3,
          panningModel: ne = "HRTF",
          refDistance: Ye = Ae.l,
          rolloffFactor: re = 1
        } = ee;
        const oe = this.liveHowl();
        if (null === oe) return;
        oe.pannerAttr({
          coneOuterAngle: le
        }, Qe);
        const Ke = {
          coneInnerAngle: je,
          coneOuterAngle: le,
          coneOuterGain: Me,
          distanceModel: ae,
          maxDistance: Re,
          panningModel: ne,
          refDistance: Ye,
          rolloffFactor: re
        };
        oe.pannerAttr(Ke, Qe)
      }
    }
    const ge = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ne.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, we.i.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Qe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const je of Qe) je.setGlobalVolume(ee)
        }))
      }
      play(ee, Qe) {
        var je;
        let ae, Re = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (je = (0, ie.i)()) || void 0 === je ? void 0 : je.TE,
          ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ae.h,
          Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ae.l,
          oe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var we;
        (0, ie.i)() ? ae = !!Array.isArray(Re) || (0, re.c)(Re) !== (null === (we = (0, ie.i)()) || void 0 === we ? void 0 : we.TE): ae = !1;
        const fe = (0, le.j)(ee),
          Pe = this.loadSound(ae ? this.spatialSounds : this.stereoSounds, ee);
        if (!ae) {
          const ee = Pe.play(oe);
          return ee.setRelativeVolume(Qe), ee
        }
        const me = (0, ie.i)(),
          pe = Array.isArray(Re) ? Re : me.qL.nG(Re),
          ce = me.qL.nG(me.TE);
        if (!pe || Ke().sqrDist(pe, ce) > ne * ne) return Ge;
        let Se;
        if (!oe) {
          if (!this.spatialVoices.admit({
              group: he.has(fe) ? null : (0, Ne.f)(ee),
              loudness: (0, Ne.e)(Qe, Ke().gR(pe, ce), Ye),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Se) || void 0 === ee || ee.stop()
              }
            })) return Ge
        }
        return Se = Pe.play(oe), Se.setRelativeVolume(Qe), Se.setPannerAttr({
          refDistance: Ye
        }), Se.setPosition([pe[0], pe[1] + Me.h.hP * Me.h.playerEyeToHeightRatio, pe[2]]), !oe && (0, ve.h)() && (0, ve.f)(fe, ee, pe[0] - ce[0], pe[2] - ce[2]), Se
      }
      preload(ee) {
        const Qe = (0, le.m)(ee) ? [ee] : (0, le.y)(ee);
        if (0 === Qe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const je of Qe) this.loadSound(this.stereoSounds, je)
      }
      preloadAtIdle(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe.e;
        const je = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const Me of je) this.idlePreloads.add(Me);
        const le = this.idlePreloadGeneration;
        (0, me.d)(je, {
          ...Qe,
          sj: () => le !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Qe) {
              return Promise.reject(Qe)
            }
          }
        })
      }
      loadSound(ee, Qe) {
        const je = ee[Qe];
        if (je) return je;
        const Me = this.makeSound(ee, Qe);
        for (const Re of null !== (ae = (0, le.q)(Qe)) && void 0 !== ae ? ae : []) {
          var ae;
          ee[Re] || this.makeSound(ee, Re)
        }
        return Me
      }
      makeSound(ee, Qe) {
        (0, pe.h)(Qe);
        const je = new Fe(Qe);
        return je.setGlobalVolume(fe.d.get("soundVolume")), ee[Qe] = je, je
      }
      freeSoundsAfterGame() {
        (0, ce.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Qe, je] of Object.entries(ee)) !Pe.d.has((0, le.j)(Qe)) && je.loaded() && (je.unloadOnceIdle(), delete ee[Qe])
      }
    }
  },
  40609: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(151);
    const Me = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function ae(ee) {
      return (0, le.c)(Me, ee)
    }
  },
  39544: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => fe,
      E: () => Ne,
      I: () => Pe,
      K: () => pe,
      c: () => Me,
      g: () => Ae,
      j: () => Re,
      l: () => we,
      p: () => me,
      q: () => ie,
      r: () => ce,
      v: () => ae,
      w: () => oe,
      y: () => Ke
    });
    var le = je(2311);
    const Me = [{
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

    function ae(ee) {
      return (0, le.v)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Re(ee, Qe) {
      const {
        numLines: je,
        charsPerLine: le
      } = Me[Qe];
      return ve(ee, je, le, !1)
    }
    const ne = 7 / 8,
      Ye = .25,
      re = 8;

    function oe(ee, Qe) {
      return {
        width: Math.min(ee, re) - 2 * Ye,
        height: Math.min(Qe, re) - 2 * Ye
      }
    }

    function Ke(ee, Qe, je) {
      const le = oe(ee, Qe),
        {
          numLines: ae,
          charsPerLine: Re
        } = Me[je];
      return {
        numLines: Math.max(1, Math.floor(ae / ne * le.height)),
        charsPerLine: Math.max(1, Math.floor(Re * le.width))
      }
    }

    function ie(ee, Qe, je, le) {
      const {
        numLines: Me,
        charsPerLine: ae
      } = Ke(je, le, Qe);
      return ve(ee, Me, ae, !1)
    }
    const Ae = 32e3;

    function we(ee) {
      return ee.slice(0, Ae)
    }
    const fe = 512e3,
      Ne = 64,
      Pe = fe;

    function me(ee, Qe) {
      const je = Math.max(0, Pe - Qe),
        le = Math.min(fe, je);
      return ee.slice(0, le)
    }
    const pe = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      yo: {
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

    function ce(ee, Qe) {
      const {
        numLines: je,
        charsPerLine: le
      } = pe[Qe];
      return ve(ee, je, le, !1)
    }

    function ve(ee, Qe, je, le, Me) {
      (Me || le) && (ee = ee.slice(0, null !== Me && void 0 !== Me ? Me : Qe * je));
      const ae = ee.split("\n");
      if (ae.length > Qe && ae.splice(Qe, ae.length - Qe), !le)
        for (let Re = 0; Re < ae.length; Re++) {
          const ee = ae[Re];
          ee.length > je && (ae[Re] = ee.substring(0, je), ae.length < Qe && ae.splice(Re + 1, 0, ee.substring(je)))
        }
      return ae.join("\n")
    }
  },
  40605: (ee, Qe, je) => {
    function le(ee, Qe) {
      var je, le, Me, ae, Re, ne, Ye, re;
      return ee.name === Qe.name && ((null === (je = ee.attributes) || void 0 === je || null === (le = je.customAttributes) || void 0 === le ? void 0 : le.stackKey) === (null === (Me = Qe.attributes) || void 0 === Me || null === (ae = Me.customAttributes) || void 0 === ae ? void 0 : ae.stackKey) && (!0 !== (null === (Re = ee.attributes) || void 0 === Re || null === (ne = Re.customAttributes) || void 0 === ne ? void 0 : ne.unstackable) && !0 !== (null === (Ye = Qe.attributes) || void 0 === Ye || null === (re = Ye.customAttributes) || void 0 === re ? void 0 : re.unstackable)))
    }
    je.d(Qe, {
      b: () => le
    })
  },
  11753: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => ae
    });
    var le = je(11682);
    const Me = "Air",
      ae = Object.freeze(new le.d(Me, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40737: (ee, Qe, je) => {
    function le(ee) {
      return ee.includes("Leaf Bed")
    }

    function Me(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !le(ee)
    }

    function ae(ee) {
      return ee.includes(" Strongbed")
    }

    function Re(ee) {
      return le(ee) || Me(ee) || ae(ee)
    }
    je.d(Qe, {
      d: () => Re,
      h: () => le,
      k: () => ae,
      o: () => Me
    })
  },
  40728: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(40737),
      Me = je(11649);
    const ae = [],
      Re = [],
      ne = [],
      Ye = [];
    for (const oe of Object.keys(Me.s))(0, le.h)(oe) ? ae.push(oe) : (0, le.o)(oe) && Re.push(oe), (0, le.k)(oe) && ne.push(oe), (oe.includes(" Bed Head") || oe.includes(" Strongbed Head")) && Ye.push(oe);
    const re = {
      leafBeds: ae,
      woolBeds: Re,
      strongBeds: ne,
      beds: [...ae, ...Re, ...ne],
      bedHeads: Ye,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8486: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => Me,
      h: () => Ye,
      j: () => ae,
      n: () => re,
      r: () => le,
      u: () => ne
    });
    let le = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      Me = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      ae = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Re = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      ne = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    le.DEFAULT, le.BOAT, Me.SPEED, le.GLIDER, ae.DIAMOND, le.BALLOON, Re.BLACK, le.SLEEPING, ne.ROTATION_4, le.RIDING_MOB, le.CAR, Ye.MOONSTONE_MINING_DRILL, le.HOVERCRAFT;
    let re = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  },
  37051: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);