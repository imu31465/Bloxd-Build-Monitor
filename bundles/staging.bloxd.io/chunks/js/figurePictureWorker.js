(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        jU = __webpack_require__.e,
        eU = {},
        nU = {};
      __webpack_require__.u = function(jU) {
        return UU(jU) + (eU.hasOwnProperty(jU) ? "?" + eU[jU] : "")
      }, __webpack_require__.e = function(FU) {
        return jU(FU).catch((function(jU) {
          var OU = nU.hasOwnProperty(FU) ? nU[FU] : 4;
          if (OU < 1) {
            var pU = UU(FU);
            if (jU.message = "Loading chunk " + FU + " failed after 4 retries.\n(" + pU + ")", jU.request = pU, eU[FU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete nU[FU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jU.code) {
              var KU = __webpack_require__.miniCssF(FU);
              jU.message = jU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, KU), jU.request = KU, "function" === typeof reportError ? reportError(jU) : console.error(jU);
              var TU = [];
              return __webpack_require__.f.j(FU, TU), Promise.all(TU)
            }
            throw jU
          }
          return new Promise((function(UU) {
            var jU = 4 - OU + 1;
            setTimeout((function() {
              var jU = "cache-bust=" + Date.now();
              eU[FU] = jU, nU[FU] = OU - 1, UU(__webpack_require__.e(FU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(jU))
          }))
        }))
      }
    }
  })();
  const UU = {
      draw(UU, jU, eU, nU) {
        const FU = new OffscreenCanvas(eU, nU),
          OU = FU.getContext("2d", {
            willReadFrequently: !0
          });
        return OU ? (OU.drawImage(UU, jU.x, 0, jU.width, UU.height, 0, 0, eU, nU), {
          pixels: OU.getImageData(0, 0, eU, nU).data,
          encode: async () => {
            const UU = await FU.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((jU, eU) => {
              const nU = new FileReader;
              nU.onload = () => {
                jU(nU.result)
              }, nU.onerror = () => {
                var UU;
                eU(null !== (UU = nU.error) && void 0 !== UU ? UU : new Error("the picture did not encode"))
              }, nU.readAsDataURL(UU)
            }))
          }
        }) : null
      }
    },
    jU = globalThis.WorkerGlobalScope;
  void 0 !== jU && globalThis instanceof jU && function(UU, jU) {
    let eU = Promise.resolve();
    UU.onmessage = nU => {
      let {
        data: FU
      } = nU;
      eU = eU.then((async () => {
        const {
          id: eU,
          bitmap: nU,
          crop: OU,
          width: pU,
          height: KU
        } = FU;
        try {
          const FU = jU.draw(nU, OU, pU, KU),
            TU = null !== FU && function(UU) {
              for (let jU = 3; jU < UU.length; jU += 4)
                if (0 !== UU[jU]) return !0;
              return !1
            }(FU.pixels) ? await FU.encode() : null;
          UU.postMessage({
            type: "pictured",
            id: eU,
            url: TU
          })
        } catch (TU) {
          UU.postMessage({
            type: "failed",
            message: String(TU)
          })
        } finally {
          nU.close()
        }
      }))
    }, UU.postMessage({
      type: "started"
    })
  }(globalThis, UU)
})();