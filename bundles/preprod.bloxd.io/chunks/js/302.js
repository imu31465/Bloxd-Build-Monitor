export const id = 302;
export const ids = [302];
export const modules = {
  56045: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      PostMatchWinners: () => JI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(36667),
      gI = sI(56049),
      MI = sI(56054),
      OI = sI(2488),
      lI = sI(39782),
      AI = sI(39790),
      cI = sI(1575);

    function zI(II) {
      return eI.i.openMobLineup(II)
    }
    const JI = (0, WI.memo)((function(II) {
      var RI, sI;
      let {
        view: QI
      } = II;
      const eI = (0, OI.g)("players"),
        JI = (0, WI.useRef)(null),
        qI = QI.winners.slice(0, (0, lI.t)(QI)),
        XI = QI.winners.length - qI.length,
        wI = (0, WI.useMemo)((() => qI.map((II => ({
          cosmetics: (0, lI.c)(II, eI.byId),
          size: 1.15,
          Av: null,
          animation: gI.j
        })))), [QI.cA]),
        EI = (0, WI.useMemo)((() => ({
          figures: wI,
          shown: wI.map((() => !0))
        })), [wI]);
      return (0, MI.e)(JI, zI, EI), (0, cI.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": qI.length,
          "--teamColour": null !== (RI = null === (sI = qI[0]) || void 0 === sI ? void 0 : sI.colour) && void 0 !== RI ? RI : void 0
        },
        children: [(0, cI.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, cI.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: JI
          })
        }), (0, cI.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: qI.map((II => (0, cI.jsxs)("div", {
            className: TI()("PostMatchWinnersName", {
              IsLocal: II.isLocal
            }),
            children: [(0, cI.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: II.name
            }), (0, cI.jsx)(AI.d, {
              row: II
            })]
          }, II.index)))
        }), XI > 0 && (0, cI.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", XI]
        })]
      })
    }))
  },
  56054: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(73),
      QI = sI(4472);

    function TI(II, RI, sI) {
      const TI = (0, WI.useRef)(null),
        {
          width: eI,
          height: gI
        } = (0, QI.b)(II);
      (0, WI.useEffect)((() => {
        const sI = RI(II.current);
        return TI.current = sI, () => {
          sI.close(), TI.current = null
        }
      }), [II, RI]), (0, WI.useEffect)((() => {
        eI <= 0 || gI <= 0 || TI.current.resize(eI, gI)
      }), [eI, gI]), (0, WI.useEffect)((() => {
        TI.current.show(sI)
      }), [sI])
    }
  },
  56049: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      h: () => AI,
      j: () => MI
    });
    var WI = sI(40299),
      QI = sI(41869);

    function TI(II, RI) {
      let [sI, WI, QI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          BI: "catmull-rom-spline",
          point: [sI, WI, QI + (.5 === II ? RI : 0)]
        }
      })))
    }

    function eI(II, RI, sI) {
      return {
        FI: 3200,
        loop: !0,
        mI: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                BI: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                BI: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: TI(II, sI)
          },
          ArmRightMesh: {
            timeline: TI(RI, -sI)
          }
        }
      }
    }
    const gI = eI([0, 0, 0], [0, 0, 0], .07),
      MI = (0, QI.c)((0, WI.d)(gI), "mobIdle"),
      OI = eI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      lI = eI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      AI = (0, QI.c)((0, WI.d)(OI), "gunReady"),
      cI = (0, QI.c)((0, WI.d)(lI), "gunAimed")
  },
  41869: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      f: () => TI
    });
    const WI = new WeakMap;

    function QI(II, RI) {
      return WI.set(II, RI), II
    }

    function TI(II) {
      var RI;
      return null !== (RI = WI.get(II)) && void 0 !== RI ? RI : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);