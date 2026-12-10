(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var NN = __webpack_require__.u,
        nN = __webpack_require__.e,
        eN = {},
        tN = {};
      __webpack_require__.u = function(nN) {
        return NN(nN) + (eN.hasOwnProperty(nN) ? "?" + eN[nN] : "")
      }, __webpack_require__.e = function(ON) {
        return nN(ON).catch((function(nN) {
          var VN = tN.hasOwnProperty(ON) ? tN[ON] : 4;
          if (VN < 1) {
            var uN = NN(ON);
            if (nN.message = "Loading chunk " + ON + " failed after 4 retries.\n(" + uN + ")", nN.request = uN, eN[ON] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tN[ON]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === nN.code) {
              var KN = __webpack_require__.miniCssF(ON);
              nN.message = nN.message.replace("Loading chunk", "Loading CSS chunk").replace(uN, KN), nN.request = KN, "function" === typeof reportError ? reportError(nN) : console.error(nN);
              var HN = [];
              return __webpack_require__.f.j(ON, HN), Promise.all(HN)
            }
            throw nN
          }
          return new Promise((function(NN) {
            var nN = 4 - VN + 1;
            setTimeout((function() {
              var nN = "cache-bust=" + Date.now();
              eN[ON] = nN, tN[ON] = VN - 1, NN(__webpack_require__.e(ON))
            }), function(NN) {
              return 500 * Math.pow(2, NN)
            }(nN))
          }))
        }))
      }
    }
  })();
  const NN = {
      draw(NN, nN, eN, tN) {
        const ON = new OffscreenCanvas(eN, tN),
          VN = ON.getContext("2d", {
            willReadFrequently: !0
          });
        return VN ? (VN.drawImage(NN, nN.x, 0, nN.width, NN.height, 0, 0, eN, tN), {
          pixels: VN.getImageData(0, 0, eN, tN).data,
          encode: async () => {
            const NN = await ON.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((nN, eN) => {
              const tN = new FileReader;
              tN.onload = () => {
                nN(tN.result)
              }, tN.onerror = () => {
                var NN;
                eN(null !== (NN = tN.error) && void 0 !== NN ? NN : new Error("the picture did not encode"))
              }, tN.readAsDataURL(NN)
            }))
          }
        }) : null
      }
    },
    nN = globalThis.WorkerGlobalScope;
  void 0 !== nN && globalThis instanceof nN && function(NN, nN) {
    let eN = Promise.resolve();
    NN.onmessage = tN => {
      let {
        data: ON
      } = tN;
      eN = eN.then((async () => {
        const {
          id: eN,
          bitmap: tN,
          crop: VN,
          width: uN,
          height: KN
        } = ON;
        try {
          const ON = nN.draw(tN, VN, uN, KN),
            HN = null !== ON && function(NN) {
              for (let nN = 3; nN < NN.length; nN += 4)
                if (0 !== NN[nN]) return !0;
              return !1
            }(ON.pixels) ? await ON.encode() : null;
          NN.postMessage({
            type: "pictured",
            id: eN,
            url: HN
          })
        } catch (HN) {
          NN.postMessage({
            type: "failed",
            message: String(HN)
          })
        } finally {
          tN.close()
        }
      }))
    }, NN.postMessage({
      type: "started"
    })
  }(globalThis, NN)
})();