(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        JI = __webpack_require__.e,
        iI = {},
        pI = {};
      __webpack_require__.u = function(JI) {
        return II(JI) + (iI.hasOwnProperty(JI) ? "?" + iI[JI] : "")
      }, __webpack_require__.e = function(rI) {
        return JI(rI).catch((function(JI) {
          var mI = pI.hasOwnProperty(rI) ? pI[rI] : 4;
          if (mI < 1) {
            var EI = II(rI);
            if (JI.message = "Loading chunk " + rI + " failed after 4 retries.\n(" + EI + ")", JI.request = EI, iI[rI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pI[rI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JI.code) {
              var gI = __webpack_require__.miniCssF(rI);
              JI.message = JI.message.replace("Loading chunk", "Loading CSS chunk").replace(EI, gI), JI.request = gI, "function" === typeof reportError ? reportError(JI) : console.error(JI);
              var wI = [];
              return __webpack_require__.f.j(rI, wI), Promise.all(wI)
            }
            throw JI
          }
          return new Promise((function(II) {
            var JI = 4 - mI + 1;
            setTimeout((function() {
              var JI = "cache-bust=" + Date.now();
              iI[rI] = JI, pI[rI] = mI - 1, II(__webpack_require__.e(rI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(JI))
          }))
        }))
      }
    }
  })();
  const II = {
      draw(II, JI, iI, pI) {
        const rI = new OffscreenCanvas(iI, pI),
          mI = rI.getContext("2d", {
            willReadFrequently: !0
          });
        return mI ? (mI.drawImage(II, JI.x, 0, JI.width, II.height, 0, 0, iI, pI), {
          pixels: mI.getImageData(0, 0, iI, pI).data,
          encode: async () => {
            const II = await rI.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((JI, iI) => {
              const pI = new FileReader;
              pI.onload = () => {
                JI(pI.result)
              }, pI.onerror = () => {
                var II;
                iI(null !== (II = pI.error) && void 0 !== II ? II : new Error("the picture did not encode"))
              }, pI.readAsDataURL(II)
            }))
          }
        }) : null
      }
    },
    JI = globalThis.WorkerGlobalScope;
  void 0 !== JI && globalThis instanceof JI && function(II, JI) {
    let iI = Promise.resolve();
    II.onmessage = pI => {
      let {
        data: rI
      } = pI;
      iI = iI.then((async () => {
        const {
          id: iI,
          bitmap: pI,
          crop: mI,
          width: EI,
          height: gI
        } = rI;
        try {
          const rI = JI.draw(pI, mI, EI, gI),
            wI = null !== rI && function(II) {
              for (let JI = 3; JI < II.length; JI += 4)
                if (0 !== II[JI]) return !0;
              return !1
            }(rI.pixels) ? await rI.encode() : null;
          II.postMessage({
            type: "pictured",
            id: iI,
            url: wI
          })
        } catch (wI) {
          II.postMessage({
            type: "failed",
            message: String(wI)
          })
        } finally {
          pI.close()
        }
      }))
    }, II.postMessage({
      type: "started"
    })
  }(globalThis, II)
})();