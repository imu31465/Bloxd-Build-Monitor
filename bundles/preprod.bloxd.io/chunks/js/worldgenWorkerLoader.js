export const id = 93;
export const ids = [93];
export const modules = {
  39496: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = {
      wait: function(PP) {
        return new Promise((JP => {
          setTimeout(JP, PP)
        }))
      },
      stallMs: 2e4
    };
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP;
        this.url = PP, this.options = JP, this.timing = RP, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = PP
      }
      ready() {
        if (null === this.fetched) {
          const PP = new AbortController;
          this.fetchAbort = PP, this.fetched = this.fetchWithRetries(PP.signal).then((JP => (this.fetchAbort === PP && (this.fetchAbort = null), JP)))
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
      async fetchWithRetries(PP) {
        for (let JP = 0;; JP++) {
          const RP = new URL(this.url);
          if (JP > 0 && RP.searchParams.set("cache-bust", `${Date.now()}-${JP}`), await this.fetchWhole(RP, PP)) return this.scriptUrl = RP, !0;
          if (JP >= 3 || PP.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JP), PP.aborted) return !1
        }
      }
      async fetchWhole(PP, JP) {
        const RP = new AbortController;
        let AP;
        const fP = () => {
            clearTimeout(AP), AP = setTimeout((() => {
              RP.abort()
            }), this.timing.stallMs)
          },
          sP = () => {
            RP.abort()
          };
        JP.addEventListener("abort", sP, {
          once: !0
        }), fP();
        try {
          var SP;
          const JP = await fetch(PP, {
            signal: RP.signal
          });
          if (!JP.ok) return !1;
          const AP = null === (SP = JP.body) || void 0 === SP ? void 0 : SP.getReader();
          if (!AP) return !1;
          for (;;) {
            const {
              done: PP
            } = await AP.read();
            if (PP) return !0;
            fP()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AP), JP.removeEventListener("abort", sP)
        }
      }
    }
  },
  58657: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      createWorldgenWorker: () => IP,
      prefetchWorldgenWorker: () => GP,
      stopWorldgenWorkerPrefetch: () => lP,
      worldgenWorkerReady: () => SP,
      worldgenWorkerScriptUrl: () => wP
    });
    const AP = new(RP(39496).d)(new URL(RP.p + RP.u(92), RP.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let fP = !1,
      sP = !1;

    function SP() {
      return fP = !0, AP.ready()
    }

    function GP() {
      AP.ready()
    }

    function lP() {
      fP || sP || (sP = !0, AP.cancel())
    }

    function wP() {
      return AP.href
    }

    function IP() {
      return AP.start()
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);