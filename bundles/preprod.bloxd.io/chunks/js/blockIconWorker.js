(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        XV = __webpack_require__.e,
        PV = {},
        tV = {};
      __webpack_require__.u = function(XV) {
        return VV(XV) + (PV.hasOwnProperty(XV) ? "?" + PV[XV] : "")
      }, __webpack_require__.e = function(pV) {
        return XV(pV).catch((function(XV) {
          var fV = tV.hasOwnProperty(pV) ? tV[pV] : 4;
          if (fV < 1) {
            var IV = VV(pV);
            if (XV.message = "Loading chunk " + pV + " failed after 4 retries.\n(" + IV + ")", XV.request = IV, PV[pV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tV[pV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === XV.code) {
              var SV = __webpack_require__.miniCssF(pV);
              XV.message = XV.message.replace("Loading chunk", "Loading CSS chunk").replace(IV, SV), XV.request = SV
            }
            throw XV
          }
          return new Promise((function(VV) {
            var XV = 4 - fV + 1;
            setTimeout((function() {
              var XV = "cache-bust=" + Date.now();
              PV[pV] = XV, tV[pV] = fV - 1, VV(__webpack_require__.e(pV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(XV))
          }))
        }))
      }
    }
  })();
  const VV = Math.SQRT1_2,
    XV = Math.SQRT1_2 / 2,
    PV = Math.sqrt(3) / 2,
    tV = 2 * VV,
    pV = 2 * XV + PV;

  function fV(XV, PV) {
    const tV = PV > 0 ? PV + 1 : 0,
      fV = .6 * XV - PV / VV;
    return Math.max(0, Math.min(fV, (XV - 2 * tV) / pV))
  }
  const IV = [15, 15, 15],
    SV = {
      top: 1,
      left: .85,
      right: .7
    };

  function gV(VV, XV, PV, IV) {
    const {
      vertices: SV,
      uvs: gV,
      indices: jV,
      shades: ZV
    } = VV, bV = function(VV, XV) {
      const PV = fV(VV, XV),
        IV = tV * PV,
        SV = pV * PV;
      return {
        left: (VV - IV) / 2,
        top: (VV - SV) / 2,
        width: IV,
        height: SV
      }
    }(PV, IV), kV = new Float32Array(SV.length);
    for (let tV = 0; tV < SV.length; tV += 3) kV[tV] = bV.left + SV[tV] * bV.width, kV[tV + 1] = bV.top + SV[tV + 1] * bV.height, kV[tV + 2] = SV[tV + 2];
    const LV = new Float32Array(PV * PV).fill(-1 / 0),
      TV = new Uint8ClampedArray(PV * PV * 4),
      wV = 255 * VV.alphaCutoff;
    for (let tV = 0; tV < jV.length; tV += 3) {
      const [VV, pV, fV] = [jV[tV], jV[tV + 1], jV[tV + 2]], [IV, SV, cV] = [3 * VV, 3 * pV, 3 * fV], [bV, nV, eV, sV, YV, UV] = [kV[IV], kV[IV + 1], kV[SV], kV[SV + 1], kV[cV], kV[cV + 1]], CV = (eV - bV) * (UV - nV) - (YV - bV) * (sV - nV);
      if (Math.abs(CV) < 1e-9) continue;
      const lV = ZV[tV / 3],
        [EV, OV, FV, KV, rV, WV] = [gV[2 * VV], gV[2 * VV + 1], gV[2 * pV], gV[2 * pV + 1], gV[2 * fV], gV[2 * fV + 1]],
        dV = Math.max(0, Math.floor(Math.min(bV, eV, YV))),
        aV = Math.min(PV - 1, Math.ceil(Math.max(bV, eV, YV))),
        iV = Math.max(0, Math.floor(Math.min(nV, sV, UV))),
        zV = Math.min(PV - 1, Math.ceil(Math.max(nV, sV, UV)));
      for (let tV = iV; tV <= zV; tV++)
        for (let VV = dV; VV <= aV; VV++) {
          const [pV, fV] = [VV + .5, tV + .5], gV = ((pV - bV) * (UV - nV) - (YV - bV) * (fV - nV)) / CV, jV = ((eV - bV) * (fV - nV) - (pV - bV) * (sV - nV)) / CV, ZV = 1 - gV - jV;
          if (ZV < 0 || gV < 0 || jV < 0) continue;
          const dV = ZV * kV[IV + 2] + gV * kV[SV + 2] + jV * kV[cV + 2],
            aV = tV * PV + VV;
          if (dV <= LV[aV]) continue;
          const iV = Math.max(0, Math.min(XV.width - 1, Math.floor((ZV * EV + gV * FV + jV * rV) * XV.width))),
            zV = 4 * (Math.max(0, Math.min(XV.height - 1, Math.floor((ZV * OV + gV * KV + jV * WV) * XV.height))) * XV.width + iV);
          XV.pixels[zV + 3] < wV || (LV[aV] = dV, TV[4 * aV] = XV.pixels[zV] * lV, TV[4 * aV + 1] = XV.pixels[zV + 1] * lV, TV[4 * aV + 2] = XV.pixels[zV + 2] * lV, TV[4 * aV + 3] = 255)
        }
    }
    return cV(TV, PV, IV), TV
  }
  let jV = NaN,
    ZV = new Int32Array(0);

  function cV(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XV => 0 !== VV[4 * XV + 3];
    const pV = new Uint8Array(XV * XV);
    for (let IV = 0; IV < XV * XV; IV++) pV[IV] = tV(IV) ? 1 : 0;
    const fV = (VV, PV) => VV >= 0 && PV >= 0 && VV < XV && PV < XV && 0 === pV[PV * XV + VV],
      SV = new Float32Array(XV * XV).fill(1 / 0),
      gV = function(VV) {
        if (VV !== jV) {
          const XV = Math.ceil(VV + 1),
            PV = [];
          for (let tV = -XV; tV <= XV; tV++)
            for (let pV = -XV; pV <= XV; pV++) {
              const XV = pV * pV + tV * tV;
              XV > 0 && XV < (VV + 1) ** 2 && PV.push(pV, tV, XV)
            }
          jV = VV, ZV = Int32Array.from(PV)
        }
        return ZV
      }(PV);
    for (let IV = 0; IV < XV; IV++)
      for (let VV = 0; VV < XV; VV++) {
        if (1 === pV[IV * XV + VV] && (fV(VV - 1, IV) || fV(VV + 1, IV) || fV(VV, IV - 1) || fV(VV, IV + 1)))
          for (let PV = 0; PV < gV.length; PV += 3) {
            const tV = VV + gV[PV],
              pV = IV + gV[PV + 1];
            if (tV >= 0 && pV >= 0 && tV < XV && pV < XV) {
              const VV = pV * XV + tV;
              SV[VV] = Math.min(SV[VV], gV[PV + 2])
            }
          }
      }
    for (let jV = 0; jV < XV * XV; jV++) 1 !== pV[jV] && SV[jV] !== 1 / 0 && (VV.set(IV, 4 * jV), VV[4 * jV + 3] = Math.round(255 * Math.min(1, PV + 1 - Math.sqrt(SV[jV]))))
  }
  const bV = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    kV = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    LV = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const TV = 1e-6;

  function wV(VV, XV, PV, tV) {
    let {
      origin: pV,
      across: fV,
      down: IV,
      texture: SV,
      rect: [gV, jV, ZV, cV],
      shade: bV
    } = tV;
    const kV = fV.x * IV.y - fV.y * IV.x;
    if (Math.abs(kV) < 1e-9) return;
    const LV = [pV.x, pV.x + fV.x, pV.x + IV.x, pV.x + fV.x + IV.x],
      wV = [pV.y, pV.y + fV.y, pV.y + IV.y, pV.y + fV.y + IV.y],
      nV = Math.max(0, Math.floor(Math.min(...LV))),
      eV = Math.min(PV - 1, Math.ceil(Math.max(...LV))),
      sV = Math.max(0, Math.floor(Math.min(...wV))),
      YV = Math.min(PV - 1, Math.ceil(Math.max(...wV)));
    for (let UV = sV; UV <= YV; UV++)
      for (let tV = nV; tV <= eV; tV++) {
        const LV = tV + .5 - pV.x,
          wV = UV + .5 - pV.y,
          nV = (LV * IV.y - wV * IV.x) / kV,
          eV = (fV.x * wV - fV.y * LV) / kV;
        if (nV < -TV || nV > 1 + TV || eV < -TV || eV > 1 + TV) continue;
        const sV = UV * PV + tV;
        XV[sV] = 1;
        const YV = gV + Math.min(Math.max(nV, 0), 1) * (ZV - gV),
          CV = jV + Math.min(Math.max(eV, 0), 1) * (cV - jV),
          lV = Math.min(SV.width - 1, Math.floor(YV * SV.width)),
          EV = 4 * (Math.min(SV.height - 1, Math.floor(CV * SV.height)) * SV.width + lV),
          OV = SV.pixels[EV + 3] / 255;
        if (0 === OV) continue;
        const FV = 4 * sV,
          KV = VV[FV + 3] / 255 * (1 - OV),
          rV = OV + KV;
        for (let XV = 0; XV < 3; XV++) VV[FV + XV] = (SV.pixels[EV + XV] * bV * OV + VV[FV + XV] * KV) / rV;
        VV[FV + 3] = 255 * rV
      }
  }

  function nV(VV, XV, PV) {
    const tV = VV.get(XV);
    if (void 0 === tV) throw new Error(`no ${PV} was sent for ${XV.slice(0,100)}`);
    return tV
  }
  const eV = {
      pixelsOf(VV) {
        const XV = new OffscreenCanvas(VV.width, VV.height),
          PV = XV.getContext("2d");
        if (!PV) throw new Error("no 2D context");
        return PV.drawImage(VV, 0, 0), VV.close(), {
          width: XV.width,
          height: XV.height,
          pixels: PV.getImageData(0, 0, XV.width, XV.height).data
        }
      },
      async encode(VV, XV) {
        const PV = new OffscreenCanvas(XV, XV),
          tV = PV.getContext("2d");
        if (!tV) throw new Error("no 2D context");
        tV.putImageData(new ImageData(VV, XV, XV), 0, 0);
        const pV = await PV.convertToBlob();
        return new Promise(((VV, XV) => {
          const PV = new FileReader;
          PV.onload = () => {
            VV(PV.result)
          }, PV.onerror = () => {
            var VV;
            XV(null !== (VV = PV.error) && void 0 !== VV ? VV : new Error("the icon did not encode"))
          }, PV.readAsDataURL(pV)
        }))
      }
    },
    sV = globalThis.WorkerGlobalScope;
  void 0 !== sV && globalThis instanceof sV && function(tV, pV) {
    const IV = new Map,
      jV = new Map,
      ZV = (VV, XV, PV) => {
        (async () => {
          try {
            tV.postMessage({
              type: "drawn",
              id: VV,
              url: await pV.encode(PV(), XV)
            })
          } catch (fV) {
            tV.postMessage({
              type: "failed",
              message: String(fV)
            })
          }
        })()
      };
    tV.onmessage = tV => {
      let {
        data: TV
      } = tV;
      if ("texture" === TV.type) IV.set(TV.url, pV.pixelsOf(TV.bitmap));
      else if ("model" === TV.type) jV.set(TV.name, {
        geometry: TV.geometry,
        texture: pV.pixelsOf(TV.bitmap)
      });
      else if ("draw" === TV.type) {
        const {
          id: tV,
          top: pV,
          left: gV,
          right: jV,
          itemType: eV,
          size: sV,
          outlineWidth: YV
        } = TV;
        ZV(tV, sV, (() => function(tV, pV, IV, gV) {
          const jV = fV(IV, gV),
            ZV = jV * VV,
            bV = jV * XV,
            kV = jV * PV,
            LV = Math.max(...pV.boxes.map((VV => VV[4]))),
            TV = IV / 2,
            nV = bV + (IV - bV - bV - LV * kV) / 2,
            eV = (VV, XV, PV) => ({
              x: TV + (VV - PV) * ZV,
              y: nV - bV + (VV + PV) * bV + (LV - XV) * kV
            }),
            sV = (VV, XV, PV, tV, fV, IV) => ({
              origin: VV,
              across: {
                x: XV.x - VV.x,
                y: XV.y - VV.y
              },
              down: {
                x: PV.x - VV.x,
                y: PV.y - VV.y
              },
              texture: tV,
              rect: pV.cropFaces ? fV : [0, 0, 1, 1],
              shade: IV
            }),
            YV = new Uint8ClampedArray(IV * IV * 4),
            UV = new Uint8Array(IV * IV),
            CV = SV;
          for (const [VV, XV, PV, fV, SV, cV] of pV.boxes) {
            const pV = sV(eV(fV, SV, cV), eV(fV, SV, PV), eV(fV, XV, cV), tV.right, [1 - cV, 1 - SV, 1 - PV, 1 - XV], CV.right),
              gV = sV(eV(VV, SV, cV), eV(fV, SV, cV), eV(VV, XV, cV), tV.left, [VV, 1 - SV, fV, 1 - XV], CV.left),
              jV = sV(eV(VV, SV, PV), eV(fV, SV, PV), eV(VV, SV, cV), tV.top, [VV, PV, fV, cV], CV.top);
            for (const VV of [pV, gV, jV]) wV(YV, UV, IV, VV)
          }
          return cV(YV, IV, gV, (VV => 1 === UV[VV])), YV
        }({
          top: nV(IV, pV, "texture"),
          left: nV(IV, gV, "texture"),
          right: nV(IV, jV, "texture")
        }, function(VV) {
          return "SlabBlock" === VV ? kV : "StairsBlock" === VV ? LV : bV
        }(eV), sV, YV)))
      } else {
        const {
          id: VV,
          name: XV,
          size: PV,
          outlineWidth: tV
        } = TV;
        ZV(VV, PV, (() => {
          const {
            geometry: VV,
            texture: pV
          } = nV(jV, XV, "model");
          return gV(VV, pV, PV, tV)
        }))
      }
    }, tV.postMessage({
      type: "started"
    })
  }(globalThis, eV)
})();