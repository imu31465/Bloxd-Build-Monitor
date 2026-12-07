export const id = 30;
export const ids = [30];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  39974: (xx, px, gx) => {
    gx.d(px, {
      e: () => Hx,
      g: () => Lx,
      k: () => Tx,
      m: () => nx,
      p: () => ox
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(4462),
      Fx = gx(475),
      fx = gx(3876),
      zx = gx(5521),
      kx = gx(32),
      sx = gx(2431),
      ax = gx(47),
      wx = gx(2473),
      Nx = gx(24),
      lx = gx(2363),
      Ix = gx(1715),
      cx = gx(11177),
      vx = gx(2395),
      dx = gx(1429),
      Yx = gx(39981),
      qx = gx(1526);
    const hx = 7e3;

    function nx() {
      const {
        loadingOverlayVisible: xx,
        openInGameMenuName: px,
        openEverythingMenuName: gx
      } = (0, Nx.p)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Zx = (0, zx.c)();
      return xx || null !== px || null !== gx || Zx
    }

    function ox(xx, px, gx) {
      const Px = (0, Zx.useRef)(gx);
      Px.current = gx;
      const Ux = (0, Zx.useRef)({
        card: xx,
        ms: 0
      });
      (0, Zx.useEffect)((() => {
        if (px || null === xx) return;
        Ux.current.card !== xx && (Ux.current = {
          card: xx,
          ms: 0
        });
        const gx = Ux.current,
          Zx = performance.now(),
          bx = setTimeout((() => {
            Px.current()
          }), hx - gx.ms);
        return () => {
          clearTimeout(bx), gx.ms += performance.now() - Zx
        }
      }), [px, xx])
    }
    const Lx = (0, Zx.memo)((function() {
      const {
        isTouchScreen: xx
      } = (0, Nx.p)(["isTouchScreen"]), px = (0, Ix.w)();
      (0, bx.c)();
      const gx = (0, fx.p)("showBasicMovementControls"),
        [Px, zx] = (0, Zx.useState)("movement"),
        sx = "movement" === Px,
        wx = px && !1 !== gx;
      (0, Zx.useEffect)((() => {
        "padActions" !== Px || wx || zx("done")
      }), [Px, wx]);
      const lx = nx();
      ox("done" === Px ? null : Px, lx, (() => {
        zx("movement" === Px && (0, Ix.j)() ? "padActions" : "done")
      }));
      const cx = ax.e.getItem(Fx.Eb) > 2,
        vx = (!xx || px) && sx && !1 !== gx,
        dx = "padActions" === Px && wx,
        hx = (0, Zx.useRef)(null);
      (0, Yx.d)(!cx && !lx && vx, hx), (0, Yx.d)(!cx && !lx && dx);
      const Lx = !cx && vx;
      return (0, Zx.useEffect)((() => {
        Lx && !lx && kx.m.Ak("controlsTutorialShown", "movement")
      }), [Lx, lx]), cx ? (0, qx.jsx)(Bx, {
        showingMovementControls: !1
      }) : (0, qx.jsxs)(qx.Fragment, {
        children: [vx ? (0, qx.jsxs)("div", {
          ref: hx,
          className: Ux()("ControlsTutorialDiv", {
            Covered: lx
          }),
          children: [(0, qx.jsx)(Tx, {}), (0, qx.jsx)(Hx, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, qx.jsx)(Hx, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, dx && (0, qx.jsx)(Cx, {
          covered: lx
        }), (0, qx.jsx)(Bx, {
          showingMovementControls: "done" !== Px
        })]
      })
    }));

    function Tx() {
      const xx = (0, Ix.w)();
      return (0, qx.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, qx.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), xx && (0, qx.jsx)(lx.c, {
          noaAction: "forward"
        }), !xx && (0, qx.jsxs)(qx.Fragment, {
          children: [(0, qx.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, qx.jsx)(lx.c, {
              noaAction: "forward"
            })
          }), (0, qx.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, qx.jsx)(lx.c, {
              noaAction: "left"
            }), (0, qx.jsx)(lx.c, {
              noaAction: "backward"
            }), (0, qx.jsx)(lx.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Cx(xx) {
      let {
        covered: px
      } = xx;
      const {
        t: gx
      } = (0, dx.D)(), Zx = (0, fx.p)("useInventory");
      return (0, qx.jsxs)("div", {
        className: Ux()("ControlsTutorialDiv", {
          Covered: px
        }),
        children: [(0, qx.jsx)(Hx, {
          header: gx("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, qx.jsx)(Hx, {
          header: gx("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Zx && (0, qx.jsx)(Hx, {
          header: gx("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, qx.jsx)(Hx, {
          header: gx("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Hx(xx) {
      let {
        header: px,
        noaAction: gx
      } = xx;
      return (0, qx.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, qx.jsx)("div", {
          className: "KeyHeader",
          children: px
        }), (0, qx.jsx)(lx.c, {
          noaAction: gx
        })]
      })
    }

    function Bx(xx) {
      let {
        showingMovementControls: px
      } = xx;
      const {
        isTouchScreen: gx
      } = (0, Nx.p)(["isTouchScreen"]), Px = (0, Ix.w)(), Ux = (0, vx.e)("OpenShop"), [bx, Fx] = (0, Zx.useState)(!1), zx = `SeenShopControls|${(0,wx.f)("connectedGame",(xx=>xx.gameNameWithVariation))}`, lx = () => (!(0, Ix.j)() || null !== (0, cx.e)("OpenShop")) && !ax.e.getItem(zx) && sx.d.get("shopInfo") && !px, dx = () => (Fx(!0), ax.e.setItem(zx, !0), (0, Ix.j)() || kx.m.Ak("showShopTouchTutorial"), setTimeout((() => {
        Fx(!1)
      }), 7e3));
      (0, Zx.useEffect)((() => {
        let xx;
        const px = kx.m.subscribe("showShopTutorial", (() => {
          lx() && (xx = dx())
        }));
        return () => {
          clearTimeout(xx), kx.m.unsubscribe(px)
        }
      }), [px]);
      const Yx = (0, Zx.useRef)();
      return (0, fx.m)("currencyAmounts", (xx => {
        if (lx()) {
          let gx = !1;
          const Zx = sx.d.get("shopInfo");
          for (const Px in Zx) {
            for (const Ux in Zx[Px].items) {
              var px;
              const bx = Zx[Px].items[Ux];
              if (void 0 !== bx.currency && xx[bx.currency] && bx.cost <= xx[bx.currency].amount && (null === (px = bx.hidden) || void 0 === px || !px)) {
                gx = !0;
                break
              }
            }
            if (gx) break
          }
          gx && (Yx.current = dx())
        }
      })), (0, Zx.useEffect)((() => () => {
        clearTimeout(Yx.current)
      }), [px]), !bx || Px && !Ux ? null : (0, qx.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: gx && !Px ? null : (0, qx.jsx)(Hx, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40180: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      d: () => Nx,
      e: () => dx,
      g: () => cx,
      i: () => vx,
      j: () => Ix,
      k: () => wx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(40174),
      Fx = gx(32),
      fx = gx(3851),
      zx = gx(1802),
      kx = gx(5451),
      sx = gx(40187),
      ax = gx(1526);

    function wx(xx, px) {
      const gx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => (bx.i.set(xx, gx.current, px), () => {
        bx.i.set(xx, null)
      })), [xx, px]), gx
    }
    const Nx = {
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
      lx = (0, Zx.forwardRef)((function(xx, px) {
        let {
          slot: gx,
          canvasZone: Px = !1,
          lit: bx = !1,
          label: fx,
          className: zx,
          children: sx,
          ...wx
        } = xx;
        return (0, Zx.useEffect)((() => (Fx.m.Ak(kx.e), () => {
          Fx.m.Ak(kx.e)
        })), []), (0, ax.jsx)("div", {
          ref: px,
          className: Ux()("TouchKeyHit", `TouchSlot${gx}`, zx, {
            CanvasZone: Px
          }),
          ...wx,
          children: (0, ax.jsxs)("div", {
            className: Ux()("TouchKey", {
              Lit: bx,
              Labelled: void 0 !== fx
            }),
            children: [sx, void 0 !== fx && (0, ax.jsx)("span", {
              className: "TouchKeyLabel",
              children: fx
            })]
          })
        })
      }));

    function Ix(xx, px) {
      (0, Zx.useEffect)((() => () => {
        px.current && (px.current = !1, (0, fx.F)(xx, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function cx(xx) {
      const px = px => gx => {
        (0, zx.f)(gx.currentTarget, px), xx(px, gx.nativeEvent)
      };
      return {
        onPointerDown: px(!0),
        onPointerUp: px(!1),
        onPointerCancel: px(!1)
      }
    }

    function vx(xx, px) {
      const gx = (0, Zx.useRef)(!1);
      Ix(xx, gx);
      const Px = (0, Zx.useRef)(null),
        Ux = (px, Zx) => {
          px && gx.current && (0, fx.F)(xx, !1, Zx), gx.current = px, (0, fx.F)(xx, px, Zx)
        },
        bx = () => {
          gx.current && (Px.current && (0, zx.f)(Px.current, !1), Ux(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Zx.useEffect)((() => {
        px || bx()
      }), [px]);
      const Fx = (0, sx.d)(bx, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Px,
        handlers: {
          ...Fx,
          ...cx(Ux)
        }
      }
    }

    function dx(xx, px) {
      return xx.filter((xx => null !== xx)).slice(0, px.length).map(((xx, gx) => {
        const Px = px[gx];
        return (0, ax.jsx)(Zx.Fragment, {
          children: xx.render(Px)
        }, `${xx.id}:${Px}`)
      }))
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  39981: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => Fx,
      h: () => zx
    });
    var Zx = gx(74);
    const Px = new Set,
      Ux = new Set;

    function bx() {
      for (const xx of Ux) xx()
    }

    function Fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Zx.useEffect)((() => xx ? function() {
        const xx = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Px.add(xx), bx(), () => {
          Px.delete(xx) && bx()
        }
      }(px) : void 0), [xx, px]), (0, Zx.useEffect)((() => {
        xx && bx()
      }), [xx, gx])
    }

    function fx() {
      const xx = [];
      for (const {
          element: gx
        }
        of Px) {
        var px;
        if (null === gx) return {
          anywhere: !0,
          boxes: []
        };
        const Zx = null === (px = gx.current) || void 0 === px ? void 0 : px.getBoundingClientRect();
        Zx && Zx.width > 0 && xx.push(Zx)
      }
      return {
        anywhere: !1,
        boxes: xx
      }
    }

    function zx(xx) {
      return Ux.add(xx), () => {
        Ux.delete(xx)
      }
    }
  },
  40187: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(74);
    const Px = new Set;

    function Ux(xx) {
      const px = new Set(Array.from(xx.touches, (xx => xx.identifier)));
      for (const gx of Px) {
        for (const xx of gx.ids) px.has(xx) || gx.ids.delete(xx);
        if (0 === gx.ids.size) {
          Px.delete(gx);
          gx.pressesOnPointerDown && "touchstart" === xx.type && Array.from(xx.changedTouches).some((xx => xx.target instanceof Node && gx.element.contains(xx.target))) || gx.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Fx of ["touchstart", "touchmove"]) window.addEventListener(Fx, Ux, {
        capture: !0,
        passive: !0
      });

    function bx(xx) {
      let {
        pressesOnPointerDown: px = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gx = (0, Zx.useRef)(xx);
      gx.current = xx;
      const Ux = (0, Zx.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: px,
        release: () => {
          gx.current()
        }
      });
      (0, Zx.useEffect)((() => {
        const xx = Ux.current;
        return () => {
          Px.delete(xx), xx.ids.clear()
        }
      }), []);
      const bx = xx => {
        const px = Ux.current;
        for (const gx of Array.from(xx.changedTouches)) px.ids.delete(gx.identifier);
        0 === px.ids.size && Px.delete(px)
      };
      return {
        onTouchStart: xx => {
          const px = Ux.current;
          px.element = xx.currentTarget;
          for (const gx of Array.from(xx.changedTouches)) gx.target instanceof Node && xx.currentTarget.contains(gx.target) && px.ids.add(gx.identifier);
          px.ids.size > 0 && Px.add(px)
        },
        onTouchEnd: bx,
        onTouchCancel: bx
      }
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  40219: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Px,
      e: () => Ux
    });
    var Zx = gx(74);

    function Px(xx) {
      return Fx(xx, fx)
    }

    function Ux(xx) {
      return Fx(xx, zx)
    }

    function bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Fx(xx, px) {
      const [, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (0 === xx) return;
        const Zx = window.setInterval((() => {
          const Zx = px(xx);
          gx((px => (null === px || void 0 === px ? void 0 : px.endsAt) === xx && px.value === Zx ? px : {
            endsAt: xx,
            value: Zx
          }))
        }), 250);
        return () => {
          window.clearInterval(Zx)
        }
      }), [xx, px]), px(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function zx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  11177: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => zx,
      h: () => sx,
      i: () => kx,
      k: () => fx,
      l: () => wx
    });
    var Zx = gx(32),
      Px = gx(2404),
      Ux = gx(1727),
      bx = gx(1715);
    const Fx = xx => {
        var px, gx;
        return (0, bx.j)() && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getGlyphForNoaAction(xx)) && void 0 !== px ? px : null
      },
      fx = "controllerGlyph:",
      zx = xx => {
        var px, gx;
        return null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconName(xx)) && void 0 !== px ? px : `${fx}xbox/${xx}`
      },
      kx = xx => xx.startsWith(fx),
      sx = xx => {
        var px, gx;
        return kx(xx) && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconUrl(xx)) && void 0 !== px ? px : null
      },
      ax = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bx.d, Px.c, Px.b],
      wx = xx => {
        const px = ax.map((px => Zx.m.subscribe(px, xx)));
        return () => {
          for (const xx of px) Zx.m.unsubscribe(xx)
        }
      }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  42192: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      g: () => Px
    });
    var Zx = gx(488);
    const Px = (0, Zx.Mb)([0, 0, -1]),
      Ux = [{
        name: "S",
        bearing: (0, Zx.Mb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Zx.Mb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Px
      }, {
        name: "W",
        bearing: (0, Zx.Mb)([1, 0, 0])
      }]
  },
  42184: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(42192);

    function Px(xx, px, gx) {
      return [100 * (gx.mapMaxX - xx) / (gx.mapMaxX - gx.mapMinX), 100 * (px - gx.mapMinZ) / (gx.mapMaxZ - gx.mapMinZ)]
    }

    function Ux(xx, px, gx, Ux) {
      const [bx, Fx] = Px(xx, px, Ux), fx = Zx.g - gx;
      return {
        rotation: fx,
        transform: `rotate(${fx}rad) translate(-${bx}%, -${Fx}%)`
      }
    }
  },
  42206: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Ux
    });
    const Zx = 1 / .6,
      Px = {
        kind: "smokePuff"
      };
    class Ux {
      constructor(xx, px, gx) {
        this.style = xx, this.capacity = px, this.half = gx, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(xx, px, gx) {
        let Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return gx !== this.lastFrame && (this.lastFrame = gx, this.hidden || (this.particles || (this.particles = xx.createParticles(function(xx, px) {
          var gx;
          const [
            [Ux, bx, Fx],
            [fx, zx, kx]
          ] = xx.colours, [sx, ax] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (gx = xx.texture) && void 0 !== gx ? gx : xx.soft ? Px : "square_particle",
            capacity: px,
            minLifeTime: xx.life[0] / Zx,
            maxLifeTime: xx.life[1] / Zx,
            minEmitPower: xx.power[0] * Zx,
            maxEmitPower: xx.power[1] * Zx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Zx * Zx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ux, bx, Fx, sx],
              maxColor: [fx, zx, kx, ax]
            }, {
              timeFraction: 1,
              minColor: [Ux, bx, Fx, 0],
              maxColor: [fx, zx, kx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: px,
          half: this.half
        })), this.particles.moveTo(px, this.half), this.particles.emit(Ux)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  43345: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(110);
    class Px {
      constructor(xx, px) {
        this.api = xx, this.style = px, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Zx.isMobile)() ? px.touch : px.desktop;
        const {
          half: gx,
          low: Px,
          high: Ux
        } = px.box;
        this.boxHalfExtents = [gx, (Ux - Px) / 2, gx]
      }
      onAfterRender(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = performance.now(),
          Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250) / 1e3;
        this.lastMs = gx;
        const {
          half: Px,
          low: Ux,
          high: bx
        } = this.style.box, Fx = Math.hypot(xx[0] - this.last[0], xx[1] - this.last[1], xx[2] - this.last[2]) > Px;
        if (this.last[0] = xx[0], this.last[1] = xx[1], this.last[2] = xx[2], Fx && this.dispose(), (Fx || gx >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = gx + 250, this.roofed = this.hasRoof(xx)), !this.api.particlesEnabled()) return void this.dispose();
        const fx = this.tier.perS * px;
        if (this.roofed || fx <= 0) return void(this.budget = 0);
        const zx = this.at;
        let kx;
        zx[0] = xx[0], zx[1] = xx[1] + (Ux + bx) / 2, zx[2] = xx[2], this.system ? (this.budget = Math.min(this.budget + fx * Zx, fx / 4), kx = Math.floor(this.budget), this.budget -= kx) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: zx,
          half: this.boxHalfExtents
        }), kx = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), kx > 0 && (this.system.moveTo(zx, this.boxHalfExtents), this.system.emit(kx))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var xx;
        null === (xx = this.system) || void 0 === xx || xx.dispose(), this.system = null
      }
      hasRoof(xx) {
        let [px, gx, Zx] = xx;
        const Px = Math.floor(px),
          Ux = Math.floor(Zx);
        let bx = 0;
        for (let Fx = Math.floor(gx) + 1; Fx <= Math.floor(gx) + this.style.box.high; Fx++)
          if (bx = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Px, Fx, Ux)) ? bx + 1 : 0, bx >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43348: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      d: () => fx
    });
    var Zx = gx(3595),
      Px = gx(42206);

    function Ux(xx, px, gx, Zx) {
      let [Px, Ux, bx] = xx;
      return [{
        timeFraction: 0,
        minColor: [Px, Ux, bx, 0]
      }, {
        timeFraction: gx,
        minColor: [Px, Ux, bx, px]
      }, {
        timeFraction: Zx,
        minColor: [Px, Ux, bx, px]
      }, {
        timeFraction: 1,
        minColor: [Px, Ux, bx, 0]
      }]
    }
    const bx = [8, 12],
      Fx = .3,
      fx = {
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
          minLifeTime: bx[0] / Px.c,
          maxLifeTime: bx[1] / Px.c,
          minEmitPower: 1.1 * Px.c * .8,
          maxEmitPower: 1.1 * Px.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Fx, -1, Fx],
          colorGradients: Ux([245, 250, 255], .9, .12, .85),
          blendMode: Zx.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      zx = [.9, 1.2],
      kx = [.04, .1],
      sx = {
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
          minLifeTime: zx[0] / Px.c,
          maxLifeTime: zx[1] / Px.c,
          minEmitPower: 14 * Px.c * .9,
          maxEmitPower: 14 * Px.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [kx[0], -1, kx[0]],
          dir2: [kx[1], -1, kx[1]],
          colorGradients: Ux([190, 210, 235], .6, .08, .9),
          blendMode: Zx.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  40174: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => ax,
      i: () => cx,
      m: () => zx
    });
    var Zx = gx(24),
      Px = gx(3846),
      Ux = gx(3851),
      bx = gx(3859),
      Fx = gx(3995),
      fx = gx(32);

    function zx(xx, px) {
      return (!(0, bx.b)() || 0 === xx && 0 === px) && (0, Ux.B)(Px.i.Joystick, 0, xx, px, 0)
    }
    const kx = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function sx(xx) {
      return xx.classList.contains("TouchKeyHit") && wx() ? null : xx.firstElementChild
    }

    function ax(xx) {
      return xx.classList.contains("TouchKeyHit") && !xx.classList.contains("CanvasZone") ? {
        whole: !wx(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Nx(sx(xx))
      }
    }

    function wx() {
      return document.documentElement.classList.contains(Fx.p)
    }

    function Nx(xx) {
      return !(xx instanceof HTMLElement) || xx.offsetWidth <= 0 || xx.offsetHeight <= 0 ? null : {
        width: xx.offsetWidth,
        height: xx.offsetHeight
      }
    }

    function lx(xx, px) {
      const gx = xx => Math.min(65535, Math.round(4 * xx));
      return (gx(xx) | gx(px) << 16) >>> 0
    }

    function Ix(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2,
        radius: Math.min(xx.width, xx.height) / 2
      }
    }
    const cx = new class {
      constructor(xx) {
        this.write = xx, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        px ? this.elements.set(xx, {
          element: px,
          hidden: gx
        }) : this.elements.delete(xx), this.measureOne(xx)
      }
      measure() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = xx.left, this.canvasTop = xx.top;
        for (const px of this.elements.keys()) this.measureOne(px)
      }
      hitZone(xx, px) {
        let gx = null,
          Zx = 1;
        for (const Px of this.elements.keys()) {
          const Ux = this.shown(Px);
          if (!Ux) continue;
          const {
            rect: bx,
            element: Fx
          } = Ux, fx = Ix(bx), zx = Math.max(0, bx.width / 2 - fx.radius), kx = Math.max(0, bx.height / 2 - fx.radius), ax = Math.max(0, Math.abs(xx - fx.x) - zx), wx = Math.max(0, Math.abs(px - fx.y) - kx), lx = Fx.firstElementChild;
          let cx = Math.hypot(ax, wx) / fx.radius;
          const vx = Nx(sx(Fx));
          vx && (cx = Math.min(cx, Math.max(2 * Math.abs(xx - fx.x) / vx.width, 2 * Math.abs(px - fx.y) / vx.height))), cx < Zx && (gx = {
            code: Px,
            element: Fx,
            key: lx,
            ...fx
          }, Zx = cx)
        }
        return gx
      }
      measureOne(xx) {
        const px = this.shown(xx);
        if (!px) return void this.write(Px.i.TouchZone, xx, 0, 0, 0);
        const {
          rect: gx,
          element: Zx
        } = px, Ux = Ix(gx);
        this.write(Px.i.TouchZone, xx, Ux.x - this.canvasLeft, Ux.y - this.canvasTop, lx(gx.width, gx.height));
        const bx = Nx(sx(Zx));
        this.write(Px.i.TouchZone, 256 | xx, 0, 0, bx ? lx(bx.width, bx.height) : 0)
      }
      shown(xx) {
        const px = this.elements.get(xx),
          gx = Zx.e.get("worldPanelHud");
        if (!px || px.hidden || "none" === gx) return null;
        const Px = px.element.getBoundingClientRect();
        return Px.width <= 0 || Px.height <= 0 ? null : {
          rect: Px,
          element: px.element
        }
      }
    }(Ux.B);
    (0, fx.n)(Fx.h, (() => {
      cx.measure()
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);