export const id = 28;
export const ids = [28];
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
  38597: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ds,
      g: () => hs,
      j: () => Zs,
      l: () => Cs,
      p: () => ks
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(4531),
      ls = fs(340),
      Fs = fs(3519),
      vs = fs(4963),
      Us = fs(28),
      Hs = fs(2169),
      as = fs(34),
      Bs = fs(2192),
      Os = fs(20),
      As = fs(2201),
      Ms = fs(1544),
      ys = fs(10207),
      es = fs(2226),
      ns = fs(1260),
      Ns = fs(38600),
      cs = fs(1357);
    const Gs = 7e3;

    function Cs() {
      const {
        loadingOverlayVisible: ss,
        openInGameMenuName: Qs,
        openEverythingMenuName: fs
      } = (0, Os.o)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Ts = (0, vs.b)();
      return ss || null !== Qs || null !== fs || Ts
    }

    function ks(ss, Qs, fs) {
      const ws = (0, Ts.useRef)(fs);
      ws.current = fs;
      const Ds = (0, Ts.useRef)({
        card: ss,
        ms: 0
      });
      (0, Ts.useEffect)((() => {
        if (Qs || null === ss) return;
        Ds.current.card !== ss && (Ds.current = {
          card: ss,
          ms: 0
        });
        const fs = Ds.current,
          Ts = performance.now(),
          Ks = setTimeout((() => {
            ws.current()
          }), Gs - fs.ms);
        return () => {
          clearTimeout(Ks), fs.ms += performance.now() - Ts
        }
      }), [Qs, ss])
    }
    const hs = (0, Ts.memo)((function() {
      const {
        isTouchScreen: ss
      } = (0, Os.o)(["isTouchScreen"]), Qs = (0, Ms.r)();
      (0, Ks.c)();
      const fs = (0, Fs.i)("showBasicMovementControls"),
        [ws, vs] = (0, Ts.useState)("movement"),
        Hs = "movement" === ws,
        Bs = Qs && !1 !== fs;
      (0, Ts.useEffect)((() => {
        "padActions" !== ws || Bs || vs("done")
      }), [ws, Bs]);
      const As = Cs();
      ks("done" === ws ? null : ws, As, (() => {
        vs("movement" === ws && (0, Ms.i)() ? "padActions" : "done")
      }));
      const ys = as.k.getItem(ls.Yb) > 2,
        es = (!ss || Qs) && Hs && !1 !== fs,
        ns = "padActions" === ws && Bs,
        Gs = (0, Ts.useRef)(null);
      (0, Ns.d)(!ys && !As && es, Gs), (0, Ns.d)(!ys && !As && ns);
      const hs = !ys && es;
      return (0, Ts.useEffect)((() => {
        hs && !As && Us.k.oU("controlsTutorialShown", "movement")
      }), [hs, As]), ys ? (0, cs.jsx)(ts, {
        showingMovementControls: !1
      }) : (0, cs.jsxs)(cs.Fragment, {
        children: [es ? (0, cs.jsxs)("div", {
          ref: Gs,
          className: Ds()("ControlsTutorialDiv", {
            Covered: As
          }),
          children: [(0, cs.jsx)(Zs, {}), (0, cs.jsx)(ds, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, cs.jsx)(ds, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, ns && (0, cs.jsx)(Ls, {
          covered: As
        }), (0, cs.jsx)(ts, {
          showingMovementControls: "done" !== ws
        })]
      })
    }));

    function Zs() {
      const ss = (0, Ms.r)();
      return (0, cs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cs.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ss && (0, cs.jsx)(As.e, {
          noaAction: "forward"
        }), !ss && (0, cs.jsxs)(cs.Fragment, {
          children: [(0, cs.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, cs.jsx)(As.e, {
              noaAction: "forward"
            })
          }), (0, cs.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, cs.jsx)(As.e, {
              noaAction: "left"
            }), (0, cs.jsx)(As.e, {
              noaAction: "backward"
            }), (0, cs.jsx)(As.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Ls(ss) {
      let {
        covered: Qs
      } = ss;
      const {
        t: fs
      } = (0, ns.D)(), Ts = (0, Fs.i)("useInventory");
      return (0, cs.jsxs)("div", {
        className: Ds()("ControlsTutorialDiv", {
          Covered: Qs
        }),
        children: [(0, cs.jsx)(ds, {
          header: fs("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, cs.jsx)(ds, {
          header: fs("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Ts && (0, cs.jsx)(ds, {
          header: fs("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, cs.jsx)(ds, {
          header: fs("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ds(ss) {
      let {
        header: Qs,
        noaAction: fs
      } = ss;
      return (0, cs.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cs.jsx)("div", {
          className: "KeyHeader",
          children: Qs
        }), (0, cs.jsx)(As.e, {
          noaAction: fs
        })]
      })
    }

    function ts(ss) {
      let {
        showingMovementControls: Qs
      } = ss;
      const {
        isTouchScreen: fs
      } = (0, Os.o)(["isTouchScreen"]), ws = (0, Ms.r)(), Ds = (0, es.d)("OpenShop"), [Ks, ls] = (0, Ts.useState)(!1), vs = `SeenShopControls|${(0,Bs.e)("connectedGame",(ss=>ss.gameNameWithVariation))}`, As = () => (!(0, Ms.i)() || null !== (0, ys.d)("OpenShop")) && !as.k.getItem(vs) && Hs.b.get("shopInfo") && !Qs, ns = () => (ls(!0), as.k.setItem(vs, !0), (0, Ms.i)() || Us.k.oU("showShopTouchTutorial"), setTimeout((() => {
        ls(!1)
      }), 7e3));
      (0, Ts.useEffect)((() => {
        let ss;
        const Qs = Us.k.subscribe("showShopTutorial", (() => {
          As() && (ss = ns())
        }));
        return () => {
          clearTimeout(ss), Us.k.unsubscribe(Qs)
        }
      }), [Qs]);
      const Ns = (0, Ts.useRef)();
      return (0, Fs.f)("currencyAmounts", (ss => {
        if (As()) {
          let fs = !1;
          const Ts = Hs.b.get("shopInfo");
          for (const ws in Ts) {
            for (const Ds in Ts[ws].items) {
              var Qs;
              const Ks = Ts[ws].items[Ds];
              if (void 0 !== Ks.currency && ss[Ks.currency] && Ks.cost <= ss[Ks.currency].amount && (null === (Qs = Ks.hidden) || void 0 === Qs || !Qs)) {
                fs = !0;
                break
              }
            }
            if (fs) break
          }
          fs && (Ns.current = ns())
        }
      })), (0, Ts.useEffect)((() => () => {
        clearTimeout(Ns.current)
      }), [Qs]), !Ks || ws && !Ds ? null : (0, cs.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: fs && !ws ? null : (0, cs.jsx)(ds, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  38600: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      d: () => ls,
      e: () => vs
    });
    var Ts = fs(53);
    const ws = new Set,
      Ds = new Set;

    function Ks() {
      for (const ss of Ds) ss()
    }

    function ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Ts.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ws.add(ss), Ks(), () => {
          ws.delete(ss) && Ks()
        }
      }(Qs) : void 0), [ss, Qs]), (0, Ts.useEffect)((() => {
        ss && Ks()
      }), [ss, fs])
    }

    function Fs() {
      const ss = [];
      for (const {
          element: fs
        }
        of ws) {
        var Qs;
        if (null === fs) return {
          anywhere: !0,
          boxes: []
        };
        const Ts = null === (Qs = fs.current) || void 0 === Qs ? void 0 : Qs.getBoundingClientRect();
        Ts && Ts.width > 0 && ss.push(Ts)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function vs(ss) {
      return Ds.add(ss), () => {
        Ds.delete(ss)
      }
    }
  },
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  38694: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ws,
      i: () => Ds
    });
    var Ts = fs(53);

    function ws(ss) {
      return ls(ss, Fs)
    }

    function Ds(ss) {
      return ls(ss, vs)
    }

    function Ks(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function ls(ss, Qs) {
      const [, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        if (0 === ss) return;
        const Ts = window.setInterval((() => {
          const Ts = Qs(ss);
          fs((Qs => (null === Qs || void 0 === Qs ? void 0 : Qs.endsAt) === ss && Qs.value === Ts ? Qs : {
            endsAt: ss,
            value: Ts
          }))
        }), 250);
        return () => {
          window.clearInterval(Ts)
        }
      }), [ss, Qs]), Qs(ss)
    }

    function Fs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function vs(ss) {
      return Math.max(0, Math.ceil(Fs(ss)))
    }
  },
  10207: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => vs,
      k: () => Hs,
      n: () => Us,
      q: () => Fs,
      s: () => Bs
    });
    var Ts = fs(28),
      ws = fs(2235),
      Ds = fs(1559),
      Ks = fs(1544);
    const ls = ss => {
        var Qs, fs;
        return (0, Ks.i)() && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getGlyphForNoaAction(ss)) && void 0 !== Qs ? Qs : null
      },
      Fs = "controllerGlyph:",
      vs = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconName(ss)) && void 0 !== Qs ? Qs : `${Fs}xbox/${ss}`
      },
      Us = ss => ss.startsWith(Fs),
      Hs = ss => {
        var Qs, fs;
        return Us(ss) && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconUrl(ss)) && void 0 !== Qs ? Qs : null
      },
      as = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ks.b, ws.e, ws.d],
      Bs = ss => {
        const Qs = as.map((Qs => Ts.k.subscribe(Qs, ss)));
        return () => {
          for (const ss of Qs) Ts.k.unsubscribe(ss)
        }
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
  40593: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    const Ts = 4,
      ws = 12e3,
      Ds = 1e3;
    class Ks {
      constructor() {
        let {
          limit: ss = Ts,
          windowMs: Qs = ws,
          spacingMs: fs = Ds,
          now: Ks = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ss, this.windowMs = Qs, this.spacingMs = fs, this.now = Ks
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ss of this.priority) ss.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ss = this.now();
        this.sent.push(ss), this.lastSentAt = ss, this.schedule(), this.notify()
      }
      addPriority(ss) {
        return this.priority.add(ss), () => {
          this.priority.delete(ss)
        }
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ss of this.priority)
          if (ss.waiting()) return !0;
        return !1
      }
      prune() {
        const ss = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ss;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ss = this.now(),
          Qs = this.lastSentAt + this.spacingMs,
          fs = Math.min(Qs > ss ? Qs : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        fs !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, fs - ss)))
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41687: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => pf
    });
    var Ts = fs(192);
    const ws = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Ds = fs(53),
      Ks = fs(3551),
      ls = fs(1165),
      Fs = fs.n(ls),
      vs = fs(20),
      Us = fs(1544),
      Hs = fs(34),
      as = fs(1260),
      Bs = fs(38597),
      Os = fs(1600),
      As = fs(28);
    var Ms = fs(40552),
      ys = fs(40546);
    const es = 2 * Math.PI * 17;

    function ns(ss, Qs, fs) {
      const {
        santaMarketMinX: Ts,
        santaMarketMinZ: ws,
        santaMarketSize: Ds
      } = ss;
      return (0, ys.e)(Qs, fs, {
        mapMinX: Ts,
        mapMaxX: Ts + Ds,
        mapMinZ: ws,
        mapMaxZ: ws + Ds
      })
    }

    function Ns(ss, Qs, fs) {
      return function(ss, Qs, fs, Ts, ws) {
        const Ds = fs / 3,
          Ks = ss => Math.min(2, Math.max(0, Math.floor(ss / Ds)));
        return 3 * Ks(ws - Qs) + 2 - Ks(Ts - ss)
      }(ss.santaMarketMinX, ss.santaMarketMinZ, ss.santaMarketSize, Qs, fs)
    }
    const cs = "secretSantaDistrictEntered",
      Gs = "data-here";
    class Cs {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(ss, Qs, fs, Ts, ws) {
        const Ds = performance.now(),
          Ks = 100 / ss.santaMarketSize,
          ls = 4 + .008 * Math.min(1e3, Ds - this.lastAt),
          Fs = Math.hypot(Qs - this.lastLeft, fs - this.lastTop) > ls * Ks;
        this.lastLeft = Qs, this.lastTop = fs, this.lastAt = Ds;
        const vs = Fs ? -1 : this.here,
          Us = function(ss, Qs, fs, Ts, ws) {
            if (ss >= 0) {
              const Qs = 100 / 3,
                Ds = ss % 3 * Qs,
                Ks = Math.floor(ss / 3) * Qs;
              if (fs >= Ds - ws && fs <= Ds + Qs + ws && Ts >= Ks - ws && Ts <= Ks + Qs + ws) return ss
            }
            return Qs
          }(vs, Ts, Qs, fs, 1.5 * Ks);
        if (Us !== this.here) {
          var Hs, as;
          this.here = Us;
          const Qs = ss.santaMarketDistricts[Us];
          vs >= 0 && Ds - (null !== (Hs = this.bannerAt[Us]) && void 0 !== Hs ? Hs : -1 / 0) >= 8e3 ? (this.bannerAt[Us] = Ds, this.bannerSeq++, this.setBanner({
            key: Qs,
            seq: this.bannerSeq,
            at: Ds
          })) : (null === (as = this.getBanner()) || void 0 === as ? void 0 : as.key) !== Qs && this.setBanner(null)
        }
        var Bs, Os;
        this.here !== this.drawnHere && (null === (Bs = this.drawnCell) || void 0 === Bs || Bs.removeAttribute(Gs), this.drawnCell = ws.querySelector(`[data-district="${this.here}"]`), null === (Os = this.drawnCell) || void 0 === Os || Os.setAttribute(Gs, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ss) {
        null === ss && null === this.banner || (this.banner = ss, As.k.oU(cs, ss))
      }
    }
    const ks = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      hs = ["blend", "clues", "bells", "tree", "coal"],
      Zs = "secretSantaGiftedTipNext";
    const Ls = "secretSantaTipChanged";
    class ds {
      constructor() {
        this.shown = null, this.count = 0, this.fT = null, this.hideTimer = null
      }
      GH(ss) {
        this.clearTimers(), this.fT = setTimeout((() => {
          var Qs;
          this.fT = null;
          const {
            tip: fs,
            next: Ts
          } = function(ss, Qs) {
            if ("caught" === ss || "coaled" === ss) return {
              tip: ss,
              next: Qs
            };
            const fs = Qs % hs.length;
            return {
              tip: hs[fs],
              next: fs + 1
            }
          }(ss, null !== (Qs = Hs.k.getItem(Zs)) && void 0 !== Qs ? Qs : 0);
          "gifted" === ss && Hs.k.setItem(Zs, Ts), this.set({
            tip: fs,
            id: ++this.count
          }), this.hideTimer = setTimeout((() => {
            this.hideTimer = null, this.set(null)
          }), 6e3)
        }), 700)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      getShown() {
        return this.shown
      }
      set(ss) {
        ss !== this.shown && (this.shown = ss, As.k.oU(Ls, ss))
      }
      clearTimers() {
        this.fT && (clearTimeout(this.fT), this.fT = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class ts {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ss, this.minSpanMs = Qs, this.element = null, this.animation = null
      }
      bind(ss, Qs, fs) {
        this.element = ss, this.run(Qs, fs)
      }
      run(ss) {
        var Qs;
        let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Qs = this.animation) || void 0 === Qs || Qs.cancel(), this.animation = null, !this.element || null === ss) return;
        const Ts = Math.max(1, fs, this.minSpanMs),
          ws = Ts - fs,
          Ds = ss => Math.max(0, Math.min(1, ss / Ts));
        this.animation = this.element.animate([this.at(Ds(Math.max(0, ss) + ws)), this.at(Ds(ws))], {
          duration: Math.max(1, ss),
          fill: "forwards"
        })
      }
    }

    function rs() {
      return new ts((ss => ({
        opacity: .5 + .5 * ss
      })), 5e3)
    }
    class us {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ss, Qs, fs) {
        var Ts, ws;
        this.forgetOldRoundTrips(ss);
        const Ds = ss - this.lastPressAt;
        if (this.lastPressAt = ss, Ds < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || fs || ss < this.cooldownUntil || null === Qs) return 0;
        const Ks = Math.max(0, Qs.awaySpeed) * ((null !== (Ts = this.averageRoundTrip) && void 0 !== Ts ? Ts : 300) / 1e3);
        return Qs.distance + Ks > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = ss, this.ownRing = !0, this.faded = !1, 500 + (null !== (ws = this.averageRoundTrip) && void 0 !== ws ? ws : 0))
      }
      turnedAway(ss, Qs, fs) {
        if (!this.mayTurnAway(ss)) return !1;
        const Ts = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(Qs <= 40 + (Ts >= fs ? 180 : 180 * Math.asin(Ts / fs) / Math.PI) && fs <= 5 + Math.max(.5, Ts)) && (this.faded = !0, !0)
      }
      mayTurnAway(ss) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && ss - this.predictedAt <= 350
      }
      GH(ss, Qs, fs) {
        const Ts = Qs > 0 || !fs,
          ws = "predicted" === this.state;
        return fs && (this.cooldownUntil = ss + 1e3), Ts && ws ? this.learnRoundTrip(ss, ss - this.predictedAt) : Ts && this.awaitingTimedOut(ss) && (this.timedOutPressAt = null), Qs > 0 ? (this.state = "confirmed", ws ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: Qs
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !fs ? null : {
          kind: "end",
          done: fs
        })
      }
      expired(ss) {
        var Qs;
        return !("predicted" !== this.state || ss - this.predictedAt < 1200 + (null !== (Qs = this.averageRoundTrip) && void 0 !== Qs ? Qs : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ss, ss - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ss;
        const Qs = this.recentRoundTrips.reduce(((ss, Qs) => {
          let {
            ms: fs
          } = Qs;
          return Math.max(ss, fs)
        }), null !== (ss = this.averageRoundTrip) && void 0 !== ss ? ss : 0);
        return Math.max(300, Qs > 0 ? 1.5 * Qs + 300 : 1e3)
      }
      awaitingTimedOut(ss) {
        return null !== this.timedOutPressAt && ss - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ss) {
        for (; this.recentRoundTrips.length > 0 && ss - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ss, Qs) {
        const fs = Math.min(2e3, Math.max(0, Qs));
        this.averageRoundTrip = null === this.averageRoundTrip ? fs : this.averageRoundTrip + .3 * (fs - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ss,
          ms: fs
        })
      }
    }
    const Is = "secretSantaHudChanged",
      ps = "SecretSantaHudShown",
      xs = "SecretSantaMatchOrFinish",
      qs = "SecretSantaNaughtyLock",
      ms = ["Wrapping", "Naughty", "Cancelled"],
      is = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0
      };
    class Vs {
      constructor(ss) {
        this.onWrapStart = ss, this.view = is, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new ts((ss => ({
          strokeDashoffset: 1 - ss
        }))), this.targetGlow = rs(), this.circleFade = rs(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new us, this.district = new Cs, this.tips = new ds, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ss => {
          this.map = ss, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ss => {
          this.arrow = ss, this.drawnArrow = ""
        }, this.bindCountdown = ss => {
          this.countdown.bind(ss, this.hintMsLeft())
        }, this.bindTargetGlow = ss => {
          this.targetGlow.bind(ss, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ss => {
          this.circleFade.bind(ss, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ss => {
          var Qs;
          this.stopRing(), this.ring = ss, this.ringFill = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SecretSantaRingFill")) && void 0 !== Qs ? Qs : null;
          const fs = this.view.naughtyEndsAt - performance.now();
          ss && fs > 0 && this.runRing("Naughty", fs)
        }, this.bindFlash = ss => {
          var Qs;
          null === (Qs = this.flashAnimation) || void 0 === Qs || Qs.cancel(), this.flashAnimation = null, this.flash = ss
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ss) {
        this.district.reset(), this.tips.clear(), this.oU({
          ...this.view,
          market: ss,
          bells: 0
        })
      }
      receiveBells(ss) {
        ss !== this.view.bells && this.oU({
          ...this.view,
          bells: ss
        })
      }
      receiveHint(ss) {
        const Qs = this.view.hint,
          fs = Es(this.view.nextHintAt, performance.now() + ss.santaHintNextInMs, 1e3),
          Ts = fs > this.view.nextHintAt,
          ws = !Qs || Qs.santaHintContract !== ss.santaHintContract || Qs.santaHintDistrict !== ss.santaHintDistrict || Qs.santaHintCircleX !== ss.santaHintCircleX || Qs.santaHintCircleZ !== ss.santaHintCircleZ,
          Ds = "hunting" === ss.santaHintState && (Ts || ws) ? this.view.pulse + 1 : this.view.pulse;
        Ds !== this.view.pulse && (this.targetFreshAt = performance.now()), this.oU({
          ...this.view,
          hint: ss,
          nextHintAt: fs,
          pulse: Ds
        }), this.restartCountdown()
      }
      receiveStatus(ss) {
        var Qs, fs;
        const Ts = performance.now(),
          ws = Es(this.view.endsAt, Ts + ss.santaStatusMsLeft),
          Ds = ss.santaStatusNaughtyMs > 0 ? Es(this.view.naughtyEndsAt, Ts + ss.santaStatusNaughtyMs) : 0,
          Ks = 0 !== Ds && 0 === this.view.naughtyEndsAt,
          ls = null !== (Qs = ss.santaStatusTreeLitInMs) && void 0 !== Qs ? Qs : null,
          Fs = null === ls ? 0 : Es(this.view.treeLitAt, Ts + ls);
        this.oU({
          ...this.view,
          status: ss,
          endsAt: ws,
          naughtyEndsAt: Ds,
          treeLitAt: Fs,
          shown: ss.santaStatusMsLeft > 0
        }), this.scheduleEnd(ws - Ts), Ks ? this.runRing("Naughty", ss.santaStatusNaughtyMs) : 0 === Ds && null !== (fs = this.ring) && void 0 !== fs && fs.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ss, Qs) {
        if (!this.view.shown) return !1;
        const fs = this.wrap.press(ss, Qs, this.view.naughtyEndsAt > ss);
        return fs > 0 && this.startWrapRing(Math.max(1, fs - (performance.now() - ss))), fs > 0
      }
      aimAtWrap(ss, Qs) {
        const fs = performance.now();
        return this.wrap.turnedAway(fs, ss, Qs) && this.endWrapRing(!1), this.wrap.mayTurnAway(fs)
      }
      receiveWrap(ss, Qs) {
        const fs = this.wrap.GH(performance.now(), ss, Qs);
        "start" === (null === fs || void 0 === fs ? void 0 : fs.kind) ? this.startWrapRing(fs.ms): "end" === (null === fs || void 0 === fs ? void 0 : fs.kind) && (fs.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(fs.done))
      }
      snowBlink() {
        var ss, Qs, fs;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
        this.flashAnimation = null !== (Qs = null === (fs = this.flash) || void 0 === fs ? void 0 : fs.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Qs ? Qs : null
      }
      frame(ss, Qs) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: fs,
          hint: Ts
        } = this.view;
        if (!this.view.shown || !fs || !Qs || !this.arrow || !this.map) return;
        const [ws, Ds] = ns(fs, Qs[0], Qs[2]), Ks = Math.min(100, Math.max(0, ws)), ls = Math.min(100, Math.max(0, Ds)), Fs = Math.min(95, Math.max(5, Ks)), vs = Math.min(95, Math.max(5, ls)), Us = Math.round(180 * function(ss) {
          return ss - Ms.f
        }(ss) / Math.PI), Hs = `${Fs.toFixed(1)}% ${vs.toFixed(1)}% ${Us}`;
        Hs !== this.drawnArrow && (this.drawnArrow = Hs, this.arrow.style.left = `${Fs.toFixed(1)}%`, this.arrow.style.top = `${vs.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Us}deg)`), this.district.update(fs, Ks, ls, Ns(fs, Qs[0], Qs[2]), this.map);
        const as = "hunting" === (null === Ts || void 0 === Ts ? void 0 : Ts.santaHintState) ? Ts : null,
          Bs = null !== as && function(ss, Qs) {
            let [fs, , Ts] = Qs;
            const {
              santaHintCircleX: ws,
              santaHintCircleZ: Ds,
              santaHintCircleR: Ks
            } = ss;
            return null !== ws && null !== Ds && Ks > 0 && Math.hypot(fs - ws, Ts - Ds) <= Ks
          }(as, Qs);
        Bs !== this.drawnInCircle && (this.drawnInCircle = Bs, this.map.toggleAttribute("data-in-circle", Bs))
      }
      dispose() {
        var ss;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(xs), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(ps, qs), this.view = is
      }
      oU(ss) {
        this.view = ss, document.body.classList.toggle(ps, ss.shown), document.body.classList.toggle(qs, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(xs)), As.k.oU(Is, ss, !0)
      }
      scheduleEnd(ss) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.oU({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(xs)
          }), 13e3)
        }), ss)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ss;
        return "hunting" === (null === (ss = this.view.hint) || void 0 === ss ? void 0 : ss.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ss = this.hintMsLeft();
        this.countdown.run(ss), this.targetGlow.run(ss, this.targetFadeMs()), this.circleFade.run(ss, this.targetFadeMs())
      }
      runRing(ss, Qs) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ss);
        const [fs, Ts] = "Wrapping" === ss ? [es, 0] : [0, es], ws = [{
          strokeDashoffset: fs
        }, {
          strokeDashoffset: Ts
        }], Ds = this.ringFill.animate(ws, {
          duration: Qs,
          fill: "forwards"
        });
        this.ringAnimation = Ds, "Naughty" === ss && (Ds.onfinish = () => {
          this.ringAnimation === Ds && this.stopRing()
        })
      }
      startWrapRing(ss) {
        this.runRing("Wrapping", ss), this.onWrapStart()
      }
      endWrapRing(ss) {
        const Qs = this.ring;
        if (null === Qs || void 0 === Qs || !Qs.classList.contains("Wrapping")) return;
        var fs, Ts;
        ss ? null === (fs = this.ringAnimation) || void 0 === fs || fs.finish() : null === (Ts = this.ringAnimation) || void 0 === Ts || Ts.pause();
        Qs.classList.toggle("Cancelled", !ss);
        const ws = Qs.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ss ? 1.6 : .8
        }], {
          duration: ss ? 350 : 300,
          easing: ss ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = ws, ws.onfinish = () => {
          this.ringEndAnimation === ws && this.stopRing()
        }
      }
      stopRing() {
        var ss, Qs, fs;
        null === (ss = this.ringAnimation) || void 0 === ss || ss.cancel(), null === (Qs = this.ringEndAnimation) || void 0 === Qs || Qs.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (fs = this.ring) || void 0 === fs || fs.classList.remove(...ms)
      }
    }

    function Es(ss, Qs) {
      return 0 === ss || Qs - ss > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Qs : Math.min(ss, Qs)
    }
    var zs = fs(1357);
    const Ys = "secretSantaControlsShown",
      gs = (0, Ds.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const {
          isTouchScreen: fs
        } = (0, vs.o)(["isTouchScreen"]), Ts = (0, Us.r)(), {
          t: ws
        } = (0, as.D)(), Ks = (0, Os.i)(Is, Qs.getView()).shown, ls = (0, Bs.l)(), [As] = (0, Ds.useState)((() => {
          var ss;
          return null !== (ss = Hs.k.getItem(Ys)) && void 0 !== ss ? ss : 0
        })), [Ms, ys] = (0, Ds.useState)(As >= 2), [es, ns] = (0, Ds.useState)(!1), Ns = (0, Ds.useRef)(!1), cs = !Ms && es && Ks && (!fs || Ts);
        return (0, Ds.useEffect)((() => {
          if (!Ks || es || Ms) return;
          const ss = setTimeout((() => {
            ns(!0)
          }), 16500);
          return () => {
            clearTimeout(ss)
          }
        }), [Ks, es, Ms]), (0, Ds.useEffect)((() => {
          !cs || ls || Ns.current || (Ns.current = !0, Hs.k.setItem(Ys, As + 1))
        }), [cs, ls, As]), (0, Bs.p)(cs ? "secretSanta" : null, ls, (() => {
          ys(!0)
        })), cs ? (0, zs.jsxs)("div", {
          className: Fs()("ControlsTutorialDiv", {
            Covered: ls
          }),
          children: [(0, zs.jsx)(Bs.j, {}), (0, zs.jsx)(Bs.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, zs.jsx)(Bs.d, {
            header: ws("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Ts && (0, zs.jsx)(Bs.d, {
            header: ws("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var bs = fs(38680),
      Ws = fs(4898),
      Xs = fs(35856),
      Rs = fs(1176),
      Ps = fs(1500),
      os = fs(38694);
    const Ss = (0, Ds.memo)((function(ss) {
      let {
        controller: Qs,
        naughtyEndsAt: fs
      } = ss;
      return (0, zs.jsxs)("div", {
        ref: Qs.bindRing,
        className: "SecretSantaRing",
        children: [(0, zs.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, zs.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, zs.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: es,
              strokeDashoffset: es
            }
          })]
        }), fs > 0 && (0, zs.jsx)(sQ, {
          endsAt: fs
        })]
      })
    }));

    function sQ(ss) {
      let {
        endsAt: Qs
      } = ss;
      const {
        t: fs
      } = (0, as.D)(), Ts = (0, os.i)(Qs);
      return Ts <= 0 ? null : (0, zs.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, zs.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, zs.jsx)(Ps.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", fs("secretSantaHud:naughty")]
        }), (0, zs.jsx)("span", {
          children: fs("secretSantaHud:naughtyWait", {
            seconds: Ts
          })
        })]
      })
    }
    const QQ = "user-magnifying-glass",
      fQ = "tree-christmas",
      TQ = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function wQ(ss) {
      return ss && TQ[ss] || "snowflake"
    }
    const DQ = "SecretSantaDistrictBanner",
      KQ = {
        animationDuration: "2200ms"
      },
      lQ = (0, Ds.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const {
          t: fs
        } = (0, as.D)(), Ts = (0, Os.i)(cs, Qs.district.getBanner());
        return Ts ? (0, zs.jsxs)("div", {
          className: Fs()(DQ, `District-${Ts.key}`),
          style: KQ,
          children: [(0, zs.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, zs.jsx)(Ps.e, {
              name: wQ(Ts.key)
            })
          }), fs(`secretSantaHud:district_${Ts.key}`)]
        }, Ts.seq) : null
      }));
    var FQ = fs(2192),
      vQ = fs(1335);
    const UQ = "\x01",
      HQ = "\x02";

    function aQ(ss) {
      let {
        scarf: Qs,
        className: fs
      } = ss;
      const {
        t: Ts
      } = (0, as.D)();
      return (0, zs.jsxs)("span", {
        className: Fs()("SecretSantaScarf", `Scarf-${Qs}`, fs),
        children: [(0, zs.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Ts(`secretSantaHud:scarfName_${Qs}`)]
      })
    }
    const BQ = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function OQ(ss) {
      let {
        hat: Qs,
        className: fs
      } = ss;
      const {
        t: Ts
      } = (0, as.D)();
      return (0, zs.jsxs)("span", {
        className: Fs()("SecretSantaHat", `Hat-${Qs}`, fs),
        children: [(0, zs.jsx)(Ps.e, {
          name: BQ[Qs]
        }), " ", Ts(`secretSantaHud:hatName_${Qs}`)]
      })
    }

    function AQ(ss) {
      let {
        scarf: Qs,
        hat: fs
      } = ss;
      const {
        t: Ts
      } = (0, as.D)();
      return (0, zs.jsx)(zs.Fragment, {
        children: MQ(Ts("secretSantaHud:lookName", {
          scarf: UQ,
          hat: HQ
        }), (0, zs.jsx)(aQ, {
          scarf: Qs
        }), (0, zs.jsx)(OQ, {
          hat: fs
        }))
      })
    }

    function MQ(ss) {
      for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
      const ws = [];
      return ss.split(UQ).forEach(((ss, Qs) => {
        Qs > 0 && ws.push(fs[0]), ss.split(HQ).forEach(((ss, Qs) => {
          Qs > 0 && ws.push(fs[1]), ws.push(ss)
        }))
      })), ws.map(((ss, Qs) => (0, zs.jsx)(Ds.Fragment, {
        children: ss
      }, Qs)))
    }
    const yQ = {
        circle: {
          icon: QQ,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: fQ,
          text: "secretSantaHud:targetLit"
        }
      },
      eQ = (0, Ds.memo)((function(ss) {
        var Qs, fs, Ts;
        let {
          controller: ws,
          market: Ks,
          hint: ls,
          nextHintAt: vs,
          pulse: Us
        } = ss;
        const {
          t: Hs
        } = (0, as.D)(), Bs = (0, FQ.f)("hiddenPlayerNames"), Os = null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.santaHintState) && void 0 !== Qs ? Qs : "none", As = null !== (fs = null === ls || void 0 === ls ? void 0 : ls.santaHintTargetName) && void 0 !== fs ? fs : null, Ms = null !== As && (0, zs.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, vQ.g)(As, Bs)
        }), ys = "hunting" === Os && null !== ls, es = ys && !0 === ls.santaHintTreeLit, ns = function(ss, Qs) {
          const [fs, Ts] = (0, Ds.useState)(null);
          Qs && (null === fs || void 0 === fs ? void 0 : fs.contract) !== ss && Ts({
            contract: ss,
            until: performance.now() + 8e3
          });
          const ws = (null === fs || void 0 === fs ? void 0 : fs.contract) === ss ? fs.until : 0,
            Ks = (0, os.i)(ws);
          0 !== ws && 0 === Ks && Ts({
            contract: ss,
            until: 0
          });
          return Qs && Ks > 0
        }(null !== (Ts = null === ls || void 0 === ls ? void 0 : ls.santaHintContract) && void 0 !== Ts ? Ts : 0, ys && ls.santaHintCircleR > 0 && !es);
        let Ns, cs = `${Os}-${null!==As&&void 0!==As?As:""}`;
        if (ls && "none" !== Os && Ms)
          if ("lost" === Os) Ns = (0, zs.jsxs)(zs.Fragment, {
            children: [(0, zs.jsx)(Ps.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", MQ(Hs("secretSantaHud:lostLine", {
              name: UQ
            }), Ms)]
          });
          else if (null !== ls.santaHintScarf) {
          var Gs, Cs;
          cs += `-scarf-${ls.santaHintScarf}-${null!==(Gs=ls.santaHintHat)&&void 0!==Gs?Gs:""}`, Ns = MQ(Hs("secretSantaHud:lookingFor", {
            name: UQ,
            clue: HQ
          }), Ms, (0, zs.jsx)(NQ, {
            scarf: ls.santaHintScarf,
            hat: null !== (Cs = ls.santaHintHat) && void 0 !== Cs ? Cs : null
          }))
        } else {
          const ss = null === Ks || void 0 === Ks ? void 0 : Ks.santaMarketDistricts[ls.santaHintDistrict];
          cs += `-district-${null!==ss&&void 0!==ss?ss:"?"}`, Ns = MQ(Hs("secretSantaHud:findIn", {
            name: UQ,
            district: HQ
          }), Ms, (0, zs.jsxs)("span", {
            className: Fs()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ss && `District-${ss}`),
            children: [(0, zs.jsx)(Ps.e, {
              name: wQ(ss)
            }), " ", void 0 !== ss ? Hs(`secretSantaHud:district_${ss}`) : "?"]
          }))
        } else Ns = Hs("secretSantaHud:finding");
        const [ks, hs] = (0, Ds.useState)({
          key: cs,
          pulse: Us
        });
        ks.key !== cs && hs({
          key: cs,
          pulse: Us
        });
        const Zs = ks.key === cs && Us !== ks.pulse;
        return (0, zs.jsxs)("div", {
          className: Fs()("SecretSantaTarget", `State-${Os}`),
          children: [Ns, "hunting" === Os && (0, zs.jsxs)(zs.Fragment, {
            children: [(0, zs.jsx)(nQ, {
              controller: ws,
              nextHintAt: vs,
              note: es ? "lit" : ns ? "circle" : null
            }), Zs && (0, zs.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Us)]
          })]
        }, cs)
      }));

    function nQ(ss) {
      let {
        controller: Qs,
        nextHintAt: fs,
        note: Ts
      } = ss;
      const {
        t: ws
      } = (0, as.D)(), Ks = (0, os.i)(fs), [ls, Fs] = (0, Ds.useState)(null), [vs, Us] = (0, Ds.useState)(null);
      (0, Ds.useLayoutEffect)((() => {
        if (!ls) return;
        const ss = () => {
          const ss = ls.offsetWidth,
            Qs = ls.offsetHeight;
          Us((fs => fs && fs.width === ss && fs.height === Qs ? fs : {
            width: ss,
            height: Qs
          }))
        };
        ss();
        const Qs = new ResizeObserver(ss);
        return Qs.observe(ls), () => {
          Qs.disconnect()
        }
      }), [ls]);
      return (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)("div", {
          ref: Fs,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: vs && vs.width > 8 && vs.height > 8 && (0, zs.jsx)("svg", {
            viewBox: `0 0 ${vs.width} ${vs.height}`,
            children: (0, zs.jsx)("path", {
              ref: Qs.bindCountdown,
              d: `M${vs.width/2} 2H${vs.width-2}V${vs.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Ts ? (0, zs.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, zs.jsx)(Ps.e, {
            name: "arrows-rotate"
          }), " ", ws("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Ks)
          })]
        }) : (0, zs.jsx)(cQ, {
          kind: Ts
        }, Ts)]
      })
    }

    function NQ(ss) {
      let {
        scarf: Qs,
        hat: fs
      } = ss;
      return (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)(aQ, {
          scarf: Qs,
          className: "SecretSantaClueChip"
        }), null !== fs && (0, zs.jsxs)(zs.Fragment, {
          children: [(0, zs.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, zs.jsx)(OQ, {
            hat: fs,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function cQ(ss) {
      let {
        kind: Qs
      } = ss;
      const {
        t: fs
      } = (0, as.D)(), {
        icon: Ts,
        text: ws
      } = yQ[Qs];
      return (0, zs.jsxs)("div", {
        className: Fs()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Qs}`),
        children: [(0, zs.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, zs.jsx)(Ps.e, {
            name: Ts
          })
        }), " ", fs(ws)]
      })
    }
    const GQ = "SecretSantaTip",
      jQ = (0, Ds.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const {
          t: fs
        } = (0, as.D)(), Ts = (0, Os.i)(Ls, Qs.tips.getShown());
        return Ts ? (0, zs.jsxs)("div", {
          className: GQ,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, zs.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, zs.jsx)(Ps.e, {
              name: ks[Ts.tip]
            })
          }), (0, zs.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, zs.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, zs.jsx)(Ps.e, {
                name: "lightbulb"
              }), " ", fs("secretSantaHud:tipTitle")]
            }), (0, zs.jsx)("span", {
              className: "SecretSantaTipLine",
              children: fs(`secretSantaHud:tip_${Ts.tip}`)
            })]
          })]
        }, Ts.id) : null
      }));

    function CQ(ss) {
      let {
        litAt: Qs,
        hunters: fs
      } = ss;
      const {
        t: Ts
      } = (0, as.D)(), ws = (0, os.i)(Qs);
      return (0, zs.jsxs)("span", {
        className: Fs()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: ws <= 0
        }),
        children: [(0, zs.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, zs.jsx)(Ps.e, {
            name: fQ
          })
        }), " ", ws > 0 ? Ts("secretSantaHud:treeLightsOn", {
          seconds: ws
        }) : Ts(fs > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function kQ(ss) {
      let {
        on: Qs
      } = ss;
      return (0, zs.jsx)("span", {
        className: Fs()("SecretSantaTreeLightString", {
          On: Qs
        }),
        "aria-hidden": "true"
      })
    }
    const hQ = (0, Ds.memo)((function(ss) {
      var Qs, fs;
      let {
        controller: Ts,
        market: Ds,
        hint: Ks,
        pulse: ls,
        treeLightsOn: vs
      } = ss;
      const {
        t: Us
      } = (0, as.D)(), Hs = null !== (Qs = null === Ks || void 0 === Ks ? void 0 : Ks.santaHintState) && void 0 !== Qs ? Qs : "none", Bs = "hunting" === Hs && Ks ? Ks.santaHintDistrict : -1, Os = null !== (fs = null === Ds || void 0 === Ds ? void 0 : Ds.santaMarketDistricts) && void 0 !== fs ? fs : ws, As = "hunting" === Hs && Ds && Ks ? function(ss, Qs) {
        const {
          santaHintCircleX: fs,
          santaHintCircleZ: Ts,
          santaHintCircleR: ws,
          santaHintContract: Ds
        } = Qs;
        if (null === fs || null === Ts || ws <= 0) return null;
        const [Ks, ls] = ns(ss, fs, Ts), Fs = 200 * ws / ss.santaMarketSize, vs = ZQ(Ks), Us = Math.sqrt(Math.max(0, (Fs / 2) ** 2 - (vs - Ks) ** 2)), Hs = ZQ(ls - Us >= 9 ? ls - Us : ls + Us);
        return {
          left: Ks,
          top: ls,
          size: Fs,
          contract: Ds,
          badgeLeft: vs,
          badgeTop: Hs
        }
      }(Ds, Ks) : null;
      return (0, zs.jsxs)("div", {
        ref: Ts.bindMap,
        className: Fs()("SecretSantaMinimap", `State-${Hs}`, {
          WithCircle: null !== As
        }),
        children: [(0, zs.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, zs.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Os.map(((ss, Qs) => (0, zs.jsxs)("div", {
            className: Fs()("SecretSantaDistrict", `District-${ss}`, {
              Target: Qs === Bs
            }),
            "data-district": Qs,
            children: [(0, zs.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, zs.jsx)(Ps.e, {
                name: wQ(ss)
              })
            }), (0, zs.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Us(`secretSantaHud:district_${ss}`)
            }), "greatTree" === ss && (0, zs.jsx)(kQ, {
              on: vs
            })]
          }, ss)))
        }), Bs >= 0 && (0, zs.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: Bs % 3 * (100 / 3) + "%",
            top: Math.floor(Bs / 3) * (100 / 3) + "%"
          },
          children: [(0, zs.jsx)("div", {
            ref: Ts.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, zs.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, ls)]
        }), As && (0, zs.jsxs)("div", {
          ref: Ts.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, zs.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${As.left}%`,
              top: `${As.top}%`,
              width: `${As.size}%`,
              height: `${As.size}%`
            }
          }, As.contract), (0, zs.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${As.badgeLeft}%`,
              top: `${As.badgeTop}%`
            },
            children: (0, zs.jsx)(Ps.e, {
              name: QQ
            })
          }, `badge-${As.contract}`)]
        }), (0, zs.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, zs.jsx)("div", {
            ref: Ts.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, zs.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, zs.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, zs.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, zs.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Hs && (0, zs.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, zs.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, zs.jsx)(Ps.e, {
              name: "snowflake"
            })
          }), (0, zs.jsx)("span", {
            className: "SmallTextBold",
            children: Us("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function ZQ(ss) {
      return Math.min(91, Math.max(9, ss))
    }

    function LQ(ss) {
      let {
        bells: Qs
      } = ss;
      return (0, zs.jsx)("div", {
        className: Fs()("SecretSantaFrost", `Bells-${Qs}`),
        "aria-hidden": "true",
        children: (0, zs.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function dQ(ss) {
      let {
        bells: Qs
      } = ss;
      const {
        t: fs
      } = (0, as.D)();
      return (0, zs.jsxs)("span", {
        className: Fs()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Qs}`),
        children: [(0, zs.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, zs.jsx)(Ps.e, {
            name: "bell"
          })
        }), " ", fs(2 === Qs ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function tQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Os.i)(Is, Qs.getView());
      return (0, zs.jsxs)(zs.Fragment, {
        children: [fs.shown && (0, zs.jsx)(LQ, {
          bells: fs.bells
        }), (0, zs.jsx)("div", {
          ref: Qs.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, zs.jsx)(Ss, {
          controller: Qs,
          naughtyEndsAt: fs.naughtyEndsAt
        }), fs.shown && (0, zs.jsxs)(zs.Fragment, {
          children: [(0, zs.jsx)(xQ, {
            controller: Qs,
            status: fs.status,
            endsAt: fs.endsAt,
            bells: fs.bells,
            treeLitAt: fs.treeLitAt
          }), (0, zs.jsx)(JQ, {
            controller: Qs,
            market: fs.market,
            hint: fs.hint,
            pulse: fs.pulse,
            treeLightsOn: 0 !== fs.treeLitAt
          }), (0, zs.jsx)(bs.f, {
            children: (0, zs.jsx)(eQ, {
              controller: Qs,
              market: fs.market,
              hint: fs.hint,
              nextHintAt: fs.nextHintAt,
              pulse: fs.pulse
            })
          })]
        })]
      })
    }

    function JQ(ss) {
      let {
        controller: Qs,
        market: fs,
        hint: Ts,
        pulse: ws,
        treeLightsOn: Ks
      } = ss;
      const [ls, Fs] = (0, Ds.useState)(null);
      return (0, Ws.k)(ls, rQ), (0, zs.jsx)("div", {
        ref: Fs,
        className: "SecretSantaMapPanel",
        children: (0, zs.jsx)(hQ, {
          controller: Qs,
          market: fs,
          hint: Ts,
          pulse: ws,
          treeLightsOn: Ks
        })
      })
    }

    function rQ(ss) {
      const Qs = () => {
        const Qs = ss.getBoundingClientRect();
        let fs = 0;
        for (const ss of pQ()) ss.left < Qs.right && ss.right > Qs.left && (fs = Math.max(fs, ss.bottom));
        const Ts = (0, Ws.g)(Qs.left, Qs.right, fs);
        uQ(ss, "--ss-map-top", fs + 6), uQ(ss, "--ss-map-bottom", null === Ts ? null : (0, Ws.e)(ss) - Ts + 6)
      };
      Qs();
      const fs = IQ(Qs);
      return {
        layout: Qs,
        clear: () => {
          fs(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function uQ(ss, Qs, fs) {
      const Ts = null === fs ? "" : `${Math.ceil(fs)}px`;
      ss.style.getPropertyValue(Qs) !== Ts && ss.style.setProperty(Qs, Ts)
    }

    function IQ(ss) {
      const Qs = document.querySelector(`.${Xs.i}`),
        fs = new ResizeObserver(ss);
      for (const Ds of [document.querySelector(`.${Xs.e}`), Qs]) Ds && fs.observe(Ds);
      const Ts = new MutationObserver(ss),
        ws = null === Qs || void 0 === Qs ? void 0 : Qs.querySelector(".TopRightElementsRight");
      return ws && Ts.observe(ws, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        fs.disconnect(), Ts.disconnect()
      }
    }

    function pQ() {
      const ss = `.${Xs.i}`,
        Qs = document.querySelectorAll(`.${Xs.e}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
      return Array.from(Qs, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
    }
    const xQ = (0, Ds.memo)((function(ss) {
      let {
        controller: Qs,
        status: fs,
        endsAt: Ts,
        bells: ws,
        treeLitAt: Ks
      } = ss;
      const {
        t: ls
      } = (0, as.D)(), [Fs, vs] = (0, Ds.useState)(null);
      return function(ss) {
        (0, Ds.useLayoutEffect)((() => {
          if (!ss) return;
          const Qs = document.documentElement;
          let fs = 0,
            Ts = window.innerWidth;
          const ws = () => {
              ss.style.removeProperty("top");
              const Ts = pQ(),
                ws = Array.from(ss.children).filter((ss => ss instanceof HTMLElement && !ss.classList.contains(DQ) && !ss.classList.contains(GQ))),
                Ds = ss.getBoundingClientRect(),
                Ks = ws.map((ss => {
                  const Qs = Ds.left + ss.offsetLeft,
                    fs = Ds.top + ss.offsetTop;
                  return {
                    left: Qs,
                    right: Qs + ss.offsetWidth,
                    top: fs,
                    bottom: fs + ss.offsetHeight
                  }
                }));
              let ls = 0;
              for (let ss = 0; ss < Ts.length; ss++) {
                let ss = ls;
                for (const Qs of Ks)
                  for (const fs of Ts) {
                    Qs.left < fs.right + Xs.d && Qs.right > fs.left - Xs.d && Qs.top + ls < fs.bottom + 4 && Qs.bottom + ls > fs.top && (ss = Math.max(ss, Math.ceil(fs.bottom + 4 - Qs.top)))
                  }
                if (ss === ls) break;
                ls = ss
              }
              ls > 0 && (ss.style.top = `${ss.getBoundingClientRect().top+ls}px`);
              const Fs = Math.max(0, ...Ks.map((ss => ss.bottom - Ds.top)));
              (0, Rs.f)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (fs = Math.max(fs, Math.ceil(ss.getBoundingClientRect().top + Fs)), Qs.style.setProperty("--ss-top-bar-bottom", `${fs}px`))
            },
            Ds = () => {
              window.innerWidth !== Ts && (Ts = window.innerWidth, fs = 0), ws()
            };
          ws();
          const Ks = new ResizeObserver(ws);
          Ks.observe(ss);
          const ls = IQ(ws),
            Fs = new MutationObserver((ss => {
              ss.some((ss => {
                const Qs = ss.target instanceof Element ? ss.target : ss.target.parentElement;
                return !(null !== Qs && void 0 !== Qs && Qs.closest(".SecretSantaClock"))
              })) && ws()
            }));
          Fs.observe(ss, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const vs = new MutationObserver((ss => {
              ss.some((ss => ss.target instanceof Element && ss.target.classList.contains("Chat"))) && ws()
            })),
            Us = document.querySelector(".TopLeftElements");
          return Us && vs.observe(Us, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Ds), () => {
            Ks.disconnect(), ls(), Fs.disconnect(), vs.disconnect(), window.removeEventListener("resize", Ds), Qs.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ss])
      }(Fs), (0, zs.jsxs)("div", {
        ref: vs,
        className: "SecretSantaTop",
        children: [(0, zs.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, zs.jsx)(qQ, {
            endsAt: Ts
          }), fs && (0, zs.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, zs.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, zs.jsx)(Ps.e, {
                name: "star"
              }), " ", fs.santaStatusPoints]
            }, fs.santaStatusPoints), (0, zs.jsx)("span", {
              className: "SecretSantaRank",
              children: ls("secretSantaHud:rank", {
                rank: fs.santaStatusRank,
                players: fs.santaStatusPlayers
              })
            })]
          })]
        }), fs && (0, zs.jsx)(mQ, {
          status: fs,
          bells: ws,
          treeLitAt: Ks
        }), (0, zs.jsx)(lQ, {
          controller: Qs
        }), (0, zs.jsx)(jQ, {
          controller: Qs
        })]
      })
    }));

    function qQ(ss) {
      let {
        endsAt: Qs
      } = ss;
      const fs = (0, os.i)(Qs);
      return 0 === Qs ? (0, zs.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, zs.jsxs)("span", {
        className: Fs()("SecretSantaClock", {
          Urgent: fs <= 30
        }),
        children: [(0, zs.jsx)(Ps.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, os.c)(fs)]
      })
    }
    const mQ = (0, Ds.memo)((function(ss) {
      let {
        status: Qs,
        bells: fs,
        treeLitAt: Ts
      } = ss;
      const {
        t: ws
      } = (0, as.D)(), Ds = Math.min(2, Math.max(0, Qs.santaStatusHunters)), Ks = Qs.santaStatusScarf, ls = (0, zs.jsx)(AQ, {
        scarf: Ks,
        hat: Qs.santaStatusHat
      });
      let Fs = (0, zs.jsx)("span", {
        children: MQ(ws("secretSantaHud:youWearLook", {
          look: UQ
        }), ls)
      });
      if (Qs.santaStatusKnown) {
        const ss = Qs.santaStatusHatKnown ? MQ(ws("secretSantaHud:spottedLook", {
          look: UQ
        }), ls) : MQ(ws("secretSantaHud:spottedScarf", {
          scarf: UQ
        }), (0, zs.jsx)(aQ, {
          scarf: Ks
        }));
        Fs = (0, zs.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, zs.jsx)(Ps.e, {
            name: "eye"
          }), " ", ss]
        })
      }
      let vs = null;
      return 0 !== Ts ? vs = (0, zs.jsx)(CQ, {
        litAt: Ts,
        hunters: Ds
      }) : 0 !== fs ? vs = (0, zs.jsx)(dQ, {
        bells: fs
      }) : Ds > 0 && (vs = (0, zs.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, zs.jsx)(Ps.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", ws(1 === Ds ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, zs.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [vs, Fs]
      }, Ds)
    }));
    var iQ = fs(3052);
    const VQ = [226, 36, 52],
      EQ = [246, 250, 255],
      zQ = [168, 214, 255],
      YQ = [24, 24, 28],
      gQ = [44, 44, 50],
      bQ = [112, 112, 122],
      WQ = [255, 112, 36];

    function XQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ss[0], ss[1], ss[2], fs],
        maxColor: [Qs[0], Qs[1], Qs[2], fs]
      }, {
        timeFraction: 1,
        minColor: [ss[0], ss[1], ss[2], 0],
        maxColor: [Qs[0], Qs[1], Qs[2], 0]
      }]
    }

    function RQ(ss, Qs, fs) {
      let [Ts, ws, Ds] = ss;
      return {
        pos1: [Ts - Qs, ws, Ds - Qs],
        pos2: [Ts + Qs, ws + fs, Ds + Qs]
      }
    }

    function PQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const fs = .45 * Qs;
      return [{
        texture: "square_particle",
        ...RQ(ss, fs, 1.4 * Qs),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Qs,
        maxSize: .34 * Qs,
        manualEmitCount: Math.round(26 * Qs),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: XQ(gQ, bQ, .95),
        hideDist: 48,
        blendMode: iQ.g.Standard
      }, {
        texture: "square_particle",
        ...RQ(ss, .6 * fs, 1.2 * Qs),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Qs),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [YQ[0], YQ[1], YQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [YQ[0], YQ[1], YQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: iQ.g.Standard
      }, {
        texture: "glint",
        ...RQ(ss, .7 * fs, 1.2 * Qs),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Qs),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: XQ(WQ, VQ),
        hideDist: 48,
        blendMode: iQ.g.Add
      }]
    }

    function oQ(ss, Qs) {
      return {
        texture: "glint",
        ...RQ(ss, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Qs,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: XQ(EQ, zQ),
        hideDist: 16,
        blendMode: iQ.g.Add
      }
    }
    var SQ = fs(101);
    const sf = "harp_pling",
      Qf = "cloth1",
      ff = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Tf = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      wf = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Df = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Kf = "keysJingle",
      lf = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function Ff(ss, Qs) {
      return 1 === Qs ? ss : {
        ...ss,
        manualEmitCount: Math.max(1, Math.round(ss.manualEmitCount * Qs))
      }
    }
    class vf {
      constructor(ss, Qs) {
        this.api = ss, this.localPlayerId = Qs, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, SQ.isMobile)() ? .6 : 1, ss.preloadSounds([sf, Kf, Qf])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(ss) {
        const Qs = this.hint;
        this.hint = ss, "none" !== ss.santaHintState && (Qs && Qs.santaHintContract === ss.santaHintContract ? null === Qs.santaHintScarf && null !== ss.santaHintScarf ? this.play(Tf) : null === Qs.santaHintHat && null !== ss.santaHintHat && this.play(wf) : this.play(ff))
      }
      receiveStatus(ss) {
        (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(Df), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Qf, .5, 1.2)
      }
      setBells(ss) {
        const Qs = lf[ss];
        this.layers.forEach(((ss, fs) => {
          var Ts;
          const [ws, Ds] = null !== (Ts = Qs[fs]) && void 0 !== Ts ? Ts : [0, ss.rate];
          var Ks;
          (0 === ws && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = ws, ws > 0 && Ds !== ss.rate) && (ss.rate = Ds, null === (Ks = ss.sound) || void 0 === Ks || Ks.rate(Ds))
        }))
      }
      receiveFx(ss) {
        let {
          santaFxKind: Qs,
          santaFxAt: fs
        } = ss;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Qs) fs && this.burst(PQ(fs));
          else if ("toTunnel" === Qs) this.later(300, (() => {
          const [ss, Qs, fs] = this.ahead();
          this.burst([oQ([ss, Qs - 1, fs], 36)])
        }));
        else {
          const [ss, Qs, fs] = this.ahead();
          this.burst(PQ([ss, Qs - .6, fs], .8))
        }
      }
      frame(ss) {
        const {
          cameraPosition: Qs,
          cameraDirection: fs
        } = ss;
        this.camera[0] = Qs[0], this.camera[1] = Qs[1], this.camera[2] = Qs[2], this.look[0] = fs[0], this.look[1] = fs[1], this.look[2] = fs[2];
        const Ts = performance.now(),
          ws = Math.min(.1, (Ts - (this.lastFrameAt || Ts)) / 1e3);
        this.lastFrameAt = Ts;
        for (const Ks of this.layers) {
          if (0 === Ks.volume && 0 === Ks.target && !Ks.sound) continue;
          Ks.target > 0 && !Ks.sound && (Ks.sound = this.api.playSound(this.localPlayerId, Kf, 0, Ks.rate, void 0, !0));
          const ss = (Ks.target > Ks.volume ? 3 : 1.2) * ws;
          var Ds;
          if (Ks.volume = Ks.target > Ks.volume ? Math.min(Ks.target, Ks.volume + ss) : Math.max(Ks.target, Ks.volume - ss), Ks.volume <= 0 && 0 === Ks.target) this.silence(Ks);
          else null === (Ds = Ks.sound) || void 0 === Ds || Ds.setRelativeVolume(Ks.volume)
        }
      }
      dispose() {
        for (const ss of this.timers) window.clearTimeout(ss);
        this.timers.clear();
        for (const ss of this.layers) ss.target = 0, this.silence(ss)
      }
      silence(ss) {
        var Qs;
        null === (Qs = ss.sound) || void 0 === Qs || Qs.stop(), ss.sound = null, ss.volume = 0
      }
      stopLater(ss) {
        const Qs = ss.sound,
          fs = window.setTimeout((() => {
            this.timers.delete(fs), ss.sound === Qs && 0 === ss.target && this.silence(ss)
          }), ss.volume / 1.2 * 1e3 + 150);
        this.timers.add(fs)
      }
      ahead() {
        const [ss, Qs, fs] = this.camera, [Ts, ws, Ds] = this.look;
        return [ss + 1.8 * Ts, Qs + 1.8 * ws - .35, fs + 1.8 * Ds]
      }
      later(ss, Qs) {
        const fs = window.setTimeout((() => {
          this.timers.delete(fs), Qs()
        }), ss);
        this.timers.add(fs)
      }
      play(ss) {
        for (const [Qs, fs, Ts] of ss) 0 === Qs ? this.api.playSound(this.localPlayerId, sf, fs, Ts) : this.later(Qs, (() => {
          this.api.playSound(this.localPlayerId, sf, fs, Ts)
        }))
      }
      burst(ss) {
        for (const Qs of ss) this.api.playParticleEffect(Ff(Qs, this.particleShare))
      }
    }
    class Uf {
      constructor(ss) {
        this.api = ss, this.wait = null
      }
      GH(ss) {
        const Qs = performance.now();
        this.wait = {
          min: ss.santaFlyoverMin,
          max: ss.santaFlyoverMax,
          start: ss.santaFlyoverStart,
          until: Qs + ss.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Qs
        }
      }
      frame(ss) {
        const Qs = this.wait;
        if (!Qs) return;
        const fs = performance.now(),
          Ts = fs - Qs.lastFrameAt;
        Qs.lastFrameAt = fs, fs > Qs.until ? this.wait = null : null !== Qs.loadedAt ? (Qs.settledFrames = Ts <= 60 ? Qs.settledFrames + 1 : 0, Qs.settledFrames >= 6 && fs - Qs.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : ss && this.isLoaded(Qs, ss) && (Qs.loadedAt = fs)
      }
      isLoaded(ss, Qs) {
        let {
          min: fs,
          max: ws,
          start: Ds
        } = ss;
        if (Qs[0] < fs[0] || Qs[0] > ws[0] || Qs[2] < fs[2] || Qs[2] > ws[2]) return !1;
        const Ks = Ts.i.BH,
          ls = ss => ss.map((ss => Math.floor(ss / Ks))),
          Fs = [ls(Qs), ls(Ds)],
          [vs, Us] = [ls(fs), ls(ws)];
        for (let Ts = vs[0]; Ts <= Us[0]; Ts++)
          for (let ss = vs[1]; ss <= Us[1]; ss++)
            for (let Qs = vs[2]; Qs <= Us[2]; Qs++) {
              if (Fs.some((fs => {
                  let [ws, Ds, Ks] = fs;
                  return (Ts - ws) ** 2 + (ss - Ds) ** 2 + (Qs - Ks) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Ts * Ks, ss * Ks, Qs * Ks)) return !1
            }
        return !0
      }
    }
    var Hf = fs(40955),
      af = fs(1380),
      Bf = fs(40593);
    class Of {
      constructor(ss) {
        this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.KH()
        }), 5e3), this.pacer = new Bf.b({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.KH()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.KH())
        })), this.KH()
      }
      resend() {
        this.sent = null, this.KH()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      KH() {
        var ss, Qs, fs;
        const Ts = (0, af.V)().gameRender(),
          ws = null !== (ss = null === (Qs = null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.backing) && void 0 !== fs ? fs : null === Ts || void 0 === Ts ? void 0 : Ts.canvas) || void 0 === Qs ? void 0 : Qs.width) && void 0 !== ss ? ss : 0;
        if (ws <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ds = window.innerWidth / window.innerHeight,
          Ks = (0, Hf.b)(ws),
          ls = this.sent;
        ls && Math.abs(Ds / ls.aspect - 1) < .02 && Math.abs(Ks / ls.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: Ds,
          tagScale: Ks
        }, this.api.sendCommand(`santaView ${Math.round(1e3*Ds)} ${Math.round(1e3*Ks)}`)) : this.heldBack = !0)
      }
    }
    var Af = fs(41224);
    const Mf = [20, 9, 20],
      yf = [8, 12],
      ef = .3,
      nf = [.05, .13],
      Nf = {
        kind: "smokePuff"
      },
      Gf = [245, 250, 255],
      jf = {
        gH: 900,
        perS: 80
      },
      Cf = {
        gH: 360,
        perS: 34
      };
    class kf {
      constructor(ss) {
        this.api = ss, this.tier = (0, SQ.isMobile)() ? Cf : jf, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(ss) {
        const Qs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(Qs - this.lastMs, 250) / 1e3;
        if (this.lastMs = Qs, !this.api.particlesEnabled()) return void this.dispose();
        const Ts = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > 20;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Ts && this.dispose(), (Ts || Qs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qs + 250, this.roofed = this.hasRoof(ss)), this.roofed) return void(this.budget = 0);
        const ws = this.at;
        let Ds;
        ws[0] = ss[0], ws[1] = ss[1] + 7, ws[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * fs, this.tier.perS / 4), Ds = Math.floor(this.budget), this.budget -= Ds) : (this.system = this.api.createParticles(this.opts(), {
          pos: ws,
          half: Mf
        }), Ds = Math.floor(this.tier.gH / 2)), Ds > 0 && (this.system.moveTo(ws, Mf), this.system.emit(Ds))
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [Qs, fs, Ts] = ss;
        const ws = Math.floor(Qs),
          Ds = Math.floor(Ts);
        let Ks = 0;
        for (let ls = Math.floor(fs) + 1; ls <= Math.floor(fs) + 16; ls++)
          if (Ks = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ws, ls, Ds)) ? Ks + 1 : 0, Ks >= 4) return !0;
        return !1
      }
      opts() {
        const [ss, Qs, fs] = Gf;
        return {
          texture: Nf,
          gH: this.tier.gH,
          minLifeTime: yf[0] / Af.c,
          maxLifeTime: yf[1] / Af.c,
          minEmitPower: 1.1 * Af.c * .8,
          maxEmitPower: 1.1 * Af.c * 1.2,
          minSize: nf[0],
          maxSize: nf[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ef, -1, ef],
          colorGradients: [{
            timeFraction: 0,
            minColor: [ss, Qs, fs, 0]
          }, {
            timeFraction: .12,
            minColor: [ss, Qs, fs, .9]
          }, {
            timeFraction: .85,
            minColor: [ss, Qs, fs, .9]
          }, {
            timeFraction: 1,
            minColor: [ss, Qs, fs, 0]
          }],
          blendMode: iQ.g.Standard
        }
      }
    }
    var hf = fs(38664);
    const Zf = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch"
      }],
      Lf = (0, Ds.memo)((function() {
        const {
          t: ss
        } = (0, as.D)();
        return (0, zs.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Zf.map((Qs => {
            let {
              icon: fs,
              title: Ts,
              line: ws
            } = Qs;
            return (0, zs.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, zs.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, zs.jsx)(Ps.e, {
                  name: fs
                })
              }), (0, zs.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, zs.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ss(Ts)
                }), (0, zs.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ss(ws)
                })]
              })]
            }, Ts)
          })), (0, zs.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, zs.jsx)(Ps.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, zs.jsx)("span", {
              children: ss("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      df = "secretSantaIntroShown";
    class tf {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ss => {
          this.element = ss, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ss) {
        this.armedUntil = performance.now() + ss + 3e3
      }
      close() {
        const ss = performance.now();
        this.closable(ss) && this.fadeOut(ss, 1)
      }
      frame(ss) {
        const Qs = performance.now(),
          fs = this.snowAlpha(Qs);
        if ("off" === this.stage) {
          if (!(fs >= 1 && (!ss || Qs < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Qs)
        }
        const Ts = Math.min(1, (Qs - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (fs >= 1) return void this.draw(Ts);
          if (!(Qs < this.armedUntil)) return fs > 0 ? void this.draw(Ts * fs) : (this.setStage("off", Qs), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Qs, Ts)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Qs)), this.snowCleared ||= fs <= 0, !(Qs >= this.introUntil || this.snowCleared && fs > 0)) return void this.draw(Ts);
          this.fadeOut(Qs, this.drawn)
        }
        const ws = this.outFrom * (1 - (Qs - this.stageAt) / 200);
        ws <= 0 && this.setStage("off", Qs), this.draw(Math.max(0, ws))
      }
      closable(ss) {
        return "intro" === this.stage && ss - this.stageAt >= 1e3
      }
      setStage(ss, Qs) {
        this.stage = ss, this.stageAt = Qs, this.drawClosable(!1)
      }
      startIntro(ss, Qs) {
        const fs = this.introCount();
        Hs.k.setItem(df, fs + 1), this.introUntil = ss + (fs < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * Qs
      }
      fadeOut(ss, Qs) {
        this.outFrom = Math.max(0, Qs), this.setStage("out", ss)
      }
      introCount() {
        var ss;
        return null !== (ss = Hs.k.getItem(df)) && void 0 !== ss ? ss : 0
      }
      snowAlpha(ss) {
        var Qs, fs, Ts, ws;
        (null === (Qs = this.fade) || void 0 === Qs || !Qs.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${hf.e}]`));
        const Ds = null === (fs = this.fade) || void 0 === fs ? void 0 : fs.style;
        if (!Ds || "none" === Ds.display) return 0;
        const Ks = null !== (Ts = null === (ws = Ds.backgroundColor.match(/\d+/g)) || void 0 === ws ? void 0 : ws.slice(0, 3).map(Number)) && void 0 !== Ts ? Ts : [];
        return 3 === Ks.length && Ks.every((ss => ss >= 200)) && Number(Ds.opacity) || 0
      }
      draw(ss) {
        const Qs = Math.round(100 * ss) / 100;
        this.element && Qs !== this.drawn && (this.drawn = Qs, this.element.style.opacity = String(Qs), this.element.style.display = Qs > 0 ? "flex" : "none")
      }
      drawClosable(ss) {
        this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
      }
    }
    const Jf = (0, Ds.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const {
          t: fs
        } = (0, as.D)(), {
          isTouchScreen: Ts
        } = (0, vs.o)(["isTouchScreen"]), ws = (0, Us.r)();
        return (0, Ds.useEffect)((() => {
          const ss = () => {
            Qs.close()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [Qs]), (0, zs.jsx)("div", {
          ref: Qs.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, zs.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, zs.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, zs.jsx)(Ps.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), fs("secretSantaHud:titleName")]
            }), (0, zs.jsx)(Lf, {}), !ws && (0, zs.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, zs.jsx)(Ps.e, {
                name: Ts ? "hand-back-point-up" : "computer-mouse"
              }), fs(Ts ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      rf = "SecretSantaMode",
      uf = Ts.i.Dy * Ts.i.playerEyeToHeightRatio;

    function If(ss) {
      document.body.classList.toggle("SecretSantaPodium", ss)
    }
    const pf = function(ss, Qs, fs, Ts) {
      let {
        localPlayerId: ws
      } = Ts;
      const ls = new Vs((() => {
          var ss;
          null === (ss = As) || void 0 === ss || ss.wrapStarted()
        })),
        Fs = new tf,
        vs = [0, 0, 0];
      let Us = null;
      const Hs = [0, 0, 0],
        as = [0, 0, 0];
      let Bs = null,
        Os = null,
        As = null,
        Ms = null,
        ys = null,
        es = null,
        ns = null;
      const Ns = ss => {
          Bs && null !== ss && ss !== ws && !ns && (ns = {
            target: ss,
            at: performance.now(),
            first: null
          })
        },
        cs = (ss, Qs) => {
          ns = null, ls.pressGift(ss.at, Qs) && (Us = ss.target)
        },
        Gs = (ss, Qs) => {
          if (null === Us) return;
          if (!ss.readDrawnPosition(Us, Hs)) return void(Us = null);
          as[0] = Qs[0], as[1] = Qs[1] + uf, as[2] = Qs[2];
          const fs = Math.hypot(Hs[0] - Qs[0], Hs[1] - Qs[1], Hs[2] - Qs[2]);
          ls.aimAtWrap(function(ss, Qs, fs) {
            const Ts = fs[0] - ss[0],
              ws = fs[2] - ss[2],
              Ds = Math.hypot(Qs[0], Qs[2]);
            let Ks = ss[1];
            const ls = Ds > 0 ? (Ts * Qs[0] + ws * Qs[2]) / Ds : 0;
            ls > 0 && (Ks += Qs[1] / Ds * ls), Ks = Math.max(fs[1], Math.min(fs[1] + 1.8, Ks));
            const Fs = [Ts, Ks - ss[1], ws],
              vs = Math.hypot(Fs[0], Fs[1], Fs[2]),
              Us = Math.hypot(Qs[0], Qs[1], Qs[2]);
            if (0 === vs || 0 === Us) return 0;
            const Hs = (Fs[0] * Qs[0] + Fs[1] * Qs[1] + Fs[2] * Qs[2]) / (vs * Us);
            return 180 * Math.acos(Math.max(-1, Math.min(1, Hs))) / Math.PI
          }(as, ss.getActionRay().direction, Hs), fs) || (Us = null)
        },
        Cs = (ss, Qs, fs) => {
          const Ts = [0, 0, 0];
          fs && ss.readDrawnPosition(Qs.target, Ts) ? Qs.first ? cs(Qs, function(ss, Qs, fs, Ts) {
            const ws = fs[0] - ss[0],
              Ds = fs[1] - ss[1],
              Ks = fs[2] - ss[2],
              ls = Math.hypot(ws, Ds, Ks);
            return 0 === ls || Ts <= 0 ? {
              distance: ls,
              awaySpeed: 0
            } : {
              distance: ls,
              awaySpeed: (ws * (fs[0] - Qs[0]) + Ds * (fs[1] - Qs[1]) + Ks * (fs[2] - Qs[2])) / ls / Ts
            }
          }(fs, Qs.first.pos, Ts, (performance.now() - Qs.first.at) / 1e3)) : Qs.first = {
            pos: Ts,
            at: performance.now()
          } : cs(Qs, null)
        };
      return {
        onCreate: ss => {
          Bs = ss, document.body.classList.add(rf), As = new vf(ss, ws), Ms = new kf(ss), ys = new Uf(ss), es = new Of(ss), Os = (0, Ks.L)((0, Ds.createElement)(Ds.Fragment, null, (0, Ds.createElement)(tQ, {
            controller: ls
          }), (0, Ds.createElement)(gs, {
            controller: ls
          }), (0, Ds.createElement)(Jf, {
            controller: Fs
          })))
        },
        onClose: () => {
          var ss, Qs, fs, Ts;
          document.body.classList.remove(rf), If(!1), null === (ss = Os) || void 0 === ss || ss(), Os = null, ls.dispose(), null === (Qs = As) || void 0 === Qs || Qs.dispose(), As = null, null === (fs = Ms) || void 0 === fs || fs.dispose(), Ms = null, ys = null, null === (Ts = es) || void 0 === Ts || Ts.dispose(), es = null, Bs = null
        },
        onPlayerAltAction: (ss, Qs, fs, Ts, ws, Ds) => {
          Ns(Ds)
        },
        onPlayerAttackEntity: (ss, Qs) => {
          Ns(Qs)
        },
        onAfterRender: (ss, Qs) => {
          var fs, Ts, Ds, Ks;
          const Us = null !== (fs = Bs) && void 0 !== fs && fs.readDrawnPosition(ws, vs) ? vs : null;
          ns && Bs && Cs(Bs, ns, Us), Bs && Us && Gs(Bs, Us), ls.frame(Qs.cameraHeading, Us), null === (Ts = As) || void 0 === Ts || Ts.frame(Qs), null === (Ds = Ms) || void 0 === Ds || Ds.onAfterRender(Qs.cameraPosition), null === (Ks = ys) || void 0 === Ks || Ks.frame(Us), Fs.frame(ls.getView().shown)
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          var fs;
          if ("secretSantaHint" === ss) ls.receiveHint(Qs), null === (fs = As) || void 0 === fs || fs.receiveHint(Qs);
          else if ("secretSantaStatus" === ss) {
            var Ts;
            ls.receiveStatus(Qs), null === (Ts = As) || void 0 === Ts || Ts.receiveStatus(Qs)
          } else if ("secretSantaWrap" === ss) {
            ns && cs(ns, null);
            const {
              santaWrapMs: ss,
              santaWrapDone: fs
            } = Qs;
            ls.receiveWrap(ss, fs)
          } else if ("secretSantaMarket" === ss) {
            var ws;
            null === (ws = As) || void 0 === ws || ws.reset(), ls.receiveMarket(Qs)
          } else if ("secretSantaBells" === ss) {
            var Ds;
            const {
              santaBellsLevel: ss
            } = Qs;
            ls.receiveBells(ss), null === (Ds = As) || void 0 === Ds || Ds.setBells(ss)
          } else if ("secretSantaFx" === ss) {
            var Ks;
            const ss = Qs;
            "toTunnel" === ss.santaFxKind && ls.snowBlink(), null === (Ks = As) || void 0 === Ks || Ks.receiveFx(ss)
          } else if ("secretSantaTip" === ss) ls.tips.GH(Qs.santaTipMoment);
          else if ("secretSantaFlyover" === ss) {
            var vs, Us;
            if (null === (vs = ys) || void 0 === vs || vs.GH(Qs), Fs.receiveFlyover(Qs.santaFlyoverWaitMs), Fs.isFirstMatches()) null === (Us = Bs) || void 0 === Us || Us.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === ss) {
            const {
              santaPodiumShown: ss
            } = Qs;
            var Hs;
            if (If(ss), !ss) null === (Hs = es) || void 0 === Hs || Hs.resend()
          }
        }
      }
    }
  },
  40552: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => ws
    });
    var Ts = fs(351);
    const ws = (0, Ts.Qb)([0, 0, -1]),
      Ds = [{
        name: "S",
        bearing: (0, Ts.Qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Ts.Qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ws
      }, {
        name: "W",
        bearing: (0, Ts.Qb)([1, 0, 0])
      }]
  },
  40546: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ds
    });
    var Ts = fs(40552);

    function ws(ss, Qs, fs) {
      return [100 * (fs.mapMaxX - ss) / (fs.mapMaxX - fs.mapMinX), 100 * (Qs - fs.mapMinZ) / (fs.mapMaxZ - fs.mapMinZ)]
    }

    function Ds(ss, Qs, fs, Ds) {
      const [Ks, ls] = ws(ss, Qs, Ds), Fs = Ts.f - fs;
      return {
        rotation: Fs,
        transform: `rotate(${Fs}rad) translate(-${Ks}%, -${ls}%)`
      }
    }
  },
  41224: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      g: () => Ds
    });
    const Ts = 1 / .6,
      ws = {
        kind: "smokePuff"
      };
    class Ds {
      constructor(ss, Qs, fs) {
        this.style = ss, this.gH = Qs, this.half = fs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Qs, fs) {
        let Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return fs !== this.lastFrame && (this.lastFrame = fs, this.particles || (this.particles = ss.createParticles(function(ss, Qs) {
          const [
            [fs, Ds, Ks],
            [ls, Fs, vs]
          ] = ss.colours;
          return {
            texture: ss.soft ? ws : "square_particle",
            gH: Qs,
            minLifeTime: ss.life[0] / Ts,
            maxLifeTime: ss.life[1] / Ts,
            minEmitPower: ss.power[0] * Ts,
            maxEmitPower: ss.power[1] * Ts,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ts * Ts, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fs, Ds, Ks, ss.alpha],
              maxColor: [ls, Fs, vs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [fs, Ds, Ks, 0],
              maxColor: [ls, Fs, vs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.gH), {
          pos: Qs,
          half: this.half
        })), this.particles.moveTo(Qs, this.half), this.particles.emit(Ds), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  40955: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    const Ts = 1400,
      ws = .45;

    function Ds(ss) {
      return ss < Ts ? Math.pow(Ts / ss, ws) : 1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);