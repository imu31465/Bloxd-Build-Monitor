(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        DO = __webpack_require__.e,
        MO = {},
        TO = {};
      __webpack_require__.u = function(DO) {
        return OO(DO) + (MO.hasOwnProperty(DO) ? "?" + MO[DO] : "")
      }, __webpack_require__.e = function(SO) {
        return DO(SO).catch((function(DO) {
          var HO = TO.hasOwnProperty(SO) ? TO[SO] : 4;
          if (HO < 1) {
            var IO = OO(SO);
            if (DO.message = "Loading chunk " + SO + " failed after 4 retries.\n(" + IO + ")", DO.request = IO, MO[SO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete TO[SO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DO.code) {
              var uO = __webpack_require__.miniCssF(SO);
              DO.message = DO.message.replace("Loading chunk", "Loading CSS chunk").replace(IO, uO), DO.request = uO, "function" === typeof reportError ? reportError(DO) : console.error(DO);
              var kO = [];
              return __webpack_require__.f.j(SO, kO), Promise.all(kO)
            }
            throw DO
          }
          return new Promise((function(OO) {
            var DO = 4 - HO + 1;
            setTimeout((function() {
              var DO = "cache-bust=" + Date.now();
              MO[SO] = DO, TO[SO] = HO - 1, OO(__webpack_require__.e(SO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(DO))
          }))
        }))
      }
    }
  })();
  const OO = {
      draw(OO, DO, MO, TO) {
        const SO = new OffscreenCanvas(MO, TO),
          HO = SO.getContext("2d", {
            willReadFrequently: !0
          });
        return HO ? (HO.drawImage(OO, DO.x, 0, DO.width, OO.height, 0, 0, MO, TO), {
          pixels: HO.getImageData(0, 0, MO, TO).data,
          encode: async () => {
            const OO = await SO.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((DO, MO) => {
              const TO = new FileReader;
              TO.onload = () => {
                DO(TO.result)
              }, TO.onerror = () => {
                var OO;
                MO(null !== (OO = TO.error) && void 0 !== OO ? OO : new Error("the picture did not encode"))
              }, TO.readAsDataURL(OO)
            }))
          }
        }) : null
      }
    },
    DO = globalThis.WorkerGlobalScope;
  void 0 !== DO && globalThis instanceof DO && function(OO, DO) {
    let MO = Promise.resolve();
    OO.onmessage = TO => {
      let {
        data: SO
      } = TO;
      MO = MO.then((async () => {
        const {
          id: MO,
          bitmap: TO,
          crop: HO,
          width: IO,
          height: uO
        } = SO;
        try {
          const SO = DO.draw(TO, HO, IO, uO),
            kO = null !== SO && function(OO) {
              for (let DO = 3; DO < OO.length; DO += 4)
                if (0 !== OO[DO]) return !0;
              return !1
            }(SO.pixels) ? await SO.encode() : null;
          OO.postMessage({
            type: "pictured",
            id: MO,
            url: kO
          })
        } catch (kO) {
          OO.postMessage({
            type: "failed",
            message: String(kO)
          })
        } finally {
          TO.close()
        }
      }))
    }, OO.postMessage({
      type: "started"
    })
  }(globalThis, OO)
})();