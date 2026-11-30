(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Qs = __webpack_require__.e,
        fs = {},
        Ts = {};
      __webpack_require__.u = function(Qs) {
        return ss(Qs) + (fs.hasOwnProperty(Qs) ? "?" + fs[Qs] : "")
      }, __webpack_require__.e = function(ws) {
        return Qs(ws).catch((function(Qs) {
          var Ds = Ts.hasOwnProperty(ws) ? Ts[ws] : 4;
          if (Ds < 1) {
            var Ks = ss(ws);
            if (Qs.message = "Loading chunk " + ws + " failed after 4 retries.\n(" + Ks + ")", Qs.request = Ks, fs[ws] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ts[ws]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qs.code) {
              var ls = __webpack_require__.miniCssF(ws);
              Qs.message = Qs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ks, ls), Qs.request = ls
            }
            throw Qs
          }
          return new Promise((function(ss) {
            var Qs = 4 - Ds + 1;
            setTimeout((function() {
              var Qs = "cache-bust=" + Date.now();
              fs[ws] = Qs, Ts[ws] = Ds - 1, ss(__webpack_require__.e(ws))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Qs))
          }))
        }))
      }
    }
  })();
  const ss = {
      draw(ss, Qs, fs, Ts) {
        const ws = new OffscreenCanvas(fs, Ts),
          Ds = ws.getContext("2d", {
            willReadFrequently: !0
          });
        return Ds ? (Ds.drawImage(ss, Qs.x, 0, Qs.width, ss.height, 0, 0, fs, Ts), {
          pixels: Ds.getImageData(0, 0, fs, Ts).data,
          encode: async () => {
            const ss = await ws.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Qs, fs) => {
              const Ts = new FileReader;
              Ts.onload = () => {
                Qs(Ts.result)
              }, Ts.onerror = () => {
                var ss;
                fs(null !== (ss = Ts.error) && void 0 !== ss ? ss : new Error("the picture did not encode"))
              }, Ts.readAsDataURL(ss)
            }))
          }
        }) : null
      }
    },
    Qs = globalThis.WorkerGlobalScope;
  void 0 !== Qs && globalThis instanceof Qs && function(ss, Qs) {
    let fs = Promise.resolve();
    ss.onmessage = Ts => {
      let {
        data: ws
      } = Ts;
      fs = fs.then((async () => {
        const {
          id: fs,
          bitmap: Ts,
          crop: Ds,
          width: Ks,
          height: ls
        } = ws;
        try {
          const ws = Qs.draw(Ts, Ds, Ks, ls),
            Fs = null !== ws && function(ss) {
              for (let Qs = 3; Qs < ss.length; Qs += 4)
                if (0 !== ss[Qs]) return !0;
              return !1
            }(ws.pixels) ? await ws.encode() : null;
          ss.postMessage({
            type: "pictured",
            id: fs,
            url: Fs
          })
        } catch (Fs) {
          ss.postMessage({
            type: "failed",
            message: String(Fs)
          })
        } finally {
          Ts.close()
        }
      }))
    }, ss.postMessage({
      type: "started"
    })
  }(globalThis, ss)
})();