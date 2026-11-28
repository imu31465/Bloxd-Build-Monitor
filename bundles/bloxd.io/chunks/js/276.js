export const id = 276;
export const ids = [276];
export const modules = {
  53710: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      PostMatchPodium: () => it
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(35503),
      Dt = bt(53712),
      Qt = bt(53716),
      Ct = bt(2098),
      Jt = bt(2037),
      Vt = bt(1204),
      pt = bt(38136),
      It = bt(1317);
    const Tt = [1, 0, 2],
      nt = [.26, .17, .1],
      ot = [.78, .7, .7];

    function rt(tt) {
      return Wt.g.openMobLineup(tt)
    }
    const it = (0, dt.memo)((function(tt) {
      let {
        view: jt
      } = tt;
      const bt = (0, Ct.g)("players"),
        qt = (0, dt.useRef)(null),
        Kt = Tt.filter((tt => tt < jt.podium.length)),
        Wt = (0, dt.useMemo)((() => Kt.map((tt => {
          const dt = jt.podium[tt];
          return {
            cosmetics: (0, pt.u)(dt, bt.byId),
            size: ot[tt],
            oN: null,
            animation: Dt.g,
            lift: nt[tt]
          }
        }))), [jt.KJ]),
        Jt = (0, dt.useMemo)((() => ({
          figures: Wt,
          shown: Wt.map((() => !0))
        })), [Wt]);
      return (0, Qt.e)(qt, rt, Jt), (0, It.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": Kt.length
        },
        children: [(0, It.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: qt
        }), (0, It.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: Kt.map((tt => (0, It.jsx)(Rt, {
            view: jt,
            row: jt.podium[tt],
            place: tt
          }, tt)))
        })]
      })
    }));

    function Rt(tt) {
      var jt;
      let {
        view: bt,
        row: dt,
        place: qt
      } = tt;
      const {
        t: Wt
      } = (0, Vt.J)(), Dt = (0, pt.n)(bt, dt);
      return (0, It.jsx)("div", {
        className: Kt()("PostMatchPodiumStep", `Place-${qt+1}`, {
          IsLocal: dt.isLocal
        }),
        style: {
          "--stepHeight": .151 + nt[qt],
          "--teamColour": null !== (jt = dt.colour) && void 0 !== jt ? jt : void 0
        },
        children: (0, It.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, It.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: qt + 1
          }), (0, It.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: dt.name
          }), (dt.isMvp || dt.isSvp) && (0, It.jsx)("span", {
            className: Kt()("PostMatchTag", dt.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: Wt(dt.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== Dt && (0, It.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, It.jsx)("b", {
              children: Dt.value
            }), " ", (0, It.jsx)(Jt.b, {
              text: Dt.label
            })]
          })]
        })
      })
    }
  },
  53716: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(3886);

    function Kt(tt, jt, bt) {
      const Kt = (0, dt.useRef)(null),
        {
          width: Wt,
          height: Dt
        } = (0, qt.c)(tt);
      (0, dt.useEffect)((() => {
        const bt = jt(tt.current);
        return Kt.current = bt, () => {
          bt.close(), Kt.current = null
        }
      }), [tt, jt]), (0, dt.useEffect)((() => {
        Wt <= 0 || Dt <= 0 || Kt.current.resize(Wt, Dt)
      }), [Wt, Dt]), (0, dt.useEffect)((() => {
        Kt.current.show(bt)
      }), [bt])
    }
  },
  53712: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Vt,
      g: () => Qt
    });
    var dt = bt(38614),
      qt = bt(40148);

    function Kt(tt, jt) {
      let [bt, dt, qt] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          Nb: "catmull-rom-spline",
          point: [bt, dt, qt + (.5 === tt ? jt : 0)]
        }
      })))
    }

    function Wt(tt, jt, bt) {
      return {
        Rb: 3200,
        loop: !0,
        lb: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                Nb: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                Nb: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Kt(tt, bt)
          },
          ArmRightMesh: {
            timeline: Kt(jt, -bt)
          }
        }
      }
    }
    const Dt = Wt([0, 0, 0], [0, 0, 0], .07),
      Qt = (0, qt.d)((0, dt.e)(Dt), "mobIdle"),
      Ct = Wt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Jt = Wt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Vt = (0, qt.d)((0, dt.e)(Ct), "gunReady"),
      pt = (0, qt.d)((0, dt.e)(Jt), "gunAimed")
  },
  40148: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt, jt) {
      return dt.set(tt, jt), tt
    }

    function Kt(tt) {
      var jt;
      return null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);