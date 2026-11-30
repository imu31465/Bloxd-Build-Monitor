export const id = 282;
export const ids = [282];
export const modules = {
  54173: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      PostMatchPodium: () => XC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(35897),
      KC = lC(54180),
      LC = lC(54183),
      vC = lC(2256),
      bC = lC(2186),
      cC = lC(1312),
      hC = lC(38764),
      kC = lC(1431);
    const QC = [1, 0, 2],
      rC = [.26, .17, .1],
      yC = [.78, .7, .7];

    function iC(CC) {
      return AC.i.openMobLineup(CC)
    }
    const XC = (0, oC.memo)((function(CC) {
      let {
        view: DC
      } = CC;
      const lC = (0, vC.g)("players"),
        aC = (0, oC.useRef)(null),
        PC = QC.filter((CC => CC < DC.podium.length)),
        AC = (0, oC.useMemo)((() => PC.map((CC => {
          const oC = DC.podium[CC];
          return {
            cosmetics: (0, hC.p)(oC, lC.byId),
            size: yC[CC],
            qB: null,
            animation: KC.j,
            lift: rC[CC]
          }
        }))), [DC.Pc]),
        bC = (0, oC.useMemo)((() => ({
          figures: AC,
          shown: AC.map((() => !0))
        })), [AC]);
      return (0, LC.c)(aC, iC, bC), (0, kC.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": PC.length
        },
        children: [(0, kC.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: aC
        }), (0, kC.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: PC.map((CC => (0, kC.jsx)(RC, {
            view: DC,
            row: DC.podium[CC],
            place: CC
          }, CC)))
        })]
      })
    }));

    function RC(CC) {
      var DC;
      let {
        view: lC,
        row: oC,
        place: aC
      } = CC;
      const {
        t: AC
      } = (0, cC.E)(), KC = (0, hC.k)(lC, oC);
      return (0, kC.jsx)("div", {
        className: PC()("PostMatchPodiumStep", `Place-${aC+1}`, {
          IsLocal: oC.isLocal
        }),
        style: {
          "--stepHeight": .151 + rC[aC],
          "--teamColour": null !== (DC = oC.colour) && void 0 !== DC ? DC : void 0
        },
        children: (0, kC.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, kC.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: aC + 1
          }), (0, kC.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: oC.name
          }), (oC.isMvp || oC.isSvp) && (0, kC.jsx)("span", {
            className: PC()("PostMatchTag", oC.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: AC(oC.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== KC && (0, kC.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, kC.jsx)("b", {
              children: KC.value
            }), " ", (0, kC.jsx)(bC.b, {
              text: KC.label
            })]
          })]
        })
      })
    }
  },
  54183: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(81),
      aC = lC(4038);

    function PC(CC, DC, lC) {
      const PC = (0, oC.useRef)(null),
        {
          width: AC,
          height: KC
        } = (0, aC.e)(CC);
      (0, oC.useEffect)((() => {
        const lC = DC(CC.current);
        return PC.current = lC, () => {
          lC.close(), PC.current = null
        }
      }), [CC, DC]), (0, oC.useEffect)((() => {
        AC <= 0 || KC <= 0 || PC.current.resize(AC, KC)
      }), [AC, KC]), (0, oC.useEffect)((() => {
        PC.current.show(lC)
      }), [lC])
    }
  },
  54180: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => cC,
      j: () => LC
    });
    var oC = lC(39204),
      aC = lC(40763);

    function PC(CC, DC) {
      let [lC, oC, aC] = CC;
      return [0, .5, 1].map((CC => ({
        timeFraction: CC,
        rotation: {
          uP: "catmull-rom-spline",
          point: [lC, oC, aC + (.5 === CC ? DC : 0)]
        }
      })))
    }

    function AC(CC, DC, lC) {
      return {
        RP: 3200,
        loop: !0,
        xP: {
          Root: {
            timeline: [0, .5, 1].map((CC => ({
              timeFraction: CC,
              position: {
                uP: "catmull-rom-spline",
                point: [0, .5 === CC ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((CC => ({
              timeFraction: CC,
              rotation: {
                uP: "catmull-rom-spline",
                point: [0, .25 === CC ? .12 : .75 === CC ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: PC(CC, lC)
          },
          ArmRightMesh: {
            timeline: PC(DC, -lC)
          }
        }
      }
    }
    const KC = AC([0, 0, 0], [0, 0, 0], .07),
      LC = (0, aC.b)((0, oC.g)(KC), "mobIdle"),
      vC = AC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      bC = AC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      cC = (0, aC.b)((0, oC.g)(vC), "gunReady"),
      hC = (0, aC.b)((0, oC.g)(bC), "gunAimed")
  },
  40763: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      e: () => PC
    });
    const oC = new WeakMap;

    function aC(CC, DC) {
      return oC.set(CC, DC), CC
    }

    function PC(CC) {
      var DC;
      return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);