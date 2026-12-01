export const id = 88;
export const ids = [88];
export const modules = {
  38566: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    const Be = {
      wait: function(ee) {
        return new Promise((Me => {
          setTimeout(Me, ee)
        }))
      },
      stallMs: 2e4
    };
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
        this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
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
      async fetchWithRetries(ee) {
        for (let Me = 0;; Me++) {
          const Pe = new URL(this.url);
          if (Me > 0 && Pe.searchParams.set("cache-bust", `${Date.now()}-${Me}`), await this.fetchWhole(Pe, ee)) return this.scriptUrl = Pe, !0;
          if (Me >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Me), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Me) {
        const Pe = new AbortController;
        let Be;
        const fe = () => {
            clearTimeout(Be), Be = setTimeout((() => {
              Pe.abort()
            }), this.timing.stallMs)
          },
          Ee = () => {
            Pe.abort()
          };
        Me.addEventListener("abort", Ee, {
          once: !0
        }), fe();
        try {
          var Ne;
          const Me = await fetch(ee, {
            signal: Pe.signal
          });
          if (!Me.ok) return !1;
          const Be = null === (Ne = Me.body) || void 0 === Ne ? void 0 : Ne.getReader();
          if (!Be) return !1;
          for (;;) {
            const {
              done: ee
            } = await Be.read();
            if (ee) return !0;
            fe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Be), Me.removeEventListener("abort", Ee)
        }
      }
    }
  },
  56343: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      createWorldgenWorker: () => Ue,
      prefetchWorldgenWorker: () => Qe,
      stopWorldgenWorkerPrefetch: () => Fe,
      worldgenWorkerReady: () => Ne,
      worldgenWorkerScriptUrl: () => ge
    });
    const Be = new(Pe(38566).c)(new URL(Pe.p + Pe.u(87), Pe.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let fe = !1,
      Ee = !1;

    function Ne() {
      return fe = !0, Be.ready()
    }

    function Qe() {
      Be.ready()
    }

    function Fe() {
      fe || Ee || (Ee = !0, Be.cancel())
    }

    function ge() {
      return Be.href
    }

    function Ue() {
      return Be.start()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);