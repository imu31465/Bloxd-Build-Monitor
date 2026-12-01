export const id = 88;
export const ids = [88];
export const modules = {
  38446: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    const HF = {
      wait: function(FF) {
        return new Promise((jF => {
          setTimeout(jF, FF)
        }))
      },
      stallMs: 2e4
    };
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HF;
        this.url = FF, this.options = jF, this.timing = pF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((jF => (this.fetchAbort === FF && (this.fetchAbort = null), jF)))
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
        for (let jF = 0;; jF++) {
          const pF = new URL(this.url);
          if (jF > 0 && pF.searchParams.set("cache-bust", `${Date.now()}-${jF}`), await this.fetchWhole(pF, FF)) return this.scriptUrl = pF, !0;
          if (jF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, jF) {
        const pF = new AbortController;
        let HF;
        const oF = () => {
            clearTimeout(HF), HF = setTimeout((() => {
              pF.abort()
            }), this.timing.stallMs)
          },
          vF = () => {
            pF.abort()
          };
        jF.addEventListener("abort", vF, {
          once: !0
        }), oF();
        try {
          var WF;
          const jF = await fetch(FF, {
            signal: pF.signal
          });
          if (!jF.ok) return !1;
          const HF = null === (WF = jF.body) || void 0 === WF ? void 0 : WF.getReader();
          if (!HF) return !1;
          for (;;) {
            const {
              done: FF
            } = await HF.read();
            if (FF) return !0;
            oF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(HF), jF.removeEventListener("abort", vF)
        }
      }
    }
  },
  56064: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      createWorldgenWorker: () => CF,
      prefetchWorldgenWorker: () => tF,
      stopWorldgenWorkerPrefetch: () => KF,
      worldgenWorkerReady: () => WF,
      worldgenWorkerScriptUrl: () => zF
    });
    const HF = new(pF(38446).e)(new URL(pF.p + pF.u(87), pF.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let oF = !1,
      vF = !1;

    function WF() {
      return oF = !0, HF.ready()
    }

    function tF() {
      HF.ready()
    }

    function KF() {
      oF || vF || (vF = !0, HF.cancel())
    }

    function zF() {
      return HF.href
    }

    function CF() {
      return HF.start()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);