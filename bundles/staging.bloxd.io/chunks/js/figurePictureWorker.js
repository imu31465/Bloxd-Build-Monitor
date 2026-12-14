(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var pp = __webpack_require__.u,
        op = __webpack_require__.e,
        gp = {},
        Zp = {};
      __webpack_require__.u = function(op) {
        return pp(op) + (gp.hasOwnProperty(op) ? "?" + gp[op] : "")
      }, __webpack_require__.e = function(Tp) {
        return op(Tp).catch((function(op) {
          var zp = Zp.hasOwnProperty(Tp) ? Zp[Tp] : 4;
          if (zp < 1) {
            var Op = pp(Tp);
            if (op.message = "Loading chunk " + Tp + " failed after 4 retries.\n(" + Op + ")", op.request = Op, gp[Tp] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Zp[Tp]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === op.code) {
              var Dp = __webpack_require__.miniCssF(Tp);
              op.message = op.message.replace("Loading chunk", "Loading CSS chunk").replace(Op, Dp), op.request = Dp, "function" === typeof reportError ? reportError(op) : console.error(op);
              var ap = [];
              return __webpack_require__.f.j(Tp, ap), Promise.all(ap)
            }
            throw op
          }
          return new Promise((function(pp) {
            var op = 4 - zp + 1;
            setTimeout((function() {
              var op = "cache-bust=" + Date.now();
              gp[Tp] = op, Zp[Tp] = zp - 1, pp(__webpack_require__.e(Tp))
            }), function(pp) {
              return 500 * Math.pow(2, pp)
            }(op))
          }))
        }))
      }
    }
  })();
  const pp = {
      draw(pp, op, gp, Zp) {
        const Tp = new OffscreenCanvas(gp, Zp),
          zp = Tp.getContext("2d", {
            willReadFrequently: !0
          });
        return zp ? (zp.drawImage(pp, op.x, 0, op.width, pp.height, 0, 0, gp, Zp), {
          pixels: zp.getImageData(0, 0, gp, Zp).data,
          encode: async () => {
            const pp = await Tp.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((op, gp) => {
              const Zp = new FileReader;
              Zp.onload = () => {
                op(Zp.result)
              }, Zp.onerror = () => {
                var pp;
                gp(null !== (pp = Zp.error) && void 0 !== pp ? pp : new Error("the picture did not encode"))
              }, Zp.readAsDataURL(pp)
            }))
          }
        }) : null
      }
    },
    op = globalThis.WorkerGlobalScope;
  void 0 !== op && globalThis instanceof op && function(pp, op) {
    let gp = Promise.resolve();
    pp.onmessage = Zp => {
      let {
        data: Tp
      } = Zp;
      gp = gp.then((async () => {
        const {
          id: gp,
          bitmap: Zp,
          crop: zp,
          width: Op,
          height: Dp
        } = Tp;
        try {
          const Tp = op.draw(Zp, zp, Op, Dp),
            ap = null !== Tp && function(pp) {
              for (let op = 3; op < pp.length; op += 4)
                if (0 !== pp[op]) return !0;
              return !1
            }(Tp.pixels) ? await Tp.encode() : null;
          pp.postMessage({
            type: "pictured",
            id: gp,
            url: ap
          })
        } catch (ap) {
          pp.postMessage({
            type: "failed",
            message: String(ap)
          })
        } finally {
          Zp.close()
        }
      }))
    }, pp.postMessage({
      type: "started"
    })
  }(globalThis, pp)
})();