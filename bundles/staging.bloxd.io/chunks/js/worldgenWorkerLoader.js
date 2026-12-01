export const id = 88;
export const ids = [88];
export const modules = {
  38263: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = {
      wait: function(rr) {
        return new Promise((Lr => {
          setTimeout(Lr, rr)
        }))
      },
      stallMs: 2e4
    };
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
        this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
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
        for (let Lr = 0;; Lr++) {
          const tr = new URL(this.url);
          if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
          if (Lr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Lr) {
        const tr = new AbortController;
        let pr;
        const sr = () => {
            clearTimeout(pr), pr = setTimeout((() => {
              tr.abort()
            }), this.timing.stallMs)
          },
          Kr = () => {
            tr.abort()
          };
        Lr.addEventListener("abort", Kr, {
          once: !0
        }), sr();
        try {
          var Cr;
          const Lr = await fetch(rr, {
            signal: tr.signal
          });
          if (!Lr.ok) return !1;
          const pr = null === (Cr = Lr.body) || void 0 === Cr ? void 0 : Cr.getReader();
          if (!pr) return !1;
          for (;;) {
            const {
              done: rr
            } = await pr.read();
            if (rr) return !0;
            sr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pr), Lr.removeEventListener("abort", Kr)
        }
      }
    }
  },
  55880: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      createWorldgenWorker: () => Rr,
      prefetchWorldgenWorker: () => br,
      stopWorldgenWorkerPrefetch: () => kr,
      worldgenWorkerReady: () => Cr,
      worldgenWorkerScriptUrl: () => Sr
    });
    const pr = new(tr(38263).e)(new URL(tr.p + tr.u(87), tr.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let sr = !1,
      Kr = !1;

    function Cr() {
      return sr = !0, pr.ready()
    }

    function br() {
      pr.ready()
    }

    function kr() {
      sr || Kr || (Kr = !0, pr.cancel())
    }

    function Sr() {
      return pr.href
    }

    function Rr() {
      return pr.start()
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);