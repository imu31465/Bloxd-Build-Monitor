export const id = 92;
export const ids = [92];
export const modules = {
  39271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = {
      wait: function(xx) {
        return new Promise((px => {
          setTimeout(px, xx)
        }))
      },
      stallMs: 2e4
    };
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
        this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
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
      async fetchWithRetries(xx) {
        for (let px = 0;; px++) {
          const gx = new URL(this.url);
          if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
          if (px >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, px) {
        const gx = new AbortController;
        let Zx;
        const Px = () => {
            clearTimeout(Zx), Zx = setTimeout((() => {
              gx.abort()
            }), this.timing.stallMs)
          },
          Ux = () => {
            gx.abort()
          };
        px.addEventListener("abort", Ux, {
          once: !0
        }), Px();
        try {
          var bx;
          const px = await fetch(xx, {
            signal: gx.signal
          });
          if (!px.ok) return !1;
          const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
          if (!Zx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Zx.read();
            if (xx) return !0;
            Px()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zx), px.removeEventListener("abort", Ux)
        }
      }
    }
  },
  58062: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      createWorldgenWorker: () => kx,
      prefetchWorldgenWorker: () => Fx,
      stopWorldgenWorkerPrefetch: () => fx,
      worldgenWorkerReady: () => bx,
      worldgenWorkerScriptUrl: () => zx
    });
    const Zx = new(gx(39271).d)(new URL(gx.p + gx.u(91), gx.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Px = !1,
      Ux = !1;

    function bx() {
      return Px = !0, Zx.ready()
    }

    function Fx() {
      Zx.ready()
    }

    function fx() {
      Px || Ux || (Ux = !0, Zx.cancel())
    }

    function zx() {
      return Zx.href
    }

    function kx() {
      return Zx.start()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);