export const id = 327;
export const ids = [327];
export const modules = {
  55736: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      PostMatchWinners: () => lU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(39472),
      KU = eU(42137),
      TU = eU(42168),
      wU = eU(2742),
      qU = eU(42446),
      uU = eU(42452),
      AU = eU(1435);
    const lU = (0, nU.memo)((function(UU) {
      var jU, eU;
      let {
        view: FU
      } = UU;
      const lU = (0, wU.j)("players"),
        JU = (0, nU.useRef)(null),
        WU = FU.winners.slice(0, (0, qU.s)(FU)),
        aU = FU.winners.length - WU.length,
        zU = (0, nU.useMemo)((() => WU.map((UU => ({
          cosmetics: (0, qU.c)(UU, lU.byId),
          size: 1.15,
          yN: null,
          animation: KU.g
        })))), [FU.Hu]),
        fU = (0, nU.useMemo)((() => ({
          figures: zU,
          shown: zU.map((() => !0))
        })), [zU]);
      return (0, TU.e)(JU, pU.d, fU), (0, AU.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": WU.length,
          "--teamColour": null !== (jU = null === (eU = WU[0]) || void 0 === eU ? void 0 : eU.colour) && void 0 !== jU ? jU : void 0
        },
        children: [(0, AU.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, AU.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: JU
          })
        }), (0, AU.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: WU.map((UU => (0, AU.jsxs)("div", {
            className: OU()("PostMatchWinnersName", {
              IsLocal: UU.isLocal
            }),
            children: [(0, AU.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: UU.name
            }), (0, AU.jsx)(uU.c, {
              row: UU
            })]
          }, UU.index)))
        }), aU > 0 && (0, AU.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", aU]
        })]
      })
    }))
  },
  42168: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU
    });
    var nU = eU(70),
      FU = eU(5792);

    function OU(UU, jU, eU) {
      const OU = (0, nU.useRef)(null),
        {
          width: pU,
          height: KU
        } = (0, FU.e)(UU);
      (0, nU.useEffect)((() => {
        const eU = jU(UU.current);
        return OU.current = eU, () => {
          eU.close(), OU.current = null
        }
      }), [UU, jU]), (0, nU.useEffect)((() => {
        pU <= 0 || KU <= 0 || OU.current.resize(pU, KU)
      }), [pU, KU]), (0, nU.useEffect)((() => {
        OU.current.show(eU)
      }), [eU])
    }
  },
  42137: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      e: () => uU,
      g: () => TU
    });
    var nU = eU(42146),
      FU = eU(42143);

    function OU(UU, jU) {
      let [eU, nU, FU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          tn: "catmull-rom-spline",
          point: [eU, nU, FU + (.5 === UU ? jU : 0)]
        }
      })))
    }

    function pU(UU, jU, eU) {
      return {
        un: 3200,
        loop: !0,
        Wn: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                tn: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                tn: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: OU(UU, eU)
          },
          ArmRightMesh: {
            timeline: OU(jU, -eU)
          }
        }
      }
    }
    const KU = pU([0, 0, 0], [0, 0, 0], .07),
      TU = (0, FU.c)((0, nU.f)(KU), "mobIdle"),
      wU = pU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      qU = pU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uU = (0, FU.c)((0, nU.f)(wU), "gunReady"),
      AU = (0, FU.c)((0, nU.f)(qU), "gunAimed")
  },
  42143: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    const nU = new WeakMap;

    function FU(UU, jU) {
      return nU.set(UU, jU), UU
    }

    function OU(UU) {
      var jU;
      return null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);