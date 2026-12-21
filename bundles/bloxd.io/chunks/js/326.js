export const id = 326;
export const ids = [326];
export const modules = {
  41913: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      PartyStripFigures: () => dk
    });
    var rk = jk(76),
      Yk = jk(7228),
      Qk = jk(39173),
      wk = jk(41919),
      Tk = jk(41946),
      ck = jk(7209),
      yk = jk(41380),
      Uk = jk(41393),
      Ak = jk(7225);

    function Ck(kk) {
      return (0, yk.e)(kk)
    }
    class Ek {
      constructor(kk, Rk, jk) {
        this.container = kk, this.onDone = jk, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.vA = () => {
          this.frame++;
          let kk = !1,
            Rk = 0;
          if (this.keys.forEach(((jk, rk) => {
              var Yk;
              if (void 0 !== Ak.i.current().still(jk)) return;
              Rk++;
              const Qk = function(kk, Rk, jk) {
                const rk = kk.getBoundingClientRect(),
                  Yk = rk.left + Rk * rk.width / jk,
                  Qk = rk.left + (Rk + 1) * rk.width / jk,
                  wk = (Yk + Qk) / 2;
                let Tk = null;
                for (const Lk of kk.querySelectorAll("canvas")) {
                  const kk = Lk.getBoundingClientRect();
                  "hidden" === Lk.style.visibility || 0 === kk.width || wk < kk.left || wk >= kk.right || (null === Tk || Math.abs(kk.left + kk.width / 2 - wk) < Math.abs(Tk.rect.left + Tk.rect.width / 2 - wk)) && (Tk = {
                    canvas: Lk,
                    rect: kk
                  })
                }
                if (null === Tk) return null;
                const {
                  canvas: ck,
                  rect: yk
                } = Tk, Uk = ck.width / yk.width, Ak = Math.max(yk.top, rk.top), Ck = Math.min(yk.bottom, rk.bottom), Ek = Math.round((Math.max(yk.left, Yk) - yk.left) * Uk), Gk = Math.round((Ak - yk.top) * Uk);
                return {
                  canvas: ck,
                  x: Ek,
                  y: Gk,
                  width: Math.round((Math.min(yk.right, Qk) - yk.left) * Uk) - Ek,
                  height: Math.round((Ck - yk.top) * Uk) - Gk
                }
              }(this.container, rk, this.keys.length);
              if (null === Qk) return void this.shownSince.delete(rk);
              const wk = null !== (Yk = this.shownSince.get(rk)) && void 0 !== Yk ? Yk : this.frame;
              if (this.shownSince.set(rk, wk), kk || this.frame - wk < 20) return;
              kk = !0;
              const Tk = (0, Uk.f)(Qk);
              null !== Tk ? (Ak.i.keep(jk, Tk), Rk--) : this.shownSince.set(rk, this.frame)
            })), 0 === Rk) return this.stop(), void this.onDone();
          this.cancelFrame = Ck(this.vA)
        }, this.keys = (0, Ak.e)(Rk), this.endAfter(6e4), this.cancelFrame = Ck(this.vA)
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
    var Gk = jk(4602),
      Lk = jk(3287),
      Dk = jk(472),
      bk = jk(4977);

    function Bk(kk, Rk) {
      const [jk, Yk] = (0, rk.useState)(new Map), Qk = (0, rk.useRef)(kk);
      Qk.current = kk;
      const wk = JSON.stringify(kk.map((kk => kk.name)));
      return (0, rk.useEffect)((() => {
        const kk = Qk.current.map((kk => kk.name)).filter((kk => "" !== kk));
        if (!Rk || 0 === kk.length) return;
        const jk = new Set,
          rk = (kk, Rk) => {
            const rk = setTimeout((() => {
              jk.delete(rk), Rk()
            }), kk);
            jk.add(rk)
          },
          wk = kk => {
            rk(2e4 + 2e4 * Math.random(), (() => {
              const Rk = Qk.current.find((Rk => Rk.name === kk));
              if (void 0 === Rk) return;
              if (document.hidden) return void wk(kk);
              const jk = (0, Dk.kc)(function(kk) {
                const Rk = (0, Gk.g)(kk.cosmetics.emote);
                return Rk.length > 0 ? Rk : Lk.f
              }(Rk));
              Yk((Rk => new Map(Rk).set(kk, jk))), rk((0, bk.e)(jk) + 250, (() => {
                Yk((Rk => {
                  const jk = new Map(Rk);
                  return jk.delete(kk), jk
                })), wk(kk)
              }))
            }))
          };
        for (const Rk of kk) wk(Rk);
        return () => {
          for (const kk of jk) clearTimeout(kk);
          Yk(new Map)
        }
      }), [Rk, wk]), (0, rk.useMemo)((() => {
        if (0 !== jk.size) return kk.map((kk => {
          var Rk;
          return null !== (Rk = jk.get(kk.name)) && void 0 !== Rk ? Rk : null
        }))
      }), [kk, jk])
    }
    var Ik = jk(1413);
    const dk = (0, rk.memo)((function(kk) {
      let {
        people: Rk,
        onShown: jk,
        onStills: yk
      } = kk;
      const Uk = (0, rk.useRef)(null),
        Ak = (0, rk.useRef)(jk);
      Ak.current = jk;
      const Ck = (0, rk.useRef)(!1),
        Gk = (0, rk.useRef)(null),
        Lk = Rk.map((kk => Object.entries((0, Yk.k)(kk.cosmetics)))),
        Dk = JSON.stringify(Lk),
        bk = (0, rk.useMemo)((() => {
          const kk = Lk.map(((kk, Rk) => ({
            cosmetics: kk,
            size: 0 === Rk ? ck.d : ck.f,
            Cz: null,
            animation: wk.g,
            lift: ck.c
          })));
          return {
            figures: kk,
            shown: kk.map((() => !0)),
            onDrawn: () => {
              var kk, Rk;
              Ck.current = !0, null === (kk = Gk.current) || void 0 === kk || kk.drawn(), null === (Rk = Ak.current) || void 0 === Rk || Rk.call(Ak, !0)
            }
          }
        }), [Dk]),
        dk = void 0 !== yk,
        lk = Bk(Rk, !dk),
        Sk = (0, rk.useMemo)((() => void 0 === lk ? bk : {
          ...bk,
          emotes: lk
        }), [bk, lk]);
      return (0, Tk.d)(Uk, Qk.e, Sk), (0, rk.useEffect)((() => {
        var kk;
        Ck.current = !1, null === (kk = Ak.current) || void 0 === kk || kk.call(Ak, !1)
      }), [bk]), (0, rk.useEffect)((() => {
        if (!dk) return;
        const kk = new Ek(Uk.current, Rk, yk);
        return Ck.current && kk.drawn(), Gk.current = kk, () => {
          kk.stop(), Gk.current = null
        }
      }), [dk, Dk]), (0, Ik.jsx)("div", {
        className: "PartyStripFigures",
        ref: Uk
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