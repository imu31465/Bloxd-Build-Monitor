(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var xx = __webpack_require__.u,
        px = __webpack_require__.e,
        gx = {},
        Zx = {};
      __webpack_require__.u = function(px) {
        return xx(px) + (gx.hasOwnProperty(px) ? "?" + gx[px] : "")
      }, __webpack_require__.e = function(Px) {
        return px(Px).catch((function(px) {
          var Ux = Zx.hasOwnProperty(Px) ? Zx[Px] : 4;
          if (Ux < 1) {
            var bx = xx(Px);
            if (px.message = "Loading chunk " + Px + " failed after 4 retries.\n(" + bx + ")", px.request = bx, gx[Px] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Zx[Px]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === px.code) {
              var Fx = __webpack_require__.miniCssF(Px);
              px.message = px.message.replace("Loading chunk", "Loading CSS chunk").replace(bx, Fx), px.request = Fx, "function" === typeof reportError ? reportError(px) : console.error(px);
              var fx = [];
              return __webpack_require__.f.j(Px, fx), Promise.all(fx)
            }
            throw px
          }
          return new Promise((function(xx) {
            var px = 4 - Ux + 1;
            setTimeout((function() {
              var px = "cache-bust=" + Date.now();
              gx[Px] = px, Zx[Px] = Ux - 1, xx(__webpack_require__.e(Px))
            }), function(xx) {
              return 500 * Math.pow(2, xx)
            }(px))
          }))
        }))
      }
    }
  })();
  const xx = {
      draw(xx, px, gx, Zx) {
        const Px = new OffscreenCanvas(gx, Zx),
          Ux = Px.getContext("2d", {
            willReadFrequently: !0
          });
        return Ux ? (Ux.drawImage(xx, px.x, 0, px.width, xx.height, 0, 0, gx, Zx), {
          pixels: Ux.getImageData(0, 0, gx, Zx).data,
          encode: async () => {
            const xx = await Px.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((px, gx) => {
              const Zx = new FileReader;
              Zx.onload = () => {
                px(Zx.result)
              }, Zx.onerror = () => {
                var xx;
                gx(null !== (xx = Zx.error) && void 0 !== xx ? xx : new Error("the picture did not encode"))
              }, Zx.readAsDataURL(xx)
            }))
          }
        }) : null
      }
    },
    px = globalThis.WorkerGlobalScope;
  void 0 !== px && globalThis instanceof px && function(xx, px) {
    let gx = Promise.resolve();
    xx.onmessage = Zx => {
      let {
        data: Px
      } = Zx;
      gx = gx.then((async () => {
        const {
          id: gx,
          bitmap: Zx,
          crop: Ux,
          width: bx,
          height: Fx
        } = Px;
        try {
          const Px = px.draw(Zx, Ux, bx, Fx),
            fx = null !== Px && function(xx) {
              for (let px = 3; px < xx.length; px += 4)
                if (0 !== xx[px]) return !0;
              return !1
            }(Px.pixels) ? await Px.encode() : null;
          xx.postMessage({
            type: "pictured",
            id: gx,
            url: fx
          })
        } catch (fx) {
          xx.postMessage({
            type: "failed",
            message: String(fx)
          })
        } finally {
          Zx.close()
        }
      }))
    }, xx.postMessage({
      type: "started"
    })
  }(globalThis, xx)
})();