(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        yO = __webpack_require__.e,
        EO = {},
        kO = {};
      __webpack_require__.u = function(yO) {
        return OO(yO) + (EO.hasOwnProperty(yO) ? "?" + EO[yO] : "")
      }, __webpack_require__.e = function(LO) {
        return yO(LO).catch((function(yO) {
          var zO = kO.hasOwnProperty(LO) ? kO[LO] : 4;
          if (zO < 1) {
            var nO = OO(LO);
            if (yO.message = "Loading chunk " + LO + " failed after 4 retries.\n(" + nO + ")", yO.request = nO, EO[LO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kO[LO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === yO.code) {
              var dO = __webpack_require__.miniCssF(LO);
              yO.message = yO.message.replace("Loading chunk", "Loading CSS chunk").replace(nO, dO), yO.request = dO, "function" === typeof reportError ? reportError(yO) : console.error(yO);
              var BO = [];
              return __webpack_require__.f.j(LO, BO), Promise.all(BO)
            }
            throw yO
          }
          return new Promise((function(OO) {
            var yO = 4 - zO + 1;
            setTimeout((function() {
              var yO = "cache-bust=" + Date.now();
              EO[LO] = yO, kO[LO] = zO - 1, OO(__webpack_require__.e(LO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(yO))
          }))
        }))
      }
    }
  })();
  const OO = {
      draw(OO, yO, EO, kO) {
        const LO = new OffscreenCanvas(EO, kO),
          zO = LO.getContext("2d", {
            willReadFrequently: !0
          });
        return zO ? (zO.drawImage(OO, yO.x, 0, yO.width, OO.height, 0, 0, EO, kO), {
          pixels: zO.getImageData(0, 0, EO, kO).data,
          encode: async () => {
            const OO = await LO.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((yO, EO) => {
              const kO = new FileReader;
              kO.onload = () => {
                yO(kO.result)
              }, kO.onerror = () => {
                var OO;
                EO(null !== (OO = kO.error) && void 0 !== OO ? OO : new Error("the picture did not encode"))
              }, kO.readAsDataURL(OO)
            }))
          }
        }) : null
      }
    },
    yO = globalThis.WorkerGlobalScope;
  void 0 !== yO && globalThis instanceof yO && function(OO, yO) {
    let EO = Promise.resolve();
    OO.onmessage = kO => {
      let {
        data: LO
      } = kO;
      EO = EO.then((async () => {
        const {
          id: EO,
          bitmap: kO,
          crop: zO,
          width: nO,
          height: dO
        } = LO;
        try {
          const LO = yO.draw(kO, zO, nO, dO),
            BO = null !== LO && function(OO) {
              for (let yO = 3; yO < OO.length; yO += 4)
                if (0 !== OO[yO]) return !0;
              return !1
            }(LO.pixels) ? await LO.encode() : null;
          OO.postMessage({
            type: "pictured",
            id: EO,
            url: BO
          })
        } catch (BO) {
          OO.postMessage({
            type: "failed",
            message: String(BO)
          })
        } finally {
          kO.close()
        }
      }))
    }, OO.postMessage({
      type: "started"
    })
  }(globalThis, OO)
})();