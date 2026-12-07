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
  const bb = Math.SQRT1_2,
    Lb = Math.SQRT1_2 / 2,
    Qb = Math.sqrt(3) / 2,
    Yb = 2 * bb,
    Vb = 2 * Lb + Qb;

  function Hb(Lb, Qb) {
    const Yb = Qb > 0 ? Qb + 1 : 0,
      Hb = .6 * Lb - Qb / bb;
    return Math.max(0, Math.min(Hb, (Lb - 2 * Yb) / Vb))
  }
  const Sb = [15, 15, 15],
    rb = {
      top: 1,
      left: .85,
      right: .7
    };

  function fb(bb, Lb, Qb, Sb) {
    const {
      vertices: rb,
      uvs: fb,
      indices: mb,
      shades: Ab
    } = bb, wb = function(bb, Lb) {
      const Qb = Hb(bb, Lb),
        Sb = Yb * Qb,
        rb = Vb * Qb;
      return {
        left: (bb - Sb) / 2,
        top: (bb - rb) / 2,
        width: Sb,
        height: rb
      }
    }(Qb, Sb), Xb = new Float32Array(rb.length);
    for (let Yb = 0; Yb < rb.length; Yb += 3) Xb[Yb] = wb.left + rb[Yb] * wb.width, Xb[Yb + 1] = wb.top + rb[Yb + 1] * wb.height, Xb[Yb + 2] = rb[Yb + 2];
    const Gb = new Float32Array(Qb * Qb).fill(-1 / 0),
      Tb = new Uint8ClampedArray(Qb * Qb * 4),
      kb = 255 * bb.alphaCutoff;
    for (let Yb = 0; Yb < mb.length; Yb += 3) {
      const [bb, Vb, Hb] = [mb[Yb], mb[Yb + 1], mb[Yb + 2]], [Sb, rb, Fb] = [3 * bb, 3 * Vb, 3 * Hb], [wb, ib, ab, lb, Nb, sb] = [Xb[Sb], Xb[Sb + 1], Xb[rb], Xb[rb + 1], Xb[Fb], Xb[Fb + 1]], xb = (ab - wb) * (sb - ib) - (Nb - wb) * (lb - ib);
      if (Math.abs(xb) < 1e-9) continue;
      const zb = Ab[Yb / 3],
        [Pb, gb, Jb, eb, Kb, pb] = [fb[2 * bb], fb[2 * bb + 1], fb[2 * Vb], fb[2 * Vb + 1], fb[2 * Hb], fb[2 * Hb + 1]],
        Mb = Math.max(0, Math.floor(Math.min(wb, ab, Nb))),
        ob = Math.min(Qb - 1, Math.ceil(Math.max(wb, ab, Nb))),
        jb = Math.max(0, Math.floor(Math.min(ib, lb, sb))),
        Ib = Math.min(Qb - 1, Math.ceil(Math.max(ib, lb, sb)));
      for (let Yb = jb; Yb <= Ib; Yb++)
        for (let bb = Mb; bb <= ob; bb++) {
          const [Vb, Hb] = [bb + .5, Yb + .5], fb = ((Vb - wb) * (sb - ib) - (Nb - wb) * (Hb - ib)) / xb, mb = ((ab - wb) * (Hb - ib) - (Vb - wb) * (lb - ib)) / xb, Ab = 1 - fb - mb;
          if (Ab < 0 || fb < 0 || mb < 0) continue;
          const Mb = Ab * Xb[Sb + 2] + fb * Xb[rb + 2] + mb * Xb[Fb + 2],
            ob = Yb * Qb + bb;
          if (Mb <= Gb[ob]) continue;
          const jb = Math.max(0, Math.min(Lb.width - 1, Math.floor((Ab * Pb + fb * Jb + mb * Kb) * Lb.width))),
            Ib = 4 * (Math.max(0, Math.min(Lb.height - 1, Math.floor((Ab * gb + fb * eb + mb * pb) * Lb.height))) * Lb.width + jb);
          Lb.pixels[Ib + 3] < kb || (Gb[ob] = Mb, Tb[4 * ob] = Lb.pixels[Ib] * zb, Tb[4 * ob + 1] = Lb.pixels[Ib + 1] * zb, Tb[4 * ob + 2] = Lb.pixels[Ib + 2] * zb, Tb[4 * ob + 3] = 255)
        }
    }
    return Fb(Tb, Qb, Sb), Tb
  }
  let mb = NaN,
    Ab = new Int32Array(0);

  function Fb(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lb => 0 !== bb[4 * Lb + 3];
    const Vb = new Uint8Array(Lb * Lb);
    for (let Sb = 0; Sb < Lb * Lb; Sb++) Vb[Sb] = Yb(Sb) ? 1 : 0;
    const Hb = (bb, Qb) => bb >= 0 && Qb >= 0 && bb < Lb && Qb < Lb && 0 === Vb[Qb * Lb + bb],
      rb = new Float32Array(Lb * Lb).fill(1 / 0),
      fb = function(bb) {
        if (bb !== mb) {
          const Lb = Math.ceil(bb + 1),
            Qb = [];
          for (let Yb = -Lb; Yb <= Lb; Yb++)
            for (let Vb = -Lb; Vb <= Lb; Vb++) {
              const Lb = Vb * Vb + Yb * Yb;
              Lb > 0 && Lb < (bb + 1) ** 2 && Qb.push(Vb, Yb, Lb)
            }
          mb = bb, Ab = Int32Array.from(Qb)
        }
        return Ab
      }(Qb);
    for (let Sb = 0; Sb < Lb; Sb++)
      for (let bb = 0; bb < Lb; bb++) {
        if (1 === Vb[Sb * Lb + bb] && (Hb(bb - 1, Sb) || Hb(bb + 1, Sb) || Hb(bb, Sb - 1) || Hb(bb, Sb + 1)))
          for (let Qb = 0; Qb < fb.length; Qb += 3) {
            const Yb = bb + fb[Qb],
              Vb = Sb + fb[Qb + 1];
            if (Yb >= 0 && Vb >= 0 && Yb < Lb && Vb < Lb) {
              const bb = Vb * Lb + Yb;
              rb[bb] = Math.min(rb[bb], fb[Qb + 2])
            }
          }
      }
    for (let mb = 0; mb < Lb * Lb; mb++) 1 !== Vb[mb] && rb[mb] !== 1 / 0 && (bb.set(Sb, 4 * mb), bb[4 * mb + 3] = Math.round(255 * Math.min(1, Qb + 1 - Math.sqrt(rb[mb]))))
  }
  const wb = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Xb = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Gb = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Tb = 1e-6;

  function kb(bb, Lb, Qb, Yb) {
    let {
      origin: Vb,
      across: Hb,
      down: Sb,
      texture: rb,
      rect: [fb, mb, Ab, Fb],
      shade: wb
    } = Yb;
    const Xb = Hb.x * Sb.y - Hb.y * Sb.x;
    if (Math.abs(Xb) < 1e-9) return;
    const Gb = [Vb.x, Vb.x + Hb.x, Vb.x + Sb.x, Vb.x + Hb.x + Sb.x],
      kb = [Vb.y, Vb.y + Hb.y, Vb.y + Sb.y, Vb.y + Hb.y + Sb.y],
      ib = Math.max(0, Math.floor(Math.min(...Gb))),
      ab = Math.min(Qb - 1, Math.ceil(Math.max(...Gb))),
      lb = Math.max(0, Math.floor(Math.min(...kb))),
      Nb = Math.min(Qb - 1, Math.ceil(Math.max(...kb)));
    for (let sb = lb; sb <= Nb; sb++)
      for (let Yb = ib; Yb <= ab; Yb++) {
        const Gb = Yb + .5 - Vb.x,
          kb = sb + .5 - Vb.y,
          ib = (Gb * Sb.y - kb * Sb.x) / Xb,
          ab = (Hb.x * kb - Hb.y * Gb) / Xb;
        if (ib < -Tb || ib > 1 + Tb || ab < -Tb || ab > 1 + Tb) continue;
        const lb = sb * Qb + Yb;
        Lb[lb] = 1;
        const Nb = fb + Math.min(Math.max(ib, 0), 1) * (Ab - fb),
          xb = mb + Math.min(Math.max(ab, 0), 1) * (Fb - mb),
          zb = Math.min(rb.width - 1, Math.floor(Nb * rb.width)),
          Pb = 4 * (Math.min(rb.height - 1, Math.floor(xb * rb.height)) * rb.width + zb),
          gb = rb.pixels[Pb + 3] / 255;
        if (0 === gb) continue;
        const Jb = 4 * lb,
          eb = bb[Jb + 3] / 255 * (1 - gb),
          Kb = gb + eb;
        for (let Lb = 0; Lb < 3; Lb++) bb[Jb + Lb] = (rb.pixels[Pb + Lb] * wb * gb + bb[Jb + Lb] * eb) / Kb;
        bb[Jb + 3] = 255 * Kb
      }
  }

  function ib(bb, Lb, Qb) {
    const Yb = bb.get(Lb);
    if (void 0 === Yb) throw new Error(`no ${Qb} was sent for ${Lb.slice(0,100)}`);
    return Yb
  }
  const ab = {
      pixelsOf(bb) {
        const Lb = new OffscreenCanvas(bb.width, bb.height),
          Qb = Lb.getContext("2d");
        if (!Qb) throw new Error("no 2D context");
        return Qb.drawImage(bb, 0, 0), bb.close(), {
          width: Lb.width,
          height: Lb.height,
          pixels: Qb.getImageData(0, 0, Lb.width, Lb.height).data
        }
      },
      async encode(bb, Lb) {
        const Qb = new OffscreenCanvas(Lb, Lb),
          Yb = Qb.getContext("2d");
        if (!Yb) throw new Error("no 2D context");
        Yb.putImageData(new ImageData(bb, Lb, Lb), 0, 0);
        const Vb = await Qb.convertToBlob();
        return new Promise(((bb, Lb) => {
          const Qb = new FileReader;
          Qb.onload = () => {
            bb(Qb.result)
          }, Qb.onerror = () => {
            var bb;
            Lb(null !== (bb = Qb.error) && void 0 !== bb ? bb : new Error("the icon did not encode"))
          }, Qb.readAsDataURL(Vb)
        }))
      }
    },
    lb = globalThis.WorkerGlobalScope;
  void 0 !== lb && globalThis instanceof lb && function(Yb, Vb) {
    const Sb = new Map,
      mb = new Map,
      Ab = (bb, Lb, Qb) => {
        (async () => {
          try {
            Yb.postMessage({
              type: "drawn",
              id: bb,
              url: await Vb.encode(Qb(), Lb)
            })
          } catch (Hb) {
            Yb.postMessage({
              type: "failed",
              message: String(Hb)
            })
          }
        })()
      };
    Yb.onmessage = Yb => {
      let {
        data: Tb
      } = Yb;
      if ("texture" === Tb.type) Sb.set(Tb.url, Vb.pixelsOf(Tb.bitmap));
      else if ("model" === Tb.type) mb.set(Tb.name, {
        geometry: Tb.geometry,
        texture: Vb.pixelsOf(Tb.bitmap)
      });
      else if ("draw" === Tb.type) {
        const {
          id: Yb,
          top: Vb,
          left: fb,
          right: mb,
          itemType: ab,
          size: lb,
          outlineWidth: Nb
        } = Tb;
        Ab(Yb, lb, (() => function(Yb, Vb, Sb, fb) {
          const mb = Hb(Sb, fb),
            Ab = mb * bb,
            wb = mb * Lb,
            Xb = mb * Qb,
            Gb = Math.max(...Vb.boxes.map((bb => bb[4]))),
            Tb = Sb / 2,
            ib = wb + (Sb - wb - wb - Gb * Xb) / 2,
            ab = (bb, Lb, Qb) => ({
              x: Tb + (bb - Qb) * Ab,
              y: ib - wb + (bb + Qb) * wb + (Gb - Lb) * Xb
            }),
            lb = (bb, Lb, Qb, Yb, Hb, Sb) => ({
              origin: bb,
              across: {
                x: Lb.x - bb.x,
                y: Lb.y - bb.y
              },
              down: {
                x: Qb.x - bb.x,
                y: Qb.y - bb.y
              },
              texture: Yb,
              rect: Vb.cropFaces ? Hb : [0, 0, 1, 1],
              shade: Sb
            }),
            Nb = new Uint8ClampedArray(Sb * Sb * 4),
            sb = new Uint8Array(Sb * Sb),
            xb = rb;
          for (const [bb, Lb, Qb, Hb, rb, Fb] of Vb.boxes) {
            const Vb = lb(ab(Hb, rb, Fb), ab(Hb, rb, Qb), ab(Hb, Lb, Fb), Yb.right, [1 - Fb, 1 - rb, 1 - Qb, 1 - Lb], xb.right),
              fb = lb(ab(bb, rb, Fb), ab(Hb, rb, Fb), ab(bb, Lb, Fb), Yb.left, [bb, 1 - rb, Hb, 1 - Lb], xb.left),
              mb = lb(ab(bb, rb, Qb), ab(Hb, rb, Qb), ab(bb, rb, Fb), Yb.top, [bb, Qb, Hb, Fb], xb.top);
            for (const bb of [Vb, fb, mb]) kb(Nb, sb, Sb, bb)
          }
          return Fb(Nb, Sb, fb, (bb => 1 === sb[bb])), Nb
        }({
          top: ib(Sb, Vb, "texture"),
          left: ib(Sb, fb, "texture"),
          right: ib(Sb, mb, "texture")
        }, function(bb) {
          return "SlabBlock" === bb ? Xb : "StairsBlock" === bb ? Gb : wb
        }(ab), lb, Nb)))
      } else {
        const {
          id: bb,
          name: Lb,
          size: Qb,
          outlineWidth: Yb
        } = Tb;
        Ab(bb, Qb, (() => {
          const {
            geometry: bb,
            texture: Vb
          } = ib(mb, Lb, "model");
          return fb(bb, Vb, Qb, Yb)
        }))
      }
    }, Yb.postMessage({
      type: "started"
    })
  }(globalThis, ab)
})();