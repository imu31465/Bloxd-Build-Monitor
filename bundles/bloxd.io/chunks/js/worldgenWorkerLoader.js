export const id = 93;
export const ids = [93];
export const modules = {
  39607: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    const us = {
      wait: function(ss) {
        return new Promise((ws => {
          setTimeout(ws, ss)
        }))
      },
      stallMs: 2e4
    };
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us;
        this.url = ss, this.options = ws, this.timing = Gs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ws => (this.fetchAbort === ss && (this.fetchAbort = null), ws)))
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
        for (let ws = 0;; ws++) {
          const Gs = new URL(this.url);
          if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
          if (ws >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ws), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ws) {
        const Gs = new AbortController;
        let us;
        const ns = () => {
            clearTimeout(us), us = setTimeout((() => {
              Gs.abort()
            }), this.timing.stallMs)
          },
          cs = () => {
            Gs.abort()
          };
        ws.addEventListener("abort", cs, {
          once: !0
        }), ns();
        try {
          var Es;
          const ws = await fetch(ss, {
            signal: Gs.signal
          });
          if (!ws.ok) return !1;
          const us = null === (Es = ws.body) || void 0 === Es ? void 0 : Es.getReader();
          if (!us) return !1;
          for (;;) {
            const {
              done: ss
            } = await us.read();
            if (ss) return !0;
            ns()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(us), ws.removeEventListener("abort", cs)
        }
      }
    }
  },
  58494: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      createWorldgenWorker: () => Zs,
      prefetchWorldgenWorker: () => Ks,
      stopWorldgenWorkerPrefetch: () => bs,
      worldgenWorkerReady: () => Es,
      worldgenWorkerScriptUrl: () => os
    });
    const us = new(Gs(39607).d)(new URL(Gs.p + Gs.u(92), Gs.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ns = !1,
      cs = !1;

    function Es() {
      return ns = !0, us.ready()
    }

    function Ks() {
      us.ready()
    }

    function bs() {
      ns || cs || (cs = !0, us.cancel())
    }

    function os() {
      return us.href
    }

    function Zs() {
      return us.start()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);