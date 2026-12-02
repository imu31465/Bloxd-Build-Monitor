export const id = 88;
export const ids = [88];
export const modules = {
  38920: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = {
      wait: function(VV) {
        return new Promise((XV => {
          setTimeout(XV, VV)
        }))
      },
      stallMs: 2e4
    };
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tV;
        this.url = VV, this.options = XV, this.timing = PV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((XV => (this.fetchAbort === VV && (this.fetchAbort = null), XV)))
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
      async fetchWithRetries(VV) {
        for (let XV = 0;; XV++) {
          const PV = new URL(this.url);
          if (XV > 0 && PV.searchParams.set("cache-bust", `${Date.now()}-${XV}`), await this.fetchWhole(PV, VV)) return this.scriptUrl = PV, !0;
          if (XV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** XV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, XV) {
        const PV = new AbortController;
        let tV;
        const pV = () => {
            clearTimeout(tV), tV = setTimeout((() => {
              PV.abort()
            }), this.timing.stallMs)
          },
          fV = () => {
            PV.abort()
          };
        XV.addEventListener("abort", fV, {
          once: !0
        }), pV();
        try {
          var IV;
          const XV = await fetch(VV, {
            signal: PV.signal
          });
          if (!XV.ok) return !1;
          const tV = null === (IV = XV.body) || void 0 === IV ? void 0 : IV.getReader();
          if (!tV) return !1;
          for (;;) {
            const {
              done: VV
            } = await tV.read();
            if (VV) return !0;
            pV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tV), XV.removeEventListener("abort", fV)
        }
      }
    }
  },
  56388: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      createWorldgenWorker: () => ZV,
      prefetchWorldgenWorker: () => SV,
      stopWorldgenWorkerPrefetch: () => gV,
      worldgenWorkerReady: () => IV,
      worldgenWorkerScriptUrl: () => jV
    });
    const tV = new(PV(38920).b)(new URL(PV.p + PV.u(87), PV.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let pV = !1,
      fV = !1;

    function IV() {
      return pV = !0, tV.ready()
    }

    function SV() {
      tV.ready()
    }

    function gV() {
      pV || fV || (fV = !0, tV.cancel())
    }

    function jV() {
      return tV.href
    }

    function ZV() {
      return tV.start()
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);