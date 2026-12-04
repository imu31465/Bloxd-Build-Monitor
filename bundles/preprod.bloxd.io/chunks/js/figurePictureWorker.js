(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        cF = __webpack_require__.e,
        IF = {},
        KF = {};
      __webpack_require__.u = function(cF) {
        return FF(cF) + (IF.hasOwnProperty(cF) ? "?" + IF[cF] : "")
      }, __webpack_require__.e = function(sF) {
        return cF(sF).catch((function(cF) {
          var AF = KF.hasOwnProperty(sF) ? KF[sF] : 4;
          if (AF < 1) {
            var uF = FF(sF);
            if (cF.message = "Loading chunk " + sF + " failed after 4 retries.\n(" + uF + ")", cF.request = uF, IF[sF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete KF[sF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === cF.code) {
              var iF = __webpack_require__.miniCssF(sF);
              cF.message = cF.message.replace("Loading chunk", "Loading CSS chunk").replace(uF, iF), cF.request = iF, "function" === typeof reportError ? reportError(cF) : console.error(cF);
              var bF = [];
              return __webpack_require__.f.j(sF, bF), Promise.all(bF)
            }
            throw cF
          }
          return new Promise((function(FF) {
            var cF = 4 - AF + 1;
            setTimeout((function() {
              var cF = "cache-bust=" + Date.now();
              IF[sF] = cF, KF[sF] = AF - 1, FF(__webpack_require__.e(sF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(cF))
          }))
        }))
      }
    }
  })();
  const FF = {
      draw(FF, cF, IF, KF) {
        const sF = new OffscreenCanvas(IF, KF),
          AF = sF.getContext("2d", {
            willReadFrequently: !0
          });
        return AF ? (AF.drawImage(FF, cF.x, 0, cF.width, FF.height, 0, 0, IF, KF), {
          pixels: AF.getImageData(0, 0, IF, KF).data,
          encode: async () => {
            const FF = await sF.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((cF, IF) => {
              const KF = new FileReader;
              KF.onload = () => {
                cF(KF.result)
              }, KF.onerror = () => {
                var FF;
                IF(null !== (FF = KF.error) && void 0 !== FF ? FF : new Error("the picture did not encode"))
              }, KF.readAsDataURL(FF)
            }))
          }
        }) : null
      }
    },
    cF = globalThis.WorkerGlobalScope;
  void 0 !== cF && globalThis instanceof cF && function(FF, cF) {
    let IF = Promise.resolve();
    FF.onmessage = KF => {
      let {
        data: sF
      } = KF;
      IF = IF.then((async () => {
        const {
          id: IF,
          bitmap: KF,
          crop: AF,
          width: uF,
          height: iF
        } = sF;
        try {
          const sF = cF.draw(KF, AF, uF, iF),
            bF = null !== sF && function(FF) {
              for (let cF = 3; cF < FF.length; cF += 4)
                if (0 !== FF[cF]) return !0;
              return !1
            }(sF.pixels) ? await sF.encode() : null;
          FF.postMessage({
            type: "pictured",
            id: IF,
            url: bF
          })
        } catch (bF) {
          FF.postMessage({
            type: "failed",
            message: String(bF)
          })
        } finally {
          KF.close()
        }
      }))
    }, FF.postMessage({
      type: "started"
    })
  }(globalThis, FF)
})();