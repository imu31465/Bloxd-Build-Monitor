export const id = 324;
export const ids = [324];
export const modules = {
  42854: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      PartyStripFigures: () => yk
    });
    var Xk = Ck(62),
      Sk = Ck(7893),
      Tk = Ck(40190),
      wk = Ck(42862),
      ik = Ck(42872),
      Gk = Ck(7880),
      Vk = Ck(42283),
      Yk = Ck(42292),
      dk = Ck(7885);

    function uk(kk) {
      return (0, Vk.e)(kk)
    }
    class Kk {
      constructor(kk, ek, Ck) {
        this.container = kk, this.onDone = Ck, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.pd = () => {
          this.frame++;
          let kk = !1,
            ek = 0;
          if (this.keys.forEach(((Ck, Xk) => {
              var Sk;
              if (void 0 !== dk.g.current().still(Ck)) return;
              ek++;
              const Tk = function(kk, ek, Ck) {
                const Xk = kk.getBoundingClientRect(),
                  Sk = Xk.left + ek * Xk.width / Ck,
                  Tk = Xk.left + (ek + 1) * Xk.width / Ck,
                  wk = (Sk + Tk) / 2;
                let ik = null;
                for (const Jk of kk.querySelectorAll("canvas")) {
                  const kk = Jk.getBoundingClientRect();
                  "hidden" === Jk.style.visibility || 0 === kk.width || wk < kk.left || wk >= kk.right || (null === ik || Math.abs(kk.left + kk.width / 2 - wk) < Math.abs(ik.rect.left + ik.rect.width / 2 - wk)) && (ik = {
                    canvas: Jk,
                    rect: kk
                  })
                }
                if (null === ik) return null;
                const {
                  canvas: Gk,
                  rect: Vk
                } = ik, Yk = Gk.width / Vk.width, dk = Math.max(Vk.top, Xk.top), uk = Math.min(Vk.bottom, Xk.bottom), Kk = Math.round((Math.max(Vk.left, Sk) - Vk.left) * Yk), Qk = Math.round((dk - Vk.top) * Yk);
                return {
                  canvas: Gk,
                  x: Kk,
                  y: Qk,
                  width: Math.round((Math.min(Vk.right, Tk) - Vk.left) * Yk) - Kk,
                  height: Math.round((uk - Vk.top) * Yk) - Qk
                }
              }(this.container, Xk, this.keys.length);
              if (null === Tk) return void this.shownSince.delete(Xk);
              const wk = null !== (Sk = this.shownSince.get(Xk)) && void 0 !== Sk ? Sk : this.frame;
              if (this.shownSince.set(Xk, wk), kk || this.frame - wk < 20) return;
              kk = !0;
              const ik = (0, Yk.f)(Tk);
              null !== ik ? (dk.g.keep(Ck, ik), ek--) : this.shownSince.set(Xk, this.frame)
            })), 0 === ek) return this.stop(), void this.onDone();
          this.cancelFrame = uk(this.pd)
        }, this.keys = (0, dk.d)(ek), this.endAfter(6e4), this.cancelFrame = uk(this.pd)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(kk) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), kk))
      }
    }
    var Qk = Ck(5199),
      Jk = Ck(3508),
      Pk = Ck(156),
      xk = Ck(5584);

    function ck(kk, ek) {
      const [Ck, Sk] = (0, Xk.useState)(new Map), Tk = (0, Xk.useRef)(kk);
      Tk.current = kk;
      const wk = JSON.stringify(kk.map((kk => kk.name)));
      return (0, Xk.useEffect)((() => {
        const kk = Tk.current.map((kk => kk.name)).filter((kk => "" !== kk));
        if (!ek || 0 === kk.length) return;
        const Ck = new Set,
          Xk = (kk, ek) => {
            const Xk = setTimeout((() => {
              Ck.delete(Xk), ek()
            }), kk);
            Ck.add(Xk)
          },
          wk = kk => {
            Xk(2e4 + 2e4 * Math.random(), (() => {
              const ek = Tk.current.find((ek => ek.name === kk));
              if (void 0 === ek) return;
              if (document.hidden) return void wk(kk);
              const Ck = (0, Pk.Ub)(function(kk) {
                const ek = (0, Qk.i)(kk.cosmetics.emote);
                return ek.length > 0 ? ek : Jk.c
              }(ek));
              Sk((ek => new Map(ek).set(kk, Ck))), Xk((0, xk.e)(Ck) + 250, (() => {
                Sk((ek => {
                  const Ck = new Map(ek);
                  return Ck.delete(kk), Ck
                })), wk(kk)
              }))
            }))
          };
        for (const ek of kk) wk(ek);
        return () => {
          for (const kk of Ck) clearTimeout(kk);
          Sk(new Map)
        }
      }), [ek, wk]), (0, Xk.useMemo)((() => {
        if (0 !== Ck.size) return kk.map((kk => {
          var ek;
          return null !== (ek = Ck.get(kk.name)) && void 0 !== ek ? ek : null
        }))
      }), [kk, Ck])
    }
    var Ak = Ck(1402);
    const yk = (0, Xk.memo)((function(kk) {
      let {
        people: ek,
        onShown: Ck,
        onStills: Vk
      } = kk;
      const Yk = (0, Xk.useRef)(null),
        dk = (0, Xk.useRef)(Ck);
      dk.current = Ck;
      const uk = (0, Xk.useRef)(!1),
        Qk = (0, Xk.useRef)(null),
        Jk = ek.map((kk => Object.entries((0, Sk.k)(kk.cosmetics)))),
        Pk = JSON.stringify(Jk),
        xk = (0, Xk.useMemo)((() => {
          const kk = Jk.map(((kk, ek) => ({
            cosmetics: kk,
            size: 0 === ek ? Gk.g : Gk.j,
            XM: null,
            animation: wk.j,
            lift: Gk.d
          })));
          return {
            figures: kk,
            shown: kk.map((() => !0)),
            onDrawn: () => {
              var kk, ek;
              uk.current = !0, null === (kk = Qk.current) || void 0 === kk || kk.drawn(), null === (ek = dk.current) || void 0 === ek || ek.call(dk, !0)
            }
          }
        }), [Pk]),
        yk = void 0 !== Vk,
        Uk = ck(ek, !yk),
        Rk = (0, Xk.useMemo)((() => void 0 === Uk ? xk : {
          ...xk,
          emotes: Uk
        }), [xk, Uk]);
      return (0, ik.c)(Yk, Tk.f, Rk), (0, Xk.useEffect)((() => {
        var kk;
        uk.current = !1, null === (kk = dk.current) || void 0 === kk || kk.call(dk, !1)
      }), [xk]), (0, Xk.useEffect)((() => {
        if (!yk) return;
        const kk = new Kk(Yk.current, ek, Vk);
        return uk.current && kk.drawn(), Qk.current = kk, () => {
          kk.stop(), Qk.current = null
        }
      }), [yk, Pk]), (0, Ak.jsx)("div", {
        className: "PartyStripFigures",
        ref: Yk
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