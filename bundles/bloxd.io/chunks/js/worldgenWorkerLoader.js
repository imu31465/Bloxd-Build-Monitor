export const id = 101;
export const ids = [101];
export const modules = {
  57218: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = 0;

    function rI() {
      return pI
    }

    function mI(II) {
      pI++;
      let JI = !1;
      const iI = II.terminate.bind(II);
      return II.terminate = () => {
        JI || (JI = !0, pI--), iI()
      }, II
    }
  },
  41625: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    const pI = {
      wait: function(II) {
        return new Promise((JI => {
          setTimeout(JI, II)
        }))
      },
      stallMs: 2e4
    };
    class rI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI;
        this.url = II, this.options = JI, this.timing = iI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((JI => (this.fetchAbort === II && (this.fetchAbort = null), JI)))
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
        for (let JI = 0;; JI++) {
          const iI = new URL(this.url);
          if (JI > 0 && iI.searchParams.set("cache-bust", `${Date.now()}-${JI}`), await this.fetchWhole(iI, II)) return this.scriptUrl = iI, !0;
          if (JI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JI), II.aborted) return !1
        }
      }
      async fetchWhole(II, JI) {
        const iI = new AbortController;
        let pI;
        const rI = () => {
            clearTimeout(pI), pI = setTimeout((() => {
              iI.abort()
            }), this.timing.stallMs)
          },
          mI = () => {
            iI.abort()
          };
        JI.addEventListener("abort", mI, {
          once: !0
        }), rI();
        try {
          var EI;
          const JI = await fetch(II, {
            signal: iI.signal
          });
          if (!JI.ok) return !1;
          const pI = null === (EI = JI.body) || void 0 === EI ? void 0 : EI.getReader();
          if (!pI) return !1;
          for (;;) {
            const {
              done: II
            } = await pI.read();
            if (II) return !0;
            rI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pI), JI.removeEventListener("abort", mI)
        }
      }
    }
  },
  57214: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      createWorldgenWorker: () => xI,
      prefetchWorldgenWorker: () => wI,
      stopWorldgenWorkerPrefetch: () => MI,
      worldgenWorkerReady: () => gI,
      worldgenWorkerScriptUrl: () => uI
    });
    var pI = iI(57218);
    const rI = new(iI(41625).d)(new URL(iI.p + iI.u(100), iI.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let mI = !1,
      EI = !1;

    function gI() {
      return mI = !0, rI.ready()
    }

    function wI() {
      rI.ready()
    }

    function MI() {
      mI || EI || (EI = !0, rI.cancel())
    }

    function uI() {
      return rI.href
    }

    function xI() {
      return (0, pI.d)(rI.start())
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);