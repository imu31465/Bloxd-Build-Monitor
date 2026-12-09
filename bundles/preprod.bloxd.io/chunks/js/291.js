export const id = 291;
export const ids = [291];
export const modules = {
  57305: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      PostMatchWinners: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(37499),
      Ut = ht(40430),
      Gt = ht(40461),
      et = ht(2444),
      kt = ht(40787),
      mt = ht(40791),
      Tt = ht(1504);
    const Ot = (0, Lt.memo)((function(tt) {
      var pt, ht;
      let {
        view: Rt
      } = tt;
      const Ot = (0, et.i)("players"),
        rt = (0, Lt.useRef)(null),
        ft = Rt.winners.slice(0, (0, kt.n)(Rt)),
        Kt = Rt.winners.length - ft.length,
        it = (0, Lt.useMemo)((() => ft.map((tt => ({
          cosmetics: (0, kt.d)(tt, Ot.byId),
          size: 1.15,
          bC: null,
          animation: Ut.j
        })))), [Rt.Km]),
        qt = (0, Lt.useMemo)((() => ({
          figures: it,
          shown: it.map((() => !0))
        })), [it]);
      return (0, Gt.d)(rt, bt.g, qt), (0, Tt.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": ft.length,
          "--teamColour": null !== (pt = null === (ht = ft[0]) || void 0 === ht ? void 0 : ht.colour) && void 0 !== pt ? pt : void 0
        },
        children: [(0, Tt.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Tt.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: rt
          })
        }), (0, Tt.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: ft.map((tt => (0, Tt.jsxs)("div", {
            className: At()("PostMatchWinnersName", {
              IsLocal: tt.isLocal
            }),
            children: [(0, Tt.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: tt.name
            }), (0, Tt.jsx)(mt.e, {
              row: tt
            })]
          }, tt.index)))
        }), Kt > 0 && (0, Tt.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Kt]
        })]
      })
    }))
  },
  40461: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(64),
      Rt = ht(5143);

    function At(tt, pt, ht) {
      const At = (0, Lt.useRef)(null),
        {
          width: bt,
          height: Ut
        } = (0, Rt.e)(tt);
      (0, Lt.useEffect)((() => {
        const ht = pt(tt.current);
        return At.current = ht, () => {
          ht.close(), At.current = null
        }
      }), [tt, pt]), (0, Lt.useEffect)((() => {
        bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
      }), [bt, Ut]), (0, Lt.useEffect)((() => {
        At.current.show(ht)
      }), [ht])
    }
  },
  40430: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      h: () => mt,
      j: () => Gt
    });
    var Lt = ht(40442),
      Rt = ht(40437);

    function At(tt, pt) {
      let [ht, Lt, Rt] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          LL: "catmull-rom-spline",
          point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
        }
      })))
    }

    function bt(tt, pt, ht) {
      return {
        Sh: 3200,
        loop: !0,
        tL: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                LL: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                LL: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: At(tt, ht)
          },
          ArmRightMesh: {
            timeline: At(pt, -ht)
          }
        }
      }
    }
    const Ut = bt([0, 0, 0], [0, 0, 0], .07),
      Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
      et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
      Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
  },
  40437: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt, pt) {
      return Lt.set(tt, pt), tt
    }

    function At(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);