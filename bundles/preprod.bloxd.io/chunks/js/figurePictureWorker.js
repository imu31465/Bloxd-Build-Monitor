(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var bb = __webpack_require__.u,
        Lb = __webpack_require__.e,
        Qb = {},
        Yb = {};
      __webpack_require__.u = function(Lb) {
        return bb(Lb) + (Qb.hasOwnProperty(Lb) ? "?" + Qb[Lb] : "")
      }, __webpack_require__.e = function(Vb) {
        return Lb(Vb).catch((function(Lb) {
          var Hb = Yb.hasOwnProperty(Vb) ? Yb[Vb] : 4;
          if (Hb < 1) {
            var Sb = bb(Vb);
            if (Lb.message = "Loading chunk " + Vb + " failed after 4 retries.\n(" + Sb + ")", Lb.request = Sb, Qb[Vb] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Yb[Vb]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Lb.code) {
              var rb = __webpack_require__.miniCssF(Vb);
              Lb.message = Lb.message.replace("Loading chunk", "Loading CSS chunk").replace(Sb, rb), Lb.request = rb, "function" === typeof reportError ? reportError(Lb) : console.error(Lb);
              var fb = [];
              return __webpack_require__.f.j(Vb, fb), Promise.all(fb)
            }
            throw Lb
          }
          return new Promise((function(bb) {
            var Lb = 4 - Hb + 1;
            setTimeout((function() {
              var Lb = "cache-bust=" + Date.now();
              Qb[Vb] = Lb, Yb[Vb] = Hb - 1, bb(__webpack_require__.e(Vb))
            }), function(bb) {
              return 500 * Math.pow(2, bb)
            }(Lb))
          }))
        }))
      }
    }
  })();
  const bb = {
      draw(bb, Lb, Qb, Yb) {
        const Vb = new OffscreenCanvas(Qb, Yb),
          Hb = Vb.getContext("2d", {
            willReadFrequently: !0
          });
        return Hb ? (Hb.drawImage(bb, Lb.x, 0, Lb.width, bb.height, 0, 0, Qb, Yb), {
          pixels: Hb.getImageData(0, 0, Qb, Yb).data,
          encode: async () => {
            const bb = await Vb.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Lb, Qb) => {
              const Yb = new FileReader;
              Yb.onload = () => {
                Lb(Yb.result)
              }, Yb.onerror = () => {
                var bb;
                Qb(null !== (bb = Yb.error) && void 0 !== bb ? bb : new Error("the picture did not encode"))
              }, Yb.readAsDataURL(bb)
            }))
          }
        }) : null
      }
    },
    Lb = globalThis.WorkerGlobalScope;
  void 0 !== Lb && globalThis instanceof Lb && function(bb, Lb) {
    let Qb = Promise.resolve();
    bb.onmessage = Yb => {
      let {
        data: Vb
      } = Yb;
      Qb = Qb.then((async () => {
        const {
          id: Qb,
          bitmap: Yb,
          crop: Hb,
          width: Sb,
          height: rb
        } = Vb;
        try {
          const Vb = Lb.draw(Yb, Hb, Sb, rb),
            fb = null !== Vb && function(bb) {
              for (let Lb = 3; Lb < bb.length; Lb += 4)
                if (0 !== bb[Lb]) return !0;
              return !1
            }(Vb.pixels) ? await Vb.encode() : null;
          bb.postMessage({
            type: "pictured",
            id: Qb,
            url: fb
          })
        } catch (fb) {
          bb.postMessage({
            type: "failed",
            message: String(fb)
          })
        } finally {
          Yb.close()
        }
      }))
    }, bb.postMessage({
      type: "started"
    })
  }(globalThis, bb)
})();