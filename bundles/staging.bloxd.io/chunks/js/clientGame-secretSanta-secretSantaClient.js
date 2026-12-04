export const id = 30;
export const ids = [30];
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
  39488: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Hs,
      e: () => cs,
      i: () => Ss,
      m: () => Ws,
      p: () => Es
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(4921),
      gs = qs(436),
      vs = qs(3819),
      Fs = qs(5289),
      zs = qs(28),
      Xs = qs(2402),
      ds = qs(36),
      os = qs(2431),
      Bs = qs(25),
      Os = qs(2336),
      is = qs(1740),
      Ds = qs(10782),
      ts = qs(2365),
      Gs = qs(1467),
      Zs = qs(39494),
      Us = qs(1552);
    const Qs = 7e3;

    function Ws() {
      const {
        loadingOverlayVisible: ss,
        openInGameMenuName: Ms,
        openEverythingMenuName: qs
      } = (0, Bs.p)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Ps = (0, Fs.e)();
      return ss || null !== Ms || null !== qs || Ps
    }

    function Es(ss, Ms, qs) {
      const as = (0, Ps.useRef)(qs);
      as.current = qs;
      const Ys = (0, Ps.useRef)({
        card: ss,
        ms: 0
      });
      (0, Ps.useEffect)((() => {
        if (Ms || null === ss) return;
        Ys.current.card !== ss && (Ys.current = {
          card: ss,
          ms: 0
        });
        const qs = Ys.current,
          Ps = performance.now(),
          bs = setTimeout((() => {
            as.current()
          }), Qs - qs.ms);
        return () => {
          clearTimeout(bs), qs.ms += performance.now() - Ps
        }
      }), [Ms, ss])
    }
    const cs = (0, Ps.memo)((function() {
      const {
        isTouchScreen: ss
      } = (0, Bs.p)(["isTouchScreen"]), Ms = (0, is.B)();
      (0, bs.d)();
      const qs = (0, vs.i)("showBasicMovementControls"),
        [as, Fs] = (0, Ps.useState)("movement"),
        Xs = "movement" === as,
        os = Ms && !1 !== qs;
      (0, Ps.useEffect)((() => {
        "padActions" !== as || os || Fs("done")
      }), [as, os]);
      const Os = Ws();
      Es("done" === as ? null : as, Os, (() => {
        Fs("movement" === as && (0, is.n)() ? "padActions" : "done")
      }));
      const Ds = ds.h.getItem(gs.Sb) > 2,
        ts = (!ss || Ms) && Xs && !1 !== qs,
        Gs = "padActions" === as && os,
        Qs = (0, Ps.useRef)(null);
      (0, Zs.f)(!Ds && !Os && ts, Qs), (0, Zs.f)(!Ds && !Os && Gs);
      const cs = !Ds && ts;
      return (0, Ps.useEffect)((() => {
        cs && !Os && zs.l.ez("controlsTutorialShown", "movement")
      }), [cs, Os]), Ds ? (0, Us.jsx)(Ks, {
        showingMovementControls: !1
      }) : (0, Us.jsxs)(Us.Fragment, {
        children: [ts ? (0, Us.jsxs)("div", {
          ref: Qs,
          className: Ys()("ControlsTutorialDiv", {
            Covered: Os
          }),
          children: [(0, Us.jsx)(Ss, {}), (0, Us.jsx)(Hs, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Us.jsx)(Hs, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Gs && (0, Us.jsx)(ps, {
          covered: Os
        }), (0, Us.jsx)(Ks, {
          showingMovementControls: "done" !== as
        })]
      })
    }));

    function Ss() {
      const ss = (0, is.B)();
      return (0, Us.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Us.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ss && (0, Us.jsx)(Os.e, {
          noaAction: "forward"
        }), !ss && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Us.jsx)(Os.e, {
              noaAction: "forward"
            })
          }), (0, Us.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Us.jsx)(Os.e, {
              noaAction: "left"
            }), (0, Us.jsx)(Os.e, {
              noaAction: "backward"
            }), (0, Us.jsx)(Os.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ps(ss) {
      let {
        covered: Ms
      } = ss;
      const {
        t: qs
      } = (0, Gs.H)(), Ps = (0, vs.i)("useInventory");
      return (0, Us.jsxs)("div", {
        className: Ys()("ControlsTutorialDiv", {
          Covered: Ms
        }),
        children: [(0, Us.jsx)(Hs, {
          header: qs("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Us.jsx)(Hs, {
          header: qs("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Ps && (0, Us.jsx)(Hs, {
          header: qs("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Us.jsx)(Hs, {
          header: qs("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Hs(ss) {
      let {
        header: Ms,
        noaAction: qs
      } = ss;
      return (0, Us.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Us.jsx)("div", {
          className: "KeyHeader",
          children: Ms
        }), (0, Us.jsx)(Os.e, {
          noaAction: qs
        })]
      })
    }

    function Ks(ss) {
      let {
        showingMovementControls: Ms
      } = ss;
      const {
        isTouchScreen: qs
      } = (0, Bs.p)(["isTouchScreen"]), as = (0, is.B)(), Ys = (0, ts.e)("OpenShop"), [bs, gs] = (0, Ps.useState)(!1), Fs = `SeenShopControls|${(0,os.f)("connectedGame",(ss=>ss.gameNameWithVariation))}`, Os = () => (!(0, is.n)() || null !== (0, Ds.c)("OpenShop")) && !ds.h.getItem(Fs) && Xs.d.get("shopInfo") && !Ms, Gs = () => (gs(!0), ds.h.setItem(Fs, !0), (0, is.n)() || zs.l.ez("showShopTouchTutorial"), setTimeout((() => {
        gs(!1)
      }), 7e3));
      (0, Ps.useEffect)((() => {
        let ss;
        const Ms = zs.l.subscribe("showShopTutorial", (() => {
          Os() && (ss = Gs())
        }));
        return () => {
          clearTimeout(ss), zs.l.unsubscribe(Ms)
        }
      }), [Ms]);
      const Zs = (0, Ps.useRef)();
      return (0, vs.h)("currencyAmounts", (ss => {
        if (Os()) {
          let qs = !1;
          const Ps = Xs.d.get("shopInfo");
          for (const as in Ps) {
            for (const Ys in Ps[as].items) {
              var Ms;
              const bs = Ps[as].items[Ys];
              if (void 0 !== bs.currency && ss[bs.currency] && bs.cost <= ss[bs.currency].amount && (null === (Ms = bs.hidden) || void 0 === Ms || !Ms)) {
                qs = !0;
                break
              }
            }
            if (qs) break
          }
          qs && (Zs.current = Gs())
        }
      })), (0, Ps.useEffect)((() => () => {
        clearTimeout(Zs.current)
      }), [Ms]), !bs || as && !Ys ? null : (0, Us.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: qs && !as ? null : (0, Us.jsx)(Hs, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39575: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Os,
      f: () => Bs,
      j: () => Gs,
      k: () => Ds,
      o: () => ts,
      p: () => is,
      s: () => os
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(39567),
      gs = qs(28),
      vs = qs(3793),
      Fs = qs(1808),
      zs = qs(5226),
      Xs = qs(39581),
      ds = qs(1552);

    function os(ss, Ms) {
      const qs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => (bs.h.set(ss, qs.current, Ms), () => {
        bs.h.set(ss, null)
      })), [ss, Ms]), qs
    }
    const Bs = {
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
      Os = (0, Ps.forwardRef)((function(ss, Ms) {
        let {
          slot: qs,
          canvasZone: as = !1,
          lit: bs = !1,
          label: vs,
          className: Fs,
          children: Xs,
          ...os
        } = ss;
        return (0, Ps.useEffect)((() => (gs.l.ez(zs.c), () => {
          gs.l.ez(zs.c)
        })), []), (0, ds.jsx)("div", {
          ref: Ms,
          className: Ys()("TouchKeyHit", `TouchSlot${qs}`, Fs, {
            CanvasZone: as
          }),
          ...os,
          children: (0, ds.jsxs)("div", {
            className: Ys()("TouchKey", {
              Lit: bs,
              Labelled: void 0 !== vs
            }),
            children: [Xs, void 0 !== vs && (0, ds.jsx)("span", {
              className: "TouchKeyLabel",
              children: vs
            })]
          })
        })
      }));

    function is(ss, Ms) {
      (0, Ps.useEffect)((() => () => {
        Ms.current && (Ms.current = !1, (0, vs.B)(ss, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Ds(ss) {
      const Ms = Ms => qs => {
        (0, Fs.j)(qs.currentTarget, Ms), ss(Ms, qs.nativeEvent)
      };
      return {
        onPointerDown: Ms(!0),
        onPointerUp: Ms(!1),
        onPointerCancel: Ms(!1)
      }
    }

    function ts(ss, Ms) {
      const qs = (0, Ps.useRef)(!1);
      is(ss, qs);
      const as = (0, Ps.useRef)(null),
        Ys = (Ms, Ps) => {
          Ms && qs.current && (0, vs.B)(ss, !1, Ps), qs.current = Ms, (0, vs.B)(ss, Ms, Ps)
        },
        bs = () => {
          qs.current && (as.current && (0, Fs.j)(as.current, !1), Ys(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Ps.useEffect)((() => {
        Ms || bs()
      }), [Ms]);
      const gs = (0, Xs.b)(bs, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: as,
        handlers: {
          ...gs,
          ...Ds(Ys)
        }
      }
    }

    function Gs(ss, Ms) {
      return ss.filter((ss => null !== ss)).slice(0, Ms.length).map(((ss, qs) => {
        const as = Ms[qs];
        return (0, ds.jsx)(Ps.Fragment, {
          children: ss.render(as)
        }, `${ss.id}:${as}`)
      }))
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  39494: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => gs,
      j: () => Fs
    });
    var Ps = qs(60);
    const as = new Set,
      Ys = new Set;

    function bs() {
      for (const ss of Ys) ss()
    }

    function gs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Ps.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return as.add(ss), bs(), () => {
          as.delete(ss) && bs()
        }
      }(Ms) : void 0), [ss, Ms]), (0, Ps.useEffect)((() => {
        ss && bs()
      }), [ss, qs])
    }

    function vs() {
      const ss = [];
      for (const {
          element: qs
        }
        of as) {
        var Ms;
        if (null === qs) return {
          anywhere: !0,
          boxes: []
        };
        const Ps = null === (Ms = qs.current) || void 0 === Ms ? void 0 : Ms.getBoundingClientRect();
        Ps && Ps.width > 0 && ss.push(Ps)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function Fs(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }
  },
  39581: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(60);
    const as = new Set;

    function Ys(ss) {
      const Ms = new Set(Array.from(ss.touches, (ss => ss.identifier)));
      for (const qs of as) {
        for (const ss of qs.ids) Ms.has(ss) || qs.ids.delete(ss);
        if (0 === qs.ids.size) {
          as.delete(qs);
          qs.pressesOnPointerDown && "touchstart" === ss.type && Array.from(ss.changedTouches).some((ss => ss.target instanceof Node && qs.element.contains(ss.target))) || qs.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const gs of ["touchstart", "touchmove"]) window.addEventListener(gs, Ys, {
        capture: !0,
        passive: !0
      });

    function bs(ss) {
      let {
        pressesOnPointerDown: Ms = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qs = (0, Ps.useRef)(ss);
      qs.current = ss;
      const Ys = (0, Ps.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Ms,
        release: () => {
          qs.current()
        }
      });
      (0, Ps.useEffect)((() => {
        const ss = Ys.current;
        return () => {
          as.delete(ss), ss.ids.clear()
        }
      }), []);
      const bs = ss => {
        const Ms = Ys.current;
        for (const qs of Array.from(ss.changedTouches)) Ms.ids.delete(qs.identifier);
        0 === Ms.ids.size && as.delete(Ms)
      };
      return {
        onTouchStart: ss => {
          const Ms = Ys.current;
          Ms.element = ss.currentTarget;
          for (const qs of Array.from(ss.changedTouches)) qs.target instanceof Node && ss.currentTarget.contains(qs.target) && Ms.ids.add(qs.identifier);
          Ms.ids.size > 0 && as.add(Ms)
        },
        onTouchEnd: bs,
        onTouchCancel: bs
      }
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  10782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      g: () => Fs,
      j: () => Xs,
      l: () => zs,
      n: () => vs,
      o: () => os
    });
    var Ps = qs(28),
      as = qs(2372),
      Ys = qs(1755),
      bs = qs(1740);
    const gs = ss => {
        var Ms, qs;
        return (0, bs.n)() && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getGlyphForNoaAction(ss)) && void 0 !== Ms ? Ms : null
      },
      vs = "controllerGlyph:",
      Fs = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconName(ss)) && void 0 !== Ms ? Ms : `${vs}xbox/${ss}`
      },
      zs = ss => ss.startsWith(vs),
      Xs = ss => {
        var Ms, qs;
        return zs(ss) && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconUrl(ss)) && void 0 !== Ms ? Ms : null
      },
      ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bs.e, as.f, as.c],
      os = ss => {
        const Ms = ds.map((Ms => Ps.l.subscribe(Ms, ss)));
        return () => {
          for (const ss of Ms) Ps.l.unsubscribe(ss)
        }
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
  41589: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      f: () => as
    });
    var Ps = qs(450);
    const as = (0, Ps.Wb)([0, 0, -1]),
      Ys = [{
        name: "S",
        bearing: (0, Ps.Wb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Ps.Wb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: as
      }, {
        name: "W",
        bearing: (0, Ps.Wb)([1, 0, 0])
      }]
  },
  41581: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      d: () => Ys
    });
    var Ps = qs(41589);

    function as(ss, Ms, qs) {
      return [100 * (qs.mapMaxX - ss) / (qs.mapMaxX - qs.mapMinX), 100 * (Ms - qs.mapMinZ) / (qs.mapMaxZ - qs.mapMinZ)]
    }

    function Ys(ss, Ms, qs, Ys) {
      const [bs, gs] = as(ss, Ms, Ys), vs = Ps.f - qs;
      return {
        rotation: vs,
        transform: `rotate(${vs}rad) translate(-${bs}%, -${gs}%)`
      }
    }
  },
  42266: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys
    });
    const Ps = 1 / .6,
      as = {
        kind: "smokePuff"
      };
    class Ys {
      constructor(ss, Ms, qs) {
        this.style = ss, this.capacity = Ms, this.half = qs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Ms, qs) {
        let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return qs !== this.lastFrame && (this.lastFrame = qs, this.particles || (this.particles = ss.createParticles(function(ss, Ms) {
          const [
            [qs, Ys, bs],
            [gs, vs, Fs]
          ] = ss.colours;
          return {
            texture: ss.soft ? as : "square_particle",
            capacity: Ms,
            minLifeTime: ss.life[0] / Ps,
            maxLifeTime: ss.life[1] / Ps,
            minEmitPower: ss.power[0] * Ps,
            maxEmitPower: ss.power[1] * Ps,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ps * Ps, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [qs, Ys, bs, ss.alpha],
              maxColor: [gs, vs, Fs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [qs, Ys, bs, 0],
              maxColor: [gs, vs, Fs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ms,
          half: this.half
        })), this.particles.moveTo(Ms, this.half), this.particles.emit(Ys), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42702: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(90);
    class as {
      constructor(ss, Ms) {
        this.api = ss, this.style = Ms, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Ps.isMobile)() ? Ms.touch : Ms.desktop;
        const {
          half: qs,
          low: as,
          high: Ys
        } = Ms.box;
        this.boxHalfExtents = [qs, (Ys - as) / 2, qs]
      }
      onAfterRender(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = performance.now(),
          Ps = 0 === this.lastMs ? 0 : Math.min(qs - this.lastMs, 250) / 1e3;
        this.lastMs = qs;
        const {
          half: as,
          low: Ys,
          high: bs
        } = this.style.box, gs = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > as;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], gs && this.dispose(), (gs || qs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = qs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const vs = this.tier.perS * Ms;
        if (this.roofed || vs <= 0) return void(this.budget = 0);
        const Fs = this.at;
        let zs;
        Fs[0] = ss[0], Fs[1] = ss[1] + (Ys + bs) / 2, Fs[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + vs * Ps, vs / 4), zs = Math.floor(this.budget), this.budget -= zs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Fs,
          half: this.boxHalfExtents
        }), zs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), zs > 0 && (this.system.moveTo(Fs, this.boxHalfExtents), this.system.emit(zs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [Ms, qs, Ps] = ss;
        const as = Math.floor(Ms),
          Ys = Math.floor(Ps);
        let bs = 0;
        for (let gs = Math.floor(qs) + 1; gs <= Math.floor(qs) + this.style.box.high; gs++)
          if (bs = this.api.isSolidToPlayerBlockId(this.api.getBlockId(as, gs, Ys)) ? bs + 1 : 0, bs >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42708: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      h: () => vs
    });
    var Ps = qs(3373),
      as = qs(42266);

    function Ys(ss, Ms, qs, Ps) {
      let [as, Ys, bs] = ss;
      return [{
        timeFraction: 0,
        minColor: [as, Ys, bs, 0]
      }, {
        timeFraction: qs,
        minColor: [as, Ys, bs, Ms]
      }, {
        timeFraction: Ps,
        minColor: [as, Ys, bs, Ms]
      }, {
        timeFraction: 1,
        minColor: [as, Ys, bs, 0]
      }]
    }
    const bs = [8, 12],
      gs = .3,
      vs = {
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
          minLifeTime: bs[0] / as.b,
          maxLifeTime: bs[1] / as.b,
          minEmitPower: 1.1 * as.b * .8,
          maxEmitPower: 1.1 * as.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gs, -1, gs],
          colorGradients: Ys([245, 250, 255], .9, .12, .85),
          blendMode: Ps.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Fs = [.9, 1.2],
      zs = [.04, .1],
      Xs = {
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
          minLifeTime: Fs[0] / as.b,
          maxLifeTime: Fs[1] / as.b,
          minEmitPower: 14 * as.b * .9,
          maxEmitPower: 14 * as.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [zs[0], -1, zs[0]],
          dir2: [zs[1], -1, zs[1]],
          colorGradients: Ys([190, 210, 235], .6, .08, .9),
          blendMode: Ps.c.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  39567: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      d: () => ds,
      h: () => Ds,
      l: () => Fs
    });
    var Ps = qs(25),
      as = qs(3785),
      Ys = qs(3793),
      bs = qs(3802),
      gs = qs(3933),
      vs = qs(28);

    function Fs(ss, Ms) {
      return (!(0, bs.b)() || 0 === ss && 0 === Ms) && (0, Ys.z)(as.f.Joystick, 0, ss, Ms, 0)
    }
    const zs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Xs(ss) {
      return ss.classList.contains("TouchKeyHit") && os() ? null : ss.firstElementChild
    }

    function ds(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !os(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Bs(Xs(ss))
      }
    }

    function os() {
      return document.documentElement.classList.contains(gs.i)
    }

    function Bs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Os(ss, Ms) {
      const qs = ss => Math.min(65535, Math.round(4 * ss));
      return (qs(ss) | qs(Ms) << 16) >>> 0
    }

    function is(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const Ds = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Ms ? this.elements.set(ss, {
          element: Ms,
          hidden: qs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const Ms of this.elements.keys()) this.measureOne(Ms)
      }
      hitZone(ss, Ms) {
        let qs = null,
          Ps = 1;
        for (const as of this.elements.keys()) {
          const Ys = this.shown(as);
          if (!Ys) continue;
          const {
            rect: bs,
            element: gs
          } = Ys, vs = is(bs), Fs = Math.max(0, bs.width / 2 - vs.radius), zs = Math.max(0, bs.height / 2 - vs.radius), ds = Math.max(0, Math.abs(ss - vs.x) - Fs), os = Math.max(0, Math.abs(Ms - vs.y) - zs), Os = gs.firstElementChild;
          let Ds = Math.hypot(ds, os) / vs.radius;
          const ts = Bs(Xs(gs));
          ts && (Ds = Math.min(Ds, Math.max(2 * Math.abs(ss - vs.x) / ts.width, 2 * Math.abs(Ms - vs.y) / ts.height))), Ds < Ps && (qs = {
            code: as,
            element: gs,
            key: Os,
            ...vs
          }, Ps = Ds)
        }
        return qs
      }
      measureOne(ss) {
        const Ms = this.shown(ss);
        if (!Ms) return void this.write(as.f.TouchZone, ss, 0, 0, 0);
        const {
          rect: qs,
          element: Ps
        } = Ms, Ys = is(qs);
        this.write(as.f.TouchZone, ss, Ys.x - this.canvasLeft, Ys.y - this.canvasTop, Os(qs.width, qs.height));
        const bs = Bs(Xs(Ps));
        this.write(as.f.TouchZone, 256 | ss, 0, 0, bs ? Os(bs.width, bs.height) : 0)
      }
      shown(ss) {
        const Ms = this.elements.get(ss),
          qs = Ps.d.get("worldPanelHud");
        if (!Ms || Ms.hidden || "none" === qs) return null;
        const as = Ms.element.getBoundingClientRect();
        return as.width <= 0 || as.height <= 0 ? null : {
          rect: as,
          element: Ms.element
        }
      }
    }(Ys.z);
    (0, vs.o)(gs.c, (() => {
      Ds.measure()
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);