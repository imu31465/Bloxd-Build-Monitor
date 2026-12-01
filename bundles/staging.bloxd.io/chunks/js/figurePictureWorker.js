(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var rr = __webpack_require__.u,
        Lr = __webpack_require__.e,
        tr = {},
        pr = {};
      __webpack_require__.u = function(Lr) {
        return rr(Lr) + (tr.hasOwnProperty(Lr) ? "?" + tr[Lr] : "")
      }, __webpack_require__.e = function(sr) {
        return Lr(sr).catch((function(Lr) {
          var Kr = pr.hasOwnProperty(sr) ? pr[sr] : 4;
          if (Kr < 1) {
            var Cr = rr(sr);
            if (Lr.message = "Loading chunk " + sr + " failed after 4 retries.\n(" + Cr + ")", Lr.request = Cr, tr[sr] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pr[sr]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Lr.code) {
              var br = __webpack_require__.miniCssF(sr);
              Lr.message = Lr.message.replace("Loading chunk", "Loading CSS chunk").replace(Cr, br), Lr.request = br
            }
            throw Lr
          }
          return new Promise((function(rr) {
            var Lr = 4 - Kr + 1;
            setTimeout((function() {
              var Lr = "cache-bust=" + Date.now();
              tr[sr] = Lr, pr[sr] = Kr - 1, rr(__webpack_require__.e(sr))
            }), function(rr) {
              return 500 * Math.pow(2, rr)
            }(Lr))
          }))
        }))
      }
    }
  })();
  const rr = {
      draw(rr, Lr, tr, pr) {
        const sr = new OffscreenCanvas(tr, pr),
          Kr = sr.getContext("2d", {
            willReadFrequently: !0
          });
        return Kr ? (Kr.drawImage(rr, Lr.x, 0, Lr.width, rr.height, 0, 0, tr, pr), {
          pixels: Kr.getImageData(0, 0, tr, pr).data,
          encode: async () => {
            const rr = await sr.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Lr, tr) => {
              const pr = new FileReader;
              pr.onload = () => {
                Lr(pr.result)
              }, pr.onerror = () => {
                var rr;
                tr(null !== (rr = pr.error) && void 0 !== rr ? rr : new Error("the picture did not encode"))
              }, pr.readAsDataURL(rr)
            }))
          }
        }) : null
      }
    },
    Lr = globalThis.WorkerGlobalScope;
  void 0 !== Lr && globalThis instanceof Lr && function(rr, Lr) {
    let tr = Promise.resolve();
    rr.onmessage = pr => {
      let {
        data: sr
      } = pr;
      tr = tr.then((async () => {
        const {
          id: tr,
          bitmap: pr,
          crop: Kr,
          width: Cr,
          height: br
        } = sr;
        try {
          const sr = Lr.draw(pr, Kr, Cr, br),
            kr = null !== sr && function(rr) {
              for (let Lr = 3; Lr < rr.length; Lr += 4)
                if (0 !== rr[Lr]) return !0;
              return !1
            }(sr.pixels) ? await sr.encode() : null;
          rr.postMessage({
            type: "pictured",
            id: tr,
            url: kr
          })
        } catch (kr) {
          rr.postMessage({
            type: "failed",
            message: String(kr)
          })
        } finally {
          pr.close()
        }
      }))
    }, rr.postMessage({
      type: "started"
    })
  }(globalThis, rr)
})();