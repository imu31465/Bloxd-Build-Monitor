export const id = 84;
export const ids = [84];
export const modules = {
  37888: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = {
      wait: function(tt) {
        return new Promise((jt => {
          setTimeout(jt, tt)
        }))
      },
      stallMs: 2e4
    };
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
        this.url = tt, this.options = jt, this.timing = bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((jt => (this.fetchAbort === tt && (this.fetchAbort = null), jt)))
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
      async fetchWithRetries(tt) {
        for (let jt = 0;; jt++) {
          const bt = new URL(this.url);
          if (jt > 0 && bt.searchParams.set("cache-bust", `${Date.now()}-${jt}`), await this.fetchWhole(bt, tt)) return this.scriptUrl = bt, !0;
          if (jt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, jt) {
        const bt = new AbortController;
        let dt;
        const qt = () => {
            clearTimeout(dt), dt = setTimeout((() => {
              bt.abort()
            }), this.timing.stallMs)
          },
          Kt = () => {
            bt.abort()
          };
        jt.addEventListener("abort", Kt, {
          once: !0
        }), qt();
        try {
          var Wt;
          const jt = await fetch(tt, {
            signal: bt.signal
          });
          if (!jt.ok) return !1;
          const dt = null === (Wt = jt.body) || void 0 === Wt ? void 0 : Wt.getReader();
          if (!dt) return !1;
          for (;;) {
            const {
              done: tt
            } = await dt.read();
            if (tt) return !0;
            qt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dt), jt.removeEventListener("abort", Kt)
        }
      }
    }
  },
  55073: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      createWorldgenWorker: () => Jt,
      prefetchWorldgenWorker: () => Dt,
      stopWorldgenWorkerPrefetch: () => Qt,
      worldgenWorkerReady: () => Wt,
      worldgenWorkerScriptUrl: () => Ct
    });
    const dt = new(bt(37888).d)(new URL(bt.p + bt.u(83), bt.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let qt = !1,
      Kt = !1;

    function Wt() {
      return qt = !0, dt.ready()
    }

    function Dt() {
      dt.ready()
    }

    function Qt() {
      qt || Kt || (Kt = !0, dt.cancel())
    }

    function Ct() {
      return dt.href
    }

    function Jt() {
      return dt.start()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);