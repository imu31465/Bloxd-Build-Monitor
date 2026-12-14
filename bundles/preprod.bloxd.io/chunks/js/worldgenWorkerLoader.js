export const id = 96;
export const ids = [96];
export const modules = {
  39611: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    const dT = {
      wait: function(TT) {
        return new Promise((wT => {
          setTimeout(wT, TT)
        }))
      },
      stallMs: 2e4
    };
    class yT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT;
        this.url = TT, this.options = wT, this.timing = NT, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = TT
      }
      ready() {
        if (null === this.fetched) {
          const TT = new AbortController;
          this.fetchAbort = TT, this.fetched = this.fetchWithRetries(TT.signal).then((wT => (this.fetchAbort === TT && (this.fetchAbort = null), wT)))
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
      async fetchWithRetries(TT) {
        for (let wT = 0;; wT++) {
          const NT = new URL(this.url);
          if (wT > 0 && NT.searchParams.set("cache-bust", `${Date.now()}-${wT}`), await this.fetchWhole(NT, TT)) return this.scriptUrl = NT, !0;
          if (wT >= 3 || TT.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** wT), TT.aborted) return !1
        }
      }
      async fetchWhole(TT, wT) {
        const NT = new AbortController;
        let dT;
        const yT = () => {
            clearTimeout(dT), dT = setTimeout((() => {
              NT.abort()
            }), this.timing.stallMs)
          },
          rT = () => {
            NT.abort()
          };
        wT.addEventListener("abort", rT, {
          once: !0
        }), yT();
        try {
          var xT;
          const wT = await fetch(TT, {
            signal: NT.signal
          });
          if (!wT.ok) return !1;
          const dT = null === (xT = wT.body) || void 0 === xT ? void 0 : xT.getReader();
          if (!dT) return !1;
          for (;;) {
            const {
              done: TT
            } = await dT.read();
            if (TT) return !0;
            yT()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dT), wT.removeEventListener("abort", rT)
        }
      }
    }
  },
  54422: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      createWorldgenWorker: () => VT,
      prefetchWorldgenWorker: () => YT,
      stopWorldgenWorkerPrefetch: () => GT,
      worldgenWorkerReady: () => xT,
      worldgenWorkerScriptUrl: () => oT
    });
    const dT = new(NT(39611).d)(new URL(NT.p + NT.u(95), NT.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let yT = !1,
      rT = !1;

    function xT() {
      return yT = !0, dT.ready()
    }

    function YT() {
      dT.ready()
    }

    function GT() {
      yT || rT || (rT = !0, dT.cancel())
    }

    function oT() {
      return dT.href
    }

    function VT() {
      return dT.start()
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);