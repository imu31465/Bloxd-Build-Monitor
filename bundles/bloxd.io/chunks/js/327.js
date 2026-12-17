export const id = 327;
export const ids = [327];
export const modules = {
  55463: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      PostMatchWinners: () => zO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(39046),
      uO = MO(41745),
      kO = MO(41771),
      aO = MO(2654),
      QO = MO(42068),
      LO = MO(42071),
      gO = MO(1386);
    const zO = (0, TO.memo)((function(OO) {
      var DO, MO;
      let {
        view: SO
      } = OO;
      const zO = (0, aO.i)("players"),
        EO = (0, TO.useRef)(null),
        PO = SO.winners.slice(0, (0, QO.k)(SO)),
        xO = SO.winners.length - PO.length,
        XO = (0, TO.useMemo)((() => PO.map((OO => ({
          cosmetics: (0, QO.c)(OO, zO.byId),
          size: 1.15,
          lK: null,
          animation: uO.g
        })))), [SO.xL]),
        pO = (0, TO.useMemo)((() => ({
          figures: XO,
          shown: XO.map((() => !0))
        })), [XO]);
      return (0, kO.b)(EO, IO.h, pO), (0, gO.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": PO.length,
          "--teamColour": null !== (DO = null === (MO = PO[0]) || void 0 === MO ? void 0 : MO.colour) && void 0 !== DO ? DO : void 0
        },
        children: [(0, gO.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, gO.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: EO
          })
        }), (0, gO.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: PO.map((OO => (0, gO.jsxs)("div", {
            className: HO()("PostMatchWinnersName", {
              IsLocal: OO.isLocal
            }),
            children: [(0, gO.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: OO.name
            }), (0, gO.jsx)(LO.c, {
              row: OO
            })]
          }, OO.index)))
        }), xO > 0 && (0, gO.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", xO]
        })]
      })
    }))
  },
  41771: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(63),
      SO = MO(5591);

    function HO(OO, DO, MO) {
      const HO = (0, TO.useRef)(null),
        {
          width: IO,
          height: uO
        } = (0, SO.b)(OO);
      (0, TO.useEffect)((() => {
        const MO = DO(OO.current);
        return HO.current = MO, () => {
          MO.close(), HO.current = null
        }
      }), [OO, DO]), (0, TO.useEffect)((() => {
        IO <= 0 || uO <= 0 || HO.current.resize(IO, uO)
      }), [IO, uO]), (0, TO.useEffect)((() => {
        HO.current.show(MO)
      }), [MO])
    }
  },
  41745: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => LO,
      g: () => kO
    });
    var TO = MO(41754),
      SO = MO(41749);

    function HO(OO, DO) {
      let [MO, TO, SO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          zT: "catmull-rom-spline",
          point: [MO, TO, SO + (.5 === OO ? DO : 0)]
        }
      })))
    }

    function IO(OO, DO, MO) {
      return {
        uT: 3200,
        loop: !0,
        aT: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                zT: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                zT: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: HO(OO, MO)
          },
          ArmRightMesh: {
            timeline: HO(DO, -MO)
          }
        }
      }
    }
    const uO = IO([0, 0, 0], [0, 0, 0], .07),
      kO = (0, SO.b)((0, TO.g)(uO), "mobIdle"),
      aO = IO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = IO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      LO = (0, SO.b)((0, TO.g)(aO), "gunReady"),
      gO = (0, SO.b)((0, TO.g)(QO), "gunAimed")
  },
  41749: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      e: () => HO
    });
    const TO = new WeakMap;

    function SO(OO, DO) {
      return TO.set(OO, DO), OO
    }

    function HO(OO) {
      var DO;
      return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);