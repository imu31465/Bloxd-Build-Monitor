export const id = 91;
export const ids = [91];
export const modules = {
  39039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = {
      wait: function(ss) {
        return new Promise((Cs => {
          setTimeout(Cs, ss)
        }))
      },
      stallMs: 2e4
    };
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
        this.url = ss, this.options = Cs, this.timing = ts, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Cs => (this.fetchAbort === ss && (this.fetchAbort = null), Cs)))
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
        for (let Cs = 0;; Cs++) {
          const ts = new URL(this.url);
          if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
          if (Cs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Cs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Cs) {
        const ts = new AbortController;
        let ks;
        const os = () => {
            clearTimeout(ks), ks = setTimeout((() => {
              ts.abort()
            }), this.timing.stallMs)
          },
          Es = () => {
            ts.abort()
          };
        Cs.addEventListener("abort", Es, {
          once: !0
        }), os();
        try {
          var Ps;
          const Cs = await fetch(ss, {
            signal: ts.signal
          });
          if (!Cs.ok) return !1;
          const ks = null === (Ps = Cs.body) || void 0 === Ps ? void 0 : Ps.getReader();
          if (!ks) return !1;
          for (;;) {
            const {
              done: ss
            } = await ks.read();
            if (ss) return !0;
            os()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ks), Cs.removeEventListener("abort", Es)
        }
      }
    }
  },
  57497: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      createWorldgenWorker: () => ps,
      prefetchWorldgenWorker: () => Os,
      stopWorldgenWorkerPrefetch: () => zs,
      worldgenWorkerReady: () => Ps,
      worldgenWorkerScriptUrl: () => hs
    });
    const ks = new(ts(39039).d)(new URL(ts.p + ts.u(90), ts.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let os = !1,
      Es = !1;

    function Ps() {
      return os = !0, ks.ready()
    }

    function Os() {
      ks.ready()
    }

    function zs() {
      os || Es || (Es = !0, ks.cancel())
    }

    function hs() {
      return ks.href
    }

    function ps() {
      return ks.start()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);