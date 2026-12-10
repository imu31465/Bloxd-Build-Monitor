export const id = 96;
export const ids = [96];
export const modules = {
  39592: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    const mr = {
      wait: function(rr) {
        return new Promise((Wr => {
          setTimeout(Wr, rr)
        }))
      },
      stallMs: 2e4
    };
    class xr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr;
        this.url = rr, this.options = Wr, this.timing = or, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Wr => (this.fetchAbort === rr && (this.fetchAbort = null), Wr)))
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
      async fetchWithRetries(rr) {
        for (let Wr = 0;; Wr++) {
          const or = new URL(this.url);
          if (Wr > 0 && or.searchParams.set("cache-bust", `${Date.now()}-${Wr}`), await this.fetchWhole(or, rr)) return this.scriptUrl = or, !0;
          if (Wr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Wr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Wr) {
        const or = new AbortController;
        let mr;
        const xr = () => {
            clearTimeout(mr), mr = setTimeout((() => {
              or.abort()
            }), this.timing.stallMs)
          },
          Vr = () => {
            or.abort()
          };
        Wr.addEventListener("abort", Vr, {
          once: !0
        }), xr();
        try {
          var Zr;
          const Wr = await fetch(rr, {
            signal: or.signal
          });
          if (!Wr.ok) return !1;
          const mr = null === (Zr = Wr.body) || void 0 === Zr ? void 0 : Zr.getReader();
          if (!mr) return !1;
          for (;;) {
            const {
              done: rr
            } = await mr.read();
            if (rr) return !0;
            xr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(mr), Wr.removeEventListener("abort", Vr)
        }
      }
    }
  },
  54275: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      createWorldgenWorker: () => Xr,
      prefetchWorldgenWorker: () => dr,
      stopWorldgenWorkerPrefetch: () => Rr,
      worldgenWorkerReady: () => Zr,
      worldgenWorkerScriptUrl: () => gr
    });
    const mr = new(or(39592).e)(new URL(or.p + or.u(95), or.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let xr = !1,
      Vr = !1;

    function Zr() {
      return xr = !0, mr.ready()
    }

    function dr() {
      mr.ready()
    }

    function Rr() {
      xr || Vr || (Vr = !0, mr.cancel())
    }

    function gr() {
      return mr.href
    }

    function Xr() {
      return mr.start()
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);