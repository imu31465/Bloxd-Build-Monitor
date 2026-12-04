export const id = 82;
export const ids = [82, 192];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  39631: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => Qs
    });
    qs(36387);
    var Ps = qs(60),
      as = qs(1777),
      Ys = qs(2375),
      bs = qs(2431),
      gs = qs(25),
      vs = qs(3819),
      Fs = qs(39636),
      zs = qs(39645),
      Xs = qs(36368),
      ds = qs(36381),
      os = qs(36396),
      Bs = qs(1552);
    const Os = (0, Ps.memo)((function() {
      var ss;
      const {
        isTouchScreen: Ms,
        clientEscMenuOptions: qs,
        scriptedCameraFacing: Ys,
        crosshairShownOverride: Os,
        crosshairGameView: Ds
      } = (0, gs.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ts = (0, vs.i)("gunshotOrigin"), Gs = (0, Ps.useRef)(null), Zs = (0, Ps.useRef)(!1), [Us, Ws] = (0, Ps.useState)(is);
      (0, as.f)("cameraZoomSet", Ws), (0, Ps.useEffect)((() => {
        Ws(is())
      }), []);
      const Es = (0, bs.h)("heldItemAim"),
        Ss = Es.gun,
        ps = (0, os.d)(),
        Hs = (0, Ps.useRef)(ps);
      Hs.current = ps;
      const [Ks, ns] = (0, Ps.useState)(!1);
      (0, Ps.useEffect)((() => (0, zs.i)("crosshairAccuracy", Qs)), []), (0, as.f)("mouseState", (ss => {
        let {
          isDown: Ms
        } = ss;
        Zs.current = Ms, Gs.current && (Gs.current.style.transform = (0, ds.e)(Ms, Hs.current.growOnClick)), "shapes" === Hs.current.style && ns(Ms)
      }));
      const Is = (0, Xs.e)(Ms, qs.touchActionButtons);
      return (null !== (ss = (0, Fs.c)(Ds, Os)) && void 0 !== ss ? ss : (0, Fs.h)(Es, Us > 1, Is, ts)) ? "movement" === Ys || "cursor" === Ys ? null : (0, Bs.jsxs)(Bs.Fragment, {
        children: [Ss && (0, Bs.jsx)(cs, {
          custom: ps.forGuns && "shapes" === ps.style ? ps : null,
          touch: Ms
        }), !Ss && (0, Bs.jsx)(ds.c, {
          settings: ps,
          touch: Ms,
          pressRef: Gs,
          pressed: "shapes" === ps.style ? Ks : Zs.current
        })]
      }) : null
    }));

    function is() {
      return Ys.gameBridge.lookup("cameraZoom", null)
    }
    const Ds = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      ts = {
        current: null
      },
      Gs = {
        current: null
      };
    let Zs = 0,
      Us = 0;

    function Qs(ss) {
      Us = ss, Ds[0].current || ts.current || Gs.current ? Es(ss) : Zs = ss
    }

    function Ws(ss) {
      return ((0, Fs.f)(ss) - (0, Fs.f)(0)) * window.innerHeight / 100
    }

    function Es(ss) {
      var Ms;
      if (null === (Ms = Gs.current) || void 0 === Ms || Ms.call(Gs, Ws(ss)), Ds[0].current) {
        const Ms = `${(0,Fs.f)(ss)}vh`;
        Ds[0].current.style.transform = `translateX(calc(0px - ${Ms}))`, Ds[1].current.style.transform = `translateX(calc(0px + ${Ms}))`, Ds[2].current.style.transform = `translateY(calc(0px - ${Ms}))`, Ds[3].current.style.transform = `translateY(calc(0px + ${Ms}))`
      }
      ts.current && (ts.current.style.filter = `blur(${Math.round(ss/10)}px)`)
    }

    function cs(ss) {
      let {
        custom: Ms,
        touch: qs
      } = ss;
      const Ys = (0, as.i)("aimingOverlay", "none"),
        bs = "1.2vh",
        gs = "0.3vh";
      (0, Ps.useEffect)((() => {
        Zs && Es(Zs)
      }), []);
      const vs = (0, Ps.useRef)(null !== Ms);
      return (0, Ps.useLayoutEffect)((() => {
        var ss;
        Ms ? null === (ss = Gs.current) || void 0 === ss || ss.call(Gs, Ws(Us)) : vs.current && Es(Us);
        vs.current = null !== Ms
      }), [Ms]), (0, Bs.jsxs)(Bs.Fragment, {
        children: ["sniper" === Ys && (0, Bs.jsxs)("div", {
          ref: ts,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Bs.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Bs.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Bs.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Bs.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Bs.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Ys ? 0 : 1
          },
          children: [Ms && (0, Bs.jsx)(ds.c, {
            settings: Ms,
            touch: qs,
            spreadRef: Gs
          }), !Ms && (0, Bs.jsxs)(Bs.Fragment, {
            children: [(0, Bs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: bs,
                height: gs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ds[0]
            }), (0, Bs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: bs,
                height: gs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ds[1]
            }), (0, Bs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gs,
                height: bs,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ds[2]
            }), (0, Bs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gs,
                height: bs,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ds[3]
            })]
          })]
        })]
      })
    }
  },
  36381: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Os,
      e: () => Bs
    });
    qs(36387);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(36377);

    function gs(ss, Ms) {
      return Math.max(1, Math.round(ss * Ms))
    }

    function vs(ss, Ms) {
      const qs = Ms * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Ps = function(ss, Ms) {
          if (ss.lines) return gs(ss.lineThickness, Ms) % 2;
          if (ss.dot) return gs(ss.dotSize, Ms) % 2;
          return Fs(ss, Ms) % 2
        }(ss, Ms),
        as = zs(ss.lineThickness * qs, Ps),
        Ys = gs(ss.lineLength, qs),
        bs = Math.round(ss.gap * qs),
        vs = ss.outline > 0 ? gs(ss.outline, qs) : 0,
        ds = [];
      if (ss.lines && (ds.push({
          x: as + bs,
          y: 0,
          w: Ys,
          h: as,
          arm: "right"
        }), ds.push({
          x: -bs - Ys,
          y: 0,
          w: Ys,
          h: as,
          arm: "left"
        }), ds.push({
          x: 0,
          y: as + bs,
          w: as,
          h: Ys,
          arm: "down"
        }), ss.tStyle || ds.push({
          x: 0,
          y: -bs - Ys,
          w: as,
          h: Ys,
          arm: "up"
        }), 0 === bs && ds.push({
          x: 0,
          y: 0,
          w: as,
          h: as
        })), ss.dot) {
        const Ms = zs(ss.dotSize * qs, Ps),
          Ys = ss.lines && 0 === bs && ss.dotSize > ss.lineThickness ? Math.max(Ms, as + 2) : Ms,
          gs = (as - Ys) / 2;
        ds.push({
          x: gs,
          y: gs,
          w: Ys,
          h: Ys
        })
      }
      const os = ds.map((ss => ({
        ...ss,
        x: ss.x - vs,
        y: ss.y - vs,
        w: ss.w + 2 * vs,
        h: ss.h + 2 * vs
      })));
      let Bs = null,
        Os = null;
      if (ss.circle) {
        const Ms = gs(ss.circleThickness, qs),
          Ys = function(ss, Ms) {
            return ss + (ss % 2 === Ms ? 0 : 1)
          }(Fs(ss, qs), Ps),
          bs = (as - Ys) / 2;
        Bs = Xs(bs, Ys, Ms), vs > 0 && (Os = Xs(bs - vs, Ys + 2 * vs, Ms + 2 * vs))
      }
      return {
        cell: as,
        fills: ds,
        outlines: vs > 0 ? os : [],
        ring: Bs,
        ringOutline: Os
      }
    }

    function Fs(ss, Ms) {
      return Math.round(ss.circleRadius * Ms * 2 + gs(ss.circleThickness, Ms))
    }

    function zs(ss, Ms) {
      return Math.max(2 - Ms, 2 * Math.round((ss - Ms) / 2) + Ms)
    }

    function Xs(ss, Ms, qs) {
      const Ps = 2 * qs >= Ms - 1;
      return {
        x: ss,
        y: ss,
        size: Ms,
        border: Math.min(qs, Math.floor(Ms / 2)),
        filled: Ps
      }
    }
    var ds = qs(1552);
    const os = 1.4;

    function Bs(ss, Ms) {
      return ss && Ms ? `scale(${os})` : "scale(1)"
    }

    function Os(ss) {
      return "classic" === ss.settings.style ? (0, ds.jsx)(ts, {
        ...ss
      }) : (0, ds.jsx)(cs, {
        ...ss
      })
    }
    const is = .125;

    function Ds(ss, Ms) {
      const qs = {};
      if (ss.color !== bs.e.color && (qs.color = (0, bs.l)(ss.color)), ss.opacity !== bs.e.opacity && (qs.opacity = ss.opacity / 100), ss.outline !== bs.e.outline || ss.outlineColor !== bs.e.outlineColor) {
        const Ms = ss.outline,
          Ps = (0, bs.l)(ss.outlineColor);
        qs.textShadow = Ms > 0 ? `-${Ms}px 0 ${Ps}, 0 ${Ms}px ${Ps}, ${Ms}px 0 ${Ps}, 0 -${Ms}px ${Ps}` : "none"
      }
      if (ss.size !== bs.e.size) {
        const Ps = ss.size / 100;
        qs.fontSize = Ms ? `calc(max(1.3rem, 18px) * ${Ps})` : `calc(1.3rem * ${Ps})`, qs.marginTop = `-${is}em`, qs.transformOrigin = `50% calc(50% + ${is}em)`
      }
      return qs
    }

    function ts(ss) {
      let {
        settings: Ms,
        touch: qs,
        inPreview: Ps,
        inEditor: Ys,
        pressed: bs = !1,
        pressRef: gs
      } = ss;
      return (0, ds.jsx)("div", {
        className: as()("Crosshair", {
          Touch: qs,
          CrosshairInPreview: Ps,
          CrosshairInEditor: Ys || Ps
        }),
        ref: gs,
        style: {
          transform: Bs(bs, Ms.growOnClick),
          ...Ds(Ms, qs)
        },
        children: "+"
      })
    }

    function Gs(ss, Ms) {
      return ss / Ms + "px"
    }

    function Zs(ss, Ms, qs, Ps) {
      return {
        ...Ws(ss, Ms, qs),
        width: Gs(ss.w, qs),
        height: Gs(ss.h, qs),
        background: Ps
      }
    }

    function Us(ss, Ms, qs) {
      return {
        left: Gs(ss.x, Ms),
        top: Gs(ss.y, Ms),
        width: Gs(ss.size, Ms),
        height: Gs(ss.size, Ms),
        borderWidth: Gs(ss.border, Ms),
        borderColor: qs,
        background: ss.filled ? qs : void 0
      }
    }
    const Qs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Ws(ss, Ms, qs) {
      const [Ps, as] = ss.arm ? Qs[ss.arm] : [0, 0], Ys = Math.round(Ms * qs);
      return {
        left: Gs(ss.x + Ps * Ys, qs),
        top: Gs(ss.y + as * Ys, qs)
      }
    }

    function Es(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function cs(ss) {
      let {
        settings: Ms,
        inPreview: qs,
        inEditor: Ps,
        pressed: gs = !1,
        spread: Fs,
        spreadRef: zs
      } = ss;
      const Xs = (0, Ys.useRef)(null),
        {
          box: Bs,
          dpr: Os
        } = function(ss) {
          const [Ms, qs] = (0, Ys.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ys.useLayoutEffect)((() => {
            const Ms = ss.current;
            if (!Ms) return;
            const Ps = () => {
              const ss = Ms.getBoundingClientRect(),
                Ps = window.devicePixelRatio || 1;
              qs((Ms => Ms.dpr === Ps && Ms.box.left === ss.left && Ms.box.top === ss.top && Ms.box.width === ss.width && Ms.box.height === ss.height ? Ms : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: Ps
              }))
            };
            Ps();
            const as = new ResizeObserver(Ps);
            return as.observe(Ms), window.addEventListener("resize", Ps), window.addEventListener("scroll", Ps, !0), () => {
              as.disconnect(), window.removeEventListener("resize", Ps), window.removeEventListener("scroll", Ps, !0)
            }
          }), [ss]), Ms
        }(Xs),
        is = (0, Ys.useRef)(Os);
      is.current = Os;
      const Ds = vs(Ms, Os, gs && Ms.growOnClick ? os : 1),
        ts = function(ss, Ms, qs) {
          const Ps = Math.round((ss.left + ss.width / 2) * qs - Ms / 2),
            as = Math.round((ss.top + ss.height / 2) * qs - Ms / 2);
          return {
            x: Ps / qs - ss.left,
            y: as / qs - ss.top
          }
        }(Bs, Ds.cell, Os),
        Gs = (0, bs.l)(Ms.color),
        Qs = (0, bs.l)(Ms.outlineColor),
        cs = (0, Ys.useRef)(0);
      (0, Ys.useLayoutEffect)((() => {
        if (zs) return zs.current = ss => {
          var Ms;
          cs.current = ss, null === (Ms = Xs.current) || void 0 === Ms || Ms.querySelectorAll("[data-arm]").forEach((Ms => {
            Object.assign(Ms.style, Ws(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Ms), ss, is.current))
          }))
        }, () => {
          zs.current = null
        }
      }), [zs]);
      const Ss = null !== Fs && void 0 !== Fs ? Fs : cs.current;
      return (0, ds.jsx)("div", {
        ref: Xs,
        className: as()("CrosshairShapes", {
          CrosshairInPreview: qs,
          CrosshairInEditor: Ps || qs,
          CrosshairSpreads: void 0 !== zs
        }),
        children: (0, ds.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ts.x,
            top: ts.y,
            opacity: Ms.opacity / 100
          },
          children: (0, ds.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ds.ringOutline && (0, ds.jsx)("div", {
              className: "CrosshairRing",
              style: Us(Ds.ringOutline, Os, Qs)
            }), Ds.outlines.map(((ss, Ms) => (0, ds.jsx)("div", {
              className: "CrosshairPart",
              ...Es(ss),
              style: Zs(ss, Ss, Os, Qs)
            }, `o${Ms}`))), Ds.ring && (0, ds.jsx)("div", {
              className: "CrosshairRing",
              style: Us(Ds.ring, Os, Gs)
            }), Ds.fills.map(((ss, Ms) => (0, ds.jsx)("div", {
              className: "CrosshairPart",
              ...Es(ss),
              style: Zs(ss, Ss, Os, Gs)
            }, `f${Ms}`)))]
          })
        })
      })
    }
  },
  36394: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      h: () => is,
      l: () => Os
    });
    var Ps = qs(36377);
    const as = "XH1-",
      Ys = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bs = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gs = ["color", "outlineColor"],
      vs = 1 + 3 * gs.length + bs.length + 1,
      Fs = Math.ceil(8 * vs / Math.log2(62)),
      zs = as.length + Fs;

    function Xs(ss) {
      let Ms = 90;
      for (const qs of ss) Ms = 31 * Ms + qs & 255;
      return Ms
    }
    const ds = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      os = BigInt(ds.length);

    function Bs(ss, Ms) {
      let qs = 0n;
      for (const as of ss) {
        const ss = ds.indexOf(as);
        if (ss < 0) return null;
        qs = qs * os + BigInt(ss)
      }
      if (qs >> BigInt(8 * Ms) !== 0n) return null;
      const Ps = [];
      for (let as = 0; as < Ms; as++) Ps.unshift(Number(0xffn & qs)), qs >>= 8n;
      return Ps
    }

    function Os(ss) {
      let Ms = "shapes" === ss.style ? 1 : 0;
      Ys.forEach(((qs, Ps) => {
        ss[qs] && (Ms |= 1 << Ps + 1)
      }));
      const qs = [Ms];
      for (const as of gs) {
        const Ms = (0, Ps.h)(as, ss[as]);
        qs.push(Ms >> 16 & 255, Ms >> 8 & 255, 255 & Ms)
      }
      for (const as of bs) {
        const {
          min: Ms,
          step: Ys
        } = Ps.d[as];
        qs.push(Math.round(((0, Ps.h)(as, ss[as]) - Ms) / Ys))
      }
      return qs.push(Xs(qs)), as + function(ss, Ms) {
        let qs = 0n;
        for (const as of ss) qs = qs << 8n | BigInt(as);
        let Ps = "";
        for (let as = 0; as < Ms; as++) Ps = ds[Number(qs % os)] + Ps, qs /= os;
        return Ps
      }(qs, Fs)
    }

    function is(ss) {
      for (const Ms of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Fs}})`, "gi"))) {
        const ss = Ds(Bs(Ms[1], vs));
        if (ss) return ss
      }
      return null
    }

    function Ds(ss) {
      if (!ss || ss.length !== vs || Xs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Ms = ss[0],
        qs = {
          ...Ps.e,
          style: 1 & Ms ? "shapes" : "classic"
        };
      Ys.forEach(((ss, Ps) => {
        qs[ss] = 0 !== (Ms & 1 << Ps + 1)
      }));
      let as = 1;
      for (const Ps of gs) qs[Ps] = ss[as] << 16 | ss[as + 1] << 8 | ss[as + 2], as += 3;
      for (const Ys of bs) {
        const {
          min: Ms,
          step: bs
        } = Ps.d[Ys];
        qs[Ys] = (0, Ps.h)(Ys, Ms + ss[as] * bs), as++
      }
      return qs
    }
  },
  36377: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      e: () => as,
      h: () => Ys,
      l: () => Fs,
      o: () => vs,
      p: () => zs,
      r: () => gs,
      u: () => bs
    });
    const Ps = {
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
      as = Object.freeze({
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

    function Ys(ss, Ms) {
      var qs;
      const {
        min: Ys,
        max: bs,
        step: gs
      } = Ps[ss];
      if (!Number.isFinite(Ms)) return as[ss];
      const vs = (null !== (qs = String(gs).split(".")[1]) && void 0 !== qs ? qs : "").length,
        Fs = Number((Math.round(Ms / gs) * gs).toFixed(vs));
      return Math.min(bs, Math.max(Ys, Fs))
    }

    function bs(ss, Ms, qs) {
      const Ps = "number" === typeof qs ? Ys(Ms, qs) : qs;
      return {
        ...ss,
        [Ms]: Ps
      }
    }

    function gs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(as).every((Ps => qs.includes(Ps) || ss[Ps] === Ms[Ps]))
    }

    function vs(ss) {
      return gs(ss, as)
    }

    function Fs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function zs(ss) {
      const Ms = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Ms ? parseInt(Ms[1], 16) : null
    }
  },
  36396: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      d: () => ds
    });
    var Ps = qs(60),
      as = qs(36),
      Ys = qs(36394),
      bs = qs(36377);
    const gs = "crosshairCode";
    let vs = null;
    const Fs = new Set;

    function zs() {
      if (null === vs) {
        var ss;
        const Ms = as.h.getItem(gs);
        vs = null !== (ss = "string" === typeof Ms ? (0, Ys.h)(Ms) : null) && void 0 !== ss ? ss : bs.e
      }
      return vs
    }

    function Xs(ss) {
      vs = ss, (0, bs.o)(ss) ? as.h.removeItem(gs) : as.h.setItem(gs, (0, Ys.l)(ss));
      for (const Ms of Fs) Ms()
    }

    function ds() {
      const [ss, Ms] = (0, Ps.useState)(zs);
      return (0, Ps.useEffect)((() => {
        const ss = () => {
          Ms(zs())
        };
        return ss(), qs = ss, Fs.add(qs), () => {
          Fs.delete(qs)
        };
        var qs
      }), []), ss
    }
  },
  10942: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      f: () => bs
    });
    var Ps = qs(891);
    class as {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Ms)
      }
      marked() {
        return Ps.F.flatMap((ss => {
          var Ms;
          const qs = null !== (Ms = this.marks.get(ss)) && void 0 !== Ms ? Ms : Ys.marks.get(ss);
          return void 0 === qs ? [] : [
            [ss, qs]
          ]
        }))
      }
    }
    const Ys = new as;

    function bs(ss) {
      Ys.mark(ss)
    }
  },
  39636: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps) {
      return !(qs && !ss.aimable) && (!Ms || ss.gun && "head" !== Ps)
    }

    function as(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Ys(ss, Ms) {
      return !ss && Ms
    }
    qs.d(Ms, {
      c: () => Ys,
      f: () => as,
      h: () => Ps
    })
  },
  39645: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs
    });
    let Ps = null;
    const as = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ys = {
        crosshairAccuracy: ss => {
          const Ms = as.crosshairAccuracy.at(-1);
          Ms ? Ms.hook(ss) : Ps = ss
        },
        turnDamageIndicators: ss => {
          var Ms;
          null === (Ms = as.turnDamageIndicators.at(-1)) || void 0 === Ms || Ms.hook(ss)
        },
        turnSoundCues: ss => {
          var Ms;
          null === (Ms = as.turnSoundCues.at(-1)) || void 0 === Ms || Ms.hook(ss)
        }
      };

    function bs(ss, Ms) {
      const qs = {
          hook: Ms
        },
        bs = as[ss];
      if (bs.push(qs), "crosshairAccuracy" === ss && null !== Ps) {
        const ss = Ps;
        Ps = null, Ys.crosshairAccuracy(ss)
      }
      return () => {
        const ss = bs.indexOf(qs); - 1 !== ss && bs.splice(ss, 1)
      }
    }

    function gs() {
      return Ys
    }
  },
  36368: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    var Ps = qs(25);

    function as(ss, Ms) {
      return ss && !Ms
    }

    function Ys() {
      return as(Ps.d.get("isTouchScreen"), Ps.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  39268: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      i: () => Fs,
      j: () => bs,
      m: () => gs
    });
    var Ps = qs(766),
      as = qs(2779);

    function Ys(ss) {
      return ss === (0, as.h)().oN ? (0, as.h)().iN : ss
    }

    function bs(ss, Ms) {
      const qs = Ys(Ms);
      return String(qs) === String(ss.iN) ? ss.iN : qs
    }

    function gs(ss) {
      return !(0, Ps.F)(ss) && Ys(ss) === (0, as.h)().iN
    }
    const vs = "gravity";

    function Fs() {
      return (0, as.h)().physics[vs][1]
    }
  },
  39398: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      InGameUi: () => Ss.d,
      LobbyLeaderboard: () => Is.d,
      loadCharacterCustomisationUI: () => ks,
      loadCharacterPreview: () => xs,
      loadGameAheadOfCode: () => ns,
      matchmakeAndPlay: () => As,
      matchmakeForAhead: () => vs.f,
      setUpGame: () => Ls
    });
    var Ps = qs(1504),
      as = qs(753),
      Ys = qs(25),
      bs = qs(39406),
      gs = qs(39424),
      vs = qs(39432),
      Fs = qs(2402),
      zs = qs(39466);

    function Xs() {
      return !1 !== Fs.d.get("canCustomiseChar")
    }
    let ds = !1;
    var os = qs(1654),
      Bs = qs(6045),
      Os = qs(1511),
      is = qs(933),
      Ds = qs(5384),
      ts = qs(6038),
      Gs = qs(39415),
      Zs = qs(10937);

    function Us() {
      return {
        joinStarted: ts.c,
        language: Os.f.get().getCurrentLanguageCode()
      }
    }

    function Qs() {
      return new Promise((ss => {
        (0, Bs.w)(ss)
      }))
    }

    function Ws() {
      (0, ts.c)() || (0, Zs.loadWasmPlayAhead)().catch((ss => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ss)
      }))
    }
    var Es = qs(5257),
      cs = qs(1259);
    var Ss = qs(39479),
      ps = qs(1001),
      Hs = qs(1617);
    let Ks = null;

    function ns(ss, Ms) {
      (Ks ??= (0, Hs.g)(ps.r).then((ss => !0 === ss), (() => !1)), Ks).then((async qs => {
        if (!qs || !Ms()) return;
        const Ps = await (0, Zs.loadWasmPlay)();
        Ms() && Ps.loadGameAheadOfCode(ss, Ms)
      })).catch((() => {}))
    }
    var Is = qs(39971);

    function ks() {
      return qs.e(254).then((() => qs(56010)))
    }

    function xs() {
      return qs.e(644).then((() => qs(56019)))
    }
    async function Ls() {
      return await async function() {
        if ((0, Bs.e)()) {
          if ((0, Gs.f)()) try {
            await (0, Bs.u)("wasm loads ahead");
            const ss = await (0, Zs.importClientLoad)();
            await Promise.race([ss.startLoadAheadOfJoin(Us()), Qs()]), await (0, Bs.u)("wasm previews");
            const {
              pagePreviews: Ms
            } = await Promise.all([qs.e(176), qs.e(99), qs.e(242), qs.e(266), qs.e(160), qs.e(269), qs.e(159), qs.e(102), qs.e(241), qs.e(101), qs.e(55), qs.e(268), qs.e(79)]).then((() => qs(56034)));
            Ms().prefetch((0, Bs.e)() ? Bs.u : void 0)
          } catch (ss) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ss)
          }
          await Qs()
        }
      }(), (0, Zs.loadWasmPreviews)()
    }
    ds || (ds = !0, document.addEventListener("keydown", (ss => {
      (0, zs.e)(ss, Xs)
    }))), (0, Gs.f)() && (0, Ds.h)((() => {
      (0, ts.c)() || (0, Zs.importClientLoad)().then((async ss => {
        if ((0, ts.c)()) return;
        const Ms = ss.startLoadAheadOfJoin(Us());
        (0, is.c)((() => {
          (0, ts.c)() || ss.probeWebgl2AheadOfJoin()
        })), await Ms, (0, is.c)(Ws)
      }), (ss => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ss)
      }))
    }));
    const Ts = Ys.d.get("router");
    null === Ts ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ss(Ms) {
      if ((0, cs.g)(Ms.state.location.pathname)) return void(0, Zs.loadWasmPlay)().catch((() => {}));
      const qs = Ms.subscribe((Ps => {
        (0, cs.g)(Ps.location.pathname) && (qs(), (0, Es.f)().then((() => {
          ss(Ms)
        })))
      }))
    }(Ts), (0, gs.e)(), (0, bs.b)();
    const ls = (0, vs.c)((async function(ss, Ms) {
      let {
        place: qs,
        userContext: Ys,
        direct: bs,
        matchedAt: gs,
        rematch: vs
      } = ss;
      const Fs = bs ? 1 / 0 : gs;
      let zs;
      try {
        zs = await (0, Zs.loadWasmPlay)()
      } catch (Xs) {
        return console.error("The wasm client did not load:", Xs), (0, os.s)({
          websocketUrl: null
        }), Ps.b.errorWithCode(String(Xs), as.h.CONNECT_TO_GAME_SERVER, {
          error: Xs,
          severity: Ms.aborted ? "low" : "medium",
          PM: Ms.aborted
        })
      }
      return zs.playWasmGame({
        userContext: Ys,
        place: qs,
        matchedAt: Fs,
        rematch: vs
      }, Ms)
    }));

    function As() {
      return (0, Zs.loadWasmPlay)().catch((() => {})), ls(...arguments)
    }
  },
  10937: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      importClientLoad: () => Xs,
      loadWasmPlay: () => Bs,
      loadWasmPlayAhead: () => Os,
      loadWasmPreviews: () => is
    });
    var Ps = qs(4989),
      as = qs(3427),
      Ys = qs(2694),
      bs = qs(6013),
      gs = qs(5353),
      vs = qs(6038),
      Fs = qs(10942);
    let zs = null;

    function Xs() {
      return Promise.all([qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(271), qs.e(78)]).then((() => qs(44195)))
    }

    function ds() {
      return Promise.all([qs.e(95), qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(241), qs.e(188), qs.e(268), qs.e(114), qs.e(255), qs.e(271), qs.e(83)]).then((() => qs(44217)))
    }

    function os() {
      Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(116), qs.e(113), qs.e(333), qs.e(334), qs.e(226), qs.e(306), qs.e(255), qs.e(60)]).then((() => qs(44345))).catch((() => {}))
    }

    function Bs() {
      return bs.b.cancelDownloadForJoin(), (0, gs.c)(), (0, as.e)(), (0, vs.g)(), (0, Ys.h)(), os(), Xs().then((ss => {
        let {
          startJoinLoad: Ms
        } = ss;
        Ms()
      }), (() => {})), zs ??= ds().then((ss => ((0, Fs.f)("phase_chunk"), ss.startWasmPlay(), (0, Fs.f)("phase_start"), ss.followPageUiPack((ss => {
        Ps.b.showGamePack(ss)
      })), ss)), (ss => {
        throw zs = null, ss
      })), zs
    }

    function Os() {
      return os(), qs.e(135).then((() => qs(44394))).catch((() => {})), ds().then((() => {
        (0, Fs.f)("phase_chunk")
      }))
    }

    function is() {
      return ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  39448: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => zs,
      h: () => os,
      l: () => Xs
    });
    var Ps = qs(450),
      as = qs(1065),
      Ys = qs(1075),
      bs = qs(36);
    const gs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      vs = "playSessionGameNameWithVariation",
      Fs = "wasMatchmakePlayer";

    function zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      (0, Ys.j)(ss, gs)
    }

    function Xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).setItem(Fs, !0)
    }

    function ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      return (0, Ys.b)(ss, gs)
    }

    function os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.l;
      const qs = (0, Ys.b)(Ms, gs),
        zs = function(ss) {
          const Ms = ss.getItem(vs);
          return "string" !== typeof Ms ? null : Ms
        }(Ms),
        Xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).getItem(Fs)
        }(Ms);
      let ds;
      return ds = null !== qs && null !== zs && (0, Ys.f)(Ms, gs) && function(ss, Ms, qs) {
          const as = (0, Ps.mc)(ss),
            Ys = (0, Ps.mc)(Ms),
            bs = (0, Ps.hc)(ss),
            gs = (0, Ps.hc)(Ms);
          return !(as !== Ys || !qs) || as === Ys && bs === gs
        }(zs, ss, Xs) ? qs : (0, as.f)(), (0, Ys.n)(Ms, gs, ds), Ms.setItem(vs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).removeItem(Fs)
        }(Ms), ds
    }
  },
  39439: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ws,
      e: () => Es
    });
    var Ps = qs(782),
      as = qs(110),
      Ys = qs(1018),
      bs = qs(774),
      gs = qs(3353),
      vs = qs(450),
      Fs = qs(785),
      zs = qs(1048),
      Xs = qs(1087),
      ds = qs(5872),
      os = qs(90),
      Bs = qs(830),
      Os = qs(2114),
      is = qs(800),
      Ds = qs(39448),
      ts = qs(36),
      Gs = qs(1072),
      Zs = qs(1027),
      Us = qs(38915),
      Qs = qs(1654);

    function Ws() {
      var ss, Ms;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Ms = navigator.language) && void 0 !== Ms ? Ms : "none"], "en-gb"]
    }

    function Es(ss, Ms, qs, Es, cs) {
      const Ss = (0, Ps.o)(Ms) ? (0, Ps.u)(Ms) : null,
        ps = ss.isLoggedIn() && void 0 !== (0, as.b)(Ys.s, Bs.siteUsed) ? (0, Zs.f)() : null,
        {
          review: Hs
        } = (0, Qs.e)(),
        Ks = {
          cookies: (0, Os.getAllCookiesForGameNameWithVariation)(Ms),
          isMobile: (0, os.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ss && cs(Ss),
          generalCookies: {
            joinDiscord: !!ts.h.getItem("DiscordPressed"),
            newGo: ds.b,
            ...ss.getMetricsCookies(),
            trafficCode: Es,
            compliance: os.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, os.getBrowserName)(),
            version: (0, os.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, os.getPlatformType)(),
            deviceType: (0, is.c)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: qs,
          languages: Ws(),
          version: bs.b,
          siteUsed: Bs.siteUsed,
          subsiteUsed: Bs.subsiteUsed,
          playSessionId: (0, Ds.h)(Ms),
          visitSessionId: (0, Gs.getVisitSessionId)(),
          clientReason: zs.z.reason,
          budgetBasis: (0, Us.e)(),
          utcOffsetMinutes: (0, gs.d)(),
          ...null !== Xs.m && {
            diagClaim: Xs.m.claimId
          },
          ...null !== ps && {
            webGpuLoss: ps
          },
          ...null !== Hs && {
            review: Hs
          }
        };
      return null !== Ss && (0, vs.cd)(Ss) ? (Ks.lobbyName = (0, Ps.m)(Ss, (0, Ps.q)(Ms), qs), {
        roomName: `classic_${Fs.d}`,
        joinOptions: Ks
      }) : {
        roomName: Ms,
        joinOptions: Ks
      }
    }
  },
  39242: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ss
    });
    var Ps = qs(39251),
      as = qs(902),
      Ys = qs(6575),
      bs = qs(39255),
      gs = qs(39263),
      vs = qs(39336),
      Fs = qs(39268),
      zs = qs(462),
      Xs = qs.n(zs),
      ds = qs(2779),
      os = qs(39329),
      Bs = qs(28),
      Os = qs(25),
      is = qs(39273),
      Ds = qs(39278),
      ts = qs(39287),
      Gs = qs(39292),
      Zs = qs(39303),
      Us = qs(39311),
      Qs = qs(39320);
    const Ws = new Set(["note"]);
    const Es = {
      stop: () => Es,
      fade: () => Es,
      rate: () => Es,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Es,
      setPannerAttr: () => Es,
      setPosition: () => Es,
      setMuffle: () => Es
    };
    class cs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new vs.l, this._howl = (0, gs.countDecodesAs)(new Ys.Howl({
          src: [...(0, Ps.r)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = this._howl.play(bs.e);
        ss && this._howl.loop(!0, Ms);
        let qs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ms);
        const Ps = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Ms), Ps
          },
          fade: (ss, qs, as) => {
            var Ys;
            return null === (Ys = this.liveHowl()) || void 0 === Ys || Ys.fade(ss, qs, as, Ms), Ps
          },
          rate: ss => {
            var qs;
            return null === (qs = this.liveHowl()) || void 0 === qs || qs.rate(ss, Ms), Ps
          },
          stopsAtOnce: () => this._howl.playing(Ms) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Ms);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Ms) ? 1e3 * this._howl.duration(Ms) / this._howl.rate(Ms) : 0,
          getVolume: () => qs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => qs,
          setRelativeVolume: ss => {
            var as;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return qs = Os.d.get("soundOnFromAd") ? ss : 0, null === (as = this.liveHowl()) || void 0 === as || as.volume(Math.min(1, qs * this._volumeMultiplier.getTotalMultipliedVal()), Ms), Ps
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: qs,
              coneOuterAngle: as = 360,
              coneOuterGain: Ys,
              distanceModel: bs,
              maxDistance: gs,
              panningModel: vs,
              refDistance: Fs,
              rolloffFactor: zs
            } = ss;
            return this._setPannerAttr({
              id: Ms,
              coneInnerAngle: qs,
              coneOuterAngle: as,
              coneOuterGain: Ys,
              distanceModel: bs,
              maxDistance: gs,
              panningModel: vs,
              refDistance: Fs,
              rolloffFactor: zs
            }), Ps
          },
          setPosition: ss => {
            var qs;
            return null === (qs = this.liveHowl()) || void 0 === qs || qs.pos(ss[2], ss[1], ss[0], Ms), Ps
          },
          setMuffle: ss => {
            const qs = this.liveHowl();
            return qs && (0, Qs.c)(qs, Ms, ss), Ps
          }
        };
        return Ps
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bs.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Ms,
          coneInnerAngle: qs = 360,
          coneOuterAngle: Ps = 360,
          coneOuterGain: as = 0,
          distanceModel: Ys = "inverse",
          maxDistance: bs = 1e3,
          panningModel: gs = "HRTF",
          refDistance: vs = os.i,
          rolloffFactor: Fs = 1
        } = ss;
        const zs = this.liveHowl();
        if (null === zs) return;
        zs.pannerAttr({
          coneOuterAngle: Ps
        }, Ms);
        const Xs = {
          coneInnerAngle: qs,
          coneOuterAngle: Ps,
          coneOuterGain: as,
          distanceModel: Ys,
          maxDistance: bs,
          panningModel: gs,
          refDistance: vs,
          rolloffFactor: Fs
        };
        zs.pannerAttr(Xs, Ms)
      }
    }
    const Ss = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new is.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Bs.l.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Ms = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const qs of Ms) qs.setGlobalVolume(ss)
        }))
      }
      play(ss, Ms) {
        var qs;
        let Ys, bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (qs = (0, ds.h)()) || void 0 === qs ? void 0 : qs.iN,
          gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : os.h,
          vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : os.i,
          zs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Bs;
        (0, ds.h)() ? Ys = !!Array.isArray(bs) || (0, Fs.e)(bs) !== (null === (Bs = (0, ds.h)()) || void 0 === Bs ? void 0 : Bs.iN): Ys = !1;
        const Os = (0, Ps.i)(ss),
          Ds = this.loadSound(Ys ? this.spatialSounds : this.stereoSounds, ss);
        if (!Ys) {
          const ss = Ds.play(zs);
          return ss.setRelativeVolume(Ms), ss
        }
        const ts = (0, ds.h)(),
          Gs = Array.isArray(bs) ? bs : ts.pE.wG(bs),
          Zs = ts.pE.wG(ts.iN);
        if (!Gs || Xs().sqrDist(Gs, Zs) > gs * gs) return Es;
        let Qs;
        if (!zs) {
          if (!this.spatialVoices.admit({
              group: Ws.has(Os) ? null : (0, is.g)(ss),
              loudness: (0, is.f)(Ms, Xs().Qz(Gs, Zs), vs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = Qs) || void 0 === ss || ss.stop()
              }
            })) return Es
        }
        return Qs = Ds.play(zs), Qs.setRelativeVolume(Ms), Qs.setPannerAttr({
          refDistance: vs
        }), Qs.setPosition([Gs[0], Gs[1] + as.f.Bi * as.f.playerEyeToHeightRatio, Gs[2]]), !zs && (0, Us.g)() && (0, Us.f)(Os, ss, Gs[0] - Zs[0], Gs[2] - Zs[2]), Qs
      }
      preload(ss) {
        const Ms = (0, Ps.n)(ss) ? [ss] : (0, Ps.t)(ss);
        if (0 === Ms.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const qs of Ms) this.loadSound(this.stereoSounds, qs)
      }
      preloadAtIdle(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.c;
        const qs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const as of qs) this.idlePreloads.add(as);
        const Ps = this.idlePreloadGeneration;
        (0, ts.b)(qs, {
          ...Ms,
          PM: () => Ps !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Ms) {
              return Promise.reject(Ms)
            }
          }
        })
      }
      loadSound(ss, Ms) {
        const qs = ss[Ms];
        if (qs) return qs;
        const as = this.makeSound(ss, Ms);
        for (const bs of null !== (Ys = (0, Ps.o)(Ms)) && void 0 !== Ys ? Ys : []) {
          var Ys;
          ss[bs] || this.makeSound(ss, bs)
        }
        return as
      }
      makeSound(ss, Ms) {
        (0, Gs.g)(Ms);
        const qs = new cs(Ms);
        return qs.setGlobalVolume(Os.d.get("soundVolume")), ss[Ms] = qs, qs
      }
      freeSoundsAfterGame() {
        (0, Zs.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Ms, qs] of Object.entries(ss)) !Ds.c.has((0, Ps.i)(Ms)) && qs.loaded() && (qs.unloadOnceIdle(), delete ss[Ms])
      }
    }
  },
  38838: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => zs,
      G: () => Xs,
      H: () => Os,
      J: () => is,
      M: () => Ds,
      O: () => Gs,
      e: () => as,
      h: () => os,
      j: () => bs,
      l: () => Bs,
      p: () => ts,
      q: () => ds,
      u: () => Zs,
      y: () => Ys
    });
    var Ps = qs(2326);
    const as = [{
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

    function Ys(ss) {
      return (0, Ps.q)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bs(ss, Ms) {
      const {
        numLines: qs,
        charsPerLine: Ps
      } = as[Ms];
      return Us(ss, qs, Ps, !1)
    }
    const gs = 7 / 8,
      vs = .25,
      Fs = 8;

    function zs(ss, Ms) {
      return {
        width: Math.min(ss, Fs) - 2 * vs,
        height: Math.min(Ms, Fs) - 2 * vs
      }
    }

    function Xs(ss, Ms, qs) {
      const Ps = zs(ss, Ms),
        {
          numLines: Ys,
          charsPerLine: bs
        } = as[qs];
      return {
        numLines: Math.max(1, Math.floor(Ys / gs * Ps.height)),
        charsPerLine: Math.max(1, Math.floor(bs * Ps.width))
      }
    }

    function ds(ss, Ms, qs, Ps) {
      const {
        numLines: as,
        charsPerLine: Ys
      } = Xs(qs, Ps, Ms);
      return Us(ss, as, Ys, !1)
    }
    const os = 32e3;

    function Bs(ss) {
      return ss.slice(0, os)
    }
    const Os = 512e3,
      is = 64,
      Ds = Os;

    function ts(ss, Ms) {
      const qs = Math.max(0, Ds - Ms),
        Ps = Math.min(Os, qs);
      return ss.slice(0, Ps)
    }
    const Gs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Mg: {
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

    function Zs(ss, Ms) {
      const {
        numLines: qs,
        charsPerLine: Ps
      } = Gs[Ms];
      return Us(ss, qs, Ps, !1)
    }

    function Us(ss, Ms, qs, Ps, as) {
      (as || Ps) && (ss = ss.slice(0, null !== as && void 0 !== as ? as : Ms * qs));
      const Ys = ss.split("\n");
      if (Ys.length > Ms && Ys.splice(Ms, Ys.length - Ms), !Ps)
        for (let bs = 0; bs < Ys.length; bs++) {
          const ss = Ys[bs];
          ss.length > qs && (Ys[bs] = ss.substring(0, qs), Ys.length < Ms && Ys.splice(bs + 1, 0, ss.substring(qs)))
        }
      return Ys.join("\n")
    }
  },
  39781: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs, vs, Fs;
      return ss.name === Ms.name && ((null === (qs = ss.attributes) || void 0 === qs || null === (Ps = qs.customAttributes) || void 0 === Ps ? void 0 : Ps.stackKey) === (null === (as = Ms.attributes) || void 0 === as || null === (Ys = as.customAttributes) || void 0 === Ys ? void 0 : Ys.stackKey) && (!0 !== (null === (bs = ss.attributes) || void 0 === bs || null === (gs = bs.customAttributes) || void 0 === gs ? void 0 : gs.unstackable) && !0 !== (null === (vs = Ms.attributes) || void 0 === vs || null === (Fs = vs.customAttributes) || void 0 === Fs ? void 0 : Fs.unstackable)))
    }
    qs.d(Ms, {
      c: () => Ps
    })
  },
  11390: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    var Ps = qs(11331);
    const as = "Air",
      Ys = Object.freeze(new Ps.d(as, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39919: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.includes("Leaf Bed")
    }

    function as(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ps(ss)
    }

    function Ys(ss) {
      return ss.includes(" Strongbed")
    }

    function bs(ss) {
      return Ps(ss) || as(ss) || Ys(ss)
    }
    qs.d(Ms, {
      c: () => bs,
      e: () => Ps,
      g: () => Ys,
      k: () => as
    })
  },
  39914: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(39919),
      as = qs(11282);
    const Ys = [],
      bs = [],
      gs = [],
      vs = [];
    for (const zs of Object.keys(as.q))(0, Ps.e)(zs) ? Ys.push(zs) : (0, Ps.k)(zs) && bs.push(zs), (0, Ps.g)(zs) && gs.push(zs), (zs.includes(" Bed Head") || zs.includes(" Strongbed Head")) && vs.push(zs);
    const Fs = {
      leafBeds: Ys,
      woolBeds: bs,
      strongBeds: gs,
      beds: [...Ys, ...bs, ...gs],
      bedHeads: vs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8162: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => as,
      i: () => vs,
      l: () => Ys,
      m: () => Fs,
      q: () => Ps,
      t: () => gs
    });
    let Ps = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      as = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      bs = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      gs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      vs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    Ps.DEFAULT, Ps.BOAT, as.SPEED, Ps.GLIDER, Ys.DIAMOND, Ps.BALLOON, bs.BLACK, Ps.SLEEPING, gs.ROTATION_4, Ps.RIDING_MOB, Ps.CAR, vs.MOONSTONE_MINING_DRILL, Ps.HOVERCRAFT;
    let Fs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  36387: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);