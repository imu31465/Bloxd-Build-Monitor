(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Pe = __webpack_require__.e,
        Ne = {},
        Me = {};
      __webpack_require__.u = function(Pe) {
        return ee(Pe) + (Ne.hasOwnProperty(Pe) ? "?" + Ne[Pe] : "")
      }, __webpack_require__.e = function(qe) {
        return Pe(qe).catch((function(Pe) {
          var ye = Me.hasOwnProperty(qe) ? Me[qe] : 4;
          if (ye < 1) {
            var Ye = ee(qe);
            if (Pe.message = "Loading chunk " + qe + " failed after 4 retries.\n(" + Ye + ")", Pe.request = Ye, Ne[qe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Me[qe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Pe.code) {
              var te = __webpack_require__.miniCssF(qe);
              Pe.message = Pe.message.replace("Loading chunk", "Loading CSS chunk").replace(Ye, te), Pe.request = te, "function" === typeof reportError ? reportError(Pe) : console.error(Pe);
              var le = [];
              return __webpack_require__.f.j(qe, le), Promise.all(le)
            }
            throw Pe
          }
          return new Promise((function(ee) {
            var Pe = 4 - ye + 1;
            setTimeout((function() {
              var Pe = "cache-bust=" + Date.now();
              Ne[qe] = Pe, Me[qe] = ye - 1, ee(__webpack_require__.e(qe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Pe))
          }))
        }))
      }
    }
  })();
  const ee = {
      draw(ee, Pe, Ne, Me) {
        const qe = new OffscreenCanvas(Ne, Me),
          ye = qe.getContext("2d", {
            willReadFrequently: !0
          });
        return ye ? (ye.drawImage(ee, Pe.x, 0, Pe.width, ee.height, 0, 0, Ne, Me), {
          pixels: ye.getImageData(0, 0, Ne, Me).data,
          encode: async () => {
            const ee = await qe.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Pe, Ne) => {
              const Me = new FileReader;
              Me.onload = () => {
                Pe(Me.result)
              }, Me.onerror = () => {
                var ee;
                Ne(null !== (ee = Me.error) && void 0 !== ee ? ee : new Error("the picture did not encode"))
              }, Me.readAsDataURL(ee)
            }))
          }
        }) : null
      }
    },
    Pe = globalThis.WorkerGlobalScope;
  void 0 !== Pe && globalThis instanceof Pe && function(ee, Pe) {
    let Ne = Promise.resolve();
    ee.onmessage = Me => {
      let {
        data: qe
      } = Me;
      Ne = Ne.then((async () => {
        const {
          id: Ne,
          bitmap: Me,
          crop: ye,
          width: Ye,
          height: te
        } = qe;
        try {
          const qe = Pe.draw(Me, ye, Ye, te),
            le = null !== qe && function(ee) {
              for (let Pe = 3; Pe < ee.length; Pe += 4)
                if (0 !== ee[Pe]) return !0;
              return !1
            }(qe.pixels) ? await qe.encode() : null;
          ee.postMessage({
            type: "pictured",
            id: Ne,
            url: le
          })
        } catch (le) {
          ee.postMessage({
            type: "failed",
            message: String(le)
          })
        } finally {
          Me.close()
        }
      }))
    }, ee.postMessage({
      type: "started"
    })
  }(globalThis, ee)
})();