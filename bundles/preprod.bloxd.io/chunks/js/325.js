export const id = 325;
export const ids = [325];
export const modules = {
  55345: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      PostMatchWinners: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(40190),
      ik = Ck(42862),
      Gk = Ck(42872),
      Vk = Ck(2816),
      Yk = Ck(10942),
      dk = Ck(10940),
      uk = Ck(1402);
    const Kk = (0, Xk.memo)((function(kk) {
      var ek, Ck;
      let {
        view: Sk
      } = kk;
      const Kk = (0, Vk.i)("players"),
        Qk = (0, Xk.useRef)(null),
        Jk = Sk.winners.slice(0, (0, Yk.D)(Sk)),
        Pk = Sk.winners.length - Jk.length,
        xk = (0, Xk.useMemo)((() => Jk.map((kk => ({
          cosmetics: (0, Yk.k)(kk, Kk.byId),
          size: 1.15,
          XM: null,
          animation: ik.j
        })))), [Sk.report]),
        ck = (0, Xk.useMemo)((() => ({
          figures: xk,
          shown: xk.map((() => !0))
        })), [xk]);
      return (0, Gk.c)(Qk, wk.f, ck), (0, uk.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Jk.length,
          "--teamColour": null !== (ek = null === (Ck = Jk[0]) || void 0 === Ck ? void 0 : Ck.colour) && void 0 !== ek ? ek : void 0
        },
        children: [(0, uk.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, uk.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Qk
          })
        }), (0, uk.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Jk.map((kk => (0, uk.jsxs)("div", {
            className: Tk()("PostMatchWinnersName", {
              IsLocal: kk.isLocal
            }),
            children: [(0, uk.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: kk.name
            }), (0, uk.jsx)(dk.d, {
              row: kk
            })]
          }, kk.index)))
        }), Pk > 0 && (0, uk.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Pk]
        })]
      })
    }))
  },
  42872: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(6367);

    function Tk(kk, ek, Ck) {
      const Tk = (0, Xk.useRef)(null),
        {
          width: wk,
          height: ik
        } = (0, Sk.d)(kk);
      (0, Xk.useEffect)((() => {
        const Ck = ek(kk.current);
        return Tk.current = Ck, () => {
          Ck.close(), Tk.current = null
        }
      }), [kk, ek]), (0, Xk.useEffect)((() => {
        wk <= 0 || ik <= 0 || Tk.current.resize(wk, ik)
      }), [wk, ik]), (0, Xk.useEffect)((() => {
        Tk.current.show(Ck)
      }), [Ck])
    }
  },
  42862: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk,
      g: () => dk,
      j: () => Gk
    });
    var Xk = Ck(42867),
      Sk = Ck(42865);

    function Tk(kk, ek) {
      let [Ck, Xk, Sk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          DX: "catmull-rom-spline",
          point: [Ck, Xk, Sk + (.5 === kk ? ek : 0)]
        }
      })))
    }

    function wk(kk, ek, Ck) {
      return {
        MX: 3200,
        loop: !0,
        LX: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                DX: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                DX: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Tk(kk, Ck)
          },
          ArmRightMesh: {
            timeline: Tk(ek, -Ck)
          }
        }
      }
    }
    const ik = wk([0, 0, 0], [0, 0, 0], .07),
      Gk = (0, Sk.d)((0, Xk.d)(ik), "mobIdle"),
      Vk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Yk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      dk = (0, Sk.d)((0, Xk.d)(Vk), "gunReady"),
      uk = (0, Sk.d)((0, Xk.d)(Yk), "gunAimed")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);