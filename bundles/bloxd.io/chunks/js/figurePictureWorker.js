(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Cs = __webpack_require__.e,
        ts = {},
        ks = {};
      __webpack_require__.u = function(Cs) {
        return ss(Cs) + (ts.hasOwnProperty(Cs) ? "?" + ts[Cs] : "")
      }, __webpack_require__.e = function(os) {
        return Cs(os).catch((function(Cs) {
          var Es = ks.hasOwnProperty(os) ? ks[os] : 4;
          if (Es < 1) {
            var Ps = ss(os);
            if (Cs.message = "Loading chunk " + os + " failed after 4 retries.\n(" + Ps + ")", Cs.request = Ps, ts[os] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete ks[os]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Cs.code) {
              var Os = __webpack_require__.miniCssF(os);
              Cs.message = Cs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ps, Os), Cs.request = Os, "function" === typeof reportError ? reportError(Cs) : console.error(Cs);
              var zs = [];
              return __webpack_require__.f.j(os, zs), Promise.all(zs)
            }
            throw Cs
          }
          return new Promise((function(ss) {
            var Cs = 4 - Es + 1;
            setTimeout((function() {
              var Cs = "cache-bust=" + Date.now();
              ts[os] = Cs, ks[os] = Es - 1, ss(__webpack_require__.e(os))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Cs))
          }))
        }))
      }
    }
  })();
  const ss = {
      draw(ss, Cs, ts, ks) {
        const os = new OffscreenCanvas(ts, ks),
          Es = os.getContext("2d", {
            willReadFrequently: !0
          });
        return Es ? (Es.drawImage(ss, Cs.x, 0, Cs.width, ss.height, 0, 0, ts, ks), {
          pixels: Es.getImageData(0, 0, ts, ks).data,
          encode: async () => {
            const ss = await os.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((Cs, ts) => {
              const ks = new FileReader;
              ks.onload = () => {
                Cs(ks.result)
              }, ks.onerror = () => {
                var ss;
                ts(null !== (ss = ks.error) && void 0 !== ss ? ss : new Error("the picture did not encode"))
              }, ks.readAsDataURL(ss)
            }))
          }
        }) : null
      }
    },
    Cs = globalThis.WorkerGlobalScope;
  void 0 !== Cs && globalThis instanceof Cs && function(ss, Cs) {
    let ts = Promise.resolve();
    ss.onmessage = ks => {
      let {
        data: os
      } = ks;
      ts = ts.then((async () => {
        const {
          id: ts,
          bitmap: ks,
          crop: Es,
          width: Ps,
          height: Os
        } = os;
        try {
          const os = Cs.draw(ks, Es, Ps, Os),
            zs = null !== os && function(ss) {
              for (let Cs = 3; Cs < ss.length; Cs += 4)
                if (0 !== ss[Cs]) return !0;
              return !1
            }(os.pixels) ? await os.encode() : null;
          ss.postMessage({
            type: "pictured",
            id: ts,
            url: zs
          })
        } catch (zs) {
          ss.postMessage({
            type: "failed",
            message: String(zs)
          })
        } finally {
          ks.close()
        }
      }))
    }, ss.postMessage({
      type: "started"
    })
  }(globalThis, ss)
})();