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
  const rr = Math.SQRT1_2,
    Wr = Math.SQRT1_2 / 2,
    or = Math.sqrt(3) / 2,
    mr = 2 * rr,
    xr = 2 * Wr + or;

  function Vr(Wr, or) {
    const mr = or > 0 ? or + 1 : 0,
      Vr = .6 * Wr - or / rr;
    return Math.max(0, Math.min(Vr, (Wr - 2 * mr) / xr))
  }
  const Zr = [15, 15, 15],
    dr = {
      top: 1,
      left: .85,
      right: .7
    };

  function Rr(rr, Wr, or, Zr) {
    const {
      vertices: dr,
      uvs: Rr,
      indices: gr,
      shades: Xr
    } = rr, Sr = function(rr, Wr) {
      const or = Vr(rr, Wr),
        Zr = mr * or,
        dr = xr * or;
      return {
        left: (rr - Zr) / 2,
        top: (rr - dr) / 2,
        width: Zr,
        height: dr
      }
    }(or, Zr), Er = new Float32Array(dr.length);
    for (let mr = 0; mr < dr.length; mr += 3) Er[mr] = Sr.left + dr[mr] * Sr.width, Er[mr + 1] = Sr.top + dr[mr + 1] * Sr.height, Er[mr + 2] = dr[mr + 2];
    const Br = new Float32Array(or * or).fill(-1 / 0),
      Nr = new Uint8ClampedArray(or * or * 4),
      Ur = 255 * rr.alphaCutoff;
    for (let mr = 0; mr < gr.length; mr += 3) {
      const [rr, xr, Vr] = [gr[mr], gr[mr + 1], gr[mr + 2]], [Zr, dr, nr] = [3 * rr, 3 * xr, 3 * Vr], [Sr, zr, Dr, pr, Kr, Lr] = [Er[Zr], Er[Zr + 1], Er[dr], Er[dr + 1], Er[nr], Er[nr + 1]], lr = (Dr - Sr) * (Lr - zr) - (Kr - Sr) * (pr - zr);
      if (Math.abs(lr) < 1e-9) continue;
      const Qr = Xr[mr / 3],
        [Fr, ar, Cr, Ar, fr, wr] = [Rr[2 * rr], Rr[2 * rr + 1], Rr[2 * xr], Rr[2 * xr + 1], Rr[2 * Vr], Rr[2 * Vr + 1]],
        Or = Math.max(0, Math.floor(Math.min(Sr, Dr, Kr))),
        kr = Math.min(or - 1, Math.ceil(Math.max(Sr, Dr, Kr))),
        hr = Math.max(0, Math.floor(Math.min(zr, pr, Lr))),
        cr = Math.min(or - 1, Math.ceil(Math.max(zr, pr, Lr)));
      for (let mr = hr; mr <= cr; mr++)
        for (let rr = Or; rr <= kr; rr++) {
          const [xr, Vr] = [rr + .5, mr + .5], Rr = ((xr - Sr) * (Lr - zr) - (Kr - Sr) * (Vr - zr)) / lr, gr = ((Dr - Sr) * (Vr - zr) - (xr - Sr) * (pr - zr)) / lr, Xr = 1 - Rr - gr;
          if (Xr < 0 || Rr < 0 || gr < 0) continue;
          const Or = Xr * Er[Zr + 2] + Rr * Er[dr + 2] + gr * Er[nr + 2],
            kr = mr * or + rr;
          if (Or <= Br[kr]) continue;
          const hr = Math.max(0, Math.min(Wr.width - 1, Math.floor((Xr * Fr + Rr * Cr + gr * fr) * Wr.width))),
            cr = 4 * (Math.max(0, Math.min(Wr.height - 1, Math.floor((Xr * ar + Rr * Ar + gr * wr) * Wr.height))) * Wr.width + hr);
          Wr.pixels[cr + 3] < Ur || (Br[kr] = Or, Nr[4 * kr] = Wr.pixels[cr] * Qr, Nr[4 * kr + 1] = Wr.pixels[cr + 1] * Qr, Nr[4 * kr + 2] = Wr.pixels[cr + 2] * Qr, Nr[4 * kr + 3] = 255)
        }
    }
    return nr(Nr, or, Zr), Nr
  }
  let gr = NaN,
    Xr = new Int32Array(0);

  function nr(rr, Wr, or) {
    let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wr => 0 !== rr[4 * Wr + 3];
    const xr = new Uint8Array(Wr * Wr);
    for (let Zr = 0; Zr < Wr * Wr; Zr++) xr[Zr] = mr(Zr) ? 1 : 0;
    const Vr = (rr, or) => rr >= 0 && or >= 0 && rr < Wr && or < Wr && 0 === xr[or * Wr + rr],
      dr = new Float32Array(Wr * Wr).fill(1 / 0),
      Rr = function(rr) {
        if (rr !== gr) {
          const Wr = Math.ceil(rr + 1),
            or = [];
          for (let mr = -Wr; mr <= Wr; mr++)
            for (let xr = -Wr; xr <= Wr; xr++) {
              const Wr = xr * xr + mr * mr;
              Wr > 0 && Wr < (rr + 1) ** 2 && or.push(xr, mr, Wr)
            }
          gr = rr, Xr = Int32Array.from(or)
        }
        return Xr
      }(or);
    for (let Zr = 0; Zr < Wr; Zr++)
      for (let rr = 0; rr < Wr; rr++) {
        if (1 === xr[Zr * Wr + rr] && (Vr(rr - 1, Zr) || Vr(rr + 1, Zr) || Vr(rr, Zr - 1) || Vr(rr, Zr + 1)))
          for (let or = 0; or < Rr.length; or += 3) {
            const mr = rr + Rr[or],
              xr = Zr + Rr[or + 1];
            if (mr >= 0 && xr >= 0 && mr < Wr && xr < Wr) {
              const rr = xr * Wr + mr;
              dr[rr] = Math.min(dr[rr], Rr[or + 2])
            }
          }
      }
    for (let gr = 0; gr < Wr * Wr; gr++) 1 !== xr[gr] && dr[gr] !== 1 / 0 && (rr.set(Zr, 4 * gr), rr[4 * gr + 3] = Math.round(255 * Math.min(1, or + 1 - Math.sqrt(dr[gr]))))
  }
  const Sr = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Er = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Br = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Nr = 1e-6;

  function Ur(rr, Wr, or, mr) {
    let {
      origin: xr,
      across: Vr,
      down: Zr,
      texture: dr,
      rect: [Rr, gr, Xr, nr],
      shade: Sr
    } = mr;
    const Er = Vr.x * Zr.y - Vr.y * Zr.x;
    if (Math.abs(Er) < 1e-9) return;
    const Br = [xr.x, xr.x + Vr.x, xr.x + Zr.x, xr.x + Vr.x + Zr.x],
      Ur = [xr.y, xr.y + Vr.y, xr.y + Zr.y, xr.y + Vr.y + Zr.y],
      zr = Math.max(0, Math.floor(Math.min(...Br))),
      Dr = Math.min(or - 1, Math.ceil(Math.max(...Br))),
      pr = Math.max(0, Math.floor(Math.min(...Ur))),
      Kr = Math.min(or - 1, Math.ceil(Math.max(...Ur)));
    for (let Lr = pr; Lr <= Kr; Lr++)
      for (let mr = zr; mr <= Dr; mr++) {
        const Br = mr + .5 - xr.x,
          Ur = Lr + .5 - xr.y,
          zr = (Br * Zr.y - Ur * Zr.x) / Er,
          Dr = (Vr.x * Ur - Vr.y * Br) / Er;
        if (zr < -Nr || zr > 1 + Nr || Dr < -Nr || Dr > 1 + Nr) continue;
        const pr = Lr * or + mr;
        Wr[pr] = 1;
        const Kr = Rr + Math.min(Math.max(zr, 0), 1) * (Xr - Rr),
          lr = gr + Math.min(Math.max(Dr, 0), 1) * (nr - gr),
          Qr = Math.min(dr.width - 1, Math.floor(Kr * dr.width)),
          Fr = 4 * (Math.min(dr.height - 1, Math.floor(lr * dr.height)) * dr.width + Qr),
          ar = dr.pixels[Fr + 3] / 255;
        if (0 === ar) continue;
        const Cr = 4 * pr,
          Ar = rr[Cr + 3] / 255 * (1 - ar),
          fr = ar + Ar;
        for (let Wr = 0; Wr < 3; Wr++) rr[Cr + Wr] = (dr.pixels[Fr + Wr] * Sr * ar + rr[Cr + Wr] * Ar) / fr;
        rr[Cr + 3] = 255 * fr
      }
  }

  function zr(rr, Wr, or) {
    const mr = rr.get(Wr);
    if (void 0 === mr) throw new Error(`no ${or} was sent for ${Wr.slice(0,100)}`);
    return mr
  }
  const Dr = {
      pixelsOf(rr) {
        const Wr = new OffscreenCanvas(rr.width, rr.height),
          or = Wr.getContext("2d");
        if (!or) throw new Error("no 2D context");
        return or.drawImage(rr, 0, 0), rr.close(), {
          width: Wr.width,
          height: Wr.height,
          pixels: or.getImageData(0, 0, Wr.width, Wr.height).data
        }
      },
      async encode(rr, Wr) {
        const or = new OffscreenCanvas(Wr, Wr),
          mr = or.getContext("2d");
        if (!mr) throw new Error("no 2D context");
        mr.putImageData(new ImageData(rr, Wr, Wr), 0, 0);
        const xr = await or.convertToBlob();
        return new Promise(((rr, Wr) => {
          const or = new FileReader;
          or.onload = () => {
            rr(or.result)
          }, or.onerror = () => {
            var rr;
            Wr(null !== (rr = or.error) && void 0 !== rr ? rr : new Error("the icon did not encode"))
          }, or.readAsDataURL(xr)
        }))
      }
    },
    pr = globalThis.WorkerGlobalScope;
  void 0 !== pr && globalThis instanceof pr && function(mr, xr) {
    const Zr = new Map,
      gr = new Map,
      Xr = (rr, Wr, or) => {
        (async () => {
          try {
            mr.postMessage({
              type: "drawn",
              id: rr,
              url: await xr.encode(or(), Wr)
            })
          } catch (Vr) {
            mr.postMessage({
              type: "failed",
              message: String(Vr)
            })
          }
        })()
      };
    mr.onmessage = mr => {
      let {
        data: Nr
      } = mr;
      if ("texture" === Nr.type) Zr.set(Nr.url, xr.pixelsOf(Nr.bitmap));
      else if ("model" === Nr.type) gr.set(Nr.name, {
        geometry: Nr.geometry,
        texture: xr.pixelsOf(Nr.bitmap)
      });
      else if ("draw" === Nr.type) {
        const {
          id: mr,
          top: xr,
          left: Rr,
          right: gr,
          itemType: Dr,
          size: pr,
          outlineWidth: Kr
        } = Nr;
        Xr(mr, pr, (() => function(mr, xr, Zr, Rr) {
          const gr = Vr(Zr, Rr),
            Xr = gr * rr,
            Sr = gr * Wr,
            Er = gr * or,
            Br = Math.max(...xr.boxes.map((rr => rr[4]))),
            Nr = Zr / 2,
            zr = Sr + (Zr - Sr - Sr - Br * Er) / 2,
            Dr = (rr, Wr, or) => ({
              x: Nr + (rr - or) * Xr,
              y: zr - Sr + (rr + or) * Sr + (Br - Wr) * Er
            }),
            pr = (rr, Wr, or, mr, Vr, Zr) => ({
              origin: rr,
              across: {
                x: Wr.x - rr.x,
                y: Wr.y - rr.y
              },
              down: {
                x: or.x - rr.x,
                y: or.y - rr.y
              },
              texture: mr,
              rect: xr.cropFaces ? Vr : [0, 0, 1, 1],
              shade: Zr
            }),
            Kr = new Uint8ClampedArray(Zr * Zr * 4),
            Lr = new Uint8Array(Zr * Zr),
            lr = dr;
          for (const [rr, Wr, or, Vr, dr, nr] of xr.boxes) {
            const xr = pr(Dr(Vr, dr, nr), Dr(Vr, dr, or), Dr(Vr, Wr, nr), mr.right, [1 - nr, 1 - dr, 1 - or, 1 - Wr], lr.right),
              Rr = pr(Dr(rr, dr, nr), Dr(Vr, dr, nr), Dr(rr, Wr, nr), mr.left, [rr, 1 - dr, Vr, 1 - Wr], lr.left),
              gr = pr(Dr(rr, dr, or), Dr(Vr, dr, or), Dr(rr, dr, nr), mr.top, [rr, or, Vr, nr], lr.top);
            for (const rr of [xr, Rr, gr]) Ur(Kr, Lr, Zr, rr)
          }
          return nr(Kr, Zr, Rr, (rr => 1 === Lr[rr])), Kr
        }({
          top: zr(Zr, xr, "texture"),
          left: zr(Zr, Rr, "texture"),
          right: zr(Zr, gr, "texture")
        }, function(rr) {
          return "SlabBlock" === rr ? Er : "StairsBlock" === rr ? Br : Sr
        }(Dr), pr, Kr)))
      } else {
        const {
          id: rr,
          name: Wr,
          size: or,
          outlineWidth: mr
        } = Nr;
        Xr(rr, or, (() => {
          const {
            geometry: rr,
            texture: xr
          } = zr(gr, Wr, "model");
          return Rr(rr, xr, or, mr)
        }))
      }
    }, mr.postMessage({
      type: "started"
    })
  }(globalThis, Dr)
})();