(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ds = __webpack_require__.e,
        xs = {},
        fs = {};
      __webpack_require__.u = function(ds) {
        return ss(ds) + (xs.hasOwnProperty(ds) ? "?" + xs[ds] : "")
      }, __webpack_require__.e = function(Bs) {
        return ds(Bs).catch((function(ds) {
          var Gs = fs.hasOwnProperty(Bs) ? fs[Bs] : 4;
          if (Gs < 1) {
            var Ys = ss(Bs);
            if (ds.message = "Loading chunk " + Bs + " failed after 4 retries.\n(" + Ys + ")", ds.request = Ys, xs[Bs] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete fs[Bs]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ds.code) {
              var Xs = __webpack_require__.miniCssF(Bs);
              ds.message = ds.message.replace("Loading chunk", "Loading CSS chunk").replace(Ys, Xs), ds.request = Xs, "function" === typeof reportError ? reportError(ds) : console.error(ds);
              var rs = [];
              return __webpack_require__.f.j(Bs, rs), Promise.all(rs)
            }
            throw ds
          }
          return new Promise((function(ss) {
            var ds = 4 - Gs + 1;
            setTimeout((function() {
              var ds = "cache-bust=" + Date.now();
              xs[Bs] = ds, fs[Bs] = Gs - 1, ss(__webpack_require__.e(Bs))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ds))
          }))
        }))
      }
    }
  })();
  const ss = {
      draw(ss, ds, xs, fs) {
        const Bs = new OffscreenCanvas(xs, fs),
          Gs = Bs.getContext("2d", {
            willReadFrequently: !0
          });
        return Gs ? (Gs.drawImage(ss, ds.x, 0, ds.width, ss.height, 0, 0, xs, fs), {
          pixels: Gs.getImageData(0, 0, xs, fs).data,
          encode: async () => {
            const ss = await Bs.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((ds, xs) => {
              const fs = new FileReader;
              fs.onload = () => {
                ds(fs.result)
              }, fs.onerror = () => {
                var ss;
                xs(null !== (ss = fs.error) && void 0 !== ss ? ss : new Error("the picture did not encode"))
              }, fs.readAsDataURL(ss)
            }))
          }
        }) : null
      }
    },
    ds = globalThis.WorkerGlobalScope;
  void 0 !== ds && globalThis instanceof ds && function(ss, ds) {
    let xs = Promise.resolve();
    ss.onmessage = fs => {
      let {
        data: Bs
      } = fs;
      xs = xs.then((async () => {
        const {
          id: xs,
          bitmap: fs,
          crop: Gs,
          width: Ys,
          height: Xs
        } = Bs;
        try {
          const Bs = ds.draw(fs, Gs, Ys, Xs),
            rs = null !== Bs && function(ss) {
              for (let ds = 3; ds < ss.length; ds += 4)
                if (0 !== ss[ds]) return !0;
              return !1
            }(Bs.pixels) ? await Bs.encode() : null;
          ss.postMessage({
            type: "pictured",
            id: xs,
            url: rs
          })
        } catch (rs) {
          ss.postMessage({
            type: "failed",
            message: String(rs)
          })
        } finally {
          fs.close()
        }
      }))
    }, ss.postMessage({
      type: "started"
    })
  }(globalThis, ss)
})();