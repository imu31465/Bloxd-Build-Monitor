export const id = 634;
export const ids = [634];
export const modules = {
  54464: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ReadExrDataAsync: () => hZ,
      _ExrTextureLoader: () => iZ
    });
    var eJ = cJ(40256),
      sJ = cJ(38615),
      nJ = cJ(42016);
    const WJ = 4,
      PJ = 4,
      xJ = 1,
      FJ = 2,
      iJ = 8,
      hJ = 65536,
      SJ = hJ >> 3,
      RJ = 14,
      CJ = 65537,
      tJ = 1 << RJ,
      gJ = tJ - 1,
      pJ = 59,
      qJ = 63,
      jJ = 2 + qJ - pJ;
    var IJ, wJ;

    function LJ(JJ, ZJ) {
      const cJ = new Uint8Array(JJ);
      let eJ = 0;
      for (; 0 != cJ[ZJ.value + eJ];) eJ += 1;
      const sJ = (new TextDecoder).decode(cJ.slice(ZJ.value, ZJ.value + eJ));
      return ZJ.value = ZJ.value + eJ + 1, sJ
    }

    function AJ(JJ, ZJ) {
      const cJ = JJ.getInt32(ZJ.value, !0);
      return ZJ.value += WJ, cJ
    }

    function bJ(JJ, ZJ) {
      const cJ = JJ.getUint32(ZJ.value, !0);
      return ZJ.value += WJ, cJ
    }

    function EJ(JJ, ZJ) {
      const cJ = JJ.getUint8(ZJ.value);
      return ZJ.value += xJ, cJ
    }

    function HJ(JJ, ZJ) {
      const cJ = JJ.getUint16(ZJ.value, !0);
      return ZJ.value += FJ, cJ
    }

    function aJ(JJ, ZJ) {
      const cJ = JJ[ZJ.value];
      return ZJ.value += xJ, cJ
    }

    function vJ(JJ, ZJ) {
      let cJ;
      return cJ = "getBigInt64" in DataView.prototype ? Number(JJ.getBigInt64(ZJ.value, !0)) : JJ.getUint32(ZJ.value + 4, !0) + Number(JJ.getUint32(ZJ.value, !0) << 32), ZJ.value += iJ, cJ
    }

    function zJ(JJ, ZJ) {
      const cJ = JJ.getFloat32(ZJ.value, !0);
      return ZJ.value += PJ, cJ
    }

    function QJ(JJ, ZJ) {
      return (0, nJ.e)(HJ(JJ, ZJ))
    }

    function VJ(JJ, ZJ) {
      return (0, nJ.i)((0, sJ.Clamp)(zJ(JJ, ZJ), -nJ.g, nJ.g))
    }

    function GJ(JJ, ZJ, cJ, eJ) {
      switch (cJ) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(JJ, ZJ, cJ) {
            const eJ = (new TextDecoder).decode(new Uint8Array(JJ).slice(ZJ.value, ZJ.value + cJ));
            return ZJ.value = ZJ.value + cJ, eJ
          }(JJ.buffer, ZJ, eJ);
        case "chlist":
          return function(JJ, ZJ, cJ) {
            const eJ = ZJ.value,
              sJ = [];
            for (; ZJ.value < eJ + cJ - 1;) {
              const cJ = LJ(JJ.buffer, ZJ),
                eJ = AJ(JJ, ZJ),
                nJ = EJ(JJ, ZJ);
              ZJ.value += 3;
              const WJ = AJ(JJ, ZJ),
                PJ = AJ(JJ, ZJ);
              sJ.push({
                name: cJ,
                pixelType: eJ,
                pLinear: nJ,
                xSampling: WJ,
                ySampling: PJ
              })
            }
            return ZJ.value += 1, sJ
          }(JJ, ZJ, eJ);
        case "chromaticities":
          return function(JJ, ZJ) {
            return {
              redX: zJ(JJ, ZJ),
              redY: zJ(JJ, ZJ),
              greenX: zJ(JJ, ZJ),
              greenY: zJ(JJ, ZJ),
              blueX: zJ(JJ, ZJ),
              blueY: zJ(JJ, ZJ),
              whiteX: zJ(JJ, ZJ),
              whiteY: zJ(JJ, ZJ)
            }
          }(JJ, ZJ);
        case "compression":
          return function(JJ, ZJ) {
            return EJ(JJ, ZJ)
          }(JJ, ZJ);
        case "box2i":
          return function(JJ, ZJ) {
            return {
              xMin: AJ(JJ, ZJ),
              yMin: AJ(JJ, ZJ),
              xMax: AJ(JJ, ZJ),
              yMax: AJ(JJ, ZJ)
            }
          }(JJ, ZJ);
        case "lineOrder":
          return function(JJ, ZJ) {
            const cJ = EJ(JJ, ZJ);
            return wJ[cJ]
          }(JJ, ZJ);
        case "float":
          return zJ(JJ, ZJ);
        case "v2f":
          return function(JJ, ZJ) {
            return [zJ(JJ, ZJ), zJ(JJ, ZJ)]
          }(JJ, ZJ);
        case "v3f":
          return function(JJ, ZJ) {
            return [zJ(JJ, ZJ), zJ(JJ, ZJ), zJ(JJ, ZJ)]
          }(JJ, ZJ);
        case "int":
          return AJ(JJ, ZJ);
        case "rational":
          return function(JJ, ZJ) {
            return [AJ(JJ, ZJ), bJ(JJ, ZJ)]
          }(JJ, ZJ);
        case "timecode":
          return function(JJ, ZJ) {
            return [bJ(JJ, ZJ), bJ(JJ, ZJ)]
          }(JJ, ZJ);
        case "preview":
          return ZJ.value += eJ, "skipped";
        default:
          return void(ZJ.value += eJ)
      }
    }

    function kJ(JJ) {
      for (let ZJ = 1; ZJ < JJ.length; ZJ++) {
        const cJ = JJ[ZJ - 1] + JJ[ZJ] - 128;
        JJ[ZJ] = cJ
      }
    }

    function dJ(JJ, ZJ) {
      let cJ = 0,
        eJ = Math.floor((JJ.length + 1) / 2),
        sJ = 0;
      const nJ = JJ.length - 1;
      for (; !(sJ > nJ) && (ZJ[sJ++] = JJ[cJ++], !(sJ > nJ));) ZJ[sJ++] = JJ[eJ++]
    }! function(JJ) {
      JJ[JJ.NO_COMPRESSION = 0] = "NO_COMPRESSION", JJ[JJ.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", JJ[JJ.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", JJ[JJ.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", JJ[JJ.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", JJ[JJ.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(IJ || (IJ = {})),
    function(JJ) {
      JJ[JJ.INCREASING_Y = 0] = "INCREASING_Y", JJ[JJ.DECREASING_Y = 1] = "DECREASING_Y"
    }(wJ || (wJ = {}));
    const MJ = 20000630;

    function YJ(JJ, ZJ) {
      if (JJ.getUint32(0, !0) != MJ) throw new Error("Incorrect OpenEXR format");
      const cJ = JJ.getUint8(4),
        sJ = JJ.getUint8(5),
        nJ = {
          singleTile: !!(2 & sJ),
          longName: !!(4 & sJ),
          deepFormat: !!(8 & sJ),
          multiPart: !!(16 & sJ)
        };
      ZJ.value = 8;
      const WJ = {};
      let PJ = !0;
      for (; PJ;) {
        const cJ = LJ(JJ.buffer, ZJ);
        if (cJ) {
          const sJ = LJ(JJ.buffer, ZJ),
            nJ = GJ(JJ, ZJ, sJ, bJ(JJ, ZJ));
          void 0 === nJ ? eJ.b.Warn(`Unknown header attribute type ${sJ}'.`) : WJ[cJ] = nJ
        } else PJ = !1
      }
      if (0 != (-5 & sJ)) throw new Error("Unsupported file format");
      return {
        version: cJ,
        spec: nJ,
        ...WJ
      }
    }
    const uJ = 32768,
      OJ = 65535;

    function KJ(JJ, ZJ, cJ, eJ, sJ) {
      for (; cJ < JJ;) ZJ = ZJ << 8 | aJ(eJ, sJ), cJ += 8;
      return {
        l: ZJ >> (cJ -= JJ) & (1 << JJ) - 1,
        c: ZJ,
        lc: cJ
      }
    }

    function lJ(JJ, ZJ, cJ, eJ) {
      return {
        c: JJ = JJ << 8 | aJ(cJ, eJ),
        lc: ZJ += 8
      }
    }

    function NJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
      if (JJ == ZJ) {
        if (eJ < 8) {
          const JJ = lJ(cJ, eJ, sJ, nJ);
          cJ = JJ.c, eJ = JJ.lc
        }
        let JJ = cJ >> (eJ -= 8);
        if (JJ = new Uint8Array([JJ])[0], PJ.value + JJ > xJ) return null;
        const ZJ = WJ[PJ.value - 1];
        for (; JJ-- > 0;) WJ[PJ.value++] = ZJ
      } else {
        if (!(PJ.value < xJ)) return null;
        WJ[PJ.value++] = JJ
      }
      return {
        c: cJ,
        lc: eJ
      }
    }
    const yJ = new Array(59);

    function DJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = ZJ;
      let PJ = 0,
        xJ = 0;
      for (; eJ <= sJ; eJ++) {
        if (WJ.value - ZJ.value > cJ) return;
        let FJ = KJ(6, PJ, xJ, JJ, WJ);
        const iJ = FJ.l;
        if (PJ = FJ.c, xJ = FJ.lc, nJ[eJ] = iJ, iJ == qJ) {
          if (WJ.value - ZJ.value > cJ) throw new Error("Error in HufUnpackEncTable");
          FJ = KJ(8, PJ, xJ, JJ, WJ);
          let iJ = FJ.l + jJ;
          if (PJ = FJ.c, xJ = FJ.lc, eJ + iJ > sJ + 1) throw new Error("Error in HufUnpackEncTable");
          for (; iJ--;) nJ[eJ++] = 0;
          eJ--
        } else if (iJ >= pJ) {
          let JJ = iJ - pJ + 2;
          if (eJ + JJ > sJ + 1) throw new Error("Error in HufUnpackEncTable");
          for (; JJ--;) nJ[eJ++] = 0;
          eJ--
        }
      }! function(JJ) {
        for (let cJ = 0; cJ <= 58; ++cJ) yJ[cJ] = 0;
        for (let cJ = 0; cJ < CJ; ++cJ) yJ[JJ[cJ]] += 1;
        let ZJ = 0;
        for (let cJ = 58; cJ > 0; --cJ) {
          const JJ = ZJ + yJ[cJ] >> 1;
          yJ[cJ] = ZJ, ZJ = JJ
        }
        for (let cJ = 0; cJ < CJ; ++cJ) {
          const ZJ = JJ[cJ];
          ZJ > 0 && (JJ[cJ] = ZJ | yJ[ZJ]++ << 6)
        }
      }(nJ)
    }

    function BJ(JJ) {
      return 63 & JJ
    }

    function rJ(JJ) {
      return JJ >> 6
    }

    function mJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = cJ.value,
        PJ = bJ(ZJ, cJ),
        xJ = bJ(ZJ, cJ);
      cJ.value += 4;
      const FJ = bJ(ZJ, cJ);
      if (cJ.value += 4, PJ < 0 || PJ >= CJ || xJ < 0 || xJ >= CJ) throw new Error("Wrong HUF_ENCSIZE");
      const iJ = new Array(CJ),
        hJ = new Array(tJ);
      ! function(JJ) {
        for (let ZJ = 0; ZJ < tJ; ZJ++) JJ[ZJ] = {}, JJ[ZJ].len = 0, JJ[ZJ].lit = 0, JJ[ZJ].p = null
      }(hJ);
      if (DJ(JJ, cJ, eJ - (cJ.value - WJ), PJ, xJ, iJ), FJ > 8 * (eJ - (cJ.value - WJ))) throw new Error("Wrong hufUncompress");
      ! function(JJ, ZJ, cJ, eJ) {
        for (; ZJ <= cJ; ZJ++) {
          const cJ = rJ(JJ[ZJ]),
            sJ = BJ(JJ[ZJ]);
          if (cJ >> sJ) throw new Error("Invalid table entry");
          if (sJ > RJ) {
            const JJ = eJ[cJ >> sJ - RJ];
            if (JJ.len) throw new Error("Invalid table entry");
            if (JJ.lit++, JJ.p) {
              const ZJ = JJ.p;
              JJ.p = new Array(JJ.lit);
              for (let cJ = 0; cJ < JJ.lit - 1; ++cJ) JJ.p[cJ] = ZJ[cJ]
            } else JJ.p = new Array(1);
            JJ.p[JJ.lit - 1] = ZJ
          } else if (sJ) {
            let JJ = 0;
            for (let nJ = 1 << RJ - sJ; nJ > 0; nJ--) {
              const nJ = eJ[(cJ << RJ - sJ) + JJ];
              if (nJ.len || nJ.p) throw new Error("Invalid table entry");
              nJ.len = sJ, nJ.lit = ZJ, JJ++
            }
          }
        }
      }(iJ, PJ, xJ, hJ),
      function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        let FJ = 0,
          iJ = 0;
        const hJ = WJ,
          SJ = Math.trunc(eJ.value + (sJ + 7) / 8);
        for (; eJ.value < SJ;) {
          let sJ = lJ(FJ, iJ, cJ, eJ);
          for (FJ = sJ.c, iJ = sJ.lc; iJ >= RJ;) {
            const WJ = ZJ[FJ >> iJ - RJ & gJ];
            if (WJ.len) {
              iJ -= WJ.len;
              const JJ = NJ(WJ.lit, nJ, FJ, iJ, cJ, eJ, PJ, xJ, hJ);
              JJ && (FJ = JJ.c, iJ = JJ.lc)
            } else {
              if (!WJ.p) throw new Error("hufDecode issues");
              let ZJ;
              for (ZJ = 0; ZJ < WJ.lit; ZJ++) {
                const RJ = BJ(JJ[WJ.p[ZJ]]);
                for (; iJ < RJ && eJ.value < SJ;) sJ = lJ(FJ, iJ, cJ, eJ), FJ = sJ.c, iJ = sJ.lc;
                if (iJ >= RJ && rJ(JJ[WJ.p[ZJ]]) == (FJ >> iJ - RJ & (1 << RJ) - 1)) {
                  iJ -= RJ;
                  const JJ = NJ(WJ.p[ZJ], nJ, FJ, iJ, cJ, eJ, PJ, xJ, hJ);
                  JJ && (FJ = JJ.c, iJ = JJ.lc);
                  break
                }
              }
              if (ZJ == WJ.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const CJ = 8 - sJ & 7;
        for (FJ >>= CJ, iJ -= CJ; iJ > 0;) {
          const JJ = ZJ[FJ << RJ - iJ & gJ];
          if (!JJ.len) throw new Error("HufDecode issues");
          {
            iJ -= JJ.len;
            const ZJ = NJ(JJ.lit, nJ, FJ, iJ, cJ, eJ, PJ, xJ, hJ);
            ZJ && (FJ = ZJ.c, iJ = ZJ.lc)
          }
        }
      }(iJ, hJ, JJ, cJ, FJ, xJ, nJ, sJ, {
        value: 0
      })
    }

    function fJ(JJ) {
      return 65535 & JJ
    }

    function XJ(JJ) {
      const ZJ = fJ(JJ);
      return ZJ > 32767 ? ZJ - 65536 : ZJ
    }

    function UJ(JJ, ZJ) {
      const cJ = XJ(JJ),
        eJ = XJ(ZJ),
        sJ = cJ + (1 & eJ) + (eJ >> 1);
      return {
        a: sJ,
        b: sJ - eJ
      }
    }

    function TJ(JJ, ZJ) {
      const cJ = fJ(JJ),
        eJ = fJ(ZJ),
        sJ = cJ - (eJ >> 1) & OJ;
      return {
        a: eJ + sJ - uJ & OJ,
        b: sJ
      }
    }

    function oJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      const PJ = WJ < 16384,
        xJ = cJ > sJ ? sJ : cJ;
      let FJ, iJ, hJ = 1;
      for (; hJ <= xJ;) hJ <<= 1;
      for (hJ >>= 1, FJ = hJ, hJ >>= 1; hJ >= 1;) {
        iJ = 0;
        const WJ = iJ + nJ * (sJ - FJ),
          xJ = nJ * hJ,
          SJ = nJ * FJ,
          RJ = eJ * hJ,
          CJ = eJ * FJ;
        let tJ, gJ, pJ, qJ;
        for (; iJ <= WJ; iJ += SJ) {
          let sJ = iJ;
          const nJ = iJ + eJ * (cJ - FJ);
          for (; sJ <= nJ; sJ += CJ) {
            const cJ = sJ + RJ,
              eJ = sJ + xJ,
              nJ = eJ + RJ;
            if (PJ) {
              let WJ = UJ(JJ[sJ + ZJ], JJ[eJ + ZJ]);
              tJ = WJ.a, pJ = WJ.b, WJ = UJ(JJ[cJ + ZJ], JJ[nJ + ZJ]), gJ = WJ.a, qJ = WJ.b, WJ = UJ(tJ, gJ), JJ[sJ + ZJ] = WJ.a, JJ[cJ + ZJ] = WJ.b, WJ = UJ(pJ, qJ), JJ[eJ + ZJ] = WJ.a, JJ[nJ + ZJ] = WJ.b
            } else {
              let WJ = TJ(JJ[sJ + ZJ], JJ[eJ + ZJ]);
              tJ = WJ.a, pJ = WJ.b, WJ = TJ(JJ[cJ + ZJ], JJ[nJ + ZJ]), gJ = WJ.a, qJ = WJ.b, WJ = TJ(tJ, gJ), JJ[sJ + ZJ] = WJ.a, JJ[cJ + ZJ] = WJ.b, WJ = TJ(pJ, qJ), JJ[eJ + ZJ] = WJ.a, JJ[nJ + ZJ] = WJ.b
            }
          }
          if (cJ & hJ) {
            const cJ = sJ + xJ;
            let eJ;
            eJ = PJ ? UJ(JJ[sJ + ZJ], JJ[cJ + ZJ]) : TJ(JJ[sJ + ZJ], JJ[cJ + ZJ]), tJ = eJ.a, JJ[cJ + ZJ] = eJ.b, JJ[sJ + ZJ] = tJ
          }
        }
        if (sJ & hJ) {
          let sJ = iJ;
          const nJ = iJ + eJ * (cJ - FJ);
          for (; sJ <= nJ; sJ += CJ) {
            const cJ = sJ + RJ;
            let eJ;
            eJ = PJ ? UJ(JJ[sJ + ZJ], JJ[cJ + ZJ]) : TJ(JJ[sJ + ZJ], JJ[cJ + ZJ]), tJ = eJ.a, JJ[cJ + ZJ] = eJ.b, JJ[sJ + ZJ] = tJ
          }
        }
        FJ = hJ, hJ >>= 1
      }
      return iJ
    }

    function JZ(JJ) {
      return new DataView(JJ.array.buffer, JJ.offset.value, JJ.size)
    }

    function ZZ(JJ) {
      const ZJ = JJ.viewer.buffer.slice(JJ.offset.value, JJ.offset.value + JJ.size),
        cJ = new Uint8Array(function(JJ) {
          let ZJ = JJ.byteLength;
          const cJ = [];
          let eJ = 0;
          const sJ = new DataView(JJ);
          for (; ZJ > 0;) {
            const JJ = sJ.getInt8(eJ++);
            if (JJ < 0) {
              const nJ = -JJ;
              ZJ -= nJ + 1;
              for (let JJ = 0; JJ < nJ; JJ++) cJ.push(sJ.getUint8(eJ++))
            } else {
              const nJ = JJ;
              ZJ -= 2;
              const WJ = sJ.getUint8(eJ++);
              for (let JJ = 0; JJ < nJ + 1; JJ++) cJ.push(WJ)
            }
          }
          return cJ
        }(ZJ)),
        eJ = new Uint8Array(cJ.length);
      return kJ(cJ), dJ(cJ, eJ), new DataView(eJ.buffer)
    }

    function cZ(JJ) {
      const ZJ = JJ.array.slice(JJ.offset.value, JJ.offset.value + JJ.size),
        cJ = fflate.unzlibSync(ZJ),
        eJ = new Uint8Array(cJ.length);
      return kJ(cJ), dJ(cJ, eJ), new DataView(eJ.buffer)
    }

    function eZ(JJ) {
      const ZJ = JJ.array.slice(JJ.offset.value, JJ.offset.value + JJ.size),
        cJ = fflate.unzlibSync(ZJ),
        eJ = JJ.lines * JJ.channels * JJ.width,
        sJ = 1 == JJ.type ? new Uint16Array(eJ) : new Uint32Array(eJ);
      let nJ = 0,
        WJ = 0;
      const PJ = new Array(4);
      for (let xJ = 0; xJ < JJ.lines; xJ++)
        for (let ZJ = 0; ZJ < JJ.channels; ZJ++) {
          let ZJ = 0;
          switch (JJ.type) {
            case 1:
              PJ[0] = nJ, PJ[1] = PJ[0] + JJ.width, nJ = PJ[1] + JJ.width;
              for (let eJ = 0; eJ < JJ.width; ++eJ) {
                ZJ += cJ[PJ[0]++] << 8 | cJ[PJ[1]++], sJ[WJ] = ZJ, WJ++
              }
              break;
            case 2:
              PJ[0] = nJ, PJ[1] = PJ[0] + JJ.width, PJ[2] = PJ[1] + JJ.width, nJ = PJ[2] + JJ.width;
              for (let eJ = 0; eJ < JJ.width; ++eJ) {
                ZJ += cJ[PJ[0]++] << 24 | cJ[PJ[1]++] << 16 | cJ[PJ[2]++] << 8, sJ[WJ] = ZJ, WJ++
              }
          }
        }
      return new DataView(sJ.buffer)
    }

    function sZ(JJ) {
      const ZJ = JJ.viewer,
        cJ = {
          value: JJ.offset.value
        },
        eJ = new Uint16Array(JJ.width * JJ.scanlineBlockSize * (JJ.channels * JJ.type)),
        sJ = new Uint8Array(SJ);
      let nJ = 0;
      const WJ = new Array(JJ.channels);
      for (let FJ = 0; FJ < JJ.channels; FJ++) WJ[FJ] = {}, WJ[FJ].start = nJ, WJ[FJ].end = WJ[FJ].start, WJ[FJ].nx = JJ.width, WJ[FJ].ny = JJ.lines, WJ[FJ].size = JJ.type, nJ += WJ[FJ].nx * WJ[FJ].ny * WJ[FJ].size;
      const PJ = HJ(ZJ, cJ),
        xJ = HJ(ZJ, cJ);
      if (xJ >= SJ) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (PJ <= xJ)
        for (let FJ = 0; FJ < xJ - PJ + 1; FJ++) sJ[FJ + PJ] = EJ(ZJ, cJ);
      const iJ = new Uint16Array(hJ),
        RJ = function(JJ, ZJ) {
          let cJ = 0;
          for (let sJ = 0; sJ < hJ; ++sJ)(0 == sJ || JJ[sJ >> 3] & 1 << (7 & sJ)) && (ZJ[cJ++] = sJ);
          const eJ = cJ - 1;
          for (; cJ < hJ;) ZJ[cJ++] = 0;
          return eJ
        }(sJ, iJ),
        CJ = bJ(ZJ, cJ);
      mJ(JJ.array, ZJ, cJ, CJ, eJ, nJ);
      for (let FJ = 0; FJ < JJ.channels; ++FJ) {
        const JJ = WJ[FJ];
        for (let ZJ = 0; ZJ < WJ[FJ].size; ++ZJ) oJ(eJ, JJ.start + ZJ, JJ.nx, JJ.size, JJ.ny, JJ.nx * JJ.size, RJ)
      }! function(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < cJ; ++eJ) ZJ[eJ] = JJ[ZJ[eJ]]
      }(iJ, eJ, nJ);
      let tJ = 0;
      const gJ = new Uint8Array(eJ.buffer.byteLength);
      for (let hJ = 0; hJ < JJ.lines; hJ++)
        for (let ZJ = 0; ZJ < JJ.channels; ZJ++) {
          const JJ = WJ[ZJ],
            cJ = JJ.nx * JJ.size,
            sJ = new Uint8Array(eJ.buffer, JJ.end * FJ, cJ * FJ);
          gJ.set(sJ, tJ), tJ += cJ * FJ, JJ.end += cJ
        }
      return new DataView(gJ.buffer)
    }
    var nZ, WZ = cJ(42042);
    ! function(JJ) {
      JJ[JJ.Float = 0] = "Float", JJ[JJ.HalfFloat = 1] = "HalfFloat"
    }(nZ || (nZ = {}));
    class PZ {}
    async function xZ(JJ, ZJ, cJ, eJ) {
      const sJ = {
        size: 0,
        viewer: ZJ,
        array: new Uint8Array(ZJ.buffer),
        offset: cJ,
        width: JJ.dataWindow.xMax - JJ.dataWindow.xMin + 1,
        height: JJ.dataWindow.yMax - JJ.dataWindow.yMin + 1,
        channels: JJ.channels.length,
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
      switch (JJ.compression) {
        case IJ.NO_COMPRESSION:
          sJ.lines = 1, sJ.uncompress = JZ;
          break;
        case IJ.RLE_COMPRESSION:
          sJ.lines = 1, sJ.uncompress = ZZ;
          break;
        case IJ.ZIPS_COMPRESSION:
          sJ.lines = 1, sJ.uncompress = cZ, await WZ.h.LoadScriptAsync(PZ.FFLATEUrl);
          break;
        case IJ.ZIP_COMPRESSION:
          sJ.lines = 16, sJ.uncompress = cZ, await WZ.h.LoadScriptAsync(PZ.FFLATEUrl);
          break;
        case IJ.PIZ_COMPRESSION:
          sJ.lines = 32, sJ.uncompress = sZ;
          break;
        case IJ.PXR24_COMPRESSION:
          sJ.lines = 16, sJ.uncompress = eZ, await WZ.h.LoadScriptAsync(PZ.FFLATEUrl);
          break;
        default:
          throw new Error(IJ[JJ.compression] + " is unsupported")
      }
      sJ.scanlineBlockSize = sJ.lines;
      const nJ = {};
      for (const PJ of JJ.channels) switch (PJ.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          nJ[PJ.name] = !0, sJ.type = PJ.pixelType
      }
      let WJ = !1;
      if (nJ.R && nJ.G && nJ.B && nJ.A) sJ.outputChannels = 4, sJ.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (nJ.R && nJ.G && nJ.B) WJ = !0, sJ.outputChannels = 4, sJ.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (nJ.R && nJ.G) sJ.outputChannels = 2, sJ.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (nJ.R) sJ.outputChannels = 1, sJ.decodeChannels = {
        R: 0
      };
      else {
        if (!nJ.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        sJ.outputChannels = 1, sJ.decodeChannels = {
          Y: 0
        }
      }
      if (1 === sJ.type) switch (eJ) {
        case nZ.Float:
          sJ.getter = QJ, sJ.inputSize = FJ;
          break;
        case nZ.HalfFloat:
          sJ.getter = HJ, sJ.inputSize = FJ
      } else {
        if (2 !== sJ.type) throw new Error("Unsupported pixelType " + sJ.type + " for " + JJ.compression);
        switch (eJ) {
          case nZ.Float:
            sJ.getter = zJ, sJ.inputSize = PJ;
            break;
          case nZ.HalfFloat:
            sJ.getter = VJ, sJ.inputSize = PJ
        }
      }
      sJ.blockCount = sJ.height / sJ.scanlineBlockSize;
      for (let PJ = 0; PJ < sJ.blockCount; PJ++) vJ(ZJ, cJ);
      const xJ = sJ.width * sJ.height * sJ.outputChannels;
      switch (eJ) {
        case nZ.Float:
          sJ.byteArray = new Float32Array(xJ), sJ.textureType = 1, WJ && sJ.byteArray.fill(1, 0, xJ);
          break;
        case nZ.HalfFloat:
          sJ.byteArray = new Uint16Array(xJ), sJ.textureType = 2, WJ && sJ.byteArray.fill(15360, 0, xJ);
          break;
        default:
          throw new Error("Unsupported type: " + eJ)
      }
      let iJ = 0;
      for (const PJ of JJ.channels) void 0 !== sJ.decodeChannels[PJ.name] && (sJ.channelLineOffsets[PJ.name] = iJ * sJ.width), iJ += 2 * PJ.pixelType;
      return sJ.bytesPerLine = sJ.width * iJ, sJ.outLineWidth = sJ.width * sJ.outputChannels, "INCREASING_Y" === JJ.lineOrder ? sJ.scanOrder = JJ => JJ : sJ.scanOrder = JJ => sJ.height - 1 - JJ, 4 == sJ.outputChannels ? (sJ.format = 5, sJ.linearSpace = !0) : (sJ.format = 6, sJ.linearSpace = !1), sJ
    }

    function FZ(JJ, ZJ, cJ, eJ) {
      const sJ = {
        value: 0
      };
      for (let nJ = 0; nJ < JJ.height / JJ.scanlineBlockSize; nJ++) {
        const WJ = AJ(cJ, eJ) - ZJ.dataWindow.yMin;
        JJ.size = bJ(cJ, eJ), JJ.lines = WJ + JJ.scanlineBlockSize > JJ.height ? JJ.height - WJ : JJ.scanlineBlockSize;
        const PJ = JJ.size < JJ.lines * JJ.bytesPerLine && JJ.uncompress ? JJ.uncompress(JJ) : JZ(JJ);
        eJ.value += JJ.size;
        for (let cJ = 0; cJ < JJ.scanlineBlockSize; cJ++) {
          const eJ = nJ * JJ.scanlineBlockSize,
            WJ = cJ + JJ.scanOrder(eJ);
          if (WJ >= JJ.height) continue;
          const xJ = cJ * JJ.bytesPerLine,
            FJ = (JJ.height - 1 - WJ) * JJ.outLineWidth;
          for (let cJ = 0; cJ < JJ.channels; cJ++) {
            const eJ = ZJ.channels[cJ].name,
              nJ = JJ.channelLineOffsets[eJ],
              WJ = JJ.decodeChannels[eJ];
            if (void 0 !== WJ) {
              sJ.value = xJ + nJ;
              for (let ZJ = 0; ZJ < JJ.width; ZJ++) {
                const cJ = FJ + ZJ * JJ.outputChannels + WJ;
                JJ.byteArray && (JJ.byteArray[cJ] = JJ.getter(PJ, sJ))
              }
            }
          }
        }
      }
    }
    PZ.DefaultOutputType = nZ.HalfFloat, PZ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class iZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(JJ, ZJ, cJ, eJ, sJ) {
        throw ".exr not supported in Cube."
      }
      loadData(JJ, ZJ, cJ) {
        const sJ = new DataView(JJ.buffer),
          nJ = {
            value: 0
          },
          WJ = YJ(sJ, nJ);
        xZ(WJ, sJ, nJ, PZ.DefaultOutputType).then((JJ => {
          FZ(JJ, WJ, sJ, nJ);
          const eJ = WJ.dataWindow.xMax - WJ.dataWindow.xMin + 1,
            PJ = WJ.dataWindow.yMax - WJ.dataWindow.yMin + 1;
          cJ(eJ, PJ, ZJ.generateMipMaps, !1, (() => {
            const cJ = ZJ.TC();
            ZJ.format = WJ.format, ZJ.type = JJ.textureType, ZJ.invertY = !1, ZJ._gammaSpace = !WJ.linearSpace, JJ.byteArray && cJ._uploadDataToTextureDirectly(ZJ, JJ.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((JJ => {
          eJ.b.Error("Failed to load EXR texture: ", JJ)
        }))
      }
    }
    async function hZ(JJ) {
      const ZJ = new DataView(JJ),
        cJ = {
          value: 0
        },
        sJ = YJ(ZJ, cJ);
      try {
        const JJ = await xZ(sJ, ZJ, cJ, nZ.Float);
        return FZ(JJ, sJ, ZJ, cJ), JJ.byteArray ? {
          width: sJ.dataWindow.xMax - sJ.dataWindow.xMin + 1,
          height: sJ.dataWindow.yMax - sJ.dataWindow.yMin + 1,
          data: new Float32Array(JJ.byteArray)
        } : (eJ.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (nJ) {
        eJ.b.Error("Failed to load EXR data: ", nJ)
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
for (const JJ in modules) Object.freeze(modules[JJ]);