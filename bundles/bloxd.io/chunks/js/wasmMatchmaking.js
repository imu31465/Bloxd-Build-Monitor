export const id = 83;
export const ids = [83, 196];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  40203: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      c: () => Pb
    });
    Qb(36759);
    var Yb = Qb(73),
      Vb = Qb(1804),
      Hb = Qb(2415),
      Sb = Qb(2476),
      rb = Qb(23),
      fb = Qb(3813),
      mb = Qb(40210),
      Ab = Qb(40217),
      Fb = Qb(36742),
      wb = Qb(36756),
      Xb = Qb(36775),
      Gb = Qb(36766);
    var Tb = Qb(1569);
    const kb = (0, Yb.memo)((function() {
      var bb;
      const {
        isTouchScreen: Lb,
        clientEscMenuOptions: Qb,
        scriptedCameraFacing: Hb,
        crosshairShownOverride: kb,
        crosshairGameView: ab
      } = (0, rb.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), lb = (0, fb.j)("gunshotOrigin"), Nb = (0, Yb.useRef)(null), sb = (0, Yb.useRef)(!1), [xb, zb] = (0, Yb.useState)(ib);
      (0, Vb.d)("cameraZoomSet", zb), (0, Yb.useEffect)((() => {
        zb(ib())
      }), []);
      const gb = (0, Sb.g)("heldItemAim"),
        Jb = (0, Xb.k)(),
        eb = (0, fb.j)("_spectatorHud"),
        pb = null !== (bb = null === eb || void 0 === eb ? void 0 : eb.watchingId) && void 0 !== bb ? bb : null,
        Mb = !0 === (null === eb || void 0 === eb ? void 0 : eb.close),
        ob = null === eb || void 0 === eb ? void 0 : eb.viewedCrosshair,
        jb = null === eb || void 0 === eb ? void 0 : eb.holdsGun,
        Ib = (0, Yb.useMemo)((() => function(bb, Lb) {
          if (null === bb || void 0 === bb || null === bb.watchingId || !bb.close) return null;
          const Qb = void 0 === bb.viewedCrosshair ? null : (0, Gb.c)(bb.viewedCrosshair);
          return {
            settings: null !== Qb && void 0 !== Qb ? Qb : Lb,
            gun: !0 === bb.holdsGun
          }
        }({
          watchingId: pb,
          close: Mb,
          viewedCrosshair: ob,
          holdsGun: jb
        }, Jb)), [pb, Mb, ob, jb, Jb]),
        Eb = null === Ib ? gb.gun : Ib.gun,
        Ob = null === Ib ? Jb : Ib.settings,
        Bb = (0, Yb.useRef)(Ob);
      Bb.current = Ob;
      const hb = (0, Yb.useRef)(!0);
      hb.current = null === Ib;
      const [tb, Cb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => (0, Ab.g)("crosshairAccuracy", Pb)), []), (0, Vb.d)("mouseState", (bb => {
        let {
          isDown: Lb
        } = bb;
        const Qb = Lb && hb.current;
        sb.current = Qb, Nb.current && (Nb.current.style.transform = (0, wb.g)(Qb, Bb.current.growOnClick)), "shapes" === Bb.current.style && Cb(Qb)
      }));
      const qb = (0, Fb.c)(Lb, Qb.touchActionButtons),
        ub = (0, mb.b)(ab, kb);
      if (null !== Ib) {
        if (!1 === ub) return null
      } else {
        if (!(null !== ub && void 0 !== ub ? ub : (0, mb.g)(gb, xb > 1, qb, lb))) return null;
        if ("movement" === Hb || "cursor" === Hb) return null
      }
      return (0, Tb.jsxs)(Tb.Fragment, {
        children: [Eb && (0, Tb.jsx)(Kb, {
          custom: Ob.forGuns && "shapes" === Ob.style ? Ob : null,
          touch: Lb,
          watched: null !== Ib
        }), !Eb && (0, Tb.jsx)(wb.c, {
          settings: Ob,
          touch: Lb,
          pressRef: Nb,
          pressed: "shapes" === Ob.style ? tb : sb.current
        })]
      })
    }));

    function ib() {
      return Hb.gameBridge.lookup("cameraZoom", null)
    }
    const ab = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      lb = {
        current: null
      },
      Nb = {
        current: null
      };
    let sb = 0,
      xb = 0,
      zb = !1;

    function Pb(bb) {
      xb = bb, ab[0].current || lb.current || Nb.current ? eb(gb()) : sb = bb
    }

    function gb() {
      return zb ? 0 : xb
    }

    function Jb(bb) {
      return ((0, mb.d)(bb) - (0, mb.d)(0)) * window.innerHeight / 100
    }

    function eb(bb) {
      var Lb;
      if (null === (Lb = Nb.current) || void 0 === Lb || Lb.call(Nb, Jb(bb)), ab[0].current) {
        const Lb = `${(0,mb.d)(bb)}vh`;
        ab[0].current.style.transform = `translateX(calc(0px - ${Lb}))`, ab[1].current.style.transform = `translateX(calc(0px + ${Lb}))`, ab[2].current.style.transform = `translateY(calc(0px - ${Lb}))`, ab[3].current.style.transform = `translateY(calc(0px + ${Lb}))`
      }
      lb.current && (lb.current.style.filter = `blur(${Math.round(bb/10)}px)`)
    }

    function Kb(bb) {
      let {
        custom: Lb,
        touch: Qb,
        watched: Hb
      } = bb;
      const Sb = (0, Vb.h)("aimingOverlay", "none"),
        rb = "1.2vh",
        fb = "0.3vh";
      (0, Yb.useEffect)((() => {
        sb && !zb && eb(sb)
      }), []);
      const mb = (0, Yb.useRef)(null !== Lb),
        Ab = (0, Yb.useRef)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        var bb;
        (zb = Hb, Lb) ? null === (bb = Nb.current) || void 0 === bb || bb.call(Nb, Jb(gb())): (mb.current || Hb || Ab.current) && eb(gb());
        mb.current = null !== Lb, Ab.current = Hb
      }), [Lb, Hb]), (0, Yb.useLayoutEffect)((() => () => {
        zb = !1
      }), []), (0, Tb.jsxs)(Tb.Fragment, {
        children: ["sniper" === Sb && (0, Tb.jsxs)("div", {
          ref: lb,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Tb.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Tb.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Tb.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Tb.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Tb.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Sb ? 0 : 1
          },
          children: [Lb && (0, Tb.jsx)(wb.c, {
            settings: Lb,
            touch: Qb,
            spreadRef: Nb
          }), !Lb && (0, Tb.jsxs)(Tb.Fragment, {
            children: [(0, Tb.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: rb,
                height: fb,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ab[0]
            }), (0, Tb.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: rb,
                height: fb,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ab[1]
            }), (0, Tb.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fb,
                height: rb,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ab[2]
            }), (0, Tb.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fb,
                height: rb,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ab[3]
            })]
          })]
        })]
      })
    }
  },
  36756: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Tb,
      g: () => Gb
    });
    Qb(36759);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(36748);

    function rb(bb, Lb) {
      return Math.max(1, Math.round(bb * Lb))
    }

    function fb(bb, Lb) {
      const Qb = Lb * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Yb = function(bb, Lb) {
          if (bb.lines) return rb(bb.lineThickness, Lb) % 2;
          if (bb.dot) return rb(bb.dotSize, Lb) % 2;
          return mb(bb, Lb) % 2
        }(bb, Lb),
        Vb = Ab(bb.lineThickness * Qb, Yb),
        Hb = rb(bb.lineLength, Qb),
        Sb = Math.round(bb.gap * Qb),
        fb = bb.outline > 0 ? rb(bb.outline, Qb) : 0,
        wb = [];
      if (bb.lines && (wb.push({
          x: Vb + Sb,
          y: 0,
          w: Hb,
          h: Vb,
          arm: "right"
        }), wb.push({
          x: -Sb - Hb,
          y: 0,
          w: Hb,
          h: Vb,
          arm: "left"
        }), wb.push({
          x: 0,
          y: Vb + Sb,
          w: Vb,
          h: Hb,
          arm: "down"
        }), bb.tStyle || wb.push({
          x: 0,
          y: -Sb - Hb,
          w: Vb,
          h: Hb,
          arm: "up"
        }), 0 === Sb && wb.push({
          x: 0,
          y: 0,
          w: Vb,
          h: Vb
        })), bb.dot) {
        const Lb = Ab(bb.dotSize * Qb, Yb),
          Hb = bb.lines && 0 === Sb && bb.dotSize > bb.lineThickness ? Math.max(Lb, Vb + 2) : Lb,
          rb = (Vb - Hb) / 2;
        wb.push({
          x: rb,
          y: rb,
          w: Hb,
          h: Hb
        })
      }
      const Xb = wb.map((bb => ({
        ...bb,
        x: bb.x - fb,
        y: bb.y - fb,
        w: bb.w + 2 * fb,
        h: bb.h + 2 * fb
      })));
      let Gb = null,
        Tb = null;
      if (bb.circle) {
        const Lb = rb(bb.circleThickness, Qb),
          Hb = function(bb, Lb) {
            return bb + (bb % 2 === Lb ? 0 : 1)
          }(mb(bb, Qb), Yb),
          Sb = (Vb - Hb) / 2;
        Gb = Fb(Sb, Hb, Lb), fb > 0 && (Tb = Fb(Sb - fb, Hb + 2 * fb, Lb + 2 * fb))
      }
      return {
        cell: Vb,
        fills: wb,
        outlines: fb > 0 ? Xb : [],
        ring: Gb,
        ringOutline: Tb
      }
    }

    function mb(bb, Lb) {
      return Math.round(bb.circleRadius * Lb * 2 + rb(bb.circleThickness, Lb))
    }

    function Ab(bb, Lb) {
      return Math.max(2 - Lb, 2 * Math.round((bb - Lb) / 2) + Lb)
    }

    function Fb(bb, Lb, Qb) {
      const Yb = 2 * Qb >= Lb - 1;
      return {
        x: bb,
        y: bb,
        size: Lb,
        border: Math.min(Qb, Math.floor(Lb / 2)),
        filled: Yb
      }
    }
    var wb = Qb(1569);
    const Xb = 1.4;

    function Gb(bb, Lb) {
      return bb && Lb ? `scale(${Xb})` : "scale(1)"
    }

    function Tb(bb) {
      return "classic" === bb.settings.style ? (0, wb.jsx)(ab, {
        ...bb
      }) : (0, wb.jsx)(gb, {
        ...bb
      })
    }
    const kb = .125;

    function ib(bb, Lb) {
      const Qb = {};
      if (bb.color !== Sb.e.color && (Qb.color = (0, Sb.l)(bb.color)), bb.opacity !== Sb.e.opacity && (Qb.opacity = bb.opacity / 100), bb.outline !== Sb.e.outline || bb.outlineColor !== Sb.e.outlineColor) {
        const Lb = bb.outline,
          Yb = (0, Sb.l)(bb.outlineColor);
        Qb.textShadow = Lb > 0 ? `-${Lb}px 0 ${Yb}, 0 ${Lb}px ${Yb}, ${Lb}px 0 ${Yb}, 0 -${Lb}px ${Yb}` : "none"
      }
      if (bb.size !== Sb.e.size) {
        const Yb = bb.size / 100;
        Qb.fontSize = Lb ? `calc(max(1.3rem, 18px) * ${Yb})` : `calc(1.3rem * ${Yb})`, Qb.marginTop = `-${kb}em`, Qb.transformOrigin = `50% calc(50% + ${kb}em)`
      }
      return Qb
    }

    function ab(bb) {
      let {
        settings: Lb,
        touch: Qb,
        inPreview: Yb,
        inEditor: Hb,
        pressed: Sb = !1,
        pressRef: rb
      } = bb;
      return (0, wb.jsx)("div", {
        className: Vb()("Crosshair", {
          Touch: Qb,
          CrosshairInPreview: Yb,
          CrosshairInEditor: Hb || Yb
        }),
        ref: rb,
        style: {
          transform: Gb(Sb, Lb.growOnClick),
          ...ib(Lb, Qb)
        },
        children: "+"
      })
    }

    function lb(bb, Lb) {
      return bb / Lb + "px"
    }

    function Nb(bb, Lb, Qb, Yb) {
      return {
        ...zb(bb, Lb, Qb),
        width: lb(bb.w, Qb),
        height: lb(bb.h, Qb),
        background: Yb
      }
    }

    function sb(bb, Lb, Qb) {
      return {
        left: lb(bb.x, Lb),
        top: lb(bb.y, Lb),
        width: lb(bb.size, Lb),
        height: lb(bb.size, Lb),
        borderWidth: lb(bb.border, Lb),
        borderColor: Qb,
        background: bb.filled ? Qb : void 0
      }
    }
    const xb = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function zb(bb, Lb, Qb) {
      const [Yb, Vb] = bb.arm ? xb[bb.arm] : [0, 0], Hb = Math.round(Lb * Qb);
      return {
        left: lb(bb.x + Yb * Hb, Qb),
        top: lb(bb.y + Vb * Hb, Qb)
      }
    }

    function Pb(bb) {
      return bb.arm ? {
        "data-arm": bb.arm,
        "data-x": bb.x,
        "data-y": bb.y
      } : {}
    }

    function gb(bb) {
      let {
        settings: Lb,
        inPreview: Qb,
        inEditor: Yb,
        pressed: rb = !1,
        spread: mb,
        spreadRef: Ab
      } = bb;
      const Fb = (0, Hb.useRef)(null),
        {
          box: Gb,
          dpr: Tb
        } = function(bb) {
          const [Lb, Qb] = (0, Hb.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Hb.useLayoutEffect)((() => {
            const Lb = bb.current;
            if (!Lb) return;
            const Yb = () => {
              const bb = Lb.getBoundingClientRect(),
                Yb = window.devicePixelRatio || 1;
              Qb((Lb => Lb.dpr === Yb && Lb.box.left === bb.left && Lb.box.top === bb.top && Lb.box.width === bb.width && Lb.box.height === bb.height ? Lb : {
                box: {
                  left: bb.left,
                  top: bb.top,
                  width: bb.width,
                  height: bb.height
                },
                dpr: Yb
              }))
            };
            Yb();
            const Vb = new ResizeObserver(Yb);
            return Vb.observe(Lb), window.addEventListener("resize", Yb), window.addEventListener("scroll", Yb, !0), () => {
              Vb.disconnect(), window.removeEventListener("resize", Yb), window.removeEventListener("scroll", Yb, !0)
            }
          }), [bb]), Lb
        }(Fb),
        kb = (0, Hb.useRef)(Tb);
      kb.current = Tb;
      const ib = fb(Lb, Tb, rb && Lb.growOnClick ? Xb : 1),
        ab = function(bb, Lb, Qb) {
          const Yb = Math.round((bb.left + bb.width / 2) * Qb - Lb / 2),
            Vb = Math.round((bb.top + bb.height / 2) * Qb - Lb / 2);
          return {
            x: Yb / Qb - bb.left,
            y: Vb / Qb - bb.top
          }
        }(Gb, ib.cell, Tb),
        lb = (0, Sb.l)(Lb.color),
        xb = (0, Sb.l)(Lb.outlineColor),
        gb = (0, Hb.useRef)(0);
      (0, Hb.useLayoutEffect)((() => {
        if (Ab) return Ab.current = bb => {
          var Lb;
          gb.current = bb, null === (Lb = Fb.current) || void 0 === Lb || Lb.querySelectorAll("[data-arm]").forEach((Lb => {
            Object.assign(Lb.style, zb(function(bb) {
              return {
                x: Number(bb.dataset.x),
                y: Number(bb.dataset.y),
                arm: bb.dataset.arm
              }
            }(Lb), bb, kb.current))
          }))
        }, () => {
          Ab.current = null
        }
      }), [Ab]);
      const Jb = null !== mb && void 0 !== mb ? mb : gb.current;
      return (0, wb.jsx)("div", {
        ref: Fb,
        className: Vb()("CrosshairShapes", {
          CrosshairInPreview: Qb,
          CrosshairInEditor: Yb || Qb,
          CrosshairSpreads: void 0 !== Ab
        }),
        children: (0, wb.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ab.x,
            top: ab.y,
            opacity: Lb.opacity / 100
          },
          children: (0, wb.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ib.ringOutline && (0, wb.jsx)("div", {
              className: "CrosshairRing",
              style: sb(ib.ringOutline, Tb, xb)
            }), ib.outlines.map(((bb, Lb) => (0, wb.jsx)("div", {
              className: "CrosshairPart",
              ...Pb(bb),
              style: Nb(bb, Jb, Tb, xb)
            }, `o${Lb}`))), ib.ring && (0, wb.jsx)("div", {
              className: "CrosshairRing",
              style: sb(ib.ring, Tb, lb)
            }), ib.fills.map(((bb, Lb) => (0, wb.jsx)("div", {
              className: "CrosshairPart",
              ...Pb(bb),
              style: Nb(bb, Jb, Tb, lb)
            }, `f${Lb}`)))]
          })
        })
      })
    }
  },
  36766: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => kb,
      g: () => Tb
    });
    var Yb = Qb(36748);
    const Vb = "XH1-",
      Hb = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Sb = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      rb = ["color", "outlineColor"],
      fb = 1 + 3 * rb.length + Sb.length + 1,
      mb = Math.ceil(8 * fb / Math.log2(62)),
      Ab = Vb.length + mb;

    function Fb(bb) {
      let Lb = 90;
      for (const Qb of bb) Lb = 31 * Lb + Qb & 255;
      return Lb
    }
    const wb = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Xb = BigInt(wb.length);

    function Gb(bb, Lb) {
      let Qb = 0n;
      for (const Vb of bb) {
        const bb = wb.indexOf(Vb);
        if (bb < 0) return null;
        Qb = Qb * Xb + BigInt(bb)
      }
      if (Qb >> BigInt(8 * Lb) !== 0n) return null;
      const Yb = [];
      for (let Vb = 0; Vb < Lb; Vb++) Yb.unshift(Number(0xffn & Qb)), Qb >>= 8n;
      return Yb
    }

    function Tb(bb) {
      let Lb = "shapes" === bb.style ? 1 : 0;
      Hb.forEach(((Qb, Yb) => {
        bb[Qb] && (Lb |= 1 << Yb + 1)
      }));
      const Qb = [Lb];
      for (const Vb of rb) {
        const Lb = (0, Yb.i)(Vb, bb[Vb]);
        Qb.push(Lb >> 16 & 255, Lb >> 8 & 255, 255 & Lb)
      }
      for (const Vb of Sb) {
        const {
          min: Lb,
          step: Hb
        } = Yb.b[Vb];
        Qb.push(Math.round(((0, Yb.i)(Vb, bb[Vb]) - Lb) / Hb))
      }
      return Qb.push(Fb(Qb)), Vb + function(bb, Lb) {
        let Qb = 0n;
        for (const Vb of bb) Qb = Qb << 8n | BigInt(Vb);
        let Yb = "";
        for (let Vb = 0; Vb < Lb; Vb++) Yb = wb[Number(Qb % Xb)] + Yb, Qb /= Xb;
        return Yb
      }(Qb, mb)
    }

    function kb(bb) {
      for (const Lb of bb.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${mb}})`, "gi"))) {
        const bb = ib(Gb(Lb[1], fb));
        if (bb) return bb
      }
      return null
    }

    function ib(bb) {
      if (!bb || bb.length !== fb || Fb(bb.slice(0, -1)) !== bb[bb.length - 1]) return null;
      const Lb = bb[0],
        Qb = {
          ...Yb.e,
          style: 1 & Lb ? "shapes" : "classic"
        };
      Hb.forEach(((bb, Yb) => {
        Qb[bb] = 0 !== (Lb & 1 << Yb + 1)
      }));
      let Vb = 1;
      for (const Yb of rb) Qb[Yb] = bb[Vb] << 16 | bb[Vb + 1] << 8 | bb[Vb + 2], Vb += 3;
      for (const Hb of Sb) {
        const {
          min: Lb,
          step: Sb
        } = Yb.b[Hb];
        Qb[Hb] = (0, Yb.i)(Hb, Lb + bb[Vb] * Sb), Vb++
      }
      return Qb
    }
  },
  36748: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Vb,
      i: () => Hb,
      l: () => mb,
      m: () => fb,
      n: () => Ab,
      o: () => rb,
      p: () => Sb
    });
    const Yb = {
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
      Vb = Object.freeze({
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

    function Hb(bb, Lb) {
      var Qb;
      const {
        min: Hb,
        max: Sb,
        step: rb
      } = Yb[bb];
      if (!Number.isFinite(Lb)) return Vb[bb];
      const fb = (null !== (Qb = String(rb).split(".")[1]) && void 0 !== Qb ? Qb : "").length,
        mb = Number((Math.round(Lb / rb) * rb).toFixed(fb));
      return Math.min(Sb, Math.max(Hb, mb))
    }

    function Sb(bb, Lb, Qb) {
      const Yb = "number" === typeof Qb ? Hb(Lb, Qb) : Qb;
      return {
        ...bb,
        [Lb]: Yb
      }
    }

    function rb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Vb).every((Yb => Qb.includes(Yb) || bb[Yb] === Lb[Yb]))
    }

    function fb(bb) {
      return rb(bb, Vb)
    }

    function mb(bb) {
      return `#${bb.toString(16).padStart(6,"0")}`
    }

    function Ab(bb) {
      const Lb = /^#?([0-9a-f]{6})$/i.exec(bb.trim());
      return Lb ? parseInt(Lb[1], 16) : null
    }
  },
  36775: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      e: () => Fb,
      h: () => wb,
      k: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(40),
      Hb = Qb(36766),
      Sb = Qb(36748);
    const rb = "crosshairCode";
    let fb = null;
    const mb = new Set;

    function Ab() {
      if (null === fb) {
        var bb;
        const Lb = Vb.j.getItem(rb);
        fb = null !== (bb = "string" === typeof Lb ? (0, Hb.c)(Lb) : null) && void 0 !== bb ? bb : Sb.e
      }
      return fb
    }

    function Fb(bb) {
      fb = bb, (0, Sb.m)(bb) ? Vb.j.removeItem(rb) : Vb.j.setItem(rb, (0, Hb.g)(bb));
      for (const Lb of mb) Lb()
    }

    function wb(bb) {
      return mb.add(bb), () => {
        mb.delete(bb)
      }
    }

    function Xb() {
      const [bb, Lb] = (0, Yb.useState)(Ab);
      return (0, Yb.useEffect)((() => {
        const bb = () => {
          Lb(Ab())
        };
        return bb(), wb(bb)
      }), []), bb
    }
  },
  11171: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => rb
    });
    var Yb = Qb(885),
      Vb = Qb(2070);
    class Hb {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(bb) || this.marks.set(bb, Lb)
      }
      markAnswer(bb, Lb) {
        this.mark("ahead" === bb ? "phase_ahead_answered" : "phase_own_answered", Lb.at);
        const Qb = "ahead" === bb ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Lb.askedAt || this.asks.has(Qb) || this.asks.set(Qb, {
          sentAtMs: Lb.askedAt,
          readAtMs: Lb.at
        })
      }
      arrivals() {
        return Yb.L.flatMap((bb => {
          const Lb = this.asks.get(bb),
            Qb = void 0 === Lb ? void 0 : (0, Vb.f)(Lb.sentAtMs, Lb.readAtMs);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
      marked() {
        return Yb.L.flatMap((bb => {
          var Lb;
          const Qb = null !== (Lb = this.marks.get(bb)) && void 0 !== Lb ? Lb : Sb.marks.get(bb);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
    }
    const Sb = new Hb;

    function rb(bb) {
      Sb.mark(bb)
    }
  },
  40210: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb, Yb) {
      return !(Qb && !bb.aimable) && (!Lb || bb.gun && "head" !== Yb)
    }

    function Vb(bb) {
      return Math.max(.1 * bb, 1)
    }

    function Hb(bb, Lb) {
      return !bb && Lb
    }
    Qb.d(Lb, {
      b: () => Hb,
      d: () => Vb,
      g: () => Yb
    })
  },
  40217: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      g: () => Sb
    });
    let Yb = null;
    const Vb = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Hb = {
        crosshairAccuracy: bb => {
          const Lb = Vb.crosshairAccuracy.at(-1);
          Lb ? Lb.hook(bb) : Yb = bb
        },
        turnDamageIndicators: bb => {
          var Lb;
          null === (Lb = Vb.turnDamageIndicators.at(-1)) || void 0 === Lb || Lb.hook(bb)
        },
        turnSoundCues: bb => {
          var Lb;
          null === (Lb = Vb.turnSoundCues.at(-1)) || void 0 === Lb || Lb.hook(bb)
        }
      };

    function Sb(bb, Lb) {
      const Qb = {
          hook: Lb
        },
        Sb = Vb[bb];
      if (Sb.push(Qb), "crosshairAccuracy" === bb && null !== Yb) {
        const bb = Yb;
        Yb = null, Hb.crosshairAccuracy(bb)
      }
      return () => {
        const bb = Sb.indexOf(Qb); - 1 !== bb && Sb.splice(bb, 1)
      }
    }

    function rb() {
      return Hb
    }
  },
  36742: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Vb
    });
    var Yb = Qb(23);

    function Vb(bb, Lb) {
      return bb && !Lb
    }

    function Hb() {
      return Vb(Yb.c.get("isTouchScreen"), Yb.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  36609: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return 0 === bb.length ? 0 : bb[Math.min(bb.length - 1, Math.floor(Lb * bb.length))]
    }

    function Vb(bb) {
      return bb.toFixed(1)
    }
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Yb
    })
  },
  39775: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => mb,
      k: () => Sb,
      m: () => rb
    });
    var Yb = Qb(745),
      Vb = Qb(2962);

    function Hb(bb) {
      return bb === (0, Vb.i)().T_ ? (0, Vb.i)().i_ : bb
    }

    function Sb(bb, Lb) {
      const Qb = Hb(Lb);
      return String(Qb) === String(bb.i_) ? bb.i_ : Qb
    }

    function rb(bb) {
      return !(0, Yb.I)(bb) && Hb(bb) === (0, Vb.i)().i_
    }
    const fb = "gravity";

    function mb() {
      return (0, Vb.i)().physics[fb][1]
    }
  },
  39904: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      InGameUi: () => Jb.e,
      LobbyLeaderboard: () => ob.c,
      loadCharacterCustomisationUI: () => jb,
      loadCharacterPreview: () => Ib,
      loadGameAheadOfCode: () => Mb,
      matchmakeAndPlay: () => hb,
      matchmakeForAhead: () => fb.e,
      setUpGame: () => Eb
    });
    var Yb = Qb(1513),
      Vb = Qb(725),
      Hb = Qb(23),
      Sb = Qb(39906),
      rb = Qb(39912),
      fb = Qb(39915),
      mb = Qb(2454),
      Ab = Qb(39942);

    function Fb() {
      return !1 !== mb.b.get("canCustomiseChar")
    }
    let wb = !1;
    var Xb = Qb(1676),
      Gb = Qb(6305),
      Tb = Qb(1518),
      kb = Qb(941),
      ib = Qb(5622),
      ab = Qb(6297),
      lb = Qb(39910),
      Nb = Qb(11168);

    function sb() {
      return {
        joinStarted: ab.e,
        language: Tb.f.get().getCurrentLanguageCode()
      }
    }

    function xb() {
      return new Promise((bb => {
        (0, Gb.y)(bb)
      }))
    }

    function zb() {
      (0, ab.e)() || (0, Nb.loadWasmPlayAhead)().catch((bb => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", bb)
      }))
    }
    var Pb = Qb(5503),
      gb = Qb(1293);
    var Jb = Qb(39954),
      eb = Qb(999),
      Kb = Qb(1642);
    let pb = null;

    function Mb(bb, Lb) {
      (pb ??= (0, Kb.g)(eb.q).then((bb => !0 === bb), (() => !1)), pb).then((async Qb => {
        if (!Qb || !Lb()) return;
        const Yb = await (0, Nb.loadWasmPlay)();
        Lb() && Yb.loadGameAheadOfCode(bb, Lb)
      })).catch((() => {}))
    }
    var ob = Qb(40521);

    function jb() {
      return Qb.e(257).then((() => Qb(56722)))
    }

    function Ib() {
      return Qb.e(652).then((() => Qb(56731)))
    }
    async function Eb() {
      return await async function() {
        if ((0, Gb.i)()) {
          if ((0, lb.e)()) try {
            await (0, Gb.v)("wasm loads ahead");
            const bb = await (0, Nb.importClientLoad)();
            await Promise.race([bb.startLoadAheadOfJoin(sb()), xb()]), await (0, Gb.v)("wasm previews");
            const {
              pagePreviews: Lb
            } = await Promise.all([Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(273), Qb.e(104), Qb.e(269), Qb.e(164), Qb.e(103), Qb.e(165), Qb.e(244), Qb.e(55), Qb.e(307), Qb.e(80)]).then((() => Qb(56735)));
            Lb().prefetch((0, Gb.i)() ? Gb.v : void 0)
          } catch (bb) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", bb)
          }
          await xb()
        }
      }(), (0, Nb.loadWasmPreviews)()
    }
    wb || (wb = !0, document.addEventListener("keydown", (bb => {
      (0, Ab.b)(bb, Fb)
    }))), (0, lb.e)() && (0, ib.g)((() => {
      (0, ab.e)() || (0, Nb.importClientLoad)().then((async bb => {
        if ((0, ab.e)()) return;
        const Lb = bb.startLoadAheadOfJoin(sb());
        (0, kb.c)((() => {
          (0, ab.e)() || bb.probeWebgl2AheadOfJoin()
        })), await Lb, (0, kb.c)(zb)
      }), (bb => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", bb)
      }))
    }));
    const Ob = Hb.c.get("router");
    null === Ob ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function bb(Lb) {
      if ((0, gb.e)(Lb.state.location.pathname)) return void(0, Nb.loadWasmPlay)().catch((() => {}));
      const Qb = Lb.subscribe((Yb => {
        (0, gb.e)(Yb.location.pathname) && (Qb(), (0, Pb.g)().then((() => {
          bb(Lb)
        })))
      }))
    }(Ob), (0, rb.e)(), (0, Sb.d)();
    const Bb = (0, fb.c)((async function(bb, Lb) {
      let {
        place: Qb,
        userContext: Hb,
        direct: Sb,
        matchedAt: rb,
        rematch: fb
      } = bb;
      const mb = Sb ? 1 / 0 : rb;
      let Ab;
      try {
        Ab = await (0, Nb.loadWasmPlay)()
      } catch (Fb) {
        return console.error("The wasm client did not load:", Fb), (0, Xb.s)({
          websocketUrl: null
        }), Yb.d.errorWithCode(String(Fb), Vb.m.CONNECT_TO_GAME_SERVER, {
          error: Fb,
          severity: Lb.aborted ? "low" : "medium",
          Hb: Lb.aborted
        })
      }
      return Ab.playWasmGame({
        userContext: Hb,
        place: Qb,
        matchedAt: mb,
        rematch: fb
      }, Lb)
    }));

    function hb() {
      return (0, Nb.loadWasmPlay)().catch((() => {})), Bb(...arguments)
    }
  },
  11168: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      importClientLoad: () => Fb,
      loadWasmPlay: () => Gb,
      loadWasmPlayAhead: () => Tb,
      loadWasmPreviews: () => kb
    });
    var Yb = Qb(5228),
      Vb = Qb(2856),
      Hb = Qb(2725),
      Sb = Qb(6271),
      rb = Qb(4551),
      fb = Qb(6297),
      mb = Qb(11171);
    let Ab = null;

    function Fb() {
      return Promise.all([Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(274), Qb.e(79)]).then((() => Qb(44847)))
    }

    function wb() {
      return Promise.all([Qb.e(96), Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(244), Qb.e(193), Qb.e(307), Qb.e(118), Qb.e(274), Qb.e(258), Qb.e(342), Qb.e(84)]).then((() => Qb(44865)))
    }

    function Xb() {
      Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(119), Qb.e(340), Qb.e(115), Qb.e(341), Qb.e(230), Qb.e(275), Qb.e(258), Qb.e(60)]).then((() => Qb(44977))).catch((() => {}))
    }

    function Gb() {
      return Sb.c.cancelDownloadForJoin(), (0, rb.b)(), (0, Vb.f)(), (0, fb.h)(), (0, Hb.j)(), Xb(), Fb().then((bb => {
        let {
          startJoinLoad: Lb
        } = bb;
        Lb()
      }), (() => {})), Ab ??= wb().then((bb => ((0, mb.e)("phase_chunk"), bb.startWasmPlay(), (0, mb.e)("phase_start"), bb.followPageUiPack((bb => {
        Yb.b.showGamePack(bb)
      })), bb)), (bb => {
        throw Ab = null, bb
      })), Ab
    }

    function Tb() {
      return Xb(), Qb.e(139).then((() => Qb(45021))).catch((() => {})), wb().then((() => {
        (0, mb.e)("phase_chunk")
      }))
    }

    function kb() {
      return wb().then((bb => {
        bb.startWasmPreviews(), bb.prefetchWasmPreviews()
      }))
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  39928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => Ab,
      j: () => Xb,
      n: () => Fb
    });
    var Yb = Qb(445),
      Vb = Qb(1060),
      Hb = Qb(1074),
      Sb = Qb(40);
    const rb = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fb = "playSessionGameNameWithVariation",
      mb = "wasMatchmakePlayer";

    function Ab() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      (0, Hb.l)(bb, rb)
    }

    function Fb() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      return (0, Hb.e)(bb, rb)
    }

    function Xb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
      const Qb = (0, Hb.e)(Lb, rb),
        Ab = function(bb) {
          const Lb = bb.getItem(fb);
          return "string" !== typeof Lb ? null : Lb
        }(Lb),
        Fb = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
        }(Lb);
      let wb;
      return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
          const Vb = (0, Yb.dc)(bb),
            Hb = (0, Yb.dc)(Lb),
            Sb = (0, Yb.Zb)(bb),
            rb = (0, Yb.Zb)(Lb);
          return !(Vb !== Hb || !Qb) || Vb === Hb && Sb === rb
        }(Ab, bb, Fb) ? Qb : (0, Vb.d)(), (0, Hb.p)(Lb, rb, wb), Lb.setItem(fb, bb),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).removeItem(mb)
        }(Lb), wb
    }
  },
  39924: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => zb,
      c: () => Pb
    });
    var Yb = Qb(760),
      Vb = Qb(134),
      Hb = Qb(1024),
      Sb = Qb(753),
      rb = Qb(3503),
      fb = Qb(445),
      mb = Qb(765),
      Ab = Qb(1050),
      Fb = Qb(1091),
      wb = Qb(6096),
      Xb = Qb(111),
      Gb = Qb(810),
      Tb = Qb(2169),
      kb = Qb(787),
      ib = Qb(39928),
      ab = Qb(40),
      lb = Qb(1066),
      Nb = Qb(1031),
      sb = Qb(39379),
      xb = Qb(1676);

    function zb() {
      var bb, Lb;
      return [...null !== (bb = navigator.languages) && void 0 !== bb ? bb : [null !== (Lb = navigator.language) && void 0 !== Lb ? Lb : "none"], "En-GB"]
    }

    function Pb(bb, Lb, Qb, Pb, gb) {
      const Jb = (0, Yb.l)(Lb) ? (0, Yb.s)(Lb) : null,
        eb = bb.isLoggedIn() && void 0 !== (0, Vb.b)(Hb.o, Gb.siteUsed) ? (0, Nb.h)() : null,
        {
          review: Kb
        } = (0, xb.e)(),
        pb = {
          cookies: (0, Tb.getAllCookiesForGameNameWithVariation)(Lb),
          isMobile: (0, Xb.isMobile)(),
          isUsingCustomGameTexturePack: null !== Jb && gb(Jb),
          generalCookies: {
            joinDiscord: !!ab.j.getItem("DiscordPressed"),
            newGo: wb.e,
            ...bb.getMetricsCookies(),
            trafficCode: Pb,
            compliance: Xb.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Xb.getBrowserName)(),
            version: (0, Xb.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Xb.getPlatformType)(),
            deviceType: (0, kb.b)()
          },
          isLoggedIn: bb.isLoggedIn(),
          lobbyName: Qb,
          languages: zb(),
          version: Sb.e,
          siteUsed: Gb.siteUsed,
          subsiteUsed: Gb.subsiteUsed,
          playSessionId: (0, ib.j)(Lb),
          visitSessionId: (0, lb.getVisitSessionId)(),
          clientReason: Ab.x.reason,
          budgetBasis: (0, sb.i)(),
          utcOffsetMinutes: (0, rb.i)(),
          ...null !== Fb.r && {
            diagClaim: Fb.r.claimId
          },
          ...null !== eb && {
            webGpuLoss: eb
          },
          ...null !== Kb && {
            review: Kb
          }
        };
      return null !== Jb && (0, fb.Oc)(Jb) ? (pb.lobbyName = (0, Yb.h)(Jb, (0, Yb.o)(Lb), Qb), {
        roomName: `classic_${mb.c}`,
        joinOptions: pb
      }) : {
        roomName: Lb,
        joinOptions: pb
      }
    }
  },
  39758: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Jb
    });
    var Yb = Qb(39763),
      Vb = Qb(901),
      Hb = Qb(6887),
      Sb = Qb(39766),
      rb = Qb(39772),
      fb = Qb(39829),
      mb = Qb(39775),
      Ab = Qb(453),
      Fb = Qb.n(Ab),
      wb = Qb(2962),
      Xb = Qb(39827),
      Gb = Qb(30),
      Tb = Qb(23),
      kb = Qb(39777),
      ib = Qb(39785),
      ab = Qb(39792),
      lb = Qb(39799),
      Nb = Qb(39815),
      sb = Qb(39821),
      xb = Qb(39823);
    const zb = new Set(["note"]);
    const Pb = {
      stop: () => Pb,
      fade: () => Pb,
      rate: () => Pb,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Pb,
      setPannerAttr: () => Pb,
      setPosition: () => Pb,
      setMuffle: () => Pb
    };
    class gb {
      constructor(bb) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fb.f, this._howl = (0, rb.countDecodesAs)(new Hb.Howl({
          src: [...(0, Yb.v)(bb).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = this._howl.play(Sb.c);
        bb && this._howl.loop(!0, Lb);
        let Qb = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lb);
        const Yb = {
          stop: () => {
            var bb;
            return null === (bb = this.liveHowl()) || void 0 === bb || bb.stop(Lb), Yb
          },
          fade: (bb, Qb, Vb) => {
            var Hb;
            return null === (Hb = this.liveHowl()) || void 0 === Hb || Hb.fade(bb, Qb, Vb, Lb), Yb
          },
          rate: bb => {
            var Qb;
            return null === (Qb = this.liveHowl()) || void 0 === Qb || Qb.rate(bb, Lb), Yb
          },
          stopsAtOnce: () => this._howl.playing(Lb) && !this._howl._playLock,
          isAlive: () => {
            const bb = this._howl._soundById(Lb);
            return !this._loadFailed && !!bb && !bb._ended
          },
          getDurationMs: () => this._howl._soundById(Lb) ? 1e3 * this._howl.duration(Lb) / this._howl.rate(Lb) : 0,
          getVolume: () => Qb * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Qb,
          setRelativeVolume: bb => {
            var Vb;
            if (bb > 1) throw new Error("Volume should be <= 1");
            return Qb = Tb.c.get("soundOnFromAd") ? bb : 0, null === (Vb = this.liveHowl()) || void 0 === Vb || Vb.volume(Math.min(1, Qb * this._volumeMultiplier.getTotalMultipliedVal()), Lb), Yb
          },
          setPannerAttr: bb => {
            let {
              coneInnerAngle: Qb,
              coneOuterAngle: Vb = 360,
              coneOuterGain: Hb,
              distanceModel: Sb,
              maxDistance: rb,
              panningModel: fb,
              refDistance: mb,
              rolloffFactor: Ab
            } = bb;
            return this._setPannerAttr({
              id: Lb,
              coneInnerAngle: Qb,
              coneOuterAngle: Vb,
              coneOuterGain: Hb,
              distanceModel: Sb,
              maxDistance: rb,
              panningModel: fb,
              refDistance: mb,
              rolloffFactor: Ab
            }), Yb
          },
          setPosition: bb => {
            var Qb;
            return null === (Qb = this.liveHowl()) || void 0 === Qb || Qb.pos(bb[2], bb[1], bb[0], Lb), Yb
          },
          setMuffle: bb => {
            const Qb = this.liveHowl();
            return Qb && (0, xb.e)(Qb, Lb, bb), Yb
          }
        };
        return Yb
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Sb.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(bb) {
        this._volumeMultiplier.setMultiplierType("globalVolume", bb), this._howl.volume(bb)
      }
      _setPannerAttr(bb) {
        let {
          id: Lb,
          coneInnerAngle: Qb = 360,
          coneOuterAngle: Yb = 360,
          coneOuterGain: Vb = 0,
          distanceModel: Hb = "inverse",
          maxDistance: Sb = 1e3,
          panningModel: rb = "HRTF",
          refDistance: fb = Xb.h,
          rolloffFactor: mb = 1
        } = bb;
        const Ab = this.liveHowl();
        if (null === Ab) return;
        Ab.pannerAttr({
          coneOuterAngle: Yb
        }, Lb);
        const Fb = {
          coneInnerAngle: Qb,
          coneOuterAngle: Yb,
          coneOuterGain: Vb,
          distanceModel: Hb,
          maxDistance: Sb,
          panningModel: rb,
          refDistance: fb,
          rolloffFactor: mb
        };
        Ab.pannerAttr(Fb, Lb)
      }
    }
    const Jb = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new kb.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gb.i.subscribe("appManagerUpdated|soundVolume", (bb => {
          const Lb = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Qb of Lb) Qb.setGlobalVolume(bb)
        }))
      }
      play(bb, Lb) {
        var Qb;
        let Hb, Sb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Qb = (0, wb.i)()) || void 0 === Qb ? void 0 : Qb.i_,
          rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xb.d,
          fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xb.h,
          Ab = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gb;
        (0, wb.i)() ? Hb = !!Array.isArray(Sb) || (0, mb.e)(Sb) !== (null === (Gb = (0, wb.i)()) || void 0 === Gb ? void 0 : Gb.i_): Hb = !1;
        const Tb = (0, Yb.k)(bb),
          ib = this.loadSound(Hb ? this.spatialSounds : this.stereoSounds, bb);
        if (!Hb) {
          const bb = ib.play(Ab);
          return bb.setRelativeVolume(Lb), bb
        }
        const ab = (0, wb.i)(),
          lb = Array.isArray(Sb) ? Sb : ab.OE.KJ(Sb),
          Nb = ab.OE.KJ(ab.i_);
        if (!lb || Fb().sqrDist(lb, Nb) > rb * rb) return Pb;
        let xb;
        if (!Ab) {
          if (!this.spatialVoices.admit({
              group: zb.has(Tb) ? null : (0, kb.g)(bb),
              loudness: (0, kb.e)(Lb, Fb().CS(lb, Nb), fb),
              startMs: performance.now(),
              getDurationMs: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.getDurationMs()) && void 0 !== bb ? bb : 0
              },
              isAlive: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.isAlive()) && void 0 !== bb && bb
              },
              canStop: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.stopsAtOnce()) && void 0 !== bb && bb
              },
              stop: () => {
                var bb;
                null === (bb = xb) || void 0 === bb || bb.stop()
              }
            })) return Pb
        }
        return xb = ib.play(Ab), xb.setRelativeVolume(Lb), xb.setPannerAttr({
          refDistance: fb
        }), xb.setPosition([lb[0], lb[1] + Vb.f.Xi * Vb.f.playerEyeToHeightRatio, lb[2]]), !Ab && (0, sb.h)() && (0, sb.d)(Tb, bb, lb[0] - Nb[0], lb[2] - Nb[2]), xb
      }
      preload(bb) {
        const Lb = (0, Yb.n)(bb) ? [bb] : (0, Yb.z)(bb);
        if (0 === Lb.length) throw new Error(`Invalid sound name ${bb} (no sound has it or starts with it)`);
        for (const Qb of Lb) this.loadSound(this.stereoSounds, Qb)
      }
      preloadAtIdle(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lb.b;
        const Qb = bb.filter((bb => !this.idlePreloads.has(bb)));
        for (const Vb of Qb) this.idlePreloads.add(Vb);
        const Yb = this.idlePreloadGeneration;
        (0, ab.d)(Qb, {
          ...Lb,
          Hb: () => Yb !== this.idlePreloadGeneration,
          fetchFile: bb => {
            this.idlePreloads.delete(bb);
            try {
              return this.preload(bb), Promise.resolve()
            } catch (Lb) {
              return Promise.reject(Lb)
            }
          }
        })
      }
      loadSound(bb, Lb) {
        const Qb = bb[Lb];
        if (Qb) return Qb;
        const Vb = this.makeSound(bb, Lb);
        for (const Sb of null !== (Hb = (0, Yb.r)(Lb)) && void 0 !== Hb ? Hb : []) {
          var Hb;
          bb[Sb] || this.makeSound(bb, Sb)
        }
        return Vb
      }
      makeSound(bb, Lb) {
        (0, lb.e)(Lb);
        const Qb = new gb(Lb);
        return Qb.setGlobalVolume(Tb.c.get("soundVolume")), bb[Lb] = Qb, Qb
      }
      freeSoundsAfterGame() {
        (0, Nb.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const bb of [this.stereoSounds, this.spatialSounds])
          for (const [Lb, Qb] of Object.entries(bb)) !ib.e.has((0, Yb.k)(Lb)) && Qb.loaded() && (Qb.unloadOnceIdle(), delete bb[Lb])
      }
    }
  },
  40343: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(134);
    const Vb = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function Hb(bb) {
      return (0, Yb.b)(Vb, bb)
    }
  },
  39284: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Tb,
      D: () => kb,
      E: () => ib,
      I: () => lb,
      e: () => Vb,
      i: () => Xb,
      j: () => Sb,
      m: () => Gb,
      n: () => ab,
      p: () => wb,
      s: () => Nb,
      w: () => Hb,
      x: () => Ab,
      y: () => Fb
    });
    var Yb = Qb(2364);
    const Vb = [{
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

    function Hb(bb) {
      return (0, Yb.s)(bb.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Sb(bb, Lb) {
      const {
        numLines: Qb,
        charsPerLine: Yb
      } = Vb[Lb];
      return sb(bb, Qb, Yb, !1)
    }
    const rb = 7 / 8,
      fb = .25,
      mb = 8;

    function Ab(bb, Lb) {
      return {
        width: Math.min(bb, mb) - 2 * fb,
        height: Math.min(Lb, mb) - 2 * fb
      }
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Ab(bb, Lb),
        {
          numLines: Hb,
          charsPerLine: Sb
        } = Vb[Qb];
      return {
        numLines: Math.max(1, Math.floor(Hb / rb * Yb.height)),
        charsPerLine: Math.max(1, Math.floor(Sb * Yb.width))
      }
    }

    function wb(bb, Lb, Qb, Yb) {
      const {
        numLines: Vb,
        charsPerLine: Hb
      } = Fb(Qb, Yb, Lb);
      return sb(bb, Vb, Hb, !1)
    }
    const Xb = 32e3;

    function Gb(bb) {
      return bb.slice(0, Xb)
    }
    const Tb = 512e3,
      kb = 64,
      ib = Tb;

    function ab(bb, Lb) {
      const Qb = Math.max(0, ib - Lb),
        Yb = Math.min(Tb, Qb);
      return bb.slice(0, Yb)
    }
    const lb = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      aA: {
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

    function Nb(bb, Lb) {
      const {
        numLines: Qb,
        charsPerLine: Yb
      } = lb[Lb];
      return sb(bb, Qb, Yb, !1)
    }

    function sb(bb, Lb, Qb, Yb, Vb) {
      (Vb || Yb) && (bb = bb.slice(0, null !== Vb && void 0 !== Vb ? Vb : Lb * Qb));
      const Hb = bb.split("\n");
      if (Hb.length > Lb && Hb.splice(Lb, Hb.length - Lb), !Yb)
        for (let Sb = 0; Sb < Hb.length; Sb++) {
          const bb = Hb[Sb];
          bb.length > Qb && (Hb[Sb] = bb.substring(0, Qb), Hb.length < Lb && Hb.splice(Sb + 1, 0, bb.substring(Qb)))
        }
      return Hb.join("\n")
    }
  },
  40338: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
      return bb.name === Lb.name && ((null === (Qb = bb.attributes) || void 0 === Qb || null === (Yb = Qb.customAttributes) || void 0 === Yb ? void 0 : Yb.stackKey) === (null === (Vb = Lb.attributes) || void 0 === Vb || null === (Hb = Vb.customAttributes) || void 0 === Hb ? void 0 : Hb.stackKey) && (!0 !== (null === (Sb = bb.attributes) || void 0 === Sb || null === (rb = Sb.customAttributes) || void 0 === rb ? void 0 : rb.unstackable) && !0 !== (null === (fb = Lb.attributes) || void 0 === fb || null === (mb = fb.customAttributes) || void 0 === mb ? void 0 : mb.unstackable)))
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  11602: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(11533);
    const Vb = "Air",
      Hb = Object.freeze(new Yb.d(Vb, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40465: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.includes("Leaf Bed")
    }

    function Vb(bb) {
      return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
    }

    function Hb(bb) {
      return bb.includes(" Strongbed")
    }

    function Sb(bb) {
      return Yb(bb) || Vb(bb) || Hb(bb)
    }
    Qb.d(Lb, {
      c: () => Sb,
      e: () => Yb,
      i: () => Hb,
      l: () => Vb
    })
  },
  40458: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(40465),
      Vb = Qb(11506);
    const Hb = [],
      Sb = [],
      rb = [],
      fb = [];
    for (const Ab of Object.keys(Vb.l))(0, Yb.e)(Ab) ? Hb.push(Ab) : (0, Yb.l)(Ab) && Sb.push(Ab), (0, Yb.i)(Ab) && rb.push(Ab), (Ab.includes(" Bed Head") || Ab.includes(" Strongbed Head")) && fb.push(Ab);
    const mb = {
      leafBeds: Hb,
      woolBeds: Sb,
      strongBeds: rb,
      beds: [...Hb, ...Sb, ...rb],
      bedHeads: fb,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8465: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      e: () => Vb,
      g: () => fb,
      h: () => Hb,
      l: () => mb,
      p: () => Yb,
      r: () => rb
    });
    let Yb = function(bb) {
        return bb[bb.DEFAULT = 0] = "DEFAULT", bb[bb.BOAT = 1] = "BOAT", bb[bb.GLIDER = 2] = "GLIDER", bb[bb.BALLOON = 3] = "BALLOON", bb[bb.SLEEPING = 4] = "SLEEPING", bb[bb.RIDING_MOB = 5] = "RIDING_MOB", bb[bb.CAR = 6] = "CAR", bb[bb.HOVERCRAFT = 7] = "HOVERCRAFT", bb
      }({}),
      Vb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.OBSIDIAN = 1] = "OBSIDIAN", bb[bb.SPEED = 2] = "SPEED", bb
      }({}),
      Hb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.IRON = 1] = "IRON", bb[bb.GOLD = 2] = "GOLD", bb[bb.DIAMOND = 3] = "DIAMOND", bb
      }({}),
      Sb = function(bb) {
        return bb[bb.YELLOW = 0] = "YELLOW", bb[bb.WHITE = 1] = "WHITE", bb[bb.RED = 2] = "RED", bb[bb.PURPLE = 3] = "PURPLE", bb[bb.PINK = 4] = "PINK", bb[bb.ORANGE = 5] = "ORANGE", bb[bb.MAGENTA = 6] = "MAGENTA", bb[bb.LIME = 7] = "LIME", bb[bb.LIGHT_GRAY = 8] = "LIGHT_GRAY", bb[bb.LIGHT_BLUE = 9] = "LIGHT_BLUE", bb[bb.GREEN = 10] = "GREEN", bb[bb.GRAY = 11] = "GRAY", bb[bb.CYAN = 12] = "CYAN", bb[bb.BROWN = 13] = "BROWN", bb[bb.BLUE = 14] = "BLUE", bb[bb.BLACK = 15] = "BLACK", bb
      }({}),
      rb = function(bb) {
        return bb[bb.ROTATION_1 = 0] = "ROTATION_1", bb[bb.ROTATION_2 = 1] = "ROTATION_2", bb[bb.ROTATION_3 = 2] = "ROTATION_3", bb[bb.ROTATION_4 = 3] = "ROTATION_4", bb
      }({}),
      fb = function(bb) {
        return bb[bb.KART = 0] = "KART", bb[bb.OFF_ROADER = 1] = "OFF_ROADER", bb[bb.CAR = 2] = "CAR", bb[bb.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", bb[bb.ARMORED_CAR = 4] = "ARMORED_CAR", bb[bb.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", bb[bb.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", bb[bb.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", bb
      }({});
    Yb.DEFAULT, Yb.BOAT, Vb.SPEED, Yb.GLIDER, Hb.DIAMOND, Yb.BALLOON, Sb.BLACK, Yb.SLEEPING, rb.ROTATION_4, Yb.RIDING_MOB, Yb.CAR, fb.MOONSTONE_MINING_DRILL, Yb.HOVERCRAFT;
    let mb = function(bb) {
      return bb[bb.NORMAL = 0] = "NORMAL", bb[bb.GLIDING = 1] = "GLIDING", bb[bb.FLOATING = 2] = "FLOATING", bb
    }({})
  },
  36759: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);