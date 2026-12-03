(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        uU = __webpack_require__.e,
        FU = {},
        tU = {};
      __webpack_require__.u = function(uU) {
        return UU(uU) + (FU.hasOwnProperty(uU) ? "?" + FU[uU] : "")
      }, __webpack_require__.e = function(aU) {
        return uU(aU).catch((function(uU) {
          var gU = tU.hasOwnProperty(aU) ? tU[aU] : 4;
          if (gU < 1) {
            var pU = UU(aU);
            if (uU.message = "Loading chunk " + aU + " failed after 4 retries.\n(" + pU + ")", uU.request = pU, FU[aU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tU[aU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === uU.code) {
              var nU = __webpack_require__.miniCssF(aU);
              uU.message = uU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, nU), uU.request = nU, "function" === typeof reportError ? reportError(uU) : console.error(uU);
              var NU = [];
              return __webpack_require__.f.j(aU, NU), Promise.all(NU)
            }
            throw uU
          }
          return new Promise((function(UU) {
            var uU = 4 - gU + 1;
            setTimeout((function() {
              var uU = "cache-bust=" + Date.now();
              FU[aU] = uU, tU[aU] = gU - 1, UU(__webpack_require__.e(aU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(uU))
          }))
        }))
      }
    }
  })();
  const UU = Math.SQRT1_2,
    uU = Math.SQRT1_2 / 2,
    FU = Math.sqrt(3) / 2,
    tU = 2 * UU,
    aU = 2 * uU + FU;

  function gU(uU, FU) {
    const tU = FU > 0 ? FU + 1 : 0,
      gU = .6 * uU - FU / UU;
    return Math.max(0, Math.min(gU, (uU - 2 * tU) / aU))
  }
  const pU = [15, 15, 15],
    nU = {
      top: 1,
      left: .85,
      right: .7
    };

  function NU(UU, uU, FU, pU) {
    const {
      vertices: nU,
      uvs: NU,
      indices: dU,
      shades: AU
    } = UU, WU = function(UU, uU) {
      const FU = gU(UU, uU),
        pU = tU * FU,
        nU = aU * FU;
      return {
        left: (UU - pU) / 2,
        top: (UU - nU) / 2,
        width: pU,
        height: nU
      }
    }(FU, pU), KU = new Float32Array(nU.length);
    for (let tU = 0; tU < nU.length; tU += 3) KU[tU] = WU.left + nU[tU] * WU.width, KU[tU + 1] = WU.top + nU[tU + 1] * WU.height, KU[tU + 2] = nU[tU + 2];
    const xU = new Float32Array(FU * FU).fill(-1 / 0),
      LU = new Uint8ClampedArray(FU * FU * 4),
      eU = 255 * UU.alphaCutoff;
    for (let tU = 0; tU < dU.length; tU += 3) {
      const [UU, aU, gU] = [dU[tU], dU[tU + 1], dU[tU + 2]], [pU, nU, oU] = [3 * UU, 3 * aU, 3 * gU], [WU, bU, qU, CU, vU, iU] = [KU[pU], KU[pU + 1], KU[nU], KU[nU + 1], KU[oU], KU[oU + 1]], sU = (qU - WU) * (iU - bU) - (vU - WU) * (CU - bU);
      if (Math.abs(sU) < 1e-9) continue;
      const GU = AU[tU / 3],
        [PU, hU, EU, yU, cU, zU] = [NU[2 * UU], NU[2 * UU + 1], NU[2 * aU], NU[2 * aU + 1], NU[2 * gU], NU[2 * gU + 1]],
        JU = Math.max(0, Math.floor(Math.min(WU, qU, vU))),
        SU = Math.min(FU - 1, Math.ceil(Math.max(WU, qU, vU))),
        ZU = Math.max(0, Math.floor(Math.min(bU, CU, iU))),
        jU = Math.min(FU - 1, Math.ceil(Math.max(bU, CU, iU)));
      for (let tU = ZU; tU <= jU; tU++)
        for (let UU = JU; UU <= SU; UU++) {
          const [aU, gU] = [UU + .5, tU + .5], NU = ((aU - WU) * (iU - bU) - (vU - WU) * (gU - bU)) / sU, dU = ((qU - WU) * (gU - bU) - (aU - WU) * (CU - bU)) / sU, AU = 1 - NU - dU;
          if (AU < 0 || NU < 0 || dU < 0) continue;
          const JU = AU * KU[pU + 2] + NU * KU[nU + 2] + dU * KU[oU + 2],
            SU = tU * FU + UU;
          if (JU <= xU[SU]) continue;
          const ZU = Math.max(0, Math.min(uU.width - 1, Math.floor((AU * PU + NU * EU + dU * cU) * uU.width))),
            jU = 4 * (Math.max(0, Math.min(uU.height - 1, Math.floor((AU * hU + NU * yU + dU * zU) * uU.height))) * uU.width + ZU);
          uU.pixels[jU + 3] < eU || (xU[SU] = JU, LU[4 * SU] = uU.pixels[jU] * GU, LU[4 * SU + 1] = uU.pixels[jU + 1] * GU, LU[4 * SU + 2] = uU.pixels[jU + 2] * GU, LU[4 * SU + 3] = 255)
        }
    }
    return oU(LU, FU, pU), LU
  }
  let dU = NaN,
    AU = new Int32Array(0);

  function oU(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uU => 0 !== UU[4 * uU + 3];
    const aU = new Uint8Array(uU * uU);
    for (let pU = 0; pU < uU * uU; pU++) aU[pU] = tU(pU) ? 1 : 0;
    const gU = (UU, FU) => UU >= 0 && FU >= 0 && UU < uU && FU < uU && 0 === aU[FU * uU + UU],
      nU = new Float32Array(uU * uU).fill(1 / 0),
      NU = function(UU) {
        if (UU !== dU) {
          const uU = Math.ceil(UU + 1),
            FU = [];
          for (let tU = -uU; tU <= uU; tU++)
            for (let aU = -uU; aU <= uU; aU++) {
              const uU = aU * aU + tU * tU;
              uU > 0 && uU < (UU + 1) ** 2 && FU.push(aU, tU, uU)
            }
          dU = UU, AU = Int32Array.from(FU)
        }
        return AU
      }(FU);
    for (let pU = 0; pU < uU; pU++)
      for (let UU = 0; UU < uU; UU++) {
        if (1 === aU[pU * uU + UU] && (gU(UU - 1, pU) || gU(UU + 1, pU) || gU(UU, pU - 1) || gU(UU, pU + 1)))
          for (let FU = 0; FU < NU.length; FU += 3) {
            const tU = UU + NU[FU],
              aU = pU + NU[FU + 1];
            if (tU >= 0 && aU >= 0 && tU < uU && aU < uU) {
              const UU = aU * uU + tU;
              nU[UU] = Math.min(nU[UU], NU[FU + 2])
            }
          }
      }
    for (let dU = 0; dU < uU * uU; dU++) 1 !== aU[dU] && nU[dU] !== 1 / 0 && (UU.set(pU, 4 * dU), UU[4 * dU + 3] = Math.round(255 * Math.min(1, FU + 1 - Math.sqrt(nU[dU]))))
  }
  const WU = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    KU = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    xU = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const LU = 1e-6;

  function eU(UU, uU, FU, tU) {
    let {
      origin: aU,
      across: gU,
      down: pU,
      texture: nU,
      rect: [NU, dU, AU, oU],
      shade: WU
    } = tU;
    const KU = gU.x * pU.y - gU.y * pU.x;
    if (Math.abs(KU) < 1e-9) return;
    const xU = [aU.x, aU.x + gU.x, aU.x + pU.x, aU.x + gU.x + pU.x],
      eU = [aU.y, aU.y + gU.y, aU.y + pU.y, aU.y + gU.y + pU.y],
      bU = Math.max(0, Math.floor(Math.min(...xU))),
      qU = Math.min(FU - 1, Math.ceil(Math.max(...xU))),
      CU = Math.max(0, Math.floor(Math.min(...eU))),
      vU = Math.min(FU - 1, Math.ceil(Math.max(...eU)));
    for (let iU = CU; iU <= vU; iU++)
      for (let tU = bU; tU <= qU; tU++) {
        const xU = tU + .5 - aU.x,
          eU = iU + .5 - aU.y,
          bU = (xU * pU.y - eU * pU.x) / KU,
          qU = (gU.x * eU - gU.y * xU) / KU;
        if (bU < -LU || bU > 1 + LU || qU < -LU || qU > 1 + LU) continue;
        const CU = iU * FU + tU;
        uU[CU] = 1;
        const vU = NU + Math.min(Math.max(bU, 0), 1) * (AU - NU),
          sU = dU + Math.min(Math.max(qU, 0), 1) * (oU - dU),
          GU = Math.min(nU.width - 1, Math.floor(vU * nU.width)),
          PU = 4 * (Math.min(nU.height - 1, Math.floor(sU * nU.height)) * nU.width + GU),
          hU = nU.pixels[PU + 3] / 255;
        if (0 === hU) continue;
        const EU = 4 * CU,
          yU = UU[EU + 3] / 255 * (1 - hU),
          cU = hU + yU;
        for (let uU = 0; uU < 3; uU++) UU[EU + uU] = (nU.pixels[PU + uU] * WU * hU + UU[EU + uU] * yU) / cU;
        UU[EU + 3] = 255 * cU
      }
  }

  function bU(UU, uU, FU) {
    const tU = UU.get(uU);
    if (void 0 === tU) throw new Error(`no ${FU} was sent for ${uU.slice(0,100)}`);
    return tU
  }
  const qU = {
      pixelsOf(UU) {
        const uU = new OffscreenCanvas(UU.width, UU.height),
          FU = uU.getContext("2d");
        if (!FU) throw new Error("no 2D context");
        return FU.drawImage(UU, 0, 0), UU.close(), {
          width: uU.width,
          height: uU.height,
          pixels: FU.getImageData(0, 0, uU.width, uU.height).data
        }
      },
      async encode(UU, uU) {
        const FU = new OffscreenCanvas(uU, uU),
          tU = FU.getContext("2d");
        if (!tU) throw new Error("no 2D context");
        tU.putImageData(new ImageData(UU, uU, uU), 0, 0);
        const aU = await FU.convertToBlob();
        return new Promise(((UU, uU) => {
          const FU = new FileReader;
          FU.onload = () => {
            UU(FU.result)
          }, FU.onerror = () => {
            var UU;
            uU(null !== (UU = FU.error) && void 0 !== UU ? UU : new Error("the icon did not encode"))
          }, FU.readAsDataURL(aU)
        }))
      }
    },
    CU = globalThis.WorkerGlobalScope;
  void 0 !== CU && globalThis instanceof CU && function(tU, aU) {
    const pU = new Map,
      dU = new Map,
      AU = (UU, uU, FU) => {
        (async () => {
          try {
            tU.postMessage({
              type: "drawn",
              id: UU,
              url: await aU.encode(FU(), uU)
            })
          } catch (gU) {
            tU.postMessage({
              type: "failed",
              message: String(gU)
            })
          }
        })()
      };
    tU.onmessage = tU => {
      let {
        data: LU
      } = tU;
      if ("texture" === LU.type) pU.set(LU.url, aU.pixelsOf(LU.bitmap));
      else if ("model" === LU.type) dU.set(LU.name, {
        geometry: LU.geometry,
        texture: aU.pixelsOf(LU.bitmap)
      });
      else if ("draw" === LU.type) {
        const {
          id: tU,
          top: aU,
          left: NU,
          right: dU,
          itemType: qU,
          size: CU,
          outlineWidth: vU
        } = LU;
        AU(tU, CU, (() => function(tU, aU, pU, NU) {
          const dU = gU(pU, NU),
            AU = dU * UU,
            WU = dU * uU,
            KU = dU * FU,
            xU = Math.max(...aU.boxes.map((UU => UU[4]))),
            LU = pU / 2,
            bU = WU + (pU - WU - WU - xU * KU) / 2,
            qU = (UU, uU, FU) => ({
              x: LU + (UU - FU) * AU,
              y: bU - WU + (UU + FU) * WU + (xU - uU) * KU
            }),
            CU = (UU, uU, FU, tU, gU, pU) => ({
              origin: UU,
              across: {
                x: uU.x - UU.x,
                y: uU.y - UU.y
              },
              down: {
                x: FU.x - UU.x,
                y: FU.y - UU.y
              },
              texture: tU,
              rect: aU.cropFaces ? gU : [0, 0, 1, 1],
              shade: pU
            }),
            vU = new Uint8ClampedArray(pU * pU * 4),
            iU = new Uint8Array(pU * pU),
            sU = nU;
          for (const [UU, uU, FU, gU, nU, oU] of aU.boxes) {
            const aU = CU(qU(gU, nU, oU), qU(gU, nU, FU), qU(gU, uU, oU), tU.right, [1 - oU, 1 - nU, 1 - FU, 1 - uU], sU.right),
              NU = CU(qU(UU, nU, oU), qU(gU, nU, oU), qU(UU, uU, oU), tU.left, [UU, 1 - nU, gU, 1 - uU], sU.left),
              dU = CU(qU(UU, nU, FU), qU(gU, nU, FU), qU(UU, nU, oU), tU.top, [UU, FU, gU, oU], sU.top);
            for (const UU of [aU, NU, dU]) eU(vU, iU, pU, UU)
          }
          return oU(vU, pU, NU, (UU => 1 === iU[UU])), vU
        }({
          top: bU(pU, aU, "texture"),
          left: bU(pU, NU, "texture"),
          right: bU(pU, dU, "texture")
        }, function(UU) {
          return "SlabBlock" === UU ? KU : "StairsBlock" === UU ? xU : WU
        }(qU), CU, vU)))
      } else {
        const {
          id: UU,
          name: uU,
          size: FU,
          outlineWidth: tU
        } = LU;
        AU(UU, FU, (() => {
          const {
            geometry: UU,
            texture: aU
          } = bU(dU, uU, "model");
          return NU(UU, aU, FU, tU)
        }))
      }
    }, tU.postMessage({
      type: "started"
    })
  }(globalThis, qU)
})();