export const id = 634;
export const ids = [634];
export const modules = {
  54263: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ReadExrDataAsync: () => dR,
      _ExrTextureLoader: () => cR
    });
    var fX = CX(40278),
      aX = CX(38584),
      nX = CX(42047);
    const AX = 4,
      oX = 4,
      iX = 1,
      LX = 2,
      cX = 8,
      dX = 65536,
      hX = dX >> 3,
      PX = 14,
      GX = 65537,
      NX = 1 << PX,
      eX = NX - 1,
      bX = 59,
      QX = 63,
      TX = 2 + QX - bX;
    var uX, jX;

    function SX(XX, RX) {
      const CX = new Uint8Array(XX);
      let fX = 0;
      for (; 0 != CX[RX.value + fX];) fX += 1;
      const aX = (new TextDecoder).decode(CX.slice(RX.value, RX.value + fX));
      return RX.value = RX.value + fX + 1, aX
    }

    function zX(XX, RX) {
      const CX = XX.getInt32(RX.value, !0);
      return RX.value += AX, CX
    }

    function WX(XX, RX) {
      const CX = XX.getUint32(RX.value, !0);
      return RX.value += AX, CX
    }

    function ZX(XX, RX) {
      const CX = XX.getUint8(RX.value);
      return RX.value += iX, CX
    }

    function JX(XX, RX) {
      const CX = XX.getUint16(RX.value, !0);
      return RX.value += LX, CX
    }

    function pX(XX, RX) {
      const CX = XX[RX.value];
      return RX.value += iX, CX
    }

    function BX(XX, RX) {
      let CX;
      return CX = "getBigInt64" in DataView.prototype ? Number(XX.getBigInt64(RX.value, !0)) : XX.getUint32(RX.value + 4, !0) + Number(XX.getUint32(RX.value, !0) << 32), RX.value += cX, CX
    }

    function VX(XX, RX) {
      const CX = XX.getFloat32(RX.value, !0);
      return RX.value += oX, CX
    }

    function MX(XX, RX) {
      return (0, nX.c)(JX(XX, RX))
    }

    function UX(XX, RX) {
      return (0, nX.h)((0, aX.Clamp)(VX(XX, RX), -nX.e, nX.e))
    }

    function FX(XX, RX, CX, fX) {
      switch (CX) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(XX, RX, CX) {
            const fX = (new TextDecoder).decode(new Uint8Array(XX).slice(RX.value, RX.value + CX));
            return RX.value = RX.value + CX, fX
          }(XX.buffer, RX, fX);
        case "chlist":
          return function(XX, RX, CX) {
            const fX = RX.value,
              aX = [];
            for (; RX.value < fX + CX - 1;) {
              const CX = SX(XX.buffer, RX),
                fX = zX(XX, RX),
                nX = ZX(XX, RX);
              RX.value += 3;
              const AX = zX(XX, RX),
                oX = zX(XX, RX);
              aX.push({
                name: CX,
                pixelType: fX,
                pLinear: nX,
                xSampling: AX,
                ySampling: oX
              })
            }
            return RX.value += 1, aX
          }(XX, RX, fX);
        case "chromaticities":
          return function(XX, RX) {
            return {
              redX: VX(XX, RX),
              redY: VX(XX, RX),
              greenX: VX(XX, RX),
              greenY: VX(XX, RX),
              blueX: VX(XX, RX),
              blueY: VX(XX, RX),
              whiteX: VX(XX, RX),
              whiteY: VX(XX, RX)
            }
          }(XX, RX);
        case "compression":
          return function(XX, RX) {
            return ZX(XX, RX)
          }(XX, RX);
        case "box2i":
          return function(XX, RX) {
            return {
              xMin: zX(XX, RX),
              yMin: zX(XX, RX),
              xMax: zX(XX, RX),
              yMax: zX(XX, RX)
            }
          }(XX, RX);
        case "lineOrder":
          return function(XX, RX) {
            const CX = ZX(XX, RX);
            return jX[CX]
          }(XX, RX);
        case "float":
          return VX(XX, RX);
        case "v2f":
          return function(XX, RX) {
            return [VX(XX, RX), VX(XX, RX)]
          }(XX, RX);
        case "v3f":
          return function(XX, RX) {
            return [VX(XX, RX), VX(XX, RX), VX(XX, RX)]
          }(XX, RX);
        case "int":
          return zX(XX, RX);
        case "rational":
          return function(XX, RX) {
            return [zX(XX, RX), WX(XX, RX)]
          }(XX, RX);
        case "timecode":
          return function(XX, RX) {
            return [WX(XX, RX), WX(XX, RX)]
          }(XX, RX);
        case "preview":
          return RX.value += fX, "skipped";
        default:
          return void(RX.value += fX)
      }
    }

    function xX(XX) {
      for (let RX = 1; RX < XX.length; RX++) {
        const CX = XX[RX - 1] + XX[RX] - 128;
        XX[RX] = CX
      }
    }

    function yX(XX, RX) {
      let CX = 0,
        fX = Math.floor((XX.length + 1) / 2),
        aX = 0;
      const nX = XX.length - 1;
      for (; !(aX > nX) && (RX[aX++] = XX[CX++], !(aX > nX));) RX[aX++] = XX[fX++]
    }! function(XX) {
      XX[XX.NO_COMPRESSION = 0] = "NO_COMPRESSION", XX[XX.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", XX[XX.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", XX[XX.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", XX[XX.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", XX[XX.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(uX || (uX = {})),
    function(XX) {
      XX[XX.INCREASING_Y = 0] = "INCREASING_Y", XX[XX.DECREASING_Y = 1] = "DECREASING_Y"
    }(jX || (jX = {}));
    const kX = 20000630;

    function mX(XX, RX) {
      if (XX.getUint32(0, !0) != kX) throw new Error("Incorrect OpenEXR format");
      const CX = XX.getUint8(4),
        aX = XX.getUint8(5),
        nX = {
          singleTile: !!(2 & aX),
          longName: !!(4 & aX),
          deepFormat: !!(8 & aX),
          multiPart: !!(16 & aX)
        };
      RX.value = 8;
      const AX = {};
      let oX = !0;
      for (; oX;) {
        const CX = SX(XX.buffer, RX);
        if (CX) {
          const aX = SX(XX.buffer, RX),
            nX = FX(XX, RX, aX, WX(XX, RX));
          void 0 === nX ? fX.e.Warn(`Unknown header attribute type ${aX}'.`) : AX[CX] = nX
        } else oX = !1
      }
      if (0 != (-5 & aX)) throw new Error("Unsupported file format");
      return {
        version: CX,
        spec: nX,
        ...AX
      }
    }
    const vX = 32768,
      KX = 65535;

    function qX(XX, RX, CX, fX, aX) {
      for (; CX < XX;) RX = RX << 8 | pX(fX, aX), CX += 8;
      return {
        l: RX >> (CX -= XX) & (1 << XX) - 1,
        c: RX,
        lc: CX
      }
    }

    function lX(XX, RX, CX, fX) {
      return {
        c: XX = XX << 8 | pX(CX, fX),
        lc: RX += 8
      }
    }

    function YX(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
      if (XX == RX) {
        if (fX < 8) {
          const XX = lX(CX, fX, aX, nX);
          CX = XX.c, fX = XX.lc
        }
        let XX = CX >> (fX -= 8);
        if (XX = new Uint8Array([XX])[0], oX.value + XX > iX) return null;
        const RX = AX[oX.value - 1];
        for (; XX-- > 0;) AX[oX.value++] = RX
      } else {
        if (!(oX.value < iX)) return null;
        AX[oX.value++] = XX
      }
      return {
        c: CX,
        lc: fX
      }
    }
    const DX = new Array(59);

    function IX(XX, RX, CX, fX, aX, nX) {
      const AX = RX;
      let oX = 0,
        iX = 0;
      for (; fX <= aX; fX++) {
        if (AX.value - RX.value > CX) return;
        let LX = qX(6, oX, iX, XX, AX);
        const cX = LX.l;
        if (oX = LX.c, iX = LX.lc, nX[fX] = cX, cX == QX) {
          if (AX.value - RX.value > CX) throw new Error("Error in HufUnpackEncTable");
          LX = qX(8, oX, iX, XX, AX);
          let cX = LX.l + TX;
          if (oX = LX.c, iX = LX.lc, fX + cX > aX + 1) throw new Error("Error in HufUnpackEncTable");
          for (; cX--;) nX[fX++] = 0;
          fX--
        } else if (cX >= bX) {
          let XX = cX - bX + 2;
          if (fX + XX > aX + 1) throw new Error("Error in HufUnpackEncTable");
          for (; XX--;) nX[fX++] = 0;
          fX--
        }
      }! function(XX) {
        for (let CX = 0; CX <= 58; ++CX) DX[CX] = 0;
        for (let CX = 0; CX < GX; ++CX) DX[XX[CX]] += 1;
        let RX = 0;
        for (let CX = 58; CX > 0; --CX) {
          const XX = RX + DX[CX] >> 1;
          DX[CX] = RX, RX = XX
        }
        for (let CX = 0; CX < GX; ++CX) {
          const RX = XX[CX];
          RX > 0 && (XX[CX] = RX | DX[RX]++ << 6)
        }
      }(nX)
    }

    function wX(XX) {
      return 63 & XX
    }

    function HX(XX) {
      return XX >> 6
    }

    function sX(XX, RX, CX, fX, aX, nX) {
      const AX = CX.value,
        oX = WX(RX, CX),
        iX = WX(RX, CX);
      CX.value += 4;
      const LX = WX(RX, CX);
      if (CX.value += 4, oX < 0 || oX >= GX || iX < 0 || iX >= GX) throw new Error("Wrong HUF_ENCSIZE");
      const cX = new Array(GX),
        dX = new Array(NX);
      ! function(XX) {
        for (let RX = 0; RX < NX; RX++) XX[RX] = {}, XX[RX].len = 0, XX[RX].lit = 0, XX[RX].p = null
      }(dX);
      if (IX(XX, CX, fX - (CX.value - AX), oX, iX, cX), LX > 8 * (fX - (CX.value - AX))) throw new Error("Wrong hufUncompress");
      ! function(XX, RX, CX, fX) {
        for (; RX <= CX; RX++) {
          const CX = HX(XX[RX]),
            aX = wX(XX[RX]);
          if (CX >> aX) throw new Error("Invalid table entry");
          if (aX > PX) {
            const XX = fX[CX >> aX - PX];
            if (XX.len) throw new Error("Invalid table entry");
            if (XX.lit++, XX.p) {
              const RX = XX.p;
              XX.p = new Array(XX.lit);
              for (let CX = 0; CX < XX.lit - 1; ++CX) XX.p[CX] = RX[CX]
            } else XX.p = new Array(1);
            XX.p[XX.lit - 1] = RX
          } else if (aX) {
            let XX = 0;
            for (let nX = 1 << PX - aX; nX > 0; nX--) {
              const nX = fX[(CX << PX - aX) + XX];
              if (nX.len || nX.p) throw new Error("Invalid table entry");
              nX.len = aX, nX.lit = RX, XX++
            }
          }
        }
      }(cX, oX, iX, dX),
      function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        let LX = 0,
          cX = 0;
        const dX = AX,
          hX = Math.trunc(fX.value + (aX + 7) / 8);
        for (; fX.value < hX;) {
          let aX = lX(LX, cX, CX, fX);
          for (LX = aX.c, cX = aX.lc; cX >= PX;) {
            const AX = RX[LX >> cX - PX & eX];
            if (AX.len) {
              cX -= AX.len;
              const XX = YX(AX.lit, nX, LX, cX, CX, fX, oX, iX, dX);
              XX && (LX = XX.c, cX = XX.lc)
            } else {
              if (!AX.p) throw new Error("hufDecode issues");
              let RX;
              for (RX = 0; RX < AX.lit; RX++) {
                const PX = wX(XX[AX.p[RX]]);
                for (; cX < PX && fX.value < hX;) aX = lX(LX, cX, CX, fX), LX = aX.c, cX = aX.lc;
                if (cX >= PX && HX(XX[AX.p[RX]]) == (LX >> cX - PX & (1 << PX) - 1)) {
                  cX -= PX;
                  const XX = YX(AX.p[RX], nX, LX, cX, CX, fX, oX, iX, dX);
                  XX && (LX = XX.c, cX = XX.lc);
                  break
                }
              }
              if (RX == AX.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const GX = 8 - aX & 7;
        for (LX >>= GX, cX -= GX; cX > 0;) {
          const XX = RX[LX << PX - cX & eX];
          if (!XX.len) throw new Error("HufDecode issues");
          {
            cX -= XX.len;
            const RX = YX(XX.lit, nX, LX, cX, CX, fX, oX, iX, dX);
            RX && (LX = RX.c, cX = RX.lc)
          }
        }
      }(cX, dX, XX, CX, LX, iX, nX, aX, {
        value: 0
      })
    }

    function OX(XX) {
      return 65535 & XX
    }

    function gX(XX) {
      const RX = OX(XX);
      return RX > 32767 ? RX - 65536 : RX
    }

    function EX(XX, RX) {
      const CX = gX(XX),
        fX = gX(RX),
        aX = CX + (1 & fX) + (fX >> 1);
      return {
        a: aX,
        b: aX - fX
      }
    }

    function tX(XX, RX) {
      const CX = OX(XX),
        fX = OX(RX),
        aX = CX - (fX >> 1) & KX;
      return {
        a: fX + aX - vX & KX,
        b: aX
      }
    }

    function rX(XX, RX, CX, fX, aX, nX, AX) {
      const oX = AX < 16384,
        iX = CX > aX ? aX : CX;
      let LX, cX, dX = 1;
      for (; dX <= iX;) dX <<= 1;
      for (dX >>= 1, LX = dX, dX >>= 1; dX >= 1;) {
        cX = 0;
        const AX = cX + nX * (aX - LX),
          iX = nX * dX,
          hX = nX * LX,
          PX = fX * dX,
          GX = fX * LX;
        let NX, eX, bX, QX;
        for (; cX <= AX; cX += hX) {
          let aX = cX;
          const nX = cX + fX * (CX - LX);
          for (; aX <= nX; aX += GX) {
            const CX = aX + PX,
              fX = aX + iX,
              nX = fX + PX;
            if (oX) {
              let AX = EX(XX[aX + RX], XX[fX + RX]);
              NX = AX.a, bX = AX.b, AX = EX(XX[CX + RX], XX[nX + RX]), eX = AX.a, QX = AX.b, AX = EX(NX, eX), XX[aX + RX] = AX.a, XX[CX + RX] = AX.b, AX = EX(bX, QX), XX[fX + RX] = AX.a, XX[nX + RX] = AX.b
            } else {
              let AX = tX(XX[aX + RX], XX[fX + RX]);
              NX = AX.a, bX = AX.b, AX = tX(XX[CX + RX], XX[nX + RX]), eX = AX.a, QX = AX.b, AX = tX(NX, eX), XX[aX + RX] = AX.a, XX[CX + RX] = AX.b, AX = tX(bX, QX), XX[fX + RX] = AX.a, XX[nX + RX] = AX.b
            }
          }
          if (CX & dX) {
            const CX = aX + iX;
            let fX;
            fX = oX ? EX(XX[aX + RX], XX[CX + RX]) : tX(XX[aX + RX], XX[CX + RX]), NX = fX.a, XX[CX + RX] = fX.b, XX[aX + RX] = NX
          }
        }
        if (aX & dX) {
          let aX = cX;
          const nX = cX + fX * (CX - LX);
          for (; aX <= nX; aX += GX) {
            const CX = aX + PX;
            let fX;
            fX = oX ? EX(XX[aX + RX], XX[CX + RX]) : tX(XX[aX + RX], XX[CX + RX]), NX = fX.a, XX[CX + RX] = fX.b, XX[aX + RX] = NX
          }
        }
        LX = dX, dX >>= 1
      }
      return cX
    }

    function XR(XX) {
      return new DataView(XX.array.buffer, XX.offset.value, XX.size)
    }

    function RR(XX) {
      const RX = XX.viewer.buffer.slice(XX.offset.value, XX.offset.value + XX.size),
        CX = new Uint8Array(function(XX) {
          let RX = XX.byteLength;
          const CX = [];
          let fX = 0;
          const aX = new DataView(XX);
          for (; RX > 0;) {
            const XX = aX.getInt8(fX++);
            if (XX < 0) {
              const nX = -XX;
              RX -= nX + 1;
              for (let XX = 0; XX < nX; XX++) CX.push(aX.getUint8(fX++))
            } else {
              const nX = XX;
              RX -= 2;
              const AX = aX.getUint8(fX++);
              for (let XX = 0; XX < nX + 1; XX++) CX.push(AX)
            }
          }
          return CX
        }(RX)),
        fX = new Uint8Array(CX.length);
      return xX(CX), yX(CX, fX), new DataView(fX.buffer)
    }

    function CR(XX) {
      const RX = XX.array.slice(XX.offset.value, XX.offset.value + XX.size),
        CX = fflate.unzlibSync(RX),
        fX = new Uint8Array(CX.length);
      return xX(CX), yX(CX, fX), new DataView(fX.buffer)
    }

    function fR(XX) {
      const RX = XX.array.slice(XX.offset.value, XX.offset.value + XX.size),
        CX = fflate.unzlibSync(RX),
        fX = XX.lines * XX.channels * XX.width,
        aX = 1 == XX.type ? new Uint16Array(fX) : new Uint32Array(fX);
      let nX = 0,
        AX = 0;
      const oX = new Array(4);
      for (let iX = 0; iX < XX.lines; iX++)
        for (let RX = 0; RX < XX.channels; RX++) {
          let RX = 0;
          switch (XX.type) {
            case 1:
              oX[0] = nX, oX[1] = oX[0] + XX.width, nX = oX[1] + XX.width;
              for (let fX = 0; fX < XX.width; ++fX) {
                RX += CX[oX[0]++] << 8 | CX[oX[1]++], aX[AX] = RX, AX++
              }
              break;
            case 2:
              oX[0] = nX, oX[1] = oX[0] + XX.width, oX[2] = oX[1] + XX.width, nX = oX[2] + XX.width;
              for (let fX = 0; fX < XX.width; ++fX) {
                RX += CX[oX[0]++] << 24 | CX[oX[1]++] << 16 | CX[oX[2]++] << 8, aX[AX] = RX, AX++
              }
          }
        }
      return new DataView(aX.buffer)
    }

    function aR(XX) {
      const RX = XX.viewer,
        CX = {
          value: XX.offset.value
        },
        fX = new Uint16Array(XX.width * XX.scanlineBlockSize * (XX.channels * XX.type)),
        aX = new Uint8Array(hX);
      let nX = 0;
      const AX = new Array(XX.channels);
      for (let LX = 0; LX < XX.channels; LX++) AX[LX] = {}, AX[LX].start = nX, AX[LX].end = AX[LX].start, AX[LX].nx = XX.width, AX[LX].ny = XX.lines, AX[LX].size = XX.type, nX += AX[LX].nx * AX[LX].ny * AX[LX].size;
      const oX = JX(RX, CX),
        iX = JX(RX, CX);
      if (iX >= hX) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (oX <= iX)
        for (let LX = 0; LX < iX - oX + 1; LX++) aX[LX + oX] = ZX(RX, CX);
      const cX = new Uint16Array(dX),
        PX = function(XX, RX) {
          let CX = 0;
          for (let aX = 0; aX < dX; ++aX)(0 == aX || XX[aX >> 3] & 1 << (7 & aX)) && (RX[CX++] = aX);
          const fX = CX - 1;
          for (; CX < dX;) RX[CX++] = 0;
          return fX
        }(aX, cX),
        GX = WX(RX, CX);
      sX(XX.array, RX, CX, GX, fX, nX);
      for (let LX = 0; LX < XX.channels; ++LX) {
        const XX = AX[LX];
        for (let RX = 0; RX < AX[LX].size; ++RX) rX(fX, XX.start + RX, XX.nx, XX.size, XX.ny, XX.nx * XX.size, PX)
      }! function(XX, RX, CX) {
        for (let fX = 0; fX < CX; ++fX) RX[fX] = XX[RX[fX]]
      }(cX, fX, nX);
      let NX = 0;
      const eX = new Uint8Array(fX.buffer.byteLength);
      for (let dX = 0; dX < XX.lines; dX++)
        for (let RX = 0; RX < XX.channels; RX++) {
          const XX = AX[RX],
            CX = XX.nx * XX.size,
            aX = new Uint8Array(fX.buffer, XX.end * LX, CX * LX);
          eX.set(aX, NX), NX += CX * LX, XX.end += CX
        }
      return new DataView(eX.buffer)
    }
    var nR, AR = CX(42064);
    ! function(XX) {
      XX[XX.Float = 0] = "Float", XX[XX.HalfFloat = 1] = "HalfFloat"
    }(nR || (nR = {}));
    class oR {}
    async function iR(XX, RX, CX, fX) {
      const aX = {
        size: 0,
        viewer: RX,
        array: new Uint8Array(RX.buffer),
        offset: CX,
        width: XX.dataWindow.xMax - XX.dataWindow.xMin + 1,
        height: XX.dataWindow.yMax - XX.dataWindow.yMin + 1,
        channels: XX.channels.length,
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
      switch (XX.compression) {
        case uX.NO_COMPRESSION:
          aX.lines = 1, aX.uncompress = XR;
          break;
        case uX.RLE_COMPRESSION:
          aX.lines = 1, aX.uncompress = RR;
          break;
        case uX.ZIPS_COMPRESSION:
          aX.lines = 1, aX.uncompress = CR, await AR.h.LoadScriptAsync(oR.FFLATEUrl);
          break;
        case uX.ZIP_COMPRESSION:
          aX.lines = 16, aX.uncompress = CR, await AR.h.LoadScriptAsync(oR.FFLATEUrl);
          break;
        case uX.PIZ_COMPRESSION:
          aX.lines = 32, aX.uncompress = aR;
          break;
        case uX.PXR24_COMPRESSION:
          aX.lines = 16, aX.uncompress = fR, await AR.h.LoadScriptAsync(oR.FFLATEUrl);
          break;
        default:
          throw new Error(uX[XX.compression] + " is unsupported")
      }
      aX.scanlineBlockSize = aX.lines;
      const nX = {};
      for (const oX of XX.channels) switch (oX.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          nX[oX.name] = !0, aX.type = oX.pixelType
      }
      let AX = !1;
      if (nX.R && nX.G && nX.B && nX.A) aX.outputChannels = 4, aX.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (nX.R && nX.G && nX.B) AX = !0, aX.outputChannels = 4, aX.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (nX.R && nX.G) aX.outputChannels = 2, aX.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (nX.R) aX.outputChannels = 1, aX.decodeChannels = {
        R: 0
      };
      else {
        if (!nX.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        aX.outputChannels = 1, aX.decodeChannels = {
          Y: 0
        }
      }
      if (1 === aX.type) switch (fX) {
        case nR.Float:
          aX.getter = MX, aX.inputSize = LX;
          break;
        case nR.HalfFloat:
          aX.getter = JX, aX.inputSize = LX
      } else {
        if (2 !== aX.type) throw new Error("Unsupported pixelType " + aX.type + " for " + XX.compression);
        switch (fX) {
          case nR.Float:
            aX.getter = VX, aX.inputSize = oX;
            break;
          case nR.HalfFloat:
            aX.getter = UX, aX.inputSize = oX
        }
      }
      aX.blockCount = aX.height / aX.scanlineBlockSize;
      for (let oX = 0; oX < aX.blockCount; oX++) BX(RX, CX);
      const iX = aX.width * aX.height * aX.outputChannels;
      switch (fX) {
        case nR.Float:
          aX.byteArray = new Float32Array(iX), aX.textureType = 1, AX && aX.byteArray.fill(1, 0, iX);
          break;
        case nR.HalfFloat:
          aX.byteArray = new Uint16Array(iX), aX.textureType = 2, AX && aX.byteArray.fill(15360, 0, iX);
          break;
        default:
          throw new Error("Unsupported type: " + fX)
      }
      let cX = 0;
      for (const oX of XX.channels) void 0 !== aX.decodeChannels[oX.name] && (aX.channelLineOffsets[oX.name] = cX * aX.width), cX += 2 * oX.pixelType;
      return aX.bytesPerLine = aX.width * cX, aX.outLineWidth = aX.width * aX.outputChannels, "INCREASING_Y" === XX.lineOrder ? aX.scanOrder = XX => XX : aX.scanOrder = XX => aX.height - 1 - XX, 4 == aX.outputChannels ? (aX.format = 5, aX.linearSpace = !0) : (aX.format = 6, aX.linearSpace = !1), aX
    }

    function LR(XX, RX, CX, fX) {
      const aX = {
        value: 0
      };
      for (let nX = 0; nX < XX.height / XX.scanlineBlockSize; nX++) {
        const AX = zX(CX, fX) - RX.dataWindow.yMin;
        XX.size = WX(CX, fX), XX.lines = AX + XX.scanlineBlockSize > XX.height ? XX.height - AX : XX.scanlineBlockSize;
        const oX = XX.size < XX.lines * XX.bytesPerLine && XX.uncompress ? XX.uncompress(XX) : XR(XX);
        fX.value += XX.size;
        for (let CX = 0; CX < XX.scanlineBlockSize; CX++) {
          const fX = nX * XX.scanlineBlockSize,
            AX = CX + XX.scanOrder(fX);
          if (AX >= XX.height) continue;
          const iX = CX * XX.bytesPerLine,
            LX = (XX.height - 1 - AX) * XX.outLineWidth;
          for (let CX = 0; CX < XX.channels; CX++) {
            const fX = RX.channels[CX].name,
              nX = XX.channelLineOffsets[fX],
              AX = XX.decodeChannels[fX];
            if (void 0 !== AX) {
              aX.value = iX + nX;
              for (let RX = 0; RX < XX.width; RX++) {
                const CX = LX + RX * XX.outputChannels + AX;
                XX.byteArray && (XX.byteArray[CX] = XX.getter(oX, aX))
              }
            }
          }
        }
      }
    }
    oR.DefaultOutputType = nR.HalfFloat, oR.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class cR {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(XX, RX, CX, fX, aX) {
        throw ".exr not supported in Cube."
      }
      loadData(XX, RX, CX) {
        const aX = new DataView(XX.buffer),
          nX = {
            value: 0
          },
          AX = mX(aX, nX);
        iR(AX, aX, nX, oR.DefaultOutputType).then((XX => {
          LR(XX, AX, aX, nX);
          const fX = AX.dataWindow.xMax - AX.dataWindow.xMin + 1,
            oX = AX.dataWindow.yMax - AX.dataWindow.yMin + 1;
          CX(fX, oX, RX.generateMipMaps, !1, (() => {
            const CX = RX.gG();
            RX.format = AX.format, RX.type = XX.textureType, RX.invertY = !1, RX._gammaSpace = !AX.linearSpace, XX.byteArray && CX._uploadDataToTextureDirectly(RX, XX.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((XX => {
          fX.e.Error("Failed to load EXR texture: ", XX)
        }))
      }
    }
    async function dR(XX) {
      const RX = new DataView(XX),
        CX = {
          value: 0
        },
        aX = mX(RX, CX);
      try {
        const XX = await iR(aX, RX, CX, nR.Float);
        return LR(XX, aX, RX, CX), XX.byteArray ? {
          width: aX.dataWindow.xMax - aX.dataWindow.xMin + 1,
          height: aX.dataWindow.yMax - aX.dataWindow.yMin + 1,
          data: new Float32Array(XX.byteArray)
        } : (fX.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (nX) {
        fX.e.Error("Failed to load EXR data: ", nX)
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
for (const XX in modules) Object.freeze(modules[XX]);