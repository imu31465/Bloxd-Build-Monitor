(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        RI = __webpack_require__.e,
        sI = {},
        WI = {};
      __webpack_require__.u = function(RI) {
        return II(RI) + (sI.hasOwnProperty(RI) ? "?" + sI[RI] : "")
      }, __webpack_require__.e = function(QI) {
        return RI(QI).catch((function(RI) {
          var TI = WI.hasOwnProperty(QI) ? WI[QI] : 4;
          if (TI < 1) {
            var eI = II(QI);
            if (RI.message = "Loading chunk " + QI + " failed after 4 retries.\n(" + eI + ")", RI.request = eI, sI[QI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete WI[QI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === RI.code) {
              var gI = __webpack_require__.miniCssF(QI);
              RI.message = RI.message.replace("Loading chunk", "Loading CSS chunk").replace(eI, gI), RI.request = gI, "function" === typeof reportError ? reportError(RI) : console.error(RI);
              var MI = [];
              return __webpack_require__.f.j(QI, MI), Promise.all(MI)
            }
            throw RI
          }
          return new Promise((function(II) {
            var RI = 4 - TI + 1;
            setTimeout((function() {
              var RI = "cache-bust=" + Date.now();
              sI[QI] = RI, WI[QI] = TI - 1, II(__webpack_require__.e(QI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(RI))
          }))
        }))
      }
    }
  })();
  const II = {
      draw(II, RI, sI, WI) {
        const QI = new OffscreenCanvas(sI, WI),
          TI = QI.getContext("2d", {
            willReadFrequently: !0
          });
        return TI ? (TI.drawImage(II, RI.x, 0, RI.width, II.height, 0, 0, sI, WI), {
          pixels: TI.getImageData(0, 0, sI, WI).data,
          encode: async () => {
            const II = await QI.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((RI, sI) => {
              const WI = new FileReader;
              WI.onload = () => {
                RI(WI.result)
              }, WI.onerror = () => {
                var II;
                sI(null !== (II = WI.error) && void 0 !== II ? II : new Error("the picture did not encode"))
              }, WI.readAsDataURL(II)
            }))
          }
        }) : null
      }
    },
    RI = globalThis.WorkerGlobalScope;
  void 0 !== RI && globalThis instanceof RI && function(II, RI) {
    let sI = Promise.resolve();
    II.onmessage = WI => {
      let {
        data: QI
      } = WI;
      sI = sI.then((async () => {
        const {
          id: sI,
          bitmap: WI,
          crop: TI,
          width: eI,
          height: gI
        } = QI;
        try {
          const QI = RI.draw(WI, TI, eI, gI),
            MI = null !== QI && function(II) {
              for (let RI = 3; RI < II.length; RI += 4)
                if (0 !== II[RI]) return !0;
              return !1
            }(QI.pixels) ? await QI.encode() : null;
          II.postMessage({
            type: "pictured",
            id: sI,
            url: MI
          })
        } catch (MI) {
          II.postMessage({
            type: "failed",
            message: String(MI)
          })
        } finally {
          WI.close()
        }
      }))
    }, II.postMessage({
      type: "started"
    })
  }(globalThis, II)
})();