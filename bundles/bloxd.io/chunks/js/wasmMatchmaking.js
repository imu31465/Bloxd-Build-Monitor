export const id = 76;
export const ids = [76, 185];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  38698: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As,
      g: () => Gs
    });
    fs(35685);
    var Ts = fs(53),
      ws = fs(1600),
      Ds = fs(2147),
      Ks = fs(2192),
      ls = fs(20),
      Fs = fs(3519),
      vs = fs(38704),
      Us = fs(38707),
      Hs = fs(35667),
      as = fs(35681),
      Bs = fs(35691),
      Os = fs(1357);
    const As = (0, Ts.memo)((function() {
      var ss;
      const {
        isTouchScreen: Qs,
        clientEscMenuOptions: fs,
        scriptedCameraFacing: Ds,
        crosshairShownOverride: As,
        crosshairGameView: ys
      } = (0, ls.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), es = (0, Fs.i)("gunshotOrigin"), ns = (0, Ts.useRef)(null), Ns = (0, Ts.useRef)(!1), [cs, Cs] = (0, Ts.useState)(Ms);
      (0, ws.f)("cameraZoomSet", Cs), (0, Ts.useEffect)((() => {
        Cs(Ms())
      }), []);
      const ks = (0, Ks.f)("heldItemAim"),
        Zs = ks.gun,
        Ls = (0, Bs.g)(),
        ds = (0, Ts.useRef)(Ls);
      ds.current = Ls;
      const [ts, rs] = (0, Ts.useState)(!1);
      (0, Ts.useEffect)((() => (0, Us.h)("crosshairAccuracy", Gs)), []), (0, ws.f)("mouseState", (ss => {
        let {
          isDown: Qs
        } = ss;
        Ns.current = Qs, ns.current && (ns.current.style.transform = (0, as.f)(Qs, ds.current.growOnClick)), "shapes" === ds.current.style && rs(Qs)
      }));
      const us = (0, Hs.c)(Qs, fs.touchActionButtons);
      return (null !== (ss = (0, vs.d)(ys, As)) && void 0 !== ss ? ss : (0, vs.i)(ks, cs > 1, us, es)) ? "movement" === Ds || "cursor" === Ds ? null : (0, Os.jsxs)(Os.Fragment, {
        children: [Zs && (0, Os.jsx)(hs, {
          custom: Ls.forGuns && "shapes" === Ls.style ? Ls : null,
          touch: Qs
        }), !Zs && (0, Os.jsx)(as.e, {
          settings: Ls,
          touch: Qs,
          pressRef: ns,
          pressed: "shapes" === Ls.style ? ts : Ns.current
        })]
      }) : null
    }));

    function Ms() {
      return Ds.gameBridge.lookup("cameraZoom", null)
    }
    const ys = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      es = {
        current: null
      },
      ns = {
        current: null
      };
    let Ns = 0,
      cs = 0;

    function Gs(ss) {
      cs = ss, ys[0].current || es.current || ns.current ? ks(ss) : Ns = ss
    }

    function Cs(ss) {
      return ((0, vs.e)(ss) - (0, vs.e)(0)) * window.innerHeight / 100
    }

    function ks(ss) {
      var Qs;
      if (null === (Qs = ns.current) || void 0 === Qs || Qs.call(ns, Cs(ss)), ys[0].current) {
        const Qs = `${(0,vs.e)(ss)}vh`;
        ys[0].current.style.transform = `translateX(calc(0px - ${Qs}))`, ys[1].current.style.transform = `translateX(calc(0px + ${Qs}))`, ys[2].current.style.transform = `translateY(calc(0px - ${Qs}))`, ys[3].current.style.transform = `translateY(calc(0px + ${Qs}))`
      }
      es.current && (es.current.style.filter = `blur(${Math.round(ss/10)}px)`)
    }

    function hs(ss) {
      let {
        custom: Qs,
        touch: fs
      } = ss;
      const Ds = (0, ws.i)("aimingOverlay", "none"),
        Ks = "1.2vh",
        ls = "0.3vh";
      (0, Ts.useEffect)((() => {
        Ns && ks(Ns)
      }), []);
      const Fs = (0, Ts.useRef)(null !== Qs);
      return (0, Ts.useLayoutEffect)((() => {
        var ss;
        Qs ? null === (ss = ns.current) || void 0 === ss || ss.call(ns, Cs(cs)) : Fs.current && ks(cs);
        Fs.current = null !== Qs
      }), [Qs]), (0, Os.jsxs)(Os.Fragment, {
        children: ["sniper" === Ds && (0, Os.jsxs)("div", {
          ref: es,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Os.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Os.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Os.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Os.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Os.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Ds ? 0 : 1
          },
          children: [Qs && (0, Os.jsx)(as.e, {
            settings: Qs,
            touch: fs,
            spreadRef: ns
          }), !Qs && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ks,
                height: ls,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ys[0]
            }), (0, Os.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ks,
                height: ls,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ys[1]
            }), (0, Os.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ls,
                height: Ks,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ys[2]
            }), (0, Os.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ls,
                height: Ks,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ys[3]
            })]
          })]
        })]
      })
    }
  },
  35681: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => As,
      f: () => Os
    });
    fs(35685);
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(35676);

    function ls(ss, Qs) {
      return Math.max(1, Math.round(ss * Qs))
    }

    function Fs(ss, Qs) {
      const fs = Qs * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Ts = function(ss, Qs) {
          if (ss.lines) return ls(ss.lineThickness, Qs) % 2;
          if (ss.dot) return ls(ss.dotSize, Qs) % 2;
          return vs(ss, Qs) % 2
        }(ss, Qs),
        ws = Us(ss.lineThickness * fs, Ts),
        Ds = ls(ss.lineLength, fs),
        Ks = Math.round(ss.gap * fs),
        Fs = ss.outline > 0 ? ls(ss.outline, fs) : 0,
        as = [];
      if (ss.lines && (as.push({
          x: ws + Ks,
          y: 0,
          w: Ds,
          h: ws,
          arm: "right"
        }), as.push({
          x: -Ks - Ds,
          y: 0,
          w: Ds,
          h: ws,
          arm: "left"
        }), as.push({
          x: 0,
          y: ws + Ks,
          w: ws,
          h: Ds,
          arm: "down"
        }), ss.tStyle || as.push({
          x: 0,
          y: -Ks - Ds,
          w: ws,
          h: Ds,
          arm: "up"
        }), 0 === Ks && as.push({
          x: 0,
          y: 0,
          w: ws,
          h: ws
        })), ss.dot) {
        const Qs = Us(ss.dotSize * fs, Ts),
          Ds = ss.lines && 0 === Ks && ss.dotSize > ss.lineThickness ? Math.max(Qs, ws + 2) : Qs,
          ls = (ws - Ds) / 2;
        as.push({
          x: ls,
          y: ls,
          w: Ds,
          h: Ds
        })
      }
      const Bs = as.map((ss => ({
        ...ss,
        x: ss.x - Fs,
        y: ss.y - Fs,
        w: ss.w + 2 * Fs,
        h: ss.h + 2 * Fs
      })));
      let Os = null,
        As = null;
      if (ss.circle) {
        const Qs = ls(ss.circleThickness, fs),
          Ds = function(ss, Qs) {
            return ss + (ss % 2 === Qs ? 0 : 1)
          }(vs(ss, fs), Ts),
          Ks = (ws - Ds) / 2;
        Os = Hs(Ks, Ds, Qs), Fs > 0 && (As = Hs(Ks - Fs, Ds + 2 * Fs, Qs + 2 * Fs))
      }
      return {
        cell: ws,
        fills: as,
        outlines: Fs > 0 ? Bs : [],
        ring: Os,
        ringOutline: As
      }
    }

    function vs(ss, Qs) {
      return Math.round(ss.circleRadius * Qs * 2 + ls(ss.circleThickness, Qs))
    }

    function Us(ss, Qs) {
      return Math.max(2 - Qs, 2 * Math.round((ss - Qs) / 2) + Qs)
    }

    function Hs(ss, Qs, fs) {
      const Ts = 2 * fs >= Qs - 1;
      return {
        x: ss,
        y: ss,
        size: Qs,
        border: Math.min(fs, Math.floor(Qs / 2)),
        filled: Ts
      }
    }
    var as = fs(1357);
    const Bs = 1.4;

    function Os(ss, Qs) {
      return ss && Qs ? `scale(${Bs})` : "scale(1)"
    }

    function As(ss) {
      return "classic" === ss.settings.style ? (0, as.jsx)(es, {
        ...ss
      }) : (0, as.jsx)(hs, {
        ...ss
      })
    }
    const Ms = .125;

    function ys(ss, Qs) {
      const fs = {};
      if (ss.color !== Ks.g.color && (fs.color = (0, Ks.k)(ss.color)), ss.opacity !== Ks.g.opacity && (fs.opacity = ss.opacity / 100), ss.outline !== Ks.g.outline || ss.outlineColor !== Ks.g.outlineColor) {
        const Qs = ss.outline,
          Ts = (0, Ks.k)(ss.outlineColor);
        fs.textShadow = Qs > 0 ? `-${Qs}px 0 ${Ts}, 0 ${Qs}px ${Ts}, ${Qs}px 0 ${Ts}, 0 -${Qs}px ${Ts}` : "none"
      }
      if (ss.size !== Ks.g.size) {
        const Ts = ss.size / 100;
        fs.fontSize = Qs ? `calc(max(1.3rem, 18px) * ${Ts})` : `calc(1.3rem * ${Ts})`, fs.marginTop = `-${Ms}em`, fs.transformOrigin = `50% calc(50% + ${Ms}em)`
      }
      return fs
    }

    function es(ss) {
      let {
        settings: Qs,
        touch: fs,
        inPreview: Ts,
        inEditor: Ds,
        pressed: Ks = !1,
        pressRef: ls
      } = ss;
      return (0, as.jsx)("div", {
        className: ws()("Crosshair", {
          Touch: fs,
          CrosshairInPreview: Ts,
          CrosshairInEditor: Ds || Ts
        }),
        ref: ls,
        style: {
          transform: Os(Ks, Qs.growOnClick),
          ...ys(Qs, fs)
        },
        children: "+"
      })
    }

    function ns(ss, Qs) {
      return ss / Qs + "px"
    }

    function Ns(ss, Qs, fs, Ts) {
      return {
        ...Cs(ss, Qs, fs),
        width: ns(ss.w, fs),
        height: ns(ss.h, fs),
        background: Ts
      }
    }

    function cs(ss, Qs, fs) {
      return {
        left: ns(ss.x, Qs),
        top: ns(ss.y, Qs),
        width: ns(ss.size, Qs),
        height: ns(ss.size, Qs),
        borderWidth: ns(ss.border, Qs),
        borderColor: fs,
        background: ss.filled ? fs : void 0
      }
    }
    const Gs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Cs(ss, Qs, fs) {
      const [Ts, ws] = ss.arm ? Gs[ss.arm] : [0, 0], Ds = Math.round(Qs * fs);
      return {
        left: ns(ss.x + Ts * Ds, fs),
        top: ns(ss.y + ws * Ds, fs)
      }
    }

    function ks(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function hs(ss) {
      let {
        settings: Qs,
        inPreview: fs,
        inEditor: Ts,
        pressed: ls = !1,
        spread: vs,
        spreadRef: Us
      } = ss;
      const Hs = (0, Ds.useRef)(null),
        {
          box: Os,
          dpr: As
        } = function(ss) {
          const [Qs, fs] = (0, Ds.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ds.useLayoutEffect)((() => {
            const Qs = ss.current;
            if (!Qs) return;
            const Ts = () => {
              const ss = Qs.getBoundingClientRect(),
                Ts = window.devicePixelRatio || 1;
              fs((Qs => Qs.dpr === Ts && Qs.box.left === ss.left && Qs.box.top === ss.top && Qs.box.width === ss.width && Qs.box.height === ss.height ? Qs : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: Ts
              }))
            };
            Ts();
            const ws = new ResizeObserver(Ts);
            return ws.observe(Qs), window.addEventListener("resize", Ts), window.addEventListener("scroll", Ts, !0), () => {
              ws.disconnect(), window.removeEventListener("resize", Ts), window.removeEventListener("scroll", Ts, !0)
            }
          }), [ss]), Qs
        }(Hs),
        Ms = (0, Ds.useRef)(As);
      Ms.current = As;
      const ys = Fs(Qs, As, ls && Qs.growOnClick ? Bs : 1),
        es = function(ss, Qs, fs) {
          const Ts = Math.round((ss.left + ss.width / 2) * fs - Qs / 2),
            ws = Math.round((ss.top + ss.height / 2) * fs - Qs / 2);
          return {
            x: Ts / fs - ss.left,
            y: ws / fs - ss.top
          }
        }(Os, ys.cell, As),
        ns = (0, Ks.k)(Qs.color),
        Gs = (0, Ks.k)(Qs.outlineColor),
        hs = (0, Ds.useRef)(0);
      (0, Ds.useLayoutEffect)((() => {
        if (Us) return Us.current = ss => {
          var Qs;
          hs.current = ss, null === (Qs = Hs.current) || void 0 === Qs || Qs.querySelectorAll("[data-arm]").forEach((Qs => {
            Object.assign(Qs.style, Cs(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Qs), ss, Ms.current))
          }))
        }, () => {
          Us.current = null
        }
      }), [Us]);
      const Zs = null !== vs && void 0 !== vs ? vs : hs.current;
      return (0, as.jsx)("div", {
        ref: Hs,
        className: ws()("CrosshairShapes", {
          CrosshairInPreview: fs,
          CrosshairInEditor: Ts || fs,
          CrosshairSpreads: void 0 !== Us
        }),
        children: (0, as.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: es.x,
            top: es.y,
            opacity: Qs.opacity / 100
          },
          children: (0, as.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ys.ringOutline && (0, as.jsx)("div", {
              className: "CrosshairRing",
              style: cs(ys.ringOutline, As, Gs)
            }), ys.outlines.map(((ss, Qs) => (0, as.jsx)("div", {
              className: "CrosshairPart",
              ...ks(ss),
              style: Ns(ss, Zs, As, Gs)
            }, `o${Qs}`))), ys.ring && (0, as.jsx)("div", {
              className: "CrosshairRing",
              style: cs(ys.ring, As, ns)
            }), ys.fills.map(((ss, Qs) => (0, as.jsx)("div", {
              className: "CrosshairPart",
              ...ks(ss),
              style: Ns(ss, Zs, As, ns)
            }, `f${Qs}`)))]
          })
        })
      })
    }
  },
  35687: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      f: () => Ms,
      j: () => As
    });
    var Ts = fs(35676);
    const ws = "XH1-",
      Ds = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ks = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ls = ["color", "outlineColor"],
      Fs = 1 + 3 * ls.length + Ks.length + 1,
      vs = Math.ceil(8 * Fs / Math.log2(62)),
      Us = ws.length + vs;

    function Hs(ss) {
      let Qs = 90;
      for (const fs of ss) Qs = 31 * Qs + fs & 255;
      return Qs
    }
    const as = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Bs = BigInt(as.length);

    function Os(ss, Qs) {
      let fs = 0n;
      for (const ws of ss) {
        const ss = as.indexOf(ws);
        if (ss < 0) return null;
        fs = fs * Bs + BigInt(ss)
      }
      if (fs >> BigInt(8 * Qs) !== 0n) return null;
      const Ts = [];
      for (let ws = 0; ws < Qs; ws++) Ts.unshift(Number(0xffn & fs)), fs >>= 8n;
      return Ts
    }

    function As(ss) {
      let Qs = "shapes" === ss.style ? 1 : 0;
      Ds.forEach(((fs, Ts) => {
        ss[fs] && (Qs |= 1 << Ts + 1)
      }));
      const fs = [Qs];
      for (const ws of ls) {
        const Qs = (0, Ts.j)(ws, ss[ws]);
        fs.push(Qs >> 16 & 255, Qs >> 8 & 255, 255 & Qs)
      }
      for (const ws of Ks) {
        const {
          min: Qs,
          step: Ds
        } = Ts.d[ws];
        fs.push(Math.round(((0, Ts.j)(ws, ss[ws]) - Qs) / Ds))
      }
      return fs.push(Hs(fs)), ws + function(ss, Qs) {
        let fs = 0n;
        for (const ws of ss) fs = fs << 8n | BigInt(ws);
        let Ts = "";
        for (let ws = 0; ws < Qs; ws++) Ts = as[Number(fs % Bs)] + Ts, fs /= Bs;
        return Ts
      }(fs, vs)
    }

    function Ms(ss) {
      for (const Qs of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${vs}})`, "gi"))) {
        const ss = ys(Os(Qs[1], Fs));
        if (ss) return ss
      }
      return null
    }

    function ys(ss) {
      if (!ss || ss.length !== Fs || Hs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Qs = ss[0],
        fs = {
          ...Ts.g,
          style: 1 & Qs ? "shapes" : "classic"
        };
      Ds.forEach(((ss, Ts) => {
        fs[ss] = 0 !== (Qs & 1 << Ts + 1)
      }));
      let ws = 1;
      for (const Ts of ls) fs[Ts] = ss[ws] << 16 | ss[ws + 1] << 8 | ss[ws + 2], ws += 3;
      for (const Ds of Ks) {
        const {
          min: Qs,
          step: Ks
        } = Ts.d[Ds];
        fs[Ds] = (0, Ts.j)(Ds, Qs + ss[ws] * Ks), ws++
      }
      return fs
    }
  },
  35676: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => ws,
      j: () => Ds,
      k: () => vs,
      o: () => Fs,
      p: () => Us,
      r: () => ls,
      s: () => Ks
    });
    const Ts = {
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
      ws = Object.freeze({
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

    function Ds(ss, Qs) {
      var fs;
      const {
        min: Ds,
        max: Ks,
        step: ls
      } = Ts[ss];
      if (!Number.isFinite(Qs)) return ws[ss];
      const Fs = (null !== (fs = String(ls).split(".")[1]) && void 0 !== fs ? fs : "").length,
        vs = Number((Math.round(Qs / ls) * ls).toFixed(Fs));
      return Math.min(Ks, Math.max(Ds, vs))
    }

    function Ks(ss, Qs, fs) {
      const Ts = "number" === typeof fs ? Ds(Qs, fs) : fs;
      return {
        ...ss,
        [Qs]: Ts
      }
    }

    function ls(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ws).every((Ts => fs.includes(Ts) || ss[Ts] === Qs[Ts]))
    }

    function Fs(ss) {
      return ls(ss, ws)
    }

    function vs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function Us(ss) {
      const Qs = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Qs ? parseInt(Qs[1], 16) : null
    }
  },
  35691: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      g: () => as
    });
    var Ts = fs(53),
      ws = fs(34),
      Ds = fs(35687),
      Ks = fs(35676);
    const ls = "crosshairCode";
    let Fs = null;
    const vs = new Set;

    function Us() {
      if (null === Fs) {
        var ss;
        const Qs = ws.k.getItem(ls);
        Fs = null !== (ss = "string" === typeof Qs ? (0, Ds.f)(Qs) : null) && void 0 !== ss ? ss : Ks.g
      }
      return Fs
    }

    function Hs(ss) {
      Fs = ss, (0, Ks.o)(ss) ? ws.k.removeItem(ls) : ws.k.setItem(ls, (0, Ds.j)(ss));
      for (const Qs of vs) Qs()
    }

    function as() {
      const [ss, Qs] = (0, Ts.useState)(Us);
      return (0, Ts.useEffect)((() => {
        const ss = () => {
          Qs(Us())
        };
        return ss(), fs = ss, vs.add(fs), () => {
          vs.delete(fs)
        };
        var fs
      }), []), ss
    }
  },
  10371: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ks
    });
    var Ts = fs(179);
    class ws {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Qs)
      }
      marked() {
        return Ts.Q.flatMap((ss => {
          var Qs;
          const fs = null !== (Qs = this.marks.get(ss)) && void 0 !== Qs ? Qs : Ds.marks.get(ss);
          return void 0 === fs ? [] : [
            [ss, fs]
          ]
        }))
      }
    }
    const Ds = new ws;

    function Ks(ss) {
      Ds.mark(ss)
    }
  },
  38704: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts) {
      return !(fs && !ss.aimable) && (!Qs || ss.gun && "head" !== Ts)
    }

    function ws(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Ds(ss, Qs) {
      return !ss && Qs
    }
    fs.d(Qs, {
      d: () => Ds,
      e: () => ws,
      i: () => Ts
    })
  },
  38707: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => Ks
    });
    let Ts = null;
    const ws = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ds = {
        crosshairAccuracy: ss => {
          const Qs = ws.crosshairAccuracy.at(-1);
          Qs ? Qs.hook(ss) : Ts = ss
        },
        turnDamageIndicators: ss => {
          var Qs;
          null === (Qs = ws.turnDamageIndicators.at(-1)) || void 0 === Qs || Qs.hook(ss)
        },
        turnSoundCues: ss => {
          var Qs;
          null === (Qs = ws.turnSoundCues.at(-1)) || void 0 === Qs || Qs.hook(ss)
        }
      };

    function Ks(ss, Qs) {
      const fs = {
          hook: Qs
        },
        Ks = ws[ss];
      if (Ks.push(fs), "crosshairAccuracy" === ss && null !== Ts) {
        const ss = Ts;
        Ts = null, Ds.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Ks.indexOf(fs); - 1 !== ss && Ks.splice(ss, 1)
      }
    }

    function ls() {
      return Ds
    }
  },
  35667: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    var Ts = fs(20);

    function ws(ss, Qs) {
      return ss && !Qs
    }

    function Ds() {
      return ws(Ts.d.get("isTouchScreen"), Ts.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  38455: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => vs,
      e: () => Ks,
      g: () => ls
    });
    var Ts = fs(641),
      ws = fs(2438);

    function Ds(ss) {
      return ss === (0, ws.h)().Jm ? (0, ws.h)().qm : ss
    }

    function Ks(ss, Qs) {
      const fs = Ds(Qs);
      return String(fs) === String(ss.qm) ? ss.qm : fs
    }

    function ls(ss) {
      return !(0, Ts.O)(ss) && Ds(ss) === (0, ws.h)().qm
    }
    const Fs = "gravity";

    function vs() {
      return (0, ws.h)().physics[Fs][1]
    }
  },
  38537: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      InGameUi: () => hs.d,
      LobbyLeaderboard: () => rs.d,
      loadCharacterCustomisationUI: () => us,
      loadCharacterPreview: () => Is,
      loadGameAheadOfCode: () => ts,
      matchmakeAndPlay: () => ms,
      matchmakeForAhead: () => ls.f,
      setUpGame: () => ps
    });
    var Ts = fs(1324),
      ws = fs(155),
      Ds = fs(20),
      Ks = fs(38546),
      ls = fs(38555),
      Fs = fs(2169),
      vs = fs(38575);

    function Us() {
      return !1 !== Fs.b.get("canCustomiseChar")
    }
    let Hs = !1;
    var as = fs(1461),
      Bs = fs(5750),
      Os = fs(1326),
      As = fs(245),
      Ms = fs(5092),
      ys = fs(5746),
      es = fs(10368);

    function ns() {
      return function(ss) {
        var Qs;
        return !0 !== (null === ss || void 0 === ss ? void 0 : ss.saveData) && !/2g$/.test(null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.effectiveType) && void 0 !== Qs ? Qs : "")
      }(navigator.connection)
    }

    function Ns() {
      return {
        joinStarted: ys.c,
        language: Os.e.get().getCurrentLanguageCode()
      }
    }

    function cs() {
      return new Promise((ss => {
        (0, Bs.t)(ss)
      }))
    }

    function Gs() {
      (0, ys.c)() || (0, es.loadWasmPlayAhead)().catch((ss => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ss)
      }))
    }
    var Cs = fs(4924),
      ks = fs(854);
    var hs = fs(38591),
      Zs = fs(318),
      Ls = fs(5309);
    let ds = null;

    function ts(ss, Qs) {
      (ds ??= (0, Ls.k)(Zs.r).then((ss => !0 === ss), (() => !1)), ds).then((async fs => {
        if (!fs || !Qs()) return;
        const Ts = await (0, es.loadWasmPlay)();
        Qs() && Ts.loadGameAheadOfCode(ss, Qs)
      })).catch((() => {}))
    }
    var rs = fs(38975);

    function us() {
      return fs.e(259).then((() => fs(54079)))
    }

    function Is() {
      return fs.e(615).then((() => fs(54087)))
    }
    async function ps() {
      return await async function() {
        if ((0, Bs.h)()) {
          if (ns()) try {
            await (0, Bs.s)("wasm loads ahead");
            const ss = await (0, es.importClientLoad)();
            await Promise.race([ss.startLoadAheadOfJoin(Ns()), cs()]), await (0, Bs.s)("wasm previews");
            const {
              pagePreviews: Qs
            } = await Promise.all([fs.e(173), fs.e(92), fs.e(227), fs.e(246), fs.e(157), fs.e(154), fs.e(251), fs.e(250), fs.e(226), fs.e(51), fs.e(249), fs.e(73)]).then((() => fs(54103)));
            Qs().prefetch((0, Bs.h)() ? Bs.s : void 0)
          } catch (ss) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ss)
          }
          await cs()
        }
      }(), (0, es.loadWasmPreviews)()
    }
    Hs || (Hs = !0, document.addEventListener("keydown", (ss => {
      (0, vs.d)(ss, Us)
    }))), ns() && (0, Ms.f)((() => {
      (0, ys.c)() || (0, es.importClientLoad)().then((async ss => {
        if ((0, ys.c)()) return;
        const Qs = ss.startLoadAheadOfJoin(Ns());
        (0, As.c)((() => {
          (0, ys.c)() || ss.probeWebgl2AheadOfJoin()
        })), await Qs, (0, As.c)(Gs)
      }), (ss => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ss)
      }))
    }));
    const xs = Ds.d.get("router");
    null === xs ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ss(Qs) {
      if ((0, ks.f)(Qs.state.location.pathname)) return void(0, es.loadWasmPlay)().catch((() => {}));
      const fs = Qs.subscribe((Ts => {
        (0, ks.f)(Ts.location.pathname) && (fs(), (0, Cs.g)().then((() => {
          ss(Qs)
        })))
      }))
    }(xs), (0, Ks.e)();
    const qs = (0, ls.b)((async function(ss, Qs) {
      let {
        place: fs,
        userContext: Ds,
        direct: Ks,
        matchedAt: ls,
        rematch: Fs
      } = ss;
      const vs = Ks ? 1 / 0 : ls;
      let Us;
      try {
        Us = await (0, es.loadWasmPlay)()
      } catch (Hs) {
        return console.error("The wasm client did not load:", Hs), (0, as.m)({
          websocketUrl: null
        }), Ts.d.errorWithCode(String(Hs), ws.h.CONNECT_TO_GAME_SERVER, {
          error: Hs,
          severity: Qs.aborted ? "low" : "medium",
          wQ: Qs.aborted
        })
      }
      return Us.playWasmGame({
        userContext: Ds,
        place: fs,
        matchedAt: vs,
        rematch: Fs
      }, Qs)
    }));

    function ms() {
      return (0, es.loadWasmPlay)().catch((() => {})), qs(...arguments)
    }
  },
  10368: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      importClientLoad: () => Hs,
      loadWasmPlay: () => Os,
      loadWasmPlayAhead: () => As,
      loadWasmPreviews: () => Ms
    });
    var Ts = fs(4600),
      ws = fs(3121),
      Ds = fs(2369),
      Ks = fs(5729),
      ls = fs(5045),
      Fs = fs(5746),
      vs = fs(10371);
    let Us = null;

    function Hs() {
      return Promise.all([fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(254), fs.e(72)]).then((() => fs(43069)))
    }

    function as() {
      return Promise.all([fs.e(89), fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(226), fs.e(182), fs.e(249), fs.e(104), fs.e(235), fs.e(254), fs.e(77)]).then((() => fs(43095)))
    }

    function Bs() {
      Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(106), fs.e(103), fs.e(313), fs.e(216), fs.e(287), fs.e(252), fs.e(235), fs.e(56)]).then((() => fs(43237))).catch((() => {}))
    }

    function Os() {
      return Ks.e.cancelDownloadForJoin(), (0, ls.e)(), (0, ws.e)(), (0, Fs.f)(), (0, Ds.i)(), Bs(), Hs().then((ss => {
        let {
          startJoinLoad: Qs
        } = ss;
        Qs()
      }), (() => {})), Us ??= as().then((ss => ((0, vs.e)("phase_chunk"), ss.startWasmPlay(), (0, vs.e)("phase_start"), ss.followPageUiPack((ss => {
        Ts.d.showGamePack(ss)
      })), ss)), (ss => {
        throw Us = null, ss
      })), Us
    }

    function As() {
      return Bs(), fs.e(127).then((() => fs(43269))).catch((() => {})), as().then((() => {
        (0, vs.e)("phase_chunk")
      }))
    }

    function Ms() {
      return as().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  38565: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      f: () => Us,
      h: () => Bs,
      l: () => Hs
    });
    var Ts = fs(351),
      ws = fs(694),
      Ds = fs(709),
      Ks = fs(34);
    const ls = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fs = "playSessionGameNameWithVariation",
      vs = "wasMatchmakePlayer";

    function Us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      (0, Ds.g)(ss, ls)
    }

    function Hs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).setItem(vs, !0)
    }

    function as() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      return (0, Ds.d)(ss, ls)
    }

    function Bs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.o;
      const fs = (0, Ds.d)(Qs, ls),
        Us = function(ss) {
          const Qs = ss.getItem(Fs);
          return "string" !== typeof Qs ? null : Qs
        }(Qs),
        Hs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).getItem(vs)
        }(Qs);
      let as;
      return as = null !== fs && null !== Us && (0, Ds.e)(Qs, ls) && function(ss, Qs, fs) {
          const ws = (0, Ts.kc)(ss),
            Ds = (0, Ts.kc)(Qs),
            Ks = (0, Ts.ec)(ss),
            ls = (0, Ts.ec)(Qs);
          return !(ws !== Ds || !fs) || ws === Ds && Ks === ls
        }(Us, ss, Hs) ? fs : (0, ws.h)(), (0, Ds.i)(Qs, ls, as), Qs.setItem(Fs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).removeItem(vs)
        }(Qs), as
    }
  },
  38562: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => cs,
      g: () => Gs
    });
    var Ts = fs(1132),
      ws = fs(202),
      Ds = fs(349),
      Ks = fs(649),
      ls = fs(351),
      Fs = fs(1141),
      vs = fs(676),
      Us = fs(722),
      Hs = fs(5577),
      as = fs(101),
      Bs = fs(128),
      Os = fs(1921),
      As = fs(109),
      Ms = fs(38565),
      ys = fs(34),
      es = fs(701),
      ns = fs(656),
      Ns = fs(38164);

    function cs() {
      var ss, Qs;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Qs = navigator.language) && void 0 !== Qs ? Qs : "none"], "en-Gb"]
    }

    function Gs(ss, Qs, fs, Gs, Cs) {
      const ks = (0, Ts.i)(Qs) ? (0, Ts.m)(Qs) : null,
        hs = ss.isLoggedIn() && void 0 !== (0, ws.b)(Ds.q, Bs.siteUsed) ? (0, ns.g)() : null,
        Zs = {
          cookies: (0, Os.getAllCookiesForGameNameWithVariation)(Qs),
          isMobile: (0, as.isMobile)(),
          isUsingCustomGameTexturePack: null !== ks && Cs(ks),
          generalCookies: {
            joinDiscord: !!ys.k.getItem("DiscordPressed"),
            newGo: Hs.c,
            ...ss.getMetricsCookies(),
            trafficCode: Gs,
            compliance: as.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, as.getBrowserName)(),
            version: (0, as.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, as.getPlatformType)(),
            deviceType: (0, As.d)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: fs,
          languages: cs(),
          version: Ks.d,
          siteUsed: Bs.siteUsed,
          subsiteUsed: Bs.subsiteUsed,
          playSessionId: (0, Ms.h)(Qs),
          visitSessionId: (0, es.getVisitSessionId)(),
          clientReason: vs.w.reason,
          budgetBasis: (0, Ns.f)(),
          ...null !== Us.w && {
            diagClaim: Us.w.claimId
          },
          ...null !== hs && {
            webGpuLoss: hs
          }
        };
      return null !== ks && (0, ls.Vc)(ks) ? (Zs.lobbyName = (0, Ts.h)(ks, (0, Ts.l)(Qs), fs), {
        roomName: `classic_${Fs.e}`,
        joinOptions: Zs
      }) : {
        roomName: Qs,
        joinOptions: Zs
      }
    }
  },
  38428: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => hs
    });
    var Ts = fs(38435),
      ws = fs(192),
      Ds = fs(5988),
      Ks = fs(38442),
      ls = fs(38450),
      Fs = fs(38494),
      vs = fs(38455),
      Us = fs(363),
      Hs = fs.n(Us),
      as = fs(2438),
      Bs = fs(38489),
      Os = fs(28),
      As = fs(20),
      Ms = fs(38458),
      ys = fs(38461),
      es = fs(38470),
      ns = fs(38472),
      Ns = fs(38480),
      cs = fs(38487);
    const Gs = new Set(["note"]);
    const Cs = {
      stop: () => Cs,
      fade: () => Cs,
      rate: () => Cs,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Cs,
      setPannerAttr: () => Cs,
      setPosition: () => Cs
    };
    class ks {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Fs.j, this._howl = (0, ls.countDecodesAs)(new Ds.Howl({
          src: [...(0, Ts.x)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = this._howl.play(Ks.c);
        ss && this._howl.loop(!0, Qs);
        let fs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Qs);
        const Ts = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Qs), Ts
          },
          fade: (ss, fs, ws) => {
            var Ds;
            return null === (Ds = this.liveHowl()) || void 0 === Ds || Ds.fade(ss, fs, ws, Qs), Ts
          },
          rate: ss => {
            var fs;
            return null === (fs = this.liveHowl()) || void 0 === fs || fs.rate(ss, Qs), Ts
          },
          stopsAtOnce: () => this._howl.playing(Qs) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Qs);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Qs) ? 1e3 * this._howl.duration(Qs) / this._howl.rate(Qs) : 0,
          getVolume: () => fs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => fs,
          setRelativeVolume: ss => {
            var ws;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return fs = As.d.get("soundOnFromAd") ? ss : 0, null === (ws = this.liveHowl()) || void 0 === ws || ws.volume(Math.min(1, fs * this._volumeMultiplier.getTotalMultipliedVal()), Qs), Ts
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: fs,
              coneOuterAngle: ws = 360,
              coneOuterGain: Ds,
              distanceModel: Ks,
              maxDistance: ls,
              panningModel: Fs,
              refDistance: vs,
              rolloffFactor: Us
            } = ss;
            return this._setPannerAttr({
              id: Qs,
              coneInnerAngle: fs,
              coneOuterAngle: ws,
              coneOuterGain: Ds,
              distanceModel: Ks,
              maxDistance: ls,
              panningModel: Fs,
              refDistance: vs,
              rolloffFactor: Us
            }), Ts
          },
          setPosition: ss => {
            var fs;
            return null === (fs = this.liveHowl()) || void 0 === fs || fs.pos(ss[2], ss[1], ss[0], Qs), Ts
          }
        };
        return Ts
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ks.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Qs,
          coneInnerAngle: fs = 360,
          coneOuterAngle: Ts = 360,
          coneOuterGain: ws = 0,
          distanceModel: Ds = "inverse",
          maxDistance: Ks = 1e3,
          panningModel: ls = "HRTF",
          refDistance: Fs = Bs.e,
          rolloffFactor: vs = 1
        } = ss;
        const Us = this.liveHowl();
        if (null === Us) return;
        Us.pannerAttr({
          coneOuterAngle: Ts
        }, Qs);
        const Hs = {
          coneInnerAngle: fs,
          coneOuterAngle: Ts,
          coneOuterGain: ws,
          distanceModel: Ds,
          maxDistance: Ks,
          panningModel: ls,
          refDistance: Fs,
          rolloffFactor: vs
        };
        Us.pannerAttr(Hs, Qs)
      }
    }
    const hs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ms.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Os.k.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Qs = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const fs of Qs) fs.setGlobalVolume(ss)
        }))
      }
      play(ss, Qs) {
        var fs;
        let Ds, Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (fs = (0, as.h)()) || void 0 === fs ? void 0 : fs.qm,
          ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bs.d,
          Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Bs.e,
          Us = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Os;
        (0, as.h)() ? Ds = !!Array.isArray(Ks) || (0, vs.c)(Ks) !== (null === (Os = (0, as.h)()) || void 0 === Os ? void 0 : Os.qm): Ds = !1;
        const As = (0, Ts.k)(ss),
          ys = this.loadSound(Ds ? this.spatialSounds : this.stereoSounds, ss);
        if (!Ds) {
          const ss = ys.play(Us);
          return ss.setRelativeVolume(Qs), ss
        }
        const es = (0, as.h)(),
          ns = Array.isArray(Ks) ? Ks : es.YC.oN(Ks),
          Ns = es.YC.oN(es.qm);
        if (!ns || Hs().sqrDist(ns, Ns) > ls * ls) return Cs;
        let ks;
        if (!Us) {
          if (!this.spatialVoices.admit({
              group: Gs.has(As) ? null : (0, Ms.f)(ss),
              loudness: (0, Ms.c)(Qs, Hs().NF(ns, Ns), Fs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = ks) || void 0 === ss || ss.stop()
              }
            })) return Cs
        }
        return ks = ys.play(Us), ks.setRelativeVolume(Qs), ks.setPannerAttr({
          refDistance: Fs
        }), ks.setPosition([ns[0], ns[1] + ws.i.Dy * ws.i.playerEyeToHeightRatio, ns[2]]), !Us && (0, cs.k)() && (0, cs.g)(As, ss, ns[0] - Ns[0], ns[2] - Ns[2]), ks
      }
      preload(ss) {
        const Qs = (0, Ts.q)(ss) ? [ss] : (0, Ts.B)(ss);
        if (0 === Qs.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const fs of Qs) this.loadSound(this.stereoSounds, fs)
      }
      preloadAtIdle(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.e;
        const fs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const ws of fs) this.idlePreloads.add(ws);
        const Ts = this.idlePreloadGeneration;
        (0, es.d)(fs, {
          ...Qs,
          wQ: () => Ts !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Qs) {
              return Promise.reject(Qs)
            }
          }
        })
      }
      loadSound(ss, Qs) {
        const fs = ss[Qs];
        if (fs) return fs;
        const ws = this.makeSound(ss, Qs);
        for (const Ks of null !== (Ds = (0, Ts.u)(Qs)) && void 0 !== Ds ? Ds : []) {
          var Ds;
          ss[Ks] || this.makeSound(ss, Ks)
        }
        return ws
      }
      makeSound(ss, Qs) {
        (0, ns.g)(Qs);
        const fs = new ks(Qs);
        return fs.setGlobalVolume(As.d.get("soundVolume")), ss[Qs] = fs, fs
      }
      freeSoundsAfterGame() {
        (0, Ns.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Qs, fs] of Object.entries(ss)) !ys.e.has((0, Ts.k)(Qs)) && fs.loaded() && (fs.unloadOnceIdle(), delete ss[Qs])
      }
    }
  },
  38009: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Gs,
      g: () => Ls,
      j: () => ds,
      m: () => ts
    });
    var Ts = fs(38017),
      ws = fs(8103),
      Ds = fs(8181),
      Ks = fs(38021),
      ls = fs(38025),
      Fs = fs(38030),
      vs = fs(8492),
      Us = fs(8610),
      Hs = fs(38034),
      as = fs(8804),
      Bs = fs(7941),
      Os = fs(9037),
      As = fs(38043),
      Ms = fs(38052),
      ys = fs(9068),
      es = fs(38057),
      ns = fs(38066),
      Ns = fs(351);
    const cs = {
        redTeam: Ds.d,
        blueTeam: Ms.h,
        greenTeam: ns.f,
        yellowTeam: ys.h,
        cyanTeam: Fs.g,
        whiteTeam: Bs.faPlus,
        pinkTeam: Us.f,
        grayTeam: Hs.h,
        blackTeam: As.d,
        orangeTeam: es.f,
        lilacTeam: Ks.h,
        purpleTeam: as.d,
        magentaTeam: ls.e,
        brownTeam: Ts.h,
        limeTeam: ws.faBolt,
        lightGrayTeam: vs.g,
        lightBlueTeam: Os.e
      },
      Gs = Object.fromEntries(Object.values(cs).map((ss => [Cs(ss), ss])));

    function Cs(ss) {
      return `team-${ss.iconName}`
    }
    const ks = new Map;
    for (const [rs, us] of Object.entries(cs)) {
      const ss = Cs(us),
        Qs = Ns.J[rs];
      Qs && ks.set(Qs.toLowerCase(), {
        icon: ss,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let hs = !1;
    const Zs = new Set;

    function Ls(ss) {
      if (ss !== hs) {
        hs = ss;
        for (const ss of Zs) ss()
      }
    }

    function ds(ss) {
      var Qs;
      return "string" === typeof ss && hs && null !== (Qs = ks.get(ss.toLowerCase())) && void 0 !== Qs ? Qs : null
    }

    function ts(ss) {
      return Zs.add(ss), () => {
        Zs.delete(ss)
      }
    }
  },
  38073: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => Us,
      E: () => Hs,
      G: () => As,
      J: () => Ms,
      N: () => ys,
      Q: () => ns,
      e: () => ws,
      i: () => Bs,
      m: () => Ks,
      o: () => Os,
      s: () => es,
      v: () => as,
      y: () => Ns,
      z: () => Ds
    });
    var Ts = fs(2110);
    const ws = [{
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

    function Ds(ss) {
      return (0, Ts.m)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ks(ss, Qs) {
      const {
        numLines: fs,
        charsPerLine: Ts
      } = ws[Qs];
      return cs(ss, fs, Ts, !1)
    }
    const ls = 7 / 8,
      Fs = .25,
      vs = 8;

    function Us(ss, Qs) {
      return {
        width: Math.min(ss, vs) - 2 * Fs,
        height: Math.min(Qs, vs) - 2 * Fs
      }
    }

    function Hs(ss, Qs, fs) {
      const Ts = Us(ss, Qs),
        {
          numLines: Ds,
          charsPerLine: Ks
        } = ws[fs];
      return {
        numLines: Math.max(1, Math.floor(Ds / ls * Ts.height)),
        charsPerLine: Math.max(1, Math.floor(Ks * Ts.width))
      }
    }

    function as(ss, Qs, fs, Ts) {
      const {
        numLines: ws,
        charsPerLine: Ds
      } = Hs(fs, Ts, Qs);
      return cs(ss, ws, Ds, !1)
    }
    const Bs = 32e3;

    function Os(ss) {
      return ss.slice(0, Bs)
    }
    const As = 512e3,
      Ms = 64,
      ys = As;

    function es(ss, Qs) {
      const fs = Math.max(0, ys - Qs),
        Ts = Math.min(As, fs);
      return ss.slice(0, Ts)
    }
    const ns = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      CK: {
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

    function Ns(ss, Qs) {
      const {
        numLines: fs,
        charsPerLine: Ts
      } = ns[Qs];
      return cs(ss, fs, Ts, !1)
    }

    function cs(ss, Qs, fs, Ts, ws) {
      (ws || Ts) && (ss = ss.slice(0, null !== ws && void 0 !== ws ? ws : Qs * fs));
      const Ds = ss.split("\n");
      if (Ds.length > Qs && Ds.splice(Qs, Ds.length - Qs), !Ts)
        for (let Ks = 0; Ks < Ds.length; Ks++) {
          const ss = Ds[Ks];
          ss.length > fs && (Ds[Ks] = ss.substring(0, fs), Ds.length < Qs && Ds.splice(Ks + 1, 0, ss.substring(fs)))
        }
      return Ds.join("\n")
    }
  },
  38819: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls, Fs, vs;
      return ss.name === Qs.name && ((null === (fs = ss.attributes) || void 0 === fs || null === (Ts = fs.customAttributes) || void 0 === Ts ? void 0 : Ts.stackKey) === (null === (ws = Qs.attributes) || void 0 === ws || null === (Ds = ws.customAttributes) || void 0 === Ds ? void 0 : Ds.stackKey) && (!0 !== (null === (Ks = ss.attributes) || void 0 === Ks || null === (ls = Ks.customAttributes) || void 0 === ls ? void 0 : ls.unstackable) && !0 !== (null === (Fs = Qs.attributes) || void 0 === Fs || null === (vs = Fs.customAttributes) || void 0 === vs ? void 0 : vs.unstackable)))
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  10767: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    var Ts = fs(10712);
    const ws = "Air",
      Ds = Object.freeze(new Ts.h(ws, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  38911: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.includes("Leaf Bed")
    }

    function ws(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ts(ss)
    }

    function Ds(ss) {
      return ss.includes(" Strongbed")
    }

    function Ks(ss) {
      return Ts(ss) || ws(ss) || Ds(ss)
    }
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ts,
      l: () => Ds,
      m: () => ws
    })
  },
  38902: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(38911),
      ws = fs(10664);
    const Ds = [],
      Ks = [],
      ls = [],
      Fs = [];
    for (const Us of Object.keys(ws.o))(0, Ts.h)(Us) ? Ds.push(Us) : (0, Ts.m)(Us) && Ks.push(Us), (0, Ts.l)(Us) && ls.push(Us), (Us.includes(" Bed Head") || Us.includes(" Strongbed Head")) && Fs.push(Us);
    const vs = {
      leafBeds: Ds,
      woolBeds: Ks,
      strongBeds: ls,
      beds: [...Ds, ...Ks, ...ls],
      bedHeads: Fs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7623: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      g: () => ws,
      k: () => Fs,
      n: () => Ds,
      o: () => vs,
      s: () => Ts,
      u: () => ls
    });
    let Ts = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      ws = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Ds = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      ls = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      Fs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    Ts.DEFAULT, Ts.BOAT, ws.SPEED, Ts.GLIDER, Ds.DIAMOND, Ts.BALLOON, Ks.BLACK, Ts.SLEEPING, ls.ROTATION_4, Ts.RIDING_MOB, Ts.CAR, Fs.MOONSTONE_MINING_DRILL, Ts.HOVERCRAFT;
    let vs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  35685: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);