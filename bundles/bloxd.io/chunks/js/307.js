export const id = 307;
export const ids = [307];
export const modules = {
  54414: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      PostMatchWinners: () => tO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(38226),
      dO = EO(41068),
      BO = EO(41097),
      HO = EO(2498),
      QO = EO(41379),
      hO = EO(41385),
      VO = EO(1265);
    const tO = (0, kO.memo)((function(OO) {
      var yO, EO;
      let {
        view: LO
      } = OO;
      const tO = (0, HO.k)("players"),
        gO = (0, kO.useRef)(null),
        wO = LO.winners.slice(0, (0, QO.o)(LO)),
        bO = LO.winners.length - wO.length,
        DO = (0, kO.useMemo)((() => wO.map((OO => ({
          cosmetics: (0, QO.b)(OO, tO.byId),
          size: 1.15,
          JG: null,
          animation: dO.h
        })))), [LO.Dh]),
        UO = (0, kO.useMemo)((() => ({
          figures: DO,
          shown: DO.map((() => !0))
        })), [DO]);
      return (0, BO.b)(gO, nO.f, UO), (0, VO.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": wO.length,
          "--teamColour": null !== (yO = null === (EO = wO[0]) || void 0 === EO ? void 0 : EO.colour) && void 0 !== yO ? yO : void 0
        },
        children: [(0, VO.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, VO.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: gO
          })
        }), (0, VO.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: wO.map((OO => (0, VO.jsxs)("div", {
            className: zO()("PostMatchWinnersName", {
              IsLocal: OO.isLocal
            }),
            children: [(0, VO.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: OO.name
            }), (0, VO.jsx)(hO.c, {
              row: OO
            })]
          }, OO.index)))
        }), bO > 0 && (0, VO.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", bO]
        })]
      })
    }))
  },
  41097: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(58),
      LO = EO(5309);

    function zO(OO, yO, EO) {
      const zO = (0, kO.useRef)(null),
        {
          width: nO,
          height: dO
        } = (0, LO.b)(OO);
      (0, kO.useEffect)((() => {
        const EO = yO(OO.current);
        return zO.current = EO, () => {
          EO.close(), zO.current = null
        }
      }), [OO, yO]), (0, kO.useEffect)((() => {
        nO <= 0 || dO <= 0 || zO.current.resize(nO, dO)
      }), [nO, dO]), (0, kO.useEffect)((() => {
        zO.current.show(EO)
      }), [EO])
    }
  },
  41068: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => hO,
      h: () => BO
    });
    var kO = EO(41084),
      LO = EO(41077);

    function zO(OO, yO) {
      let [EO, kO, LO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          Wz: "catmull-rom-spline",
          point: [EO, kO, LO + (.5 === OO ? yO : 0)]
        }
      })))
    }

    function nO(OO, yO, EO) {
      return {
        Xz: 3200,
        loop: !0,
        Cz: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                Wz: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                Wz: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: zO(OO, EO)
          },
          ArmRightMesh: {
            timeline: zO(yO, -EO)
          }
        }
      }
    }
    const dO = nO([0, 0, 0], [0, 0, 0], .07),
      BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
      HO = nO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = nO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
      VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
  },
  41077: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    const kO = new WeakMap;

    function LO(OO, yO) {
      return kO.set(OO, yO), OO
    }

    function zO(OO) {
      var yO;
      return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);