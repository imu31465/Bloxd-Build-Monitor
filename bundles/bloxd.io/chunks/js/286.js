export const id = 286;
export const ids = [286];
export const modules = {
  53216: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      PostMatchWinners: () => Er
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(37476),
      dr = or(40189),
      Rr = or(40216),
      gr = or(2376),
      Xr = or(40499),
      nr = or(40505),
      Sr = or(1425);
    const Er = (0, mr.memo)((function(rr) {
      var Wr, or;
      let {
        view: xr
      } = rr;
      const Er = (0, gr.j)("players"),
        Br = (0, mr.useRef)(null),
        Nr = xr.winners.slice(0, (0, Xr.p)(xr)),
        Ur = xr.winners.length - Nr.length,
        zr = (0, mr.useMemo)((() => Nr.map((rr => ({
          cosmetics: (0, Xr.c)(rr, Er.byId),
          size: 1.15,
          eC: null,
          animation: dr.h
        })))), [xr.Cn]),
        Dr = (0, mr.useMemo)((() => ({
          figures: zr,
          shown: zr.map((() => !0))
        })), [zr]);
      return (0, Rr.d)(Br, Zr.f, Dr), (0, Sr.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Nr.length,
          "--teamColour": null !== (Wr = null === (or = Nr[0]) || void 0 === or ? void 0 : or.colour) && void 0 !== Wr ? Wr : void 0
        },
        children: [(0, Sr.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Sr.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Br
          })
        }), (0, Sr.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Nr.map((rr => (0, Sr.jsxs)("div", {
            className: Vr()("PostMatchWinnersName", {
              IsLocal: rr.isLocal
            }),
            children: [(0, Sr.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: rr.name
            }), (0, Sr.jsx)(nr.e, {
              row: rr
            })]
          }, rr.index)))
        }), Ur > 0 && (0, Sr.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Ur]
        })]
      })
    }))
  },
  40216: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(5164);

    function Vr(rr, Wr, or) {
      const Vr = (0, mr.useRef)(null),
        {
          width: Zr,
          height: dr
        } = (0, xr.d)(rr);
      (0, mr.useEffect)((() => {
        const or = Wr(rr.current);
        return Vr.current = or, () => {
          or.close(), Vr.current = null
        }
      }), [rr, Wr]), (0, mr.useEffect)((() => {
        Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
      }), [Zr, dr]), (0, mr.useEffect)((() => {
        Vr.current.show(or)
      }), [or])
    }
  },
  40189: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      g: () => nr,
      h: () => Rr
    });
    var mr = or(40200),
      xr = or(40192);

    function Vr(rr, Wr) {
      let [or, mr, xr] = rr;
      return [0, .5, 1].map((rr => ({
        timeFraction: rr,
        rotation: {
          EZ: "catmull-rom-spline",
          point: [or, mr, xr + (.5 === rr ? Wr : 0)]
        }
      })))
    }

    function Zr(rr, Wr, or) {
      return {
        RZ: 3200,
        loop: !0,
        XZ: {
          Root: {
            timeline: [0, .5, 1].map((rr => ({
              timeFraction: rr,
              position: {
                EZ: "catmull-rom-spline",
                point: [0, .5 === rr ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((rr => ({
              timeFraction: rr,
              rotation: {
                EZ: "catmull-rom-spline",
                point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Vr(rr, or)
          },
          ArmRightMesh: {
            timeline: Vr(Wr, -or)
          }
        }
      }
    }
    const dr = Zr([0, 0, 0], [0, 0, 0], .07),
      Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
      gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
      Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
  },
  40192: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      f: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr, Wr) {
      return mr.set(rr, Wr), rr
    }

    function Vr(rr) {
      var Wr;
      return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);