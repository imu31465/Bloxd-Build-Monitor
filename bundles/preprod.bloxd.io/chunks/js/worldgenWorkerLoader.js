export const id = 101;
export const ids = [101];
export const modules = {
  56572: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => SO
    });
    let TO = 0;

    function SO() {
      return TO
    }

    function HO(OO) {
      TO++;
      let DO = !1;
      const MO = OO.terminate.bind(OO);
      return OO.terminate = () => {
        DO || (DO = !0, TO--), MO()
      }, OO
    }
  },
  41217: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    const TO = {
      wait: function(OO) {
        return new Promise((DO => {
          setTimeout(DO, OO)
        }))
      },
      stallMs: 2e4
    };
    class SO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO;
        this.url = OO, this.options = DO, this.timing = MO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((DO => (this.fetchAbort === OO && (this.fetchAbort = null), DO)))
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
        for (let DO = 0;; DO++) {
          const MO = new URL(this.url);
          if (DO > 0 && MO.searchParams.set("cache-bust", `${Date.now()}-${DO}`), await this.fetchWhole(MO, OO)) return this.scriptUrl = MO, !0;
          if (DO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, DO) {
        const MO = new AbortController;
        let TO;
        const SO = () => {
            clearTimeout(TO), TO = setTimeout((() => {
              MO.abort()
            }), this.timing.stallMs)
          },
          HO = () => {
            MO.abort()
          };
        DO.addEventListener("abort", HO, {
          once: !0
        }), SO();
        try {
          var IO;
          const DO = await fetch(OO, {
            signal: MO.signal
          });
          if (!DO.ok) return !1;
          const TO = null === (IO = DO.body) || void 0 === IO ? void 0 : IO.getReader();
          if (!TO) return !1;
          for (;;) {
            const {
              done: OO
            } = await TO.read();
            if (OO) return !0;
            SO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(TO), DO.removeEventListener("abort", HO)
        }
      }
    }
  },
  56564: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      createWorldgenWorker: () => LO,
      prefetchWorldgenWorker: () => kO,
      stopWorldgenWorkerPrefetch: () => aO,
      worldgenWorkerReady: () => uO,
      worldgenWorkerScriptUrl: () => QO
    });
    var TO = MO(56572);
    const SO = new(MO(41217).b)(new URL(MO.p + MO.u(100), MO.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let HO = !1,
      IO = !1;

    function uO() {
      return HO = !0, SO.ready()
    }

    function kO() {
      SO.ready()
    }

    function aO() {
      HO || IO || (IO = !0, SO.cancel())
    }

    function QO() {
      return SO.href
    }

    function LO() {
      return (0, TO.d)(SO.start())
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);