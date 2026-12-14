(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var YY = __webpack_require__.u,
        QY = __webpack_require__.e,
        bY = {},
        lY = {};
      __webpack_require__.u = function(QY) {
        return YY(QY) + (bY.hasOwnProperty(QY) ? "?" + bY[QY] : "")
      }, __webpack_require__.e = function(HY) {
        return QY(HY).catch((function(QY) {
          var vY = lY.hasOwnProperty(HY) ? lY[HY] : 4;
          if (vY < 1) {
            var qY = YY(HY);
            if (QY.message = "Loading chunk " + HY + " failed after 4 retries.\n(" + qY + ")", QY.request = qY, bY[HY] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete lY[HY]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === QY.code) {
              var BY = __webpack_require__.miniCssF(HY);
              QY.message = QY.message.replace("Loading chunk", "Loading CSS chunk").replace(qY, BY), QY.request = BY, "function" === typeof reportError ? reportError(QY) : console.error(QY);
              var VY = [];
              return __webpack_require__.f.j(HY, VY), Promise.all(VY)
            }
            throw QY
          }
          return new Promise((function(YY) {
            var QY = 4 - vY + 1;
            setTimeout((function() {
              var QY = "cache-bust=" + Date.now();
              bY[HY] = QY, lY[HY] = vY - 1, YY(__webpack_require__.e(HY))
            }), function(YY) {
              return 500 * Math.pow(2, YY)
            }(QY))
          }))
        }))
      }
    }
  })();
  const YY = {
      draw(YY, QY, bY, lY) {
        const HY = new OffscreenCanvas(bY, lY),
          vY = HY.getContext("2d", {
            willReadFrequently: !0
          });
        return vY ? (vY.drawImage(YY, QY.x, 0, QY.width, YY.height, 0, 0, bY, lY), {
          pixels: vY.getImageData(0, 0, bY, lY).data,
          encode: async () => {
            const YY = await HY.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((QY, bY) => {
              const lY = new FileReader;
              lY.onload = () => {
                QY(lY.result)
              }, lY.onerror = () => {
                var YY;
                bY(null !== (YY = lY.error) && void 0 !== YY ? YY : new Error("the picture did not encode"))
              }, lY.readAsDataURL(YY)
            }))
          }
        }) : null
      }
    },
    QY = globalThis.WorkerGlobalScope;
  void 0 !== QY && globalThis instanceof QY && function(YY, QY) {
    let bY = Promise.resolve();
    YY.onmessage = lY => {
      let {
        data: HY
      } = lY;
      bY = bY.then((async () => {
        const {
          id: bY,
          bitmap: lY,
          crop: vY,
          width: qY,
          height: BY
        } = HY;
        try {
          const HY = QY.draw(lY, vY, qY, BY),
            VY = null !== HY && function(YY) {
              for (let QY = 3; QY < YY.length; QY += 4)
                if (0 !== YY[QY]) return !0;
              return !1
            }(HY.pixels) ? await HY.encode() : null;
          YY.postMessage({
            type: "pictured",
            id: bY,
            url: VY
          })
        } catch (VY) {
          YY.postMessage({
            type: "failed",
            message: String(VY)
          })
        } finally {
          lY.close()
        }
      }))
    }, YY.postMessage({
      type: "started"
    })
  }(globalThis, YY)
})();