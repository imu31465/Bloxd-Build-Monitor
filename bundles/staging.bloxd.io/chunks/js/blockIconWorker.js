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
  const rr = Math.SQRT1_2,
    Lr = Math.SQRT1_2 / 2,
    tr = Math.sqrt(3) / 2,
    pr = 2 * rr,
    sr = 2 * Lr + tr;

  function Kr(Lr, tr) {
    const pr = tr > 0 ? tr + 1 : 0,
      Kr = .6 * Lr - tr / rr;
    return Math.max(0, Math.min(Kr, (Lr - 2 * pr) / sr))
  }
  const Cr = [15, 15, 15],
    br = {
      top: 1,
      left: .85,
      right: .7
    };

  function kr(rr, Lr, tr, Cr) {
    const {
      vertices: br,
      uvs: kr,
      indices: Sr,
      shades: Rr
    } = rr, yr = function(rr, Lr) {
      const tr = Kr(rr, Lr),
        Cr = pr * tr,
        br = sr * tr;
      return {
        left: (rr - Cr) / 2,
        top: (rr - br) / 2,
        width: Cr,
        height: br
      }
    }(tr, Cr), qr = new Float32Array(br.length);
    for (let pr = 0; pr < br.length; pr += 3) qr[pr] = yr.left + br[pr] * yr.width, qr[pr + 1] = yr.top + br[pr + 1] * yr.height, qr[pr + 2] = br[pr + 2];
    const Br = new Float32Array(tr * tr).fill(-1 / 0),
      ar = new Uint8ClampedArray(tr * tr * 4),
      er = 255 * rr.alphaCutoff;
    for (let pr = 0; pr < Sr.length; pr += 3) {
      const [rr, sr, Kr] = [Sr[pr], Sr[pr + 1], Sr[pr + 2]], [Cr, br, Nr] = [3 * rr, 3 * sr, 3 * Kr], [yr, Zr, vr, wr, xr, jr] = [qr[Cr], qr[Cr + 1], qr[br], qr[br + 1], qr[Nr], qr[Nr + 1]], gr = (vr - yr) * (jr - Zr) - (xr - yr) * (wr - Zr);
      if (Math.abs(gr) < 1e-9) continue;
      const cr = Rr[pr / 3],
        [lr, fr, ur, Hr, Er, Yr] = [kr[2 * rr], kr[2 * rr + 1], kr[2 * sr], kr[2 * sr + 1], kr[2 * Kr], kr[2 * Kr + 1]],
        Fr = Math.max(0, Math.floor(Math.min(yr, vr, xr))),
        ir = Math.min(tr - 1, Math.ceil(Math.max(yr, vr, xr))),
        nr = Math.max(0, Math.floor(Math.min(Zr, wr, jr))),
        Dr = Math.min(tr - 1, Math.ceil(Math.max(Zr, wr, jr)));
      for (let pr = nr; pr <= Dr; pr++)
        for (let rr = Fr; rr <= ir; rr++) {
          const [sr, Kr] = [rr + .5, pr + .5], kr = ((sr - yr) * (jr - Zr) - (xr - yr) * (Kr - Zr)) / gr, Sr = ((vr - yr) * (Kr - Zr) - (sr - yr) * (wr - Zr)) / gr, Rr = 1 - kr - Sr;
          if (Rr < 0 || kr < 0 || Sr < 0) continue;
          const Fr = Rr * qr[Cr + 2] + kr * qr[br + 2] + Sr * qr[Nr + 2],
            ir = pr * tr + rr;
          if (Fr <= Br[ir]) continue;
          const nr = Math.max(0, Math.min(Lr.width - 1, Math.floor((Rr * lr + kr * ur + Sr * Er) * Lr.width))),
            Dr = 4 * (Math.max(0, Math.min(Lr.height - 1, Math.floor((Rr * fr + kr * Hr + Sr * Yr) * Lr.height))) * Lr.width + nr);
          Lr.pixels[Dr + 3] < er || (Br[ir] = Fr, ar[4 * ir] = Lr.pixels[Dr] * cr, ar[4 * ir + 1] = Lr.pixels[Dr + 1] * cr, ar[4 * ir + 2] = Lr.pixels[Dr + 2] * cr, ar[4 * ir + 3] = 255)
        }
    }
    return Nr(ar, tr, Cr), ar
  }
  let Sr = NaN,
    Rr = new Int32Array(0);

  function Nr(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lr => 0 !== rr[4 * Lr + 3];
    const sr = new Uint8Array(Lr * Lr);
    for (let Cr = 0; Cr < Lr * Lr; Cr++) sr[Cr] = pr(Cr) ? 1 : 0;
    const Kr = (rr, tr) => rr >= 0 && tr >= 0 && rr < Lr && tr < Lr && 0 === sr[tr * Lr + rr],
      br = new Float32Array(Lr * Lr).fill(1 / 0),
      kr = function(rr) {
        if (rr !== Sr) {
          const Lr = Math.ceil(rr + 1),
            tr = [];
          for (let pr = -Lr; pr <= Lr; pr++)
            for (let sr = -Lr; sr <= Lr; sr++) {
              const Lr = sr * sr + pr * pr;
              Lr > 0 && Lr < (rr + 1) ** 2 && tr.push(sr, pr, Lr)
            }
          Sr = rr, Rr = Int32Array.from(tr)
        }
        return Rr
      }(tr);
    for (let Cr = 0; Cr < Lr; Cr++)
      for (let rr = 0; rr < Lr; rr++) {
        if (1 === sr[Cr * Lr + rr] && (Kr(rr - 1, Cr) || Kr(rr + 1, Cr) || Kr(rr, Cr - 1) || Kr(rr, Cr + 1)))
          for (let tr = 0; tr < kr.length; tr += 3) {
            const pr = rr + kr[tr],
              sr = Cr + kr[tr + 1];
            if (pr >= 0 && sr >= 0 && pr < Lr && sr < Lr) {
              const rr = sr * Lr + pr;
              br[rr] = Math.min(br[rr], kr[tr + 2])
            }
          }
      }
    for (let Sr = 0; Sr < Lr * Lr; Sr++) 1 !== sr[Sr] && br[Sr] !== 1 / 0 && (rr.set(Cr, 4 * Sr), rr[4 * Sr + 3] = Math.round(255 * Math.min(1, tr + 1 - Math.sqrt(br[Sr]))))
  }
  const yr = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    qr = {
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
  const ar = 1e-6;

  function er(rr, Lr, tr, pr) {
    let {
      origin: sr,
      across: Kr,
      down: Cr,
      texture: br,
      rect: [kr, Sr, Rr, Nr],
      shade: yr
    } = pr;
    const qr = Kr.x * Cr.y - Kr.y * Cr.x;
    if (Math.abs(qr) < 1e-9) return;
    const Br = [sr.x, sr.x + Kr.x, sr.x + Cr.x, sr.x + Kr.x + Cr.x],
      er = [sr.y, sr.y + Kr.y, sr.y + Cr.y, sr.y + Kr.y + Cr.y],
      Zr = Math.max(0, Math.floor(Math.min(...Br))),
      vr = Math.min(tr - 1, Math.ceil(Math.max(...Br))),
      wr = Math.max(0, Math.floor(Math.min(...er))),
      xr = Math.min(tr - 1, Math.ceil(Math.max(...er)));
    for (let jr = wr; jr <= xr; jr++)
      for (let pr = Zr; pr <= vr; pr++) {
        const Br = pr + .5 - sr.x,
          er = jr + .5 - sr.y,
          Zr = (Br * Cr.y - er * Cr.x) / qr,
          vr = (Kr.x * er - Kr.y * Br) / qr;
        if (Zr < -ar || Zr > 1 + ar || vr < -ar || vr > 1 + ar) continue;
        const wr = jr * tr + pr;
        Lr[wr] = 1;
        const xr = kr + Math.min(Math.max(Zr, 0), 1) * (Rr - kr),
          gr = Sr + Math.min(Math.max(vr, 0), 1) * (Nr - Sr),
          cr = Math.min(br.width - 1, Math.floor(xr * br.width)),
          lr = 4 * (Math.min(br.height - 1, Math.floor(gr * br.height)) * br.width + cr),
          fr = br.pixels[lr + 3] / 255;
        if (0 === fr) continue;
        const ur = 4 * wr,
          Hr = rr[ur + 3] / 255 * (1 - fr),
          Er = fr + Hr;
        for (let Lr = 0; Lr < 3; Lr++) rr[ur + Lr] = (br.pixels[lr + Lr] * yr * fr + rr[ur + Lr] * Hr) / Er;
        rr[ur + 3] = 255 * Er
      }
  }

  function Zr(rr, Lr, tr) {
    const pr = rr.get(Lr);
    if (void 0 === pr) throw new Error(`no ${tr} was sent for ${Lr.slice(0,100)}`);
    return pr
  }
  const vr = {
      pixelsOf(rr) {
        const Lr = new OffscreenCanvas(rr.width, rr.height),
          tr = Lr.getContext("2d");
        if (!tr) throw new Error("no 2D context");
        return tr.drawImage(rr, 0, 0), rr.close(), {
          width: Lr.width,
          height: Lr.height,
          pixels: tr.getImageData(0, 0, Lr.width, Lr.height).data
        }
      },
      async encode(rr, Lr) {
        const tr = new OffscreenCanvas(Lr, Lr),
          pr = tr.getContext("2d");
        if (!pr) throw new Error("no 2D context");
        pr.putImageData(new ImageData(rr, Lr, Lr), 0, 0);
        const sr = await tr.convertToBlob();
        return new Promise(((rr, Lr) => {
          const tr = new FileReader;
          tr.onload = () => {
            rr(tr.result)
          }, tr.onerror = () => {
            var rr;
            Lr(null !== (rr = tr.error) && void 0 !== rr ? rr : new Error("the icon did not encode"))
          }, tr.readAsDataURL(sr)
        }))
      }
    },
    wr = globalThis.WorkerGlobalScope;
  void 0 !== wr && globalThis instanceof wr && function(pr, sr) {
    const Cr = new Map,
      Sr = new Map,
      Rr = (rr, Lr, tr) => {
        (async () => {
          try {
            pr.postMessage({
              type: "drawn",
              id: rr,
              url: await sr.encode(tr(), Lr)
            })
          } catch (Kr) {
            pr.postMessage({
              type: "failed",
              message: String(Kr)
            })
          }
        })()
      };
    pr.onmessage = pr => {
      let {
        data: ar
      } = pr;
      if ("texture" === ar.type) Cr.set(ar.url, sr.pixelsOf(ar.bitmap));
      else if ("model" === ar.type) Sr.set(ar.name, {
        geometry: ar.geometry,
        texture: sr.pixelsOf(ar.bitmap)
      });
      else if ("draw" === ar.type) {
        const {
          id: pr,
          top: sr,
          left: kr,
          right: Sr,
          itemType: vr,
          size: wr,
          outlineWidth: xr
        } = ar;
        Rr(pr, wr, (() => function(pr, sr, Cr, kr) {
          const Sr = Kr(Cr, kr),
            Rr = Sr * rr,
            yr = Sr * Lr,
            qr = Sr * tr,
            Br = Math.max(...sr.boxes.map((rr => rr[4]))),
            ar = Cr / 2,
            Zr = yr + (Cr - yr - yr - Br * qr) / 2,
            vr = (rr, Lr, tr) => ({
              x: ar + (rr - tr) * Rr,
              y: Zr - yr + (rr + tr) * yr + (Br - Lr) * qr
            }),
            wr = (rr, Lr, tr, pr, Kr, Cr) => ({
              origin: rr,
              across: {
                x: Lr.x - rr.x,
                y: Lr.y - rr.y
              },
              down: {
                x: tr.x - rr.x,
                y: tr.y - rr.y
              },
              texture: pr,
              rect: sr.cropFaces ? Kr : [0, 0, 1, 1],
              shade: Cr
            }),
            xr = new Uint8ClampedArray(Cr * Cr * 4),
            jr = new Uint8Array(Cr * Cr),
            gr = br;
          for (const [rr, Lr, tr, Kr, br, Nr] of sr.boxes) {
            const sr = wr(vr(Kr, br, Nr), vr(Kr, br, tr), vr(Kr, Lr, Nr), pr.right, [1 - Nr, 1 - br, 1 - tr, 1 - Lr], gr.right),
              kr = wr(vr(rr, br, Nr), vr(Kr, br, Nr), vr(rr, Lr, Nr), pr.left, [rr, 1 - br, Kr, 1 - Lr], gr.left),
              Sr = wr(vr(rr, br, tr), vr(Kr, br, tr), vr(rr, br, Nr), pr.top, [rr, tr, Kr, Nr], gr.top);
            for (const rr of [sr, kr, Sr]) er(xr, jr, Cr, rr)
          }
          return Nr(xr, Cr, kr, (rr => 1 === jr[rr])), xr
        }({
          top: Zr(Cr, sr, "texture"),
          left: Zr(Cr, kr, "texture"),
          right: Zr(Cr, Sr, "texture")
        }, function(rr) {
          return "SlabBlock" === rr ? qr : "StairsBlock" === rr ? Br : yr
        }(vr), wr, xr)))
      } else {
        const {
          id: rr,
          name: Lr,
          size: tr,
          outlineWidth: pr
        } = ar;
        Rr(rr, tr, (() => {
          const {
            geometry: rr,
            texture: sr
          } = Zr(Sr, Lr, "model");
          return kr(rr, sr, tr, pr)
        }))
      }
    }, pr.postMessage({
      type: "started"
    })
  }(globalThis, vr)
})();