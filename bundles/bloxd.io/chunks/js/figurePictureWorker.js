(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        pt = __webpack_require__.e,
        ht = {},
        Lt = {};
      __webpack_require__.u = function(pt) {
        return tt(pt) + (ht.hasOwnProperty(pt) ? "?" + ht[pt] : "")
      }, __webpack_require__.e = function(Rt) {
        return pt(Rt).catch((function(pt) {
          var At = Lt.hasOwnProperty(Rt) ? Lt[Rt] : 4;
          if (At < 1) {
            var bt = tt(Rt);
            if (pt.message = "Loading chunk " + Rt + " failed after 4 retries.\n(" + bt + ")", pt.request = bt, ht[Rt] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Lt[Rt]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === pt.code) {
              var Ut = __webpack_require__.miniCssF(Rt);
              pt.message = pt.message.replace("Loading chunk", "Loading CSS chunk").replace(bt, Ut), pt.request = Ut, "function" === typeof reportError ? reportError(pt) : console.error(pt);
              var Gt = [];
              return __webpack_require__.f.j(Rt, Gt), Promise.all(Gt)
            }
            throw pt
          }
          return new Promise((function(tt) {
            var pt = 4 - At + 1;
            setTimeout((function() {
              var pt = "cache-bust=" + Date.now();
              ht[Rt] = pt, Lt[Rt] = At - 1, tt(__webpack_require__.e(Rt))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(pt))
          }))
        }))
      }
    }
  })();
  const tt = {
      draw(tt, pt, ht, Lt) {
        const Rt = new OffscreenCanvas(ht, Lt),
          At = Rt.getContext("2d", {
            willReadFrequently: !0
          });
        return At ? (At.drawImage(tt, pt.x, 0, pt.width, tt.height, 0, 0, ht, Lt), {
          pixels: At.getImageData(0, 0, ht, Lt).data,
          encode: async () => {
            const tt = await Rt.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((pt, ht) => {
              const Lt = new FileReader;
              Lt.onload = () => {
                pt(Lt.result)
              }, Lt.onerror = () => {
                var tt;
                ht(null !== (tt = Lt.error) && void 0 !== tt ? tt : new Error("the picture did not encode"))
              }, Lt.readAsDataURL(tt)
            }))
          }
        }) : null
      }
    },
    pt = globalThis.WorkerGlobalScope;
  void 0 !== pt && globalThis instanceof pt && function(tt, pt) {
    let ht = Promise.resolve();
    tt.onmessage = Lt => {
      let {
        data: Rt
      } = Lt;
      ht = ht.then((async () => {
        const {
          id: ht,
          bitmap: Lt,
          crop: At,
          width: bt,
          height: Ut
        } = Rt;
        try {
          const Rt = pt.draw(Lt, At, bt, Ut),
            Gt = null !== Rt && function(tt) {
              for (let pt = 3; pt < tt.length; pt += 4)
                if (0 !== tt[pt]) return !0;
              return !1
            }(Rt.pixels) ? await Rt.encode() : null;
          tt.postMessage({
            type: "pictured",
            id: ht,
            url: Gt
          })
        } catch (Gt) {
          tt.postMessage({
            type: "failed",
            message: String(Gt)
          })
        } finally {
          Lt.close()
        }
      }))
    }, tt.postMessage({
      type: "started"
    })
  }(globalThis, tt)
})();