(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var DD = __webpack_require__.u,
        JD = __webpack_require__.e,
        FD = {},
        kD = {};
      __webpack_require__.u = function(JD) {
        return DD(JD) + (FD.hasOwnProperty(JD) ? "?" + FD[JD] : "")
      }, __webpack_require__.e = function(sD) {
        return JD(sD).catch((function(JD) {
          var UD = kD.hasOwnProperty(sD) ? kD[sD] : 4;
          if (UD < 1) {
            var xD = DD(sD);
            if (JD.message = "Loading chunk " + sD + " failed after 4 retries.\n(" + xD + ")", JD.request = xD, FD[sD] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kD[sD]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JD.code) {
              var dD = __webpack_require__.miniCssF(sD);
              JD.message = JD.message.replace("Loading chunk", "Loading CSS chunk").replace(xD, dD), JD.request = dD, "function" === typeof reportError ? reportError(JD) : console.error(JD);
              var uD = [];
              return __webpack_require__.f.j(sD, uD), Promise.all(uD)
            }
            throw JD
          }
          return new Promise((function(DD) {
            var JD = 4 - UD + 1;
            setTimeout((function() {
              var JD = "cache-bust=" + Date.now();
              FD[sD] = JD, kD[sD] = UD - 1, DD(__webpack_require__.e(sD))
            }), function(DD) {
              return 500 * Math.pow(2, DD)
            }(JD))
          }))
        }))
      }
    }
  })();
  const DD = Math.SQRT1_2,
    JD = Math.SQRT1_2 / 2,
    FD = Math.sqrt(3) / 2,
    kD = 2 * DD,
    sD = 2 * JD + FD;

  function UD(JD, FD) {
    const kD = FD > 0 ? FD + 1 : 0,
      UD = .6 * JD - FD / DD;
    return Math.max(0, Math.min(UD, (JD - 2 * kD) / sD))
  }
  const xD = [15, 15, 15],
    dD = {
      top: 1,
      left: .85,
      right: .7
    };

  function uD(DD, JD, FD, xD) {
    const {
      vertices: dD,
      uvs: uD,
      indices: pD,
      shades: zD
    } = DD, tD = function(DD, JD) {
      const FD = UD(DD, JD),
        xD = kD * FD,
        dD = sD * FD;
      return {
        left: (DD - xD) / 2,
        top: (DD - dD) / 2,
        width: xD,
        height: dD
      }
    }(FD, xD), eD = new Float32Array(dD.length);
    for (let kD = 0; kD < dD.length; kD += 3) eD[kD] = tD.left + dD[kD] * tD.width, eD[kD + 1] = tD.top + dD[kD + 1] * tD.height, eD[kD + 2] = dD[kD + 2];
    const yD = new Float32Array(FD * FD).fill(-1 / 0),
      hD = new Uint8ClampedArray(FD * FD * 4),
      rD = 255 * DD.alphaCutoff;
    for (let kD = 0; kD < pD.length; kD += 3) {
      const [DD, sD, UD] = [pD[kD], pD[kD + 1], pD[kD + 2]], [xD, dD, jD] = [3 * DD, 3 * sD, 3 * UD], [tD, GD, BD, LD, SD, fD] = [eD[xD], eD[xD + 1], eD[dD], eD[dD + 1], eD[jD], eD[jD + 1]], nD = (BD - tD) * (fD - GD) - (SD - tD) * (LD - GD);
      if (Math.abs(nD) < 1e-9) continue;
      const qD = zD[kD / 3],
        [ID, cD, CD, ZD, VD, bD] = [uD[2 * DD], uD[2 * DD + 1], uD[2 * sD], uD[2 * sD + 1], uD[2 * UD], uD[2 * UD + 1]],
        TD = Math.max(0, Math.floor(Math.min(tD, BD, SD))),
        iD = Math.min(FD - 1, Math.ceil(Math.max(tD, BD, SD))),
        mD = Math.max(0, Math.floor(Math.min(GD, LD, fD))),
        KD = Math.min(FD - 1, Math.ceil(Math.max(GD, LD, fD)));
      for (let kD = mD; kD <= KD; kD++)
        for (let DD = TD; DD <= iD; DD++) {
          const [sD, UD] = [DD + .5, kD + .5], uD = ((sD - tD) * (fD - GD) - (SD - tD) * (UD - GD)) / nD, pD = ((BD - tD) * (UD - GD) - (sD - tD) * (LD - GD)) / nD, zD = 1 - uD - pD;
          if (zD < 0 || uD < 0 || pD < 0) continue;
          const TD = zD * eD[xD + 2] + uD * eD[dD + 2] + pD * eD[jD + 2],
            iD = kD * FD + DD;
          if (TD <= yD[iD]) continue;
          const mD = Math.max(0, Math.min(JD.width - 1, Math.floor((zD * ID + uD * CD + pD * VD) * JD.width))),
            KD = 4 * (Math.max(0, Math.min(JD.height - 1, Math.floor((zD * cD + uD * ZD + pD * bD) * JD.height))) * JD.width + mD);
          JD.pixels[KD + 3] < rD || (yD[iD] = TD, hD[4 * iD] = JD.pixels[KD] * qD, hD[4 * iD + 1] = JD.pixels[KD + 1] * qD, hD[4 * iD + 2] = JD.pixels[KD + 2] * qD, hD[4 * iD + 3] = 255)
        }
    }
    return jD(hD, FD, xD), hD
  }
  let pD = NaN,
    zD = new Int32Array(0);

  function jD(DD, JD, FD) {
    let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JD => 0 !== DD[4 * JD + 3];
    const sD = new Uint8Array(JD * JD);
    for (let xD = 0; xD < JD * JD; xD++) sD[xD] = kD(xD) ? 1 : 0;
    const UD = (DD, FD) => DD >= 0 && FD >= 0 && DD < JD && FD < JD && 0 === sD[FD * JD + DD],
      dD = new Float32Array(JD * JD).fill(1 / 0),
      uD = function(DD) {
        if (DD !== pD) {
          const JD = Math.ceil(DD + 1),
            FD = [];
          for (let kD = -JD; kD <= JD; kD++)
            for (let sD = -JD; sD <= JD; sD++) {
              const JD = sD * sD + kD * kD;
              JD > 0 && JD < (DD + 1) ** 2 && FD.push(sD, kD, JD)
            }
          pD = DD, zD = Int32Array.from(FD)
        }
        return zD
      }(FD);
    for (let xD = 0; xD < JD; xD++)
      for (let DD = 0; DD < JD; DD++) {
        if (1 === sD[xD * JD + DD] && (UD(DD - 1, xD) || UD(DD + 1, xD) || UD(DD, xD - 1) || UD(DD, xD + 1)))
          for (let FD = 0; FD < uD.length; FD += 3) {
            const kD = DD + uD[FD],
              sD = xD + uD[FD + 1];
            if (kD >= 0 && sD >= 0 && kD < JD && sD < JD) {
              const DD = sD * JD + kD;
              dD[DD] = Math.min(dD[DD], uD[FD + 2])
            }
          }
      }
    for (let pD = 0; pD < JD * JD; pD++) 1 !== sD[pD] && dD[pD] !== 1 / 0 && (DD.set(xD, 4 * pD), DD[4 * pD + 3] = Math.round(255 * Math.min(1, FD + 1 - Math.sqrt(dD[pD]))))
  }
  const tD = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    eD = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    yD = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const hD = 1e-6;

  function rD(DD, JD, FD, kD) {
    let {
      origin: sD,
      across: UD,
      down: xD,
      texture: dD,
      rect: [uD, pD, zD, jD],
      shade: tD
    } = kD;
    const eD = UD.x * xD.y - UD.y * xD.x;
    if (Math.abs(eD) < 1e-9) return;
    const yD = [sD.x, sD.x + UD.x, sD.x + xD.x, sD.x + UD.x + xD.x],
      rD = [sD.y, sD.y + UD.y, sD.y + xD.y, sD.y + UD.y + xD.y],
      GD = Math.max(0, Math.floor(Math.min(...yD))),
      BD = Math.min(FD - 1, Math.ceil(Math.max(...yD))),
      LD = Math.max(0, Math.floor(Math.min(...rD))),
      SD = Math.min(FD - 1, Math.ceil(Math.max(...rD)));
    for (let fD = LD; fD <= SD; fD++)
      for (let kD = GD; kD <= BD; kD++) {
        const yD = kD + .5 - sD.x,
          rD = fD + .5 - sD.y,
          GD = (yD * xD.y - rD * xD.x) / eD,
          BD = (UD.x * rD - UD.y * yD) / eD;
        if (GD < -hD || GD > 1 + hD || BD < -hD || BD > 1 + hD) continue;
        const LD = fD * FD + kD;
        JD[LD] = 1;
        const SD = uD + Math.min(Math.max(GD, 0), 1) * (zD - uD),
          nD = pD + Math.min(Math.max(BD, 0), 1) * (jD - pD),
          qD = Math.min(dD.width - 1, Math.floor(SD * dD.width)),
          ID = 4 * (Math.min(dD.height - 1, Math.floor(nD * dD.height)) * dD.width + qD),
          cD = dD.pixels[ID + 3] / 255;
        if (0 === cD) continue;
        const CD = 4 * LD,
          ZD = DD[CD + 3] / 255 * (1 - cD),
          VD = cD + ZD;
        for (let JD = 0; JD < 3; JD++) DD[CD + JD] = (dD.pixels[ID + JD] * tD * cD + DD[CD + JD] * ZD) / VD;
        DD[CD + 3] = 255 * VD
      }
  }

  function GD(DD, JD, FD) {
    const kD = DD.get(JD);
    if (void 0 === kD) throw new Error(`no ${FD} was sent for ${JD.slice(0,100)}`);
    return kD
  }
  const BD = {
      pixelsOf(DD) {
        const JD = new OffscreenCanvas(DD.width, DD.height),
          FD = JD.getContext("2d");
        if (!FD) throw new Error("no 2D context");
        return FD.drawImage(DD, 0, 0), DD.close(), {
          width: JD.width,
          height: JD.height,
          pixels: FD.getImageData(0, 0, JD.width, JD.height).data
        }
      },
      async encode(DD, JD) {
        const FD = new OffscreenCanvas(JD, JD),
          kD = FD.getContext("2d");
        if (!kD) throw new Error("no 2D context");
        kD.putImageData(new ImageData(DD, JD, JD), 0, 0);
        const sD = await FD.convertToBlob();
        return new Promise(((DD, JD) => {
          const FD = new FileReader;
          FD.onload = () => {
            DD(FD.result)
          }, FD.onerror = () => {
            var DD;
            JD(null !== (DD = FD.error) && void 0 !== DD ? DD : new Error("the icon did not encode"))
          }, FD.readAsDataURL(sD)
        }))
      }
    },
    LD = globalThis.WorkerGlobalScope;
  void 0 !== LD && globalThis instanceof LD && function(kD, sD) {
    const xD = new Map,
      pD = new Map,
      zD = (DD, JD, FD) => {
        (async () => {
          try {
            kD.postMessage({
              type: "drawn",
              id: DD,
              url: await sD.encode(FD(), JD)
            })
          } catch (UD) {
            kD.postMessage({
              type: "failed",
              message: String(UD)
            })
          }
        })()
      };
    kD.onmessage = kD => {
      let {
        data: hD
      } = kD;
      if ("texture" === hD.type) xD.set(hD.url, sD.pixelsOf(hD.bitmap));
      else if ("model" === hD.type) pD.set(hD.name, {
        geometry: hD.geometry,
        texture: sD.pixelsOf(hD.bitmap)
      });
      else if ("draw" === hD.type) {
        const {
          id: kD,
          top: sD,
          left: uD,
          right: pD,
          itemType: BD,
          size: LD,
          outlineWidth: SD
        } = hD;
        zD(kD, LD, (() => function(kD, sD, xD, uD) {
          const pD = UD(xD, uD),
            zD = pD * DD,
            tD = pD * JD,
            eD = pD * FD,
            yD = Math.max(...sD.boxes.map((DD => DD[4]))),
            hD = xD / 2,
            GD = tD + (xD - tD - tD - yD * eD) / 2,
            BD = (DD, JD, FD) => ({
              x: hD + (DD - FD) * zD,
              y: GD - tD + (DD + FD) * tD + (yD - JD) * eD
            }),
            LD = (DD, JD, FD, kD, UD, xD) => ({
              origin: DD,
              across: {
                x: JD.x - DD.x,
                y: JD.y - DD.y
              },
              down: {
                x: FD.x - DD.x,
                y: FD.y - DD.y
              },
              texture: kD,
              rect: sD.cropFaces ? UD : [0, 0, 1, 1],
              shade: xD
            }),
            SD = new Uint8ClampedArray(xD * xD * 4),
            fD = new Uint8Array(xD * xD),
            nD = dD;
          for (const [DD, JD, FD, UD, dD, jD] of sD.boxes) {
            const sD = LD(BD(UD, dD, jD), BD(UD, dD, FD), BD(UD, JD, jD), kD.right, [1 - jD, 1 - dD, 1 - FD, 1 - JD], nD.right),
              uD = LD(BD(DD, dD, jD), BD(UD, dD, jD), BD(DD, JD, jD), kD.left, [DD, 1 - dD, UD, 1 - JD], nD.left),
              pD = LD(BD(DD, dD, FD), BD(UD, dD, FD), BD(DD, dD, jD), kD.top, [DD, FD, UD, jD], nD.top);
            for (const DD of [sD, uD, pD]) rD(SD, fD, xD, DD)
          }
          return jD(SD, xD, uD, (DD => 1 === fD[DD])), SD
        }({
          top: GD(xD, sD, "texture"),
          left: GD(xD, uD, "texture"),
          right: GD(xD, pD, "texture")
        }, function(DD) {
          return "SlabBlock" === DD ? eD : "StairsBlock" === DD ? yD : tD
        }(BD), LD, SD)))
      } else {
        const {
          id: DD,
          name: JD,
          size: FD,
          outlineWidth: kD
        } = hD;
        zD(DD, FD, (() => {
          const {
            geometry: DD,
            texture: sD
          } = GD(pD, JD, "model");
          return uD(DD, sD, FD, kD)
        }))
      }
    }, kD.postMessage({
      type: "started"
    })
  }(globalThis, BD)
})();