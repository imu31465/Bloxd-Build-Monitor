export const id = 84;
export const ids = [84];
export const modules = {
  37972: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    const eJ = {
      wait: function(JJ) {
        return new Promise((ZJ => {
          setTimeout(ZJ, JJ)
        }))
      },
      stallMs: 2e4
    };
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eJ;
        this.url = JJ, this.options = ZJ, this.timing = cJ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = JJ
      }
      ready() {
        if (null === this.fetched) {
          const JJ = new AbortController;
          this.fetchAbort = JJ, this.fetched = this.fetchWithRetries(JJ.signal).then((ZJ => (this.fetchAbort === JJ && (this.fetchAbort = null), ZJ)))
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
      async fetchWithRetries(JJ) {
        for (let ZJ = 0;; ZJ++) {
          const cJ = new URL(this.url);
          if (ZJ > 0 && cJ.searchParams.set("cache-bust", `${Date.now()}-${ZJ}`), await this.fetchWhole(cJ, JJ)) return this.scriptUrl = cJ, !0;
          if (ZJ >= 3 || JJ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ZJ), JJ.aborted) return !1
        }
      }
      async fetchWhole(JJ, ZJ) {
        const cJ = new AbortController;
        let eJ;
        const sJ = () => {
            clearTimeout(eJ), eJ = setTimeout((() => {
              cJ.abort()
            }), this.timing.stallMs)
          },
          nJ = () => {
            cJ.abort()
          };
        ZJ.addEventListener("abort", nJ, {
          once: !0
        }), sJ();
        try {
          var WJ;
          const ZJ = await fetch(JJ, {
            signal: cJ.signal
          });
          if (!ZJ.ok) return !1;
          const eJ = null === (WJ = ZJ.body) || void 0 === WJ ? void 0 : WJ.getReader();
          if (!eJ) return !1;
          for (;;) {
            const {
              done: JJ
            } = await eJ.read();
            if (JJ) return !0;
            sJ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(eJ), ZJ.removeEventListener("abort", nJ)
        }
      }
    }
  },
  55309: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      createWorldgenWorker: () => iJ,
      prefetchWorldgenWorker: () => PJ,
      stopWorldgenWorkerPrefetch: () => xJ,
      worldgenWorkerReady: () => WJ,
      worldgenWorkerScriptUrl: () => FJ
    });
    const eJ = new(cJ(37972).d)(new URL(cJ.p + cJ.u(83), cJ.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let sJ = !1,
      nJ = !1;

    function WJ() {
      return sJ = !0, eJ.ready()
    }

    function PJ() {
      eJ.ready()
    }

    function xJ() {
      sJ || nJ || (nJ = !0, eJ.cancel())
    }

    function FJ() {
      return eJ.href
    }

    function iJ() {
      return eJ.start()
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);