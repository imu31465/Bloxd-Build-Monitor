export const id = 289;
export const ids = [289];
export const modules = {
  54596: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      PostMatchWinners: () => ar
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(36010),
      br = tr(54598),
      kr = tr(54603),
      Sr = tr(2282),
      Rr = tr(1317),
      Nr = tr(38851),
      yr = tr(38857),
      qr = tr(1423);

    function Br(rr) {
      return Cr.i.openMobLineup(rr)
    }
    const ar = (0, pr.memo)((function(rr) {
      var Lr, tr;
      let {
        view: sr
      } = rr;
      const {
        t: Cr
      } = (0, Rr.z)(), ar = (0, Sr.i)("players"), er = (0, pr.useRef)(null), Zr = sr.winners.slice(0, (0, Nr.l)(sr)), vr = sr.winners.length - Zr.length, wr = (0, pr.useMemo)((() => Zr.map((rr => ({
        cosmetics: (0, Nr.b)(rr, ar.byId),
        size: .8,
        kY: null,
        animation: br.j
      })))), [sr.jN]), xr = (0, pr.useMemo)((() => ({
        figures: wr,
        shown: wr.map((() => !0))
      })), [wr]);
      return (0, kr.d)(er, Br, xr), (0, qr.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Zr.length,
          "--teamColour": null !== (Lr = null === (tr = Zr[0]) || void 0 === tr ? void 0 : tr.colour) && void 0 !== Lr ? Lr : void 0
        },
        children: [(0, qr.jsx)("div", {
          className: "PostMatchWinnersTitle SmallTextBold",
          children: void 0 !== sr.winningGroup && "coop" !== sr.jN.outcome ? (0, qr.jsx)(yr.e, {
            jN: sr.jN,
            group: sr.winningGroup
          }) : Cr(1 === sr.winners.length ? "postMatch:winner" : "postMatch:winners")
        }), (0, qr.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, qr.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: er
          })
        }), (0, qr.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Zr.map((rr => (0, qr.jsxs)("div", {
            className: Kr()("PostMatchWinnersName", {
              IsLocal: rr.isLocal
            }),
            children: [(0, qr.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: rr.name
            }), (0, qr.jsx)(yr.c, {
              row: rr
            })]
          }, rr.index)))
        }), vr > 0 && (0, qr.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", vr]
        })]
      })
    }))
  },
  54603: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(4122);

    function Kr(rr, Lr, tr) {
      const Kr = (0, pr.useRef)(null),
        {
          width: Cr,
          height: br
        } = (0, sr.c)(rr);
      (0, pr.useEffect)((() => {
        const tr = Lr(rr.current);
        return Kr.current = tr, () => {
          tr.close(), Kr.current = null
        }
      }), [rr, Lr]), (0, pr.useEffect)((() => {
        Cr <= 0 || br <= 0 || Kr.current.resize(Cr, br)
      }), [Cr, br]), (0, pr.useEffect)((() => {
        Kr.current.show(tr)
      }), [tr])
    }
  },
  54598: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => yr,
      g: () => Nr,
      j: () => kr
    });
    var pr = tr(39351),
      sr = tr(40987);

    function Kr(rr, Lr) {
      let [tr, pr, sr] = rr;
      return [0, .5, 1].map((rr => ({
        timeFraction: rr,
        rotation: {
          RC: "catmull-rom-spline",
          point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
        }
      })))
    }

    function Cr(rr, Lr, tr) {
      return {
        KC: 3200,
        loop: !0,
        bC: {
          Root: {
            timeline: [0, .5, 1].map((rr => ({
              timeFraction: rr,
              position: {
                RC: "catmull-rom-spline",
                point: [0, .5 === rr ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((rr => ({
              timeFraction: rr,
              rotation: {
                RC: "catmull-rom-spline",
                point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Kr(rr, tr)
          },
          ArmRightMesh: {
            timeline: Kr(Lr, -tr)
          }
        }
      }
    }
    const br = Cr([0, 0, 0], [0, 0, 0], .07),
      kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
      Sr = Cr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Rr = Cr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
      yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
  },
  40987: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr, Lr) {
      return pr.set(rr, Lr), rr
    }

    function Kr(rr) {
      var Lr;
      return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);