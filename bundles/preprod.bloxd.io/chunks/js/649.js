export const id = 649;
export const ids = [649];
export const modules = {
  55252: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ReadExrDataAsync: () => qj,
      _ExrTextureLoader: () => Cj
    });
    var HF = pF(41093),
      oF = pF(39433),
      vF = pF(42882);
    const WF = 4,
      tF = 4,
      KF = 1,
      zF = 2,
      CF = 8,
      qF = 65536,
      gF = qF >> 3,
      iF = 14,
      lF = 65537,
      sF = 1 << iF,
      ZF = sF - 1,
      yF = 59,
      JF = 63,
      RF = 2 + JF - yF;
    var DF, hF;

    function bF(FF, jF) {
      const pF = new Uint8Array(FF);
      let HF = 0;
      for (; 0 != pF[jF.value + HF];) HF += 1;
      const oF = (new TextDecoder).decode(pF.slice(jF.value, jF.value + HF));
      return jF.value = jF.value + HF + 1, oF
    }

    function OF(FF, jF) {
      const pF = FF.getInt32(jF.value, !0);
      return jF.value += WF, pF
    }

    function YF(FF, jF) {
      const pF = FF.getUint32(jF.value, !0);
      return jF.value += WF, pF
    }

    function XF(FF, jF) {
      const pF = FF.getUint8(jF.value);
      return jF.value += KF, pF
    }

    function QF(FF, jF) {
      const pF = FF.getUint16(jF.value, !0);
      return jF.value += zF, pF
    }

    function mF(FF, jF) {
      const pF = FF[jF.value];
      return jF.value += KF, pF
    }

    function IF(FF, jF) {
      let pF;
      return pF = "getBigInt64" in DataView.prototype ? Number(FF.getBigInt64(jF.value, !0)) : FF.getUint32(jF.value + 4, !0) + Number(FF.getUint32(jF.value, !0) << 32), jF.value += CF, pF
    }

    function MF(FF, jF) {
      const pF = FF.getFloat32(jF.value, !0);
      return jF.value += tF, pF
    }

    function TF(FF, jF) {
      return (0, vF.c)(QF(FF, jF))
    }

    function LF(FF, jF) {
      return (0, vF.k)((0, oF.Clamp)(MF(FF, jF), -vF.g, vF.g))
    }

    function xF(FF, jF, pF, HF) {
      switch (pF) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(FF, jF, pF) {
            const HF = (new TextDecoder).decode(new Uint8Array(FF).slice(jF.value, jF.value + pF));
            return jF.value = jF.value + pF, HF
          }(FF.buffer, jF, HF);
        case "chlist":
          return function(FF, jF, pF) {
            const HF = jF.value,
              oF = [];
            for (; jF.value < HF + pF - 1;) {
              const pF = bF(FF.buffer, jF),
                HF = OF(FF, jF),
                vF = XF(FF, jF);
              jF.value += 3;
              const WF = OF(FF, jF),
                tF = OF(FF, jF);
              oF.push({
                name: pF,
                pixelType: HF,
                pLinear: vF,
                xSampling: WF,
                ySampling: tF
              })
            }
            return jF.value += 1, oF
          }(FF, jF, HF);
        case "chromaticities":
          return function(FF, jF) {
            return {
              redX: MF(FF, jF),
              redY: MF(FF, jF),
              greenX: MF(FF, jF),
              greenY: MF(FF, jF),
              blueX: MF(FF, jF),
              blueY: MF(FF, jF),
              whiteX: MF(FF, jF),
              whiteY: MF(FF, jF)
            }
          }(FF, jF);
        case "compression":
          return function(FF, jF) {
            return XF(FF, jF)
          }(FF, jF);
        case "box2i":
          return function(FF, jF) {
            return {
              xMin: OF(FF, jF),
              yMin: OF(FF, jF),
              xMax: OF(FF, jF),
              yMax: OF(FF, jF)
            }
          }(FF, jF);
        case "lineOrder":
          return function(FF, jF) {
            const pF = XF(FF, jF);
            return hF[pF]
          }(FF, jF);
        case "float":
          return MF(FF, jF);
        case "v2f":
          return function(FF, jF) {
            return [MF(FF, jF), MF(FF, jF)]
          }(FF, jF);
        case "v3f":
          return function(FF, jF) {
            return [MF(FF, jF), MF(FF, jF), MF(FF, jF)]
          }(FF, jF);
        case "int":
          return OF(FF, jF);
        case "rational":
          return function(FF, jF) {
            return [OF(FF, jF), YF(FF, jF)]
          }(FF, jF);
        case "timecode":
          return function(FF, jF) {
            return [YF(FF, jF), YF(FF, jF)]
          }(FF, jF);
        case "preview":
          return jF.value += HF, "skipped";
        default:
          return void(jF.value += HF)
      }
    }

    function fF(FF) {
      for (let jF = 1; jF < FF.length; jF++) {
        const pF = FF[jF - 1] + FF[jF] - 128;
        FF[jF] = pF
      }
    }

    function aF(FF, jF) {
      let pF = 0,
        HF = Math.floor((FF.length + 1) / 2),
        oF = 0;
      const vF = FF.length - 1;
      for (; !(oF > vF) && (jF[oF++] = FF[pF++], !(oF > vF));) jF[oF++] = FF[HF++]
    }! function(FF) {
      FF[FF.NO_COMPRESSION = 0] = "NO_COMPRESSION", FF[FF.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", FF[FF.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", FF[FF.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", FF[FF.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", FF[FF.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(DF || (DF = {})),
    function(FF) {
      FF[FF.INCREASING_Y = 0] = "INCREASING_Y", FF[FF.DECREASING_Y = 1] = "DECREASING_Y"
    }(hF || (hF = {}));
    const VF = 20000630;

    function EF(FF, jF) {
      if (FF.getUint32(0, !0) != VF) throw new Error("Incorrect OpenEXR format");
      const pF = FF.getUint8(4),
        oF = FF.getUint8(5),
        vF = {
          singleTile: !!(2 & oF),
          longName: !!(4 & oF),
          deepFormat: !!(8 & oF),
          multiPart: !!(16 & oF)
        };
      jF.value = 8;
      const WF = {};
      let tF = !0;
      for (; tF;) {
        const pF = bF(FF.buffer, jF);
        if (pF) {
          const oF = bF(FF.buffer, jF),
            vF = xF(FF, jF, oF, YF(FF, jF));
          void 0 === vF ? HF.e.Warn(`Unknown header attribute type ${oF}'.`) : WF[pF] = vF
        } else tF = !1
      }
      if (0 != (-5 & oF)) throw new Error("Unsupported file format");
      return {
        version: pF,
        spec: vF,
        ...WF
      }
    }
    const dF = 32768,
      nF = 65535;

    function BF(FF, jF, pF, HF, oF) {
      for (; pF < FF;) jF = jF << 8 | mF(HF, oF), pF += 8;
      return {
        l: jF >> (pF -= FF) & (1 << FF) - 1,
        c: jF,
        lc: pF
      }
    }

    function AF(FF, jF, pF, HF) {
      return {
        c: FF = FF << 8 | mF(pF, HF),
        lc: jF += 8
      }
    }

    function UF(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      if (FF == jF) {
        if (HF < 8) {
          const FF = AF(pF, HF, oF, vF);
          pF = FF.c, HF = FF.lc
        }
        let FF = pF >> (HF -= 8);
        if (FF = new Uint8Array([FF])[0], tF.value + FF > KF) return null;
        const jF = WF[tF.value - 1];
        for (; FF-- > 0;) WF[tF.value++] = jF
      } else {
        if (!(tF.value < KF)) return null;
        WF[tF.value++] = FF
      }
      return {
        c: pF,
        lc: HF
      }
    }
    const eF = new Array(59);

    function GF(FF, jF, pF, HF, oF, vF) {
      const WF = jF;
      let tF = 0,
        KF = 0;
      for (; HF <= oF; HF++) {
        if (WF.value - jF.value > pF) return;
        let zF = BF(6, tF, KF, FF, WF);
        const CF = zF.l;
        if (tF = zF.c, KF = zF.lc, vF[HF] = CF, CF == JF) {
          if (WF.value - jF.value > pF) throw new Error("Error in HufUnpackEncTable");
          zF = BF(8, tF, KF, FF, WF);
          let CF = zF.l + RF;
          if (tF = zF.c, KF = zF.lc, HF + CF > oF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; CF--;) vF[HF++] = 0;
          HF--
        } else if (CF >= yF) {
          let FF = CF - yF + 2;
          if (HF + FF > oF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; FF--;) vF[HF++] = 0;
          HF--
        }
      }! function(FF) {
        for (let pF = 0; pF <= 58; ++pF) eF[pF] = 0;
        for (let pF = 0; pF < lF; ++pF) eF[FF[pF]] += 1;
        let jF = 0;
        for (let pF = 58; pF > 0; --pF) {
          const FF = jF + eF[pF] >> 1;
          eF[pF] = jF, jF = FF
        }
        for (let pF = 0; pF < lF; ++pF) {
          const jF = FF[pF];
          jF > 0 && (FF[pF] = jF | eF[jF]++ << 6)
        }
      }(vF)
    }

    function SF(FF) {
      return 63 & FF
    }

    function wF(FF) {
      return FF >> 6
    }

    function cF(FF, jF, pF, HF, oF, vF) {
      const WF = pF.value,
        tF = YF(jF, pF),
        KF = YF(jF, pF);
      pF.value += 4;
      const zF = YF(jF, pF);
      if (pF.value += 4, tF < 0 || tF >= lF || KF < 0 || KF >= lF) throw new Error("Wrong HUF_ENCSIZE");
      const CF = new Array(lF),
        qF = new Array(sF);
      ! function(FF) {
        for (let jF = 0; jF < sF; jF++) FF[jF] = {}, FF[jF].len = 0, FF[jF].lit = 0, FF[jF].p = null
      }(qF);
      if (GF(FF, pF, HF - (pF.value - WF), tF, KF, CF), zF > 8 * (HF - (pF.value - WF))) throw new Error("Wrong hufUncompress");
      ! function(FF, jF, pF, HF) {
        for (; jF <= pF; jF++) {
          const pF = wF(FF[jF]),
            oF = SF(FF[jF]);
          if (pF >> oF) throw new Error("Invalid table entry");
          if (oF > iF) {
            const FF = HF[pF >> oF - iF];
            if (FF.len) throw new Error("Invalid table entry");
            if (FF.lit++, FF.p) {
              const jF = FF.p;
              FF.p = new Array(FF.lit);
              for (let pF = 0; pF < FF.lit - 1; ++pF) FF.p[pF] = jF[pF]
            } else FF.p = new Array(1);
            FF.p[FF.lit - 1] = jF
          } else if (oF) {
            let FF = 0;
            for (let vF = 1 << iF - oF; vF > 0; vF--) {
              const vF = HF[(pF << iF - oF) + FF];
              if (vF.len || vF.p) throw new Error("Invalid table entry");
              vF.len = oF, vF.lit = jF, FF++
            }
          }
        }
      }(CF, tF, KF, qF),
      function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        let zF = 0,
          CF = 0;
        const qF = WF,
          gF = Math.trunc(HF.value + (oF + 7) / 8);
        for (; HF.value < gF;) {
          let oF = AF(zF, CF, pF, HF);
          for (zF = oF.c, CF = oF.lc; CF >= iF;) {
            const WF = jF[zF >> CF - iF & ZF];
            if (WF.len) {
              CF -= WF.len;
              const FF = UF(WF.lit, vF, zF, CF, pF, HF, tF, KF, qF);
              FF && (zF = FF.c, CF = FF.lc)
            } else {
              if (!WF.p) throw new Error("hufDecode issues");
              let jF;
              for (jF = 0; jF < WF.lit; jF++) {
                const iF = SF(FF[WF.p[jF]]);
                for (; CF < iF && HF.value < gF;) oF = AF(zF, CF, pF, HF), zF = oF.c, CF = oF.lc;
                if (CF >= iF && wF(FF[WF.p[jF]]) == (zF >> CF - iF & (1 << iF) - 1)) {
                  CF -= iF;
                  const FF = UF(WF.p[jF], vF, zF, CF, pF, HF, tF, KF, qF);
                  FF && (zF = FF.c, CF = FF.lc);
                  break
                }
              }
              if (jF == WF.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const lF = 8 - oF & 7;
        for (zF >>= lF, CF -= lF; CF > 0;) {
          const FF = jF[zF << iF - CF & ZF];
          if (!FF.len) throw new Error("HufDecode issues");
          {
            CF -= FF.len;
            const jF = UF(FF.lit, vF, zF, CF, pF, HF, tF, KF, qF);
            jF && (zF = jF.c, CF = jF.lc)
          }
        }
      }(CF, qF, FF, pF, zF, KF, vF, oF, {
        value: 0
      })
    }

    function uF(FF) {
      return 65535 & FF
    }

    function rF(FF) {
      const jF = uF(FF);
      return jF > 32767 ? jF - 65536 : jF
    }

    function kF(FF, jF) {
      const pF = rF(FF),
        HF = rF(jF),
        oF = pF + (1 & HF) + (HF >> 1);
      return {
        a: oF,
        b: oF - HF
      }
    }

    function PF(FF, jF) {
      const pF = uF(FF),
        HF = uF(jF),
        oF = pF - (HF >> 1) & nF;
      return {
        a: HF + oF - dF & nF,
        b: oF
      }
    }

    function NF(FF, jF, pF, HF, oF, vF, WF) {
      const tF = WF < 16384,
        KF = pF > oF ? oF : pF;
      let zF, CF, qF = 1;
      for (; qF <= KF;) qF <<= 1;
      for (qF >>= 1, zF = qF, qF >>= 1; qF >= 1;) {
        CF = 0;
        const WF = CF + vF * (oF - zF),
          KF = vF * qF,
          gF = vF * zF,
          iF = HF * qF,
          lF = HF * zF;
        let sF, ZF, yF, JF;
        for (; CF <= WF; CF += gF) {
          let oF = CF;
          const vF = CF + HF * (pF - zF);
          for (; oF <= vF; oF += lF) {
            const pF = oF + iF,
              HF = oF + KF,
              vF = HF + iF;
            if (tF) {
              let WF = kF(FF[oF + jF], FF[HF + jF]);
              sF = WF.a, yF = WF.b, WF = kF(FF[pF + jF], FF[vF + jF]), ZF = WF.a, JF = WF.b, WF = kF(sF, ZF), FF[oF + jF] = WF.a, FF[pF + jF] = WF.b, WF = kF(yF, JF), FF[HF + jF] = WF.a, FF[vF + jF] = WF.b
            } else {
              let WF = PF(FF[oF + jF], FF[HF + jF]);
              sF = WF.a, yF = WF.b, WF = PF(FF[pF + jF], FF[vF + jF]), ZF = WF.a, JF = WF.b, WF = PF(sF, ZF), FF[oF + jF] = WF.a, FF[pF + jF] = WF.b, WF = PF(yF, JF), FF[HF + jF] = WF.a, FF[vF + jF] = WF.b
            }
          }
          if (pF & qF) {
            const pF = oF + KF;
            let HF;
            HF = tF ? kF(FF[oF + jF], FF[pF + jF]) : PF(FF[oF + jF], FF[pF + jF]), sF = HF.a, FF[pF + jF] = HF.b, FF[oF + jF] = sF
          }
        }
        if (oF & qF) {
          let oF = CF;
          const vF = CF + HF * (pF - zF);
          for (; oF <= vF; oF += lF) {
            const pF = oF + iF;
            let HF;
            HF = tF ? kF(FF[oF + jF], FF[pF + jF]) : PF(FF[oF + jF], FF[pF + jF]), sF = HF.a, FF[pF + jF] = HF.b, FF[oF + jF] = sF
          }
        }
        zF = qF, qF >>= 1
      }
      return CF
    }

    function Fj(FF) {
      return new DataView(FF.array.buffer, FF.offset.value, FF.size)
    }

    function jj(FF) {
      const jF = FF.viewer.buffer.slice(FF.offset.value, FF.offset.value + FF.size),
        pF = new Uint8Array(function(FF) {
          let jF = FF.byteLength;
          const pF = [];
          let HF = 0;
          const oF = new DataView(FF);
          for (; jF > 0;) {
            const FF = oF.getInt8(HF++);
            if (FF < 0) {
              const vF = -FF;
              jF -= vF + 1;
              for (let FF = 0; FF < vF; FF++) pF.push(oF.getUint8(HF++))
            } else {
              const vF = FF;
              jF -= 2;
              const WF = oF.getUint8(HF++);
              for (let FF = 0; FF < vF + 1; FF++) pF.push(WF)
            }
          }
          return pF
        }(jF)),
        HF = new Uint8Array(pF.length);
      return fF(pF), aF(pF, HF), new DataView(HF.buffer)
    }

    function pj(FF) {
      const jF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        pF = fflate.unzlibSync(jF),
        HF = new Uint8Array(pF.length);
      return fF(pF), aF(pF, HF), new DataView(HF.buffer)
    }

    function Hj(FF) {
      const jF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        pF = fflate.unzlibSync(jF),
        HF = FF.lines * FF.channels * FF.width,
        oF = 1 == FF.type ? new Uint16Array(HF) : new Uint32Array(HF);
      let vF = 0,
        WF = 0;
      const tF = new Array(4);
      for (let KF = 0; KF < FF.lines; KF++)
        for (let jF = 0; jF < FF.channels; jF++) {
          let jF = 0;
          switch (FF.type) {
            case 1:
              tF[0] = vF, tF[1] = tF[0] + FF.width, vF = tF[1] + FF.width;
              for (let HF = 0; HF < FF.width; ++HF) {
                jF += pF[tF[0]++] << 8 | pF[tF[1]++], oF[WF] = jF, WF++
              }
              break;
            case 2:
              tF[0] = vF, tF[1] = tF[0] + FF.width, tF[2] = tF[1] + FF.width, vF = tF[2] + FF.width;
              for (let HF = 0; HF < FF.width; ++HF) {
                jF += pF[tF[0]++] << 24 | pF[tF[1]++] << 16 | pF[tF[2]++] << 8, oF[WF] = jF, WF++
              }
          }
        }
      return new DataView(oF.buffer)
    }

    function oj(FF) {
      const jF = FF.viewer,
        pF = {
          value: FF.offset.value
        },
        HF = new Uint16Array(FF.width * FF.scanlineBlockSize * (FF.channels * FF.type)),
        oF = new Uint8Array(gF);
      let vF = 0;
      const WF = new Array(FF.channels);
      for (let zF = 0; zF < FF.channels; zF++) WF[zF] = {}, WF[zF].start = vF, WF[zF].end = WF[zF].start, WF[zF].nx = FF.width, WF[zF].ny = FF.lines, WF[zF].size = FF.type, vF += WF[zF].nx * WF[zF].ny * WF[zF].size;
      const tF = QF(jF, pF),
        KF = QF(jF, pF);
      if (KF >= gF) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (tF <= KF)
        for (let zF = 0; zF < KF - tF + 1; zF++) oF[zF + tF] = XF(jF, pF);
      const CF = new Uint16Array(qF),
        iF = function(FF, jF) {
          let pF = 0;
          for (let oF = 0; oF < qF; ++oF)(0 == oF || FF[oF >> 3] & 1 << (7 & oF)) && (jF[pF++] = oF);
          const HF = pF - 1;
          for (; pF < qF;) jF[pF++] = 0;
          return HF
        }(oF, CF),
        lF = YF(jF, pF);
      cF(FF.array, jF, pF, lF, HF, vF);
      for (let zF = 0; zF < FF.channels; ++zF) {
        const FF = WF[zF];
        for (let jF = 0; jF < WF[zF].size; ++jF) NF(HF, FF.start + jF, FF.nx, FF.size, FF.ny, FF.nx * FF.size, iF)
      }! function(FF, jF, pF) {
        for (let HF = 0; HF < pF; ++HF) jF[HF] = FF[jF[HF]]
      }(CF, HF, vF);
      let sF = 0;
      const ZF = new Uint8Array(HF.buffer.byteLength);
      for (let qF = 0; qF < FF.lines; qF++)
        for (let jF = 0; jF < FF.channels; jF++) {
          const FF = WF[jF],
            pF = FF.nx * FF.size,
            oF = new Uint8Array(HF.buffer, FF.end * zF, pF * zF);
          ZF.set(oF, sF), sF += pF * zF, FF.end += pF
        }
      return new DataView(ZF.buffer)
    }
    var vj, Wj = pF(42910);
    ! function(FF) {
      FF[FF.Float = 0] = "Float", FF[FF.HalfFloat = 1] = "HalfFloat"
    }(vj || (vj = {}));
    class tj {}
    async function Kj(FF, jF, pF, HF) {
      const oF = {
        size: 0,
        viewer: jF,
        array: new Uint8Array(jF.buffer),
        offset: pF,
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
        case DF.NO_COMPRESSION:
          oF.lines = 1, oF.uncompress = Fj;
          break;
        case DF.RLE_COMPRESSION:
          oF.lines = 1, oF.uncompress = jj;
          break;
        case DF.ZIPS_COMPRESSION:
          oF.lines = 1, oF.uncompress = pj, await Wj.l.LoadScriptAsync(tj.FFLATEUrl);
          break;
        case DF.ZIP_COMPRESSION:
          oF.lines = 16, oF.uncompress = pj, await Wj.l.LoadScriptAsync(tj.FFLATEUrl);
          break;
        case DF.PIZ_COMPRESSION:
          oF.lines = 32, oF.uncompress = oj;
          break;
        case DF.PXR24_COMPRESSION:
          oF.lines = 16, oF.uncompress = Hj, await Wj.l.LoadScriptAsync(tj.FFLATEUrl);
          break;
        default:
          throw new Error(DF[FF.compression] + " is unsupported")
      }
      oF.scanlineBlockSize = oF.lines;
      const vF = {};
      for (const tF of FF.channels) switch (tF.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          vF[tF.name] = !0, oF.type = tF.pixelType
      }
      let WF = !1;
      if (vF.R && vF.G && vF.B && vF.A) oF.outputChannels = 4, oF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vF.R && vF.G && vF.B) WF = !0, oF.outputChannels = 4, oF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (vF.R && vF.G) oF.outputChannels = 2, oF.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (vF.R) oF.outputChannels = 1, oF.decodeChannels = {
        R: 0
      };
      else {
        if (!vF.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        oF.outputChannels = 1, oF.decodeChannels = {
          Y: 0
        }
      }
      if (1 === oF.type) switch (HF) {
        case vj.Float:
          oF.getter = TF, oF.inputSize = zF;
          break;
        case vj.HalfFloat:
          oF.getter = QF, oF.inputSize = zF
      } else {
        if (2 !== oF.type) throw new Error("Unsupported pixelType " + oF.type + " for " + FF.compression);
        switch (HF) {
          case vj.Float:
            oF.getter = MF, oF.inputSize = tF;
            break;
          case vj.HalfFloat:
            oF.getter = LF, oF.inputSize = tF
        }
      }
      oF.blockCount = oF.height / oF.scanlineBlockSize;
      for (let tF = 0; tF < oF.blockCount; tF++) IF(jF, pF);
      const KF = oF.width * oF.height * oF.outputChannels;
      switch (HF) {
        case vj.Float:
          oF.byteArray = new Float32Array(KF), oF.textureType = 1, WF && oF.byteArray.fill(1, 0, KF);
          break;
        case vj.HalfFloat:
          oF.byteArray = new Uint16Array(KF), oF.textureType = 2, WF && oF.byteArray.fill(15360, 0, KF);
          break;
        default:
          throw new Error("Unsupported type: " + HF)
      }
      let CF = 0;
      for (const tF of FF.channels) void 0 !== oF.decodeChannels[tF.name] && (oF.channelLineOffsets[tF.name] = CF * oF.width), CF += 2 * tF.pixelType;
      return oF.bytesPerLine = oF.width * CF, oF.outLineWidth = oF.width * oF.outputChannels, "INCREASING_Y" === FF.lineOrder ? oF.scanOrder = FF => FF : oF.scanOrder = FF => oF.height - 1 - FF, 4 == oF.outputChannels ? (oF.format = 5, oF.linearSpace = !0) : (oF.format = 6, oF.linearSpace = !1), oF
    }

    function zj(FF, jF, pF, HF) {
      const oF = {
        value: 0
      };
      for (let vF = 0; vF < FF.height / FF.scanlineBlockSize; vF++) {
        const WF = OF(pF, HF) - jF.dataWindow.yMin;
        FF.size = YF(pF, HF), FF.lines = WF + FF.scanlineBlockSize > FF.height ? FF.height - WF : FF.scanlineBlockSize;
        const tF = FF.size < FF.lines * FF.bytesPerLine && FF.uncompress ? FF.uncompress(FF) : Fj(FF);
        HF.value += FF.size;
        for (let pF = 0; pF < FF.scanlineBlockSize; pF++) {
          const HF = vF * FF.scanlineBlockSize,
            WF = pF + FF.scanOrder(HF);
          if (WF >= FF.height) continue;
          const KF = pF * FF.bytesPerLine,
            zF = (FF.height - 1 - WF) * FF.outLineWidth;
          for (let pF = 0; pF < FF.channels; pF++) {
            const HF = jF.channels[pF].name,
              vF = FF.channelLineOffsets[HF],
              WF = FF.decodeChannels[HF];
            if (void 0 !== WF) {
              oF.value = KF + vF;
              for (let jF = 0; jF < FF.width; jF++) {
                const pF = zF + jF * FF.outputChannels + WF;
                FF.byteArray && (FF.byteArray[pF] = FF.getter(tF, oF))
              }
            }
          }
        }
      }
    }
    tj.DefaultOutputType = vj.HalfFloat, tj.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Cj {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, jF, pF, HF, oF) {
        throw ".exr not supported in Cube."
      }
      loadData(FF, jF, pF) {
        const oF = new DataView(FF.buffer),
          vF = {
            value: 0
          },
          WF = EF(oF, vF);
        Kj(WF, oF, vF, tj.DefaultOutputType).then((FF => {
          zj(FF, WF, oF, vF);
          const HF = WF.dataWindow.xMax - WF.dataWindow.xMin + 1,
            tF = WF.dataWindow.yMax - WF.dataWindow.yMin + 1;
          pF(HF, tF, jF.generateMipMaps, !1, (() => {
            const pF = jF.Gl();
            jF.format = WF.format, jF.type = FF.textureType, jF.invertY = !1, jF._gammaSpace = !WF.linearSpace, FF.byteArray && pF._uploadDataToTextureDirectly(jF, FF.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((FF => {
          HF.e.Error("Failed to load EXR texture: ", FF)
        }))
      }
    }
    async function qj(FF) {
      const jF = new DataView(FF),
        pF = {
          value: 0
        },
        oF = EF(jF, pF);
      try {
        const FF = await Kj(oF, jF, pF, vj.Float);
        return zj(FF, oF, jF, pF), FF.byteArray ? {
          width: oF.dataWindow.xMax - oF.dataWindow.xMin + 1,
          height: oF.dataWindow.yMax - oF.dataWindow.yMin + 1,
          data: new Float32Array(FF.byteArray)
        } : (HF.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (vF) {
        HF.e.Error("Failed to load EXR data: ", vF)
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