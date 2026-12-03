export const id = 91;
export const ids = [91];
export const modules = {
  39243: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = {
      wait: function(UU) {
        return new Promise((uU => {
          setTimeout(uU, UU)
        }))
      },
      stallMs: 2e4
    };
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU;
        this.url = UU, this.options = uU, this.timing = FU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((uU => (this.fetchAbort === UU && (this.fetchAbort = null), uU)))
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
      async fetchWithRetries(UU) {
        for (let uU = 0;; uU++) {
          const FU = new URL(this.url);
          if (uU > 0 && FU.searchParams.set("cache-bust", `${Date.now()}-${uU}`), await this.fetchWhole(FU, UU)) return this.scriptUrl = FU, !0;
          if (uU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** uU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, uU) {
        const FU = new AbortController;
        let tU;
        const aU = () => {
            clearTimeout(tU), tU = setTimeout((() => {
              FU.abort()
            }), this.timing.stallMs)
          },
          gU = () => {
            FU.abort()
          };
        uU.addEventListener("abort", gU, {
          once: !0
        }), aU();
        try {
          var pU;
          const uU = await fetch(UU, {
            signal: FU.signal
          });
          if (!uU.ok) return !1;
          const tU = null === (pU = uU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!tU) return !1;
          for (;;) {
            const {
              done: UU
            } = await tU.read();
            if (UU) return !0;
            aU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tU), uU.removeEventListener("abort", gU)
        }
      }
    }
  },
  57704: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      createWorldgenWorker: () => AU,
      prefetchWorldgenWorker: () => nU,
      stopWorldgenWorkerPrefetch: () => NU,
      worldgenWorkerReady: () => pU,
      worldgenWorkerScriptUrl: () => dU
    });
    const tU = new(FU(39243).d)(new URL(FU.p + FU.u(90), FU.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let aU = !1,
      gU = !1;

    function pU() {
      return aU = !0, tU.ready()
    }

    function nU() {
      tU.ready()
    }

    function NU() {
      aU || gU || (gU = !0, tU.cancel())
    }

    function dU() {
      return tU.href
    }

    function AU() {
      return tU.start()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);