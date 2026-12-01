export const id = 85;
export const ids = [85];
export const modules = {
  38441: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    const rx = {
      wait: function(xx) {
        return new Promise((Hx => {
          setTimeout(Hx, xx)
        }))
      },
      stallMs: 2e4
    };
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
        this.url = xx, this.options = Hx, this.timing = Ox, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Hx => (this.fetchAbort === xx && (this.fetchAbort = null), Hx)))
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
        for (let Hx = 0;; Hx++) {
          const Ox = new URL(this.url);
          if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
          if (Hx >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hx), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Hx) {
        const Ox = new AbortController;
        let rx;
        const Kx = () => {
            clearTimeout(rx), rx = setTimeout((() => {
              Ox.abort()
            }), this.timing.stallMs)
          },
          hx = () => {
            Ox.abort()
          };
        Hx.addEventListener("abort", hx, {
          once: !0
        }), Kx();
        try {
          var cx;
          const Hx = await fetch(xx, {
            signal: Ox.signal
          });
          if (!Hx.ok) return !1;
          const rx = null === (cx = Hx.body) || void 0 === cx ? void 0 : cx.getReader();
          if (!rx) return !1;
          for (;;) {
            const {
              done: xx
            } = await rx.read();
            if (xx) return !0;
            Kx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rx), Hx.removeEventListener("abort", hx)
        }
      }
    }
  },
  56030: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      createWorldgenWorker: () => Dx,
      prefetchWorldgenWorker: () => Jx,
      stopWorldgenWorkerPrefetch: () => tx,
      worldgenWorkerReady: () => cx,
      worldgenWorkerScriptUrl: () => Sx
    });
    const rx = new(Ox(38441).c)(new URL(Ox.p + Ox.u(84), Ox.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Kx = !1,
      hx = !1;

    function cx() {
      return Kx = !0, rx.ready()
    }

    function Jx() {
      rx.ready()
    }

    function tx() {
      Kx || hx || (hx = !0, rx.cancel())
    }

    function Sx() {
      return rx.href
    }

    function Dx() {
      return rx.start()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);