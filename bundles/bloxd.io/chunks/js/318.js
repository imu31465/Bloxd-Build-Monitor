export const id = 318;
export const ids = [318];
export const modules = {
  55410: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      PostMatchWinners: () => eD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(38865),
      dD = FD(41772),
      uD = FD(41807),
      pD = FD(2772),
      zD = FD(42131),
      jD = FD(42138),
      tD = FD(1349);
    const eD = (0, kD.memo)((function(DD) {
      var JD, FD;
      let {
        view: sD
      } = DD;
      const eD = (0, pD.l)("players"),
        yD = (0, kD.useRef)(null),
        hD = sD.winners.slice(0, (0, zD.o)(sD)),
        rD = sD.winners.length - hD.length,
        GD = (0, kD.useMemo)((() => hD.map((DD => ({
          cosmetics: (0, zD.d)(DD, eD.byId),
          size: 1.15,
          ZC: null,
          animation: dD.k
        })))), [sD.Bj]),
        BD = (0, kD.useMemo)((() => ({
          figures: GD,
          shown: GD.map((() => !0))
        })), [GD]);
      return (0, uD.d)(yD, xD.g, BD), (0, tD.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": hD.length,
          "--teamColour": null !== (JD = null === (FD = hD[0]) || void 0 === FD ? void 0 : FD.colour) && void 0 !== JD ? JD : void 0
        },
        children: [(0, tD.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, tD.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: yD
          })
        }), (0, tD.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: hD.map((DD => (0, tD.jsxs)("div", {
            className: UD()("PostMatchWinnersName", {
              IsLocal: DD.isLocal
            }),
            children: [(0, tD.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: DD.name
            }), (0, tD.jsx)(jD.d, {
              row: DD
            })]
          }, DD.index)))
        }), rD > 0 && (0, tD.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", rD]
        })]
      })
    }))
  },
  41807: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(66),
      sD = FD(5516);

    function UD(DD, JD, FD) {
      const UD = (0, kD.useRef)(null),
        {
          width: xD,
          height: dD
        } = (0, sD.e)(DD);
      (0, kD.useEffect)((() => {
        const FD = JD(DD.current);
        return UD.current = FD, () => {
          FD.close(), UD.current = null
        }
      }), [DD, JD]), (0, kD.useEffect)((() => {
        xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
      }), [xD, dD]), (0, kD.useEffect)((() => {
        UD.current.show(FD)
      }), [FD])
    }
  },
  41772: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => jD,
      k: () => uD
    });
    var kD = FD(41788),
      sD = FD(41780);

    function UD(DD, JD) {
      let [FD, kD, sD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          oJ: "catmull-rom-spline",
          point: [FD, kD, sD + (.5 === DD ? JD : 0)]
        }
      })))
    }

    function xD(DD, JD, FD) {
      return {
        MJ: 3200,
        loop: !0,
        aJ: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                oJ: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                oJ: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: UD(DD, FD)
          },
          ArmRightMesh: {
            timeline: UD(JD, -FD)
          }
        }
      }
    }
    const dD = xD([0, 0, 0], [0, 0, 0], .07),
      uD = (0, sD.c)((0, kD.h)(dD), "mobIdle"),
      pD = xD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      zD = xD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jD = (0, sD.c)((0, kD.h)(pD), "gunReady"),
      tD = (0, sD.c)((0, kD.h)(zD), "gunAimed")
  },
  41780: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new WeakMap;

    function sD(DD, JD) {
      return kD.set(DD, JD), DD
    }

    function UD(DD) {
      var JD;
      return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);