export const id = 286;
export const ids = [286];
export const modules = {
  53241: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      PostMatchWinners: () => uf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(37459),
      Ef = If(40216),
      af = If(40238),
      df = If(2455),
      sf = If(40501),
      Df = If(40510),
      zf = If(1474);
    const uf = (0, bf.memo)((function(ff) {
      var tf, If;
      let {
        view: ef
      } = ff;
      const uf = (0, df.i)("players"),
        Xf = (0, bf.useRef)(null),
        of = ef.winners.slice(0, (0, sf.v)(ef)),
        Cf = ef.winners.length - of.length,
        wf = (0, bf.useMemo)((() => of.map((ff => ({
          cosmetics: (0, sf.d)(ff, uf.byId),
          size: 1.15,
          Gk: null,
          animation: Ef.i
        })))), [ef.Vs]),
        Uf = (0, bf.useMemo)((() => ({
          figures: wf,
          shown: wf.map((() => !0))
        })), [wf]);
      return (0, af.c)(Xf, nf.c, Uf), (0, zf.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": of.length,
          "--teamColour": null !== (tf = null === (If = of [0]) || void 0 === If ? void 0 : If.colour) && void 0 !== tf ? tf : void 0
        },
        children: [(0, zf.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, zf.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Xf
          })
        }), (0, zf.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: of.map((ff => (0, zf.jsxs)("div", {
            className: Lf()("PostMatchWinnersName", {
              IsLocal: ff.isLocal
            }),
            children: [(0, zf.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ff.name
            }), (0, zf.jsx)(Df.e, {
              row: ff
            })]
          }, ff.index)))
        }), Cf > 0 && (0, zf.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Cf]
        })]
      })
    }))
  },
  40238: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(5132);

    function Lf(ff, tf, If) {
      const Lf = (0, bf.useRef)(null),
        {
          width: nf,
          height: Ef
        } = (0, ef.b)(ff);
      (0, bf.useEffect)((() => {
        const If = tf(ff.current);
        return Lf.current = If, () => {
          If.close(), Lf.current = null
        }
      }), [ff, tf]), (0, bf.useEffect)((() => {
        nf <= 0 || Ef <= 0 || Lf.current.resize(nf, Ef)
      }), [nf, Ef]), (0, bf.useEffect)((() => {
        Lf.current.show(If)
      }), [If])
    }
  },
  40216: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Df,
      i: () => af
    });
    var bf = If(40228),
      ef = If(40223);

    function Lf(ff, tf) {
      let [If, bf, ef] = ff;
      return [0, .5, 1].map((ff => ({
        timeFraction: ff,
        rotation: {
          nn: "catmull-rom-spline",
          point: [If, bf, ef + (.5 === ff ? tf : 0)]
        }
      })))
    }

    function nf(ff, tf, If) {
      return {
        HL: 3200,
        loop: !0,
        tn: {
          Root: {
            timeline: [0, .5, 1].map((ff => ({
              timeFraction: ff,
              position: {
                nn: "catmull-rom-spline",
                point: [0, .5 === ff ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ff => ({
              timeFraction: ff,
              rotation: {
                nn: "catmull-rom-spline",
                point: [0, .25 === ff ? .12 : .75 === ff ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Lf(ff, If)
          },
          ArmRightMesh: {
            timeline: Lf(tf, -If)
          }
        }
      }
    }
    const Ef = nf([0, 0, 0], [0, 0, 0], .07),
      af = (0, ef.c)((0, bf.e)(Ef), "mobIdle"),
      df = nf([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      sf = nf([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Df = (0, ef.c)((0, bf.e)(df), "gunReady"),
      zf = (0, ef.c)((0, bf.e)(sf), "gunAimed")
  },
  40223: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff, tf) {
      return bf.set(ff, tf), ff
    }

    function Lf(ff) {
      var tf;
      return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);