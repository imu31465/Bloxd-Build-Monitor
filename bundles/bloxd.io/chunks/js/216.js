export const id = 216;
export const ids = [216];
export const modules = {
  41992: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      f: () => Ww,
      g: () => Qw,
      k: () => sw,
      m: () => ew,
      q: () => nw,
      u: () => gw
    });
    var Fw = Uw(38667),
      Dw = Uw(4349),
      uw = Uw(4355),
      jw = Uw(12061),
      pw = Uw(1938),
      ow = Uw(6620),
      Lw = Uw(76),
      Kw = Uw(97),
      tw = Uw(1428);

    function ew() {
      var ww;
      return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
        children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      (0, pw.m)(Dw.h, (0, Dw.I)());
      const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
      return (0, Lw.useEffect)((() => {
        var ww;
        Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
      }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
        showing: Uw,
        globallyUniqueKey: "clientGameMenu",
        children: null === ow || void 0 === ow ? void 0 : ow.content
      })
    }
    const hw = new Map;

    function Ew(ww) {
      let Pw = hw.get(ww);
      return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
    }

    function Zw(ww) {
      let {
        placement: Pw = "bottom"
      } = ww;
      const Uw = (0, Lw.useRef)(null);
      return (0, Lw.useLayoutEffect)((() => Ew(Pw).claim(Uw.current)), [Pw]), (0, tw.jsx)("div", {
        ref: Uw,
        id: `clientGameHud-${Pw}`,
        style: {
          display: "contents"
        }
      })
    }

    function gw(ww) {
      return (0, ow.e)(Ew(ww))
    }

    function Ww(ww) {
      let {
        children: Pw,
        placement: Uw = "bottom"
      } = ww;
      const Fw = gw(Uw);
      return Fw ? (0, Kw.createPortal)(Pw, Fw) : null
    }
    const nw = new ow.c;

    function sw() {
      const ww = (0, ow.e)(nw);
      return (0, tw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, tw.jsx)(Zw, {
          placement: "topCentre"
        })
      })
    }
  },
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  68861: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Smp2OnboardingUi: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(66453),
      pw = Uw(25),
      ow = Uw(41992),
      Lw = Uw(4084),
      Kw = Uw(2780),
      tw = Uw(1597),
      ew = Uw(5328),
      Qw = Uw(1392),
      hw = Uw(66444),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = function(ww) {
          const [Pw, Uw] = (0, Fw.useState)((() => ww.get()));
          return (0, Fw.useEffect)((() => {
            const Pw = pw.l.subscribe(hw.c, (ww => {
              Uw(ww)
            }));
            return Uw(ww.get()), () => {
              pw.l.unsubscribe(Pw)
            }
          }), [ww]), Pw
        }(Pw),
        Dw = (0, ew.d)(),
        uw = (0, Qw.i)().length > 0,
        jw = !Dw && !uw;
      (0, Fw.useEffect)((() => {
        Pw.setShowing(jw)
      }), [Pw, jw]);
      const Zw = Boolean(Uw.path);
      return (0, Fw.useEffect)((() => {
        if (Zw) return (0, Lw.h)()
      }), [Zw]), jw ? (0, Ew.jsxs)(Ew.Fragment, {
        children: [Uw.path && (0, Ew.jsx)(ow.f, {
          placement: "topRight",
          children: (0, Ew.jsx)(gw, {
            path: Uw.path
          })
        }), Uw.reward && (0, Ew.jsxs)(tw.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${hw.d}ms`
          },
          children: [(0, Ew.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Ew.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Ew.jsx)(Kw.e, {
              itemName: Uw.reward.icon,
              amount: 1
            })
          }), (0, Ew.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Ew.jsx)("strong", {
              children: Uw.reward.title
            }), (0, Ew.jsx)("span", {
              children: Uw.reward.text
            })]
          })]
        }, Uw.reward.id)]
      }) : null
    }

    function gw(ww) {
      let {
        path: Pw
      } = ww;
      const Uw = Pw.steps[Pw.step],
        Fw = (0, jw.n)(Uw);
      return (0, Ew.jsxs)(tw.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Ew.jsx)("span", {
          className: "Smp2PathTitle",
          children: Pw.title
        }), (0, Ew.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Pw.steps.map(((ww, Uw) => (0, Ew.jsx)("span", {
            className: uw()("Smp2PathSegment", {
              Filled: Uw < Pw.step,
              Current: Uw === Pw.step
            })
          }, ww.key)))
        }), (0, Ew.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Ew.jsx)(tw.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Ew.jsx)(Kw.e, {
              itemName: Uw.icon,
              amount: 1
            })
          }), (0, Ew.jsx)("span", {
            className: "Smp2PathStepText",
            children: Uw.text
          }), Fw > 1 && (0, Ew.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Pw.progress, "/", Fw]
          })]
        }, `${Pw.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);