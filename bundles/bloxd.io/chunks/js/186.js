export const id = 186;
export const ids = [186];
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
  57171: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Smp2OnboardingUi: () => lx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(43138),
      Fx = gx(32),
      fx = gx(40193),
      zx = gx(3657),
      kx = gx(2556),
      sx = gx(4667),
      ax = gx(24),
      wx = gx(43130),
      Nx = gx(1526);

    function lx(xx) {
      let {
        store: px
      } = xx;
      const gx = function(xx) {
          const [px, gx] = (0, Zx.useState)((() => xx.get()));
          return (0, Zx.useEffect)((() => {
            const px = Fx.m.subscribe(wx.e, (xx => {
              gx(xx)
            }));
            return gx(xx.get()), () => {
              Fx.m.unsubscribe(px)
            }
          }), [xx]), px
        }(px),
        Px = (0, sx.c)(),
        {
          openInGameMenuName: Ux,
          openEverythingMenuName: bx
        } = (0, ax.p)(["openInGameMenuName", "openEverythingMenuName"]),
        lx = !Px && null === Ux && null === bx;
      (0, Zx.useEffect)((() => {
        px.setShowing(lx)
      }), [px, lx]);
      const cx = Boolean(gx.path);
      return (0, Zx.useEffect)((() => {
        if (cx) return (0, zx.d)()
      }), [cx]), lx ? (0, Nx.jsxs)(Nx.Fragment, {
        children: [gx.path && (0, Nx.jsx)(fx.g, {
          placement: "topRight",
          children: (0, Nx.jsx)(Ix, {
            path: gx.path
          })
        }), gx.reward && (0, Nx.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${wx.h}ms`
          },
          children: [(0, Nx.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Nx.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Nx.jsx)(kx.d, {
              itemName: gx.reward.icon,
              amount: 1
            })
          }), (0, Nx.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Nx.jsx)("strong", {
              children: gx.reward.title
            }), (0, Nx.jsx)("span", {
              children: gx.reward.text
            })]
          })]
        }, gx.reward.id)]
      }) : null
    }

    function Ix(xx) {
      let {
        path: px
      } = xx;
      const gx = px.steps[px.step],
        Zx = (0, bx.k)(gx);
      return (0, Nx.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Nx.jsx)("span", {
          className: "Smp2PathTitle",
          children: px.title
        }), (0, Nx.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: px.steps.map(((xx, gx) => (0, Nx.jsx)("span", {
            className: Ux()("Smp2PathSegment", {
              Filled: gx < px.step,
              Current: gx === px.step
            })
          }, xx.key)))
        }), (0, Nx.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Nx.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Nx.jsx)(kx.d, {
              itemName: gx.icon,
              amount: 1
            })
          }), (0, Nx.jsx)("span", {
            className: "Smp2PathStepText",
            children: gx.text
          }), Zx > 1 && (0, Nx.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [px.progress, "/", Zx]
          })]
        }, `${px.step}`)]
      })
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);