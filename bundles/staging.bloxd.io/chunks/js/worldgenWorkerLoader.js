export const id = 101;
export const ids = [101];
export const modules = {
  56470: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      e: () => Dw
    });
    let Fw = 0;

    function Dw() {
      return Fw
    }

    function uw(ww) {
      Fw++;
      let Pw = !1;
      const Uw = ww.terminate.bind(ww);
      return ww.terminate = () => {
        Pw || (Pw = !0, Fw--), Uw()
      }, ww
    }
  },
  41160: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    const Fw = {
      wait: function(ww) {
        return new Promise((Pw => {
          setTimeout(Pw, ww)
        }))
      },
      stallMs: 2e4
    };
    class Dw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw;
        this.url = ww, this.options = Pw, this.timing = Uw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
      }
      ready() {
        if (null === this.fetched) {
          const ww = new AbortController;
          this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((Pw => (this.fetchAbort === ww && (this.fetchAbort = null), Pw)))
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
      async fetchWithRetries(ww) {
        for (let Pw = 0;; Pw++) {
          const Uw = new URL(this.url);
          if (Pw > 0 && Uw.searchParams.set("cache-bust", `${Date.now()}-${Pw}`), await this.fetchWhole(Uw, ww)) return this.scriptUrl = Uw, !0;
          if (Pw >= 3 || ww.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pw), ww.aborted) return !1
        }
      }
      async fetchWhole(ww, Pw) {
        const Uw = new AbortController;
        let Fw;
        const Dw = () => {
            clearTimeout(Fw), Fw = setTimeout((() => {
              Uw.abort()
            }), this.timing.stallMs)
          },
          uw = () => {
            Uw.abort()
          };
        Pw.addEventListener("abort", uw, {
          once: !0
        }), Dw();
        try {
          var jw;
          const Pw = await fetch(ww, {
            signal: Uw.signal
          });
          if (!Pw.ok) return !1;
          const Fw = null === (jw = Pw.body) || void 0 === jw ? void 0 : jw.getReader();
          if (!Fw) return !1;
          for (;;) {
            const {
              done: ww
            } = await Fw.read();
            if (ww) return !0;
            Dw()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Fw), Pw.removeEventListener("abort", uw)
        }
      }
    }
  },
  56467: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      createWorldgenWorker: () => tw,
      prefetchWorldgenWorker: () => ow,
      stopWorldgenWorkerPrefetch: () => Lw,
      worldgenWorkerReady: () => pw,
      worldgenWorkerScriptUrl: () => Kw
    });
    var Fw = Uw(56470);
    const Dw = new(Uw(41160).e)(new URL(Uw.p + Uw.u(100), Uw.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let uw = !1,
      jw = !1;

    function pw() {
      return uw = !0, Dw.ready()
    }

    function ow() {
      Dw.ready()
    }

    function Lw() {
      uw || jw || (jw = !0, Dw.cancel())
    }

    function Kw() {
      return Dw.href
    }

    function tw() {
      return (0, Fw.c)(Dw.start())
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);