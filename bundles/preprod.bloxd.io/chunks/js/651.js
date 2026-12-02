export const id = 651;
export const ids = [651];
export const modules = {
  55621: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ReadExrDataAsync: () => cX,
      _ExrTextureLoader: () => ZX
    });
    var tV = PV(41666),
      pV = PV(40003),
      fV = PV(43410);
    const IV = 4,
      SV = 4,
      gV = 1,
      jV = 2,
      ZV = 8,
      cV = 65536,
      bV = cV >> 3,
      kV = 14,
      LV = 65537,
      TV = 1 << kV,
      wV = TV - 1,
      nV = 59,
      eV = 63,
      sV = 2 + eV - nV;
    var YV, UV;

    function CV(VV, XV) {
      const PV = new Uint8Array(VV);
      let tV = 0;
      for (; 0 != PV[XV.value + tV];) tV += 1;
      const pV = (new TextDecoder).decode(PV.slice(XV.value, XV.value + tV));
      return XV.value = XV.value + tV + 1, pV
    }

    function lV(VV, XV) {
      const PV = VV.getInt32(XV.value, !0);
      return XV.value += IV, PV
    }

    function EV(VV, XV) {
      const PV = VV.getUint32(XV.value, !0);
      return XV.value += IV, PV
    }

    function OV(VV, XV) {
      const PV = VV.getUint8(XV.value);
      return XV.value += gV, PV
    }

    function FV(VV, XV) {
      const PV = VV.getUint16(XV.value, !0);
      return XV.value += jV, PV
    }

    function KV(VV, XV) {
      const PV = VV[XV.value];
      return XV.value += gV, PV
    }

    function rV(VV, XV) {
      let PV;
      return PV = "getBigInt64" in DataView.prototype ? Number(VV.getBigInt64(XV.value, !0)) : VV.getUint32(XV.value + 4, !0) + Number(VV.getUint32(XV.value, !0) << 32), XV.value += ZV, PV
    }

    function WV(VV, XV) {
      const PV = VV.getFloat32(XV.value, !0);
      return XV.value += SV, PV
    }

    function dV(VV, XV) {
      return (0, fV.e)(FV(VV, XV))
    }

    function aV(VV, XV) {
      return (0, fV.m)((0, pV.Clamp)(WV(VV, XV), -fV.i, fV.i))
    }

    function iV(VV, XV, PV, tV) {
      switch (PV) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(VV, XV, PV) {
            const tV = (new TextDecoder).decode(new Uint8Array(VV).slice(XV.value, XV.value + PV));
            return XV.value = XV.value + PV, tV
          }(VV.buffer, XV, tV);
        case "chlist":
          return function(VV, XV, PV) {
            const tV = XV.value,
              pV = [];
            for (; XV.value < tV + PV - 1;) {
              const PV = CV(VV.buffer, XV),
                tV = lV(VV, XV),
                fV = OV(VV, XV);
              XV.value += 3;
              const IV = lV(VV, XV),
                SV = lV(VV, XV);
              pV.push({
                name: PV,
                pixelType: tV,
                pLinear: fV,
                xSampling: IV,
                ySampling: SV
              })
            }
            return XV.value += 1, pV
          }(VV, XV, tV);
        case "chromaticities":
          return function(VV, XV) {
            return {
              redX: WV(VV, XV),
              redY: WV(VV, XV),
              greenX: WV(VV, XV),
              greenY: WV(VV, XV),
              blueX: WV(VV, XV),
              blueY: WV(VV, XV),
              whiteX: WV(VV, XV),
              whiteY: WV(VV, XV)
            }
          }(VV, XV);
        case "compression":
          return function(VV, XV) {
            return OV(VV, XV)
          }(VV, XV);
        case "box2i":
          return function(VV, XV) {
            return {
              xMin: lV(VV, XV),
              yMin: lV(VV, XV),
              xMax: lV(VV, XV),
              yMax: lV(VV, XV)
            }
          }(VV, XV);
        case "lineOrder":
          return function(VV, XV) {
            const PV = OV(VV, XV);
            return UV[PV]
          }(VV, XV);
        case "float":
          return WV(VV, XV);
        case "v2f":
          return function(VV, XV) {
            return [WV(VV, XV), WV(VV, XV)]
          }(VV, XV);
        case "v3f":
          return function(VV, XV) {
            return [WV(VV, XV), WV(VV, XV), WV(VV, XV)]
          }(VV, XV);
        case "int":
          return lV(VV, XV);
        case "rational":
          return function(VV, XV) {
            return [lV(VV, XV), EV(VV, XV)]
          }(VV, XV);
        case "timecode":
          return function(VV, XV) {
            return [EV(VV, XV), EV(VV, XV)]
          }(VV, XV);
        case "preview":
          return XV.value += tV, "skipped";
        default:
          return void(XV.value += tV)
      }
    }

    function zV(VV) {
      for (let XV = 1; XV < VV.length; XV++) {
        const PV = VV[XV - 1] + VV[XV] - 128;
        VV[XV] = PV
      }
    }

    function uV(VV, XV) {
      let PV = 0,
        tV = Math.floor((VV.length + 1) / 2),
        pV = 0;
      const fV = VV.length - 1;
      for (; !(pV > fV) && (XV[pV++] = VV[PV++], !(pV > fV));) XV[pV++] = VV[tV++]
    }! function(VV) {
      VV[VV.NO_COMPRESSION = 0] = "NO_COMPRESSION", VV[VV.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", VV[VV.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", VV[VV.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", VV[VV.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", VV[VV.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(YV || (YV = {})),
    function(VV) {
      VV[VV.INCREASING_Y = 0] = "INCREASING_Y", VV[VV.DECREASING_Y = 1] = "DECREASING_Y"
    }(UV || (UV = {}));
    const vV = 20000630;

    function DV(VV, XV) {
      if (VV.getUint32(0, !0) != vV) throw new Error("Incorrect OpenEXR format");
      const PV = VV.getUint8(4),
        pV = VV.getUint8(5),
        fV = {
          singleTile: !!(2 & pV),
          longName: !!(4 & pV),
          deepFormat: !!(8 & pV),
          multiPart: !!(16 & pV)
        };
      XV.value = 8;
      const IV = {};
      let SV = !0;
      for (; SV;) {
        const PV = CV(VV.buffer, XV);
        if (PV) {
          const pV = CV(VV.buffer, XV),
            fV = iV(VV, XV, pV, EV(VV, XV));
          void 0 === fV ? tV.d.Warn(`Unknown header attribute type ${pV}'.`) : IV[PV] = fV
        } else SV = !1
      }
      if (0 != (-5 & pV)) throw new Error("Unsupported file format");
      return {
        version: PV,
        spec: fV,
        ...IV
      }
    }
    const BV = 32768,
      QV = 65535;

    function oV(VV, XV, PV, tV, pV) {
      for (; PV < VV;) XV = XV << 8 | KV(tV, pV), PV += 8;
      return {
        l: XV >> (PV -= VV) & (1 << VV) - 1,
        c: XV,
        lc: PV
      }
    }

    function hV(VV, XV, PV, tV) {
      return {
        c: VV = VV << 8 | KV(PV, tV),
        lc: XV += 8
      }
    }

    function qV(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
      if (VV == XV) {
        if (tV < 8) {
          const VV = hV(PV, tV, pV, fV);
          PV = VV.c, tV = VV.lc
        }
        let VV = PV >> (tV -= 8);
        if (VV = new Uint8Array([VV])[0], SV.value + VV > gV) return null;
        const XV = IV[SV.value - 1];
        for (; VV-- > 0;) IV[SV.value++] = XV
      } else {
        if (!(SV.value < gV)) return null;
        IV[SV.value++] = VV
      }
      return {
        c: PV,
        lc: tV
      }
    }
    const GV = new Array(59);

    function JV(VV, XV, PV, tV, pV, fV) {
      const IV = XV;
      let SV = 0,
        gV = 0;
      for (; tV <= pV; tV++) {
        if (IV.value - XV.value > PV) return;
        let jV = oV(6, SV, gV, VV, IV);
        const ZV = jV.l;
        if (SV = jV.c, gV = jV.lc, fV[tV] = ZV, ZV == eV) {
          if (IV.value - XV.value > PV) throw new Error("Error in HufUnpackEncTable");
          jV = oV(8, SV, gV, VV, IV);
          let ZV = jV.l + sV;
          if (SV = jV.c, gV = jV.lc, tV + ZV > pV + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ZV--;) fV[tV++] = 0;
          tV--
        } else if (ZV >= nV) {
          let VV = ZV - nV + 2;
          if (tV + VV > pV + 1) throw new Error("Error in HufUnpackEncTable");
          for (; VV--;) fV[tV++] = 0;
          tV--
        }
      }! function(VV) {
        for (let PV = 0; PV <= 58; ++PV) GV[PV] = 0;
        for (let PV = 0; PV < LV; ++PV) GV[VV[PV]] += 1;
        let XV = 0;
        for (let PV = 58; PV > 0; --PV) {
          const VV = XV + GV[PV] >> 1;
          GV[PV] = XV, XV = VV
        }
        for (let PV = 0; PV < LV; ++PV) {
          const XV = VV[PV];
          XV > 0 && (VV[PV] = XV | GV[XV]++ << 6)
        }
      }(fV)
    }

    function NV(VV) {
      return 63 & VV
    }

    function RV(VV) {
      return VV >> 6
    }

    function MV(VV, XV, PV, tV, pV, fV) {
      const IV = PV.value,
        SV = EV(XV, PV),
        gV = EV(XV, PV);
      PV.value += 4;
      const jV = EV(XV, PV);
      if (PV.value += 4, SV < 0 || SV >= LV || gV < 0 || gV >= LV) throw new Error("Wrong HUF_ENCSIZE");
      const ZV = new Array(LV),
        cV = new Array(TV);
      ! function(VV) {
        for (let XV = 0; XV < TV; XV++) VV[XV] = {}, VV[XV].len = 0, VV[XV].lit = 0, VV[XV].p = null
      }(cV);
      if (JV(VV, PV, tV - (PV.value - IV), SV, gV, ZV), jV > 8 * (tV - (PV.value - IV))) throw new Error("Wrong hufUncompress");
      ! function(VV, XV, PV, tV) {
        for (; XV <= PV; XV++) {
          const PV = RV(VV[XV]),
            pV = NV(VV[XV]);
          if (PV >> pV) throw new Error("Invalid table entry");
          if (pV > kV) {
            const VV = tV[PV >> pV - kV];
            if (VV.len) throw new Error("Invalid table entry");
            if (VV.lit++, VV.p) {
              const XV = VV.p;
              VV.p = new Array(VV.lit);
              for (let PV = 0; PV < VV.lit - 1; ++PV) VV.p[PV] = XV[PV]
            } else VV.p = new Array(1);
            VV.p[VV.lit - 1] = XV
          } else if (pV) {
            let VV = 0;
            for (let fV = 1 << kV - pV; fV > 0; fV--) {
              const fV = tV[(PV << kV - pV) + VV];
              if (fV.len || fV.p) throw new Error("Invalid table entry");
              fV.len = pV, fV.lit = XV, VV++
            }
          }
        }
      }(ZV, SV, gV, cV),
      function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        let jV = 0,
          ZV = 0;
        const cV = IV,
          bV = Math.trunc(tV.value + (pV + 7) / 8);
        for (; tV.value < bV;) {
          let pV = hV(jV, ZV, PV, tV);
          for (jV = pV.c, ZV = pV.lc; ZV >= kV;) {
            const IV = XV[jV >> ZV - kV & wV];
            if (IV.len) {
              ZV -= IV.len;
              const VV = qV(IV.lit, fV, jV, ZV, PV, tV, SV, gV, cV);
              VV && (jV = VV.c, ZV = VV.lc)
            } else {
              if (!IV.p) throw new Error("hufDecode issues");
              let XV;
              for (XV = 0; XV < IV.lit; XV++) {
                const kV = NV(VV[IV.p[XV]]);
                for (; ZV < kV && tV.value < bV;) pV = hV(jV, ZV, PV, tV), jV = pV.c, ZV = pV.lc;
                if (ZV >= kV && RV(VV[IV.p[XV]]) == (jV >> ZV - kV & (1 << kV) - 1)) {
                  ZV -= kV;
                  const VV = qV(IV.p[XV], fV, jV, ZV, PV, tV, SV, gV, cV);
                  VV && (jV = VV.c, ZV = VV.lc);
                  break
                }
              }
              if (XV == IV.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const LV = 8 - pV & 7;
        for (jV >>= LV, ZV -= LV; ZV > 0;) {
          const VV = XV[jV << kV - ZV & wV];
          if (!VV.len) throw new Error("HufDecode issues");
          {
            ZV -= VV.len;
            const XV = qV(VV.lit, fV, jV, ZV, PV, tV, SV, gV, cV);
            XV && (jV = XV.c, ZV = XV.lc)
          }
        }
      }(ZV, cV, VV, PV, jV, gV, fV, pV, {
        value: 0
      })
    }

    function AV(VV) {
      return 65535 & VV
    }

    function yV(VV) {
      const XV = AV(VV);
      return XV > 32767 ? XV - 65536 : XV
    }

    function xV(VV, XV) {
      const PV = yV(VV),
        tV = yV(XV),
        pV = PV + (1 & tV) + (tV >> 1);
      return {
        a: pV,
        b: pV - tV
      }
    }

    function HV(VV, XV) {
      const PV = AV(VV),
        tV = AV(XV),
        pV = PV - (tV >> 1) & QV;
      return {
        a: tV + pV - BV & QV,
        b: pV
      }
    }

    function mV(VV, XV, PV, tV, pV, fV, IV) {
      const SV = IV < 16384,
        gV = PV > pV ? pV : PV;
      let jV, ZV, cV = 1;
      for (; cV <= gV;) cV <<= 1;
      for (cV >>= 1, jV = cV, cV >>= 1; cV >= 1;) {
        ZV = 0;
        const IV = ZV + fV * (pV - jV),
          gV = fV * cV,
          bV = fV * jV,
          kV = tV * cV,
          LV = tV * jV;
        let TV, wV, nV, eV;
        for (; ZV <= IV; ZV += bV) {
          let pV = ZV;
          const fV = ZV + tV * (PV - jV);
          for (; pV <= fV; pV += LV) {
            const PV = pV + kV,
              tV = pV + gV,
              fV = tV + kV;
            if (SV) {
              let IV = xV(VV[pV + XV], VV[tV + XV]);
              TV = IV.a, nV = IV.b, IV = xV(VV[PV + XV], VV[fV + XV]), wV = IV.a, eV = IV.b, IV = xV(TV, wV), VV[pV + XV] = IV.a, VV[PV + XV] = IV.b, IV = xV(nV, eV), VV[tV + XV] = IV.a, VV[fV + XV] = IV.b
            } else {
              let IV = HV(VV[pV + XV], VV[tV + XV]);
              TV = IV.a, nV = IV.b, IV = HV(VV[PV + XV], VV[fV + XV]), wV = IV.a, eV = IV.b, IV = HV(TV, wV), VV[pV + XV] = IV.a, VV[PV + XV] = IV.b, IV = HV(nV, eV), VV[tV + XV] = IV.a, VV[fV + XV] = IV.b
            }
          }
          if (PV & cV) {
            const PV = pV + gV;
            let tV;
            tV = SV ? xV(VV[pV + XV], VV[PV + XV]) : HV(VV[pV + XV], VV[PV + XV]), TV = tV.a, VV[PV + XV] = tV.b, VV[pV + XV] = TV
          }
        }
        if (pV & cV) {
          let pV = ZV;
          const fV = ZV + tV * (PV - jV);
          for (; pV <= fV; pV += LV) {
            const PV = pV + kV;
            let tV;
            tV = SV ? xV(VV[pV + XV], VV[PV + XV]) : HV(VV[pV + XV], VV[PV + XV]), TV = tV.a, VV[PV + XV] = tV.b, VV[pV + XV] = TV
          }
        }
        jV = cV, cV >>= 1
      }
      return ZV
    }

    function VX(VV) {
      return new DataView(VV.array.buffer, VV.offset.value, VV.size)
    }

    function XX(VV) {
      const XV = VV.viewer.buffer.slice(VV.offset.value, VV.offset.value + VV.size),
        PV = new Uint8Array(function(VV) {
          let XV = VV.byteLength;
          const PV = [];
          let tV = 0;
          const pV = new DataView(VV);
          for (; XV > 0;) {
            const VV = pV.getInt8(tV++);
            if (VV < 0) {
              const fV = -VV;
              XV -= fV + 1;
              for (let VV = 0; VV < fV; VV++) PV.push(pV.getUint8(tV++))
            } else {
              const fV = VV;
              XV -= 2;
              const IV = pV.getUint8(tV++);
              for (let VV = 0; VV < fV + 1; VV++) PV.push(IV)
            }
          }
          return PV
        }(XV)),
        tV = new Uint8Array(PV.length);
      return zV(PV), uV(PV, tV), new DataView(tV.buffer)
    }

    function PX(VV) {
      const XV = VV.array.slice(VV.offset.value, VV.offset.value + VV.size),
        PV = fflate.unzlibSync(XV),
        tV = new Uint8Array(PV.length);
      return zV(PV), uV(PV, tV), new DataView(tV.buffer)
    }

    function tX(VV) {
      const XV = VV.array.slice(VV.offset.value, VV.offset.value + VV.size),
        PV = fflate.unzlibSync(XV),
        tV = VV.lines * VV.channels * VV.width,
        pV = 1 == VV.type ? new Uint16Array(tV) : new Uint32Array(tV);
      let fV = 0,
        IV = 0;
      const SV = new Array(4);
      for (let gV = 0; gV < VV.lines; gV++)
        for (let XV = 0; XV < VV.channels; XV++) {
          let XV = 0;
          switch (VV.type) {
            case 1:
              SV[0] = fV, SV[1] = SV[0] + VV.width, fV = SV[1] + VV.width;
              for (let tV = 0; tV < VV.width; ++tV) {
                XV += PV[SV[0]++] << 8 | PV[SV[1]++], pV[IV] = XV, IV++
              }
              break;
            case 2:
              SV[0] = fV, SV[1] = SV[0] + VV.width, SV[2] = SV[1] + VV.width, fV = SV[2] + VV.width;
              for (let tV = 0; tV < VV.width; ++tV) {
                XV += PV[SV[0]++] << 24 | PV[SV[1]++] << 16 | PV[SV[2]++] << 8, pV[IV] = XV, IV++
              }
          }
        }
      return new DataView(pV.buffer)
    }

    function pX(VV) {
      const XV = VV.viewer,
        PV = {
          value: VV.offset.value
        },
        tV = new Uint16Array(VV.width * VV.scanlineBlockSize * (VV.channels * VV.type)),
        pV = new Uint8Array(bV);
      let fV = 0;
      const IV = new Array(VV.channels);
      for (let jV = 0; jV < VV.channels; jV++) IV[jV] = {}, IV[jV].start = fV, IV[jV].end = IV[jV].start, IV[jV].nx = VV.width, IV[jV].ny = VV.lines, IV[jV].size = VV.type, fV += IV[jV].nx * IV[jV].ny * IV[jV].size;
      const SV = FV(XV, PV),
        gV = FV(XV, PV);
      if (gV >= bV) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (SV <= gV)
        for (let jV = 0; jV < gV - SV + 1; jV++) pV[jV + SV] = OV(XV, PV);
      const ZV = new Uint16Array(cV),
        kV = function(VV, XV) {
          let PV = 0;
          for (let pV = 0; pV < cV; ++pV)(0 == pV || VV[pV >> 3] & 1 << (7 & pV)) && (XV[PV++] = pV);
          const tV = PV - 1;
          for (; PV < cV;) XV[PV++] = 0;
          return tV
        }(pV, ZV),
        LV = EV(XV, PV);
      MV(VV.array, XV, PV, LV, tV, fV);
      for (let jV = 0; jV < VV.channels; ++jV) {
        const VV = IV[jV];
        for (let XV = 0; XV < IV[jV].size; ++XV) mV(tV, VV.start + XV, VV.nx, VV.size, VV.ny, VV.nx * VV.size, kV)
      }! function(VV, XV, PV) {
        for (let tV = 0; tV < PV; ++tV) XV[tV] = VV[XV[tV]]
      }(ZV, tV, fV);
      let TV = 0;
      const wV = new Uint8Array(tV.buffer.byteLength);
      for (let cV = 0; cV < VV.lines; cV++)
        for (let XV = 0; XV < VV.channels; XV++) {
          const VV = IV[XV],
            PV = VV.nx * VV.size,
            pV = new Uint8Array(tV.buffer, VV.end * jV, PV * jV);
          wV.set(pV, TV), TV += PV * jV, VV.end += PV
        }
      return new DataView(wV.buffer)
    }
    var fX, IX = PV(43439);
    ! function(VV) {
      VV[VV.Float = 0] = "Float", VV[VV.HalfFloat = 1] = "HalfFloat"
    }(fX || (fX = {}));
    class SX {}
    async function gX(VV, XV, PV, tV) {
      const pV = {
        size: 0,
        viewer: XV,
        array: new Uint8Array(XV.buffer),
        offset: PV,
        width: VV.dataWindow.xMax - VV.dataWindow.xMin + 1,
        height: VV.dataWindow.yMax - VV.dataWindow.yMin + 1,
        channels: VV.channels.length,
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
      switch (VV.compression) {
        case YV.NO_COMPRESSION:
          pV.lines = 1, pV.uncompress = VX;
          break;
        case YV.RLE_COMPRESSION:
          pV.lines = 1, pV.uncompress = XX;
          break;
        case YV.ZIPS_COMPRESSION:
          pV.lines = 1, pV.uncompress = PX, await IX.i.LoadScriptAsync(SX.FFLATEUrl);
          break;
        case YV.ZIP_COMPRESSION:
          pV.lines = 16, pV.uncompress = PX, await IX.i.LoadScriptAsync(SX.FFLATEUrl);
          break;
        case YV.PIZ_COMPRESSION:
          pV.lines = 32, pV.uncompress = pX;
          break;
        case YV.PXR24_COMPRESSION:
          pV.lines = 16, pV.uncompress = tX, await IX.i.LoadScriptAsync(SX.FFLATEUrl);
          break;
        default:
          throw new Error(YV[VV.compression] + " is unsupported")
      }
      pV.scanlineBlockSize = pV.lines;
      const fV = {};
      for (const SV of VV.channels) switch (SV.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          fV[SV.name] = !0, pV.type = SV.pixelType
      }
      let IV = !1;
      if (fV.R && fV.G && fV.B && fV.A) pV.outputChannels = 4, pV.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (fV.R && fV.G && fV.B) IV = !0, pV.outputChannels = 4, pV.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (fV.R && fV.G) pV.outputChannels = 2, pV.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (fV.R) pV.outputChannels = 1, pV.decodeChannels = {
        R: 0
      };
      else {
        if (!fV.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        pV.outputChannels = 1, pV.decodeChannels = {
          Y: 0
        }
      }
      if (1 === pV.type) switch (tV) {
        case fX.Float:
          pV.getter = dV, pV.inputSize = jV;
          break;
        case fX.HalfFloat:
          pV.getter = FV, pV.inputSize = jV
      } else {
        if (2 !== pV.type) throw new Error("Unsupported pixelType " + pV.type + " for " + VV.compression);
        switch (tV) {
          case fX.Float:
            pV.getter = WV, pV.inputSize = SV;
            break;
          case fX.HalfFloat:
            pV.getter = aV, pV.inputSize = SV
        }
      }
      pV.blockCount = pV.height / pV.scanlineBlockSize;
      for (let SV = 0; SV < pV.blockCount; SV++) rV(XV, PV);
      const gV = pV.width * pV.height * pV.outputChannels;
      switch (tV) {
        case fX.Float:
          pV.byteArray = new Float32Array(gV), pV.textureType = 1, IV && pV.byteArray.fill(1, 0, gV);
          break;
        case fX.HalfFloat:
          pV.byteArray = new Uint16Array(gV), pV.textureType = 2, IV && pV.byteArray.fill(15360, 0, gV);
          break;
        default:
          throw new Error("Unsupported type: " + tV)
      }
      let ZV = 0;
      for (const SV of VV.channels) void 0 !== pV.decodeChannels[SV.name] && (pV.channelLineOffsets[SV.name] = ZV * pV.width), ZV += 2 * SV.pixelType;
      return pV.bytesPerLine = pV.width * ZV, pV.outLineWidth = pV.width * pV.outputChannels, "INCREASING_Y" === VV.lineOrder ? pV.scanOrder = VV => VV : pV.scanOrder = VV => pV.height - 1 - VV, 4 == pV.outputChannels ? (pV.format = 5, pV.linearSpace = !0) : (pV.format = 6, pV.linearSpace = !1), pV
    }

    function jX(VV, XV, PV, tV) {
      const pV = {
        value: 0
      };
      for (let fV = 0; fV < VV.height / VV.scanlineBlockSize; fV++) {
        const IV = lV(PV, tV) - XV.dataWindow.yMin;
        VV.size = EV(PV, tV), VV.lines = IV + VV.scanlineBlockSize > VV.height ? VV.height - IV : VV.scanlineBlockSize;
        const SV = VV.size < VV.lines * VV.bytesPerLine && VV.uncompress ? VV.uncompress(VV) : VX(VV);
        tV.value += VV.size;
        for (let PV = 0; PV < VV.scanlineBlockSize; PV++) {
          const tV = fV * VV.scanlineBlockSize,
            IV = PV + VV.scanOrder(tV);
          if (IV >= VV.height) continue;
          const gV = PV * VV.bytesPerLine,
            jV = (VV.height - 1 - IV) * VV.outLineWidth;
          for (let PV = 0; PV < VV.channels; PV++) {
            const tV = XV.channels[PV].name,
              fV = VV.channelLineOffsets[tV],
              IV = VV.decodeChannels[tV];
            if (void 0 !== IV) {
              pV.value = gV + fV;
              for (let XV = 0; XV < VV.width; XV++) {
                const PV = jV + XV * VV.outputChannels + IV;
                VV.byteArray && (VV.byteArray[PV] = VV.getter(SV, pV))
              }
            }
          }
        }
      }
    }
    SX.DefaultOutputType = fX.HalfFloat, SX.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class ZX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, XV, PV, tV, pV) {
        throw ".exr not supported in Cube."
      }
      loadData(VV, XV, PV) {
        const pV = new DataView(VV.buffer),
          fV = {
            value: 0
          },
          IV = DV(pV, fV);
        gX(IV, pV, fV, SX.DefaultOutputType).then((VV => {
          jX(VV, IV, pV, fV);
          const tV = IV.dataWindow.xMax - IV.dataWindow.xMin + 1,
            SV = IV.dataWindow.yMax - IV.dataWindow.yMin + 1;
          PV(tV, SV, XV.generateMipMaps, !1, (() => {
            const PV = XV.QL();
            XV.format = IV.format, XV.type = VV.textureType, XV.invertY = !1, XV._gammaSpace = !IV.linearSpace, VV.byteArray && PV._uploadDataToTextureDirectly(XV, VV.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((VV => {
          tV.d.Error("Failed to load EXR texture: ", VV)
        }))
      }
    }
    async function cX(VV) {
      const XV = new DataView(VV),
        PV = {
          value: 0
        },
        pV = DV(XV, PV);
      try {
        const VV = await gX(pV, XV, PV, fX.Float);
        return jX(VV, pV, XV, PV), VV.byteArray ? {
          width: pV.dataWindow.xMax - pV.dataWindow.xMin + 1,
          height: pV.dataWindow.yMax - pV.dataWindow.yMin + 1,
          data: new Float32Array(VV.byteArray)
        } : (tV.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (fV) {
        tV.d.Error("Failed to load EXR data: ", fV)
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
for (const VV in modules) Object.freeze(modules[VV]);