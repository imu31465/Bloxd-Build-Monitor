export const id = 288;
export const ids = [288];
export const modules = {
  54679: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      PostMatchWinners: () => sF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(36104),
      tF = pF(54685),
      KF = pF(54690),
      zF = pF(2259),
      CF = pF(1314),
      qF = pF(38999),
      gF = pF(39006),
      iF = pF(1429);

    function lF(FF) {
      return WF.f.openMobLineup(FF)
    }
    const sF = (0, HF.memo)((function(FF) {
      var jF, pF;
      let {
        view: oF
      } = FF;
      const {
        t: WF
      } = (0, CF.C)(), sF = (0, zF.h)("players"), ZF = (0, HF.useRef)(null), yF = oF.winners.slice(0, (0, qF.p)(oF)), JF = oF.winners.length - yF.length, RF = (0, HF.useMemo)((() => yF.map((FF => ({
        cosmetics: (0, qF.c)(FF, sF.byId),
        size: .8,
        nD: null,
        animation: tF.h
      })))), [oF.qq]), DF = (0, HF.useMemo)((() => ({
        figures: RF,
        shown: RF.map((() => !0))
      })), [RF]);
      return (0, KF.d)(ZF, lF, DF), (0, iF.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": yF.length,
          "--teamColour": null !== (jF = null === (pF = yF[0]) || void 0 === pF ? void 0 : pF.colour) && void 0 !== jF ? jF : void 0
        },
        children: [(0, iF.jsx)("div", {
          className: "PostMatchWinnersTitle SmallTextBold",
          children: void 0 !== oF.winningGroup && "coop" !== oF.qq.outcome ? (0, iF.jsx)(gF.g, {
            qq: oF.qq,
            group: oF.winningGroup
          }) : WF(1 === oF.winners.length ? "postMatch:winner" : "postMatch:winners")
        }), (0, iF.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, iF.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: ZF
          })
        }), (0, iF.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: yF.map((FF => (0, iF.jsxs)("div", {
            className: vF()("PostMatchWinnersName", {
              IsLocal: FF.isLocal
            }),
            children: [(0, iF.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: FF.name
            }), (0, iF.jsx)(gF.b, {
              row: FF
            })]
          }, FF.index)))
        }), JF > 0 && (0, iF.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", JF]
        })]
      })
    }))
  },
  54690: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51),
      oF = pF(4049);

    function vF(FF, jF, pF) {
      const vF = (0, HF.useRef)(null),
        {
          width: WF,
          height: tF
        } = (0, oF.d)(FF);
      (0, HF.useEffect)((() => {
        const pF = jF(FF.current);
        return vF.current = pF, () => {
          pF.close(), vF.current = null
        }
      }), [FF, jF]), (0, HF.useEffect)((() => {
        WF <= 0 || tF <= 0 || vF.current.resize(WF, tF)
      }), [WF, tF]), (0, HF.useEffect)((() => {
        vF.current.show(pF)
      }), [pF])
    }
  },
  54685: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      g: () => qF,
      h: () => KF
    });
    var HF = pF(39464),
      oF = pF(41045);

    function vF(FF, jF) {
      let [pF, HF, oF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          jW: "catmull-rom-spline",
          point: [pF, HF, oF + (.5 === FF ? jF : 0)]
        }
      })))
    }

    function WF(FF, jF, pF) {
      return {
        rv: 3200,
        loop: !0,
        Pv: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                jW: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                jW: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vF(FF, pF)
          },
          ArmRightMesh: {
            timeline: vF(jF, -pF)
          }
        }
      }
    }
    const tF = WF([0, 0, 0], [0, 0, 0], .07),
      KF = (0, oF.e)((0, HF.e)(tF), "mobIdle"),
      zF = WF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      CF = WF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      qF = (0, oF.e)((0, HF.e)(zF), "gunReady"),
      gF = (0, oF.e)((0, HF.e)(CF), "gunAimed")
  },
  41045: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    const HF = new WeakMap;

    function oF(FF, jF) {
      return HF.set(FF, jF), FF
    }

    function vF(FF) {
      var jF;
      return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);