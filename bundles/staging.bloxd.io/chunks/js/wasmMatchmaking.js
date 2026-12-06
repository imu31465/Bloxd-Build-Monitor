export const id = 82;
export const ids = [82, 192];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  39745: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => us
    });
    ts(36467);
    var ks = ts(49),
      os = ts(1762),
      Es = ts(2347),
      Ps = ts(2418),
      Os = ts(12),
      zs = ts(3846),
      hs = ts(39754),
      ps = ts(39761),
      xs = ts(36448),
      Ds = ts(36459),
      qs = ts(36474),
      fs = ts(1516);
    const Hs = (0, ks.memo)((function() {
      var ss;
      const {
        isTouchScreen: Cs,
        clientEscMenuOptions: ts,
        scriptedCameraFacing: Es,
        crosshairShownOverride: Hs,
        crosshairGameView: Ms
      } = (0, Os.j)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ws = (0, zs.i)("gunshotOrigin"), Xs = (0, ks.useRef)(null), As = (0, ks.useRef)(!1), [Ss, ns] = (0, ks.useState)(Ts);
      (0, os.e)("cameraZoomSet", ns), (0, ks.useEffect)((() => {
        ns(Ts())
      }), []);
      const vs = (0, Ps.g)("heldItemAim"),
        Vs = vs.gun,
        Gs = (0, qs.d)(),
        as = (0, ks.useRef)(Gs);
      as.current = Gs;
      const [Fs, Bs] = (0, ks.useState)(!1);
      (0, ks.useEffect)((() => (0, ps.g)("crosshairAccuracy", us)), []), (0, os.e)("mouseState", (ss => {
        let {
          isDown: Cs
        } = ss;
        As.current = Cs, Xs.current && (Xs.current.style.transform = (0, Ds.f)(Cs, as.current.growOnClick)), "shapes" === as.current.style && Bs(Cs)
      }));
      const bs = (0, xs.d)(Cs, ts.touchActionButtons);
      return (null !== (ss = (0, hs.c)(Ms, Hs)) && void 0 !== ss ? ss : (0, hs.h)(vs, Ss > 1, bs, ws)) ? "movement" === Es || "cursor" === Es ? null : (0, fs.jsxs)(fs.Fragment, {
        children: [Vs && (0, fs.jsx)(ls, {
          custom: Gs.forGuns && "shapes" === Gs.style ? Gs : null,
          touch: Cs
        }), !Vs && (0, fs.jsx)(Ds.d, {
          settings: Gs,
          touch: Cs,
          pressRef: Xs,
          pressed: "shapes" === Gs.style ? Fs : As.current
        })]
      }) : null
    }));

    function Ts() {
      return Es.gameBridge.lookup("cameraZoom", null)
    }
    const Ms = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      ws = {
        current: null
      },
      Xs = {
        current: null
      };
    let As = 0,
      Ss = 0;

    function us(ss) {
      Ss = ss, Ms[0].current || ws.current || Xs.current ? vs(ss) : As = ss
    }

    function ns(ss) {
      return ((0, hs.g)(ss) - (0, hs.g)(0)) * window.innerHeight / 100
    }

    function vs(ss) {
      var Cs;
      if (null === (Cs = Xs.current) || void 0 === Cs || Cs.call(Xs, ns(ss)), Ms[0].current) {
        const Cs = `${(0,hs.g)(ss)}vh`;
        Ms[0].current.style.transform = `translateX(calc(0px - ${Cs}))`, Ms[1].current.style.transform = `translateX(calc(0px + ${Cs}))`, Ms[2].current.style.transform = `translateY(calc(0px - ${Cs}))`, Ms[3].current.style.transform = `translateY(calc(0px + ${Cs}))`
      }
      ws.current && (ws.current.style.filter = `blur(${Math.round(ss/10)}px)`)
    }

    function ls(ss) {
      let {
        custom: Cs,
        touch: ts
      } = ss;
      const Es = (0, os.g)("aimingOverlay", "none"),
        Ps = "1.2vh",
        Os = "0.3vh";
      (0, ks.useEffect)((() => {
        As && vs(As)
      }), []);
      const zs = (0, ks.useRef)(null !== Cs);
      return (0, ks.useLayoutEffect)((() => {
        var ss;
        Cs ? null === (ss = Xs.current) || void 0 === ss || ss.call(Xs, ns(Ss)) : zs.current && vs(Ss);
        zs.current = null !== Cs
      }), [Cs]), (0, fs.jsxs)(fs.Fragment, {
        children: ["sniper" === Es && (0, fs.jsxs)("div", {
          ref: ws,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, fs.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, fs.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, fs.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, fs.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, fs.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Es ? 0 : 1
          },
          children: [Cs && (0, fs.jsx)(Ds.d, {
            settings: Cs,
            touch: ts,
            spreadRef: Xs
          }), !Cs && (0, fs.jsxs)(fs.Fragment, {
            children: [(0, fs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ps,
                height: Os,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ms[0]
            }), (0, fs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ps,
                height: Os,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ms[1]
            }), (0, fs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Os,
                height: Ps,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ms[2]
            }), (0, fs.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Os,
                height: Ps,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ms[3]
            })]
          })]
        })]
      })
    }
  },
  36459: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Hs,
      f: () => fs
    });
    ts(36467);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(36453);

    function Os(ss, Cs) {
      return Math.max(1, Math.round(ss * Cs))
    }

    function zs(ss, Cs) {
      const ts = Cs * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        ks = function(ss, Cs) {
          if (ss.lines) return Os(ss.lineThickness, Cs) % 2;
          if (ss.dot) return Os(ss.dotSize, Cs) % 2;
          return hs(ss, Cs) % 2
        }(ss, Cs),
        os = ps(ss.lineThickness * ts, ks),
        Es = Os(ss.lineLength, ts),
        Ps = Math.round(ss.gap * ts),
        zs = ss.outline > 0 ? Os(ss.outline, ts) : 0,
        Ds = [];
      if (ss.lines && (Ds.push({
          x: os + Ps,
          y: 0,
          w: Es,
          h: os,
          arm: "right"
        }), Ds.push({
          x: -Ps - Es,
          y: 0,
          w: Es,
          h: os,
          arm: "left"
        }), Ds.push({
          x: 0,
          y: os + Ps,
          w: os,
          h: Es,
          arm: "down"
        }), ss.tStyle || Ds.push({
          x: 0,
          y: -Ps - Es,
          w: os,
          h: Es,
          arm: "up"
        }), 0 === Ps && Ds.push({
          x: 0,
          y: 0,
          w: os,
          h: os
        })), ss.dot) {
        const Cs = ps(ss.dotSize * ts, ks),
          Es = ss.lines && 0 === Ps && ss.dotSize > ss.lineThickness ? Math.max(Cs, os + 2) : Cs,
          Os = (os - Es) / 2;
        Ds.push({
          x: Os,
          y: Os,
          w: Es,
          h: Es
        })
      }
      const qs = Ds.map((ss => ({
        ...ss,
        x: ss.x - zs,
        y: ss.y - zs,
        w: ss.w + 2 * zs,
        h: ss.h + 2 * zs
      })));
      let fs = null,
        Hs = null;
      if (ss.circle) {
        const Cs = Os(ss.circleThickness, ts),
          Es = function(ss, Cs) {
            return ss + (ss % 2 === Cs ? 0 : 1)
          }(hs(ss, ts), ks),
          Ps = (os - Es) / 2;
        fs = xs(Ps, Es, Cs), zs > 0 && (Hs = xs(Ps - zs, Es + 2 * zs, Cs + 2 * zs))
      }
      return {
        cell: os,
        fills: Ds,
        outlines: zs > 0 ? qs : [],
        ring: fs,
        ringOutline: Hs
      }
    }

    function hs(ss, Cs) {
      return Math.round(ss.circleRadius * Cs * 2 + Os(ss.circleThickness, Cs))
    }

    function ps(ss, Cs) {
      return Math.max(2 - Cs, 2 * Math.round((ss - Cs) / 2) + Cs)
    }

    function xs(ss, Cs, ts) {
      const ks = 2 * ts >= Cs - 1;
      return {
        x: ss,
        y: ss,
        size: Cs,
        border: Math.min(ts, Math.floor(Cs / 2)),
        filled: ks
      }
    }
    var Ds = ts(1516);
    const qs = 1.4;

    function fs(ss, Cs) {
      return ss && Cs ? `scale(${qs})` : "scale(1)"
    }

    function Hs(ss) {
      return "classic" === ss.settings.style ? (0, Ds.jsx)(ws, {
        ...ss
      }) : (0, Ds.jsx)(ls, {
        ...ss
      })
    }
    const Ts = .125;

    function Ms(ss, Cs) {
      const ts = {};
      if (ss.color !== Ps.f.color && (ts.color = (0, Ps.l)(ss.color)), ss.opacity !== Ps.f.opacity && (ts.opacity = ss.opacity / 100), ss.outline !== Ps.f.outline || ss.outlineColor !== Ps.f.outlineColor) {
        const Cs = ss.outline,
          ks = (0, Ps.l)(ss.outlineColor);
        ts.textShadow = Cs > 0 ? `-${Cs}px 0 ${ks}, 0 ${Cs}px ${ks}, ${Cs}px 0 ${ks}, 0 -${Cs}px ${ks}` : "none"
      }
      if (ss.size !== Ps.f.size) {
        const ks = ss.size / 100;
        ts.fontSize = Cs ? `calc(max(1.3rem, 18px) * ${ks})` : `calc(1.3rem * ${ks})`, ts.marginTop = `-${Ts}em`, ts.transformOrigin = `50% calc(50% + ${Ts}em)`
      }
      return ts
    }

    function ws(ss) {
      let {
        settings: Cs,
        touch: ts,
        inPreview: ks,
        inEditor: Es,
        pressed: Ps = !1,
        pressRef: Os
      } = ss;
      return (0, Ds.jsx)("div", {
        className: os()("Crosshair", {
          Touch: ts,
          CrosshairInPreview: ks,
          CrosshairInEditor: Es || ks
        }),
        ref: Os,
        style: {
          transform: fs(Ps, Cs.growOnClick),
          ...Ms(Cs, ts)
        },
        children: "+"
      })
    }

    function Xs(ss, Cs) {
      return ss / Cs + "px"
    }

    function As(ss, Cs, ts, ks) {
      return {
        ...ns(ss, Cs, ts),
        width: Xs(ss.w, ts),
        height: Xs(ss.h, ts),
        background: ks
      }
    }

    function Ss(ss, Cs, ts) {
      return {
        left: Xs(ss.x, Cs),
        top: Xs(ss.y, Cs),
        width: Xs(ss.size, Cs),
        height: Xs(ss.size, Cs),
        borderWidth: Xs(ss.border, Cs),
        borderColor: ts,
        background: ss.filled ? ts : void 0
      }
    }
    const us = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ns(ss, Cs, ts) {
      const [ks, os] = ss.arm ? us[ss.arm] : [0, 0], Es = Math.round(Cs * ts);
      return {
        left: Xs(ss.x + ks * Es, ts),
        top: Xs(ss.y + os * Es, ts)
      }
    }

    function vs(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function ls(ss) {
      let {
        settings: Cs,
        inPreview: ts,
        inEditor: ks,
        pressed: Os = !1,
        spread: hs,
        spreadRef: ps
      } = ss;
      const xs = (0, Es.useRef)(null),
        {
          box: fs,
          dpr: Hs
        } = function(ss) {
          const [Cs, ts] = (0, Es.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Es.useLayoutEffect)((() => {
            const Cs = ss.current;
            if (!Cs) return;
            const ks = () => {
              const ss = Cs.getBoundingClientRect(),
                ks = window.devicePixelRatio || 1;
              ts((Cs => Cs.dpr === ks && Cs.box.left === ss.left && Cs.box.top === ss.top && Cs.box.width === ss.width && Cs.box.height === ss.height ? Cs : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: ks
              }))
            };
            ks();
            const os = new ResizeObserver(ks);
            return os.observe(Cs), window.addEventListener("resize", ks), window.addEventListener("scroll", ks, !0), () => {
              os.disconnect(), window.removeEventListener("resize", ks), window.removeEventListener("scroll", ks, !0)
            }
          }), [ss]), Cs
        }(xs),
        Ts = (0, Es.useRef)(Hs);
      Ts.current = Hs;
      const Ms = zs(Cs, Hs, Os && Cs.growOnClick ? qs : 1),
        ws = function(ss, Cs, ts) {
          const ks = Math.round((ss.left + ss.width / 2) * ts - Cs / 2),
            os = Math.round((ss.top + ss.height / 2) * ts - Cs / 2);
          return {
            x: ks / ts - ss.left,
            y: os / ts - ss.top
          }
        }(fs, Ms.cell, Hs),
        Xs = (0, Ps.l)(Cs.color),
        us = (0, Ps.l)(Cs.outlineColor),
        ls = (0, Es.useRef)(0);
      (0, Es.useLayoutEffect)((() => {
        if (ps) return ps.current = ss => {
          var Cs;
          ls.current = ss, null === (Cs = xs.current) || void 0 === Cs || Cs.querySelectorAll("[data-arm]").forEach((Cs => {
            Object.assign(Cs.style, ns(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Cs), ss, Ts.current))
          }))
        }, () => {
          ps.current = null
        }
      }), [ps]);
      const Vs = null !== hs && void 0 !== hs ? hs : ls.current;
      return (0, Ds.jsx)("div", {
        ref: xs,
        className: os()("CrosshairShapes", {
          CrosshairInPreview: ts,
          CrosshairInEditor: ks || ts,
          CrosshairSpreads: void 0 !== ps
        }),
        children: (0, Ds.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ws.x,
            top: ws.y,
            opacity: Cs.opacity / 100
          },
          children: (0, Ds.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ms.ringOutline && (0, Ds.jsx)("div", {
              className: "CrosshairRing",
              style: Ss(Ms.ringOutline, Hs, us)
            }), Ms.outlines.map(((ss, Cs) => (0, Ds.jsx)("div", {
              className: "CrosshairPart",
              ...vs(ss),
              style: As(ss, Vs, Hs, us)
            }, `o${Cs}`))), Ms.ring && (0, Ds.jsx)("div", {
              className: "CrosshairRing",
              style: Ss(Ms.ring, Hs, Xs)
            }), Ms.fills.map(((ss, Cs) => (0, Ds.jsx)("div", {
              className: "CrosshairPart",
              ...vs(ss),
              style: As(ss, Vs, Hs, Xs)
            }, `f${Cs}`)))]
          })
        })
      })
    }
  },
  36470: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      g: () => Ts,
      j: () => Hs
    });
    var ks = ts(36453);
    const os = "XH1-",
      Es = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ps = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Os = ["color", "outlineColor"],
      zs = 1 + 3 * Os.length + Ps.length + 1,
      hs = Math.ceil(8 * zs / Math.log2(62)),
      ps = os.length + hs;

    function xs(ss) {
      let Cs = 90;
      for (const ts of ss) Cs = 31 * Cs + ts & 255;
      return Cs
    }
    const Ds = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      qs = BigInt(Ds.length);

    function fs(ss, Cs) {
      let ts = 0n;
      for (const os of ss) {
        const ss = Ds.indexOf(os);
        if (ss < 0) return null;
        ts = ts * qs + BigInt(ss)
      }
      if (ts >> BigInt(8 * Cs) !== 0n) return null;
      const ks = [];
      for (let os = 0; os < Cs; os++) ks.unshift(Number(0xffn & ts)), ts >>= 8n;
      return ks
    }

    function Hs(ss) {
      let Cs = "shapes" === ss.style ? 1 : 0;
      Es.forEach(((ts, ks) => {
        ss[ts] && (Cs |= 1 << ks + 1)
      }));
      const ts = [Cs];
      for (const os of Os) {
        const Cs = (0, ks.j)(os, ss[os]);
        ts.push(Cs >> 16 & 255, Cs >> 8 & 255, 255 & Cs)
      }
      for (const os of Ps) {
        const {
          min: Cs,
          step: Es
        } = ks.d[os];
        ts.push(Math.round(((0, ks.j)(os, ss[os]) - Cs) / Es))
      }
      return ts.push(xs(ts)), os + function(ss, Cs) {
        let ts = 0n;
        for (const os of ss) ts = ts << 8n | BigInt(os);
        let ks = "";
        for (let os = 0; os < Cs; os++) ks = Ds[Number(ts % qs)] + ks, ts /= qs;
        return ks
      }(ts, hs)
    }

    function Ts(ss) {
      for (const Cs of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${hs}})`, "gi"))) {
        const ss = Ms(fs(Cs[1], zs));
        if (ss) return ss
      }
      return null
    }

    function Ms(ss) {
      if (!ss || ss.length !== zs || xs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Cs = ss[0],
        ts = {
          ...ks.f,
          style: 1 & Cs ? "shapes" : "classic"
        };
      Es.forEach(((ss, ks) => {
        ts[ss] = 0 !== (Cs & 1 << ks + 1)
      }));
      let os = 1;
      for (const ks of Os) ts[ks] = ss[os] << 16 | ss[os + 1] << 8 | ss[os + 2], os += 3;
      for (const Es of Ps) {
        const {
          min: Cs,
          step: Ps
        } = ks.d[Es];
        ts[Es] = (0, ks.j)(Es, Cs + ss[os] * Ps), os++
      }
      return ts
    }
  },
  36453: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => os,
      j: () => Es,
      l: () => hs,
      o: () => zs,
      p: () => ps,
      t: () => Os,
      w: () => Ps
    });
    const ks = {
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
      os = Object.freeze({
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

    function Es(ss, Cs) {
      var ts;
      const {
        min: Es,
        max: Ps,
        step: Os
      } = ks[ss];
      if (!Number.isFinite(Cs)) return os[ss];
      const zs = (null !== (ts = String(Os).split(".")[1]) && void 0 !== ts ? ts : "").length,
        hs = Number((Math.round(Cs / Os) * Os).toFixed(zs));
      return Math.min(Ps, Math.max(Es, hs))
    }

    function Ps(ss, Cs, ts) {
      const ks = "number" === typeof ts ? Es(Cs, ts) : ts;
      return {
        ...ss,
        [Cs]: ks
      }
    }

    function Os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(os).every((ks => ts.includes(ks) || ss[ks] === Cs[ks]))
    }

    function zs(ss) {
      return Os(ss, os)
    }

    function hs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function ps(ss) {
      const Cs = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Cs ? parseInt(Cs[1], 16) : null
    }
  },
  36474: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      d: () => Ds
    });
    var ks = ts(49),
      os = ts(21),
      Es = ts(36470),
      Ps = ts(36453);
    const Os = "crosshairCode";
    let zs = null;
    const hs = new Set;

    function ps() {
      if (null === zs) {
        var ss;
        const Cs = os.i.getItem(Os);
        zs = null !== (ss = "string" === typeof Cs ? (0, Es.g)(Cs) : null) && void 0 !== ss ? ss : Ps.f
      }
      return zs
    }

    function xs(ss) {
      zs = ss, (0, Ps.o)(ss) ? os.i.removeItem(Os) : os.i.setItem(Os, (0, Es.j)(ss));
      for (const Cs of hs) Cs()
    }

    function Ds() {
      const [ss, Cs] = (0, ks.useState)(ps);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Cs(ps())
        };
        return ss(), ts = ss, hs.add(ts), () => {
          hs.delete(ts)
        };
        var ts
      }), []), ss
    }
  },
  11178: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      f: () => Ps
    });
    var ks = ts(818);
    class os {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Cs)
      }
      marked() {
        return ks.T.flatMap((ss => {
          var Cs;
          const ts = null !== (Cs = this.marks.get(ss)) && void 0 !== Cs ? Cs : Es.marks.get(ss);
          return void 0 === ts ? [] : [
            [ss, ts]
          ]
        }))
      }
    }
    const Es = new os;

    function Ps(ss) {
      Es.mark(ss)
    }
  },
  39754: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks) {
      return !(ts && !ss.aimable) && (!Cs || ss.gun && "head" !== ks)
    }

    function os(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Es(ss, Cs) {
      return !ss && Cs
    }
    ts.d(Cs, {
      c: () => Es,
      g: () => os,
      h: () => ks
    })
  },
  39761: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      g: () => Ps
    });
    let ks = null;
    const os = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Es = {
        crosshairAccuracy: ss => {
          const Cs = os.crosshairAccuracy.at(-1);
          Cs ? Cs.hook(ss) : ks = ss
        },
        turnDamageIndicators: ss => {
          var Cs;
          null === (Cs = os.turnDamageIndicators.at(-1)) || void 0 === Cs || Cs.hook(ss)
        },
        turnSoundCues: ss => {
          var Cs;
          null === (Cs = os.turnSoundCues.at(-1)) || void 0 === Cs || Cs.hook(ss)
        }
      };

    function Ps(ss, Cs) {
      const ts = {
          hook: Cs
        },
        Ps = os[ss];
      if (Ps.push(ts), "crosshairAccuracy" === ss && null !== ks) {
        const ss = ks;
        ks = null, Es.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Ps.indexOf(ts); - 1 !== ss && Ps.splice(ss, 1)
      }
    }

    function Os() {
      return Es
    }
  },
  36448: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => os
    });
    var ks = ts(12);

    function os(ss, Cs) {
      return ss && !Cs
    }

    function Es() {
      return os(ks.c.get("isTouchScreen"), ks.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  39407: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => hs,
      f: () => Ps,
      h: () => Os
    });
    var ks = ts(707),
      os = ts(2808);

    function Es(ss) {
      return ss === (0, os.e)().bY ? (0, os.e)().RY : ss
    }

    function Ps(ss, Cs) {
      const ts = Es(Cs);
      return String(ts) === String(ss.RY) ? ss.RY : ts
    }

    function Os(ss) {
      return !(0, ks.N)(ss) && Es(ss) === (0, os.e)().RY
    }
    const zs = "gravity";

    function hs() {
      return (0, os.e)().physics[zs][1]
    }
  },
  39522: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      InGameUi: () => Vs.c,
      LobbyLeaderboard: () => bs.b,
      loadCharacterCustomisationUI: () => cs,
      loadCharacterPreview: () => Ks,
      loadGameAheadOfCode: () => Bs,
      matchmakeAndPlay: () => Us,
      matchmakeForAhead: () => zs.g,
      setUpGame: () => Rs
    });
    var ks = ts(1455),
      os = ts(692),
      Es = ts(12),
      Ps = ts(39530),
      Os = ts(39536),
      zs = ts(39544),
      hs = ts(2380),
      ps = ts(39577);

    function xs() {
      return !1 !== hs.e.get("canCustomiseChar")
    }
    let Ds = !1;
    var qs = ts(1619),
      fs = ts(6163),
      Hs = ts(1464),
      Ts = ts(857),
      Ms = ts(5483),
      ws = ts(6157),
      Xs = ts(39533),
      As = ts(11171);

    function Ss() {
      return {
        joinStarted: ws.b,
        language: Hs.g.get().getCurrentLanguageCode()
      }
    }

    function us() {
      return new Promise((ss => {
        (0, fs.q)(ss)
      }))
    }

    function ns() {
      (0, ws.b)() || (0, As.loadWasmPlayAhead)().catch((ss => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ss)
      }))
    }
    var vs = ts(5368),
      ls = ts(1237);
    var Vs = ts(39590),
      Gs = ts(934),
      as = ts(1580);
    let Fs = null;

    function Bs(ss, Cs) {
      (Fs ??= (0, as.k)(Gs.l).then((ss => !0 === ss), (() => !1)), Fs).then((async ts => {
        if (!ts || !Cs()) return;
        const ks = await (0, As.loadWasmPlay)();
        Cs() && ks.loadGameAheadOfCode(ss, Cs)
      })).catch((() => {}))
    }
    var bs = ts(40093);

    function cs() {
      return ts.e(254).then((() => ts(55964)))
    }

    function Ks() {
      return ts.e(644).then((() => ts(55973)))
    }
    async function Rs() {
      return await async function() {
        if ((0, fs.g)()) {
          if ((0, Xs.g)()) try {
            await (0, fs.n)("wasm loads ahead");
            const ss = await (0, As.importClientLoad)();
            await Promise.race([ss.startLoadAheadOfJoin(Ss()), us()]), await (0, fs.n)("wasm previews");
            const {
              pagePreviews: Cs
            } = await Promise.all([ts.e(176), ts.e(99), ts.e(242), ts.e(266), ts.e(160), ts.e(269), ts.e(159), ts.e(102), ts.e(241), ts.e(101), ts.e(55), ts.e(268), ts.e(79)]).then((() => ts(55987)));
            Cs().prefetch((0, fs.g)() ? fs.n : void 0)
          } catch (ss) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ss)
          }
          await us()
        }
      }(), (0, As.loadWasmPreviews)()
    }
    Ds || (Ds = !0, document.addEventListener("keydown", (ss => {
      (0, ps.b)(ss, xs)
    }))), (0, Xs.g)() && (0, Ms.f)((() => {
      (0, ws.b)() || (0, As.importClientLoad)().then((async ss => {
        if ((0, ws.b)()) return;
        const Cs = ss.startLoadAheadOfJoin(Ss());
        (0, Ts.d)((() => {
          (0, ws.b)() || ss.probeWebgl2AheadOfJoin()
        })), await Cs, (0, Ts.d)(ns)
      }), (ss => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ss)
      }))
    }));
    const Ls = Es.c.get("router");
    null === Ls ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ss(Cs) {
      if ((0, ls.e)(Cs.state.location.pathname)) return void(0, As.loadWasmPlay)().catch((() => {}));
      const ts = Cs.subscribe((ks => {
        (0, ls.e)(ks.location.pathname) && (ts(), (0, vs.e)().then((() => {
          ss(Cs)
        })))
      }))
    }(Ls), (0, Os.c)(), (0, Ps.d)();
    const gs = (0, zs.c)((async function(ss, Cs) {
      let {
        place: ts,
        userContext: Es,
        direct: Ps,
        matchedAt: Os,
        rematch: zs
      } = ss;
      const hs = Ps ? 1 / 0 : Os;
      let ps;
      try {
        ps = await (0, As.loadWasmPlay)()
      } catch (xs) {
        return console.error("The wasm client did not load:", xs), (0, qs.p)({
          websocketUrl: null
        }), ks.e.errorWithCode(String(xs), os.j.CONNECT_TO_GAME_SERVER, {
          error: xs,
          severity: Cs.aborted ? "low" : "medium",
          kC: Cs.aborted
        })
      }
      return ps.playWasmGame({
        userContext: Es,
        place: ts,
        matchedAt: hs,
        rematch: zs
      }, Cs)
    }));

    function Us() {
      return (0, As.loadWasmPlay)().catch((() => {})), gs(...arguments)
    }
  },
  11171: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      importClientLoad: () => xs,
      loadWasmPlay: () => fs,
      loadWasmPlayAhead: () => Hs,
      loadWasmPreviews: () => Ts
    });
    var ks = ts(5092),
      os = ts(3455),
      Es = ts(2708),
      Ps = ts(6137),
      Os = ts(5448),
      zs = ts(6157),
      hs = ts(11178);
    let ps = null;

    function xs() {
      return Promise.all([ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(271), ts.e(78)]).then((() => ts(44226)))
    }

    function Ds() {
      return Promise.all([ts.e(95), ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(241), ts.e(188), ts.e(268), ts.e(114), ts.e(255), ts.e(271), ts.e(83)]).then((() => ts(44257)))
    }

    function qs() {
      Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(116), ts.e(113), ts.e(333), ts.e(334), ts.e(226), ts.e(306), ts.e(255), ts.e(60)]).then((() => ts(44401))).catch((() => {}))
    }

    function fs() {
      return Ps.d.cancelDownloadForJoin(), (0, Os.d)(), (0, os.d)(), (0, zs.c)(), (0, Es.h)(), qs(), xs().then((ss => {
        let {
          startJoinLoad: Cs
        } = ss;
        Cs()
      }), (() => {})), ps ??= Ds().then((ss => ((0, hs.f)("phase_chunk"), ss.startWasmPlay(), (0, hs.f)("phase_start"), ss.followPageUiPack((ss => {
        ks.d.showGamePack(ss)
      })), ss)), (ss => {
        throw ps = null, ss
      })), ps
    }

    function Hs() {
      return qs(), ts.e(135).then((() => ts(44445))).catch((() => {})), Ds().then((() => {
        (0, hs.f)("phase_chunk")
      }))
    }

    function Ts() {
      return Ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  39560: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => ps,
      i: () => qs,
      k: () => xs
    });
    var ks = ts(404),
      os = ts(1007),
      Es = ts(1020),
      Ps = ts(21);
    const Os = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      zs = "playSessionGameNameWithVariation",
      hs = "wasMatchmakePlayer";

    function ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      (0, Es.j)(ss, Os)
    }

    function xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).setItem(hs, !0)
    }

    function Ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      return (0, Es.e)(ss, Os)
    }

    function qs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.m;
      const ts = (0, Es.e)(Cs, Os),
        ps = function(ss) {
          const Cs = ss.getItem(zs);
          return "string" !== typeof Cs ? null : Cs
        }(Cs),
        xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).getItem(hs)
        }(Cs);
      let Ds;
      return Ds = null !== ts && null !== ps && (0, Es.i)(Cs, Os) && function(ss, Cs, ts) {
          const os = (0, ks.mc)(ss),
            Es = (0, ks.mc)(Cs),
            Ps = (0, ks.ic)(ss),
            Os = (0, ks.ic)(Cs);
          return !(os !== Es || !ts) || os === Es && Ps === Os
        }(ps, ss, xs) ? ts : (0, os.i)(), (0, Es.n)(Cs, Os, Ds), Cs.setItem(zs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).removeItem(hs)
        }(Cs), Ds
    }
  },
  39553: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ns,
      g: () => vs
    });
    var ks = ts(717),
      os = ts(110),
      Es = ts(966),
      Ps = ts(715),
      Os = ts(3379),
      zs = ts(404),
      hs = ts(720),
      ps = ts(994),
      xs = ts(1034),
      Ds = ts(5963),
      qs = ts(91),
      fs = ts(763),
      Hs = ts(2083),
      Ts = ts(740),
      Ms = ts(39560),
      ws = ts(21),
      Xs = ts(1016),
      As = ts(968),
      Ss = ts(39072),
      us = ts(1619);

    function ns() {
      var ss, Cs;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Cs = navigator.language) && void 0 !== Cs ? Cs : "none"], "en-gb"]
    }

    function vs(ss, Cs, ts, vs, ls) {
      const Vs = (0, ks.j)(Cs) ? (0, ks.p)(Cs) : null,
        Gs = ss.isLoggedIn() && void 0 !== (0, os.b)(Es.m, fs.siteUsed) ? (0, As.d)() : null,
        {
          review: as
        } = (0, us.b)(),
        Fs = {
          cookies: (0, Hs.getAllCookiesForGameNameWithVariation)(Cs),
          isMobile: (0, qs.isMobile)(),
          isUsingCustomGameTexturePack: null !== Vs && ls(Vs),
          generalCookies: {
            joinDiscord: !!ws.i.getItem("DiscordPressed"),
            newGo: Ds.c,
            ...ss.getMetricsCookies(),
            trafficCode: vs,
            compliance: qs.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, qs.getBrowserName)(),
            version: (0, qs.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, qs.getPlatformType)(),
            deviceType: (0, Ts.e)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: ts,
          languages: ns(),
          version: Ps.e,
          siteUsed: fs.siteUsed,
          subsiteUsed: fs.subsiteUsed,
          playSessionId: (0, Ms.i)(Cs),
          visitSessionId: (0, Xs.getVisitSessionId)(),
          clientReason: ps.t.reason,
          budgetBasis: (0, Ss.g)(),
          utcOffsetMinutes: (0, Os.g)(),
          ...null !== xs.s && {
            diagClaim: xs.s.claimId
          },
          ...null !== Gs && {
            webGpuLoss: Gs
          },
          ...null !== as && {
            review: as
          }
        };
      return null !== Vs && (0, zs.dd)(Vs) ? (Fs.lobbyName = (0, ks.i)(Vs, (0, ks.n)(Cs), ts), {
        roomName: `classic_${hs.e}`,
        joinOptions: Fs
      }) : {
        roomName: Cs,
        joinOptions: Fs
      }
    }
  },
  39378: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Vs
    });
    var ks = ts(39381),
      os = ts(831),
      Es = ts(6727),
      Ps = ts(39390),
      Os = ts(39399),
      zs = ts(39471),
      hs = ts(39407),
      ps = ts(416),
      xs = ts.n(ps),
      Ds = ts(2808),
      qs = ts(39467),
      fs = ts(14),
      Hs = ts(12),
      Ts = ts(39414),
      Ms = ts(39421),
      ws = ts(39427),
      Xs = ts(39432),
      As = ts(39447),
      Ss = ts(39456),
      us = ts(39462);
    const ns = new Set(["note"]);
    const vs = {
      stop: () => vs,
      fade: () => vs,
      rate: () => vs,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => vs,
      setPannerAttr: () => vs,
      setPosition: () => vs,
      setMuffle: () => vs
    };
    class ls {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new zs.h, this._howl = (0, Os.countDecodesAs)(new Es.Howl({
          src: [...(0, ks.q)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = this._howl.play(Ps.b);
        ss && this._howl.loop(!0, Cs);
        let ts = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Cs);
        const ks = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Cs), ks
          },
          fade: (ss, ts, os) => {
            var Es;
            return null === (Es = this.liveHowl()) || void 0 === Es || Es.fade(ss, ts, os, Cs), ks
          },
          rate: ss => {
            var ts;
            return null === (ts = this.liveHowl()) || void 0 === ts || ts.rate(ss, Cs), ks
          },
          stopsAtOnce: () => this._howl.playing(Cs) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Cs);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Cs) ? 1e3 * this._howl.duration(Cs) / this._howl.rate(Cs) : 0,
          getVolume: () => ts * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => ts,
          setRelativeVolume: ss => {
            var os;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return ts = Hs.c.get("soundOnFromAd") ? ss : 0, null === (os = this.liveHowl()) || void 0 === os || os.volume(Math.min(1, ts * this._volumeMultiplier.getTotalMultipliedVal()), Cs), ks
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: ts,
              coneOuterAngle: os = 360,
              coneOuterGain: Es,
              distanceModel: Ps,
              maxDistance: Os,
              panningModel: zs,
              refDistance: hs,
              rolloffFactor: ps
            } = ss;
            return this._setPannerAttr({
              id: Cs,
              coneInnerAngle: ts,
              coneOuterAngle: os,
              coneOuterGain: Es,
              distanceModel: Ps,
              maxDistance: Os,
              panningModel: zs,
              refDistance: hs,
              rolloffFactor: ps
            }), ks
          },
          setPosition: ss => {
            var ts;
            return null === (ts = this.liveHowl()) || void 0 === ts || ts.pos(ss[2], ss[1], ss[0], Cs), ks
          },
          setMuffle: ss => {
            const ts = this.liveHowl();
            return ts && (0, us.c)(ts, Cs, ss), ks
          }
        };
        return ks
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ps.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Cs,
          coneInnerAngle: ts = 360,
          coneOuterAngle: ks = 360,
          coneOuterGain: os = 0,
          distanceModel: Es = "inverse",
          maxDistance: Ps = 1e3,
          panningModel: Os = "HRTF",
          refDistance: zs = qs.j,
          rolloffFactor: hs = 1
        } = ss;
        const ps = this.liveHowl();
        if (null === ps) return;
        ps.pannerAttr({
          coneOuterAngle: ks
        }, Cs);
        const xs = {
          coneInnerAngle: ts,
          coneOuterAngle: ks,
          coneOuterGain: os,
          distanceModel: Es,
          maxDistance: Ps,
          panningModel: Os,
          refDistance: zs,
          rolloffFactor: hs
        };
        ps.pannerAttr(xs, Cs)
      }
    }
    const Vs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ts.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Cs = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const ts of Cs) ts.setGlobalVolume(ss)
        }))
      }
      play(ss, Cs) {
        var ts;
        let Es, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ts = (0, Ds.e)()) || void 0 === ts ? void 0 : ts.RY,
          Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qs.f,
          zs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qs.j,
          ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var fs;
        (0, Ds.e)() ? Es = !!Array.isArray(Ps) || (0, hs.b)(Ps) !== (null === (fs = (0, Ds.e)()) || void 0 === fs ? void 0 : fs.RY): Es = !1;
        const Hs = (0, ks.i)(ss),
          Ms = this.loadSound(Es ? this.spatialSounds : this.stereoSounds, ss);
        if (!Es) {
          const ss = Ms.play(ps);
          return ss.setRelativeVolume(Cs), ss
        }
        const ws = (0, Ds.e)(),
          Xs = Array.isArray(Ps) ? Ps : ws.jF.cV(Ps),
          As = ws.jF.cV(ws.RY);
        if (!Xs || xs().sqrDist(Xs, As) > Os * Os) return vs;
        let us;
        if (!ps) {
          if (!this.spatialVoices.admit({
              group: ns.has(Hs) ? null : (0, Ts.g)(ss),
              loudness: (0, Ts.f)(Cs, xs().kx(Xs, As), zs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = us) || void 0 === ss || ss.stop()
              }
            })) return vs
        }
        return us = Ms.play(ps), us.setRelativeVolume(Cs), us.setPannerAttr({
          refDistance: zs
        }), us.setPosition([Xs[0], Xs[1] + os.f.yM * os.f.playerEyeToHeightRatio, Xs[2]]), !ps && (0, Ss.h)() && (0, Ss.f)(Hs, ss, Xs[0] - As[0], Xs[2] - As[2]), us
      }
      preload(ss) {
        const Cs = (0, ks.m)(ss) ? [ss] : (0, ks.t)(ss);
        if (0 === Cs.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const ts of Cs) this.loadSound(this.stereoSounds, ts)
      }
      preloadAtIdle(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs.b;
        const ts = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const os of ts) this.idlePreloads.add(os);
        const ks = this.idlePreloadGeneration;
        (0, ws.c)(ts, {
          ...Cs,
          kC: () => ks !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Cs) {
              return Promise.reject(Cs)
            }
          }
        })
      }
      loadSound(ss, Cs) {
        const ts = ss[Cs];
        if (ts) return ts;
        const os = this.makeSound(ss, Cs);
        for (const Ps of null !== (Es = (0, ks.n)(Cs)) && void 0 !== Es ? Es : []) {
          var Es;
          ss[Ps] || this.makeSound(ss, Ps)
        }
        return os
      }
      makeSound(ss, Cs) {
        (0, Xs.d)(Cs);
        const ts = new ls(Cs);
        return ts.setGlobalVolume(Hs.c.get("soundVolume")), ss[Cs] = ts, ts
      }
      freeSoundsAfterGame() {
        (0, As.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Cs, ts] of Object.entries(ss)) !Ms.d.has((0, ks.i)(Cs)) && ts.loaded() && (ts.unloadOnceIdle(), delete ss[Cs])
      }
    }
  },
  38996: (ss, Cs, ts) => {
    ts.d(Cs, {
      C: () => xs,
      D: () => Hs,
      H: () => Ts,
      J: () => Ms,
      N: () => Xs,
      e: () => os,
      f: () => qs,
      h: () => Ps,
      l: () => fs,
      n: () => ws,
      q: () => Ds,
      u: () => As,
      x: () => Es,
      z: () => ps
    });
    var ks = ts(2291);
    const os = [{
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

    function Es(ss) {
      return (0, ks.v)(ss.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ps(ss, Cs) {
      const {
        numLines: ts,
        charsPerLine: ks
      } = os[Cs];
      return Ss(ss, ts, ks, !1)
    }
    const Os = 7 / 8,
      zs = .25,
      hs = 8;

    function ps(ss, Cs) {
      return {
        width: Math.min(ss, hs) - 2 * zs,
        height: Math.min(Cs, hs) - 2 * zs
      }
    }

    function xs(ss, Cs, ts) {
      const ks = ps(ss, Cs),
        {
          numLines: Es,
          charsPerLine: Ps
        } = os[ts];
      return {
        numLines: Math.max(1, Math.floor(Es / Os * ks.height)),
        charsPerLine: Math.max(1, Math.floor(Ps * ks.width))
      }
    }

    function Ds(ss, Cs, ts, ks) {
      const {
        numLines: os,
        charsPerLine: Es
      } = xs(ts, ks, Cs);
      return Ss(ss, os, Es, !1)
    }
    const qs = 32e3;

    function fs(ss) {
      return ss.slice(0, qs)
    }
    const Hs = 512e3,
      Ts = 64,
      Ms = Hs;

    function ws(ss, Cs) {
      const ts = Math.max(0, Ms - Cs),
        ks = Math.min(Hs, ts);
      return ss.slice(0, ks)
    }
    const Xs = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      vO: {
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

    function As(ss, Cs) {
      const {
        numLines: ts,
        charsPerLine: ks
      } = Xs[Cs];
      return Ss(ss, ts, ks, !1)
    }

    function Ss(ss, Cs, ts, ks, os) {
      (os || ks) && (ss = ss.slice(0, null !== os && void 0 !== os ? os : Cs * ts));
      const Es = ss.split("\n");
      if (Es.length > Cs && Es.splice(Cs, Es.length - Cs), !ks)
        for (let Ps = 0; Ps < Es.length; Ps++) {
          const ss = Es[Ps];
          ss.length > ts && (Es[Ps] = ss.substring(0, ts), Es.length < Cs && Es.splice(Ps + 1, 0, ss.substring(ts)))
        }
      return Es.join("\n")
    }
  },
  39901: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      var ts, ks, os, Es, Ps, Os, zs, hs;
      return ss.name === Cs.name && ((null === (ts = ss.attributes) || void 0 === ts || null === (ks = ts.customAttributes) || void 0 === ks ? void 0 : ks.stackKey) === (null === (os = Cs.attributes) || void 0 === os || null === (Es = os.customAttributes) || void 0 === Es ? void 0 : Es.stackKey) && (!0 !== (null === (Ps = ss.attributes) || void 0 === Ps || null === (Os = Ps.customAttributes) || void 0 === Os ? void 0 : Os.unstackable) && !0 !== (null === (zs = Cs.attributes) || void 0 === zs || null === (hs = zs.customAttributes) || void 0 === hs ? void 0 : hs.unstackable)))
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  11671: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    var ks = ts(11597);
    const os = "Air",
      Es = Object.freeze(new ks.e(os, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40022: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.includes("Leaf Bed")
    }

    function os(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
    }

    function Es(ss) {
      return ss.includes(" Strongbed")
    }

    function Ps(ss) {
      return ks(ss) || os(ss) || Es(ss)
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      k: () => Es,
      n: () => os
    })
  },
  40020: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(40022),
      os = ts(11557);
    const Es = [],
      Ps = [],
      Os = [],
      zs = [];
    for (const ps of Object.keys(os.l))(0, ks.i)(ps) ? Es.push(ps) : (0, ks.n)(ps) && Ps.push(ps), (0, ks.k)(ps) && Os.push(ps), (ps.includes(" Bed Head") || ps.includes(" Strongbed Head")) && zs.push(ps);
    const hs = {
      leafBeds: Es,
      woolBeds: Ps,
      strongBeds: Os,
      beds: [...Es, ...Ps, ...Os],
      bedHeads: zs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8381: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => os,
      h: () => zs,
      l: () => Es,
      n: () => hs,
      q: () => ks,
      t: () => Os
    });
    let ks = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      os = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Es = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ps = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Os = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      zs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    ks.DEFAULT, ks.BOAT, os.SPEED, ks.GLIDER, Es.DIAMOND, ks.BALLOON, Ps.BLACK, ks.SLEEPING, Os.ROTATION_4, ks.RIDING_MOB, ks.CAR, zs.MOONSTONE_MINING_DRILL, ks.HOVERCRAFT;
    let hs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  36467: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);