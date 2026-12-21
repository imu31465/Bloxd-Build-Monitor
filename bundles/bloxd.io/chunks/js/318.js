export const id = 318;
export const ids = [92, 318];
export const modules = {
  42577: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => wk,
      j: () => Ck,
      m: () => Uk,
      p: () => yk,
      r: () => ck
    });
    var rk = jk(76),
      Yk = jk(961);
    const Qk = {
      frame: kk => {
        const Rk = requestAnimationFrame((() => {
          kk()
        }));
        return () => {
          cancelAnimationFrame(Rk)
        }
      },
      afterFrame: kk => {
        const Rk = setTimeout(kk, 0);
        return () => {
          clearTimeout(Rk)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk.d,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = kk, this.page = Rk, this.onHiddenMount = jk, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (kk(), () => {}) : (Rk ? this.waiting.unshift(kk) : this.waiting.push(kk), this.schedule(), () => {
          const Rk = this.waiting.indexOf(kk);
          Rk >= 0 && (this.waiting.splice(Rk, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(kk) {
        this.finishing = !0, this.allMounted.length = 0;
        const Rk = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Rk))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Rk() : this.page.afterFrame(Rk)
      }
      whenAllMounted(kk) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
          const Rk = this.allMounted.indexOf(kk);
          Rk >= 0 && this.allMounted.splice(Rk, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Rk = performance.now();
        for (; this.waiting.length > 0 && kk() && (this.mountNext(), !(performance.now() - Rk >= 30)););
      }
      mountWhile(kk) {
        for (; this.waiting.length > 0 && kk();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((kk => {
          this.cancelIdle = null, this.mountForTask((() => kk.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const kk = this.waiting.shift(),
          Rk = !this.shown,
          jk = performance.now();
        try {
          kk()
        } finally {
          Rk && this.onHiddenMount(performance.now() - jk), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const kk of this.allMounted.splice(0)) kk()
        }
      }
      stop() {
        var kk, Rk, jk;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null, null === (Rk = this.cancelFrame) || void 0 === Rk || Rk.call(this), this.cancelFrame = null, null === (jk = this.cancelAfterFrame) || void 0 === jk || jk.call(this), this.cancelAfterFrame = null
      }
    }
    let Tk = null;

    function ck(kk) {
      return Tk = kk, () => {
        Tk === kk && (Tk = null)
      }
    }

    function yk() {
      var kk;
      null === (kk = Tk) || void 0 === kk || kk.hurry()
    }

    function Uk(kk) {
      null !== Tk ? Tk.finish(kk) : kk()
    }
    const Ak = (0, rk.createContext)(null);

    function Ck(kk) {
      let {
        children: Rk,
        first: jk = !1
      } = kk;
      const Yk = (0, rk.useContext)(Ak),
        [Qk, wk] = (0, rk.useState)(null === Yk);
      return (0, rk.useEffect)((() => {
        if (!Qk && null !== Yk) return Yk.request((() => {
          wk(!0)
        }), jk)
      }), [jk, Qk, Yk]), Qk ? (0, rk.createElement)(rk.Fragment, null, Rk) : null
    }
  },
  41987: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      f: () => wk,
      g: () => ck,
      h: () => yk
    });
    let rk = 0;
    const Yk = new Set;

    function Qk() {
      for (const kk of [...Yk]) kk()
    }

    function wk(kk) {
      let Rk = !0;
      rk++, 1 === rk && Qk();
      const jk = () => {
        Rk && (Rk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", jk), rk--, 0 === rk && Qk())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? jk() : null === kk || void 0 === kk || kk.addEventListener("abort", jk, {
        once: !0
      }), jk
    }

    function Tk(kk, Rk) {
      const jk = wk(Rk);
      return kk.then(jk, jk), kk
    }

    function ck() {
      return rk > 0
    }

    function yk(kk) {
      return Yk.add(kk), () => {
        Yk.delete(kk)
      }
    }
  },
  42371: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    var rk = jk(41574);
    let Yk = null;

    function Qk(kk) {
      Yk = kk
    }

    function wk() {
      const kk = Yk;
      if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.UW)) return null;
      if ((0, rk.i)(kk)) return !1;
      try {
        return kk.UW()
      } catch (Rk) {
        return (0, rk.m)(kk, Rk), !1
      }
    }
  },
  41380: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => nk,
      e: () => Zk,
      g: () => Ik,
      h: () => Hk,
      j: () => Kk,
      k: () => lk,
      n: () => qk,
      r: () => dk,
      s: () => tk,
      u: () => ak,
      w: () => pk,
      x: () => Sk
    });
    var rk = jk(7196);
    const Yk = 30,
      Qk = 4,
      wk = 10,
      Tk = 5,
      ck = 3;
    let yk = 0,
      Uk = [],
      Ak = !1,
      Ck = !1,
      Ek = null,
      Gk = !1,
      Lk = Number.NEGATIVE_INFINITY,
      Dk = [],
      bk = [],
      Bk = [];

    function Ik() {
      0 === yk && (Ak = !1, Ck = !1, Ek = null, Gk = !1), yk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, yk--)
      }
    }

    function dk() {
      var kk;
      let Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk,
        jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      yk + Uk.length === 0 && (Ak = !1);
      const rk = {
        fps: Rk,
        costAware: null !== (kk = jk.costAware) && void 0 !== kk && kk
      };
      return rk.costAware && !Uk.some(zk) && (bk = []), Uk.push(rk), () => {
        const kk = Uk.indexOf(rk);
        kk >= 0 && Uk.splice(kk, 1)
      }
    }

    function lk(kk) {
      kk && !Ck && (Ck = !0, Ek = performance.now())
    }

    function Sk() {
      return Ek
    }

    function qk(kk) {
      Gk = kk
    }

    function nk() {
      return Gk
    }

    function Kk(kk) {
      Ak = kk
    }

    function ak() {
      return yk > 0
    }

    function pk(kk) {
      if ((0, rk.b)(kk), yk + Uk.length > 0) {
        const Rk = Fk() ? bk.length < ck ? 0 : Math.min(...bk) : 0;
        if (Ak || kk - Lk < function(kk, Rk) {
            return Math.max(1e3 / kk, wk * Rk)
          }(Math.min(yk > 0 ? Yk : 1 / 0, ...Uk.map((kk => kk.fps))), Rk) - Qk) return !1
      }
      return Lk = kk, !0
    }

    function zk(kk) {
      return kk.costAware
    }

    function Fk() {
      return 0 === yk && Uk.length > 0 && Uk.every(zk)
    }

    function Hk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Bk.push(kk), () => (Bk = Bk.filter((Rk => Rk !== kk)), kk)
    }

    function Zk(kk) {
      return Dk.push(kk), () => {
        Dk = Dk.filter((Rk => Rk !== kk))
      }
    }

    function tk(kk) {
      Fk() && (bk.push(kk), bk.length > Tk && bk.shift());
      for (const rk of Bk) rk.draws++, rk.costMs += kk, rk.maxMs = Math.max(rk.maxMs, kk);
      if (0 === Dk.length) return;
      const Rk = Dk;
      Dk = [];
      for (const rk of Rk) try {
        rk()
      } catch (jk) {
        console.warn("[bloxd-previews] an after-draw callback threw", jk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);