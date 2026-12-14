(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var YY = __webpack_require__.u,
        QY = __webpack_require__.e,
        bY = {},
        lY = {};
      __webpack_require__.u = function(QY) {
        return YY(QY) + (bY.hasOwnProperty(QY) ? "?" + bY[QY] : "")
      }, __webpack_require__.e = function(HY) {
        return QY(HY).catch((function(QY) {
          var vY = lY.hasOwnProperty(HY) ? lY[HY] : 4;
          if (vY < 1) {
            var qY = YY(HY);
            if (QY.message = "Loading chunk " + HY + " failed after 4 retries.\n(" + qY + ")", QY.request = qY, bY[HY] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete lY[HY]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === QY.code) {
              var BY = __webpack_require__.miniCssF(HY);
              QY.message = QY.message.replace("Loading chunk", "Loading CSS chunk").replace(qY, BY), QY.request = BY, "function" === typeof reportError ? reportError(QY) : console.error(QY);
              var VY = [];
              return __webpack_require__.f.j(HY, VY), Promise.all(VY)
            }
            throw QY
          }
          return new Promise((function(YY) {
            var QY = 4 - vY + 1;
            setTimeout((function() {
              var QY = "cache-bust=" + Date.now();
              bY[HY] = QY, lY[HY] = vY - 1, YY(__webpack_require__.e(HY))
            }), function(YY) {
              return 500 * Math.pow(2, YY)
            }(QY))
          }))
        }))
      }
    }
  })();
  const YY = Math.SQRT1_2,
    QY = Math.SQRT1_2 / 2,
    bY = Math.sqrt(3) / 2,
    lY = 2 * YY,
    HY = 2 * QY + bY;

  function vY(QY, bY) {
    const lY = bY > 0 ? bY + 1 : 0,
      vY = .6 * QY - bY / YY;
    return Math.max(0, Math.min(vY, (QY - 2 * lY) / HY))
  }
  const qY = [15, 15, 15],
    BY = {
      top: 1,
      left: .85,
      right: .7
    };

  function VY(YY, QY, bY, qY) {
    const {
      vertices: BY,
      uvs: VY,
      indices: yY,
      shades: pY
    } = YY, fY = function(YY, QY) {
      const bY = vY(YY, QY),
        qY = lY * bY,
        BY = HY * bY;
      return {
        left: (YY - qY) / 2,
        top: (YY - BY) / 2,
        width: qY,
        height: BY
      }
    }(bY, qY), CY = new Float32Array(BY.length);
    for (let lY = 0; lY < BY.length; lY += 3) CY[lY] = fY.left + BY[lY] * fY.width, CY[lY + 1] = fY.top + BY[lY + 1] * fY.height, CY[lY + 2] = BY[lY + 2];
    const oY = new Float32Array(bY * bY).fill(-1 / 0),
      FY = new Uint8ClampedArray(bY * bY * 4),
      xY = 255 * YY.alphaCutoff;
    for (let lY = 0; lY < yY.length; lY += 3) {
      const [YY, HY, vY] = [yY[lY], yY[lY + 1], yY[lY + 2]], [qY, BY, ZY] = [3 * YY, 3 * HY, 3 * vY], [fY, KY, eY, DY, GY, AY] = [CY[qY], CY[qY + 1], CY[BY], CY[BY + 1], CY[ZY], CY[ZY + 1]], LY = (eY - fY) * (AY - KY) - (GY - fY) * (DY - KY);
      if (Math.abs(LY) < 1e-9) continue;
      const mY = pY[lY / 3],
        [PY, rY, jY, cY, hY, wY] = [VY[2 * YY], VY[2 * YY + 1], VY[2 * HY], VY[2 * HY + 1], VY[2 * vY], VY[2 * vY + 1]],
        dY = Math.max(0, Math.floor(Math.min(fY, eY, GY))),
        gY = Math.min(bY - 1, Math.ceil(Math.max(fY, eY, GY))),
        zY = Math.max(0, Math.floor(Math.min(KY, DY, AY))),
        iY = Math.min(bY - 1, Math.ceil(Math.max(KY, DY, AY)));
      for (let lY = zY; lY <= iY; lY++)
        for (let YY = dY; YY <= gY; YY++) {
          const [HY, vY] = [YY + .5, lY + .5], VY = ((HY - fY) * (AY - KY) - (GY - fY) * (vY - KY)) / LY, yY = ((eY - fY) * (vY - KY) - (HY - fY) * (DY - KY)) / LY, pY = 1 - VY - yY;
          if (pY < 0 || VY < 0 || yY < 0) continue;
          const dY = pY * CY[qY + 2] + VY * CY[BY + 2] + yY * CY[ZY + 2],
            gY = lY * bY + YY;
          if (dY <= oY[gY]) continue;
          const zY = Math.max(0, Math.min(QY.width - 1, Math.floor((pY * PY + VY * jY + yY * hY) * QY.width))),
            iY = 4 * (Math.max(0, Math.min(QY.height - 1, Math.floor((pY * rY + VY * cY + yY * wY) * QY.height))) * QY.width + zY);
          QY.pixels[iY + 3] < xY || (oY[gY] = dY, FY[4 * gY] = QY.pixels[iY] * mY, FY[4 * gY + 1] = QY.pixels[iY + 1] * mY, FY[4 * gY + 2] = QY.pixels[iY + 2] * mY, FY[4 * gY + 3] = 255)
        }
    }
    return ZY(FY, bY, qY), FY
  }
  let yY = NaN,
    pY = new Int32Array(0);

  function ZY(YY, QY, bY) {
    let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QY => 0 !== YY[4 * QY + 3];
    const HY = new Uint8Array(QY * QY);
    for (let qY = 0; qY < QY * QY; qY++) HY[qY] = lY(qY) ? 1 : 0;
    const vY = (YY, bY) => YY >= 0 && bY >= 0 && YY < QY && bY < QY && 0 === HY[bY * QY + YY],
      BY = new Float32Array(QY * QY).fill(1 / 0),
      VY = function(YY) {
        if (YY !== yY) {
          const QY = Math.ceil(YY + 1),
            bY = [];
          for (let lY = -QY; lY <= QY; lY++)
            for (let HY = -QY; HY <= QY; HY++) {
              const QY = HY * HY + lY * lY;
              QY > 0 && QY < (YY + 1) ** 2 && bY.push(HY, lY, QY)
            }
          yY = YY, pY = Int32Array.from(bY)
        }
        return pY
      }(bY);
    for (let qY = 0; qY < QY; qY++)
      for (let YY = 0; YY < QY; YY++) {
        if (1 === HY[qY * QY + YY] && (vY(YY - 1, qY) || vY(YY + 1, qY) || vY(YY, qY - 1) || vY(YY, qY + 1)))
          for (let bY = 0; bY < VY.length; bY += 3) {
            const lY = YY + VY[bY],
              HY = qY + VY[bY + 1];
            if (lY >= 0 && HY >= 0 && lY < QY && HY < QY) {
              const YY = HY * QY + lY;
              BY[YY] = Math.min(BY[YY], VY[bY + 2])
            }
          }
      }
    for (let yY = 0; yY < QY * QY; yY++) 1 !== HY[yY] && BY[yY] !== 1 / 0 && (YY.set(qY, 4 * yY), YY[4 * yY + 3] = Math.round(255 * Math.min(1, bY + 1 - Math.sqrt(BY[yY]))))
  }
  const fY = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    CY = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    oY = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const FY = 1e-6;

  function xY(YY, QY, bY, lY) {
    let {
      origin: HY,
      across: vY,
      down: qY,
      texture: BY,
      rect: [VY, yY, pY, ZY],
      shade: fY
    } = lY;
    const CY = vY.x * qY.y - vY.y * qY.x;
    if (Math.abs(CY) < 1e-9) return;
    const oY = [HY.x, HY.x + vY.x, HY.x + qY.x, HY.x + vY.x + qY.x],
      xY = [HY.y, HY.y + vY.y, HY.y + qY.y, HY.y + vY.y + qY.y],
      KY = Math.max(0, Math.floor(Math.min(...oY))),
      eY = Math.min(bY - 1, Math.ceil(Math.max(...oY))),
      DY = Math.max(0, Math.floor(Math.min(...xY))),
      GY = Math.min(bY - 1, Math.ceil(Math.max(...xY)));
    for (let AY = DY; AY <= GY; AY++)
      for (let lY = KY; lY <= eY; lY++) {
        const oY = lY + .5 - HY.x,
          xY = AY + .5 - HY.y,
          KY = (oY * qY.y - xY * qY.x) / CY,
          eY = (vY.x * xY - vY.y * oY) / CY;
        if (KY < -FY || KY > 1 + FY || eY < -FY || eY > 1 + FY) continue;
        const DY = AY * bY + lY;
        QY[DY] = 1;
        const GY = VY + Math.min(Math.max(KY, 0), 1) * (pY - VY),
          LY = yY + Math.min(Math.max(eY, 0), 1) * (ZY - yY),
          mY = Math.min(BY.width - 1, Math.floor(GY * BY.width)),
          PY = 4 * (Math.min(BY.height - 1, Math.floor(LY * BY.height)) * BY.width + mY),
          rY = BY.pixels[PY + 3] / 255;
        if (0 === rY) continue;
        const jY = 4 * DY,
          cY = YY[jY + 3] / 255 * (1 - rY),
          hY = rY + cY;
        for (let QY = 0; QY < 3; QY++) YY[jY + QY] = (BY.pixels[PY + QY] * fY * rY + YY[jY + QY] * cY) / hY;
        YY[jY + 3] = 255 * hY
      }
  }

  function KY(YY, QY, bY) {
    const lY = YY.get(QY);
    if (void 0 === lY) throw new Error(`no ${bY} was sent for ${QY.slice(0,100)}`);
    return lY
  }
  const eY = {
      pixelsOf(YY) {
        const QY = new OffscreenCanvas(YY.width, YY.height),
          bY = QY.getContext("2d");
        if (!bY) throw new Error("no 2D context");
        return bY.drawImage(YY, 0, 0), YY.close(), {
          width: QY.width,
          height: QY.height,
          pixels: bY.getImageData(0, 0, QY.width, QY.height).data
        }
      },
      async encode(YY, QY) {
        const bY = new OffscreenCanvas(QY, QY),
          lY = bY.getContext("2d");
        if (!lY) throw new Error("no 2D context");
        lY.putImageData(new ImageData(YY, QY, QY), 0, 0);
        const HY = await bY.convertToBlob();
        return new Promise(((YY, QY) => {
          const bY = new FileReader;
          bY.onload = () => {
            YY(bY.result)
          }, bY.onerror = () => {
            var YY;
            QY(null !== (YY = bY.error) && void 0 !== YY ? YY : new Error("the icon did not encode"))
          }, bY.readAsDataURL(HY)
        }))
      }
    },
    DY = globalThis.WorkerGlobalScope;
  void 0 !== DY && globalThis instanceof DY && function(lY, HY) {
    const qY = new Map,
      yY = new Map,
      pY = (YY, QY, bY) => {
        (async () => {
          try {
            lY.postMessage({
              type: "drawn",
              id: YY,
              url: await HY.encode(bY(), QY)
            })
          } catch (vY) {
            lY.postMessage({
              type: "failed",
              message: String(vY)
            })
          }
        })()
      };
    lY.onmessage = lY => {
      let {
        data: FY
      } = lY;
      if ("texture" === FY.type) qY.set(FY.url, HY.pixelsOf(FY.bitmap));
      else if ("model" === FY.type) yY.set(FY.name, {
        geometry: FY.geometry,
        texture: HY.pixelsOf(FY.bitmap)
      });
      else if ("draw" === FY.type) {
        const {
          id: lY,
          top: HY,
          left: VY,
          right: yY,
          itemType: eY,
          size: DY,
          outlineWidth: GY
        } = FY;
        pY(lY, DY, (() => function(lY, HY, qY, VY) {
          const yY = vY(qY, VY),
            pY = yY * YY,
            fY = yY * QY,
            CY = yY * bY,
            oY = Math.max(...HY.boxes.map((YY => YY[4]))),
            FY = qY / 2,
            KY = fY + (qY - fY - fY - oY * CY) / 2,
            eY = (YY, QY, bY) => ({
              x: FY + (YY - bY) * pY,
              y: KY - fY + (YY + bY) * fY + (oY - QY) * CY
            }),
            DY = (YY, QY, bY, lY, vY, qY) => ({
              origin: YY,
              across: {
                x: QY.x - YY.x,
                y: QY.y - YY.y
              },
              down: {
                x: bY.x - YY.x,
                y: bY.y - YY.y
              },
              texture: lY,
              rect: HY.cropFaces ? vY : [0, 0, 1, 1],
              shade: qY
            }),
            GY = new Uint8ClampedArray(qY * qY * 4),
            AY = new Uint8Array(qY * qY),
            LY = BY;
          for (const [YY, QY, bY, vY, BY, ZY] of HY.boxes) {
            const HY = DY(eY(vY, BY, ZY), eY(vY, BY, bY), eY(vY, QY, ZY), lY.right, [1 - ZY, 1 - BY, 1 - bY, 1 - QY], LY.right),
              VY = DY(eY(YY, BY, ZY), eY(vY, BY, ZY), eY(YY, QY, ZY), lY.left, [YY, 1 - BY, vY, 1 - QY], LY.left),
              yY = DY(eY(YY, BY, bY), eY(vY, BY, bY), eY(YY, BY, ZY), lY.top, [YY, bY, vY, ZY], LY.top);
            for (const YY of [HY, VY, yY]) xY(GY, AY, qY, YY)
          }
          return ZY(GY, qY, VY, (YY => 1 === AY[YY])), GY
        }({
          top: KY(qY, HY, "texture"),
          left: KY(qY, VY, "texture"),
          right: KY(qY, yY, "texture")
        }, function(YY) {
          return "SlabBlock" === YY ? CY : "StairsBlock" === YY ? oY : fY
        }(eY), DY, GY)))
      } else {
        const {
          id: YY,
          name: QY,
          size: bY,
          outlineWidth: lY
        } = FY;
        pY(YY, bY, (() => {
          const {
            geometry: YY,
            texture: HY
          } = KY(yY, QY, "model");
          return VY(YY, HY, bY, lY)
        }))
      }
    }, lY.postMessage({
      type: "started"
    })
  }(globalThis, eY)
})();