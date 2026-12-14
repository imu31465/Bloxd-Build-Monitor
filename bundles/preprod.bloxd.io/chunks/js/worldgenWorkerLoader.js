export const id = 96;
export const ids = [96];
export const modules = {
  40621: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    const Zp = {
      wait: function(pp) {
        return new Promise((op => {
          setTimeout(op, pp)
        }))
      },
      stallMs: 2e4
    };
    class Tp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp;
        this.url = pp, this.options = op, this.timing = gp, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = pp
      }
      ready() {
        if (null === this.fetched) {
          const pp = new AbortController;
          this.fetchAbort = pp, this.fetched = this.fetchWithRetries(pp.signal).then((op => (this.fetchAbort === pp && (this.fetchAbort = null), op)))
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
      async fetchWithRetries(pp) {
        for (let op = 0;; op++) {
          const gp = new URL(this.url);
          if (op > 0 && gp.searchParams.set("cache-bust", `${Date.now()}-${op}`), await this.fetchWhole(gp, pp)) return this.scriptUrl = gp, !0;
          if (op >= 3 || pp.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** op), pp.aborted) return !1
        }
      }
      async fetchWhole(pp, op) {
        const gp = new AbortController;
        let Zp;
        const Tp = () => {
            clearTimeout(Zp), Zp = setTimeout((() => {
              gp.abort()
            }), this.timing.stallMs)
          },
          zp = () => {
            gp.abort()
          };
        op.addEventListener("abort", zp, {
          once: !0
        }), Tp();
        try {
          var Op;
          const op = await fetch(pp, {
            signal: gp.signal
          });
          if (!op.ok) return !1;
          const Zp = null === (Op = op.body) || void 0 === Op ? void 0 : Op.getReader();
          if (!Zp) return !1;
          for (;;) {
            const {
              done: pp
            } = await Zp.read();
            if (pp) return !0;
            Tp()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zp), op.removeEventListener("abort", zp)
        }
      }
    }
  },
  55616: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      createWorldgenWorker: () => Ip,
      prefetchWorldgenWorker: () => Dp,
      stopWorldgenWorkerPrefetch: () => ap,
      worldgenWorkerReady: () => Op,
      worldgenWorkerScriptUrl: () => Bp
    });
    const Zp = new(gp(40621).d)(new URL(gp.p + gp.u(95), gp.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Tp = !1,
      zp = !1;

    function Op() {
      return Tp = !0, Zp.ready()
    }

    function Dp() {
      Zp.ready()
    }

    function ap() {
      Tp || zp || (zp = !0, Zp.cancel())
    }

    function Bp() {
      return Zp.href
    }

    function Ip() {
      return Zp.start()
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);