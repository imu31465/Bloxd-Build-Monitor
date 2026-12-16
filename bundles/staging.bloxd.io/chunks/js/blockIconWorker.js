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
  const ww = Math.SQRT1_2,
    Pw = Math.SQRT1_2 / 2,
    Uw = Math.sqrt(3) / 2,
    Fw = 2 * ww,
    Dw = 2 * Pw + Uw;

  function uw(Pw, Uw) {
    const Fw = Uw > 0 ? Uw + 1 : 0,
      uw = .6 * Pw - Uw / ww;
    return Math.max(0, Math.min(uw, (Pw - 2 * Fw) / Dw))
  }
  const jw = [15, 15, 15],
    pw = {
      top: 1,
      left: .85,
      right: .7
    };

  function ow(ww, Pw, Uw, jw) {
    const {
      vertices: pw,
      uvs: ow,
      indices: Lw,
      shades: Kw
    } = ww, ew = function(ww, Pw) {
      const Uw = uw(ww, Pw),
        jw = Fw * Uw,
        pw = Dw * Uw;
      return {
        left: (ww - jw) / 2,
        top: (ww - pw) / 2,
        width: jw,
        height: pw
      }
    }(Uw, jw), Qw = new Float32Array(pw.length);
    for (let Fw = 0; Fw < pw.length; Fw += 3) Qw[Fw] = ew.left + pw[Fw] * ew.width, Qw[Fw + 1] = ew.top + pw[Fw + 1] * ew.height, Qw[Fw + 2] = pw[Fw + 2];
    const hw = new Float32Array(Uw * Uw).fill(-1 / 0),
      Ew = new Uint8ClampedArray(Uw * Uw * 4),
      Zw = 255 * ww.alphaCutoff;
    for (let Fw = 0; Fw < Lw.length; Fw += 3) {
      const [ww, Dw, uw] = [Lw[Fw], Lw[Fw + 1], Lw[Fw + 2]], [jw, pw, tw] = [3 * ww, 3 * Dw, 3 * uw], [ew, gw, Ww, nw, sw, aw] = [Qw[jw], Qw[jw + 1], Qw[pw], Qw[pw + 1], Qw[tw], Qw[tw + 1]], Aw = (Ww - ew) * (aw - gw) - (sw - ew) * (nw - gw);
      if (Math.abs(Aw) < 1e-9) continue;
      const lw = Kw[Fw / 3],
        [dw, Hw, qw, Mw, mw, fw] = [ow[2 * ww], ow[2 * ww + 1], ow[2 * Dw], ow[2 * Dw + 1], ow[2 * uw], ow[2 * uw + 1]],
        Bw = Math.max(0, Math.floor(Math.min(ew, Ww, sw))),
        zw = Math.min(Uw - 1, Math.ceil(Math.max(ew, Ww, sw))),
        Yw = Math.max(0, Math.floor(Math.min(gw, nw, aw))),
        Sw = Math.min(Uw - 1, Math.ceil(Math.max(gw, nw, aw)));
      for (let Fw = Yw; Fw <= Sw; Fw++)
        for (let ww = Bw; ww <= zw; ww++) {
          const [Dw, uw] = [ww + .5, Fw + .5], ow = ((Dw - ew) * (aw - gw) - (sw - ew) * (uw - gw)) / Aw, Lw = ((Ww - ew) * (uw - gw) - (Dw - ew) * (nw - gw)) / Aw, Kw = 1 - ow - Lw;
          if (Kw < 0 || ow < 0 || Lw < 0) continue;
          const Bw = Kw * Qw[jw + 2] + ow * Qw[pw + 2] + Lw * Qw[tw + 2],
            zw = Fw * Uw + ww;
          if (Bw <= hw[zw]) continue;
          const Yw = Math.max(0, Math.min(Pw.width - 1, Math.floor((Kw * dw + ow * qw + Lw * mw) * Pw.width))),
            Sw = 4 * (Math.max(0, Math.min(Pw.height - 1, Math.floor((Kw * Hw + ow * Mw + Lw * fw) * Pw.height))) * Pw.width + Yw);
          Pw.pixels[Sw + 3] < Zw || (hw[zw] = Bw, Ew[4 * zw] = Pw.pixels[Sw] * lw, Ew[4 * zw + 1] = Pw.pixels[Sw + 1] * lw, Ew[4 * zw + 2] = Pw.pixels[Sw + 2] * lw, Ew[4 * zw + 3] = 255)
        }
    }
    return tw(Ew, Uw, jw), Ew
  }
  let Lw = NaN,
    Kw = new Int32Array(0);

  function tw(ww, Pw, Uw) {
    let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pw => 0 !== ww[4 * Pw + 3];
    const Dw = new Uint8Array(Pw * Pw);
    for (let jw = 0; jw < Pw * Pw; jw++) Dw[jw] = Fw(jw) ? 1 : 0;
    const uw = (ww, Uw) => ww >= 0 && Uw >= 0 && ww < Pw && Uw < Pw && 0 === Dw[Uw * Pw + ww],
      pw = new Float32Array(Pw * Pw).fill(1 / 0),
      ow = function(ww) {
        if (ww !== Lw) {
          const Pw = Math.ceil(ww + 1),
            Uw = [];
          for (let Fw = -Pw; Fw <= Pw; Fw++)
            for (let Dw = -Pw; Dw <= Pw; Dw++) {
              const Pw = Dw * Dw + Fw * Fw;
              Pw > 0 && Pw < (ww + 1) ** 2 && Uw.push(Dw, Fw, Pw)
            }
          Lw = ww, Kw = Int32Array.from(Uw)
        }
        return Kw
      }(Uw);
    for (let jw = 0; jw < Pw; jw++)
      for (let ww = 0; ww < Pw; ww++) {
        if (1 === Dw[jw * Pw + ww] && (uw(ww - 1, jw) || uw(ww + 1, jw) || uw(ww, jw - 1) || uw(ww, jw + 1)))
          for (let Uw = 0; Uw < ow.length; Uw += 3) {
            const Fw = ww + ow[Uw],
              Dw = jw + ow[Uw + 1];
            if (Fw >= 0 && Dw >= 0 && Fw < Pw && Dw < Pw) {
              const ww = Dw * Pw + Fw;
              pw[ww] = Math.min(pw[ww], ow[Uw + 2])
            }
          }
      }
    for (let Lw = 0; Lw < Pw * Pw; Lw++) 1 !== Dw[Lw] && pw[Lw] !== 1 / 0 && (ww.set(jw, 4 * Lw), ww[4 * Lw + 3] = Math.round(255 * Math.min(1, Uw + 1 - Math.sqrt(pw[Lw]))))
  }
  const ew = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Qw = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    hw = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Ew = 1e-6;

  function Zw(ww, Pw, Uw, Fw) {
    let {
      origin: Dw,
      across: uw,
      down: jw,
      texture: pw,
      rect: [ow, Lw, Kw, tw],
      shade: ew
    } = Fw;
    const Qw = uw.x * jw.y - uw.y * jw.x;
    if (Math.abs(Qw) < 1e-9) return;
    const hw = [Dw.x, Dw.x + uw.x, Dw.x + jw.x, Dw.x + uw.x + jw.x],
      Zw = [Dw.y, Dw.y + uw.y, Dw.y + jw.y, Dw.y + uw.y + jw.y],
      gw = Math.max(0, Math.floor(Math.min(...hw))),
      Ww = Math.min(Uw - 1, Math.ceil(Math.max(...hw))),
      nw = Math.max(0, Math.floor(Math.min(...Zw))),
      sw = Math.min(Uw - 1, Math.ceil(Math.max(...Zw)));
    for (let aw = nw; aw <= sw; aw++)
      for (let Fw = gw; Fw <= Ww; Fw++) {
        const hw = Fw + .5 - Dw.x,
          Zw = aw + .5 - Dw.y,
          gw = (hw * jw.y - Zw * jw.x) / Qw,
          Ww = (uw.x * Zw - uw.y * hw) / Qw;
        if (gw < -Ew || gw > 1 + Ew || Ww < -Ew || Ww > 1 + Ew) continue;
        const nw = aw * Uw + Fw;
        Pw[nw] = 1;
        const sw = ow + Math.min(Math.max(gw, 0), 1) * (Kw - ow),
          Aw = Lw + Math.min(Math.max(Ww, 0), 1) * (tw - Lw),
          lw = Math.min(pw.width - 1, Math.floor(sw * pw.width)),
          dw = 4 * (Math.min(pw.height - 1, Math.floor(Aw * pw.height)) * pw.width + lw),
          Hw = pw.pixels[dw + 3] / 255;
        if (0 === Hw) continue;
        const qw = 4 * nw,
          Mw = ww[qw + 3] / 255 * (1 - Hw),
          mw = Hw + Mw;
        for (let Pw = 0; Pw < 3; Pw++) ww[qw + Pw] = (pw.pixels[dw + Pw] * ew * Hw + ww[qw + Pw] * Mw) / mw;
        ww[qw + 3] = 255 * mw
      }
  }

  function gw(ww, Pw, Uw) {
    const Fw = ww.get(Pw);
    if (void 0 === Fw) throw new Error(`no ${Uw} was sent for ${Pw.slice(0,100)}`);
    return Fw
  }
  const Ww = {
      pixelsOf(ww) {
        const Pw = new OffscreenCanvas(ww.width, ww.height),
          Uw = Pw.getContext("2d");
        if (!Uw) throw new Error("no 2D context");
        return Uw.drawImage(ww, 0, 0), ww.close(), {
          width: Pw.width,
          height: Pw.height,
          pixels: Uw.getImageData(0, 0, Pw.width, Pw.height).data
        }
      },
      async encode(ww, Pw) {
        const Uw = new OffscreenCanvas(Pw, Pw),
          Fw = Uw.getContext("2d");
        if (!Fw) throw new Error("no 2D context");
        Fw.putImageData(new ImageData(ww, Pw, Pw), 0, 0);
        const Dw = await Uw.convertToBlob();
        return new Promise(((ww, Pw) => {
          const Uw = new FileReader;
          Uw.onload = () => {
            ww(Uw.result)
          }, Uw.onerror = () => {
            var ww;
            Pw(null !== (ww = Uw.error) && void 0 !== ww ? ww : new Error("the icon did not encode"))
          }, Uw.readAsDataURL(Dw)
        }))
      }
    },
    nw = globalThis.WorkerGlobalScope;
  void 0 !== nw && globalThis instanceof nw && function(Fw, Dw) {
    const jw = new Map,
      Lw = new Map,
      Kw = (ww, Pw, Uw) => {
        (async () => {
          try {
            Fw.postMessage({
              type: "drawn",
              id: ww,
              url: await Dw.encode(Uw(), Pw)
            })
          } catch (uw) {
            Fw.postMessage({
              type: "failed",
              message: String(uw)
            })
          }
        })()
      };
    Fw.onmessage = Fw => {
      let {
        data: Ew
      } = Fw;
      if ("texture" === Ew.type) jw.set(Ew.url, Dw.pixelsOf(Ew.bitmap));
      else if ("model" === Ew.type) Lw.set(Ew.name, {
        geometry: Ew.geometry,
        texture: Dw.pixelsOf(Ew.bitmap)
      });
      else if ("draw" === Ew.type) {
        const {
          id: Fw,
          top: Dw,
          left: ow,
          right: Lw,
          itemType: Ww,
          size: nw,
          outlineWidth: sw
        } = Ew;
        Kw(Fw, nw, (() => function(Fw, Dw, jw, ow) {
          const Lw = uw(jw, ow),
            Kw = Lw * ww,
            ew = Lw * Pw,
            Qw = Lw * Uw,
            hw = Math.max(...Dw.boxes.map((ww => ww[4]))),
            Ew = jw / 2,
            gw = ew + (jw - ew - ew - hw * Qw) / 2,
            Ww = (ww, Pw, Uw) => ({
              x: Ew + (ww - Uw) * Kw,
              y: gw - ew + (ww + Uw) * ew + (hw - Pw) * Qw
            }),
            nw = (ww, Pw, Uw, Fw, uw, jw) => ({
              origin: ww,
              across: {
                x: Pw.x - ww.x,
                y: Pw.y - ww.y
              },
              down: {
                x: Uw.x - ww.x,
                y: Uw.y - ww.y
              },
              texture: Fw,
              rect: Dw.cropFaces ? uw : [0, 0, 1, 1],
              shade: jw
            }),
            sw = new Uint8ClampedArray(jw * jw * 4),
            aw = new Uint8Array(jw * jw),
            Aw = pw;
          for (const [ww, Pw, Uw, uw, pw, tw] of Dw.boxes) {
            const Dw = nw(Ww(uw, pw, tw), Ww(uw, pw, Uw), Ww(uw, Pw, tw), Fw.right, [1 - tw, 1 - pw, 1 - Uw, 1 - Pw], Aw.right),
              ow = nw(Ww(ww, pw, tw), Ww(uw, pw, tw), Ww(ww, Pw, tw), Fw.left, [ww, 1 - pw, uw, 1 - Pw], Aw.left),
              Lw = nw(Ww(ww, pw, Uw), Ww(uw, pw, Uw), Ww(ww, pw, tw), Fw.top, [ww, Uw, uw, tw], Aw.top);
            for (const ww of [Dw, ow, Lw]) Zw(sw, aw, jw, ww)
          }
          return tw(sw, jw, ow, (ww => 1 === aw[ww])), sw
        }({
          top: gw(jw, Dw, "texture"),
          left: gw(jw, ow, "texture"),
          right: gw(jw, Lw, "texture")
        }, function(ww) {
          return "SlabBlock" === ww ? Qw : "StairsBlock" === ww ? hw : ew
        }(Ww), nw, sw)))
      } else {
        const {
          id: ww,
          name: Pw,
          size: Uw,
          outlineWidth: Fw
        } = Ew;
        Kw(ww, Uw, (() => {
          const {
            geometry: ww,
            texture: Dw
          } = gw(Lw, Pw, "model");
          return ow(ww, Dw, Uw, Fw)
        }))
      }
    }, Fw.postMessage({
      type: "started"
    })
  }(globalThis, Ww)
})();