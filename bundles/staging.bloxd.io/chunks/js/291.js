export const id = 291;
export const ids = [291];
export const modules = {
  57393: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      PostMatchWinners: () => LN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(37488),
      KN = eN(40459),
      HN = eN(40489),
      FN = eN(2502),
      fN = eN(40808),
      rN = eN(40812),
      dN = eN(1521);
    const LN = (0, tN.memo)((function(NN) {
      var nN, eN;
      let {
        view: ON
      } = NN;
      const LN = (0, FN.k)("players"),
        BN = (0, tN.useRef)(null),
        jN = ON.winners.slice(0, (0, fN.n)(ON)),
        TN = ON.winners.length - jN.length,
        hN = (0, tN.useMemo)((() => jN.map((NN => ({
          cosmetics: (0, fN.c)(NN, LN.byId),
          size: 1.15,
          YG: null,
          animation: KN.i
        })))), [ON.Yr]),
        RN = (0, tN.useMemo)((() => ({
          figures: hN,
          shown: hN.map((() => !0))
        })), [hN]);
      return (0, HN.b)(BN, uN.c, RN), (0, dN.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": jN.length,
          "--teamColour": null !== (nN = null === (eN = jN[0]) || void 0 === eN ? void 0 : eN.colour) && void 0 !== nN ? nN : void 0
        },
        children: [(0, dN.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, dN.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: BN
          })
        }), (0, dN.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: jN.map((NN => (0, dN.jsxs)("div", {
            className: VN()("PostMatchWinnersName", {
              IsLocal: NN.isLocal
            }),
            children: [(0, dN.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: NN.name
            }), (0, dN.jsx)(rN.e, {
              row: NN
            })]
          }, NN.index)))
        }), TN > 0 && (0, dN.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", TN]
        })]
      })
    }))
  },
  40489: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(77),
      ON = eN(5229);

    function VN(NN, nN, eN) {
      const VN = (0, tN.useRef)(null),
        {
          width: uN,
          height: KN
        } = (0, ON.e)(NN);
      (0, tN.useEffect)((() => {
        const eN = nN(NN.current);
        return VN.current = eN, () => {
          eN.close(), VN.current = null
        }
      }), [NN, nN]), (0, tN.useEffect)((() => {
        uN <= 0 || KN <= 0 || VN.current.resize(uN, KN)
      }), [uN, KN]), (0, tN.useEffect)((() => {
        VN.current.show(eN)
      }), [eN])
    }
  },
  40459: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => dN,
      f: () => rN,
      i: () => HN
    });
    var tN = eN(40475),
      ON = eN(40467);

    function VN(NN, nN) {
      let [eN, tN, ON] = NN;
      return [0, .5, 1].map((NN => ({
        timeFraction: NN,
        rotation: {
          Vt: "catmull-rom-spline",
          point: [eN, tN, ON + (.5 === NN ? nN : 0)]
        }
      })))
    }

    function uN(NN, nN, eN) {
      return {
        Nt: 3200,
        loop: !0,
        et: {
          Root: {
            timeline: [0, .5, 1].map((NN => ({
              timeFraction: NN,
              position: {
                Vt: "catmull-rom-spline",
                point: [0, .5 === NN ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((NN => ({
              timeFraction: NN,
              rotation: {
                Vt: "catmull-rom-spline",
                point: [0, .25 === NN ? .12 : .75 === NN ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: VN(NN, eN)
          },
          ArmRightMesh: {
            timeline: VN(nN, -eN)
          }
        }
      }
    }
    const KN = uN([0, 0, 0], [0, 0, 0], .07),
      HN = (0, ON.d)((0, tN.d)(KN), "mobIdle"),
      FN = uN([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      fN = uN([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      rN = (0, ON.d)((0, tN.d)(FN), "gunReady"),
      dN = (0, ON.d)((0, tN.d)(fN), "gunAimed")
  },
  40467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    const tN = new WeakMap;

    function ON(NN, nN) {
      return tN.set(NN, nN), NN
    }

    function VN(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);