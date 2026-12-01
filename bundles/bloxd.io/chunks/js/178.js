export const id = 178;
export const ids = [178];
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
  55132: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Smp2OnboardingUi: () => jx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(41675),
      Jx = Ox(21),
      tx = Ox(39046),
      Sx = Ox(3404),
      Dx = Ox(2302),
      ox = Ox(3906),
      ix = Ox(17),
      Xx = Ox(41673),
      Ix = Ox(1484);

    function jx(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = function(xx) {
          const [Hx, Ox] = (0, rx.useState)((() => xx.get()));
          return (0, rx.useEffect)((() => {
            const Hx = Jx.j.subscribe(Xx.b, (xx => {
              Ox(xx)
            }));
            return Ox(xx.get()), () => {
              Jx.j.unsubscribe(Hx)
            }
          }), [xx]), Hx
        }(Hx),
        Kx = (0, ox.e)(),
        {
          openInGameMenuName: hx,
          openEverythingMenuName: cx
        } = (0, ix.k)(["openInGameMenuName", "openEverythingMenuName"]),
        jx = !Kx && null === hx && null === cx;
      (0, rx.useEffect)((() => {
        Hx.setShowing(jx)
      }), [Hx, jx]);
      const Ax = Boolean(Ox.path);
      return (0, rx.useEffect)((() => {
        if (Ax) return (0, Sx.c)()
      }), [Ax]), jx ? (0, Ix.jsxs)(Ix.Fragment, {
        children: [Ox.path && (0, Ix.jsx)(tx.d, {
          placement: "topRight",
          children: (0, Ix.jsx)(Nx, {
            path: Ox.path
          })
        }), Ox.reward && (0, Ix.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Xx.c}ms`
          },
          children: [(0, Ix.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Ix.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Ix.jsx)(Dx.b, {
              itemName: Ox.reward.icon,
              amount: 1
            })
          }), (0, Ix.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Ix.jsx)("strong", {
              children: Ox.reward.title
            }), (0, Ix.jsx)("span", {
              children: Ox.reward.text
            })]
          })]
        }, Ox.reward.id)]
      }) : null
    }

    function Nx(xx) {
      let {
        path: Hx
      } = xx;
      const Ox = Hx.steps[Hx.step],
        rx = (0, cx.h)(Ox);
      return (0, Ix.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Ix.jsx)("span", {
          className: "Smp2PathTitle",
          children: Hx.title
        }), (0, Ix.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Hx.steps.map(((xx, Ox) => (0, Ix.jsx)("span", {
            className: hx()("Smp2PathSegment", {
              Filled: Ox < Hx.step,
              Current: Ox === Hx.step
            })
          }, xx.key)))
        }), (0, Ix.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Ix.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Ix.jsx)(Dx.b, {
              itemName: Ox.icon,
              amount: 1
            })
          }), (0, Ix.jsx)("span", {
            className: "Smp2PathStepText",
            children: Ox.text
          }), rx > 1 && (0, Ix.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Hx.progress, "/", rx]
          })]
        }, `${Hx.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);