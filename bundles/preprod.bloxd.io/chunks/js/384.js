export const id = 384;
export const ids = [384];
export const modules = {
  56124: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ReadExrDataAsync: () => LD,
      _ExrTextureLoader: () => QD
    });
    var TO = MO(43048),
      SO = MO(43201),
      HO = MO(43295);
    const IO = 4,
      uO = 4,
      kO = 1,
      aO = 2,
      QO = 8,
      LO = 65536,
      gO = LO >> 3,
      zO = 14,
      EO = 65537,
      PO = 1 << zO,
      xO = PO - 1,
      XO = 59,
      pO = 63,
      wO = 2 + pO - XO;
    var CO, ZO;

    function KO(OO, DO) {
      const MO = new Uint8Array(OO);
      let TO = 0;
      for (; 0 != MO[DO.value + TO];) TO += 1;
      const SO = (new TextDecoder).decode(MO.slice(DO.value, DO.value + TO));
      return DO.value = DO.value + TO + 1, SO
    }

    function UO(OO, DO) {
      const MO = OO.getInt32(DO.value, !0);
      return DO.value += IO, MO
    }

    function sO(OO, DO) {
      const MO = OO.getUint32(DO.value, !0);
      return DO.value += IO, MO
    }

    function AO(OO, DO) {
      const MO = OO.getUint8(DO.value);
      return DO.value += kO, MO
    }

    function RO(OO, DO) {
      const MO = OO.getUint16(DO.value, !0);
      return DO.value += aO, MO
    }

    function jO(OO, DO) {
      const MO = OO[DO.value];
      return DO.value += kO, MO
    }

    function eO(OO, DO) {
      let MO;
      return MO = "getBigInt64" in DataView.prototype ? Number(OO.getBigInt64(DO.value, !0)) : OO.getUint32(DO.value + 4, !0) + Number(OO.getUint32(DO.value, !0) << 32), DO.value += QO, MO
    }

    function yO(OO, DO) {
      const MO = OO.getFloat32(DO.value, !0);
      return DO.value += uO, MO
    }

    function iO(OO, DO) {
      return (0, HO.e)(RO(OO, DO))
    }

    function YO(OO, DO) {
      return (0, HO.l)((0, SO.e)(yO(OO, DO), -HO.h, HO.h))
    }

    function WO(OO, DO, MO, TO) {
      switch (MO) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(OO, DO, MO) {
            const TO = (new TextDecoder).decode(new Uint8Array(OO).slice(DO.value, DO.value + MO));
            return DO.value = DO.value + MO, TO
          }(OO.buffer, DO, TO);
        case "chlist":
          return function(OO, DO, MO) {
            const TO = DO.value,
              SO = [];
            for (; DO.value < TO + MO - 1;) {
              const MO = KO(OO.buffer, DO),
                TO = UO(OO, DO),
                HO = AO(OO, DO);
              DO.value += 3;
              const IO = UO(OO, DO),
                uO = UO(OO, DO);
              SO.push({
                name: MO,
                pixelType: TO,
                pLinear: HO,
                xSampling: IO,
                ySampling: uO
              })
            }
            return DO.value += 1, SO
          }(OO, DO, TO);
        case "chromaticities":
          return function(OO, DO) {
            return {
              redX: yO(OO, DO),
              redY: yO(OO, DO),
              greenX: yO(OO, DO),
              greenY: yO(OO, DO),
              blueX: yO(OO, DO),
              blueY: yO(OO, DO),
              whiteX: yO(OO, DO),
              whiteY: yO(OO, DO)
            }
          }(OO, DO);
        case "compression":
          return function(OO, DO) {
            return AO(OO, DO)
          }(OO, DO);
        case "box2i":
          return function(OO, DO) {
            return {
              xMin: UO(OO, DO),
              yMin: UO(OO, DO),
              xMax: UO(OO, DO),
              yMax: UO(OO, DO)
            }
          }(OO, DO);
        case "lineOrder":
          return function(OO, DO) {
            const MO = AO(OO, DO);
            return ZO[MO]
          }(OO, DO);
        case "float":
          return yO(OO, DO);
        case "v2f":
          return function(OO, DO) {
            return [yO(OO, DO), yO(OO, DO)]
          }(OO, DO);
        case "v3f":
          return function(OO, DO) {
            return [yO(OO, DO), yO(OO, DO), yO(OO, DO)]
          }(OO, DO);
        case "int":
          return UO(OO, DO);
        case "rational":
          return function(OO, DO) {
            return [UO(OO, DO), sO(OO, DO)]
          }(OO, DO);
        case "timecode":
          return function(OO, DO) {
            return [sO(OO, DO), sO(OO, DO)]
          }(OO, DO);
        case "preview":
          return DO.value += TO, "skipped";
        default:
          return void(DO.value += TO)
      }
    }

    function fO(OO) {
      for (let DO = 1; DO < OO.length; DO++) {
        const MO = OO[DO - 1] + OO[DO] - 128;
        OO[DO] = MO
      }
    }

    function NO(OO, DO) {
      let MO = 0,
        TO = Math.floor((OO.length + 1) / 2),
        SO = 0;
      const HO = OO.length - 1;
      for (; !(SO > HO) && (DO[SO++] = OO[MO++], !(SO > HO));) DO[SO++] = OO[TO++]
    }! function(OO) {
      OO[OO.NO_COMPRESSION = 0] = "NO_COMPRESSION", OO[OO.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", OO[OO.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", OO[OO.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", OO[OO.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", OO[OO.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(CO || (CO = {})),
    function(OO) {
      OO[OO.INCREASING_Y = 0] = "INCREASING_Y", OO[OO.DECREASING_Y = 1] = "DECREASING_Y"
    }(ZO || (ZO = {}));
    const lO = 20000630;

    function dO(OO, DO) {
      if (OO.getUint32(0, !0) != lO) throw new Error("Incorrect OpenEXR format");
      const MO = OO.getUint8(4),
        SO = OO.getUint8(5),
        HO = {
          singleTile: !!(2 & SO),
          longName: !!(4 & SO),
          deepFormat: !!(8 & SO),
          multiPart: !!(16 & SO)
        };
      DO.value = 8;
      const IO = {};
      let uO = !0;
      for (; uO;) {
        const MO = KO(OO.buffer, DO);
        if (MO) {
          const SO = KO(OO.buffer, DO),
            HO = WO(OO, DO, SO, sO(OO, DO));
          void 0 === HO ? TO.e.Warn(`Unknown header attribute type ${SO}'.`) : IO[MO] = HO
        } else uO = !1
      }
      if (0 != (-5 & SO)) throw new Error("Unsupported file format");
      return {
        version: MO,
        spec: HO,
        ...IO
      }
    }
    const qO = 32768,
      hO = 65535;

    function rO(OO, DO, MO, TO, SO) {
      for (; MO < OO;) DO = DO << 8 | jO(TO, SO), MO += 8;
      return {
        l: DO >> (MO -= OO) & (1 << OO) - 1,
        c: DO,
        lc: MO
      }
    }

    function cO(OO, DO, MO, TO) {
      return {
        c: OO = OO << 8 | jO(MO, TO),
        lc: DO += 8
      }
    }

    function JO(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
      if (OO == DO) {
        if (TO < 8) {
          const OO = cO(MO, TO, SO, HO);
          MO = OO.c, TO = OO.lc
        }
        let OO = MO >> (TO -= 8);
        if (OO = new Uint8Array([OO])[0], uO.value + OO > kO) return null;
        const DO = IO[uO.value - 1];
        for (; OO-- > 0;) IO[uO.value++] = DO
      } else {
        if (!(uO.value < kO)) return null;
        IO[uO.value++] = OO
      }
      return {
        c: MO,
        lc: TO
      }
    }
    const BO = new Array(59);

    function mO(OO, DO, MO, TO, SO, HO) {
      const IO = DO;
      let uO = 0,
        kO = 0;
      for (; TO <= SO; TO++) {
        if (IO.value - DO.value > MO) return;
        let aO = rO(6, uO, kO, OO, IO);
        const QO = aO.l;
        if (uO = aO.c, kO = aO.lc, HO[TO] = QO, QO == pO) {
          if (IO.value - DO.value > MO) throw new Error("Error in HufUnpackEncTable");
          aO = rO(8, uO, kO, OO, IO);
          let QO = aO.l + wO;
          if (uO = aO.c, kO = aO.lc, TO + QO > SO + 1) throw new Error("Error in HufUnpackEncTable");
          for (; QO--;) HO[TO++] = 0;
          TO--
        } else if (QO >= XO) {
          let OO = QO - XO + 2;
          if (TO + OO > SO + 1) throw new Error("Error in HufUnpackEncTable");
          for (; OO--;) HO[TO++] = 0;
          TO--
        }
      }! function(OO) {
        for (let MO = 0; MO <= 58; ++MO) BO[MO] = 0;
        for (let MO = 0; MO < EO; ++MO) BO[OO[MO]] += 1;
        let DO = 0;
        for (let MO = 58; MO > 0; --MO) {
          const OO = DO + BO[MO] >> 1;
          BO[MO] = DO, DO = OO
        }
        for (let MO = 0; MO < EO; ++MO) {
          const DO = OO[MO];
          DO > 0 && (OO[MO] = DO | BO[DO]++ << 6)
        }
      }(HO)
    }

    function FO(OO) {
      return 63 & OO
    }

    function tO(OO) {
      return OO >> 6
    }

    function oO(OO, DO, MO, TO, SO, HO) {
      const IO = MO.value,
        uO = sO(DO, MO),
        kO = sO(DO, MO);
      MO.value += 4;
      const aO = sO(DO, MO);
      if (MO.value += 4, uO < 0 || uO >= EO || kO < 0 || kO >= EO) throw new Error("Wrong HUF_ENCSIZE");
      const QO = new Array(EO),
        LO = new Array(PO);
      ! function(OO) {
        for (let DO = 0; DO < PO; DO++) OO[DO] = {}, OO[DO].len = 0, OO[DO].lit = 0, OO[DO].p = null
      }(LO);
      if (mO(OO, MO, TO - (MO.value - IO), uO, kO, QO), aO > 8 * (TO - (MO.value - IO))) throw new Error("Wrong hufUncompress");
      ! function(OO, DO, MO, TO) {
        for (; DO <= MO; DO++) {
          const MO = tO(OO[DO]),
            SO = FO(OO[DO]);
          if (MO >> SO) throw new Error("Invalid table entry");
          if (SO > zO) {
            const OO = TO[MO >> SO - zO];
            if (OO.len) throw new Error("Invalid table entry");
            if (OO.lit++, OO.p) {
              const DO = OO.p;
              OO.p = new Array(OO.lit);
              for (let MO = 0; MO < OO.lit - 1; ++MO) OO.p[MO] = DO[MO]
            } else OO.p = new Array(1);
            OO.p[OO.lit - 1] = DO
          } else if (SO) {
            let OO = 0;
            for (let HO = 1 << zO - SO; HO > 0; HO--) {
              const HO = TO[(MO << zO - SO) + OO];
              if (HO.len || HO.p) throw new Error("Invalid table entry");
              HO.len = SO, HO.lit = DO, OO++
            }
          }
        }
      }(QO, uO, kO, LO),
      function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        let aO = 0,
          QO = 0;
        const LO = IO,
          gO = Math.trunc(TO.value + (SO + 7) / 8);
        for (; TO.value < gO;) {
          let SO = cO(aO, QO, MO, TO);
          for (aO = SO.c, QO = SO.lc; QO >= zO;) {
            const IO = DO[aO >> QO - zO & xO];
            if (IO.len) {
              QO -= IO.len;
              const OO = JO(IO.lit, HO, aO, QO, MO, TO, uO, kO, LO);
              OO && (aO = OO.c, QO = OO.lc)
            } else {
              if (!IO.p) throw new Error("hufDecode issues");
              let DO;
              for (DO = 0; DO < IO.lit; DO++) {
                const zO = FO(OO[IO.p[DO]]);
                for (; QO < zO && TO.value < gO;) SO = cO(aO, QO, MO, TO), aO = SO.c, QO = SO.lc;
                if (QO >= zO && tO(OO[IO.p[DO]]) == (aO >> QO - zO & (1 << zO) - 1)) {
                  QO -= zO;
                  const OO = JO(IO.p[DO], HO, aO, QO, MO, TO, uO, kO, LO);
                  OO && (aO = OO.c, QO = OO.lc);
                  break
                }
              }
              if (DO == IO.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const EO = 8 - SO & 7;
        for (aO >>= EO, QO -= EO; QO > 0;) {
          const OO = DO[aO << zO - QO & xO];
          if (!OO.len) throw new Error("HufDecode issues");
          {
            QO -= OO.len;
            const DO = JO(OO.lit, HO, aO, QO, MO, TO, uO, kO, LO);
            DO && (aO = DO.c, QO = DO.lc)
          }
        }
      }(QO, LO, OO, MO, aO, kO, HO, SO, {
        value: 0
      })
    }

    function vO(OO) {
      return 65535 & OO
    }

    function VO(OO) {
      const DO = vO(OO);
      return DO > 32767 ? DO - 65536 : DO
    }

    function bO(OO, DO) {
      const MO = VO(OO),
        TO = VO(DO),
        SO = MO + (1 & TO) + (TO >> 1);
      return {
        a: SO,
        b: SO - TO
      }
    }

    function GO(OO, DO) {
      const MO = vO(OO),
        TO = vO(DO),
        SO = MO - (TO >> 1) & hO;
      return {
        a: TO + SO - qO & hO,
        b: SO
      }
    }

    function nO(OO, DO, MO, TO, SO, HO, IO) {
      const uO = IO < 16384,
        kO = MO > SO ? SO : MO;
      let aO, QO, LO = 1;
      for (; LO <= kO;) LO <<= 1;
      for (LO >>= 1, aO = LO, LO >>= 1; LO >= 1;) {
        QO = 0;
        const IO = QO + HO * (SO - aO),
          kO = HO * LO,
          gO = HO * aO,
          zO = TO * LO,
          EO = TO * aO;
        let PO, xO, XO, pO;
        for (; QO <= IO; QO += gO) {
          let SO = QO;
          const HO = QO + TO * (MO - aO);
          for (; SO <= HO; SO += EO) {
            const MO = SO + zO,
              TO = SO + kO,
              HO = TO + zO;
            if (uO) {
              let IO = bO(OO[SO + DO], OO[TO + DO]);
              PO = IO.a, XO = IO.b, IO = bO(OO[MO + DO], OO[HO + DO]), xO = IO.a, pO = IO.b, IO = bO(PO, xO), OO[SO + DO] = IO.a, OO[MO + DO] = IO.b, IO = bO(XO, pO), OO[TO + DO] = IO.a, OO[HO + DO] = IO.b
            } else {
              let IO = GO(OO[SO + DO], OO[TO + DO]);
              PO = IO.a, XO = IO.b, IO = GO(OO[MO + DO], OO[HO + DO]), xO = IO.a, pO = IO.b, IO = GO(PO, xO), OO[SO + DO] = IO.a, OO[MO + DO] = IO.b, IO = GO(XO, pO), OO[TO + DO] = IO.a, OO[HO + DO] = IO.b
            }
          }
          if (MO & LO) {
            const MO = SO + kO;
            let TO;
            TO = uO ? bO(OO[SO + DO], OO[MO + DO]) : GO(OO[SO + DO], OO[MO + DO]), PO = TO.a, OO[MO + DO] = TO.b, OO[SO + DO] = PO
          }
        }
        if (SO & LO) {
          let SO = QO;
          const HO = QO + TO * (MO - aO);
          for (; SO <= HO; SO += EO) {
            const MO = SO + zO;
            let TO;
            TO = uO ? bO(OO[SO + DO], OO[MO + DO]) : GO(OO[SO + DO], OO[MO + DO]), PO = TO.a, OO[MO + DO] = TO.b, OO[SO + DO] = PO
          }
        }
        aO = LO, LO >>= 1
      }
      return QO
    }

    function OD(OO) {
      return new DataView(OO.array.buffer, OO.offset.value, OO.size)
    }

    function DD(OO) {
      const DO = OO.viewer.buffer.slice(OO.offset.value, OO.offset.value + OO.size),
        MO = new Uint8Array(function(OO) {
          let DO = OO.byteLength;
          const MO = [];
          let TO = 0;
          const SO = new DataView(OO);
          for (; DO > 0;) {
            const OO = SO.getInt8(TO++);
            if (OO < 0) {
              const HO = -OO;
              DO -= HO + 1;
              for (let OO = 0; OO < HO; OO++) MO.push(SO.getUint8(TO++))
            } else {
              const HO = OO;
              DO -= 2;
              const IO = SO.getUint8(TO++);
              for (let OO = 0; OO < HO + 1; OO++) MO.push(IO)
            }
          }
          return MO
        }(DO)),
        TO = new Uint8Array(MO.length);
      return fO(MO), NO(MO, TO), new DataView(TO.buffer)
    }

    function MD(OO) {
      const DO = OO.array.slice(OO.offset.value, OO.offset.value + OO.size),
        MO = fflate.unzlibSync(DO),
        TO = new Uint8Array(MO.length);
      return fO(MO), NO(MO, TO), new DataView(TO.buffer)
    }

    function TD(OO) {
      const DO = OO.array.slice(OO.offset.value, OO.offset.value + OO.size),
        MO = fflate.unzlibSync(DO),
        TO = OO.lines * OO.channels * OO.width,
        SO = 1 == OO.type ? new Uint16Array(TO) : new Uint32Array(TO);
      let HO = 0,
        IO = 0;
      const uO = new Array(4);
      for (let kO = 0; kO < OO.lines; kO++)
        for (let DO = 0; DO < OO.channels; DO++) {
          let DO = 0;
          switch (OO.type) {
            case 1:
              uO[0] = HO, uO[1] = uO[0] + OO.width, HO = uO[1] + OO.width;
              for (let TO = 0; TO < OO.width; ++TO) {
                DO += MO[uO[0]++] << 8 | MO[uO[1]++], SO[IO] = DO, IO++
              }
              break;
            case 2:
              uO[0] = HO, uO[1] = uO[0] + OO.width, uO[2] = uO[1] + OO.width, HO = uO[2] + OO.width;
              for (let TO = 0; TO < OO.width; ++TO) {
                DO += MO[uO[0]++] << 24 | MO[uO[1]++] << 16 | MO[uO[2]++] << 8, SO[IO] = DO, IO++
              }
          }
        }
      return new DataView(SO.buffer)
    }

    function SD(OO) {
      const DO = OO.viewer,
        MO = {
          value: OO.offset.value
        },
        TO = new Uint16Array(OO.width * OO.scanlineBlockSize * (OO.channels * OO.type)),
        SO = new Uint8Array(gO);
      let HO = 0;
      const IO = new Array(OO.channels);
      for (let aO = 0; aO < OO.channels; aO++) IO[aO] = {}, IO[aO].start = HO, IO[aO].end = IO[aO].start, IO[aO].nx = OO.width, IO[aO].ny = OO.lines, IO[aO].size = OO.type, HO += IO[aO].nx * IO[aO].ny * IO[aO].size;
      const uO = RO(DO, MO),
        kO = RO(DO, MO);
      if (kO >= gO) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (uO <= kO)
        for (let aO = 0; aO < kO - uO + 1; aO++) SO[aO + uO] = AO(DO, MO);
      const QO = new Uint16Array(LO),
        zO = function(OO, DO) {
          let MO = 0;
          for (let SO = 0; SO < LO; ++SO)(0 == SO || OO[SO >> 3] & 1 << (7 & SO)) && (DO[MO++] = SO);
          const TO = MO - 1;
          for (; MO < LO;) DO[MO++] = 0;
          return TO
        }(SO, QO),
        EO = sO(DO, MO);
      oO(OO.array, DO, MO, EO, TO, HO);
      for (let aO = 0; aO < OO.channels; ++aO) {
        const OO = IO[aO];
        for (let DO = 0; DO < IO[aO].size; ++DO) nO(TO, OO.start + DO, OO.nx, OO.size, OO.ny, OO.nx * OO.size, zO)
      }! function(OO, DO, MO) {
        for (let TO = 0; TO < MO; ++TO) DO[TO] = OO[DO[TO]]
      }(QO, TO, HO);
      let PO = 0;
      const xO = new Uint8Array(TO.buffer.byteLength);
      for (let LO = 0; LO < OO.lines; LO++)
        for (let DO = 0; DO < OO.channels; DO++) {
          const OO = IO[DO],
            MO = OO.nx * OO.size,
            SO = new Uint8Array(TO.buffer, OO.end * aO, MO * aO);
          xO.set(SO, PO), PO += MO * aO, OO.end += MO
        }
      return new DataView(xO.buffer)
    }
    var HD, ID = MO(43320);
    ! function(OO) {
      OO[OO.Float = 0] = "Float", OO[OO.HalfFloat = 1] = "HalfFloat"
    }(HD || (HD = {}));
    class uD {}
    async function kD(OO, DO, MO, TO) {
      const SO = {
        size: 0,
        viewer: DO,
        array: new Uint8Array(DO.buffer),
        offset: MO,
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
        case CO.NO_COMPRESSION:
          SO.lines = 1, SO.uncompress = OD;
          break;
        case CO.RLE_COMPRESSION:
          SO.lines = 1, SO.uncompress = DD;
          break;
        case CO.ZIPS_COMPRESSION:
          SO.lines = 1, SO.uncompress = MD, await ID.f.LoadScriptAsync(uD.FFLATEUrl);
          break;
        case CO.ZIP_COMPRESSION:
          SO.lines = 16, SO.uncompress = MD, await ID.f.LoadScriptAsync(uD.FFLATEUrl);
          break;
        case CO.PIZ_COMPRESSION:
          SO.lines = 32, SO.uncompress = SD;
          break;
        case CO.PXR24_COMPRESSION:
          SO.lines = 16, SO.uncompress = TD, await ID.f.LoadScriptAsync(uD.FFLATEUrl);
          break;
        default:
          throw new Error(CO[OO.compression] + " is unsupported")
      }
      SO.scanlineBlockSize = SO.lines;
      const HO = {};
      for (const uO of OO.channels) switch (uO.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          HO[uO.name] = !0, SO.type = uO.pixelType
      }
      let IO = !1;
      if (HO.R && HO.G && HO.B && HO.A) SO.outputChannels = 4, SO.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (HO.R && HO.G && HO.B) IO = !0, SO.outputChannels = 4, SO.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (HO.R && HO.G) SO.outputChannels = 2, SO.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (HO.R) SO.outputChannels = 1, SO.decodeChannels = {
        R: 0
      };
      else {
        if (!HO.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        SO.outputChannels = 1, SO.decodeChannels = {
          Y: 0
        }
      }
      if (1 === SO.type) switch (TO) {
        case HD.Float:
          SO.getter = iO, SO.inputSize = aO;
          break;
        case HD.HalfFloat:
          SO.getter = RO, SO.inputSize = aO
      } else {
        if (2 !== SO.type) throw new Error("Unsupported pixelType " + SO.type + " for " + OO.compression);
        switch (TO) {
          case HD.Float:
            SO.getter = yO, SO.inputSize = uO;
            break;
          case HD.HalfFloat:
            SO.getter = YO, SO.inputSize = uO
        }
      }
      SO.blockCount = SO.height / SO.scanlineBlockSize;
      for (let uO = 0; uO < SO.blockCount; uO++) eO(DO, MO);
      const kO = SO.width * SO.height * SO.outputChannels;
      switch (TO) {
        case HD.Float:
          SO.byteArray = new Float32Array(kO), SO.textureType = 1, IO && SO.byteArray.fill(1, 0, kO);
          break;
        case HD.HalfFloat:
          SO.byteArray = new Uint16Array(kO), SO.textureType = 2, IO && SO.byteArray.fill(15360, 0, kO);
          break;
        default:
          throw new Error("Unsupported type: " + TO)
      }
      let QO = 0;
      for (const uO of OO.channels) void 0 !== SO.decodeChannels[uO.name] && (SO.channelLineOffsets[uO.name] = QO * SO.width), QO += 2 * uO.pixelType;
      return SO.bytesPerLine = SO.width * QO, SO.outLineWidth = SO.width * SO.outputChannels, "INCREASING_Y" === OO.lineOrder ? SO.scanOrder = OO => OO : SO.scanOrder = OO => SO.height - 1 - OO, 4 == SO.outputChannels ? (SO.format = 5, SO.linearSpace = !0) : (SO.format = 6, SO.linearSpace = !1), SO
    }

    function aD(OO, DO, MO, TO) {
      const SO = {
        value: 0
      };
      for (let HO = 0; HO < OO.height / OO.scanlineBlockSize; HO++) {
        const IO = UO(MO, TO) - DO.dataWindow.yMin;
        OO.size = sO(MO, TO), OO.lines = IO + OO.scanlineBlockSize > OO.height ? OO.height - IO : OO.scanlineBlockSize;
        const uO = OO.size < OO.lines * OO.bytesPerLine && OO.uncompress ? OO.uncompress(OO) : OD(OO);
        TO.value += OO.size;
        for (let MO = 0; MO < OO.scanlineBlockSize; MO++) {
          const TO = HO * OO.scanlineBlockSize,
            IO = MO + OO.scanOrder(TO);
          if (IO >= OO.height) continue;
          const kO = MO * OO.bytesPerLine,
            aO = (OO.height - 1 - IO) * OO.outLineWidth;
          for (let MO = 0; MO < OO.channels; MO++) {
            const TO = DO.channels[MO].name,
              HO = OO.channelLineOffsets[TO],
              IO = OO.decodeChannels[TO];
            if (void 0 !== IO) {
              SO.value = kO + HO;
              for (let DO = 0; DO < OO.width; DO++) {
                const MO = aO + DO * OO.outputChannels + IO;
                OO.byteArray && (OO.byteArray[MO] = OO.getter(uO, SO))
              }
            }
          }
        }
      }
    }
    uD.DefaultOutputType = HD.HalfFloat, uD.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class QD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, DO, MO, TO, SO) {
        throw ".exr not supported in Cube."
      }
      loadData(OO, DO, MO) {
        const SO = new DataView(OO.buffer),
          HO = {
            value: 0
          },
          IO = dO(SO, HO);
        kD(IO, SO, HO, uD.DefaultOutputType).then((OO => {
          aD(OO, IO, SO, HO);
          const TO = IO.dataWindow.xMax - IO.dataWindow.xMin + 1,
            uO = IO.dataWindow.yMax - IO.dataWindow.yMin + 1;
          MO(TO, uO, DO.generateMipMaps, !1, (() => {
            const MO = DO.Dp();
            DO.format = IO.format, DO.type = OO.textureType, DO.invertY = !1, DO._gammaSpace = !IO.linearSpace, OO.byteArray && MO._uploadDataToTextureDirectly(DO, OO.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((OO => {
          TO.e.Error("Failed to load EXR texture: ", OO)
        }))
      }
    }
    async function LD(OO) {
      const DO = new DataView(OO),
        MO = {
          value: 0
        },
        SO = dO(DO, MO);
      try {
        const OO = await kD(SO, DO, MO, HD.Float);
        return aD(OO, SO, DO, MO), OO.byteArray ? {
          width: SO.dataWindow.xMax - SO.dataWindow.xMin + 1,
          height: SO.dataWindow.yMax - SO.dataWindow.yMin + 1,
          data: new Float32Array(OO.byteArray)
        } : (TO.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (HO) {
        TO.e.Error("Failed to load EXR data: ", HO)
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