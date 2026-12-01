(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        jF = __webpack_require__.e,
        pF = {},
        HF = {};
      __webpack_require__.u = function(jF) {
        return FF(jF) + (pF.hasOwnProperty(jF) ? "?" + pF[jF] : "")
      }, __webpack_require__.e = function(oF) {
        return jF(oF).catch((function(jF) {
          var vF = HF.hasOwnProperty(oF) ? HF[oF] : 4;
          if (vF < 1) {
            var WF = FF(oF);
            if (jF.message = "Loading chunk " + oF + " failed after 4 retries.\n(" + WF + ")", jF.request = WF, pF[oF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete HF[oF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jF.code) {
              var tF = __webpack_require__.miniCssF(oF);
              jF.message = jF.message.replace("Loading chunk", "Loading CSS chunk").replace(WF, tF), jF.request = tF
            }
            throw jF
          }
          return new Promise((function(FF) {
            var jF = 4 - vF + 1;
            setTimeout((function() {
              var jF = "cache-bust=" + Date.now();
              pF[oF] = jF, HF[oF] = vF - 1, FF(__webpack_require__.e(oF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(jF))
          }))
        }))
      }
    }
  })();
  const FF = {
      draw(FF, jF, pF, HF) {
        const oF = new OffscreenCanvas(pF, HF),
          vF = oF.getContext("2d", {
            willReadFrequently: !0
          });
        return vF ? (vF.drawImage(FF, jF.x, 0, jF.width, FF.height, 0, 0, pF, HF), {
          pixels: vF.getImageData(0, 0, pF, HF).data,
          encode: async () => {
            const FF = await oF.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((jF, pF) => {
              const HF = new FileReader;
              HF.onload = () => {
                jF(HF.result)
              }, HF.onerror = () => {
                var FF;
                pF(null !== (FF = HF.error) && void 0 !== FF ? FF : new Error("the picture did not encode"))
              }, HF.readAsDataURL(FF)
            }))
          }
        }) : null
      }
    },
    jF = globalThis.WorkerGlobalScope;
  void 0 !== jF && globalThis instanceof jF && function(FF, jF) {
    let pF = Promise.resolve();
    FF.onmessage = HF => {
      let {
        data: oF
      } = HF;
      pF = pF.then((async () => {
        const {
          id: pF,
          bitmap: HF,
          crop: vF,
          width: WF,
          height: tF
        } = oF;
        try {
          const oF = jF.draw(HF, vF, WF, tF),
            KF = null !== oF && function(FF) {
              for (let jF = 3; jF < FF.length; jF += 4)
                if (0 !== FF[jF]) return !0;
              return !1
            }(oF.pixels) ? await oF.encode() : null;
          FF.postMessage({
            type: "pictured",
            id: pF,
            url: KF
          })
        } catch (KF) {
          FF.postMessage({
            type: "failed",
            message: String(KF)
          })
        } finally {
          HF.close()
        }
      }))
    }, FF.postMessage({
      type: "started"
    })
  }(globalThis, FF)
})();