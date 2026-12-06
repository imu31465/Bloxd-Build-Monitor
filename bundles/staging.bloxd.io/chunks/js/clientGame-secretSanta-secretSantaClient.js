export const id = 30;
export const ids = [30];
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
  39596: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => as,
      f: () => ls,
      j: () => Vs,
      m: () => ns,
      n: () => vs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(5037),
      Os = ts(392),
      zs = ts(3846),
      hs = ts(5391),
      ps = ts(14),
      xs = ts(2380),
      Ds = ts(21),
      qs = ts(2418),
      fs = ts(12),
      Hs = ts(2301),
      Ts = ts(1705),
      Ms = ts(11012),
      ws = ts(2335),
      Xs = ts(1428),
      As = ts(39599),
      Ss = ts(1516);
    const us = 7e3;

    function ns() {
      const {
        loadingOverlayVisible: ss,
        openInGameMenuName: Cs,
        openEverythingMenuName: ts
      } = (0, fs.j)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), ks = (0, hs.c)();
      return ss || null !== Cs || null !== ts || ks
    }

    function vs(ss, Cs, ts) {
      const os = (0, ks.useRef)(ts);
      os.current = ts;
      const Es = (0, ks.useRef)({
        card: ss,
        ms: 0
      });
      (0, ks.useEffect)((() => {
        if (Cs || null === ss) return;
        Es.current.card !== ss && (Es.current = {
          card: ss,
          ms: 0
        });
        const ts = Es.current,
          ks = performance.now(),
          Ps = setTimeout((() => {
            os.current()
          }), us - ts.ms);
        return () => {
          clearTimeout(Ps), ts.ms += performance.now() - ks
        }
      }), [Cs, ss])
    }
    const ls = (0, ks.memo)((function() {
      const {
        isTouchScreen: ss
      } = (0, fs.j)(["isTouchScreen"]), Cs = (0, Ts.z)();
      (0, Ps.b)();
      const ts = (0, zs.i)("showBasicMovementControls"),
        [os, hs] = (0, ks.useState)("movement"),
        xs = "movement" === os,
        qs = Cs && !1 !== ts;
      (0, ks.useEffect)((() => {
        "padActions" !== os || qs || hs("done")
      }), [os, qs]);
      const Hs = ns();
      vs("done" === os ? null : os, Hs, (() => {
        hs("movement" === os && (0, Ts.m)() ? "padActions" : "done")
      }));
      const Ms = Ds.i.getItem(Os.Qb) > 2,
        ws = (!ss || Cs) && xs && !1 !== ts,
        Xs = "padActions" === os && qs,
        us = (0, ks.useRef)(null);
      (0, As.g)(!Ms && !Hs && ws, us), (0, As.g)(!Ms && !Hs && Xs);
      const ls = !Ms && ws;
      return (0, ks.useEffect)((() => {
        ls && !Hs && ps.j.vx("controlsTutorialShown", "movement")
      }), [ls, Hs]), Ms ? (0, Ss.jsx)(Fs, {
        showingMovementControls: !1
      }) : (0, Ss.jsxs)(Ss.Fragment, {
        children: [ws ? (0, Ss.jsxs)("div", {
          ref: us,
          className: Es()("ControlsTutorialDiv", {
            Covered: Hs
          }),
          children: [(0, Ss.jsx)(Vs, {}), (0, Ss.jsx)(as, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Ss.jsx)(as, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Xs && (0, Ss.jsx)(Gs, {
          covered: Hs
        }), (0, Ss.jsx)(Fs, {
          showingMovementControls: "done" !== os
        })]
      })
    }));

    function Vs() {
      const ss = (0, Ts.z)();
      return (0, Ss.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ss.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ss && (0, Ss.jsx)(Hs.e, {
          noaAction: "forward"
        }), !ss && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Ss.jsx)(Hs.e, {
              noaAction: "forward"
            })
          }), (0, Ss.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Ss.jsx)(Hs.e, {
              noaAction: "left"
            }), (0, Ss.jsx)(Hs.e, {
              noaAction: "backward"
            }), (0, Ss.jsx)(Hs.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Gs(ss) {
      let {
        covered: Cs
      } = ss;
      const {
        t: ts
      } = (0, Xs.F)(), ks = (0, zs.i)("useInventory");
      return (0, Ss.jsxs)("div", {
        className: Es()("ControlsTutorialDiv", {
          Covered: Cs
        }),
        children: [(0, Ss.jsx)(as, {
          header: ts("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Ss.jsx)(as, {
          header: ts("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== ks && (0, Ss.jsx)(as, {
          header: ts("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Ss.jsx)(as, {
          header: ts("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function as(ss) {
      let {
        header: Cs,
        noaAction: ts
      } = ss;
      return (0, Ss.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ss.jsx)("div", {
          className: "KeyHeader",
          children: Cs
        }), (0, Ss.jsx)(Hs.e, {
          noaAction: ts
        })]
      })
    }

    function Fs(ss) {
      let {
        showingMovementControls: Cs
      } = ss;
      const {
        isTouchScreen: ts
      } = (0, fs.j)(["isTouchScreen"]), os = (0, Ts.z)(), Es = (0, ws.c)("OpenShop"), [Ps, Os] = (0, ks.useState)(!1), hs = `SeenShopControls|${(0,qs.d)("connectedGame",(ss=>ss.gameNameWithVariation))}`, Hs = () => (!(0, Ts.m)() || null !== (0, Ms.d)("OpenShop")) && !Ds.i.getItem(hs) && xs.e.get("shopInfo") && !Cs, Xs = () => (Os(!0), Ds.i.setItem(hs, !0), (0, Ts.m)() || ps.j.vx("showShopTouchTutorial"), setTimeout((() => {
        Os(!1)
      }), 7e3));
      (0, ks.useEffect)((() => {
        let ss;
        const Cs = ps.j.subscribe("showShopTutorial", (() => {
          Hs() && (ss = Xs())
        }));
        return () => {
          clearTimeout(ss), ps.j.unsubscribe(Cs)
        }
      }), [Cs]);
      const As = (0, ks.useRef)();
      return (0, zs.f)("currencyAmounts", (ss => {
        if (Hs()) {
          let ts = !1;
          const ks = xs.e.get("shopInfo");
          for (const os in ks) {
            for (const Es in ks[os].items) {
              var Cs;
              const Ps = ks[os].items[Es];
              if (void 0 !== Ps.currency && ss[Ps.currency] && Ps.cost <= ss[Ps.currency].amount && (null === (Cs = Ps.hidden) || void 0 === Cs || !Cs)) {
                ts = !0;
                break
              }
            }
            if (ts) break
          }
          ts && (As.current = Xs())
        }
      })), (0, ks.useEffect)((() => () => {
        clearTimeout(As.current)
      }), [Cs]), !Ps || os && !Es ? null : (0, Ss.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: ts && !os ? null : (0, Ss.jsx)(as, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39687: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => fs,
      e: () => Xs,
      g: () => Ms,
      i: () => ws,
      k: () => Ts,
      m: () => qs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(39678),
      Os = ts(14),
      zs = ts(3816),
      hs = ts(1795),
      ps = ts(5334),
      xs = ts(39692),
      Ds = ts(1516);

    function qs(ss, Cs) {
      const ts = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => (Ps.l.set(ss, ts.current, Cs), () => {
        Ps.l.set(ss, null)
      })), [ss, Cs]), ts
    }
    const fs = {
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
      Hs = (0, ks.forwardRef)((function(ss, Cs) {
        let {
          slot: ts,
          canvasZone: os = !1,
          lit: Ps = !1,
          label: zs,
          className: hs,
          children: xs,
          ...qs
        } = ss;
        return (0, ks.useEffect)((() => (Os.j.vx(ps.d), () => {
          Os.j.vx(ps.d)
        })), []), (0, Ds.jsx)("div", {
          ref: Cs,
          className: Es()("TouchKeyHit", `TouchSlot${ts}`, hs, {
            CanvasZone: os
          }),
          ...qs,
          children: (0, Ds.jsxs)("div", {
            className: Es()("TouchKey", {
              Lit: Ps,
              Labelled: void 0 !== zs
            }),
            children: [xs, void 0 !== zs && (0, Ds.jsx)("span", {
              className: "TouchKeyLabel",
              children: zs
            })]
          })
        })
      }));

    function Ts(ss, Cs) {
      (0, ks.useEffect)((() => () => {
        Cs.current && (Cs.current = !1, (0, zs.E)(ss, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Ms(ss) {
      const Cs = Cs => ts => {
        (0, hs.j)(ts.currentTarget, Cs), ss(Cs, ts.nativeEvent)
      };
      return {
        onPointerDown: Cs(!0),
        onPointerUp: Cs(!1),
        onPointerCancel: Cs(!1)
      }
    }

    function ws(ss, Cs) {
      const ts = (0, ks.useRef)(!1);
      Ts(ss, ts);
      const os = (0, ks.useRef)(null),
        Es = (Cs, ks) => {
          Cs && ts.current && (0, zs.E)(ss, !1, ks), ts.current = Cs, (0, zs.E)(ss, Cs, ks)
        },
        Ps = () => {
          ts.current && (os.current && (0, hs.j)(os.current, !1), Es(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, ks.useEffect)((() => {
        Cs || Ps()
      }), [Cs]);
      const Os = (0, xs.e)(Ps, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: os,
        handlers: {
          ...Os,
          ...Ms(Es)
        }
      }
    }

    function Xs(ss, Cs) {
      return ss.filter((ss => null !== ss)).slice(0, Cs.length).map(((ss, ts) => {
        const os = Cs[ts];
        return (0, Ds.jsx)(ks.Fragment, {
          children: ss.render(os)
        }, `${ss.id}:${os}`)
      }))
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  39599: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs,
      g: () => Os,
      h: () => hs
    });
    var ks = ts(49);
    const os = new Set,
      Es = new Set;

    function Ps() {
      for (const ss of Es) ss()
    }

    function Os(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, ks.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return os.add(ss), Ps(), () => {
          os.delete(ss) && Ps()
        }
      }(Cs) : void 0), [ss, Cs]), (0, ks.useEffect)((() => {
        ss && Ps()
      }), [ss, ts])
    }

    function zs() {
      const ss = [];
      for (const {
          element: ts
        }
        of os) {
        var Cs;
        if (null === ts) return {
          anywhere: !0,
          boxes: []
        };
        const ks = null === (Cs = ts.current) || void 0 === Cs ? void 0 : Cs.getBoundingClientRect();
        ks && ks.width > 0 && ss.push(ks)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function hs(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }
  },
  39692: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(49);
    const os = new Set;

    function Es(ss) {
      const Cs = new Set(Array.from(ss.touches, (ss => ss.identifier)));
      for (const ts of os) {
        for (const ss of ts.ids) Cs.has(ss) || ts.ids.delete(ss);
        if (0 === ts.ids.size) {
          os.delete(ts);
          ts.pressesOnPointerDown && "touchstart" === ss.type && Array.from(ss.changedTouches).some((ss => ss.target instanceof Node && ts.element.contains(ss.target))) || ts.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Os of ["touchstart", "touchmove"]) window.addEventListener(Os, Es, {
        capture: !0,
        passive: !0
      });

    function Ps(ss) {
      let {
        pressesOnPointerDown: Cs = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ts = (0, ks.useRef)(ss);
      ts.current = ss;
      const Es = (0, ks.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Cs,
        release: () => {
          ts.current()
        }
      });
      (0, ks.useEffect)((() => {
        const ss = Es.current;
        return () => {
          os.delete(ss), ss.ids.clear()
        }
      }), []);
      const Ps = ss => {
        const Cs = Es.current;
        for (const ts of Array.from(ss.changedTouches)) Cs.ids.delete(ts.identifier);
        0 === Cs.ids.size && os.delete(Cs)
      };
      return {
        onTouchStart: ss => {
          const Cs = Es.current;
          Cs.element = ss.currentTarget;
          for (const ts of Array.from(ss.changedTouches)) ts.target instanceof Node && ss.currentTarget.contains(ts.target) && Cs.ids.add(ts.identifier);
          Cs.ids.size > 0 && os.add(Cs)
        },
        onTouchEnd: Ps,
        onTouchCancel: Ps
      }
    }
  },
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  39738: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => os,
      l: () => Es
    });
    var ks = ts(49);

    function os(ss) {
      return Os(ss, zs)
    }

    function Es(ss) {
      return Os(ss, hs)
    }

    function Ps(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Os(ss, Cs) {
      const [, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (0 === ss) return;
        const ks = window.setInterval((() => {
          const ks = Cs(ss);
          ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
            endsAt: ss,
            value: ks
          }))
        }), 250);
        return () => {
          window.clearInterval(ks)
        }
      }), [ss, Cs]), Cs(ss)
    }

    function zs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function hs(ss) {
      return Math.max(0, Math.ceil(zs(ss)))
    }
  },
  11012: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => hs,
      j: () => xs,
      n: () => ps,
      r: () => zs,
      u: () => qs
    });
    var ks = ts(14),
      os = ts(2344),
      Es = ts(1717),
      Ps = ts(1705);
    const Os = ss => {
        var Cs, ts;
        return (0, Ps.m)() && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getGlyphForNoaAction(ss)) && void 0 !== Cs ? Cs : null
      },
      zs = "controllerGlyph:",
      hs = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconName(ss)) && void 0 !== Cs ? Cs : `${zs}xbox/${ss}`
      },
      ps = ss => ss.startsWith(zs),
      xs = ss => {
        var Cs, ts;
        return ps(ss) && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconUrl(ss)) && void 0 !== Cs ? Cs : null
      },
      Ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ps.e, os.e, os.d],
      qs = ss => {
        const Cs = Ds.map((Cs => ks.j.subscribe(Cs, ss)));
        return () => {
          for (const ss of Cs) ks.j.unsubscribe(ss)
        }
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
  41670: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => os
    });
    var ks = ts(404);
    const os = (0, ks._b)([0, 0, -1]),
      Es = [{
        name: "S",
        bearing: (0, ks._b)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, ks._b)([-1, 0, 0])
      }, {
        name: "N",
        bearing: os
      }, {
        name: "W",
        bearing: (0, ks._b)([1, 0, 0])
      }]
  },
  41664: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => Es
    });
    var ks = ts(41670);

    function os(ss, Cs, ts) {
      return [100 * (ts.mapMaxX - ss) / (ts.mapMaxX - ts.mapMinX), 100 * (Cs - ts.mapMinZ) / (ts.mapMaxZ - ts.mapMinZ)]
    }

    function Es(ss, Cs, ts, Es) {
      const [Ps, Os] = os(ss, Cs, Es), zs = ks.d - ts;
      return {
        rotation: zs,
        transform: `rotate(${zs}rad) translate(-${Ps}%, -${Os}%)`
      }
    }
  },
  42327: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const ks = 1 / .6,
      os = {
        kind: "smokePuff"
      };
    class Es {
      constructor(ss, Cs, ts) {
        this.style = ss, this.capacity = Cs, this.half = ts, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Cs, ts) {
        let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return ts !== this.lastFrame && (this.lastFrame = ts, this.particles || (this.particles = ss.createParticles(function(ss, Cs) {
          const [
            [ts, Es, Ps],
            [Os, zs, hs]
          ] = ss.colours;
          return {
            texture: ss.soft ? os : "square_particle",
            capacity: Cs,
            minLifeTime: ss.life[0] / ks,
            maxLifeTime: ss.life[1] / ks,
            minEmitPower: ss.power[0] * ks,
            maxEmitPower: ss.power[1] * ks,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * ks * ks, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ts, Es, Ps, ss.alpha],
              maxColor: [Os, zs, hs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [ts, Es, Ps, 0],
              maxColor: [Os, zs, hs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Cs,
          half: this.half
        })), this.particles.moveTo(Cs, this.half), this.particles.emit(Es), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42775: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(91);
    class os {
      constructor(ss, Cs) {
        this.api = ss, this.style = Cs, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, ks.isMobile)() ? Cs.touch : Cs.desktop;
        const {
          half: ts,
          low: os,
          high: Es
        } = Cs.box;
        this.boxHalfExtents = [ts, (Es - os) / 2, ts]
      }
      onAfterRender(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = performance.now(),
          ks = 0 === this.lastMs ? 0 : Math.min(ts - this.lastMs, 250) / 1e3;
        this.lastMs = ts;
        const {
          half: os,
          low: Es,
          high: Ps
        } = this.style.box, Os = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > os;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Os && this.dispose(), (Os || ts >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ts + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const zs = this.tier.perS * Cs;
        if (this.roofed || zs <= 0) return void(this.budget = 0);
        const hs = this.at;
        let ps;
        hs[0] = ss[0], hs[1] = ss[1] + (Es + Ps) / 2, hs[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + zs * ks, zs / 4), ps = Math.floor(this.budget), this.budget -= ps) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: hs,
          half: this.boxHalfExtents
        }), ps = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), ps > 0 && (this.system.moveTo(hs, this.boxHalfExtents), this.system.emit(ps))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [Cs, ts, ks] = ss;
        const os = Math.floor(Cs),
          Es = Math.floor(ks);
        let Ps = 0;
        for (let Os = Math.floor(ts) + 1; Os <= Math.floor(ts) + this.style.box.high; Os++)
          if (Ps = this.api.isSolidToPlayerBlockId(this.api.getBlockId(os, Os, Es)) ? Ps + 1 : 0, Ps >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42781: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      d: () => zs
    });
    var ks = ts(3402),
      os = ts(42327);

    function Es(ss, Cs, ts, ks) {
      let [os, Es, Ps] = ss;
      return [{
        timeFraction: 0,
        minColor: [os, Es, Ps, 0]
      }, {
        timeFraction: ts,
        minColor: [os, Es, Ps, Cs]
      }, {
        timeFraction: ks,
        minColor: [os, Es, Ps, Cs]
      }, {
        timeFraction: 1,
        minColor: [os, Es, Ps, 0]
      }]
    }
    const Ps = [8, 12],
      Os = .3,
      zs = {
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
          minLifeTime: Ps[0] / os.e,
          maxLifeTime: Ps[1] / os.e,
          minEmitPower: 1.1 * os.e * .8,
          maxEmitPower: 1.1 * os.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Os, -1, Os],
          colorGradients: Es([245, 250, 255], .9, .12, .85),
          blendMode: ks.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      hs = [.9, 1.2],
      ps = [.04, .1],
      xs = {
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
          minLifeTime: hs[0] / os.e,
          maxLifeTime: hs[1] / os.e,
          minEmitPower: 14 * os.e * .9,
          maxEmitPower: 14 * os.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [ps[0], -1, ps[0]],
          dir2: [ps[1], -1, ps[1]],
          colorGradients: Es([190, 210, 235], .6, .08, .9),
          blendMode: ks.g.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  39678: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => Ds,
      l: () => Ms,
      m: () => hs
    });
    var ks = ts(12),
      os = ts(3811),
      Es = ts(3816),
      Ps = ts(3821),
      Os = ts(3959),
      zs = ts(14);

    function hs(ss, Cs) {
      return (!(0, Ps.c)() || 0 === ss && 0 === Cs) && (0, Es.A)(os.e.Joystick, 0, ss, Cs, 0)
    }
    const ps = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function xs(ss) {
      return ss.classList.contains("TouchKeyHit") && qs() ? null : ss.firstElementChild
    }

    function Ds(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !qs(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: fs(xs(ss))
      }
    }

    function qs() {
      return document.documentElement.classList.contains(Os.m)
    }

    function fs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function Hs(ss, Cs) {
      const ts = ss => Math.min(65535, Math.round(4 * ss));
      return (ts(ss) | ts(Cs) << 16) >>> 0
    }

    function Ts(ss) {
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
      set(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Cs ? this.elements.set(ss, {
          element: Cs,
          hidden: ts
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const Cs of this.elements.keys()) this.measureOne(Cs)
      }
      hitZone(ss, Cs) {
        let ts = null,
          ks = 1;
        for (const os of this.elements.keys()) {
          const Es = this.shown(os);
          if (!Es) continue;
          const {
            rect: Ps,
            element: Os
          } = Es, zs = Ts(Ps), hs = Math.max(0, Ps.width / 2 - zs.radius), ps = Math.max(0, Ps.height / 2 - zs.radius), Ds = Math.max(0, Math.abs(ss - zs.x) - hs), qs = Math.max(0, Math.abs(Cs - zs.y) - ps), Hs = Os.firstElementChild;
          let Ms = Math.hypot(Ds, qs) / zs.radius;
          const ws = fs(xs(Os));
          ws && (Ms = Math.min(Ms, Math.max(2 * Math.abs(ss - zs.x) / ws.width, 2 * Math.abs(Cs - zs.y) / ws.height))), Ms < ks && (ts = {
            code: os,
            element: Os,
            key: Hs,
            ...zs
          }, ks = Ms)
        }
        return ts
      }
      measureOne(ss) {
        const Cs = this.shown(ss);
        if (!Cs) return void this.write(os.e.TouchZone, ss, 0, 0, 0);
        const {
          rect: ts,
          element: ks
        } = Cs, Es = Ts(ts);
        this.write(os.e.TouchZone, ss, Es.x - this.canvasLeft, Es.y - this.canvasTop, Hs(ts.width, ts.height));
        const Ps = fs(xs(ks));
        this.write(os.e.TouchZone, 256 | ss, 0, 0, Ps ? Hs(Ps.width, Ps.height) : 0)
      }
      shown(ss) {
        const Cs = this.elements.get(ss),
          ts = ks.c.get("worldPanelHud");
        if (!Cs || Cs.hidden || "none" === ts) return null;
        const os = Cs.element.getBoundingClientRect();
        return os.width <= 0 || os.height <= 0 ? null : {
          rect: os,
          element: Cs.element
        }
      }
    }(Es.A);
    (0, zs.l)(Os.g, (() => {
      Ms.measure()
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);