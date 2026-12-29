export const id = 264;
export const ids = [264];
export const modules = {
  14271: (kk, ek, Ck) => {
    async function Xk(kk) {
      const ek = await fetch(kk, {
        priority: "low"
      });
      if (!ek.ok) throw new Error(`Fetching ${kk} failed: HTTP ${ek.status}`);
      const Ck = ek.body.getReader();
      for (; !(await Ck.read()).done;);
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  14296: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      let {
        afterJoin: Ck,
        joining: Xk,
        idle: Sk,
        fetchFile: Tk,
        ik: wk = () => !1
      } = ek;
      const ik = ek => {
        ek >= kk.length || wk() || Ck((() => {
          Sk((() => {
            wk() || (Xk() ? ik(ek) : Tk(kk[ek]).catch((() => {})).finally((() => {
              ik(ek + 1)
            })))
          }))
        }))
      };
      ik(0)
    }
    Ck.d(ek, {
      c: () => Xk
    })
  },
  14307: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => wk,
      j: () => Tk,
      n: () => Sk
    });
    class Xk {
      constructor(kk) {
        this.maxMs = kk, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(kk) {
        this.entered(), "settled" === this.phase ? kk() : this.waiters.push(kk)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const kk = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (kk > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), kk);
        else {
          this.phase = "settled";
          for (const kk of this.waiters.splice(0)) try {
            kk()
          } catch (ek) {
            console.error("A wait for the join's chunks failed", ek)
          }
        }
      }
    }
    const Sk = new Xk(8e3),
      Tk = new Xk(6e4);

    function wk() {
      Sk.chunkArrived(), Tk.chunkArrived()
    }

    function ik() {
      Sk.worldReset(), Tk.worldReset()
    }
  },
  14299: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      h: () => Kk,
      k: () => Qk
    });
    var Xk = Ck(21),
      Sk = Ck(1271),
      Tk = Ck(14307),
      wk = Ck(26),
      ik = Ck(931);

    function Gk(kk, ek, Ck) {
      const Xk = Ck => {
          (0, Sk.b)(ek(), (() => {
            "inGame" === ek() ? kk.whenSettled(Ck) : Ck()
          }))
        },
        Tk = wk.k.subscribe("appManagerUpdated|gameState", (ek => {
          if ("inGame" !== ek)
            for (const Ck of kk.left()) Xk(Ck);
          else kk.entered()
        }));
      return {
        wait: {
          afterJoin: Xk,
          joining: () => {
            const Ck = ek();
            return (0, Sk.d)(Ck) || "inGame" === Ck && !kk.settled
          },
          idle: Ck
        },
        settledIdle: (kk, ek) => {
          let Sk = null,
            Tk = !1;
          return Xk((() => {
            Tk || (Sk = Ck(kk, ek))
          })), () => {
            var kk;
            Tk = !0, null === (kk = Sk) || void 0 === kk || kk()
          }
        },
        stop: () => {
          wk.k.unsubscribe(Tk)
        }
      }
    }
    const Vk = () => Xk.b.get("gameState"),
      Yk = Gk(Tk.j, Vk, ik.h),
      dk = Gk(Tk.n, Vk, ik.h),
      uk = Yk.wait,
      Kk = dk.wait,
      Qk = dk.settledIdle
  },
  14282: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Gk
    });
    var Xk = Ck(14288),
      Sk = Ck(14271),
      Tk = Ck(8679),
      wk = Ck(14296);

    function ik(kk, ek) {
      return kk.find((kk => {
        var Ck;
        const Xk = null === (Ck = /\.([^.]+)$/.exec(kk.split("?", 1)[0])) || void 0 === Ck ? void 0 : Ck[1];
        return void 0 !== Xk && ek(Xk.toLowerCase())
      }))
    }
    const Gk = function(kk) {
      const ek = new Set,
        Ck = new Set,
        Sk = ek => ek.flatMap((ek => {
          const Ck = ik((0, Xk.q)(ek).src, kk.canPlay);
          return void 0 === Ck ? [] : [Ck]
        }));
      return Tk => {
        var ik;
        const Gk = (0, Xk.g)(Tk),
          Vk = [];
        ek.has(Gk) || (ek.add(Gk), Vk.push(...Sk((0, Xk.i)(Gk).filter((kk => kk !== Tk)))));
        const [Yk, dk] = null !== (ik = [...Xk.c].find((kk => {
          let [, ek] = kk;
          return ek.includes(Gk)
        }))) && void 0 !== ik ? ik : [void 0, []];
        if (void 0 !== Yk && !Ck.has(Yk)) {
          Ck.add(Yk);
          for (const kk of dk) ek.has(kk) || (ek.add(kk), Vk.push(...Sk((0, Xk.i)(kk))))
        }
        Vk.length > 0 && (0, wk.c)(Vk, kk)
      }
    }({
      ...Ck(14299).e,
      fetchFile: Sk.d,
      canPlay: kk => !!Tk.Howler.codecs(kk)
    })
  },
  14263: (kk, ek, Ck) => {
    Ck.r(ek);
    var Xk = Ck(1175),
      Sk = Ck(14271),
      Tk = Ck(8679),
      wk = Ck(14273),
      ik = Ck(931),
      Gk = Ck(14282),
      Vk = Ck(7909),
      Yk = Ck(14288),
      dk = Ck(2384);
    let uk = null,
      Kk = null,
      Qk = null,
      Jk = 0;

    function Pk(kk, ek, Ck) {
      if ("loaded" !== kk.state()) return void(Kk = {
        volume: ek,
        inputAt: Ck
      });
      if (Kk = null, (0, dk.b)(Ck)) return;
      const Xk = null !== Qk && kk._playLock ? Qk : kk.play(wk.b);
      (0, wk.f)(kk, .5 * ek, Xk), Jk = Ck, kk._playLock && Xk !== Qk && kk.once("resume", (() => {
        (0, dk.b)(Jk) && (0, wk.f)(kk, 0, Xk)
      })), Qk = kk._playLock ? Xk : null
    }(0, dk.q)(((kk, ek) => {
      var Ck;
      const Sk = uk ??= function() {
        const kk = new Tk.Howl({
          src: [...(0, Yk.q)("uiClick").src]
        });
        return kk.once("load", (() => {
          Kk && Pk(kk, Kk.volume, Kk.inputAt)
        })), kk
      }();
      (0, Vk.h)() && "running" !== (null === (Ck = Tk.howlerOutput.ctx) || void 0 === Ck ? void 0 : Ck.state) ? (0, Xk.e)(performance.now(), (() => {
        Pk(Sk, kk, ek)
      })) : Pk(Sk, kk, ek)
    })), (0, ik.h)((() => {
      const kk = (0, Gk.d)((0, Yk.q)("uiClick").src, (kk => !!Tk.Howler.codecs(kk)));
      void 0 === kk || uk || (0, Sk.d)(kk).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);