export const id = 91;
export const ids = [91];
export const modules = {
  38945: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = {
      wait: function(FF) {
        return new Promise((cF => {
          setTimeout(cF, FF)
        }))
      },
      stallMs: 2e4
    };
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF;
        this.url = FF, this.options = cF, this.timing = IF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((cF => (this.fetchAbort === FF && (this.fetchAbort = null), cF)))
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
      async fetchWithRetries(FF) {
        for (let cF = 0;; cF++) {
          const IF = new URL(this.url);
          if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
          if (cF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** cF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, cF) {
        const IF = new AbortController;
        let KF;
        const sF = () => {
            clearTimeout(KF), KF = setTimeout((() => {
              IF.abort()
            }), this.timing.stallMs)
          },
          AF = () => {
            IF.abort()
          };
        cF.addEventListener("abort", AF, {
          once: !0
        }), sF();
        try {
          var uF;
          const cF = await fetch(FF, {
            signal: IF.signal
          });
          if (!cF.ok) return !1;
          const KF = null === (uF = cF.body) || void 0 === uF ? void 0 : uF.getReader();
          if (!KF) return !1;
          for (;;) {
            const {
              done: FF
            } = await KF.read();
            if (FF) return !0;
            sF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(KF), cF.removeEventListener("abort", AF)
        }
      }
    }
  },
  57473: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      createWorldgenWorker: () => rF,
      prefetchWorldgenWorker: () => iF,
      stopWorldgenWorkerPrefetch: () => bF,
      worldgenWorkerReady: () => uF,
      worldgenWorkerScriptUrl: () => oF
    });
    const KF = new(IF(38945).b)(new URL(IF.p + IF.u(90), IF.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let sF = !1,
      AF = !1;

    function uF() {
      return sF = !0, KF.ready()
    }

    function iF() {
      KF.ready()
    }

    function bF() {
      sF || AF || (AF = !0, KF.cancel())
    }

    function oF() {
      return KF.href
    }

    function rF() {
      return KF.start()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);