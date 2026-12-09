export const id = 93;
export const ids = [93];
export const modules = {
  39426: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    const le = {
      wait: function(ee) {
        return new Promise((Qe => {
          setTimeout(Qe, ee)
        }))
      },
      stallMs: 2e4
    };
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le;
        this.url = ee, this.options = Qe, this.timing = je, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Qe => (this.fetchAbort === ee && (this.fetchAbort = null), Qe)))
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
        for (let Qe = 0;; Qe++) {
          const je = new URL(this.url);
          if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
          if (Qe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Qe) {
        const je = new AbortController;
        let le;
        const Me = () => {
            clearTimeout(le), le = setTimeout((() => {
              je.abort()
            }), this.timing.stallMs)
          },
          ae = () => {
            je.abort()
          };
        Qe.addEventListener("abort", ae, {
          once: !0
        }), Me();
        try {
          var Re;
          const Qe = await fetch(ee, {
            signal: je.signal
          });
          if (!Qe.ok) return !1;
          const le = null === (Re = Qe.body) || void 0 === Re ? void 0 : Re.getReader();
          if (!le) return !1;
          for (;;) {
            const {
              done: ee
            } = await le.read();
            if (ee) return !0;
            Me()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(le), Qe.removeEventListener("abort", ae)
        }
      }
    }
  },
  58399: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      createWorldgenWorker: () => oe,
      prefetchWorldgenWorker: () => ne,
      stopWorldgenWorkerPrefetch: () => Ye,
      worldgenWorkerReady: () => Re,
      worldgenWorkerScriptUrl: () => re
    });
    const le = new(je(39426).e)(new URL(je.p + je.u(92), je.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Me = !1,
      ae = !1;

    function Re() {
      return Me = !0, le.ready()
    }

    function ne() {
      le.ready()
    }

    function Ye() {
      Me || ae || (ae = !0, le.cancel())
    }

    function re() {
      return le.href
    }

    function oe() {
      return le.start()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);