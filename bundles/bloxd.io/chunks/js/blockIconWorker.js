(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        yO = __webpack_require__.e,
        EO = {},
        kO = {};
      __webpack_require__.u = function(yO) {
        return OO(yO) + (EO.hasOwnProperty(yO) ? "?" + EO[yO] : "")
      }, __webpack_require__.e = function(LO) {
        return yO(LO).catch((function(yO) {
          var zO = kO.hasOwnProperty(LO) ? kO[LO] : 4;
          if (zO < 1) {
            var nO = OO(LO);
            if (yO.message = "Loading chunk " + LO + " failed after 4 retries.\n(" + nO + ")", yO.request = nO, EO[LO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kO[LO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === yO.code) {
              var dO = __webpack_require__.miniCssF(LO);
              yO.message = yO.message.replace("Loading chunk", "Loading CSS chunk").replace(nO, dO), yO.request = dO, "function" === typeof reportError ? reportError(yO) : console.error(yO);
              var BO = [];
              return __webpack_require__.f.j(LO, BO), Promise.all(BO)
            }
            throw yO
          }
          return new Promise((function(OO) {
            var yO = 4 - zO + 1;
            setTimeout((function() {
              var yO = "cache-bust=" + Date.now();
              EO[LO] = yO, kO[LO] = zO - 1, OO(__webpack_require__.e(LO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(yO))
          }))
        }))
      }
    }
  })();
  const OO = Math.SQRT1_2,
    yO = Math.SQRT1_2 / 2,
    EO = Math.sqrt(3) / 2,
    kO = 2 * OO,
    LO = 2 * yO + EO;

  function zO(yO, EO) {
    const kO = EO > 0 ? EO + 1 : 0,
      zO = .6 * yO - EO / OO;
    return Math.max(0, Math.min(zO, (yO - 2 * kO) / LO))
  }
  const nO = [15, 15, 15],
    dO = {
      top: 1,
      left: .85,
      right: .7
    };

  function BO(OO, yO, EO, nO) {
    const {
      vertices: dO,
      uvs: BO,
      indices: HO,
      shades: QO
    } = OO, VO = function(OO, yO) {
      const EO = zO(OO, yO),
        nO = kO * EO,
        dO = LO * EO;
      return {
        left: (OO - nO) / 2,
        top: (OO - dO) / 2,
        width: nO,
        height: dO
      }
    }(EO, nO), tO = new Float32Array(dO.length);
    for (let kO = 0; kO < dO.length; kO += 3) tO[kO] = VO.left + dO[kO] * VO.width, tO[kO + 1] = VO.top + dO[kO + 1] * VO.height, tO[kO + 2] = dO[kO + 2];
    const gO = new Float32Array(EO * EO).fill(-1 / 0),
      wO = new Uint8ClampedArray(EO * EO * 4),
      bO = 255 * OO.alphaCutoff;
    for (let kO = 0; kO < HO.length; kO += 3) {
      const [OO, LO, zO] = [HO[kO], HO[kO + 1], HO[kO + 2]], [nO, dO, hO] = [3 * OO, 3 * LO, 3 * zO], [VO, DO, UO, RO, KO, cO] = [tO[nO], tO[nO + 1], tO[dO], tO[dO + 1], tO[hO], tO[hO + 1]], FO = (UO - VO) * (cO - DO) - (KO - VO) * (RO - DO);
      if (Math.abs(FO) < 1e-9) continue;
      const fO = QO[kO / 3],
        [GO, ZO, vO, JO, pO, mO] = [BO[2 * OO], BO[2 * OO + 1], BO[2 * LO], BO[2 * LO + 1], BO[2 * zO], BO[2 * zO + 1]],
        jO = Math.max(0, Math.floor(Math.min(VO, UO, KO))),
        sO = Math.min(EO - 1, Math.ceil(Math.max(VO, UO, KO))),
        oO = Math.max(0, Math.floor(Math.min(DO, RO, cO))),
        iO = Math.min(EO - 1, Math.ceil(Math.max(DO, RO, cO)));
      for (let kO = oO; kO <= iO; kO++)
        for (let OO = jO; OO <= sO; OO++) {
          const [LO, zO] = [OO + .5, kO + .5], BO = ((LO - VO) * (cO - DO) - (KO - VO) * (zO - DO)) / FO, HO = ((UO - VO) * (zO - DO) - (LO - VO) * (RO - DO)) / FO, QO = 1 - BO - HO;
          if (QO < 0 || BO < 0 || HO < 0) continue;
          const jO = QO * tO[nO + 2] + BO * tO[dO + 2] + HO * tO[hO + 2],
            sO = kO * EO + OO;
          if (jO <= gO[sO]) continue;
          const oO = Math.max(0, Math.min(yO.width - 1, Math.floor((QO * GO + BO * vO + HO * pO) * yO.width))),
            iO = 4 * (Math.max(0, Math.min(yO.height - 1, Math.floor((QO * ZO + BO * JO + HO * mO) * yO.height))) * yO.width + oO);
          yO.pixels[iO + 3] < bO || (gO[sO] = jO, wO[4 * sO] = yO.pixels[iO] * fO, wO[4 * sO + 1] = yO.pixels[iO + 1] * fO, wO[4 * sO + 2] = yO.pixels[iO + 2] * fO, wO[4 * sO + 3] = 255)
        }
    }
    return hO(wO, EO, nO), wO
  }
  let HO = NaN,
    QO = new Int32Array(0);

  function hO(OO, yO, EO) {
    let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yO => 0 !== OO[4 * yO + 3];
    const LO = new Uint8Array(yO * yO);
    for (let nO = 0; nO < yO * yO; nO++) LO[nO] = kO(nO) ? 1 : 0;
    const zO = (OO, EO) => OO >= 0 && EO >= 0 && OO < yO && EO < yO && 0 === LO[EO * yO + OO],
      dO = new Float32Array(yO * yO).fill(1 / 0),
      BO = function(OO) {
        if (OO !== HO) {
          const yO = Math.ceil(OO + 1),
            EO = [];
          for (let kO = -yO; kO <= yO; kO++)
            for (let LO = -yO; LO <= yO; LO++) {
              const yO = LO * LO + kO * kO;
              yO > 0 && yO < (OO + 1) ** 2 && EO.push(LO, kO, yO)
            }
          HO = OO, QO = Int32Array.from(EO)
        }
        return QO
      }(EO);
    for (let nO = 0; nO < yO; nO++)
      for (let OO = 0; OO < yO; OO++) {
        if (1 === LO[nO * yO + OO] && (zO(OO - 1, nO) || zO(OO + 1, nO) || zO(OO, nO - 1) || zO(OO, nO + 1)))
          for (let EO = 0; EO < BO.length; EO += 3) {
            const kO = OO + BO[EO],
              LO = nO + BO[EO + 1];
            if (kO >= 0 && LO >= 0 && kO < yO && LO < yO) {
              const OO = LO * yO + kO;
              dO[OO] = Math.min(dO[OO], BO[EO + 2])
            }
          }
      }
    for (let HO = 0; HO < yO * yO; HO++) 1 !== LO[HO] && dO[HO] !== 1 / 0 && (OO.set(nO, 4 * HO), OO[4 * HO + 3] = Math.round(255 * Math.min(1, EO + 1 - Math.sqrt(dO[HO]))))
  }
  const VO = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    tO = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    gO = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const wO = 1e-6;

  function bO(OO, yO, EO, kO) {
    let {
      origin: LO,
      across: zO,
      down: nO,
      texture: dO,
      rect: [BO, HO, QO, hO],
      shade: VO
    } = kO;
    const tO = zO.x * nO.y - zO.y * nO.x;
    if (Math.abs(tO) < 1e-9) return;
    const gO = [LO.x, LO.x + zO.x, LO.x + nO.x, LO.x + zO.x + nO.x],
      bO = [LO.y, LO.y + zO.y, LO.y + nO.y, LO.y + zO.y + nO.y],
      DO = Math.max(0, Math.floor(Math.min(...gO))),
      UO = Math.min(EO - 1, Math.ceil(Math.max(...gO))),
      RO = Math.max(0, Math.floor(Math.min(...bO))),
      KO = Math.min(EO - 1, Math.ceil(Math.max(...bO)));
    for (let cO = RO; cO <= KO; cO++)
      for (let kO = DO; kO <= UO; kO++) {
        const gO = kO + .5 - LO.x,
          bO = cO + .5 - LO.y,
          DO = (gO * nO.y - bO * nO.x) / tO,
          UO = (zO.x * bO - zO.y * gO) / tO;
        if (DO < -wO || DO > 1 + wO || UO < -wO || UO > 1 + wO) continue;
        const RO = cO * EO + kO;
        yO[RO] = 1;
        const KO = BO + Math.min(Math.max(DO, 0), 1) * (QO - BO),
          FO = HO + Math.min(Math.max(UO, 0), 1) * (hO - HO),
          fO = Math.min(dO.width - 1, Math.floor(KO * dO.width)),
          GO = 4 * (Math.min(dO.height - 1, Math.floor(FO * dO.height)) * dO.width + fO),
          ZO = dO.pixels[GO + 3] / 255;
        if (0 === ZO) continue;
        const vO = 4 * RO,
          JO = OO[vO + 3] / 255 * (1 - ZO),
          pO = ZO + JO;
        for (let yO = 0; yO < 3; yO++) OO[vO + yO] = (dO.pixels[GO + yO] * VO * ZO + OO[vO + yO] * JO) / pO;
        OO[vO + 3] = 255 * pO
      }
  }

  function DO(OO, yO, EO) {
    const kO = OO.get(yO);
    if (void 0 === kO) throw new Error(`no ${EO} was sent for ${yO.slice(0,100)}`);
    return kO
  }
  const UO = {
      pixelsOf(OO) {
        const yO = new OffscreenCanvas(OO.width, OO.height),
          EO = yO.getContext("2d");
        if (!EO) throw new Error("no 2D context");
        return EO.drawImage(OO, 0, 0), OO.close(), {
          width: yO.width,
          height: yO.height,
          pixels: EO.getImageData(0, 0, yO.width, yO.height).data
        }
      },
      async encode(OO, yO) {
        const EO = new OffscreenCanvas(yO, yO),
          kO = EO.getContext("2d");
        if (!kO) throw new Error("no 2D context");
        kO.putImageData(new ImageData(OO, yO, yO), 0, 0);
        const LO = await EO.convertToBlob();
        return new Promise(((OO, yO) => {
          const EO = new FileReader;
          EO.onload = () => {
            OO(EO.result)
          }, EO.onerror = () => {
            var OO;
            yO(null !== (OO = EO.error) && void 0 !== OO ? OO : new Error("the icon did not encode"))
          }, EO.readAsDataURL(LO)
        }))
      }
    },
    RO = globalThis.WorkerGlobalScope;
  void 0 !== RO && globalThis instanceof RO && function(kO, LO) {
    const nO = new Map,
      HO = new Map,
      QO = (OO, yO, EO) => {
        (async () => {
          try {
            kO.postMessage({
              type: "drawn",
              id: OO,
              url: await LO.encode(EO(), yO)
            })
          } catch (zO) {
            kO.postMessage({
              type: "failed",
              message: String(zO)
            })
          }
        })()
      };
    kO.onmessage = kO => {
      let {
        data: wO
      } = kO;
      if ("texture" === wO.type) nO.set(wO.url, LO.pixelsOf(wO.bitmap));
      else if ("model" === wO.type) HO.set(wO.name, {
        geometry: wO.geometry,
        texture: LO.pixelsOf(wO.bitmap)
      });
      else if ("draw" === wO.type) {
        const {
          id: kO,
          top: LO,
          left: BO,
          right: HO,
          itemType: UO,
          size: RO,
          outlineWidth: KO
        } = wO;
        QO(kO, RO, (() => function(kO, LO, nO, BO) {
          const HO = zO(nO, BO),
            QO = HO * OO,
            VO = HO * yO,
            tO = HO * EO,
            gO = Math.max(...LO.boxes.map((OO => OO[4]))),
            wO = nO / 2,
            DO = VO + (nO - VO - VO - gO * tO) / 2,
            UO = (OO, yO, EO) => ({
              x: wO + (OO - EO) * QO,
              y: DO - VO + (OO + EO) * VO + (gO - yO) * tO
            }),
            RO = (OO, yO, EO, kO, zO, nO) => ({
              origin: OO,
              across: {
                x: yO.x - OO.x,
                y: yO.y - OO.y
              },
              down: {
                x: EO.x - OO.x,
                y: EO.y - OO.y
              },
              texture: kO,
              rect: LO.cropFaces ? zO : [0, 0, 1, 1],
              shade: nO
            }),
            KO = new Uint8ClampedArray(nO * nO * 4),
            cO = new Uint8Array(nO * nO),
            FO = dO;
          for (const [OO, yO, EO, zO, dO, hO] of LO.boxes) {
            const LO = RO(UO(zO, dO, hO), UO(zO, dO, EO), UO(zO, yO, hO), kO.right, [1 - hO, 1 - dO, 1 - EO, 1 - yO], FO.right),
              BO = RO(UO(OO, dO, hO), UO(zO, dO, hO), UO(OO, yO, hO), kO.left, [OO, 1 - dO, zO, 1 - yO], FO.left),
              HO = RO(UO(OO, dO, EO), UO(zO, dO, EO), UO(OO, dO, hO), kO.top, [OO, EO, zO, hO], FO.top);
            for (const OO of [LO, BO, HO]) bO(KO, cO, nO, OO)
          }
          return hO(KO, nO, BO, (OO => 1 === cO[OO])), KO
        }({
          top: DO(nO, LO, "texture"),
          left: DO(nO, BO, "texture"),
          right: DO(nO, HO, "texture")
        }, function(OO) {
          return "SlabBlock" === OO ? tO : "StairsBlock" === OO ? gO : VO
        }(UO), RO, KO)))
      } else {
        const {
          id: OO,
          name: yO,
          size: EO,
          outlineWidth: kO
        } = wO;
        QO(OO, EO, (() => {
          const {
            geometry: OO,
            texture: LO
          } = DO(HO, yO, "model");
          return BO(OO, LO, EO, kO)
        }))
      }
    }, kO.postMessage({
      type: "started"
    })
  }(globalThis, UO)
})();