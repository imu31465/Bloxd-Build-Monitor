export const id = 91;
export const ids = [91];
export const modules = {
  39095: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = {
      wait: function(ss) {
        return new Promise((ds => {
          setTimeout(ds, ss)
        }))
      },
      stallMs: 2e4
    };
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
        this.url = ss, this.options = ds, this.timing = xs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ds => (this.fetchAbort === ss && (this.fetchAbort = null), ds)))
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
        for (let ds = 0;; ds++) {
          const xs = new URL(this.url);
          if (ds > 0 && xs.searchParams.set("cache-bust", `${Date.now()}-${ds}`), await this.fetchWhole(xs, ss)) return this.scriptUrl = xs, !0;
          if (ds >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ds), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ds) {
        const xs = new AbortController;
        let fs;
        const Bs = () => {
            clearTimeout(fs), fs = setTimeout((() => {
              xs.abort()
            }), this.timing.stallMs)
          },
          Gs = () => {
            xs.abort()
          };
        ds.addEventListener("abort", Gs, {
          once: !0
        }), Bs();
        try {
          var Ys;
          const ds = await fetch(ss, {
            signal: xs.signal
          });
          if (!ds.ok) return !1;
          const fs = null === (Ys = ds.body) || void 0 === Ys ? void 0 : Ys.getReader();
          if (!fs) return !1;
          for (;;) {
            const {
              done: ss
            } = await fs.read();
            if (ss) return !0;
            Bs()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fs), ds.removeEventListener("abort", Gs)
        }
      }
    }
  },
  57546: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      createWorldgenWorker: () => qs,
      prefetchWorldgenWorker: () => Xs,
      stopWorldgenWorkerPrefetch: () => rs,
      worldgenWorkerReady: () => Ys,
      worldgenWorkerScriptUrl: () => Es
    });
    const fs = new(xs(39095).e)(new URL(xs.p + xs.u(90), xs.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Bs = !1,
      Gs = !1;

    function Ys() {
      return Bs = !0, fs.ready()
    }

    function Xs() {
      fs.ready()
    }

    function rs() {
      Bs || Gs || (Gs = !0, fs.cancel())
    }

    function Es() {
      return fs.href
    }

    function qs() {
      return fs.start()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);