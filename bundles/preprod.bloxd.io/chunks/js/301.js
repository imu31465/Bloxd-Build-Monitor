export const id = 301;
export const ids = [301];
export const modules = {
  55917: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      PostMatchWinners: () => YF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(36535),
      iF = IF(55926),
      bF = IF(55928),
      oF = IF(2361),
      rF = IF(39665),
      GF = IF(39673),
      kF = IF(1490);

    function QF(FF) {
      return uF.i.openMobLineup(FF)
    }
    const YF = (0, KF.memo)((function(FF) {
      var cF, IF;
      let {
        view: sF
      } = FF;
      const uF = (0, oF.h)("players"),
        YF = (0, KF.useRef)(null),
        zF = sF.winners.slice(0, (0, rF.i)(sF)),
        BF = sF.winners.length - zF.length,
        JF = (0, KF.useMemo)((() => zF.map((FF => ({
          cosmetics: (0, rF.b)(FF, uF.byId),
          size: 1.15,
          pD: null,
          animation: iF.d
        })))), [sF.MG]),
        SF = (0, KF.useMemo)((() => ({
          figures: JF,
          shown: JF.map((() => !0))
        })), [JF]);
      return (0, bF.d)(YF, QF, SF), (0, kF.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": zF.length,
          "--teamColour": null !== (cF = null === (IF = zF[0]) || void 0 === IF ? void 0 : IF.colour) && void 0 !== cF ? cF : void 0
        },
        children: [(0, kF.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, kF.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: YF
          })
        }), (0, kF.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: zF.map((FF => (0, kF.jsxs)("div", {
            className: AF()("PostMatchWinnersName", {
              IsLocal: FF.isLocal
            }),
            children: [(0, kF.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: FF.name
            }), (0, kF.jsx)(GF.e, {
              row: FF
            })]
          }, FF.index)))
        }), BF > 0 && (0, kF.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", BF]
        })]
      })
    }))
  },
  55928: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(83),
      sF = IF(4390);

    function AF(FF, cF, IF) {
      const AF = (0, KF.useRef)(null),
        {
          width: uF,
          height: iF
        } = (0, sF.b)(FF);
      (0, KF.useEffect)((() => {
        const IF = cF(FF.current);
        return AF.current = IF, () => {
          IF.close(), AF.current = null
        }
      }), [FF, cF]), (0, KF.useEffect)((() => {
        uF <= 0 || iF <= 0 || AF.current.resize(uF, iF)
      }), [uF, iF]), (0, KF.useEffect)((() => {
        AF.current.show(IF)
      }), [IF])
    }
  },
  55926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      c: () => GF,
      d: () => bF
    });
    var KF = IF(40133),
      sF = IF(41680);

    function AF(FF, cF) {
      let [IF, KF, sF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          kF: "catmull-rom-spline",
          point: [IF, KF, sF + (.5 === FF ? cF : 0)]
        }
      })))
    }

    function uF(FF, cF, IF) {
      return {
        iF: 3200,
        loop: !0,
        oF: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                kF: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                kF: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: AF(FF, IF)
          },
          ArmRightMesh: {
            timeline: AF(cF, -IF)
          }
        }
      }
    }
    const iF = uF([0, 0, 0], [0, 0, 0], .07),
      bF = (0, sF.c)((0, KF.d)(iF), "mobIdle"),
      oF = uF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      rF = uF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      GF = (0, sF.c)((0, KF.d)(oF), "gunReady"),
      kF = (0, sF.c)((0, KF.d)(rF), "gunAimed")
  },
  41680: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => AF
    });
    const KF = new WeakMap;

    function sF(FF, cF) {
      return KF.set(FF, cF), FF
    }

    function AF(FF) {
      var cF;
      return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);