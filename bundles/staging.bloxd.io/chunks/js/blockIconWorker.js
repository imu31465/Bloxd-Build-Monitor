(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var JJ = __webpack_require__.u,
        ZJ = __webpack_require__.e,
        cJ = {},
        eJ = {};
      __webpack_require__.u = function(ZJ) {
        return JJ(ZJ) + (cJ.hasOwnProperty(ZJ) ? "?" + cJ[ZJ] : "")
      }, __webpack_require__.e = function(sJ) {
        return ZJ(sJ).catch((function(ZJ) {
          var nJ = eJ.hasOwnProperty(sJ) ? eJ[sJ] : 4;
          if (nJ < 1) {
            var WJ = JJ(sJ);
            if (ZJ.message = "Loading chunk " + sJ + " failed after 4 retries.\n(" + WJ + ")", ZJ.request = WJ, cJ[sJ] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete eJ[sJ]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ZJ.code) {
              var PJ = __webpack_require__.miniCssF(sJ);
              ZJ.message = ZJ.message.replace("Loading chunk", "Loading CSS chunk").replace(WJ, PJ), ZJ.request = PJ
            }
            throw ZJ
          }
          return new Promise((function(JJ) {
            var ZJ = 4 - nJ + 1;
            setTimeout((function() {
              var ZJ = "cache-bust=" + Date.now();
              cJ[sJ] = ZJ, eJ[sJ] = nJ - 1, JJ(__webpack_require__.e(sJ))
            }), function(JJ) {
              return 500 * Math.pow(2, JJ)
            }(ZJ))
          }))
        }))
      }
    }
  })();
  const JJ = Math.SQRT1_2,
    ZJ = Math.SQRT1_2 / 2,
    cJ = Math.sqrt(3) / 2,
    eJ = 2 * JJ,
    sJ = 2 * ZJ + cJ;

  function nJ(ZJ, cJ) {
    const eJ = cJ > 0 ? cJ + 1 : 0,
      nJ = .6 * ZJ - cJ / JJ;
    return Math.max(0, Math.min(nJ, (ZJ - 2 * eJ) / sJ))
  }
  const WJ = [15, 15, 15],
    PJ = {
      top: 1,
      left: .85,
      right: .7
    };

  function xJ(JJ, ZJ, cJ, WJ) {
    const {
      vertices: PJ,
      uvs: xJ,
      indices: FJ,
      shades: iJ
    } = JJ, SJ = function(JJ, ZJ) {
      const cJ = nJ(JJ, ZJ),
        WJ = eJ * cJ,
        PJ = sJ * cJ;
      return {
        left: (JJ - WJ) / 2,
        top: (JJ - PJ) / 2,
        width: WJ,
        height: PJ
      }
    }(cJ, WJ), RJ = new Float32Array(PJ.length);
    for (let eJ = 0; eJ < PJ.length; eJ += 3) RJ[eJ] = SJ.left + PJ[eJ] * SJ.width, RJ[eJ + 1] = SJ.top + PJ[eJ + 1] * SJ.height, RJ[eJ + 2] = PJ[eJ + 2];
    const CJ = new Float32Array(cJ * cJ).fill(-1 / 0),
      tJ = new Uint8ClampedArray(cJ * cJ * 4),
      gJ = 255 * JJ.alphaCutoff;
    for (let eJ = 0; eJ < FJ.length; eJ += 3) {
      const [JJ, sJ, nJ] = [FJ[eJ], FJ[eJ + 1], FJ[eJ + 2]], [WJ, PJ, hJ] = [3 * JJ, 3 * sJ, 3 * nJ], [SJ, pJ, qJ, jJ, IJ, wJ] = [RJ[WJ], RJ[WJ + 1], RJ[PJ], RJ[PJ + 1], RJ[hJ], RJ[hJ + 1]], LJ = (qJ - SJ) * (wJ - pJ) - (IJ - SJ) * (jJ - pJ);
      if (Math.abs(LJ) < 1e-9) continue;
      const AJ = iJ[eJ / 3],
        [bJ, EJ, HJ, aJ, vJ, zJ] = [xJ[2 * JJ], xJ[2 * JJ + 1], xJ[2 * sJ], xJ[2 * sJ + 1], xJ[2 * nJ], xJ[2 * nJ + 1]],
        QJ = Math.max(0, Math.floor(Math.min(SJ, qJ, IJ))),
        VJ = Math.min(cJ - 1, Math.ceil(Math.max(SJ, qJ, IJ))),
        GJ = Math.max(0, Math.floor(Math.min(pJ, jJ, wJ))),
        kJ = Math.min(cJ - 1, Math.ceil(Math.max(pJ, jJ, wJ)));
      for (let eJ = GJ; eJ <= kJ; eJ++)
        for (let JJ = QJ; JJ <= VJ; JJ++) {
          const [sJ, nJ] = [JJ + .5, eJ + .5], xJ = ((sJ - SJ) * (wJ - pJ) - (IJ - SJ) * (nJ - pJ)) / LJ, FJ = ((qJ - SJ) * (nJ - pJ) - (sJ - SJ) * (jJ - pJ)) / LJ, iJ = 1 - xJ - FJ;
          if (iJ < 0 || xJ < 0 || FJ < 0) continue;
          const QJ = iJ * RJ[WJ + 2] + xJ * RJ[PJ + 2] + FJ * RJ[hJ + 2],
            VJ = eJ * cJ + JJ;
          if (QJ <= CJ[VJ]) continue;
          const GJ = Math.max(0, Math.min(ZJ.width - 1, Math.floor((iJ * bJ + xJ * HJ + FJ * vJ) * ZJ.width))),
            kJ = 4 * (Math.max(0, Math.min(ZJ.height - 1, Math.floor((iJ * EJ + xJ * aJ + FJ * zJ) * ZJ.height))) * ZJ.width + GJ);
          ZJ.pixels[kJ + 3] < gJ || (CJ[VJ] = QJ, tJ[4 * VJ] = ZJ.pixels[kJ] * AJ, tJ[4 * VJ + 1] = ZJ.pixels[kJ + 1] * AJ, tJ[4 * VJ + 2] = ZJ.pixels[kJ + 2] * AJ, tJ[4 * VJ + 3] = 255)
        }
    }
    return hJ(tJ, cJ, WJ), tJ
  }
  let FJ = NaN,
    iJ = new Int32Array(0);

  function hJ(JJ, ZJ, cJ) {
    let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZJ => 0 !== JJ[4 * ZJ + 3];
    const sJ = new Uint8Array(ZJ * ZJ);
    for (let WJ = 0; WJ < ZJ * ZJ; WJ++) sJ[WJ] = eJ(WJ) ? 1 : 0;
    const nJ = (JJ, cJ) => JJ >= 0 && cJ >= 0 && JJ < ZJ && cJ < ZJ && 0 === sJ[cJ * ZJ + JJ],
      PJ = new Float32Array(ZJ * ZJ).fill(1 / 0),
      xJ = function(JJ) {
        if (JJ !== FJ) {
          const ZJ = Math.ceil(JJ + 1),
            cJ = [];
          for (let eJ = -ZJ; eJ <= ZJ; eJ++)
            for (let sJ = -ZJ; sJ <= ZJ; sJ++) {
              const ZJ = sJ * sJ + eJ * eJ;
              ZJ > 0 && ZJ < (JJ + 1) ** 2 && cJ.push(sJ, eJ, ZJ)
            }
          FJ = JJ, iJ = Int32Array.from(cJ)
        }
        return iJ
      }(cJ);
    for (let WJ = 0; WJ < ZJ; WJ++)
      for (let JJ = 0; JJ < ZJ; JJ++) {
        if (1 === sJ[WJ * ZJ + JJ] && (nJ(JJ - 1, WJ) || nJ(JJ + 1, WJ) || nJ(JJ, WJ - 1) || nJ(JJ, WJ + 1)))
          for (let cJ = 0; cJ < xJ.length; cJ += 3) {
            const eJ = JJ + xJ[cJ],
              sJ = WJ + xJ[cJ + 1];
            if (eJ >= 0 && sJ >= 0 && eJ < ZJ && sJ < ZJ) {
              const JJ = sJ * ZJ + eJ;
              PJ[JJ] = Math.min(PJ[JJ], xJ[cJ + 2])
            }
          }
      }
    for (let FJ = 0; FJ < ZJ * ZJ; FJ++) 1 !== sJ[FJ] && PJ[FJ] !== 1 / 0 && (JJ.set(WJ, 4 * FJ), JJ[4 * FJ + 3] = Math.round(255 * Math.min(1, cJ + 1 - Math.sqrt(PJ[FJ]))))
  }
  const SJ = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    RJ = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    CJ = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const tJ = 1e-6;

  function gJ(JJ, ZJ, cJ, eJ) {
    let {
      origin: sJ,
      across: nJ,
      down: WJ,
      texture: PJ,
      rect: [xJ, FJ, iJ, hJ],
      shade: SJ
    } = eJ;
    const RJ = nJ.x * WJ.y - nJ.y * WJ.x;
    if (Math.abs(RJ) < 1e-9) return;
    const CJ = [sJ.x, sJ.x + nJ.x, sJ.x + WJ.x, sJ.x + nJ.x + WJ.x],
      gJ = [sJ.y, sJ.y + nJ.y, sJ.y + WJ.y, sJ.y + nJ.y + WJ.y],
      pJ = Math.max(0, Math.floor(Math.min(...CJ))),
      qJ = Math.min(cJ - 1, Math.ceil(Math.max(...CJ))),
      jJ = Math.max(0, Math.floor(Math.min(...gJ))),
      IJ = Math.min(cJ - 1, Math.ceil(Math.max(...gJ)));
    for (let wJ = jJ; wJ <= IJ; wJ++)
      for (let eJ = pJ; eJ <= qJ; eJ++) {
        const CJ = eJ + .5 - sJ.x,
          gJ = wJ + .5 - sJ.y,
          pJ = (CJ * WJ.y - gJ * WJ.x) / RJ,
          qJ = (nJ.x * gJ - nJ.y * CJ) / RJ;
        if (pJ < -tJ || pJ > 1 + tJ || qJ < -tJ || qJ > 1 + tJ) continue;
        const jJ = wJ * cJ + eJ;
        ZJ[jJ] = 1;
        const IJ = xJ + Math.min(Math.max(pJ, 0), 1) * (iJ - xJ),
          LJ = FJ + Math.min(Math.max(qJ, 0), 1) * (hJ - FJ),
          AJ = Math.min(PJ.width - 1, Math.floor(IJ * PJ.width)),
          bJ = 4 * (Math.min(PJ.height - 1, Math.floor(LJ * PJ.height)) * PJ.width + AJ),
          EJ = PJ.pixels[bJ + 3] / 255;
        if (0 === EJ) continue;
        const HJ = 4 * jJ,
          aJ = JJ[HJ + 3] / 255 * (1 - EJ),
          vJ = EJ + aJ;
        for (let ZJ = 0; ZJ < 3; ZJ++) JJ[HJ + ZJ] = (PJ.pixels[bJ + ZJ] * SJ * EJ + JJ[HJ + ZJ] * aJ) / vJ;
        JJ[HJ + 3] = 255 * vJ
      }
  }

  function pJ(JJ, ZJ, cJ) {
    const eJ = JJ.get(ZJ);
    if (void 0 === eJ) throw new Error(`no ${cJ} was sent for ${ZJ.slice(0,100)}`);
    return eJ
  }
  const qJ = {
      pixelsOf(JJ) {
        const ZJ = new OffscreenCanvas(JJ.width, JJ.height),
          cJ = ZJ.getContext("2d");
        if (!cJ) throw new Error("no 2D context");
        return cJ.drawImage(JJ, 0, 0), JJ.close(), {
          width: ZJ.width,
          height: ZJ.height,
          pixels: cJ.getImageData(0, 0, ZJ.width, ZJ.height).data
        }
      },
      async encode(JJ, ZJ) {
        const cJ = new OffscreenCanvas(ZJ, ZJ),
          eJ = cJ.getContext("2d");
        if (!eJ) throw new Error("no 2D context");
        eJ.putImageData(new ImageData(JJ, ZJ, ZJ), 0, 0);
        const sJ = await cJ.convertToBlob();
        return new Promise(((JJ, ZJ) => {
          const cJ = new FileReader;
          cJ.onload = () => {
            JJ(cJ.result)
          }, cJ.onerror = () => {
            var JJ;
            ZJ(null !== (JJ = cJ.error) && void 0 !== JJ ? JJ : new Error("the icon did not encode"))
          }, cJ.readAsDataURL(sJ)
        }))
      }
    },
    jJ = globalThis.WorkerGlobalScope;
  void 0 !== jJ && globalThis instanceof jJ && function(eJ, sJ) {
    const WJ = new Map,
      FJ = new Map,
      iJ = (JJ, ZJ, cJ) => {
        (async () => {
          try {
            eJ.postMessage({
              type: "drawn",
              id: JJ,
              url: await sJ.encode(cJ(), ZJ)
            })
          } catch (nJ) {
            eJ.postMessage({
              type: "failed",
              message: String(nJ)
            })
          }
        })()
      };
    eJ.onmessage = eJ => {
      let {
        data: tJ
      } = eJ;
      if ("texture" === tJ.type) WJ.set(tJ.url, sJ.pixelsOf(tJ.bitmap));
      else if ("model" === tJ.type) FJ.set(tJ.name, {
        geometry: tJ.geometry,
        texture: sJ.pixelsOf(tJ.bitmap)
      });
      else if ("draw" === tJ.type) {
        const {
          id: eJ,
          top: sJ,
          left: xJ,
          right: FJ,
          itemType: qJ,
          size: jJ,
          outlineWidth: IJ
        } = tJ;
        iJ(eJ, jJ, (() => function(eJ, sJ, WJ, xJ) {
          const FJ = nJ(WJ, xJ),
            iJ = FJ * JJ,
            SJ = FJ * ZJ,
            RJ = FJ * cJ,
            CJ = Math.max(...sJ.boxes.map((JJ => JJ[4]))),
            tJ = WJ / 2,
            pJ = SJ + (WJ - SJ - SJ - CJ * RJ) / 2,
            qJ = (JJ, ZJ, cJ) => ({
              x: tJ + (JJ - cJ) * iJ,
              y: pJ - SJ + (JJ + cJ) * SJ + (CJ - ZJ) * RJ
            }),
            jJ = (JJ, ZJ, cJ, eJ, nJ, WJ) => ({
              origin: JJ,
              across: {
                x: ZJ.x - JJ.x,
                y: ZJ.y - JJ.y
              },
              down: {
                x: cJ.x - JJ.x,
                y: cJ.y - JJ.y
              },
              texture: eJ,
              rect: sJ.cropFaces ? nJ : [0, 0, 1, 1],
              shade: WJ
            }),
            IJ = new Uint8ClampedArray(WJ * WJ * 4),
            wJ = new Uint8Array(WJ * WJ),
            LJ = PJ;
          for (const [JJ, ZJ, cJ, nJ, PJ, hJ] of sJ.boxes) {
            const sJ = jJ(qJ(nJ, PJ, hJ), qJ(nJ, PJ, cJ), qJ(nJ, ZJ, hJ), eJ.right, [1 - hJ, 1 - PJ, 1 - cJ, 1 - ZJ], LJ.right),
              xJ = jJ(qJ(JJ, PJ, hJ), qJ(nJ, PJ, hJ), qJ(JJ, ZJ, hJ), eJ.left, [JJ, 1 - PJ, nJ, 1 - ZJ], LJ.left),
              FJ = jJ(qJ(JJ, PJ, cJ), qJ(nJ, PJ, cJ), qJ(JJ, PJ, hJ), eJ.top, [JJ, cJ, nJ, hJ], LJ.top);
            for (const JJ of [sJ, xJ, FJ]) gJ(IJ, wJ, WJ, JJ)
          }
          return hJ(IJ, WJ, xJ, (JJ => 1 === wJ[JJ])), IJ
        }({
          top: pJ(WJ, sJ, "texture"),
          left: pJ(WJ, xJ, "texture"),
          right: pJ(WJ, FJ, "texture")
        }, function(JJ) {
          return "SlabBlock" === JJ ? RJ : "StairsBlock" === JJ ? CJ : SJ
        }(qJ), jJ, IJ)))
      } else {
        const {
          id: JJ,
          name: ZJ,
          size: cJ,
          outlineWidth: eJ
        } = tJ;
        iJ(JJ, cJ, (() => {
          const {
            geometry: JJ,
            texture: sJ
          } = pJ(FJ, ZJ, "model");
          return xJ(JJ, sJ, cJ, eJ)
        }))
      }
    }, eJ.postMessage({
      type: "started"
    })
  }(globalThis, qJ)
})();