export const id = 82;
export const ids = [82, 192];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  39843: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      f: () => es
    });
    xs(36612);
    var fs = xs(66),
      Bs = xs(1765),
      Gs = xs(2367),
      Ys = xs(2421),
      Xs = xs(16),
      rs = xs(3847),
      Es = xs(39850),
      qs = xs(39857),
      Ns = xs(36595),
      Ks = xs(36609),
      ws = xs(36621),
      Ls = xs(1518);
    const Vs = (0, fs.memo)((function() {
      var ss;
      const {
        isTouchScreen: ds,
        clientEscMenuOptions: xs,
        scriptedCameraFacing: Gs,
        crosshairShownOverride: Vs,
        crosshairGameView: is
      } = (0, Xs.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Os = (0, rs.g)("gunshotOrigin"), ps = (0, fs.useRef)(null), us = (0, fs.useRef)(!1), [gs, Rs] = (0, fs.useState)(Fs);
      (0, Bs.e)("cameraZoomSet", Rs), (0, fs.useEffect)((() => {
        Rs(Fs())
      }), []);
      const Ss = (0, Ys.j)("heldItemAim"),
        Ws = Ss.gun,
        cs = (0, ws.e)(),
        Hs = (0, fs.useRef)(cs);
      Hs.current = cs;
      const [vs, Us] = (0, fs.useState)(!1);
      (0, fs.useEffect)((() => (0, qs.f)("crosshairAccuracy", es)), []), (0, Bs.e)("mouseState", (ss => {
        let {
          isDown: ds
        } = ss;
        us.current = ds, ps.current && (ps.current.style.transform = (0, Ks.d)(ds, Hs.current.growOnClick)), "shapes" === Hs.current.style && Us(ds)
      }));
      const Ts = (0, Ns.e)(ds, xs.touchActionButtons);
      return (null !== (ss = (0, Es.b)(is, Vs)) && void 0 !== ss ? ss : (0, Es.i)(Ss, gs > 1, Ts, Os)) ? "movement" === Gs || "cursor" === Gs ? null : (0, Ls.jsxs)(Ls.Fragment, {
        children: [Ws && (0, Ls.jsx)(bs, {
          custom: cs.forGuns && "shapes" === cs.style ? cs : null,
          touch: ds
        }), !Ws && (0, Ls.jsx)(Ks.c, {
          settings: cs,
          touch: ds,
          pressRef: ps,
          pressed: "shapes" === cs.style ? vs : us.current
        })]
      }) : null
    }));

    function Fs() {
      return Gs.gameBridge.lookup("cameraZoom", null)
    }
    const is = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Os = {
        current: null
      },
      ps = {
        current: null
      };
    let us = 0,
      gs = 0;

    function es(ss) {
      gs = ss, is[0].current || Os.current || ps.current ? Ss(ss) : us = ss
    }

    function Rs(ss) {
      return ((0, Es.f)(ss) - (0, Es.f)(0)) * window.innerHeight / 100
    }

    function Ss(ss) {
      var ds;
      if (null === (ds = ps.current) || void 0 === ds || ds.call(ps, Rs(ss)), is[0].current) {
        const ds = `${(0,Es.f)(ss)}vh`;
        is[0].current.style.transform = `translateX(calc(0px - ${ds}))`, is[1].current.style.transform = `translateX(calc(0px + ${ds}))`, is[2].current.style.transform = `translateY(calc(0px - ${ds}))`, is[3].current.style.transform = `translateY(calc(0px + ${ds}))`
      }
      Os.current && (Os.current.style.filter = `blur(${Math.round(ss/10)}px)`)
    }

    function bs(ss) {
      let {
        custom: ds,
        touch: xs
      } = ss;
      const Gs = (0, Bs.f)("aimingOverlay", "none"),
        Ys = "1.2vh",
        Xs = "0.3vh";
      (0, fs.useEffect)((() => {
        us && Ss(us)
      }), []);
      const rs = (0, fs.useRef)(null !== ds);
      return (0, fs.useLayoutEffect)((() => {
        var ss;
        ds ? null === (ss = ps.current) || void 0 === ss || ss.call(ps, Rs(gs)) : rs.current && Ss(gs);
        rs.current = null !== ds
      }), [ds]), (0, Ls.jsxs)(Ls.Fragment, {
        children: ["sniper" === Gs && (0, Ls.jsxs)("div", {
          ref: Os,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Ls.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Ls.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Ls.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Ls.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Ls.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Gs ? 0 : 1
          },
          children: [ds && (0, Ls.jsx)(Ks.c, {
            settings: ds,
            touch: xs,
            spreadRef: ps
          }), !ds && (0, Ls.jsxs)(Ls.Fragment, {
            children: [(0, Ls.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ys,
                height: Xs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: is[0]
            }), (0, Ls.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ys,
                height: Xs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: is[1]
            }), (0, Ls.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Xs,
                height: Ys,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: is[2]
            }), (0, Ls.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Xs,
                height: Ys,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: is[3]
            })]
          })]
        })]
      })
    }
  },
  36609: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      d: () => Ls
    });
    xs(36612);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(36600);

    function Xs(ss, ds) {
      return Math.max(1, Math.round(ss * ds))
    }

    function rs(ss, ds) {
      const xs = ds * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        fs = function(ss, ds) {
          if (ss.lines) return Xs(ss.lineThickness, ds) % 2;
          if (ss.dot) return Xs(ss.dotSize, ds) % 2;
          return Es(ss, ds) % 2
        }(ss, ds),
        Bs = qs(ss.lineThickness * xs, fs),
        Gs = Xs(ss.lineLength, xs),
        Ys = Math.round(ss.gap * xs),
        rs = ss.outline > 0 ? Xs(ss.outline, xs) : 0,
        Ks = [];
      if (ss.lines && (Ks.push({
          x: Bs + Ys,
          y: 0,
          w: Gs,
          h: Bs,
          arm: "right"
        }), Ks.push({
          x: -Ys - Gs,
          y: 0,
          w: Gs,
          h: Bs,
          arm: "left"
        }), Ks.push({
          x: 0,
          y: Bs + Ys,
          w: Bs,
          h: Gs,
          arm: "down"
        }), ss.tStyle || Ks.push({
          x: 0,
          y: -Ys - Gs,
          w: Bs,
          h: Gs,
          arm: "up"
        }), 0 === Ys && Ks.push({
          x: 0,
          y: 0,
          w: Bs,
          h: Bs
        })), ss.dot) {
        const ds = qs(ss.dotSize * xs, fs),
          Gs = ss.lines && 0 === Ys && ss.dotSize > ss.lineThickness ? Math.max(ds, Bs + 2) : ds,
          Xs = (Bs - Gs) / 2;
        Ks.push({
          x: Xs,
          y: Xs,
          w: Gs,
          h: Gs
        })
      }
      const ws = Ks.map((ss => ({
        ...ss,
        x: ss.x - rs,
        y: ss.y - rs,
        w: ss.w + 2 * rs,
        h: ss.h + 2 * rs
      })));
      let Ls = null,
        Vs = null;
      if (ss.circle) {
        const ds = Xs(ss.circleThickness, xs),
          Gs = function(ss, ds) {
            return ss + (ss % 2 === ds ? 0 : 1)
          }(Es(ss, xs), fs),
          Ys = (Bs - Gs) / 2;
        Ls = Ns(Ys, Gs, ds), rs > 0 && (Vs = Ns(Ys - rs, Gs + 2 * rs, ds + 2 * rs))
      }
      return {
        cell: Bs,
        fills: Ks,
        outlines: rs > 0 ? ws : [],
        ring: Ls,
        ringOutline: Vs
      }
    }

    function Es(ss, ds) {
      return Math.round(ss.circleRadius * ds * 2 + Xs(ss.circleThickness, ds))
    }

    function qs(ss, ds) {
      return Math.max(2 - ds, 2 * Math.round((ss - ds) / 2) + ds)
    }

    function Ns(ss, ds, xs) {
      const fs = 2 * xs >= ds - 1;
      return {
        x: ss,
        y: ss,
        size: ds,
        border: Math.min(xs, Math.floor(ds / 2)),
        filled: fs
      }
    }
    var Ks = xs(1518);
    const ws = 1.4;

    function Ls(ss, ds) {
      return ss && ds ? `scale(${ws})` : "scale(1)"
    }

    function Vs(ss) {
      return "classic" === ss.settings.style ? (0, Ks.jsx)(Os, {
        ...ss
      }) : (0, Ks.jsx)(bs, {
        ...ss
      })
    }
    const Fs = .125;

    function is(ss, ds) {
      const xs = {};
      if (ss.color !== Ys.e.color && (xs.color = (0, Ys.i)(ss.color)), ss.opacity !== Ys.e.opacity && (xs.opacity = ss.opacity / 100), ss.outline !== Ys.e.outline || ss.outlineColor !== Ys.e.outlineColor) {
        const ds = ss.outline,
          fs = (0, Ys.i)(ss.outlineColor);
        xs.textShadow = ds > 0 ? `-${ds}px 0 ${fs}, 0 ${ds}px ${fs}, ${ds}px 0 ${fs}, 0 -${ds}px ${fs}` : "none"
      }
      if (ss.size !== Ys.e.size) {
        const fs = ss.size / 100;
        xs.fontSize = ds ? `calc(max(1.3rem, 18px) * ${fs})` : `calc(1.3rem * ${fs})`, xs.marginTop = `-${Fs}em`, xs.transformOrigin = `50% calc(50% + ${Fs}em)`
      }
      return xs
    }

    function Os(ss) {
      let {
        settings: ds,
        touch: xs,
        inPreview: fs,
        inEditor: Gs,
        pressed: Ys = !1,
        pressRef: Xs
      } = ss;
      return (0, Ks.jsx)("div", {
        className: Bs()("Crosshair", {
          Touch: xs,
          CrosshairInPreview: fs,
          CrosshairInEditor: Gs || fs
        }),
        ref: Xs,
        style: {
          transform: Ls(Ys, ds.growOnClick),
          ...is(ds, xs)
        },
        children: "+"
      })
    }

    function ps(ss, ds) {
      return ss / ds + "px"
    }

    function us(ss, ds, xs, fs) {
      return {
        ...Rs(ss, ds, xs),
        width: ps(ss.w, xs),
        height: ps(ss.h, xs),
        background: fs
      }
    }

    function gs(ss, ds, xs) {
      return {
        left: ps(ss.x, ds),
        top: ps(ss.y, ds),
        width: ps(ss.size, ds),
        height: ps(ss.size, ds),
        borderWidth: ps(ss.border, ds),
        borderColor: xs,
        background: ss.filled ? xs : void 0
      }
    }
    const es = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Rs(ss, ds, xs) {
      const [fs, Bs] = ss.arm ? es[ss.arm] : [0, 0], Gs = Math.round(ds * xs);
      return {
        left: ps(ss.x + fs * Gs, xs),
        top: ps(ss.y + Bs * Gs, xs)
      }
    }

    function Ss(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function bs(ss) {
      let {
        settings: ds,
        inPreview: xs,
        inEditor: fs,
        pressed: Xs = !1,
        spread: Es,
        spreadRef: qs
      } = ss;
      const Ns = (0, Gs.useRef)(null),
        {
          box: Ls,
          dpr: Vs
        } = function(ss) {
          const [ds, xs] = (0, Gs.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Gs.useLayoutEffect)((() => {
            const ds = ss.current;
            if (!ds) return;
            const fs = () => {
              const ss = ds.getBoundingClientRect(),
                fs = window.devicePixelRatio || 1;
              xs((ds => ds.dpr === fs && ds.box.left === ss.left && ds.box.top === ss.top && ds.box.width === ss.width && ds.box.height === ss.height ? ds : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: fs
              }))
            };
            fs();
            const Bs = new ResizeObserver(fs);
            return Bs.observe(ds), window.addEventListener("resize", fs), window.addEventListener("scroll", fs, !0), () => {
              Bs.disconnect(), window.removeEventListener("resize", fs), window.removeEventListener("scroll", fs, !0)
            }
          }), [ss]), ds
        }(Ns),
        Fs = (0, Gs.useRef)(Vs);
      Fs.current = Vs;
      const is = rs(ds, Vs, Xs && ds.growOnClick ? ws : 1),
        Os = function(ss, ds, xs) {
          const fs = Math.round((ss.left + ss.width / 2) * xs - ds / 2),
            Bs = Math.round((ss.top + ss.height / 2) * xs - ds / 2);
          return {
            x: fs / xs - ss.left,
            y: Bs / xs - ss.top
          }
        }(Ls, is.cell, Vs),
        ps = (0, Ys.i)(ds.color),
        es = (0, Ys.i)(ds.outlineColor),
        bs = (0, Gs.useRef)(0);
      (0, Gs.useLayoutEffect)((() => {
        if (qs) return qs.current = ss => {
          var ds;
          bs.current = ss, null === (ds = Ns.current) || void 0 === ds || ds.querySelectorAll("[data-arm]").forEach((ds => {
            Object.assign(ds.style, Rs(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(ds), ss, Fs.current))
          }))
        }, () => {
          qs.current = null
        }
      }), [qs]);
      const Ws = null !== Es && void 0 !== Es ? Es : bs.current;
      return (0, Ks.jsx)("div", {
        ref: Ns,
        className: Bs()("CrosshairShapes", {
          CrosshairInPreview: xs,
          CrosshairInEditor: fs || xs,
          CrosshairSpreads: void 0 !== qs
        }),
        children: (0, Ks.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Os.x,
            top: Os.y,
            opacity: ds.opacity / 100
          },
          children: (0, Ks.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [is.ringOutline && (0, Ks.jsx)("div", {
              className: "CrosshairRing",
              style: gs(is.ringOutline, Vs, es)
            }), is.outlines.map(((ss, ds) => (0, Ks.jsx)("div", {
              className: "CrosshairPart",
              ...Ss(ss),
              style: us(ss, Ws, Vs, es)
            }, `o${ds}`))), is.ring && (0, Ks.jsx)("div", {
              className: "CrosshairRing",
              style: gs(is.ring, Vs, ps)
            }), is.fills.map(((ss, ds) => (0, Ks.jsx)("div", {
              className: "CrosshairPart",
              ...Ss(ss),
              style: us(ss, Ws, Vs, ps)
            }, `f${ds}`)))]
          })
        })
      })
    }
  },
  36615: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      g: () => Fs,
      j: () => Vs
    });
    var fs = xs(36600);
    const Bs = "XH1-",
      Gs = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ys = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Xs = ["color", "outlineColor"],
      rs = 1 + 3 * Xs.length + Ys.length + 1,
      Es = Math.ceil(8 * rs / Math.log2(62)),
      qs = Bs.length + Es;

    function Ns(ss) {
      let ds = 90;
      for (const xs of ss) ds = 31 * ds + xs & 255;
      return ds
    }
    const Ks = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      ws = BigInt(Ks.length);

    function Ls(ss, ds) {
      let xs = 0n;
      for (const Bs of ss) {
        const ss = Ks.indexOf(Bs);
        if (ss < 0) return null;
        xs = xs * ws + BigInt(ss)
      }
      if (xs >> BigInt(8 * ds) !== 0n) return null;
      const fs = [];
      for (let Bs = 0; Bs < ds; Bs++) fs.unshift(Number(0xffn & xs)), xs >>= 8n;
      return fs
    }

    function Vs(ss) {
      let ds = "shapes" === ss.style ? 1 : 0;
      Gs.forEach(((xs, fs) => {
        ss[xs] && (ds |= 1 << fs + 1)
      }));
      const xs = [ds];
      for (const Bs of Xs) {
        const ds = (0, fs.h)(Bs, ss[Bs]);
        xs.push(ds >> 16 & 255, ds >> 8 & 255, 255 & ds)
      }
      for (const Bs of Ys) {
        const {
          min: ds,
          step: Gs
        } = fs.b[Bs];
        xs.push(Math.round(((0, fs.h)(Bs, ss[Bs]) - ds) / Gs))
      }
      return xs.push(Ns(xs)), Bs + function(ss, ds) {
        let xs = 0n;
        for (const Bs of ss) xs = xs << 8n | BigInt(Bs);
        let fs = "";
        for (let Bs = 0; Bs < ds; Bs++) fs = Ks[Number(xs % ws)] + fs, xs /= ws;
        return fs
      }(xs, Es)
    }

    function Fs(ss) {
      for (const ds of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Es}})`, "gi"))) {
        const ss = is(Ls(ds[1], rs));
        if (ss) return ss
      }
      return null
    }

    function is(ss) {
      if (!ss || ss.length !== rs || Ns(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const ds = ss[0],
        xs = {
          ...fs.e,
          style: 1 & ds ? "shapes" : "classic"
        };
      Gs.forEach(((ss, fs) => {
        xs[ss] = 0 !== (ds & 1 << fs + 1)
      }));
      let Bs = 1;
      for (const fs of Xs) xs[fs] = ss[Bs] << 16 | ss[Bs + 1] << 8 | ss[Bs + 2], Bs += 3;
      for (const Gs of Ys) {
        const {
          min: ds,
          step: Ys
        } = fs.b[Gs];
        xs[Gs] = (0, fs.h)(Gs, ds + ss[Bs] * Ys), Bs++
      }
      return xs
    }
  },
  36600: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Bs,
      h: () => Gs,
      i: () => Es,
      k: () => rs,
      o: () => qs,
      r: () => Xs,
      t: () => Ys
    });
    const fs = {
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
      Bs = Object.freeze({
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

    function Gs(ss, ds) {
      var xs;
      const {
        min: Gs,
        max: Ys,
        step: Xs
      } = fs[ss];
      if (!Number.isFinite(ds)) return Bs[ss];
      const rs = (null !== (xs = String(Xs).split(".")[1]) && void 0 !== xs ? xs : "").length,
        Es = Number((Math.round(ds / Xs) * Xs).toFixed(rs));
      return Math.min(Ys, Math.max(Gs, Es))
    }

    function Ys(ss, ds, xs) {
      const fs = "number" === typeof xs ? Gs(ds, xs) : xs;
      return {
        ...ss,
        [ds]: fs
      }
    }

    function Xs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Bs).every((fs => xs.includes(fs) || ss[fs] === ds[fs]))
    }

    function rs(ss) {
      return Xs(ss, Bs)
    }

    function Es(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function qs(ss) {
      const ds = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return ds ? parseInt(ds[1], 16) : null
    }
  },
  36621: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ns,
      e: () => Ks
    });
    var fs = xs(66),
      Bs = xs(31),
      Gs = xs(36615),
      Ys = xs(36600);
    const Xs = "crosshairCode";
    let rs = null;
    const Es = new Set;

    function qs() {
      if (null === rs) {
        var ss;
        const ds = Bs.i.getItem(Xs);
        rs = null !== (ss = "string" === typeof ds ? (0, Gs.g)(ds) : null) && void 0 !== ss ? ss : Ys.e
      }
      return rs
    }

    function Ns(ss) {
      rs = ss, (0, Ys.k)(ss) ? Bs.i.removeItem(Xs) : Bs.i.setItem(Xs, (0, Gs.j)(ss));
      for (const ds of Es) ds()
    }

    function Ks() {
      const [ss, ds] = (0, fs.useState)(qs);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          ds(qs())
        };
        return ss(), xs = ss, Es.add(xs), () => {
          Es.delete(xs)
        };
        var xs
      }), []), ss
    }
  },
  11008: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Ys
    });
    var fs = xs(849);
    class Bs {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ds)
      }
      marked() {
        return fs.S.flatMap((ss => {
          var ds;
          const xs = null !== (ds = this.marks.get(ss)) && void 0 !== ds ? ds : Gs.marks.get(ss);
          return void 0 === xs ? [] : [
            [ss, xs]
          ]
        }))
      }
    }
    const Gs = new Bs;

    function Ys(ss) {
      Gs.mark(ss)
    }
  },
  39850: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs) {
      return !(xs && !ss.aimable) && (!ds || ss.gun && "head" !== fs)
    }

    function Bs(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Gs(ss, ds) {
      return !ss && ds
    }
    xs.d(ds, {
      b: () => Gs,
      f: () => Bs,
      i: () => fs
    })
  },
  39857: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => Ys
    });
    let fs = null;
    const Bs = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Gs = {
        crosshairAccuracy: ss => {
          const ds = Bs.crosshairAccuracy.at(-1);
          ds ? ds.hook(ss) : fs = ss
        },
        turnDamageIndicators: ss => {
          var ds;
          null === (ds = Bs.turnDamageIndicators.at(-1)) || void 0 === ds || ds.hook(ss)
        },
        turnSoundCues: ss => {
          var ds;
          null === (ds = Bs.turnSoundCues.at(-1)) || void 0 === ds || ds.hook(ss)
        }
      };

    function Ys(ss, ds) {
      const xs = {
          hook: ds
        },
        Ys = Bs[ss];
      if (Ys.push(xs), "crosshairAccuracy" === ss && null !== fs) {
        const ss = fs;
        fs = null, Gs.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Ys.indexOf(xs); - 1 !== ss && Ys.splice(ss, 1)
      }
    }

    function Xs() {
      return Gs
    }
  },
  36595: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    var fs = xs(16);

    function Bs(ss, ds) {
      return ss && !ds
    }

    function Gs() {
      return Bs(fs.c.get("isTouchScreen"), fs.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  39501: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      f: () => Es,
      j: () => Ys,
      k: () => Xs
    });
    var fs = xs(744),
      Bs = xs(2807);

    function Gs(ss) {
      return ss === (0, Bs.e)().B5 ? (0, Bs.e)().I5 : ss
    }

    function Ys(ss, ds) {
      const xs = Gs(ds);
      return String(xs) === String(ss.I5) ? ss.I5 : xs
    }

    function Xs(ss) {
      return !(0, fs.P)(ss) && Gs(ss) === (0, Bs.e)().I5
    }
    const rs = "gravity";

    function Es() {
      return (0, Bs.e)().physics[rs][1]
    }
  },
  39603: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      InGameUi: () => Ws.b,
      LobbyLeaderboard: () => Ts.c,
      loadCharacterCustomisationUI: () => ys,
      loadCharacterPreview: () => Zs,
      loadGameAheadOfCode: () => Us,
      matchmakeAndPlay: () => as,
      matchmakeForAhead: () => rs.c,
      setUpGame: () => Cs
    });
    var fs = xs(1469),
      Bs = xs(724),
      Gs = xs(16),
      Ys = xs(39612),
      Xs = xs(39624),
      rs = xs(39633),
      Es = xs(2396),
      qs = xs(39657);

    function Ns() {
      return !1 !== Es.c.get("canCustomiseChar")
    }
    let Ks = !1;
    var ws = xs(1621),
      Ls = xs(6126),
      Vs = xs(1477),
      Fs = xs(883),
      is = xs(5436),
      Os = xs(6121),
      ps = xs(39616),
      us = xs(11001);

    function gs() {
      return {
        joinStarted: Os.e,
        language: Vs.h.get().getCurrentLanguageCode()
      }
    }

    function es() {
      return new Promise((ss => {
        (0, Ls.u)(ss)
      }))
    }

    function Rs() {
      (0, Os.e)() || (0, us.loadWasmPlayAhead)().catch((ss => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ss)
      }))
    }
    var Ss = xs(5313),
      bs = xs(1240);
    var Ws = xs(39665),
      cs = xs(961),
      Hs = xs(1580);
    let vs = null;

    function Us(ss, ds) {
      (vs ??= (0, Hs.g)(cs.p).then((ss => !0 === ss), (() => !1)), vs).then((async xs => {
        if (!xs || !ds()) return;
        const fs = await (0, us.loadWasmPlay)();
        ds() && fs.loadGameAheadOfCode(ss, ds)
      })).catch((() => {}))
    }
    var Ts = xs(40173);

    function ys() {
      return xs.e(254).then((() => xs(55998)))
    }

    function Zs() {
      return xs.e(645).then((() => xs(56005)))
    }
    async function Cs() {
      return await async function() {
        if ((0, Ls.g)()) {
          if ((0, ps.g)()) try {
            await (0, Ls.t)("wasm loads ahead");
            const ss = await (0, us.importClientLoad)();
            await Promise.race([ss.startLoadAheadOfJoin(gs()), es()]), await (0, Ls.t)("wasm previews");
            const {
              pagePreviews: ds
            } = await Promise.all([xs.e(176), xs.e(99), xs.e(242), xs.e(266), xs.e(160), xs.e(269), xs.e(159), xs.e(102), xs.e(241), xs.e(101), xs.e(55), xs.e(268), xs.e(79)]).then((() => xs(56010)));
            ds().prefetch((0, Ls.g)() ? Ls.t : void 0)
          } catch (ss) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ss)
          }
          await es()
        }
      }(), (0, us.loadWasmPreviews)()
    }
    Ks || (Ks = !0, document.addEventListener("keydown", (ss => {
      (0, qs.e)(ss, Ns)
    }))), (0, ps.g)() && (0, is.h)((() => {
      (0, Os.e)() || (0, us.importClientLoad)().then((async ss => {
        if ((0, Os.e)()) return;
        const ds = ss.startLoadAheadOfJoin(gs());
        (0, Fs.d)((() => {
          (0, Os.e)() || ss.probeWebgl2AheadOfJoin()
        })), await ds, (0, Fs.d)(Rs)
      }), (ss => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ss)
      }))
    }));
    const As = Gs.c.get("router");
    null === As ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ss(ds) {
      if ((0, bs.e)(ds.state.location.pathname)) return void(0, us.loadWasmPlay)().catch((() => {}));
      const xs = ds.subscribe((fs => {
        (0, bs.e)(fs.location.pathname) && (xs(), (0, Ss.g)().then((() => {
          ss(ds)
        })))
      }))
    }(As), (0, Xs.d)(), (0, Ys.b)();
    const zs = (0, rs.b)((async function(ss, ds) {
      let {
        place: xs,
        userContext: Gs,
        direct: Ys,
        matchedAt: Xs,
        rematch: rs
      } = ss;
      const Es = Ys ? 1 / 0 : Xs;
      let qs;
      try {
        qs = await (0, us.loadWasmPlay)()
      } catch (Ns) {
        return console.error("The wasm client did not load:", Ns), (0, ws.s)({
          websocketUrl: null
        }), fs.c.errorWithCode(String(Ns), Bs.i.CONNECT_TO_GAME_SERVER, {
          error: Ns,
          severity: ds.aborted ? "low" : "medium",
          Wj: ds.aborted
        })
      }
      return qs.playWasmGame({
        userContext: Gs,
        place: xs,
        matchedAt: Es,
        rematch: rs
      }, ds)
    }));

    function as() {
      return (0, us.loadWasmPlay)().catch((() => {})), zs(...arguments)
    }
  },
  11001: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      importClientLoad: () => Ns,
      loadWasmPlay: () => Ls,
      loadWasmPlayAhead: () => Vs,
      loadWasmPreviews: () => Fs
    });
    var fs = xs(5046),
      Bs = xs(3449),
      Gs = xs(2713),
      Ys = xs(6091),
      Xs = xs(5402),
      rs = xs(6121),
      Es = xs(11008);
    let qs = null;

    function Ns() {
      return Promise.all([xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(271), xs.e(78)]).then((() => xs(44432)))
    }

    function Ks() {
      return Promise.all([xs.e(95), xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(241), xs.e(188), xs.e(268), xs.e(114), xs.e(255), xs.e(271), xs.e(83)]).then((() => xs(44468)))
    }

    function ws() {
      Promise.all([xs.e(92), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(116), xs.e(113), xs.e(334), xs.e(335), xs.e(226), xs.e(307), xs.e(255), xs.e(60)]).then((() => xs(44611))).catch((() => {}))
    }

    function Ls() {
      return Ys.b.cancelDownloadForJoin(), (0, Xs.c)(), (0, Bs.g)(), (0, rs.i)(), (0, Gs.f)(), ws(), Ns().then((ss => {
        let {
          startJoinLoad: ds
        } = ss;
        ds()
      }), (() => {})), qs ??= Ks().then((ss => ((0, Es.e)("phase_chunk"), ss.startWasmPlay(), (0, Es.e)("phase_start"), ss.followPageUiPack((ss => {
        fs.c.showGamePack(ss)
      })), ss)), (ss => {
        throw qs = null, ss
      })), qs
    }

    function Vs() {
      return ws(), xs.e(135).then((() => xs(44637))).catch((() => {})), Ks().then((() => {
        (0, Es.e)("phase_chunk")
      }))
    }

    function Fs() {
      return Ks().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  39642: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      e: () => qs,
      f: () => ws,
      g: () => Ns
    });
    var fs = xs(456),
      Bs = xs(1026),
      Gs = xs(1037),
      Ys = xs(31);
    const Xs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rs = "playSessionGameNameWithVariation",
      Es = "wasMatchmakePlayer";

    function qs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      (0, Gs.k)(ss, Xs)
    }

    function Ns() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).setItem(Es, !0)
    }

    function Ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      return (0, Gs.d)(ss, Xs)
    }

    function ws(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.m;
      const xs = (0, Gs.d)(ds, Xs),
        qs = function(ss) {
          const ds = ss.getItem(rs);
          return "string" !== typeof ds ? null : ds
        }(ds),
        Ns = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).getItem(Es)
        }(ds);
      let Ks;
      return Ks = null !== xs && null !== qs && (0, Gs.h)(ds, Xs) && function(ss, ds, xs) {
          const Bs = (0, fs.rc)(ss),
            Gs = (0, fs.rc)(ds),
            Ys = (0, fs.mc)(ss),
            Xs = (0, fs.mc)(ds);
          return !(Bs !== Gs || !xs) || Bs === Gs && Ys === Xs
        }(qs, ss, Ns) ? xs : (0, Bs.f)(), (0, Gs.m)(ds, Xs, Ks), ds.setItem(rs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).removeItem(Es)
        }(ds), Ks
    }
  },
  39636: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Rs,
      e: () => Ss
    });
    var fs = xs(755),
      Bs = xs(139),
      Gs = xs(989),
      Ys = xs(750),
      Xs = xs(3385),
      rs = xs(456),
      Es = xs(763),
      qs = xs(1015),
      Ns = xs(1052),
      Ks = xs(5932),
      ws = xs(117),
      Ls = xs(803),
      Vs = xs(2102),
      Fs = xs(788),
      is = xs(39642),
      Os = xs(31),
      ps = xs(1034),
      us = xs(994),
      gs = xs(39141),
      es = xs(1621);

    function Rs() {
      var ss, ds;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (ds = navigator.language) && void 0 !== ds ? ds : "none"], "En-Gb"]
    }

    function Ss(ss, ds, xs, Ss, bs) {
      const Ws = (0, fs.l)(ds) ? (0, fs.n)(ds) : null,
        cs = ss.isLoggedIn() && void 0 !== (0, Bs.b)(Gs.m, Ls.siteUsed) ? (0, us.c)() : null,
        {
          review: Hs
        } = (0, es.d)(),
        vs = {
          cookies: (0, Vs.getAllCookiesForGameNameWithVariation)(ds),
          isMobile: (0, ws.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ws && bs(Ws),
          generalCookies: {
            joinDiscord: !!Os.i.getItem("DiscordPressed"),
            newGo: Ks.b,
            ...ss.getMetricsCookies(),
            trafficCode: Ss,
            compliance: ws.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ws.getBrowserName)(),
            version: (0, ws.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ws.getPlatformType)(),
            deviceType: (0, Fs.d)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: xs,
          languages: Rs(),
          version: Ys.b,
          siteUsed: Ls.siteUsed,
          subsiteUsed: Ls.subsiteUsed,
          playSessionId: (0, is.f)(ds),
          visitSessionId: (0, ps.getVisitSessionId)(),
          clientReason: qs.r.reason,
          budgetBasis: (0, gs.h)(),
          utcOffsetMinutes: (0, Xs.l)(),
          ...null !== Ns.r && {
            diagClaim: Ns.r.claimId
          },
          ...null !== cs && {
            webGpuLoss: cs
          },
          ...null !== Hs && {
            review: Hs
          }
        };
      return null !== Ws && (0, rs.kd)(Ws) ? (vs.lobbyName = (0, fs.k)(Ws, (0, fs.m)(ds), xs), {
        roomName: `classic_${Es.f}`,
        joinOptions: vs
      }) : {
        roomName: ds,
        joinOptions: vs
      }
    }
  },
  39486: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ws
    });
    var fs = xs(39488),
      Bs = xs(856),
      Gs = xs(6668),
      Ys = xs(39493),
      Xs = xs(39499),
      rs = xs(39551),
      Es = xs(39501),
      qs = xs(467),
      Ns = xs.n(qs),
      Ks = xs(2807),
      ws = xs(39542),
      Ls = xs(19),
      Vs = xs(16),
      Fs = xs(39508),
      is = xs(39512),
      Os = xs(39517),
      ps = xs(39523),
      us = xs(39531),
      gs = xs(39538),
      es = xs(39540);
    const Rs = new Set(["note"]);
    const Ss = {
      stop: () => Ss,
      fade: () => Ss,
      rate: () => Ss,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ss,
      setPannerAttr: () => Ss,
      setPosition: () => Ss,
      setMuffle: () => Ss
    };
    class bs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new rs.k, this._howl = (0, Xs.countDecodesAs)(new Gs.Howl({
          src: [...(0, fs.w)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = this._howl.play(Ys.d);
        ss && this._howl.loop(!0, ds);
        let xs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ds);
        const fs = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(ds), fs
          },
          fade: (ss, xs, Bs) => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.fade(ss, xs, Bs, ds), fs
          },
          rate: ss => {
            var xs;
            return null === (xs = this.liveHowl()) || void 0 === xs || xs.rate(ss, ds), fs
          },
          stopsAtOnce: () => this._howl.playing(ds) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(ds);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(ds) ? 1e3 * this._howl.duration(ds) / this._howl.rate(ds) : 0,
          getVolume: () => xs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => xs,
          setRelativeVolume: ss => {
            var Bs;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return xs = Vs.c.get("soundOnFromAd") ? ss : 0, null === (Bs = this.liveHowl()) || void 0 === Bs || Bs.volume(Math.min(1, xs * this._volumeMultiplier.getTotalMultipliedVal()), ds), fs
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: xs,
              coneOuterAngle: Bs = 360,
              coneOuterGain: Gs,
              distanceModel: Ys,
              maxDistance: Xs,
              panningModel: rs,
              refDistance: Es,
              rolloffFactor: qs
            } = ss;
            return this._setPannerAttr({
              id: ds,
              coneInnerAngle: xs,
              coneOuterAngle: Bs,
              coneOuterGain: Gs,
              distanceModel: Ys,
              maxDistance: Xs,
              panningModel: rs,
              refDistance: Es,
              rolloffFactor: qs
            }), fs
          },
          setPosition: ss => {
            var xs;
            return null === (xs = this.liveHowl()) || void 0 === xs || xs.pos(ss[2], ss[1], ss[0], ds), fs
          },
          setMuffle: ss => {
            const xs = this.liveHowl();
            return xs && (0, es.b)(xs, ds, ss), fs
          }
        };
        return fs
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ys.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: ds,
          coneInnerAngle: xs = 360,
          coneOuterAngle: fs = 360,
          coneOuterGain: Bs = 0,
          distanceModel: Gs = "inverse",
          maxDistance: Ys = 1e3,
          panningModel: Xs = "HRTF",
          refDistance: rs = ws.g,
          rolloffFactor: Es = 1
        } = ss;
        const qs = this.liveHowl();
        if (null === qs) return;
        qs.pannerAttr({
          coneOuterAngle: fs
        }, ds);
        const Ns = {
          coneInnerAngle: xs,
          coneOuterAngle: fs,
          coneOuterGain: Bs,
          distanceModel: Gs,
          maxDistance: Ys,
          panningModel: Xs,
          refDistance: rs,
          rolloffFactor: Es
        };
        qs.pannerAttr(Ns, ds)
      }
    }
    const Ws = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Fs.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ls.k.subscribe("appManagerUpdated|soundVolume", (ss => {
          const ds = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const xs of ds) xs.setGlobalVolume(ss)
        }))
      }
      play(ss, ds) {
        var xs;
        let Gs, Ys = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (xs = (0, Ks.e)()) || void 0 === xs ? void 0 : xs.I5,
          Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws.f,
          rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ws.g,
          qs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Ls;
        (0, Ks.e)() ? Gs = !!Array.isArray(Ys) || (0, Es.c)(Ys) !== (null === (Ls = (0, Ks.e)()) || void 0 === Ls ? void 0 : Ls.I5): Gs = !1;
        const Vs = (0, fs.l)(ss),
          is = this.loadSound(Gs ? this.spatialSounds : this.stereoSounds, ss);
        if (!Gs) {
          const ss = is.play(qs);
          return ss.setRelativeVolume(ds), ss
        }
        const Os = (0, Ks.e)(),
          ps = Array.isArray(Ys) ? Ys : Os.uH.JR(Ys),
          us = Os.uH.JR(Os.I5);
        if (!ps || Ns().sqrDist(ps, us) > Xs * Xs) return Ss;
        let es;
        if (!qs) {
          if (!this.spatialVoices.admit({
              group: Rs.has(Vs) ? null : (0, Fs.f)(ss),
              loudness: (0, Fs.e)(ds, Ns().FX(ps, us), rs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = es) || void 0 === ss || ss.stop()
              }
            })) return Ss
        }
        return es = is.play(qs), es.setRelativeVolume(ds), es.setPannerAttr({
          refDistance: rs
        }), es.setPosition([ps[0], ps[1] + Bs.e.gV * Bs.e.playerEyeToHeightRatio, ps[2]]), !qs && (0, gs.f)() && (0, gs.e)(Vs, ss, ps[0] - us[0], ps[2] - us[2]), es
      }
      preload(ss) {
        const ds = (0, fs.q)(ss) ? [ss] : (0, fs.z)(ss);
        if (0 === ds.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const xs of ds) this.loadSound(this.stereoSounds, xs)
      }
      preloadAtIdle(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ps.c;
        const xs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const Bs of xs) this.idlePreloads.add(Bs);
        const fs = this.idlePreloadGeneration;
        (0, Os.c)(xs, {
          ...ds,
          Wj: () => fs !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (ds) {
              return Promise.reject(ds)
            }
          }
        })
      }
      loadSound(ss, ds) {
        const xs = ss[ds];
        if (xs) return xs;
        const Bs = this.makeSound(ss, ds);
        for (const Ys of null !== (Gs = (0, fs.t)(ds)) && void 0 !== Gs ? Gs : []) {
          var Gs;
          ss[Ys] || this.makeSound(ss, Ys)
        }
        return Bs
      }
      makeSound(ss, ds) {
        (0, ps.e)(ds);
        const xs = new bs(ds);
        return xs.setGlobalVolume(Vs.c.get("soundVolume")), ss[ds] = xs, xs
      }
      freeSoundsAfterGame() {
        (0, us.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [ds, xs] of Object.entries(ss)) !is.e.has((0, fs.l)(ds)) && xs.loaded() && (xs.unloadOnceIdle(), delete ss[ds])
      }
    }
  },
  39055: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Vs,
      C: () => Fs,
      F: () => is,
      J: () => ps,
      c: () => Bs,
      d: () => ws,
      g: () => Ys,
      k: () => Ls,
      l: () => Os,
      o: () => Ks,
      r: () => us,
      u: () => Gs,
      w: () => qs,
      z: () => Ns
    });
    var fs = xs(2304);
    const Bs = [{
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

    function Gs(ss) {
      return (0, fs.w)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ys(ss, ds) {
      const {
        numLines: xs,
        charsPerLine: fs
      } = Bs[ds];
      return gs(ss, xs, fs, !1)
    }
    const Xs = 7 / 8,
      rs = .25,
      Es = 8;

    function qs(ss, ds) {
      return {
        width: Math.min(ss, Es) - 2 * rs,
        height: Math.min(ds, Es) - 2 * rs
      }
    }

    function Ns(ss, ds, xs) {
      const fs = qs(ss, ds),
        {
          numLines: Gs,
          charsPerLine: Ys
        } = Bs[xs];
      return {
        numLines: Math.max(1, Math.floor(Gs / Xs * fs.height)),
        charsPerLine: Math.max(1, Math.floor(Ys * fs.width))
      }
    }

    function Ks(ss, ds, xs, fs) {
      const {
        numLines: Bs,
        charsPerLine: Gs
      } = Ns(xs, fs, ds);
      return gs(ss, Bs, Gs, !1)
    }
    const ws = 32e3;

    function Ls(ss) {
      return ss.slice(0, ws)
    }
    const Vs = 512e3,
      Fs = 64,
      is = Vs;

    function Os(ss, ds) {
      const xs = Math.max(0, is - ds),
        fs = Math.min(Vs, xs);
      return ss.slice(0, fs)
    }
    const ps = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      WB: {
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

    function us(ss, ds) {
      const {
        numLines: xs,
        charsPerLine: fs
      } = ps[ds];
      return gs(ss, xs, fs, !1)
    }

    function gs(ss, ds, xs, fs, Bs) {
      (Bs || fs) && (ss = ss.slice(0, null !== Bs && void 0 !== Bs ? Bs : ds * xs));
      const Gs = ss.split("\n");
      if (Gs.length > ds && Gs.splice(ds, Gs.length - ds), !fs)
        for (let Ys = 0; Ys < Gs.length; Ys++) {
          const ss = Gs[Ys];
          ss.length > xs && (Gs[Ys] = ss.substring(0, xs), Gs.length < ds && Gs.splice(Ys + 1, 0, ss.substring(xs)))
        }
      return Gs.join("\n")
    }
  },
  39990: (ss, ds, xs) => {
    function fs(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs, rs, Es;
      return ss.name === ds.name && ((null === (xs = ss.attributes) || void 0 === xs || null === (fs = xs.customAttributes) || void 0 === fs ? void 0 : fs.stackKey) === (null === (Bs = ds.attributes) || void 0 === Bs || null === (Gs = Bs.customAttributes) || void 0 === Gs ? void 0 : Gs.stackKey) && (!0 !== (null === (Ys = ss.attributes) || void 0 === Ys || null === (Xs = Ys.customAttributes) || void 0 === Xs ? void 0 : Xs.unstackable) && !0 !== (null === (rs = ds.attributes) || void 0 === rs || null === (Es = rs.customAttributes) || void 0 === Es ? void 0 : Es.unstackable)))
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  11457: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    var fs = xs(11392);
    const Bs = "Air",
      Gs = Object.freeze(new fs.f(Bs, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40110: (ss, ds, xs) => {
    function fs(ss) {
      return ss.includes("Leaf Bed")
    }

    function Bs(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !fs(ss)
    }

    function Gs(ss) {
      return ss.includes(" Strongbed")
    }

    function Ys(ss) {
      return fs(ss) || Bs(ss) || Gs(ss)
    }
    xs.d(ds, {
      c: () => Ys,
      e: () => fs,
      h: () => Gs,
      k: () => Bs
    })
  },
  40106: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(40110),
      Bs = xs(11351);
    const Gs = [],
      Ys = [],
      Xs = [],
      rs = [];
    for (const qs of Object.keys(Bs.k))(0, fs.e)(qs) ? Gs.push(qs) : (0, fs.k)(qs) && Ys.push(qs), (0, fs.h)(qs) && Xs.push(qs), (qs.includes(" Bed Head") || qs.includes(" Strongbed Head")) && rs.push(qs);
    const Es = {
      leafBeds: Gs,
      woolBeds: Ys,
      strongBeds: Xs,
      beds: [...Gs, ...Ys, ...Xs],
      bedHeads: rs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8215: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Bs,
      j: () => rs,
      k: () => Gs,
      l: () => Es,
      p: () => fs,
      r: () => Xs
    });
    let fs = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      Bs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Gs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Xs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      rs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    fs.DEFAULT, fs.BOAT, Bs.SPEED, fs.GLIDER, Gs.DIAMOND, fs.BALLOON, Ys.BLACK, fs.SLEEPING, Xs.ROTATION_4, fs.RIDING_MOB, fs.CAR, rs.MOONSTONE_MINING_DRILL, fs.HOVERCRAFT;
    let Es = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  36612: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);