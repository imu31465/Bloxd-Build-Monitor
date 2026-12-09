export const id = 93;
export const ids = [93];
export const modules = {
  39773: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    const Lt = {
      wait: function(tt) {
        return new Promise((pt => {
          setTimeout(pt, tt)
        }))
      },
      stallMs: 2e4
    };
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt;
        this.url = tt, this.options = pt, this.timing = ht, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((pt => (this.fetchAbort === tt && (this.fetchAbort = null), pt)))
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
      async fetchWithRetries(tt) {
        for (let pt = 0;; pt++) {
          const ht = new URL(this.url);
          if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
          if (pt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, pt) {
        const ht = new AbortController;
        let Lt;
        const Rt = () => {
            clearTimeout(Lt), Lt = setTimeout((() => {
              ht.abort()
            }), this.timing.stallMs)
          },
          At = () => {
            ht.abort()
          };
        pt.addEventListener("abort", At, {
          once: !0
        }), Rt();
        try {
          var bt;
          const pt = await fetch(tt, {
            signal: ht.signal
          });
          if (!pt.ok) return !1;
          const Lt = null === (bt = pt.body) || void 0 === bt ? void 0 : bt.getReader();
          if (!Lt) return !1;
          for (;;) {
            const {
              done: tt
            } = await Lt.read();
            if (tt) return !0;
            Rt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Lt), pt.removeEventListener("abort", At)
        }
      }
    }
  },
  58800: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      createWorldgenWorker: () => kt,
      prefetchWorldgenWorker: () => Ut,
      stopWorldgenWorkerPrefetch: () => Gt,
      worldgenWorkerReady: () => bt,
      worldgenWorkerScriptUrl: () => et
    });
    const Lt = new(ht(39773).d)(new URL(ht.p + ht.u(92), ht.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Rt = !1,
      At = !1;

    function bt() {
      return Rt = !0, Lt.ready()
    }

    function Ut() {
      Lt.ready()
    }

    function Gt() {
      Rt || At || (At = !0, Lt.cancel())
    }

    function et() {
      return Lt.href
    }

    function kt() {
      return Lt.start()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);