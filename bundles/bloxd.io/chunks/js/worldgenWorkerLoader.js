export const id = 85;
export const ids = [85];
export const modules = {
  38127: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    const Ts = {
      wait: function(ss) {
        return new Promise((Qs => {
          setTimeout(Qs, ss)
        }))
      },
      stallMs: 2e4
    };
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ts;
        this.url = ss, this.options = Qs, this.timing = fs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Qs => (this.fetchAbort === ss && (this.fetchAbort = null), Qs)))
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
      async fetchWithRetries(ss) {
        for (let Qs = 0;; Qs++) {
          const fs = new URL(this.url);
          if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
          if (Qs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Qs) {
        const fs = new AbortController;
        let Ts;
        const ws = () => {
            clearTimeout(Ts), Ts = setTimeout((() => {
              fs.abort()
            }), this.timing.stallMs)
          },
          Ds = () => {
            fs.abort()
          };
        Qs.addEventListener("abort", Ds, {
          once: !0
        }), ws();
        try {
          var Ks;
          const Qs = await fetch(ss, {
            signal: fs.signal
          });
          if (!Qs.ok) return !1;
          const Ts = null === (Ks = Qs.body) || void 0 === Ks ? void 0 : Ks.getReader();
          if (!Ts) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ts.read();
            if (ss) return !0;
            ws()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ts), Qs.removeEventListener("abort", Ds)
        }
      }
    }
  },
  55464: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      createWorldgenWorker: () => Us,
      prefetchWorldgenWorker: () => ls,
      stopWorldgenWorkerPrefetch: () => Fs,
      worldgenWorkerReady: () => Ks,
      worldgenWorkerScriptUrl: () => vs
    });
    const Ts = new(fs(38127).b)(new URL(fs.p + fs.u(84), fs.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ws = !1,
      Ds = !1;

    function Ks() {
      return ws = !0, Ts.ready()
    }

    function ls() {
      Ts.ready()
    }

    function Fs() {
      ws || Ds || (Ds = !0, Ts.cancel())
    }

    function vs() {
      return Ts.href
    }

    function Us() {
      return Ts.start()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);