(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ff = __webpack_require__.u,
        tf = __webpack_require__.e,
        If = {},
        bf = {};
      __webpack_require__.u = function(tf) {
        return ff(tf) + (If.hasOwnProperty(tf) ? "?" + If[tf] : "")
      }, __webpack_require__.e = function(ef) {
        return tf(ef).catch((function(tf) {
          var Lf = bf.hasOwnProperty(ef) ? bf[ef] : 4;
          if (Lf < 1) {
            var nf = ff(ef);
            if (tf.message = "Loading chunk " + ef + " failed after 4 retries.\n(" + nf + ")", tf.request = nf, If[ef] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete bf[ef]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === tf.code) {
              var Ef = __webpack_require__.miniCssF(ef);
              tf.message = tf.message.replace("Loading chunk", "Loading CSS chunk").replace(nf, Ef), tf.request = Ef, "function" === typeof reportError ? reportError(tf) : console.error(tf);
              var af = [];
              return __webpack_require__.f.j(ef, af), Promise.all(af)
            }
            throw tf
          }
          return new Promise((function(ff) {
            var tf = 4 - Lf + 1;
            setTimeout((function() {
              var tf = "cache-bust=" + Date.now();
              If[ef] = tf, bf[ef] = Lf - 1, ff(__webpack_require__.e(ef))
            }), function(ff) {
              return 500 * Math.pow(2, ff)
            }(tf))
          }))
        }))
      }
    }
  })();
  const ff = {
      draw(ff, tf, If, bf) {
        const ef = new OffscreenCanvas(If, bf),
          Lf = ef.getContext("2d", {
            willReadFrequently: !0
          });
        return Lf ? (Lf.drawImage(ff, tf.x, 0, tf.width, ff.height, 0, 0, If, bf), {
          pixels: Lf.getImageData(0, 0, If, bf).data,
          encode: async () => {
            const ff = await ef.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((tf, If) => {
              const bf = new FileReader;
              bf.onload = () => {
                tf(bf.result)
              }, bf.onerror = () => {
                var ff;
                If(null !== (ff = bf.error) && void 0 !== ff ? ff : new Error("the picture did not encode"))
              }, bf.readAsDataURL(ff)
            }))
          }
        }) : null
      }
    },
    tf = globalThis.WorkerGlobalScope;
  void 0 !== tf && globalThis instanceof tf && function(ff, tf) {
    let If = Promise.resolve();
    ff.onmessage = bf => {
      let {
        data: ef
      } = bf;
      If = If.then((async () => {
        const {
          id: If,
          bitmap: bf,
          crop: Lf,
          width: nf,
          height: Ef
        } = ef;
        try {
          const ef = tf.draw(bf, Lf, nf, Ef),
            af = null !== ef && function(ff) {
              for (let tf = 3; tf < ff.length; tf += 4)
                if (0 !== ff[tf]) return !0;
              return !1
            }(ef.pixels) ? await ef.encode() : null;
          ff.postMessage({
            type: "pictured",
            id: If,
            url: af
          })
        } catch (af) {
          ff.postMessage({
            type: "failed",
            message: String(af)
          })
        } finally {
          bf.close()
        }
      }))
    }, ff.postMessage({
      type: "started"
    })
  }(globalThis, ff)
})();