export const id = 96;
export const ids = [96];
export const modules = {
  39793: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    const Kx = {
      wait: function(xx) {
        return new Promise((Ex => {
          setTimeout(Ex, xx)
        }))
      },
      stallMs: 2e4
    };
    class rx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
        this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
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
        for (let Ex = 0;; Ex++) {
          const Hx = new URL(this.url);
          if (Ex > 0 && Hx.searchParams.set("cache-bust", `${Date.now()}-${Ex}`), await this.fetchWhole(Hx, xx)) return this.scriptUrl = Hx, !0;
          if (Ex >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ex), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Ex) {
        const Hx = new AbortController;
        let Kx;
        const rx = () => {
            clearTimeout(Kx), Kx = setTimeout((() => {
              Hx.abort()
            }), this.timing.stallMs)
          },
          vx = () => {
            Hx.abort()
          };
        Ex.addEventListener("abort", vx, {
          once: !0
        }), rx();
        try {
          var Bx;
          const Ex = await fetch(xx, {
            signal: Hx.signal
          });
          if (!Ex.ok) return !1;
          const Kx = null === (Bx = Ex.body) || void 0 === Bx ? void 0 : Bx.getReader();
          if (!Kx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Kx.read();
            if (xx) return !0;
            rx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Kx), Ex.removeEventListener("abort", vx)
        }
      }
    }
  },
  54456: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      createWorldgenWorker: () => Tx,
      prefetchWorldgenWorker: () => ox,
      stopWorldgenWorkerPrefetch: () => fx,
      worldgenWorkerReady: () => Bx,
      worldgenWorkerScriptUrl: () => cx
    });
    const Kx = new(Hx(39793).c)(new URL(Hx.p + Hx.u(95), Hx.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let rx = !1,
      vx = !1;

    function Bx() {
      return rx = !0, Kx.ready()
    }

    function ox() {
      Kx.ready()
    }

    function fx() {
      rx || vx || (vx = !0, Kx.cancel())
    }

    function cx() {
      return Kx.href
    }

    function Tx() {
      return Kx.start()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);