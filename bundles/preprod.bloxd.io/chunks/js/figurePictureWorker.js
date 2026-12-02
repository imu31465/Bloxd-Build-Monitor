(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        XV = __webpack_require__.e,
        PV = {},
        tV = {};
      __webpack_require__.u = function(XV) {
        return VV(XV) + (PV.hasOwnProperty(XV) ? "?" + PV[XV] : "")
      }, __webpack_require__.e = function(pV) {
        return XV(pV).catch((function(XV) {
          var fV = tV.hasOwnProperty(pV) ? tV[pV] : 4;
          if (fV < 1) {
            var IV = VV(pV);
            if (XV.message = "Loading chunk " + pV + " failed after 4 retries.\n(" + IV + ")", XV.request = IV, PV[pV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tV[pV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === XV.code) {
              var SV = __webpack_require__.miniCssF(pV);
              XV.message = XV.message.replace("Loading chunk", "Loading CSS chunk").replace(IV, SV), XV.request = SV
            }
            throw XV
          }
          return new Promise((function(VV) {
            var XV = 4 - fV + 1;
            setTimeout((function() {
              var XV = "cache-bust=" + Date.now();
              PV[pV] = XV, tV[pV] = fV - 1, VV(__webpack_require__.e(pV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(XV))
          }))
        }))
      }
    }
  })();
  const VV = {
      draw(VV, XV, PV, tV) {
        const pV = new OffscreenCanvas(PV, tV),
          fV = pV.getContext("2d", {
            willReadFrequently: !0
          });
        return fV ? (fV.drawImage(VV, XV.x, 0, XV.width, VV.height, 0, 0, PV, tV), {
          pixels: fV.getImageData(0, 0, PV, tV).data,
          encode: async () => {
            const VV = await pV.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((XV, PV) => {
              const tV = new FileReader;
              tV.onload = () => {
                XV(tV.result)
              }, tV.onerror = () => {
                var VV;
                PV(null !== (VV = tV.error) && void 0 !== VV ? VV : new Error("the picture did not encode"))
              }, tV.readAsDataURL(VV)
            }))
          }
        }) : null
      }
    },
    XV = globalThis.WorkerGlobalScope;
  void 0 !== XV && globalThis instanceof XV && function(VV, XV) {
    let PV = Promise.resolve();
    VV.onmessage = tV => {
      let {
        data: pV
      } = tV;
      PV = PV.then((async () => {
        const {
          id: PV,
          bitmap: tV,
          crop: fV,
          width: IV,
          height: SV
        } = pV;
        try {
          const pV = XV.draw(tV, fV, IV, SV),
            gV = null !== pV && function(VV) {
              for (let XV = 3; XV < VV.length; XV += 4)
                if (0 !== VV[XV]) return !0;
              return !1
            }(pV.pixels) ? await pV.encode() : null;
          VV.postMessage({
            type: "pictured",
            id: PV,
            url: gV
          })
        } catch (gV) {
          VV.postMessage({
            type: "failed",
            message: String(gV)
          })
        } finally {
          tV.close()
        }
      }))
    }, VV.postMessage({
      type: "started"
    })
  }(globalThis, VV)
})();