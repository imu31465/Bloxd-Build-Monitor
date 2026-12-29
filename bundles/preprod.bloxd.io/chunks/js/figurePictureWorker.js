(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        ek = __webpack_require__.e,
        Ck = {},
        Xk = {};
      __webpack_require__.u = function(ek) {
        return kk(ek) + (Ck.hasOwnProperty(ek) ? "?" + Ck[ek] : "")
      }, __webpack_require__.e = function(Sk) {
        return ek(Sk).catch((function(ek) {
          var Tk = Xk.hasOwnProperty(Sk) ? Xk[Sk] : 4;
          if (Tk < 1) {
            var wk = kk(Sk);
            if (ek.message = "Loading chunk " + Sk + " failed after 4 retries.\n(" + wk + ")", ek.request = wk, Ck[Sk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Xk[Sk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ek.code) {
              var ik = __webpack_require__.miniCssF(Sk);
              ek.message = ek.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, ik), ek.request = ik, "function" === typeof reportError ? reportError(ek) : console.error(ek);
              var Gk = [];
              return __webpack_require__.f.j(Sk, Gk), Promise.all(Gk)
            }
            throw ek
          }
          return new Promise((function(kk) {
            var ek = 4 - Tk + 1;
            setTimeout((function() {
              var ek = "cache-bust=" + Date.now();
              Ck[Sk] = ek, Xk[Sk] = Tk - 1, kk(__webpack_require__.e(Sk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(ek))
          }))
        }))
      }
    }
  })();
  const kk = {
      draw(kk, ek, Ck, Xk) {
        const Sk = new OffscreenCanvas(Ck, Xk),
          Tk = Sk.getContext("2d", {
            willReadFrequently: !0
          });
        return Tk ? (Tk.drawImage(kk, ek.x, 0, ek.width, kk.height, 0, 0, Ck, Xk), {
          pixels: Tk.getImageData(0, 0, Ck, Xk).data,
          encode: async () => {
            const kk = await Sk.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((ek, Ck) => {
              const Xk = new FileReader;
              Xk.onload = () => {
                ek(Xk.result)
              }, Xk.onerror = () => {
                var kk;
                Ck(null !== (kk = Xk.error) && void 0 !== kk ? kk : new Error("the picture did not encode"))
              }, Xk.readAsDataURL(kk)
            }))
          }
        }) : null
      }
    },
    ek = globalThis.WorkerGlobalScope;
  void 0 !== ek && globalThis instanceof ek && function(kk, ek) {
    let Ck = Promise.resolve();
    kk.onmessage = Xk => {
      let {
        data: Sk
      } = Xk;
      Ck = Ck.then((async () => {
        const {
          id: Ck,
          bitmap: Xk,
          crop: Tk,
          width: wk,
          height: ik
        } = Sk;
        try {
          const Sk = ek.draw(Xk, Tk, wk, ik),
            Gk = null !== Sk && function(kk) {
              for (let ek = 3; ek < kk.length; ek += 4)
                if (0 !== kk[ek]) return !0;
              return !1
            }(Sk.pixels) ? await Sk.encode() : null;
          kk.postMessage({
            type: "pictured",
            id: Ck,
            url: Gk
          })
        } catch (Gk) {
          kk.postMessage({
            type: "failed",
            message: String(Gk)
          })
        } finally {
          Xk.close()
        }
      }))
    }, kk.postMessage({
      type: "started"
    })
  }(globalThis, kk)
})();