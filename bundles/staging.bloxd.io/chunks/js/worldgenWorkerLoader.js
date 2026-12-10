export const id = 96;
export const ids = [96];
export const modules = {
  39610: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    const bf = {
      wait: function(ff) {
        return new Promise((tf => {
          setTimeout(tf, ff)
        }))
      },
      stallMs: 2e4
    };
    class ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf;
        this.url = ff, this.options = tf, this.timing = If, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ff
      }
      ready() {
        if (null === this.fetched) {
          const ff = new AbortController;
          this.fetchAbort = ff, this.fetched = this.fetchWithRetries(ff.signal).then((tf => (this.fetchAbort === ff && (this.fetchAbort = null), tf)))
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
      async fetchWithRetries(ff) {
        for (let tf = 0;; tf++) {
          const If = new URL(this.url);
          if (tf > 0 && If.searchParams.set("cache-bust", `${Date.now()}-${tf}`), await this.fetchWhole(If, ff)) return this.scriptUrl = If, !0;
          if (tf >= 3 || ff.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** tf), ff.aborted) return !1
        }
      }
      async fetchWhole(ff, tf) {
        const If = new AbortController;
        let bf;
        const ef = () => {
            clearTimeout(bf), bf = setTimeout((() => {
              If.abort()
            }), this.timing.stallMs)
          },
          Lf = () => {
            If.abort()
          };
        tf.addEventListener("abort", Lf, {
          once: !0
        }), ef();
        try {
          var nf;
          const tf = await fetch(ff, {
            signal: If.signal
          });
          if (!tf.ok) return !1;
          const bf = null === (nf = tf.body) || void 0 === nf ? void 0 : nf.getReader();
          if (!bf) return !1;
          for (;;) {
            const {
              done: ff
            } = await bf.read();
            if (ff) return !0;
            ef()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(bf), tf.removeEventListener("abort", Lf)
        }
      }
    }
  },
  54274: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      createWorldgenWorker: () => sf,
      prefetchWorldgenWorker: () => Ef,
      stopWorldgenWorkerPrefetch: () => af,
      worldgenWorkerReady: () => nf,
      worldgenWorkerScriptUrl: () => df
    });
    const bf = new(If(39610).d)(new URL(If.p + If.u(95), If.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ef = !1,
      Lf = !1;

    function nf() {
      return ef = !0, bf.ready()
    }

    function Ef() {
      bf.ready()
    }

    function af() {
      ef || Lf || (Lf = !0, bf.cancel())
    }

    function df() {
      return bf.href
    }

    function sf() {
      return bf.start()
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);