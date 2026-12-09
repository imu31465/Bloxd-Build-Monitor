(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Qe = __webpack_require__.e,
        je = {},
        le = {};
      __webpack_require__.u = function(Qe) {
        return ee(Qe) + (je.hasOwnProperty(Qe) ? "?" + je[Qe] : "")
      }, __webpack_require__.e = function(Me) {
        return Qe(Me).catch((function(Qe) {
          var ae = le.hasOwnProperty(Me) ? le[Me] : 4;
          if (ae < 1) {
            var Re = ee(Me);
            if (Qe.message = "Loading chunk " + Me + " failed after 4 retries.\n(" + Re + ")", Qe.request = Re, je[Me] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete le[Me]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qe.code) {
              var ne = __webpack_require__.miniCssF(Me);
              Qe.message = Qe.message.replace("Loading chunk", "Loading CSS chunk").replace(Re, ne), Qe.request = ne, "function" === typeof reportError ? reportError(Qe) : console.error(Qe);
              var Ye = [];
              return __webpack_require__.f.j(Me, Ye), Promise.all(Ye)
            }
            throw Qe
          }
          return new Promise((function(ee) {
            var Qe = 4 - ae + 1;
            setTimeout((function() {
              var Qe = "cache-bust=" + Date.now();
              je[Me] = Qe, le[Me] = ae - 1, ee(__webpack_require__.e(Me))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Qe))
          }))
        }))
      }
    }
  })();
  const ee = {
      draw(ee, Qe, je, le) {
        const Me = new OffscreenCanvas(je, le),
          ae = Me.getContext("2d", {
            willReadFrequently: !0
          });
        return ae ? (ae.drawImage(ee, Qe.x, 0, Qe.width, ee.height, 0, 0, je, le), {
          pixels: ae.getImageData(0, 0, je, le).data,
          encode: async () => {
            const ee = await Me.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Qe, je) => {
              const le = new FileReader;
              le.onload = () => {
                Qe(le.result)
              }, le.onerror = () => {
                var ee;
                je(null !== (ee = le.error) && void 0 !== ee ? ee : new Error("the picture did not encode"))
              }, le.readAsDataURL(ee)
            }))
          }
        }) : null
      }
    },
    Qe = globalThis.WorkerGlobalScope;
  void 0 !== Qe && globalThis instanceof Qe && function(ee, Qe) {
    let je = Promise.resolve();
    ee.onmessage = le => {
      let {
        data: Me
      } = le;
      je = je.then((async () => {
        const {
          id: je,
          bitmap: le,
          crop: ae,
          width: Re,
          height: ne
        } = Me;
        try {
          const Me = Qe.draw(le, ae, Re, ne),
            Ye = null !== Me && function(ee) {
              for (let Qe = 3; Qe < ee.length; Qe += 4)
                if (0 !== ee[Qe]) return !0;
              return !1
            }(Me.pixels) ? await Me.encode() : null;
          ee.postMessage({
            type: "pictured",
            id: je,
            url: Ye
          })
        } catch (Ye) {
          ee.postMessage({
            type: "failed",
            message: String(Ye)
          })
        } finally {
          le.close()
        }
      }))
    }, ee.postMessage({
      type: "started"
    })
  }(globalThis, ee)
})();