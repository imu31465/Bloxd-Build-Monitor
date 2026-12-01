(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Me = __webpack_require__.e,
        Pe = {},
        Be = {};
      __webpack_require__.u = function(Me) {
        return ee(Me) + (Pe.hasOwnProperty(Me) ? "?" + Pe[Me] : "")
      }, __webpack_require__.e = function(fe) {
        return Me(fe).catch((function(Me) {
          var Ee = Be.hasOwnProperty(fe) ? Be[fe] : 4;
          if (Ee < 1) {
            var Ne = ee(fe);
            if (Me.message = "Loading chunk " + fe + " failed after 4 retries.\n(" + Ne + ")", Me.request = Ne, Pe[fe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Be[fe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Me.code) {
              var Qe = __webpack_require__.miniCssF(fe);
              Me.message = Me.message.replace("Loading chunk", "Loading CSS chunk").replace(Ne, Qe), Me.request = Qe
            }
            throw Me
          }
          return new Promise((function(ee) {
            var Me = 4 - Ee + 1;
            setTimeout((function() {
              var Me = "cache-bust=" + Date.now();
              Pe[fe] = Me, Be[fe] = Ee - 1, ee(__webpack_require__.e(fe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Me))
          }))
        }))
      }
    }
  })();
  const ee = {
      draw(ee, Me, Pe, Be) {
        const fe = new OffscreenCanvas(Pe, Be),
          Ee = fe.getContext("2d", {
            willReadFrequently: !0
          });
        return Ee ? (Ee.drawImage(ee, Me.x, 0, Me.width, ee.height, 0, 0, Pe, Be), {
          pixels: Ee.getImageData(0, 0, Pe, Be).data,
          encode: async () => {
            const ee = await fe.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Me, Pe) => {
              const Be = new FileReader;
              Be.onload = () => {
                Me(Be.result)
              }, Be.onerror = () => {
                var ee;
                Pe(null !== (ee = Be.error) && void 0 !== ee ? ee : new Error("the picture did not encode"))
              }, Be.readAsDataURL(ee)
            }))
          }
        }) : null
      }
    },
    Me = globalThis.WorkerGlobalScope;
  void 0 !== Me && globalThis instanceof Me && function(ee, Me) {
    let Pe = Promise.resolve();
    ee.onmessage = Be => {
      let {
        data: fe
      } = Be;
      Pe = Pe.then((async () => {
        const {
          id: Pe,
          bitmap: Be,
          crop: Ee,
          width: Ne,
          height: Qe
        } = fe;
        try {
          const fe = Me.draw(Be, Ee, Ne, Qe),
            Fe = null !== fe && function(ee) {
              for (let Me = 3; Me < ee.length; Me += 4)
                if (0 !== ee[Me]) return !0;
              return !1
            }(fe.pixels) ? await fe.encode() : null;
          ee.postMessage({
            type: "pictured",
            id: Pe,
            url: Fe
          })
        } catch (Fe) {
          ee.postMessage({
            type: "failed",
            message: String(Fe)
          })
        } finally {
          Be.close()
        }
      }))
    }, ee.postMessage({
      type: "started"
    })
  }(globalThis, ee)
})();