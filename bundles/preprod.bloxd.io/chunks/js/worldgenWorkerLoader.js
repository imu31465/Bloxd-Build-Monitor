export const id = 92;
export const ids = [92];
export const modules = {
  39168: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    const Yb = {
      wait: function(bb) {
        return new Promise((Lb => {
          setTimeout(Lb, bb)
        }))
      },
      stallMs: 2e4
    };
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb;
        this.url = bb, this.options = Lb, this.timing = Qb, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = bb
      }
      ready() {
        if (null === this.fetched) {
          const bb = new AbortController;
          this.fetchAbort = bb, this.fetched = this.fetchWithRetries(bb.signal).then((Lb => (this.fetchAbort === bb && (this.fetchAbort = null), Lb)))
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
      async fetchWithRetries(bb) {
        for (let Lb = 0;; Lb++) {
          const Qb = new URL(this.url);
          if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
          if (Lb >= 3 || bb.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lb), bb.aborted) return !1
        }
      }
      async fetchWhole(bb, Lb) {
        const Qb = new AbortController;
        let Yb;
        const Vb = () => {
            clearTimeout(Yb), Yb = setTimeout((() => {
              Qb.abort()
            }), this.timing.stallMs)
          },
          Hb = () => {
            Qb.abort()
          };
        Lb.addEventListener("abort", Hb, {
          once: !0
        }), Vb();
        try {
          var Sb;
          const Lb = await fetch(bb, {
            signal: Qb.signal
          });
          if (!Lb.ok) return !1;
          const Yb = null === (Sb = Lb.body) || void 0 === Sb ? void 0 : Sb.getReader();
          if (!Yb) return !1;
          for (;;) {
            const {
              done: bb
            } = await Yb.read();
            if (bb) return !0;
            Vb()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Yb), Lb.removeEventListener("abort", Hb)
        }
      }
    }
  },
  58247: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      createWorldgenWorker: () => Ab,
      prefetchWorldgenWorker: () => rb,
      stopWorldgenWorkerPrefetch: () => fb,
      worldgenWorkerReady: () => Sb,
      worldgenWorkerScriptUrl: () => mb
    });
    const Yb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(91), Qb.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Vb = !1,
      Hb = !1;

    function Sb() {
      return Vb = !0, Yb.ready()
    }

    function rb() {
      Yb.ready()
    }

    function fb() {
      Vb || Hb || (Hb = !0, Yb.cancel())
    }

    function mb() {
      return Yb.href
    }

    function Ab() {
      return Yb.start()
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);