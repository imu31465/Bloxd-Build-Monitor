export const id = 667;
export const ids = [667];
export const modules = {
  56689: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ReadExrDataAsync: () => Gc,
      _ExrTextureLoader: () => rc
    });
    var KF = IF(41720),
      sF = IF(40104),
      AF = IF(43529);
    const uF = 4,
      iF = 4,
      bF = 1,
      oF = 2,
      rF = 8,
      GF = 65536,
      kF = GF >> 3,
      QF = 14,
      YF = 65537,
      zF = 1 << QF,
      BF = zF - 1,
      JF = 59,
      SF = 63,
      VF = 2 + SF - JF;
    var tF, RF;

    function pF(FF, cF) {
      const IF = new Uint8Array(FF);
      let KF = 0;
      for (; 0 != IF[cF.value + KF];) KF += 1;
      const sF = (new TextDecoder).decode(IF.slice(cF.value, cF.value + KF));
      return cF.value = cF.value + KF + 1, sF
    }

    function fF(FF, cF) {
      const IF = FF.getInt32(cF.value, !0);
      return cF.value += uF, IF
    }

    function MF(FF, cF) {
      const IF = FF.getUint32(cF.value, !0);
      return cF.value += uF, IF
    }

    function eF(FF, cF) {
      const IF = FF.getUint8(cF.value);
      return cF.value += bF, IF
    }

    function DF(FF, cF) {
      const IF = FF.getUint16(cF.value, !0);
      return cF.value += oF, IF
    }

    function LF(FF, cF) {
      const IF = FF[cF.value];
      return cF.value += bF, IF
    }

    function CF(FF, cF) {
      let IF;
      return IF = "getBigInt64" in DataView.prototype ? Number(FF.getBigInt64(cF.value, !0)) : FF.getUint32(cF.value + 4, !0) + Number(FF.getUint32(cF.value, !0) << 32), cF.value += rF, IF
    }

    function xF(FF, cF) {
      const IF = FF.getFloat32(cF.value, !0);
      return cF.value += iF, IF
    }

    function aF(FF, cF) {
      return (0, AF.d)(DF(FF, cF))
    }

    function qF(FF, cF) {
      return (0, AF.j)((0, sF.Clamp)(xF(FF, cF), -AF.g, AF.g))
    }

    function PF(FF, cF, IF, KF) {
      switch (IF) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(FF, cF, IF) {
            const KF = (new TextDecoder).decode(new Uint8Array(FF).slice(cF.value, cF.value + IF));
            return cF.value = cF.value + IF, KF
          }(FF.buffer, cF, KF);
        case "chlist":
          return function(FF, cF, IF) {
            const KF = cF.value,
              sF = [];
            for (; cF.value < KF + IF - 1;) {
              const IF = pF(FF.buffer, cF),
                KF = fF(FF, cF),
                AF = eF(FF, cF);
              cF.value += 3;
              const uF = fF(FF, cF),
                iF = fF(FF, cF);
              sF.push({
                name: IF,
                pixelType: KF,
                pLinear: AF,
                xSampling: uF,
                ySampling: iF
              })
            }
            return cF.value += 1, sF
          }(FF, cF, KF);
        case "chromaticities":
          return function(FF, cF) {
            return {
              redX: xF(FF, cF),
              redY: xF(FF, cF),
              greenX: xF(FF, cF),
              greenY: xF(FF, cF),
              blueX: xF(FF, cF),
              blueY: xF(FF, cF),
              whiteX: xF(FF, cF),
              whiteY: xF(FF, cF)
            }
          }(FF, cF);
        case "compression":
          return function(FF, cF) {
            return eF(FF, cF)
          }(FF, cF);
        case "box2i":
          return function(FF, cF) {
            return {
              xMin: fF(FF, cF),
              yMin: fF(FF, cF),
              xMax: fF(FF, cF),
              yMax: fF(FF, cF)
            }
          }(FF, cF);
        case "lineOrder":
          return function(FF, cF) {
            const IF = eF(FF, cF);
            return RF[IF]
          }(FF, cF);
        case "float":
          return xF(FF, cF);
        case "v2f":
          return function(FF, cF) {
            return [xF(FF, cF), xF(FF, cF)]
          }(FF, cF);
        case "v3f":
          return function(FF, cF) {
            return [xF(FF, cF), xF(FF, cF), xF(FF, cF)]
          }(FF, cF);
        case "int":
          return fF(FF, cF);
        case "rational":
          return function(FF, cF) {
            return [fF(FF, cF), MF(FF, cF)]
          }(FF, cF);
        case "timecode":
          return function(FF, cF) {
            return [MF(FF, cF), MF(FF, cF)]
          }(FF, cF);
        case "preview":
          return cF.value += KF, "skipped";
        default:
          return void(cF.value += KF)
      }
    }

    function TF(FF) {
      for (let cF = 1; cF < FF.length; cF++) {
        const IF = FF[cF - 1] + FF[cF] - 128;
        FF[cF] = IF
      }
    }

    function dF(FF, cF) {
      let IF = 0,
        KF = Math.floor((FF.length + 1) / 2),
        sF = 0;
      const AF = FF.length - 1;
      for (; !(sF > AF) && (cF[sF++] = FF[IF++], !(sF > AF));) cF[sF++] = FF[KF++]
    }! function(FF) {
      FF[FF.NO_COMPRESSION = 0] = "NO_COMPRESSION", FF[FF.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", FF[FF.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", FF[FF.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", FF[FF.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", FF[FF.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(tF || (tF = {})),
    function(FF) {
      FF[FF.INCREASING_Y = 0] = "INCREASING_Y", FF[FF.DECREASING_Y = 1] = "DECREASING_Y"
    }(RF || (RF = {}));
    const XF = 20000630;

    function yF(FF, cF) {
      if (FF.getUint32(0, !0) != XF) throw new Error("Incorrect OpenEXR format");
      const IF = FF.getUint8(4),
        sF = FF.getUint8(5),
        AF = {
          singleTile: !!(2 & sF),
          longName: !!(4 & sF),
          deepFormat: !!(8 & sF),
          multiPart: !!(16 & sF)
        };
      cF.value = 8;
      const uF = {};
      let iF = !0;
      for (; iF;) {
        const IF = pF(FF.buffer, cF);
        if (IF) {
          const sF = pF(FF.buffer, cF),
            AF = PF(FF, cF, sF, MF(FF, cF));
          void 0 === AF ? KF.e.Warn(`Unknown header attribute type ${sF}'.`) : uF[IF] = AF
        } else iF = !1
      }
      if (0 != (-5 & sF)) throw new Error("Unsupported file format");
      return {
        version: IF,
        spec: AF,
        ...uF
      }
    }
    const lF = 32768,
      HF = 65535;

    function OF(FF, cF, IF, KF, sF) {
      for (; IF < FF;) cF = cF << 8 | LF(KF, sF), IF += 8;
      return {
        l: cF >> (IF -= FF) & (1 << FF) - 1,
        c: cF,
        lc: IF
      }
    }

    function UF(FF, cF, IF, KF) {
      return {
        c: FF = FF << 8 | LF(IF, KF),
        lc: cF += 8
      }
    }

    function hF(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      if (FF == cF) {
        if (KF < 8) {
          const FF = UF(IF, KF, sF, AF);
          IF = FF.c, KF = FF.lc
        }
        let FF = IF >> (KF -= 8);
        if (FF = new Uint8Array([FF])[0], iF.value + FF > bF) return null;
        const cF = uF[iF.value - 1];
        for (; FF-- > 0;) uF[iF.value++] = cF
      } else {
        if (!(iF.value < bF)) return null;
        uF[iF.value++] = FF
      }
      return {
        c: IF,
        lc: KF
      }
    }
    const mF = new Array(59);

    function nF(FF, cF, IF, KF, sF, AF) {
      const uF = cF;
      let iF = 0,
        bF = 0;
      for (; KF <= sF; KF++) {
        if (uF.value - cF.value > IF) return;
        let oF = OF(6, iF, bF, FF, uF);
        const rF = oF.l;
        if (iF = oF.c, bF = oF.lc, AF[KF] = rF, rF == SF) {
          if (uF.value - cF.value > IF) throw new Error("Error in HufUnpackEncTable");
          oF = OF(8, iF, bF, FF, uF);
          let rF = oF.l + VF;
          if (iF = oF.c, bF = oF.lc, KF + rF > sF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; rF--;) AF[KF++] = 0;
          KF--
        } else if (rF >= JF) {
          let FF = rF - JF + 2;
          if (KF + FF > sF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; FF--;) AF[KF++] = 0;
          KF--
        }
      }! function(FF) {
        for (let IF = 0; IF <= 58; ++IF) mF[IF] = 0;
        for (let IF = 0; IF < YF; ++IF) mF[FF[IF]] += 1;
        let cF = 0;
        for (let IF = 58; IF > 0; --IF) {
          const FF = cF + mF[IF] >> 1;
          mF[IF] = cF, cF = FF
        }
        for (let IF = 0; IF < YF; ++IF) {
          const cF = FF[IF];
          cF > 0 && (FF[IF] = cF | mF[cF]++ << 6)
        }
      }(AF)
    }

    function ZF(FF) {
      return 63 & FF
    }

    function jF(FF) {
      return FF >> 6
    }

    function NF(FF, cF, IF, KF, sF, AF) {
      const uF = IF.value,
        iF = MF(cF, IF),
        bF = MF(cF, IF);
      IF.value += 4;
      const oF = MF(cF, IF);
      if (IF.value += 4, iF < 0 || iF >= YF || bF < 0 || bF >= YF) throw new Error("Wrong HUF_ENCSIZE");
      const rF = new Array(YF),
        GF = new Array(zF);
      ! function(FF) {
        for (let cF = 0; cF < zF; cF++) FF[cF] = {}, FF[cF].len = 0, FF[cF].lit = 0, FF[cF].p = null
      }(GF);
      if (nF(FF, IF, KF - (IF.value - uF), iF, bF, rF), oF > 8 * (KF - (IF.value - uF))) throw new Error("Wrong hufUncompress");
      ! function(FF, cF, IF, KF) {
        for (; cF <= IF; cF++) {
          const IF = jF(FF[cF]),
            sF = ZF(FF[cF]);
          if (IF >> sF) throw new Error("Invalid table entry");
          if (sF > QF) {
            const FF = KF[IF >> sF - QF];
            if (FF.len) throw new Error("Invalid table entry");
            if (FF.lit++, FF.p) {
              const cF = FF.p;
              FF.p = new Array(FF.lit);
              for (let IF = 0; IF < FF.lit - 1; ++IF) FF.p[IF] = cF[IF]
            } else FF.p = new Array(1);
            FF.p[FF.lit - 1] = cF
          } else if (sF) {
            let FF = 0;
            for (let AF = 1 << QF - sF; AF > 0; AF--) {
              const AF = KF[(IF << QF - sF) + FF];
              if (AF.len || AF.p) throw new Error("Invalid table entry");
              AF.len = sF, AF.lit = cF, FF++
            }
          }
        }
      }(rF, iF, bF, GF),
      function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        let oF = 0,
          rF = 0;
        const GF = uF,
          kF = Math.trunc(KF.value + (sF + 7) / 8);
        for (; KF.value < kF;) {
          let sF = UF(oF, rF, IF, KF);
          for (oF = sF.c, rF = sF.lc; rF >= QF;) {
            const uF = cF[oF >> rF - QF & BF];
            if (uF.len) {
              rF -= uF.len;
              const FF = hF(uF.lit, AF, oF, rF, IF, KF, iF, bF, GF);
              FF && (oF = FF.c, rF = FF.lc)
            } else {
              if (!uF.p) throw new Error("hufDecode issues");
              let cF;
              for (cF = 0; cF < uF.lit; cF++) {
                const QF = ZF(FF[uF.p[cF]]);
                for (; rF < QF && KF.value < kF;) sF = UF(oF, rF, IF, KF), oF = sF.c, rF = sF.lc;
                if (rF >= QF && jF(FF[uF.p[cF]]) == (oF >> rF - QF & (1 << QF) - 1)) {
                  rF -= QF;
                  const FF = hF(uF.p[cF], AF, oF, rF, IF, KF, iF, bF, GF);
                  FF && (oF = FF.c, rF = FF.lc);
                  break
                }
              }
              if (cF == uF.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const YF = 8 - sF & 7;
        for (oF >>= YF, rF -= YF; rF > 0;) {
          const FF = cF[oF << QF - rF & BF];
          if (!FF.len) throw new Error("HufDecode issues");
          {
            rF -= FF.len;
            const cF = hF(FF.lit, AF, oF, rF, IF, KF, iF, bF, GF);
            cF && (oF = cF.c, rF = cF.lc)
          }
        }
      }(rF, GF, FF, IF, oF, bF, AF, sF, {
        value: 0
      })
    }

    function wF(FF) {
      return 65535 & FF
    }

    function EF(FF) {
      const cF = wF(FF);
      return cF > 32767 ? cF - 65536 : cF
    }

    function gF(FF, cF) {
      const IF = EF(FF),
        KF = EF(cF),
        sF = IF + (1 & KF) + (KF >> 1);
      return {
        a: sF,
        b: sF - KF
      }
    }

    function WF(FF, cF) {
      const IF = wF(FF),
        KF = wF(cF),
        sF = IF - (KF >> 1) & HF;
      return {
        a: KF + sF - lF & HF,
        b: sF
      }
    }

    function vF(FF, cF, IF, KF, sF, AF, uF) {
      const iF = uF < 16384,
        bF = IF > sF ? sF : IF;
      let oF, rF, GF = 1;
      for (; GF <= bF;) GF <<= 1;
      for (GF >>= 1, oF = GF, GF >>= 1; GF >= 1;) {
        rF = 0;
        const uF = rF + AF * (sF - oF),
          bF = AF * GF,
          kF = AF * oF,
          QF = KF * GF,
          YF = KF * oF;
        let zF, BF, JF, SF;
        for (; rF <= uF; rF += kF) {
          let sF = rF;
          const AF = rF + KF * (IF - oF);
          for (; sF <= AF; sF += YF) {
            const IF = sF + QF,
              KF = sF + bF,
              AF = KF + QF;
            if (iF) {
              let uF = gF(FF[sF + cF], FF[KF + cF]);
              zF = uF.a, JF = uF.b, uF = gF(FF[IF + cF], FF[AF + cF]), BF = uF.a, SF = uF.b, uF = gF(zF, BF), FF[sF + cF] = uF.a, FF[IF + cF] = uF.b, uF = gF(JF, SF), FF[KF + cF] = uF.a, FF[AF + cF] = uF.b
            } else {
              let uF = WF(FF[sF + cF], FF[KF + cF]);
              zF = uF.a, JF = uF.b, uF = WF(FF[IF + cF], FF[AF + cF]), BF = uF.a, SF = uF.b, uF = WF(zF, BF), FF[sF + cF] = uF.a, FF[IF + cF] = uF.b, uF = WF(JF, SF), FF[KF + cF] = uF.a, FF[AF + cF] = uF.b
            }
          }
          if (IF & GF) {
            const IF = sF + bF;
            let KF;
            KF = iF ? gF(FF[sF + cF], FF[IF + cF]) : WF(FF[sF + cF], FF[IF + cF]), zF = KF.a, FF[IF + cF] = KF.b, FF[sF + cF] = zF
          }
        }
        if (sF & GF) {
          let sF = rF;
          const AF = rF + KF * (IF - oF);
          for (; sF <= AF; sF += YF) {
            const IF = sF + QF;
            let KF;
            KF = iF ? gF(FF[sF + cF], FF[IF + cF]) : WF(FF[sF + cF], FF[IF + cF]), zF = KF.a, FF[IF + cF] = KF.b, FF[sF + cF] = zF
          }
        }
        oF = GF, GF >>= 1
      }
      return rF
    }

    function Fc(FF) {
      return new DataView(FF.array.buffer, FF.offset.value, FF.size)
    }

    function cc(FF) {
      const cF = FF.viewer.buffer.slice(FF.offset.value, FF.offset.value + FF.size),
        IF = new Uint8Array(function(FF) {
          let cF = FF.byteLength;
          const IF = [];
          let KF = 0;
          const sF = new DataView(FF);
          for (; cF > 0;) {
            const FF = sF.getInt8(KF++);
            if (FF < 0) {
              const AF = -FF;
              cF -= AF + 1;
              for (let FF = 0; FF < AF; FF++) IF.push(sF.getUint8(KF++))
            } else {
              const AF = FF;
              cF -= 2;
              const uF = sF.getUint8(KF++);
              for (let FF = 0; FF < AF + 1; FF++) IF.push(uF)
            }
          }
          return IF
        }(cF)),
        KF = new Uint8Array(IF.length);
      return TF(IF), dF(IF, KF), new DataView(KF.buffer)
    }

    function Ic(FF) {
      const cF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        IF = fflate.unzlibSync(cF),
        KF = new Uint8Array(IF.length);
      return TF(IF), dF(IF, KF), new DataView(KF.buffer)
    }

    function Kc(FF) {
      const cF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        IF = fflate.unzlibSync(cF),
        KF = FF.lines * FF.channels * FF.width,
        sF = 1 == FF.type ? new Uint16Array(KF) : new Uint32Array(KF);
      let AF = 0,
        uF = 0;
      const iF = new Array(4);
      for (let bF = 0; bF < FF.lines; bF++)
        for (let cF = 0; cF < FF.channels; cF++) {
          let cF = 0;
          switch (FF.type) {
            case 1:
              iF[0] = AF, iF[1] = iF[0] + FF.width, AF = iF[1] + FF.width;
              for (let KF = 0; KF < FF.width; ++KF) {
                cF += IF[iF[0]++] << 8 | IF[iF[1]++], sF[uF] = cF, uF++
              }
              break;
            case 2:
              iF[0] = AF, iF[1] = iF[0] + FF.width, iF[2] = iF[1] + FF.width, AF = iF[2] + FF.width;
              for (let KF = 0; KF < FF.width; ++KF) {
                cF += IF[iF[0]++] << 24 | IF[iF[1]++] << 16 | IF[iF[2]++] << 8, sF[uF] = cF, uF++
              }
          }
        }
      return new DataView(sF.buffer)
    }

    function sc(FF) {
      const cF = FF.viewer,
        IF = {
          value: FF.offset.value
        },
        KF = new Uint16Array(FF.width * FF.scanlineBlockSize * (FF.channels * FF.type)),
        sF = new Uint8Array(kF);
      let AF = 0;
      const uF = new Array(FF.channels);
      for (let oF = 0; oF < FF.channels; oF++) uF[oF] = {}, uF[oF].start = AF, uF[oF].end = uF[oF].start, uF[oF].nx = FF.width, uF[oF].ny = FF.lines, uF[oF].size = FF.type, AF += uF[oF].nx * uF[oF].ny * uF[oF].size;
      const iF = DF(cF, IF),
        bF = DF(cF, IF);
      if (bF >= kF) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (iF <= bF)
        for (let oF = 0; oF < bF - iF + 1; oF++) sF[oF + iF] = eF(cF, IF);
      const rF = new Uint16Array(GF),
        QF = function(FF, cF) {
          let IF = 0;
          for (let sF = 0; sF < GF; ++sF)(0 == sF || FF[sF >> 3] & 1 << (7 & sF)) && (cF[IF++] = sF);
          const KF = IF - 1;
          for (; IF < GF;) cF[IF++] = 0;
          return KF
        }(sF, rF),
        YF = MF(cF, IF);
      NF(FF.array, cF, IF, YF, KF, AF);
      for (let oF = 0; oF < FF.channels; ++oF) {
        const FF = uF[oF];
        for (let cF = 0; cF < uF[oF].size; ++cF) vF(KF, FF.start + cF, FF.nx, FF.size, FF.ny, FF.nx * FF.size, QF)
      }! function(FF, cF, IF) {
        for (let KF = 0; KF < IF; ++KF) cF[KF] = FF[cF[KF]]
      }(rF, KF, AF);
      let zF = 0;
      const BF = new Uint8Array(KF.buffer.byteLength);
      for (let GF = 0; GF < FF.lines; GF++)
        for (let cF = 0; cF < FF.channels; cF++) {
          const FF = uF[cF],
            IF = FF.nx * FF.size,
            sF = new Uint8Array(KF.buffer, FF.end * oF, IF * oF);
          BF.set(sF, zF), zF += IF * oF, FF.end += IF
        }
      return new DataView(BF.buffer)
    }
    var Ac, uc = IF(43558);
    ! function(FF) {
      FF[FF.Float = 0] = "Float", FF[FF.HalfFloat = 1] = "HalfFloat"
    }(Ac || (Ac = {}));
    class ic {}
    async function bc(FF, cF, IF, KF) {
      const sF = {
        size: 0,
        viewer: cF,
        array: new Uint8Array(cF.buffer),
        offset: IF,
        width: FF.dataWindow.xMax - FF.dataWindow.xMin + 1,
        height: FF.dataWindow.yMax - FF.dataWindow.yMin + 1,
        channels: FF.channels.length,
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
      switch (FF.compression) {
        case tF.NO_COMPRESSION:
          sF.lines = 1, sF.uncompress = Fc;
          break;
        case tF.RLE_COMPRESSION:
          sF.lines = 1, sF.uncompress = cc;
          break;
        case tF.ZIPS_COMPRESSION:
          sF.lines = 1, sF.uncompress = Ic, await uc.l.LoadScriptAsync(ic.FFLATEUrl);
          break;
        case tF.ZIP_COMPRESSION:
          sF.lines = 16, sF.uncompress = Ic, await uc.l.LoadScriptAsync(ic.FFLATEUrl);
          break;
        case tF.PIZ_COMPRESSION:
          sF.lines = 32, sF.uncompress = sc;
          break;
        case tF.PXR24_COMPRESSION:
          sF.lines = 16, sF.uncompress = Kc, await uc.l.LoadScriptAsync(ic.FFLATEUrl);
          break;
        default:
          throw new Error(tF[FF.compression] + " is unsupported")
      }
      sF.scanlineBlockSize = sF.lines;
      const AF = {};
      for (const iF of FF.channels) switch (iF.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          AF[iF.name] = !0, sF.type = iF.pixelType
      }
      let uF = !1;
      if (AF.R && AF.G && AF.B && AF.A) sF.outputChannels = 4, sF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (AF.R && AF.G && AF.B) uF = !0, sF.outputChannels = 4, sF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (AF.R && AF.G) sF.outputChannels = 2, sF.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (AF.R) sF.outputChannels = 1, sF.decodeChannels = {
        R: 0
      };
      else {
        if (!AF.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        sF.outputChannels = 1, sF.decodeChannels = {
          Y: 0
        }
      }
      if (1 === sF.type) switch (KF) {
        case Ac.Float:
          sF.getter = aF, sF.inputSize = oF;
          break;
        case Ac.HalfFloat:
          sF.getter = DF, sF.inputSize = oF
      } else {
        if (2 !== sF.type) throw new Error("Unsupported pixelType " + sF.type + " for " + FF.compression);
        switch (KF) {
          case Ac.Float:
            sF.getter = xF, sF.inputSize = iF;
            break;
          case Ac.HalfFloat:
            sF.getter = qF, sF.inputSize = iF
        }
      }
      sF.blockCount = sF.height / sF.scanlineBlockSize;
      for (let iF = 0; iF < sF.blockCount; iF++) CF(cF, IF);
      const bF = sF.width * sF.height * sF.outputChannels;
      switch (KF) {
        case Ac.Float:
          sF.byteArray = new Float32Array(bF), sF.textureType = 1, uF && sF.byteArray.fill(1, 0, bF);
          break;
        case Ac.HalfFloat:
          sF.byteArray = new Uint16Array(bF), sF.textureType = 2, uF && sF.byteArray.fill(15360, 0, bF);
          break;
        default:
          throw new Error("Unsupported type: " + KF)
      }
      let rF = 0;
      for (const iF of FF.channels) void 0 !== sF.decodeChannels[iF.name] && (sF.channelLineOffsets[iF.name] = rF * sF.width), rF += 2 * iF.pixelType;
      return sF.bytesPerLine = sF.width * rF, sF.outLineWidth = sF.width * sF.outputChannels, "INCREASING_Y" === FF.lineOrder ? sF.scanOrder = FF => FF : sF.scanOrder = FF => sF.height - 1 - FF, 4 == sF.outputChannels ? (sF.format = 5, sF.linearSpace = !0) : (sF.format = 6, sF.linearSpace = !1), sF
    }

    function oc(FF, cF, IF, KF) {
      const sF = {
        value: 0
      };
      for (let AF = 0; AF < FF.height / FF.scanlineBlockSize; AF++) {
        const uF = fF(IF, KF) - cF.dataWindow.yMin;
        FF.size = MF(IF, KF), FF.lines = uF + FF.scanlineBlockSize > FF.height ? FF.height - uF : FF.scanlineBlockSize;
        const iF = FF.size < FF.lines * FF.bytesPerLine && FF.uncompress ? FF.uncompress(FF) : Fc(FF);
        KF.value += FF.size;
        for (let IF = 0; IF < FF.scanlineBlockSize; IF++) {
          const KF = AF * FF.scanlineBlockSize,
            uF = IF + FF.scanOrder(KF);
          if (uF >= FF.height) continue;
          const bF = IF * FF.bytesPerLine,
            oF = (FF.height - 1 - uF) * FF.outLineWidth;
          for (let IF = 0; IF < FF.channels; IF++) {
            const KF = cF.channels[IF].name,
              AF = FF.channelLineOffsets[KF],
              uF = FF.decodeChannels[KF];
            if (void 0 !== uF) {
              sF.value = bF + AF;
              for (let cF = 0; cF < FF.width; cF++) {
                const IF = oF + cF * FF.outputChannels + uF;
                FF.byteArray && (FF.byteArray[IF] = FF.getter(iF, sF))
              }
            }
          }
        }
      }
    }
    ic.DefaultOutputType = Ac.HalfFloat, ic.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class rc {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, cF, IF, KF, sF) {
        throw ".exr not supported in Cube."
      }
      loadData(FF, cF, IF) {
        const sF = new DataView(FF.buffer),
          AF = {
            value: 0
          },
          uF = yF(sF, AF);
        bc(uF, sF, AF, ic.DefaultOutputType).then((FF => {
          oc(FF, uF, sF, AF);
          const KF = uF.dataWindow.xMax - uF.dataWindow.xMin + 1,
            iF = uF.dataWindow.yMax - uF.dataWindow.yMin + 1;
          IF(KF, iF, cF.generateMipMaps, !1, (() => {
            const IF = cF.gY();
            cF.format = uF.format, cF.type = FF.textureType, cF.invertY = !1, cF._gammaSpace = !uF.linearSpace, FF.byteArray && IF._uploadDataToTextureDirectly(cF, FF.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((FF => {
          KF.e.Error("Failed to load EXR texture: ", FF)
        }))
      }
    }
    async function Gc(FF) {
      const cF = new DataView(FF),
        IF = {
          value: 0
        },
        sF = yF(cF, IF);
      try {
        const FF = await bc(sF, cF, IF, Ac.Float);
        return oc(FF, sF, cF, IF), FF.byteArray ? {
          width: sF.dataWindow.xMax - sF.dataWindow.xMin + 1,
          height: sF.dataWindow.yMax - sF.dataWindow.yMin + 1,
          data: new Float32Array(FF.byteArray)
        } : (KF.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (AF) {
        KF.e.Error("Failed to load EXR data: ", AF)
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
for (const FF in modules) Object.freeze(modules[FF]);