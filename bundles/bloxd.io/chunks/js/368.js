export const id = 368;
export const ids = [368];
export const modules = {
  55047: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      ReadExrDataAsync: () => hy,
      _ExrTextureLoader: () => Qy
    });
    var kO = EO(42079),
      LO = EO(42229),
      zO = EO(42331);
    const nO = 4,
      dO = 4,
      BO = 1,
      HO = 2,
      QO = 8,
      hO = 65536,
      VO = hO >> 3,
      tO = 14,
      gO = 65537,
      wO = 1 << tO,
      bO = wO - 1,
      DO = 59,
      UO = 63,
      RO = 2 + UO - DO;
    var KO, cO;

    function FO(OO, yO) {
      const EO = new Uint8Array(OO);
      let kO = 0;
      for (; 0 != EO[yO.value + kO];) kO += 1;
      const LO = (new TextDecoder).decode(EO.slice(yO.value, yO.value + kO));
      return yO.value = yO.value + kO + 1, LO
    }

    function fO(OO, yO) {
      const EO = OO.getInt32(yO.value, !0);
      return yO.value += nO, EO
    }

    function GO(OO, yO) {
      const EO = OO.getUint32(yO.value, !0);
      return yO.value += nO, EO
    }

    function ZO(OO, yO) {
      const EO = OO.getUint8(yO.value);
      return yO.value += BO, EO
    }

    function vO(OO, yO) {
      const EO = OO.getUint16(yO.value, !0);
      return yO.value += HO, EO
    }

    function JO(OO, yO) {
      const EO = OO[yO.value];
      return yO.value += BO, EO
    }

    function pO(OO, yO) {
      let EO;
      return EO = "getBigInt64" in DataView.prototype ? Number(OO.getBigInt64(yO.value, !0)) : OO.getUint32(yO.value + 4, !0) + Number(OO.getUint32(yO.value, !0) << 32), yO.value += QO, EO
    }

    function mO(OO, yO) {
      const EO = OO.getFloat32(yO.value, !0);
      return yO.value += dO, EO
    }

    function jO(OO, yO) {
      return (0, zO.c)(vO(OO, yO))
    }

    function sO(OO, yO) {
      return (0, zO.i)((0, LO.b)(mO(OO, yO), -zO.f, zO.f))
    }

    function oO(OO, yO, EO, kO) {
      switch (EO) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(OO, yO, EO) {
            const kO = (new TextDecoder).decode(new Uint8Array(OO).slice(yO.value, yO.value + EO));
            return yO.value = yO.value + EO, kO
          }(OO.buffer, yO, kO);
        case "chlist":
          return function(OO, yO, EO) {
            const kO = yO.value,
              LO = [];
            for (; yO.value < kO + EO - 1;) {
              const EO = FO(OO.buffer, yO),
                kO = fO(OO, yO),
                zO = ZO(OO, yO);
              yO.value += 3;
              const nO = fO(OO, yO),
                dO = fO(OO, yO);
              LO.push({
                name: EO,
                pixelType: kO,
                pLinear: zO,
                xSampling: nO,
                ySampling: dO
              })
            }
            return yO.value += 1, LO
          }(OO, yO, kO);
        case "chromaticities":
          return function(OO, yO) {
            return {
              redX: mO(OO, yO),
              redY: mO(OO, yO),
              greenX: mO(OO, yO),
              greenY: mO(OO, yO),
              blueX: mO(OO, yO),
              blueY: mO(OO, yO),
              whiteX: mO(OO, yO),
              whiteY: mO(OO, yO)
            }
          }(OO, yO);
        case "compression":
          return function(OO, yO) {
            return ZO(OO, yO)
          }(OO, yO);
        case "box2i":
          return function(OO, yO) {
            return {
              xMin: fO(OO, yO),
              yMin: fO(OO, yO),
              xMax: fO(OO, yO),
              yMax: fO(OO, yO)
            }
          }(OO, yO);
        case "lineOrder":
          return function(OO, yO) {
            const EO = ZO(OO, yO);
            return cO[EO]
          }(OO, yO);
        case "float":
          return mO(OO, yO);
        case "v2f":
          return function(OO, yO) {
            return [mO(OO, yO), mO(OO, yO)]
          }(OO, yO);
        case "v3f":
          return function(OO, yO) {
            return [mO(OO, yO), mO(OO, yO), mO(OO, yO)]
          }(OO, yO);
        case "int":
          return fO(OO, yO);
        case "rational":
          return function(OO, yO) {
            return [fO(OO, yO), GO(OO, yO)]
          }(OO, yO);
        case "timecode":
          return function(OO, yO) {
            return [GO(OO, yO), GO(OO, yO)]
          }(OO, yO);
        case "preview":
          return yO.value += kO, "skipped";
        default:
          return void(yO.value += kO)
      }
    }

    function iO(OO) {
      for (let yO = 1; yO < OO.length; yO++) {
        const EO = OO[yO - 1] + OO[yO] - 128;
        OO[yO] = EO
      }
    }

    function lO(OO, yO) {
      let EO = 0,
        kO = Math.floor((OO.length + 1) / 2),
        LO = 0;
      const zO = OO.length - 1;
      for (; !(LO > zO) && (yO[LO++] = OO[EO++], !(LO > zO));) yO[LO++] = OO[kO++]
    }! function(OO) {
      OO[OO.NO_COMPRESSION = 0] = "NO_COMPRESSION", OO[OO.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", OO[OO.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", OO[OO.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", OO[OO.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", OO[OO.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(KO || (KO = {})),
    function(OO) {
      OO[OO.INCREASING_Y = 0] = "INCREASING_Y", OO[OO.DECREASING_Y = 1] = "DECREASING_Y"
    }(cO || (cO = {}));
    const TO = 20000630;

    function uO(OO, yO) {
      if (OO.getUint32(0, !0) != TO) throw new Error("Incorrect OpenEXR format");
      const EO = OO.getUint8(4),
        LO = OO.getUint8(5),
        zO = {
          singleTile: !!(2 & LO),
          longName: !!(4 & LO),
          deepFormat: !!(8 & LO),
          multiPart: !!(16 & LO)
        };
      yO.value = 8;
      const nO = {};
      let dO = !0;
      for (; dO;) {
        const EO = FO(OO.buffer, yO);
        if (EO) {
          const LO = FO(OO.buffer, yO),
            zO = oO(OO, yO, LO, GO(OO, yO));
          void 0 === zO ? kO.e.Warn(`Unknown header attribute type ${LO}'.`) : nO[EO] = zO
        } else dO = !1
      }
      if (0 != (-5 & LO)) throw new Error("Unsupported file format");
      return {
        version: EO,
        spec: zO,
        ...nO
      }
    }
    const qO = 32768,
      xO = 65535;

    function NO(OO, yO, EO, kO, LO) {
      for (; EO < OO;) yO = yO << 8 | JO(kO, LO), EO += 8;
      return {
        l: yO >> (EO -= OO) & (1 << OO) - 1,
        c: yO,
        lc: EO
      }
    }

    function IO(OO, yO, EO, kO) {
      return {
        c: OO = OO << 8 | JO(EO, kO),
        lc: yO += 8
      }
    }

    function YO(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      if (OO == yO) {
        if (kO < 8) {
          const OO = IO(EO, kO, LO, zO);
          EO = OO.c, kO = OO.lc
        }
        let OO = EO >> (kO -= 8);
        if (OO = new Uint8Array([OO])[0], dO.value + OO > BO) return null;
        const yO = nO[dO.value - 1];
        for (; OO-- > 0;) nO[dO.value++] = yO
      } else {
        if (!(dO.value < BO)) return null;
        nO[dO.value++] = OO
      }
      return {
        c: EO,
        lc: kO
      }
    }
    const XO = new Array(59);

    function aO(OO, yO, EO, kO, LO, zO) {
      const nO = yO;
      let dO = 0,
        BO = 0;
      for (; kO <= LO; kO++) {
        if (nO.value - yO.value > EO) return;
        let HO = NO(6, dO, BO, OO, nO);
        const QO = HO.l;
        if (dO = HO.c, BO = HO.lc, zO[kO] = QO, QO == UO) {
          if (nO.value - yO.value > EO) throw new Error("Error in HufUnpackEncTable");
          HO = NO(8, dO, BO, OO, nO);
          let QO = HO.l + RO;
          if (dO = HO.c, BO = HO.lc, kO + QO > LO + 1) throw new Error("Error in HufUnpackEncTable");
          for (; QO--;) zO[kO++] = 0;
          kO--
        } else if (QO >= DO) {
          let OO = QO - DO + 2;
          if (kO + OO > LO + 1) throw new Error("Error in HufUnpackEncTable");
          for (; OO--;) zO[kO++] = 0;
          kO--
        }
      }! function(OO) {
        for (let EO = 0; EO <= 58; ++EO) XO[EO] = 0;
        for (let EO = 0; EO < gO; ++EO) XO[OO[EO]] += 1;
        let yO = 0;
        for (let EO = 58; EO > 0; --EO) {
          const OO = yO + XO[EO] >> 1;
          XO[EO] = yO, yO = OO
        }
        for (let EO = 0; EO < gO; ++EO) {
          const yO = OO[EO];
          yO > 0 && (OO[EO] = yO | XO[yO]++ << 6)
        }
      }(zO)
    }

    function CO(OO) {
      return 63 & OO
    }

    function PO(OO) {
      return OO >> 6
    }

    function rO(OO, yO, EO, kO, LO, zO) {
      const nO = EO.value,
        dO = GO(yO, EO),
        BO = GO(yO, EO);
      EO.value += 4;
      const HO = GO(yO, EO);
      if (EO.value += 4, dO < 0 || dO >= gO || BO < 0 || BO >= gO) throw new Error("Wrong HUF_ENCSIZE");
      const QO = new Array(gO),
        hO = new Array(wO);
      ! function(OO) {
        for (let yO = 0; yO < wO; yO++) OO[yO] = {}, OO[yO].len = 0, OO[yO].lit = 0, OO[yO].p = null
      }(hO);
      if (aO(OO, EO, kO - (EO.value - nO), dO, BO, QO), HO > 8 * (kO - (EO.value - nO))) throw new Error("Wrong hufUncompress");
      ! function(OO, yO, EO, kO) {
        for (; yO <= EO; yO++) {
          const EO = PO(OO[yO]),
            LO = CO(OO[yO]);
          if (EO >> LO) throw new Error("Invalid table entry");
          if (LO > tO) {
            const OO = kO[EO >> LO - tO];
            if (OO.len) throw new Error("Invalid table entry");
            if (OO.lit++, OO.p) {
              const yO = OO.p;
              OO.p = new Array(OO.lit);
              for (let EO = 0; EO < OO.lit - 1; ++EO) OO.p[EO] = yO[EO]
            } else OO.p = new Array(1);
            OO.p[OO.lit - 1] = yO
          } else if (LO) {
            let OO = 0;
            for (let zO = 1 << tO - LO; zO > 0; zO--) {
              const zO = kO[(EO << tO - LO) + OO];
              if (zO.len || zO.p) throw new Error("Invalid table entry");
              zO.len = LO, zO.lit = yO, OO++
            }
          }
        }
      }(QO, dO, BO, hO),
      function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        let HO = 0,
          QO = 0;
        const hO = nO,
          VO = Math.trunc(kO.value + (LO + 7) / 8);
        for (; kO.value < VO;) {
          let LO = IO(HO, QO, EO, kO);
          for (HO = LO.c, QO = LO.lc; QO >= tO;) {
            const nO = yO[HO >> QO - tO & bO];
            if (nO.len) {
              QO -= nO.len;
              const OO = YO(nO.lit, zO, HO, QO, EO, kO, dO, BO, hO);
              OO && (HO = OO.c, QO = OO.lc)
            } else {
              if (!nO.p) throw new Error("hufDecode issues");
              let yO;
              for (yO = 0; yO < nO.lit; yO++) {
                const tO = CO(OO[nO.p[yO]]);
                for (; QO < tO && kO.value < VO;) LO = IO(HO, QO, EO, kO), HO = LO.c, QO = LO.lc;
                if (QO >= tO && PO(OO[nO.p[yO]]) == (HO >> QO - tO & (1 << tO) - 1)) {
                  QO -= tO;
                  const OO = YO(nO.p[yO], zO, HO, QO, EO, kO, dO, BO, hO);
                  OO && (HO = OO.c, QO = OO.lc);
                  break
                }
              }
              if (yO == nO.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const gO = 8 - LO & 7;
        for (HO >>= gO, QO -= gO; QO > 0;) {
          const OO = yO[HO << tO - QO & bO];
          if (!OO.len) throw new Error("HufDecode issues");
          {
            QO -= OO.len;
            const yO = YO(OO.lit, zO, HO, QO, EO, kO, dO, BO, hO);
            yO && (HO = yO.c, QO = yO.lc)
          }
        }
      }(QO, hO, OO, EO, HO, BO, zO, LO, {
        value: 0
      })
    }

    function WO(OO) {
      return 65535 & OO
    }

    function AO(OO) {
      const yO = WO(OO);
      return yO > 32767 ? yO - 65536 : yO
    }

    function eO(OO, yO) {
      const EO = AO(OO),
        kO = AO(yO),
        LO = EO + (1 & kO) + (kO >> 1);
      return {
        a: LO,
        b: LO - kO
      }
    }

    function SO(OO, yO) {
      const EO = WO(OO),
        kO = WO(yO),
        LO = EO - (kO >> 1) & xO;
      return {
        a: kO + LO - qO & xO,
        b: LO
      }
    }

    function MO(OO, yO, EO, kO, LO, zO, nO) {
      const dO = nO < 16384,
        BO = EO > LO ? LO : EO;
      let HO, QO, hO = 1;
      for (; hO <= BO;) hO <<= 1;
      for (hO >>= 1, HO = hO, hO >>= 1; hO >= 1;) {
        QO = 0;
        const nO = QO + zO * (LO - HO),
          BO = zO * hO,
          VO = zO * HO,
          tO = kO * hO,
          gO = kO * HO;
        let wO, bO, DO, UO;
        for (; QO <= nO; QO += VO) {
          let LO = QO;
          const zO = QO + kO * (EO - HO);
          for (; LO <= zO; LO += gO) {
            const EO = LO + tO,
              kO = LO + BO,
              zO = kO + tO;
            if (dO) {
              let nO = eO(OO[LO + yO], OO[kO + yO]);
              wO = nO.a, DO = nO.b, nO = eO(OO[EO + yO], OO[zO + yO]), bO = nO.a, UO = nO.b, nO = eO(wO, bO), OO[LO + yO] = nO.a, OO[EO + yO] = nO.b, nO = eO(DO, UO), OO[kO + yO] = nO.a, OO[zO + yO] = nO.b
            } else {
              let nO = SO(OO[LO + yO], OO[kO + yO]);
              wO = nO.a, DO = nO.b, nO = SO(OO[EO + yO], OO[zO + yO]), bO = nO.a, UO = nO.b, nO = SO(wO, bO), OO[LO + yO] = nO.a, OO[EO + yO] = nO.b, nO = SO(DO, UO), OO[kO + yO] = nO.a, OO[zO + yO] = nO.b
            }
          }
          if (EO & hO) {
            const EO = LO + BO;
            let kO;
            kO = dO ? eO(OO[LO + yO], OO[EO + yO]) : SO(OO[LO + yO], OO[EO + yO]), wO = kO.a, OO[EO + yO] = kO.b, OO[LO + yO] = wO
          }
        }
        if (LO & hO) {
          let LO = QO;
          const zO = QO + kO * (EO - HO);
          for (; LO <= zO; LO += gO) {
            const EO = LO + tO;
            let kO;
            kO = dO ? eO(OO[LO + yO], OO[EO + yO]) : SO(OO[LO + yO], OO[EO + yO]), wO = kO.a, OO[EO + yO] = kO.b, OO[LO + yO] = wO
          }
        }
        HO = hO, hO >>= 1
      }
      return QO
    }

    function Oy(OO) {
      return new DataView(OO.array.buffer, OO.offset.value, OO.size)
    }

    function yy(OO) {
      const yO = OO.viewer.buffer.slice(OO.offset.value, OO.offset.value + OO.size),
        EO = new Uint8Array(function(OO) {
          let yO = OO.byteLength;
          const EO = [];
          let kO = 0;
          const LO = new DataView(OO);
          for (; yO > 0;) {
            const OO = LO.getInt8(kO++);
            if (OO < 0) {
              const zO = -OO;
              yO -= zO + 1;
              for (let OO = 0; OO < zO; OO++) EO.push(LO.getUint8(kO++))
            } else {
              const zO = OO;
              yO -= 2;
              const nO = LO.getUint8(kO++);
              for (let OO = 0; OO < zO + 1; OO++) EO.push(nO)
            }
          }
          return EO
        }(yO)),
        kO = new Uint8Array(EO.length);
      return iO(EO), lO(EO, kO), new DataView(kO.buffer)
    }

    function Ey(OO) {
      const yO = OO.array.slice(OO.offset.value, OO.offset.value + OO.size),
        EO = fflate.unzlibSync(yO),
        kO = new Uint8Array(EO.length);
      return iO(EO), lO(EO, kO), new DataView(kO.buffer)
    }

    function ky(OO) {
      const yO = OO.array.slice(OO.offset.value, OO.offset.value + OO.size),
        EO = fflate.unzlibSync(yO),
        kO = OO.lines * OO.channels * OO.width,
        LO = 1 == OO.type ? new Uint16Array(kO) : new Uint32Array(kO);
      let zO = 0,
        nO = 0;
      const dO = new Array(4);
      for (let BO = 0; BO < OO.lines; BO++)
        for (let yO = 0; yO < OO.channels; yO++) {
          let yO = 0;
          switch (OO.type) {
            case 1:
              dO[0] = zO, dO[1] = dO[0] + OO.width, zO = dO[1] + OO.width;
              for (let kO = 0; kO < OO.width; ++kO) {
                yO += EO[dO[0]++] << 8 | EO[dO[1]++], LO[nO] = yO, nO++
              }
              break;
            case 2:
              dO[0] = zO, dO[1] = dO[0] + OO.width, dO[2] = dO[1] + OO.width, zO = dO[2] + OO.width;
              for (let kO = 0; kO < OO.width; ++kO) {
                yO += EO[dO[0]++] << 24 | EO[dO[1]++] << 16 | EO[dO[2]++] << 8, LO[nO] = yO, nO++
              }
          }
        }
      return new DataView(LO.buffer)
    }

    function Ly(OO) {
      const yO = OO.viewer,
        EO = {
          value: OO.offset.value
        },
        kO = new Uint16Array(OO.width * OO.scanlineBlockSize * (OO.channels * OO.type)),
        LO = new Uint8Array(VO);
      let zO = 0;
      const nO = new Array(OO.channels);
      for (let HO = 0; HO < OO.channels; HO++) nO[HO] = {}, nO[HO].start = zO, nO[HO].end = nO[HO].start, nO[HO].nx = OO.width, nO[HO].ny = OO.lines, nO[HO].size = OO.type, zO += nO[HO].nx * nO[HO].ny * nO[HO].size;
      const dO = vO(yO, EO),
        BO = vO(yO, EO);
      if (BO >= VO) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (dO <= BO)
        for (let HO = 0; HO < BO - dO + 1; HO++) LO[HO + dO] = ZO(yO, EO);
      const QO = new Uint16Array(hO),
        tO = function(OO, yO) {
          let EO = 0;
          for (let LO = 0; LO < hO; ++LO)(0 == LO || OO[LO >> 3] & 1 << (7 & LO)) && (yO[EO++] = LO);
          const kO = EO - 1;
          for (; EO < hO;) yO[EO++] = 0;
          return kO
        }(LO, QO),
        gO = GO(yO, EO);
      rO(OO.array, yO, EO, gO, kO, zO);
      for (let HO = 0; HO < OO.channels; ++HO) {
        const OO = nO[HO];
        for (let yO = 0; yO < nO[HO].size; ++yO) MO(kO, OO.start + yO, OO.nx, OO.size, OO.ny, OO.nx * OO.size, tO)
      }! function(OO, yO, EO) {
        for (let kO = 0; kO < EO; ++kO) yO[kO] = OO[yO[kO]]
      }(QO, kO, zO);
      let wO = 0;
      const bO = new Uint8Array(kO.buffer.byteLength);
      for (let hO = 0; hO < OO.lines; hO++)
        for (let yO = 0; yO < OO.channels; yO++) {
          const OO = nO[yO],
            EO = OO.nx * OO.size,
            LO = new Uint8Array(kO.buffer, OO.end * HO, EO * HO);
          bO.set(LO, wO), wO += EO * HO, OO.end += EO
        }
      return new DataView(bO.buffer)
    }
    var zy, ny = EO(42358);
    ! function(OO) {
      OO[OO.Float = 0] = "Float", OO[OO.HalfFloat = 1] = "HalfFloat"
    }(zy || (zy = {}));
    class dy {}
    async function By(OO, yO, EO, kO) {
      const LO = {
        size: 0,
        viewer: yO,
        array: new Uint8Array(yO.buffer),
        offset: EO,
        width: OO.dataWindow.xMax - OO.dataWindow.xMin + 1,
        height: OO.dataWindow.yMax - OO.dataWindow.yMin + 1,
        channels: OO.channels.length,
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
      switch (OO.compression) {
        case KO.NO_COMPRESSION:
          LO.lines = 1, LO.uncompress = Oy;
          break;
        case KO.RLE_COMPRESSION:
          LO.lines = 1, LO.uncompress = yy;
          break;
        case KO.ZIPS_COMPRESSION:
          LO.lines = 1, LO.uncompress = Ey, await ny.i.LoadScriptAsync(dy.FFLATEUrl);
          break;
        case KO.ZIP_COMPRESSION:
          LO.lines = 16, LO.uncompress = Ey, await ny.i.LoadScriptAsync(dy.FFLATEUrl);
          break;
        case KO.PIZ_COMPRESSION:
          LO.lines = 32, LO.uncompress = Ly;
          break;
        case KO.PXR24_COMPRESSION:
          LO.lines = 16, LO.uncompress = ky, await ny.i.LoadScriptAsync(dy.FFLATEUrl);
          break;
        default:
          throw new Error(KO[OO.compression] + " is unsupported")
      }
      LO.scanlineBlockSize = LO.lines;
      const zO = {};
      for (const dO of OO.channels) switch (dO.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          zO[dO.name] = !0, LO.type = dO.pixelType
      }
      let nO = !1;
      if (zO.R && zO.G && zO.B && zO.A) LO.outputChannels = 4, LO.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (zO.R && zO.G && zO.B) nO = !0, LO.outputChannels = 4, LO.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (zO.R && zO.G) LO.outputChannels = 2, LO.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (zO.R) LO.outputChannels = 1, LO.decodeChannels = {
        R: 0
      };
      else {
        if (!zO.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        LO.outputChannels = 1, LO.decodeChannels = {
          Y: 0
        }
      }
      if (1 === LO.type) switch (kO) {
        case zy.Float:
          LO.getter = jO, LO.inputSize = HO;
          break;
        case zy.HalfFloat:
          LO.getter = vO, LO.inputSize = HO
      } else {
        if (2 !== LO.type) throw new Error("Unsupported pixelType " + LO.type + " for " + OO.compression);
        switch (kO) {
          case zy.Float:
            LO.getter = mO, LO.inputSize = dO;
            break;
          case zy.HalfFloat:
            LO.getter = sO, LO.inputSize = dO
        }
      }
      LO.blockCount = LO.height / LO.scanlineBlockSize;
      for (let dO = 0; dO < LO.blockCount; dO++) pO(yO, EO);
      const BO = LO.width * LO.height * LO.outputChannels;
      switch (kO) {
        case zy.Float:
          LO.byteArray = new Float32Array(BO), LO.textureType = 1, nO && LO.byteArray.fill(1, 0, BO);
          break;
        case zy.HalfFloat:
          LO.byteArray = new Uint16Array(BO), LO.textureType = 2, nO && LO.byteArray.fill(15360, 0, BO);
          break;
        default:
          throw new Error("Unsupported type: " + kO)
      }
      let QO = 0;
      for (const dO of OO.channels) void 0 !== LO.decodeChannels[dO.name] && (LO.channelLineOffsets[dO.name] = QO * LO.width), QO += 2 * dO.pixelType;
      return LO.bytesPerLine = LO.width * QO, LO.outLineWidth = LO.width * LO.outputChannels, "INCREASING_Y" === OO.lineOrder ? LO.scanOrder = OO => OO : LO.scanOrder = OO => LO.height - 1 - OO, 4 == LO.outputChannels ? (LO.format = 5, LO.linearSpace = !0) : (LO.format = 6, LO.linearSpace = !1), LO
    }

    function Hy(OO, yO, EO, kO) {
      const LO = {
        value: 0
      };
      for (let zO = 0; zO < OO.height / OO.scanlineBlockSize; zO++) {
        const nO = fO(EO, kO) - yO.dataWindow.yMin;
        OO.size = GO(EO, kO), OO.lines = nO + OO.scanlineBlockSize > OO.height ? OO.height - nO : OO.scanlineBlockSize;
        const dO = OO.size < OO.lines * OO.bytesPerLine && OO.uncompress ? OO.uncompress(OO) : Oy(OO);
        kO.value += OO.size;
        for (let EO = 0; EO < OO.scanlineBlockSize; EO++) {
          const kO = zO * OO.scanlineBlockSize,
            nO = EO + OO.scanOrder(kO);
          if (nO >= OO.height) continue;
          const BO = EO * OO.bytesPerLine,
            HO = (OO.height - 1 - nO) * OO.outLineWidth;
          for (let EO = 0; EO < OO.channels; EO++) {
            const kO = yO.channels[EO].name,
              zO = OO.channelLineOffsets[kO],
              nO = OO.decodeChannels[kO];
            if (void 0 !== nO) {
              LO.value = BO + zO;
              for (let yO = 0; yO < OO.width; yO++) {
                const EO = HO + yO * OO.outputChannels + nO;
                OO.byteArray && (OO.byteArray[EO] = OO.getter(dO, LO))
              }
            }
          }
        }
      }
    }
    dy.DefaultOutputType = zy.HalfFloat, dy.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Qy {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, yO, EO, kO, LO) {
        throw ".exr not supported in Cube."
      }
      loadData(OO, yO, EO) {
        const LO = new DataView(OO.buffer),
          zO = {
            value: 0
          },
          nO = uO(LO, zO);
        By(nO, LO, zO, dy.DefaultOutputType).then((OO => {
          Hy(OO, nO, LO, zO);
          const kO = nO.dataWindow.xMax - nO.dataWindow.xMin + 1,
            dO = nO.dataWindow.yMax - nO.dataWindow.yMin + 1;
          EO(kO, dO, yO.generateMipMaps, !1, (() => {
            const EO = yO.IU();
            yO.format = nO.format, yO.type = OO.textureType, yO.invertY = !1, yO._gammaSpace = !nO.linearSpace, OO.byteArray && EO._uploadDataToTextureDirectly(yO, OO.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((OO => {
          kO.e.Error("Failed to load EXR texture: ", OO)
        }))
      }
    }
    async function hy(OO) {
      const yO = new DataView(OO),
        EO = {
          value: 0
        },
        LO = uO(yO, EO);
      try {
        const OO = await By(LO, yO, EO, zy.Float);
        return Hy(OO, LO, yO, EO), OO.byteArray ? {
          width: LO.dataWindow.xMax - LO.dataWindow.xMin + 1,
          height: LO.dataWindow.yMax - LO.dataWindow.yMin + 1,
          data: new Float32Array(OO.byteArray)
        } : (kO.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (zO) {
        kO.e.Error("Failed to load EXR data: ", zO)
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
for (const OO in modules) Object.freeze(modules[OO]);