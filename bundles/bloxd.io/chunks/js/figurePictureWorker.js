(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var CC = __webpack_require__.u,
        DC = __webpack_require__.e,
        lC = {},
        oC = {};
      __webpack_require__.u = function(DC) {
        return CC(DC) + (lC.hasOwnProperty(DC) ? "?" + lC[DC] : "")
      }, __webpack_require__.e = function(aC) {
        return DC(aC).catch((function(DC) {
          var PC = oC.hasOwnProperty(aC) ? oC[aC] : 4;
          if (PC < 1) {
            var AC = CC(aC);
            if (DC.message = "Loading chunk " + aC + " failed after 4 retries.\n(" + AC + ")", DC.request = AC, lC[aC] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete oC[aC]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DC.code) {
              var KC = __webpack_require__.miniCssF(aC);
              DC.message = DC.message.replace("Loading chunk", "Loading CSS chunk").replace(AC, KC), DC.request = KC
            }
            throw DC
          }
          return new Promise((function(CC) {
            var DC = 4 - PC + 1;
            setTimeout((function() {
              var DC = "cache-bust=" + Date.now();
              lC[aC] = DC, oC[aC] = PC - 1, CC(__webpack_require__.e(aC))
            }), function(CC) {
              return 500 * Math.pow(2, CC)
            }(DC))
          }))
        }))
      }
    }
  })();
  const CC = {
      draw(CC, DC, lC, oC) {
        const aC = new OffscreenCanvas(lC, oC),
          PC = aC.getContext("2d", {
            willReadFrequently: !0
          });
        return PC ? (PC.drawImage(CC, DC.x, 0, DC.width, CC.height, 0, 0, lC, oC), {
          pixels: PC.getImageData(0, 0, lC, oC).data,
          encode: async () => {
            const CC = await aC.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((DC, lC) => {
              const oC = new FileReader;
              oC.onload = () => {
                DC(oC.result)
              }, oC.onerror = () => {
                var CC;
                lC(null !== (CC = oC.error) && void 0 !== CC ? CC : new Error("the picture did not encode"))
              }, oC.readAsDataURL(CC)
            }))
          }
        }) : null
      }
    },
    DC = globalThis.WorkerGlobalScope;
  void 0 !== DC && globalThis instanceof DC && function(CC, DC) {
    let lC = Promise.resolve();
    CC.onmessage = oC => {
      let {
        data: aC
      } = oC;
      lC = lC.then((async () => {
        const {
          id: lC,
          bitmap: oC,
          crop: PC,
          width: AC,
          height: KC
        } = aC;
        try {
          const aC = DC.draw(oC, PC, AC, KC),
            LC = null !== aC && function(CC) {
              for (let DC = 3; DC < CC.length; DC += 4)
                if (0 !== CC[DC]) return !0;
              return !1
            }(aC.pixels) ? await aC.encode() : null;
          CC.postMessage({
            type: "pictured",
            id: lC,
            url: LC
          })
        } catch (LC) {
          CC.postMessage({
            type: "failed",
            message: String(LC)
          })
        } finally {
          oC.close()
        }
      }))
    }, CC.postMessage({
      type: "started"
    })
  }(globalThis, CC)
})();