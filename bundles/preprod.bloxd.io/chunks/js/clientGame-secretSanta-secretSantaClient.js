export const id = 31;
export const ids = [31];
export const modules = {
  40495: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => wx,
      f: () => bx,
      j: () => Qx,
      m: () => tx,
      q: () => Ax
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(4629),
      ox = Hx(452),
      fx = Hx(4028),
      cx = Hx(5932),
      Tx = Hx(30),
      px = Hx(2460),
      hx = Hx(42),
      Px = Hx(2487),
      Zx = Hx(25),
      jx = Hx(2398),
      Yx = Hx(1722),
      Sx = Hx(11554),
      dx = Hx(2426),
      Gx = Hx(1391),
      ux = Hx(40503),
      ax = Hx(1482);
    const Rx = 7e3;

    function tx() {
      const {
        loadingOverlayVisible: xx,
        openInGameMenuName: Ex,
        openEverythingMenuName: Hx
      } = (0, Zx.j)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Kx = (0, cx.f)();
      return xx || null !== Ex || null !== Hx || Kx
    }

    function Ax(xx, Ex, Hx) {
      const rx = (0, Kx.useRef)(Hx);
      rx.current = Hx;
      const vx = (0, Kx.useRef)({
        card: xx,
        ms: 0
      });
      (0, Kx.useEffect)((() => {
        if (Ex || null === xx) return;
        vx.current.card !== xx && (vx.current = {
          card: xx,
          ms: 0
        });
        const Hx = vx.current,
          Kx = performance.now(),
          Bx = setTimeout((() => {
            rx.current()
          }), Rx - Hx.ms);
        return () => {
          clearTimeout(Bx), Hx.ms += performance.now() - Kx
        }
      }), [Ex, xx])
    }
    const bx = (0, Kx.memo)((function() {
      const {
        isTouchScreen: xx
      } = (0, Zx.j)(["isTouchScreen"]), Ex = (0, Yx.z)();
      (0, Bx.d)();
      const Hx = (0, fx.l)("showBasicMovementControls"),
        [rx, cx] = (0, Kx.useState)("movement"),
        px = "movement" === rx,
        Px = Ex && !1 !== Hx;
      (0, Kx.useEffect)((() => {
        "padActions" !== rx || Px || cx("done")
      }), [rx, Px]);
      const jx = tx();
      Ax("done" === rx ? null : rx, jx, (() => {
        cx("movement" === rx && (0, Yx.k)() ? "padActions" : "done")
      }));
      const Sx = hx.j.getItem(ox.Mb) > 2,
        dx = (!xx || Ex) && px && !1 !== Hx,
        Gx = "padActions" === rx && Px,
        Rx = (0, Kx.useRef)(null);
      (0, ux.d)(!Sx && !jx && dx, Rx), (0, ux.d)(!Sx && !jx && Gx);
      const bx = !Sx && dx;
      return (0, Kx.useEffect)((() => {
        bx && !jx && Tx.l.ap("controlsTutorialShown", "movement")
      }), [bx, jx]), Sx ? (0, ax.jsx)(Dx, {
        showingMovementControls: !1
      }) : (0, ax.jsxs)(ax.Fragment, {
        children: [dx ? (0, ax.jsxs)("div", {
          ref: Rx,
          className: vx()("ControlsTutorialDiv", {
            Covered: jx
          }),
          children: [(0, ax.jsx)(Qx, {}), (0, ax.jsx)(wx, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, ax.jsx)(wx, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Gx && (0, ax.jsx)(nx, {
          covered: jx
        }), (0, ax.jsx)(Dx, {
          showingMovementControls: "done" !== rx
        })]
      })
    }));

    function Qx() {
      const xx = (0, Yx.z)();
      return (0, ax.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ax.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), xx && (0, ax.jsx)(jx.c, {
          noaAction: "forward"
        }), !xx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, ax.jsx)(jx.c, {
              noaAction: "forward"
            })
          }), (0, ax.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, ax.jsx)(jx.c, {
              noaAction: "left"
            }), (0, ax.jsx)(jx.c, {
              noaAction: "backward"
            }), (0, ax.jsx)(jx.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function nx(xx) {
      let {
        covered: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Gx.J)(), Kx = (0, fx.l)("useInventory");
      return (0, ax.jsxs)("div", {
        className: vx()("ControlsTutorialDiv", {
          Covered: Ex
        }),
        children: [(0, ax.jsx)(wx, {
          header: Hx("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, ax.jsx)(wx, {
          header: Hx("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Kx && (0, ax.jsx)(wx, {
          header: Hx("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, ax.jsx)(wx, {
          header: Hx("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function wx(xx) {
      let {
        header: Ex,
        noaAction: Hx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ax.jsx)("div", {
          className: "KeyHeader",
          children: Ex
        }), (0, ax.jsx)(jx.c, {
          noaAction: Hx
        })]
      })
    }

    function Dx(xx) {
      let {
        showingMovementControls: Ex
      } = xx;
      const {
        isTouchScreen: Hx
      } = (0, Zx.j)(["isTouchScreen"]), rx = (0, Yx.z)(), vx = (0, dx.c)("OpenShop"), [Bx, ox] = (0, Kx.useState)(!1), cx = `SeenShopControls|${(0,Px.l)("connectedGame",(xx=>xx.gameNameWithVariation))}`, jx = () => (!(0, Yx.k)() || null !== (0, Sx.d)("OpenShop")) && !hx.j.getItem(cx) && px.d.get("shopInfo") && !Ex, Gx = () => (ox(!0), hx.j.setItem(cx, !0), (0, Yx.k)() || Tx.l.ap("showShopTouchTutorial"), setTimeout((() => {
        ox(!1)
      }), 7e3));
      (0, Kx.useEffect)((() => {
        let xx;
        const Ex = Tx.l.subscribe("showShopTutorial", (() => {
          jx() && (xx = Gx())
        }));
        return () => {
          clearTimeout(xx), Tx.l.unsubscribe(Ex)
        }
      }), [Ex]);
      const ux = (0, Kx.useRef)();
      return (0, fx.i)("currencyAmounts", (xx => {
        if (jx()) {
          let Hx = !1;
          const Kx = px.d.get("shopInfo");
          for (const rx in Kx) {
            for (const vx in Kx[rx].items) {
              var Ex;
              const Bx = Kx[rx].items[vx];
              if (void 0 !== Bx.currency && xx[Bx.currency] && Bx.cost <= xx[Bx.currency].amount && (null === (Ex = Bx.hidden) || void 0 === Ex || !Ex)) {
                Hx = !0;
                break
              }
            }
            if (Hx) break
          }
          Hx && (ux.current = Gx())
        }
      })), (0, Kx.useEffect)((() => () => {
        clearTimeout(ux.current)
      }), [Ex]), !Bx || rx && !vx ? null : (0, ax.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Hx && !rx ? null : (0, ax.jsx)(wx, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40681: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      c: () => Zx,
      d: () => Gx,
      g: () => Sx,
      h: () => dx,
      l: () => Yx,
      p: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(40679),
      ox = Hx(30),
      fx = Hx(4003),
      cx = Hx(1480),
      Tx = Hx(5866),
      px = Hx(40684),
      hx = Hx(1482);

    function Px(xx, Ex) {
      const Hx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => (Bx.k.set(xx, Hx.current, Ex), () => {
        Bx.k.set(xx, null)
      })), [xx, Ex]), Hx
    }
    const Zx = {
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
      jx = (0, Kx.forwardRef)((function(xx, Ex) {
        let {
          slot: Hx,
          canvasZone: rx = !1,
          lit: Bx = !1,
          label: fx,
          className: cx,
          children: px,
          ...Px
        } = xx;
        return (0, Kx.useEffect)((() => (ox.l.ap(Tx.c), () => {
          ox.l.ap(Tx.c)
        })), []), (0, hx.jsx)("div", {
          ref: Ex,
          className: vx()("TouchKeyHit", `TouchSlot${Hx}`, cx, {
            CanvasZone: rx
          }),
          ...Px,
          children: (0, hx.jsxs)("div", {
            className: vx()("TouchKey", {
              Lit: Bx,
              Labelled: void 0 !== fx
            }),
            children: [px, void 0 !== fx && (0, hx.jsx)("span", {
              className: "TouchKeyLabel",
              children: fx
            })]
          })
        })
      }));

    function Yx(xx, Ex) {
      (0, Kx.useEffect)((() => () => {
        Ex.current && (Ex.current = !1, (0, fx.v)(xx, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Sx(xx) {
      const Ex = Ex => Hx => {
        (0, cx.k)(Hx.currentTarget, Ex), xx(Ex, Hx.nativeEvent)
      };
      return {
        onPointerDown: Ex(!0),
        onPointerUp: Ex(!1),
        onPointerCancel: Ex(!1)
      }
    }

    function dx(xx, Ex) {
      const Hx = (0, Kx.useRef)(!1);
      Yx(xx, Hx);
      const rx = (0, Kx.useRef)(null),
        vx = (Ex, Kx) => {
          Ex && Hx.current && (0, fx.v)(xx, !1, Kx), Hx.current = Ex, (0, fx.v)(xx, Ex, Kx)
        },
        Bx = () => {
          Hx.current && (rx.current && (0, cx.k)(rx.current, !1), vx(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Kx.useEffect)((() => {
        Ex || Bx()
      }), [Ex]);
      const ox = (0, px.b)(Bx, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: rx,
        handlers: {
          ...ox,
          ...Sx(vx)
        }
      }
    }

    function Gx(xx, Ex) {
      return xx.filter((xx => null !== xx)).slice(0, Ex.length).map(((xx, Hx) => {
        const rx = Ex[Hx];
        return (0, hx.jsx)(Kx.Fragment, {
          children: xx.render(rx)
        }, `${xx.id}:${rx}`)
      }))
    }
  },
  40503: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => ox,
      f: () => cx
    });
    var Kx = Hx(76);
    const rx = new Set,
      vx = new Set;

    function Bx() {
      for (const xx of vx) xx()
    }

    function ox(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Kx.useEffect)((() => xx ? function() {
        const xx = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return rx.add(xx), Bx(), () => {
          rx.delete(xx) && Bx()
        }
      }(Ex) : void 0), [xx, Ex]), (0, Kx.useEffect)((() => {
        xx && Bx()
      }), [xx, Hx])
    }

    function fx() {
      const xx = [];
      for (const {
          element: Hx
        }
        of rx) {
        var Ex;
        if (null === Hx) return {
          anywhere: !0,
          boxes: []
        };
        const Kx = null === (Ex = Hx.current) || void 0 === Ex ? void 0 : Ex.getBoundingClientRect();
        Kx && Kx.width > 0 && xx.push(Kx)
      }
      return {
        anywhere: !1,
        boxes: xx
      }
    }

    function cx(xx) {
      return vx.add(xx), () => {
        vx.delete(xx)
      }
    }
  },
  40684: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(76);
    const rx = new Set;

    function vx(xx) {
      const Ex = new Set(Array.from(xx.touches, (xx => xx.identifier)));
      for (const Hx of rx) {
        for (const xx of Hx.ids) Ex.has(xx) || Hx.ids.delete(xx);
        if (0 === Hx.ids.size) {
          rx.delete(Hx);
          Hx.pressesOnPointerDown && "touchstart" === xx.type && Array.from(xx.changedTouches).some((xx => xx.target instanceof Node && Hx.element.contains(xx.target))) || Hx.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const ox of ["touchstart", "touchmove"]) window.addEventListener(ox, vx, {
        capture: !0,
        passive: !0
      });

    function Bx(xx) {
      let {
        pressesOnPointerDown: Ex = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Hx = (0, Kx.useRef)(xx);
      Hx.current = xx;
      const vx = (0, Kx.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Ex,
        release: () => {
          Hx.current()
        }
      });
      (0, Kx.useEffect)((() => {
        const xx = vx.current;
        return () => {
          rx.delete(xx), xx.ids.clear()
        }
      }), []);
      const Bx = xx => {
        const Ex = vx.current;
        for (const Hx of Array.from(xx.changedTouches)) Ex.ids.delete(Hx.identifier);
        0 === Ex.ids.size && rx.delete(Ex)
      };
      return {
        onTouchStart: xx => {
          const Ex = vx.current;
          Ex.element = xx.currentTarget;
          for (const Hx of Array.from(xx.changedTouches)) Hx.target instanceof Node && xx.currentTarget.contains(Hx.target) && Ex.ids.add(Hx.identifier);
          Ex.ids.size > 0 && rx.add(Ex)
        },
        onTouchEnd: Bx,
        onTouchCancel: Bx
      }
    }
  },
  11554: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      g: () => fx,
      i: () => ox
    });
    Hx(30);
    var Kx = Hx(2433),
      rx = Hx(1729),
      vx = Hx(1722);
    const Bx = xx => {
        var Ex, Hx;
        return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
      },
      ox = "controllerGlyph:",
      fx = xx => xx.startsWith(ox);
    vx.d, Kx.g, Kx.d
  },
  64721: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => zH
    });
    const Kx = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var rx = Hx(76),
      vx = Hx(4058),
      Bx = Hx(1311),
      ox = Hx.n(Bx),
      fx = Hx(25),
      cx = Hx(1722),
      Tx = Hx(42),
      px = Hx(1391),
      hx = Hx(40495),
      Px = Hx(1766),
      Zx = Hx(30);
    var jx = Hx(64724),
      Yx = Hx(64728);
    const Sx = 2 * Math.PI * 17;

    function dx(xx, Ex, Hx) {
      const {
        santaMarketMinX: Kx,
        santaMarketMinZ: rx,
        santaMarketSize: vx
      } = xx;
      return (0, Yx.b)(Ex, Hx, {
        mapMinX: Kx,
        mapMaxX: Kx + vx,
        mapMinZ: rx,
        mapMaxZ: rx + vx
      })
    }

    function Gx(xx) {
      const Ex = 100 / 3;
      return [xx % 3 * Ex, Math.floor(xx / 3) * Ex]
    }

    function ux(xx, Ex, Hx) {
      return function(xx, Ex, Hx, Kx, rx) {
        const vx = Hx / 3,
          Bx = xx => Math.min(2, Math.max(0, Math.floor(xx / vx)));
        return 3 * Bx(rx - Ex) + 2 - Bx(Kx - xx)
      }(xx.santaMarketMinX, xx.santaMarketMinZ, xx.santaMarketSize, Ex, Hx)
    }
    const ax = "secretSantaDistrictEntered",
      Rx = "data-here";
    class tx {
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
      update(xx, Ex, Hx, Kx, rx) {
        const vx = performance.now(),
          Bx = 100 / xx.santaMarketSize,
          ox = 4 + .008 * Math.min(1e3, vx - this.lastAt),
          fx = Math.hypot(Ex - this.lastLeft, Hx - this.lastTop) > ox * Bx;
        this.lastLeft = Ex, this.lastTop = Hx, this.lastAt = vx;
        const cx = fx ? -1 : this.here,
          Tx = function(xx, Ex, Hx, Kx, rx) {
            if (xx >= 0) {
              const Ex = 100 / 3,
                [vx, Bx] = Gx(xx);
              if (Hx >= vx - rx && Hx <= vx + Ex + rx && Kx >= Bx - rx && Kx <= Bx + Ex + rx) return xx
            }
            return Ex
          }(cx, Kx, Ex, Hx, 1.5 * Bx);
        if (Tx !== this.here) {
          var px, hx, Px;
          this.here = Tx;
          const Ex = xx.santaMarketDistricts[Tx];
          cx >= 0 && vx - (null !== (px = this.bannerAt[Tx]) && void 0 !== px ? px : -1 / 0) >= 8e3 ? (this.bannerAt[Tx] = vx, this.bannerSeq++, this.setBanner({
            key: Ex,
            seq: this.bannerSeq,
            at: vx
          })) : (null !== (hx = null === (Px = this.getBanner()) || void 0 === Px ? void 0 : Px.key) && void 0 !== hx ? hx : Ex) !== Ex && this.setBanner(null)
        }
        var Zx, jx;
        this.here !== this.drawnHere && (null === (Zx = this.drawnCell) || void 0 === Zx || Zx.removeAttribute(Rx), this.drawnCell = rx.querySelector(`[data-district="${this.here}"]`), null === (jx = this.drawnCell) || void 0 === jx || jx.setAttribute(Rx, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(xx) {
        null === xx && null === this.banner || (this.banner = xx, Zx.l.ap(ax, xx))
      }
    }

    function Ax(xx, Ex) {
      if (!xx || "none" === xx.santaHintState || null === xx.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === xx.santaHintState) return {
        kind: "lost"
      };
      var Hx;
      if (null !== xx.santaHintScarf) return {
        kind: "look",
        scarf: xx.santaHintScarf,
        hat: null !== (Hx = xx.santaHintHat) && void 0 !== Hx ? Hx : null
      };
      const Kx = null === Ex || void 0 === Ex ? void 0 : Ex.santaMarketDistricts[xx.santaHintDistrict];
      return Kx ? {
        kind: "district",
        district: Kx
      } : {
        kind: "hunting"
      }
    }
    const bx = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      Qx = ["blend", "clues", "bells", "tree", "coal"],
      nx = "secretSantaGiftedTipNext";
    const wx = "secretSantaTipChanged";
    class Dx {
      constructor() {
        this.shown = null, this.count = 0, this.ov = null, this.hideTimer = null
      }
      Lp(xx) {
        this.clearTimers(), this.ov = setTimeout((() => {
          var Ex;
          this.ov = null;
          const {
            tip: Hx,
            next: Kx
          } = function(xx, Ex) {
            if ("caught" === xx || "coaled" === xx) return {
              tip: xx,
              next: Ex
            };
            const Hx = Ex % Qx.length;
            return {
              tip: Qx[Hx],
              next: Hx + 1
            }
          }(xx, null !== (Ex = Tx.j.getItem(nx)) && void 0 !== Ex ? Ex : 0);
          "gifted" === xx && Tx.j.setItem(nx, Kx), this.showNow({
            tip: Hx,
            id: ++this.count
          })
        }), 700)
      }
      show(xx) {
        this.clearTimers(), this.showNow({
          tip: xx,
          id: ++this.count
        })
      }
      showNaughty(xx, Ex) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Ax(xx, Ex)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(xx) {
        this.set(xx), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(xx) {
        xx !== this.shown && (this.shown = xx, Zx.l.ap(wx, xx))
      }
      clearTimers() {
        this.ov && (clearTimeout(this.ov), this.ov = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Fx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = xx, this.minSpanMs = Ex, this.element = null, this.animation = null
      }
      bind(xx, Ex, Hx) {
        this.element = xx, this.run(Ex, Hx)
      }
      run(xx) {
        var Ex;
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Ex = this.animation) || void 0 === Ex || Ex.cancel(), this.animation = null, !this.element || null === xx) return;
        const Kx = Math.max(1, Hx, this.minSpanMs),
          rx = Kx - Hx,
          vx = xx => Math.max(0, Math.min(1, xx / Kx));
        this.animation = this.element.animate([this.at(vx(Math.max(0, xx) + rx)), this.at(vx(rx))], {
          duration: Math.max(1, xx),
          fill: "forwards"
        })
      }
    }

    function Xx() {
      return new Fx((xx => ({
        opacity: .5 + .5 * xx
      })), 5e3)
    }
    class qx {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(xx, Ex, Hx) {
        var Kx, rx;
        this.forgetOldRoundTrips(xx);
        const vx = xx - this.lastPressAt;
        if (this.lastPressAt = xx, vx < this.quietMs() || this.awaitingTimedOut(xx) || "idle" !== this.state || Hx || xx < this.cooldownUntil || null === Ex) return 0;
        const Bx = Math.max(0, Ex.awaySpeed) * ((null !== (Kx = this.averageRoundTrip) && void 0 !== Kx ? Kx : 300) / 1e3);
        return Ex.distance + Bx > 5 ? 0 : (this.state = "predicted", this.predictedAt = xx, 500 + (null !== (rx = this.averageRoundTrip) && void 0 !== rx ? rx : 0))
      }
      Lp(xx, Ex, Hx) {
        const Kx = Ex > 0 || !Hx,
          rx = "predicted" === this.state;
        return Hx && (this.cooldownUntil = xx + 1e3), Kx && rx ? this.learnRoundTrip(xx, xx - this.predictedAt) : Kx && this.awaitingTimedOut(xx) && (this.timedOutPressAt = null), Ex > 0 ? (this.state = "confirmed", rx ? null : {
          kind: "start",
          ms: Ex
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Hx
        })
      }
      expired(xx) {
        var Ex;
        return !("predicted" !== this.state || xx - this.predictedAt < 1200 + (null !== (Ex = this.averageRoundTrip) && void 0 !== Ex ? Ex : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(xx, xx - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var xx;
        const Ex = this.recentRoundTrips.reduce(((xx, Ex) => {
          let {
            ms: Hx
          } = Ex;
          return Math.max(xx, Hx)
        }), null !== (xx = this.averageRoundTrip) && void 0 !== xx ? xx : 0);
        return Math.max(300, Ex > 0 ? 1.5 * Ex + 300 : 1e3)
      }
      awaitingTimedOut(xx) {
        return null !== this.timedOutPressAt && xx - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(xx) {
        for (; this.recentRoundTrips.length > 0 && xx - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(xx, Ex) {
        const Hx = Math.min(2e3, Math.max(0, Ex));
        this.averageRoundTrip = null === this.averageRoundTrip ? Hx : this.averageRoundTrip + .3 * (Hx - this.averageRoundTrip), this.recentRoundTrips.push({
          at: xx,
          ms: Hx
        })
      }
    }
    const gx = "secretSantaHudChanged",
      Vx = "SecretSantaHudShown",
      Ix = "SecretSantaMatchOrFinish",
      lx = "SecretSantaNaughtyLock",
      yx = ["Wrapping", "Naughty", "Cancelled"],
      Ux = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class kx {
      constructor(xx) {
        this.onWrapStart = xx, this.view = Ux, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Fx((xx => ({
          strokeDashoffset: 1 - xx
        }))), this.targetGlow = Xx(), this.circleFade = Xx(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new qx, this.district = new tx, this.tips = new Dx, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = xx => {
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
          var Ex;
          this.stopRing(), this.ring = xx, this.ringFill = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SecretSantaRingFill")) && void 0 !== Ex ? Ex : null;
          const Hx = this.view.naughtyEndsAt - performance.now();
          xx && Hx > 0 && this.runRing("Naughty", Hx)
        }, this.bindFlash = xx => {
          var Ex;
          null === (Ex = this.flashAnimation) || void 0 === Ex || Ex.cancel(), this.flashAnimation = null, this.flash = xx
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(xx) {
        this.district.reset(), this.tips.clear(), this.ap({
          ...this.view,
          market: xx,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(xx) {
        xx !== this.view.bells && this.ap({
          ...this.view,
          bells: xx
        })
      }
      receiveHint(xx) {
        const Ex = this.view.hint,
          Hx = Mx(this.view.nextHintAt, performance.now() + xx.santaHintNextInMs, 1e3),
          Kx = Hx > this.view.nextHintAt,
          rx = !Ex || Ex.santaHintContract !== xx.santaHintContract || Ex.santaHintDistrict !== xx.santaHintDistrict || Ex.santaHintCircleX !== xx.santaHintCircleX || Ex.santaHintCircleZ !== xx.santaHintCircleZ,
          vx = "hunting" === xx.santaHintState && (Kx || rx) ? this.view.pulse + 1 : this.view.pulse;
        vx !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ap({
          ...this.view,
          hint: xx,
          nextHintAt: Hx,
          pulse: vx
        }), this.restartCountdown()
      }
      receiveStatus(xx) {
        var Ex, Hx;
        const Kx = performance.now(),
          rx = Mx(this.view.endsAt, Kx + xx.santaStatusMsLeft),
          vx = xx.santaStatusNaughtyMs > 0 ? Mx(this.view.naughtyEndsAt, Kx + xx.santaStatusNaughtyMs) : 0,
          Bx = 0 !== vx && 0 === this.view.naughtyEndsAt,
          ox = null !== (Ex = xx.santaStatusTreeLitInMs) && void 0 !== Ex ? Ex : null,
          fx = null === ox ? 0 : Mx(this.view.treeLitAt, Kx + ox),
          cx = !0 === xx.santaStatusRush,
          Tx = cx && 0 === this.view.rushBannerAt ? Kx : this.view.rushBannerAt;
        this.ap({
          ...this.view,
          status: xx,
          endsAt: rx,
          naughtyEndsAt: vx,
          treeLitAt: fx,
          rush: cx,
          rushBannerAt: Tx,
          shown: xx.santaStatusMsLeft > 0
        }), this.scheduleEnd(rx - Kx), Bx ? (this.runRing("Naughty", xx.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === vx && null !== (Hx = this.ring) && void 0 !== Hx && Hx.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(xx, Ex) {
        if (!this.view.shown) return;
        const Hx = this.wrap.press(xx, Ex, this.view.naughtyEndsAt > xx);
        Hx > 0 && this.startWrapRing(Math.max(1, Hx - (performance.now() - xx)))
      }
      receiveWrap(xx, Ex) {
        const Hx = this.wrap.Lp(performance.now(), xx, Ex);
        "start" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) ? this.startWrapRing(Hx.ms): "end" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) && this.endWrapRing(Hx.done)
      }
      snowBlink() {
        var xx, Ex, Hx;
        null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel();
        this.flashAnimation = null !== (Ex = null === (Hx = this.flash) || void 0 === Hx ? void 0 : Hx.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Ex ? Ex : null
      }
      frame(xx, Ex) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Hx,
          hint: Kx
        } = this.view;
        if (!this.view.shown || !Hx || !Ex || !this.arrow || !this.map) return;
        const [rx, vx] = dx(Hx, Ex[0], Ex[2]), Bx = Math.min(100, Math.max(0, rx)), ox = Math.min(100, Math.max(0, vx)), fx = Math.min(95, Math.max(5, Bx)), cx = Math.min(95, Math.max(5, ox)), Tx = Math.round(180 * function(xx) {
          return xx - jx.f
        }(xx) / Math.PI), px = `${fx.toFixed(1)}% ${cx.toFixed(1)}% ${Tx}`;
        px !== this.drawnArrow && (this.drawnArrow = px, this.arrow.style.left = `${fx.toFixed(1)}%`, this.arrow.style.top = `${cx.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Tx}deg)`), this.district.update(Hx, Bx, ox, ux(Hx, Ex[0], Ex[2]), this.map);
        const hx = "hunting" === (null === Kx || void 0 === Kx ? void 0 : Kx.santaHintState) ? Kx : null,
          Px = null !== hx && function(xx, Ex) {
            let [Hx, , Kx] = Ex;
            const {
              santaHintCircleX: rx,
              santaHintCircleZ: vx,
              santaHintCircleR: Bx
            } = xx;
            return null !== rx && null !== vx && Bx > 0 && Math.hypot(Hx - rx, Kx - vx) <= Bx
          }(hx, Ex);
        Px !== this.drawnInCircle && (this.drawnInCircle = Px, this.map.toggleAttribute("data-in-circle", Px))
      }
      dispose() {
        var xx;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ix), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Vx, lx), this.view = Ux
      }
      ap(xx) {
        this.view = xx, document.body.classList.toggle(Vx, xx.shown), document.body.classList.toggle(lx, xx.shown && 0 !== xx.naughtyEndsAt), xx.shown && (this.clearFinishEnd(), document.body.classList.add(Ix)), Zx.l.ap(gx, xx, !0)
      }
      scheduleEnd(xx) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ap({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ix)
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
      runRing(xx, Ex) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(xx);
        const [Hx, Kx] = "Wrapping" === xx ? [Sx, 0] : [0, Sx], rx = [{
          strokeDashoffset: Hx
        }, {
          strokeDashoffset: Kx
        }], vx = this.ringFill.animate(rx, {
          duration: Ex,
          fill: "forwards"
        });
        this.ringAnimation = vx, "Naughty" === xx && (vx.onfinish = () => {
          this.ringAnimation === vx && this.stopRing()
        })
      }
      startWrapRing(xx) {
        this.runRing("Wrapping", xx), this.onWrapStart()
      }
      endWrapRing(xx) {
        const Ex = this.ring;
        if (null === Ex || void 0 === Ex || !Ex.classList.contains("Wrapping")) return;
        var Hx, Kx;
        xx ? null === (Hx = this.ringAnimation) || void 0 === Hx || Hx.finish() : null === (Kx = this.ringAnimation) || void 0 === Kx || Kx.pause();
        Ex.classList.toggle("Cancelled", !xx);
        const rx = Ex.animate([{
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
        this.ringEndAnimation = rx, rx.onfinish = () => {
          this.ringEndAnimation === rx && this.stopRing()
        }
      }
      stopRing() {
        var xx, Ex, Hx;
        null === (xx = this.ringAnimation) || void 0 === xx || xx.cancel(), null === (Ex = this.ringEndAnimation) || void 0 === Ex || Ex.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Hx = this.ring) || void 0 === Hx || Hx.classList.remove(...yx)
      }
    }

    function Mx(xx, Ex) {
      return 0 === xx || Ex - xx > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Ex : Math.min(xx, Ex)
    }
    var Jx = Hx(1482);
    const ex = "secretSantaControlsShown",
      mx = (0, rx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const {
          isTouchScreen: Hx
        } = (0, fx.j)(["isTouchScreen"]), Kx = (0, cx.z)(), {
          t: vx
        } = (0, px.J)(), Bx = (0, Px.j)(gx, Ex.getView()).shown, Zx = (0, hx.m)(), [jx] = (0, rx.useState)((() => {
          var xx;
          return null !== (xx = Tx.j.getItem(ex)) && void 0 !== xx ? xx : 0
        })), [Yx, Sx] = (0, rx.useState)(jx >= 2), [dx, Gx] = (0, rx.useState)(!1), ux = (0, rx.useRef)(!1), ax = Hx && !Kx, Rx = !Yx && dx && Bx && !ax;
        return (0, rx.useEffect)((() => {
          if (!Bx || dx || Yx) return;
          const xx = setTimeout((() => {
            Gx(!0)
          }), 16500);
          return () => {
            clearTimeout(xx)
          }
        }), [Bx, dx, Yx]), (0, rx.useEffect)((() => {
          !Rx || Zx || ux.current || (ux.current = !0, Tx.j.setItem(ex, jx + 1))
        }), [Rx, Zx, jx]), (0, rx.useEffect)((() => {
          !Yx && dx && Bx && ax && (Ex.tips.show("give"), Tx.j.setItem(ex, jx + 1), Sx(!0))
        }), [Yx, dx, Bx, ax, Ex, jx]), (0, hx.q)(Rx ? "secretSanta" : null, Zx, (() => {
          Sx(!0)
        })), Rx ? (0, Jx.jsxs)("div", {
          className: ox()("ControlsTutorialDiv", {
            Covered: Zx
          }),
          children: [(0, Jx.jsx)(hx.j, {}), (0, Jx.jsx)(hx.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Jx.jsx)(hx.c, {
            header: vx("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Kx && (0, Jx.jsx)(hx.c, {
            header: vx("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Lx = Hx(89),
      Ox = Hx(1700),
      Wx = Hx(40681),
      ix = Hx(5866);

    function zx() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Nx = (0, rx.memo)((function(xx) {
      let {
        controller: Ex,
        aim: Hx
      } = xx;
      const Kx = (0, Px.j)(gx, Ex.getView()).shown,
        {
          clientEscMenuOptions: vx
        } = (0, fx.j)(["clientEscMenuOptions"]),
        Bx = vx.touchActionButtons ? Wx.c.Context : Wx.c.Primary,
        [ox, cx] = (0, rx.useState)(zx);
      return (0, Px.g)(ix.c, (() => {
        cx(zx())
      })), Kx && null !== ox && void 0 !== ox && ox.isConnected ? (0, Lx.createPortal)((0, Jx.jsx)(Cx, {
        aim: Hx,
        slot: Bx
      }, Bx), ox) : null
    }));

    function Cx(xx) {
      let {
        aim: Ex,
        slot: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Jx.jsx)(Wx.b, {
        ref: Ex.bindKey,
        slot: Hx,
        className: "SecretSantaGiveKey",
        label: Kx("secretSantaHud:giveKey"),
        ...(0, Wx.g)((xx => {
          xx && Ex.press()
        })),
        children: (0, Jx.jsx)(Ox.c, {
          name: "gift"
        })
      })
    }
    var sx = Hx(873);

    function xE(xx, Ex, Hx) {
      const Kx = Hx[0] - xx[0],
        rx = Hx[2] - xx[2],
        vx = Math.hypot(Ex[0], Ex[2]);
      let Bx = xx[1];
      const ox = vx > 0 ? (Kx * Ex[0] + rx * Ex[2]) / vx : 0;
      ox > 0 && (Bx += Ex[1] / vx * ox), Bx = Math.max(Hx[1], Math.min(Hx[1] + 1.8, Bx));
      const fx = [Kx, Bx - xx[1], rx],
        cx = Math.hypot(fx[0], fx[1], fx[2]),
        Tx = Math.hypot(Ex[0], Ex[1], Ex[2]);
      if (0 === cx || 0 === Tx) return 0;
      const px = (fx[0] * Ex[0] + fx[1] * Ex[1] + fx[2] * Ex[2]) / (cx * Tx);
      return 180 * Math.acos(Math.max(-1, Math.min(1, px))) / Math.PI
    }
    const EE = [1, .82, .3],
      HE = sx.f.oP * sx.f.playerEyeToHeightRatio;
    class KE {
      constructor(xx, Ex) {
        this.api = xx, this.give = Ex, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = xx => {
          this.key = xx, this.shownCheckedAt = -1 / 0, xx || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(xx, Ex, Hx) {
        this.refreshShown();
        const Kx = this.shown && Ex && !Hx ? this.PP(xx, Ex) : null;
        this.setPicked(Kx), null !== Kx && this.drawRing(Kx)
      }
      press() {
        const xx = performance.now();
        null === this.picked || xx - this.lastSentAt < 300 || (this.lastSentAt = xx, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const xx = performance.now();
        if (xx - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = xx;
          const Ex = this.key;
          this.setShown(null !== Ex && null !== Ex.offsetParent && "visible" === getComputedStyle(Ex).visibility)
        }
      }
      setShown(xx) {
        xx !== this.shown && (this.shown = xx, document.body.classList.toggle("SecretSantaGiveKeyOn", xx))
      }
      PP(xx, Ex) {
        const {
          api: Hx,
          drawn: Kx,
          eye: rx
        } = this;
        return rx[0] = Ex[0], rx[1] = Ex[1] + HE, rx[2] = Ex[2], this.candidates.length = 0, Hx.forEachEntity((vx => {
            if (Hx.isLocalPlayer(vx) || !Hx.isEntityInteractable(vx) || !Hx.isEntityDrawn(vx) || !Hx.readDrawnPosition(vx, Kx)) return;
            const Bx = Math.hypot(Kx[0] - Ex[0], Kx[1] - Ex[1], Kx[2] - Ex[2]);
            if (Bx > 5 || xE(rx, xx.cameraDirection, Kx) > 90) return;
            const ox = this.feet[this.candidates.length] ??= [0, 0, 0];
            ox[0] = Kx[0], ox[1] = Kx[1], ox[2] = Kx[2], this.candidates.push({
              id: vx,
              feet: ox,
              distance: Bx
            })
          })),
          function(xx, Ex, Hx, Kx) {
            var rx, vx;
            let Bx = null,
              ox = 1 / 0;
            for (const fx of Hx) {
              const Hx = xE(xx, Ex, fx.feet);
              Hx > 20 || (Hx < ox || Hx === ox && null !== Bx && fx.distance < Bx.distance) && Kx(fx) && (Bx = fx, ox = Hx)
            }
            return null !== (rx = null === (vx = Bx) || void 0 === vx ? void 0 : vx.id) && void 0 !== rx ? rx : null
          }(xx.cameraPosition, xx.cameraDirection, this.candidates, (xx => this.canSee(rx, xx.feet)))
      }
      canSee(xx, Ex) {
        const {
          api: Hx
        } = this, Kx = Ex[0] - xx[0], rx = Ex[1] + 1.2 - xx[1], vx = Ex[2] - xx[2], Bx = Math.ceil(Math.hypot(Kx, rx, vx) / .25);
        for (let ox = 1; ox < Bx; ox++) {
          const Ex = ox / Bx;
          if (Hx.isSolidToPlayerBlockId(Hx.getBlockId(Math.floor(xx[0] + Kx * Ex), Math.floor(xx[1] + rx * Ex), Math.floor(xx[2] + vx * Ex)))) return !1
        }
        return !0
      }
      setPicked(xx) {
        var Ex, Hx;
        xx !== this.picked && (this.picked = xx, null === (Ex = this.key) || void 0 === Ex || null === (Hx = Ex.firstElementChild) || void 0 === Hx || Hx.classList.toggle("Lit", null !== xx), null === xx && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(xx) {
        const {
          anchor: Ex
        } = this;
        if (!this.api.readDrawnPosition(xx, Ex)) return;
        Ex[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const xx = [],
            Ex = [];
          for (let Hx = 0; Hx < 40; Hx++) {
            const Kx = Hx / 40 * Math.PI * 2,
              [rx, vx] = [Math.cos(Kx), Math.sin(Kx)];
            xx.push(.48 * rx, 0, .48 * vx, .66 * rx, 0, .66 * vx);
            const [Bx, ox] = [2 * Hx, 2 * Hx + 1], [fx, cx] = [(Hx + 1) % 40 * 2, (Hx + 1) % 40 * 2 + 1];
            Ex.push(Bx, ox, cx, Bx, cx, fx, Bx, cx, ox, Bx, fx, cx)
          }
          return {
            positions: xx,
            indices: Ex
          }
        }(), {
          rgb: EE,
          alpha: .9
        }, Ex));
        const Hx = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Hx, this.ringScale[2] = Hx, this.api.setGameMesh(this.ring, {
          anchor: Ex,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var rE = Hx(40687),
      vE = Hx(37679),
      BE = Hx(1319),
      oE = Hx(1475),
      fE = Hx(40722);
    const cE = (0, rx.memo)((function(xx) {
      let {
        controller: Ex,
        naughtyEndsAt: Hx
      } = xx;
      return (0, Jx.jsxs)("div", {
        ref: Ex.bindRing,
        className: "SecretSantaRing",
        children: [(0, Jx.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Jx.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Jx.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Sx,
              strokeDashoffset: Sx
            }
          })]
        }), Hx > 0 && (0, Jx.jsx)(TE, {
          endsAt: Hx
        })]
      })
    }));

    function TE(xx) {
      let {
        endsAt: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)(), Kx = (0, fE.i)(Ex);
      return Kx <= 0 ? null : (0, Jx.jsxs)(oE.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Jx.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Jx.jsx)(Ox.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Hx("secretSantaHud:naughty")]
        }), (0, Jx.jsx)("span", {
          children: Hx("secretSantaHud:naughtyWait", {
            seconds: Kx
          })
        })]
      })
    }
    const pE = "user-magnifying-glass",
      hE = "eyes",
      PE = "tree-christmas",
      ZE = {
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

    function jE(xx) {
      return xx && ZE[xx] || "snowflake"
    }
    const YE = "SecretSantaDistrictBanner",
      SE = {
        animationDuration: "2200ms"
      },
      dE = (0, rx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const {
          t: Hx
        } = (0, px.J)(), Kx = (0, Px.j)(ax, Ex.district.getBanner()), [vx, Bx] = (0, rx.useState)(null), fx = function(xx) {
          const [Ex, Hx] = (0, rx.useState)(-1);
          return (0, rx.useEffect)((() => {
            if (!xx) return;
            const {
              seq: Ex,
              element: Kx
            } = xx, rx = () => {
              const xx = null === Kx.nextElementSibling;
              return xx && Hx(Ex), xx
            };
            if (rx() || !Kx.parentElement) return;
            const vx = new MutationObserver((() => {
              rx() && vx.disconnect()
            }));
            return vx.observe(Kx.parentElement, {
              childList: !0
            }), () => {
              vx.disconnect()
            }
          }), [xx]), Ex
        }(vx);
        return Kx && Kx.seq !== fx ? (0, Jx.jsxs)(oE.b, {
          level: 3,
          surface: "hud",
          className: ox()(YE, `District-${Kx.key}`),
          style: SE,
          onAnimationEnd: xx => {
            xx.target === xx.currentTarget && Bx({
              seq: Kx.seq,
              element: xx.currentTarget
            })
          },
          children: [(0, Jx.jsx)(oE.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Jx.jsx)(Ox.c, {
              name: jE(Kx.key)
            })
          }), Hx(`secretSantaHud:district_${Kx.key}`)]
        }, Kx.seq) : null
      }));
    var GE = Hx(2487),
      uE = Hx(1452);
    const aE = "\x01",
      RE = "\x02";

    function tE(xx) {
      let {
        scarf: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaScarf", `Scarf-${Ex}`, Hx),
        children: [(0, Jx.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Kx(`secretSantaHud:scarfName_${Ex}`)]
      })
    }
    const AE = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function bE(xx) {
      let {
        hat: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaHat", `Hat-${Ex}`, Hx),
        children: [(0, Jx.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: AE[Ex],
          alt: "",
          draggable: !1
        }), Kx(`secretSantaHud:hatName_${Ex}`)]
      })
    }

    function QE(xx) {
      let {
        district: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaDistrictName", void 0 !== Ex && `District-${Ex}`, Hx),
        children: [(0, Jx.jsx)(Ox.c, {
          name: jE(Ex)
        }), " ", void 0 !== Ex ? Kx(`secretSantaHud:district_${Ex}`) : "?"]
      })
    }

    function nE(xx) {
      let {
        scarf: Ex,
        hat: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Jx.jsx)(Jx.Fragment, {
        children: wE(Kx("secretSantaHud:lookName", {
          scarf: aE,
          hat: RE
        }), (0, Jx.jsx)(tE, {
          scarf: Ex
        }), (0, Jx.jsx)(bE, {
          hat: Hx
        }))
      })
    }

    function wE(xx) {
      for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
      const vx = [];
      return xx.split(aE).forEach(((xx, Ex) => {
        Ex > 0 && vx.push(Hx[0]), xx.split(RE).forEach(((xx, Ex) => {
          Ex > 0 && vx.push(Hx[1]), vx.push(xx)
        }))
      })), vx.map(((xx, Ex) => (0, Jx.jsx)(rx.Fragment, {
        children: xx
      }, Ex)))
    }
    const DE = {
        circle: {
          icon: pE,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: pE,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: PE,
          text: "secretSantaHud:targetLit"
        }
      },
      FE = (0, rx.memo)((function(xx) {
        var Ex, Hx, Kx;
        let {
          controller: vx,
          market: Bx,
          hint: fx,
          nextHintAt: cx,
          pulse: Tx,
          rush: hx
        } = xx;
        const {
          t: Px
        } = (0, px.J)(), Zx = (0, GE.m)("hiddenPlayerNames"), jx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.santaHintState) && void 0 !== Ex ? Ex : "none", Yx = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.santaHintTargetName) && void 0 !== Hx ? Hx : null, Sx = null !== Yx && (0, Jx.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, uE.f)(Yx, Zx)
        }), dx = "hunting" === jx && null !== fx, Gx = dx && !0 === fx.santaHintTreeLit, ux = function(xx, Ex) {
          const [Hx, Kx] = (0, rx.useState)(null);
          Ex && (null === Hx || void 0 === Hx ? void 0 : Hx.contract) !== xx && Kx({
            contract: xx,
            until: performance.now() + 1e4
          });
          const vx = (null === Hx || void 0 === Hx ? void 0 : Hx.contract) === xx ? Hx.until : 0,
            Bx = (0, fE.i)(vx);
          0 !== vx && 0 === Bx && Kx({
            contract: xx,
            until: 0
          });
          return Ex && Bx > 0
        }(null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.santaHintContract) && void 0 !== Kx ? Kx : 0, dx && fx.santaHintCircleR > 0 && !Gx && !hx), ax = dx && !0 === fx.santaHintCatchUp, Rx = Ax(fx, Bx);
        let tx, bx = `${jx}-${null!==Yx&&void 0!==Yx?Yx:""}`;
        if ("noGiftee" === Rx.kind) tx = Px("secretSantaHud:finding");
        else if ("lost" === Rx.kind) tx = (0, Jx.jsxs)(Jx.Fragment, {
          children: [(0, Jx.jsx)(Ox.c, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", wE(Px("secretSantaHud:lostLine", {
            name: aE
          }), Sx)]
        });
        else if ("look" === Rx.kind) {
          var Qx;
          bx += `-scarf-${Rx.scarf}-${null!==(Qx=Rx.hat)&&void 0!==Qx?Qx:""}`, tx = wE(Px("secretSantaHud:lookingFor", {
            name: aE,
            clue: RE
          }), Sx, (0, Jx.jsx)(qE, {
            scarf: Rx.scarf,
            hat: Rx.hat
          }))
        } else {
          const xx = "district" === Rx.kind ? Rx.district : void 0;
          bx += `-district-${null!==xx&&void 0!==xx?xx:"?"}`, tx = wE(Px("secretSantaHud:findIn", {
            name: aE,
            district: RE
          }), Sx, (0, Jx.jsx)(QE, {
            district: xx,
            className: "SecretSantaClueChip"
          }))
        }
        const [nx, wx] = (0, rx.useState)({
          key: bx,
          pulse: Tx
        });
        nx.key !== bx && wx({
          key: bx,
          pulse: Tx
        });
        const Dx = nx.key === bx && Tx !== nx.pulse;
        return (0, Jx.jsxs)(oE.b, {
          level: 3,
          surface: "hud",
          className: ox()("SecretSantaTarget", `State-${jx}`),
          children: [tx, "hunting" === jx && (0, Jx.jsxs)(Jx.Fragment, {
            children: [(0, Jx.jsx)(XE, {
              controller: vx,
              nextHintAt: cx,
              note: Gx ? "lit" : ux ? ax ? "catchUp" : "circle" : null
            }), Dx && (0, Jx.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Tx)]
          })]
        }, bx)
      }));

    function XE(xx) {
      let {
        controller: Ex,
        nextHintAt: Hx,
        note: Kx
      } = xx;
      const {
        t: vx
      } = (0, px.J)(), Bx = (0, fE.i)(Hx), [ox, fx] = (0, rx.useState)(null), [cx, Tx] = (0, rx.useState)(null);
      (0, rx.useLayoutEffect)((() => {
        if (!ox) return;
        const xx = () => {
          const xx = ox.offsetWidth,
            Ex = ox.offsetHeight;
          Tx((Hx => Hx && Hx.width === xx && Hx.height === Ex ? Hx : {
            width: xx,
            height: Ex
          }))
        };
        xx();
        const Ex = new ResizeObserver(xx);
        return Ex.observe(ox), () => {
          Ex.disconnect()
        }
      }), [ox]);
      return (0, Jx.jsxs)(Jx.Fragment, {
        children: [(0, Jx.jsx)("div", {
          ref: fx,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: cx && cx.width > 8 && cx.height > 8 && (0, Jx.jsx)("svg", {
            viewBox: `0 0 ${cx.width} ${cx.height}`,
            children: (0, Jx.jsx)("path", {
              ref: Ex.bindCountdown,
              d: `M${cx.width/2} 2H${cx.width-2}V${cx.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Kx ? (0, Jx.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Jx.jsx)(Ox.c, {
            name: "arrows-rotate"
          }), " ", vx("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Bx)
          })]
        }) : (0, Jx.jsx)(gE, {
          kind: Kx
        }, Kx)]
      })
    }

    function qE(xx) {
      let {
        scarf: Ex,
        hat: Hx
      } = xx;
      return (0, Jx.jsxs)(Jx.Fragment, {
        children: [(0, Jx.jsx)(tE, {
          scarf: Ex,
          className: "SecretSantaClueChip"
        }), null !== Hx && (0, Jx.jsxs)(Jx.Fragment, {
          children: [(0, Jx.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Jx.jsx)(bE, {
            hat: Hx,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function gE(xx) {
      let {
        kind: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)(), {
        icon: Kx,
        text: rx
      } = DE[Ex];
      return (0, Jx.jsxs)("div", {
        className: ox()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Ex}`),
        children: [(0, Jx.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Jx.jsx)(Ox.c, {
            name: Kx
          })
        }), " ", Hx(rx)]
      })
    }
    const VE = "SecretSantaTip",
      IE = (0, rx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const {
          t: Hx
        } = (0, px.J)(), Kx = (0, Px.j)(wx, Ex.tips.getShown());
        return Kx ? (0, Jx.jsxs)(oE.b, {
          level: 3,
          surface: "panel",
          className: ox()(VE, {
            Naughty: "naughty" === Kx.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Jx.jsx)(oE.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Jx.jsx)(Ox.c, {
              name: bx[Kx.tip]
            })
          }), (0, Jx.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Kx.tip ? (0, Jx.jsxs)(Jx.Fragment, {
              children: [(0, Jx.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Hx("secretSantaHud:naughty")
              }), (0, Jx.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Jx.jsx)(lE, {
                  clue: Kx.clue
                })
              }), (0, Jx.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Hx("secretSantaHud:naughtyRule")
              })]
            }) : (0, Jx.jsxs)(Jx.Fragment, {
              children: [(0, Jx.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Jx.jsx)(Ox.c, {
                  name: "lightbulb"
                }), " ", Hx("secretSantaHud:tipTitle")]
              }), (0, Jx.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Hx(`secretSantaHud:tip_${Kx.tip}`)
              })]
            })
          })]
        }, Kx.id) : null
      }));

    function lE(xx) {
      let {
        clue: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)();
      switch (Ex.kind) {
        case "look":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: wE(Hx("secretSantaHud:naughtyLook", {
              clue: aE
            }), null === Ex.hat ? (0, Jx.jsx)(tE, {
              scarf: Ex.scarf
            }) : (0, Jx.jsx)(nE, {
              scarf: Ex.scarf,
              hat: Ex.hat
            }))
          });
        case "district":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: wE(Hx("secretSantaHud:naughtyDistrict", {
              district: aE
            }), (0, Jx.jsx)(QE, {
              district: Ex.district
            }))
          });
        case "hunting":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return Ex
      }
    }
    var yE = Hx(2398);
    const UE = "SecretSantaNextStep",
      kE = (0, rx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const {
          status: Hx,
          hint: Kx,
          market: rx,
          bells: vx
        } = (0, Px.j)(gx, Ex.getView()), Bx = function(xx, Ex, Hx, Kx) {
          if (!0 !== (null === xx || void 0 === xx ? void 0 : xx.santaStatusFirstMatch)) return null;
          if (0 !== Kx) return {
            kind: "santaClose"
          };
          if ("lost" === (null === Ex || void 0 === Ex ? void 0 : Ex.santaHintState)) return {
            kind: "lost"
          };
          if (!Ex || "hunting" !== Ex.santaHintState || null === Ex.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== Ex.santaHintScarf) return {
            kind: "look",
            scarf: Ex.santaHintScarf
          };
          const rx = null === Hx || void 0 === Hx ? void 0 : Hx.santaMarketDistricts[Ex.santaHintDistrict];
          return rx ? {
            kind: "district",
            district: rx
          } : {
            kind: "blend"
          }
        }(Hx, Kx, rx, vx);
        return Bx ? (0, Jx.jsxs)(oE.b, {
          level: 3,
          surface: "hud",
          className: ox()(UE, {
            Danger: "santaClose" === Bx.kind
          }),
          children: [(0, Jx.jsx)(Ox.c, {
            name: "santaClose" === Bx.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Jx.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Jx.jsx)(ME, {
              step: Bx
            })
          })]
        }) : null
      }));

    function ME(xx) {
      let {
        step: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)(), {
        isTouchScreen: Kx
      } = (0, fx.j)(["isTouchScreen"]), rx = (0, cx.z)();
      switch (Ex.kind) {
        case "santaClose":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: wE(Hx("secretSantaHud:stepDistrict", {
              district: aE
            }), (0, Jx.jsxs)("span", {
              className: ox()("SecretSantaDistrictName", `District-${Ex.district}`),
              children: [(0, Jx.jsx)(Ox.c, {
                name: jE(Ex.district)
              }), " ", Hx(`secretSantaHud:district_${Ex.district}`)]
            }))
          });
        case "look":
          return Kx && !rx ? (0, Jx.jsx)(Jx.Fragment, {
            children: wE(Hx("secretSantaHud:stepLookTouch", {
              clue: aE,
              give: Hx("secretSantaHud:giveKey")
            }), (0, Jx.jsx)(tE, {
              scarf: Ex.scarf
            }))
          }) : (0, Jx.jsx)(Jx.Fragment, {
            children: wE(Hx("secretSantaHud:stepLookKey", {
              clue: aE,
              key: RE
            }), (0, Jx.jsx)(tE, {
              scarf: Ex.scarf
            }), (0, Jx.jsx)(yE.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Jx.jsx)(Jx.Fragment, {
            children: Hx("secretSantaHud:stepBlend")
          });
        default:
          return Ex
      }
    }
    const JE = "SecretSantaRushBanner",
      eE = {
        animationDuration: "4500ms"
      },
      mE = (0, rx.memo)((function(xx) {
        let {
          shownAt: Ex
        } = xx;
        const {
          t: Hx
        } = (0, px.J)(), Kx = (0, fE.i)(0 === Ex ? 0 : Ex + 4500);
        return 0 === Ex || 0 === Kx ? null : (0, Jx.jsxs)(oE.b, {
          level: 3,
          className: JE,
          style: eE,
          children: [(0, Jx.jsx)(oE.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Jx.jsx)(Ox.c, {
              name: "bells"
            })
          }), (0, Jx.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Jx.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Hx("secretSantaHud:rushTitle")
            }), (0, Jx.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Hx("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function LE(xx) {
      let {
        litAt: Ex,
        hunters: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)(), rx = (0, fE.i)(Ex);
      return (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: rx <= 0
        }),
        children: [(0, Jx.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Jx.jsx)(Ox.c, {
            name: PE
          })
        }), " ", rx > 0 ? Kx("secretSantaHud:treeLightsOn", {
          seconds: rx
        }) : Kx(Hx > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function OE(xx) {
      let {
        on: Ex
      } = xx;
      return (0, Jx.jsx)("span", {
        className: ox()("SecretSantaTreeLightString", {
          On: Ex
        }),
        "aria-hidden": "true"
      })
    }
    const WE = (0, rx.memo)((function(xx) {
      var Ex, Hx;
      let {
        controller: rx,
        market: vx,
        hint: Bx,
        pulse: fx,
        treeLightsOn: cx,
        santaDistricts: Tx
      } = xx;
      const {
        t: hx
      } = (0, px.J)(), Px = null !== (Ex = null === Bx || void 0 === Bx ? void 0 : Bx.santaHintState) && void 0 !== Ex ? Ex : "none", Zx = "hunting" === Px && Bx ? Bx.santaHintDistrict : -1, jx = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.santaMarketDistricts) && void 0 !== Hx ? Hx : Kx, Yx = "hunting" === Px && vx && Bx ? function(xx, Ex) {
        const {
          santaHintCircleX: Hx,
          santaHintCircleZ: Kx,
          santaHintCircleR: rx,
          santaHintContract: vx
        } = Ex;
        if (null === Hx || null === Kx || rx <= 0) return null;
        const [Bx, ox] = dx(xx, Hx, Kx), fx = 200 * rx / xx.santaMarketSize, cx = zE(Bx), Tx = Math.sqrt(Math.max(0, (fx / 2) ** 2 - (cx - Bx) ** 2)), px = zE(ox - Tx >= 9 ? ox - Tx : ox + Tx);
        return {
          left: Bx,
          top: ox,
          size: fx,
          contract: vx,
          badgeLeft: cx,
          badgeTop: px
        }
      }(vx, Bx) : null;
      return (0, Jx.jsxs)(oE.b, {
        level: 3,
        ref: rx.bindMap,
        className: ox()("SecretSantaMinimap", `State-${Px}`, {
          WithCircle: null !== Yx
        }),
        children: [(0, Jx.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Jx.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: jx.map(((xx, Ex) => (0, Jx.jsxs)("div", {
            className: ox()("SecretSantaDistrict", `District-${xx}`, {
              Target: Ex === Zx
            }),
            "data-district": Ex,
            children: [(0, Jx.jsx)(oE.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Jx.jsx)(Ox.c, {
                name: jE(xx)
              })
            }), (0, Jx.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: hx(`secretSantaHud:district_${xx}`)
            }), "greatTree" === xx && (0, Jx.jsx)(OE, {
              on: cx
            })]
          }, xx)))
        }), Zx >= 0 && (0, Jx.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: iE(Zx),
          children: [(0, Jx.jsx)("div", {
            ref: rx.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Jx.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, fx)]
        }), Tx.map((xx => (0, Jx.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: iE(xx),
          "aria-label": hx("secretSantaHud:santaArea"),
          children: (0, Jx.jsx)(oE.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Jx.jsx)(Ox.c, {
              name: hE
            })
          })
        }, xx))), Yx && (0, Jx.jsxs)("div", {
          ref: rx.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Jx.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Yx.left}%`,
              top: `${Yx.top}%`,
              width: `${Yx.size}%`,
              height: `${Yx.size}%`
            }
          }, Yx.contract), (0, Jx.jsx)(oE.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Yx.badgeLeft}%`,
              top: `${Yx.badgeTop}%`
            },
            children: (0, Jx.jsx)(Ox.c, {
              name: pE
            })
          }, `badge-${Yx.contract}`)]
        }), (0, Jx.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Jx.jsx)("div", {
            ref: rx.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Jx.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Jx.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Jx.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Jx.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Px && (0, Jx.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Jx.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Jx.jsx)(Ox.c, {
              name: "snowflake"
            })
          }), (0, Jx.jsx)("span", {
            className: "SmallTextBold",
            children: hx("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function iE(xx) {
      const [Ex, Hx] = Gx(xx);
      return {
        left: `${Ex}%`,
        top: `${Hx}%`
      }
    }

    function zE(xx) {
      return Math.min(91, Math.max(9, xx))
    }

    function NE(xx) {
      let {
        bells: Ex
      } = xx;
      return (0, Jx.jsx)("div", {
        className: ox()("SecretSantaFrost", `Bells-${Ex}`),
        "aria-hidden": "true",
        children: (0, Jx.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function CE(xx) {
      let {
        bells: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)();
      return (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Ex}`),
        children: [(0, Jx.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Jx.jsx)(Ox.c, {
            name: "bell"
          })
        }), " ", Hx(2 === Ex ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const sE = [],
      xH = [YE, JE, VE, UE];

    function EH(xx) {
      var Ex, Hx;
      let {
        controller: Kx
      } = xx;
      const rx = (0, Px.j)(gx, Kx.getView());
      return (0, Jx.jsxs)(Jx.Fragment, {
        children: [rx.shown && (0, Jx.jsx)(NE, {
          bells: rx.bells
        }), (0, Jx.jsx)("div", {
          ref: Kx.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Jx.jsx)(cE, {
          controller: Kx,
          naughtyEndsAt: rx.naughtyEndsAt
        }), rx.shown && (0, Jx.jsxs)(Jx.Fragment, {
          children: [(0, Jx.jsx)(oH, {
            controller: Kx,
            status: rx.status,
            endsAt: rx.endsAt,
            bells: rx.bells,
            treeLitAt: rx.treeLitAt,
            rush: rx.rush,
            rushBannerAt: rx.rushBannerAt
          }), (0, Jx.jsx)(HH, {
            controller: Kx,
            market: rx.market,
            hint: rx.hint,
            pulse: rx.pulse,
            treeLightsOn: 0 !== rx.treeLitAt,
            rush: rx.rush,
            santaDistricts: null !== (Ex = null === (Hx = rx.status) || void 0 === Hx ? void 0 : Hx.santaStatusSantaDistricts) && void 0 !== Ex ? Ex : sE
          }), (0, Jx.jsx)(rE.g, {
            children: (0, Jx.jsx)(FE, {
              controller: Kx,
              market: rx.market,
              hint: rx.hint,
              nextHintAt: rx.nextHintAt,
              pulse: rx.pulse,
              rush: rx.rush
            })
          })]
        })]
      })
    }

    function HH(xx) {
      let {
        controller: Ex,
        market: Hx,
        hint: Kx,
        pulse: vx,
        treeLightsOn: Bx,
        rush: fx,
        santaDistricts: cx
      } = xx;
      const {
        t: Tx
      } = (0, px.J)(), [hx, Px] = (0, rx.useState)(null);
      (0, ix.v)(hx, KH);
      const Zx = fx ? cx : sE;
      return (0, Jx.jsx)("div", {
        ref: Px,
        className: ox()("SecretSantaMapPanel", {
          WithLegendRoom: fx
        }),
        children: (0, Jx.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Jx.jsx)(WE, {
            controller: Ex,
            market: Hx,
            hint: Kx,
            pulse: vx,
            treeLightsOn: Bx,
            santaDistricts: Zx
          }), fx && (0, Jx.jsxs)(oE.b, {
            level: 3,
            surface: "hud",
            className: ox()("SecretSantaMapLegend", {
              Empty: 0 === Zx.length
            }),
            children: [(0, Jx.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Jx.jsx)(Ox.c, {
                name: hE
              })
            }), (0, Jx.jsx)("span", {
              children: Tx("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function KH(xx) {
      const Ex = () => {
        const Ex = xx.getBoundingClientRect();
        let Hx = 0;
        for (const xx of BH()) xx.left < Ex.right && xx.right > Ex.left && (Hx = Math.max(Hx, xx.bottom));
        const Kx = (0, ix.n)(Ex.left, Ex.right, Hx);
        rH(xx, "--ss-map-top", Hx + 6), rH(xx, "--ss-map-bottom", null === Kx ? null : (0, ix.h)(xx) - Kx + 6)
      };
      Ex();
      const Hx = vH(Ex);
      return {
        layout: Ex,
        clear: () => {
          Hx(), xx.style.removeProperty("--ss-map-top"), xx.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function rH(xx, Ex, Hx) {
      const Kx = null === Hx ? "" : `${Math.ceil(Hx)}px`;
      xx.style.getPropertyValue(Ex) !== Kx && xx.style.setProperty(Ex, Kx)
    }

    function vH(xx) {
      const Ex = document.querySelector(`.${vE.o}`),
        Hx = new ResizeObserver(xx);
      for (const vx of [document.querySelector(`.${vE.m}`), Ex]) vx && Hx.observe(vx);
      const Kx = new MutationObserver(xx),
        rx = null === Ex || void 0 === Ex ? void 0 : Ex.querySelector(".TopRightElementsRight");
      return rx && Kx.observe(rx, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Hx.disconnect(), Kx.disconnect()
      }
    }

    function BH() {
      const xx = `.${vE.o}`,
        Ex = document.querySelectorAll(`.${vE.m}, ${xx} .TopRightIcon:not(.TopRightTray *), ${xx} .CondensedSocialBarInner`);
      return Array.from(Ex, (xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0 && xx.height > 0))
    }
    const oH = (0, rx.memo)((function(xx) {
      let {
        controller: Ex,
        status: Hx,
        endsAt: Kx,
        bells: vx,
        treeLitAt: Bx,
        rush: ox,
        rushBannerAt: fx
      } = xx;
      const {
        t: cx
      } = (0, px.J)(), [Tx, hx] = (0, rx.useState)(null);
      return function(xx) {
        (0, rx.useLayoutEffect)((() => {
          if (!xx) return;
          const Ex = document.documentElement;
          let Hx = 0,
            Kx = window.innerWidth;
          const rx = () => {
              xx.style.removeProperty("top");
              const Kx = BH(),
                rx = Array.from(xx.children).filter((xx => xx instanceof HTMLElement && !xH.some((Ex => xx.classList.contains(Ex))))),
                vx = xx.getBoundingClientRect(),
                Bx = xx => {
                  const Ex = vx.left + xx.offsetLeft,
                    Hx = vx.top + xx.offsetTop;
                  return {
                    left: Ex,
                    right: Ex + xx.offsetWidth,
                    top: Hx,
                    bottom: Hx + xx.offsetHeight
                  }
                },
                ox = rx.map(Bx);
              let fx = 0;
              for (let xx = 0; xx < Kx.length; xx++) {
                let xx = fx;
                for (const Ex of ox)
                  for (const Hx of Kx) {
                    Ex.left < Hx.right + vE.j && Ex.right > Hx.left - vE.j && Ex.top + fx < Hx.bottom + 4 && Ex.bottom + fx > Hx.top && (xx = Math.max(xx, Math.ceil(Hx.bottom + 4 - Ex.top)))
                  }
                if (xx === fx) break;
                fx = xx
              }
              fx > 0 && (xx.style.top = `${xx.getBoundingClientRect().top+fx}px`);
              const cx = xx.querySelector(`:scope > .${UE}`),
                Tx = Math.max(0, ...[...ox, ...cx ? [Bx(cx)] : []].map((xx => xx.bottom - vx.top)));
              (0, BE.j)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Hx = Math.max(Hx, Math.ceil(xx.getBoundingClientRect().top + Tx)), Ex.style.setProperty("--ss-top-bar-bottom", `${Hx}px`))
            },
            vx = () => {
              window.innerWidth !== Kx && (Kx = window.innerWidth, Hx = 0), rx()
            };
          rx();
          const Bx = new ResizeObserver(rx);
          Bx.observe(xx);
          const ox = vH(rx),
            fx = new MutationObserver((xx => {
              xx.some((xx => {
                const Ex = xx.target instanceof Element ? xx.target : xx.target.parentElement;
                return !(null !== Ex && void 0 !== Ex && Ex.closest(".SecretSantaClock"))
              })) && rx()
            }));
          fx.observe(xx, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const cx = new MutationObserver((xx => {
              xx.some((xx => xx.target instanceof Element && xx.target.classList.contains("Chat"))) && rx()
            })),
            Tx = document.querySelector(".TopLeftElements");
          return Tx && cx.observe(Tx, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", vx), () => {
            Bx.disconnect(), ox(), fx.disconnect(), cx.disconnect(), window.removeEventListener("resize", vx), Ex.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [xx])
      }(Tx), (0, Jx.jsxs)("div", {
        ref: hx,
        className: "SecretSantaTop",
        children: [(0, Jx.jsxs)(oE.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Jx.jsx)(fH, {
            endsAt: Kx,
            rush: ox
          }), Hx && (0, Jx.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Jx.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Jx.jsx)(Ox.c, {
                name: "star"
              }), " ", Hx.santaStatusPoints]
            }, Hx.santaStatusPoints), (0, Jx.jsx)("span", {
              className: "SecretSantaRank",
              children: cx("secretSantaHud:rank", {
                rank: Hx.santaStatusRank,
                players: Hx.santaStatusPlayers
              })
            })]
          })]
        }), Hx && (0, Jx.jsx)(cH, {
          status: Hx,
          bells: vx,
          treeLitAt: Bx
        }), (0, Jx.jsx)(kE, {
          controller: Ex
        }), (0, Jx.jsx)(dE, {
          controller: Ex
        }), (0, Jx.jsx)(mE, {
          shownAt: fx
        }), (0, Jx.jsx)(IE, {
          controller: Ex
        })]
      })
    }));

    function fH(xx) {
      let {
        endsAt: Ex,
        rush: Hx
      } = xx;
      const Kx = (0, fE.i)(Ex);
      return 0 === Ex ? (0, Jx.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Jx.jsxs)("span", {
        className: ox()("SecretSantaClock", {
          Rush: Hx,
          Urgent: Kx <= 30
        }),
        children: [(0, Jx.jsx)(Ox.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Jx.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, fE.d)(Kx)
        }, Hx ? Kx : void 0)]
      })
    }
    const cH = (0, rx.memo)((function(xx) {
      let {
        status: Ex,
        bells: Hx,
        treeLitAt: Kx
      } = xx;
      const {
        t: rx
      } = (0, px.J)(), vx = Math.min(2, Math.max(0, Ex.santaStatusHunters)), Bx = Ex.santaStatusScarf, ox = (0, Jx.jsx)(nE, {
        scarf: Bx,
        hat: Ex.santaStatusHat
      });
      let fx = (0, Jx.jsx)("span", {
        children: wE(rx("secretSantaHud:youWearLook", {
          look: aE
        }), ox)
      });
      if (Ex.santaStatusKnown) {
        const xx = Ex.santaStatusHatKnown ? wE(rx("secretSantaHud:spottedLook", {
          look: aE
        }), ox) : wE(rx("secretSantaHud:spottedScarf", {
          scarf: aE
        }), (0, Jx.jsx)(tE, {
          scarf: Bx
        }));
        fx = (0, Jx.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Jx.jsx)(Ox.c, {
            name: "eye"
          }), " ", xx]
        })
      }
      let cx = null;
      return 0 !== Kx ? cx = (0, Jx.jsx)(LE, {
        litAt: Kx,
        hunters: vx
      }) : 0 !== Hx ? cx = (0, Jx.jsx)(CE, {
        bells: Hx
      }) : vx > 0 && (cx = (0, Jx.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Jx.jsx)(Ox.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", rx(1 === vx ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Jx.jsxs)(oE.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [cx, fx]
      }, vx)
    }));
    var TH = Hx(3722);
    const pH = [226, 36, 52],
      hH = [246, 250, 255],
      PH = [168, 214, 255],
      ZH = [24, 24, 28],
      jH = [44, 44, 50],
      YH = [112, 112, 122],
      SH = [255, 112, 36];

    function dH(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [xx[0], xx[1], xx[2], Hx],
        maxColor: [Ex[0], Ex[1], Ex[2], Hx]
      }, {
        timeFraction: 1,
        minColor: [xx[0], xx[1], xx[2], 0],
        maxColor: [Ex[0], Ex[1], Ex[2], 0]
      }]
    }

    function GH(xx, Ex, Hx) {
      let [Kx, rx, vx] = xx;
      return {
        pos1: [Kx - Ex, rx, vx - Ex],
        pos2: [Kx + Ex, rx + Hx, vx + Ex]
      }
    }

    function uH(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Hx = .45 * Ex;
      return [{
        texture: "square_particle",
        ...GH(xx, Hx, 1.4 * Ex),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Ex,
        maxSize: .34 * Ex,
        manualEmitCount: Math.round(26 * Ex),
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
        colorGradients: dH(jH, YH, .95),
        hideDist: 48,
        blendMode: TH.f.Standard
      }, {
        texture: "square_particle",
        ...GH(xx, .6 * Hx, 1.2 * Ex),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Ex),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [ZH[0], ZH[1], ZH[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [ZH[0], ZH[1], ZH[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: TH.f.Standard
      }, {
        texture: "glint",
        ...GH(xx, .7 * Hx, 1.2 * Ex),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Ex),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: dH(SH, pH),
        hideDist: 48,
        blendMode: TH.f.Add
      }]
    }

    function aH(xx, Ex) {
      return {
        texture: "glint",
        ...GH(xx, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Ex,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: dH(hH, PH),
        hideDist: 16,
        blendMode: TH.f.Add
      }
    }
    var RH = Hx(113);
    const tH = "harp_pling",
      AH = "cloth1",
      bH = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      QH = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      nH = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      wH = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      DH = "keysJingle",
      FH = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      XH = [.6, 1.35],
      qH = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function gH(xx, Ex) {
      return 1 === Ex ? xx : {
        ...xx,
        manualEmitCount: Math.max(1, Math.round(xx.manualEmitCount * Ex))
      }
    }
    class VH {
      constructor(xx, Ex) {
        this.api = xx, this.localPlayerId = Ex, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, RH.isMobile)() ? .6 : 1, xx.preloadSounds([tH, DH, AH])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(xx) {
        const Ex = this.hint;
        this.hint = xx, "none" !== xx.santaHintState && (Ex && Ex.santaHintContract === xx.santaHintContract ? null === Ex.santaHintScarf && null !== xx.santaHintScarf ? this.play(QH) : null === Ex.santaHintHat && null !== xx.santaHintHat && this.play(nH) : this.play(bH))
      }
      receiveStatus(xx) {
        (xx.santaStatusKnown && !this.spotted || xx.santaStatusHatKnown && !this.hatSpotted) && this.play(wH), this.spotted = xx.santaStatusKnown, this.hatSpotted = xx.santaStatusHatKnown;
        const Ex = !0 === xx.santaStatusRush;
        if (Ex !== this.rush) {
          if (this.rush = Ex, Ex) {
            const [xx, Ex] = XH;
            this.api.playSound(this.localPlayerId, DH, xx, Ex), this.play(qH)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, AH, .5, 1.2)
      }
      setBells(xx) {
        this.bells = xx;
        const Ex = FH[xx],
          [Hx, Kx] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((xx, rx) => {
          var vx;
          const [Bx, ox] = null !== (vx = Ex[rx]) && void 0 !== vx ? vx : [0, 1], fx = Math.min(1, Bx * Hx), cx = ox * Kx;
          var Tx;
          (0 === fx && xx.target > 0 && xx.sound && this.stopLater(xx), xx.target = fx, fx > 0 && cx !== xx.rate) && (xx.rate = cx, null === (Tx = xx.sound) || void 0 === Tx || Tx.rate(cx))
        }))
      }
      receiveFx(xx) {
        let {
          santaFxKind: Ex,
          santaFxAt: Hx
        } = xx;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Ex) Hx && this.burst(uH(Hx));
          else if ("toTunnel" === Ex) this.later(300, (() => {
          const [xx, Ex, Hx] = this.ahead();
          this.burst([aH([xx, Ex - 1, Hx], 36)])
        }));
        else {
          const [xx, Ex, Hx] = this.ahead();
          this.burst(uH([xx, Ex - .6, Hx], .8))
        }
      }
      frame(xx) {
        const {
          cameraPosition: Ex,
          cameraDirection: Hx
        } = xx;
        this.camera[0] = Ex[0], this.camera[1] = Ex[1], this.camera[2] = Ex[2], this.look[0] = Hx[0], this.look[1] = Hx[1], this.look[2] = Hx[2];
        const Kx = performance.now(),
          rx = Math.min(.1, (Kx - (this.lastFrameAt || Kx)) / 1e3);
        this.lastFrameAt = Kx;
        for (const Bx of this.layers) {
          if (0 === Bx.volume && 0 === Bx.target && !Bx.sound) continue;
          Bx.target > 0 && !Bx.sound && (Bx.sound = this.api.playSound(this.localPlayerId, DH, 0, Bx.rate, void 0, !0));
          const xx = (Bx.target > Bx.volume ? 3 : 1.2) * rx;
          var vx;
          if (Bx.volume = Bx.target > Bx.volume ? Math.min(Bx.target, Bx.volume + xx) : Math.max(Bx.target, Bx.volume - xx), Bx.volume <= 0 && 0 === Bx.target) this.silence(Bx);
          else null === (vx = Bx.sound) || void 0 === vx || vx.setRelativeVolume(Bx.volume)
        }
      }
      dispose() {
        for (const xx of this.timers) window.clearTimeout(xx);
        this.timers.clear();
        for (const xx of this.layers) xx.target = 0, this.silence(xx)
      }
      silence(xx) {
        var Ex;
        null === (Ex = xx.sound) || void 0 === Ex || Ex.stop(), xx.sound = null, xx.volume = 0
      }
      stopLater(xx) {
        const Ex = xx.sound,
          Hx = window.setTimeout((() => {
            this.timers.delete(Hx), xx.sound === Ex && 0 === xx.target && this.silence(xx)
          }), xx.volume / 1.2 * 1e3 + 150);
        this.timers.add(Hx)
      }
      ahead() {
        const [xx, Ex, Hx] = this.camera, [Kx, rx, vx] = this.look;
        return [xx + 1.8 * Kx, Ex + 1.8 * rx - .35, Hx + 1.8 * vx]
      }
      later(xx, Ex) {
        const Hx = window.setTimeout((() => {
          this.timers.delete(Hx), Ex()
        }), xx);
        this.timers.add(Hx)
      }
      play(xx) {
        for (const [Ex, Hx, Kx] of xx) 0 === Ex ? this.api.playSound(this.localPlayerId, tH, Hx, Kx) : this.later(Ex, (() => {
          this.api.playSound(this.localPlayerId, tH, Hx, Kx)
        }))
      }
      burst(xx) {
        for (const Ex of xx) this.api.playParticleEffect(gH(Ex, this.particleShare))
      }
    }
    class IH {
      constructor(xx) {
        this.api = xx, this.wait = null
      }
      Lp(xx) {
        const Ex = performance.now();
        this.wait = {
          min: xx.santaFlyoverMin,
          max: xx.santaFlyoverMax,
          start: xx.santaFlyoverStart,
          until: Ex + xx.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Ex
        }
      }
      frame(xx) {
        const Ex = this.wait;
        if (!Ex) return;
        const Hx = performance.now(),
          Kx = Hx - Ex.lastFrameAt;
        Ex.lastFrameAt = Hx, Hx > Ex.until ? this.wait = null : null !== Ex.loadedAt ? (Ex.settledFrames = Kx <= 60 ? Ex.settledFrames + 1 : 0, Ex.settledFrames >= 6 && Hx - Ex.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : xx && this.isLoaded(Ex, xx) && (Ex.loadedAt = Hx)
      }
      isLoaded(xx, Ex) {
        let {
          min: Hx,
          max: Kx,
          start: rx
        } = xx;
        if (Ex[0] < Hx[0] || Ex[0] > Kx[0] || Ex[2] < Hx[2] || Ex[2] > Kx[2]) return !1;
        const vx = sx.f.lp,
          Bx = xx => xx.map((xx => Math.floor(xx / vx))),
          ox = [Bx(Ex), Bx(rx)],
          [fx, cx] = [Bx(Hx), Bx(Kx)];
        for (let Tx = fx[0]; Tx <= cx[0]; Tx++)
          for (let xx = fx[1]; xx <= cx[1]; xx++)
            for (let Ex = fx[2]; Ex <= cx[2]; Ex++) {
              if (ox.some((Hx => {
                  let [Kx, rx, vx] = Hx;
                  return (Tx - Kx) ** 2 + (xx - rx) ** 2 + (Ex - vx) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Tx * vx, xx * vx, Ex * vx)) return !1
            }
        return !0
      }
    }
    var lH = Hx(1520);
    class yH {
      constructor(xx) {
        this.api = xx, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Dp()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Dp()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Dp()
      }
      resend() {
        this.sent = null, this.Dp()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Dp() {
        var xx, Ex, Hx;
        const Kx = (0, lH.W)().gameRender(),
          rx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.backing) && void 0 !== xx ? xx : null === Kx || void 0 === Kx ? void 0 : Kx.canvas,
          vx = null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.width) && void 0 !== Ex ? Ex : 0,
          Bx = null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.height) && void 0 !== Hx ? Hx : 0;
        if (vx <= 0 || Bx <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const ox = window.innerWidth / window.innerHeight,
          fx = function(xx, Ex) {
            const Hx = Math.max(xx, Ex);
            return Hx < 1400 ? Math.pow(1400 / Hx, .45) : 1
          }(vx, Bx),
          cx = this.sent;
        if (cx && Math.abs(ox / cx.aspect - 1) < .02 && Math.abs(fx / cx.tagScale - 1) < .02) return;
        this.sent = {
          aspect: ox,
          tagScale: fx
        };
        const Tx = {
          santaViewAspect: ox,
          santaTagScale: fx
        };
        this.api.sendMessageToServer("secretSantaView", Tx)
      }
    }
    var UH = Hx(64599),
      kH = Hx(64604),
      MH = Hx(40546);
    const JH = [{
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
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      eH = (0, rx.memo)((function() {
        const {
          t: xx
        } = (0, px.J)();
        return (0, Jx.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [JH.map((Ex => {
            let {
              icon: Hx,
              title: Kx,
              line: rx,
              points: vx
            } = Ex;
            return (0, Jx.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Jx.jsx)(oE.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Jx.jsx)(Ox.c, {
                  name: Hx
                })
              }), (0, Jx.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Jx.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: xx(Kx)
                }), (0, Jx.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: xx(rx, {
                    points: vx
                  })
                })]
              })]
            }, Kx)
          })), (0, Jx.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Jx.jsx)(Ox.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, Jx.jsx)("span", {
              children: xx("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      mH = "secretSantaIntroShown";
    class LH {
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
        const Ex = performance.now(),
          Hx = this.snowAlpha(Ex);
        if ("off" === this.stage) {
          if (!(Hx >= 1 && (!xx || Ex < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Ex)
        }
        const Kx = Math.min(1, (Ex - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Hx >= 1) return void this.draw(Kx);
          if (!(Ex < this.armedUntil)) return Hx > 0 ? void this.draw(Kx * Hx) : (this.setStage("off", Ex), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Ex, Kx)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Ex)), this.snowCleared ||= Hx <= 0, !(Ex >= this.introUntil || this.snowCleared && Hx > 0)) return void this.draw(Kx);
          this.fadeOut(Ex, this.drawn)
        }
        const rx = this.outFrom * (1 - (Ex - this.stageAt) / 200);
        rx <= 0 && this.setStage("off", Ex), this.draw(Math.max(0, rx))
      }
      closable(xx) {
        return "intro" === this.stage && xx - this.stageAt >= 1e3
      }
      setStage(xx, Ex) {
        this.stage = xx, this.stageAt = Ex, this.drawClosable(!1)
      }
      startIntro(xx, Ex) {
        const Hx = this.introCount();
        Tx.j.setItem(mH, Hx + 1), this.introUntil = xx + (Hx < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", xx), this.stageAt = xx - 300 * Ex
      }
      fadeOut(xx, Ex) {
        this.outFrom = Math.max(0, Ex), this.setStage("out", xx)
      }
      introCount() {
        var xx;
        return null !== (xx = Tx.j.getItem(mH)) && void 0 !== xx ? xx : 0
      }
      snowAlpha(xx) {
        var Ex, Hx, Kx, rx;
        (null === (Ex = this.fade) || void 0 === Ex || !Ex.isConnected) && xx - this.fadeLookedAt >= 250 && (this.fadeLookedAt = xx, this.fade = document.querySelector(`[${MH.d}]`));
        const vx = null === (Hx = this.fade) || void 0 === Hx ? void 0 : Hx.style;
        if (!vx || "none" === vx.display) return 0;
        const Bx = null !== (Kx = null === (rx = vx.backgroundColor.match(/\d+/g)) || void 0 === rx ? void 0 : rx.slice(0, 3).map(Number)) && void 0 !== Kx ? Kx : [];
        return 3 === Bx.length && Bx.every((xx => xx >= 200)) && Number(vx.opacity) || 0
      }
      draw(xx) {
        const Ex = Math.round(100 * xx) / 100;
        this.element && Ex !== this.drawn && (this.drawn = Ex, this.element.style.opacity = String(Ex), this.element.style.display = Ex > 0 ? "flex" : "none")
      }
      drawClosable(xx) {
        this.element && xx !== this.drawnClosable && (this.drawnClosable = xx, this.element.classList.toggle("Closable", xx))
      }
    }
    const OH = (0, rx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const {
          t: Hx
        } = (0, px.J)(), {
          isTouchScreen: Kx
        } = (0, fx.j)(["isTouchScreen"]), vx = (0, cx.z)();
        return (0, rx.useEffect)((() => {
          const xx = () => {
            Ex.close()
          };
          return window.addEventListener("pointerdown", xx, !0), () => {
            window.removeEventListener("pointerdown", xx, !0)
          }
        }), [Ex]), (0, Jx.jsx)("div", {
          ref: Ex.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Jx.jsxs)(oE.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Jx.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Jx.jsx)(Ox.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Hx("secretSantaHud:titleName")]
            }), (0, Jx.jsx)(eH, {}), !vx && (0, Jx.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Jx.jsx)(Ox.c, {
                name: Kx ? "hand-back-point-up" : "computer-mouse"
              }), Hx(Kx ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      WH = "SecretSantaMode";

    function iH(xx) {
      document.body.classList.toggle("SecretSantaPodium", xx)
    }
    const zH = function(xx, Ex, Hx, Kx) {
      let {
        localPlayerId: Bx
      } = Kx;
      const ox = new kx((() => {
          var xx;
          null === (xx = hx) || void 0 === xx || xx.wrapStarted()
        })),
        fx = new LH,
        cx = [0, 0, 0];
      let Tx = null,
        px = null,
        hx = null,
        Px = null,
        Zx = null,
        jx = null,
        Yx = null,
        Sx = null;
      const dx = xx => {
          Tx && null !== xx && xx !== Bx && !Sx && (Sx = {
            target: xx,
            at: performance.now(),
            first: null
          })
        },
        Gx = (xx, Ex) => {
          Sx = null, ox.pressGift(xx.at, Ex)
        },
        ux = (xx, Ex, Hx) => {
          const Kx = [0, 0, 0];
          Hx && xx.readDrawnPosition(Ex.target, Kx) ? Ex.first ? Gx(Ex, function(xx, Ex, Hx, Kx) {
            const rx = Hx[0] - xx[0],
              vx = Hx[1] - xx[1],
              Bx = Hx[2] - xx[2],
              ox = Math.hypot(rx, vx, Bx);
            return 0 === ox || Kx <= 0 ? {
              distance: ox,
              awaySpeed: 0
            } : {
              distance: ox,
              awaySpeed: (rx * (Hx[0] - Ex[0]) + vx * (Hx[1] - Ex[1]) + Bx * (Hx[2] - Ex[2])) / ox / Kx
            }
          }(Hx, Ex.first.pos, Kx, (performance.now() - Ex.first.at) / 1e3)) : Ex.first = {
            pos: Kx,
            at: performance.now()
          } : Gx(Ex, null)
        };
      return {
        onCreate: xx => {
          Tx = xx, document.body.classList.add(WH), hx = new VH(xx, Bx), Px = new UH.e(xx, kH.d), Zx = new IH(xx), jx = new yH(xx);
          const Ex = new KE(xx, (Ex => {
            const Hx = {
              santaGiveTarget: Ex
            };
            xx.sendMessageToServer("secretSantaGive", Hx), dx(Ex)
          }));
          Yx = Ex, px = (0, vx.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(EH, {
            controller: ox
          }), (0, rx.createElement)(Nx, {
            controller: ox,
            aim: Ex
          }), (0, rx.createElement)(mx, {
            controller: ox
          }), (0, rx.createElement)(OH, {
            controller: fx
          })))
        },
        onClose: () => {
          var xx, Ex, Hx, Kx, rx;
          document.body.classList.remove(WH), iH(!1), null === (xx = px) || void 0 === xx || xx(), px = null, ox.dispose(), null === (Ex = hx) || void 0 === Ex || Ex.dispose(), hx = null, null === (Hx = Px) || void 0 === Hx || Hx.dispose(), Px = null, Zx = null, null === (Kx = jx) || void 0 === Kx || Kx.dispose(), jx = null, null === (rx = Yx) || void 0 === rx || rx.dispose(), Yx = null, Tx = null
        },
        onPlayerAltAction: (xx, Ex, Hx, Kx, rx, vx) => {
          dx(vx)
        },
        onPlayerAttackEntity: (xx, Ex) => {
          dx(Ex)
        },
        onAfterRender: (xx, Ex) => {
          var Hx, Kx, rx, vx, px;
          const jx = null !== (Hx = Tx) && void 0 !== Hx && Hx.readDrawnPosition(Bx, cx) ? cx : null;
          Sx && Tx && ux(Tx, Sx, jx), null === (Kx = Yx) || void 0 === Kx || Kx.frame(Ex, jx, ox.getView().naughtyEndsAt > performance.now()), ox.frame(Ex.cameraHeading, jx), null === (rx = hx) || void 0 === rx || rx.frame(Ex), null === (vx = Px) || void 0 === vx || vx.onAfterRender(Ex.cameraPosition), null === (px = Zx) || void 0 === px || px.frame(jx), fx.frame(ox.getView().shown)
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          var Hx;
          if ("secretSantaHint" === xx) ox.receiveHint(Ex), null === (Hx = hx) || void 0 === Hx || Hx.receiveHint(Ex);
          else if ("secretSantaStatus" === xx) {
            var Kx;
            ox.receiveStatus(Ex), null === (Kx = hx) || void 0 === Kx || Kx.receiveStatus(Ex)
          } else if ("secretSantaWrap" === xx) {
            Sx && Gx(Sx, null);
            const {
              santaWrapMs: xx,
              santaWrapDone: Hx
            } = Ex;
            ox.receiveWrap(xx, Hx)
          } else if ("secretSantaMarket" === xx) {
            var rx;
            null === (rx = hx) || void 0 === rx || rx.reset(), ox.receiveMarket(Ex)
          } else if ("secretSantaBells" === xx) {
            var vx;
            const {
              santaBellsLevel: xx
            } = Ex;
            ox.receiveBells(xx), null === (vx = hx) || void 0 === vx || vx.setBells(xx)
          } else if ("secretSantaFx" === xx) {
            var Bx;
            const xx = Ex;
            "toTunnel" === xx.santaFxKind && ox.snowBlink(), null === (Bx = hx) || void 0 === Bx || Bx.receiveFx(xx)
          } else if ("secretSantaTip" === xx) ox.tips.Lp(Ex.santaTipMoment);
          else if ("secretSantaFlyover" === xx) {
            var cx, px;
            if (null === (cx = Zx) || void 0 === cx || cx.Lp(Ex), fx.receiveFlyover(Ex.santaFlyoverWaitMs), fx.isFirstMatches()) null === (px = Tx) || void 0 === px || px.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === xx) {
            const {
              santaPodiumShown: xx
            } = Ex;
            var Px;
            if (iH(xx), !xx) null === (Px = jx) || void 0 === Px || Px.resend()
          }
        }
      }
    }
  },
  64724: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => rx
    });
    var Kx = Hx(468);
    const rx = (0, Kx.Cb)([0, 0, -1]),
      vx = [{
        name: "S",
        bearing: (0, Kx.Cb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Kx.Cb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: rx
      }, {
        name: "W",
        bearing: (0, Kx.Cb)([1, 0, 0])
      }]
  },
  64728: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      c: () => vx
    });
    var Kx = Hx(64724);

    function rx(xx, Ex, Hx) {
      return [100 * (Hx.mapMaxX - xx) / (Hx.mapMaxX - Hx.mapMinX), 100 * (Ex - Hx.mapMinZ) / (Hx.mapMaxZ - Hx.mapMinZ)]
    }

    function vx(xx, Ex, Hx, vx) {
      const [Bx, ox] = rx(xx, Ex, vx), fx = Kx.f - Hx;
      return {
        rotation: fx,
        transform: `rotate(${fx}rad) translate(-${Bx}%, -${ox}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);