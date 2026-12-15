export const id = 381;
export const ids = [381];
export const modules = {
  56067: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ReadExrDataAsync: () => jJ,
      _ExrTextureLoader: () => zJ
    });
    var kD = FD(43127),
      sD = FD(43292),
      UD = FD(43370);
    const xD = 4,
      dD = 4,
      uD = 1,
      pD = 2,
      zD = 8,
      jD = 65536,
      tD = jD >> 3,
      eD = 14,
      yD = 65537,
      hD = 1 << eD,
      rD = hD - 1,
      GD = 59,
      BD = 63,
      LD = 2 + BD - GD;
    var SD, fD;

    function nD(DD, JD) {
      const FD = new Uint8Array(DD);
      let kD = 0;
      for (; 0 != FD[JD.value + kD];) kD += 1;
      const sD = (new TextDecoder).decode(FD.slice(JD.value, JD.value + kD));
      return JD.value = JD.value + kD + 1, sD
    }

    function qD(DD, JD) {
      const FD = DD.getInt32(JD.value, !0);
      return JD.value += xD, FD
    }

    function ID(DD, JD) {
      const FD = DD.getUint32(JD.value, !0);
      return JD.value += xD, FD
    }

    function cD(DD, JD) {
      const FD = DD.getUint8(JD.value);
      return JD.value += uD, FD
    }

    function CD(DD, JD) {
      const FD = DD.getUint16(JD.value, !0);
      return JD.value += pD, FD
    }

    function ZD(DD, JD) {
      const FD = DD[JD.value];
      return JD.value += uD, FD
    }

    function VD(DD, JD) {
      let FD;
      return FD = "getBigInt64" in DataView.prototype ? Number(DD.getBigInt64(JD.value, !0)) : DD.getUint32(JD.value + 4, !0) + Number(DD.getUint32(JD.value, !0) << 32), JD.value += zD, FD
    }

    function bD(DD, JD) {
      const FD = DD.getFloat32(JD.value, !0);
      return JD.value += dD, FD
    }

    function TD(DD, JD) {
      return (0, UD.c)(CD(DD, JD))
    }

    function iD(DD, JD) {
      return (0, UD.g)((0, sD.c)(bD(DD, JD), -UD.d, UD.d))
    }

    function mD(DD, JD, FD, kD) {
      switch (FD) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(DD, JD, FD) {
            const kD = (new TextDecoder).decode(new Uint8Array(DD).slice(JD.value, JD.value + FD));
            return JD.value = JD.value + FD, kD
          }(DD.buffer, JD, kD);
        case "chlist":
          return function(DD, JD, FD) {
            const kD = JD.value,
              sD = [];
            for (; JD.value < kD + FD - 1;) {
              const FD = nD(DD.buffer, JD),
                kD = qD(DD, JD),
                UD = cD(DD, JD);
              JD.value += 3;
              const xD = qD(DD, JD),
                dD = qD(DD, JD);
              sD.push({
                name: FD,
                pixelType: kD,
                pLinear: UD,
                xSampling: xD,
                ySampling: dD
              })
            }
            return JD.value += 1, sD
          }(DD, JD, kD);
        case "chromaticities":
          return function(DD, JD) {
            return {
              redX: bD(DD, JD),
              redY: bD(DD, JD),
              greenX: bD(DD, JD),
              greenY: bD(DD, JD),
              blueX: bD(DD, JD),
              blueY: bD(DD, JD),
              whiteX: bD(DD, JD),
              whiteY: bD(DD, JD)
            }
          }(DD, JD);
        case "compression":
          return function(DD, JD) {
            return cD(DD, JD)
          }(DD, JD);
        case "box2i":
          return function(DD, JD) {
            return {
              xMin: qD(DD, JD),
              yMin: qD(DD, JD),
              xMax: qD(DD, JD),
              yMax: qD(DD, JD)
            }
          }(DD, JD);
        case "lineOrder":
          return function(DD, JD) {
            const FD = cD(DD, JD);
            return fD[FD]
          }(DD, JD);
        case "float":
          return bD(DD, JD);
        case "v2f":
          return function(DD, JD) {
            return [bD(DD, JD), bD(DD, JD)]
          }(DD, JD);
        case "v3f":
          return function(DD, JD) {
            return [bD(DD, JD), bD(DD, JD), bD(DD, JD)]
          }(DD, JD);
        case "int":
          return qD(DD, JD);
        case "rational":
          return function(DD, JD) {
            return [qD(DD, JD), ID(DD, JD)]
          }(DD, JD);
        case "timecode":
          return function(DD, JD) {
            return [ID(DD, JD), ID(DD, JD)]
          }(DD, JD);
        case "preview":
          return JD.value += kD, "skipped";
        default:
          return void(JD.value += kD)
      }
    }

    function KD(DD) {
      for (let JD = 1; JD < DD.length; JD++) {
        const FD = DD[JD - 1] + DD[JD] - 128;
        DD[JD] = FD
      }
    }

    function ED(DD, JD) {
      let FD = 0,
        kD = Math.floor((DD.length + 1) / 2),
        sD = 0;
      const UD = DD.length - 1;
      for (; !(sD > UD) && (JD[sD++] = DD[FD++], !(sD > UD));) JD[sD++] = DD[kD++]
    }! function(DD) {
      DD[DD.NO_COMPRESSION = 0] = "NO_COMPRESSION", DD[DD.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", DD[DD.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", DD[DD.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", DD[DD.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", DD[DD.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(SD || (SD = {})),
    function(DD) {
      DD[DD.INCREASING_Y = 0] = "INCREASING_Y", DD[DD.DECREASING_Y = 1] = "DECREASING_Y"
    }(fD || (fD = {}));
    const YD = 20000630;

    function MD(DD, JD) {
      if (DD.getUint32(0, !0) != YD) throw new Error("Incorrect OpenEXR format");
      const FD = DD.getUint8(4),
        sD = DD.getUint8(5),
        UD = {
          singleTile: !!(2 & sD),
          longName: !!(4 & sD),
          deepFormat: !!(8 & sD),
          multiPart: !!(16 & sD)
        };
      JD.value = 8;
      const xD = {};
      let dD = !0;
      for (; dD;) {
        const FD = nD(DD.buffer, JD);
        if (FD) {
          const sD = nD(DD.buffer, JD),
            UD = mD(DD, JD, sD, ID(DD, JD));
          void 0 === UD ? kD.b.Warn(`Unknown header attribute type ${sD}'.`) : xD[FD] = UD
        } else dD = !1
      }
      if (0 != (-5 & sD)) throw new Error("Unsupported file format");
      return {
        version: FD,
        spec: UD,
        ...xD
      }
    }
    const ND = 32768,
      aD = 65535;

    function RD(DD, JD, FD, kD, sD) {
      for (; FD < DD;) JD = JD << 8 | ZD(kD, sD), FD += 8;
      return {
        l: JD >> (FD -= DD) & (1 << DD) - 1,
        c: JD,
        lc: FD
      }
    }

    function HD(DD, JD, FD, kD) {
      return {
        c: DD = DD << 8 | ZD(FD, kD),
        lc: JD += 8
      }
    }

    function oD(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
      if (DD == JD) {
        if (kD < 8) {
          const DD = HD(FD, kD, sD, UD);
          FD = DD.c, kD = DD.lc
        }
        let DD = FD >> (kD -= 8);
        if (DD = new Uint8Array([DD])[0], dD.value + DD > uD) return null;
        const JD = xD[dD.value - 1];
        for (; DD-- > 0;) xD[dD.value++] = JD
      } else {
        if (!(dD.value < uD)) return null;
        xD[dD.value++] = DD
      }
      return {
        c: FD,
        lc: kD
      }
    }
    const gD = new Array(59);

    function vD(DD, JD, FD, kD, sD, UD) {
      const xD = JD;
      let dD = 0,
        uD = 0;
      for (; kD <= sD; kD++) {
        if (xD.value - JD.value > FD) return;
        let pD = RD(6, dD, uD, DD, xD);
        const zD = pD.l;
        if (dD = pD.c, uD = pD.lc, UD[kD] = zD, zD == BD) {
          if (xD.value - JD.value > FD) throw new Error("Error in HufUnpackEncTable");
          pD = RD(8, dD, uD, DD, xD);
          let zD = pD.l + LD;
          if (dD = pD.c, uD = pD.lc, kD + zD > sD + 1) throw new Error("Error in HufUnpackEncTable");
          for (; zD--;) UD[kD++] = 0;
          kD--
        } else if (zD >= GD) {
          let DD = zD - GD + 2;
          if (kD + DD > sD + 1) throw new Error("Error in HufUnpackEncTable");
          for (; DD--;) UD[kD++] = 0;
          kD--
        }
      }! function(DD) {
        for (let FD = 0; FD <= 58; ++FD) gD[FD] = 0;
        for (let FD = 0; FD < yD; ++FD) gD[DD[FD]] += 1;
        let JD = 0;
        for (let FD = 58; FD > 0; --FD) {
          const DD = JD + gD[FD] >> 1;
          gD[FD] = JD, JD = DD
        }
        for (let FD = 0; FD < yD; ++FD) {
          const JD = DD[FD];
          JD > 0 && (DD[FD] = JD | gD[JD]++ << 6)
        }
      }(UD)
    }

    function PD(DD) {
      return 63 & DD
    }

    function lD(DD) {
      return DD >> 6
    }

    function OD(DD, JD, FD, kD, sD, UD) {
      const xD = FD.value,
        dD = ID(JD, FD),
        uD = ID(JD, FD);
      FD.value += 4;
      const pD = ID(JD, FD);
      if (FD.value += 4, dD < 0 || dD >= yD || uD < 0 || uD >= yD) throw new Error("Wrong HUF_ENCSIZE");
      const zD = new Array(yD),
        jD = new Array(hD);
      ! function(DD) {
        for (let JD = 0; JD < hD; JD++) DD[JD] = {}, DD[JD].len = 0, DD[JD].lit = 0, DD[JD].p = null
      }(jD);
      if (vD(DD, FD, kD - (FD.value - xD), dD, uD, zD), pD > 8 * (kD - (FD.value - xD))) throw new Error("Wrong hufUncompress");
      ! function(DD, JD, FD, kD) {
        for (; JD <= FD; JD++) {
          const FD = lD(DD[JD]),
            sD = PD(DD[JD]);
          if (FD >> sD) throw new Error("Invalid table entry");
          if (sD > eD) {
            const DD = kD[FD >> sD - eD];
            if (DD.len) throw new Error("Invalid table entry");
            if (DD.lit++, DD.p) {
              const JD = DD.p;
              DD.p = new Array(DD.lit);
              for (let FD = 0; FD < DD.lit - 1; ++FD) DD.p[FD] = JD[FD]
            } else DD.p = new Array(1);
            DD.p[DD.lit - 1] = JD
          } else if (sD) {
            let DD = 0;
            for (let UD = 1 << eD - sD; UD > 0; UD--) {
              const UD = kD[(FD << eD - sD) + DD];
              if (UD.len || UD.p) throw new Error("Invalid table entry");
              UD.len = sD, UD.lit = JD, DD++
            }
          }
        }
      }(zD, dD, uD, jD),
      function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        let pD = 0,
          zD = 0;
        const jD = xD,
          tD = Math.trunc(kD.value + (sD + 7) / 8);
        for (; kD.value < tD;) {
          let sD = HD(pD, zD, FD, kD);
          for (pD = sD.c, zD = sD.lc; zD >= eD;) {
            const xD = JD[pD >> zD - eD & rD];
            if (xD.len) {
              zD -= xD.len;
              const DD = oD(xD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
              DD && (pD = DD.c, zD = DD.lc)
            } else {
              if (!xD.p) throw new Error("hufDecode issues");
              let JD;
              for (JD = 0; JD < xD.lit; JD++) {
                const eD = PD(DD[xD.p[JD]]);
                for (; zD < eD && kD.value < tD;) sD = HD(pD, zD, FD, kD), pD = sD.c, zD = sD.lc;
                if (zD >= eD && lD(DD[xD.p[JD]]) == (pD >> zD - eD & (1 << eD) - 1)) {
                  zD -= eD;
                  const DD = oD(xD.p[JD], UD, pD, zD, FD, kD, dD, uD, jD);
                  DD && (pD = DD.c, zD = DD.lc);
                  break
                }
              }
              if (JD == xD.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const yD = 8 - sD & 7;
        for (pD >>= yD, zD -= yD; zD > 0;) {
          const DD = JD[pD << eD - zD & rD];
          if (!DD.len) throw new Error("HufDecode issues");
          {
            zD -= DD.len;
            const JD = oD(DD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
            JD && (pD = JD.c, zD = JD.lc)
          }
        }
      }(zD, jD, DD, FD, pD, uD, UD, sD, {
        value: 0
      })
    }

    function QD(DD) {
      return 65535 & DD
    }

    function XD(DD) {
      const JD = QD(DD);
      return JD > 32767 ? JD - 65536 : JD
    }

    function wD(DD, JD) {
      const FD = XD(DD),
        kD = XD(JD),
        sD = FD + (1 & kD) + (kD >> 1);
      return {
        a: sD,
        b: sD - kD
      }
    }

    function WD(DD, JD) {
      const FD = QD(DD),
        kD = QD(JD),
        sD = FD - (kD >> 1) & aD;
      return {
        a: kD + sD - ND & aD,
        b: sD
      }
    }

    function AD(DD, JD, FD, kD, sD, UD, xD) {
      const dD = xD < 16384,
        uD = FD > sD ? sD : FD;
      let pD, zD, jD = 1;
      for (; jD <= uD;) jD <<= 1;
      for (jD >>= 1, pD = jD, jD >>= 1; jD >= 1;) {
        zD = 0;
        const xD = zD + UD * (sD - pD),
          uD = UD * jD,
          tD = UD * pD,
          eD = kD * jD,
          yD = kD * pD;
        let hD, rD, GD, BD;
        for (; zD <= xD; zD += tD) {
          let sD = zD;
          const UD = zD + kD * (FD - pD);
          for (; sD <= UD; sD += yD) {
            const FD = sD + eD,
              kD = sD + uD,
              UD = kD + eD;
            if (dD) {
              let xD = wD(DD[sD + JD], DD[kD + JD]);
              hD = xD.a, GD = xD.b, xD = wD(DD[FD + JD], DD[UD + JD]), rD = xD.a, BD = xD.b, xD = wD(hD, rD), DD[sD + JD] = xD.a, DD[FD + JD] = xD.b, xD = wD(GD, BD), DD[kD + JD] = xD.a, DD[UD + JD] = xD.b
            } else {
              let xD = WD(DD[sD + JD], DD[kD + JD]);
              hD = xD.a, GD = xD.b, xD = WD(DD[FD + JD], DD[UD + JD]), rD = xD.a, BD = xD.b, xD = WD(hD, rD), DD[sD + JD] = xD.a, DD[FD + JD] = xD.b, xD = WD(GD, BD), DD[kD + JD] = xD.a, DD[UD + JD] = xD.b
            }
          }
          if (FD & jD) {
            const FD = sD + uD;
            let kD;
            kD = dD ? wD(DD[sD + JD], DD[FD + JD]) : WD(DD[sD + JD], DD[FD + JD]), hD = kD.a, DD[FD + JD] = kD.b, DD[sD + JD] = hD
          }
        }
        if (sD & jD) {
          let sD = zD;
          const UD = zD + kD * (FD - pD);
          for (; sD <= UD; sD += yD) {
            const FD = sD + eD;
            let kD;
            kD = dD ? wD(DD[sD + JD], DD[FD + JD]) : WD(DD[sD + JD], DD[FD + JD]), hD = kD.a, DD[FD + JD] = kD.b, DD[sD + JD] = hD
          }
        }
        pD = jD, jD >>= 1
      }
      return zD
    }

    function DJ(DD) {
      return new DataView(DD.array.buffer, DD.offset.value, DD.size)
    }

    function JJ(DD) {
      const JD = DD.viewer.buffer.slice(DD.offset.value, DD.offset.value + DD.size),
        FD = new Uint8Array(function(DD) {
          let JD = DD.byteLength;
          const FD = [];
          let kD = 0;
          const sD = new DataView(DD);
          for (; JD > 0;) {
            const DD = sD.getInt8(kD++);
            if (DD < 0) {
              const UD = -DD;
              JD -= UD + 1;
              for (let DD = 0; DD < UD; DD++) FD.push(sD.getUint8(kD++))
            } else {
              const UD = DD;
              JD -= 2;
              const xD = sD.getUint8(kD++);
              for (let DD = 0; DD < UD + 1; DD++) FD.push(xD)
            }
          }
          return FD
        }(JD)),
        kD = new Uint8Array(FD.length);
      return KD(FD), ED(FD, kD), new DataView(kD.buffer)
    }

    function FJ(DD) {
      const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
        FD = fflate.unzlibSync(JD),
        kD = new Uint8Array(FD.length);
      return KD(FD), ED(FD, kD), new DataView(kD.buffer)
    }

    function kJ(DD) {
      const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
        FD = fflate.unzlibSync(JD),
        kD = DD.lines * DD.channels * DD.width,
        sD = 1 == DD.type ? new Uint16Array(kD) : new Uint32Array(kD);
      let UD = 0,
        xD = 0;
      const dD = new Array(4);
      for (let uD = 0; uD < DD.lines; uD++)
        for (let JD = 0; JD < DD.channels; JD++) {
          let JD = 0;
          switch (DD.type) {
            case 1:
              dD[0] = UD, dD[1] = dD[0] + DD.width, UD = dD[1] + DD.width;
              for (let kD = 0; kD < DD.width; ++kD) {
                JD += FD[dD[0]++] << 8 | FD[dD[1]++], sD[xD] = JD, xD++
              }
              break;
            case 2:
              dD[0] = UD, dD[1] = dD[0] + DD.width, dD[2] = dD[1] + DD.width, UD = dD[2] + DD.width;
              for (let kD = 0; kD < DD.width; ++kD) {
                JD += FD[dD[0]++] << 24 | FD[dD[1]++] << 16 | FD[dD[2]++] << 8, sD[xD] = JD, xD++
              }
          }
        }
      return new DataView(sD.buffer)
    }

    function sJ(DD) {
      const JD = DD.viewer,
        FD = {
          value: DD.offset.value
        },
        kD = new Uint16Array(DD.width * DD.scanlineBlockSize * (DD.channels * DD.type)),
        sD = new Uint8Array(tD);
      let UD = 0;
      const xD = new Array(DD.channels);
      for (let pD = 0; pD < DD.channels; pD++) xD[pD] = {}, xD[pD].start = UD, xD[pD].end = xD[pD].start, xD[pD].nx = DD.width, xD[pD].ny = DD.lines, xD[pD].size = DD.type, UD += xD[pD].nx * xD[pD].ny * xD[pD].size;
      const dD = CD(JD, FD),
        uD = CD(JD, FD);
      if (uD >= tD) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (dD <= uD)
        for (let pD = 0; pD < uD - dD + 1; pD++) sD[pD + dD] = cD(JD, FD);
      const zD = new Uint16Array(jD),
        eD = function(DD, JD) {
          let FD = 0;
          for (let sD = 0; sD < jD; ++sD)(0 == sD || DD[sD >> 3] & 1 << (7 & sD)) && (JD[FD++] = sD);
          const kD = FD - 1;
          for (; FD < jD;) JD[FD++] = 0;
          return kD
        }(sD, zD),
        yD = ID(JD, FD);
      OD(DD.array, JD, FD, yD, kD, UD);
      for (let pD = 0; pD < DD.channels; ++pD) {
        const DD = xD[pD];
        for (let JD = 0; JD < xD[pD].size; ++JD) AD(kD, DD.start + JD, DD.nx, DD.size, DD.ny, DD.nx * DD.size, eD)
      }! function(DD, JD, FD) {
        for (let kD = 0; kD < FD; ++kD) JD[kD] = DD[JD[kD]]
      }(zD, kD, UD);
      let hD = 0;
      const rD = new Uint8Array(kD.buffer.byteLength);
      for (let jD = 0; jD < DD.lines; jD++)
        for (let JD = 0; JD < DD.channels; JD++) {
          const DD = xD[JD],
            FD = DD.nx * DD.size,
            sD = new Uint8Array(kD.buffer, DD.end * pD, FD * pD);
          rD.set(sD, hD), hD += FD * pD, DD.end += FD
        }
      return new DataView(rD.buffer)
    }
    var UJ, xJ = FD(43397);
    ! function(DD) {
      DD[DD.Float = 0] = "Float", DD[DD.HalfFloat = 1] = "HalfFloat"
    }(UJ || (UJ = {}));
    class dJ {}
    async function uJ(DD, JD, FD, kD) {
      const sD = {
        size: 0,
        viewer: JD,
        array: new Uint8Array(JD.buffer),
        offset: FD,
        width: DD.dataWindow.xMax - DD.dataWindow.xMin + 1,
        height: DD.dataWindow.yMax - DD.dataWindow.yMin + 1,
        channels: DD.channels.length,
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
      switch (DD.compression) {
        case SD.NO_COMPRESSION:
          sD.lines = 1, sD.uncompress = DJ;
          break;
        case SD.RLE_COMPRESSION:
          sD.lines = 1, sD.uncompress = JJ;
          break;
        case SD.ZIPS_COMPRESSION:
          sD.lines = 1, sD.uncompress = FJ, await xJ.g.LoadScriptAsync(dJ.FFLATEUrl);
          break;
        case SD.ZIP_COMPRESSION:
          sD.lines = 16, sD.uncompress = FJ, await xJ.g.LoadScriptAsync(dJ.FFLATEUrl);
          break;
        case SD.PIZ_COMPRESSION:
          sD.lines = 32, sD.uncompress = sJ;
          break;
        case SD.PXR24_COMPRESSION:
          sD.lines = 16, sD.uncompress = kJ, await xJ.g.LoadScriptAsync(dJ.FFLATEUrl);
          break;
        default:
          throw new Error(SD[DD.compression] + " is unsupported")
      }
      sD.scanlineBlockSize = sD.lines;
      const UD = {};
      for (const dD of DD.channels) switch (dD.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          UD[dD.name] = !0, sD.type = dD.pixelType
      }
      let xD = !1;
      if (UD.R && UD.G && UD.B && UD.A) sD.outputChannels = 4, sD.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (UD.R && UD.G && UD.B) xD = !0, sD.outputChannels = 4, sD.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (UD.R && UD.G) sD.outputChannels = 2, sD.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (UD.R) sD.outputChannels = 1, sD.decodeChannels = {
        R: 0
      };
      else {
        if (!UD.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        sD.outputChannels = 1, sD.decodeChannels = {
          Y: 0
        }
      }
      if (1 === sD.type) switch (kD) {
        case UJ.Float:
          sD.getter = TD, sD.inputSize = pD;
          break;
        case UJ.HalfFloat:
          sD.getter = CD, sD.inputSize = pD
      } else {
        if (2 !== sD.type) throw new Error("Unsupported pixelType " + sD.type + " for " + DD.compression);
        switch (kD) {
          case UJ.Float:
            sD.getter = bD, sD.inputSize = dD;
            break;
          case UJ.HalfFloat:
            sD.getter = iD, sD.inputSize = dD
        }
      }
      sD.blockCount = sD.height / sD.scanlineBlockSize;
      for (let dD = 0; dD < sD.blockCount; dD++) VD(JD, FD);
      const uD = sD.width * sD.height * sD.outputChannels;
      switch (kD) {
        case UJ.Float:
          sD.byteArray = new Float32Array(uD), sD.textureType = 1, xD && sD.byteArray.fill(1, 0, uD);
          break;
        case UJ.HalfFloat:
          sD.byteArray = new Uint16Array(uD), sD.textureType = 2, xD && sD.byteArray.fill(15360, 0, uD);
          break;
        default:
          throw new Error("Unsupported type: " + kD)
      }
      let zD = 0;
      for (const dD of DD.channels) void 0 !== sD.decodeChannels[dD.name] && (sD.channelLineOffsets[dD.name] = zD * sD.width), zD += 2 * dD.pixelType;
      return sD.bytesPerLine = sD.width * zD, sD.outLineWidth = sD.width * sD.outputChannels, "INCREASING_Y" === DD.lineOrder ? sD.scanOrder = DD => DD : sD.scanOrder = DD => sD.height - 1 - DD, 4 == sD.outputChannels ? (sD.format = 5, sD.linearSpace = !0) : (sD.format = 6, sD.linearSpace = !1), sD
    }

    function pJ(DD, JD, FD, kD) {
      const sD = {
        value: 0
      };
      for (let UD = 0; UD < DD.height / DD.scanlineBlockSize; UD++) {
        const xD = qD(FD, kD) - JD.dataWindow.yMin;
        DD.size = ID(FD, kD), DD.lines = xD + DD.scanlineBlockSize > DD.height ? DD.height - xD : DD.scanlineBlockSize;
        const dD = DD.size < DD.lines * DD.bytesPerLine && DD.uncompress ? DD.uncompress(DD) : DJ(DD);
        kD.value += DD.size;
        for (let FD = 0; FD < DD.scanlineBlockSize; FD++) {
          const kD = UD * DD.scanlineBlockSize,
            xD = FD + DD.scanOrder(kD);
          if (xD >= DD.height) continue;
          const uD = FD * DD.bytesPerLine,
            pD = (DD.height - 1 - xD) * DD.outLineWidth;
          for (let FD = 0; FD < DD.channels; FD++) {
            const kD = JD.channels[FD].name,
              UD = DD.channelLineOffsets[kD],
              xD = DD.decodeChannels[kD];
            if (void 0 !== xD) {
              sD.value = uD + UD;
              for (let JD = 0; JD < DD.width; JD++) {
                const FD = pD + JD * DD.outputChannels + xD;
                DD.byteArray && (DD.byteArray[FD] = DD.getter(dD, sD))
              }
            }
          }
        }
      }
    }
    dJ.DefaultOutputType = UJ.HalfFloat, dJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class zJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, JD, FD, kD, sD) {
        throw ".exr not supported in Cube."
      }
      loadData(DD, JD, FD) {
        const sD = new DataView(DD.buffer),
          UD = {
            value: 0
          },
          xD = MD(sD, UD);
        uJ(xD, sD, UD, dJ.DefaultOutputType).then((DD => {
          pJ(DD, xD, sD, UD);
          const kD = xD.dataWindow.xMax - xD.dataWindow.xMin + 1,
            dD = xD.dataWindow.yMax - xD.dataWindow.yMin + 1;
          FD(kD, dD, JD.generateMipMaps, !1, (() => {
            const FD = JD.vG();
            JD.format = xD.format, JD.type = DD.textureType, JD.invertY = !1, JD._gammaSpace = !xD.linearSpace, DD.byteArray && FD._uploadDataToTextureDirectly(JD, DD.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((DD => {
          kD.b.Error("Failed to load EXR texture: ", DD)
        }))
      }
    }
    async function jJ(DD) {
      const JD = new DataView(DD),
        FD = {
          value: 0
        },
        sD = MD(JD, FD);
      try {
        const DD = await uJ(sD, JD, FD, UJ.Float);
        return pJ(DD, sD, JD, FD), DD.byteArray ? {
          width: sD.dataWindow.xMax - sD.dataWindow.xMin + 1,
          height: sD.dataWindow.yMax - sD.dataWindow.yMin + 1,
          data: new Float32Array(DD.byteArray)
        } : (kD.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (UD) {
        kD.b.Error("Failed to load EXR data: ", UD)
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
for (const DD in modules) Object.freeze(modules[DD]);