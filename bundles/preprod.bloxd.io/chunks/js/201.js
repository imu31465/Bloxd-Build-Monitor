export const id = 201;
export const ids = [201];
export const modules = {
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  66727: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      Smp2OnboardingUi: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(64324),
      ox = Hx(30),
      fx = Hx(40687),
      cx = Hx(3779),
      Tx = Hx(2557),
      px = Hx(1475),
      hx = Hx(4921),
      Px = Hx(25),
      Zx = Hx(64316),
      jx = Hx(1482);

    function Yx(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = function(xx) {
          const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
          return (0, Kx.useEffect)((() => {
            const Ex = ox.l.subscribe(Zx.c, (xx => {
              Hx(xx)
            }));
            return Hx(xx.get()), () => {
              ox.l.unsubscribe(Ex)
            }
          }), [xx]), Ex
        }(Ex),
        rx = (0, hx.b)(),
        {
          openInGameMenuName: vx,
          openEverythingMenuName: Bx
        } = (0, Px.j)(["openInGameMenuName", "openEverythingMenuName"]),
        Yx = !rx && null === vx && null === Bx;
      (0, Kx.useEffect)((() => {
        Ex.setShowing(Yx)
      }), [Ex, Yx]);
      const dx = Boolean(Hx.path);
      return (0, Kx.useEffect)((() => {
        if (dx) return (0, cx.c)()
      }), [dx]), Yx ? (0, jx.jsxs)(jx.Fragment, {
        children: [Hx.path && (0, jx.jsx)(fx.g, {
          placement: "topRight",
          children: (0, jx.jsx)(Sx, {
            path: Hx.path
          })
        }), Hx.reward && (0, jx.jsxs)(px.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Zx.f}ms`
          },
          children: [(0, jx.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, jx.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, jx.jsx)(Tx.e, {
              itemName: Hx.reward.icon,
              amount: 1
            })
          }), (0, jx.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, jx.jsx)("strong", {
              children: Hx.reward.title
            }), (0, jx.jsx)("span", {
              children: Hx.reward.text
            })]
          })]
        }, Hx.reward.id)]
      }) : null
    }

    function Sx(xx) {
      let {
        path: Ex
      } = xx;
      const Hx = Ex.steps[Ex.step],
        Kx = (0, Bx.k)(Hx);
      return (0, jx.jsxs)(px.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, jx.jsx)("span", {
          className: "Smp2PathTitle",
          children: Ex.title
        }), (0, jx.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Ex.steps.map(((xx, Hx) => (0, jx.jsx)("span", {
            className: vx()("Smp2PathSegment", {
              Filled: Hx < Ex.step,
              Current: Hx === Ex.step
            })
          }, xx.key)))
        }), (0, jx.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, jx.jsx)(px.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, jx.jsx)(Tx.e, {
              itemName: Hx.icon,
              amount: 1
            })
          }), (0, jx.jsx)("span", {
            className: "Smp2PathStepText",
            children: Hx.text
          }), Kx > 1 && (0, jx.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Ex.progress, "/", Kx]
          })]
        }, `${Ex.step}`)]
      })
    }
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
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

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);