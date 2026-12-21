export const id = 327;
export const ids = [327];
export const modules = {
  55277: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      PostMatchWinners: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(39173),
      Tk = jk(41919),
      ck = jk(41946),
      yk = jk(2663),
      Uk = jk(42241),
      Ak = jk(42249),
      Ck = jk(1413);
    const Ek = (0, rk.memo)((function(kk) {
      var Rk, jk;
      let {
        view: Yk
      } = kk;
      const Ek = (0, yk.i)("players"),
        Gk = (0, rk.useRef)(null),
        Lk = Yk.winners.slice(0, (0, Uk.q)(Yk)),
        Dk = Yk.winners.length - Lk.length,
        bk = (0, rk.useMemo)((() => Lk.map((kk => ({
          cosmetics: (0, Uk.b)(kk, Ek.byId),
          size: 1.15,
          Cz: null,
          animation: Tk.g
        })))), [Yk.lA]),
        Bk = (0, rk.useMemo)((() => ({
          figures: bk,
          shown: bk.map((() => !0))
        })), [bk]);
      return (0, ck.d)(Gk, wk.e, Bk), (0, Ck.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Lk.length,
          "--teamColour": null !== (Rk = null === (jk = Lk[0]) || void 0 === jk ? void 0 : jk.colour) && void 0 !== Rk ? Rk : void 0
        },
        children: [(0, Ck.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Ck.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Gk
          })
        }), (0, Ck.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Lk.map((kk => (0, Ck.jsxs)("div", {
            className: Qk()("PostMatchWinnersName", {
              IsLocal: kk.isLocal
            }),
            children: [(0, Ck.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: kk.name
            }), (0, Ck.jsx)(Ak.b, {
              row: kk
            })]
          }, kk.index)))
        }), Dk > 0 && (0, Ck.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Dk]
        })]
      })
    }))
  },
  41946: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    var rk = jk(76),
      Yk = jk(5675);

    function Qk(kk, Rk, jk) {
      const Qk = (0, rk.useRef)(null),
        {
          width: wk,
          height: Tk
        } = (0, Yk.e)(kk);
      (0, rk.useEffect)((() => {
        const jk = Rk(kk.current);
        return Qk.current = jk, () => {
          jk.close(), Qk.current = null
        }
      }), [kk, Rk]), (0, rk.useEffect)((() => {
        wk <= 0 || Tk <= 0 || Qk.current.resize(wk, Tk)
      }), [wk, Tk]), (0, rk.useEffect)((() => {
        Qk.current.show(jk)
      }), [jk])
    }
  },
  41919: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      d: () => Ak,
      g: () => ck
    });
    var rk = jk(41929),
      Yk = jk(41923);

    function Qk(kk, Rk) {
      let [jk, rk, Yk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          sQ: "catmull-rom-spline",
          point: [jk, rk, Yk + (.5 === kk ? Rk : 0)]
        }
      })))
    }

    function wk(kk, Rk, jk) {
      return {
        NQ: 3200,
        loop: !0,
        fQ: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                sQ: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                sQ: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Qk(kk, jk)
          },
          ArmRightMesh: {
            timeline: Qk(Rk, -jk)
          }
        }
      }
    }
    const Tk = wk([0, 0, 0], [0, 0, 0], .07),
      ck = (0, Yk.d)((0, rk.f)(Tk), "mobIdle"),
      yk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Uk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ak = (0, Yk.d)((0, rk.f)(yk), "gunReady"),
      Ck = (0, Yk.d)((0, rk.f)(Uk), "gunAimed")
  },
  41923: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk, Rk) {
      return rk.set(kk, Rk), kk
    }

    function Qk(kk) {
      var Rk;
      return null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);