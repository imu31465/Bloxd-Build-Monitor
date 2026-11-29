export const id = 84;
export const ids = [84];
export const modules = {
  37920: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    const fX = {
      wait: function(XX) {
        return new Promise((RX => {
          setTimeout(RX, XX)
        }))
      },
      stallMs: 2e4
    };
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fX;
        this.url = XX, this.options = RX, this.timing = CX, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = XX
      }
      ready() {
        if (null === this.fetched) {
          const XX = new AbortController;
          this.fetchAbort = XX, this.fetched = this.fetchWithRetries(XX.signal).then((RX => (this.fetchAbort === XX && (this.fetchAbort = null), RX)))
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
      async fetchWithRetries(XX) {
        for (let RX = 0;; RX++) {
          const CX = new URL(this.url);
          if (RX > 0 && CX.searchParams.set("cache-bust", `${Date.now()}-${RX}`), await this.fetchWhole(CX, XX)) return this.scriptUrl = CX, !0;
          if (RX >= 3 || XX.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RX), XX.aborted) return !1
        }
      }
      async fetchWhole(XX, RX) {
        const CX = new AbortController;
        let fX;
        const aX = () => {
            clearTimeout(fX), fX = setTimeout((() => {
              CX.abort()
            }), this.timing.stallMs)
          },
          nX = () => {
            CX.abort()
          };
        RX.addEventListener("abort", nX, {
          once: !0
        }), aX();
        try {
          var AX;
          const RX = await fetch(XX, {
            signal: CX.signal
          });
          if (!RX.ok) return !1;
          const fX = null === (AX = RX.body) || void 0 === AX ? void 0 : AX.getReader();
          if (!fX) return !1;
          for (;;) {
            const {
              done: XX
            } = await fX.read();
            if (XX) return !0;
            aX()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fX), RX.removeEventListener("abort", nX)
        }
      }
    }
  },
  55076: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      createWorldgenWorker: () => cX,
      prefetchWorldgenWorker: () => oX,
      stopWorldgenWorkerPrefetch: () => iX,
      worldgenWorkerReady: () => AX,
      worldgenWorkerScriptUrl: () => LX
    });
    const fX = new(CX(37920).e)(new URL(CX.p + CX.u(83), CX.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let aX = !1,
      nX = !1;

    function AX() {
      return aX = !0, fX.ready()
    }

    function oX() {
      fX.ready()
    }

    function iX() {
      aX || nX || (nX = !0, fX.cancel())
    }

    function LX() {
      return fX.href
    }

    function cX() {
      return fX.start()
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);