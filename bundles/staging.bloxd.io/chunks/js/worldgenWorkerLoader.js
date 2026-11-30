export const id = 85;
export const ids = [85];
export const modules = {
  38175: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    const oC = {
      wait: function(CC) {
        return new Promise((DC => {
          setTimeout(DC, CC)
        }))
      },
      stallMs: 2e4
    };
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
        this.url = CC, this.options = DC, this.timing = lC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((DC => (this.fetchAbort === CC && (this.fetchAbort = null), DC)))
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
      async fetchWithRetries(CC) {
        for (let DC = 0;; DC++) {
          const lC = new URL(this.url);
          if (DC > 0 && lC.searchParams.set("cache-bust", `${Date.now()}-${DC}`), await this.fetchWhole(lC, CC)) return this.scriptUrl = lC, !0;
          if (DC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, DC) {
        const lC = new AbortController;
        let oC;
        const aC = () => {
            clearTimeout(oC), oC = setTimeout((() => {
              lC.abort()
            }), this.timing.stallMs)
          },
          PC = () => {
            lC.abort()
          };
        DC.addEventListener("abort", PC, {
          once: !0
        }), aC();
        try {
          var AC;
          const DC = await fetch(CC, {
            signal: lC.signal
          });
          if (!DC.ok) return !1;
          const oC = null === (AC = DC.body) || void 0 === AC ? void 0 : AC.getReader();
          if (!oC) return !1;
          for (;;) {
            const {
              done: CC
            } = await oC.read();
            if (CC) return !0;
            aC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(oC), DC.removeEventListener("abort", PC)
        }
      }
    }
  },
  55479: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      createWorldgenWorker: () => bC,
      prefetchWorldgenWorker: () => KC,
      stopWorldgenWorkerPrefetch: () => LC,
      worldgenWorkerReady: () => AC,
      worldgenWorkerScriptUrl: () => vC
    });
    const oC = new(lC(38175).e)(new URL(lC.p + lC.u(84), lC.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let aC = !1,
      PC = !1;

    function AC() {
      return aC = !0, oC.ready()
    }

    function KC() {
      oC.ready()
    }

    function LC() {
      aC || PC || (PC = !0, oC.cancel())
    }

    function vC() {
      return oC.href
    }

    function bC() {
      return oC.start()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);