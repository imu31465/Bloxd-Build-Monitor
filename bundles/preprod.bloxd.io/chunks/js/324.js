export const id = 324;
export const ids = [324];
export const modules = {
  56131: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      PostMatchWinners: () => eI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(39196),
      gI = iI(42143),
      wI = iI(42162),
      MI = iI(2734),
      uI = iI(42465),
      xI = iI(42468),
      kI = iI(1453);
    const eI = (0, pI.memo)((function(II) {
      var JI, iI;
      let {
        view: rI
      } = II;
      const eI = (0, MI.n)("players"),
        PI = (0, pI.useRef)(null),
        DI = rI.winners.slice(0, (0, uI.p)(rI)),
        LI = rI.winners.length - DI.length,
        XI = (0, pI.useMemo)((() => DI.map((II => ({
          cosmetics: (0, uI.d)(II, eI.byId),
          size: 1.15,
          fn: null,
          animation: gI.j
        })))), [rI.qx]),
        HI = (0, pI.useMemo)((() => ({
          figures: XI,
          shown: XI.map((() => !0))
        })), [XI]);
      return (0, wI.d)(PI, EI.c, HI), (0, kI.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": DI.length,
          "--teamColour": null !== (JI = null === (iI = DI[0]) || void 0 === iI ? void 0 : iI.colour) && void 0 !== JI ? JI : void 0
        },
        children: [(0, kI.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, kI.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: PI
          })
        }), (0, kI.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: DI.map((II => (0, kI.jsxs)("div", {
            className: mI()("PostMatchWinnersName", {
              IsLocal: II.isLocal
            }),
            children: [(0, kI.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: II.name
            }), (0, kI.jsx)(xI.e, {
              row: II
            })]
          }, II.index)))
        }), LI > 0 && (0, kI.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", LI]
        })]
      })
    }))
  },
  42162: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66),
      rI = iI(5779);

    function mI(II, JI, iI) {
      const mI = (0, pI.useRef)(null),
        {
          width: EI,
          height: gI
        } = (0, rI.c)(II);
      (0, pI.useEffect)((() => {
        const iI = JI(II.current);
        return mI.current = iI, () => {
          iI.close(), mI.current = null
        }
      }), [II, JI]), (0, pI.useEffect)((() => {
        EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
      }), [EI, gI]), (0, pI.useEffect)((() => {
        mI.current.show(iI)
      }), [iI])
    }
  },
  42143: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      f: () => xI,
      j: () => wI
    });
    var pI = iI(42152),
      rI = iI(42145);

    function mI(II, JI) {
      let [iI, pI, rI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          ci: "catmull-rom-spline",
          point: [iI, pI, rI + (.5 === II ? JI : 0)]
        }
      })))
    }

    function EI(II, JI, iI) {
      return {
        Hi: 3200,
        loop: !0,
        Zi: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                ci: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                ci: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: mI(II, iI)
          },
          ArmRightMesh: {
            timeline: mI(JI, -iI)
          }
        }
      }
    }
    const gI = EI([0, 0, 0], [0, 0, 0], .07),
      wI = (0, rI.b)((0, pI.h)(gI), "mobIdle"),
      MI = EI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = EI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xI = (0, rI.b)((0, pI.h)(MI), "gunReady"),
      kI = (0, rI.b)((0, pI.h)(uI), "gunAimed")
  },
  42145: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    const pI = new WeakMap;

    function rI(II, JI) {
      return pI.set(II, JI), II
    }

    function mI(II) {
      var JI;
      return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);