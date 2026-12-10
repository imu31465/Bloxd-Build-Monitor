export const id = 30;
export const ids = [30];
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
  40404: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Is,
      f: () => Fs,
      g: () => zs,
      h: () => Ds,
      k: () => ys
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(4504),
      Ks = Gs(405),
      bs = Gs(3882),
      os = Gs(5796),
      Zs = Gs(25),
      Us = Gs(2335),
      Ps = Gs(41),
      xs = Gs(2365),
      qs = Gs(22),
      ks = Gs(2280),
      Qs = Gs(1675),
      Ms = Gs(11374),
      ls = Gs(2301),
      Cs = Gs(1389),
      ms = Gs(40411),
      gs = Gs(1481);
    const rs = 7e3;

    function Ds() {
      const {
        loadingOverlayVisible: ss,
        openInGameMenuName: ws,
        openEverythingMenuName: Gs
      } = (0, qs.t)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), us = (0, os.h)();
      return ss || null !== ws || null !== Gs || us
    }

    function ys(ss, ws, Gs) {
      const ns = (0, us.useRef)(Gs);
      ns.current = Gs;
      const cs = (0, us.useRef)({
        card: ss,
        ms: 0
      });
      (0, us.useEffect)((() => {
        if (ws || null === ss) return;
        cs.current.card !== ss && (cs.current = {
          card: ss,
          ms: 0
        });
        const Gs = cs.current,
          us = performance.now(),
          Es = setTimeout((() => {
            ns.current()
          }), rs - Gs.ms);
        return () => {
          clearTimeout(Es), Gs.ms += performance.now() - us
        }
      }), [ws, ss])
    }
    const Fs = (0, us.memo)((function() {
      const {
        isTouchScreen: ss
      } = (0, qs.t)(["isTouchScreen"]), ws = (0, Qs.E)();
      (0, Es.e)();
      const Gs = (0, bs.i)("showBasicMovementControls"),
        [ns, os] = (0, us.useState)("movement"),
        Us = "movement" === ns,
        xs = ws && !1 !== Gs;
      (0, us.useEffect)((() => {
        "padActions" !== ns || xs || os("done")
      }), [ns, xs]);
      const ks = Ds();
      ys("done" === ns ? null : ns, ks, (() => {
        os("movement" === ns && (0, Qs.n)() ? "padActions" : "done")
      }));
      const Ms = Ps.f.getItem(Ks.Hb) > 2,
        ls = (!ss || ws) && Us && !1 !== Gs,
        Cs = "padActions" === ns && xs,
        rs = (0, us.useRef)(null);
      (0, ms.g)(!Ms && !ks && ls, rs), (0, ms.g)(!Ms && !ks && Cs);
      const Fs = !Ms && ls;
      return (0, us.useEffect)((() => {
        Fs && !ks && Zs.j.bo("controlsTutorialShown", "movement")
      }), [Fs, ks]), Ms ? (0, gs.jsx)(es, {
        showingMovementControls: !1
      }) : (0, gs.jsxs)(gs.Fragment, {
        children: [ls ? (0, gs.jsxs)("div", {
          ref: rs,
          className: cs()("ControlsTutorialDiv", {
            Covered: ks
          }),
          children: [(0, gs.jsx)(zs, {}), (0, gs.jsx)(Is, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, gs.jsx)(Is, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Cs && (0, gs.jsx)(Os, {
          covered: ks
        }), (0, gs.jsx)(es, {
          showingMovementControls: "done" !== ns
        })]
      })
    }));

    function zs() {
      const ss = (0, Qs.E)();
      return (0, gs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gs.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ss && (0, gs.jsx)(ks.c, {
          noaAction: "forward"
        }), !ss && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, gs.jsx)(ks.c, {
              noaAction: "forward"
            })
          }), (0, gs.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, gs.jsx)(ks.c, {
              noaAction: "left"
            }), (0, gs.jsx)(ks.c, {
              noaAction: "backward"
            }), (0, gs.jsx)(ks.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Os(ss) {
      let {
        covered: ws
      } = ss;
      const {
        t: Gs
      } = (0, Cs.B)(), us = (0, bs.i)("useInventory");
      return (0, gs.jsxs)("div", {
        className: cs()("ControlsTutorialDiv", {
          Covered: ws
        }),
        children: [(0, gs.jsx)(Is, {
          header: Gs("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, gs.jsx)(Is, {
          header: Gs("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== us && (0, gs.jsx)(Is, {
          header: Gs("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, gs.jsx)(Is, {
          header: Gs("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Is(ss) {
      let {
        header: ws,
        noaAction: Gs
      } = ss;
      return (0, gs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gs.jsx)("div", {
          className: "KeyHeader",
          children: ws
        }), (0, gs.jsx)(ks.c, {
          noaAction: Gs
        })]
      })
    }

    function es(ss) {
      let {
        showingMovementControls: ws
      } = ss;
      const {
        isTouchScreen: Gs
      } = (0, qs.t)(["isTouchScreen"]), ns = (0, Qs.E)(), cs = (0, ls.e)("OpenShop"), [Es, Ks] = (0, us.useState)(!1), os = `SeenShopControls|${(0,xs.e)("connectedGame",(ss=>ss.gameNameWithVariation))}`, ks = () => (!(0, Qs.n)() || null !== (0, Ms.d)("OpenShop")) && !Ps.f.getItem(os) && Us.e.get("shopInfo") && !ws, Cs = () => (Ks(!0), Ps.f.setItem(os, !0), (0, Qs.n)() || Zs.j.bo("showShopTouchTutorial"), setTimeout((() => {
        Ks(!1)
      }), 7e3));
      (0, us.useEffect)((() => {
        let ss;
        const ws = Zs.j.subscribe("showShopTutorial", (() => {
          ks() && (ss = Cs())
        }));
        return () => {
          clearTimeout(ss), Zs.j.unsubscribe(ws)
        }
      }), [ws]);
      const ms = (0, us.useRef)();
      return (0, bs.g)("currencyAmounts", (ss => {
        if (ks()) {
          let Gs = !1;
          const us = Us.e.get("shopInfo");
          for (const ns in us) {
            for (const cs in us[ns].items) {
              var ws;
              const Es = us[ns].items[cs];
              if (void 0 !== Es.currency && ss[Es.currency] && Es.cost <= ss[Es.currency].amount && (null === (ws = Es.hidden) || void 0 === ws || !ws)) {
                Gs = !0;
                break
              }
            }
            if (Gs) break
          }
          Gs && (ms.current = Cs())
        }
      })), (0, us.useEffect)((() => () => {
        clearTimeout(ms.current)
      }), [ws]), !Es || ns && !cs ? null : (0, gs.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Gs && !ns ? null : (0, gs.jsx)(Is, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40619: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ks,
      f: () => qs,
      j: () => Cs,
      m: () => Ms,
      n: () => ls,
      o: () => Qs,
      p: () => xs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(40616),
      Ks = Gs(25),
      bs = Gs(3858),
      os = Gs(1768),
      Zs = Gs(5733),
      Us = Gs(40623),
      Ps = Gs(1481);

    function xs(ss, ws) {
      const Gs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => (Es.i.set(ss, Gs.current, ws), () => {
        Es.i.set(ss, null)
      })), [ss, ws]), Gs
    }
    const qs = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      ks = (0, us.forwardRef)((function(ss, ws) {
        let {
          slot: Gs,
          canvasZone: ns = !1,
          lit: Es = !1,
          label: bs,
          className: os,
          children: Us,
          ...xs
        } = ss;
        return (0, us.useEffect)((() => (Ks.j.bo(Zs.d), () => {
          Ks.j.bo(Zs.d)
        })), []), (0, Ps.jsx)("div", {
          ref: ws,
          className: cs()("TouchKeyHit", `TouchSlot${Gs}`, os, {
            CanvasZone: ns
          }),
          ...xs,
          children: (0, Ps.jsxs)("div", {
            className: cs()("TouchKey", {
              Lit: Es,
              Labelled: void 0 !== bs
            }),
            children: [Us, void 0 !== bs && (0, Ps.jsx)("span", {
              className: "TouchKeyLabel",
              children: bs
            })]
          })
        })
      }));

    function Qs(ss, ws) {
      (0, us.useEffect)((() => () => {
        ws.current && (ws.current = !1, (0, bs.E)(ss, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Ms(ss) {
      const ws = ws => Gs => {
        (0, os.k)(Gs.currentTarget, ws), ss(ws, Gs.nativeEvent)
      };
      return {
        onPointerDown: ws(!0),
        onPointerUp: ws(!1),
        onPointerCancel: ws(!1)
      }
    }

    function ls(ss, ws) {
      const Gs = (0, us.useRef)(!1);
      Qs(ss, Gs);
      const ns = (0, us.useRef)(null),
        cs = (ws, us) => {
          ws && Gs.current && (0, bs.E)(ss, !1, us), Gs.current = ws, (0, bs.E)(ss, ws, us)
        },
        Es = () => {
          Gs.current && (ns.current && (0, os.k)(ns.current, !1), cs(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, us.useEffect)((() => {
        ws || Es()
      }), [ws]);
      const Ks = (0, Us.c)(Es, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: ns,
        handlers: {
          ...Ks,
          ...Ms(cs)
        }
      }
    }

    function Cs(ss, ws) {
      return ss.filter((ss => null !== ss)).slice(0, ws.length).map(((ss, Gs) => {
        const ns = ws[Gs];
        return (0, Ps.jsx)(us.Fragment, {
          children: ss.render(ns)
        }, `${ss.id}:${ns}`)
      }))
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  40411: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      g: () => Ks,
      h: () => os
    });
    var us = Gs(67);
    const ns = new Set,
      cs = new Set;

    function Es() {
      for (const ss of cs) ss()
    }

    function Ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, us.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ns.add(ss), Es(), () => {
          ns.delete(ss) && Es()
        }
      }(ws) : void 0), [ss, ws]), (0, us.useEffect)((() => {
        ss && Es()
      }), [ss, Gs])
    }

    function bs() {
      const ss = [];
      for (const {
          element: Gs
        }
        of ns) {
        var ws;
        if (null === Gs) return {
          anywhere: !0,
          boxes: []
        };
        const us = null === (ws = Gs.current) || void 0 === ws ? void 0 : ws.getBoundingClientRect();
        us && us.width > 0 && ss.push(us)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function os(ss) {
      return cs.add(ss), () => {
        cs.delete(ss)
      }
    }
  },
  40623: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(67);
    const ns = new Set;

    function cs(ss) {
      const ws = new Set(Array.from(ss.touches, (ss => ss.identifier)));
      for (const Gs of ns) {
        for (const ss of Gs.ids) ws.has(ss) || Gs.ids.delete(ss);
        if (0 === Gs.ids.size) {
          ns.delete(Gs);
          Gs.pressesOnPointerDown && "touchstart" === ss.type && Array.from(ss.changedTouches).some((ss => ss.target instanceof Node && Gs.element.contains(ss.target))) || Gs.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Ks of ["touchstart", "touchmove"]) window.addEventListener(Ks, cs, {
        capture: !0,
        passive: !0
      });

    function Es(ss) {
      let {
        pressesOnPointerDown: ws = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gs = (0, us.useRef)(ss);
      Gs.current = ss;
      const cs = (0, us.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ws,
        release: () => {
          Gs.current()
        }
      });
      (0, us.useEffect)((() => {
        const ss = cs.current;
        return () => {
          ns.delete(ss), ss.ids.clear()
        }
      }), []);
      const Es = ss => {
        const ws = cs.current;
        for (const Gs of Array.from(ss.changedTouches)) ws.ids.delete(Gs.identifier);
        0 === ws.ids.size && ns.delete(ws)
      };
      return {
        onTouchStart: ss => {
          const ws = cs.current;
          ws.element = ss.currentTarget;
          for (const Gs of Array.from(ss.changedTouches)) Gs.target instanceof Node && ss.currentTarget.contains(Gs.target) && ws.ids.add(Gs.identifier);
          ws.ids.size > 0 && ns.add(ws)
        },
        onTouchEnd: Es,
        onTouchCancel: Es
      }
    }
  },
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  40655: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => ns,
      k: () => cs
    });
    var us = Gs(67);

    function ns(ss) {
      return Ks(ss, bs)
    }

    function cs(ss) {
      return Ks(ss, os)
    }

    function Es(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Ks(ss, ws) {
      const [, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (0 === ss) return;
        const us = window.setInterval((() => {
          const us = ws(ss);
          Gs((ws => (null === ws || void 0 === ws ? void 0 : ws.endsAt) === ss && ws.value === us ? ws : {
            endsAt: ss,
            value: us
          }))
        }), 250);
        return () => {
          window.clearInterval(us)
        }
      }), [ss, ws]), ws(ss)
    }

    function bs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function os(ss) {
      return Math.max(0, Math.ceil(bs(ss)))
    }
  },
  11374: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => os,
      h: () => Us,
      l: () => Zs,
      p: () => bs,
      r: () => xs
    });
    var us = Gs(25),
      ns = Gs(2307),
      cs = Gs(1690),
      Es = Gs(1675);
    const Ks = ss => {
        var ws, Gs;
        return (0, Es.n)() && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getGlyphForNoaAction(ss)) && void 0 !== ws ? ws : null
      },
      bs = "controllerGlyph:",
      os = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconName(ss)) && void 0 !== ws ? ws : `${bs}xbox/${ss}`
      },
      Zs = ss => ss.startsWith(bs),
      Us = ss => {
        var ws, Gs;
        return Zs(ss) && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconUrl(ss)) && void 0 !== ws ? ws : null
      },
      Ps = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Es.e, ns.h, ns.e],
      xs = ss => {
        const ws = Ps.map((ws => us.j.subscribe(ws, ss)));
        return () => {
          for (const ss of ws) us.j.unsubscribe(ss)
        }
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
  42516: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      h: () => ns
    });
    var us = Gs(418);
    const ns = (0, us.Jb)([0, 0, -1]),
      cs = [{
        name: "S",
        bearing: (0, us.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, us.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ns
      }, {
        name: "W",
        bearing: (0, us.Jb)([1, 0, 0])
      }]
  },
  42514: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(42516);

    function ns(ss, ws, Gs) {
      return [100 * (Gs.mapMaxX - ss) / (Gs.mapMaxX - Gs.mapMinX), 100 * (ws - Gs.mapMinZ) / (Gs.mapMaxZ - Gs.mapMinZ)]
    }

    function cs(ss, ws, Gs, cs) {
      const [Es, Ks] = ns(ss, ws, cs), bs = us.h - Gs;
      return {
        rotation: bs,
        transform: `rotate(${bs}rad) translate(-${Es}%, -${Ks}%)`
      }
    }
  },
  42532: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      i: () => cs
    });
    const us = 1 / .6,
      ns = {
        kind: "smokePuff"
      };
    class cs {
      constructor(ss, ws, Gs) {
        this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ss, ws, Gs) {
        var us;
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gs === this.lastFrame) return !1;
        if (this.lastFrame = Gs, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
        return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
      }
      make(ss, ws, Gs) {
        if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
        const cs = ss.createParticles(function(ss, ws) {
          var Gs;
          const [
            [cs, Es, Ks],
            [bs, os, Zs]
          ] = ss.colours, [Us, Ps] = "number" === typeof ss.alpha ? [ss.alpha, ss.alpha] : ss.alpha;
          return {
            texture: null !== (Gs = ss.texture) && void 0 !== Gs ? Gs : ss.soft ? ns : "square_particle",
            capacity: ws,
            minLifeTime: ss.life[0] / us,
            maxLifeTime: ss.life[1] / us,
            minEmitPower: ss.power[0] * us,
            maxEmitPower: ss.power[1] * us,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * us * us, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cs, Es, Ks, Us],
              maxColor: [bs, os, Zs, Ps]
            }, {
              timeFraction: 1,
              minColor: [cs, Es, Ks, 0],
              maxColor: [bs, os, Zs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ws,
          half: this.half
        });
        return cs.isLive() ? (this.retryFrames = 0, this.particles = cs, cs) : (cs.dispose(), this.failedFrame = Gs, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43660: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(100);
    class ns {
      constructor(ss, ws) {
        this.api = ss, this.style = ws, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, us.isMobile)() ? ws.touch : ws.desktop;
        const {
          half: Gs,
          low: ns,
          high: cs
        } = ws.box;
        this.boxHalfExtents = [Gs, (cs - ns) / 2, Gs]
      }
      onAfterRender(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
        this.lastMs = Gs;
        const {
          half: ns,
          low: cs,
          high: Es
        } = this.style.box, Ks = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > ns;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Ks && this.dispose(), (Ks || Gs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Gs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const bs = this.tier.perS * ws;
        if (this.roofed || bs <= 0) return void(this.budget = 0);
        const os = this.at;
        let Zs;
        os[0] = ss[0], os[1] = ss[1] + (cs + Es) / 2, os[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + bs * us, bs / 4), Zs = Math.floor(this.budget), this.budget -= Zs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: os,
          half: this.boxHalfExtents
        }), Zs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Zs > 0 && (this.system.moveTo(os, this.boxHalfExtents), this.system.emit(Zs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [ws, Gs, us] = ss;
        const ns = Math.floor(ws),
          cs = Math.floor(us);
        let Es = 0;
        for (let Ks = Math.floor(Gs) + 1; Ks <= Math.floor(Gs) + this.style.box.high; Ks++)
          if (Es = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, cs)) ? Es + 1 : 0, Es >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43669: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => bs
    });
    var us = Gs(3603),
      ns = Gs(42532);

    function cs(ss, ws, Gs, us) {
      let [ns, cs, Es] = ss;
      return [{
        timeFraction: 0,
        minColor: [ns, cs, Es, 0]
      }, {
        timeFraction: Gs,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: us,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: 1,
        minColor: [ns, cs, Es, 0]
      }]
    }
    const Es = [8, 12],
      Ks = .3,
      bs = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Es[0] / ns.e,
          maxLifeTime: Es[1] / ns.e,
          minEmitPower: 1.1 * ns.e * .8,
          maxEmitPower: 1.1 * ns.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ks, -1, Ks],
          colorGradients: cs([245, 250, 255], .9, .12, .85),
          blendMode: us.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      os = [.9, 1.2],
      Zs = [.04, .1],
      Us = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: os[0] / ns.e,
          maxLifeTime: os[1] / ns.e,
          minEmitPower: 14 * ns.e * .9,
          maxEmitPower: 14 * ns.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Zs[0], -1, Zs[0]],
          dir2: [Zs[1], -1, Zs[1]],
          colorGradients: cs([190, 210, 235], .6, .08, .9),
          blendMode: us.e.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  40616: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Ps,
      i: () => Ms,
      k: () => os
    });
    var us = Gs(22),
      ns = Gs(3853),
      cs = Gs(3858),
      Es = Gs(3861),
      Ks = Gs(4020),
      bs = Gs(25);

    function os(ss, ws) {
      return (!(0, Es.d)() || 0 === ss && 0 === ws) && (0, cs.A)(ns.l.Joystick, 0, ss, ws, 0)
    }
    const Zs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Us(ss) {
      return ss.classList.contains("TouchKeyHit") && xs() ? null : ss.firstElementChild
    }

    function Ps(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !xs(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: qs(Us(ss))
      }
    }

    function xs() {
      return document.documentElement.classList.contains(Ks.m)
    }

    function qs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function ks(ss, ws) {
      const Gs = ss => Math.min(65535, Math.round(4 * ss));
      return (Gs(ss) | Gs(ws) << 16) >>> 0
    }

    function Qs(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const Ms = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ws ? this.elements.set(ss, {
          element: ws,
          hidden: Gs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const ws of this.elements.keys()) this.measureOne(ws)
      }
      hitZone(ss, ws) {
        let Gs = null,
          us = 1;
        for (const ns of this.elements.keys()) {
          const cs = this.shown(ns);
          if (!cs) continue;
          const {
            rect: Es,
            element: Ks
          } = cs, bs = Qs(Es), os = Math.max(0, Es.width / 2 - bs.radius), Zs = Math.max(0, Es.height / 2 - bs.radius), Ps = Math.max(0, Math.abs(ss - bs.x) - os), xs = Math.max(0, Math.abs(ws - bs.y) - Zs), ks = Ks.firstElementChild;
          let Ms = Math.hypot(Ps, xs) / bs.radius;
          const ls = qs(Us(Ks));
          ls && (Ms = Math.min(Ms, Math.max(2 * Math.abs(ss - bs.x) / ls.width, 2 * Math.abs(ws - bs.y) / ls.height))), Ms < us && (Gs = {
            code: ns,
            element: Ks,
            key: ks,
            ...bs
          }, us = Ms)
        }
        return Gs
      }
      measureOne(ss) {
        const ws = this.shown(ss);
        if (!ws) return void this.write(ns.l.TouchZone, ss, 0, 0, 0);
        const {
          rect: Gs,
          element: us
        } = ws, cs = Qs(Gs);
        this.write(ns.l.TouchZone, ss, cs.x - this.canvasLeft, cs.y - this.canvasTop, ks(Gs.width, Gs.height));
        const Es = qs(Us(us));
        this.write(ns.l.TouchZone, 256 | ss, 0, 0, Es ? ks(Es.width, Es.height) : 0)
      }
      shown(ss) {
        const ws = this.elements.get(ss),
          Gs = us.e.get("worldPanelHud");
        if (!ws || ws.hidden || "none" === Gs) return null;
        const ns = ws.element.getBoundingClientRect();
        return ns.width <= 0 || ns.height <= 0 ? null : {
          rect: ns,
          element: ws.element
        }
      }
    }(cs.A);
    (0, bs.n)(Ks.f, (() => {
      Ms.measure()
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);