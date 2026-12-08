(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var PP = __webpack_require__.u,
        JP = __webpack_require__.e,
        RP = {},
        AP = {};
      __webpack_require__.u = function(JP) {
        return PP(JP) + (RP.hasOwnProperty(JP) ? "?" + RP[JP] : "")
      }, __webpack_require__.e = function(fP) {
        return JP(fP).catch((function(JP) {
          var sP = AP.hasOwnProperty(fP) ? AP[fP] : 4;
          if (sP < 1) {
            var SP = PP(fP);
            if (JP.message = "Loading chunk " + fP + " failed after 4 retries.\n(" + SP + ")", JP.request = SP, RP[fP] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete AP[fP]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JP.code) {
              var GP = __webpack_require__.miniCssF(fP);
              JP.message = JP.message.replace("Loading chunk", "Loading CSS chunk").replace(SP, GP), JP.request = GP, "function" === typeof reportError ? reportError(JP) : console.error(JP);
              var lP = [];
              return __webpack_require__.f.j(fP, lP), Promise.all(lP)
            }
            throw JP
          }
          return new Promise((function(PP) {
            var JP = 4 - sP + 1;
            setTimeout((function() {
              var JP = "cache-bust=" + Date.now();
              RP[fP] = JP, AP[fP] = sP - 1, PP(__webpack_require__.e(fP))
            }), function(PP) {
              return 500 * Math.pow(2, PP)
            }(JP))
          }))
        }))
      }
    }
  })();
  const PP = {
      draw(PP, JP, RP, AP) {
        const fP = new OffscreenCanvas(RP, AP),
          sP = fP.getContext("2d", {
            willReadFrequently: !0
          });
        return sP ? (sP.drawImage(PP, JP.x, 0, JP.width, PP.height, 0, 0, RP, AP), {
          pixels: sP.getImageData(0, 0, RP, AP).data,
          encode: async () => {
            const PP = await fP.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((JP, RP) => {
              const AP = new FileReader;
              AP.onload = () => {
                JP(AP.result)
              }, AP.onerror = () => {
                var PP;
                RP(null !== (PP = AP.error) && void 0 !== PP ? PP : new Error("the picture did not encode"))
              }, AP.readAsDataURL(PP)
            }))
          }
        }) : null
      }
    },
    JP = globalThis.WorkerGlobalScope;
  void 0 !== JP && globalThis instanceof JP && function(PP, JP) {
    let RP = Promise.resolve();
    PP.onmessage = AP => {
      let {
        data: fP
      } = AP;
      RP = RP.then((async () => {
        const {
          id: RP,
          bitmap: AP,
          crop: sP,
          width: SP,
          height: GP
        } = fP;
        try {
          const fP = JP.draw(AP, sP, SP, GP),
            lP = null !== fP && function(PP) {
              for (let JP = 3; JP < PP.length; JP += 4)
                if (0 !== PP[JP]) return !0;
              return !1
            }(fP.pixels) ? await fP.encode() : null;
          PP.postMessage({
            type: "pictured",
            id: RP,
            url: lP
          })
        } catch (lP) {
          PP.postMessage({
            type: "failed",
            message: String(lP)
          })
        } finally {
          AP.close()
        }
      }))
    }, PP.postMessage({
      type: "started"
    })
  }(globalThis, PP)
})();