(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ww = __webpack_require__.u,
        Pw = __webpack_require__.e,
        Uw = {},
        Fw = {};
      __webpack_require__.u = function(Pw) {
        return ww(Pw) + (Uw.hasOwnProperty(Pw) ? "?" + Uw[Pw] : "")
      }, __webpack_require__.e = function(Dw) {
        return Pw(Dw).catch((function(Pw) {
          var uw = Fw.hasOwnProperty(Dw) ? Fw[Dw] : 4;
          if (uw < 1) {
            var jw = ww(Dw);
            if (Pw.message = "Loading chunk " + Dw + " failed after 4 retries.\n(" + jw + ")", Pw.request = jw, Uw[Dw] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Fw[Dw]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Pw.code) {
              var pw = __webpack_require__.miniCssF(Dw);
              Pw.message = Pw.message.replace("Loading chunk", "Loading CSS chunk").replace(jw, pw), Pw.request = pw, "function" === typeof reportError ? reportError(Pw) : console.error(Pw);
              var ow = [];
              return __webpack_require__.f.j(Dw, ow), Promise.all(ow)
            }
            throw Pw
          }
          return new Promise((function(ww) {
            var Pw = 4 - uw + 1;
            setTimeout((function() {
              var Pw = "cache-bust=" + Date.now();
              Uw[Dw] = Pw, Fw[Dw] = uw - 1, ww(__webpack_require__.e(Dw))
            }), function(ww) {
              return 500 * Math.pow(2, ww)
            }(Pw))
          }))
        }))
      }
    }
  })();
  const ww = {
      draw(ww, Pw, Uw, Fw) {
        const Dw = new OffscreenCanvas(Uw, Fw),
          uw = Dw.getContext("2d", {
            willReadFrequently: !0
          });
        return uw ? (uw.drawImage(ww, Pw.x, 0, Pw.width, ww.height, 0, 0, Uw, Fw), {
          pixels: uw.getImageData(0, 0, Uw, Fw).data,
          encode: async () => {
            const ww = await Dw.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Pw, Uw) => {
              const Fw = new FileReader;
              Fw.onload = () => {
                Pw(Fw.result)
              }, Fw.onerror = () => {
                var ww;
                Uw(null !== (ww = Fw.error) && void 0 !== ww ? ww : new Error("the picture did not encode"))
              }, Fw.readAsDataURL(ww)
            }))
          }
        }) : null
      }
    },
    Pw = globalThis.WorkerGlobalScope;
  void 0 !== Pw && globalThis instanceof Pw && function(ww, Pw) {
    let Uw = Promise.resolve();
    ww.onmessage = Fw => {
      let {
        data: Dw
      } = Fw;
      Uw = Uw.then((async () => {
        const {
          id: Uw,
          bitmap: Fw,
          crop: uw,
          width: jw,
          height: pw
        } = Dw;
        try {
          const Dw = Pw.draw(Fw, uw, jw, pw),
            ow = null !== Dw && function(ww) {
              for (let Pw = 3; Pw < ww.length; Pw += 4)
                if (0 !== ww[Pw]) return !0;
              return !1
            }(Dw.pixels) ? await Dw.encode() : null;
          ww.postMessage({
            type: "pictured",
            id: Uw,
            url: ow
          })
        } catch (ow) {
          ww.postMessage({
            type: "failed",
            message: String(ow)
          })
        } finally {
          Fw.close()
        }
      }))
    }, ww.postMessage({
      type: "started"
    })
  }(globalThis, ww)
})();