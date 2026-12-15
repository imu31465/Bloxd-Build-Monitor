export const id = 99;
export const ids = [99];
export const modules = {
  56528: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      f: () => sD
    });
    let kD = 0;

    function sD() {
      return kD
    }

    function UD(DD) {
      kD++;
      let JD = !1;
      const FD = DD.terminate.bind(DD);
      return DD.terminate = () => {
        JD || (JD = !0, kD--), FD()
      }, DD
    }
  },
  41221: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    const kD = {
      wait: function(DD) {
        return new Promise((JD => {
          setTimeout(JD, DD)
        }))
      },
      stallMs: 2e4
    };
    class sD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD;
        this.url = DD, this.options = JD, this.timing = FD, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = DD
      }
      ready() {
        if (null === this.fetched) {
          const DD = new AbortController;
          this.fetchAbort = DD, this.fetched = this.fetchWithRetries(DD.signal).then((JD => (this.fetchAbort === DD && (this.fetchAbort = null), JD)))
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
      async fetchWithRetries(DD) {
        for (let JD = 0;; JD++) {
          const FD = new URL(this.url);
          if (JD > 0 && FD.searchParams.set("cache-bust", `${Date.now()}-${JD}`), await this.fetchWhole(FD, DD)) return this.scriptUrl = FD, !0;
          if (JD >= 3 || DD.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JD), DD.aborted) return !1
        }
      }
      async fetchWhole(DD, JD) {
        const FD = new AbortController;
        let kD;
        const sD = () => {
            clearTimeout(kD), kD = setTimeout((() => {
              FD.abort()
            }), this.timing.stallMs)
          },
          UD = () => {
            FD.abort()
          };
        JD.addEventListener("abort", UD, {
          once: !0
        }), sD();
        try {
          var xD;
          const JD = await fetch(DD, {
            signal: FD.signal
          });
          if (!JD.ok) return !1;
          const kD = null === (xD = JD.body) || void 0 === xD ? void 0 : xD.getReader();
          if (!kD) return !1;
          for (;;) {
            const {
              done: DD
            } = await kD.read();
            if (DD) return !0;
            sD()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kD), JD.removeEventListener("abort", UD)
        }
      }
    }
  },
  56525: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      createWorldgenWorker: () => jD,
      prefetchWorldgenWorker: () => uD,
      stopWorldgenWorkerPrefetch: () => pD,
      worldgenWorkerReady: () => dD,
      worldgenWorkerScriptUrl: () => zD
    });
    var kD = FD(56528);
    const sD = new(FD(41221).b)(new URL(FD.p + FD.u(98), FD.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let UD = !1,
      xD = !1;

    function dD() {
      return UD = !0, sD.ready()
    }

    function uD() {
      sD.ready()
    }

    function pD() {
      UD || xD || (xD = !0, sD.cancel())
    }

    function zD() {
      return sD.href
    }

    function jD() {
      return (0, kD.c)(sD.start())
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);