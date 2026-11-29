(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var XX = __webpack_require__.u,
        RX = __webpack_require__.e,
        CX = {},
        fX = {};
      __webpack_require__.u = function(RX) {
        return XX(RX) + (CX.hasOwnProperty(RX) ? "?" + CX[RX] : "")
      }, __webpack_require__.e = function(aX) {
        return RX(aX).catch((function(RX) {
          var nX = fX.hasOwnProperty(aX) ? fX[aX] : 4;
          if (nX < 1) {
            var AX = XX(aX);
            if (RX.message = "Loading chunk " + aX + " failed after 4 retries.\n(" + AX + ")", RX.request = AX, CX[aX] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete fX[aX]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === RX.code) {
              var oX = __webpack_require__.miniCssF(aX);
              RX.message = RX.message.replace("Loading chunk", "Loading CSS chunk").replace(AX, oX), RX.request = oX
            }
            throw RX
          }
          return new Promise((function(XX) {
            var RX = 4 - nX + 1;
            setTimeout((function() {
              var RX = "cache-bust=" + Date.now();
              CX[aX] = RX, fX[aX] = nX - 1, XX(__webpack_require__.e(aX))
            }), function(XX) {
              return 500 * Math.pow(2, XX)
            }(RX))
          }))
        }))
      }
    }
  })();
  const XX = Math.SQRT1_2,
    RX = Math.SQRT1_2 / 2,
    CX = Math.sqrt(3) / 2,
    fX = 2 * XX,
    aX = 2 * RX + CX;

  function nX(RX, CX) {
    const fX = CX > 0 ? CX + 1 : 0,
      nX = .6 * RX - CX / XX;
    return Math.max(0, Math.min(nX, (RX - 2 * fX) / aX))
  }
  const AX = [15, 15, 15],
    oX = {
      top: 1,
      left: .85,
      right: .7
    };

  function iX(XX, RX, CX, AX) {
    const {
      vertices: oX,
      uvs: iX,
      indices: LX,
      shades: cX
    } = XX, hX = function(XX, RX) {
      const CX = nX(XX, RX),
        AX = fX * CX,
        oX = aX * CX;
      return {
        left: (XX - AX) / 2,
        top: (XX - oX) / 2,
        width: AX,
        height: oX
      }
    }(CX, AX), PX = new Float32Array(oX.length);
    for (let fX = 0; fX < oX.length; fX += 3) PX[fX] = hX.left + oX[fX] * hX.width, PX[fX + 1] = hX.top + oX[fX + 1] * hX.height, PX[fX + 2] = oX[fX + 2];
    const GX = new Float32Array(CX * CX).fill(-1 / 0),
      NX = new Uint8ClampedArray(CX * CX * 4),
      eX = 255 * XX.alphaCutoff;
    for (let fX = 0; fX < LX.length; fX += 3) {
      const [XX, aX, nX] = [LX[fX], LX[fX + 1], LX[fX + 2]], [AX, oX, dX] = [3 * XX, 3 * aX, 3 * nX], [hX, bX, QX, TX, uX, jX] = [PX[AX], PX[AX + 1], PX[oX], PX[oX + 1], PX[dX], PX[dX + 1]], SX = (QX - hX) * (jX - bX) - (uX - hX) * (TX - bX);
      if (Math.abs(SX) < 1e-9) continue;
      const zX = cX[fX / 3],
        [WX, ZX, JX, pX, BX, VX] = [iX[2 * XX], iX[2 * XX + 1], iX[2 * aX], iX[2 * aX + 1], iX[2 * nX], iX[2 * nX + 1]],
        MX = Math.max(0, Math.floor(Math.min(hX, QX, uX))),
        UX = Math.min(CX - 1, Math.ceil(Math.max(hX, QX, uX))),
        FX = Math.max(0, Math.floor(Math.min(bX, TX, jX))),
        xX = Math.min(CX - 1, Math.ceil(Math.max(bX, TX, jX)));
      for (let fX = FX; fX <= xX; fX++)
        for (let XX = MX; XX <= UX; XX++) {
          const [aX, nX] = [XX + .5, fX + .5], iX = ((aX - hX) * (jX - bX) - (uX - hX) * (nX - bX)) / SX, LX = ((QX - hX) * (nX - bX) - (aX - hX) * (TX - bX)) / SX, cX = 1 - iX - LX;
          if (cX < 0 || iX < 0 || LX < 0) continue;
          const MX = cX * PX[AX + 2] + iX * PX[oX + 2] + LX * PX[dX + 2],
            UX = fX * CX + XX;
          if (MX <= GX[UX]) continue;
          const FX = Math.max(0, Math.min(RX.width - 1, Math.floor((cX * WX + iX * JX + LX * BX) * RX.width))),
            xX = 4 * (Math.max(0, Math.min(RX.height - 1, Math.floor((cX * ZX + iX * pX + LX * VX) * RX.height))) * RX.width + FX);
          RX.pixels[xX + 3] < eX || (GX[UX] = MX, NX[4 * UX] = RX.pixels[xX] * zX, NX[4 * UX + 1] = RX.pixels[xX + 1] * zX, NX[4 * UX + 2] = RX.pixels[xX + 2] * zX, NX[4 * UX + 3] = 255)
        }
    }
    return dX(NX, CX, AX), NX
  }
  let LX = NaN,
    cX = new Int32Array(0);

  function dX(XX, RX, CX) {
    let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RX => 0 !== XX[4 * RX + 3];
    const aX = new Uint8Array(RX * RX);
    for (let AX = 0; AX < RX * RX; AX++) aX[AX] = fX(AX) ? 1 : 0;
    const nX = (XX, CX) => XX >= 0 && CX >= 0 && XX < RX && CX < RX && 0 === aX[CX * RX + XX],
      oX = new Float32Array(RX * RX).fill(1 / 0),
      iX = function(XX) {
        if (XX !== LX) {
          const RX = Math.ceil(XX + 1),
            CX = [];
          for (let fX = -RX; fX <= RX; fX++)
            for (let aX = -RX; aX <= RX; aX++) {
              const RX = aX * aX + fX * fX;
              RX > 0 && RX < (XX + 1) ** 2 && CX.push(aX, fX, RX)
            }
          LX = XX, cX = Int32Array.from(CX)
        }
        return cX
      }(CX);
    for (let AX = 0; AX < RX; AX++)
      for (let XX = 0; XX < RX; XX++) {
        if (1 === aX[AX * RX + XX] && (nX(XX - 1, AX) || nX(XX + 1, AX) || nX(XX, AX - 1) || nX(XX, AX + 1)))
          for (let CX = 0; CX < iX.length; CX += 3) {
            const fX = XX + iX[CX],
              aX = AX + iX[CX + 1];
            if (fX >= 0 && aX >= 0 && fX < RX && aX < RX) {
              const XX = aX * RX + fX;
              oX[XX] = Math.min(oX[XX], iX[CX + 2])
            }
          }
      }
    for (let LX = 0; LX < RX * RX; LX++) 1 !== aX[LX] && oX[LX] !== 1 / 0 && (XX.set(AX, 4 * LX), XX[4 * LX + 3] = Math.round(255 * Math.min(1, CX + 1 - Math.sqrt(oX[LX]))))
  }
  const hX = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    PX = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    GX = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const NX = 1e-6;

  function eX(XX, RX, CX, fX) {
    let {
      origin: aX,
      across: nX,
      down: AX,
      texture: oX,
      rect: [iX, LX, cX, dX],
      shade: hX
    } = fX;
    const PX = nX.x * AX.y - nX.y * AX.x;
    if (Math.abs(PX) < 1e-9) return;
    const GX = [aX.x, aX.x + nX.x, aX.x + AX.x, aX.x + nX.x + AX.x],
      eX = [aX.y, aX.y + nX.y, aX.y + AX.y, aX.y + nX.y + AX.y],
      bX = Math.max(0, Math.floor(Math.min(...GX))),
      QX = Math.min(CX - 1, Math.ceil(Math.max(...GX))),
      TX = Math.max(0, Math.floor(Math.min(...eX))),
      uX = Math.min(CX - 1, Math.ceil(Math.max(...eX)));
    for (let jX = TX; jX <= uX; jX++)
      for (let fX = bX; fX <= QX; fX++) {
        const GX = fX + .5 - aX.x,
          eX = jX + .5 - aX.y,
          bX = (GX * AX.y - eX * AX.x) / PX,
          QX = (nX.x * eX - nX.y * GX) / PX;
        if (bX < -NX || bX > 1 + NX || QX < -NX || QX > 1 + NX) continue;
        const TX = jX * CX + fX;
        RX[TX] = 1;
        const uX = iX + Math.min(Math.max(bX, 0), 1) * (cX - iX),
          SX = LX + Math.min(Math.max(QX, 0), 1) * (dX - LX),
          zX = Math.min(oX.width - 1, Math.floor(uX * oX.width)),
          WX = 4 * (Math.min(oX.height - 1, Math.floor(SX * oX.height)) * oX.width + zX),
          ZX = oX.pixels[WX + 3] / 255;
        if (0 === ZX) continue;
        const JX = 4 * TX,
          pX = XX[JX + 3] / 255 * (1 - ZX),
          BX = ZX + pX;
        for (let RX = 0; RX < 3; RX++) XX[JX + RX] = (oX.pixels[WX + RX] * hX * ZX + XX[JX + RX] * pX) / BX;
        XX[JX + 3] = 255 * BX
      }
  }

  function bX(XX, RX, CX) {
    const fX = XX.get(RX);
    if (void 0 === fX) throw new Error(`no ${CX} was sent for ${RX.slice(0,100)}`);
    return fX
  }
  const QX = {
      pixelsOf(XX) {
        const RX = new OffscreenCanvas(XX.width, XX.height),
          CX = RX.getContext("2d");
        if (!CX) throw new Error("no 2D context");
        return CX.drawImage(XX, 0, 0), XX.close(), {
          width: RX.width,
          height: RX.height,
          pixels: CX.getImageData(0, 0, RX.width, RX.height).data
        }
      },
      async encode(XX, RX) {
        const CX = new OffscreenCanvas(RX, RX),
          fX = CX.getContext("2d");
        if (!fX) throw new Error("no 2D context");
        fX.putImageData(new ImageData(XX, RX, RX), 0, 0);
        const aX = await CX.convertToBlob();
        return new Promise(((XX, RX) => {
          const CX = new FileReader;
          CX.onload = () => {
            XX(CX.result)
          }, CX.onerror = () => {
            var XX;
            RX(null !== (XX = CX.error) && void 0 !== XX ? XX : new Error("the icon did not encode"))
          }, CX.readAsDataURL(aX)
        }))
      }
    },
    TX = globalThis.WorkerGlobalScope;
  void 0 !== TX && globalThis instanceof TX && function(fX, aX) {
    const AX = new Map,
      LX = new Map,
      cX = (XX, RX, CX) => {
        (async () => {
          try {
            fX.postMessage({
              type: "drawn",
              id: XX,
              url: await aX.encode(CX(), RX)
            })
          } catch (nX) {
            fX.postMessage({
              type: "failed",
              message: String(nX)
            })
          }
        })()
      };
    fX.onmessage = fX => {
      let {
        data: NX
      } = fX;
      if ("texture" === NX.type) AX.set(NX.url, aX.pixelsOf(NX.bitmap));
      else if ("model" === NX.type) LX.set(NX.name, {
        geometry: NX.geometry,
        texture: aX.pixelsOf(NX.bitmap)
      });
      else if ("draw" === NX.type) {
        const {
          id: fX,
          top: aX,
          left: iX,
          right: LX,
          itemType: QX,
          size: TX,
          outlineWidth: uX
        } = NX;
        cX(fX, TX, (() => function(fX, aX, AX, iX) {
          const LX = nX(AX, iX),
            cX = LX * XX,
            hX = LX * RX,
            PX = LX * CX,
            GX = Math.max(...aX.boxes.map((XX => XX[4]))),
            NX = AX / 2,
            bX = hX + (AX - hX - hX - GX * PX) / 2,
            QX = (XX, RX, CX) => ({
              x: NX + (XX - CX) * cX,
              y: bX - hX + (XX + CX) * hX + (GX - RX) * PX
            }),
            TX = (XX, RX, CX, fX, nX, AX) => ({
              origin: XX,
              across: {
                x: RX.x - XX.x,
                y: RX.y - XX.y
              },
              down: {
                x: CX.x - XX.x,
                y: CX.y - XX.y
              },
              texture: fX,
              rect: aX.cropFaces ? nX : [0, 0, 1, 1],
              shade: AX
            }),
            uX = new Uint8ClampedArray(AX * AX * 4),
            jX = new Uint8Array(AX * AX),
            SX = oX;
          for (const [XX, RX, CX, nX, oX, dX] of aX.boxes) {
            const aX = TX(QX(nX, oX, dX), QX(nX, oX, CX), QX(nX, RX, dX), fX.right, [1 - dX, 1 - oX, 1 - CX, 1 - RX], SX.right),
              iX = TX(QX(XX, oX, dX), QX(nX, oX, dX), QX(XX, RX, dX), fX.left, [XX, 1 - oX, nX, 1 - RX], SX.left),
              LX = TX(QX(XX, oX, CX), QX(nX, oX, CX), QX(XX, oX, dX), fX.top, [XX, CX, nX, dX], SX.top);
            for (const XX of [aX, iX, LX]) eX(uX, jX, AX, XX)
          }
          return dX(uX, AX, iX, (XX => 1 === jX[XX])), uX
        }({
          top: bX(AX, aX, "texture"),
          left: bX(AX, iX, "texture"),
          right: bX(AX, LX, "texture")
        }, function(XX) {
          return "SlabBlock" === XX ? PX : "StairsBlock" === XX ? GX : hX
        }(QX), TX, uX)))
      } else {
        const {
          id: XX,
          name: RX,
          size: CX,
          outlineWidth: fX
        } = NX;
        cX(XX, CX, (() => {
          const {
            geometry: XX,
            texture: aX
          } = bX(LX, RX, "model");
          return iX(XX, aX, CX, fX)
        }))
      }
    }, fX.postMessage({
      type: "started"
    })
  }(globalThis, QX)
})();