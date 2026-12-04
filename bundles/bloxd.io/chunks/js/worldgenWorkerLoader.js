export const id = 91;
export const ids = [91];
export const modules = {
  38880: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = {
      wait: function(ss) {
        return new Promise((Ms => {
          setTimeout(Ms, ss)
        }))
      },
      stallMs: 2e4
    };
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
        this.url = ss, this.options = Ms, this.timing = qs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Ms => (this.fetchAbort === ss && (this.fetchAbort = null), Ms)))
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
      async fetchWithRetries(ss) {
        for (let Ms = 0;; Ms++) {
          const qs = new URL(this.url);
          if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
          if (Ms >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ms), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Ms) {
        const qs = new AbortController;
        let Ps;
        const as = () => {
            clearTimeout(Ps), Ps = setTimeout((() => {
              qs.abort()
            }), this.timing.stallMs)
          },
          Ys = () => {
            qs.abort()
          };
        Ms.addEventListener("abort", Ys, {
          once: !0
        }), as();
        try {
          var bs;
          const Ms = await fetch(ss, {
            signal: qs.signal
          });
          if (!Ms.ok) return !1;
          const Ps = null === (bs = Ms.body) || void 0 === bs ? void 0 : bs.getReader();
          if (!Ps) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ps.read();
            if (ss) return !0;
            as()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ps), Ms.removeEventListener("abort", Ys)
        }
      }
    }
  },
  57529: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      createWorldgenWorker: () => zs,
      prefetchWorldgenWorker: () => gs,
      stopWorldgenWorkerPrefetch: () => vs,
      worldgenWorkerReady: () => bs,
      worldgenWorkerScriptUrl: () => Fs
    });
    const Ps = new(qs(38880).c)(new URL(qs.p + qs.u(90), qs.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let as = !1,
      Ys = !1;

    function bs() {
      return as = !0, Ps.ready()
    }

    function gs() {
      Ps.ready()
    }

    function vs() {
      as || Ys || (Ys = !0, Ps.cancel())
    }

    function Fs() {
      return Ps.href
    }

    function zs() {
      return Ps.start()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);