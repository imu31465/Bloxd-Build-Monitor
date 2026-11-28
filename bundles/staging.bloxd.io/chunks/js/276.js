export const id = 276;
export const ids = [276];
export const modules = {
  53863: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      PostMatchPodium: () => qJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(35509),
      PJ = cJ(53870),
      xJ = cJ(53876),
      FJ = cJ(2132),
      iJ = cJ(2046),
      hJ = cJ(1201),
      SJ = cJ(38180),
      RJ = cJ(1317);
    const CJ = [1, 0, 2],
      tJ = [.26, .17, .1],
      gJ = [.78, .7, .7];

    function pJ(JJ) {
      return WJ.f.openMobLineup(JJ)
    }
    const qJ = (0, eJ.memo)((function(JJ) {
      let {
        view: ZJ
      } = JJ;
      const cJ = (0, FJ.g)("players"),
        sJ = (0, eJ.useRef)(null),
        nJ = CJ.filter((JJ => JJ < ZJ.podium.length)),
        WJ = (0, eJ.useMemo)((() => nJ.map((JJ => {
          const eJ = ZJ.podium[JJ];
          return {
            cosmetics: (0, SJ.t)(eJ, cJ.byId),
            size: gJ[JJ],
            WE: null,
            animation: PJ.k,
            lift: tJ[JJ]
          }
        }))), [ZJ.Eh]),
        iJ = (0, eJ.useMemo)((() => ({
          figures: WJ,
          shown: WJ.map((() => !0))
        })), [WJ]);
      return (0, xJ.e)(sJ, pJ, iJ), (0, RJ.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": nJ.length
        },
        children: [(0, RJ.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: sJ
        }), (0, RJ.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: nJ.map((JJ => (0, RJ.jsx)(jJ, {
            view: ZJ,
            row: ZJ.podium[JJ],
            place: JJ
          }, JJ)))
        })]
      })
    }));

    function jJ(JJ) {
      var ZJ;
      let {
        view: cJ,
        row: eJ,
        place: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, hJ.y)(), PJ = (0, SJ.l)(cJ, eJ);
      return (0, RJ.jsx)("div", {
        className: nJ()("PostMatchPodiumStep", `Place-${sJ+1}`, {
          IsLocal: eJ.isLocal
        }),
        style: {
          "--stepHeight": .151 + tJ[sJ],
          "--teamColour": null !== (ZJ = eJ.colour) && void 0 !== ZJ ? ZJ : void 0
        },
        children: (0, RJ.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, RJ.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: sJ + 1
          }), (0, RJ.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: eJ.name
          }), (eJ.isMvp || eJ.isSvp) && (0, RJ.jsx)("span", {
            className: nJ()("PostMatchTag", eJ.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: WJ(eJ.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== PJ && (0, RJ.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, RJ.jsx)("b", {
              children: PJ.value
            }), " ", (0, RJ.jsx)(iJ.b, {
              text: PJ.label
            })]
          })]
        })
      })
    }
  },
  53876: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(3940);

    function nJ(JJ, ZJ, cJ) {
      const nJ = (0, eJ.useRef)(null),
        {
          width: WJ,
          height: PJ
        } = (0, sJ.b)(JJ);
      (0, eJ.useEffect)((() => {
        const cJ = ZJ(JJ.current);
        return nJ.current = cJ, () => {
          cJ.close(), nJ.current = null
        }
      }), [JJ, ZJ]), (0, eJ.useEffect)((() => {
        WJ <= 0 || PJ <= 0 || nJ.current.resize(WJ, PJ)
      }), [WJ, PJ]), (0, eJ.useEffect)((() => {
        nJ.current.show(cJ)
      }), [cJ])
    }
  },
  53870: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      i: () => hJ,
      k: () => xJ
    });
    var eJ = cJ(38655),
      sJ = cJ(40206);

    function nJ(JJ, ZJ) {
      let [cJ, eJ, sJ] = JJ;
      return [0, .5, 1].map((JJ => ({
        timeFraction: JJ,
        rotation: {
          wc: "catmull-rom-spline",
          point: [cJ, eJ, sJ + (.5 === JJ ? ZJ : 0)]
        }
      })))
    }

    function WJ(JJ, ZJ, cJ) {
      return {
        tc: 3200,
        loop: !0,
        qc: {
          Root: {
            timeline: [0, .5, 1].map((JJ => ({
              timeFraction: JJ,
              position: {
                wc: "catmull-rom-spline",
                point: [0, .5 === JJ ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((JJ => ({
              timeFraction: JJ,
              rotation: {
                wc: "catmull-rom-spline",
                point: [0, .25 === JJ ? .12 : .75 === JJ ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: nJ(JJ, cJ)
          },
          ArmRightMesh: {
            timeline: nJ(ZJ, -cJ)
          }
        }
      }
    }
    const PJ = WJ([0, 0, 0], [0, 0, 0], .07),
      xJ = (0, sJ.b)((0, eJ.i)(PJ), "mobIdle"),
      FJ = WJ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      iJ = WJ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hJ = (0, sJ.b)((0, eJ.i)(FJ), "gunReady"),
      SJ = (0, sJ.b)((0, eJ.i)(iJ), "gunAimed")
  },
  40206: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ, ZJ) {
      return eJ.set(JJ, ZJ), JJ
    }

    function nJ(JJ) {
      var ZJ;
      return null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);