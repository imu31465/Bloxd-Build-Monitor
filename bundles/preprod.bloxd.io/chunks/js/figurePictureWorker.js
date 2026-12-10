(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var rr = __webpack_require__.u,
        Wr = __webpack_require__.e,
        or = {},
        mr = {};
      __webpack_require__.u = function(Wr) {
        return rr(Wr) + (or.hasOwnProperty(Wr) ? "?" + or[Wr] : "")
      }, __webpack_require__.e = function(xr) {
        return Wr(xr).catch((function(Wr) {
          var Vr = mr.hasOwnProperty(xr) ? mr[xr] : 4;
          if (Vr < 1) {
            var Zr = rr(xr);
            if (Wr.message = "Loading chunk " + xr + " failed after 4 retries.\n(" + Zr + ")", Wr.request = Zr, or[xr] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete mr[xr]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Wr.code) {
              var dr = __webpack_require__.miniCssF(xr);
              Wr.message = Wr.message.replace("Loading chunk", "Loading CSS chunk").replace(Zr, dr), Wr.request = dr, "function" === typeof reportError ? reportError(Wr) : console.error(Wr);
              var Rr = [];
              return __webpack_require__.f.j(xr, Rr), Promise.all(Rr)
            }
            throw Wr
          }
          return new Promise((function(rr) {
            var Wr = 4 - Vr + 1;
            setTimeout((function() {
              var Wr = "cache-bust=" + Date.now();
              or[xr] = Wr, mr[xr] = Vr - 1, rr(__webpack_require__.e(xr))
            }), function(rr) {
              return 500 * Math.pow(2, rr)
            }(Wr))
          }))
        }))
      }
    }
  })();
  const rr = {
      draw(rr, Wr, or, mr) {
        const xr = new OffscreenCanvas(or, mr),
          Vr = xr.getContext("2d", {
            willReadFrequently: !0
          });
        return Vr ? (Vr.drawImage(rr, Wr.x, 0, Wr.width, rr.height, 0, 0, or, mr), {
          pixels: Vr.getImageData(0, 0, or, mr).data,
          encode: async () => {
            const rr = await xr.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Wr, or) => {
              const mr = new FileReader;
              mr.onload = () => {
                Wr(mr.result)
              }, mr.onerror = () => {
                var rr;
                or(null !== (rr = mr.error) && void 0 !== rr ? rr : new Error("the picture did not encode"))
              }, mr.readAsDataURL(rr)
            }))
          }
        }) : null
      }
    },
    Wr = globalThis.WorkerGlobalScope;
  void 0 !== Wr && globalThis instanceof Wr && function(rr, Wr) {
    let or = Promise.resolve();
    rr.onmessage = mr => {
      let {
        data: xr
      } = mr;
      or = or.then((async () => {
        const {
          id: or,
          bitmap: mr,
          crop: Vr,
          width: Zr,
          height: dr
        } = xr;
        try {
          const xr = Wr.draw(mr, Vr, Zr, dr),
            Rr = null !== xr && function(rr) {
              for (let Wr = 3; Wr < rr.length; Wr += 4)
                if (0 !== rr[Wr]) return !0;
              return !1
            }(xr.pixels) ? await xr.encode() : null;
          rr.postMessage({
            type: "pictured",
            id: or,
            url: Rr
          })
        } catch (Rr) {
          rr.postMessage({
            type: "failed",
            message: String(Rr)
          })
        } finally {
          mr.close()
        }
      }))
    }, rr.postMessage({
      type: "started"
    })
  }(globalThis, rr)
})();