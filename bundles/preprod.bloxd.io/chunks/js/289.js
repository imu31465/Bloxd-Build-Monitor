export const id = 289;
export const ids = [289];
export const modules = {
  55090: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      PostMatchWinners: () => LV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(36497),
      SV = PV(55094),
      gV = PV(55097),
      jV = PV(2337),
      ZV = PV(39536),
      cV = PV(39544),
      bV = PV(1452);

    function kV(VV) {
      return IV.h.openMobLineup(VV)
    }
    const LV = (0, tV.memo)((function(VV) {
      var XV, PV;
      let {
        view: pV
      } = VV;
      const IV = (0, jV.h)("players"),
        LV = (0, tV.useRef)(null),
        TV = pV.winners.slice(0, (0, ZV.r)(pV)),
        wV = pV.winners.length - TV.length,
        nV = (0, tV.useMemo)((() => TV.map((VV => ({
          cosmetics: (0, ZV.c)(VV, IV.byId),
          size: 1.15,
          OE: null,
          animation: SV.g
        })))), [pV.gc]),
        eV = (0, tV.useMemo)((() => ({
          figures: nV,
          shown: nV.map((() => !0))
        })), [nV]);
      return (0, gV.b)(LV, kV, eV), (0, bV.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": TV.length,
          "--teamColour": null !== (XV = null === (PV = TV[0]) || void 0 === PV ? void 0 : PV.colour) && void 0 !== XV ? XV : void 0
        },
        children: [(0, bV.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, bV.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: LV
          })
        }), (0, bV.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: TV.map((VV => (0, bV.jsxs)("div", {
            className: fV()("PostMatchWinnersName", {
              IsLocal: VV.isLocal
            }),
            children: [(0, bV.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: VV.name
            }), (0, bV.jsx)(cV.c, {
              row: VV
            })]
          }, VV.index)))
        }), wV > 0 && (0, bV.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", wV]
        })]
      })
    }))
  },
  55097: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(70),
      pV = PV(4359);

    function fV(VV, XV, PV) {
      const fV = (0, tV.useRef)(null),
        {
          width: IV,
          height: SV
        } = (0, pV.c)(VV);
      (0, tV.useEffect)((() => {
        const PV = XV(VV.current);
        return fV.current = PV, () => {
          PV.close(), fV.current = null
        }
      }), [VV, XV]), (0, tV.useEffect)((() => {
        IV <= 0 || SV <= 0 || fV.current.resize(IV, SV)
      }), [IV, SV]), (0, tV.useEffect)((() => {
        fV.current.show(PV)
      }), [PV])
    }
  },
  55094: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => cV,
      g: () => gV
    });
    var tV = PV(40026),
      pV = PV(41637);

    function fV(VV, XV) {
      let [PV, tV, pV] = VV;
      return [0, .5, 1].map((VV => ({
        timeFraction: VV,
        rotation: {
          VI: "catmull-rom-spline",
          point: [PV, tV, pV + (.5 === VV ? XV : 0)]
        }
      })))
    }

    function IV(VV, XV, PV) {
      return {
        Mf: 3200,
        loop: !0,
        yf: {
          Root: {
            timeline: [0, .5, 1].map((VV => ({
              timeFraction: VV,
              position: {
                VI: "catmull-rom-spline",
                point: [0, .5 === VV ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((VV => ({
              timeFraction: VV,
              rotation: {
                VI: "catmull-rom-spline",
                point: [0, .25 === VV ? .12 : .75 === VV ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: fV(VV, PV)
          },
          ArmRightMesh: {
            timeline: fV(XV, -PV)
          }
        }
      }
    }
    const SV = IV([0, 0, 0], [0, 0, 0], .07),
      gV = (0, pV.e)((0, tV.h)(SV), "mobIdle"),
      jV = IV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ZV = IV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      cV = (0, pV.e)((0, tV.h)(jV), "gunReady"),
      bV = (0, pV.e)((0, tV.h)(ZV), "gunAimed")
  },
  41637: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    const tV = new WeakMap;

    function pV(VV, XV) {
      return tV.set(VV, XV), VV
    }

    function fV(VV) {
      var XV;
      return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);