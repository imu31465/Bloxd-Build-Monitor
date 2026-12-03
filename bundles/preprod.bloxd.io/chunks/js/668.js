export const id = 668;
export const ids = [668];
export const modules = {
  56749: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ReadExrDataAsync: () => AR,
      _ExrTextureLoader: () => lR
    });
    var WI = sI(41907),
      QI = sI(40271),
      TI = sI(43694);
    const eI = 4,
      gI = 4,
      MI = 1,
      OI = 2,
      lI = 8,
      AI = 65536,
      cI = AI >> 3,
      zI = 14,
      JI = 65537,
      qI = 1 << zI,
      XI = qI - 1,
      wI = 59,
      EI = 63,
      kI = 2 + EI - wI;
    var bI, xI;

    function SI(II, RI) {
      const sI = new Uint8Array(II);
      let WI = 0;
      for (; 0 != sI[RI.value + WI];) WI += 1;
      const QI = (new TextDecoder).decode(sI.slice(RI.value, RI.value + WI));
      return RI.value = RI.value + WI + 1, QI
    }

    function HI(II, RI) {
      const sI = II.getInt32(RI.value, !0);
      return RI.value += eI, sI
    }

    function pI(II, RI) {
      const sI = II.getUint32(RI.value, !0);
      return RI.value += eI, sI
    }

    function vI(II, RI) {
      const sI = II.getUint8(RI.value);
      return RI.value += MI, sI
    }

    function KI(II, RI) {
      const sI = II.getUint16(RI.value, !0);
      return RI.value += OI, sI
    }

    function rI(II, RI) {
      const sI = II[RI.value];
      return RI.value += MI, sI
    }

    function dI(II, RI) {
      let sI;
      return sI = "getBigInt64" in DataView.prototype ? Number(II.getBigInt64(RI.value, !0)) : II.getUint32(RI.value + 4, !0) + Number(II.getUint32(RI.value, !0) << 32), RI.value += lI, sI
    }

    function jI(II, RI) {
      const sI = II.getFloat32(RI.value, !0);
      return RI.value += gI, sI
    }

    function nI(II, RI) {
      return (0, TI.d)(KI(II, RI))
    }

    function ZI(II, RI) {
      return (0, TI.l)((0, QI.Clamp)(jI(II, RI), -TI.h, TI.h))
    }

    function LI(II, RI, sI, WI) {
      switch (sI) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(II, RI, sI) {
            const WI = (new TextDecoder).decode(new Uint8Array(II).slice(RI.value, RI.value + sI));
            return RI.value = RI.value + sI, WI
          }(II.buffer, RI, WI);
        case "chlist":
          return function(II, RI, sI) {
            const WI = RI.value,
              QI = [];
            for (; RI.value < WI + sI - 1;) {
              const sI = SI(II.buffer, RI),
                WI = HI(II, RI),
                TI = vI(II, RI);
              RI.value += 3;
              const eI = HI(II, RI),
                gI = HI(II, RI);
              QI.push({
                name: sI,
                pixelType: WI,
                pLinear: TI,
                xSampling: eI,
                ySampling: gI
              })
            }
            return RI.value += 1, QI
          }(II, RI, WI);
        case "chromaticities":
          return function(II, RI) {
            return {
              redX: jI(II, RI),
              redY: jI(II, RI),
              greenX: jI(II, RI),
              greenY: jI(II, RI),
              blueX: jI(II, RI),
              blueY: jI(II, RI),
              whiteX: jI(II, RI),
              whiteY: jI(II, RI)
            }
          }(II, RI);
        case "compression":
          return function(II, RI) {
            return vI(II, RI)
          }(II, RI);
        case "box2i":
          return function(II, RI) {
            return {
              xMin: HI(II, RI),
              yMin: HI(II, RI),
              xMax: HI(II, RI),
              yMax: HI(II, RI)
            }
          }(II, RI);
        case "lineOrder":
          return function(II, RI) {
            const sI = vI(II, RI);
            return xI[sI]
          }(II, RI);
        case "float":
          return jI(II, RI);
        case "v2f":
          return function(II, RI) {
            return [jI(II, RI), jI(II, RI)]
          }(II, RI);
        case "v3f":
          return function(II, RI) {
            return [jI(II, RI), jI(II, RI), jI(II, RI)]
          }(II, RI);
        case "int":
          return HI(II, RI);
        case "rational":
          return function(II, RI) {
            return [HI(II, RI), pI(II, RI)]
          }(II, RI);
        case "timecode":
          return function(II, RI) {
            return [pI(II, RI), pI(II, RI)]
          }(II, RI);
        case "preview":
          return RI.value += WI, "skipped";
        default:
          return void(RI.value += WI)
      }
    }

    function CI(II) {
      for (let RI = 1; RI < II.length; RI++) {
        const sI = II[RI - 1] + II[RI] - 128;
        II[RI] = sI
      }
    }

    function FI(II, RI) {
      let sI = 0,
        WI = Math.floor((II.length + 1) / 2),
        QI = 0;
      const TI = II.length - 1;
      for (; !(QI > TI) && (RI[QI++] = II[sI++], !(QI > TI));) RI[QI++] = II[WI++]
    }! function(II) {
      II[II.NO_COMPRESSION = 0] = "NO_COMPRESSION", II[II.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", II[II.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", II[II.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", II[II.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", II[II.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(bI || (bI = {})),
    function(II) {
      II[II.INCREASING_Y = 0] = "INCREASING_Y", II[II.DECREASING_Y = 1] = "DECREASING_Y"
    }(xI || (xI = {}));
    const iI = 20000630;

    function mI(II, RI) {
      if (II.getUint32(0, !0) != iI) throw new Error("Incorrect OpenEXR format");
      const sI = II.getUint8(4),
        QI = II.getUint8(5),
        TI = {
          singleTile: !!(2 & QI),
          longName: !!(4 & QI),
          deepFormat: !!(8 & QI),
          multiPart: !!(16 & QI)
        };
      RI.value = 8;
      const eI = {};
      let gI = !0;
      for (; gI;) {
        const sI = SI(II.buffer, RI);
        if (sI) {
          const QI = SI(II.buffer, RI),
            TI = LI(II, RI, QI, pI(II, RI));
          void 0 === TI ? WI.c.Warn(`Unknown header attribute type ${QI}'.`) : eI[sI] = TI
        } else gI = !1
      }
      if (0 != (-5 & QI)) throw new Error("Unsupported file format");
      return {
        version: sI,
        spec: TI,
        ...eI
      }
    }
    const VI = 32768,
      DI = 65535;

    function BI(II, RI, sI, WI, QI) {
      for (; sI < II;) RI = RI << 8 | rI(WI, QI), sI += 8;
      return {
        l: RI >> (sI -= II) & (1 << II) - 1,
        c: RI,
        lc: sI
      }
    }

    function tI(II, RI, sI, WI) {
      return {
        c: II = II << 8 | rI(sI, WI),
        lc: RI += 8
      }
    }

    function fI(II, RI, sI, WI, QI, TI, eI, gI, MI) {
      if (II == RI) {
        if (WI < 8) {
          const II = tI(sI, WI, QI, TI);
          sI = II.c, WI = II.lc
        }
        let II = sI >> (WI -= 8);
        if (II = new Uint8Array([II])[0], gI.value + II > MI) return null;
        const RI = eI[gI.value - 1];
        for (; II-- > 0;) eI[gI.value++] = RI
      } else {
        if (!(gI.value < MI)) return null;
        eI[gI.value++] = II
      }
      return {
        c: sI,
        lc: WI
      }
    }
    const YI = new Array(59);

    function UI(II, RI, sI, WI, QI, TI) {
      const eI = RI;
      let gI = 0,
        MI = 0;
      for (; WI <= QI; WI++) {
        if (eI.value - RI.value > sI) return;
        let OI = BI(6, gI, MI, II, eI);
        const lI = OI.l;
        if (gI = OI.c, MI = OI.lc, TI[WI] = lI, lI == EI) {
          if (eI.value - RI.value > sI) throw new Error("Error in HufUnpackEncTable");
          OI = BI(8, gI, MI, II, eI);
          let lI = OI.l + kI;
          if (gI = OI.c, MI = OI.lc, WI + lI > QI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; lI--;) TI[WI++] = 0;
          WI--
        } else if (lI >= wI) {
          let II = lI - wI + 2;
          if (WI + II > QI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; II--;) TI[WI++] = 0;
          WI--
        }
      }! function(II) {
        for (let sI = 0; sI <= 58; ++sI) YI[sI] = 0;
        for (let sI = 0; sI < JI; ++sI) YI[II[sI]] += 1;
        let RI = 0;
        for (let sI = 58; sI > 0; --sI) {
          const II = RI + YI[sI] >> 1;
          YI[sI] = RI, RI = II
        }
        for (let sI = 0; sI < JI; ++sI) {
          const RI = II[sI];
          RI > 0 && (II[sI] = RI | YI[RI]++ << 6)
        }
      }(TI)
    }

    function GI(II) {
      return 63 & II
    }

    function uI(II) {
      return II >> 6
    }

    function NI(II, RI, sI, WI, QI, TI) {
      const eI = sI.value,
        gI = pI(RI, sI),
        MI = pI(RI, sI);
      sI.value += 4;
      const OI = pI(RI, sI);
      if (sI.value += 4, gI < 0 || gI >= JI || MI < 0 || MI >= JI) throw new Error("Wrong HUF_ENCSIZE");
      const lI = new Array(JI),
        AI = new Array(qI);
      ! function(II) {
        for (let RI = 0; RI < qI; RI++) II[RI] = {}, II[RI].len = 0, II[RI].lit = 0, II[RI].p = null
      }(AI);
      if (UI(II, sI, WI - (sI.value - eI), gI, MI, lI), OI > 8 * (WI - (sI.value - eI))) throw new Error("Wrong hufUncompress");
      ! function(II, RI, sI, WI) {
        for (; RI <= sI; RI++) {
          const sI = uI(II[RI]),
            QI = GI(II[RI]);
          if (sI >> QI) throw new Error("Invalid table entry");
          if (QI > zI) {
            const II = WI[sI >> QI - zI];
            if (II.len) throw new Error("Invalid table entry");
            if (II.lit++, II.p) {
              const RI = II.p;
              II.p = new Array(II.lit);
              for (let sI = 0; sI < II.lit - 1; ++sI) II.p[sI] = RI[sI]
            } else II.p = new Array(1);
            II.p[II.lit - 1] = RI
          } else if (QI) {
            let II = 0;
            for (let TI = 1 << zI - QI; TI > 0; TI--) {
              const TI = WI[(sI << zI - QI) + II];
              if (TI.len || TI.p) throw new Error("Invalid table entry");
              TI.len = QI, TI.lit = RI, II++
            }
          }
        }
      }(lI, gI, MI, AI),
      function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        let OI = 0,
          lI = 0;
        const AI = eI,
          cI = Math.trunc(WI.value + (QI + 7) / 8);
        for (; WI.value < cI;) {
          let QI = tI(OI, lI, sI, WI);
          for (OI = QI.c, lI = QI.lc; lI >= zI;) {
            const eI = RI[OI >> lI - zI & XI];
            if (eI.len) {
              lI -= eI.len;
              const II = fI(eI.lit, TI, OI, lI, sI, WI, gI, MI, AI);
              II && (OI = II.c, lI = II.lc)
            } else {
              if (!eI.p) throw new Error("hufDecode issues");
              let RI;
              for (RI = 0; RI < eI.lit; RI++) {
                const zI = GI(II[eI.p[RI]]);
                for (; lI < zI && WI.value < cI;) QI = tI(OI, lI, sI, WI), OI = QI.c, lI = QI.lc;
                if (lI >= zI && uI(II[eI.p[RI]]) == (OI >> lI - zI & (1 << zI) - 1)) {
                  lI -= zI;
                  const II = fI(eI.p[RI], TI, OI, lI, sI, WI, gI, MI, AI);
                  II && (OI = II.c, lI = II.lc);
                  break
                }
              }
              if (RI == eI.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const JI = 8 - QI & 7;
        for (OI >>= JI, lI -= JI; lI > 0;) {
          const II = RI[OI << zI - lI & XI];
          if (!II.len) throw new Error("HufDecode issues");
          {
            lI -= II.len;
            const RI = fI(II.lit, TI, OI, lI, sI, WI, gI, MI, AI);
            RI && (OI = RI.c, lI = RI.lc)
          }
        }
      }(lI, AI, II, sI, OI, MI, TI, QI, {
        value: 0
      })
    }

    function aI(II) {
      return 65535 & II
    }

    function oI(II) {
      const RI = aI(II);
      return RI > 32767 ? RI - 65536 : RI
    }

    function PI(II, RI) {
      const sI = oI(II),
        WI = oI(RI),
        QI = sI + (1 & WI) + (WI >> 1);
      return {
        a: QI,
        b: QI - WI
      }
    }

    function yI(II, RI) {
      const sI = aI(II),
        WI = aI(RI),
        QI = sI - (WI >> 1) & DI;
      return {
        a: WI + QI - VI & DI,
        b: QI
      }
    }

    function hI(II, RI, sI, WI, QI, TI, eI) {
      const gI = eI < 16384,
        MI = sI > QI ? QI : sI;
      let OI, lI, AI = 1;
      for (; AI <= MI;) AI <<= 1;
      for (AI >>= 1, OI = AI, AI >>= 1; AI >= 1;) {
        lI = 0;
        const eI = lI + TI * (QI - OI),
          MI = TI * AI,
          cI = TI * OI,
          zI = WI * AI,
          JI = WI * OI;
        let qI, XI, wI, EI;
        for (; lI <= eI; lI += cI) {
          let QI = lI;
          const TI = lI + WI * (sI - OI);
          for (; QI <= TI; QI += JI) {
            const sI = QI + zI,
              WI = QI + MI,
              TI = WI + zI;
            if (gI) {
              let eI = PI(II[QI + RI], II[WI + RI]);
              qI = eI.a, wI = eI.b, eI = PI(II[sI + RI], II[TI + RI]), XI = eI.a, EI = eI.b, eI = PI(qI, XI), II[QI + RI] = eI.a, II[sI + RI] = eI.b, eI = PI(wI, EI), II[WI + RI] = eI.a, II[TI + RI] = eI.b
            } else {
              let eI = yI(II[QI + RI], II[WI + RI]);
              qI = eI.a, wI = eI.b, eI = yI(II[sI + RI], II[TI + RI]), XI = eI.a, EI = eI.b, eI = yI(qI, XI), II[QI + RI] = eI.a, II[sI + RI] = eI.b, eI = yI(wI, EI), II[WI + RI] = eI.a, II[TI + RI] = eI.b
            }
          }
          if (sI & AI) {
            const sI = QI + MI;
            let WI;
            WI = gI ? PI(II[QI + RI], II[sI + RI]) : yI(II[QI + RI], II[sI + RI]), qI = WI.a, II[sI + RI] = WI.b, II[QI + RI] = qI
          }
        }
        if (QI & AI) {
          let QI = lI;
          const TI = lI + WI * (sI - OI);
          for (; QI <= TI; QI += JI) {
            const sI = QI + zI;
            let WI;
            WI = gI ? PI(II[QI + RI], II[sI + RI]) : yI(II[QI + RI], II[sI + RI]), qI = WI.a, II[sI + RI] = WI.b, II[QI + RI] = qI
          }
        }
        OI = AI, AI >>= 1
      }
      return lI
    }

    function IR(II) {
      return new DataView(II.array.buffer, II.offset.value, II.size)
    }

    function RR(II) {
      const RI = II.viewer.buffer.slice(II.offset.value, II.offset.value + II.size),
        sI = new Uint8Array(function(II) {
          let RI = II.byteLength;
          const sI = [];
          let WI = 0;
          const QI = new DataView(II);
          for (; RI > 0;) {
            const II = QI.getInt8(WI++);
            if (II < 0) {
              const TI = -II;
              RI -= TI + 1;
              for (let II = 0; II < TI; II++) sI.push(QI.getUint8(WI++))
            } else {
              const TI = II;
              RI -= 2;
              const eI = QI.getUint8(WI++);
              for (let II = 0; II < TI + 1; II++) sI.push(eI)
            }
          }
          return sI
        }(RI)),
        WI = new Uint8Array(sI.length);
      return CI(sI), FI(sI, WI), new DataView(WI.buffer)
    }

    function sR(II) {
      const RI = II.array.slice(II.offset.value, II.offset.value + II.size),
        sI = fflate.unzlibSync(RI),
        WI = new Uint8Array(sI.length);
      return CI(sI), FI(sI, WI), new DataView(WI.buffer)
    }

    function WR(II) {
      const RI = II.array.slice(II.offset.value, II.offset.value + II.size),
        sI = fflate.unzlibSync(RI),
        WI = II.lines * II.channels * II.width,
        QI = 1 == II.type ? new Uint16Array(WI) : new Uint32Array(WI);
      let TI = 0,
        eI = 0;
      const gI = new Array(4);
      for (let MI = 0; MI < II.lines; MI++)
        for (let RI = 0; RI < II.channels; RI++) {
          let RI = 0;
          switch (II.type) {
            case 1:
              gI[0] = TI, gI[1] = gI[0] + II.width, TI = gI[1] + II.width;
              for (let WI = 0; WI < II.width; ++WI) {
                RI += sI[gI[0]++] << 8 | sI[gI[1]++], QI[eI] = RI, eI++
              }
              break;
            case 2:
              gI[0] = TI, gI[1] = gI[0] + II.width, gI[2] = gI[1] + II.width, TI = gI[2] + II.width;
              for (let WI = 0; WI < II.width; ++WI) {
                RI += sI[gI[0]++] << 24 | sI[gI[1]++] << 16 | sI[gI[2]++] << 8, QI[eI] = RI, eI++
              }
          }
        }
      return new DataView(QI.buffer)
    }

    function QR(II) {
      const RI = II.viewer,
        sI = {
          value: II.offset.value
        },
        WI = new Uint16Array(II.width * II.scanlineBlockSize * (II.channels * II.type)),
        QI = new Uint8Array(cI);
      let TI = 0;
      const eI = new Array(II.channels);
      for (let OI = 0; OI < II.channels; OI++) eI[OI] = {}, eI[OI].start = TI, eI[OI].end = eI[OI].start, eI[OI].nx = II.width, eI[OI].ny = II.lines, eI[OI].size = II.type, TI += eI[OI].nx * eI[OI].ny * eI[OI].size;
      const gI = KI(RI, sI),
        MI = KI(RI, sI);
      if (MI >= cI) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (gI <= MI)
        for (let OI = 0; OI < MI - gI + 1; OI++) QI[OI + gI] = vI(RI, sI);
      const lI = new Uint16Array(AI),
        zI = function(II, RI) {
          let sI = 0;
          for (let QI = 0; QI < AI; ++QI)(0 == QI || II[QI >> 3] & 1 << (7 & QI)) && (RI[sI++] = QI);
          const WI = sI - 1;
          for (; sI < AI;) RI[sI++] = 0;
          return WI
        }(QI, lI),
        JI = pI(RI, sI);
      NI(II.array, RI, sI, JI, WI, TI);
      for (let OI = 0; OI < II.channels; ++OI) {
        const II = eI[OI];
        for (let RI = 0; RI < eI[OI].size; ++RI) hI(WI, II.start + RI, II.nx, II.size, II.ny, II.nx * II.size, zI)
      }! function(II, RI, sI) {
        for (let WI = 0; WI < sI; ++WI) RI[WI] = II[RI[WI]]
      }(lI, WI, TI);
      let qI = 0;
      const XI = new Uint8Array(WI.buffer.byteLength);
      for (let AI = 0; AI < II.lines; AI++)
        for (let RI = 0; RI < II.channels; RI++) {
          const II = eI[RI],
            sI = II.nx * II.size,
            QI = new Uint8Array(WI.buffer, II.end * OI, sI * OI);
          XI.set(QI, qI), qI += sI * OI, II.end += sI
        }
      return new DataView(XI.buffer)
    }
    var TR, eR = sI(43721);
    ! function(II) {
      II[II.Float = 0] = "Float", II[II.HalfFloat = 1] = "HalfFloat"
    }(TR || (TR = {}));
    class gR {}
    async function MR(II, RI, sI, WI) {
      const QI = {
        size: 0,
        viewer: RI,
        array: new Uint8Array(RI.buffer),
        offset: sI,
        width: II.dataWindow.xMax - II.dataWindow.xMin + 1,
        height: II.dataWindow.yMax - II.dataWindow.yMin + 1,
        channels: II.channels.length,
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
      switch (II.compression) {
        case bI.NO_COMPRESSION:
          QI.lines = 1, QI.uncompress = IR;
          break;
        case bI.RLE_COMPRESSION:
          QI.lines = 1, QI.uncompress = RR;
          break;
        case bI.ZIPS_COMPRESSION:
          QI.lines = 1, QI.uncompress = sR, await eR.j.LoadScriptAsync(gR.FFLATEUrl);
          break;
        case bI.ZIP_COMPRESSION:
          QI.lines = 16, QI.uncompress = sR, await eR.j.LoadScriptAsync(gR.FFLATEUrl);
          break;
        case bI.PIZ_COMPRESSION:
          QI.lines = 32, QI.uncompress = QR;
          break;
        case bI.PXR24_COMPRESSION:
          QI.lines = 16, QI.uncompress = WR, await eR.j.LoadScriptAsync(gR.FFLATEUrl);
          break;
        default:
          throw new Error(bI[II.compression] + " is unsupported")
      }
      QI.scanlineBlockSize = QI.lines;
      const TI = {};
      for (const gI of II.channels) switch (gI.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          TI[gI.name] = !0, QI.type = gI.pixelType
      }
      let eI = !1;
      if (TI.R && TI.G && TI.B && TI.A) QI.outputChannels = 4, QI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (TI.R && TI.G && TI.B) eI = !0, QI.outputChannels = 4, QI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (TI.R && TI.G) QI.outputChannels = 2, QI.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (TI.R) QI.outputChannels = 1, QI.decodeChannels = {
        R: 0
      };
      else {
        if (!TI.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        QI.outputChannels = 1, QI.decodeChannels = {
          Y: 0
        }
      }
      if (1 === QI.type) switch (WI) {
        case TR.Float:
          QI.getter = nI, QI.inputSize = OI;
          break;
        case TR.HalfFloat:
          QI.getter = KI, QI.inputSize = OI
      } else {
        if (2 !== QI.type) throw new Error("Unsupported pixelType " + QI.type + " for " + II.compression);
        switch (WI) {
          case TR.Float:
            QI.getter = jI, QI.inputSize = gI;
            break;
          case TR.HalfFloat:
            QI.getter = ZI, QI.inputSize = gI
        }
      }
      QI.blockCount = QI.height / QI.scanlineBlockSize;
      for (let gI = 0; gI < QI.blockCount; gI++) dI(RI, sI);
      const MI = QI.width * QI.height * QI.outputChannels;
      switch (WI) {
        case TR.Float:
          QI.byteArray = new Float32Array(MI), QI.textureType = 1, eI && QI.byteArray.fill(1, 0, MI);
          break;
        case TR.HalfFloat:
          QI.byteArray = new Uint16Array(MI), QI.textureType = 2, eI && QI.byteArray.fill(15360, 0, MI);
          break;
        default:
          throw new Error("Unsupported type: " + WI)
      }
      let lI = 0;
      for (const gI of II.channels) void 0 !== QI.decodeChannels[gI.name] && (QI.channelLineOffsets[gI.name] = lI * QI.width), lI += 2 * gI.pixelType;
      return QI.bytesPerLine = QI.width * lI, QI.outLineWidth = QI.width * QI.outputChannels, "INCREASING_Y" === II.lineOrder ? QI.scanOrder = II => II : QI.scanOrder = II => QI.height - 1 - II, 4 == QI.outputChannels ? (QI.format = 5, QI.linearSpace = !0) : (QI.format = 6, QI.linearSpace = !1), QI
    }

    function OR(II, RI, sI, WI) {
      const QI = {
        value: 0
      };
      for (let TI = 0; TI < II.height / II.scanlineBlockSize; TI++) {
        const eI = HI(sI, WI) - RI.dataWindow.yMin;
        II.size = pI(sI, WI), II.lines = eI + II.scanlineBlockSize > II.height ? II.height - eI : II.scanlineBlockSize;
        const gI = II.size < II.lines * II.bytesPerLine && II.uncompress ? II.uncompress(II) : IR(II);
        WI.value += II.size;
        for (let sI = 0; sI < II.scanlineBlockSize; sI++) {
          const WI = TI * II.scanlineBlockSize,
            eI = sI + II.scanOrder(WI);
          if (eI >= II.height) continue;
          const MI = sI * II.bytesPerLine,
            OI = (II.height - 1 - eI) * II.outLineWidth;
          for (let sI = 0; sI < II.channels; sI++) {
            const WI = RI.channels[sI].name,
              TI = II.channelLineOffsets[WI],
              eI = II.decodeChannels[WI];
            if (void 0 !== eI) {
              QI.value = MI + TI;
              for (let RI = 0; RI < II.width; RI++) {
                const sI = OI + RI * II.outputChannels + eI;
                II.byteArray && (II.byteArray[sI] = II.getter(gI, QI))
              }
            }
          }
        }
      }
    }
    gR.DefaultOutputType = TR.HalfFloat, gR.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class lR {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, RI, sI, WI, QI) {
        throw ".exr not supported in Cube."
      }
      loadData(II, RI, sI) {
        const QI = new DataView(II.buffer),
          TI = {
            value: 0
          },
          eI = mI(QI, TI);
        MR(eI, QI, TI, gR.DefaultOutputType).then((II => {
          OR(II, eI, QI, TI);
          const WI = eI.dataWindow.xMax - eI.dataWindow.xMin + 1,
            gI = eI.dataWindow.yMax - eI.dataWindow.yMin + 1;
          sI(WI, gI, RI.generateMipMaps, !1, (() => {
            const sI = RI.iJ();
            RI.format = eI.format, RI.type = II.textureType, RI.invertY = !1, RI._gammaSpace = !eI.linearSpace, II.byteArray && sI._uploadDataToTextureDirectly(RI, II.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((II => {
          WI.c.Error("Failed to load EXR texture: ", II)
        }))
      }
    }
    async function AR(II) {
      const RI = new DataView(II),
        sI = {
          value: 0
        },
        QI = mI(RI, sI);
      try {
        const II = await MR(QI, RI, sI, TR.Float);
        return OR(II, QI, RI, sI), II.byteArray ? {
          width: QI.dataWindow.xMax - QI.dataWindow.xMin + 1,
          height: QI.dataWindow.yMax - QI.dataWindow.yMin + 1,
          data: new Float32Array(II.byteArray)
        } : (WI.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (TI) {
        WI.c.Error("Failed to load EXR data: ", TI)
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
for (const II in modules) Object.freeze(modules[II]);