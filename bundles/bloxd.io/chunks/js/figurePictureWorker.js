(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        Hx = __webpack_require__.e,
        Ox = {},
        rx = {};
      __webpack_require__.u = function(Hx) {
        return xx(Hx) + (Ox.hasOwnProperty(Hx) ? "?" + Ox[Hx] : "")
      }, __webpack_require__.e = function(Kx) {
        return Hx(Kx).catch((function(Hx) {
          var hx = rx.hasOwnProperty(Kx) ? rx[Kx] : 4;
          if (hx < 1) {
            var cx = xx(Kx);
            if (Hx.message = "Loading chunk " + Kx + " failed after 4 retries.\n(" + cx + ")", Hx.request = cx, Ox[Kx] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete rx[Kx]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Hx.code) {
              var Jx = __webpack_require__.miniCssF(Kx);
              Hx.message = Hx.message.replace("Loading chunk", "Loading CSS chunk").replace(cx, Jx), Hx.request = Jx
            }
            throw Hx
          }
          return new Promise((function(xx) {
            var Hx = 4 - hx + 1;
            setTimeout((function() {
              var Hx = "cache-bust=" + Date.now();
              Ox[Kx] = Hx, rx[Kx] = hx - 1, xx(__webpack_require__.e(Kx))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(Hx))
          }))
        }))
      }
    }
  })();
  const xx = {
      draw(xx, Hx, Ox, rx) {
        const Kx = new OffscreenCanvas(Ox, rx),
          hx = Kx.getContext("2d", {
            willReadFrequently: !0
          });
        return hx ? (hx.drawImage(xx, Hx.x, 0, Hx.width, xx.height, 0, 0, Ox, rx), {
          pixels: hx.getImageData(0, 0, Ox, rx).data,
          encode: async () => {
            const xx = await Kx.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Hx, Ox) => {
              const rx = new FileReader;
              rx.onload = () => {
                Hx(rx.result)
              }, rx.onerror = () => {
                var xx;
                Ox(null !== (xx = rx.error) && void 0 !== xx ? xx : new Error("the picture did not encode"))
              }, rx.readAsDataURL(xx)
            }))
          }
        }) : null
      }
    },
    Hx = globalThis.WorkerGlobalScope;
  void 0 !== Hx && globalThis instanceof Hx && function(xx, Hx) {
    let Ox = Promise.resolve();
    xx.onmessage = rx => {
      let {
        data: Kx
      } = rx;
      Ox = Ox.then((async () => {
        const {
          id: Ox,
          bitmap: rx,
          crop: hx,
          width: cx,
          height: Jx
        } = Kx;
        try {
          const Kx = Hx.draw(rx, hx, cx, Jx),
            tx = null !== Kx && function(xx) {
              for (let Hx = 3; Hx < xx.length; Hx += 4)
                if (0 !== xx[Hx]) return !0;
              return !1
            }(Kx.pixels) ? await Kx.encode() : null;
          xx.postMessage({
            type: "pictured",
            id: Ox,
            url: tx
          })
        } catch (tx) {
          xx.postMessage({
            type: "failed",
            message: String(tx)
          })
        } finally {
          rx.close()
        }
      }))
    }, xx.postMessage({
      type: "started"
    })
  }(globalThis, xx)
})();