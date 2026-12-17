export const id = 384;
export const ids = [384];
export const modules = {
  56348: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ReadExrDataAsync: () => uj,
      _ExrTextureLoader: () => qj
    });
    var nU = eU(43397),
      FU = eU(43562),
      OU = eU(43644);
    const pU = 4,
      KU = 4,
      TU = 1,
      wU = 2,
      qU = 8,
      uU = 65536,
      AU = uU >> 3,
      lU = 14,
      JU = 65537,
      WU = 1 << lU,
      aU = WU - 1,
      zU = 59,
      fU = 63,
      tU = 2 + fU - zU;
    var HU, DU;

    function RU(UU, jU) {
      const eU = new Uint8Array(UU);
      let nU = 0;
      for (; 0 != eU[jU.value + nU];) nU += 1;
      const FU = (new TextDecoder).decode(eU.slice(jU.value, jU.value + nU));
      return jU.value = jU.value + nU + 1, FU
    }

    function LU(UU, jU) {
      const eU = UU.getInt32(jU.value, !0);
      return jU.value += pU, eU
    }

    function SU(UU, jU) {
      const eU = UU.getUint32(jU.value, !0);
      return jU.value += pU, eU
    }

    function cU(UU, jU) {
      const eU = UU.getUint8(jU.value);
      return jU.value += TU, eU
    }

    function NU(UU, jU) {
      const eU = UU.getUint16(jU.value, !0);
      return jU.value += wU, eU
    }

    function XU(UU, jU) {
      const eU = UU[jU.value];
      return jU.value += TU, eU
    }

    function oU(UU, jU) {
      let eU;
      return eU = "getBigInt64" in DataView.prototype ? Number(UU.getBigInt64(jU.value, !0)) : UU.getUint32(jU.value + 4, !0) + Number(UU.getUint32(jU.value, !0) << 32), jU.value += qU, eU
    }

    function EU(UU, jU) {
      const eU = UU.getFloat32(jU.value, !0);
      return jU.value += KU, eU
    }

    function BU(UU, jU) {
      return (0, OU.b)(NU(UU, jU))
    }

    function ZU(UU, jU) {
      return (0, OU.f)((0, FU.e)(EU(UU, jU), -OU.c, OU.c))
    }

    function rU(UU, jU, eU, nU) {
      switch (eU) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(UU, jU, eU) {
            const nU = (new TextDecoder).decode(new Uint8Array(UU).slice(jU.value, jU.value + eU));
            return jU.value = jU.value + eU, nU
          }(UU.buffer, jU, nU);
        case "chlist":
          return function(UU, jU, eU) {
            const nU = jU.value,
              FU = [];
            for (; jU.value < nU + eU - 1;) {
              const eU = RU(UU.buffer, jU),
                nU = LU(UU, jU),
                OU = cU(UU, jU);
              jU.value += 3;
              const pU = LU(UU, jU),
                KU = LU(UU, jU);
              FU.push({
                name: eU,
                pixelType: nU,
                pLinear: OU,
                xSampling: pU,
                ySampling: KU
              })
            }
            return jU.value += 1, FU
          }(UU, jU, nU);
        case "chromaticities":
          return function(UU, jU) {
            return {
              redX: EU(UU, jU),
              redY: EU(UU, jU),
              greenX: EU(UU, jU),
              greenY: EU(UU, jU),
              blueX: EU(UU, jU),
              blueY: EU(UU, jU),
              whiteX: EU(UU, jU),
              whiteY: EU(UU, jU)
            }
          }(UU, jU);
        case "compression":
          return function(UU, jU) {
            return cU(UU, jU)
          }(UU, jU);
        case "box2i":
          return function(UU, jU) {
            return {
              xMin: LU(UU, jU),
              yMin: LU(UU, jU),
              xMax: LU(UU, jU),
              yMax: LU(UU, jU)
            }
          }(UU, jU);
        case "lineOrder":
          return function(UU, jU) {
            const eU = cU(UU, jU);
            return DU[eU]
          }(UU, jU);
        case "float":
          return EU(UU, jU);
        case "v2f":
          return function(UU, jU) {
            return [EU(UU, jU), EU(UU, jU)]
          }(UU, jU);
        case "v3f":
          return function(UU, jU) {
            return [EU(UU, jU), EU(UU, jU), EU(UU, jU)]
          }(UU, jU);
        case "int":
          return LU(UU, jU);
        case "rational":
          return function(UU, jU) {
            return [LU(UU, jU), SU(UU, jU)]
          }(UU, jU);
        case "timecode":
          return function(UU, jU) {
            return [SU(UU, jU), SU(UU, jU)]
          }(UU, jU);
        case "preview":
          return jU.value += nU, "skipped";
        default:
          return void(jU.value += nU)
      }
    }

    function YU(UU) {
      for (let jU = 1; jU < UU.length; jU++) {
        const eU = UU[jU - 1] + UU[jU] - 128;
        UU[jU] = eU
      }
    }

    function IU(UU, jU) {
      let eU = 0,
        nU = Math.floor((UU.length + 1) / 2),
        FU = 0;
      const OU = UU.length - 1;
      for (; !(FU > OU) && (jU[FU++] = UU[eU++], !(FU > OU));) jU[FU++] = UU[nU++]
    }! function(UU) {
      UU[UU.NO_COMPRESSION = 0] = "NO_COMPRESSION", UU[UU.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", UU[UU.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", UU[UU.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", UU[UU.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", UU[UU.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(HU || (HU = {})),
    function(UU) {
      UU[UU.INCREASING_Y = 0] = "INCREASING_Y", UU[UU.DECREASING_Y = 1] = "DECREASING_Y"
    }(DU || (DU = {}));
    const GU = 20000630;

    function hU(UU, jU) {
      if (UU.getUint32(0, !0) != GU) throw new Error("Incorrect OpenEXR format");
      const eU = UU.getUint8(4),
        FU = UU.getUint8(5),
        OU = {
          singleTile: !!(2 & FU),
          longName: !!(4 & FU),
          deepFormat: !!(8 & FU),
          multiPart: !!(16 & FU)
        };
      jU.value = 8;
      const pU = {};
      let KU = !0;
      for (; KU;) {
        const eU = RU(UU.buffer, jU);
        if (eU) {
          const FU = RU(UU.buffer, jU),
            OU = rU(UU, jU, FU, SU(UU, jU));
          void 0 === OU ? nU.d.Warn(`Unknown header attribute type ${FU}'.`) : pU[eU] = OU
        } else KU = !1
      }
      if (0 != (-5 & FU)) throw new Error("Unsupported file format");
      return {
        version: eU,
        spec: OU,
        ...pU
      }
    }
    const VU = 32768,
      yU = 65535;

    function iU(UU, jU, eU, nU, FU) {
      for (; eU < UU;) jU = jU << 8 | XU(nU, FU), eU += 8;
      return {
        l: jU >> (eU -= UU) & (1 << UU) - 1,
        c: jU,
        lc: eU
      }
    }

    function gU(UU, jU, eU, nU) {
      return {
        c: UU = UU << 8 | XU(eU, nU),
        lc: jU += 8
      }
    }

    function QU(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
      if (UU == jU) {
        if (nU < 8) {
          const UU = gU(eU, nU, FU, OU);
          eU = UU.c, nU = UU.lc
        }
        let UU = eU >> (nU -= 8);
        if (UU = new Uint8Array([UU])[0], KU.value + UU > TU) return null;
        const jU = pU[KU.value - 1];
        for (; UU-- > 0;) pU[KU.value++] = jU
      } else {
        if (!(KU.value < TU)) return null;
        pU[KU.value++] = UU
      }
      return {
        c: eU,
        lc: nU
      }
    }
    const CU = new Array(59);

    function mU(UU, jU, eU, nU, FU, OU) {
      const pU = jU;
      let KU = 0,
        TU = 0;
      for (; nU <= FU; nU++) {
        if (pU.value - jU.value > eU) return;
        let wU = iU(6, KU, TU, UU, pU);
        const qU = wU.l;
        if (KU = wU.c, TU = wU.lc, OU[nU] = qU, qU == fU) {
          if (pU.value - jU.value > eU) throw new Error("Error in HufUnpackEncTable");
          wU = iU(8, KU, TU, UU, pU);
          let qU = wU.l + tU;
          if (KU = wU.c, TU = wU.lc, nU + qU > FU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; qU--;) OU[nU++] = 0;
          nU--
        } else if (qU >= zU) {
          let UU = qU - zU + 2;
          if (nU + UU > FU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; UU--;) OU[nU++] = 0;
          nU--
        }
      }! function(UU) {
        for (let eU = 0; eU <= 58; ++eU) CU[eU] = 0;
        for (let eU = 0; eU < JU; ++eU) CU[UU[eU]] += 1;
        let jU = 0;
        for (let eU = 58; eU > 0; --eU) {
          const UU = jU + CU[eU] >> 1;
          CU[eU] = jU, jU = UU
        }
        for (let eU = 0; eU < JU; ++eU) {
          const jU = UU[eU];
          jU > 0 && (UU[eU] = jU | CU[jU]++ << 6)
        }
      }(OU)
    }

    function kU(UU) {
      return 63 & UU
    }

    function sU(UU) {
      return UU >> 6
    }

    function bU(UU, jU, eU, nU, FU, OU) {
      const pU = eU.value,
        KU = SU(jU, eU),
        TU = SU(jU, eU);
      eU.value += 4;
      const wU = SU(jU, eU);
      if (eU.value += 4, KU < 0 || KU >= JU || TU < 0 || TU >= JU) throw new Error("Wrong HUF_ENCSIZE");
      const qU = new Array(JU),
        uU = new Array(WU);
      ! function(UU) {
        for (let jU = 0; jU < WU; jU++) UU[jU] = {}, UU[jU].len = 0, UU[jU].lit = 0, UU[jU].p = null
      }(uU);
      if (mU(UU, eU, nU - (eU.value - pU), KU, TU, qU), wU > 8 * (nU - (eU.value - pU))) throw new Error("Wrong hufUncompress");
      ! function(UU, jU, eU, nU) {
        for (; jU <= eU; jU++) {
          const eU = sU(UU[jU]),
            FU = kU(UU[jU]);
          if (eU >> FU) throw new Error("Invalid table entry");
          if (FU > lU) {
            const UU = nU[eU >> FU - lU];
            if (UU.len) throw new Error("Invalid table entry");
            if (UU.lit++, UU.p) {
              const jU = UU.p;
              UU.p = new Array(UU.lit);
              for (let eU = 0; eU < UU.lit - 1; ++eU) UU.p[eU] = jU[eU]
            } else UU.p = new Array(1);
            UU.p[UU.lit - 1] = jU
          } else if (FU) {
            let UU = 0;
            for (let OU = 1 << lU - FU; OU > 0; OU--) {
              const OU = nU[(eU << lU - FU) + UU];
              if (OU.len || OU.p) throw new Error("Invalid table entry");
              OU.len = FU, OU.lit = jU, UU++
            }
          }
        }
      }(qU, KU, TU, uU),
      function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        let wU = 0,
          qU = 0;
        const uU = pU,
          AU = Math.trunc(nU.value + (FU + 7) / 8);
        for (; nU.value < AU;) {
          let FU = gU(wU, qU, eU, nU);
          for (wU = FU.c, qU = FU.lc; qU >= lU;) {
            const pU = jU[wU >> qU - lU & aU];
            if (pU.len) {
              qU -= pU.len;
              const UU = QU(pU.lit, OU, wU, qU, eU, nU, KU, TU, uU);
              UU && (wU = UU.c, qU = UU.lc)
            } else {
              if (!pU.p) throw new Error("hufDecode issues");
              let jU;
              for (jU = 0; jU < pU.lit; jU++) {
                const lU = kU(UU[pU.p[jU]]);
                for (; qU < lU && nU.value < AU;) FU = gU(wU, qU, eU, nU), wU = FU.c, qU = FU.lc;
                if (qU >= lU && sU(UU[pU.p[jU]]) == (wU >> qU - lU & (1 << lU) - 1)) {
                  qU -= lU;
                  const UU = QU(pU.p[jU], OU, wU, qU, eU, nU, KU, TU, uU);
                  UU && (wU = UU.c, qU = UU.lc);
                  break
                }
              }
              if (jU == pU.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const JU = 8 - FU & 7;
        for (wU >>= JU, qU -= JU; qU > 0;) {
          const UU = jU[wU << lU - qU & aU];
          if (!UU.len) throw new Error("HufDecode issues");
          {
            qU -= UU.len;
            const jU = QU(UU.lit, OU, wU, qU, eU, nU, KU, TU, uU);
            jU && (wU = jU.c, qU = jU.lc)
          }
        }
      }(qU, uU, UU, eU, wU, TU, OU, FU, {
        value: 0
      })
    }

    function MU(UU) {
      return 65535 & UU
    }

    function xU(UU) {
      const jU = MU(UU);
      return jU > 32767 ? jU - 65536 : jU
    }

    function vU(UU, jU) {
      const eU = xU(UU),
        nU = xU(jU),
        FU = eU + (1 & nU) + (nU >> 1);
      return {
        a: FU,
        b: FU - nU
      }
    }

    function PU(UU, jU) {
      const eU = MU(UU),
        nU = MU(jU),
        FU = eU - (nU >> 1) & yU;
      return {
        a: nU + FU - VU & yU,
        b: FU
      }
    }

    function dU(UU, jU, eU, nU, FU, OU, pU) {
      const KU = pU < 16384,
        TU = eU > FU ? FU : eU;
      let wU, qU, uU = 1;
      for (; uU <= TU;) uU <<= 1;
      for (uU >>= 1, wU = uU, uU >>= 1; uU >= 1;) {
        qU = 0;
        const pU = qU + OU * (FU - wU),
          TU = OU * uU,
          AU = OU * wU,
          lU = nU * uU,
          JU = nU * wU;
        let WU, aU, zU, fU;
        for (; qU <= pU; qU += AU) {
          let FU = qU;
          const OU = qU + nU * (eU - wU);
          for (; FU <= OU; FU += JU) {
            const eU = FU + lU,
              nU = FU + TU,
              OU = nU + lU;
            if (KU) {
              let pU = vU(UU[FU + jU], UU[nU + jU]);
              WU = pU.a, zU = pU.b, pU = vU(UU[eU + jU], UU[OU + jU]), aU = pU.a, fU = pU.b, pU = vU(WU, aU), UU[FU + jU] = pU.a, UU[eU + jU] = pU.b, pU = vU(zU, fU), UU[nU + jU] = pU.a, UU[OU + jU] = pU.b
            } else {
              let pU = PU(UU[FU + jU], UU[nU + jU]);
              WU = pU.a, zU = pU.b, pU = PU(UU[eU + jU], UU[OU + jU]), aU = pU.a, fU = pU.b, pU = PU(WU, aU), UU[FU + jU] = pU.a, UU[eU + jU] = pU.b, pU = PU(zU, fU), UU[nU + jU] = pU.a, UU[OU + jU] = pU.b
            }
          }
          if (eU & uU) {
            const eU = FU + TU;
            let nU;
            nU = KU ? vU(UU[FU + jU], UU[eU + jU]) : PU(UU[FU + jU], UU[eU + jU]), WU = nU.a, UU[eU + jU] = nU.b, UU[FU + jU] = WU
          }
        }
        if (FU & uU) {
          let FU = qU;
          const OU = qU + nU * (eU - wU);
          for (; FU <= OU; FU += JU) {
            const eU = FU + lU;
            let nU;
            nU = KU ? vU(UU[FU + jU], UU[eU + jU]) : PU(UU[FU + jU], UU[eU + jU]), WU = nU.a, UU[eU + jU] = nU.b, UU[FU + jU] = WU
          }
        }
        wU = uU, uU >>= 1
      }
      return qU
    }

    function Uj(UU) {
      return new DataView(UU.array.buffer, UU.offset.value, UU.size)
    }

    function jj(UU) {
      const jU = UU.viewer.buffer.slice(UU.offset.value, UU.offset.value + UU.size),
        eU = new Uint8Array(function(UU) {
          let jU = UU.byteLength;
          const eU = [];
          let nU = 0;
          const FU = new DataView(UU);
          for (; jU > 0;) {
            const UU = FU.getInt8(nU++);
            if (UU < 0) {
              const OU = -UU;
              jU -= OU + 1;
              for (let UU = 0; UU < OU; UU++) eU.push(FU.getUint8(nU++))
            } else {
              const OU = UU;
              jU -= 2;
              const pU = FU.getUint8(nU++);
              for (let UU = 0; UU < OU + 1; UU++) eU.push(pU)
            }
          }
          return eU
        }(jU)),
        nU = new Uint8Array(eU.length);
      return YU(eU), IU(eU, nU), new DataView(nU.buffer)
    }

    function ej(UU) {
      const jU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        eU = fflate.unzlibSync(jU),
        nU = new Uint8Array(eU.length);
      return YU(eU), IU(eU, nU), new DataView(nU.buffer)
    }

    function nj(UU) {
      const jU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        eU = fflate.unzlibSync(jU),
        nU = UU.lines * UU.channels * UU.width,
        FU = 1 == UU.type ? new Uint16Array(nU) : new Uint32Array(nU);
      let OU = 0,
        pU = 0;
      const KU = new Array(4);
      for (let TU = 0; TU < UU.lines; TU++)
        for (let jU = 0; jU < UU.channels; jU++) {
          let jU = 0;
          switch (UU.type) {
            case 1:
              KU[0] = OU, KU[1] = KU[0] + UU.width, OU = KU[1] + UU.width;
              for (let nU = 0; nU < UU.width; ++nU) {
                jU += eU[KU[0]++] << 8 | eU[KU[1]++], FU[pU] = jU, pU++
              }
              break;
            case 2:
              KU[0] = OU, KU[1] = KU[0] + UU.width, KU[2] = KU[1] + UU.width, OU = KU[2] + UU.width;
              for (let nU = 0; nU < UU.width; ++nU) {
                jU += eU[KU[0]++] << 24 | eU[KU[1]++] << 16 | eU[KU[2]++] << 8, FU[pU] = jU, pU++
              }
          }
        }
      return new DataView(FU.buffer)
    }

    function Fj(UU) {
      const jU = UU.viewer,
        eU = {
          value: UU.offset.value
        },
        nU = new Uint16Array(UU.width * UU.scanlineBlockSize * (UU.channels * UU.type)),
        FU = new Uint8Array(AU);
      let OU = 0;
      const pU = new Array(UU.channels);
      for (let wU = 0; wU < UU.channels; wU++) pU[wU] = {}, pU[wU].start = OU, pU[wU].end = pU[wU].start, pU[wU].nx = UU.width, pU[wU].ny = UU.lines, pU[wU].size = UU.type, OU += pU[wU].nx * pU[wU].ny * pU[wU].size;
      const KU = NU(jU, eU),
        TU = NU(jU, eU);
      if (TU >= AU) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (KU <= TU)
        for (let wU = 0; wU < TU - KU + 1; wU++) FU[wU + KU] = cU(jU, eU);
      const qU = new Uint16Array(uU),
        lU = function(UU, jU) {
          let eU = 0;
          for (let FU = 0; FU < uU; ++FU)(0 == FU || UU[FU >> 3] & 1 << (7 & FU)) && (jU[eU++] = FU);
          const nU = eU - 1;
          for (; eU < uU;) jU[eU++] = 0;
          return nU
        }(FU, qU),
        JU = SU(jU, eU);
      bU(UU.array, jU, eU, JU, nU, OU);
      for (let wU = 0; wU < UU.channels; ++wU) {
        const UU = pU[wU];
        for (let jU = 0; jU < pU[wU].size; ++jU) dU(nU, UU.start + jU, UU.nx, UU.size, UU.ny, UU.nx * UU.size, lU)
      }! function(UU, jU, eU) {
        for (let nU = 0; nU < eU; ++nU) jU[nU] = UU[jU[nU]]
      }(qU, nU, OU);
      let WU = 0;
      const aU = new Uint8Array(nU.buffer.byteLength);
      for (let uU = 0; uU < UU.lines; uU++)
        for (let jU = 0; jU < UU.channels; jU++) {
          const UU = pU[jU],
            eU = UU.nx * UU.size,
            FU = new Uint8Array(nU.buffer, UU.end * wU, eU * wU);
          aU.set(FU, WU), WU += eU * wU, UU.end += eU
        }
      return new DataView(aU.buffer)
    }
    var Oj, pj = eU(43673);
    ! function(UU) {
      UU[UU.Float = 0] = "Float", UU[UU.HalfFloat = 1] = "HalfFloat"
    }(Oj || (Oj = {}));
    class Kj {}
    async function Tj(UU, jU, eU, nU) {
      const FU = {
        size: 0,
        viewer: jU,
        array: new Uint8Array(jU.buffer),
        offset: eU,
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
        case HU.NO_COMPRESSION:
          FU.lines = 1, FU.uncompress = Uj;
          break;
        case HU.RLE_COMPRESSION:
          FU.lines = 1, FU.uncompress = jj;
          break;
        case HU.ZIPS_COMPRESSION:
          FU.lines = 1, FU.uncompress = ej, await pj.f.LoadScriptAsync(Kj.FFLATEUrl);
          break;
        case HU.ZIP_COMPRESSION:
          FU.lines = 16, FU.uncompress = ej, await pj.f.LoadScriptAsync(Kj.FFLATEUrl);
          break;
        case HU.PIZ_COMPRESSION:
          FU.lines = 32, FU.uncompress = Fj;
          break;
        case HU.PXR24_COMPRESSION:
          FU.lines = 16, FU.uncompress = nj, await pj.f.LoadScriptAsync(Kj.FFLATEUrl);
          break;
        default:
          throw new Error(HU[UU.compression] + " is unsupported")
      }
      FU.scanlineBlockSize = FU.lines;
      const OU = {};
      for (const KU of UU.channels) switch (KU.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          OU[KU.name] = !0, FU.type = KU.pixelType
      }
      let pU = !1;
      if (OU.R && OU.G && OU.B && OU.A) FU.outputChannels = 4, FU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (OU.R && OU.G && OU.B) pU = !0, FU.outputChannels = 4, FU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (OU.R && OU.G) FU.outputChannels = 2, FU.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (OU.R) FU.outputChannels = 1, FU.decodeChannels = {
        R: 0
      };
      else {
        if (!OU.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        FU.outputChannels = 1, FU.decodeChannels = {
          Y: 0
        }
      }
      if (1 === FU.type) switch (nU) {
        case Oj.Float:
          FU.getter = BU, FU.inputSize = wU;
          break;
        case Oj.HalfFloat:
          FU.getter = NU, FU.inputSize = wU
      } else {
        if (2 !== FU.type) throw new Error("Unsupported pixelType " + FU.type + " for " + UU.compression);
        switch (nU) {
          case Oj.Float:
            FU.getter = EU, FU.inputSize = KU;
            break;
          case Oj.HalfFloat:
            FU.getter = ZU, FU.inputSize = KU
        }
      }
      FU.blockCount = FU.height / FU.scanlineBlockSize;
      for (let KU = 0; KU < FU.blockCount; KU++) oU(jU, eU);
      const TU = FU.width * FU.height * FU.outputChannels;
      switch (nU) {
        case Oj.Float:
          FU.byteArray = new Float32Array(TU), FU.textureType = 1, pU && FU.byteArray.fill(1, 0, TU);
          break;
        case Oj.HalfFloat:
          FU.byteArray = new Uint16Array(TU), FU.textureType = 2, pU && FU.byteArray.fill(15360, 0, TU);
          break;
        default:
          throw new Error("Unsupported type: " + nU)
      }
      let qU = 0;
      for (const KU of UU.channels) void 0 !== FU.decodeChannels[KU.name] && (FU.channelLineOffsets[KU.name] = qU * FU.width), qU += 2 * KU.pixelType;
      return FU.bytesPerLine = FU.width * qU, FU.outLineWidth = FU.width * FU.outputChannels, "INCREASING_Y" === UU.lineOrder ? FU.scanOrder = UU => UU : FU.scanOrder = UU => FU.height - 1 - UU, 4 == FU.outputChannels ? (FU.format = 5, FU.linearSpace = !0) : (FU.format = 6, FU.linearSpace = !1), FU
    }

    function wj(UU, jU, eU, nU) {
      const FU = {
        value: 0
      };
      for (let OU = 0; OU < UU.height / UU.scanlineBlockSize; OU++) {
        const pU = LU(eU, nU) - jU.dataWindow.yMin;
        UU.size = SU(eU, nU), UU.lines = pU + UU.scanlineBlockSize > UU.height ? UU.height - pU : UU.scanlineBlockSize;
        const KU = UU.size < UU.lines * UU.bytesPerLine && UU.uncompress ? UU.uncompress(UU) : Uj(UU);
        nU.value += UU.size;
        for (let eU = 0; eU < UU.scanlineBlockSize; eU++) {
          const nU = OU * UU.scanlineBlockSize,
            pU = eU + UU.scanOrder(nU);
          if (pU >= UU.height) continue;
          const TU = eU * UU.bytesPerLine,
            wU = (UU.height - 1 - pU) * UU.outLineWidth;
          for (let eU = 0; eU < UU.channels; eU++) {
            const nU = jU.channels[eU].name,
              OU = UU.channelLineOffsets[nU],
              pU = UU.decodeChannels[nU];
            if (void 0 !== pU) {
              FU.value = TU + OU;
              for (let jU = 0; jU < UU.width; jU++) {
                const eU = wU + jU * UU.outputChannels + pU;
                UU.byteArray && (UU.byteArray[eU] = UU.getter(KU, FU))
              }
            }
          }
        }
      }
    }
    Kj.DefaultOutputType = Oj.HalfFloat, Kj.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class qj {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, jU, eU, nU, FU) {
        throw ".exr not supported in Cube."
      }
      loadData(UU, jU, eU) {
        const FU = new DataView(UU.buffer),
          OU = {
            value: 0
          },
          pU = hU(FU, OU);
        Tj(pU, FU, OU, Kj.DefaultOutputType).then((UU => {
          wj(UU, pU, FU, OU);
          const nU = pU.dataWindow.xMax - pU.dataWindow.xMin + 1,
            KU = pU.dataWindow.yMax - pU.dataWindow.yMin + 1;
          eU(nU, KU, jU.generateMipMaps, !1, (() => {
            const eU = jU.ZH();
            jU.format = pU.format, jU.type = UU.textureType, jU.invertY = !1, jU._gammaSpace = !pU.linearSpace, UU.byteArray && eU._uploadDataToTextureDirectly(jU, UU.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((UU => {
          nU.d.Error("Failed to load EXR texture: ", UU)
        }))
      }
    }
    async function uj(UU) {
      const jU = new DataView(UU),
        eU = {
          value: 0
        },
        FU = hU(jU, eU);
      try {
        const UU = await Tj(FU, jU, eU, Oj.Float);
        return wj(UU, FU, jU, eU), UU.byteArray ? {
          width: FU.dataWindow.xMax - FU.dataWindow.xMin + 1,
          height: FU.dataWindow.yMax - FU.dataWindow.yMin + 1,
          data: new Float32Array(UU.byteArray)
        } : (nU.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (OU) {
        nU.d.Error("Failed to load EXR data: ", OU)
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