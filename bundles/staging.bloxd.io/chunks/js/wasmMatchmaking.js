export const id = 84;
export const ids = [84, 198];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  40662: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      g: () => ys
    });
    Gs(37259);
    var us = Gs(67),
      ns = Gs(1730),
      cs = Gs(2309),
      Es = Gs(2365),
      Ks = Gs(22),
      bs = Gs(3882),
      os = Gs(40666),
      Zs = Gs(40673),
      Us = Gs(37240),
      Ps = Gs(37255),
      xs = Gs(37271),
      qs = Gs(37267);
    var ks = Gs(1481);
    const Qs = (0, us.memo)((function() {
      var ss;
      const {
        isTouchScreen: ws,
        clientEscMenuOptions: Gs,
        scriptedCameraFacing: cs,
        crosshairShownOverride: Qs,
        crosshairGameView: ls
      } = (0, Ks.t)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Cs = (0, bs.i)("gunshotOrigin"), ms = (0, us.useRef)(null), gs = (0, us.useRef)(!1), [rs, Ds] = (0, us.useState)(Ms);
      (0, ns.i)("cameraZoomSet", Ds), (0, us.useEffect)((() => {
        Ds(Ms())
      }), []);
      const Fs = (0, Es.f)("heldItemAim"),
        zs = (0, xs.m)(),
        Os = (0, bs.i)("_spectatorHud"),
        es = null !== (ss = null === Os || void 0 === Os ? void 0 : Os.watchingId) && void 0 !== ss ? ss : null,
        Bs = !0 === (null === Os || void 0 === Os ? void 0 : Os.close),
        Hs = null === Os || void 0 === Os ? void 0 : Os.viewedCrosshair,
        Ts = null === Os || void 0 === Os ? void 0 : Os.holdsGun,
        hs = (0, us.useMemo)((() => function(ss, ws) {
          if (null === ss || void 0 === ss || null === ss.watchingId || !ss.close) return null;
          const Gs = void 0 === ss.viewedCrosshair ? null : (0, qs.d)(ss.viewedCrosshair);
          return {
            settings: null !== Gs && void 0 !== Gs ? Gs : ws,
            gun: !0 === ss.holdsGun
          }
        }({
          watchingId: es,
          close: Bs,
          viewedCrosshair: Hs,
          holdsGun: Ts
        }, zs)), [es, Bs, Hs, Ts, zs]),
        Ss = null === hs ? Fs.gun : hs.gun,
        ts = null === hs ? zs : hs.settings,
        Rs = (0, us.useRef)(ts);
      Rs.current = ts;
      const Ws = (0, us.useRef)(!0);
      Ws.current = null === hs;
      const [Vs, Ls] = (0, us.useState)(!1);
      (0, us.useEffect)((() => (0, Zs.h)("crosshairAccuracy", ys)), []), (0, ns.i)("mouseState", (ss => {
        let {
          isDown: ws
        } = ss;
        const Gs = ws && Ws.current;
        gs.current = Gs, ms.current && (ms.current.style.transform = (0, Ps.h)(Gs, Rs.current.growOnClick)), "shapes" === Rs.current.style && Ls(Gs)
      }));
      const ps = (0, Us.f)(ws, Gs.touchActionButtons),
        vs = (0, os.b)(ls, Qs);
      if (null !== hs) {
        if (!1 === vs) return null
      } else {
        if (!(null !== vs && void 0 !== vs ? vs : (0, os.h)(Fs, rs > 1, ps, Cs))) return null;
        if ("movement" === cs || "cursor" === cs) return null
      }
      return (0, ks.jsxs)(ks.Fragment, {
        children: [Ss && (0, ks.jsx)(Is, {
          custom: ts.forGuns && "shapes" === ts.style ? ts : null,
          touch: ws,
          watched: null !== hs
        }), !Ss && (0, ks.jsx)(Ps.d, {
          settings: ts,
          touch: ws,
          pressRef: ms,
          pressed: "shapes" === ts.style ? Vs : gs.current
        })]
      })
    }));

    function Ms() {
      return cs.gameBridge.lookup("cameraZoom", null)
    }
    const ls = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Cs = {
        current: null
      },
      ms = {
        current: null
      };
    let gs = 0,
      rs = 0,
      Ds = !1;

    function ys(ss) {
      rs = ss, ls[0].current || Cs.current || ms.current ? Os(Fs()) : gs = ss
    }

    function Fs() {
      return Ds ? 0 : rs
    }

    function zs(ss) {
      return ((0, os.f)(ss) - (0, os.f)(0)) * window.innerHeight / 100
    }

    function Os(ss) {
      var ws;
      if (null === (ws = ms.current) || void 0 === ws || ws.call(ms, zs(ss)), ls[0].current) {
        const ws = `${(0,os.f)(ss)}vh`;
        ls[0].current.style.transform = `translateX(calc(0px - ${ws}))`, ls[1].current.style.transform = `translateX(calc(0px + ${ws}))`, ls[2].current.style.transform = `translateY(calc(0px - ${ws}))`, ls[3].current.style.transform = `translateY(calc(0px + ${ws}))`
      }
      Cs.current && (Cs.current.style.filter = `blur(${Math.round(ss/10)}px)`)
    }

    function Is(ss) {
      let {
        custom: ws,
        touch: Gs,
        watched: cs
      } = ss;
      const Es = (0, ns.k)("aimingOverlay", "none"),
        Ks = "1.2vh",
        bs = "0.3vh";
      (0, us.useEffect)((() => {
        gs && !Ds && Os(gs)
      }), []);
      const os = (0, us.useRef)(null !== ws),
        Zs = (0, us.useRef)(!1);
      return (0, us.useLayoutEffect)((() => {
        var ss;
        (Ds = cs, ws) ? null === (ss = ms.current) || void 0 === ss || ss.call(ms, zs(Fs())): (os.current || cs || Zs.current) && Os(Fs());
        os.current = null !== ws, Zs.current = cs
      }), [ws, cs]), (0, us.useLayoutEffect)((() => () => {
        Ds = !1
      }), []), (0, ks.jsxs)(ks.Fragment, {
        children: ["sniper" === Es && (0, ks.jsxs)("div", {
          ref: Cs,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, ks.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, ks.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, ks.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, ks.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, ks.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Es ? 0 : 1
          },
          children: [ws && (0, ks.jsx)(Ps.d, {
            settings: ws,
            touch: Gs,
            spreadRef: ms
          }), !ws && (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ks,
                height: bs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ls[0]
            }), (0, ks.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ks,
                height: bs,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ls[1]
            }), (0, ks.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: bs,
                height: Ks,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ls[2]
            }), (0, ks.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: bs,
                height: Ks,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ls[3]
            })]
          })]
        })]
      })
    }
  },
  37255: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs
    });
    Gs(37259);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(37246);

    function Ks(ss, ws) {
      return Math.max(1, Math.round(ss * ws))
    }

    function bs(ss, ws) {
      const Gs = ws * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        us = function(ss, ws) {
          if (ss.lines) return Ks(ss.lineThickness, ws) % 2;
          if (ss.dot) return Ks(ss.dotSize, ws) % 2;
          return os(ss, ws) % 2
        }(ss, ws),
        ns = Zs(ss.lineThickness * Gs, us),
        cs = Ks(ss.lineLength, Gs),
        Es = Math.round(ss.gap * Gs),
        bs = ss.outline > 0 ? Ks(ss.outline, Gs) : 0,
        Ps = [];
      if (ss.lines && (Ps.push({
          x: ns + Es,
          y: 0,
          w: cs,
          h: ns,
          arm: "right"
        }), Ps.push({
          x: -Es - cs,
          y: 0,
          w: cs,
          h: ns,
          arm: "left"
        }), Ps.push({
          x: 0,
          y: ns + Es,
          w: ns,
          h: cs,
          arm: "down"
        }), ss.tStyle || Ps.push({
          x: 0,
          y: -Es - cs,
          w: ns,
          h: cs,
          arm: "up"
        }), 0 === Es && Ps.push({
          x: 0,
          y: 0,
          w: ns,
          h: ns
        })), ss.dot) {
        const ws = Zs(ss.dotSize * Gs, us),
          cs = ss.lines && 0 === Es && ss.dotSize > ss.lineThickness ? Math.max(ws, ns + 2) : ws,
          Ks = (ns - cs) / 2;
        Ps.push({
          x: Ks,
          y: Ks,
          w: cs,
          h: cs
        })
      }
      const xs = Ps.map((ss => ({
        ...ss,
        x: ss.x - bs,
        y: ss.y - bs,
        w: ss.w + 2 * bs,
        h: ss.h + 2 * bs
      })));
      let qs = null,
        ks = null;
      if (ss.circle) {
        const ws = Ks(ss.circleThickness, Gs),
          cs = function(ss, ws) {
            return ss + (ss % 2 === ws ? 0 : 1)
          }(os(ss, Gs), us),
          Es = (ns - cs) / 2;
        qs = Us(Es, cs, ws), bs > 0 && (ks = Us(Es - bs, cs + 2 * bs, ws + 2 * bs))
      }
      return {
        cell: ns,
        fills: Ps,
        outlines: bs > 0 ? xs : [],
        ring: qs,
        ringOutline: ks
      }
    }

    function os(ss, ws) {
      return Math.round(ss.circleRadius * ws * 2 + Ks(ss.circleThickness, ws))
    }

    function Zs(ss, ws) {
      return Math.max(2 - ws, 2 * Math.round((ss - ws) / 2) + ws)
    }

    function Us(ss, ws, Gs) {
      const us = 2 * Gs >= ws - 1;
      return {
        x: ss,
        y: ss,
        size: ws,
        border: Math.min(Gs, Math.floor(ws / 2)),
        filled: us
      }
    }
    var Ps = Gs(1481);
    const xs = 1.4;

    function qs(ss, ws) {
      return ss && ws ? `scale(${xs})` : "scale(1)"
    }

    function ks(ss) {
      return "classic" === ss.settings.style ? (0, Ps.jsx)(ls, {
        ...ss
      }) : (0, Ps.jsx)(Fs, {
        ...ss
      })
    }
    const Qs = .125;

    function Ms(ss, ws) {
      const Gs = {};
      if (ss.color !== Es.g.color && (Gs.color = (0, Es.m)(ss.color)), ss.opacity !== Es.g.opacity && (Gs.opacity = ss.opacity / 100), ss.outline !== Es.g.outline || ss.outlineColor !== Es.g.outlineColor) {
        const ws = ss.outline,
          us = (0, Es.m)(ss.outlineColor);
        Gs.textShadow = ws > 0 ? `-${ws}px 0 ${us}, 0 ${ws}px ${us}, ${ws}px 0 ${us}, 0 -${ws}px ${us}` : "none"
      }
      if (ss.size !== Es.g.size) {
        const us = ss.size / 100;
        Gs.fontSize = ws ? `calc(max(1.3rem, 18px) * ${us})` : `calc(1.3rem * ${us})`, Gs.marginTop = `-${Qs}em`, Gs.transformOrigin = `50% calc(50% + ${Qs}em)`
      }
      return Gs
    }

    function ls(ss) {
      let {
        settings: ws,
        touch: Gs,
        inPreview: us,
        inEditor: cs,
        pressed: Es = !1,
        pressRef: Ks
      } = ss;
      return (0, Ps.jsx)("div", {
        className: ns()("Crosshair", {
          Touch: Gs,
          CrosshairInPreview: us,
          CrosshairInEditor: cs || us
        }),
        ref: Ks,
        style: {
          transform: qs(Es, ws.growOnClick),
          ...Ms(ws, Gs)
        },
        children: "+"
      })
    }

    function Cs(ss, ws) {
      return ss / ws + "px"
    }

    function ms(ss, ws, Gs, us) {
      return {
        ...Ds(ss, ws, Gs),
        width: Cs(ss.w, Gs),
        height: Cs(ss.h, Gs),
        background: us
      }
    }

    function gs(ss, ws, Gs) {
      return {
        left: Cs(ss.x, ws),
        top: Cs(ss.y, ws),
        width: Cs(ss.size, ws),
        height: Cs(ss.size, ws),
        borderWidth: Cs(ss.border, ws),
        borderColor: Gs,
        background: ss.filled ? Gs : void 0
      }
    }
    const rs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Ds(ss, ws, Gs) {
      const [us, ns] = ss.arm ? rs[ss.arm] : [0, 0], cs = Math.round(ws * Gs);
      return {
        left: Cs(ss.x + us * cs, Gs),
        top: Cs(ss.y + ns * cs, Gs)
      }
    }

    function ys(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function Fs(ss) {
      let {
        settings: ws,
        inPreview: Gs,
        inEditor: us,
        pressed: Ks = !1,
        spread: os,
        spreadRef: Zs
      } = ss;
      const Us = (0, cs.useRef)(null),
        {
          box: qs,
          dpr: ks
        } = function(ss) {
          const [ws, Gs] = (0, cs.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, cs.useLayoutEffect)((() => {
            const ws = ss.current;
            if (!ws) return;
            const us = () => {
              const ss = ws.getBoundingClientRect(),
                us = window.devicePixelRatio || 1;
              Gs((ws => ws.dpr === us && ws.box.left === ss.left && ws.box.top === ss.top && ws.box.width === ss.width && ws.box.height === ss.height ? ws : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: us
              }))
            };
            us();
            const ns = new ResizeObserver(us);
            return ns.observe(ws), window.addEventListener("resize", us), window.addEventListener("scroll", us, !0), () => {
              ns.disconnect(), window.removeEventListener("resize", us), window.removeEventListener("scroll", us, !0)
            }
          }), [ss]), ws
        }(Us),
        Qs = (0, cs.useRef)(ks);
      Qs.current = ks;
      const Ms = bs(ws, ks, Ks && ws.growOnClick ? xs : 1),
        ls = function(ss, ws, Gs) {
          const us = Math.round((ss.left + ss.width / 2) * Gs - ws / 2),
            ns = Math.round((ss.top + ss.height / 2) * Gs - ws / 2);
          return {
            x: us / Gs - ss.left,
            y: ns / Gs - ss.top
          }
        }(qs, Ms.cell, ks),
        Cs = (0, Es.m)(ws.color),
        rs = (0, Es.m)(ws.outlineColor),
        Fs = (0, cs.useRef)(0);
      (0, cs.useLayoutEffect)((() => {
        if (Zs) return Zs.current = ss => {
          var ws;
          Fs.current = ss, null === (ws = Us.current) || void 0 === ws || ws.querySelectorAll("[data-arm]").forEach((ws => {
            Object.assign(ws.style, Ds(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(ws), ss, Qs.current))
          }))
        }, () => {
          Zs.current = null
        }
      }), [Zs]);
      const zs = null !== os && void 0 !== os ? os : Fs.current;
      return (0, Ps.jsx)("div", {
        ref: Us,
        className: ns()("CrosshairShapes", {
          CrosshairInPreview: Gs,
          CrosshairInEditor: us || Gs,
          CrosshairSpreads: void 0 !== Zs
        }),
        children: (0, Ps.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ls.x,
            top: ls.y,
            opacity: ws.opacity / 100
          },
          children: (0, Ps.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ms.ringOutline && (0, Ps.jsx)("div", {
              className: "CrosshairRing",
              style: gs(Ms.ringOutline, ks, rs)
            }), Ms.outlines.map(((ss, ws) => (0, Ps.jsx)("div", {
              className: "CrosshairPart",
              ...ys(ss),
              style: ms(ss, zs, ks, rs)
            }, `o${ws}`))), Ms.ring && (0, Ps.jsx)("div", {
              className: "CrosshairRing",
              style: gs(Ms.ring, ks, Cs)
            }), Ms.fills.map(((ss, ws) => (0, Ps.jsx)("div", {
              className: "CrosshairPart",
              ...ys(ss),
              style: ms(ss, zs, ks, Cs)
            }, `f${ws}`)))]
          })
        })
      })
    }
  },
  37267: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      d: () => Qs,
      g: () => ks
    });
    var us = Gs(37246);
    const ns = "XH1-",
      cs = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Es = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ks = ["color", "outlineColor"],
      bs = 1 + 3 * Ks.length + Es.length + 1,
      os = Math.ceil(8 * bs / Math.log2(62)),
      Zs = ns.length + os;

    function Us(ss) {
      let ws = 90;
      for (const Gs of ss) ws = 31 * ws + Gs & 255;
      return ws
    }
    const Ps = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      xs = BigInt(Ps.length);

    function qs(ss, ws) {
      let Gs = 0n;
      for (const ns of ss) {
        const ss = Ps.indexOf(ns);
        if (ss < 0) return null;
        Gs = Gs * xs + BigInt(ss)
      }
      if (Gs >> BigInt(8 * ws) !== 0n) return null;
      const us = [];
      for (let ns = 0; ns < ws; ns++) us.unshift(Number(0xffn & Gs)), Gs >>= 8n;
      return us
    }

    function ks(ss) {
      let ws = "shapes" === ss.style ? 1 : 0;
      cs.forEach(((Gs, us) => {
        ss[Gs] && (ws |= 1 << us + 1)
      }));
      const Gs = [ws];
      for (const ns of Ks) {
        const ws = (0, us.k)(ns, ss[ns]);
        Gs.push(ws >> 16 & 255, ws >> 8 & 255, 255 & ws)
      }
      for (const ns of Es) {
        const {
          min: ws,
          step: cs
        } = us.e[ns];
        Gs.push(Math.round(((0, us.k)(ns, ss[ns]) - ws) / cs))
      }
      return Gs.push(Us(Gs)), ns + function(ss, ws) {
        let Gs = 0n;
        for (const ns of ss) Gs = Gs << 8n | BigInt(ns);
        let us = "";
        for (let ns = 0; ns < ws; ns++) us = Ps[Number(Gs % xs)] + us, Gs /= xs;
        return us
      }(Gs, os)
    }

    function Qs(ss) {
      for (const ws of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${os}})`, "gi"))) {
        const ss = Ms(qs(ws[1], bs));
        if (ss) return ss
      }
      return null
    }

    function Ms(ss) {
      if (!ss || ss.length !== bs || Us(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const ws = ss[0],
        Gs = {
          ...us.g,
          style: 1 & ws ? "shapes" : "classic"
        };
      cs.forEach(((ss, us) => {
        Gs[ss] = 0 !== (ws & 1 << us + 1)
      }));
      let ns = 1;
      for (const us of Ks) Gs[us] = ss[ns] << 16 | ss[ns + 1] << 8 | ss[ns + 2], ns += 3;
      for (const cs of Es) {
        const {
          min: ws,
          step: Es
        } = us.e[cs];
        Gs[cs] = (0, us.k)(cs, ws + ss[ns] * Es), ns++
      }
      return Gs
    }
  },
  37246: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      g: () => ns,
      k: () => cs,
      m: () => os,
      q: () => bs,
      s: () => Zs,
      v: () => Ks,
      x: () => Es
    });
    const us = {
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
      ns = Object.freeze({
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

    function cs(ss, ws) {
      var Gs;
      const {
        min: cs,
        max: Es,
        step: Ks
      } = us[ss];
      if (!Number.isFinite(ws)) return ns[ss];
      const bs = (null !== (Gs = String(Ks).split(".")[1]) && void 0 !== Gs ? Gs : "").length,
        os = Number((Math.round(ws / Ks) * Ks).toFixed(bs));
      return Math.min(Es, Math.max(cs, os))
    }

    function Es(ss, ws, Gs) {
      const us = "number" === typeof Gs ? cs(ws, Gs) : Gs;
      return {
        ...ss,
        [ws]: us
      }
    }

    function Ks(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ns).every((us => Gs.includes(us) || ss[us] === ws[us]))
    }

    function bs(ss) {
      return Ks(ss, ns)
    }

    function os(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function Zs(ss) {
      const ws = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return ws ? parseInt(ws[1], 16) : null
    }
  },
  37271: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Us,
      i: () => Ps,
      m: () => xs
    });
    var us = Gs(67),
      ns = Gs(41),
      cs = Gs(37267),
      Es = Gs(37246);
    const Ks = "crosshairCode";
    let bs = null;
    const os = new Set;

    function Zs() {
      if (null === bs) {
        var ss;
        const ws = ns.f.getItem(Ks);
        bs = null !== (ss = "string" === typeof ws ? (0, cs.d)(ws) : null) && void 0 !== ss ? ss : Es.g
      }
      return bs
    }

    function Us(ss) {
      bs = ss, (0, Es.q)(ss) ? ns.f.removeItem(Ks) : ns.f.setItem(Ks, (0, cs.g)(ss));
      for (const ws of os) ws()
    }

    function Ps(ss) {
      return os.add(ss), () => {
        os.delete(ss)
      }
    }

    function xs() {
      const [ss, ws] = (0, us.useState)(Zs);
      return (0, us.useEffect)((() => {
        const ss = () => {
          ws(Zs())
        };
        return ss(), Ps(ss)
      }), []), ss
    }
  },
  11543: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => Ks
    });
    var us = Gs(824),
      ns = Gs(1998);
    class cs {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ws)
      }
      markAnswer(ss, ws) {
        this.mark("ahead" === ss ? "phase_ahead_answered" : "phase_own_answered", ws.at);
        const Gs = "ahead" === ss ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ws.askedAt || this.asks.has(Gs) || this.asks.set(Gs, {
          sentAtMs: ws.askedAt,
          readAtMs: ws.at
        })
      }
      arrivals() {
        return us.M.flatMap((ss => {
          const ws = this.asks.get(ss),
            Gs = void 0 === ws ? void 0 : (0, ns.e)(ws.sentAtMs, ws.readAtMs);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
      marked() {
        return us.M.flatMap((ss => {
          var ws;
          const Gs = null !== (ws = this.marks.get(ss)) && void 0 !== ws ? ws : Es.marks.get(ss);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
    }
    const Es = new cs;

    function Ks(ss) {
      Es.mark(ss)
    }
  },
  40666: (ss, ws, Gs) => {
    function us(ss, ws, Gs, us) {
      return !(Gs && !ss.aimable) && (!ws || ss.gun && "head" !== us)
    }

    function ns(ss) {
      return Math.max(.1 * ss, 1)
    }

    function cs(ss, ws) {
      return !ss && ws
    }
    Gs.d(ws, {
      b: () => cs,
      f: () => ns,
      h: () => us
    })
  },
  40673: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => Es
    });
    let us = null;
    const ns = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      cs = {
        crosshairAccuracy: ss => {
          const ws = ns.crosshairAccuracy.at(-1);
          ws ? ws.hook(ss) : us = ss
        },
        turnDamageIndicators: ss => {
          var ws;
          null === (ws = ns.turnDamageIndicators.at(-1)) || void 0 === ws || ws.hook(ss)
        },
        turnSoundCues: ss => {
          var ws;
          null === (ws = ns.turnSoundCues.at(-1)) || void 0 === ws || ws.hook(ss)
        }
      };

    function Es(ss, ws) {
      const Gs = {
          hook: ws
        },
        Es = ns[ss];
      if (Es.push(Gs), "crosshairAccuracy" === ss && null !== us) {
        const ss = us;
        us = null, cs.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Es.indexOf(Gs); - 1 !== ss && Es.splice(ss, 1)
      }
    }

    function Ks() {
      return cs
    }
  },
  37240: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => ns
    });
    var us = Gs(22);

    function ns(ss, ws) {
      return ss && !ws
    }

    function cs() {
      return ns(us.e.get("isTouchScreen"), us.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  40192: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => os,
      g: () => Es,
      h: () => Ks
    });
    var us = Gs(701),
      ns = Gs(2998);

    function cs(ss) {
      return ss === (0, ns.i)().mY ? (0, ns.i)().FY : ss
    }

    function Es(ss, ws) {
      const Gs = cs(ws);
      return String(Gs) === String(ss.FY) ? ss.FY : Gs
    }

    function Ks(ss) {
      return !(0, us.H)(ss) && cs(ss) === (0, ns.i)().FY
    }
    const bs = "gravity";

    function os() {
      return (0, ns.i)().physics[bs][1]
    }
  },
  40344: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      InGameUi: () => zs.c,
      LobbyLeaderboard: () => Hs.e,
      loadCharacterCustomisationUI: () => Ts,
      loadCharacterPreview: () => hs,
      loadGameAheadOfCode: () => Bs,
      matchmakeAndPlay: () => Ws,
      matchmakeForAhead: () => bs.d,
      setUpGame: () => Ss
    });
    var us = Gs(1428),
      ns = Gs(676),
      cs = Gs(22),
      Es = Gs(40349),
      Ks = Gs(40358),
      bs = Gs(40360),
      os = Gs(2335),
      Zs = Gs(40378);

    function Us() {
      return !1 !== os.e.get("canCustomiseChar")
    }
    let Ps = !1;
    var xs = Gs(1593),
      qs = Gs(6547),
      ks = Gs(1436),
      Qs = Gs(868),
      Ms = Gs(5891),
      ls = Gs(6544),
      Cs = Gs(40354),
      ms = Gs(11538);

    function gs() {
      return {
        joinStarted: ls.b,
        language: ks.f.get().getCurrentLanguageCode()
      }
    }

    function rs() {
      return new Promise((ss => {
        (0, qs.v)(ss)
      }))
    }

    function Ds() {
      (0, ls.b)() || (0, ms.loadWasmPlayAhead)().catch((ss => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ss)
      }))
    }
    var ys = Gs(5767),
      Fs = Gs(1231);
    var zs = Gs(40391),
      Os = Gs(924),
      Is = Gs(1546);
    let es = null;

    function Bs(ss, ws) {
      (es ??= (0, Is.m)(Os.r).then((ss => !0 === ss), (() => !1)), es).then((async Gs => {
        if (!Gs || !ws()) return;
        const us = await (0, ms.loadWasmPlay)();
        ws() && us.loadGameAheadOfCode(ss, ws)
      })).catch((() => {}))
    }
    var Hs = Gs(41008);

    function Ts() {
      return Gs.e(263).then((() => Gs(56991)))
    }

    function hs() {
      return Gs.e(658).then((() => Gs(56997)))
    }
    async function Ss() {
      return await async function() {
        if ((0, qs.f)()) {
          if ((0, Cs.e)()) try {
            await (0, qs.r)("wasm loads ahead");
            const ss = await (0, ms.importClientLoad)();
            await Promise.race([ss.startLoadAheadOfJoin(gs()), rs()]), await (0, qs.r)("wasm previews");
            const {
              pagePreviews: ws
            } = await Promise.all([Gs.e(180), Gs.e(101), Gs.e(251), Gs.e(280), Gs.e(105), Gs.e(104), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(250), Gs.e(55), Gs.e(313), Gs.e(81)]).then((() => Gs(57006)));
            ws().prefetch((0, qs.f)() ? qs.r : void 0)
          } catch (ss) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ss)
          }
          await rs()
        }
      }(), (0, ms.loadWasmPreviews)()
    }
    Ps || (Ps = !0, document.addEventListener("keydown", (ss => {
      (0, Zs.c)(ss, Us)
    }))), (0, Cs.e)() && (0, Ms.d)((() => {
      (0, ls.b)() || (0, ms.importClientLoad)().then((async ss => {
        if ((0, ls.b)()) return;
        const ws = ss.startLoadAheadOfJoin(gs());
        (0, Qs.e)((() => {
          (0, ls.b)() || ss.probeWebgl2AheadOfJoin()
        })), await ws, (0, Qs.e)(Ds)
      }), (ss => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ss)
      }))
    }));
    const ts = cs.e.get("router");
    null === ts ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ss(ws) {
      if ((0, Fs.f)(ws.state.location.pathname)) return void(0, ms.loadWasmPlay)().catch((() => {}));
      const Gs = ws.subscribe((us => {
        (0, Fs.f)(us.location.pathname) && (Gs(), (0, ys.c)().then((() => {
          ss(ws)
        })))
      }))
    }(ts), (0, Ks.e)(), (0, Es.d)();
    const Rs = (0, bs.c)((async function(ss, ws) {
      let {
        place: Gs,
        userContext: cs,
        direct: Es,
        matchedAt: Ks,
        rematch: bs
      } = ss;
      const os = Es ? 1 / 0 : Ks;
      let Zs;
      try {
        Zs = await (0, ms.loadWasmPlay)()
      } catch (Us) {
        return console.error("The wasm client did not load:", Us), (0, xs.q)({
          websocketUrl: null
        }), us.b.errorWithCode(String(Us), ns.p.CONNECT_TO_GAME_SERVER, {
          error: Us,
          severity: ws.aborted ? "low" : "medium",
          Kc: ws.aborted
        })
      }
      return Zs.playWasmGame({
        userContext: cs,
        place: Gs,
        matchedAt: os,
        rematch: bs
      }, ws)
    }));

    function Ws() {
      return (0, ms.loadWasmPlay)().catch((() => {})), Rs(...arguments)
    }
  },
  11538: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      importClientLoad: () => Us,
      loadWasmPlay: () => qs,
      loadWasmPlayAhead: () => ks,
      loadWasmPreviews: () => Qs
    });
    var us = Gs(5490),
      ns = Gs(2872),
      cs = Gs(2657),
      Es = Gs(6517),
      Ks = Gs(4630),
      bs = Gs(6544),
      os = Gs(11543);
    let Zs = null;

    function Us() {
      return Promise.all([Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(281), Gs.e(80)]).then((() => Gs(45155)))
    }

    function Ps() {
      return Promise.all([Gs.e(97), Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(250), Gs.e(194), Gs.e(313), Gs.e(119), Gs.e(281), Gs.e(264), Gs.e(348), Gs.e(85)]).then((() => Gs(45177)))
    }

    function xs() {
      Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(116), Gs.e(232), Gs.e(282), Gs.e(264), Gs.e(60)]).then((() => Gs(45292))).catch((() => {}))
    }

    function qs() {
      return Es.b.cancelDownloadForJoin(), (0, Ks.d)(), (0, ns.f)(), (0, bs.c)(), (0, cs.h)(), xs(), Us().then((ss => {
        let {
          startJoinLoad: ws
        } = ss;
        ws()
      }), (() => {})), Zs ??= Ps().then((ss => ((0, os.g)("phase_chunk"), ss.startWasmPlay(), (0, os.g)("phase_start"), ss.followPageUiPack((ss => {
        us.c.showGamePack(ss)
      })), ss)), (ss => {
        throw Zs = null, ss
      })), Zs
    }

    function ks() {
      return xs(), Gs.e(140).then((() => Gs(45333))).catch((() => {})), Ps().then((() => {
        (0, os.g)("phase_chunk")
      }))
    }

    function Qs() {
      return Ps().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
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

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  40365: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      d: () => Zs,
      h: () => xs,
      j: () => Us
    });
    var us = Gs(418),
      ns = Gs(997),
      cs = Gs(1009),
      Es = Gs(41);
    const Ks = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bs = "playSessionGameNameWithVariation",
      os = "wasMatchmakePlayer";

    function Zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      (0, cs.k)(ss, Ks)
    }

    function Us() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).setItem(os, !0)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      return (0, cs.e)(ss, Ks)
    }

    function xs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.h;
      const Gs = (0, cs.e)(ws, Ks),
        Zs = function(ss) {
          const ws = ss.getItem(bs);
          return "string" !== typeof ws ? null : ws
        }(ws),
        Us = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).getItem(os)
        }(ws);
      let Ps;
      return Ps = null !== Gs && null !== Zs && (0, cs.g)(ws, Ks) && function(ss, ws, Gs) {
          const ns = (0, us.ac)(ss),
            cs = (0, us.ac)(ws),
            Es = (0, us.Wb)(ss),
            Ks = (0, us.Wb)(ws);
          return !(ns !== cs || !Gs) || ns === cs && Es === Ks
        }(Zs, ss, Us) ? Gs : (0, ns.e)(), (0, cs.l)(ws, Ks, Ps), ws.setItem(bs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).removeItem(os)
        }(ws), Ps
    }
  },
  40362: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ds,
      g: () => ys
    });
    var us = Gs(716),
      ns = Gs(129),
      cs = Gs(961),
      Es = Gs(710),
      Ks = Gs(3584),
      bs = Gs(418),
      os = Gs(725),
      Zs = Gs(987),
      Us = Gs(1033),
      Ps = Gs(6326),
      xs = Gs(100),
      qs = Gs(763),
      ks = Gs(2090),
      Qs = Gs(750),
      Ms = Gs(40365),
      ls = Gs(41),
      Cs = Gs(1005),
      ms = Gs(967),
      gs = Gs(39848),
      rs = Gs(1593);

    function Ds() {
      var ss, ws;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (ws = navigator.language) && void 0 !== ws ? ws : "none"], "EN-gb"]
    }

    function ys(ss, ws, Gs, ys, Fs) {
      const zs = (0, us.l)(ws) ? (0, us.o)(ws) : null,
        Os = ss.isLoggedIn() && void 0 !== (0, ns.b)(cs.j, qs.siteUsed) ? (0, ms.h)() : null,
        {
          review: Is
        } = (0, rs.b)(),
        es = {
          cookies: (0, ks.getAllCookiesForGameNameWithVariation)(ws),
          isMobile: (0, xs.isMobile)(),
          isUsingCustomGameTexturePack: null !== zs && Fs(zs),
          generalCookies: {
            joinDiscord: !!ls.f.getItem("DiscordPressed"),
            newGo: Ps.e,
            ...ss.getMetricsCookies(),
            trafficCode: ys,
            compliance: xs.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, xs.getBrowserName)(),
            version: (0, xs.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, xs.getPlatformType)(),
            deviceType: (0, Qs.b)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: Gs,
          languages: Ds(),
          version: Es.e,
          siteUsed: qs.siteUsed,
          subsiteUsed: qs.subsiteUsed,
          playSessionId: (0, Ms.h)(ws),
          visitSessionId: (0, Cs.getVisitSessionId)(),
          clientReason: Zs.o.reason,
          budgetBasis: (0, gs.h)(),
          utcOffsetMinutes: (0, Ks.h)(),
          ...null !== Us.o && {
            diagClaim: Us.o.claimId
          },
          ...null !== Os && {
            webGpuLoss: Os
          },
          ...null !== Is && {
            review: Is
          }
        };
      return null !== zs && (0, bs.Uc)(zs) ? (es.lobbyName = (0, us.h)(zs, (0, us.m)(ws), Gs), {
        roomName: `classic_${os.g}`,
        joinOptions: es
      }) : {
        roomName: ws,
        joinOptions: es
      }
    }
  },
  40176: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => zs
    });
    var us = Gs(40179),
      ns = Gs(838),
      cs = Gs(7143),
      Es = Gs(40181),
      Ks = Gs(40187),
      bs = Gs(40251),
      os = Gs(40192),
      Zs = Gs(431),
      Us = Gs.n(Zs),
      Ps = Gs(2998),
      xs = Gs(40245),
      qs = Gs(25),
      ks = Gs(22),
      Qs = Gs(40200),
      Ms = Gs(40206),
      ls = Gs(40213),
      Cs = Gs(40221),
      ms = Gs(40235),
      gs = Gs(40238),
      rs = Gs(40242);
    const Ds = new Set(["note"]);
    const ys = {
      stop: () => ys,
      fade: () => ys,
      rate: () => ys,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ys,
      setPannerAttr: () => ys,
      setPosition: () => ys,
      setMuffle: () => ys
    };
    class Fs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new bs.i, this._howl = (0, Ks.countDecodesAs)(new cs.Howl({
          src: [...(0, us.r)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = this._howl.play(Es.e);
        ss && this._howl.loop(!0, ws);
        let Gs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ws);
        const us = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(ws), us
          },
          fade: (ss, Gs, ns) => {
            var cs;
            return null === (cs = this.liveHowl()) || void 0 === cs || cs.fade(ss, Gs, ns, ws), us
          },
          rate: ss => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.rate(ss, ws), us
          },
          stopsAtOnce: () => this._howl.playing(ws) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(ws);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(ws) ? 1e3 * this._howl.duration(ws) / this._howl.rate(ws) : 0,
          getVolume: () => Gs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Gs,
          setRelativeVolume: ss => {
            var ns;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return Gs = ks.e.get("soundOnFromAd") ? ss : 0, null === (ns = this.liveHowl()) || void 0 === ns || ns.volume(Math.min(1, Gs * this._volumeMultiplier.getTotalMultipliedVal()), ws), us
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: Gs,
              coneOuterAngle: ns = 360,
              coneOuterGain: cs,
              distanceModel: Es,
              maxDistance: Ks,
              panningModel: bs,
              refDistance: os,
              rolloffFactor: Zs
            } = ss;
            return this._setPannerAttr({
              id: ws,
              coneInnerAngle: Gs,
              coneOuterAngle: ns,
              coneOuterGain: cs,
              distanceModel: Es,
              maxDistance: Ks,
              panningModel: bs,
              refDistance: os,
              rolloffFactor: Zs
            }), us
          },
          setPosition: ss => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.pos(ss[2], ss[1], ss[0], ws), us
          },
          setMuffle: ss => {
            const Gs = this.liveHowl();
            return Gs && (0, rs.b)(Gs, ws, ss), us
          }
        };
        return us
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Es.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: ws,
          coneInnerAngle: Gs = 360,
          coneOuterAngle: us = 360,
          coneOuterGain: ns = 0,
          distanceModel: cs = "inverse",
          maxDistance: Es = 1e3,
          panningModel: Ks = "HRTF",
          refDistance: bs = xs.j,
          rolloffFactor: os = 1
        } = ss;
        const Zs = this.liveHowl();
        if (null === Zs) return;
        Zs.pannerAttr({
          coneOuterAngle: us
        }, ws);
        const Us = {
          coneInnerAngle: Gs,
          coneOuterAngle: us,
          coneOuterGain: ns,
          distanceModel: cs,
          maxDistance: Es,
          panningModel: Ks,
          refDistance: bs,
          rolloffFactor: os
        };
        Zs.pannerAttr(Us, ws)
      }
    }
    const zs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Qs.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
          const ws = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Gs of ws) Gs.setGlobalVolume(ss)
        }))
      }
      play(ss, ws) {
        var Gs;
        let cs, Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Gs = (0, Ps.i)()) || void 0 === Gs ? void 0 : Gs.FY,
          Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xs.f,
          bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xs.j,
          Zs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qs;
        (0, Ps.i)() ? cs = !!Array.isArray(Es) || (0, os.b)(Es) !== (null === (qs = (0, Ps.i)()) || void 0 === qs ? void 0 : qs.FY): cs = !1;
        const ks = (0, us.j)(ss),
          Ms = this.loadSound(cs ? this.spatialSounds : this.stereoSounds, ss);
        if (!cs) {
          const ss = Ms.play(Zs);
          return ss.setRelativeVolume(ws), ss
        }
        const ls = (0, Ps.i)(),
          Cs = Array.isArray(Es) ? Es : ls.JF.zC(Es),
          ms = ls.JF.zC(ls.FY);
        if (!Cs || Us().sqrDist(Cs, ms) > Ks * Ks) return ys;
        let rs;
        if (!Zs) {
          if (!this.spatialVoices.admit({
              group: Ds.has(ks) ? null : (0, Qs.h)(ss),
              loudness: (0, Qs.d)(ws, Us().YE(Cs, ms), bs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = rs) || void 0 === ss || ss.stop()
              }
            })) return ys
        }
        return rs = Ms.play(Zs), rs.setRelativeVolume(ws), rs.setPannerAttr({
          refDistance: bs
        }), rs.setPosition([Cs[0], Cs[1] + ns.i.ek * ns.i.playerEyeToHeightRatio, Cs[2]]), !Zs && (0, gs.f)() && (0, gs.c)(ks, ss, Cs[0] - ms[0], Cs[2] - ms[2]), rs
      }
      preload(ss) {
        const ws = (0, us.n)(ss) ? [ss] : (0, us.t)(ss);
        if (0 === ws.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const Gs of ws) this.loadSound(this.stereoSounds, Gs)
      }
      preloadAtIdle(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs.c;
        const Gs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const ns of Gs) this.idlePreloads.add(ns);
        const us = this.idlePreloadGeneration;
        (0, ls.e)(Gs, {
          ...ws,
          Kc: () => us !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (ws) {
              return Promise.reject(ws)
            }
          }
        })
      }
      loadSound(ss, ws) {
        const Gs = ss[ws];
        if (Gs) return Gs;
        const ns = this.makeSound(ss, ws);
        for (const Es of null !== (cs = (0, us.p)(ws)) && void 0 !== cs ? cs : []) {
          var cs;
          ss[Es] || this.makeSound(ss, Es)
        }
        return ns
      }
      makeSound(ss, ws) {
        (0, Cs.e)(ws);
        const Gs = new Fs(ws);
        return Gs.setGlobalVolume(ks.e.get("soundVolume")), ss[ws] = Gs, Gs
      }
      freeSoundsAfterGame() {
        (0, ms.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [ws, Gs] of Object.entries(ss)) !Ms.b.has((0, us.j)(ws)) && Gs.loaded() && (Gs.unloadOnceIdle(), delete ss[ws])
      }
    }
  },
  40811: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(129);
    const ns = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function cs(ss) {
      return (0, us.b)(ns, ss)
    }
  },
  39731: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Qs,
      C: () => Ms,
      F: () => Cs,
      c: () => ns,
      d: () => xs,
      f: () => Es,
      g: () => qs,
      h: () => ls,
      k: () => Ps,
      m: () => ms,
      p: () => cs,
      s: () => Zs,
      w: () => Us,
      y: () => ks
    });
    var us = Gs(2269);
    const ns = [{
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

    function cs(ss) {
      return (0, us.s)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Es(ss, ws) {
      const {
        numLines: Gs,
        charsPerLine: us
      } = ns[ws];
      return gs(ss, Gs, us, !1)
    }
    const Ks = 7 / 8,
      bs = .25,
      os = 8;

    function Zs(ss, ws) {
      return {
        width: Math.min(ss, os) - 2 * bs,
        height: Math.min(ws, os) - 2 * bs
      }
    }

    function Us(ss, ws, Gs) {
      const us = Zs(ss, ws),
        {
          numLines: cs,
          charsPerLine: Es
        } = ns[Gs];
      return {
        numLines: Math.max(1, Math.floor(cs / Ks * us.height)),
        charsPerLine: Math.max(1, Math.floor(Es * us.width))
      }
    }

    function Ps(ss, ws, Gs, us) {
      const {
        numLines: ns,
        charsPerLine: cs
      } = Us(Gs, us, ws);
      return gs(ss, ns, cs, !1)
    }
    const xs = 32e3;

    function qs(ss) {
      return ss.slice(0, xs)
    }
    const ks = 512e3,
      Qs = 64,
      Ms = ks;

    function ls(ss, ws) {
      const Gs = Math.max(0, Ms - ws),
        us = Math.min(ks, Gs);
      return ss.slice(0, us)
    }
    const Cs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      eE: {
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

    function ms(ss, ws) {
      const {
        numLines: Gs,
        charsPerLine: us
      } = Cs[ws];
      return gs(ss, Gs, us, !1)
    }

    function gs(ss, ws, Gs, us, ns) {
      (ns || us) && (ss = ss.slice(0, null !== ns && void 0 !== ns ? ns : ws * Gs));
      const cs = ss.split("\n");
      if (cs.length > ws && cs.splice(ws, cs.length - ws), !us)
        for (let Es = 0; Es < cs.length; Es++) {
          const ss = cs[Es];
          ss.length > Gs && (cs[Es] = ss.substring(0, Gs), cs.length < ws && cs.splice(Es + 1, 0, ss.substring(Gs)))
        }
      return cs.join("\n")
    }
  },
  40807: (ss, ws, Gs) => {
    function us(ss, ws) {
      var Gs, us, ns, cs, Es, Ks, bs, os;
      return ss.name === ws.name && ((null === (Gs = ss.attributes) || void 0 === Gs || null === (us = Gs.customAttributes) || void 0 === us ? void 0 : us.stackKey) === (null === (ns = ws.attributes) || void 0 === ns || null === (cs = ns.customAttributes) || void 0 === cs ? void 0 : cs.stackKey) && (!0 !== (null === (Es = ss.attributes) || void 0 === Es || null === (Ks = Es.customAttributes) || void 0 === Ks ? void 0 : Ks.unstackable) && !0 !== (null === (bs = ws.attributes) || void 0 === bs || null === (os = bs.customAttributes) || void 0 === os ? void 0 : os.unstackable)))
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  11990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(11912);
    const ns = "Air",
      cs = Object.freeze(new us.f(ns, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40936: (ss, ws, Gs) => {
    function us(ss) {
      return ss.includes("Leaf Bed")
    }

    function ns(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !us(ss)
    }

    function cs(ss) {
      return ss.includes(" Strongbed")
    }

    function Es(ss) {
      return us(ss) || ns(ss) || cs(ss)
    }
    Gs.d(ws, {
      e: () => Es,
      i: () => us,
      j: () => cs,
      k: () => ns
    })
  },
  40929: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(40936),
      ns = Gs(11861);
    const cs = [],
      Es = [],
      Ks = [],
      bs = [];
    for (const Zs of Object.keys(ns.n))(0, us.i)(Zs) ? cs.push(Zs) : (0, us.k)(Zs) && Es.push(Zs), (0, us.j)(Zs) && Ks.push(Zs), (Zs.includes(" Bed Head") || Zs.includes(" Strongbed Head")) && bs.push(Zs);
    const os = {
      leafBeds: cs,
      woolBeds: Es,
      strongBeds: Ks,
      beds: [...cs, ...Es, ...Ks],
      bedHeads: bs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8698: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => ns,
      m: () => bs,
      n: () => cs,
      o: () => os,
      r: () => us,
      s: () => Ks
    });
    let us = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      ns = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      cs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Es = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      bs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    us.DEFAULT, us.BOAT, ns.SPEED, us.GLIDER, cs.DIAMOND, us.BALLOON, Es.BLACK, us.SLEEPING, Ks.ROTATION_4, us.RIDING_MOB, us.CAR, bs.MOONSTONE_MINING_DRILL, us.HOVERCRAFT;
    let os = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  37259: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);