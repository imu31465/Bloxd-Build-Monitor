export const id = 307;
export const ids = [307];
export const modules = {
  54785: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      PostMatchWinners: () => CY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(38514),
      BY = bY(41376),
      VY = bY(41409),
      yY = bY(2596),
      pY = bY(41710),
      ZY = bY(41718),
      fY = bY(1418);
    const CY = (0, lY.memo)((function(YY) {
      var QY, bY;
      let {
        view: HY
      } = YY;
      const CY = (0, yY.k)("players"),
        oY = (0, lY.useRef)(null),
        FY = HY.winners.slice(0, (0, pY.r)(HY)),
        xY = HY.winners.length - FY.length,
        KY = (0, lY.useMemo)((() => FY.map((YY => ({
          cosmetics: (0, pY.e)(YY, CY.byId),
          size: 1.15,
          Um: null,
          animation: BY.i
        })))), [HY.HZ]),
        eY = (0, lY.useMemo)((() => ({
          figures: KY,
          shown: KY.map((() => !0))
        })), [KY]);
      return (0, VY.c)(oY, qY.d, eY), (0, fY.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": FY.length,
          "--teamColour": null !== (QY = null === (bY = FY[0]) || void 0 === bY ? void 0 : bY.colour) && void 0 !== QY ? QY : void 0
        },
        children: [(0, fY.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, fY.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: oY
          })
        }), (0, fY.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: FY.map((YY => (0, fY.jsxs)("div", {
            className: vY()("PostMatchWinnersName", {
              IsLocal: YY.isLocal
            }),
            children: [(0, fY.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: YY.name
            }), (0, fY.jsx)(ZY.e, {
              row: YY
            })]
          }, YY.index)))
        }), xY > 0 && (0, fY.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", xY]
        })]
      })
    }))
  },
  41409: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(5439);

    function vY(YY, QY, bY) {
      const vY = (0, lY.useRef)(null),
        {
          width: qY,
          height: BY
        } = (0, HY.b)(YY);
      (0, lY.useEffect)((() => {
        const bY = QY(YY.current);
        return vY.current = bY, () => {
          bY.close(), vY.current = null
        }
      }), [YY, QY]), (0, lY.useEffect)((() => {
        qY <= 0 || BY <= 0 || vY.current.resize(qY, BY)
      }), [qY, BY]), (0, lY.useEffect)((() => {
        vY.current.show(bY)
      }), [bY])
    }
  },
  41376: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      e: () => ZY,
      i: () => VY
    });
    var lY = bY(41388),
      HY = bY(41385);

    function vY(YY, QY) {
      let [bY, lY, HY] = YY;
      return [0, .5, 1].map((YY => ({
        timeFraction: YY,
        rotation: {
          Iv: "catmull-rom-spline",
          point: [bY, lY, HY + (.5 === YY ? QY : 0)]
        }
      })))
    }

    function qY(YY, QY, bY) {
      return {
        Wv: 3200,
        loop: !0,
        Ev: {
          Root: {
            timeline: [0, .5, 1].map((YY => ({
              timeFraction: YY,
              position: {
                Iv: "catmull-rom-spline",
                point: [0, .5 === YY ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((YY => ({
              timeFraction: YY,
              rotation: {
                Iv: "catmull-rom-spline",
                point: [0, .25 === YY ? .12 : .75 === YY ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vY(YY, bY)
          },
          ArmRightMesh: {
            timeline: vY(QY, -bY)
          }
        }
      }
    }
    const BY = qY([0, 0, 0], [0, 0, 0], .07),
      VY = (0, HY.c)((0, lY.h)(BY), "mobIdle"),
      yY = qY([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      pY = qY([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ZY = (0, HY.c)((0, lY.h)(yY), "gunReady"),
      fY = (0, HY.c)((0, lY.h)(pY), "gunAimed")
  },
  41385: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      d: () => vY
    });
    const lY = new WeakMap;

    function HY(YY, QY) {
      return lY.set(YY, QY), YY
    }

    function vY(YY) {
      var QY;
      return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);