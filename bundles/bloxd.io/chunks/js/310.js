export const id = 310;
export const ids = [310];
export const modules = {
  57199: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      PostMatchWinners: () => yP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(37184),
      GP = RP(57206),
      lP = RP(57209),
      wP = RP(2460),
      IP = RP(40488),
      gP = RP(40495),
      jP = RP(1536);

    function vP(PP) {
      return SP.i.openMobLineup(PP)
    }
    const yP = (0, AP.memo)((function(PP) {
      var JP, RP;
      let {
        view: fP
      } = PP;
      const SP = (0, wP.l)("players"),
        yP = (0, AP.useRef)(null),
        zP = fP.winners.slice(0, (0, IP.s)(fP)),
        pP = fP.winners.length - zP.length,
        xP = (0, AP.useMemo)((() => zP.map((PP => ({
          cosmetics: (0, IP.d)(PP, SP.byId),
          size: 1.15,
          XT: null,
          animation: GP.l
        })))), [fP.xg]),
        LP = (0, AP.useMemo)((() => ({
          figures: xP,
          shown: xP.map((() => !0))
        })), [xP]);
      return (0, lP.e)(yP, vP, LP), (0, jP.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": zP.length,
          "--teamColour": null !== (JP = null === (RP = zP[0]) || void 0 === RP ? void 0 : RP.colour) && void 0 !== JP ? JP : void 0
        },
        children: [(0, jP.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, jP.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: yP
          })
        }), (0, jP.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: zP.map((PP => (0, jP.jsxs)("div", {
            className: sP()("PostMatchWinnersName", {
              IsLocal: PP.isLocal
            }),
            children: [(0, jP.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: PP.name
            }), (0, jP.jsx)(gP.b, {
              row: PP
            })]
          }, PP.index)))
        }), pP > 0 && (0, jP.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", pP]
        })]
      })
    }))
  },
  57209: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(71),
      fP = RP(4940);

    function sP(PP, JP, RP) {
      const sP = (0, AP.useRef)(null),
        {
          width: SP,
          height: GP
        } = (0, fP.b)(PP);
      (0, AP.useEffect)((() => {
        const RP = JP(PP.current);
        return sP.current = RP, () => {
          RP.close(), sP.current = null
        }
      }), [PP, JP]), (0, AP.useEffect)((() => {
        SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
      }), [SP, GP]), (0, AP.useEffect)((() => {
        sP.current.show(RP)
      }), [RP])
    }
  },
  57206: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      h: () => gP,
      l: () => lP
    });
    var AP = RP(41034),
      fP = RP(42643);

    function sP(PP, JP) {
      let [RP, AP, fP] = PP;
      return [0, .5, 1].map((PP => ({
        timeFraction: PP,
        rotation: {
          aP: "catmull-rom-spline",
          point: [RP, AP, fP + (.5 === PP ? JP : 0)]
        }
      })))
    }

    function SP(PP, JP, RP) {
      return {
        ZP: 3200,
        loop: !0,
        DP: {
          Root: {
            timeline: [0, .5, 1].map((PP => ({
              timeFraction: PP,
              position: {
                aP: "catmull-rom-spline",
                point: [0, .5 === PP ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((PP => ({
              timeFraction: PP,
              rotation: {
                aP: "catmull-rom-spline",
                point: [0, .25 === PP ? .12 : .75 === PP ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: sP(PP, RP)
          },
          ArmRightMesh: {
            timeline: sP(JP, -RP)
          }
        }
      }
    }
    const GP = SP([0, 0, 0], [0, 0, 0], .07),
      lP = (0, fP.d)((0, AP.g)(GP), "mobIdle"),
      wP = SP([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      IP = SP([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      gP = (0, fP.d)((0, AP.g)(wP), "gunReady"),
      jP = (0, fP.d)((0, AP.g)(IP), "gunAimed")
  },
  42643: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP, JP) {
      return AP.set(PP, JP), PP
    }

    function sP(PP) {
      var JP;
      return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);