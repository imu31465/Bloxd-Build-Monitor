export const id = 96;
export const ids = [96];
export const modules = {
  40861: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = {
      wait: function(YY) {
        return new Promise((QY => {
          setTimeout(QY, YY)
        }))
      },
      stallMs: 2e4
    };
    class HY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY;
        this.url = YY, this.options = QY, this.timing = bY, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = YY
      }
      ready() {
        if (null === this.fetched) {
          const YY = new AbortController;
          this.fetchAbort = YY, this.fetched = this.fetchWithRetries(YY.signal).then((QY => (this.fetchAbort === YY && (this.fetchAbort = null), QY)))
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
      async fetchWithRetries(YY) {
        for (let QY = 0;; QY++) {
          const bY = new URL(this.url);
          if (QY > 0 && bY.searchParams.set("cache-bust", `${Date.now()}-${QY}`), await this.fetchWhole(bY, YY)) return this.scriptUrl = bY, !0;
          if (QY >= 3 || YY.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** QY), YY.aborted) return !1
        }
      }
      async fetchWhole(YY, QY) {
        const bY = new AbortController;
        let lY;
        const HY = () => {
            clearTimeout(lY), lY = setTimeout((() => {
              bY.abort()
            }), this.timing.stallMs)
          },
          vY = () => {
            bY.abort()
          };
        QY.addEventListener("abort", vY, {
          once: !0
        }), HY();
        try {
          var qY;
          const QY = await fetch(YY, {
            signal: bY.signal
          });
          if (!QY.ok) return !1;
          const lY = null === (qY = QY.body) || void 0 === qY ? void 0 : qY.getReader();
          if (!lY) return !1;
          for (;;) {
            const {
              done: YY
            } = await lY.read();
            if (YY) return !0;
            HY()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(lY), QY.removeEventListener("abort", vY)
        }
      }
    }
  },
  55814: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      createWorldgenWorker: () => pY,
      prefetchWorldgenWorker: () => BY,
      stopWorldgenWorkerPrefetch: () => VY,
      worldgenWorkerReady: () => qY,
      worldgenWorkerScriptUrl: () => yY
    });
    const lY = new(bY(40861).d)(new URL(bY.p + bY.u(95), bY.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let HY = !1,
      vY = !1;

    function qY() {
      return HY = !0, lY.ready()
    }

    function BY() {
      lY.ready()
    }

    function VY() {
      HY || vY || (vY = !0, lY.cancel())
    }

    function yY() {
      return lY.href
    }

    function pY() {
      return lY.start()
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);