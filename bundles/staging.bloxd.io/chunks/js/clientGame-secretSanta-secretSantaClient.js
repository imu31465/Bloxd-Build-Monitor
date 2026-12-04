export const id = 30;
export const ids = [30];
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
  39677: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Hs,
      c: () => bs,
      f: () => Ws,
      j: () => Rs,
      l: () => Ss
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(4986),
      Xs = xs(447),
      rs = xs(3847),
      Es = xs(5343),
      qs = xs(19),
      Ns = xs(2396),
      Ks = xs(31),
      ws = xs(2421),
      Ls = xs(16),
      Vs = xs(2314),
      Fs = xs(1704),
      is = xs(10876),
      Os = xs(2355),
      ps = xs(1418),
      us = xs(39685),
      gs = xs(1518);
    const es = 7e3;

    function Rs() {
      const {
        loadingOverlayVisible: ss,
        openInGameMenuName: ds,
        openEverythingMenuName: xs
      } = (0, Ls.o)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), fs = (0, Es.d)();
      return ss || null !== ds || null !== xs || fs
    }

    function Ss(ss, ds, xs) {
      const Bs = (0, fs.useRef)(xs);
      Bs.current = xs;
      const Gs = (0, fs.useRef)({
        card: ss,
        ms: 0
      });
      (0, fs.useEffect)((() => {
        if (ds || null === ss) return;
        Gs.current.card !== ss && (Gs.current = {
          card: ss,
          ms: 0
        });
        const xs = Gs.current,
          fs = performance.now(),
          Ys = setTimeout((() => {
            Bs.current()
          }), es - xs.ms);
        return () => {
          clearTimeout(Ys), xs.ms += performance.now() - fs
        }
      }), [ds, ss])
    }
    const bs = (0, fs.memo)((function() {
      const {
        isTouchScreen: ss
      } = (0, Ls.o)(["isTouchScreen"]), ds = (0, Fs.s)();
      (0, Ys.b)();
      const xs = (0, rs.g)("showBasicMovementControls"),
        [Bs, Es] = (0, fs.useState)("movement"),
        Ns = "movement" === Bs,
        ws = ds && !1 !== xs;
      (0, fs.useEffect)((() => {
        "padActions" !== Bs || ws || Es("done")
      }), [Bs, ws]);
      const Vs = Rs();
      Ss("done" === Bs ? null : Bs, Vs, (() => {
        Es("movement" === Bs && (0, Fs.j)() ? "padActions" : "done")
      }));
      const is = Ks.i.getItem(Xs.ec) > 2,
        Os = (!ss || ds) && Ns && !1 !== xs,
        ps = "padActions" === Bs && ws,
        es = (0, fs.useRef)(null);
      (0, us.d)(!is && !Vs && Os, es), (0, us.d)(!is && !Vs && ps);
      const bs = !is && Os;
      return (0, fs.useEffect)((() => {
        bs && !Vs && qs.k.EE("controlsTutorialShown", "movement")
      }), [bs, Vs]), is ? (0, gs.jsx)(vs, {
        showingMovementControls: !1
      }) : (0, gs.jsxs)(gs.Fragment, {
        children: [Os ? (0, gs.jsxs)("div", {
          ref: es,
          className: Gs()("ControlsTutorialDiv", {
            Covered: Vs
          }),
          children: [(0, gs.jsx)(Ws, {}), (0, gs.jsx)(Hs, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, gs.jsx)(Hs, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, ps && (0, gs.jsx)(cs, {
          covered: Vs
        }), (0, gs.jsx)(vs, {
          showingMovementControls: "done" !== Bs
        })]
      })
    }));

    function Ws() {
      const ss = (0, Fs.s)();
      return (0, gs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gs.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ss && (0, gs.jsx)(Vs.d, {
          noaAction: "forward"
        }), !ss && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, gs.jsx)(Vs.d, {
              noaAction: "forward"
            })
          }), (0, gs.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, gs.jsx)(Vs.d, {
              noaAction: "left"
            }), (0, gs.jsx)(Vs.d, {
              noaAction: "backward"
            }), (0, gs.jsx)(Vs.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function cs(ss) {
      let {
        covered: ds
      } = ss;
      const {
        t: xs
      } = (0, ps.I)(), fs = (0, rs.g)("useInventory");
      return (0, gs.jsxs)("div", {
        className: Gs()("ControlsTutorialDiv", {
          Covered: ds
        }),
        children: [(0, gs.jsx)(Hs, {
          header: xs("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, gs.jsx)(Hs, {
          header: xs("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== fs && (0, gs.jsx)(Hs, {
          header: xs("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, gs.jsx)(Hs, {
          header: xs("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Hs(ss) {
      let {
        header: ds,
        noaAction: xs
      } = ss;
      return (0, gs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gs.jsx)("div", {
          className: "KeyHeader",
          children: ds
        }), (0, gs.jsx)(Vs.d, {
          noaAction: xs
        })]
      })
    }

    function vs(ss) {
      let {
        showingMovementControls: ds
      } = ss;
      const {
        isTouchScreen: xs
      } = (0, Ls.o)(["isTouchScreen"]), Bs = (0, Fs.s)(), Gs = (0, Os.d)("OpenShop"), [Ys, Xs] = (0, fs.useState)(!1), Es = `SeenShopControls|${(0,ws.h)("connectedGame",(ss=>ss.gameNameWithVariation))}`, Vs = () => (!(0, Fs.j)() || null !== (0, is.d)("OpenShop")) && !Ks.i.getItem(Es) && Ns.c.get("shopInfo") && !ds, ps = () => (Xs(!0), Ks.i.setItem(Es, !0), (0, Fs.j)() || qs.k.EE("showShopTouchTutorial"), setTimeout((() => {
        Xs(!1)
      }), 7e3));
      (0, fs.useEffect)((() => {
        let ss;
        const ds = qs.k.subscribe("showShopTutorial", (() => {
          Vs() && (ss = ps())
        }));
        return () => {
          clearTimeout(ss), qs.k.unsubscribe(ds)
        }
      }), [ds]);
      const us = (0, fs.useRef)();
      return (0, rs.d)("currencyAmounts", (ss => {
        if (Vs()) {
          let xs = !1;
          const fs = Ns.c.get("shopInfo");
          for (const Bs in fs) {
            for (const Gs in fs[Bs].items) {
              var ds;
              const Ys = fs[Bs].items[Gs];
              if (void 0 !== Ys.currency && ss[Ys.currency] && Ys.cost <= ss[Ys.currency].amount && (null === (ds = Ys.hidden) || void 0 === ds || !ds)) {
                xs = !0;
                break
              }
            }
            if (xs) break
          }
          xs && (us.current = ps())
        }
      })), (0, fs.useEffect)((() => () => {
        clearTimeout(us.current)
      }), [ds]), !Ys || Bs && !Gs ? null : (0, gs.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: xs && !Bs ? null : (0, gs.jsx)(Hs, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39800: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      d: () => Ls,
      g: () => ps,
      h: () => is,
      i: () => Os,
      l: () => Fs,
      p: () => ws
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(39795),
      Xs = xs(19),
      rs = xs(3825),
      Es = xs(1799),
      qs = xs(5282),
      Ns = xs(39803),
      Ks = xs(1518);

    function ws(ss, ds) {
      const xs = (0, fs.useRef)(null);
      return (0, fs.useLayoutEffect)((() => (Ys.i.set(ss, xs.current, ds), () => {
        Ys.i.set(ss, null)
      })), [ss, ds]), xs
    }
    const Ls = {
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
      Vs = (0, fs.forwardRef)((function(ss, ds) {
        let {
          slot: xs,
          canvasZone: Bs = !1,
          lit: Ys = !1,
          label: rs,
          className: Es,
          children: Ns,
          ...ws
        } = ss;
        return (0, fs.useEffect)((() => (Xs.k.EE(qs.b), () => {
          Xs.k.EE(qs.b)
        })), []), (0, Ks.jsx)("div", {
          ref: ds,
          className: Gs()("TouchKeyHit", `TouchSlot${xs}`, Es, {
            CanvasZone: Bs
          }),
          ...ws,
          children: (0, Ks.jsxs)("div", {
            className: Gs()("TouchKey", {
              Lit: Ys,
              Labelled: void 0 !== rs
            }),
            children: [Ns, void 0 !== rs && (0, Ks.jsx)("span", {
              className: "TouchKeyLabel",
              children: rs
            })]
          })
        })
      }));

    function Fs(ss, ds) {
      (0, fs.useEffect)((() => () => {
        ds.current && (ds.current = !1, (0, rs.t)(ss, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function is(ss) {
      const ds = ds => xs => {
        (0, Es.g)(xs.currentTarget, ds), ss(ds, xs.nativeEvent)
      };
      return {
        onPointerDown: ds(!0),
        onPointerUp: ds(!1),
        onPointerCancel: ds(!1)
      }
    }

    function Os(ss, ds) {
      const xs = (0, fs.useRef)(!1);
      Fs(ss, xs);
      const Bs = (0, fs.useRef)(null),
        Gs = (ds, fs) => {
          ds && xs.current && (0, rs.t)(ss, !1, fs), xs.current = ds, (0, rs.t)(ss, ds, fs)
        },
        Ys = () => {
          xs.current && (Bs.current && (0, Es.g)(Bs.current, !1), Gs(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, fs.useEffect)((() => {
        ds || Ys()
      }), [ds]);
      const Xs = (0, Ns.b)(Ys, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Bs,
        handlers: {
          ...Xs,
          ...is(Gs)
        }
      }
    }

    function ps(ss, ds) {
      return ss.filter((ss => null !== ss)).slice(0, ds.length).map(((ss, xs) => {
        const Bs = ds[xs];
        return (0, Ks.jsx)(fs.Fragment, {
          children: ss.render(Bs)
        }, `${ss.id}:${Bs}`)
      }))
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  39685: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      d: () => Xs,
      g: () => Es
    });
    var fs = xs(66);
    const Bs = new Set,
      Gs = new Set;

    function Ys() {
      for (const ss of Gs) ss()
    }

    function Xs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, fs.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Bs.add(ss), Ys(), () => {
          Bs.delete(ss) && Ys()
        }
      }(ds) : void 0), [ss, ds]), (0, fs.useEffect)((() => {
        ss && Ys()
      }), [ss, xs])
    }

    function rs() {
      const ss = [];
      for (const {
          element: xs
        }
        of Bs) {
        var ds;
        if (null === xs) return {
          anywhere: !0,
          boxes: []
        };
        const fs = null === (ds = xs.current) || void 0 === ds ? void 0 : ds.getBoundingClientRect();
        fs && fs.width > 0 && ss.push(fs)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function Es(ss) {
      return Gs.add(ss), () => {
        Gs.delete(ss)
      }
    }
  },
  39803: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(66);
    const Bs = new Set;

    function Gs(ss) {
      const ds = new Set(Array.from(ss.touches, (ss => ss.identifier)));
      for (const xs of Bs) {
        for (const ss of xs.ids) ds.has(ss) || xs.ids.delete(ss);
        if (0 === xs.ids.size) {
          Bs.delete(xs);
          xs.pressesOnPointerDown && "touchstart" === ss.type && Array.from(ss.changedTouches).some((ss => ss.target instanceof Node && xs.element.contains(ss.target))) || xs.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Xs of ["touchstart", "touchmove"]) window.addEventListener(Xs, Gs, {
        capture: !0,
        passive: !0
      });

    function Ys(ss) {
      let {
        pressesOnPointerDown: ds = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xs = (0, fs.useRef)(ss);
      xs.current = ss;
      const Gs = (0, fs.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ds,
        release: () => {
          xs.current()
        }
      });
      (0, fs.useEffect)((() => {
        const ss = Gs.current;
        return () => {
          Bs.delete(ss), ss.ids.clear()
        }
      }), []);
      const Ys = ss => {
        const ds = Gs.current;
        for (const xs of Array.from(ss.changedTouches)) ds.ids.delete(xs.identifier);
        0 === ds.ids.size && Bs.delete(ds)
      };
      return {
        onTouchStart: ss => {
          const ds = Gs.current;
          ds.element = ss.currentTarget;
          for (const xs of Array.from(ss.changedTouches)) xs.target instanceof Node && ss.currentTarget.contains(xs.target) && ds.ids.add(xs.identifier);
          ds.ids.size > 0 && Bs.add(ds)
        },
        onTouchEnd: Ys,
        onTouchCancel: Ys
      }
    }
  },
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  10876: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Es,
      i: () => Ns,
      m: () => qs,
      o: () => rs,
      p: () => ws
    });
    var fs = xs(19),
      Bs = xs(2364),
      Gs = xs(1725),
      Ys = xs(1704);
    const Xs = ss => {
        var ds, xs;
        return (0, Ys.j)() && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getGlyphForNoaAction(ss)) && void 0 !== ds ? ds : null
      },
      rs = "controllerGlyph:",
      Es = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconName(ss)) && void 0 !== ds ? ds : `${rs}xbox/${ss}`
      },
      qs = ss => ss.startsWith(rs),
      Ns = ss => {
        var ds, xs;
        return qs(ss) && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconUrl(ss)) && void 0 !== ds ? ds : null
      },
      Ks = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ys.d, Bs.d, Bs.b],
      ws = ss => {
        const ds = Ks.map((ds => fs.k.subscribe(ds, ss)));
        return () => {
          for (const ss of ds) fs.k.unsubscribe(ss)
        }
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
  41816: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      g: () => Bs
    });
    var fs = xs(456);
    const Bs = (0, fs.Yb)([0, 0, -1]),
      Gs = [{
        name: "S",
        bearing: (0, fs.Yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, fs.Yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Bs
      }, {
        name: "W",
        bearing: (0, fs.Yb)([1, 0, 0])
      }]
  },
  41809: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => Gs
    });
    var fs = xs(41816);

    function Bs(ss, ds, xs) {
      return [100 * (xs.mapMaxX - ss) / (xs.mapMaxX - xs.mapMinX), 100 * (ds - xs.mapMinZ) / (xs.mapMaxZ - xs.mapMinZ)]
    }

    function Gs(ss, ds, xs, Gs) {
      const [Ys, Xs] = Bs(ss, ds, Gs), rs = fs.g - xs;
      return {
        rotation: rs,
        transform: `rotate(${rs}rad) translate(-${Ys}%, -${Xs}%)`
      }
    }
  },
  42476: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Gs
    });
    const fs = 1 / .6,
      Bs = {
        kind: "smokePuff"
      };
    class Gs {
      constructor(ss, ds, xs) {
        this.style = ss, this.capacity = ds, this.half = xs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, ds, xs) {
        let Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return xs !== this.lastFrame && (this.lastFrame = xs, this.particles || (this.particles = ss.createParticles(function(ss, ds) {
          const [
            [xs, Gs, Ys],
            [Xs, rs, Es]
          ] = ss.colours;
          return {
            texture: ss.soft ? Bs : "square_particle",
            capacity: ds,
            minLifeTime: ss.life[0] / fs,
            maxLifeTime: ss.life[1] / fs,
            minEmitPower: ss.power[0] * fs,
            maxEmitPower: ss.power[1] * fs,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * fs * fs, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [xs, Gs, Ys, ss.alpha],
              maxColor: [Xs, rs, Es, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [xs, Gs, Ys, 0],
              maxColor: [Xs, rs, Es, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ds,
          half: this.half
        })), this.particles.moveTo(ds, this.half), this.particles.emit(Gs), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42923: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(117);
    class Bs {
      constructor(ss, ds) {
        this.api = ss, this.style = ds, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, fs.isMobile)() ? ds.touch : ds.desktop;
        const {
          half: xs,
          low: Bs,
          high: Gs
        } = ds.box;
        this.boxHalfExtents = [xs, (Gs - Bs) / 2, xs]
      }
      onAfterRender(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(xs - this.lastMs, 250) / 1e3;
        this.lastMs = xs;
        const {
          half: Bs,
          low: Gs,
          high: Ys
        } = this.style.box, Xs = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > Bs;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Xs && this.dispose(), (Xs || xs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = xs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const rs = this.tier.perS * ds;
        if (this.roofed || rs <= 0) return void(this.budget = 0);
        const Es = this.at;
        let qs;
        Es[0] = ss[0], Es[1] = ss[1] + (Gs + Ys) / 2, Es[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + rs * fs, rs / 4), qs = Math.floor(this.budget), this.budget -= qs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Es,
          half: this.boxHalfExtents
        }), qs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), qs > 0 && (this.system.moveTo(Es, this.boxHalfExtents), this.system.emit(qs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [ds, xs, fs] = ss;
        const Bs = Math.floor(ds),
          Gs = Math.floor(fs);
        let Ys = 0;
        for (let Xs = Math.floor(xs) + 1; Xs <= Math.floor(xs) + this.style.box.high; Xs++)
          if (Ys = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Bs, Xs, Gs)) ? Ys + 1 : 0, Ys >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42929: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      g: () => rs
    });
    var fs = xs(3409),
      Bs = xs(42476);

    function Gs(ss, ds, xs, fs) {
      let [Bs, Gs, Ys] = ss;
      return [{
        timeFraction: 0,
        minColor: [Bs, Gs, Ys, 0]
      }, {
        timeFraction: xs,
        minColor: [Bs, Gs, Ys, ds]
      }, {
        timeFraction: fs,
        minColor: [Bs, Gs, Ys, ds]
      }, {
        timeFraction: 1,
        minColor: [Bs, Gs, Ys, 0]
      }]
    }
    const Ys = [8, 12],
      Xs = .3,
      rs = {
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
          minLifeTime: Ys[0] / Bs.b,
          maxLifeTime: Ys[1] / Bs.b,
          minEmitPower: 1.1 * Bs.b * .8,
          maxEmitPower: 1.1 * Bs.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Xs, -1, Xs],
          colorGradients: Gs([245, 250, 255], .9, .12, .85),
          blendMode: fs.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Es = [.9, 1.2],
      qs = [.04, .1],
      Ns = {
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
          minLifeTime: Es[0] / Bs.b,
          maxLifeTime: Es[1] / Bs.b,
          minEmitPower: 14 * Bs.b * .9,
          maxEmitPower: 14 * Bs.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [qs[0], -1, qs[0]],
          dir2: [qs[1], -1, qs[1]],
          colorGradients: Gs([190, 210, 235], .6, .08, .9),
          blendMode: fs.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  39795: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      e: () => Ks,
      i: () => is,
      k: () => Es
    });
    var fs = xs(16),
      Bs = xs(3820),
      Gs = xs(3825),
      Ys = xs(3831),
      Xs = xs(3953),
      rs = xs(19);

    function Es(ss, ds) {
      return (!(0, Ys.d)() || 0 === ss && 0 === ds) && (0, Gs.s)(Bs.j.Joystick, 0, ss, ds, 0)
    }
    const qs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Ns(ss) {
      return ss.classList.contains("TouchKeyHit") && ws() ? null : ss.firstElementChild
    }

    function Ks(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !ws(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Ls(Ns(ss))
      }
    }

    function ws() {
      return document.documentElement.classList.contains(Xs.k)
    }

    function Ls(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Vs(ss, ds) {
      const xs = ss => Math.min(65535, Math.round(4 * ss));
      return (xs(ss) | xs(ds) << 16) >>> 0
    }

    function Fs(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const is = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ds ? this.elements.set(ss, {
          element: ds,
          hidden: xs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const ds of this.elements.keys()) this.measureOne(ds)
      }
      hitZone(ss, ds) {
        let xs = null,
          fs = 1;
        for (const Bs of this.elements.keys()) {
          const Gs = this.shown(Bs);
          if (!Gs) continue;
          const {
            rect: Ys,
            element: Xs
          } = Gs, rs = Fs(Ys), Es = Math.max(0, Ys.width / 2 - rs.radius), qs = Math.max(0, Ys.height / 2 - rs.radius), Ks = Math.max(0, Math.abs(ss - rs.x) - Es), ws = Math.max(0, Math.abs(ds - rs.y) - qs), Vs = Xs.firstElementChild;
          let is = Math.hypot(Ks, ws) / rs.radius;
          const Os = Ls(Ns(Xs));
          Os && (is = Math.min(is, Math.max(2 * Math.abs(ss - rs.x) / Os.width, 2 * Math.abs(ds - rs.y) / Os.height))), is < fs && (xs = {
            code: Bs,
            element: Xs,
            key: Vs,
            ...rs
          }, fs = is)
        }
        return xs
      }
      measureOne(ss) {
        const ds = this.shown(ss);
        if (!ds) return void this.write(Bs.j.TouchZone, ss, 0, 0, 0);
        const {
          rect: xs,
          element: fs
        } = ds, Gs = Fs(xs);
        this.write(Bs.j.TouchZone, ss, Gs.x - this.canvasLeft, Gs.y - this.canvasTop, Vs(xs.width, xs.height));
        const Ys = Ls(Ns(fs));
        this.write(Bs.j.TouchZone, 256 | ss, 0, 0, Ys ? Vs(Ys.width, Ys.height) : 0)
      }
      shown(ss) {
        const ds = this.elements.get(ss),
          xs = fs.c.get("worldPanelHud");
        if (!ds || ds.hidden || "none" === xs) return null;
        const Bs = ds.element.getBoundingClientRect();
        return Bs.width <= 0 || Bs.height <= 0 ? null : {
          rect: Bs,
          element: ds.element
        }
      }
    }(Gs.s);
    (0, rs.m)(Xs.e, (() => {
      is.measure()
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);