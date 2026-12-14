export const id = 368;
export const ids = [368];
export const modules = {
  55370: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      ReadExrDataAsync: () => ZQ,
      _ExrTextureLoader: () => pQ
    });
    var lY = bY(42441),
      HY = bY(42597),
      vY = bY(42681);
    const qY = 4,
      BY = 4,
      VY = 1,
      yY = 2,
      pY = 8,
      ZY = 65536,
      fY = ZY >> 3,
      CY = 14,
      oY = 65537,
      FY = 1 << CY,
      xY = FY - 1,
      KY = 59,
      eY = 63,
      DY = 2 + eY - KY;
    var GY, AY;

    function LY(YY, QY) {
      const bY = new Uint8Array(YY);
      let lY = 0;
      for (; 0 != bY[QY.value + lY];) lY += 1;
      const HY = (new TextDecoder).decode(bY.slice(QY.value, QY.value + lY));
      return QY.value = QY.value + lY + 1, HY
    }

    function mY(YY, QY) {
      const bY = YY.getInt32(QY.value, !0);
      return QY.value += qY, bY
    }

    function PY(YY, QY) {
      const bY = YY.getUint32(QY.value, !0);
      return QY.value += qY, bY
    }

    function rY(YY, QY) {
      const bY = YY.getUint8(QY.value);
      return QY.value += VY, bY
    }

    function jY(YY, QY) {
      const bY = YY.getUint16(QY.value, !0);
      return QY.value += yY, bY
    }

    function cY(YY, QY) {
      const bY = YY[QY.value];
      return QY.value += VY, bY
    }

    function hY(YY, QY) {
      let bY;
      return bY = "getBigInt64" in DataView.prototype ? Number(YY.getBigInt64(QY.value, !0)) : YY.getUint32(QY.value + 4, !0) + Number(YY.getUint32(QY.value, !0) << 32), QY.value += pY, bY
    }

    function wY(YY, QY) {
      const bY = YY.getFloat32(QY.value, !0);
      return QY.value += BY, bY
    }

    function dY(YY, QY) {
      return (0, vY.b)(jY(YY, QY))
    }

    function gY(YY, QY) {
      return (0, vY.g)((0, HY.e)(wY(YY, QY), -vY.d, vY.d))
    }

    function zY(YY, QY, bY, lY) {
      switch (bY) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(YY, QY, bY) {
            const lY = (new TextDecoder).decode(new Uint8Array(YY).slice(QY.value, QY.value + bY));
            return QY.value = QY.value + bY, lY
          }(YY.buffer, QY, lY);
        case "chlist":
          return function(YY, QY, bY) {
            const lY = QY.value,
              HY = [];
            for (; QY.value < lY + bY - 1;) {
              const bY = LY(YY.buffer, QY),
                lY = mY(YY, QY),
                vY = rY(YY, QY);
              QY.value += 3;
              const qY = mY(YY, QY),
                BY = mY(YY, QY);
              HY.push({
                name: bY,
                pixelType: lY,
                pLinear: vY,
                xSampling: qY,
                ySampling: BY
              })
            }
            return QY.value += 1, HY
          }(YY, QY, lY);
        case "chromaticities":
          return function(YY, QY) {
            return {
              redX: wY(YY, QY),
              redY: wY(YY, QY),
              greenX: wY(YY, QY),
              greenY: wY(YY, QY),
              blueX: wY(YY, QY),
              blueY: wY(YY, QY),
              whiteX: wY(YY, QY),
              whiteY: wY(YY, QY)
            }
          }(YY, QY);
        case "compression":
          return function(YY, QY) {
            return rY(YY, QY)
          }(YY, QY);
        case "box2i":
          return function(YY, QY) {
            return {
              xMin: mY(YY, QY),
              yMin: mY(YY, QY),
              xMax: mY(YY, QY),
              yMax: mY(YY, QY)
            }
          }(YY, QY);
        case "lineOrder":
          return function(YY, QY) {
            const bY = rY(YY, QY);
            return AY[bY]
          }(YY, QY);
        case "float":
          return wY(YY, QY);
        case "v2f":
          return function(YY, QY) {
            return [wY(YY, QY), wY(YY, QY)]
          }(YY, QY);
        case "v3f":
          return function(YY, QY) {
            return [wY(YY, QY), wY(YY, QY), wY(YY, QY)]
          }(YY, QY);
        case "int":
          return mY(YY, QY);
        case "rational":
          return function(YY, QY) {
            return [mY(YY, QY), PY(YY, QY)]
          }(YY, QY);
        case "timecode":
          return function(YY, QY) {
            return [PY(YY, QY), PY(YY, QY)]
          }(YY, QY);
        case "preview":
          return QY.value += lY, "skipped";
        default:
          return void(QY.value += lY)
      }
    }

    function iY(YY) {
      for (let QY = 1; QY < YY.length; QY++) {
        const bY = YY[QY - 1] + YY[QY] - 128;
        YY[QY] = bY
      }
    }

    function uY(YY, QY) {
      let bY = 0,
        lY = Math.floor((YY.length + 1) / 2),
        HY = 0;
      const vY = YY.length - 1;
      for (; !(HY > vY) && (QY[HY++] = YY[bY++], !(HY > vY));) QY[HY++] = YY[lY++]
    }! function(YY) {
      YY[YY.NO_COMPRESSION = 0] = "NO_COMPRESSION", YY[YY.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", YY[YY.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", YY[YY.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", YY[YY.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", YY[YY.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(GY || (GY = {})),
    function(YY) {
      YY[YY.INCREASING_Y = 0] = "INCREASING_Y", YY[YY.DECREASING_Y = 1] = "DECREASING_Y"
    }(AY || (AY = {}));
    const OY = 20000630;

    function WY(YY, QY) {
      if (YY.getUint32(0, !0) != OY) throw new Error("Incorrect OpenEXR format");
      const bY = YY.getUint8(4),
        HY = YY.getUint8(5),
        vY = {
          singleTile: !!(2 & HY),
          longName: !!(4 & HY),
          deepFormat: !!(8 & HY),
          multiPart: !!(16 & HY)
        };
      QY.value = 8;
      const qY = {};
      let BY = !0;
      for (; BY;) {
        const bY = LY(YY.buffer, QY);
        if (bY) {
          const HY = LY(YY.buffer, QY),
            vY = zY(YY, QY, HY, PY(YY, QY));
          void 0 === vY ? lY.e.Warn(`Unknown header attribute type ${HY}'.`) : qY[bY] = vY
        } else BY = !1
      }
      if (0 != (-5 & HY)) throw new Error("Unsupported file format");
      return {
        version: bY,
        spec: vY,
        ...qY
      }
    }
    const tY = 32768,
      EY = 65535;

    function UY(YY, QY, bY, lY, HY) {
      for (; bY < YY;) QY = QY << 8 | cY(lY, HY), bY += 8;
      return {
        l: QY >> (bY -= YY) & (1 << YY) - 1,
        c: QY,
        lc: bY
      }
    }

    function NY(YY, QY, bY, lY) {
      return {
        c: YY = YY << 8 | cY(bY, lY),
        lc: QY += 8
      }
    }

    function IY(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      if (YY == QY) {
        if (lY < 8) {
          const YY = NY(bY, lY, HY, vY);
          bY = YY.c, lY = YY.lc
        }
        let YY = bY >> (lY -= 8);
        if (YY = new Uint8Array([YY])[0], BY.value + YY > VY) return null;
        const QY = qY[BY.value - 1];
        for (; YY-- > 0;) qY[BY.value++] = QY
      } else {
        if (!(BY.value < VY)) return null;
        qY[BY.value++] = YY
      }
      return {
        c: bY,
        lc: lY
      }
    }
    const sY = new Array(59);

    function nY(YY, QY, bY, lY, HY, vY) {
      const qY = QY;
      let BY = 0,
        VY = 0;
      for (; lY <= HY; lY++) {
        if (qY.value - QY.value > bY) return;
        let yY = UY(6, BY, VY, YY, qY);
        const pY = yY.l;
        if (BY = yY.c, VY = yY.lc, vY[lY] = pY, pY == eY) {
          if (qY.value - QY.value > bY) throw new Error("Error in HufUnpackEncTable");
          yY = UY(8, BY, VY, YY, qY);
          let pY = yY.l + DY;
          if (BY = yY.c, VY = yY.lc, lY + pY > HY + 1) throw new Error("Error in HufUnpackEncTable");
          for (; pY--;) vY[lY++] = 0;
          lY--
        } else if (pY >= KY) {
          let YY = pY - KY + 2;
          if (lY + YY > HY + 1) throw new Error("Error in HufUnpackEncTable");
          for (; YY--;) vY[lY++] = 0;
          lY--
        }
      }! function(YY) {
        for (let bY = 0; bY <= 58; ++bY) sY[bY] = 0;
        for (let bY = 0; bY < oY; ++bY) sY[YY[bY]] += 1;
        let QY = 0;
        for (let bY = 58; bY > 0; --bY) {
          const YY = QY + sY[bY] >> 1;
          sY[bY] = QY, QY = YY
        }
        for (let bY = 0; bY < oY; ++bY) {
          const QY = YY[bY];
          QY > 0 && (YY[bY] = QY | sY[QY]++ << 6)
        }
      }(vY)
    }

    function MY(YY) {
      return 63 & YY
    }

    function aY(YY) {
      return YY >> 6
    }

    function XY(YY, QY, bY, lY, HY, vY) {
      const qY = bY.value,
        BY = PY(QY, bY),
        VY = PY(QY, bY);
      bY.value += 4;
      const yY = PY(QY, bY);
      if (bY.value += 4, BY < 0 || BY >= oY || VY < 0 || VY >= oY) throw new Error("Wrong HUF_ENCSIZE");
      const pY = new Array(oY),
        ZY = new Array(FY);
      ! function(YY) {
        for (let QY = 0; QY < FY; QY++) YY[QY] = {}, YY[QY].len = 0, YY[QY].lit = 0, YY[QY].p = null
      }(ZY);
      if (nY(YY, bY, lY - (bY.value - qY), BY, VY, pY), yY > 8 * (lY - (bY.value - qY))) throw new Error("Wrong hufUncompress");
      ! function(YY, QY, bY, lY) {
        for (; QY <= bY; QY++) {
          const bY = aY(YY[QY]),
            HY = MY(YY[QY]);
          if (bY >> HY) throw new Error("Invalid table entry");
          if (HY > CY) {
            const YY = lY[bY >> HY - CY];
            if (YY.len) throw new Error("Invalid table entry");
            if (YY.lit++, YY.p) {
              const QY = YY.p;
              YY.p = new Array(YY.lit);
              for (let bY = 0; bY < YY.lit - 1; ++bY) YY.p[bY] = QY[bY]
            } else YY.p = new Array(1);
            YY.p[YY.lit - 1] = QY
          } else if (HY) {
            let YY = 0;
            for (let vY = 1 << CY - HY; vY > 0; vY--) {
              const vY = lY[(bY << CY - HY) + YY];
              if (vY.len || vY.p) throw new Error("Invalid table entry");
              vY.len = HY, vY.lit = QY, YY++
            }
          }
        }
      }(pY, BY, VY, ZY),
      function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        let yY = 0,
          pY = 0;
        const ZY = qY,
          fY = Math.trunc(lY.value + (HY + 7) / 8);
        for (; lY.value < fY;) {
          let HY = NY(yY, pY, bY, lY);
          for (yY = HY.c, pY = HY.lc; pY >= CY;) {
            const qY = QY[yY >> pY - CY & xY];
            if (qY.len) {
              pY -= qY.len;
              const YY = IY(qY.lit, vY, yY, pY, bY, lY, BY, VY, ZY);
              YY && (yY = YY.c, pY = YY.lc)
            } else {
              if (!qY.p) throw new Error("hufDecode issues");
              let QY;
              for (QY = 0; QY < qY.lit; QY++) {
                const CY = MY(YY[qY.p[QY]]);
                for (; pY < CY && lY.value < fY;) HY = NY(yY, pY, bY, lY), yY = HY.c, pY = HY.lc;
                if (pY >= CY && aY(YY[qY.p[QY]]) == (yY >> pY - CY & (1 << CY) - 1)) {
                  pY -= CY;
                  const YY = IY(qY.p[QY], vY, yY, pY, bY, lY, BY, VY, ZY);
                  YY && (yY = YY.c, pY = YY.lc);
                  break
                }
              }
              if (QY == qY.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const oY = 8 - HY & 7;
        for (yY >>= oY, pY -= oY; pY > 0;) {
          const YY = QY[yY << CY - pY & xY];
          if (!YY.len) throw new Error("HufDecode issues");
          {
            pY -= YY.len;
            const QY = IY(YY.lit, vY, yY, pY, bY, lY, BY, VY, ZY);
            QY && (yY = QY.c, pY = QY.lc)
          }
        }
      }(pY, ZY, YY, bY, yY, VY, vY, HY, {
        value: 0
      })
    }

    function TY(YY) {
      return 65535 & YY
    }

    function RY(YY) {
      const QY = TY(YY);
      return QY > 32767 ? QY - 65536 : QY
    }

    function SY(YY, QY) {
      const bY = RY(YY),
        lY = RY(QY),
        HY = bY + (1 & lY) + (lY >> 1);
      return {
        a: HY,
        b: HY - lY
      }
    }

    function JY(YY, QY) {
      const bY = TY(YY),
        lY = TY(QY),
        HY = bY - (lY >> 1) & EY;
      return {
        a: lY + HY - tY & EY,
        b: HY
      }
    }

    function kY(YY, QY, bY, lY, HY, vY, qY) {
      const BY = qY < 16384,
        VY = bY > HY ? HY : bY;
      let yY, pY, ZY = 1;
      for (; ZY <= VY;) ZY <<= 1;
      for (ZY >>= 1, yY = ZY, ZY >>= 1; ZY >= 1;) {
        pY = 0;
        const qY = pY + vY * (HY - yY),
          VY = vY * ZY,
          fY = vY * yY,
          CY = lY * ZY,
          oY = lY * yY;
        let FY, xY, KY, eY;
        for (; pY <= qY; pY += fY) {
          let HY = pY;
          const vY = pY + lY * (bY - yY);
          for (; HY <= vY; HY += oY) {
            const bY = HY + CY,
              lY = HY + VY,
              vY = lY + CY;
            if (BY) {
              let qY = SY(YY[HY + QY], YY[lY + QY]);
              FY = qY.a, KY = qY.b, qY = SY(YY[bY + QY], YY[vY + QY]), xY = qY.a, eY = qY.b, qY = SY(FY, xY), YY[HY + QY] = qY.a, YY[bY + QY] = qY.b, qY = SY(KY, eY), YY[lY + QY] = qY.a, YY[vY + QY] = qY.b
            } else {
              let qY = JY(YY[HY + QY], YY[lY + QY]);
              FY = qY.a, KY = qY.b, qY = JY(YY[bY + QY], YY[vY + QY]), xY = qY.a, eY = qY.b, qY = JY(FY, xY), YY[HY + QY] = qY.a, YY[bY + QY] = qY.b, qY = JY(KY, eY), YY[lY + QY] = qY.a, YY[vY + QY] = qY.b
            }
          }
          if (bY & ZY) {
            const bY = HY + VY;
            let lY;
            lY = BY ? SY(YY[HY + QY], YY[bY + QY]) : JY(YY[HY + QY], YY[bY + QY]), FY = lY.a, YY[bY + QY] = lY.b, YY[HY + QY] = FY
          }
        }
        if (HY & ZY) {
          let HY = pY;
          const vY = pY + lY * (bY - yY);
          for (; HY <= vY; HY += oY) {
            const bY = HY + CY;
            let lY;
            lY = BY ? SY(YY[HY + QY], YY[bY + QY]) : JY(YY[HY + QY], YY[bY + QY]), FY = lY.a, YY[bY + QY] = lY.b, YY[HY + QY] = FY
          }
        }
        yY = ZY, ZY >>= 1
      }
      return pY
    }

    function YQ(YY) {
      return new DataView(YY.array.buffer, YY.offset.value, YY.size)
    }

    function QQ(YY) {
      const QY = YY.viewer.buffer.slice(YY.offset.value, YY.offset.value + YY.size),
        bY = new Uint8Array(function(YY) {
          let QY = YY.byteLength;
          const bY = [];
          let lY = 0;
          const HY = new DataView(YY);
          for (; QY > 0;) {
            const YY = HY.getInt8(lY++);
            if (YY < 0) {
              const vY = -YY;
              QY -= vY + 1;
              for (let YY = 0; YY < vY; YY++) bY.push(HY.getUint8(lY++))
            } else {
              const vY = YY;
              QY -= 2;
              const qY = HY.getUint8(lY++);
              for (let YY = 0; YY < vY + 1; YY++) bY.push(qY)
            }
          }
          return bY
        }(QY)),
        lY = new Uint8Array(bY.length);
      return iY(bY), uY(bY, lY), new DataView(lY.buffer)
    }

    function bQ(YY) {
      const QY = YY.array.slice(YY.offset.value, YY.offset.value + YY.size),
        bY = fflate.unzlibSync(QY),
        lY = new Uint8Array(bY.length);
      return iY(bY), uY(bY, lY), new DataView(lY.buffer)
    }

    function lQ(YY) {
      const QY = YY.array.slice(YY.offset.value, YY.offset.value + YY.size),
        bY = fflate.unzlibSync(QY),
        lY = YY.lines * YY.channels * YY.width,
        HY = 1 == YY.type ? new Uint16Array(lY) : new Uint32Array(lY);
      let vY = 0,
        qY = 0;
      const BY = new Array(4);
      for (let VY = 0; VY < YY.lines; VY++)
        for (let QY = 0; QY < YY.channels; QY++) {
          let QY = 0;
          switch (YY.type) {
            case 1:
              BY[0] = vY, BY[1] = BY[0] + YY.width, vY = BY[1] + YY.width;
              for (let lY = 0; lY < YY.width; ++lY) {
                QY += bY[BY[0]++] << 8 | bY[BY[1]++], HY[qY] = QY, qY++
              }
              break;
            case 2:
              BY[0] = vY, BY[1] = BY[0] + YY.width, BY[2] = BY[1] + YY.width, vY = BY[2] + YY.width;
              for (let lY = 0; lY < YY.width; ++lY) {
                QY += bY[BY[0]++] << 24 | bY[BY[1]++] << 16 | bY[BY[2]++] << 8, HY[qY] = QY, qY++
              }
          }
        }
      return new DataView(HY.buffer)
    }

    function HQ(YY) {
      const QY = YY.viewer,
        bY = {
          value: YY.offset.value
        },
        lY = new Uint16Array(YY.width * YY.scanlineBlockSize * (YY.channels * YY.type)),
        HY = new Uint8Array(fY);
      let vY = 0;
      const qY = new Array(YY.channels);
      for (let yY = 0; yY < YY.channels; yY++) qY[yY] = {}, qY[yY].start = vY, qY[yY].end = qY[yY].start, qY[yY].nx = YY.width, qY[yY].ny = YY.lines, qY[yY].size = YY.type, vY += qY[yY].nx * qY[yY].ny * qY[yY].size;
      const BY = jY(QY, bY),
        VY = jY(QY, bY);
      if (VY >= fY) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (BY <= VY)
        for (let yY = 0; yY < VY - BY + 1; yY++) HY[yY + BY] = rY(QY, bY);
      const pY = new Uint16Array(ZY),
        CY = function(YY, QY) {
          let bY = 0;
          for (let HY = 0; HY < ZY; ++HY)(0 == HY || YY[HY >> 3] & 1 << (7 & HY)) && (QY[bY++] = HY);
          const lY = bY - 1;
          for (; bY < ZY;) QY[bY++] = 0;
          return lY
        }(HY, pY),
        oY = PY(QY, bY);
      XY(YY.array, QY, bY, oY, lY, vY);
      for (let yY = 0; yY < YY.channels; ++yY) {
        const YY = qY[yY];
        for (let QY = 0; QY < qY[yY].size; ++QY) kY(lY, YY.start + QY, YY.nx, YY.size, YY.ny, YY.nx * YY.size, CY)
      }! function(YY, QY, bY) {
        for (let lY = 0; lY < bY; ++lY) QY[lY] = YY[QY[lY]]
      }(pY, lY, vY);
      let FY = 0;
      const xY = new Uint8Array(lY.buffer.byteLength);
      for (let ZY = 0; ZY < YY.lines; ZY++)
        for (let QY = 0; QY < YY.channels; QY++) {
          const YY = qY[QY],
            bY = YY.nx * YY.size,
            HY = new Uint8Array(lY.buffer, YY.end * yY, bY * yY);
          xY.set(HY, FY), FY += bY * yY, YY.end += bY
        }
      return new DataView(xY.buffer)
    }
    var vQ, qQ = bY(42706);
    ! function(YY) {
      YY[YY.Float = 0] = "Float", YY[YY.HalfFloat = 1] = "HalfFloat"
    }(vQ || (vQ = {}));
    class BQ {}
    async function VQ(YY, QY, bY, lY) {
      const HY = {
        size: 0,
        viewer: QY,
        array: new Uint8Array(QY.buffer),
        offset: bY,
        width: YY.dataWindow.xMax - YY.dataWindow.xMin + 1,
        height: YY.dataWindow.yMax - YY.dataWindow.yMin + 1,
        channels: YY.channels.length,
        channelLineOffsets: {},
        scanOrder: () => 0,
        bytesPerLine: 0,
        outLineWidth: 0,
        lines: 0,
        scanlineBlockSize: 0,
        inputSize: null,
        type: 0,
        uncompress: null,
        getter: () => 0,
        format: 5,
        outputChannels: 0,
        decodeChannels: {},
        blockCount: null,
        byteArray: null,
        linearSpace: !1,
        textureType: 0
      };
      switch (YY.compression) {
        case GY.NO_COMPRESSION:
          HY.lines = 1, HY.uncompress = YQ;
          break;
        case GY.RLE_COMPRESSION:
          HY.lines = 1, HY.uncompress = QQ;
          break;
        case GY.ZIPS_COMPRESSION:
          HY.lines = 1, HY.uncompress = bQ, await qQ.f.LoadScriptAsync(BQ.FFLATEUrl);
          break;
        case GY.ZIP_COMPRESSION:
          HY.lines = 16, HY.uncompress = bQ, await qQ.f.LoadScriptAsync(BQ.FFLATEUrl);
          break;
        case GY.PIZ_COMPRESSION:
          HY.lines = 32, HY.uncompress = HQ;
          break;
        case GY.PXR24_COMPRESSION:
          HY.lines = 16, HY.uncompress = lQ, await qQ.f.LoadScriptAsync(BQ.FFLATEUrl);
          break;
        default:
          throw new Error(GY[YY.compression] + " is unsupported")
      }
      HY.scanlineBlockSize = HY.lines;
      const vY = {};
      for (const BY of YY.channels) switch (BY.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          vY[BY.name] = !0, HY.type = BY.pixelType
      }
      let qY = !1;
      if (vY.R && vY.G && vY.B && vY.A) HY.outputChannels = 4, HY.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vY.R && vY.G && vY.B) qY = !0, HY.outputChannels = 4, HY.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vY.R && vY.G) HY.outputChannels = 2, HY.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (vY.R) HY.outputChannels = 1, HY.decodeChannels = {
        R: 0
      };
      else {
        if (!vY.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        HY.outputChannels = 1, HY.decodeChannels = {
          Y: 0
        }
      }
      if (1 === HY.type) switch (lY) {
        case vQ.Float:
          HY.getter = dY, HY.inputSize = yY;
          break;
        case vQ.HalfFloat:
          HY.getter = jY, HY.inputSize = yY
      } else {
        if (2 !== HY.type) throw new Error("Unsupported pixelType " + HY.type + " for " + YY.compression);
        switch (lY) {
          case vQ.Float:
            HY.getter = wY, HY.inputSize = BY;
            break;
          case vQ.HalfFloat:
            HY.getter = gY, HY.inputSize = BY
        }
      }
      HY.blockCount = HY.height / HY.scanlineBlockSize;
      for (let BY = 0; BY < HY.blockCount; BY++) hY(QY, bY);
      const VY = HY.width * HY.height * HY.outputChannels;
      switch (lY) {
        case vQ.Float:
          HY.byteArray = new Float32Array(VY), HY.textureType = 1, qY && HY.byteArray.fill(1, 0, VY);
          break;
        case vQ.HalfFloat:
          HY.byteArray = new Uint16Array(VY), HY.textureType = 2, qY && HY.byteArray.fill(15360, 0, VY);
          break;
        default:
          throw new Error("Unsupported type: " + lY)
      }
      let pY = 0;
      for (const BY of YY.channels) void 0 !== HY.decodeChannels[BY.name] && (HY.channelLineOffsets[BY.name] = pY * HY.width), pY += 2 * BY.pixelType;
      return HY.bytesPerLine = HY.width * pY, HY.outLineWidth = HY.width * HY.outputChannels, "INCREASING_Y" === YY.lineOrder ? HY.scanOrder = YY => YY : HY.scanOrder = YY => HY.height - 1 - YY, 4 == HY.outputChannels ? (HY.format = 5, HY.linearSpace = !0) : (HY.format = 6, HY.linearSpace = !1), HY
    }

    function yQ(YY, QY, bY, lY) {
      const HY = {
        value: 0
      };
      for (let vY = 0; vY < YY.height / YY.scanlineBlockSize; vY++) {
        const qY = mY(bY, lY) - QY.dataWindow.yMin;
        YY.size = PY(bY, lY), YY.lines = qY + YY.scanlineBlockSize > YY.height ? YY.height - qY : YY.scanlineBlockSize;
        const BY = YY.size < YY.lines * YY.bytesPerLine && YY.uncompress ? YY.uncompress(YY) : YQ(YY);
        lY.value += YY.size;
        for (let bY = 0; bY < YY.scanlineBlockSize; bY++) {
          const lY = vY * YY.scanlineBlockSize,
            qY = bY + YY.scanOrder(lY);
          if (qY >= YY.height) continue;
          const VY = bY * YY.bytesPerLine,
            yY = (YY.height - 1 - qY) * YY.outLineWidth;
          for (let bY = 0; bY < YY.channels; bY++) {
            const lY = QY.channels[bY].name,
              vY = YY.channelLineOffsets[lY],
              qY = YY.decodeChannels[lY];
            if (void 0 !== qY) {
              HY.value = VY + vY;
              for (let QY = 0; QY < YY.width; QY++) {
                const bY = yY + QY * YY.outputChannels + qY;
                YY.byteArray && (YY.byteArray[bY] = YY.getter(BY, HY))
              }
            }
          }
        }
      }
    }
    BQ.DefaultOutputType = vQ.HalfFloat, BQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class pQ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(YY, QY, bY, lY, HY) {
        throw ".exr not supported in Cube."
      }
      loadData(YY, QY, bY) {
        const HY = new DataView(YY.buffer),
          vY = {
            value: 0
          },
          qY = WY(HY, vY);
        VQ(qY, HY, vY, BQ.DefaultOutputType).then((YY => {
          yQ(YY, qY, HY, vY);
          const lY = qY.dataWindow.xMax - qY.dataWindow.xMin + 1,
            BY = qY.dataWindow.yMax - qY.dataWindow.yMin + 1;
          bY(lY, BY, QY.generateMipMaps, !1, (() => {
            const bY = QY.GK();
            QY.format = qY.format, QY.type = YY.textureType, QY.invertY = !1, QY._gammaSpace = !qY.linearSpace, YY.byteArray && bY._uploadDataToTextureDirectly(QY, YY.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((YY => {
          lY.e.Error("Failed to load EXR texture: ", YY)
        }))
      }
    }
    async function ZQ(YY) {
      const QY = new DataView(YY),
        bY = {
          value: 0
        },
        HY = WY(QY, bY);
      try {
        const YY = await VQ(HY, QY, bY, vQ.Float);
        return yQ(YY, HY, QY, bY), YY.byteArray ? {
          width: HY.dataWindow.xMax - HY.dataWindow.xMin + 1,
          height: HY.dataWindow.yMax - HY.dataWindow.yMin + 1,
          data: new Float32Array(YY.byteArray)
        } : (lY.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (vY) {
        lY.e.Error("Failed to load EXR data: ", vY)
      }
      return {
        width: 0,
        height: 0,
        data: null
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);