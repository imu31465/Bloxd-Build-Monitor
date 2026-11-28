export const id = 75;
export const ids = [75, 186];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  38147: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => nt,
      d: () => Bt
    });
    bt(35424);
    var dt = bt(44),
      qt = bt(1539),
      Kt = bt(2063),
      Wt = bt(2098),
      Dt = bt(16),
      Qt = bt(3364),
      Ct = bt(38155),
      Jt = bt(38159),
      Vt = bt(35406),
      pt = bt(35420),
      It = bt(35434),
      Tt = bt(1317);
    const nt = (0, dt.memo)((function() {
      var tt;
      const {
        isTouchScreen: jt,
        clientEscMenuOptions: bt,
        scriptedCameraFacing: Kt,
        crosshairShownOverride: nt,
        crosshairGameView: rt
      } = (0, Dt.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), it = (0, Qt.h)("gunshotOrigin"), Rt = (0, dt.useRef)(null), zt = (0, dt.useRef)(!1), [lt, Yt] = (0, dt.useState)(ot);
      (0, qt.g)("cameraZoomSet", Yt), (0, dt.useEffect)((() => {
        Yt(ot())
      }), []);
      const Nt = (0, Wt.g)("heldItemAim"),
        Ot = Nt.gun,
        St = (0, It.e)(),
        Mt = (0, dt.useRef)(St);
      Mt.current = St;
      const [Ht, ct] = (0, dt.useState)(!1);
      (0, dt.useEffect)((() => (0, Jt.e)("crosshairAccuracy", Bt)), []), (0, qt.g)("mouseState", (tt => {
        let {
          isDown: jt
        } = tt;
        zt.current = jt, Rt.current && (Rt.current.style.transform = (0, pt.h)(jt, Mt.current.growOnClick)), "shapes" === Mt.current.style && ct(jt)
      }));
      const st = (0, Vt.e)(jt, bt.touchActionButtons);
      return (null !== (tt = (0, Ct.b)(rt, nt)) && void 0 !== tt ? tt : (0, Ct.e)(Nt, lt > 1, st, it)) ? "movement" === Kt || "cursor" === Kt ? null : (0, Tt.jsxs)(Tt.Fragment, {
        children: [Ot && (0, Tt.jsx)(vt, {
          custom: St.forGuns && "shapes" === St.style ? St : null,
          touch: jt
        }), !Ot && (0, Tt.jsx)(pt.d, {
          settings: St,
          touch: jt,
          pressRef: Rt,
          pressed: "shapes" === St.style ? Ht : zt.current
        })]
      }) : null
    }));

    function ot() {
      return Kt.gameBridge.lookup("cameraZoom", null)
    }
    const rt = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      it = {
        current: null
      },
      Rt = {
        current: null
      };
    let zt = 0,
      lt = 0;

    function Bt(tt) {
      lt = tt, rt[0].current || it.current || Rt.current ? Nt(tt) : zt = tt
    }

    function Yt(tt) {
      return ((0, Ct.c)(tt) - (0, Ct.c)(0)) * window.innerHeight / 100
    }

    function Nt(tt) {
      var jt;
      if (null === (jt = Rt.current) || void 0 === jt || jt.call(Rt, Yt(tt)), rt[0].current) {
        const jt = `${(0,Ct.c)(tt)}vh`;
        rt[0].current.style.transform = `translateX(calc(0px - ${jt}))`, rt[1].current.style.transform = `translateX(calc(0px + ${jt}))`, rt[2].current.style.transform = `translateY(calc(0px - ${jt}))`, rt[3].current.style.transform = `translateY(calc(0px + ${jt}))`
      }
      it.current && (it.current.style.filter = `blur(${Math.round(tt/10)}px)`)
    }

    function vt(tt) {
      let {
        custom: jt,
        touch: bt
      } = tt;
      const Kt = (0, qt.j)("aimingOverlay", "none"),
        Wt = "1.2vh",
        Dt = "0.3vh";
      (0, dt.useEffect)((() => {
        zt && Nt(zt)
      }), []);
      const Qt = (0, dt.useRef)(null !== jt);
      return (0, dt.useLayoutEffect)((() => {
        var tt;
        jt ? null === (tt = Rt.current) || void 0 === tt || tt.call(Rt, Yt(lt)) : Qt.current && Nt(lt);
        Qt.current = null !== jt
      }), [jt]), (0, Tt.jsxs)(Tt.Fragment, {
        children: ["sniper" === Kt && (0, Tt.jsxs)("div", {
          ref: it,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Tt.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Tt.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Tt.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Tt.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Tt.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Kt ? 0 : 1
          },
          children: [jt && (0, Tt.jsx)(pt.d, {
            settings: jt,
            touch: bt,
            spreadRef: Rt
          }), !jt && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Wt,
                height: Dt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: rt[0]
            }), (0, Tt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Wt,
                height: Dt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: rt[1]
            }), (0, Tt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dt,
                height: Wt,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: rt[2]
            }), (0, Tt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dt,
                height: Wt,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: rt[3]
            })]
          })]
        })]
      })
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  35420: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => nt,
      h: () => Tt
    });
    bt(35424);
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(35412);

    function Dt(tt, jt) {
      return Math.max(1, Math.round(tt * jt))
    }

    function Qt(tt, jt) {
      const bt = jt * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        dt = function(tt, jt) {
          if (tt.lines) return Dt(tt.lineThickness, jt) % 2;
          if (tt.dot) return Dt(tt.dotSize, jt) % 2;
          return Ct(tt, jt) % 2
        }(tt, jt),
        qt = Jt(tt.lineThickness * bt, dt),
        Kt = Dt(tt.lineLength, bt),
        Wt = Math.round(tt.gap * bt),
        Qt = tt.outline > 0 ? Dt(tt.outline, bt) : 0,
        pt = [];
      if (tt.lines && (pt.push({
          x: qt + Wt,
          y: 0,
          w: Kt,
          h: qt,
          arm: "right"
        }), pt.push({
          x: -Wt - Kt,
          y: 0,
          w: Kt,
          h: qt,
          arm: "left"
        }), pt.push({
          x: 0,
          y: qt + Wt,
          w: qt,
          h: Kt,
          arm: "down"
        }), tt.tStyle || pt.push({
          x: 0,
          y: -Wt - Kt,
          w: qt,
          h: Kt,
          arm: "up"
        }), 0 === Wt && pt.push({
          x: 0,
          y: 0,
          w: qt,
          h: qt
        })), tt.dot) {
        const jt = Jt(tt.dotSize * bt, dt),
          Kt = tt.lines && 0 === Wt && tt.dotSize > tt.lineThickness ? Math.max(jt, qt + 2) : jt,
          Dt = (qt - Kt) / 2;
        pt.push({
          x: Dt,
          y: Dt,
          w: Kt,
          h: Kt
        })
      }
      const It = pt.map((tt => ({
        ...tt,
        x: tt.x - Qt,
        y: tt.y - Qt,
        w: tt.w + 2 * Qt,
        h: tt.h + 2 * Qt
      })));
      let Tt = null,
        nt = null;
      if (tt.circle) {
        const jt = Dt(tt.circleThickness, bt),
          Kt = function(tt, jt) {
            return tt + (tt % 2 === jt ? 0 : 1)
          }(Ct(tt, bt), dt),
          Wt = (qt - Kt) / 2;
        Tt = Vt(Wt, Kt, jt), Qt > 0 && (nt = Vt(Wt - Qt, Kt + 2 * Qt, jt + 2 * Qt))
      }
      return {
        cell: qt,
        fills: pt,
        outlines: Qt > 0 ? It : [],
        ring: Tt,
        ringOutline: nt
      }
    }

    function Ct(tt, jt) {
      return Math.round(tt.circleRadius * jt * 2 + Dt(tt.circleThickness, jt))
    }

    function Jt(tt, jt) {
      return Math.max(2 - jt, 2 * Math.round((tt - jt) / 2) + jt)
    }

    function Vt(tt, jt, bt) {
      const dt = 2 * bt >= jt - 1;
      return {
        x: tt,
        y: tt,
        size: jt,
        border: Math.min(bt, Math.floor(jt / 2)),
        filled: dt
      }
    }
    var pt = bt(1317);
    const It = 1.4;

    function Tt(tt, jt) {
      return tt && jt ? `scale(${It})` : "scale(1)"
    }

    function nt(tt) {
      return "classic" === tt.settings.style ? (0, pt.jsx)(it, {
        ...tt
      }) : (0, pt.jsx)(vt, {
        ...tt
      })
    }
    const ot = .125;

    function rt(tt, jt) {
      const bt = {};
      if (tt.color !== Wt.h.color && (bt.color = (0, Wt.o)(tt.color)), tt.opacity !== Wt.h.opacity && (bt.opacity = tt.opacity / 100), tt.outline !== Wt.h.outline || tt.outlineColor !== Wt.h.outlineColor) {
        const jt = tt.outline,
          dt = (0, Wt.o)(tt.outlineColor);
        bt.textShadow = jt > 0 ? `-${jt}px 0 ${dt}, 0 ${jt}px ${dt}, ${jt}px 0 ${dt}, 0 -${jt}px ${dt}` : "none"
      }
      if (tt.size !== Wt.h.size) {
        const dt = tt.size / 100;
        bt.fontSize = jt ? `calc(max(1.3rem, 18px) * ${dt})` : `calc(1.3rem * ${dt})`, bt.marginTop = `-${ot}em`, bt.transformOrigin = `50% calc(50% + ${ot}em)`
      }
      return bt
    }

    function it(tt) {
      let {
        settings: jt,
        touch: bt,
        inPreview: dt,
        inEditor: Kt,
        pressed: Wt = !1,
        pressRef: Dt
      } = tt;
      return (0, pt.jsx)("div", {
        className: qt()("Crosshair", {
          Touch: bt,
          CrosshairInPreview: dt,
          CrosshairInEditor: Kt || dt
        }),
        ref: Dt,
        style: {
          transform: Tt(Wt, jt.growOnClick),
          ...rt(jt, bt)
        },
        children: "+"
      })
    }

    function Rt(tt, jt) {
      return tt / jt + "px"
    }

    function zt(tt, jt, bt, dt) {
      return {
        ...Yt(tt, jt, bt),
        width: Rt(tt.w, bt),
        height: Rt(tt.h, bt),
        background: dt
      }
    }

    function lt(tt, jt, bt) {
      return {
        left: Rt(tt.x, jt),
        top: Rt(tt.y, jt),
        width: Rt(tt.size, jt),
        height: Rt(tt.size, jt),
        borderWidth: Rt(tt.border, jt),
        borderColor: bt,
        background: tt.filled ? bt : void 0
      }
    }
    const Bt = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Yt(tt, jt, bt) {
      const [dt, qt] = tt.arm ? Bt[tt.arm] : [0, 0], Kt = Math.round(jt * bt);
      return {
        left: Rt(tt.x + dt * Kt, bt),
        top: Rt(tt.y + qt * Kt, bt)
      }
    }

    function Nt(tt) {
      return tt.arm ? {
        "data-arm": tt.arm,
        "data-x": tt.x,
        "data-y": tt.y
      } : {}
    }

    function vt(tt) {
      let {
        settings: jt,
        inPreview: bt,
        inEditor: dt,
        pressed: Dt = !1,
        spread: Ct,
        spreadRef: Jt
      } = tt;
      const Vt = (0, Kt.useRef)(null),
        {
          box: Tt,
          dpr: nt
        } = function(tt) {
          const [jt, bt] = (0, Kt.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Kt.useLayoutEffect)((() => {
            const jt = tt.current;
            if (!jt) return;
            const dt = () => {
              const tt = jt.getBoundingClientRect(),
                dt = window.devicePixelRatio || 1;
              bt((jt => jt.dpr === dt && jt.box.left === tt.left && jt.box.top === tt.top && jt.box.width === tt.width && jt.box.height === tt.height ? jt : {
                box: {
                  left: tt.left,
                  top: tt.top,
                  width: tt.width,
                  height: tt.height
                },
                dpr: dt
              }))
            };
            dt();
            const qt = new ResizeObserver(dt);
            return qt.observe(jt), window.addEventListener("resize", dt), window.addEventListener("scroll", dt, !0), () => {
              qt.disconnect(), window.removeEventListener("resize", dt), window.removeEventListener("scroll", dt, !0)
            }
          }), [tt]), jt
        }(Vt),
        ot = (0, Kt.useRef)(nt);
      ot.current = nt;
      const rt = Qt(jt, nt, Dt && jt.growOnClick ? It : 1),
        it = function(tt, jt, bt) {
          const dt = Math.round((tt.left + tt.width / 2) * bt - jt / 2),
            qt = Math.round((tt.top + tt.height / 2) * bt - jt / 2);
          return {
            x: dt / bt - tt.left,
            y: qt / bt - tt.top
          }
        }(Tt, rt.cell, nt),
        Rt = (0, Wt.o)(jt.color),
        Bt = (0, Wt.o)(jt.outlineColor),
        vt = (0, Kt.useRef)(0);
      (0, Kt.useLayoutEffect)((() => {
        if (Jt) return Jt.current = tt => {
          var jt;
          vt.current = tt, null === (jt = Vt.current) || void 0 === jt || jt.querySelectorAll("[data-arm]").forEach((jt => {
            Object.assign(jt.style, Yt(function(tt) {
              return {
                x: Number(tt.dataset.x),
                y: Number(tt.dataset.y),
                arm: tt.dataset.arm
              }
            }(jt), tt, ot.current))
          }))
        }, () => {
          Jt.current = null
        }
      }), [Jt]);
      const Ot = null !== Ct && void 0 !== Ct ? Ct : vt.current;
      return (0, pt.jsx)("div", {
        ref: Vt,
        className: qt()("CrosshairShapes", {
          CrosshairInPreview: bt,
          CrosshairInEditor: dt || bt,
          CrosshairSpreads: void 0 !== Jt
        }),
        children: (0, pt.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: it.x,
            top: it.y,
            opacity: jt.opacity / 100
          },
          children: (0, pt.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [rt.ringOutline && (0, pt.jsx)("div", {
              className: "CrosshairRing",
              style: lt(rt.ringOutline, nt, Bt)
            }), rt.outlines.map(((tt, jt) => (0, pt.jsx)("div", {
              className: "CrosshairPart",
              ...Nt(tt),
              style: zt(tt, Ot, nt, Bt)
            }, `o${jt}`))), rt.ring && (0, pt.jsx)("div", {
              className: "CrosshairRing",
              style: lt(rt.ring, nt, Rt)
            }), rt.fills.map(((tt, jt) => (0, pt.jsx)("div", {
              className: "CrosshairPart",
              ...Nt(tt),
              style: zt(tt, Ot, nt, Rt)
            }, `f${jt}`)))]
          })
        })
      })
    }
  },
  35426: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      f: () => ot,
      h: () => nt
    });
    var dt = bt(35412);
    const qt = "XH1-",
      Kt = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Wt = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Dt = ["color", "outlineColor"],
      Qt = 1 + 3 * Dt.length + Wt.length + 1,
      Ct = Math.ceil(8 * Qt / Math.log2(62)),
      Jt = qt.length + Ct;

    function Vt(tt) {
      let jt = 90;
      for (const bt of tt) jt = 31 * jt + bt & 255;
      return jt
    }
    const pt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      It = BigInt(pt.length);

    function Tt(tt, jt) {
      let bt = 0n;
      for (const qt of tt) {
        const tt = pt.indexOf(qt);
        if (tt < 0) return null;
        bt = bt * It + BigInt(tt)
      }
      if (bt >> BigInt(8 * jt) !== 0n) return null;
      const dt = [];
      for (let qt = 0; qt < jt; qt++) dt.unshift(Number(0xffn & bt)), bt >>= 8n;
      return dt
    }

    function nt(tt) {
      let jt = "shapes" === tt.style ? 1 : 0;
      Kt.forEach(((bt, dt) => {
        tt[bt] && (jt |= 1 << dt + 1)
      }));
      const bt = [jt];
      for (const qt of Dt) {
        const jt = (0, dt.k)(qt, tt[qt]);
        bt.push(jt >> 16 & 255, jt >> 8 & 255, 255 & jt)
      }
      for (const qt of Wt) {
        const {
          min: jt,
          step: Kt
        } = dt.d[qt];
        bt.push(Math.round(((0, dt.k)(qt, tt[qt]) - jt) / Kt))
      }
      return bt.push(Vt(bt)), qt + function(tt, jt) {
        let bt = 0n;
        for (const qt of tt) bt = bt << 8n | BigInt(qt);
        let dt = "";
        for (let qt = 0; qt < jt; qt++) dt = pt[Number(bt % It)] + dt, bt /= It;
        return dt
      }(bt, Ct)
    }

    function ot(tt) {
      for (const jt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Ct}})`, "gi"))) {
        const tt = rt(Tt(jt[1], Qt));
        if (tt) return tt
      }
      return null
    }

    function rt(tt) {
      if (!tt || tt.length !== Qt || Vt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
      const jt = tt[0],
        bt = {
          ...dt.h,
          style: 1 & jt ? "shapes" : "classic"
        };
      Kt.forEach(((tt, dt) => {
        bt[tt] = 0 !== (jt & 1 << dt + 1)
      }));
      let qt = 1;
      for (const dt of Dt) bt[dt] = tt[qt] << 16 | tt[qt + 1] << 8 | tt[qt + 2], qt += 3;
      for (const Kt of Wt) {
        const {
          min: jt,
          step: Wt
        } = dt.d[Kt];
        bt[Kt] = (0, dt.k)(Kt, jt + tt[qt] * Wt), qt++
      }
      return bt
    }
  },
  35412: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => qt,
      k: () => Kt,
      o: () => Ct,
      s: () => Qt,
      t: () => Jt,
      x: () => Dt,
      z: () => Wt
    });
    const dt = {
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
      qt = Object.freeze({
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

    function Kt(tt, jt) {
      var bt;
      const {
        min: Kt,
        max: Wt,
        step: Dt
      } = dt[tt];
      if (!Number.isFinite(jt)) return qt[tt];
      const Qt = (null !== (bt = String(Dt).split(".")[1]) && void 0 !== bt ? bt : "").length,
        Ct = Number((Math.round(jt / Dt) * Dt).toFixed(Qt));
      return Math.min(Wt, Math.max(Kt, Ct))
    }

    function Wt(tt, jt, bt) {
      const dt = "number" === typeof bt ? Kt(jt, bt) : bt;
      return {
        ...tt,
        [jt]: dt
      }
    }

    function Dt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(qt).every((dt => bt.includes(dt) || tt[dt] === jt[dt]))
    }

    function Qt(tt) {
      return Dt(tt, qt)
    }

    function Ct(tt) {
      return `#${tt.toString(16).padStart(6,"0")}`
    }

    function Jt(tt) {
      const jt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
      return jt ? parseInt(jt[1], 16) : null
    }
  },
  35434: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Vt,
      e: () => pt
    });
    var dt = bt(44),
      qt = bt(27),
      Kt = bt(35426),
      Wt = bt(35412);
    const Dt = "crosshairCode";
    let Qt = null;
    const Ct = new Set;

    function Jt() {
      if (null === Qt) {
        var tt;
        const jt = qt.f.getItem(Dt);
        Qt = null !== (tt = "string" === typeof jt ? (0, Kt.f)(jt) : null) && void 0 !== tt ? tt : Wt.h
      }
      return Qt
    }

    function Vt(tt) {
      Qt = tt, (0, Wt.s)(tt) ? qt.f.removeItem(Dt) : qt.f.setItem(Dt, (0, Kt.h)(tt));
      for (const jt of Ct) jt()
    }

    function pt() {
      const [tt, jt] = (0, dt.useState)(Jt);
      return (0, dt.useEffect)((() => {
        const tt = () => {
          jt(Jt())
        };
        return tt(), bt = tt, Ct.add(bt), () => {
          Ct.delete(bt)
        };
        var bt
      }), []), tt
    }
  },
  10117: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      e: () => Wt
    });
    var dt = bt(175);
    class qt {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, jt)
      }
      marked() {
        return dt.P.flatMap((tt => {
          var jt;
          const bt = null !== (jt = this.marks.get(tt)) && void 0 !== jt ? jt : Kt.marks.get(tt);
          return void 0 === bt ? [] : [
            [tt, bt]
          ]
        }))
      }
    }
    const Kt = new qt;

    function Wt(tt) {
      Kt.mark(tt)
    }
  },
  38155: (tt, jt, bt) => {
    function dt(tt, jt, bt, dt) {
      return !(bt && !tt.aimable) && (!jt || tt.gun && "head" !== dt)
    }

    function qt(tt) {
      return Math.max(.1 * tt, 1)
    }

    function Kt(tt, jt) {
      return !tt && jt
    }
    bt.d(jt, {
      b: () => Kt,
      c: () => qt,
      e: () => dt
    })
  },
  38159: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => Wt
    });
    let dt = null;
    const qt = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Kt = {
        crosshairAccuracy: tt => {
          const jt = qt.crosshairAccuracy.at(-1);
          jt ? jt.hook(tt) : dt = tt
        },
        turnDamageIndicators: tt => {
          var jt;
          null === (jt = qt.turnDamageIndicators.at(-1)) || void 0 === jt || jt.hook(tt)
        },
        turnSoundCues: tt => {
          var jt;
          null === (jt = qt.turnSoundCues.at(-1)) || void 0 === jt || jt.hook(tt)
        }
      };

    function Wt(tt, jt) {
      const bt = {
          hook: jt
        },
        Wt = qt[tt];
      if (Wt.push(bt), "crosshairAccuracy" === tt && null !== dt) {
        const tt = dt;
        dt = null, Kt.crosshairAccuracy(tt)
      }
      return () => {
        const tt = Wt.indexOf(bt); - 1 !== tt && Wt.splice(tt, 1)
      }
    }

    function Dt() {
      return Kt
    }
  },
  35406: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      e: () => qt
    });
    var dt = bt(16);

    function qt(tt, jt) {
      return tt && !jt
    }

    function Kt() {
      return qt(dt.e.get("isTouchScreen"), dt.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  37833: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => Qt,
      d: () => Wt
    });
    var dt = bt(645),
      qt = bt(2381);

    function Kt(tt) {
      return tt === (0, qt.g)().mG ? (0, qt.g)().xG : tt
    }

    function Wt(tt) {
      return !(0, dt.C)(tt) && Kt(tt) === (0, qt.g)().xG
    }
    const Dt = "gravity";

    function Qt() {
      return (0, qt.g)().physics[Dt][1]
    }
  },
  37929: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      InGameUi: () => vt.c,
      LobbyLeaderboard: () => Ot.c,
      loadCharacterCustomisationUI: () => St,
      loadCharacterPreview: () => Mt,
      matchmakeAndPlay: () => mt,
      matchmakeForAhead: () => Dt.g,
      setUpGame: () => Ht
    });
    var dt = bt(1265),
      qt = bt(142),
      Kt = bt(16),
      Wt = bt(37938),
      Dt = bt(37947),
      Qt = bt(2085),
      Ct = bt(37996);

    function Jt() {
      return !1 !== Qt.e.get("canCustomiseChar")
    }
    let Vt = !1;
    var pt = bt(1403),
      It = bt(5410),
      Tt = bt(1274),
      nt = bt(242),
      ot = bt(4841),
      rt = bt(5405),
      it = bt(10112);

    function Rt() {
      return function(tt) {
        var jt;
        return !0 !== (null === tt || void 0 === tt ? void 0 : tt.saveData) && !/2g$/.test(null !== (jt = null === tt || void 0 === tt ? void 0 : tt.effectiveType) && void 0 !== jt ? jt : "")
      }(navigator.connection)
    }

    function zt() {
      return {
        joinStarted: rt.c,
        language: Tt.g.get().getCurrentLanguageCode()
      }
    }

    function lt() {
      return new Promise((tt => {
        (0, It.r)(tt)
      }))
    }

    function Bt() {
      (0, rt.c)() || (0, it.loadWasmPlayAhead)().catch((tt => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", tt)
      }))
    }
    var Yt = bt(4690),
      Nt = bt(797);
    var vt = bt(38011),
      Ot = bt(38458);

    function St() {
      return bt.e(252).then((() => bt(45264)))
    }

    function Mt() {
      return bt.e(611).then((() => bt(45266)))
    }
    async function Ht() {
      return await async function() {
        if ((0, It.e)()) {
          if (Rt()) try {
            await (0, It.p)("wasm loads ahead");
            const tt = await (0, it.importClientLoad)();
            await Promise.race([tt.startLoadAheadOfJoin(zt()), lt()]), await (0, It.p)("wasm previews");
            const {
              pagePreviews: jt
            } = await Promise.all([bt.e(177), bt.e(91), bt.e(225), bt.e(158), bt.e(246), bt.e(245), bt.e(244), bt.e(223), bt.e(50), bt.e(161), bt.e(243), bt.e(72)]).then((() => bt(45276)));
            jt().prefetch((0, It.e)() ? It.p : void 0)
          } catch (tt) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", tt)
          }
          await lt()
        }
      }(), (0, it.loadWasmPreviews)()
    }
    Vt || (Vt = !0, document.addEventListener("keydown", (tt => {
      (0, Ct.b)(tt, Jt)
    }))), Rt() && (0, ot.f)((() => {
      (0, rt.c)() || (0, it.importClientLoad)().then((async tt => {
        if ((0, rt.c)()) return;
        const jt = tt.startLoadAheadOfJoin(zt());
        (0, nt.c)((() => {
          (0, rt.c)() || tt.probeWebgl2AheadOfJoin()
        })), await jt, (0, nt.c)(Bt)
      }), (tt => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", tt)
      }))
    }));
    const ct = Kt.e.get("router");
    null === ct ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function tt(jt) {
      if ((0, Nt.d)(jt.state.location.pathname)) return void(0, it.loadWasmPlay)().catch((() => {}));
      const bt = jt.subscribe((dt => {
        (0, Nt.d)(dt.location.pathname) && (bt(), (0, Yt.c)().then((() => {
          tt(jt)
        })))
      }))
    }(ct), (0, Wt.c)();
    const st = (0, Dt.e)((async function(tt, jt) {
      let {
        place: bt,
        userContext: Kt,
        direct: Wt,
        matchedAt: Dt,
        rematch: Qt
      } = tt;
      const Ct = Wt ? 1 / 0 : Dt;
      let Jt;
      try {
        Jt = await (0, it.loadWasmPlay)()
      } catch (Vt) {
        return console.error("The wasm client did not load:", Vt), (0, pt.s)({
          websocketUrl: null
        }), dt.b.errorWithCode(String(Vt), qt.k.CONNECT_TO_GAME_SERVER, {
          error: Vt,
          severity: jt.aborted ? "low" : "medium",
          Gt: jt.aborted
        })
      }
      return Jt.playWasmGame({
        userContext: Kt,
        place: bt,
        matchedAt: Ct,
        rematch: Qt
      }, jt)
    }));

    function mt() {
      return (0, it.loadWasmPlay)().catch((() => {})), st(...arguments)
    }
  },
  10112: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      importClientLoad: () => Vt,
      loadWasmPlay: () => Tt,
      loadWasmPlayAhead: () => nt,
      loadWasmPreviews: () => ot
    });
    var dt = bt(4381),
      qt = bt(3169),
      Kt = bt(2293),
      Wt = bt(5387),
      Dt = bt(4763),
      Qt = bt(5405),
      Ct = bt(10117);
    let Jt = null;

    function Vt() {
      return Promise.all([bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(161), bt.e(256), bt.e(71)]).then((() => bt(42523)))
    }

    function pt() {
      return Promise.all([bt.e(88), bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(223), bt.e(161), bt.e(251), bt.e(243), bt.e(103), bt.e(247), bt.e(256), bt.e(76)]).then((() => bt(42699)))
    }

    function It() {
      Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(105), bt.e(102), bt.e(307), bt.e(127), bt.e(281), bt.e(255), bt.e(247), bt.e(55)]).then((() => bt(42835))).catch((() => {}))
    }

    function Tt() {
      return Wt.b.cancelDownloadForJoin(), (0, Dt.c)(), (0, qt.e)(), (0, Qt.f)(), (0, Kt.e)(), It(), Vt().then((tt => {
        let {
          startJoinLoad: jt
        } = tt;
        jt()
      }), (() => {})), Jt ??= pt().then((tt => ((0, Ct.e)("phase_chunk"), tt.startWasmPlay(), (0, Ct.e)("phase_start"), tt.followPageUiPack((tt => {
        dt.e.showGamePack(tt)
      })), tt)), (tt => {
        throw Jt = null, tt
      })), Jt
    }

    function nt() {
      return It(), bt.e(132).then((() => bt(42875))).catch((() => {})), pt().then((() => {
        (0, Ct.e)("phase_chunk")
      }))
    }

    function ot() {
      return pt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  },
  37812: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Nt
    });
    var dt = bt(37816),
      qt = bt(182),
      Kt = bt(5645),
      Wt = bt(37825),
      Dt = bt(37829),
      Qt = bt(37872),
      Ct = bt(37833),
      Jt = bt(365),
      Vt = bt.n(Jt),
      pt = bt(2381),
      It = bt(37864),
      Tt = bt(19),
      nt = bt(16),
      ot = bt(37836),
      rt = bt(37840),
      it = bt(37846),
      Rt = bt(37851),
      zt = bt(37856);
    const lt = new Set(["note"]);
    const Bt = {
      stop: () => Bt,
      fade: () => Bt,
      rate: () => Bt,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Bt,
      setPannerAttr: () => Bt,
      setPosition: () => Bt
    };
    class Yt {
      constructor(tt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Qt.i, this._howl = (0, Dt.countDecodesAs)(new Kt.Howl({
          src: [...(0, dt.p)(tt).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = this._howl.play(Wt.d);
        tt && this._howl.loop(!0, jt);
        let bt = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), jt);
        const dt = {
          stop: () => {
            var tt;
            return null === (tt = this.liveHowl()) || void 0 === tt || tt.stop(jt), dt
          },
          fade: (tt, bt, qt) => {
            var Kt;
            return null === (Kt = this.liveHowl()) || void 0 === Kt || Kt.fade(tt, bt, qt, jt), dt
          },
          rate: tt => {
            var bt;
            return null === (bt = this.liveHowl()) || void 0 === bt || bt.rate(tt, jt), dt
          },
          stopsAtOnce: () => this._howl.playing(jt) && !this._howl._playLock,
          isAlive: () => {
            const tt = this._howl._soundById(jt);
            return !this._loadFailed && !!tt && !tt._ended
          },
          getDurationMs: () => this._howl._soundById(jt) ? 1e3 * this._howl.duration(jt) / this._howl.rate(jt) : 0,
          getVolume: () => bt * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bt,
          setRelativeVolume: tt => {
            var qt;
            if (tt > 1) throw new Error("Volume should be <= 1");
            return bt = nt.e.get("soundOnFromAd") ? tt : 0, null === (qt = this.liveHowl()) || void 0 === qt || qt.volume(Math.min(1, bt * this._volumeMultiplier.getTotalMultipliedVal()), jt), dt
          },
          setPannerAttr: tt => {
            let {
              coneInnerAngle: bt,
              coneOuterAngle: qt = 360,
              coneOuterGain: Kt,
              distanceModel: Wt,
              maxDistance: Dt,
              panningModel: Qt,
              refDistance: Ct,
              rolloffFactor: Jt
            } = tt;
            return this._setPannerAttr({
              id: jt,
              coneInnerAngle: bt,
              coneOuterAngle: qt,
              coneOuterGain: Kt,
              distanceModel: Wt,
              maxDistance: Dt,
              panningModel: Qt,
              refDistance: Ct,
              rolloffFactor: Jt
            }), dt
          },
          setPosition: tt => {
            var bt;
            return null === (bt = this.liveHowl()) || void 0 === bt || bt.pos(tt[2], tt[1], tt[0], jt), dt
          }
        };
        return dt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wt.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
      _setPannerAttr(tt) {
        let {
          id: jt,
          coneInnerAngle: bt = 360,
          coneOuterAngle: dt = 360,
          coneOuterGain: qt = 0,
          distanceModel: Kt = "inverse",
          maxDistance: Wt = 1e3,
          panningModel: Dt = "HRTF",
          refDistance: Qt = It.k,
          rolloffFactor: Ct = 1
        } = tt;
        const Jt = this.liveHowl();
        if (null === Jt) return;
        Jt.pannerAttr({
          coneOuterAngle: dt
        }, jt);
        const Vt = {
          coneInnerAngle: bt,
          coneOuterAngle: dt,
          coneOuterGain: qt,
          distanceModel: Kt,
          maxDistance: Wt,
          panningModel: Dt,
          refDistance: Qt,
          rolloffFactor: Ct
        };
        Jt.pannerAttr(Vt, jt)
      }
    }
    const Nt = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ot.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Tt.k.subscribe("appManagerUpdated|soundVolume", (tt => {
          const jt = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bt of jt) bt.setGlobalVolume(tt)
        }))
      }
      play(tt, jt) {
        var bt;
        let Kt, Wt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bt = (0, pt.g)()) || void 0 === bt ? void 0 : bt.xG,
          Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : It.i,
          Qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : It.k,
          Jt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Tt;
        (0, pt.g)() ? Kt = !!Array.isArray(Wt) || (0, Ct.b)(Wt) !== (null === (Tt = (0, pt.g)()) || void 0 === Tt ? void 0 : Tt.xG): Kt = !1;
        const nt = (0, dt.h)(tt),
          rt = this.loadSound(Kt ? this.spatialSounds : this.stereoSounds, tt);
        if (!Kt) {
          const tt = rt.play(Jt);
          return tt.setRelativeVolume(jt), tt
        }
        const it = (0, pt.g)(),
          Rt = Array.isArray(Wt) ? Wt : it.lN.zB(Wt),
          Yt = it.lN.zB(it.xG);
        if (!Rt || Vt().sqrDist(Rt, Yt) > Dt * Dt) return Bt;
        let Nt;
        if (!Jt) {
          if (!this.spatialVoices.admit({
              group: lt.has(nt) ? null : (0, ot.g)(tt),
              loudness: (0, ot.c)(jt, Vt().OW(Rt, Yt), Qt),
              startMs: performance.now(),
              getDurationMs: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.getDurationMs()) && void 0 !== tt ? tt : 0
              },
              isAlive: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.isAlive()) && void 0 !== tt && tt
              },
              canStop: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.stopsAtOnce()) && void 0 !== tt && tt
              },
              stop: () => {
                var tt;
                null === (tt = Nt) || void 0 === tt || tt.stop()
              }
            })) return Bt
        }
        return Nt = rt.play(Jt), Nt.setRelativeVolume(jt), Nt.setPannerAttr({
          refDistance: Qt
        }), Nt.setPosition([Rt[0], Rt[1] + qt.e.ao * qt.e.playerEyeToHeightRatio, Rt[2]]), !Jt && (0, zt.f)() && (0, zt.e)(nt, tt, Rt[0] - Yt[0], Rt[2] - Yt[2]), Nt
      }
      preload(tt) {
        const jt = (0, dt.k)(tt) ? [tt] : (0, dt.q)(tt);
        if (0 === jt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const bt of jt) this.loadSound(this.stereoSounds, bt)
      }
      preloadAtIdle(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.e;
        const bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const qt of bt) this.idlePreloads.add(qt);
        const dt = this.idlePreloadGeneration;
        (0, it.e)(bt, {
          ...jt,
          Gt: () => dt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (jt) {
              return Promise.reject(jt)
            }
          }
        })
      }
      loadSound(tt, jt) {
        const bt = tt[jt];
        if (bt) return bt;
        const qt = this.makeSound(tt, jt);
        for (const Wt of null !== (Kt = (0, dt.n)(jt)) && void 0 !== Kt ? Kt : []) {
          var Kt;
          tt[Wt] || this.makeSound(tt, Wt)
        }
        return qt
      }
      makeSound(tt, jt) {
        (0, Rt.f)(jt);
        const bt = new Yt(jt);
        return bt.setGlobalVolume(nt.e.get("soundVolume")), tt[jt] = bt, bt
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const tt of [this.stereoSounds, this.spatialSounds])
          for (const [jt, bt] of Object.entries(tt)) !rt.b.has((0, dt.h)(jt)) && bt.loaded() && (bt.unloadOnceIdle(), delete tt[jt])
      }
    }
  },
  37638: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Bt,
      g: () => St,
      k: () => Mt,
      n: () => Ht
    });
    var dt = bt(37641),
      qt = bt(7890),
      Kt = bt(7972),
      Wt = bt(37644),
      Dt = bt(37646),
      Qt = bt(37650),
      Ct = bt(8296),
      Jt = bt(8413),
      Vt = bt(37657),
      pt = bt(8615),
      It = bt(7752),
      Tt = bt(8865),
      nt = bt(37660),
      ot = bt(37666),
      rt = bt(8904),
      it = bt(37668),
      Rt = bt(37674),
      zt = bt(348);
    const lt = {
        redTeam: Kt.f,
        blueTeam: ot.i,
        greenTeam: Rt.e,
        yellowTeam: rt.f,
        cyanTeam: Qt.f,
        whiteTeam: It.faPlus,
        pinkTeam: Jt.e,
        grayTeam: Vt.f,
        blackTeam: nt.e,
        orangeTeam: it.f,
        lilacTeam: Wt.g,
        purpleTeam: pt.f,
        magentaTeam: Dt.g,
        brownTeam: dt.d,
        limeTeam: qt.faBolt,
        lightGrayTeam: Ct.i,
        lightBlueTeam: Tt.f
      },
      Bt = Object.fromEntries(Object.values(lt).map((tt => [Yt(tt), tt])));

    function Yt(tt) {
      return `team-${tt.iconName}`
    }
    const Nt = new Map;
    for (const [ct, st] of Object.entries(lt)) {
      const tt = Yt(st),
        jt = zt.M[ct];
      jt && Nt.set(jt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let vt = !1;
    const Ot = new Set;

    function St(tt) {
      if (tt !== vt) {
        vt = tt;
        for (const tt of Ot) tt()
      }
    }

    function Mt(tt) {
      var jt;
      return "string" === typeof tt && vt && null !== (jt = Nt.get(tt.toLowerCase())) && void 0 !== jt ? jt : null
    }

    function Ht(tt) {
      return Ot.add(tt), () => {
        Ot.delete(tt)
      }
    }
  },
  37689: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Kt,
      B: () => Jt,
      E: () => Vt,
      H: () => nt,
      K: () => ot,
      L: () => rt,
      N: () => Rt,
      c: () => qt,
      g: () => It,
      j: () => Wt,
      m: () => Tt,
      p: () => it,
      t: () => pt,
      x: () => zt
    });
    var dt = bt(2031);
    const qt = [{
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

    function Kt(tt) {
      return (0, dt.s)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Wt(tt, jt) {
      const {
        numLines: bt,
        charsPerLine: dt
      } = qt[jt];
      return lt(tt, bt, dt, !1)
    }
    const Dt = 7 / 8,
      Qt = .25,
      Ct = 8;

    function Jt(tt, jt) {
      return {
        width: Math.min(tt, Ct) - 2 * Qt,
        height: Math.min(jt, Ct) - 2 * Qt
      }
    }

    function Vt(tt, jt, bt) {
      const dt = Jt(tt, jt),
        {
          numLines: Kt,
          charsPerLine: Wt
        } = qt[bt];
      return {
        numLines: Math.max(1, Math.floor(Kt / Dt * dt.height)),
        charsPerLine: Math.max(1, Math.floor(Wt * dt.width))
      }
    }

    function pt(tt, jt, bt, dt) {
      const {
        numLines: qt,
        charsPerLine: Kt
      } = Vt(bt, dt, jt);
      return lt(tt, qt, Kt, !1)
    }
    const It = 32e3;

    function Tt(tt) {
      return tt.slice(0, It)
    }
    const nt = 512e3,
      ot = 64,
      rt = nt;

    function it(tt, jt) {
      const bt = Math.max(0, rt - jt),
        dt = Math.min(nt, bt);
      return tt.slice(0, dt)
    }
    const Rt = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      IC: {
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

    function zt(tt, jt) {
      const {
        numLines: bt,
        charsPerLine: dt
      } = Rt[jt];
      return lt(tt, bt, dt, !1)
    }

    function lt(tt, jt, bt, dt, qt) {
      (qt || dt) && (tt = tt.slice(0, null !== qt && void 0 !== qt ? qt : jt * bt));
      const Kt = tt.split("\n");
      if (Kt.length > jt && Kt.splice(jt, Kt.length - jt), !dt)
        for (let Wt = 0; Wt < Kt.length; Wt++) {
          const tt = Kt[Wt];
          tt.length > bt && (Kt[Wt] = tt.substring(0, bt), Kt.length < jt && Kt.splice(Wt + 1, 0, tt.substring(bt)))
        }
      return Kt.join("\n")
    }
  },
  38291: (tt, jt, bt) => {
    function dt(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
      return tt.name === jt.name && ((null === (bt = tt.attributes) || void 0 === bt || null === (dt = bt.customAttributes) || void 0 === dt ? void 0 : dt.stackKey) === (null === (qt = jt.attributes) || void 0 === qt || null === (Kt = qt.customAttributes) || void 0 === Kt ? void 0 : Kt.stackKey) && (!0 !== (null === (Wt = tt.attributes) || void 0 === Wt || null === (Dt = Wt.customAttributes) || void 0 === Dt ? void 0 : Dt.unstackable) && !0 !== (null === (Qt = jt.attributes) || void 0 === Qt || null === (Ct = Qt.customAttributes) || void 0 === Ct ? void 0 : Ct.unstackable)))
    }
    bt.d(jt, {
      c: () => dt
    })
  },
  5847: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Kt
    });
    var dt = bt(5798);
    const qt = "Air",
      Kt = Object.freeze(new dt.f(qt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  38399: (tt, jt, bt) => {
    function dt(tt) {
      return tt.includes("Leaf Bed")
    }

    function qt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !dt(tt)
    }

    function Kt(tt) {
      return tt.includes(" Strongbed")
    }

    function Wt(tt) {
      return dt(tt) || qt(tt) || Kt(tt)
    }
    bt.d(jt, {
      e: () => Wt,
      h: () => dt,
      k: () => Kt,
      o: () => qt
    })
  },
  38391: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(38399),
      qt = bt(5751);
    const Kt = [],
      Wt = [],
      Dt = [],
      Qt = [];
    for (const Jt of Object.keys(qt.l))(0, dt.h)(Jt) ? Kt.push(Jt) : (0, dt.o)(Jt) && Wt.push(Jt), (0, dt.k)(Jt) && Dt.push(Jt), (Jt.includes(" Bed Head") || Jt.includes(" Strongbed Head")) && Qt.push(Jt);
    const Ct = {
      leafBeds: Kt,
      woolBeds: Wt,
      strongBeds: Dt,
      beds: [...Kt, ...Wt, ...Dt],
      bedHeads: Qt,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7407: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => qt,
      l: () => Qt,
      o: () => Kt,
      p: () => Ct,
      t: () => dt,
      u: () => Dt
    });
    let dt = function(tt) {
        return tt[tt.DEFAULT = 0] = "DEFAULT", tt[tt.BOAT = 1] = "BOAT", tt[tt.GLIDER = 2] = "GLIDER", tt[tt.BALLOON = 3] = "BALLOON", tt[tt.SLEEPING = 4] = "SLEEPING", tt[tt.RIDING_MOB = 5] = "RIDING_MOB", tt[tt.CAR = 6] = "CAR", tt[tt.HOVERCRAFT = 7] = "HOVERCRAFT", tt
      }({}),
      qt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.OBSIDIAN = 1] = "OBSIDIAN", tt[tt.SPEED = 2] = "SPEED", tt
      }({}),
      Kt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.IRON = 1] = "IRON", tt[tt.GOLD = 2] = "GOLD", tt[tt.DIAMOND = 3] = "DIAMOND", tt
      }({}),
      Wt = function(tt) {
        return tt[tt.YELLOW = 0] = "YELLOW", tt[tt.WHITE = 1] = "WHITE", tt[tt.RED = 2] = "RED", tt[tt.PURPLE = 3] = "PURPLE", tt[tt.PINK = 4] = "PINK", tt[tt.ORANGE = 5] = "ORANGE", tt[tt.MAGENTA = 6] = "MAGENTA", tt[tt.LIME = 7] = "LIME", tt[tt.LIGHT_GRAY = 8] = "LIGHT_GRAY", tt[tt.LIGHT_BLUE = 9] = "LIGHT_BLUE", tt[tt.GREEN = 10] = "GREEN", tt[tt.GRAY = 11] = "GRAY", tt[tt.CYAN = 12] = "CYAN", tt[tt.BROWN = 13] = "BROWN", tt[tt.BLUE = 14] = "BLUE", tt[tt.BLACK = 15] = "BLACK", tt
      }({}),
      Dt = function(tt) {
        return tt[tt.ROTATION_1 = 0] = "ROTATION_1", tt[tt.ROTATION_2 = 1] = "ROTATION_2", tt[tt.ROTATION_3 = 2] = "ROTATION_3", tt[tt.ROTATION_4 = 3] = "ROTATION_4", tt
      }({}),
      Qt = function(tt) {
        return tt[tt.KART = 0] = "KART", tt[tt.OFF_ROADER = 1] = "OFF_ROADER", tt[tt.CAR = 2] = "CAR", tt[tt.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", tt[tt.ARMORED_CAR = 4] = "ARMORED_CAR", tt[tt.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", tt[tt.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", tt[tt.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", tt
      }({});
    dt.DEFAULT, dt.BOAT, qt.SPEED, dt.GLIDER, Kt.DIAMOND, dt.BALLOON, Wt.BLACK, dt.SLEEPING, Dt.ROTATION_4, dt.RIDING_MOB, dt.CAR, Qt.MOONSTONE_MINING_DRILL, dt.HOVERCRAFT;
    let Ct = function(tt) {
      return tt[tt.NORMAL = 0] = "NORMAL", tt[tt.GLIDING = 1] = "GLIDING", tt[tt.FLOATING = 2] = "FLOATING", tt
    }({})
  },
  35424: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);