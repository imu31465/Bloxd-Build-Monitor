(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        Rk = __webpack_require__.e,
        jk = {},
        rk = {};
      __webpack_require__.u = function(Rk) {
        return kk(Rk) + (jk.hasOwnProperty(Rk) ? "?" + jk[Rk] : "")
      }, __webpack_require__.e = function(Yk) {
        return Rk(Yk).catch((function(Rk) {
          var Qk = rk.hasOwnProperty(Yk) ? rk[Yk] : 4;
          if (Qk < 1) {
            var wk = kk(Yk);
            if (Rk.message = "Loading chunk " + Yk + " failed after 4 retries.\n(" + wk + ")", Rk.request = wk, jk[Yk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete rk[Yk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Rk.code) {
              var Tk = __webpack_require__.miniCssF(Yk);
              Rk.message = Rk.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, Tk), Rk.request = Tk, "function" === typeof reportError ? reportError(Rk) : console.error(Rk);
              var ck = [];
              return __webpack_require__.f.j(Yk, ck), Promise.all(ck)
            }
            throw Rk
          }
          return new Promise((function(kk) {
            var Rk = 4 - Qk + 1;
            setTimeout((function() {
              var Rk = "cache-bust=" + Date.now();
              jk[Yk] = Rk, rk[Yk] = Qk - 1, kk(__webpack_require__.e(Yk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(Rk))
          }))
        }))
      }
    }
  })();
  const kk = {
      draw(kk, Rk, jk, rk) {
        const Yk = new OffscreenCanvas(jk, rk),
          Qk = Yk.getContext("2d", {
            willReadFrequently: !0
          });
        return Qk ? (Qk.drawImage(kk, Rk.x, 0, Rk.width, kk.height, 0, 0, jk, rk), {
          pixels: Qk.getImageData(0, 0, jk, rk).data,
          encode: async () => {
            const kk = await Yk.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Rk, jk) => {
              const rk = new FileReader;
              rk.onload = () => {
                Rk(rk.result)
              }, rk.onerror = () => {
                var kk;
                jk(null !== (kk = rk.error) && void 0 !== kk ? kk : new Error("the picture did not encode"))
              }, rk.readAsDataURL(kk)
            }))
          }
        }) : null
      }
    },
    Rk = globalThis.WorkerGlobalScope;
  void 0 !== Rk && globalThis instanceof Rk && function(kk, Rk) {
    let jk = Promise.resolve();
    kk.onmessage = rk => {
      let {
        data: Yk
      } = rk;
      jk = jk.then((async () => {
        const {
          id: jk,
          bitmap: rk,
          crop: Qk,
          width: wk,
          height: Tk
        } = Yk;
        try {
          const Yk = Rk.draw(rk, Qk, wk, Tk),
            ck = null !== Yk && function(kk) {
              for (let Rk = 3; Rk < kk.length; Rk += 4)
                if (0 !== kk[Rk]) return !0;
              return !1
            }(Yk.pixels) ? await Yk.encode() : null;
          kk.postMessage({
            type: "pictured",
            id: jk,
            url: ck
          })
        } catch (ck) {
          kk.postMessage({
            type: "failed",
            message: String(ck)
          })
        } finally {
          rk.close()
        }
      }))
    }, kk.postMessage({
      type: "started"
    })
  }(globalThis, kk)
})();