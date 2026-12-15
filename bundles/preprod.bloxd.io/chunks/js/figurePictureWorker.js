(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var DD = __webpack_require__.u,
        JD = __webpack_require__.e,
        FD = {},
        kD = {};
      __webpack_require__.u = function(JD) {
        return DD(JD) + (FD.hasOwnProperty(JD) ? "?" + FD[JD] : "")
      }, __webpack_require__.e = function(sD) {
        return JD(sD).catch((function(JD) {
          var UD = kD.hasOwnProperty(sD) ? kD[sD] : 4;
          if (UD < 1) {
            var xD = DD(sD);
            if (JD.message = "Loading chunk " + sD + " failed after 4 retries.\n(" + xD + ")", JD.request = xD, FD[sD] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kD[sD]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JD.code) {
              var dD = __webpack_require__.miniCssF(sD);
              JD.message = JD.message.replace("Loading chunk", "Loading CSS chunk").replace(xD, dD), JD.request = dD, "function" === typeof reportError ? reportError(JD) : console.error(JD);
              var uD = [];
              return __webpack_require__.f.j(sD, uD), Promise.all(uD)
            }
            throw JD
          }
          return new Promise((function(DD) {
            var JD = 4 - UD + 1;
            setTimeout((function() {
              var JD = "cache-bust=" + Date.now();
              FD[sD] = JD, kD[sD] = UD - 1, DD(__webpack_require__.e(sD))
            }), function(DD) {
              return 500 * Math.pow(2, DD)
            }(JD))
          }))
        }))
      }
    }
  })();
  const DD = {
      draw(DD, JD, FD, kD) {
        const sD = new OffscreenCanvas(FD, kD),
          UD = sD.getContext("2d", {
            willReadFrequently: !0
          });
        return UD ? (UD.drawImage(DD, JD.x, 0, JD.width, DD.height, 0, 0, FD, kD), {
          pixels: UD.getImageData(0, 0, FD, kD).data,
          encode: async () => {
            const DD = await sD.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((JD, FD) => {
              const kD = new FileReader;
              kD.onload = () => {
                JD(kD.result)
              }, kD.onerror = () => {
                var DD;
                FD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("the picture did not encode"))
              }, kD.readAsDataURL(DD)
            }))
          }
        }) : null
      }
    },
    JD = globalThis.WorkerGlobalScope;
  void 0 !== JD && globalThis instanceof JD && function(DD, JD) {
    let FD = Promise.resolve();
    DD.onmessage = kD => {
      let {
        data: sD
      } = kD;
      FD = FD.then((async () => {
        const {
          id: FD,
          bitmap: kD,
          crop: UD,
          width: xD,
          height: dD
        } = sD;
        try {
          const sD = JD.draw(kD, UD, xD, dD),
            uD = null !== sD && function(DD) {
              for (let JD = 3; JD < DD.length; JD += 4)
                if (0 !== DD[JD]) return !0;
              return !1
            }(sD.pixels) ? await sD.encode() : null;
          DD.postMessage({
            type: "pictured",
            id: FD,
            url: uD
          })
        } catch (uD) {
          DD.postMessage({
            type: "failed",
            message: String(uD)
          })
        } finally {
          kD.close()
        }
      }))
    }, DD.postMessage({
      type: "started"
    })
  }(globalThis, DD)
})();