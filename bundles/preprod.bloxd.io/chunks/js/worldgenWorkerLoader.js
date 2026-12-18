export const id = 101;
export const ids = [101];
export const modules = {
  56072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      e: () => qe
    });
    let Me = 0;

    function qe() {
      return Me
    }

    function ye(ee) {
      Me++;
      let Pe = !1;
      const Ne = ee.terminate.bind(ee);
      return ee.terminate = () => {
        Pe || (Pe = !0, Me--), Ne()
      }, ee
    }
  },
  41152: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    const Me = {
      wait: function(ee) {
        return new Promise((Pe => {
          setTimeout(Pe, ee)
        }))
      },
      stallMs: 2e4
    };
    class qe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
        this.url = ee, this.options = Pe, this.timing = Ne, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Pe => (this.fetchAbort === ee && (this.fetchAbort = null), Pe)))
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
        for (let Pe = 0;; Pe++) {
          const Ne = new URL(this.url);
          if (Pe > 0 && Ne.searchParams.set("cache-bust", `${Date.now()}-${Pe}`), await this.fetchWhole(Ne, ee)) return this.scriptUrl = Ne, !0;
          if (Pe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Pe) {
        const Ne = new AbortController;
        let Me;
        const qe = () => {
            clearTimeout(Me), Me = setTimeout((() => {
              Ne.abort()
            }), this.timing.stallMs)
          },
          ye = () => {
            Ne.abort()
          };
        Pe.addEventListener("abort", ye, {
          once: !0
        }), qe();
        try {
          var Ye;
          const Pe = await fetch(ee, {
            signal: Ne.signal
          });
          if (!Pe.ok) return !1;
          const Me = null === (Ye = Pe.body) || void 0 === Ye ? void 0 : Ye.getReader();
          if (!Me) return !1;
          for (;;) {
            const {
              done: ee
            } = await Me.read();
            if (ee) return !0;
            qe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Me), Pe.removeEventListener("abort", ye)
        }
      }
    }
  },
  56069: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      createWorldgenWorker: () => xe,
      prefetchWorldgenWorker: () => le,
      stopWorldgenWorkerPrefetch: () => se,
      worldgenWorkerReady: () => te,
      worldgenWorkerScriptUrl: () => Qe
    });
    var Me = Ne(56072);
    const qe = new(Ne(41152).c)(new URL(Ne.p + Ne.u(100), Ne.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ye = !1,
      Ye = !1;

    function te() {
      return ye = !0, qe.ready()
    }

    function le() {
      qe.ready()
    }

    function se() {
      ye || Ye || (Ye = !0, qe.cancel())
    }

    function Qe() {
      return qe.href
    }

    function xe() {
      return (0, Me.d)(qe.start())
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);