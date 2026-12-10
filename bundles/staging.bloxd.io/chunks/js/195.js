export const id = 195;
export const ids = [195];
export const modules = {
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  66473: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Smp2OnboardingUi: () => Nr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(64103),
      dr = or(25),
      Rr = or(40486),
      gr = or(3732),
      Xr = or(2439),
      nr = or(4869),
      Sr = or(20),
      Er = or(64100),
      Br = or(1425);

    function Nr(rr) {
      let {
        store: Wr
      } = rr;
      const or = function(rr) {
          const [Wr, or] = (0, mr.useState)((() => rr.get()));
          return (0, mr.useEffect)((() => {
            const Wr = dr.l.subscribe(Er.d, (rr => {
              or(rr)
            }));
            return or(rr.get()), () => {
              dr.l.unsubscribe(Wr)
            }
          }), [rr]), Wr
        }(Wr),
        xr = (0, nr.d)(),
        {
          openInGameMenuName: Vr,
          openEverythingMenuName: Zr
        } = (0, Sr.s)(["openInGameMenuName", "openEverythingMenuName"]),
        Nr = !xr && null === Vr && null === Zr;
      (0, mr.useEffect)((() => {
        Wr.setShowing(Nr)
      }), [Wr, Nr]);
      const zr = Boolean(or.path);
      return (0, mr.useEffect)((() => {
        if (zr) return (0, gr.f)()
      }), [zr]), Nr ? (0, Br.jsxs)(Br.Fragment, {
        children: [or.path && (0, Br.jsx)(Rr.d, {
          placement: "topRight",
          children: (0, Br.jsx)(Ur, {
            path: or.path
          })
        }), or.reward && (0, Br.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Er.f}ms`
          },
          children: [(0, Br.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Br.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Br.jsx)(Xr.b, {
              itemName: or.reward.icon,
              amount: 1
            })
          }), (0, Br.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Br.jsx)("strong", {
              children: or.reward.title
            }), (0, Br.jsx)("span", {
              children: or.reward.text
            })]
          })]
        }, or.reward.id)]
      }) : null
    }

    function Ur(rr) {
      let {
        path: Wr
      } = rr;
      const or = Wr.steps[Wr.step],
        mr = (0, Zr.h)(or);
      return (0, Br.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Br.jsx)("span", {
          className: "Smp2PathTitle",
          children: Wr.title
        }), (0, Br.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Wr.steps.map(((rr, or) => (0, Br.jsx)("span", {
            className: Vr()("Smp2PathSegment", {
              Filled: or < Wr.step,
              Current: or === Wr.step
            })
          }, rr.key)))
        }), (0, Br.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Br.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Br.jsx)(Xr.b, {
              itemName: or.icon,
              amount: 1
            })
          }), (0, Br.jsx)("span", {
            className: "Smp2PathStepText",
            children: or.text
          }), mr > 1 && (0, Br.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Wr.progress, "/", mr]
          })]
        }, `${Wr.step}`)]
      })
    }
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);