(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        uU = __webpack_require__.e,
        FU = {},
        tU = {};
      __webpack_require__.u = function(uU) {
        return UU(uU) + (FU.hasOwnProperty(uU) ? "?" + FU[uU] : "")
      }, __webpack_require__.e = function(aU) {
        return uU(aU).catch((function(uU) {
          var gU = tU.hasOwnProperty(aU) ? tU[aU] : 4;
          if (gU < 1) {
            var pU = UU(aU);
            if (uU.message = "Loading chunk " + aU + " failed after 4 retries.\n(" + pU + ")", uU.request = pU, FU[aU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tU[aU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === uU.code) {
              var nU = __webpack_require__.miniCssF(aU);
              uU.message = uU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, nU), uU.request = nU, "function" === typeof reportError ? reportError(uU) : console.error(uU);
              var NU = [];
              return __webpack_require__.f.j(aU, NU), Promise.all(NU)
            }
            throw uU
          }
          return new Promise((function(UU) {
            var uU = 4 - gU + 1;
            setTimeout((function() {
              var uU = "cache-bust=" + Date.now();
              FU[aU] = uU, tU[aU] = gU - 1, UU(__webpack_require__.e(aU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(uU))
          }))
        }))
      }
    }
  })();
  const UU = {
      draw(UU, uU, FU, tU) {
        const aU = new OffscreenCanvas(FU, tU),
          gU = aU.getContext("2d", {
            willReadFrequently: !0
          });
        return gU ? (gU.drawImage(UU, uU.x, 0, uU.width, UU.height, 0, 0, FU, tU), {
          pixels: gU.getImageData(0, 0, FU, tU).data,
          encode: async () => {
            const UU = await aU.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((uU, FU) => {
              const tU = new FileReader;
              tU.onload = () => {
                uU(tU.result)
              }, tU.onerror = () => {
                var UU;
                FU(null !== (UU = tU.error) && void 0 !== UU ? UU : new Error("the picture did not encode"))
              }, tU.readAsDataURL(UU)
            }))
          }
        }) : null
      }
    },
    uU = globalThis.WorkerGlobalScope;
  void 0 !== uU && globalThis instanceof uU && function(UU, uU) {
    let FU = Promise.resolve();
    UU.onmessage = tU => {
      let {
        data: aU
      } = tU;
      FU = FU.then((async () => {
        const {
          id: FU,
          bitmap: tU,
          crop: gU,
          width: pU,
          height: nU
        } = aU;
        try {
          const aU = uU.draw(tU, gU, pU, nU),
            NU = null !== aU && function(UU) {
              for (let uU = 3; uU < UU.length; uU += 4)
                if (0 !== UU[uU]) return !0;
              return !1
            }(aU.pixels) ? await aU.encode() : null;
          UU.postMessage({
            type: "pictured",
            id: FU,
            url: NU
          })
        } catch (NU) {
          UU.postMessage({
            type: "failed",
            message: String(NU)
          })
        } finally {
          tU.close()
        }
      }))
    }, UU.postMessage({
      type: "started"
    })
  }(globalThis, UU)
})();