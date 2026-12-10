(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ws = __webpack_require__.e,
        Gs = {},
        us = {};
      __webpack_require__.u = function(ws) {
        return ss(ws) + (Gs.hasOwnProperty(ws) ? "?" + Gs[ws] : "")
      }, __webpack_require__.e = function(ns) {
        return ws(ns).catch((function(ws) {
          var cs = us.hasOwnProperty(ns) ? us[ns] : 4;
          if (cs < 1) {
            var Es = ss(ns);
            if (ws.message = "Loading chunk " + ns + " failed after 4 retries.\n(" + Es + ")", ws.request = Es, Gs[ns] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete us[ns]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ws.code) {
              var Ks = __webpack_require__.miniCssF(ns);
              ws.message = ws.message.replace("Loading chunk", "Loading CSS chunk").replace(Es, Ks), ws.request = Ks, "function" === typeof reportError ? reportError(ws) : console.error(ws);
              var bs = [];
              return __webpack_require__.f.j(ns, bs), Promise.all(bs)
            }
            throw ws
          }
          return new Promise((function(ss) {
            var ws = 4 - cs + 1;
            setTimeout((function() {
              var ws = "cache-bust=" + Date.now();
              Gs[ns] = ws, us[ns] = cs - 1, ss(__webpack_require__.e(ns))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ws))
          }))
        }))
      }
    }
  })();
  const ss = {
      draw(ss, ws, Gs, us) {
        const ns = new OffscreenCanvas(Gs, us),
          cs = ns.getContext("2d", {
            willReadFrequently: !0
          });
        return cs ? (cs.drawImage(ss, ws.x, 0, ws.width, ss.height, 0, 0, Gs, us), {
          pixels: cs.getImageData(0, 0, Gs, us).data,
          encode: async () => {
            const ss = await ns.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((ws, Gs) => {
              const us = new FileReader;
              us.onload = () => {
                ws(us.result)
              }, us.onerror = () => {
                var ss;
                Gs(null !== (ss = us.error) && void 0 !== ss ? ss : new Error("the picture did not encode"))
              }, us.readAsDataURL(ss)
            }))
          }
        }) : null
      }
    },
    ws = globalThis.WorkerGlobalScope;
  void 0 !== ws && globalThis instanceof ws && function(ss, ws) {
    let Gs = Promise.resolve();
    ss.onmessage = us => {
      let {
        data: ns
      } = us;
      Gs = Gs.then((async () => {
        const {
          id: Gs,
          bitmap: us,
          crop: cs,
          width: Es,
          height: Ks
        } = ns;
        try {
          const ns = ws.draw(us, cs, Es, Ks),
            bs = null !== ns && function(ss) {
              for (let ws = 3; ws < ss.length; ws += 4)
                if (0 !== ss[ws]) return !0;
              return !1
            }(ns.pixels) ? await ns.encode() : null;
          ss.postMessage({
            type: "pictured",
            id: Gs,
            url: bs
          })
        } catch (bs) {
          ss.postMessage({
            type: "failed",
            message: String(bs)
          })
        } finally {
          us.close()
        }
      }))
    }, ss.postMessage({
      type: "started"
    })
  }(globalThis, ss)
})();