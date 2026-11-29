export const id = 276;
export const ids = [276];
export const modules = {
  53706: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      PostMatchPodium: () => QX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(35535),
      oX = CX(53709),
      iX = CX(53711),
      LX = CX(2188),
      cX = CX(2113),
      dX = CX(1275),
      hX = CX(38130),
      PX = CX(1373);
    const GX = [1, 0, 2],
      NX = [.26, .17, .1],
      eX = [.78, .7, .7];

    function bX(XX) {
      return AX.g.openMobLineup(XX)
    }
    const QX = (0, fX.memo)((function(XX) {
      let {
        view: RX
      } = XX;
      const CX = (0, LX.h)("players"),
        aX = (0, fX.useRef)(null),
        nX = GX.filter((XX => XX < RX.podium.length)),
        AX = (0, fX.useMemo)((() => nX.map((XX => {
          const fX = RX.podium[XX];
          return {
            cosmetics: (0, hX.k)(fX, CX.byId),
            size: eX[XX],
            iJ: null,
            animation: oX.h,
            lift: NX[XX]
          }
        }))), [RX.Wd]),
        cX = (0, fX.useMemo)((() => ({
          figures: AX,
          shown: AX.map((() => !0))
        })), [AX]);
      return (0, iX.e)(aX, bX, cX), (0, PX.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": nX.length
        },
        children: [(0, PX.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: aX
        }), (0, PX.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: nX.map((XX => (0, PX.jsx)(TX, {
            view: RX,
            row: RX.podium[XX],
            place: XX
          }, XX)))
        })]
      })
    }));

    function TX(XX) {
      var RX;
      let {
        view: CX,
        row: fX,
        place: aX
      } = XX;
      const {
        t: AX
      } = (0, dX.E)(), oX = (0, hX.h)(CX, fX);
      return (0, PX.jsx)("div", {
        className: nX()("PostMatchPodiumStep", `Place-${aX+1}`, {
          IsLocal: fX.isLocal
        }),
        style: {
          "--stepHeight": .151 + NX[aX],
          "--teamColour": null !== (RX = fX.colour) && void 0 !== RX ? RX : void 0
        },
        children: (0, PX.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, PX.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: aX + 1
          }), (0, PX.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: fX.name
          }), (fX.isMvp || fX.isSvp) && (0, PX.jsx)("span", {
            className: nX()("PostMatchTag", fX.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: AX(fX.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== oX && (0, PX.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, PX.jsx)("b", {
              children: oX.value
            }), " ", (0, PX.jsx)(cX.e, {
              text: oX.label
            })]
          })]
        })
      })
    }
  },
  53711: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(58),
      aX = CX(3886);

    function nX(XX, RX, CX) {
      const nX = (0, fX.useRef)(null),
        {
          width: AX,
          height: oX
        } = (0, aX.c)(XX);
      (0, fX.useEffect)((() => {
        const CX = RX(XX.current);
        return nX.current = CX, () => {
          CX.close(), nX.current = null
        }
      }), [XX, RX]), (0, fX.useEffect)((() => {
        AX <= 0 || oX <= 0 || nX.current.resize(AX, oX)
      }), [AX, oX]), (0, fX.useEffect)((() => {
        nX.current.show(CX)
      }), [CX])
    }
  },
  53709: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX,
      g: () => dX,
      h: () => iX
    });
    var fX = CX(38622),
      aX = CX(40226);

    function nX(XX, RX) {
      let [CX, fX, aX] = XX;
      return [0, .5, 1].map((XX => ({
        timeFraction: XX,
        rotation: {
          zC: "catmull-rom-spline",
          point: [CX, fX, aX + (.5 === XX ? RX : 0)]
        }
      })))
    }

    function AX(XX, RX, CX) {
      return {
        QC: 3200,
        loop: !0,
        uC: {
          Root: {
            timeline: [0, .5, 1].map((XX => ({
              timeFraction: XX,
              position: {
                zC: "catmull-rom-spline",
                point: [0, .5 === XX ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((XX => ({
              timeFraction: XX,
              rotation: {
                zC: "catmull-rom-spline",
                point: [0, .25 === XX ? .12 : .75 === XX ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: nX(XX, CX)
          },
          ArmRightMesh: {
            timeline: nX(RX, -CX)
          }
        }
      }
    }
    const oX = AX([0, 0, 0], [0, 0, 0], .07),
      iX = (0, aX.c)((0, fX.f)(oX), "mobIdle"),
      LX = AX([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      cX = AX([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      dX = (0, aX.c)((0, fX.f)(LX), "gunReady"),
      hX = (0, aX.c)((0, fX.f)(cX), "gunAimed")
  },
  40226: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => nX
    });
    const fX = new WeakMap;

    function aX(XX, RX) {
      return fX.set(XX, RX), XX
    }

    function nX(XX) {
      var RX;
      return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);