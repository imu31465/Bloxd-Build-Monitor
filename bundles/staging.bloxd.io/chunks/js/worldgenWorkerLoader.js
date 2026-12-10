export const id = 93;
export const ids = [93];
export const modules = {
  39745: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = {
      wait: function(NN) {
        return new Promise((nN => {
          setTimeout(nN, NN)
        }))
      },
      stallMs: 2e4
    };
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN;
        this.url = NN, this.options = nN, this.timing = eN, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = NN
      }
      ready() {
        if (null === this.fetched) {
          const NN = new AbortController;
          this.fetchAbort = NN, this.fetched = this.fetchWithRetries(NN.signal).then((nN => (this.fetchAbort === NN && (this.fetchAbort = null), nN)))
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
      async fetchWithRetries(NN) {
        for (let nN = 0;; nN++) {
          const eN = new URL(this.url);
          if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
          if (nN >= 3 || NN.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** nN), NN.aborted) return !1
        }
      }
      async fetchWhole(NN, nN) {
        const eN = new AbortController;
        let tN;
        const ON = () => {
            clearTimeout(tN), tN = setTimeout((() => {
              eN.abort()
            }), this.timing.stallMs)
          },
          VN = () => {
            eN.abort()
          };
        nN.addEventListener("abort", VN, {
          once: !0
        }), ON();
        try {
          var uN;
          const nN = await fetch(NN, {
            signal: eN.signal
          });
          if (!nN.ok) return !1;
          const tN = null === (uN = nN.body) || void 0 === uN ? void 0 : uN.getReader();
          if (!tN) return !1;
          for (;;) {
            const {
              done: NN
            } = await tN.read();
            if (NN) return !0;
            ON()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tN), nN.removeEventListener("abort", VN)
        }
      }
    }
  },
  58853: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      createWorldgenWorker: () => fN,
      prefetchWorldgenWorker: () => KN,
      stopWorldgenWorkerPrefetch: () => HN,
      worldgenWorkerReady: () => uN,
      worldgenWorkerScriptUrl: () => FN
    });
    const tN = new(eN(39745).c)(new URL(eN.p + eN.u(92), eN.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ON = !1,
      VN = !1;

    function uN() {
      return ON = !0, tN.ready()
    }

    function KN() {
      tN.ready()
    }

    function HN() {
      ON || VN || (VN = !0, tN.cancel())
    }

    function FN() {
      return tN.href
    }

    function fN() {
      return tN.start()
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);