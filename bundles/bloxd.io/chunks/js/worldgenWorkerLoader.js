export const id = 101;
export const ids = [101];
export const modules = {
  56794: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      d: () => FU
    });
    let nU = 0;

    function FU() {
      return nU
    }

    function OU(UU) {
      nU++;
      let jU = !1;
      const eU = UU.terminate.bind(UU);
      return UU.terminate = () => {
        jU || (jU = !0, nU--), eU()
      }, UU
    }
  },
  41657: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    const nU = {
      wait: function(UU) {
        return new Promise((jU => {
          setTimeout(jU, UU)
        }))
      },
      stallMs: 2e4
    };
    class FU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
        this.url = UU, this.options = jU, this.timing = eU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((jU => (this.fetchAbort === UU && (this.fetchAbort = null), jU)))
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
        for (let jU = 0;; jU++) {
          const eU = new URL(this.url);
          if (jU > 0 && eU.searchParams.set("cache-bust", `${Date.now()}-${jU}`), await this.fetchWhole(eU, UU)) return this.scriptUrl = eU, !0;
          if (jU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, jU) {
        const eU = new AbortController;
        let nU;
        const FU = () => {
            clearTimeout(nU), nU = setTimeout((() => {
              eU.abort()
            }), this.timing.stallMs)
          },
          OU = () => {
            eU.abort()
          };
        jU.addEventListener("abort", OU, {
          once: !0
        }), FU();
        try {
          var pU;
          const jU = await fetch(UU, {
            signal: eU.signal
          });
          if (!jU.ok) return !1;
          const nU = null === (pU = jU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!nU) return !1;
          for (;;) {
            const {
              done: UU
            } = await nU.read();
            if (UU) return !0;
            FU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(nU), jU.removeEventListener("abort", OU)
        }
      }
    }
  },
  56788: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      createWorldgenWorker: () => uU,
      prefetchWorldgenWorker: () => TU,
      stopWorldgenWorkerPrefetch: () => wU,
      worldgenWorkerReady: () => KU,
      worldgenWorkerScriptUrl: () => qU
    });
    var nU = eU(56794);
    const FU = new(eU(41657).c)(new URL(eU.p + eU.u(100), eU.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let OU = !1,
      pU = !1;

    function KU() {
      return OU = !0, FU.ready()
    }

    function TU() {
      FU.ready()
    }

    function wU() {
      OU || pU || (pU = !0, FU.cancel())
    }

    function qU() {
      return FU.href
    }

    function uU() {
      return (0, nU.c)(FU.start())
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);