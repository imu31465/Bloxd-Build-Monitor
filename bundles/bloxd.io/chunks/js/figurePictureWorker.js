(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Ms = __webpack_require__.e,
        qs = {},
        Ps = {};
      __webpack_require__.u = function(Ms) {
        return ss(Ms) + (qs.hasOwnProperty(Ms) ? "?" + qs[Ms] : "")
      }, __webpack_require__.e = function(as) {
        return Ms(as).catch((function(Ms) {
          var Ys = Ps.hasOwnProperty(as) ? Ps[as] : 4;
          if (Ys < 1) {
            var bs = ss(as);
            if (Ms.message = "Loading chunk " + as + " failed after 4 retries.\n(" + bs + ")", Ms.request = bs, qs[as] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ps[as]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Ms.code) {
              var gs = __webpack_require__.miniCssF(as);
              Ms.message = Ms.message.replace("Loading chunk", "Loading CSS chunk").replace(bs, gs), Ms.request = gs, "function" === typeof reportError ? reportError(Ms) : console.error(Ms);
              var vs = [];
              return __webpack_require__.f.j(as, vs), Promise.all(vs)
            }
            throw Ms
          }
          return new Promise((function(ss) {
            var Ms = 4 - Ys + 1;
            setTimeout((function() {
              var Ms = "cache-bust=" + Date.now();
              qs[as] = Ms, Ps[as] = Ys - 1, ss(__webpack_require__.e(as))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Ms))
          }))
        }))
      }
    }
  })();
  const ss = {
      draw(ss, Ms, qs, Ps) {
        const as = new OffscreenCanvas(qs, Ps),
          Ys = as.getContext("2d", {
            willReadFrequently: !0
          });
        return Ys ? (Ys.drawImage(ss, Ms.x, 0, Ms.width, ss.height, 0, 0, qs, Ps), {
          pixels: Ys.getImageData(0, 0, qs, Ps).data,
          encode: async () => {
            const ss = await as.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Ms, qs) => {
              const Ps = new FileReader;
              Ps.onload = () => {
                Ms(Ps.result)
              }, Ps.onerror = () => {
                var ss;
                qs(null !== (ss = Ps.error) && void 0 !== ss ? ss : new Error("the picture did not encode"))
              }, Ps.readAsDataURL(ss)
            }))
          }
        }) : null
      }
    },
    Ms = globalThis.WorkerGlobalScope;
  void 0 !== Ms && globalThis instanceof Ms && function(ss, Ms) {
    let qs = Promise.resolve();
    ss.onmessage = Ps => {
      let {
        data: as
      } = Ps;
      qs = qs.then((async () => {
        const {
          id: qs,
          bitmap: Ps,
          crop: Ys,
          width: bs,
          height: gs
        } = as;
        try {
          const as = Ms.draw(Ps, Ys, bs, gs),
            vs = null !== as && function(ss) {
              for (let Ms = 3; Ms < ss.length; Ms += 4)
                if (0 !== ss[Ms]) return !0;
              return !1
            }(as.pixels) ? await as.encode() : null;
          ss.postMessage({
            type: "pictured",
            id: qs,
            url: vs
          })
        } catch (vs) {
          ss.postMessage({
            type: "failed",
            message: String(vs)
          })
        } finally {
          Ps.close()
        }
      }))
    }, ss.postMessage({
      type: "started"
    })
  }(globalThis, ss)
})();