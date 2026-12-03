export const id = 668;
export const ids = [668];
export const modules = {
  56920: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ReadExrDataAsync: () => ou,
      _ExrTextureLoader: () => Au
    });
    var tU = FU(42047),
      aU = FU(40429),
      gU = FU(43832);
    const pU = 4,
      nU = 4,
      NU = 1,
      dU = 2,
      AU = 8,
      oU = 65536,
      WU = oU >> 3,
      KU = 14,
      xU = 65537,
      LU = 1 << KU,
      eU = LU - 1,
      bU = 59,
      qU = 63,
      CU = 2 + qU - bU;
    var vU, iU;

    function sU(UU, uU) {
      const FU = new Uint8Array(UU);
      let tU = 0;
      for (; 0 != FU[uU.value + tU];) tU += 1;
      const aU = (new TextDecoder).decode(FU.slice(uU.value, uU.value + tU));
      return uU.value = uU.value + tU + 1, aU
    }

    function GU(UU, uU) {
      const FU = UU.getInt32(uU.value, !0);
      return uU.value += pU, FU
    }

    function PU(UU, uU) {
      const FU = UU.getUint32(uU.value, !0);
      return uU.value += pU, FU
    }

    function hU(UU, uU) {
      const FU = UU.getUint8(uU.value);
      return uU.value += NU, FU
    }

    function EU(UU, uU) {
      const FU = UU.getUint16(uU.value, !0);
      return uU.value += dU, FU
    }

    function yU(UU, uU) {
      const FU = UU[uU.value];
      return uU.value += NU, FU
    }

    function cU(UU, uU) {
      let FU;
      return FU = "getBigInt64" in DataView.prototype ? Number(UU.getBigInt64(uU.value, !0)) : UU.getUint32(uU.value + 4, !0) + Number(UU.getUint32(uU.value, !0) << 32), uU.value += AU, FU
    }

    function zU(UU, uU) {
      const FU = UU.getFloat32(uU.value, !0);
      return uU.value += nU, FU
    }

    function JU(UU, uU) {
      return (0, gU.b)(EU(UU, uU))
    }

    function SU(UU, uU) {
      return (0, gU.j)((0, aU.Clamp)(zU(UU, uU), -gU.f, gU.f))
    }

    function ZU(UU, uU, FU, tU) {
      switch (FU) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(UU, uU, FU) {
            const tU = (new TextDecoder).decode(new Uint8Array(UU).slice(uU.value, uU.value + FU));
            return uU.value = uU.value + FU, tU
          }(UU.buffer, uU, tU);
        case "chlist":
          return function(UU, uU, FU) {
            const tU = uU.value,
              aU = [];
            for (; uU.value < tU + FU - 1;) {
              const FU = sU(UU.buffer, uU),
                tU = GU(UU, uU),
                gU = hU(UU, uU);
              uU.value += 3;
              const pU = GU(UU, uU),
                nU = GU(UU, uU);
              aU.push({
                name: FU,
                pixelType: tU,
                pLinear: gU,
                xSampling: pU,
                ySampling: nU
              })
            }
            return uU.value += 1, aU
          }(UU, uU, tU);
        case "chromaticities":
          return function(UU, uU) {
            return {
              redX: zU(UU, uU),
              redY: zU(UU, uU),
              greenX: zU(UU, uU),
              greenY: zU(UU, uU),
              blueX: zU(UU, uU),
              blueY: zU(UU, uU),
              whiteX: zU(UU, uU),
              whiteY: zU(UU, uU)
            }
          }(UU, uU);
        case "compression":
          return function(UU, uU) {
            return hU(UU, uU)
          }(UU, uU);
        case "box2i":
          return function(UU, uU) {
            return {
              xMin: GU(UU, uU),
              yMin: GU(UU, uU),
              xMax: GU(UU, uU),
              yMax: GU(UU, uU)
            }
          }(UU, uU);
        case "lineOrder":
          return function(UU, uU) {
            const FU = hU(UU, uU);
            return iU[FU]
          }(UU, uU);
        case "float":
          return zU(UU, uU);
        case "v2f":
          return function(UU, uU) {
            return [zU(UU, uU), zU(UU, uU)]
          }(UU, uU);
        case "v3f":
          return function(UU, uU) {
            return [zU(UU, uU), zU(UU, uU), zU(UU, uU)]
          }(UU, uU);
        case "int":
          return GU(UU, uU);
        case "rational":
          return function(UU, uU) {
            return [GU(UU, uU), PU(UU, uU)]
          }(UU, uU);
        case "timecode":
          return function(UU, uU) {
            return [PU(UU, uU), PU(UU, uU)]
          }(UU, uU);
        case "preview":
          return uU.value += tU, "skipped";
        default:
          return void(uU.value += tU)
      }
    }

    function jU(UU) {
      for (let uU = 1; uU < UU.length; uU++) {
        const FU = UU[uU - 1] + UU[uU] - 128;
        UU[uU] = FU
      }
    }

    function QU(UU, uU) {
      let FU = 0,
        tU = Math.floor((UU.length + 1) / 2),
        aU = 0;
      const gU = UU.length - 1;
      for (; !(aU > gU) && (uU[aU++] = UU[FU++], !(aU > gU));) uU[aU++] = UU[tU++]
    }! function(UU) {
      UU[UU.NO_COMPRESSION = 0] = "NO_COMPRESSION", UU[UU.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", UU[UU.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", UU[UU.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", UU[UU.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", UU[UU.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(vU || (vU = {})),
    function(UU) {
      UU[UU.INCREASING_Y = 0] = "INCREASING_Y", UU[UU.DECREASING_Y = 1] = "DECREASING_Y"
    }(iU || (iU = {}));
    const rU = 20000630;

    function IU(UU, uU) {
      if (UU.getUint32(0, !0) != rU) throw new Error("Incorrect OpenEXR format");
      const FU = UU.getUint8(4),
        aU = UU.getUint8(5),
        gU = {
          singleTile: !!(2 & aU),
          longName: !!(4 & aU),
          deepFormat: !!(8 & aU),
          multiPart: !!(16 & aU)
        };
      uU.value = 8;
      const pU = {};
      let nU = !0;
      for (; nU;) {
        const FU = sU(UU.buffer, uU);
        if (FU) {
          const aU = sU(UU.buffer, uU),
            gU = ZU(UU, uU, aU, PU(UU, uU));
          void 0 === gU ? tU.c.Warn(`Unknown header attribute type ${aU}'.`) : pU[FU] = gU
        } else nU = !1
      }
      if (0 != (-5 & aU)) throw new Error("Unsupported file format");
      return {
        version: FU,
        spec: gU,
        ...pU
      }
    }
    const kU = 32768,
      BU = 65535;

    function MU(UU, uU, FU, tU, aU) {
      for (; FU < UU;) uU = uU << 8 | yU(tU, aU), FU += 8;
      return {
        l: uU >> (FU -= UU) & (1 << UU) - 1,
        c: uU,
        lc: FU
      }
    }

    function XU(UU, uU, FU, tU) {
      return {
        c: UU = UU << 8 | yU(FU, tU),
        lc: uU += 8
      }
    }

    function RU(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
      if (UU == uU) {
        if (tU < 8) {
          const UU = XU(FU, tU, aU, gU);
          FU = UU.c, tU = UU.lc
        }
        let UU = FU >> (tU -= 8);
        if (UU = new Uint8Array([UU])[0], nU.value + UU > NU) return null;
        const uU = pU[nU.value - 1];
        for (; UU-- > 0;) pU[nU.value++] = uU
      } else {
        if (!(nU.value < NU)) return null;
        pU[nU.value++] = UU
      }
      return {
        c: FU,
        lc: tU
      }
    }
    const fU = new Array(59);

    function lU(UU, uU, FU, tU, aU, gU) {
      const pU = uU;
      let nU = 0,
        NU = 0;
      for (; tU <= aU; tU++) {
        if (pU.value - uU.value > FU) return;
        let dU = MU(6, nU, NU, UU, pU);
        const AU = dU.l;
        if (nU = dU.c, NU = dU.lc, gU[tU] = AU, AU == qU) {
          if (pU.value - uU.value > FU) throw new Error("Error in HufUnpackEncTable");
          dU = MU(8, nU, NU, UU, pU);
          let AU = dU.l + CU;
          if (nU = dU.c, NU = dU.lc, tU + AU > aU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; AU--;) gU[tU++] = 0;
          tU--
        } else if (AU >= bU) {
          let UU = AU - bU + 2;
          if (tU + UU > aU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; UU--;) gU[tU++] = 0;
          tU--
        }
      }! function(UU) {
        for (let FU = 0; FU <= 58; ++FU) fU[FU] = 0;
        for (let FU = 0; FU < xU; ++FU) fU[UU[FU]] += 1;
        let uU = 0;
        for (let FU = 58; FU > 0; --FU) {
          const UU = uU + fU[FU] >> 1;
          fU[FU] = uU, uU = UU
        }
        for (let FU = 0; FU < xU; ++FU) {
          const uU = UU[FU];
          uU > 0 && (UU[FU] = uU | fU[uU]++ << 6)
        }
      }(gU)
    }

    function OU(UU) {
      return 63 & UU
    }

    function TU(UU) {
      return UU >> 6
    }

    function HU(UU, uU, FU, tU, aU, gU) {
      const pU = FU.value,
        nU = PU(uU, FU),
        NU = PU(uU, FU);
      FU.value += 4;
      const dU = PU(uU, FU);
      if (FU.value += 4, nU < 0 || nU >= xU || NU < 0 || NU >= xU) throw new Error("Wrong HUF_ENCSIZE");
      const AU = new Array(xU),
        oU = new Array(LU);
      ! function(UU) {
        for (let uU = 0; uU < LU; uU++) UU[uU] = {}, UU[uU].len = 0, UU[uU].lit = 0, UU[uU].p = null
      }(oU);
      if (lU(UU, FU, tU - (FU.value - pU), nU, NU, AU), dU > 8 * (tU - (FU.value - pU))) throw new Error("Wrong hufUncompress");
      ! function(UU, uU, FU, tU) {
        for (; uU <= FU; uU++) {
          const FU = TU(UU[uU]),
            aU = OU(UU[uU]);
          if (FU >> aU) throw new Error("Invalid table entry");
          if (aU > KU) {
            const UU = tU[FU >> aU - KU];
            if (UU.len) throw new Error("Invalid table entry");
            if (UU.lit++, UU.p) {
              const uU = UU.p;
              UU.p = new Array(UU.lit);
              for (let FU = 0; FU < UU.lit - 1; ++FU) UU.p[FU] = uU[FU]
            } else UU.p = new Array(1);
            UU.p[UU.lit - 1] = uU
          } else if (aU) {
            let UU = 0;
            for (let gU = 1 << KU - aU; gU > 0; gU--) {
              const gU = tU[(FU << KU - aU) + UU];
              if (gU.len || gU.p) throw new Error("Invalid table entry");
              gU.len = aU, gU.lit = uU, UU++
            }
          }
        }
      }(AU, nU, NU, oU),
      function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        let dU = 0,
          AU = 0;
        const oU = pU,
          WU = Math.trunc(tU.value + (aU + 7) / 8);
        for (; tU.value < WU;) {
          let aU = XU(dU, AU, FU, tU);
          for (dU = aU.c, AU = aU.lc; AU >= KU;) {
            const pU = uU[dU >> AU - KU & eU];
            if (pU.len) {
              AU -= pU.len;
              const UU = RU(pU.lit, gU, dU, AU, FU, tU, nU, NU, oU);
              UU && (dU = UU.c, AU = UU.lc)
            } else {
              if (!pU.p) throw new Error("hufDecode issues");
              let uU;
              for (uU = 0; uU < pU.lit; uU++) {
                const KU = OU(UU[pU.p[uU]]);
                for (; AU < KU && tU.value < WU;) aU = XU(dU, AU, FU, tU), dU = aU.c, AU = aU.lc;
                if (AU >= KU && TU(UU[pU.p[uU]]) == (dU >> AU - KU & (1 << KU) - 1)) {
                  AU -= KU;
                  const UU = RU(pU.p[uU], gU, dU, AU, FU, tU, nU, NU, oU);
                  UU && (dU = UU.c, AU = UU.lc);
                  break
                }
              }
              if (uU == pU.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const xU = 8 - aU & 7;
        for (dU >>= xU, AU -= xU; AU > 0;) {
          const UU = uU[dU << KU - AU & eU];
          if (!UU.len) throw new Error("HufDecode issues");
          {
            AU -= UU.len;
            const uU = RU(UU.lit, gU, dU, AU, FU, tU, nU, NU, oU);
            uU && (dU = uU.c, AU = uU.lc)
          }
        }
      }(AU, oU, UU, FU, dU, NU, gU, aU, {
        value: 0
      })
    }

    function mU(UU) {
      return 65535 & UU
    }

    function wU(UU) {
      const uU = mU(UU);
      return uU > 32767 ? uU - 65536 : uU
    }

    function YU(UU, uU) {
      const FU = wU(UU),
        tU = wU(uU),
        aU = FU + (1 & tU) + (tU >> 1);
      return {
        a: aU,
        b: aU - tU
      }
    }

    function VU(UU, uU) {
      const FU = mU(UU),
        tU = mU(uU),
        aU = FU - (tU >> 1) & BU;
      return {
        a: tU + aU - kU & BU,
        b: aU
      }
    }

    function DU(UU, uU, FU, tU, aU, gU, pU) {
      const nU = pU < 16384,
        NU = FU > aU ? aU : FU;
      let dU, AU, oU = 1;
      for (; oU <= NU;) oU <<= 1;
      for (oU >>= 1, dU = oU, oU >>= 1; oU >= 1;) {
        AU = 0;
        const pU = AU + gU * (aU - dU),
          NU = gU * oU,
          WU = gU * dU,
          KU = tU * oU,
          xU = tU * dU;
        let LU, eU, bU, qU;
        for (; AU <= pU; AU += WU) {
          let aU = AU;
          const gU = AU + tU * (FU - dU);
          for (; aU <= gU; aU += xU) {
            const FU = aU + KU,
              tU = aU + NU,
              gU = tU + KU;
            if (nU) {
              let pU = YU(UU[aU + uU], UU[tU + uU]);
              LU = pU.a, bU = pU.b, pU = YU(UU[FU + uU], UU[gU + uU]), eU = pU.a, qU = pU.b, pU = YU(LU, eU), UU[aU + uU] = pU.a, UU[FU + uU] = pU.b, pU = YU(bU, qU), UU[tU + uU] = pU.a, UU[gU + uU] = pU.b
            } else {
              let pU = VU(UU[aU + uU], UU[tU + uU]);
              LU = pU.a, bU = pU.b, pU = VU(UU[FU + uU], UU[gU + uU]), eU = pU.a, qU = pU.b, pU = VU(LU, eU), UU[aU + uU] = pU.a, UU[FU + uU] = pU.b, pU = VU(bU, qU), UU[tU + uU] = pU.a, UU[gU + uU] = pU.b
            }
          }
          if (FU & oU) {
            const FU = aU + NU;
            let tU;
            tU = nU ? YU(UU[aU + uU], UU[FU + uU]) : VU(UU[aU + uU], UU[FU + uU]), LU = tU.a, UU[FU + uU] = tU.b, UU[aU + uU] = LU
          }
        }
        if (aU & oU) {
          let aU = AU;
          const gU = AU + tU * (FU - dU);
          for (; aU <= gU; aU += xU) {
            const FU = aU + KU;
            let tU;
            tU = nU ? YU(UU[aU + uU], UU[FU + uU]) : VU(UU[aU + uU], UU[FU + uU]), LU = tU.a, UU[FU + uU] = tU.b, UU[aU + uU] = LU
          }
        }
        dU = oU, oU >>= 1
      }
      return AU
    }

    function Uu(UU) {
      return new DataView(UU.array.buffer, UU.offset.value, UU.size)
    }

    function uu(UU) {
      const uU = UU.viewer.buffer.slice(UU.offset.value, UU.offset.value + UU.size),
        FU = new Uint8Array(function(UU) {
          let uU = UU.byteLength;
          const FU = [];
          let tU = 0;
          const aU = new DataView(UU);
          for (; uU > 0;) {
            const UU = aU.getInt8(tU++);
            if (UU < 0) {
              const gU = -UU;
              uU -= gU + 1;
              for (let UU = 0; UU < gU; UU++) FU.push(aU.getUint8(tU++))
            } else {
              const gU = UU;
              uU -= 2;
              const pU = aU.getUint8(tU++);
              for (let UU = 0; UU < gU + 1; UU++) FU.push(pU)
            }
          }
          return FU
        }(uU)),
        tU = new Uint8Array(FU.length);
      return jU(FU), QU(FU, tU), new DataView(tU.buffer)
    }

    function Fu(UU) {
      const uU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        FU = fflate.unzlibSync(uU),
        tU = new Uint8Array(FU.length);
      return jU(FU), QU(FU, tU), new DataView(tU.buffer)
    }

    function tu(UU) {
      const uU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        FU = fflate.unzlibSync(uU),
        tU = UU.lines * UU.channels * UU.width,
        aU = 1 == UU.type ? new Uint16Array(tU) : new Uint32Array(tU);
      let gU = 0,
        pU = 0;
      const nU = new Array(4);
      for (let NU = 0; NU < UU.lines; NU++)
        for (let uU = 0; uU < UU.channels; uU++) {
          let uU = 0;
          switch (UU.type) {
            case 1:
              nU[0] = gU, nU[1] = nU[0] + UU.width, gU = nU[1] + UU.width;
              for (let tU = 0; tU < UU.width; ++tU) {
                uU += FU[nU[0]++] << 8 | FU[nU[1]++], aU[pU] = uU, pU++
              }
              break;
            case 2:
              nU[0] = gU, nU[1] = nU[0] + UU.width, nU[2] = nU[1] + UU.width, gU = nU[2] + UU.width;
              for (let tU = 0; tU < UU.width; ++tU) {
                uU += FU[nU[0]++] << 24 | FU[nU[1]++] << 16 | FU[nU[2]++] << 8, aU[pU] = uU, pU++
              }
          }
        }
      return new DataView(aU.buffer)
    }

    function au(UU) {
      const uU = UU.viewer,
        FU = {
          value: UU.offset.value
        },
        tU = new Uint16Array(UU.width * UU.scanlineBlockSize * (UU.channels * UU.type)),
        aU = new Uint8Array(WU);
      let gU = 0;
      const pU = new Array(UU.channels);
      for (let dU = 0; dU < UU.channels; dU++) pU[dU] = {}, pU[dU].start = gU, pU[dU].end = pU[dU].start, pU[dU].nx = UU.width, pU[dU].ny = UU.lines, pU[dU].size = UU.type, gU += pU[dU].nx * pU[dU].ny * pU[dU].size;
      const nU = EU(uU, FU),
        NU = EU(uU, FU);
      if (NU >= WU) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (nU <= NU)
        for (let dU = 0; dU < NU - nU + 1; dU++) aU[dU + nU] = hU(uU, FU);
      const AU = new Uint16Array(oU),
        KU = function(UU, uU) {
          let FU = 0;
          for (let aU = 0; aU < oU; ++aU)(0 == aU || UU[aU >> 3] & 1 << (7 & aU)) && (uU[FU++] = aU);
          const tU = FU - 1;
          for (; FU < oU;) uU[FU++] = 0;
          return tU
        }(aU, AU),
        xU = PU(uU, FU);
      HU(UU.array, uU, FU, xU, tU, gU);
      for (let dU = 0; dU < UU.channels; ++dU) {
        const UU = pU[dU];
        for (let uU = 0; uU < pU[dU].size; ++uU) DU(tU, UU.start + uU, UU.nx, UU.size, UU.ny, UU.nx * UU.size, KU)
      }! function(UU, uU, FU) {
        for (let tU = 0; tU < FU; ++tU) uU[tU] = UU[uU[tU]]
      }(AU, tU, gU);
      let LU = 0;
      const eU = new Uint8Array(tU.buffer.byteLength);
      for (let oU = 0; oU < UU.lines; oU++)
        for (let uU = 0; uU < UU.channels; uU++) {
          const UU = pU[uU],
            FU = UU.nx * UU.size,
            aU = new Uint8Array(tU.buffer, UU.end * dU, FU * dU);
          eU.set(aU, LU), LU += FU * dU, UU.end += FU
        }
      return new DataView(eU.buffer)
    }
    var gu, pu = FU(43859);
    ! function(UU) {
      UU[UU.Float = 0] = "Float", UU[UU.HalfFloat = 1] = "HalfFloat"
    }(gu || (gu = {}));
    class nu {}
    async function Nu(UU, uU, FU, tU) {
      const aU = {
        size: 0,
        viewer: uU,
        array: new Uint8Array(uU.buffer),
        offset: FU,
        width: UU.dataWindow.xMax - UU.dataWindow.xMin + 1,
        height: UU.dataWindow.yMax - UU.dataWindow.yMin + 1,
        channels: UU.channels.length,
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
      switch (UU.compression) {
        case vU.NO_COMPRESSION:
          aU.lines = 1, aU.uncompress = Uu;
          break;
        case vU.RLE_COMPRESSION:
          aU.lines = 1, aU.uncompress = uu;
          break;
        case vU.ZIPS_COMPRESSION:
          aU.lines = 1, aU.uncompress = Fu, await pu.i.LoadScriptAsync(nu.FFLATEUrl);
          break;
        case vU.ZIP_COMPRESSION:
          aU.lines = 16, aU.uncompress = Fu, await pu.i.LoadScriptAsync(nu.FFLATEUrl);
          break;
        case vU.PIZ_COMPRESSION:
          aU.lines = 32, aU.uncompress = au;
          break;
        case vU.PXR24_COMPRESSION:
          aU.lines = 16, aU.uncompress = tu, await pu.i.LoadScriptAsync(nu.FFLATEUrl);
          break;
        default:
          throw new Error(vU[UU.compression] + " is unsupported")
      }
      aU.scanlineBlockSize = aU.lines;
      const gU = {};
      for (const nU of UU.channels) switch (nU.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          gU[nU.name] = !0, aU.type = nU.pixelType
      }
      let pU = !1;
      if (gU.R && gU.G && gU.B && gU.A) aU.outputChannels = 4, aU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (gU.R && gU.G && gU.B) pU = !0, aU.outputChannels = 4, aU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (gU.R && gU.G) aU.outputChannels = 2, aU.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (gU.R) aU.outputChannels = 1, aU.decodeChannels = {
        R: 0
      };
      else {
        if (!gU.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        aU.outputChannels = 1, aU.decodeChannels = {
          Y: 0
        }
      }
      if (1 === aU.type) switch (tU) {
        case gu.Float:
          aU.getter = JU, aU.inputSize = dU;
          break;
        case gu.HalfFloat:
          aU.getter = EU, aU.inputSize = dU
      } else {
        if (2 !== aU.type) throw new Error("Unsupported pixelType " + aU.type + " for " + UU.compression);
        switch (tU) {
          case gu.Float:
            aU.getter = zU, aU.inputSize = nU;
            break;
          case gu.HalfFloat:
            aU.getter = SU, aU.inputSize = nU
        }
      }
      aU.blockCount = aU.height / aU.scanlineBlockSize;
      for (let nU = 0; nU < aU.blockCount; nU++) cU(uU, FU);
      const NU = aU.width * aU.height * aU.outputChannels;
      switch (tU) {
        case gu.Float:
          aU.byteArray = new Float32Array(NU), aU.textureType = 1, pU && aU.byteArray.fill(1, 0, NU);
          break;
        case gu.HalfFloat:
          aU.byteArray = new Uint16Array(NU), aU.textureType = 2, pU && aU.byteArray.fill(15360, 0, NU);
          break;
        default:
          throw new Error("Unsupported type: " + tU)
      }
      let AU = 0;
      for (const nU of UU.channels) void 0 !== aU.decodeChannels[nU.name] && (aU.channelLineOffsets[nU.name] = AU * aU.width), AU += 2 * nU.pixelType;
      return aU.bytesPerLine = aU.width * AU, aU.outLineWidth = aU.width * aU.outputChannels, "INCREASING_Y" === UU.lineOrder ? aU.scanOrder = UU => UU : aU.scanOrder = UU => aU.height - 1 - UU, 4 == aU.outputChannels ? (aU.format = 5, aU.linearSpace = !0) : (aU.format = 6, aU.linearSpace = !1), aU
    }

    function du(UU, uU, FU, tU) {
      const aU = {
        value: 0
      };
      for (let gU = 0; gU < UU.height / UU.scanlineBlockSize; gU++) {
        const pU = GU(FU, tU) - uU.dataWindow.yMin;
        UU.size = PU(FU, tU), UU.lines = pU + UU.scanlineBlockSize > UU.height ? UU.height - pU : UU.scanlineBlockSize;
        const nU = UU.size < UU.lines * UU.bytesPerLine && UU.uncompress ? UU.uncompress(UU) : Uu(UU);
        tU.value += UU.size;
        for (let FU = 0; FU < UU.scanlineBlockSize; FU++) {
          const tU = gU * UU.scanlineBlockSize,
            pU = FU + UU.scanOrder(tU);
          if (pU >= UU.height) continue;
          const NU = FU * UU.bytesPerLine,
            dU = (UU.height - 1 - pU) * UU.outLineWidth;
          for (let FU = 0; FU < UU.channels; FU++) {
            const tU = uU.channels[FU].name,
              gU = UU.channelLineOffsets[tU],
              pU = UU.decodeChannels[tU];
            if (void 0 !== pU) {
              aU.value = NU + gU;
              for (let uU = 0; uU < UU.width; uU++) {
                const FU = dU + uU * UU.outputChannels + pU;
                UU.byteArray && (UU.byteArray[FU] = UU.getter(nU, aU))
              }
            }
          }
        }
      }
    }
    nu.DefaultOutputType = gu.HalfFloat, nu.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Au {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, uU, FU, tU, aU) {
        throw ".exr not supported in Cube."
      }
      loadData(UU, uU, FU) {
        const aU = new DataView(UU.buffer),
          gU = {
            value: 0
          },
          pU = IU(aU, gU);
        Nu(pU, aU, gU, nu.DefaultOutputType).then((UU => {
          du(UU, pU, aU, gU);
          const tU = pU.dataWindow.xMax - pU.dataWindow.xMin + 1,
            nU = pU.dataWindow.yMax - pU.dataWindow.yMin + 1;
          FU(tU, nU, uU.generateMipMaps, !1, (() => {
            const FU = uU.uL();
            uU.format = pU.format, uU.type = UU.textureType, uU.invertY = !1, uU._gammaSpace = !pU.linearSpace, UU.byteArray && FU._uploadDataToTextureDirectly(uU, UU.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((UU => {
          tU.c.Error("Failed to load EXR texture: ", UU)
        }))
      }
    }
    async function ou(UU) {
      const uU = new DataView(UU),
        FU = {
          value: 0
        },
        aU = IU(uU, FU);
      try {
        const UU = await Nu(aU, uU, FU, gu.Float);
        return du(UU, aU, uU, FU), UU.byteArray ? {
          width: aU.dataWindow.xMax - aU.dataWindow.xMin + 1,
          height: aU.dataWindow.yMax - aU.dataWindow.yMin + 1,
          data: new Float32Array(UU.byteArray)
        } : (tU.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (gU) {
        tU.c.Error("Failed to load EXR data: ", gU)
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
for (const UU in modules) Object.freeze(modules[UU]);