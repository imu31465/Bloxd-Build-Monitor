export const id = 387;
export const ids = [387];
export const modules = {
  56766: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ReadExrDataAsync: () => xJ,
      _ExrTextureLoader: () => uJ
    });
    var pI = iI(43461),
      rI = iI(43620),
      mI = iI(43710);
    const EI = 4,
      gI = 4,
      wI = 1,
      MI = 2,
      uI = 8,
      xI = 65536,
      kI = xI >> 3,
      eI = 14,
      PI = 65537,
      DI = 1 << eI,
      LI = DI - 1,
      XI = 59,
      HI = 63,
      qI = 2 + HI - XI;
    var hI, ZI;

    function KI(II, JI) {
      const iI = new Uint8Array(II);
      let pI = 0;
      for (; 0 != iI[JI.value + pI];) pI += 1;
      const rI = (new TextDecoder).decode(iI.slice(JI.value, JI.value + pI));
      return JI.value = JI.value + pI + 1, rI
    }

    function yI(II, JI) {
      const iI = II.getInt32(JI.value, !0);
      return JI.value += EI, iI
    }

    function cI(II, JI) {
      const iI = II.getUint32(JI.value, !0);
      return JI.value += EI, iI
    }

    function nI(II, JI) {
      const iI = II.getUint8(JI.value);
      return JI.value += wI, iI
    }

    function CI(II, JI) {
      const iI = II.getUint16(JI.value, !0);
      return JI.value += MI, iI
    }

    function FI(II, JI) {
      const iI = II[JI.value];
      return JI.value += wI, iI
    }

    function NI(II, JI) {
      let iI;
      return iI = "getBigInt64" in DataView.prototype ? Number(II.getBigInt64(JI.value, !0)) : II.getUint32(JI.value + 4, !0) + Number(II.getUint32(JI.value, !0) << 32), JI.value += uI, iI
    }

    function AI(II, JI) {
      const iI = II.getFloat32(JI.value, !0);
      return JI.value += gI, iI
    }

    function VI(II, JI) {
      return (0, mI.c)(CI(II, JI))
    }

    function bI(II, JI) {
      return (0, mI.h)((0, rI.e)(AI(II, JI), -mI.g, mI.g))
    }

    function WI(II, JI, iI, pI) {
      switch (iI) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(II, JI, iI) {
            const pI = (new TextDecoder).decode(new Uint8Array(II).slice(JI.value, JI.value + iI));
            return JI.value = JI.value + iI, pI
          }(II.buffer, JI, pI);
        case "chlist":
          return function(II, JI, iI) {
            const pI = JI.value,
              rI = [];
            for (; JI.value < pI + iI - 1;) {
              const iI = KI(II.buffer, JI),
                pI = yI(II, JI),
                mI = nI(II, JI);
              JI.value += 3;
              const EI = yI(II, JI),
                gI = yI(II, JI);
              rI.push({
                name: iI,
                pixelType: pI,
                pLinear: mI,
                xSampling: EI,
                ySampling: gI
              })
            }
            return JI.value += 1, rI
          }(II, JI, pI);
        case "chromaticities":
          return function(II, JI) {
            return {
              redX: AI(II, JI),
              redY: AI(II, JI),
              greenX: AI(II, JI),
              greenY: AI(II, JI),
              blueX: AI(II, JI),
              blueY: AI(II, JI),
              whiteX: AI(II, JI),
              whiteY: AI(II, JI)
            }
          }(II, JI);
        case "compression":
          return function(II, JI) {
            return nI(II, JI)
          }(II, JI);
        case "box2i":
          return function(II, JI) {
            return {
              xMin: yI(II, JI),
              yMin: yI(II, JI),
              xMax: yI(II, JI),
              yMax: yI(II, JI)
            }
          }(II, JI);
        case "lineOrder":
          return function(II, JI) {
            const iI = nI(II, JI);
            return ZI[iI]
          }(II, JI);
        case "float":
          return AI(II, JI);
        case "v2f":
          return function(II, JI) {
            return [AI(II, JI), AI(II, JI)]
          }(II, JI);
        case "v3f":
          return function(II, JI) {
            return [AI(II, JI), AI(II, JI), AI(II, JI)]
          }(II, JI);
        case "int":
          return yI(II, JI);
        case "rational":
          return function(II, JI) {
            return [yI(II, JI), cI(II, JI)]
          }(II, JI);
        case "timecode":
          return function(II, JI) {
            return [cI(II, JI), cI(II, JI)]
          }(II, JI);
        case "preview":
          return JI.value += pI, "skipped";
        default:
          return void(JI.value += pI)
      }
    }

    function GI(II) {
      for (let JI = 1; JI < II.length; JI++) {
        const iI = II[JI - 1] + II[JI] - 128;
        II[JI] = iI
      }
    }

    function jI(II, JI) {
      let iI = 0,
        pI = Math.floor((II.length + 1) / 2),
        rI = 0;
      const mI = II.length - 1;
      for (; !(rI > mI) && (JI[rI++] = II[iI++], !(rI > mI));) JI[rI++] = II[pI++]
    }! function(II) {
      II[II.NO_COMPRESSION = 0] = "NO_COMPRESSION", II[II.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", II[II.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", II[II.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", II[II.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", II[II.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(hI || (hI = {})),
    function(II) {
      II[II.INCREASING_Y = 0] = "INCREASING_Y", II[II.DECREASING_Y = 1] = "DECREASING_Y"
    }(ZI || (ZI = {}));
    const oI = 20000630;

    function fI(II, JI) {
      if (II.getUint32(0, !0) != oI) throw new Error("Incorrect OpenEXR format");
      const iI = II.getUint8(4),
        rI = II.getUint8(5),
        mI = {
          singleTile: !!(2 & rI),
          longName: !!(4 & rI),
          deepFormat: !!(8 & rI),
          multiPart: !!(16 & rI)
        };
      JI.value = 8;
      const EI = {};
      let gI = !0;
      for (; gI;) {
        const iI = KI(II.buffer, JI);
        if (iI) {
          const rI = KI(II.buffer, JI),
            mI = WI(II, JI, rI, cI(II, JI));
          void 0 === mI ? pI.e.Warn(`Unknown header attribute type ${rI}'.`) : EI[iI] = mI
        } else gI = !1
      }
      if (0 != (-5 & rI)) throw new Error("Unsupported file format");
      return {
        version: iI,
        spec: mI,
        ...EI
      }
    }
    const sI = 32768,
      tI = 65535;

    function SI(II, JI, iI, pI, rI) {
      for (; iI < II;) JI = JI << 8 | FI(pI, rI), iI += 8;
      return {
        l: JI >> (iI -= II) & (1 << II) - 1,
        c: JI,
        lc: iI
      }
    }

    function TI(II, JI, iI, pI) {
      return {
        c: II = II << 8 | FI(iI, pI),
        lc: JI += 8
      }
    }

    function dI(II, JI, iI, pI, rI, mI, EI, gI, wI) {
      if (II == JI) {
        if (pI < 8) {
          const II = TI(iI, pI, rI, mI);
          iI = II.c, pI = II.lc
        }
        let II = iI >> (pI -= 8);
        if (II = new Uint8Array([II])[0], gI.value + II > wI) return null;
        const JI = EI[gI.value - 1];
        for (; II-- > 0;) EI[gI.value++] = JI
      } else {
        if (!(gI.value < wI)) return null;
        EI[gI.value++] = II
      }
      return {
        c: iI,
        lc: pI
      }
    }
    const aI = new Array(59);

    function OI(II, JI, iI, pI, rI, mI) {
      const EI = JI;
      let gI = 0,
        wI = 0;
      for (; pI <= rI; pI++) {
        if (EI.value - JI.value > iI) return;
        let MI = SI(6, gI, wI, II, EI);
        const uI = MI.l;
        if (gI = MI.c, wI = MI.lc, mI[pI] = uI, uI == HI) {
          if (EI.value - JI.value > iI) throw new Error("Error in HufUnpackEncTable");
          MI = SI(8, gI, wI, II, EI);
          let uI = MI.l + qI;
          if (gI = MI.c, wI = MI.lc, pI + uI > rI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; uI--;) mI[pI++] = 0;
          pI--
        } else if (uI >= XI) {
          let II = uI - XI + 2;
          if (pI + II > rI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; II--;) mI[pI++] = 0;
          pI--
        }
      }! function(II) {
        for (let iI = 0; iI <= 58; ++iI) aI[iI] = 0;
        for (let iI = 0; iI < PI; ++iI) aI[II[iI]] += 1;
        let JI = 0;
        for (let iI = 58; iI > 0; --iI) {
          const II = JI + aI[iI] >> 1;
          aI[iI] = JI, JI = II
        }
        for (let iI = 0; iI < PI; ++iI) {
          const JI = II[iI];
          JI > 0 && (II[iI] = JI | aI[JI]++ << 6)
        }
      }(mI)
    }

    function YI(II) {
      return 63 & II
    }

    function RI(II) {
      return II >> 6
    }

    function QI(II, JI, iI, pI, rI, mI) {
      const EI = iI.value,
        gI = cI(JI, iI),
        wI = cI(JI, iI);
      iI.value += 4;
      const MI = cI(JI, iI);
      if (iI.value += 4, gI < 0 || gI >= PI || wI < 0 || wI >= PI) throw new Error("Wrong HUF_ENCSIZE");
      const uI = new Array(PI),
        xI = new Array(DI);
      ! function(II) {
        for (let JI = 0; JI < DI; JI++) II[JI] = {}, II[JI].len = 0, II[JI].lit = 0, II[JI].p = null
      }(xI);
      if (OI(II, iI, pI - (iI.value - EI), gI, wI, uI), MI > 8 * (pI - (iI.value - EI))) throw new Error("Wrong hufUncompress");
      ! function(II, JI, iI, pI) {
        for (; JI <= iI; JI++) {
          const iI = RI(II[JI]),
            rI = YI(II[JI]);
          if (iI >> rI) throw new Error("Invalid table entry");
          if (rI > eI) {
            const II = pI[iI >> rI - eI];
            if (II.len) throw new Error("Invalid table entry");
            if (II.lit++, II.p) {
              const JI = II.p;
              II.p = new Array(II.lit);
              for (let iI = 0; iI < II.lit - 1; ++iI) II.p[iI] = JI[iI]
            } else II.p = new Array(1);
            II.p[II.lit - 1] = JI
          } else if (rI) {
            let II = 0;
            for (let mI = 1 << eI - rI; mI > 0; mI--) {
              const mI = pI[(iI << eI - rI) + II];
              if (mI.len || mI.p) throw new Error("Invalid table entry");
              mI.len = rI, mI.lit = JI, II++
            }
          }
        }
      }(uI, gI, wI, xI),
      function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        let MI = 0,
          uI = 0;
        const xI = EI,
          kI = Math.trunc(pI.value + (rI + 7) / 8);
        for (; pI.value < kI;) {
          let rI = TI(MI, uI, iI, pI);
          for (MI = rI.c, uI = rI.lc; uI >= eI;) {
            const EI = JI[MI >> uI - eI & LI];
            if (EI.len) {
              uI -= EI.len;
              const II = dI(EI.lit, mI, MI, uI, iI, pI, gI, wI, xI);
              II && (MI = II.c, uI = II.lc)
            } else {
              if (!EI.p) throw new Error("hufDecode issues");
              let JI;
              for (JI = 0; JI < EI.lit; JI++) {
                const eI = YI(II[EI.p[JI]]);
                for (; uI < eI && pI.value < kI;) rI = TI(MI, uI, iI, pI), MI = rI.c, uI = rI.lc;
                if (uI >= eI && RI(II[EI.p[JI]]) == (MI >> uI - eI & (1 << eI) - 1)) {
                  uI -= eI;
                  const II = dI(EI.p[JI], mI, MI, uI, iI, pI, gI, wI, xI);
                  II && (MI = II.c, uI = II.lc);
                  break
                }
              }
              if (JI == EI.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const PI = 8 - rI & 7;
        for (MI >>= PI, uI -= PI; uI > 0;) {
          const II = JI[MI << eI - uI & LI];
          if (!II.len) throw new Error("HufDecode issues");
          {
            uI -= II.len;
            const JI = dI(II.lit, mI, MI, uI, iI, pI, gI, wI, xI);
            JI && (MI = JI.c, uI = JI.lc)
          }
        }
      }(uI, xI, II, iI, MI, wI, mI, rI, {
        value: 0
      })
    }

    function UI(II) {
      return 65535 & II
    }

    function lI(II) {
      const JI = UI(II);
      return JI > 32767 ? JI - 65536 : JI
    }

    function vI(II, JI) {
      const iI = lI(II),
        pI = lI(JI),
        rI = iI + (1 & pI) + (pI >> 1);
      return {
        a: rI,
        b: rI - pI
      }
    }

    function zI(II, JI) {
      const iI = UI(II),
        pI = UI(JI),
        rI = iI - (pI >> 1) & tI;
      return {
        a: pI + rI - sI & tI,
        b: rI
      }
    }

    function BI(II, JI, iI, pI, rI, mI, EI) {
      const gI = EI < 16384,
        wI = iI > rI ? rI : iI;
      let MI, uI, xI = 1;
      for (; xI <= wI;) xI <<= 1;
      for (xI >>= 1, MI = xI, xI >>= 1; xI >= 1;) {
        uI = 0;
        const EI = uI + mI * (rI - MI),
          wI = mI * xI,
          kI = mI * MI,
          eI = pI * xI,
          PI = pI * MI;
        let DI, LI, XI, HI;
        for (; uI <= EI; uI += kI) {
          let rI = uI;
          const mI = uI + pI * (iI - MI);
          for (; rI <= mI; rI += PI) {
            const iI = rI + eI,
              pI = rI + wI,
              mI = pI + eI;
            if (gI) {
              let EI = vI(II[rI + JI], II[pI + JI]);
              DI = EI.a, XI = EI.b, EI = vI(II[iI + JI], II[mI + JI]), LI = EI.a, HI = EI.b, EI = vI(DI, LI), II[rI + JI] = EI.a, II[iI + JI] = EI.b, EI = vI(XI, HI), II[pI + JI] = EI.a, II[mI + JI] = EI.b
            } else {
              let EI = zI(II[rI + JI], II[pI + JI]);
              DI = EI.a, XI = EI.b, EI = zI(II[iI + JI], II[mI + JI]), LI = EI.a, HI = EI.b, EI = zI(DI, LI), II[rI + JI] = EI.a, II[iI + JI] = EI.b, EI = zI(XI, HI), II[pI + JI] = EI.a, II[mI + JI] = EI.b
            }
          }
          if (iI & xI) {
            const iI = rI + wI;
            let pI;
            pI = gI ? vI(II[rI + JI], II[iI + JI]) : zI(II[rI + JI], II[iI + JI]), DI = pI.a, II[iI + JI] = pI.b, II[rI + JI] = DI
          }
        }
        if (rI & xI) {
          let rI = uI;
          const mI = uI + pI * (iI - MI);
          for (; rI <= mI; rI += PI) {
            const iI = rI + eI;
            let pI;
            pI = gI ? vI(II[rI + JI], II[iI + JI]) : zI(II[rI + JI], II[iI + JI]), DI = pI.a, II[iI + JI] = pI.b, II[rI + JI] = DI
          }
        }
        MI = xI, xI >>= 1
      }
      return uI
    }

    function IJ(II) {
      return new DataView(II.array.buffer, II.offset.value, II.size)
    }

    function JJ(II) {
      const JI = II.viewer.buffer.slice(II.offset.value, II.offset.value + II.size),
        iI = new Uint8Array(function(II) {
          let JI = II.byteLength;
          const iI = [];
          let pI = 0;
          const rI = new DataView(II);
          for (; JI > 0;) {
            const II = rI.getInt8(pI++);
            if (II < 0) {
              const mI = -II;
              JI -= mI + 1;
              for (let II = 0; II < mI; II++) iI.push(rI.getUint8(pI++))
            } else {
              const mI = II;
              JI -= 2;
              const EI = rI.getUint8(pI++);
              for (let II = 0; II < mI + 1; II++) iI.push(EI)
            }
          }
          return iI
        }(JI)),
        pI = new Uint8Array(iI.length);
      return GI(iI), jI(iI, pI), new DataView(pI.buffer)
    }

    function iJ(II) {
      const JI = II.array.slice(II.offset.value, II.offset.value + II.size),
        iI = fflate.unzlibSync(JI),
        pI = new Uint8Array(iI.length);
      return GI(iI), jI(iI, pI), new DataView(pI.buffer)
    }

    function pJ(II) {
      const JI = II.array.slice(II.offset.value, II.offset.value + II.size),
        iI = fflate.unzlibSync(JI),
        pI = II.lines * II.channels * II.width,
        rI = 1 == II.type ? new Uint16Array(pI) : new Uint32Array(pI);
      let mI = 0,
        EI = 0;
      const gI = new Array(4);
      for (let wI = 0; wI < II.lines; wI++)
        for (let JI = 0; JI < II.channels; JI++) {
          let JI = 0;
          switch (II.type) {
            case 1:
              gI[0] = mI, gI[1] = gI[0] + II.width, mI = gI[1] + II.width;
              for (let pI = 0; pI < II.width; ++pI) {
                JI += iI[gI[0]++] << 8 | iI[gI[1]++], rI[EI] = JI, EI++
              }
              break;
            case 2:
              gI[0] = mI, gI[1] = gI[0] + II.width, gI[2] = gI[1] + II.width, mI = gI[2] + II.width;
              for (let pI = 0; pI < II.width; ++pI) {
                JI += iI[gI[0]++] << 24 | iI[gI[1]++] << 16 | iI[gI[2]++] << 8, rI[EI] = JI, EI++
              }
          }
        }
      return new DataView(rI.buffer)
    }

    function rJ(II) {
      const JI = II.viewer,
        iI = {
          value: II.offset.value
        },
        pI = new Uint16Array(II.width * II.scanlineBlockSize * (II.channels * II.type)),
        rI = new Uint8Array(kI);
      let mI = 0;
      const EI = new Array(II.channels);
      for (let MI = 0; MI < II.channels; MI++) EI[MI] = {}, EI[MI].start = mI, EI[MI].end = EI[MI].start, EI[MI].nx = II.width, EI[MI].ny = II.lines, EI[MI].size = II.type, mI += EI[MI].nx * EI[MI].ny * EI[MI].size;
      const gI = CI(JI, iI),
        wI = CI(JI, iI);
      if (wI >= kI) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (gI <= wI)
        for (let MI = 0; MI < wI - gI + 1; MI++) rI[MI + gI] = nI(JI, iI);
      const uI = new Uint16Array(xI),
        eI = function(II, JI) {
          let iI = 0;
          for (let rI = 0; rI < xI; ++rI)(0 == rI || II[rI >> 3] & 1 << (7 & rI)) && (JI[iI++] = rI);
          const pI = iI - 1;
          for (; iI < xI;) JI[iI++] = 0;
          return pI
        }(rI, uI),
        PI = cI(JI, iI);
      QI(II.array, JI, iI, PI, pI, mI);
      for (let MI = 0; MI < II.channels; ++MI) {
        const II = EI[MI];
        for (let JI = 0; JI < EI[MI].size; ++JI) BI(pI, II.start + JI, II.nx, II.size, II.ny, II.nx * II.size, eI)
      }! function(II, JI, iI) {
        for (let pI = 0; pI < iI; ++pI) JI[pI] = II[JI[pI]]
      }(uI, pI, mI);
      let DI = 0;
      const LI = new Uint8Array(pI.buffer.byteLength);
      for (let xI = 0; xI < II.lines; xI++)
        for (let JI = 0; JI < II.channels; JI++) {
          const II = EI[JI],
            iI = II.nx * II.size,
            rI = new Uint8Array(pI.buffer, II.end * MI, iI * MI);
          LI.set(rI, DI), DI += iI * MI, II.end += iI
        }
      return new DataView(LI.buffer)
    }
    var mJ, EJ = iI(43740);
    ! function(II) {
      II[II.Float = 0] = "Float", II[II.HalfFloat = 1] = "HalfFloat"
    }(mJ || (mJ = {}));
    class gJ {}
    async function wJ(II, JI, iI, pI) {
      const rI = {
        size: 0,
        viewer: JI,
        array: new Uint8Array(JI.buffer),
        offset: iI,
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
        case hI.NO_COMPRESSION:
          rI.lines = 1, rI.uncompress = IJ;
          break;
        case hI.RLE_COMPRESSION:
          rI.lines = 1, rI.uncompress = JJ;
          break;
        case hI.ZIPS_COMPRESSION:
          rI.lines = 1, rI.uncompress = iJ, await EJ.c.LoadScriptAsync(gJ.FFLATEUrl);
          break;
        case hI.ZIP_COMPRESSION:
          rI.lines = 16, rI.uncompress = iJ, await EJ.c.LoadScriptAsync(gJ.FFLATEUrl);
          break;
        case hI.PIZ_COMPRESSION:
          rI.lines = 32, rI.uncompress = rJ;
          break;
        case hI.PXR24_COMPRESSION:
          rI.lines = 16, rI.uncompress = pJ, await EJ.c.LoadScriptAsync(gJ.FFLATEUrl);
          break;
        default:
          throw new Error(hI[II.compression] + " is unsupported")
      }
      rI.scanlineBlockSize = rI.lines;
      const mI = {};
      for (const gI of II.channels) switch (gI.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          mI[gI.name] = !0, rI.type = gI.pixelType
      }
      let EI = !1;
      if (mI.R && mI.G && mI.B && mI.A) rI.outputChannels = 4, rI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (mI.R && mI.G && mI.B) EI = !0, rI.outputChannels = 4, rI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (mI.R && mI.G) rI.outputChannels = 2, rI.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (mI.R) rI.outputChannels = 1, rI.decodeChannels = {
        R: 0
      };
      else {
        if (!mI.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        rI.outputChannels = 1, rI.decodeChannels = {
          Y: 0
        }
      }
      if (1 === rI.type) switch (pI) {
        case mJ.Float:
          rI.getter = VI, rI.inputSize = MI;
          break;
        case mJ.HalfFloat:
          rI.getter = CI, rI.inputSize = MI
      } else {
        if (2 !== rI.type) throw new Error("Unsupported pixelType " + rI.type + " for " + II.compression);
        switch (pI) {
          case mJ.Float:
            rI.getter = AI, rI.inputSize = gI;
            break;
          case mJ.HalfFloat:
            rI.getter = bI, rI.inputSize = gI
        }
      }
      rI.blockCount = rI.height / rI.scanlineBlockSize;
      for (let gI = 0; gI < rI.blockCount; gI++) NI(JI, iI);
      const wI = rI.width * rI.height * rI.outputChannels;
      switch (pI) {
        case mJ.Float:
          rI.byteArray = new Float32Array(wI), rI.textureType = 1, EI && rI.byteArray.fill(1, 0, wI);
          break;
        case mJ.HalfFloat:
          rI.byteArray = new Uint16Array(wI), rI.textureType = 2, EI && rI.byteArray.fill(15360, 0, wI);
          break;
        default:
          throw new Error("Unsupported type: " + pI)
      }
      let uI = 0;
      for (const gI of II.channels) void 0 !== rI.decodeChannels[gI.name] && (rI.channelLineOffsets[gI.name] = uI * rI.width), uI += 2 * gI.pixelType;
      return rI.bytesPerLine = rI.width * uI, rI.outLineWidth = rI.width * rI.outputChannels, "INCREASING_Y" === II.lineOrder ? rI.scanOrder = II => II : rI.scanOrder = II => rI.height - 1 - II, 4 == rI.outputChannels ? (rI.format = 5, rI.linearSpace = !0) : (rI.format = 6, rI.linearSpace = !1), rI
    }

    function MJ(II, JI, iI, pI) {
      const rI = {
        value: 0
      };
      for (let mI = 0; mI < II.height / II.scanlineBlockSize; mI++) {
        const EI = yI(iI, pI) - JI.dataWindow.yMin;
        II.size = cI(iI, pI), II.lines = EI + II.scanlineBlockSize > II.height ? II.height - EI : II.scanlineBlockSize;
        const gI = II.size < II.lines * II.bytesPerLine && II.uncompress ? II.uncompress(II) : IJ(II);
        pI.value += II.size;
        for (let iI = 0; iI < II.scanlineBlockSize; iI++) {
          const pI = mI * II.scanlineBlockSize,
            EI = iI + II.scanOrder(pI);
          if (EI >= II.height) continue;
          const wI = iI * II.bytesPerLine,
            MI = (II.height - 1 - EI) * II.outLineWidth;
          for (let iI = 0; iI < II.channels; iI++) {
            const pI = JI.channels[iI].name,
              mI = II.channelLineOffsets[pI],
              EI = II.decodeChannels[pI];
            if (void 0 !== EI) {
              rI.value = wI + mI;
              for (let JI = 0; JI < II.width; JI++) {
                const iI = MI + JI * II.outputChannels + EI;
                II.byteArray && (II.byteArray[iI] = II.getter(gI, rI))
              }
            }
          }
        }
      }
    }
    gJ.DefaultOutputType = mJ.HalfFloat, gJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class uJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, JI, iI, pI, rI) {
        throw ".exr not supported in Cube."
      }
      loadData(II, JI, iI) {
        const rI = new DataView(II.buffer),
          mI = {
            value: 0
          },
          EI = fI(rI, mI);
        wJ(EI, rI, mI, gJ.DefaultOutputType).then((II => {
          MJ(II, EI, rI, mI);
          const pI = EI.dataWindow.xMax - EI.dataWindow.xMin + 1,
            gI = EI.dataWindow.yMax - EI.dataWindow.yMin + 1;
          iI(pI, gI, JI.generateMipMaps, !1, (() => {
            const iI = JI.DH();
            JI.format = EI.format, JI.type = II.textureType, JI.invertY = !1, JI._gammaSpace = !EI.linearSpace, II.byteArray && iI._uploadDataToTextureDirectly(JI, II.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((II => {
          pI.e.Error("Failed to load EXR texture: ", II)
        }))
      }
    }
    async function xJ(II) {
      const JI = new DataView(II),
        iI = {
          value: 0
        },
        rI = fI(JI, iI);
      try {
        const II = await wJ(rI, JI, iI, mJ.Float);
        return MJ(II, rI, JI, iI), II.byteArray ? {
          width: rI.dataWindow.xMax - rI.dataWindow.xMin + 1,
          height: rI.dataWindow.yMax - rI.dataWindow.yMin + 1,
          data: new Float32Array(II.byteArray)
        } : (pI.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (mI) {
        pI.e.Error("Failed to load EXR data: ", mI)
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