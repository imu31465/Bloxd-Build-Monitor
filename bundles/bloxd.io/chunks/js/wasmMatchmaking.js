export const id = 84;
export const ids = [84, 198];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  40809: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      d: () => Dt
    });
    ht(37393);
    var Lt = ht(64),
      Rt = ht(1760),
      At = ht(2391),
      bt = ht(2444),
      Ut = ht(22),
      Gt = ht(3941),
      et = ht(40813),
      kt = ht(40822),
      mt = ht(37375),
      Tt = ht(37387),
      Ot = ht(37403),
      rt = ht(37401);
    var ft = ht(1504);
    const Kt = (0, Lt.memo)((function() {
      var tt;
      const {
        isTouchScreen: pt,
        clientEscMenuOptions: ht,
        scriptedCameraFacing: At,
        crosshairShownOverride: Kt,
        crosshairGameView: qt
      } = (0, Ut.l)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ot = (0, Gt.j)("gunshotOrigin"), It = (0, Lt.useRef)(null), Qt = (0, Lt.useRef)(!1), [Yt, Bt] = (0, Lt.useState)(it);
      (0, Rt.e)("cameraZoomSet", Bt), (0, Lt.useEffect)((() => {
        Bt(it())
      }), []);
      const Mt = (0, bt.i)("heldItemAim"),
        Ct = (0, Ot.i)(),
        jt = (0, Gt.j)("_spectatorHud"),
        Xt = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.watchingId) && void 0 !== tt ? tt : null,
        st = !0 === (null === jt || void 0 === jt ? void 0 : jt.close),
        dt = null === jt || void 0 === jt ? void 0 : jt.viewedCrosshair,
        Wt = null === jt || void 0 === jt ? void 0 : jt.holdsGun,
        ut = (0, Lt.useMemo)((() => function(tt, pt) {
          if (null === tt || void 0 === tt || null === tt.watchingId || !tt.close) return null;
          const ht = void 0 === tt.viewedCrosshair ? null : (0, rt.h)(tt.viewedCrosshair);
          return {
            settings: null !== ht && void 0 !== ht ? ht : pt,
            gun: !0 === tt.holdsGun
          }
        }({
          watchingId: Xt,
          close: st,
          viewedCrosshair: dt,
          holdsGun: Wt
        }, Ct)), [Xt, st, dt, Wt, Ct]),
        Pt = null === ut ? Mt.gun : ut.gun,
        gt = null === ut ? Ct : ut.settings,
        Ft = (0, Lt.useRef)(gt);
      Ft.current = gt;
      const nt = (0, Lt.useRef)(!0);
      nt.current = null === ut;
      const [vt, Zt] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => (0, kt.h)("crosshairAccuracy", Dt)), []), (0, Rt.e)("mouseState", (tt => {
        let {
          isDown: pt
        } = tt;
        const ht = pt && nt.current;
        Qt.current = ht, It.current && (It.current.style.transform = (0, Tt.g)(ht, Ft.current.growOnClick)), "shapes" === Ft.current.style && Zt(ht)
      }));
      const yt = (0, mt.f)(pt, ht.touchActionButtons),
        Nt = (0, et.c)(qt, Kt);
      if (null !== ut) {
        if (!1 === Nt) return null
      } else {
        if (!(null !== Nt && void 0 !== Nt ? Nt : (0, et.j)(Mt, Yt > 1, yt, ot))) return null;
        if ("movement" === At || "cursor" === At) return null
      }
      return (0, ft.jsxs)(ft.Fragment, {
        children: [Pt && (0, ft.jsx)(lt, {
          custom: gt.forGuns && "shapes" === gt.style ? gt : null,
          touch: pt,
          watched: null !== ut
        }), !Pt && (0, ft.jsx)(Tt.d, {
          settings: gt,
          touch: pt,
          pressRef: It,
          pressed: "shapes" === gt.style ? vt : Qt.current
        })]
      })
    }));

    function it() {
      return At.gameBridge.lookup("cameraZoom", null)
    }
    const qt = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      ot = {
        current: null
      },
      It = {
        current: null
      };
    let Qt = 0,
      Yt = 0,
      Bt = !1;

    function Dt(tt) {
      Yt = tt, qt[0].current || ot.current || It.current ? jt(Mt()) : Qt = tt
    }

    function Mt() {
      return Bt ? 0 : Yt
    }

    function Ct(tt) {
      return ((0, et.f)(tt) - (0, et.f)(0)) * window.innerHeight / 100
    }

    function jt(tt) {
      var pt;
      if (null === (pt = It.current) || void 0 === pt || pt.call(It, Ct(tt)), qt[0].current) {
        const pt = `${(0,et.f)(tt)}vh`;
        qt[0].current.style.transform = `translateX(calc(0px - ${pt}))`, qt[1].current.style.transform = `translateX(calc(0px + ${pt}))`, qt[2].current.style.transform = `translateY(calc(0px - ${pt}))`, qt[3].current.style.transform = `translateY(calc(0px + ${pt}))`
      }
      ot.current && (ot.current.style.filter = `blur(${Math.round(tt/10)}px)`)
    }

    function lt(tt) {
      let {
        custom: pt,
        touch: ht,
        watched: At
      } = tt;
      const bt = (0, Rt.i)("aimingOverlay", "none"),
        Ut = "1.2vh",
        Gt = "0.3vh";
      (0, Lt.useEffect)((() => {
        Qt && !Bt && jt(Qt)
      }), []);
      const et = (0, Lt.useRef)(null !== pt),
        kt = (0, Lt.useRef)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        var tt;
        (Bt = At, pt) ? null === (tt = It.current) || void 0 === tt || tt.call(It, Ct(Mt())): (et.current || At || kt.current) && jt(Mt());
        et.current = null !== pt, kt.current = At
      }), [pt, At]), (0, Lt.useLayoutEffect)((() => () => {
        Bt = !1
      }), []), (0, ft.jsxs)(ft.Fragment, {
        children: ["sniper" === bt && (0, ft.jsxs)("div", {
          ref: ot,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, ft.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, ft.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, ft.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, ft.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, ft.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === bt ? 0 : 1
          },
          children: [pt && (0, ft.jsx)(Tt.d, {
            settings: pt,
            touch: ht,
            spreadRef: It
          }), !pt && (0, ft.jsxs)(ft.Fragment, {
            children: [(0, ft.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ut,
                height: Gt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: qt[0]
            }), (0, ft.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ut,
                height: Gt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: qt[1]
            }), (0, ft.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Gt,
                height: Ut,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: qt[2]
            }), (0, ft.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Gt,
                height: Ut,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: qt[3]
            })]
          })]
        })]
      })
    }
  },
  37387: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      g: () => rt
    });
    ht(37393);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(37383);

    function Ut(tt, pt) {
      return Math.max(1, Math.round(tt * pt))
    }

    function Gt(tt, pt) {
      const ht = pt * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Lt = function(tt, pt) {
          if (tt.lines) return Ut(tt.lineThickness, pt) % 2;
          if (tt.dot) return Ut(tt.dotSize, pt) % 2;
          return et(tt, pt) % 2
        }(tt, pt),
        Rt = kt(tt.lineThickness * ht, Lt),
        At = Ut(tt.lineLength, ht),
        bt = Math.round(tt.gap * ht),
        Gt = tt.outline > 0 ? Ut(tt.outline, ht) : 0,
        Tt = [];
      if (tt.lines && (Tt.push({
          x: Rt + bt,
          y: 0,
          w: At,
          h: Rt,
          arm: "right"
        }), Tt.push({
          x: -bt - At,
          y: 0,
          w: At,
          h: Rt,
          arm: "left"
        }), Tt.push({
          x: 0,
          y: Rt + bt,
          w: Rt,
          h: At,
          arm: "down"
        }), tt.tStyle || Tt.push({
          x: 0,
          y: -bt - At,
          w: Rt,
          h: At,
          arm: "up"
        }), 0 === bt && Tt.push({
          x: 0,
          y: 0,
          w: Rt,
          h: Rt
        })), tt.dot) {
        const pt = kt(tt.dotSize * ht, Lt),
          At = tt.lines && 0 === bt && tt.dotSize > tt.lineThickness ? Math.max(pt, Rt + 2) : pt,
          Ut = (Rt - At) / 2;
        Tt.push({
          x: Ut,
          y: Ut,
          w: At,
          h: At
        })
      }
      const Ot = Tt.map((tt => ({
        ...tt,
        x: tt.x - Gt,
        y: tt.y - Gt,
        w: tt.w + 2 * Gt,
        h: tt.h + 2 * Gt
      })));
      let rt = null,
        ft = null;
      if (tt.circle) {
        const pt = Ut(tt.circleThickness, ht),
          At = function(tt, pt) {
            return tt + (tt % 2 === pt ? 0 : 1)
          }(et(tt, ht), Lt),
          bt = (Rt - At) / 2;
        rt = mt(bt, At, pt), Gt > 0 && (ft = mt(bt - Gt, At + 2 * Gt, pt + 2 * Gt))
      }
      return {
        cell: Rt,
        fills: Tt,
        outlines: Gt > 0 ? Ot : [],
        ring: rt,
        ringOutline: ft
      }
    }

    function et(tt, pt) {
      return Math.round(tt.circleRadius * pt * 2 + Ut(tt.circleThickness, pt))
    }

    function kt(tt, pt) {
      return Math.max(2 - pt, 2 * Math.round((tt - pt) / 2) + pt)
    }

    function mt(tt, pt, ht) {
      const Lt = 2 * ht >= pt - 1;
      return {
        x: tt,
        y: tt,
        size: pt,
        border: Math.min(ht, Math.floor(pt / 2)),
        filled: Lt
      }
    }
    var Tt = ht(1504);
    const Ot = 1.4;

    function rt(tt, pt) {
      return tt && pt ? `scale(${Ot})` : "scale(1)"
    }

    function ft(tt) {
      return "classic" === tt.settings.style ? (0, Tt.jsx)(qt, {
        ...tt
      }) : (0, Tt.jsx)(Mt, {
        ...tt
      })
    }
    const Kt = .125;

    function it(tt, pt) {
      const ht = {};
      if (tt.color !== bt.f.color && (ht.color = (0, bt.k)(tt.color)), tt.opacity !== bt.f.opacity && (ht.opacity = tt.opacity / 100), tt.outline !== bt.f.outline || tt.outlineColor !== bt.f.outlineColor) {
        const pt = tt.outline,
          Lt = (0, bt.k)(tt.outlineColor);
        ht.textShadow = pt > 0 ? `-${pt}px 0 ${Lt}, 0 ${pt}px ${Lt}, ${pt}px 0 ${Lt}, 0 -${pt}px ${Lt}` : "none"
      }
      if (tt.size !== bt.f.size) {
        const Lt = tt.size / 100;
        ht.fontSize = pt ? `calc(max(1.3rem, 18px) * ${Lt})` : `calc(1.3rem * ${Lt})`, ht.marginTop = `-${Kt}em`, ht.transformOrigin = `50% calc(50% + ${Kt}em)`
      }
      return ht
    }

    function qt(tt) {
      let {
        settings: pt,
        touch: ht,
        inPreview: Lt,
        inEditor: At,
        pressed: bt = !1,
        pressRef: Ut
      } = tt;
      return (0, Tt.jsx)("div", {
        className: Rt()("Crosshair", {
          Touch: ht,
          CrosshairInPreview: Lt,
          CrosshairInEditor: At || Lt
        }),
        ref: Ut,
        style: {
          transform: rt(bt, pt.growOnClick),
          ...it(pt, ht)
        },
        children: "+"
      })
    }

    function ot(tt, pt) {
      return tt / pt + "px"
    }

    function It(tt, pt, ht, Lt) {
      return {
        ...Bt(tt, pt, ht),
        width: ot(tt.w, ht),
        height: ot(tt.h, ht),
        background: Lt
      }
    }

    function Qt(tt, pt, ht) {
      return {
        left: ot(tt.x, pt),
        top: ot(tt.y, pt),
        width: ot(tt.size, pt),
        height: ot(tt.size, pt),
        borderWidth: ot(tt.border, pt),
        borderColor: ht,
        background: tt.filled ? ht : void 0
      }
    }
    const Yt = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Bt(tt, pt, ht) {
      const [Lt, Rt] = tt.arm ? Yt[tt.arm] : [0, 0], At = Math.round(pt * ht);
      return {
        left: ot(tt.x + Lt * At, ht),
        top: ot(tt.y + Rt * At, ht)
      }
    }

    function Dt(tt) {
      return tt.arm ? {
        "data-arm": tt.arm,
        "data-x": tt.x,
        "data-y": tt.y
      } : {}
    }

    function Mt(tt) {
      let {
        settings: pt,
        inPreview: ht,
        inEditor: Lt,
        pressed: Ut = !1,
        spread: et,
        spreadRef: kt
      } = tt;
      const mt = (0, At.useRef)(null),
        {
          box: rt,
          dpr: ft
        } = function(tt) {
          const [pt, ht] = (0, At.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, At.useLayoutEffect)((() => {
            const pt = tt.current;
            if (!pt) return;
            const Lt = () => {
              const tt = pt.getBoundingClientRect(),
                Lt = window.devicePixelRatio || 1;
              ht((pt => pt.dpr === Lt && pt.box.left === tt.left && pt.box.top === tt.top && pt.box.width === tt.width && pt.box.height === tt.height ? pt : {
                box: {
                  left: tt.left,
                  top: tt.top,
                  width: tt.width,
                  height: tt.height
                },
                dpr: Lt
              }))
            };
            Lt();
            const Rt = new ResizeObserver(Lt);
            return Rt.observe(pt), window.addEventListener("resize", Lt), window.addEventListener("scroll", Lt, !0), () => {
              Rt.disconnect(), window.removeEventListener("resize", Lt), window.removeEventListener("scroll", Lt, !0)
            }
          }), [tt]), pt
        }(mt),
        Kt = (0, At.useRef)(ft);
      Kt.current = ft;
      const it = Gt(pt, ft, Ut && pt.growOnClick ? Ot : 1),
        qt = function(tt, pt, ht) {
          const Lt = Math.round((tt.left + tt.width / 2) * ht - pt / 2),
            Rt = Math.round((tt.top + tt.height / 2) * ht - pt / 2);
          return {
            x: Lt / ht - tt.left,
            y: Rt / ht - tt.top
          }
        }(rt, it.cell, ft),
        ot = (0, bt.k)(pt.color),
        Yt = (0, bt.k)(pt.outlineColor),
        Mt = (0, At.useRef)(0);
      (0, At.useLayoutEffect)((() => {
        if (kt) return kt.current = tt => {
          var pt;
          Mt.current = tt, null === (pt = mt.current) || void 0 === pt || pt.querySelectorAll("[data-arm]").forEach((pt => {
            Object.assign(pt.style, Bt(function(tt) {
              return {
                x: Number(tt.dataset.x),
                y: Number(tt.dataset.y),
                arm: tt.dataset.arm
              }
            }(pt), tt, Kt.current))
          }))
        }, () => {
          kt.current = null
        }
      }), [kt]);
      const Ct = null !== et && void 0 !== et ? et : Mt.current;
      return (0, Tt.jsx)("div", {
        ref: mt,
        className: Rt()("CrosshairShapes", {
          CrosshairInPreview: ht,
          CrosshairInEditor: Lt || ht,
          CrosshairSpreads: void 0 !== kt
        }),
        children: (0, Tt.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qt.x,
            top: qt.y,
            opacity: pt.opacity / 100
          },
          children: (0, Tt.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [it.ringOutline && (0, Tt.jsx)("div", {
              className: "CrosshairRing",
              style: Qt(it.ringOutline, ft, Yt)
            }), it.outlines.map(((tt, pt) => (0, Tt.jsx)("div", {
              className: "CrosshairPart",
              ...Dt(tt),
              style: It(tt, Ct, ft, Yt)
            }, `o${pt}`))), it.ring && (0, Tt.jsx)("div", {
              className: "CrosshairRing",
              style: Qt(it.ring, ft, ot)
            }), it.fills.map(((tt, pt) => (0, Tt.jsx)("div", {
              className: "CrosshairPart",
              ...Dt(tt),
              style: It(tt, Ct, ft, ot)
            }, `f${pt}`)))]
          })
        })
      })
    }
  },
  37401: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      h: () => Kt,
      j: () => ft
    });
    var Lt = ht(37383);
    const Rt = "XH1-",
      At = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bt = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ut = ["color", "outlineColor"],
      Gt = 1 + 3 * Ut.length + bt.length + 1,
      et = Math.ceil(8 * Gt / Math.log2(62)),
      kt = Rt.length + et;

    function mt(tt) {
      let pt = 90;
      for (const ht of tt) pt = 31 * pt + ht & 255;
      return pt
    }
    const Tt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ot = BigInt(Tt.length);

    function rt(tt, pt) {
      let ht = 0n;
      for (const Rt of tt) {
        const tt = Tt.indexOf(Rt);
        if (tt < 0) return null;
        ht = ht * Ot + BigInt(tt)
      }
      if (ht >> BigInt(8 * pt) !== 0n) return null;
      const Lt = [];
      for (let Rt = 0; Rt < pt; Rt++) Lt.unshift(Number(0xffn & ht)), ht >>= 8n;
      return Lt
    }

    function ft(tt) {
      let pt = "shapes" === tt.style ? 1 : 0;
      At.forEach(((ht, Lt) => {
        tt[ht] && (pt |= 1 << Lt + 1)
      }));
      const ht = [pt];
      for (const Rt of Ut) {
        const pt = (0, Lt.j)(Rt, tt[Rt]);
        ht.push(pt >> 16 & 255, pt >> 8 & 255, 255 & pt)
      }
      for (const Rt of bt) {
        const {
          min: pt,
          step: At
        } = Lt.e[Rt];
        ht.push(Math.round(((0, Lt.j)(Rt, tt[Rt]) - pt) / At))
      }
      return ht.push(mt(ht)), Rt + function(tt, pt) {
        let ht = 0n;
        for (const Rt of tt) ht = ht << 8n | BigInt(Rt);
        let Lt = "";
        for (let Rt = 0; Rt < pt; Rt++) Lt = Tt[Number(ht % Ot)] + Lt, ht /= Ot;
        return Lt
      }(ht, et)
    }

    function Kt(tt) {
      for (const pt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${et}})`, "gi"))) {
        const tt = it(rt(pt[1], Gt));
        if (tt) return tt
      }
      return null
    }

    function it(tt) {
      if (!tt || tt.length !== Gt || mt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
      const pt = tt[0],
        ht = {
          ...Lt.f,
          style: 1 & pt ? "shapes" : "classic"
        };
      At.forEach(((tt, Lt) => {
        ht[tt] = 0 !== (pt & 1 << Lt + 1)
      }));
      let Rt = 1;
      for (const Lt of Ut) ht[Lt] = tt[Rt] << 16 | tt[Rt + 1] << 8 | tt[Rt + 2], Rt += 3;
      for (const At of bt) {
        const {
          min: pt,
          step: bt
        } = Lt.e[At];
        ht[At] = (0, Lt.j)(At, pt + tt[Rt] * bt), Rt++
      }
      return ht
    }
  },
  37383: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => Rt,
      j: () => At,
      k: () => et,
      o: () => Gt,
      p: () => kt,
      s: () => Ut,
      u: () => bt
    });
    const Lt = {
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
      Rt = Object.freeze({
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

    function At(tt, pt) {
      var ht;
      const {
        min: At,
        max: bt,
        step: Ut
      } = Lt[tt];
      if (!Number.isFinite(pt)) return Rt[tt];
      const Gt = (null !== (ht = String(Ut).split(".")[1]) && void 0 !== ht ? ht : "").length,
        et = Number((Math.round(pt / Ut) * Ut).toFixed(Gt));
      return Math.min(bt, Math.max(At, et))
    }

    function bt(tt, pt, ht) {
      const Lt = "number" === typeof ht ? At(pt, ht) : ht;
      return {
        ...tt,
        [pt]: Lt
      }
    }

    function Ut(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Rt).every((Lt => ht.includes(Lt) || tt[Lt] === pt[Lt]))
    }

    function Gt(tt) {
      return Ut(tt, Rt)
    }

    function et(tt) {
      return `#${tt.toString(16).padStart(6,"0")}`
    }

    function kt(tt) {
      const pt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
      return pt ? parseInt(pt[1], 16) : null
    }
  },
  37403: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      e: () => mt,
      h: () => Tt,
      i: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(39),
      At = ht(37401),
      bt = ht(37383);
    const Ut = "crosshairCode";
    let Gt = null;
    const et = new Set;

    function kt() {
      if (null === Gt) {
        var tt;
        const pt = Rt.g.getItem(Ut);
        Gt = null !== (tt = "string" === typeof pt ? (0, At.h)(pt) : null) && void 0 !== tt ? tt : bt.f
      }
      return Gt
    }

    function mt(tt) {
      Gt = tt, (0, bt.o)(tt) ? Rt.g.removeItem(Ut) : Rt.g.setItem(Ut, (0, At.j)(tt));
      for (const pt of et) pt()
    }

    function Tt(tt) {
      return et.add(tt), () => {
        et.delete(tt)
      }
    }

    function Ot() {
      const [tt, pt] = (0, Lt.useState)(kt);
      return (0, Lt.useEffect)((() => {
        const tt = () => {
          pt(kt())
        };
        return tt(), Tt(tt)
      }), []), tt
    }
  },
  11632: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(856),
      Rt = ht(2054);
    class At {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, pt)
      }
      markAnswer(tt, pt) {
        this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", pt.at);
        const ht = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === pt.askedAt || this.asks.has(ht) || this.asks.set(ht, {
          sentAtMs: pt.askedAt,
          readAtMs: pt.at
        })
      }
      arrivals() {
        return Lt.L.flatMap((tt => {
          const pt = this.asks.get(tt),
            ht = void 0 === pt ? void 0 : (0, Rt.d)(pt.sentAtMs, pt.readAtMs);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
      marked() {
        return Lt.L.flatMap((tt => {
          var pt;
          const ht = null !== (pt = this.marks.get(tt)) && void 0 !== pt ? pt : bt.marks.get(tt);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
    }
    const bt = new At;

    function Ut(tt) {
      bt.mark(tt)
    }
  },
  40813: (tt, pt, ht) => {
    function Lt(tt, pt, ht, Lt) {
      return !(ht && !tt.aimable) && (!pt || tt.gun && "head" !== Lt)
    }

    function Rt(tt) {
      return Math.max(.1 * tt, 1)
    }

    function At(tt, pt) {
      return !tt && pt
    }
    ht.d(pt, {
      c: () => At,
      f: () => Rt,
      j: () => Lt
    })
  },
  40822: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      h: () => bt
    });
    let Lt = null;
    const Rt = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      At = {
        crosshairAccuracy: tt => {
          const pt = Rt.crosshairAccuracy.at(-1);
          pt ? pt.hook(tt) : Lt = tt
        },
        turnDamageIndicators: tt => {
          var pt;
          null === (pt = Rt.turnDamageIndicators.at(-1)) || void 0 === pt || pt.hook(tt)
        },
        turnSoundCues: tt => {
          var pt;
          null === (pt = Rt.turnSoundCues.at(-1)) || void 0 === pt || pt.hook(tt)
        }
      };

    function bt(tt, pt) {
      const ht = {
          hook: pt
        },
        bt = Rt[tt];
      if (bt.push(ht), "crosshairAccuracy" === tt && null !== Lt) {
        const tt = Lt;
        Lt = null, At.crosshairAccuracy(tt)
      }
      return () => {
        const tt = bt.indexOf(ht); - 1 !== tt && bt.splice(tt, 1)
      }
    }

    function Ut() {
      return At
    }
  },
  37375: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Rt
    });
    var Lt = ht(22);

    function Rt(tt, pt) {
      return tt && !pt
    }

    function At() {
      return Rt(Lt.b.get("isTouchScreen"), Lt.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  40324: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => et,
      g: () => bt,
      i: () => Ut
    });
    var Lt = ht(723),
      Rt = ht(3028);

    function At(tt) {
      return tt === (0, Rt.d)().fS ? (0, Rt.d)().LJ : tt
    }

    function bt(tt, pt) {
      const ht = At(pt);
      return String(ht) === String(tt.LJ) ? tt.LJ : ht
    }

    function Ut(tt) {
      return !(0, Lt.I)(tt) && At(tt) === (0, Rt.d)().LJ
    }
    const Gt = "gravity";

    function et() {
      return (0, Rt.d)().physics[Gt][1]
    }
  },
  40482: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      InGameUi: () => Ct.e,
      LobbyLeaderboard: () => dt.b,
      loadCharacterCustomisationUI: () => Wt,
      loadCharacterPreview: () => ut,
      loadGameAheadOfCode: () => st,
      matchmakeAndPlay: () => nt,
      matchmakeForAhead: () => Gt.d,
      setUpGame: () => Pt
    });
    var Lt = ht(1452),
      Rt = ht(707),
      At = ht(22),
      bt = ht(40489),
      Ut = ht(40498),
      Gt = ht(40500),
      et = ht(2419),
      kt = ht(40526);

    function mt() {
      return !1 !== et.d.get("canCustomiseChar")
    }
    let Tt = !1;
    var Ot = ht(1613),
      rt = ht(6670),
      ft = ht(1460),
      Kt = ht(886),
      it = ht(5959),
      qt = ht(6668),
      ot = ht(40496),
      It = ht(11629);

    function Qt() {
      return {
        joinStarted: qt.e,
        language: ft.f.get().getCurrentLanguageCode()
      }
    }

    function Yt() {
      return new Promise((tt => {
        (0, rt.y)(tt)
      }))
    }

    function Bt() {
      (0, qt.e)() || (0, It.loadWasmPlayAhead)().catch((tt => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", tt)
      }))
    }
    var Dt = ht(5821),
      Mt = ht(1233);
    var Ct = ht(40539),
      jt = ht(957),
      lt = ht(1565);
    let Xt = null;

    function st(tt, pt) {
      (Xt ??= (0, lt.h)(jt.l).then((tt => !0 === tt), (() => !1)), Xt).then((async ht => {
        if (!ht || !pt()) return;
        const Lt = await (0, It.loadWasmPlay)();
        pt() && Lt.loadGameAheadOfCode(tt, pt)
      })).catch((() => {}))
    }
    var dt = ht(41133);

    function Wt() {
      return ht.e(263).then((() => ht(57266)))
    }

    function ut() {
      return ht.e(658).then((() => ht(57269)))
    }
    async function Pt() {
      return await async function() {
        if ((0, rt.g)()) {
          if ((0, ot.f)()) try {
            await (0, rt.u)("wasm loads ahead");
            const tt = await (0, It.importClientLoad)();
            await Promise.race([tt.startLoadAheadOfJoin(Qt()), Yt()]), await (0, rt.u)("wasm previews");
            const {
              pagePreviews: pt
            } = await Promise.all([ht.e(180), ht.e(101), ht.e(251), ht.e(280), ht.e(105), ht.e(104), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(55), ht.e(313), ht.e(81)]).then((() => ht(57283)));
            pt().prefetch((0, rt.g)() ? rt.u : void 0)
          } catch (tt) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", tt)
          }
          await Yt()
        }
      }(), (0, It.loadWasmPreviews)()
    }
    Tt || (Tt = !0, document.addEventListener("keydown", (tt => {
      (0, kt.b)(tt, mt)
    }))), (0, ot.f)() && (0, it.g)((() => {
      (0, qt.e)() || (0, It.importClientLoad)().then((async tt => {
        if ((0, qt.e)()) return;
        const pt = tt.startLoadAheadOfJoin(Qt());
        (0, Kt.e)((() => {
          (0, qt.e)() || tt.probeWebgl2AheadOfJoin()
        })), await pt, (0, Kt.e)(Bt)
      }), (tt => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", tt)
      }))
    }));
    const gt = At.b.get("router");
    null === gt ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function tt(pt) {
      if ((0, Mt.i)(pt.state.location.pathname)) return void(0, It.loadWasmPlay)().catch((() => {}));
      const ht = pt.subscribe((Lt => {
        (0, Mt.i)(Lt.location.pathname) && (ht(), (0, Dt.g)().then((() => {
          tt(pt)
        })))
      }))
    }(gt), (0, Ut.d)(), (0, bt.d)();
    const Ft = (0, Gt.b)((async function(tt, pt) {
      let {
        place: ht,
        userContext: At,
        direct: bt,
        matchedAt: Ut,
        rematch: Gt
      } = tt;
      const et = bt ? 1 / 0 : Ut;
      let kt;
      try {
        kt = await (0, It.loadWasmPlay)()
      } catch (mt) {
        return console.error("The wasm client did not load:", mt), (0, Ot.n)({
          websocketUrl: null
        }), Lt.d.errorWithCode(String(mt), Rt.k.CONNECT_TO_GAME_SERVER, {
          error: mt,
          severity: pt.aborted ? "low" : "medium",
          pA: pt.aborted
        })
      }
      return kt.playWasmGame({
        userContext: At,
        place: ht,
        matchedAt: et,
        rematch: Gt
      }, pt)
    }));

    function nt() {
      return (0, It.loadWasmPlay)().catch((() => {})), Ft(...arguments)
    }
  },
  11629: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      importClientLoad: () => mt,
      loadWasmPlay: () => rt,
      loadWasmPlayAhead: () => ft,
      loadWasmPreviews: () => Kt
    });
    var Lt = ht(5543),
      Rt = ht(2908),
      At = ht(2695),
      bt = ht(6639),
      Ut = ht(4685),
      Gt = ht(6668),
      et = ht(11632);
    let kt = null;

    function mt() {
      return Promise.all([ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(281), ht.e(80)]).then((() => ht(45492)))
    }

    function Tt() {
      return Promise.all([ht.e(97), ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(194), ht.e(313), ht.e(119), ht.e(281), ht.e(264), ht.e(348), ht.e(85)]).then((() => ht(45527)))
    }

    function Ot() {
      Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).catch((() => {}))
    }

    function rt() {
      return bt.b.cancelDownloadForJoin(), (0, Ut.b)(), (0, Rt.g)(), (0, Gt.h)(), (0, At.j)(), Ot(), mt().then((tt => {
        let {
          startJoinLoad: pt
        } = tt;
        pt()
      }), (() => {})), kt ??= Tt().then((tt => ((0, et.f)("phase_chunk"), tt.startWasmPlay(), (0, et.f)("phase_start"), tt.followPageUiPack((tt => {
        Lt.b.showGamePack(tt)
      })), tt)), (tt => {
        throw kt = null, tt
      })), kt
    }

    function ft() {
      return Ot(), ht.e(140).then((() => ht(45709))).catch((() => {})), Tt().then((() => {
        (0, et.f)("phase_chunk")
      }))
    }

    function Kt() {
      return Tt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  40510: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      f: () => kt,
      j: () => Ot,
      m: () => mt
    });
    var Lt = ht(432),
      Rt = ht(1033),
      At = ht(1040),
      bt = ht(39);
    const Ut = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gt = "playSessionGameNameWithVariation",
      et = "wasMatchmakePlayer";

    function kt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      (0, At.l)(tt, Ut)
    }

    function mt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      return (0, At.e)(tt, Ut)
    }

    function Ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
      const ht = (0, At.e)(pt, Ut),
        kt = function(tt) {
          const pt = tt.getItem(Gt);
          return "string" !== typeof pt ? null : pt
        }(pt),
        mt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
        }(pt);
      let Tt;
      return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
          const Rt = (0, Lt.gc)(tt),
            At = (0, Lt.gc)(pt),
            bt = (0, Lt._b)(tt),
            Ut = (0, Lt._b)(pt);
          return !(Rt !== At || !ht) || Rt === At && bt === Ut
        }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
        }(pt), Tt
    }
  },
  40506: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Bt,
      e: () => Dt
    });
    var Lt = ht(741),
      Rt = ht(131),
      At = ht(991),
      bt = ht(732),
      Ut = ht(3636),
      Gt = ht(432),
      et = ht(743),
      kt = ht(1026),
      mt = ht(1056),
      Tt = ht(6429),
      Ot = ht(97),
      rt = ht(781),
      ft = ht(2169),
      Kt = ht(764),
      it = ht(40510),
      qt = ht(39),
      ot = ht(1036),
      It = ht(998),
      Qt = ht(39987),
      Yt = ht(1613);

    function Bt() {
      var tt, pt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (pt = navigator.language) && void 0 !== pt ? pt : "none"], "EN-gb"]
    }

    function Dt(tt, pt, ht, Dt, Mt) {
      const Ct = (0, Lt.j)(pt) ? (0, Lt.o)(pt) : null,
        jt = tt.isLoggedIn() && void 0 !== (0, Rt.b)(At.l, rt.siteUsed) ? (0, It.f)() : null,
        {
          review: lt
        } = (0, Yt.d)(),
        Xt = {
          cookies: (0, ft.getAllCookiesForGameNameWithVariation)(pt),
          isMobile: (0, Ot.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ct && Mt(Ct),
          generalCookies: {
            joinDiscord: !!qt.g.getItem("DiscordPressed"),
            newGo: Tt.e,
            ...tt.getMetricsCookies(),
            trafficCode: Dt,
            compliance: Ot.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ot.getBrowserName)(),
            version: (0, Ot.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ot.getPlatformType)(),
            deviceType: (0, Kt.d)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: ht,
          languages: Bt(),
          version: bt.b,
          siteUsed: rt.siteUsed,
          subsiteUsed: rt.subsiteUsed,
          playSessionId: (0, it.j)(pt),
          visitSessionId: (0, ot.getVisitSessionId)(),
          clientReason: kt.p.reason,
          budgetBasis: (0, Qt.j)(),
          utcOffsetMinutes: (0, Ut.e)(),
          ...null !== mt.j && {
            diagClaim: mt.j.claimId
          },
          ...null !== jt && {
            webGpuLoss: jt
          },
          ...null !== lt && {
            review: lt
          }
        };
      return null !== Ct && (0, Gt.Rc)(Ct) ? (Xt.lobbyName = (0, Lt.f)(Ct, (0, Lt.m)(pt), ht), {
        roomName: `classic_${et.f}`,
        joinOptions: Xt
      }) : {
        roomName: pt,
        joinOptions: Xt
      }
    }
  },
  40304: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ct
    });
    var Lt = ht(40308),
      Rt = ht(864),
      At = ht(7199),
      bt = ht(40312),
      Ut = ht(40321),
      Gt = ht(40366),
      et = ht(40324),
      kt = ht(441),
      mt = ht.n(kt),
      Tt = ht(3028),
      Ot = ht(40363),
      rt = ht(26),
      ft = ht(22),
      Kt = ht(40327),
      it = ht(40332),
      qt = ht(40334),
      ot = ht(40338),
      It = ht(40351),
      Qt = ht(40354),
      Yt = ht(40360);
    const Bt = new Set(["note"]);
    const Dt = {
      stop: () => Dt,
      fade: () => Dt,
      rate: () => Dt,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Dt,
      setPannerAttr: () => Dt,
      setPosition: () => Dt,
      setMuffle: () => Dt
    };
    class Mt {
      constructor(tt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Gt.i, this._howl = (0, Ut.countDecodesAs)(new At.Howl({
          src: [...(0, Lt.s)(tt).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = this._howl.play(bt.e);
        tt && this._howl.loop(!0, pt);
        let ht = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), pt);
        const Lt = {
          stop: () => {
            var tt;
            return null === (tt = this.liveHowl()) || void 0 === tt || tt.stop(pt), Lt
          },
          fade: (tt, ht, Rt) => {
            var At;
            return null === (At = this.liveHowl()) || void 0 === At || At.fade(tt, ht, Rt, pt), Lt
          },
          rate: tt => {
            var ht;
            return null === (ht = this.liveHowl()) || void 0 === ht || ht.rate(tt, pt), Lt
          },
          stopsAtOnce: () => this._howl.playing(pt) && !this._howl._playLock,
          isAlive: () => {
            const tt = this._howl._soundById(pt);
            return !this._loadFailed && !!tt && !tt._ended
          },
          getDurationMs: () => this._howl._soundById(pt) ? 1e3 * this._howl.duration(pt) / this._howl.rate(pt) : 0,
          getVolume: () => ht * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => ht,
          setRelativeVolume: tt => {
            var Rt;
            if (tt > 1) throw new Error("Volume should be <= 1");
            return ht = ft.b.get("soundOnFromAd") ? tt : 0, null === (Rt = this.liveHowl()) || void 0 === Rt || Rt.volume(Math.min(1, ht * this._volumeMultiplier.getTotalMultipliedVal()), pt), Lt
          },
          setPannerAttr: tt => {
            let {
              coneInnerAngle: ht,
              coneOuterAngle: Rt = 360,
              coneOuterGain: At,
              distanceModel: bt,
              maxDistance: Ut,
              panningModel: Gt,
              refDistance: et,
              rolloffFactor: kt
            } = tt;
            return this._setPannerAttr({
              id: pt,
              coneInnerAngle: ht,
              coneOuterAngle: Rt,
              coneOuterGain: At,
              distanceModel: bt,
              maxDistance: Ut,
              panningModel: Gt,
              refDistance: et,
              rolloffFactor: kt
            }), Lt
          },
          setPosition: tt => {
            var ht;
            return null === (ht = this.liveHowl()) || void 0 === ht || ht.pos(tt[2], tt[1], tt[0], pt), Lt
          },
          setMuffle: tt => {
            const ht = this.liveHowl();
            return ht && (0, Yt.e)(ht, pt, tt), Lt
          }
        };
        return Lt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bt.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
      _setPannerAttr(tt) {
        let {
          id: pt,
          coneInnerAngle: ht = 360,
          coneOuterAngle: Lt = 360,
          coneOuterGain: Rt = 0,
          distanceModel: At = "inverse",
          maxDistance: bt = 1e3,
          panningModel: Ut = "HRTF",
          refDistance: Gt = Ot.k,
          rolloffFactor: et = 1
        } = tt;
        const kt = this.liveHowl();
        if (null === kt) return;
        kt.pannerAttr({
          coneOuterAngle: Lt
        }, pt);
        const mt = {
          coneInnerAngle: ht,
          coneOuterAngle: Lt,
          coneOuterGain: Rt,
          distanceModel: At,
          maxDistance: bt,
          panningModel: Ut,
          refDistance: Gt,
          rolloffFactor: et
        };
        kt.pannerAttr(mt, pt)
      }
    }
    const Ct = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Kt.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rt.m.subscribe("appManagerUpdated|soundVolume", (tt => {
          const pt = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const ht of pt) ht.setGlobalVolume(tt)
        }))
      }
      play(tt, pt) {
        var ht;
        let At, bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ht = (0, Tt.d)()) || void 0 === ht ? void 0 : ht.LJ,
          Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ot.i,
          Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ot.k,
          kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var rt;
        (0, Tt.d)() ? At = !!Array.isArray(bt) || (0, et.b)(bt) !== (null === (rt = (0, Tt.d)()) || void 0 === rt ? void 0 : rt.LJ): At = !1;
        const ft = (0, Lt.i)(tt),
          it = this.loadSound(At ? this.spatialSounds : this.stereoSounds, tt);
        if (!At) {
          const tt = it.play(kt);
          return tt.setRelativeVolume(pt), tt
        }
        const qt = (0, Tt.d)(),
          ot = Array.isArray(bt) ? bt : qt.fC.EY(bt),
          It = qt.fC.EY(qt.LJ);
        if (!ot || mt().sqrDist(ot, It) > Ut * Ut) return Dt;
        let Yt;
        if (!kt) {
          if (!this.spatialVoices.admit({
              group: Bt.has(ft) ? null : (0, Kt.d)(tt),
              loudness: (0, Kt.c)(pt, mt().ub(ot, It), Gt),
              startMs: performance.now(),
              getDurationMs: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.getDurationMs()) && void 0 !== tt ? tt : 0
              },
              isAlive: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.isAlive()) && void 0 !== tt && tt
              },
              canStop: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.stopsAtOnce()) && void 0 !== tt && tt
              },
              stop: () => {
                var tt;
                null === (tt = Yt) || void 0 === tt || tt.stop()
              }
            })) return Dt
        }
        return Yt = it.play(kt), Yt.setRelativeVolume(pt), Yt.setPannerAttr({
          refDistance: Gt
        }), Yt.setPosition([ot[0], ot[1] + Rt.e.Di * Rt.e.playerEyeToHeightRatio, ot[2]]), !kt && (0, Qt.i)() && (0, Qt.f)(ft, tt, ot[0] - It[0], ot[2] - It[2]), Yt
      }
      preload(tt) {
        const pt = (0, Lt.o)(tt) ? [tt] : (0, Lt.u)(tt);
        if (0 === pt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const ht of pt) this.loadSound(this.stereoSounds, ht)
      }
      preloadAtIdle(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot.e;
        const ht = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const Rt of ht) this.idlePreloads.add(Rt);
        const Lt = this.idlePreloadGeneration;
        (0, qt.e)(ht, {
          ...pt,
          pA: () => Lt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (pt) {
              return Promise.reject(pt)
            }
          }
        })
      }
      loadSound(tt, pt) {
        const ht = tt[pt];
        if (ht) return ht;
        const Rt = this.makeSound(tt, pt);
        for (const bt of null !== (At = (0, Lt.p)(pt)) && void 0 !== At ? At : []) {
          var At;
          tt[bt] || this.makeSound(tt, bt)
        }
        return Rt
      }
      makeSound(tt, pt) {
        (0, ot.f)(pt);
        const ht = new Mt(pt);
        return ht.setGlobalVolume(ft.b.get("soundVolume")), tt[pt] = ht, ht
      }
      freeSoundsAfterGame() {
        (0, It.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const tt of [this.stereoSounds, this.spatialSounds])
          for (const [pt, ht] of Object.entries(tt)) !it.b.has((0, Lt.i)(pt)) && ht.loaded() && (ht.unloadOnceIdle(), delete tt[pt])
      }
    }
  },
  40945: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(131);
    const Rt = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function At(tt) {
      return (0, Lt.b)(Rt, tt)
    }
  },
  39899: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => ft,
      B: () => Kt,
      C: () => it,
      G: () => ot,
      b: () => Rt,
      e: () => Ot,
      f: () => bt,
      i: () => rt,
      m: () => qt,
      q: () => Tt,
      s: () => It,
      u: () => At,
      v: () => kt,
      x: () => mt
    });
    var Lt = ht(2345);
    const Rt = [{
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

    function At(tt) {
      return (0, Lt.o)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bt(tt, pt) {
      const {
        numLines: ht,
        charsPerLine: Lt
      } = Rt[pt];
      return Qt(tt, ht, Lt, !1)
    }
    const Ut = 7 / 8,
      Gt = .25,
      et = 8;

    function kt(tt, pt) {
      return {
        width: Math.min(tt, et) - 2 * Gt,
        height: Math.min(pt, et) - 2 * Gt
      }
    }

    function mt(tt, pt, ht) {
      const Lt = kt(tt, pt),
        {
          numLines: At,
          charsPerLine: bt
        } = Rt[ht];
      return {
        numLines: Math.max(1, Math.floor(At / Ut * Lt.height)),
        charsPerLine: Math.max(1, Math.floor(bt * Lt.width))
      }
    }

    function Tt(tt, pt, ht, Lt) {
      const {
        numLines: Rt,
        charsPerLine: At
      } = mt(ht, Lt, pt);
      return Qt(tt, Rt, At, !1)
    }
    const Ot = 32e3;

    function rt(tt) {
      return tt.slice(0, Ot)
    }
    const ft = 512e3,
      Kt = 64,
      it = ft;

    function qt(tt, pt) {
      const ht = Math.max(0, it - pt),
        Lt = Math.min(ft, ht);
      return tt.slice(0, Lt)
    }
    const ot = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Qb: {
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

    function It(tt, pt) {
      const {
        numLines: ht,
        charsPerLine: Lt
      } = ot[pt];
      return Qt(tt, ht, Lt, !1)
    }

    function Qt(tt, pt, ht, Lt, Rt) {
      (Rt || Lt) && (tt = tt.slice(0, null !== Rt && void 0 !== Rt ? Rt : pt * ht));
      const At = tt.split("\n");
      if (At.length > pt && At.splice(pt, At.length - pt), !Lt)
        for (let bt = 0; bt < At.length; bt++) {
          const tt = At[bt];
          tt.length > ht && (At[bt] = tt.substring(0, ht), At.length < pt && At.splice(bt + 1, 0, tt.substring(ht)))
        }
      return At.join("\n")
    }
  },
  40942: (tt, pt, ht) => {
    function Lt(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut, Gt, et;
      return tt.name === pt.name && ((null === (ht = tt.attributes) || void 0 === ht || null === (Lt = ht.customAttributes) || void 0 === Lt ? void 0 : Lt.stackKey) === (null === (Rt = pt.attributes) || void 0 === Rt || null === (At = Rt.customAttributes) || void 0 === At ? void 0 : At.stackKey) && (!0 !== (null === (bt = tt.attributes) || void 0 === bt || null === (Ut = bt.customAttributes) || void 0 === Ut ? void 0 : Ut.unstackable) && !0 !== (null === (Gt = pt.attributes) || void 0 === Gt || null === (et = Gt.customAttributes) || void 0 === et ? void 0 : et.unstackable)))
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  12051: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    var Lt = ht(11984);
    const Rt = "Air",
      At = Object.freeze(new Lt.f(Rt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41070: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.includes("Leaf Bed")
    }

    function Rt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !Lt(tt)
    }

    function At(tt) {
      return tt.includes(" Strongbed")
    }

    function bt(tt) {
      return Lt(tt) || Rt(tt) || At(tt)
    }
    ht.d(pt, {
      d: () => bt,
      h: () => Lt,
      i: () => At,
      j: () => Rt
    })
  },
  41068: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(41070),
      Rt = ht(11932);
    const At = [],
      bt = [],
      Ut = [],
      Gt = [];
    for (const kt of Object.keys(Rt.l))(0, Lt.h)(kt) ? At.push(kt) : (0, Lt.j)(kt) && bt.push(kt), (0, Lt.i)(kt) && Ut.push(kt), (kt.includes(" Bed Head") || kt.includes(" Strongbed Head")) && Gt.push(kt);
    const et = {
      leafBeds: At,
      woolBeds: bt,
      strongBeds: Ut,
      beds: [...At, ...bt, ...Ut],
      bedHeads: Gt,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8831: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      e: () => Rt,
      g: () => Gt,
      h: () => At,
      l: () => et,
      o: () => Lt,
      r: () => Ut
    });
    let Lt = function(tt) {
        return tt[tt.DEFAULT = 0] = "DEFAULT", tt[tt.BOAT = 1] = "BOAT", tt[tt.GLIDER = 2] = "GLIDER", tt[tt.BALLOON = 3] = "BALLOON", tt[tt.SLEEPING = 4] = "SLEEPING", tt[tt.RIDING_MOB = 5] = "RIDING_MOB", tt[tt.CAR = 6] = "CAR", tt[tt.HOVERCRAFT = 7] = "HOVERCRAFT", tt
      }({}),
      Rt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.OBSIDIAN = 1] = "OBSIDIAN", tt[tt.SPEED = 2] = "SPEED", tt
      }({}),
      At = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.IRON = 1] = "IRON", tt[tt.GOLD = 2] = "GOLD", tt[tt.DIAMOND = 3] = "DIAMOND", tt
      }({}),
      bt = function(tt) {
        return tt[tt.YELLOW = 0] = "YELLOW", tt[tt.WHITE = 1] = "WHITE", tt[tt.RED = 2] = "RED", tt[tt.PURPLE = 3] = "PURPLE", tt[tt.PINK = 4] = "PINK", tt[tt.ORANGE = 5] = "ORANGE", tt[tt.MAGENTA = 6] = "MAGENTA", tt[tt.LIME = 7] = "LIME", tt[tt.LIGHT_GRAY = 8] = "LIGHT_GRAY", tt[tt.LIGHT_BLUE = 9] = "LIGHT_BLUE", tt[tt.GREEN = 10] = "GREEN", tt[tt.GRAY = 11] = "GRAY", tt[tt.CYAN = 12] = "CYAN", tt[tt.BROWN = 13] = "BROWN", tt[tt.BLUE = 14] = "BLUE", tt[tt.BLACK = 15] = "BLACK", tt
      }({}),
      Ut = function(tt) {
        return tt[tt.ROTATION_1 = 0] = "ROTATION_1", tt[tt.ROTATION_2 = 1] = "ROTATION_2", tt[tt.ROTATION_3 = 2] = "ROTATION_3", tt[tt.ROTATION_4 = 3] = "ROTATION_4", tt
      }({}),
      Gt = function(tt) {
        return tt[tt.KART = 0] = "KART", tt[tt.OFF_ROADER = 1] = "OFF_ROADER", tt[tt.CAR = 2] = "CAR", tt[tt.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", tt[tt.ARMORED_CAR = 4] = "ARMORED_CAR", tt[tt.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", tt[tt.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", tt[tt.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", tt
      }({});
    Lt.DEFAULT, Lt.BOAT, Rt.SPEED, Lt.GLIDER, At.DIAMOND, Lt.BALLOON, bt.BLACK, Lt.SLEEPING, Ut.ROTATION_4, Lt.RIDING_MOB, Lt.CAR, Gt.MOONSTONE_MINING_DRILL, Lt.HOVERCRAFT;
    let et = function(tt) {
      return tt[tt.NORMAL = 0] = "NORMAL", tt[tt.GLIDING = 1] = "GLIDING", tt[tt.FLOATING = 2] = "FLOATING", tt
    }({})
  },
  37393: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);