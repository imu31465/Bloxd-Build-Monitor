export const id = 91;
export const ids = [91];
export const modules = {
  39111: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = {
      wait: function(II) {
        return new Promise((RI => {
          setTimeout(RI, II)
        }))
      },
      stallMs: 2e4
    };
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI;
        this.url = II, this.options = RI, this.timing = sI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((RI => (this.fetchAbort === II && (this.fetchAbort = null), RI)))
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
      async fetchWithRetries(II) {
        for (let RI = 0;; RI++) {
          const sI = new URL(this.url);
          if (RI > 0 && sI.searchParams.set("cache-bust", `${Date.now()}-${RI}`), await this.fetchWhole(sI, II)) return this.scriptUrl = sI, !0;
          if (RI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RI), II.aborted) return !1
        }
      }
      async fetchWhole(II, RI) {
        const sI = new AbortController;
        let WI;
        const QI = () => {
            clearTimeout(WI), WI = setTimeout((() => {
              sI.abort()
            }), this.timing.stallMs)
          },
          TI = () => {
            sI.abort()
          };
        RI.addEventListener("abort", TI, {
          once: !0
        }), QI();
        try {
          var eI;
          const RI = await fetch(II, {
            signal: sI.signal
          });
          if (!RI.ok) return !1;
          const WI = null === (eI = RI.body) || void 0 === eI ? void 0 : eI.getReader();
          if (!WI) return !1;
          for (;;) {
            const {
              done: II
            } = await WI.read();
            if (II) return !0;
            QI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(WI), RI.removeEventListener("abort", TI)
        }
      }
    }
  },
  57516: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      createWorldgenWorker: () => lI,
      prefetchWorldgenWorker: () => gI,
      stopWorldgenWorkerPrefetch: () => MI,
      worldgenWorkerReady: () => eI,
      worldgenWorkerScriptUrl: () => OI
    });
    const WI = new(sI(39111).b)(new URL(sI.p + sI.u(90), sI.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let QI = !1,
      TI = !1;

    function eI() {
      return QI = !0, WI.ready()
    }

    function gI() {
      WI.ready()
    }

    function MI() {
      QI || TI || (TI = !0, WI.cancel())
    }

    function OI() {
      return WI.href
    }

    function lI() {
      return WI.start()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);