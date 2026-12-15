export const id = 96;
export const ids = [96];
export const modules = {
  40500: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    const kO = {
      wait: function(OO) {
        return new Promise((yO => {
          setTimeout(yO, OO)
        }))
      },
      stallMs: 2e4
    };
    class LO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO;
        this.url = OO, this.options = yO, this.timing = EO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((yO => (this.fetchAbort === OO && (this.fetchAbort = null), yO)))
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
      async fetchWithRetries(OO) {
        for (let yO = 0;; yO++) {
          const EO = new URL(this.url);
          if (yO > 0 && EO.searchParams.set("cache-bust", `${Date.now()}-${yO}`), await this.fetchWhole(EO, OO)) return this.scriptUrl = EO, !0;
          if (yO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** yO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, yO) {
        const EO = new AbortController;
        let kO;
        const LO = () => {
            clearTimeout(kO), kO = setTimeout((() => {
              EO.abort()
            }), this.timing.stallMs)
          },
          zO = () => {
            EO.abort()
          };
        yO.addEventListener("abort", zO, {
          once: !0
        }), LO();
        try {
          var nO;
          const yO = await fetch(OO, {
            signal: EO.signal
          });
          if (!yO.ok) return !1;
          const kO = null === (nO = yO.body) || void 0 === nO ? void 0 : nO.getReader();
          if (!kO) return !1;
          for (;;) {
            const {
              done: OO
            } = await kO.read();
            if (OO) return !0;
            LO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kO), yO.removeEventListener("abort", zO)
        }
      }
    }
  },
  55489: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      createWorldgenWorker: () => QO,
      prefetchWorldgenWorker: () => dO,
      stopWorldgenWorkerPrefetch: () => BO,
      worldgenWorkerReady: () => nO,
      worldgenWorkerScriptUrl: () => HO
    });
    const kO = new(EO(40500).b)(new URL(EO.p + EO.u(95), EO.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let LO = !1,
      zO = !1;

    function nO() {
      return LO = !0, kO.ready()
    }

    function dO() {
      kO.ready()
    }

    function BO() {
      LO || zO || (zO = !0, kO.cancel())
    }

    function HO() {
      return kO.href
    }

    function QO() {
      return kO.start()
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);