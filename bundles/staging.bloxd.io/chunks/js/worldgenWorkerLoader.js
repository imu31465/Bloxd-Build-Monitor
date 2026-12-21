export const id = 101;
export const ids = [101];
export const modules = {
  56353: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Yk
    });
    let rk = 0;

    function Yk() {
      return rk
    }

    function Qk(kk) {
      rk++;
      let Rk = !1;
      const jk = kk.terminate.bind(kk);
      return kk.terminate = () => {
        Rk || (Rk = !0, rk--), jk()
      }, kk
    }
  },
  41398: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = {
      wait: function(kk) {
        return new Promise((Rk => {
          setTimeout(Rk, kk)
        }))
      },
      stallMs: 2e4
    };
    class Yk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk;
        this.url = kk, this.options = Rk, this.timing = jk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((Rk => (this.fetchAbort === kk && (this.fetchAbort = null), Rk)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(kk) {
        for (let Rk = 0;; Rk++) {
          const jk = new URL(this.url);
          if (Rk > 0 && jk.searchParams.set("cache-bust", `${Date.now()}-${Rk}`), await this.fetchWhole(jk, kk)) return this.scriptUrl = jk, !0;
          if (Rk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Rk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, Rk) {
        const jk = new AbortController;
        let rk;
        const Yk = () => {
            clearTimeout(rk), rk = setTimeout((() => {
              jk.abort()
            }), this.timing.stallMs)
          },
          Qk = () => {
            jk.abort()
          };
        Rk.addEventListener("abort", Qk, {
          once: !0
        }), Yk();
        try {
          var wk;
          const Rk = await fetch(kk, {
            signal: jk.signal
          });
          if (!Rk.ok) return !1;
          const rk = null === (wk = Rk.body) || void 0 === wk ? void 0 : wk.getReader();
          if (!rk) return !1;
          for (;;) {
            const {
              done: kk
            } = await rk.read();
            if (kk) return !0;
            Yk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rk), Rk.removeEventListener("abort", Qk)
        }
      }
    }
  },
  56351: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      createWorldgenWorker: () => Ak,
      prefetchWorldgenWorker: () => ck,
      stopWorldgenWorkerPrefetch: () => yk,
      worldgenWorkerReady: () => Tk,
      worldgenWorkerScriptUrl: () => Uk
    });
    var rk = jk(56353);
    const Yk = new(jk(41398).c)(new URL(jk.p + jk.u(100), jk.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Qk = !1,
      wk = !1;

    function Tk() {
      return Qk = !0, Yk.ready()
    }

    function ck() {
      Yk.ready()
    }

    function yk() {
      Qk || wk || (wk = !0, Yk.cancel())
    }

    function Uk() {
      return Yk.href
    }

    function Ak() {
      return (0, rk.d)(Yk.start())
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);