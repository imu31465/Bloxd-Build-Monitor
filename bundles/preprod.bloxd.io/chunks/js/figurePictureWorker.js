(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        Ex = __webpack_require__.e,
        Hx = {},
        Kx = {};
      __webpack_require__.u = function(Ex) {
        return xx(Ex) + (Hx.hasOwnProperty(Ex) ? "?" + Hx[Ex] : "")
      }, __webpack_require__.e = function(rx) {
        return Ex(rx).catch((function(Ex) {
          var vx = Kx.hasOwnProperty(rx) ? Kx[rx] : 4;
          if (vx < 1) {
            var Bx = xx(rx);
            if (Ex.message = "Loading chunk " + rx + " failed after 4 retries.\n(" + Bx + ")", Ex.request = Bx, Hx[rx] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Kx[rx]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Ex.code) {
              var ox = __webpack_require__.miniCssF(rx);
              Ex.message = Ex.message.replace("Loading chunk", "Loading CSS chunk").replace(Bx, ox), Ex.request = ox, "function" === typeof reportError ? reportError(Ex) : console.error(Ex);
              var fx = [];
              return __webpack_require__.f.j(rx, fx), Promise.all(fx)
            }
            throw Ex
          }
          return new Promise((function(xx) {
            var Ex = 4 - vx + 1;
            setTimeout((function() {
              var Ex = "cache-bust=" + Date.now();
              Hx[rx] = Ex, Kx[rx] = vx - 1, xx(__webpack_require__.e(rx))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(Ex))
          }))
        }))
      }
    }
  })();
  const xx = {
      draw(xx, Ex, Hx, Kx) {
        const rx = new OffscreenCanvas(Hx, Kx),
          vx = rx.getContext("2d", {
            willReadFrequently: !0
          });
        return vx ? (vx.drawImage(xx, Ex.x, 0, Ex.width, xx.height, 0, 0, Hx, Kx), {
          pixels: vx.getImageData(0, 0, Hx, Kx).data,
          encode: async () => {
            const xx = await rx.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Ex, Hx) => {
              const Kx = new FileReader;
              Kx.onload = () => {
                Ex(Kx.result)
              }, Kx.onerror = () => {
                var xx;
                Hx(null !== (xx = Kx.error) && void 0 !== xx ? xx : new Error("the picture did not encode"))
              }, Kx.readAsDataURL(xx)
            }))
          }
        }) : null
      }
    },
    Ex = globalThis.WorkerGlobalScope;
  void 0 !== Ex && globalThis instanceof Ex && function(xx, Ex) {
    let Hx = Promise.resolve();
    xx.onmessage = Kx => {
      let {
        data: rx
      } = Kx;
      Hx = Hx.then((async () => {
        const {
          id: Hx,
          bitmap: Kx,
          crop: vx,
          width: Bx,
          height: ox
        } = rx;
        try {
          const rx = Ex.draw(Kx, vx, Bx, ox),
            fx = null !== rx && function(xx) {
              for (let Ex = 3; Ex < xx.length; Ex += 4)
                if (0 !== xx[Ex]) return !0;
              return !1
            }(rx.pixels) ? await rx.encode() : null;
          xx.postMessage({
            type: "pictured",
            id: Hx,
            url: fx
          })
        } catch (fx) {
          xx.postMessage({
            type: "failed",
            message: String(fx)
          })
        } finally {
          Kx.close()
        }
      }))
    }, xx.postMessage({
      type: "started"
    })
  }(globalThis, xx)
})();