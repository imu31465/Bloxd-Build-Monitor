export const id = 2;
export const ids = [2];
export const modules = {
  65448: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      drawBlockIcon: () => DY,
      drawBlockIconUrl: () => GY,
      getDrawnBlockIcon: () => eY,
      resetBlockIconDrawingForTests: () => FY
    });
    var lY = bY(55183);
    const HY = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      vY = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      qY = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const BY = 1e-6;

    function VY(YY, QY, bY, lY) {
      let {
        origin: HY,
        across: vY,
        down: qY,
        texture: VY,
        rect: [yY, pY, ZY, fY],
        shade: CY
      } = lY;
      const oY = vY.x * qY.y - vY.y * qY.x;
      if (Math.abs(oY) < 1e-9) return;
      const FY = [HY.x, HY.x + vY.x, HY.x + qY.x, HY.x + vY.x + qY.x],
        xY = [HY.y, HY.y + vY.y, HY.y + qY.y, HY.y + vY.y + qY.y],
        KY = Math.max(0, Math.floor(Math.min(...FY))),
        eY = Math.min(bY - 1, Math.ceil(Math.max(...FY))),
        DY = Math.max(0, Math.floor(Math.min(...xY))),
        GY = Math.min(bY - 1, Math.ceil(Math.max(...xY)));
      for (let AY = DY; AY <= GY; AY++)
        for (let lY = KY; lY <= eY; lY++) {
          const FY = lY + .5 - HY.x,
            xY = AY + .5 - HY.y,
            KY = (FY * qY.y - xY * qY.x) / oY,
            eY = (vY.x * xY - vY.y * FY) / oY;
          if (KY < -BY || KY > 1 + BY || eY < -BY || eY > 1 + BY) continue;
          const DY = AY * bY + lY;
          QY[DY] = 1;
          const GY = yY + Math.min(Math.max(KY, 0), 1) * (ZY - yY),
            LY = pY + Math.min(Math.max(eY, 0), 1) * (fY - pY),
            mY = Math.min(VY.width - 1, Math.floor(GY * VY.width)),
            PY = 4 * (Math.min(VY.height - 1, Math.floor(LY * VY.height)) * VY.width + mY),
            rY = VY.pixels[PY + 3] / 255;
          if (0 === rY) continue;
          const jY = 4 * DY,
            cY = YY[jY + 3] / 255 * (1 - rY),
            hY = rY + cY;
          for (let QY = 0; QY < 3; QY++) YY[jY + QY] = (VY.pixels[PY + QY] * CY * rY + YY[jY + QY] * cY) / hY;
          YY[jY + 3] = 255 * hY
        }
    }
    var yY = bY(43500),
      pY = bY(37969);
    const ZY = new Map,
      fY = new Map,
      CY = new Map,
      oY = new Map;

    function FY() {
      ZY.clear(), fY.clear(), CY.clear(), oY.clear()
    }

    function xY(YY, QY, bY) {
      return `${QY}|${bY}|${YY}`
    }

    function KY(YY, QY, bY) {
      let lY = YY.get(QY);
      return void 0 === lY && (lY = bY().catch((bY => {
        throw YY.delete(QY), bY
      })), YY.set(QY, lY)), lY
    }

    function eY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return fY.get(xY(YY, QY, bY))
    }

    function DY(YY, QY, bY, lY) {
      const HY = xY(YY, QY, bY);
      return KY(ZY, HY, (async () => {
        const vY = await AY(lY(YY), QY, bY);
        return fY.set(HY, vY), vY
      }))
    }

    function GY(YY, QY, bY, lY) {
      return KY(CY, xY(YY, QY, bY), (async () => {
        const HY = lY(YY),
          vY = await (0, yY.d)(HY, QY, bY);
        if (null !== vY) return vY;
        const qY = await AY(HY, QY, bY);
        return (0, pY.q)("encodeMs", (() => qY.toDataURL()))
      }))
    }
    async function AY(YY, QY, bY) {
      let {
        top: BY,
        left: yY,
        right: ZY,
        itemType: fY
      } = YY;
      const [CY, oY, FY] = await Promise.all([LY(BY), LY(yY), LY(ZY)]);
      return (0, pY.l)(!1), (0, pY.q)("rasterMs", (() => {
        const YY = function(YY, QY, bY, HY) {
            const vY = (0, lY.e)(bY, HY),
              qY = vY * lY.b.across,
              BY = vY * lY.b.down,
              yY = vY * lY.b.up,
              pY = Math.max(...QY.boxes.map((YY => YY[4]))),
              ZY = bY / 2,
              fY = BY + (bY - BY - BY - pY * yY) / 2,
              CY = (YY, QY, bY) => ({
                x: ZY + (YY - bY) * qY,
                y: fY - BY + (YY + bY) * BY + (pY - QY) * yY
              }),
              oY = (YY, bY, lY, HY, vY, qY) => ({
                origin: YY,
                across: {
                  x: bY.x - YY.x,
                  y: bY.y - YY.y
                },
                down: {
                  x: lY.x - YY.x,
                  y: lY.y - YY.y
                },
                texture: HY,
                rect: QY.cropFaces ? vY : [0, 0, 1, 1],
                shade: qY
              }),
              FY = new Uint8ClampedArray(bY * bY * 4),
              xY = new Uint8Array(bY * bY),
              KY = lY.d;
            for (const [lY, eY, DY, GY, AY, LY] of QY.boxes) {
              const QY = oY(CY(GY, AY, LY), CY(GY, AY, DY), CY(GY, eY, LY), YY.right, [1 - LY, 1 - AY, 1 - DY, 1 - eY], KY.right),
                HY = oY(CY(lY, AY, LY), CY(GY, AY, LY), CY(lY, eY, LY), YY.left, [lY, 1 - AY, GY, 1 - eY], KY.left),
                vY = oY(CY(lY, AY, DY), CY(GY, AY, DY), CY(lY, AY, LY), YY.top, [lY, DY, GY, LY], KY.top);
              for (const YY of [QY, HY, vY]) VY(FY, xY, bY, YY)
            }
            return (0, lY.f)(FY, bY, HY, (YY => 1 === xY[YY])), FY
          }({
            top: CY,
            left: oY,
            right: FY
          }, function(YY) {
            return "SlabBlock" === YY ? vY : "StairsBlock" === YY ? qY : HY
          }(fY), QY, bY),
          BY = document.createElement("canvas");
        BY.width = QY, BY.height = QY;
        const yY = BY.getContext("2d", {
          willReadFrequently: !0
        });
        if (!yY) throw new Error("Failed to get 2D context");
        return yY.putImageData(new ImageData(YY, QY, QY), 0, 0), BY
      }))
    }

    function LY(YY) {
      return KY(oY, YY, (async () => {
        const QY = await (0, yY.g)(YY);
        return (0, pY.q)("textureMs", (() => {
          const YY = document.createElement("canvas");
          YY.width = QY.width, YY.height = QY.height;
          const bY = YY.getContext("2d", {
            willReadFrequently: !0
          });
          if (!bY) throw new Error("Failed to get 2D context");
          return bY.drawImage(QY, 0, 0), {
            width: QY.width,
            height: QY.height,
            pixels: bY.getImageData(0, 0, QY.width, QY.height).data
          }
        }))
      }))
    }
  },
  55183: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      d: () => VY,
      e: () => qY,
      f: () => fY,
      j: () => yY
    });
    const lY = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      HY = .6,
      vY = {
        width: 2 * lY.across,
        height: 2 * lY.down + lY.up
      };

    function qY(YY, QY) {
      const bY = QY > 0 ? QY + 1 : 0,
        qY = YY * HY - QY / lY.across;
      return Math.max(0, Math.min(qY, (YY - 2 * bY) / vY.height))
    }
    const BY = [15, 15, 15],
      VY = {
        top: 1,
        left: .85,
        right: .7
      };

    function yY(YY, QY, bY, lY) {
      const {
        vertices: HY,
        uvs: BY,
        indices: VY,
        shades: yY
      } = YY, pY = function(YY, QY) {
        const bY = qY(YY, QY),
          lY = vY.width * bY,
          HY = vY.height * bY;
        return {
          left: (YY - lY) / 2,
          top: (YY - HY) / 2,
          width: lY,
          height: HY
        }
      }(bY, lY), ZY = new Float32Array(HY.length);
      for (let vY = 0; vY < HY.length; vY += 3) ZY[vY] = pY.left + HY[vY] * pY.width, ZY[vY + 1] = pY.top + HY[vY + 1] * pY.height, ZY[vY + 2] = HY[vY + 2];
      const CY = new Float32Array(bY * bY).fill(-1 / 0),
        oY = new Uint8ClampedArray(bY * bY * 4),
        FY = 255 * YY.alphaCutoff;
      for (let vY = 0; vY < VY.length; vY += 3) {
        const [YY, lY, HY] = [VY[vY], VY[vY + 1], VY[vY + 2]], [qY, pY, fY] = [3 * YY, 3 * lY, 3 * HY], [xY, KY, eY, DY, GY, AY] = [ZY[qY], ZY[qY + 1], ZY[pY], ZY[pY + 1], ZY[fY], ZY[fY + 1]], LY = (eY - xY) * (AY - KY) - (GY - xY) * (DY - KY);
        if (Math.abs(LY) < 1e-9) continue;
        const mY = yY[vY / 3],
          [PY, rY, jY, cY, hY, wY] = [BY[2 * YY], BY[2 * YY + 1], BY[2 * lY], BY[2 * lY + 1], BY[2 * HY], BY[2 * HY + 1]],
          dY = Math.max(0, Math.floor(Math.min(xY, eY, GY))),
          gY = Math.min(bY - 1, Math.ceil(Math.max(xY, eY, GY))),
          zY = Math.max(0, Math.floor(Math.min(KY, DY, AY))),
          iY = Math.min(bY - 1, Math.ceil(Math.max(KY, DY, AY)));
        for (let vY = zY; vY <= iY; vY++)
          for (let YY = dY; YY <= gY; YY++) {
            const [lY, HY] = [YY + .5, vY + .5], BY = ((lY - xY) * (AY - KY) - (GY - xY) * (HY - KY)) / LY, VY = ((eY - xY) * (HY - KY) - (lY - xY) * (DY - KY)) / LY, yY = 1 - BY - VY;
            if (yY < 0 || BY < 0 || VY < 0) continue;
            const dY = yY * ZY[qY + 2] + BY * ZY[pY + 2] + VY * ZY[fY + 2],
              gY = vY * bY + YY;
            if (dY <= CY[gY]) continue;
            const zY = Math.max(0, Math.min(QY.width - 1, Math.floor((yY * PY + BY * jY + VY * hY) * QY.width))),
              iY = 4 * (Math.max(0, Math.min(QY.height - 1, Math.floor((yY * rY + BY * cY + VY * wY) * QY.height))) * QY.width + zY);
            QY.pixels[iY + 3] < FY || (CY[gY] = dY, oY[4 * gY] = QY.pixels[iY] * mY, oY[4 * gY + 1] = QY.pixels[iY + 1] * mY, oY[4 * gY + 2] = QY.pixels[iY + 2] * mY, oY[4 * gY + 3] = 255)
          }
      }
      return fY(oY, bY, lY), oY
    }
    let pY = NaN,
      ZY = new Int32Array(0);

    function fY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QY => 0 !== YY[4 * QY + 3];
      const HY = new Uint8Array(QY * QY);
      for (let BY = 0; BY < QY * QY; BY++) HY[BY] = lY(BY) ? 1 : 0;
      const vY = (YY, bY) => YY >= 0 && bY >= 0 && YY < QY && bY < QY && 0 === HY[bY * QY + YY],
        qY = new Float32Array(QY * QY).fill(1 / 0),
        VY = function(YY) {
          if (YY !== pY) {
            const QY = Math.ceil(YY + 1),
              bY = [];
            for (let lY = -QY; lY <= QY; lY++)
              for (let HY = -QY; HY <= QY; HY++) {
                const QY = HY * HY + lY * lY;
                QY > 0 && QY < (YY + 1) ** 2 && bY.push(HY, lY, QY)
              }
            pY = YY, ZY = Int32Array.from(bY)
          }
          return ZY
        }(bY);
      for (let BY = 0; BY < QY; BY++)
        for (let YY = 0; YY < QY; YY++) {
          if (1 === HY[BY * QY + YY] && (vY(YY - 1, BY) || vY(YY + 1, BY) || vY(YY, BY - 1) || vY(YY, BY + 1)))
            for (let bY = 0; bY < VY.length; bY += 3) {
              const lY = YY + VY[bY],
                HY = BY + VY[bY + 1];
              if (lY >= 0 && HY >= 0 && lY < QY && HY < QY) {
                const YY = HY * QY + lY;
                qY[YY] = Math.min(qY[YY], VY[bY + 2])
              }
            }
        }
      for (let yY = 0; yY < QY * QY; yY++) 1 !== HY[yY] && qY[yY] !== 1 / 0 && (YY.set(BY, 4 * yY), YY[4 * yY + 3] = Math.round(255 * Math.min(1, bY + 1 - Math.sqrt(qY[yY]))))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);