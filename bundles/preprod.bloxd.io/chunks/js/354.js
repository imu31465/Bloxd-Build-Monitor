export const id = 354;
export const ids = [354];
export const modules = {
  53976: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ReadExrDataAsync: () => hw,
      _ExrTextureLoader: () => Vw
    });
    var dT = NT(41165),
      yT = NT(41297),
      rT = NT(41383);
    const xT = 4,
      YT = 4,
      GT = 1,
      oT = 2,
      VT = 8,
      hT = 65536,
      mT = hT >> 3,
      WT = 14,
      BT = 65537,
      FT = 1 << WT,
      RT = FT - 1,
      ST = 59,
      AT = 63,
      DT = 2 + AT - ST;
    var MT, uT;

    function fT(TT, wT) {
      const NT = new Uint8Array(TT);
      let dT = 0;
      for (; 0 != NT[wT.value + dT];) dT += 1;
      const yT = (new TextDecoder).decode(NT.slice(wT.value, wT.value + dT));
      return wT.value = wT.value + dT + 1, yT
    }

    function kT(TT, wT) {
      const NT = TT.getInt32(wT.value, !0);
      return wT.value += xT, NT
    }

    function XT(TT, wT) {
      const NT = TT.getUint32(wT.value, !0);
      return wT.value += xT, NT
    }

    function UT(TT, wT) {
      const NT = TT.getUint8(wT.value);
      return wT.value += GT, NT
    }

    function lT(TT, wT) {
      const NT = TT.getUint16(wT.value, !0);
      return wT.value += oT, NT
    }

    function bT(TT, wT) {
      const NT = TT[wT.value];
      return wT.value += GT, NT
    }

    function gT(TT, wT) {
      let NT;
      return NT = "getBigInt64" in DataView.prototype ? Number(TT.getBigInt64(wT.value, !0)) : TT.getUint32(wT.value + 4, !0) + Number(TT.getUint32(wT.value, !0) << 32), wT.value += VT, NT
    }

    function eT(TT, wT) {
      const NT = TT.getFloat32(wT.value, !0);
      return wT.value += YT, NT
    }

    function LT(TT, wT) {
      return (0, rT.e)(lT(TT, wT))
    }

    function ET(TT, wT) {
      return (0, rT.j)((0, yT.d)(eT(TT, wT), -rT.i, rT.i))
    }

    function iT(TT, wT, NT, dT) {
      switch (NT) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(TT, wT, NT) {
            const dT = (new TextDecoder).decode(new Uint8Array(TT).slice(wT.value, wT.value + NT));
            return wT.value = wT.value + NT, dT
          }(TT.buffer, wT, dT);
        case "chlist":
          return function(TT, wT, NT) {
            const dT = wT.value,
              yT = [];
            for (; wT.value < dT + NT - 1;) {
              const NT = fT(TT.buffer, wT),
                dT = kT(TT, wT),
                rT = UT(TT, wT);
              wT.value += 3;
              const xT = kT(TT, wT),
                YT = kT(TT, wT);
              yT.push({
                name: NT,
                pixelType: dT,
                pLinear: rT,
                xSampling: xT,
                ySampling: YT
              })
            }
            return wT.value += 1, yT
          }(TT, wT, dT);
        case "chromaticities":
          return function(TT, wT) {
            return {
              redX: eT(TT, wT),
              redY: eT(TT, wT),
              greenX: eT(TT, wT),
              greenY: eT(TT, wT),
              blueX: eT(TT, wT),
              blueY: eT(TT, wT),
              whiteX: eT(TT, wT),
              whiteY: eT(TT, wT)
            }
          }(TT, wT);
        case "compression":
          return function(TT, wT) {
            return UT(TT, wT)
          }(TT, wT);
        case "box2i":
          return function(TT, wT) {
            return {
              xMin: kT(TT, wT),
              yMin: kT(TT, wT),
              xMax: kT(TT, wT),
              yMax: kT(TT, wT)
            }
          }(TT, wT);
        case "lineOrder":
          return function(TT, wT) {
            const NT = UT(TT, wT);
            return uT[NT]
          }(TT, wT);
        case "float":
          return eT(TT, wT);
        case "v2f":
          return function(TT, wT) {
            return [eT(TT, wT), eT(TT, wT)]
          }(TT, wT);
        case "v3f":
          return function(TT, wT) {
            return [eT(TT, wT), eT(TT, wT), eT(TT, wT)]
          }(TT, wT);
        case "int":
          return kT(TT, wT);
        case "rational":
          return function(TT, wT) {
            return [kT(TT, wT), XT(TT, wT)]
          }(TT, wT);
        case "timecode":
          return function(TT, wT) {
            return [XT(TT, wT), XT(TT, wT)]
          }(TT, wT);
        case "preview":
          return wT.value += dT, "skipped";
        default:
          return void(wT.value += dT)
      }
    }

    function cT(TT) {
      for (let wT = 1; wT < TT.length; wT++) {
        const NT = TT[wT - 1] + TT[wT] - 128;
        TT[wT] = NT
      }
    }

    function KT(TT, wT) {
      let NT = 0,
        dT = Math.floor((TT.length + 1) / 2),
        yT = 0;
      const rT = TT.length - 1;
      for (; !(yT > rT) && (wT[yT++] = TT[NT++], !(yT > rT));) wT[yT++] = TT[dT++]
    }! function(TT) {
      TT[TT.NO_COMPRESSION = 0] = "NO_COMPRESSION", TT[TT.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", TT[TT.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", TT[TT.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", TT[TT.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", TT[TT.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(MT || (MT = {})),
    function(TT) {
      TT[TT.INCREASING_Y = 0] = "INCREASING_Y", TT[TT.DECREASING_Y = 1] = "DECREASING_Y"
    }(uT || (uT = {}));
    const jT = 20000630;

    function PT(TT, wT) {
      if (TT.getUint32(0, !0) != jT) throw new Error("Incorrect OpenEXR format");
      const NT = TT.getUint8(4),
        yT = TT.getUint8(5),
        rT = {
          singleTile: !!(2 & yT),
          longName: !!(4 & yT),
          deepFormat: !!(8 & yT),
          multiPart: !!(16 & yT)
        };
      wT.value = 8;
      const xT = {};
      let YT = !0;
      for (; YT;) {
        const NT = fT(TT.buffer, wT);
        if (NT) {
          const yT = fT(TT.buffer, wT),
            rT = iT(TT, wT, yT, XT(TT, wT));
          void 0 === rT ? dT.b.Warn(`Unknown header attribute type ${yT}'.`) : xT[NT] = rT
        } else YT = !1
      }
      if (0 != (-5 & yT)) throw new Error("Unsupported file format");
      return {
        version: NT,
        spec: rT,
        ...xT
      }
    }
    const qT = 32768,
      zT = 65535;

    function sT(TT, wT, NT, dT, yT) {
      for (; NT < TT;) wT = wT << 8 | bT(dT, yT), NT += 8;
      return {
        l: wT >> (NT -= TT) & (1 << TT) - 1,
        c: wT,
        lc: NT
      }
    }

    function aT(TT, wT, NT, dT) {
      return {
        c: TT = TT << 8 | bT(NT, dT),
        lc: wT += 8
      }
    }

    function pT(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      if (TT == wT) {
        if (dT < 8) {
          const TT = aT(NT, dT, yT, rT);
          NT = TT.c, dT = TT.lc
        }
        let TT = NT >> (dT -= 8);
        if (TT = new Uint8Array([TT])[0], YT.value + TT > GT) return null;
        const wT = xT[YT.value - 1];
        for (; TT-- > 0;) xT[YT.value++] = wT
      } else {
        if (!(YT.value < GT)) return null;
        xT[YT.value++] = TT
      }
      return {
        c: NT,
        lc: dT
      }
    }
    const nT = new Array(59);

    function vT(TT, wT, NT, dT, yT, rT) {
      const xT = wT;
      let YT = 0,
        GT = 0;
      for (; dT <= yT; dT++) {
        if (xT.value - wT.value > NT) return;
        let oT = sT(6, YT, GT, TT, xT);
        const VT = oT.l;
        if (YT = oT.c, GT = oT.lc, rT[dT] = VT, VT == AT) {
          if (xT.value - wT.value > NT) throw new Error("Error in HufUnpackEncTable");
          oT = sT(8, YT, GT, TT, xT);
          let VT = oT.l + DT;
          if (YT = oT.c, GT = oT.lc, dT + VT > yT + 1) throw new Error("Error in HufUnpackEncTable");
          for (; VT--;) rT[dT++] = 0;
          dT--
        } else if (VT >= ST) {
          let TT = VT - ST + 2;
          if (dT + TT > yT + 1) throw new Error("Error in HufUnpackEncTable");
          for (; TT--;) rT[dT++] = 0;
          dT--
        }
      }! function(TT) {
        for (let NT = 0; NT <= 58; ++NT) nT[NT] = 0;
        for (let NT = 0; NT < BT; ++NT) nT[TT[NT]] += 1;
        let wT = 0;
        for (let NT = 58; NT > 0; --NT) {
          const TT = wT + nT[NT] >> 1;
          nT[NT] = wT, wT = TT
        }
        for (let NT = 0; NT < BT; ++NT) {
          const wT = TT[NT];
          wT > 0 && (TT[NT] = wT | nT[wT]++ << 6)
        }
      }(rT)
    }

    function JT(TT) {
      return 63 & TT
    }

    function OT(TT) {
      return TT >> 6
    }

    function CT(TT, wT, NT, dT, yT, rT) {
      const xT = NT.value,
        YT = XT(wT, NT),
        GT = XT(wT, NT);
      NT.value += 4;
      const oT = XT(wT, NT);
      if (NT.value += 4, YT < 0 || YT >= BT || GT < 0 || GT >= BT) throw new Error("Wrong HUF_ENCSIZE");
      const VT = new Array(BT),
        hT = new Array(FT);
      ! function(TT) {
        for (let wT = 0; wT < FT; wT++) TT[wT] = {}, TT[wT].len = 0, TT[wT].lit = 0, TT[wT].p = null
      }(hT);
      if (vT(TT, NT, dT - (NT.value - xT), YT, GT, VT), oT > 8 * (dT - (NT.value - xT))) throw new Error("Wrong hufUncompress");
      ! function(TT, wT, NT, dT) {
        for (; wT <= NT; wT++) {
          const NT = OT(TT[wT]),
            yT = JT(TT[wT]);
          if (NT >> yT) throw new Error("Invalid table entry");
          if (yT > WT) {
            const TT = dT[NT >> yT - WT];
            if (TT.len) throw new Error("Invalid table entry");
            if (TT.lit++, TT.p) {
              const wT = TT.p;
              TT.p = new Array(TT.lit);
              for (let NT = 0; NT < TT.lit - 1; ++NT) TT.p[NT] = wT[NT]
            } else TT.p = new Array(1);
            TT.p[TT.lit - 1] = wT
          } else if (yT) {
            let TT = 0;
            for (let rT = 1 << WT - yT; rT > 0; rT--) {
              const rT = dT[(NT << WT - yT) + TT];
              if (rT.len || rT.p) throw new Error("Invalid table entry");
              rT.len = yT, rT.lit = wT, TT++
            }
          }
        }
      }(VT, YT, GT, hT),
      function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        let oT = 0,
          VT = 0;
        const hT = xT,
          mT = Math.trunc(dT.value + (yT + 7) / 8);
        for (; dT.value < mT;) {
          let yT = aT(oT, VT, NT, dT);
          for (oT = yT.c, VT = yT.lc; VT >= WT;) {
            const xT = wT[oT >> VT - WT & RT];
            if (xT.len) {
              VT -= xT.len;
              const TT = pT(xT.lit, rT, oT, VT, NT, dT, YT, GT, hT);
              TT && (oT = TT.c, VT = TT.lc)
            } else {
              if (!xT.p) throw new Error("hufDecode issues");
              let wT;
              for (wT = 0; wT < xT.lit; wT++) {
                const WT = JT(TT[xT.p[wT]]);
                for (; VT < WT && dT.value < mT;) yT = aT(oT, VT, NT, dT), oT = yT.c, VT = yT.lc;
                if (VT >= WT && OT(TT[xT.p[wT]]) == (oT >> VT - WT & (1 << WT) - 1)) {
                  VT -= WT;
                  const TT = pT(xT.p[wT], rT, oT, VT, NT, dT, YT, GT, hT);
                  TT && (oT = TT.c, VT = TT.lc);
                  break
                }
              }
              if (wT == xT.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const BT = 8 - yT & 7;
        for (oT >>= BT, VT -= BT; VT > 0;) {
          const TT = wT[oT << WT - VT & RT];
          if (!TT.len) throw new Error("HufDecode issues");
          {
            VT -= TT.len;
            const wT = pT(TT.lit, rT, oT, VT, NT, dT, YT, GT, hT);
            wT && (oT = wT.c, VT = wT.lc)
          }
        }
      }(VT, hT, TT, NT, oT, GT, rT, yT, {
        value: 0
      })
    }

    function ZT(TT) {
      return 65535 & TT
    }

    function IT(TT) {
      const wT = ZT(TT);
      return wT > 32767 ? wT - 65536 : wT
    }

    function tT(TT, wT) {
      const NT = IT(TT),
        dT = IT(wT),
        yT = NT + (1 & dT) + (dT >> 1);
      return {
        a: yT,
        b: yT - dT
      }
    }

    function QT(TT, wT) {
      const NT = ZT(TT),
        dT = ZT(wT),
        yT = NT - (dT >> 1) & zT;
      return {
        a: dT + yT - qT & zT,
        b: yT
      }
    }

    function HT(TT, wT, NT, dT, yT, rT, xT) {
      const YT = xT < 16384,
        GT = NT > yT ? yT : NT;
      let oT, VT, hT = 1;
      for (; hT <= GT;) hT <<= 1;
      for (hT >>= 1, oT = hT, hT >>= 1; hT >= 1;) {
        VT = 0;
        const xT = VT + rT * (yT - oT),
          GT = rT * hT,
          mT = rT * oT,
          WT = dT * hT,
          BT = dT * oT;
        let FT, RT, ST, AT;
        for (; VT <= xT; VT += mT) {
          let yT = VT;
          const rT = VT + dT * (NT - oT);
          for (; yT <= rT; yT += BT) {
            const NT = yT + WT,
              dT = yT + GT,
              rT = dT + WT;
            if (YT) {
              let xT = tT(TT[yT + wT], TT[dT + wT]);
              FT = xT.a, ST = xT.b, xT = tT(TT[NT + wT], TT[rT + wT]), RT = xT.a, AT = xT.b, xT = tT(FT, RT), TT[yT + wT] = xT.a, TT[NT + wT] = xT.b, xT = tT(ST, AT), TT[dT + wT] = xT.a, TT[rT + wT] = xT.b
            } else {
              let xT = QT(TT[yT + wT], TT[dT + wT]);
              FT = xT.a, ST = xT.b, xT = QT(TT[NT + wT], TT[rT + wT]), RT = xT.a, AT = xT.b, xT = QT(FT, RT), TT[yT + wT] = xT.a, TT[NT + wT] = xT.b, xT = QT(ST, AT), TT[dT + wT] = xT.a, TT[rT + wT] = xT.b
            }
          }
          if (NT & hT) {
            const NT = yT + GT;
            let dT;
            dT = YT ? tT(TT[yT + wT], TT[NT + wT]) : QT(TT[yT + wT], TT[NT + wT]), FT = dT.a, TT[NT + wT] = dT.b, TT[yT + wT] = FT
          }
        }
        if (yT & hT) {
          let yT = VT;
          const rT = VT + dT * (NT - oT);
          for (; yT <= rT; yT += BT) {
            const NT = yT + WT;
            let dT;
            dT = YT ? tT(TT[yT + wT], TT[NT + wT]) : QT(TT[yT + wT], TT[NT + wT]), FT = dT.a, TT[NT + wT] = dT.b, TT[yT + wT] = FT
          }
        }
        oT = hT, hT >>= 1
      }
      return VT
    }

    function Tw(TT) {
      return new DataView(TT.array.buffer, TT.offset.value, TT.size)
    }

    function ww(TT) {
      const wT = TT.viewer.buffer.slice(TT.offset.value, TT.offset.value + TT.size),
        NT = new Uint8Array(function(TT) {
          let wT = TT.byteLength;
          const NT = [];
          let dT = 0;
          const yT = new DataView(TT);
          for (; wT > 0;) {
            const TT = yT.getInt8(dT++);
            if (TT < 0) {
              const rT = -TT;
              wT -= rT + 1;
              for (let TT = 0; TT < rT; TT++) NT.push(yT.getUint8(dT++))
            } else {
              const rT = TT;
              wT -= 2;
              const xT = yT.getUint8(dT++);
              for (let TT = 0; TT < rT + 1; TT++) NT.push(xT)
            }
          }
          return NT
        }(wT)),
        dT = new Uint8Array(NT.length);
      return cT(NT), KT(NT, dT), new DataView(dT.buffer)
    }

    function Nw(TT) {
      const wT = TT.array.slice(TT.offset.value, TT.offset.value + TT.size),
        NT = fflate.unzlibSync(wT),
        dT = new Uint8Array(NT.length);
      return cT(NT), KT(NT, dT), new DataView(dT.buffer)
    }

    function dw(TT) {
      const wT = TT.array.slice(TT.offset.value, TT.offset.value + TT.size),
        NT = fflate.unzlibSync(wT),
        dT = TT.lines * TT.channels * TT.width,
        yT = 1 == TT.type ? new Uint16Array(dT) : new Uint32Array(dT);
      let rT = 0,
        xT = 0;
      const YT = new Array(4);
      for (let GT = 0; GT < TT.lines; GT++)
        for (let wT = 0; wT < TT.channels; wT++) {
          let wT = 0;
          switch (TT.type) {
            case 1:
              YT[0] = rT, YT[1] = YT[0] + TT.width, rT = YT[1] + TT.width;
              for (let dT = 0; dT < TT.width; ++dT) {
                wT += NT[YT[0]++] << 8 | NT[YT[1]++], yT[xT] = wT, xT++
              }
              break;
            case 2:
              YT[0] = rT, YT[1] = YT[0] + TT.width, YT[2] = YT[1] + TT.width, rT = YT[2] + TT.width;
              for (let dT = 0; dT < TT.width; ++dT) {
                wT += NT[YT[0]++] << 24 | NT[YT[1]++] << 16 | NT[YT[2]++] << 8, yT[xT] = wT, xT++
              }
          }
        }
      return new DataView(yT.buffer)
    }

    function yw(TT) {
      const wT = TT.viewer,
        NT = {
          value: TT.offset.value
        },
        dT = new Uint16Array(TT.width * TT.scanlineBlockSize * (TT.channels * TT.type)),
        yT = new Uint8Array(mT);
      let rT = 0;
      const xT = new Array(TT.channels);
      for (let oT = 0; oT < TT.channels; oT++) xT[oT] = {}, xT[oT].start = rT, xT[oT].end = xT[oT].start, xT[oT].nx = TT.width, xT[oT].ny = TT.lines, xT[oT].size = TT.type, rT += xT[oT].nx * xT[oT].ny * xT[oT].size;
      const YT = lT(wT, NT),
        GT = lT(wT, NT);
      if (GT >= mT) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (YT <= GT)
        for (let oT = 0; oT < GT - YT + 1; oT++) yT[oT + YT] = UT(wT, NT);
      const VT = new Uint16Array(hT),
        WT = function(TT, wT) {
          let NT = 0;
          for (let yT = 0; yT < hT; ++yT)(0 == yT || TT[yT >> 3] & 1 << (7 & yT)) && (wT[NT++] = yT);
          const dT = NT - 1;
          for (; NT < hT;) wT[NT++] = 0;
          return dT
        }(yT, VT),
        BT = XT(wT, NT);
      CT(TT.array, wT, NT, BT, dT, rT);
      for (let oT = 0; oT < TT.channels; ++oT) {
        const TT = xT[oT];
        for (let wT = 0; wT < xT[oT].size; ++wT) HT(dT, TT.start + wT, TT.nx, TT.size, TT.ny, TT.nx * TT.size, WT)
      }! function(TT, wT, NT) {
        for (let dT = 0; dT < NT; ++dT) wT[dT] = TT[wT[dT]]
      }(VT, dT, rT);
      let FT = 0;
      const RT = new Uint8Array(dT.buffer.byteLength);
      for (let hT = 0; hT < TT.lines; hT++)
        for (let wT = 0; wT < TT.channels; wT++) {
          const TT = xT[wT],
            NT = TT.nx * TT.size,
            yT = new Uint8Array(dT.buffer, TT.end * oT, NT * oT);
          RT.set(yT, FT), FT += NT * oT, TT.end += NT
        }
      return new DataView(RT.buffer)
    }
    var rw, xw = NT(41408);
    ! function(TT) {
      TT[TT.Float = 0] = "Float", TT[TT.HalfFloat = 1] = "HalfFloat"
    }(rw || (rw = {}));
    class Yw {}
    async function Gw(TT, wT, NT, dT) {
      const yT = {
        size: 0,
        viewer: wT,
        array: new Uint8Array(wT.buffer),
        offset: NT,
        width: TT.dataWindow.xMax - TT.dataWindow.xMin + 1,
        height: TT.dataWindow.yMax - TT.dataWindow.yMin + 1,
        channels: TT.channels.length,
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
      switch (TT.compression) {
        case MT.NO_COMPRESSION:
          yT.lines = 1, yT.uncompress = Tw;
          break;
        case MT.RLE_COMPRESSION:
          yT.lines = 1, yT.uncompress = ww;
          break;
        case MT.ZIPS_COMPRESSION:
          yT.lines = 1, yT.uncompress = Nw, await xw.e.LoadScriptAsync(Yw.FFLATEUrl);
          break;
        case MT.ZIP_COMPRESSION:
          yT.lines = 16, yT.uncompress = Nw, await xw.e.LoadScriptAsync(Yw.FFLATEUrl);
          break;
        case MT.PIZ_COMPRESSION:
          yT.lines = 32, yT.uncompress = yw;
          break;
        case MT.PXR24_COMPRESSION:
          yT.lines = 16, yT.uncompress = dw, await xw.e.LoadScriptAsync(Yw.FFLATEUrl);
          break;
        default:
          throw new Error(MT[TT.compression] + " is unsupported")
      }
      yT.scanlineBlockSize = yT.lines;
      const rT = {};
      for (const YT of TT.channels) switch (YT.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          rT[YT.name] = !0, yT.type = YT.pixelType
      }
      let xT = !1;
      if (rT.R && rT.G && rT.B && rT.A) yT.outputChannels = 4, yT.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (rT.R && rT.G && rT.B) xT = !0, yT.outputChannels = 4, yT.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (rT.R && rT.G) yT.outputChannels = 2, yT.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (rT.R) yT.outputChannels = 1, yT.decodeChannels = {
        R: 0
      };
      else {
        if (!rT.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        yT.outputChannels = 1, yT.decodeChannels = {
          Y: 0
        }
      }
      if (1 === yT.type) switch (dT) {
        case rw.Float:
          yT.getter = LT, yT.inputSize = oT;
          break;
        case rw.HalfFloat:
          yT.getter = lT, yT.inputSize = oT
      } else {
        if (2 !== yT.type) throw new Error("Unsupported pixelType " + yT.type + " for " + TT.compression);
        switch (dT) {
          case rw.Float:
            yT.getter = eT, yT.inputSize = YT;
            break;
          case rw.HalfFloat:
            yT.getter = ET, yT.inputSize = YT
        }
      }
      yT.blockCount = yT.height / yT.scanlineBlockSize;
      for (let YT = 0; YT < yT.blockCount; YT++) gT(wT, NT);
      const GT = yT.width * yT.height * yT.outputChannels;
      switch (dT) {
        case rw.Float:
          yT.byteArray = new Float32Array(GT), yT.textureType = 1, xT && yT.byteArray.fill(1, 0, GT);
          break;
        case rw.HalfFloat:
          yT.byteArray = new Uint16Array(GT), yT.textureType = 2, xT && yT.byteArray.fill(15360, 0, GT);
          break;
        default:
          throw new Error("Unsupported type: " + dT)
      }
      let VT = 0;
      for (const YT of TT.channels) void 0 !== yT.decodeChannels[YT.name] && (yT.channelLineOffsets[YT.name] = VT * yT.width), VT += 2 * YT.pixelType;
      return yT.bytesPerLine = yT.width * VT, yT.outLineWidth = yT.width * yT.outputChannels, "INCREASING_Y" === TT.lineOrder ? yT.scanOrder = TT => TT : yT.scanOrder = TT => yT.height - 1 - TT, 4 == yT.outputChannels ? (yT.format = 5, yT.linearSpace = !0) : (yT.format = 6, yT.linearSpace = !1), yT
    }

    function ow(TT, wT, NT, dT) {
      const yT = {
        value: 0
      };
      for (let rT = 0; rT < TT.height / TT.scanlineBlockSize; rT++) {
        const xT = kT(NT, dT) - wT.dataWindow.yMin;
        TT.size = XT(NT, dT), TT.lines = xT + TT.scanlineBlockSize > TT.height ? TT.height - xT : TT.scanlineBlockSize;
        const YT = TT.size < TT.lines * TT.bytesPerLine && TT.uncompress ? TT.uncompress(TT) : Tw(TT);
        dT.value += TT.size;
        for (let NT = 0; NT < TT.scanlineBlockSize; NT++) {
          const dT = rT * TT.scanlineBlockSize,
            xT = NT + TT.scanOrder(dT);
          if (xT >= TT.height) continue;
          const GT = NT * TT.bytesPerLine,
            oT = (TT.height - 1 - xT) * TT.outLineWidth;
          for (let NT = 0; NT < TT.channels; NT++) {
            const dT = wT.channels[NT].name,
              rT = TT.channelLineOffsets[dT],
              xT = TT.decodeChannels[dT];
            if (void 0 !== xT) {
              yT.value = GT + rT;
              for (let wT = 0; wT < TT.width; wT++) {
                const NT = oT + wT * TT.outputChannels + xT;
                TT.byteArray && (TT.byteArray[NT] = TT.getter(YT, yT))
              }
            }
          }
        }
      }
    }
    Yw.DefaultOutputType = rw.HalfFloat, Yw.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Vw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(TT, wT, NT, dT, yT) {
        throw ".exr not supported in Cube."
      }
      loadData(TT, wT, NT) {
        const yT = new DataView(TT.buffer),
          rT = {
            value: 0
          },
          xT = PT(yT, rT);
        Gw(xT, yT, rT, Yw.DefaultOutputType).then((TT => {
          ow(TT, xT, yT, rT);
          const dT = xT.dataWindow.xMax - xT.dataWindow.xMin + 1,
            YT = xT.dataWindow.yMax - xT.dataWindow.yMin + 1;
          NT(dT, YT, wT.generateMipMaps, !1, (() => {
            const NT = wT.bS();
            wT.format = xT.format, wT.type = TT.textureType, wT.invertY = !1, wT._gammaSpace = !xT.linearSpace, TT.byteArray && NT._uploadDataToTextureDirectly(wT, TT.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((TT => {
          dT.b.Error("Failed to load EXR texture: ", TT)
        }))
      }
    }
    async function hw(TT) {
      const wT = new DataView(TT),
        NT = {
          value: 0
        },
        yT = PT(wT, NT);
      try {
        const TT = await Gw(yT, wT, NT, rw.Float);
        return ow(TT, yT, wT, NT), TT.byteArray ? {
          width: yT.dataWindow.xMax - yT.dataWindow.xMin + 1,
          height: yT.dataWindow.yMax - yT.dataWindow.yMin + 1,
          data: new Float32Array(TT.byteArray)
        } : (dT.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (rT) {
        dT.b.Error("Failed to load EXR data: ", rT)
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
for (const TT in modules) Object.freeze(modules[TT]);