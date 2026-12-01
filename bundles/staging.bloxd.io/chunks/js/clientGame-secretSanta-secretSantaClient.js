export const id = 28;
export const ids = [28];
export const modules = {
  39046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      d: () => Ax,
      f: () => ix,
      h: () => ox
    });
    var rx = Ox(35970),
      Kx = Ox(3663),
      hx = Ox(3667),
      cx = Ox(10186),
      Jx = Ox(1770),
      tx = Ox(64),
      Sx = Ox(83),
      Dx = Ox(1484);

    function ox() {
      var xx;
      return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
        children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function ix(xx) {
      var Hx;
      let {
        show: Ox
      } = xx;
      (0, Jx.i)(Kx.c, (0, Kx.x)());
      const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
      return (0, tx.useEffect)((() => {
        var xx;
        Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
      }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
        showing: Ox,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sx || void 0 === Sx ? void 0 : Sx.content
      })
    }
    const Xx = new Map,
      Ix = new Set;

    function jx(xx, Hx) {
      Hx ? Xx.set(xx, Hx) : Xx.delete(xx);
      for (const Ox of Ix) Ox()
    }

    function Nx(xx) {
      let {
        placement: Hx = "bottom"
      } = xx;
      const Ox = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const xx = Ox.current;
        return jx(Hx, xx), () => {
          Xx.get(Hx) === xx && jx(Hx, null)
        }
      }), [Hx]), (0, Dx.jsx)("div", {
        ref: Ox,
        id: `clientGameHud-${Hx}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ax(xx) {
      let {
        children: Hx,
        placement: Ox = "bottom"
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => {
        var xx;
        return null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null
      }));
      return (0, tx.useEffect)((() => {
        const xx = () => {
          var xx;
          Kx(null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null)
        };
        return Ix.add(xx), xx(), () => {
          Ix.delete(xx)
        }
      }), [Ox]), rx ? (0, Sx.createPortal)(Hx, rx) : null
    }
  },
  38954: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Gx,
      g: () => Fx,
      h: () => ux,
      k: () => Wx,
      l: () => Yx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(4603),
      Jx = Ox(390),
      tx = Ox(3633),
      Sx = Ox(5011),
      Dx = Ox(21),
      ox = Ox(2336),
      ix = Ox(29),
      Xx = Ox(2355),
      Ix = Ox(17),
      jx = Ox(2368),
      Nx = Ox(1703),
      Ax = Ox(10309),
      fx = Ox(2399),
      Tx = Ox(1360),
      ax = Ox(38956),
      Px = Ox(1484);
    const zx = 7e3;

    function Wx() {
      const {
        loadingOverlayVisible: xx,
        openInGameMenuName: Hx,
        openEverythingMenuName: Ox
      } = (0, Ix.k)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), rx = (0, Sx.c)();
      return xx || null !== Hx || null !== Ox || rx
    }

    function Yx(xx, Hx, Ox) {
      const Kx = (0, rx.useRef)(Ox);
      Kx.current = Ox;
      const hx = (0, rx.useRef)({
        card: xx,
        ms: 0
      });
      (0, rx.useEffect)((() => {
        if (Hx || null === xx) return;
        hx.current.card !== xx && (hx.current = {
          card: xx,
          ms: 0
        });
        const Ox = hx.current,
          rx = performance.now(),
          cx = setTimeout((() => {
            Kx.current()
          }), zx - Ox.ms);
        return () => {
          clearTimeout(cx), Ox.ms += performance.now() - rx
        }
      }), [Hx, xx])
    }
    const Fx = (0, rx.memo)((function() {
      const {
        isTouchScreen: xx
      } = (0, Ix.k)(["isTouchScreen"]), Hx = (0, Nx.u)();
      (0, cx.e)();
      const Ox = (0, tx.k)("showBasicMovementControls"),
        [Kx, Sx] = (0, rx.useState)("movement"),
        ox = "movement" === Kx,
        Xx = Hx && !1 !== Ox;
      (0, rx.useEffect)((() => {
        "padActions" !== Kx || Xx || Sx("done")
      }), [Kx, Xx]);
      const jx = Wx();
      Yx("done" === Kx ? null : Kx, jx, (() => {
        Sx("movement" === Kx && (0, Nx.j)() ? "padActions" : "done")
      }));
      const Ax = ix.g.getItem(Jx.Gb) > 2,
        fx = (!xx || Hx) && ox && !1 !== Ox,
        Tx = "padActions" === Kx && Xx,
        zx = (0, rx.useRef)(null);
      (0, ax.d)(!Ax && !jx && fx, zx), (0, ax.d)(!Ax && !jx && Tx);
      const Fx = !Ax && fx;
      return (0, rx.useEffect)((() => {
        Fx && !jx && Dx.j.ao("controlsTutorialShown", "movement")
      }), [Fx, jx]), Ax ? (0, Px.jsx)(bx, {
        showingMovementControls: !1
      }) : (0, Px.jsxs)(Px.Fragment, {
        children: [fx ? (0, Px.jsxs)("div", {
          ref: zx,
          className: hx()("ControlsTutorialDiv", {
            Covered: jx
          }),
          children: [(0, Px.jsx)(ux, {}), (0, Px.jsx)(Gx, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Px.jsx)(Gx, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Tx && (0, Px.jsx)(dx, {
          covered: jx
        }), (0, Px.jsx)(bx, {
          showingMovementControls: "done" !== Kx
        })]
      })
    }));

    function ux() {
      const xx = (0, Nx.u)();
      return (0, Px.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Px.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), xx && (0, Px.jsx)(jx.e, {
          noaAction: "forward"
        }), !xx && (0, Px.jsxs)(Px.Fragment, {
          children: [(0, Px.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Px.jsx)(jx.e, {
              noaAction: "forward"
            })
          }), (0, Px.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Px.jsx)(jx.e, {
              noaAction: "left"
            }), (0, Px.jsx)(jx.e, {
              noaAction: "backward"
            }), (0, Px.jsx)(jx.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function dx(xx) {
      let {
        covered: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Tx.D)(), rx = (0, tx.k)("useInventory");
      return (0, Px.jsxs)("div", {
        className: hx()("ControlsTutorialDiv", {
          Covered: Hx
        }),
        children: [(0, Px.jsx)(Gx, {
          header: Ox("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Px.jsx)(Gx, {
          header: Ox("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== rx && (0, Px.jsx)(Gx, {
          header: Ox("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Px.jsx)(Gx, {
          header: Ox("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Gx(xx) {
      let {
        header: Hx,
        noaAction: Ox
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Px.jsx)("div", {
          className: "KeyHeader",
          children: Hx
        }), (0, Px.jsx)(jx.e, {
          noaAction: Ox
        })]
      })
    }

    function bx(xx) {
      let {
        showingMovementControls: Hx
      } = xx;
      const {
        isTouchScreen: Ox
      } = (0, Ix.k)(["isTouchScreen"]), Kx = (0, Nx.u)(), hx = (0, fx.c)("OpenShop"), [cx, Jx] = (0, rx.useState)(!1), Sx = `SeenShopControls|${(0,Xx.g)("connectedGame",(xx=>xx.gameNameWithVariation))}`, jx = () => (!(0, Nx.j)() || null !== (0, Ax.c)("OpenShop")) && !ix.g.getItem(Sx) && ox.b.get("shopInfo") && !Hx, Tx = () => (Jx(!0), ix.g.setItem(Sx, !0), (0, Nx.j)() || Dx.j.ao("showShopTouchTutorial"), setTimeout((() => {
        Jx(!1)
      }), 7e3));
      (0, rx.useEffect)((() => {
        let xx;
        const Hx = Dx.j.subscribe("showShopTutorial", (() => {
          jx() && (xx = Tx())
        }));
        return () => {
          clearTimeout(xx), Dx.j.unsubscribe(Hx)
        }
      }), [Hx]);
      const ax = (0, rx.useRef)();
      return (0, tx.i)("currencyAmounts", (xx => {
        if (jx()) {
          let Ox = !1;
          const rx = ox.b.get("shopInfo");
          for (const Kx in rx) {
            for (const hx in rx[Kx].items) {
              var Hx;
              const cx = rx[Kx].items[hx];
              if (void 0 !== cx.currency && xx[cx.currency] && cx.cost <= xx[cx.currency].amount && (null === (Hx = cx.hidden) || void 0 === Hx || !Hx)) {
                Ox = !0;
                break
              }
            }
            if (Ox) break
          }
          Ox && (ax.current = Tx())
        }
      })), (0, rx.useEffect)((() => () => {
        clearTimeout(ax.current)
      }), [Hx]), !cx || Kx && !hx ? null : (0, Px.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ox && !Kx ? null : (0, Px.jsx)(Gx, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  38956: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => Jx,
      h: () => Sx
    });
    var rx = Ox(64);
    const Kx = new Set,
      hx = new Set;

    function cx() {
      for (const xx of hx) xx()
    }

    function Jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, rx.useEffect)((() => xx ? function() {
        const xx = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Kx.add(xx), cx(), () => {
          Kx.delete(xx) && cx()
        }
      }(Hx) : void 0), [xx, Hx]), (0, rx.useEffect)((() => {
        xx && cx()
      }), [xx, Ox])
    }

    function tx() {
      const xx = [];
      for (const {
          element: Ox
        }
        of Kx) {
        var Hx;
        if (null === Ox) return {
          anywhere: !0,
          boxes: []
        };
        const rx = null === (Hx = Ox.current) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
        rx && rx.width > 0 && xx.push(rx)
      }
      return {
        anywhere: !1,
        boxes: xx
      }
    }

    function Sx(xx) {
      return hx.add(xx), () => {
        hx.delete(xx)
      }
    }
  },
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  39061: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      g: () => Kx,
      k: () => hx
    });
    var rx = Ox(64);

    function Kx(xx) {
      return Jx(xx, tx)
    }

    function hx(xx) {
      return Jx(xx, Sx)
    }

    function cx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Jx(xx, Hx) {
      const [, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (0 === xx) return;
        const rx = window.setInterval((() => {
          const rx = Hx(xx);
          Ox((Hx => (null === Hx || void 0 === Hx ? void 0 : Hx.endsAt) === xx && Hx.value === rx ? Hx : {
            endsAt: xx,
            value: rx
          }))
        }), 250);
        return () => {
          window.clearInterval(rx)
        }
      }), [xx, Hx]), Hx(xx)
    }

    function tx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function Sx(xx) {
      return Math.max(0, Math.ceil(tx(xx)))
    }
  },
  10309: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      d: () => Sx,
      g: () => ox,
      i: () => Dx,
      m: () => tx,
      o: () => Xx
    });
    var rx = Ox(21),
      Kx = Ox(2407),
      hx = Ox(1723),
      cx = Ox(1703);
    const Jx = xx => {
        var Hx, Ox;
        return (0, cx.j)() && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getGlyphForNoaAction(xx)) && void 0 !== Hx ? Hx : null
      },
      tx = "controllerGlyph:",
      Sx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconName(xx)) && void 0 !== Hx ? Hx : `${tx}xbox/${xx}`
      },
      Dx = xx => xx.startsWith(tx),
      ox = xx => {
        var Hx, Ox;
        return Dx(xx) && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconUrl(xx)) && void 0 !== Hx ? Hx : null
      },
      ix = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", cx.d, Kx.e, Kx.d],
      Xx = xx => {
        const Hx = ix.map((Hx => rx.j.subscribe(Hx, xx)));
        return () => {
          for (const xx of Hx) rx.j.unsubscribe(xx)
        }
      }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  40924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    const rx = 4,
      Kx = 12e3,
      hx = 1e3;
    class cx {
      constructor() {
        let {
          limit: xx = rx,
          windowMs: Hx = Kx,
          spacingMs: Ox = hx,
          now: cx = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = xx, this.windowMs = Hx, this.spacingMs = Ox, this.now = cx
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const xx of this.priority) xx.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const xx = this.now();
        this.sent.push(xx), this.lastSentAt = xx, this.schedule(), this.notify()
      }
      addPriority(xx) {
        return this.priority.add(xx), () => {
          this.priority.delete(xx)
        }
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const xx of this.priority)
          if (xx.waiting()) return !0;
        return !1
      }
      prune() {
        const xx = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= xx;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const xx = this.now(),
          Hx = this.lastSentAt + this.spacingMs,
          Ox = Math.min(Hx > xx ? Hx : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Ox !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Ox - xx)))
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  42027: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => mO
    });
    var rx = Ox(212);
    const Kx = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var hx = Ox(64),
      cx = Ox(3663),
      Jx = Ox(1271),
      tx = Ox.n(Jx),
      Sx = Ox(17),
      Dx = Ox(1703),
      ox = Ox(29),
      ix = Ox(1360),
      Xx = Ox(38954),
      Ix = Ox(1770),
      jx = Ox(21);
    var Nx = Ox(40891),
      Ax = Ox(40883);
    const fx = 2 * Math.PI * 17;

    function Tx(xx, Hx, Ox) {
      const {
        santaMarketMinX: rx,
        santaMarketMinZ: Kx,
        santaMarketSize: hx
      } = xx;
      return (0, Ax.e)(Hx, Ox, {
        mapMinX: rx,
        mapMaxX: rx + hx,
        mapMinZ: Kx,
        mapMaxZ: Kx + hx
      })
    }

    function ax(xx, Hx, Ox) {
      return function(xx, Hx, Ox, rx, Kx) {
        const hx = Ox / 3,
          cx = xx => Math.min(2, Math.max(0, Math.floor(xx / hx)));
        return 3 * cx(Kx - Hx) + 2 - cx(rx - xx)
      }(xx.santaMarketMinX, xx.santaMarketMinZ, xx.santaMarketSize, Hx, Ox)
    }
    const Px = "secretSantaDistrictEntered",
      zx = "data-here";
    class Wx {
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
      update(xx, Hx, Ox, rx, Kx) {
        const hx = performance.now(),
          cx = 100 / xx.santaMarketSize,
          Jx = 4 + .008 * Math.min(1e3, hx - this.lastAt),
          tx = Math.hypot(Hx - this.lastLeft, Ox - this.lastTop) > Jx * cx;
        this.lastLeft = Hx, this.lastTop = Ox, this.lastAt = hx;
        const Sx = tx ? -1 : this.here,
          Dx = function(xx, Hx, Ox, rx, Kx) {
            if (xx >= 0) {
              const Hx = 100 / 3,
                hx = xx % 3 * Hx,
                cx = Math.floor(xx / 3) * Hx;
              if (Ox >= hx - Kx && Ox <= hx + Hx + Kx && rx >= cx - Kx && rx <= cx + Hx + Kx) return xx
            }
            return Hx
          }(Sx, rx, Hx, Ox, 1.5 * cx);
        if (Dx !== this.here) {
          var ox, ix;
          this.here = Dx;
          const Hx = xx.santaMarketDistricts[Dx];
          Sx >= 0 && hx - (null !== (ox = this.bannerAt[Dx]) && void 0 !== ox ? ox : -1 / 0) >= 8e3 ? (this.bannerAt[Dx] = hx, this.bannerSeq++, this.setBanner({
            key: Hx,
            seq: this.bannerSeq,
            at: hx
          })) : (null === (ix = this.getBanner()) || void 0 === ix ? void 0 : ix.key) !== Hx && this.setBanner(null)
        }
        var Xx, Ix;
        this.here !== this.drawnHere && (null === (Xx = this.drawnCell) || void 0 === Xx || Xx.removeAttribute(zx), this.drawnCell = Kx.querySelector(`[data-district="${this.here}"]`), null === (Ix = this.drawnCell) || void 0 === Ix || Ix.setAttribute(zx, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(xx) {
        null === xx && null === this.banner || (this.banner = xx, jx.j.ao(Px, xx))
      }
    }
    const Yx = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      Fx = ["blend", "clues", "bells", "tree", "coal"],
      ux = "secretSantaGiftedTipNext";
    const dx = "secretSantaTipChanged";
    class Gx {
      constructor() {
        this.shown = null, this.count = 0, this.kO = null, this.hideTimer = null
      }
      ko(xx) {
        this.clearTimers(), this.kO = setTimeout((() => {
          var Hx;
          this.kO = null;
          const {
            tip: Ox,
            next: rx
          } = function(xx, Hx) {
            if ("caught" === xx || "coaled" === xx) return {
              tip: xx,
              next: Hx
            };
            const Ox = Hx % Fx.length;
            return {
              tip: Fx[Ox],
              next: Ox + 1
            }
          }(xx, null !== (Hx = ox.g.getItem(ux)) && void 0 !== Hx ? Hx : 0);
          "gifted" === xx && ox.g.setItem(ux, rx), this.set({
            tip: Ox,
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
      set(xx) {
        xx !== this.shown && (this.shown = xx, jx.j.ao(dx, xx))
      }
      clearTimers() {
        this.kO && (clearTimeout(this.kO), this.kO = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class bx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = xx, this.minSpanMs = Hx, this.element = null, this.animation = null
      }
      bind(xx, Hx, Ox) {
        this.element = xx, this.run(Hx, Ox)
      }
      run(xx) {
        var Hx;
        let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Hx = this.animation) || void 0 === Hx || Hx.cancel(), this.animation = null, !this.element || null === xx) return;
        const rx = Math.max(1, Ox, this.minSpanMs),
          Kx = rx - Ox,
          hx = xx => Math.max(0, Math.min(1, xx / rx));
        this.animation = this.element.animate([this.at(hx(Math.max(0, xx) + Kx)), this.at(hx(Kx))], {
          duration: Math.max(1, xx),
          fill: "forwards"
        })
      }
    }

    function Mx() {
      return new bx((xx => ({
        opacity: .5 + .5 * xx
      })), 5e3)
    }
    class Qx {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(xx, Hx, Ox) {
        var rx, Kx;
        this.forgetOldRoundTrips(xx);
        const hx = xx - this.lastPressAt;
        if (this.lastPressAt = xx, hx < this.quietMs() || this.awaitingTimedOut(xx) || "idle" !== this.state || Ox || xx < this.cooldownUntil || null === Hx) return 0;
        const cx = Math.max(0, Hx.awaySpeed) * ((null !== (rx = this.averageRoundTrip) && void 0 !== rx ? rx : 300) / 1e3);
        return Hx.distance + cx > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = xx, this.ownRing = !0, this.faded = !1, 500 + (null !== (Kx = this.averageRoundTrip) && void 0 !== Kx ? Kx : 0))
      }
      turnedAway(xx, Hx, Ox) {
        if (!this.mayTurnAway(xx)) return !1;
        const rx = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(Hx <= 40 + (rx >= Ox ? 180 : 180 * Math.asin(rx / Ox) / Math.PI) && Ox <= 5 + Math.max(.5, rx)) && (this.faded = !0, !0)
      }
      mayTurnAway(xx) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && xx - this.predictedAt <= 350
      }
      ko(xx, Hx, Ox) {
        const rx = Hx > 0 || !Ox,
          Kx = "predicted" === this.state;
        return Ox && (this.cooldownUntil = xx + 1e3), rx && Kx ? this.learnRoundTrip(xx, xx - this.predictedAt) : rx && this.awaitingTimedOut(xx) && (this.timedOutPressAt = null), Hx > 0 ? (this.state = "confirmed", Kx ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: Hx
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !Ox ? null : {
          kind: "end",
          done: Ox
        })
      }
      expired(xx) {
        var Hx;
        return !("predicted" !== this.state || xx - this.predictedAt < 1200 + (null !== (Hx = this.averageRoundTrip) && void 0 !== Hx ? Hx : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(xx, xx - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var xx;
        const Hx = this.recentRoundTrips.reduce(((xx, Hx) => {
          let {
            ms: Ox
          } = Hx;
          return Math.max(xx, Ox)
        }), null !== (xx = this.averageRoundTrip) && void 0 !== xx ? xx : 0);
        return Math.max(300, Hx > 0 ? 1.5 * Hx + 300 : 1e3)
      }
      awaitingTimedOut(xx) {
        return null !== this.timedOutPressAt && xx - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(xx) {
        for (; this.recentRoundTrips.length > 0 && xx - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(xx, Hx) {
        const Ox = Math.min(2e3, Math.max(0, Hx));
        this.averageRoundTrip = null === this.averageRoundTrip ? Ox : this.averageRoundTrip + .3 * (Ox - this.averageRoundTrip), this.recentRoundTrips.push({
          at: xx,
          ms: Ox
        })
      }
    }
    const mx = "secretSantaHudChanged",
      sx = "SecretSantaHudShown",
      nx = "SecretSantaMatchOrFinish",
      lx = "SecretSantaNaughtyLock",
      ex = ["Wrapping", "Naughty", "Cancelled"],
      px = {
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
    class Ex {
      constructor(xx) {
        this.onWrapStart = xx, this.view = px, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new bx((xx => ({
          strokeDashoffset: 1 - xx
        }))), this.targetGlow = Mx(), this.circleFade = Mx(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Qx, this.district = new Wx, this.tips = new Gx, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = xx => {
          this.map = xx, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = xx => {
          this.arrow = xx, this.drawnArrow = ""
        }, this.bindCountdown = xx => {
          this.countdown.bind(xx, this.hintMsLeft())
        }, this.bindTargetGlow = xx => {
          this.targetGlow.bind(xx, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = xx => {
          this.circleFade.bind(xx, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = xx => {
          var Hx;
          this.stopRing(), this.ring = xx, this.ringFill = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SecretSantaRingFill")) && void 0 !== Hx ? Hx : null;
          const Ox = this.view.naughtyEndsAt - performance.now();
          xx && Ox > 0 && this.runRing("Naughty", Ox)
        }, this.bindFlash = xx => {
          var Hx;
          null === (Hx = this.flashAnimation) || void 0 === Hx || Hx.cancel(), this.flashAnimation = null, this.flash = xx
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(xx) {
        this.district.reset(), this.tips.clear(), this.ao({
          ...this.view,
          market: xx,
          bells: 0
        })
      }
      receiveBells(xx) {
        xx !== this.view.bells && this.ao({
          ...this.view,
          bells: xx
        })
      }
      receiveHint(xx) {
        const Hx = this.view.hint,
          Ox = Rx(this.view.nextHintAt, performance.now() + xx.santaHintNextInMs, 1e3),
          rx = Ox > this.view.nextHintAt,
          Kx = !Hx || Hx.santaHintContract !== xx.santaHintContract || Hx.santaHintDistrict !== xx.santaHintDistrict || Hx.santaHintCircleX !== xx.santaHintCircleX || Hx.santaHintCircleZ !== xx.santaHintCircleZ,
          hx = "hunting" === xx.santaHintState && (rx || Kx) ? this.view.pulse + 1 : this.view.pulse;
        hx !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ao({
          ...this.view,
          hint: xx,
          nextHintAt: Ox,
          pulse: hx
        }), this.restartCountdown()
      }
      receiveStatus(xx) {
        var Hx, Ox;
        const rx = performance.now(),
          Kx = Rx(this.view.endsAt, rx + xx.santaStatusMsLeft),
          hx = xx.santaStatusNaughtyMs > 0 ? Rx(this.view.naughtyEndsAt, rx + xx.santaStatusNaughtyMs) : 0,
          cx = 0 !== hx && 0 === this.view.naughtyEndsAt,
          Jx = null !== (Hx = xx.santaStatusTreeLitInMs) && void 0 !== Hx ? Hx : null,
          tx = null === Jx ? 0 : Rx(this.view.treeLitAt, rx + Jx);
        this.ao({
          ...this.view,
          status: xx,
          endsAt: Kx,
          naughtyEndsAt: hx,
          treeLitAt: tx,
          shown: xx.santaStatusMsLeft > 0
        }), this.scheduleEnd(Kx - rx), cx ? this.runRing("Naughty", xx.santaStatusNaughtyMs) : 0 === hx && null !== (Ox = this.ring) && void 0 !== Ox && Ox.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(xx, Hx) {
        if (!this.view.shown) return !1;
        const Ox = this.wrap.press(xx, Hx, this.view.naughtyEndsAt > xx);
        return Ox > 0 && this.startWrapRing(Math.max(1, Ox - (performance.now() - xx))), Ox > 0
      }
      aimAtWrap(xx, Hx) {
        const Ox = performance.now();
        return this.wrap.turnedAway(Ox, xx, Hx) && this.endWrapRing(!1), this.wrap.mayTurnAway(Ox)
      }
      receiveWrap(xx, Hx) {
        const Ox = this.wrap.ko(performance.now(), xx, Hx);
        "start" === (null === Ox || void 0 === Ox ? void 0 : Ox.kind) ? this.startWrapRing(Ox.ms): "end" === (null === Ox || void 0 === Ox ? void 0 : Ox.kind) && (Ox.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(Ox.done))
      }
      snowBlink() {
        var xx, Hx, Ox;
        null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel();
        this.flashAnimation = null !== (Hx = null === (Ox = this.flash) || void 0 === Ox ? void 0 : Ox.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Hx ? Hx : null
      }
      frame(xx, Hx) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Ox,
          hint: rx
        } = this.view;
        if (!this.view.shown || !Ox || !Hx || !this.arrow || !this.map) return;
        const [Kx, hx] = Tx(Ox, Hx[0], Hx[2]), cx = Math.min(100, Math.max(0, Kx)), Jx = Math.min(100, Math.max(0, hx)), tx = Math.min(95, Math.max(5, cx)), Sx = Math.min(95, Math.max(5, Jx)), Dx = Math.round(180 * function(xx) {
          return xx - Nx.f
        }(xx) / Math.PI), ox = `${tx.toFixed(1)}% ${Sx.toFixed(1)}% ${Dx}`;
        ox !== this.drawnArrow && (this.drawnArrow = ox, this.arrow.style.left = `${tx.toFixed(1)}%`, this.arrow.style.top = `${Sx.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Dx}deg)`), this.district.update(Ox, cx, Jx, ax(Ox, Hx[0], Hx[2]), this.map);
        const ix = "hunting" === (null === rx || void 0 === rx ? void 0 : rx.santaHintState) ? rx : null,
          Xx = null !== ix && function(xx, Hx) {
            let [Ox, , rx] = Hx;
            const {
              santaHintCircleX: Kx,
              santaHintCircleZ: hx,
              santaHintCircleR: cx
            } = xx;
            return null !== Kx && null !== hx && cx > 0 && Math.hypot(Ox - Kx, rx - hx) <= cx
          }(ix, Hx);
        Xx !== this.drawnInCircle && (this.drawnInCircle = Xx, this.map.toggleAttribute("data-in-circle", Xx))
      }
      dispose() {
        var xx;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(nx), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(sx, lx), this.view = px
      }
      ao(xx) {
        this.view = xx, document.body.classList.toggle(sx, xx.shown), document.body.classList.toggle(lx, xx.shown && 0 !== xx.naughtyEndsAt), xx.shown && (this.clearFinishEnd(), document.body.classList.add(nx)), jx.j.ao(mx, xx, !0)
      }
      scheduleEnd(xx) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ao({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(nx)
          }), 13e3)
        }), xx)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var xx;
        return "hunting" === (null === (xx = this.view.hint) || void 0 === xx ? void 0 : xx.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const xx = this.hintMsLeft();
        this.countdown.run(xx), this.targetGlow.run(xx, this.targetFadeMs()), this.circleFade.run(xx, this.targetFadeMs())
      }
      runRing(xx, Hx) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(xx);
        const [Ox, rx] = "Wrapping" === xx ? [fx, 0] : [0, fx], Kx = [{
          strokeDashoffset: Ox
        }, {
          strokeDashoffset: rx
        }], hx = this.ringFill.animate(Kx, {
          duration: Hx,
          fill: "forwards"
        });
        this.ringAnimation = hx, "Naughty" === xx && (hx.onfinish = () => {
          this.ringAnimation === hx && this.stopRing()
        })
      }
      startWrapRing(xx) {
        this.runRing("Wrapping", xx), this.onWrapStart()
      }
      endWrapRing(xx) {
        const Hx = this.ring;
        if (null === Hx || void 0 === Hx || !Hx.classList.contains("Wrapping")) return;
        var Ox, rx;
        xx ? null === (Ox = this.ringAnimation) || void 0 === Ox || Ox.finish() : null === (rx = this.ringAnimation) || void 0 === rx || rx.pause();
        Hx.classList.toggle("Cancelled", !xx);
        const Kx = Hx.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: xx ? 1.6 : .8
        }], {
          duration: xx ? 350 : 300,
          easing: xx ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Kx, Kx.onfinish = () => {
          this.ringEndAnimation === Kx && this.stopRing()
        }
      }
      stopRing() {
        var xx, Hx, Ox;
        null === (xx = this.ringAnimation) || void 0 === xx || xx.cancel(), null === (Hx = this.ringEndAnimation) || void 0 === Hx || Hx.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Ox = this.ring) || void 0 === Ox || Ox.classList.remove(...ex)
      }
    }

    function Rx(xx, Hx) {
      return 0 === xx || Hx - xx > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Hx : Math.min(xx, Hx)
    }
    var Ux = Ox(1484);
    const qx = "secretSantaControlsShown",
      Lx = (0, hx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const {
          isTouchScreen: Ox
        } = (0, Sx.k)(["isTouchScreen"]), rx = (0, Dx.u)(), {
          t: Kx
        } = (0, ix.D)(), cx = (0, Ix.i)(mx, Hx.getView()).shown, Jx = (0, Xx.k)(), [jx] = (0, hx.useState)((() => {
          var xx;
          return null !== (xx = ox.g.getItem(qx)) && void 0 !== xx ? xx : 0
        })), [Nx, Ax] = (0, hx.useState)(jx >= 2), [fx, Tx] = (0, hx.useState)(!1), ax = (0, hx.useRef)(!1), Px = !Nx && fx && cx && (!Ox || rx);
        return (0, hx.useEffect)((() => {
          if (!cx || fx || Nx) return;
          const xx = setTimeout((() => {
            Tx(!0)
          }), 16500);
          return () => {
            clearTimeout(xx)
          }
        }), [cx, fx, Nx]), (0, hx.useEffect)((() => {
          !Px || Jx || ax.current || (ax.current = !0, ox.g.setItem(qx, jx + 1))
        }), [Px, Jx, jx]), (0, Xx.l)(Px ? "secretSanta" : null, Jx, (() => {
          Ax(!0)
        })), Px ? (0, Ux.jsxs)("div", {
          className: tx()("ControlsTutorialDiv", {
            Covered: Jx
          }),
          children: [(0, Ux.jsx)(Xx.h, {}), (0, Ux.jsx)(Xx.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Ux.jsx)(Xx.e, {
            header: Kx("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), rx && (0, Ux.jsx)(Xx.e, {
            header: Kx("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Vx = Ox(39046),
      wx = Ox(4945),
      Bx = Ox(36131),
      Zx = Ox(1281),
      gx = Ox(1641),
      Cx = Ox(39061);
    const kx = (0, hx.memo)((function(xx) {
      let {
        controller: Hx,
        naughtyEndsAt: Ox
      } = xx;
      return (0, Ux.jsxs)("div", {
        ref: Hx.bindRing,
        className: "SecretSantaRing",
        children: [(0, Ux.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Ux.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Ux.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: fx,
              strokeDashoffset: fx
            }
          })]
        }), Ox > 0 && (0, Ux.jsx)(yx, {
          endsAt: Ox
        })]
      })
    }));

    function yx(xx) {
      let {
        endsAt: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ix.D)(), rx = (0, Cx.k)(Hx);
      return rx <= 0 ? null : (0, Ux.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Ux.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Ux.jsx)(gx.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Ox("secretSantaHud:naughty")]
        }), (0, Ux.jsx)("span", {
          children: Ox("secretSantaHud:naughtyWait", {
            seconds: rx
          })
        })]
      })
    }
    const vx = "user-magnifying-glass",
      xH = "tree-christmas",
      HH = {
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

    function OH(xx) {
      return xx && HH[xx] || "snowflake"
    }
    const rH = "SecretSantaDistrictBanner",
      KH = {
        animationDuration: "2200ms"
      },
      hH = (0, hx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const {
          t: Ox
        } = (0, ix.D)(), rx = (0, Ix.i)(Px, Hx.district.getBanner());
        return rx ? (0, Ux.jsxs)("div", {
          className: tx()(rH, `District-${rx.key}`),
          style: KH,
          children: [(0, Ux.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Ux.jsx)(gx.e, {
              name: OH(rx.key)
            })
          }), Ox(`secretSantaHud:district_${rx.key}`)]
        }, rx.seq) : null
      }));
    var cH = Ox(2355),
      JH = Ox(1444);
    const tH = "\x01",
      SH = "\x02";

    function DH(xx) {
      let {
        scarf: Hx,
        className: Ox
      } = xx;
      const {
        t: rx
      } = (0, ix.D)();
      return (0, Ux.jsxs)("span", {
        className: tx()("SecretSantaScarf", `Scarf-${Hx}`, Ox),
        children: [(0, Ux.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), rx(`secretSantaHud:scarfName_${Hx}`)]
      })
    }
    const oH = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function iH(xx) {
      let {
        hat: Hx,
        className: Ox
      } = xx;
      const {
        t: rx
      } = (0, ix.D)();
      return (0, Ux.jsxs)("span", {
        className: tx()("SecretSantaHat", `Hat-${Hx}`, Ox),
        children: [(0, Ux.jsx)(gx.e, {
          name: oH[Hx]
        }), " ", rx(`secretSantaHud:hatName_${Hx}`)]
      })
    }

    function XH(xx) {
      let {
        scarf: Hx,
        hat: Ox
      } = xx;
      const {
        t: rx
      } = (0, ix.D)();
      return (0, Ux.jsx)(Ux.Fragment, {
        children: IH(rx("secretSantaHud:lookName", {
          scarf: tH,
          hat: SH
        }), (0, Ux.jsx)(DH, {
          scarf: Hx
        }), (0, Ux.jsx)(iH, {
          hat: Ox
        }))
      })
    }

    function IH(xx) {
      for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
      const Kx = [];
      return xx.split(tH).forEach(((xx, Hx) => {
        Hx > 0 && Kx.push(Ox[0]), xx.split(SH).forEach(((xx, Hx) => {
          Hx > 0 && Kx.push(Ox[1]), Kx.push(xx)
        }))
      })), Kx.map(((xx, Hx) => (0, Ux.jsx)(hx.Fragment, {
        children: xx
      }, Hx)))
    }
    const jH = {
        circle: {
          icon: vx,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: xH,
          text: "secretSantaHud:targetLit"
        }
      },
      NH = (0, hx.memo)((function(xx) {
        var Hx, Ox, rx;
        let {
          controller: Kx,
          market: cx,
          hint: Jx,
          nextHintAt: Sx,
          pulse: Dx
        } = xx;
        const {
          t: ox
        } = (0, ix.D)(), Xx = (0, cH.i)("hiddenPlayerNames"), Ix = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.santaHintState) && void 0 !== Hx ? Hx : "none", jx = null !== (Ox = null === Jx || void 0 === Jx ? void 0 : Jx.santaHintTargetName) && void 0 !== Ox ? Ox : null, Nx = null !== jx && (0, Ux.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, JH.f)(jx, Xx)
        }), Ax = "hunting" === Ix && null !== Jx, fx = Ax && !0 === Jx.santaHintTreeLit, Tx = function(xx, Hx) {
          const [Ox, rx] = (0, hx.useState)(null);
          Hx && (null === Ox || void 0 === Ox ? void 0 : Ox.contract) !== xx && rx({
            contract: xx,
            until: performance.now() + 8e3
          });
          const Kx = (null === Ox || void 0 === Ox ? void 0 : Ox.contract) === xx ? Ox.until : 0,
            cx = (0, Cx.k)(Kx);
          0 !== Kx && 0 === cx && rx({
            contract: xx,
            until: 0
          });
          return Hx && cx > 0
        }(null !== (rx = null === Jx || void 0 === Jx ? void 0 : Jx.santaHintContract) && void 0 !== rx ? rx : 0, Ax && Jx.santaHintCircleR > 0 && !fx);
        let ax, Px = `${Ix}-${null!==jx&&void 0!==jx?jx:""}`;
        if (Jx && "none" !== Ix && Nx)
          if ("lost" === Ix) ax = (0, Ux.jsxs)(Ux.Fragment, {
            children: [(0, Ux.jsx)(gx.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", IH(ox("secretSantaHud:lostLine", {
              name: tH
            }), Nx)]
          });
          else if (null !== Jx.santaHintScarf) {
          var zx, Wx;
          Px += `-scarf-${Jx.santaHintScarf}-${null!==(zx=Jx.santaHintHat)&&void 0!==zx?zx:""}`, ax = IH(ox("secretSantaHud:lookingFor", {
            name: tH,
            clue: SH
          }), Nx, (0, Ux.jsx)(fH, {
            scarf: Jx.santaHintScarf,
            hat: null !== (Wx = Jx.santaHintHat) && void 0 !== Wx ? Wx : null
          }))
        } else {
          const xx = null === cx || void 0 === cx ? void 0 : cx.santaMarketDistricts[Jx.santaHintDistrict];
          Px += `-district-${null!==xx&&void 0!==xx?xx:"?"}`, ax = IH(ox("secretSantaHud:findIn", {
            name: tH,
            district: SH
          }), Nx, (0, Ux.jsxs)("span", {
            className: tx()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== xx && `District-${xx}`),
            children: [(0, Ux.jsx)(gx.e, {
              name: OH(xx)
            }), " ", void 0 !== xx ? ox(`secretSantaHud:district_${xx}`) : "?"]
          }))
        } else ax = ox("secretSantaHud:finding");
        const [Yx, Fx] = (0, hx.useState)({
          key: Px,
          pulse: Dx
        });
        Yx.key !== Px && Fx({
          key: Px,
          pulse: Dx
        });
        const ux = Yx.key === Px && Dx !== Yx.pulse;
        return (0, Ux.jsxs)("div", {
          className: tx()("SecretSantaTarget", `State-${Ix}`),
          children: [ax, "hunting" === Ix && (0, Ux.jsxs)(Ux.Fragment, {
            children: [(0, Ux.jsx)(AH, {
              controller: Kx,
              nextHintAt: Sx,
              note: fx ? "lit" : Tx ? "circle" : null
            }), ux && (0, Ux.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Dx)]
          })]
        }, Px)
      }));

    function AH(xx) {
      let {
        controller: Hx,
        nextHintAt: Ox,
        note: rx
      } = xx;
      const {
        t: Kx
      } = (0, ix.D)(), cx = (0, Cx.k)(Ox), [Jx, tx] = (0, hx.useState)(null), [Sx, Dx] = (0, hx.useState)(null);
      (0, hx.useLayoutEffect)((() => {
        if (!Jx) return;
        const xx = () => {
          const xx = Jx.offsetWidth,
            Hx = Jx.offsetHeight;
          Dx((Ox => Ox && Ox.width === xx && Ox.height === Hx ? Ox : {
            width: xx,
            height: Hx
          }))
        };
        xx();
        const Hx = new ResizeObserver(xx);
        return Hx.observe(Jx), () => {
          Hx.disconnect()
        }
      }), [Jx]);
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [(0, Ux.jsx)("div", {
          ref: tx,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Sx && Sx.width > 8 && Sx.height > 8 && (0, Ux.jsx)("svg", {
            viewBox: `0 0 ${Sx.width} ${Sx.height}`,
            children: (0, Ux.jsx)("path", {
              ref: Hx.bindCountdown,
              d: `M${Sx.width/2} 2H${Sx.width-2}V${Sx.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === rx ? (0, Ux.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Ux.jsx)(gx.e, {
            name: "arrows-rotate"
          }), " ", Kx("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, cx)
          })]
        }) : (0, Ux.jsx)(TH, {
          kind: rx
        }, rx)]
      })
    }

    function fH(xx) {
      let {
        scarf: Hx,
        hat: Ox
      } = xx;
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [(0, Ux.jsx)(DH, {
          scarf: Hx,
          className: "SecretSantaClueChip"
        }), null !== Ox && (0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Ux.jsx)(iH, {
            hat: Ox,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function TH(xx) {
      let {
        kind: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ix.D)(), {
        icon: rx,
        text: Kx
      } = jH[Hx];
      return (0, Ux.jsxs)("div", {
        className: tx()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Hx}`),
        children: [(0, Ux.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Ux.jsx)(gx.e, {
            name: rx
          })
        }), " ", Ox(Kx)]
      })
    }
    const aH = "SecretSantaTip",
      PH = (0, hx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const {
          t: Ox
        } = (0, ix.D)(), rx = (0, Ix.i)(dx, Hx.tips.getShown());
        return rx ? (0, Ux.jsxs)("div", {
          className: aH,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Ux.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Ux.jsx)(gx.e, {
              name: Yx[rx.tip]
            })
          }), (0, Ux.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Ux.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Ux.jsx)(gx.e, {
                name: "lightbulb"
              }), " ", Ox("secretSantaHud:tipTitle")]
            }), (0, Ux.jsx)("span", {
              className: "SecretSantaTipLine",
              children: Ox(`secretSantaHud:tip_${rx.tip}`)
            })]
          })]
        }, rx.id) : null
      }));

    function zH(xx) {
      let {
        litAt: Hx,
        hunters: Ox
      } = xx;
      const {
        t: rx
      } = (0, ix.D)(), Kx = (0, Cx.k)(Hx);
      return (0, Ux.jsxs)("span", {
        className: tx()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Kx <= 0
        }),
        children: [(0, Ux.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Ux.jsx)(gx.e, {
            name: xH
          })
        }), " ", Kx > 0 ? rx("secretSantaHud:treeLightsOn", {
          seconds: Kx
        }) : rx(Ox > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function WH(xx) {
      let {
        on: Hx
      } = xx;
      return (0, Ux.jsx)("span", {
        className: tx()("SecretSantaTreeLightString", {
          On: Hx
        }),
        "aria-hidden": "true"
      })
    }
    const YH = (0, hx.memo)((function(xx) {
      var Hx, Ox;
      let {
        controller: rx,
        market: hx,
        hint: cx,
        pulse: Jx,
        treeLightsOn: Sx
      } = xx;
      const {
        t: Dx
      } = (0, ix.D)(), ox = null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.santaHintState) && void 0 !== Hx ? Hx : "none", Xx = "hunting" === ox && cx ? cx.santaHintDistrict : -1, Ix = null !== (Ox = null === hx || void 0 === hx ? void 0 : hx.santaMarketDistricts) && void 0 !== Ox ? Ox : Kx, jx = "hunting" === ox && hx && cx ? function(xx, Hx) {
        const {
          santaHintCircleX: Ox,
          santaHintCircleZ: rx,
          santaHintCircleR: Kx,
          santaHintContract: hx
        } = Hx;
        if (null === Ox || null === rx || Kx <= 0) return null;
        const [cx, Jx] = Tx(xx, Ox, rx), tx = 200 * Kx / xx.santaMarketSize, Sx = FH(cx), Dx = Math.sqrt(Math.max(0, (tx / 2) ** 2 - (Sx - cx) ** 2)), ox = FH(Jx - Dx >= 9 ? Jx - Dx : Jx + Dx);
        return {
          left: cx,
          top: Jx,
          size: tx,
          contract: hx,
          badgeLeft: Sx,
          badgeTop: ox
        }
      }(hx, cx) : null;
      return (0, Ux.jsxs)("div", {
        ref: rx.bindMap,
        className: tx()("SecretSantaMinimap", `State-${ox}`, {
          WithCircle: null !== jx
        }),
        children: [(0, Ux.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Ux.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Ix.map(((xx, Hx) => (0, Ux.jsxs)("div", {
            className: tx()("SecretSantaDistrict", `District-${xx}`, {
              Target: Hx === Xx
            }),
            "data-district": Hx,
            children: [(0, Ux.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Ux.jsx)(gx.e, {
                name: OH(xx)
              })
            }), (0, Ux.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Dx(`secretSantaHud:district_${xx}`)
            }), "greatTree" === xx && (0, Ux.jsx)(WH, {
              on: Sx
            })]
          }, xx)))
        }), Xx >= 0 && (0, Ux.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: Xx % 3 * (100 / 3) + "%",
            top: Math.floor(Xx / 3) * (100 / 3) + "%"
          },
          children: [(0, Ux.jsx)("div", {
            ref: rx.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Ux.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Jx)]
        }), jx && (0, Ux.jsxs)("div", {
          ref: rx.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Ux.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${jx.left}%`,
              top: `${jx.top}%`,
              width: `${jx.size}%`,
              height: `${jx.size}%`
            }
          }, jx.contract), (0, Ux.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${jx.badgeLeft}%`,
              top: `${jx.badgeTop}%`
            },
            children: (0, Ux.jsx)(gx.e, {
              name: vx
            })
          }, `badge-${jx.contract}`)]
        }), (0, Ux.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Ux.jsx)("div", {
            ref: rx.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Ux.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Ux.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Ux.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Ux.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === ox && (0, Ux.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Ux.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Ux.jsx)(gx.e, {
              name: "snowflake"
            })
          }), (0, Ux.jsx)("span", {
            className: "SmallTextBold",
            children: Dx("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function FH(xx) {
      return Math.min(91, Math.max(9, xx))
    }

    function uH(xx) {
      let {
        bells: Hx
      } = xx;
      return (0, Ux.jsx)("div", {
        className: tx()("SecretSantaFrost", `Bells-${Hx}`),
        "aria-hidden": "true",
        children: (0, Ux.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function dH(xx) {
      let {
        bells: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ix.D)();
      return (0, Ux.jsxs)("span", {
        className: tx()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Hx}`),
        children: [(0, Ux.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Ux.jsx)(gx.e, {
            name: "bell"
          })
        }), " ", Ox(2 === Hx ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function GH(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, Ix.i)(mx, Hx.getView());
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [Ox.shown && (0, Ux.jsx)(uH, {
          bells: Ox.bells
        }), (0, Ux.jsx)("div", {
          ref: Hx.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Ux.jsx)(kx, {
          controller: Hx,
          naughtyEndsAt: Ox.naughtyEndsAt
        }), Ox.shown && (0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)(nH, {
            controller: Hx,
            status: Ox.status,
            endsAt: Ox.endsAt,
            bells: Ox.bells,
            treeLitAt: Ox.treeLitAt
          }), (0, Ux.jsx)(bH, {
            controller: Hx,
            market: Ox.market,
            hint: Ox.hint,
            pulse: Ox.pulse,
            treeLightsOn: 0 !== Ox.treeLitAt
          }), (0, Ux.jsx)(Vx.d, {
            children: (0, Ux.jsx)(NH, {
              controller: Hx,
              market: Ox.market,
              hint: Ox.hint,
              nextHintAt: Ox.nextHintAt,
              pulse: Ox.pulse
            })
          })]
        })]
      })
    }

    function bH(xx) {
      let {
        controller: Hx,
        market: Ox,
        hint: rx,
        pulse: Kx,
        treeLightsOn: cx
      } = xx;
      const [Jx, tx] = (0, hx.useState)(null);
      return (0, wx.k)(Jx, MH), (0, Ux.jsx)("div", {
        ref: tx,
        className: "SecretSantaMapPanel",
        children: (0, Ux.jsx)(YH, {
          controller: Hx,
          market: Ox,
          hint: rx,
          pulse: Kx,
          treeLightsOn: cx
        })
      })
    }

    function MH(xx) {
      const Hx = () => {
        const Hx = xx.getBoundingClientRect();
        let Ox = 0;
        for (const xx of sH()) xx.left < Hx.right && xx.right > Hx.left && (Ox = Math.max(Ox, xx.bottom));
        const rx = (0, wx.g)(Hx.left, Hx.right, Ox);
        QH(xx, "--ss-map-top", Ox + 6), QH(xx, "--ss-map-bottom", null === rx ? null : (0, wx.e)(xx) - rx + 6)
      };
      Hx();
      const Ox = mH(Hx);
      return {
        layout: Hx,
        clear: () => {
          Ox(), xx.style.removeProperty("--ss-map-top"), xx.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function QH(xx, Hx, Ox) {
      const rx = null === Ox ? "" : `${Math.ceil(Ox)}px`;
      xx.style.getPropertyValue(Hx) !== rx && xx.style.setProperty(Hx, rx)
    }

    function mH(xx) {
      const Hx = document.querySelector(`.${Bx.j}`),
        Ox = new ResizeObserver(xx);
      for (const hx of [document.querySelector(`.${Bx.f}`), Hx]) hx && Ox.observe(hx);
      const rx = new MutationObserver(xx),
        Kx = null === Hx || void 0 === Hx ? void 0 : Hx.querySelector(".TopRightElementsRight");
      return Kx && rx.observe(Kx, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Ox.disconnect(), rx.disconnect()
      }
    }

    function sH() {
      const xx = `.${Bx.j}`,
        Hx = document.querySelectorAll(`.${Bx.f}, ${xx} .TopRightIcon:not(.TopRightTray *), ${xx} .CondensedSocialBarInner`);
      return Array.from(Hx, (xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0 && xx.height > 0))
    }
    const nH = (0, hx.memo)((function(xx) {
      let {
        controller: Hx,
        status: Ox,
        endsAt: rx,
        bells: Kx,
        treeLitAt: cx
      } = xx;
      const {
        t: Jx
      } = (0, ix.D)(), [tx, Sx] = (0, hx.useState)(null);
      return function(xx) {
        (0, hx.useLayoutEffect)((() => {
          if (!xx) return;
          const Hx = document.documentElement;
          let Ox = 0,
            rx = window.innerWidth;
          const Kx = () => {
              xx.style.removeProperty("top");
              const rx = sH(),
                Kx = Array.from(xx.children).filter((xx => xx instanceof HTMLElement && !xx.classList.contains(rH) && !xx.classList.contains(aH))),
                hx = xx.getBoundingClientRect(),
                cx = Kx.map((xx => {
                  const Hx = hx.left + xx.offsetLeft,
                    Ox = hx.top + xx.offsetTop;
                  return {
                    left: Hx,
                    right: Hx + xx.offsetWidth,
                    top: Ox,
                    bottom: Ox + xx.offsetHeight
                  }
                }));
              let Jx = 0;
              for (let xx = 0; xx < rx.length; xx++) {
                let xx = Jx;
                for (const Hx of cx)
                  for (const Ox of rx) {
                    Hx.left < Ox.right + Bx.b && Hx.right > Ox.left - Bx.b && Hx.top + Jx < Ox.bottom + 4 && Hx.bottom + Jx > Ox.top && (xx = Math.max(xx, Math.ceil(Ox.bottom + 4 - Hx.top)))
                  }
                if (xx === Jx) break;
                Jx = xx
              }
              Jx > 0 && (xx.style.top = `${xx.getBoundingClientRect().top+Jx}px`);
              const tx = Math.max(0, ...cx.map((xx => xx.bottom - hx.top)));
              (0, Zx.f)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Ox = Math.max(Ox, Math.ceil(xx.getBoundingClientRect().top + tx)), Hx.style.setProperty("--ss-top-bar-bottom", `${Ox}px`))
            },
            hx = () => {
              window.innerWidth !== rx && (rx = window.innerWidth, Ox = 0), Kx()
            };
          Kx();
          const cx = new ResizeObserver(Kx);
          cx.observe(xx);
          const Jx = mH(Kx),
            tx = new MutationObserver((xx => {
              xx.some((xx => {
                const Hx = xx.target instanceof Element ? xx.target : xx.target.parentElement;
                return !(null !== Hx && void 0 !== Hx && Hx.closest(".SecretSantaClock"))
              })) && Kx()
            }));
          tx.observe(xx, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Sx = new MutationObserver((xx => {
              xx.some((xx => xx.target instanceof Element && xx.target.classList.contains("Chat"))) && Kx()
            })),
            Dx = document.querySelector(".TopLeftElements");
          return Dx && Sx.observe(Dx, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", hx), () => {
            cx.disconnect(), Jx(), tx.disconnect(), Sx.disconnect(), window.removeEventListener("resize", hx), Hx.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [xx])
      }(tx), (0, Ux.jsxs)("div", {
        ref: Sx,
        className: "SecretSantaTop",
        children: [(0, Ux.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, Ux.jsx)(lH, {
            endsAt: rx
          }), Ox && (0, Ux.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Ux.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Ux.jsx)(gx.e, {
                name: "star"
              }), " ", Ox.santaStatusPoints]
            }, Ox.santaStatusPoints), (0, Ux.jsx)("span", {
              className: "SecretSantaRank",
              children: Jx("secretSantaHud:rank", {
                rank: Ox.santaStatusRank,
                players: Ox.santaStatusPlayers
              })
            })]
          })]
        }), Ox && (0, Ux.jsx)(eH, {
          status: Ox,
          bells: Kx,
          treeLitAt: cx
        }), (0, Ux.jsx)(hH, {
          controller: Hx
        }), (0, Ux.jsx)(PH, {
          controller: Hx
        })]
      })
    }));

    function lH(xx) {
      let {
        endsAt: Hx
      } = xx;
      const Ox = (0, Cx.k)(Hx);
      return 0 === Hx ? (0, Ux.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Ux.jsxs)("span", {
        className: tx()("SecretSantaClock", {
          Urgent: Ox <= 30
        }),
        children: [(0, Ux.jsx)(gx.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Cx.e)(Ox)]
      })
    }
    const eH = (0, hx.memo)((function(xx) {
      let {
        status: Hx,
        bells: Ox,
        treeLitAt: rx
      } = xx;
      const {
        t: Kx
      } = (0, ix.D)(), hx = Math.min(2, Math.max(0, Hx.santaStatusHunters)), cx = Hx.santaStatusScarf, Jx = (0, Ux.jsx)(XH, {
        scarf: cx,
        hat: Hx.santaStatusHat
      });
      let tx = (0, Ux.jsx)("span", {
        children: IH(Kx("secretSantaHud:youWearLook", {
          look: tH
        }), Jx)
      });
      if (Hx.santaStatusKnown) {
        const xx = Hx.santaStatusHatKnown ? IH(Kx("secretSantaHud:spottedLook", {
          look: tH
        }), Jx) : IH(Kx("secretSantaHud:spottedScarf", {
          scarf: tH
        }), (0, Ux.jsx)(DH, {
          scarf: cx
        }));
        tx = (0, Ux.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Ux.jsx)(gx.e, {
            name: "eye"
          }), " ", xx]
        })
      }
      let Sx = null;
      return 0 !== rx ? Sx = (0, Ux.jsx)(zH, {
        litAt: rx,
        hunters: hx
      }) : 0 !== Ox ? Sx = (0, Ux.jsx)(dH, {
        bells: Ox
      }) : hx > 0 && (Sx = (0, Ux.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Ux.jsx)(gx.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Kx(1 === hx ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Ux.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [Sx, tx]
      }, hx)
    }));
    var pH = Ox(3229);
    const EH = [226, 36, 52],
      RH = [246, 250, 255],
      UH = [168, 214, 255],
      qH = [24, 24, 28],
      LH = [44, 44, 50],
      VH = [112, 112, 122],
      wH = [255, 112, 36];

    function BH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [xx[0], xx[1], xx[2], Ox],
        maxColor: [Hx[0], Hx[1], Hx[2], Ox]
      }, {
        timeFraction: 1,
        minColor: [xx[0], xx[1], xx[2], 0],
        maxColor: [Hx[0], Hx[1], Hx[2], 0]
      }]
    }

    function ZH(xx, Hx, Ox) {
      let [rx, Kx, hx] = xx;
      return {
        pos1: [rx - Hx, Kx, hx - Hx],
        pos2: [rx + Hx, Kx + Ox, hx + Hx]
      }
    }

    function gH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ox = .45 * Hx;
      return [{
        texture: "square_particle",
        ...ZH(xx, Ox, 1.4 * Hx),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Hx,
        maxSize: .34 * Hx,
        manualEmitCount: Math.round(26 * Hx),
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
        colorGradients: BH(LH, VH, .95),
        hideDist: 48,
        blendMode: pH.c.Standard
      }, {
        texture: "square_particle",
        ...ZH(xx, .6 * Ox, 1.2 * Hx),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Hx),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [qH[0], qH[1], qH[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [qH[0], qH[1], qH[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: pH.c.Standard
      }, {
        texture: "glint",
        ...ZH(xx, .7 * Ox, 1.2 * Hx),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Hx),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: BH(wH, EH),
        hideDist: 48,
        blendMode: pH.c.Add
      }]
    }

    function CH(xx, Hx) {
      return {
        texture: "glint",
        ...ZH(xx, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Hx,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: BH(RH, UH),
        hideDist: 16,
        blendMode: pH.c.Add
      }
    }
    var kH = Ox(99);
    const yH = "harp_pling",
      vH = "cloth1",
      xO = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      HO = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      OO = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      rO = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      KO = "keysJingle",
      hO = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function cO(xx, Hx) {
      return 1 === Hx ? xx : {
        ...xx,
        manualEmitCount: Math.max(1, Math.round(xx.manualEmitCount * Hx))
      }
    }
    class JO {
      constructor(xx, Hx) {
        this.api = xx, this.localPlayerId = Hx, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, kH.isMobile)() ? .6 : 1, xx.preloadSounds([yH, KO, vH])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(xx) {
        const Hx = this.hint;
        this.hint = xx, "none" !== xx.santaHintState && (Hx && Hx.santaHintContract === xx.santaHintContract ? null === Hx.santaHintScarf && null !== xx.santaHintScarf ? this.play(HO) : null === Hx.santaHintHat && null !== xx.santaHintHat && this.play(OO) : this.play(xO))
      }
      receiveStatus(xx) {
        (xx.santaStatusKnown && !this.spotted || xx.santaStatusHatKnown && !this.hatSpotted) && this.play(rO), this.spotted = xx.santaStatusKnown, this.hatSpotted = xx.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, vH, .5, 1.2)
      }
      setBells(xx) {
        const Hx = hO[xx];
        this.layers.forEach(((xx, Ox) => {
          var rx;
          const [Kx, hx] = null !== (rx = Hx[Ox]) && void 0 !== rx ? rx : [0, xx.rate];
          var cx;
          (0 === Kx && xx.target > 0 && xx.sound && this.stopLater(xx), xx.target = Kx, Kx > 0 && hx !== xx.rate) && (xx.rate = hx, null === (cx = xx.sound) || void 0 === cx || cx.rate(hx))
        }))
      }
      receiveFx(xx) {
        let {
          santaFxKind: Hx,
          santaFxAt: Ox
        } = xx;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Hx) Ox && this.burst(gH(Ox));
          else if ("toTunnel" === Hx) this.later(300, (() => {
          const [xx, Hx, Ox] = this.ahead();
          this.burst([CH([xx, Hx - 1, Ox], 36)])
        }));
        else {
          const [xx, Hx, Ox] = this.ahead();
          this.burst(gH([xx, Hx - .6, Ox], .8))
        }
      }
      frame(xx) {
        const {
          cameraPosition: Hx,
          cameraDirection: Ox
        } = xx;
        this.camera[0] = Hx[0], this.camera[1] = Hx[1], this.camera[2] = Hx[2], this.look[0] = Ox[0], this.look[1] = Ox[1], this.look[2] = Ox[2];
        const rx = performance.now(),
          Kx = Math.min(.1, (rx - (this.lastFrameAt || rx)) / 1e3);
        this.lastFrameAt = rx;
        for (const cx of this.layers) {
          if (0 === cx.volume && 0 === cx.target && !cx.sound) continue;
          cx.target > 0 && !cx.sound && (cx.sound = this.api.playSound(this.localPlayerId, KO, 0, cx.rate, void 0, !0));
          const xx = (cx.target > cx.volume ? 3 : 1.2) * Kx;
          var hx;
          if (cx.volume = cx.target > cx.volume ? Math.min(cx.target, cx.volume + xx) : Math.max(cx.target, cx.volume - xx), cx.volume <= 0 && 0 === cx.target) this.silence(cx);
          else null === (hx = cx.sound) || void 0 === hx || hx.setRelativeVolume(cx.volume)
        }
      }
      dispose() {
        for (const xx of this.timers) window.clearTimeout(xx);
        this.timers.clear();
        for (const xx of this.layers) xx.target = 0, this.silence(xx)
      }
      silence(xx) {
        var Hx;
        null === (Hx = xx.sound) || void 0 === Hx || Hx.stop(), xx.sound = null, xx.volume = 0
      }
      stopLater(xx) {
        const Hx = xx.sound,
          Ox = window.setTimeout((() => {
            this.timers.delete(Ox), xx.sound === Hx && 0 === xx.target && this.silence(xx)
          }), xx.volume / 1.2 * 1e3 + 150);
        this.timers.add(Ox)
      }
      ahead() {
        const [xx, Hx, Ox] = this.camera, [rx, Kx, hx] = this.look;
        return [xx + 1.8 * rx, Hx + 1.8 * Kx - .35, Ox + 1.8 * hx]
      }
      later(xx, Hx) {
        const Ox = window.setTimeout((() => {
          this.timers.delete(Ox), Hx()
        }), xx);
        this.timers.add(Ox)
      }
      play(xx) {
        for (const [Hx, Ox, rx] of xx) 0 === Hx ? this.api.playSound(this.localPlayerId, yH, Ox, rx) : this.later(Hx, (() => {
          this.api.playSound(this.localPlayerId, yH, Ox, rx)
        }))
      }
      burst(xx) {
        for (const Hx of xx) this.api.playParticleEffect(cO(Hx, this.particleShare))
      }
    }
    class tO {
      constructor(xx) {
        this.api = xx, this.wait = null
      }
      ko(xx) {
        const Hx = performance.now();
        this.wait = {
          min: xx.santaFlyoverMin,
          max: xx.santaFlyoverMax,
          start: xx.santaFlyoverStart,
          until: Hx + xx.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Hx
        }
      }
      frame(xx) {
        const Hx = this.wait;
        if (!Hx) return;
        const Ox = performance.now(),
          rx = Ox - Hx.lastFrameAt;
        Hx.lastFrameAt = Ox, Ox > Hx.until ? this.wait = null : null !== Hx.loadedAt ? (Hx.settledFrames = rx <= 60 ? Hx.settledFrames + 1 : 0, Hx.settledFrames >= 6 && Ox - Hx.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : xx && this.isLoaded(Hx, xx) && (Hx.loadedAt = Ox)
      }
      isLoaded(xx, Hx) {
        let {
          min: Ox,
          max: Kx,
          start: hx
        } = xx;
        if (Hx[0] < Ox[0] || Hx[0] > Kx[0] || Hx[2] < Ox[2] || Hx[2] > Kx[2]) return !1;
        const cx = rx.i.Ro,
          Jx = xx => xx.map((xx => Math.floor(xx / cx))),
          tx = [Jx(Hx), Jx(hx)],
          [Sx, Dx] = [Jx(Ox), Jx(Kx)];
        for (let rx = Sx[0]; rx <= Dx[0]; rx++)
          for (let xx = Sx[1]; xx <= Dx[1]; xx++)
            for (let Hx = Sx[2]; Hx <= Dx[2]; Hx++) {
              if (tx.some((Ox => {
                  let [Kx, hx, cx] = Ox;
                  return (rx - Kx) ** 2 + (xx - hx) ** 2 + (Hx - cx) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(rx * cx, xx * cx, Hx * cx)) return !1
            }
        return !0
      }
    }
    var SO = Ox(41265),
      DO = Ox(1510),
      oO = Ox(40924);
    class iO {
      constructor(xx) {
        this.api = xx, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.bo()
        }), 5e3), this.pacer = new oO.d({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.bo()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.bo())
        })), this.bo()
      }
      resend() {
        this.sent = null, this.bo()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      bo() {
        var xx, Hx, Ox;
        const rx = (0, DO.S)().gameRender(),
          Kx = null !== (xx = null === (Hx = null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.backing) && void 0 !== Ox ? Ox : null === rx || void 0 === rx ? void 0 : rx.canvas) || void 0 === Hx ? void 0 : Hx.width) && void 0 !== xx ? xx : 0;
        if (Kx <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const hx = window.innerWidth / window.innerHeight,
          cx = (0, SO.e)(Kx),
          Jx = this.sent;
        Jx && Math.abs(hx / Jx.aspect - 1) < .02 && Math.abs(cx / Jx.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: hx,
          tagScale: cx
        }, this.api.sendCommand(`santaView ${Math.round(1e3*hx)} ${Math.round(1e3*cx)}`)) : this.heldBack = !0)
      }
    }
    var XO = Ox(41529);
    const IO = [20, 9, 20],
      jO = [8, 12],
      NO = .3,
      AO = [.05, .13],
      fO = {
        kind: "smokePuff"
      },
      TO = [245, 250, 255],
      aO = {
        ji: 900,
        perS: 80
      },
      PO = {
        ji: 360,
        perS: 34
      };
    class zO {
      constructor(xx) {
        this.api = xx, this.tier = (0, kH.isMobile)() ? PO : aO, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(xx) {
        const Hx = performance.now(),
          Ox = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250) / 1e3;
        if (this.lastMs = Hx, !this.api.particlesEnabled()) return void this.dispose();
        const rx = Math.hypot(xx[0] - this.last[0], xx[1] - this.last[1], xx[2] - this.last[2]) > 20;
        if (this.last[0] = xx[0], this.last[1] = xx[1], this.last[2] = xx[2], rx && this.dispose(), (rx || Hx >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Hx + 250, this.roofed = this.hasRoof(xx)), this.roofed) return void(this.budget = 0);
        const Kx = this.at;
        let hx;
        Kx[0] = xx[0], Kx[1] = xx[1] + 7, Kx[2] = xx[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * Ox, this.tier.perS / 4), hx = Math.floor(this.budget), this.budget -= hx) : (this.system = this.api.createParticles(this.opts(), {
          pos: Kx,
          half: IO
        }), hx = Math.floor(this.tier.ji / 2)), hx > 0 && (this.system.moveTo(Kx, IO), this.system.emit(hx))
      }
      dispose() {
        var xx;
        null === (xx = this.system) || void 0 === xx || xx.dispose(), this.system = null
      }
      hasRoof(xx) {
        let [Hx, Ox, rx] = xx;
        const Kx = Math.floor(Hx),
          hx = Math.floor(rx);
        let cx = 0;
        for (let Jx = Math.floor(Ox) + 1; Jx <= Math.floor(Ox) + 16; Jx++)
          if (cx = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Kx, Jx, hx)) ? cx + 1 : 0, cx >= 4) return !0;
        return !1
      }
      opts() {
        const [xx, Hx, Ox] = TO;
        return {
          texture: fO,
          ji: this.tier.ji,
          minLifeTime: jO[0] / XO.b,
          maxLifeTime: jO[1] / XO.b,
          minEmitPower: 1.1 * XO.b * .8,
          maxEmitPower: 1.1 * XO.b * 1.2,
          minSize: AO[0],
          maxSize: AO[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [NO, -1, NO],
          colorGradients: [{
            timeFraction: 0,
            minColor: [xx, Hx, Ox, 0]
          }, {
            timeFraction: .12,
            minColor: [xx, Hx, Ox, .9]
          }, {
            timeFraction: .85,
            minColor: [xx, Hx, Ox, .9]
          }, {
            timeFraction: 1,
            minColor: [xx, Hx, Ox, 0]
          }],
          blendMode: pH.c.Standard
        }
      }
    }
    var WO = Ox(39024);
    const YO = [{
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
      FO = (0, hx.memo)((function() {
        const {
          t: xx
        } = (0, ix.D)();
        return (0, Ux.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [YO.map((Hx => {
            let {
              icon: Ox,
              title: rx,
              line: Kx
            } = Hx;
            return (0, Ux.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Ux.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Ux.jsx)(gx.e, {
                  name: Ox
                })
              }), (0, Ux.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Ux.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: xx(rx)
                }), (0, Ux.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: xx(Kx)
                })]
              })]
            }, rx)
          })), (0, Ux.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Ux.jsx)(gx.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, Ux.jsx)("span", {
              children: xx("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      uO = "secretSantaIntroShown";
    class dO {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = xx => {
          this.element = xx, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(xx) {
        this.armedUntil = performance.now() + xx + 3e3
      }
      close() {
        const xx = performance.now();
        this.closable(xx) && this.fadeOut(xx, 1)
      }
      frame(xx) {
        const Hx = performance.now(),
          Ox = this.snowAlpha(Hx);
        if ("off" === this.stage) {
          if (!(Ox >= 1 && (!xx || Hx < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Hx)
        }
        const rx = Math.min(1, (Hx - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Ox >= 1) return void this.draw(rx);
          if (!(Hx < this.armedUntil)) return Ox > 0 ? void this.draw(rx * Ox) : (this.setStage("off", Hx), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Hx, rx)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Hx)), this.snowCleared ||= Ox <= 0, !(Hx >= this.introUntil || this.snowCleared && Ox > 0)) return void this.draw(rx);
          this.fadeOut(Hx, this.drawn)
        }
        const Kx = this.outFrom * (1 - (Hx - this.stageAt) / 200);
        Kx <= 0 && this.setStage("off", Hx), this.draw(Math.max(0, Kx))
      }
      closable(xx) {
        return "intro" === this.stage && xx - this.stageAt >= 1e3
      }
      setStage(xx, Hx) {
        this.stage = xx, this.stageAt = Hx, this.drawClosable(!1)
      }
      startIntro(xx, Hx) {
        const Ox = this.introCount();
        ox.g.setItem(uO, Ox + 1), this.introUntil = xx + (Ox < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", xx), this.stageAt = xx - 300 * Hx
      }
      fadeOut(xx, Hx) {
        this.outFrom = Math.max(0, Hx), this.setStage("out", xx)
      }
      introCount() {
        var xx;
        return null !== (xx = ox.g.getItem(uO)) && void 0 !== xx ? xx : 0
      }
      snowAlpha(xx) {
        var Hx, Ox, rx, Kx;
        (null === (Hx = this.fade) || void 0 === Hx || !Hx.isConnected) && xx - this.fadeLookedAt >= 250 && (this.fadeLookedAt = xx, this.fade = document.querySelector(`[${WO.c}]`));
        const hx = null === (Ox = this.fade) || void 0 === Ox ? void 0 : Ox.style;
        if (!hx || "none" === hx.display) return 0;
        const cx = null !== (rx = null === (Kx = hx.backgroundColor.match(/\d+/g)) || void 0 === Kx ? void 0 : Kx.slice(0, 3).map(Number)) && void 0 !== rx ? rx : [];
        return 3 === cx.length && cx.every((xx => xx >= 200)) && Number(hx.opacity) || 0
      }
      draw(xx) {
        const Hx = Math.round(100 * xx) / 100;
        this.element && Hx !== this.drawn && (this.drawn = Hx, this.element.style.opacity = String(Hx), this.element.style.display = Hx > 0 ? "flex" : "none")
      }
      drawClosable(xx) {
        this.element && xx !== this.drawnClosable && (this.drawnClosable = xx, this.element.classList.toggle("Closable", xx))
      }
    }
    const GO = (0, hx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const {
          t: Ox
        } = (0, ix.D)(), {
          isTouchScreen: rx
        } = (0, Sx.k)(["isTouchScreen"]), Kx = (0, Dx.u)();
        return (0, hx.useEffect)((() => {
          const xx = () => {
            Hx.close()
          };
          return window.addEventListener("pointerdown", xx, !0), () => {
            window.removeEventListener("pointerdown", xx, !0)
          }
        }), [Hx]), (0, Ux.jsx)("div", {
          ref: Hx.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Ux.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Ux.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Ux.jsx)(gx.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Ox("secretSantaHud:titleName")]
            }), (0, Ux.jsx)(FO, {}), !Kx && (0, Ux.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Ux.jsx)(gx.e, {
                name: rx ? "hand-back-point-up" : "computer-mouse"
              }), Ox(rx ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      bO = "SecretSantaMode",
      MO = rx.i.WA * rx.i.playerEyeToHeightRatio;

    function QO(xx) {
      document.body.classList.toggle("SecretSantaPodium", xx)
    }
    const mO = function(xx, Hx, Ox, rx) {
      let {
        localPlayerId: Kx
      } = rx;
      const Jx = new Ex((() => {
          var xx;
          null === (xx = jx) || void 0 === xx || xx.wrapStarted()
        })),
        tx = new dO,
        Sx = [0, 0, 0];
      let Dx = null;
      const ox = [0, 0, 0],
        ix = [0, 0, 0];
      let Xx = null,
        Ix = null,
        jx = null,
        Nx = null,
        Ax = null,
        fx = null,
        Tx = null;
      const ax = xx => {
          Xx && null !== xx && xx !== Kx && !Tx && (Tx = {
            target: xx,
            at: performance.now(),
            first: null
          })
        },
        Px = (xx, Hx) => {
          Tx = null, Jx.pressGift(xx.at, Hx) && (Dx = xx.target)
        },
        zx = (xx, Hx) => {
          if (null === Dx) return;
          if (!xx.readDrawnPosition(Dx, ox)) return void(Dx = null);
          ix[0] = Hx[0], ix[1] = Hx[1] + MO, ix[2] = Hx[2];
          const Ox = Math.hypot(ox[0] - Hx[0], ox[1] - Hx[1], ox[2] - Hx[2]);
          Jx.aimAtWrap(function(xx, Hx, Ox) {
            const rx = Ox[0] - xx[0],
              Kx = Ox[2] - xx[2],
              hx = Math.hypot(Hx[0], Hx[2]);
            let cx = xx[1];
            const Jx = hx > 0 ? (rx * Hx[0] + Kx * Hx[2]) / hx : 0;
            Jx > 0 && (cx += Hx[1] / hx * Jx), cx = Math.max(Ox[1], Math.min(Ox[1] + 1.8, cx));
            const tx = [rx, cx - xx[1], Kx],
              Sx = Math.hypot(tx[0], tx[1], tx[2]),
              Dx = Math.hypot(Hx[0], Hx[1], Hx[2]);
            if (0 === Sx || 0 === Dx) return 0;
            const ox = (tx[0] * Hx[0] + tx[1] * Hx[1] + tx[2] * Hx[2]) / (Sx * Dx);
            return 180 * Math.acos(Math.max(-1, Math.min(1, ox))) / Math.PI
          }(ix, xx.getActionRay().direction, ox), Ox) || (Dx = null)
        },
        Wx = (xx, Hx, Ox) => {
          const rx = [0, 0, 0];
          Ox && xx.readDrawnPosition(Hx.target, rx) ? Hx.first ? Px(Hx, function(xx, Hx, Ox, rx) {
            const Kx = Ox[0] - xx[0],
              hx = Ox[1] - xx[1],
              cx = Ox[2] - xx[2],
              Jx = Math.hypot(Kx, hx, cx);
            return 0 === Jx || rx <= 0 ? {
              distance: Jx,
              awaySpeed: 0
            } : {
              distance: Jx,
              awaySpeed: (Kx * (Ox[0] - Hx[0]) + hx * (Ox[1] - Hx[1]) + cx * (Ox[2] - Hx[2])) / Jx / rx
            }
          }(Ox, Hx.first.pos, rx, (performance.now() - Hx.first.at) / 1e3)) : Hx.first = {
            pos: rx,
            at: performance.now()
          } : Px(Hx, null)
        };
      return {
        onCreate: xx => {
          Xx = xx, document.body.classList.add(bO), jx = new JO(xx, Kx), Nx = new zO(xx), Ax = new tO(xx), fx = new iO(xx), Ix = (0, cx.L)((0, hx.createElement)(hx.Fragment, null, (0, hx.createElement)(GH, {
            controller: Jx
          }), (0, hx.createElement)(Lx, {
            controller: Jx
          }), (0, hx.createElement)(GO, {
            controller: tx
          })))
        },
        onClose: () => {
          var xx, Hx, Ox, rx;
          document.body.classList.remove(bO), QO(!1), null === (xx = Ix) || void 0 === xx || xx(), Ix = null, Jx.dispose(), null === (Hx = jx) || void 0 === Hx || Hx.dispose(), jx = null, null === (Ox = Nx) || void 0 === Ox || Ox.dispose(), Nx = null, Ax = null, null === (rx = fx) || void 0 === rx || rx.dispose(), fx = null, Xx = null
        },
        onPlayerAltAction: (xx, Hx, Ox, rx, Kx, hx) => {
          ax(hx)
        },
        onPlayerAttackEntity: (xx, Hx) => {
          ax(Hx)
        },
        onAfterRender: (xx, Hx) => {
          var Ox, rx, hx, cx;
          const Dx = null !== (Ox = Xx) && void 0 !== Ox && Ox.readDrawnPosition(Kx, Sx) ? Sx : null;
          Tx && Xx && Wx(Xx, Tx, Dx), Xx && Dx && zx(Xx, Dx), Jx.frame(Hx.cameraHeading, Dx), null === (rx = jx) || void 0 === rx || rx.frame(Hx), null === (hx = Nx) || void 0 === hx || hx.onAfterRender(Hx.cameraPosition), null === (cx = Ax) || void 0 === cx || cx.frame(Dx), tx.frame(Jx.getView().shown)
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          var Ox;
          if ("secretSantaHint" === xx) Jx.receiveHint(Hx), null === (Ox = jx) || void 0 === Ox || Ox.receiveHint(Hx);
          else if ("secretSantaStatus" === xx) {
            var rx;
            Jx.receiveStatus(Hx), null === (rx = jx) || void 0 === rx || rx.receiveStatus(Hx)
          } else if ("secretSantaWrap" === xx) {
            Tx && Px(Tx, null);
            const {
              santaWrapMs: xx,
              santaWrapDone: Ox
            } = Hx;
            Jx.receiveWrap(xx, Ox)
          } else if ("secretSantaMarket" === xx) {
            var Kx;
            null === (Kx = jx) || void 0 === Kx || Kx.reset(), Jx.receiveMarket(Hx)
          } else if ("secretSantaBells" === xx) {
            var hx;
            const {
              santaBellsLevel: xx
            } = Hx;
            Jx.receiveBells(xx), null === (hx = jx) || void 0 === hx || hx.setBells(xx)
          } else if ("secretSantaFx" === xx) {
            var cx;
            const xx = Hx;
            "toTunnel" === xx.santaFxKind && Jx.snowBlink(), null === (cx = jx) || void 0 === cx || cx.receiveFx(xx)
          } else if ("secretSantaTip" === xx) Jx.tips.ko(Hx.santaTipMoment);
          else if ("secretSantaFlyover" === xx) {
            var Sx, Dx;
            if (null === (Sx = Ax) || void 0 === Sx || Sx.ko(Hx), tx.receiveFlyover(Hx.santaFlyoverWaitMs), tx.isFirstMatches()) null === (Dx = Xx) || void 0 === Dx || Dx.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === xx) {
            const {
              santaPodiumShown: xx
            } = Hx;
            var ox;
            if (QO(xx), !xx) null === (ox = fx) || void 0 === ox || ox.resend()
          }
        }
      }
    }
  },
  40891: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      f: () => Kx
    });
    var rx = Ox(409);
    const Kx = (0, rx.Eb)([0, 0, -1]),
      hx = [{
        name: "S",
        bearing: (0, rx.Eb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, rx.Eb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Kx
      }, {
        name: "W",
        bearing: (0, rx.Eb)([1, 0, 0])
      }]
  },
  40883: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      h: () => hx
    });
    var rx = Ox(40891);

    function Kx(xx, Hx, Ox) {
      return [100 * (Ox.mapMaxX - xx) / (Ox.mapMaxX - Ox.mapMinX), 100 * (Hx - Ox.mapMinZ) / (Ox.mapMaxZ - Ox.mapMinZ)]
    }

    function hx(xx, Hx, Ox, hx) {
      const [cx, Jx] = Kx(xx, Hx, hx), tx = rx.f - Ox;
      return {
        rotation: tx,
        transform: `rotate(${tx}rad) translate(-${cx}%, -${Jx}%)`
      }
    }
  },
  41529: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const rx = 1 / .6,
      Kx = {
        kind: "smokePuff"
      };
    class hx {
      constructor(xx, Hx, Ox) {
        this.style = xx, this.ji = Hx, this.half = Ox, this.particles = null, this.lastFrame = -1
      }
      emit(xx, Hx, Ox) {
        let hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Ox !== this.lastFrame && (this.lastFrame = Ox, this.particles || (this.particles = xx.createParticles(function(xx, Hx) {
          const [
            [Ox, hx, cx],
            [Jx, tx, Sx]
          ] = xx.colours;
          return {
            texture: xx.soft ? Kx : "square_particle",
            ji: Hx,
            minLifeTime: xx.life[0] / rx,
            maxLifeTime: xx.life[1] / rx,
            minEmitPower: xx.power[0] * rx,
            maxEmitPower: xx.power[1] * rx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * rx * rx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ox, hx, cx, xx.alpha],
              maxColor: [Jx, tx, Sx, xx.alpha]
            }, {
              timeFraction: 1,
              minColor: [Ox, hx, cx, 0],
              maxColor: [Jx, tx, Sx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.ji), {
          pos: Hx,
          half: this.half
        })), this.particles.moveTo(Hx, this.half), this.particles.emit(hx), !0)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  41265: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    const rx = 1400,
      Kx = .45;

    function hx(xx) {
      return xx < rx ? Math.pow(rx / xx, Kx) : 1
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);