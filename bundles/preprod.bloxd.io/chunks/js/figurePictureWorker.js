(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var TT = __webpack_require__.u,
        wT = __webpack_require__.e,
        NT = {},
        dT = {};
      __webpack_require__.u = function(wT) {
        return TT(wT) + (NT.hasOwnProperty(wT) ? "?" + NT[wT] : "")
      }, __webpack_require__.e = function(yT) {
        return wT(yT).catch((function(wT) {
          var rT = dT.hasOwnProperty(yT) ? dT[yT] : 4;
          if (rT < 1) {
            var xT = TT(yT);
            if (wT.message = "Loading chunk " + yT + " failed after 4 retries.\n(" + xT + ")", wT.request = xT, NT[yT] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dT[yT]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wT.code) {
              var YT = __webpack_require__.miniCssF(yT);
              wT.message = wT.message.replace("Loading chunk", "Loading CSS chunk").replace(xT, YT), wT.request = YT, "function" === typeof reportError ? reportError(wT) : console.error(wT);
              var GT = [];
              return __webpack_require__.f.j(yT, GT), Promise.all(GT)
            }
            throw wT
          }
          return new Promise((function(TT) {
            var wT = 4 - rT + 1;
            setTimeout((function() {
              var wT = "cache-bust=" + Date.now();
              NT[yT] = wT, dT[yT] = rT - 1, TT(__webpack_require__.e(yT))
            }), function(TT) {
              return 500 * Math.pow(2, TT)
            }(wT))
          }))
        }))
      }
    }
  })();
  const TT = {
      draw(TT, wT, NT, dT) {
        const yT = new OffscreenCanvas(NT, dT),
          rT = yT.getContext("2d", {
            willReadFrequently: !0
          });
        return rT ? (rT.drawImage(TT, wT.x, 0, wT.width, TT.height, 0, 0, NT, dT), {
          pixels: rT.getImageData(0, 0, NT, dT).data,
          encode: async () => {
            const TT = await yT.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((wT, NT) => {
              const dT = new FileReader;
              dT.onload = () => {
                wT(dT.result)
              }, dT.onerror = () => {
                var TT;
                NT(null !== (TT = dT.error) && void 0 !== TT ? TT : new Error("the picture did not encode"))
              }, dT.readAsDataURL(TT)
            }))
          }
        }) : null
      }
    },
    wT = globalThis.WorkerGlobalScope;
  void 0 !== wT && globalThis instanceof wT && function(TT, wT) {
    let NT = Promise.resolve();
    TT.onmessage = dT => {
      let {
        data: yT
      } = dT;
      NT = NT.then((async () => {
        const {
          id: NT,
          bitmap: dT,
          crop: rT,
          width: xT,
          height: YT
        } = yT;
        try {
          const yT = wT.draw(dT, rT, xT, YT),
            GT = null !== yT && function(TT) {
              for (let wT = 3; wT < TT.length; wT += 4)
                if (0 !== TT[wT]) return !0;
              return !1
            }(yT.pixels) ? await yT.encode() : null;
          TT.postMessage({
            type: "pictured",
            id: NT,
            url: GT
          })
        } catch (GT) {
          TT.postMessage({
            type: "failed",
            message: String(GT)
          })
        } finally {
          dT.close()
        }
      }))
    }, TT.postMessage({
      type: "started"
    })
  }(globalThis, TT)
})();