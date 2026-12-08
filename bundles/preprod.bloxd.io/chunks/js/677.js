export const id = 677;
export const ids = [677];
export const modules = {
  57923: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ReadExrDataAsync: () => gJ,
      _ExrTextureLoader: () => IJ
    });
    var AP = RP(42702),
      fP = RP(41003),
      sP = RP(44618);
    const SP = 4,
      GP = 4,
      lP = 1,
      wP = 2,
      IP = 8,
      gP = 65536,
      jP = gP >> 3,
      vP = 14,
      yP = 65537,
      zP = 1 << vP,
      pP = zP - 1,
      xP = 59,
      LP = 63,
      HP = 2 + LP - xP;
    var ZP, nP;

    function DP(PP, JP) {
      const RP = new Uint8Array(PP);
      let AP = 0;
      for (; 0 != RP[JP.value + AP];) AP += 1;
      const fP = (new TextDecoder).decode(RP.slice(JP.value, JP.value + AP));
      return JP.value = JP.value + AP + 1, fP
    }

    function TP(PP, JP) {
      const RP = PP.getInt32(JP.value, !0);
      return JP.value += SP, RP
    }

    function hP(PP, JP) {
      const RP = PP.getUint32(JP.value, !0);
      return JP.value += SP, RP
    }

    function aP(PP, JP) {
      const RP = PP.getUint8(JP.value);
      return JP.value += lP, RP
    }

    function YP(PP, JP) {
      const RP = PP.getUint16(JP.value, !0);
      return JP.value += wP, RP
    }

    function iP(PP, JP) {
      const RP = PP[JP.value];
      return JP.value += lP, RP
    }

    function WP(PP, JP) {
      let RP;
      return RP = "getBigInt64" in DataView.prototype ? Number(PP.getBigInt64(JP.value, !0)) : PP.getUint32(JP.value + 4, !0) + Number(PP.getUint32(JP.value, !0) << 32), JP.value += IP, RP
    }

    function mP(PP, JP) {
      const RP = PP.getFloat32(JP.value, !0);
      return JP.value += GP, RP
    }

    function OP(PP, JP) {
      return (0, sP.b)(YP(PP, JP))
    }

    function rP(PP, JP) {
      return (0, sP.i)((0, fP.Clamp)(mP(PP, JP), -sP.f, sP.f))
    }

    function XP(PP, JP, RP, AP) {
      switch (RP) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(PP, JP, RP) {
            const AP = (new TextDecoder).decode(new Uint8Array(PP).slice(JP.value, JP.value + RP));
            return JP.value = JP.value + RP, AP
          }(PP.buffer, JP, AP);
        case "chlist":
          return function(PP, JP, RP) {
            const AP = JP.value,
              fP = [];
            for (; JP.value < AP + RP - 1;) {
              const RP = DP(PP.buffer, JP),
                AP = TP(PP, JP),
                sP = aP(PP, JP);
              JP.value += 3;
              const SP = TP(PP, JP),
                GP = TP(PP, JP);
              fP.push({
                name: RP,
                pixelType: AP,
                pLinear: sP,
                xSampling: SP,
                ySampling: GP
              })
            }
            return JP.value += 1, fP
          }(PP, JP, AP);
        case "chromaticities":
          return function(PP, JP) {
            return {
              redX: mP(PP, JP),
              redY: mP(PP, JP),
              greenX: mP(PP, JP),
              greenY: mP(PP, JP),
              blueX: mP(PP, JP),
              blueY: mP(PP, JP),
              whiteX: mP(PP, JP),
              whiteY: mP(PP, JP)
            }
          }(PP, JP);
        case "compression":
          return function(PP, JP) {
            return aP(PP, JP)
          }(PP, JP);
        case "box2i":
          return function(PP, JP) {
            return {
              xMin: TP(PP, JP),
              yMin: TP(PP, JP),
              xMax: TP(PP, JP),
              yMax: TP(PP, JP)
            }
          }(PP, JP);
        case "lineOrder":
          return function(PP, JP) {
            const RP = aP(PP, JP);
            return nP[RP]
          }(PP, JP);
        case "float":
          return mP(PP, JP);
        case "v2f":
          return function(PP, JP) {
            return [mP(PP, JP), mP(PP, JP)]
          }(PP, JP);
        case "v3f":
          return function(PP, JP) {
            return [mP(PP, JP), mP(PP, JP), mP(PP, JP)]
          }(PP, JP);
        case "int":
          return TP(PP, JP);
        case "rational":
          return function(PP, JP) {
            return [TP(PP, JP), hP(PP, JP)]
          }(PP, JP);
        case "timecode":
          return function(PP, JP) {
            return [hP(PP, JP), hP(PP, JP)]
          }(PP, JP);
        case "preview":
          return JP.value += AP, "skipped";
        default:
          return void(JP.value += AP)
      }
    }

    function oP(PP) {
      for (let JP = 1; JP < PP.length; JP++) {
        const RP = PP[JP - 1] + PP[JP] - 128;
        PP[JP] = RP
      }
    }

    function NP(PP, JP) {
      let RP = 0,
        AP = Math.floor((PP.length + 1) / 2),
        fP = 0;
      const sP = PP.length - 1;
      for (; !(fP > sP) && (JP[fP++] = PP[RP++], !(fP > sP));) JP[fP++] = PP[AP++]
    }! function(PP) {
      PP[PP.NO_COMPRESSION = 0] = "NO_COMPRESSION", PP[PP.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", PP[PP.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", PP[PP.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", PP[PP.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", PP[PP.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(ZP || (ZP = {})),
    function(PP) {
      PP[PP.INCREASING_Y = 0] = "INCREASING_Y", PP[PP.DECREASING_Y = 1] = "DECREASING_Y"
    }(nP || (nP = {}));
    const cP = 20000630;

    function FP(PP, JP) {
      if (PP.getUint32(0, !0) != cP) throw new Error("Incorrect OpenEXR format");
      const RP = PP.getUint8(4),
        fP = PP.getUint8(5),
        sP = {
          singleTile: !!(2 & fP),
          longName: !!(4 & fP),
          deepFormat: !!(8 & fP),
          multiPart: !!(16 & fP)
        };
      JP.value = 8;
      const SP = {};
      let GP = !0;
      for (; GP;) {
        const RP = DP(PP.buffer, JP);
        if (RP) {
          const fP = DP(PP.buffer, JP),
            sP = XP(PP, JP, fP, hP(PP, JP));
          void 0 === sP ? AP.e.Warn(`Unknown header attribute type ${fP}'.`) : SP[RP] = sP
        } else GP = !1
      }
      if (0 != (-5 & fP)) throw new Error("Unsupported file format");
      return {
        version: RP,
        spec: sP,
        ...SP
      }
    }
    const kP = 32768,
      qP = 65535;

    function eP(PP, JP, RP, AP, fP) {
      for (; RP < PP;) JP = JP << 8 | iP(AP, fP), RP += 8;
      return {
        l: JP >> (RP -= PP) & (1 << PP) - 1,
        c: JP,
        lc: RP
      }
    }

    function dP(PP, JP, RP, AP) {
      return {
        c: PP = PP << 8 | iP(RP, AP),
        lc: JP += 8
      }
    }

    function KP(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
      if (PP == JP) {
        if (AP < 8) {
          const PP = dP(RP, AP, fP, sP);
          RP = PP.c, AP = PP.lc
        }
        let PP = RP >> (AP -= 8);
        if (PP = new Uint8Array([PP])[0], GP.value + PP > lP) return null;
        const JP = SP[GP.value - 1];
        for (; PP-- > 0;) SP[GP.value++] = JP
      } else {
        if (!(GP.value < lP)) return null;
        SP[GP.value++] = PP
      }
      return {
        c: RP,
        lc: AP
      }
    }
    const BP = new Array(59);

    function QP(PP, JP, RP, AP, fP, sP) {
      const SP = JP;
      let GP = 0,
        lP = 0;
      for (; AP <= fP; AP++) {
        if (SP.value - JP.value > RP) return;
        let wP = eP(6, GP, lP, PP, SP);
        const IP = wP.l;
        if (GP = wP.c, lP = wP.lc, sP[AP] = IP, IP == LP) {
          if (SP.value - JP.value > RP) throw new Error("Error in HufUnpackEncTable");
          wP = eP(8, GP, lP, PP, SP);
          let IP = wP.l + HP;
          if (GP = wP.c, lP = wP.lc, AP + IP > fP + 1) throw new Error("Error in HufUnpackEncTable");
          for (; IP--;) sP[AP++] = 0;
          AP--
        } else if (IP >= xP) {
          let PP = IP - xP + 2;
          if (AP + PP > fP + 1) throw new Error("Error in HufUnpackEncTable");
          for (; PP--;) sP[AP++] = 0;
          AP--
        }
      }! function(PP) {
        for (let RP = 0; RP <= 58; ++RP) BP[RP] = 0;
        for (let RP = 0; RP < yP; ++RP) BP[PP[RP]] += 1;
        let JP = 0;
        for (let RP = 58; RP > 0; --RP) {
          const PP = JP + BP[RP] >> 1;
          BP[RP] = JP, JP = PP
        }
        for (let RP = 0; RP < yP; ++RP) {
          const JP = PP[RP];
          JP > 0 && (PP[RP] = JP | BP[JP]++ << 6)
        }
      }(sP)
    }

    function CP(PP) {
      return 63 & PP
    }

    function MP(PP) {
      return PP >> 6
    }

    function UP(PP, JP, RP, AP, fP, sP) {
      const SP = RP.value,
        GP = hP(JP, RP),
        lP = hP(JP, RP);
      RP.value += 4;
      const wP = hP(JP, RP);
      if (RP.value += 4, GP < 0 || GP >= yP || lP < 0 || lP >= yP) throw new Error("Wrong HUF_ENCSIZE");
      const IP = new Array(yP),
        gP = new Array(zP);
      ! function(PP) {
        for (let JP = 0; JP < zP; JP++) PP[JP] = {}, PP[JP].len = 0, PP[JP].lit = 0, PP[JP].p = null
      }(gP);
      if (QP(PP, RP, AP - (RP.value - SP), GP, lP, IP), wP > 8 * (AP - (RP.value - SP))) throw new Error("Wrong hufUncompress");
      ! function(PP, JP, RP, AP) {
        for (; JP <= RP; JP++) {
          const RP = MP(PP[JP]),
            fP = CP(PP[JP]);
          if (RP >> fP) throw new Error("Invalid table entry");
          if (fP > vP) {
            const PP = AP[RP >> fP - vP];
            if (PP.len) throw new Error("Invalid table entry");
            if (PP.lit++, PP.p) {
              const JP = PP.p;
              PP.p = new Array(PP.lit);
              for (let RP = 0; RP < PP.lit - 1; ++RP) PP.p[RP] = JP[RP]
            } else PP.p = new Array(1);
            PP.p[PP.lit - 1] = JP
          } else if (fP) {
            let PP = 0;
            for (let sP = 1 << vP - fP; sP > 0; sP--) {
              const sP = AP[(RP << vP - fP) + PP];
              if (sP.len || sP.p) throw new Error("Invalid table entry");
              sP.len = fP, sP.lit = JP, PP++
            }
          }
        }
      }(IP, GP, lP, gP),
      function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        let wP = 0,
          IP = 0;
        const gP = SP,
          jP = Math.trunc(AP.value + (fP + 7) / 8);
        for (; AP.value < jP;) {
          let fP = dP(wP, IP, RP, AP);
          for (wP = fP.c, IP = fP.lc; IP >= vP;) {
            const SP = JP[wP >> IP - vP & pP];
            if (SP.len) {
              IP -= SP.len;
              const PP = KP(SP.lit, sP, wP, IP, RP, AP, GP, lP, gP);
              PP && (wP = PP.c, IP = PP.lc)
            } else {
              if (!SP.p) throw new Error("hufDecode issues");
              let JP;
              for (JP = 0; JP < SP.lit; JP++) {
                const vP = CP(PP[SP.p[JP]]);
                for (; IP < vP && AP.value < jP;) fP = dP(wP, IP, RP, AP), wP = fP.c, IP = fP.lc;
                if (IP >= vP && MP(PP[SP.p[JP]]) == (wP >> IP - vP & (1 << vP) - 1)) {
                  IP -= vP;
                  const PP = KP(SP.p[JP], sP, wP, IP, RP, AP, GP, lP, gP);
                  PP && (wP = PP.c, IP = PP.lc);
                  break
                }
              }
              if (JP == SP.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const yP = 8 - fP & 7;
        for (wP >>= yP, IP -= yP; IP > 0;) {
          const PP = JP[wP << vP - IP & pP];
          if (!PP.len) throw new Error("HufDecode issues");
          {
            IP -= PP.len;
            const JP = KP(PP.lit, sP, wP, IP, RP, AP, GP, lP, gP);
            JP && (wP = JP.c, IP = JP.lc)
          }
        }
      }(IP, gP, PP, RP, wP, lP, sP, fP, {
        value: 0
      })
    }

    function tP(PP) {
      return 65535 & PP
    }

    function bP(PP) {
      const JP = tP(PP);
      return JP > 32767 ? JP - 65536 : JP
    }

    function VP(PP, JP) {
      const RP = bP(PP),
        AP = bP(JP),
        fP = RP + (1 & AP) + (AP >> 1);
      return {
        a: fP,
        b: fP - AP
      }
    }

    function EP(PP, JP) {
      const RP = tP(PP),
        AP = tP(JP),
        fP = RP - (AP >> 1) & qP;
      return {
        a: AP + fP - kP & qP,
        b: fP
      }
    }

    function uP(PP, JP, RP, AP, fP, sP, SP) {
      const GP = SP < 16384,
        lP = RP > fP ? fP : RP;
      let wP, IP, gP = 1;
      for (; gP <= lP;) gP <<= 1;
      for (gP >>= 1, wP = gP, gP >>= 1; gP >= 1;) {
        IP = 0;
        const SP = IP + sP * (fP - wP),
          lP = sP * gP,
          jP = sP * wP,
          vP = AP * gP,
          yP = AP * wP;
        let zP, pP, xP, LP;
        for (; IP <= SP; IP += jP) {
          let fP = IP;
          const sP = IP + AP * (RP - wP);
          for (; fP <= sP; fP += yP) {
            const RP = fP + vP,
              AP = fP + lP,
              sP = AP + vP;
            if (GP) {
              let SP = VP(PP[fP + JP], PP[AP + JP]);
              zP = SP.a, xP = SP.b, SP = VP(PP[RP + JP], PP[sP + JP]), pP = SP.a, LP = SP.b, SP = VP(zP, pP), PP[fP + JP] = SP.a, PP[RP + JP] = SP.b, SP = VP(xP, LP), PP[AP + JP] = SP.a, PP[sP + JP] = SP.b
            } else {
              let SP = EP(PP[fP + JP], PP[AP + JP]);
              zP = SP.a, xP = SP.b, SP = EP(PP[RP + JP], PP[sP + JP]), pP = SP.a, LP = SP.b, SP = EP(zP, pP), PP[fP + JP] = SP.a, PP[RP + JP] = SP.b, SP = EP(xP, LP), PP[AP + JP] = SP.a, PP[sP + JP] = SP.b
            }
          }
          if (RP & gP) {
            const RP = fP + lP;
            let AP;
            AP = GP ? VP(PP[fP + JP], PP[RP + JP]) : EP(PP[fP + JP], PP[RP + JP]), zP = AP.a, PP[RP + JP] = AP.b, PP[fP + JP] = zP
          }
        }
        if (fP & gP) {
          let fP = IP;
          const sP = IP + AP * (RP - wP);
          for (; fP <= sP; fP += yP) {
            const RP = fP + vP;
            let AP;
            AP = GP ? VP(PP[fP + JP], PP[RP + JP]) : EP(PP[fP + JP], PP[RP + JP]), zP = AP.a, PP[RP + JP] = AP.b, PP[fP + JP] = zP
          }
        }
        wP = gP, gP >>= 1
      }
      return IP
    }

    function PJ(PP) {
      return new DataView(PP.array.buffer, PP.offset.value, PP.size)
    }

    function JJ(PP) {
      const JP = PP.viewer.buffer.slice(PP.offset.value, PP.offset.value + PP.size),
        RP = new Uint8Array(function(PP) {
          let JP = PP.byteLength;
          const RP = [];
          let AP = 0;
          const fP = new DataView(PP);
          for (; JP > 0;) {
            const PP = fP.getInt8(AP++);
            if (PP < 0) {
              const sP = -PP;
              JP -= sP + 1;
              for (let PP = 0; PP < sP; PP++) RP.push(fP.getUint8(AP++))
            } else {
              const sP = PP;
              JP -= 2;
              const SP = fP.getUint8(AP++);
              for (let PP = 0; PP < sP + 1; PP++) RP.push(SP)
            }
          }
          return RP
        }(JP)),
        AP = new Uint8Array(RP.length);
      return oP(RP), NP(RP, AP), new DataView(AP.buffer)
    }

    function RJ(PP) {
      const JP = PP.array.slice(PP.offset.value, PP.offset.value + PP.size),
        RP = fflate.unzlibSync(JP),
        AP = new Uint8Array(RP.length);
      return oP(RP), NP(RP, AP), new DataView(AP.buffer)
    }

    function AJ(PP) {
      const JP = PP.array.slice(PP.offset.value, PP.offset.value + PP.size),
        RP = fflate.unzlibSync(JP),
        AP = PP.lines * PP.channels * PP.width,
        fP = 1 == PP.type ? new Uint16Array(AP) : new Uint32Array(AP);
      let sP = 0,
        SP = 0;
      const GP = new Array(4);
      for (let lP = 0; lP < PP.lines; lP++)
        for (let JP = 0; JP < PP.channels; JP++) {
          let JP = 0;
          switch (PP.type) {
            case 1:
              GP[0] = sP, GP[1] = GP[0] + PP.width, sP = GP[1] + PP.width;
              for (let AP = 0; AP < PP.width; ++AP) {
                JP += RP[GP[0]++] << 8 | RP[GP[1]++], fP[SP] = JP, SP++
              }
              break;
            case 2:
              GP[0] = sP, GP[1] = GP[0] + PP.width, GP[2] = GP[1] + PP.width, sP = GP[2] + PP.width;
              for (let AP = 0; AP < PP.width; ++AP) {
                JP += RP[GP[0]++] << 24 | RP[GP[1]++] << 16 | RP[GP[2]++] << 8, fP[SP] = JP, SP++
              }
          }
        }
      return new DataView(fP.buffer)
    }

    function fJ(PP) {
      const JP = PP.viewer,
        RP = {
          value: PP.offset.value
        },
        AP = new Uint16Array(PP.width * PP.scanlineBlockSize * (PP.channels * PP.type)),
        fP = new Uint8Array(jP);
      let sP = 0;
      const SP = new Array(PP.channels);
      for (let wP = 0; wP < PP.channels; wP++) SP[wP] = {}, SP[wP].start = sP, SP[wP].end = SP[wP].start, SP[wP].nx = PP.width, SP[wP].ny = PP.lines, SP[wP].size = PP.type, sP += SP[wP].nx * SP[wP].ny * SP[wP].size;
      const GP = YP(JP, RP),
        lP = YP(JP, RP);
      if (lP >= jP) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (GP <= lP)
        for (let wP = 0; wP < lP - GP + 1; wP++) fP[wP + GP] = aP(JP, RP);
      const IP = new Uint16Array(gP),
        vP = function(PP, JP) {
          let RP = 0;
          for (let fP = 0; fP < gP; ++fP)(0 == fP || PP[fP >> 3] & 1 << (7 & fP)) && (JP[RP++] = fP);
          const AP = RP - 1;
          for (; RP < gP;) JP[RP++] = 0;
          return AP
        }(fP, IP),
        yP = hP(JP, RP);
      UP(PP.array, JP, RP, yP, AP, sP);
      for (let wP = 0; wP < PP.channels; ++wP) {
        const PP = SP[wP];
        for (let JP = 0; JP < SP[wP].size; ++JP) uP(AP, PP.start + JP, PP.nx, PP.size, PP.ny, PP.nx * PP.size, vP)
      }! function(PP, JP, RP) {
        for (let AP = 0; AP < RP; ++AP) JP[AP] = PP[JP[AP]]
      }(IP, AP, sP);
      let zP = 0;
      const pP = new Uint8Array(AP.buffer.byteLength);
      for (let gP = 0; gP < PP.lines; gP++)
        for (let JP = 0; JP < PP.channels; JP++) {
          const PP = SP[JP],
            RP = PP.nx * PP.size,
            fP = new Uint8Array(AP.buffer, PP.end * wP, RP * wP);
          pP.set(fP, zP), zP += RP * wP, PP.end += RP
        }
      return new DataView(pP.buffer)
    }
    var sJ, SJ = RP(44651);
    ! function(PP) {
      PP[PP.Float = 0] = "Float", PP[PP.HalfFloat = 1] = "HalfFloat"
    }(sJ || (sJ = {}));
    class GJ {}
    async function lJ(PP, JP, RP, AP) {
      const fP = {
        size: 0,
        viewer: JP,
        array: new Uint8Array(JP.buffer),
        offset: RP,
        width: PP.dataWindow.xMax - PP.dataWindow.xMin + 1,
        height: PP.dataWindow.yMax - PP.dataWindow.yMin + 1,
        channels: PP.channels.length,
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
      switch (PP.compression) {
        case ZP.NO_COMPRESSION:
          fP.lines = 1, fP.uncompress = PJ;
          break;
        case ZP.RLE_COMPRESSION:
          fP.lines = 1, fP.uncompress = JJ;
          break;
        case ZP.ZIPS_COMPRESSION:
          fP.lines = 1, fP.uncompress = RJ, await SJ.e.LoadScriptAsync(GJ.FFLATEUrl);
          break;
        case ZP.ZIP_COMPRESSION:
          fP.lines = 16, fP.uncompress = RJ, await SJ.e.LoadScriptAsync(GJ.FFLATEUrl);
          break;
        case ZP.PIZ_COMPRESSION:
          fP.lines = 32, fP.uncompress = fJ;
          break;
        case ZP.PXR24_COMPRESSION:
          fP.lines = 16, fP.uncompress = AJ, await SJ.e.LoadScriptAsync(GJ.FFLATEUrl);
          break;
        default:
          throw new Error(ZP[PP.compression] + " is unsupported")
      }
      fP.scanlineBlockSize = fP.lines;
      const sP = {};
      for (const GP of PP.channels) switch (GP.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          sP[GP.name] = !0, fP.type = GP.pixelType
      }
      let SP = !1;
      if (sP.R && sP.G && sP.B && sP.A) fP.outputChannels = 4, fP.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (sP.R && sP.G && sP.B) SP = !0, fP.outputChannels = 4, fP.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (sP.R && sP.G) fP.outputChannels = 2, fP.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (sP.R) fP.outputChannels = 1, fP.decodeChannels = {
        R: 0
      };
      else {
        if (!sP.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        fP.outputChannels = 1, fP.decodeChannels = {
          Y: 0
        }
      }
      if (1 === fP.type) switch (AP) {
        case sJ.Float:
          fP.getter = OP, fP.inputSize = wP;
          break;
        case sJ.HalfFloat:
          fP.getter = YP, fP.inputSize = wP
      } else {
        if (2 !== fP.type) throw new Error("Unsupported pixelType " + fP.type + " for " + PP.compression);
        switch (AP) {
          case sJ.Float:
            fP.getter = mP, fP.inputSize = GP;
            break;
          case sJ.HalfFloat:
            fP.getter = rP, fP.inputSize = GP
        }
      }
      fP.blockCount = fP.height / fP.scanlineBlockSize;
      for (let GP = 0; GP < fP.blockCount; GP++) WP(JP, RP);
      const lP = fP.width * fP.height * fP.outputChannels;
      switch (AP) {
        case sJ.Float:
          fP.byteArray = new Float32Array(lP), fP.textureType = 1, SP && fP.byteArray.fill(1, 0, lP);
          break;
        case sJ.HalfFloat:
          fP.byteArray = new Uint16Array(lP), fP.textureType = 2, SP && fP.byteArray.fill(15360, 0, lP);
          break;
        default:
          throw new Error("Unsupported type: " + AP)
      }
      let IP = 0;
      for (const GP of PP.channels) void 0 !== fP.decodeChannels[GP.name] && (fP.channelLineOffsets[GP.name] = IP * fP.width), IP += 2 * GP.pixelType;
      return fP.bytesPerLine = fP.width * IP, fP.outLineWidth = fP.width * fP.outputChannels, "INCREASING_Y" === PP.lineOrder ? fP.scanOrder = PP => PP : fP.scanOrder = PP => fP.height - 1 - PP, 4 == fP.outputChannels ? (fP.format = 5, fP.linearSpace = !0) : (fP.format = 6, fP.linearSpace = !1), fP
    }

    function wJ(PP, JP, RP, AP) {
      const fP = {
        value: 0
      };
      for (let sP = 0; sP < PP.height / PP.scanlineBlockSize; sP++) {
        const SP = TP(RP, AP) - JP.dataWindow.yMin;
        PP.size = hP(RP, AP), PP.lines = SP + PP.scanlineBlockSize > PP.height ? PP.height - SP : PP.scanlineBlockSize;
        const GP = PP.size < PP.lines * PP.bytesPerLine && PP.uncompress ? PP.uncompress(PP) : PJ(PP);
        AP.value += PP.size;
        for (let RP = 0; RP < PP.scanlineBlockSize; RP++) {
          const AP = sP * PP.scanlineBlockSize,
            SP = RP + PP.scanOrder(AP);
          if (SP >= PP.height) continue;
          const lP = RP * PP.bytesPerLine,
            wP = (PP.height - 1 - SP) * PP.outLineWidth;
          for (let RP = 0; RP < PP.channels; RP++) {
            const AP = JP.channels[RP].name,
              sP = PP.channelLineOffsets[AP],
              SP = PP.decodeChannels[AP];
            if (void 0 !== SP) {
              fP.value = lP + sP;
              for (let JP = 0; JP < PP.width; JP++) {
                const RP = wP + JP * PP.outputChannels + SP;
                PP.byteArray && (PP.byteArray[RP] = PP.getter(GP, fP))
              }
            }
          }
        }
      }
    }
    GJ.DefaultOutputType = sJ.HalfFloat, GJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class IJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(PP, JP, RP, AP, fP) {
        throw ".exr not supported in Cube."
      }
      loadData(PP, JP, RP) {
        const fP = new DataView(PP.buffer),
          sP = {
            value: 0
          },
          SP = FP(fP, sP);
        lJ(SP, fP, sP, GJ.DefaultOutputType).then((PP => {
          wJ(PP, SP, fP, sP);
          const AP = SP.dataWindow.xMax - SP.dataWindow.xMin + 1,
            GP = SP.dataWindow.yMax - SP.dataWindow.yMin + 1;
          RP(AP, GP, JP.generateMipMaps, !1, (() => {
            const RP = JP.Ky();
            JP.format = SP.format, JP.type = PP.textureType, JP.invertY = !1, JP._gammaSpace = !SP.linearSpace, PP.byteArray && RP._uploadDataToTextureDirectly(JP, PP.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((PP => {
          AP.e.Error("Failed to load EXR texture: ", PP)
        }))
      }
    }
    async function gJ(PP) {
      const JP = new DataView(PP),
        RP = {
          value: 0
        },
        fP = FP(JP, RP);
      try {
        const PP = await lJ(fP, JP, RP, sJ.Float);
        return wJ(PP, fP, JP, RP), PP.byteArray ? {
          width: fP.dataWindow.xMax - fP.dataWindow.xMin + 1,
          height: fP.dataWindow.yMax - fP.dataWindow.yMin + 1,
          data: new Float32Array(PP.byteArray)
        } : (AP.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (sP) {
        AP.e.Error("Failed to load EXR data: ", sP)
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
for (const PP in modules) Object.freeze(modules[PP]);