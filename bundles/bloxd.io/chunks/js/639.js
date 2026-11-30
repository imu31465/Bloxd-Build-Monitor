export const id = 639;
export const ids = [639];
export const modules = {
  54741: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ReadExrDataAsync: () => cD,
      _ExrTextureLoader: () => bD
    });
    var oC = lC(40814),
      aC = lC(39177),
      PC = lC(42619);
    const AC = 4,
      KC = 4,
      LC = 1,
      vC = 2,
      bC = 8,
      cC = 65536,
      hC = cC >> 3,
      kC = 14,
      QC = 65537,
      rC = 1 << kC,
      yC = rC - 1,
      iC = 59,
      XC = 63,
      RC = 2 + XC - iC;
    var EC, xC;

    function nC(CC, DC) {
      const lC = new Uint8Array(CC);
      let oC = 0;
      for (; 0 != lC[DC.value + oC];) oC += 1;
      const aC = (new TextDecoder).decode(lC.slice(DC.value, DC.value + oC));
      return DC.value = DC.value + oC + 1, aC
    }

    function wC(CC, DC) {
      const lC = CC.getInt32(DC.value, !0);
      return DC.value += AC, lC
    }

    function uC(CC, DC) {
      const lC = CC.getUint32(DC.value, !0);
      return DC.value += AC, lC
    }

    function jC(CC, DC) {
      const lC = CC.getUint8(DC.value);
      return DC.value += LC, lC
    }

    function SC(CC, DC) {
      const lC = CC.getUint16(DC.value, !0);
      return DC.value += vC, lC
    }

    function BC(CC, DC) {
      const lC = CC[DC.value];
      return DC.value += LC, lC
    }

    function sC(CC, DC) {
      let lC;
      return lC = "getBigInt64" in DataView.prototype ? Number(CC.getBigInt64(DC.value, !0)) : CC.getUint32(DC.value + 4, !0) + Number(CC.getUint32(DC.value, !0) << 32), DC.value += bC, lC
    }

    function ZC(CC, DC) {
      const lC = CC.getFloat32(DC.value, !0);
      return DC.value += KC, lC
    }

    function UC(CC, DC) {
      return (0, PC.d)(SC(CC, DC))
    }

    function TC(CC, DC) {
      return (0, PC.g)((0, aC.Clamp)(ZC(CC, DC), -PC.f, PC.f))
    }

    function dC(CC, DC, lC, oC) {
      switch (lC) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(CC, DC, lC) {
            const oC = (new TextDecoder).decode(new Uint8Array(CC).slice(DC.value, DC.value + lC));
            return DC.value = DC.value + lC, oC
          }(CC.buffer, DC, oC);
        case "chlist":
          return function(CC, DC, lC) {
            const oC = DC.value,
              aC = [];
            for (; DC.value < oC + lC - 1;) {
              const lC = nC(CC.buffer, DC),
                oC = wC(CC, DC),
                PC = jC(CC, DC);
              DC.value += 3;
              const AC = wC(CC, DC),
                KC = wC(CC, DC);
              aC.push({
                name: lC,
                pixelType: oC,
                pLinear: PC,
                xSampling: AC,
                ySampling: KC
              })
            }
            return DC.value += 1, aC
          }(CC, DC, oC);
        case "chromaticities":
          return function(CC, DC) {
            return {
              redX: ZC(CC, DC),
              redY: ZC(CC, DC),
              greenX: ZC(CC, DC),
              greenY: ZC(CC, DC),
              blueX: ZC(CC, DC),
              blueY: ZC(CC, DC),
              whiteX: ZC(CC, DC),
              whiteY: ZC(CC, DC)
            }
          }(CC, DC);
        case "compression":
          return function(CC, DC) {
            return jC(CC, DC)
          }(CC, DC);
        case "box2i":
          return function(CC, DC) {
            return {
              xMin: wC(CC, DC),
              yMin: wC(CC, DC),
              xMax: wC(CC, DC),
              yMax: wC(CC, DC)
            }
          }(CC, DC);
        case "lineOrder":
          return function(CC, DC) {
            const lC = jC(CC, DC);
            return xC[lC]
          }(CC, DC);
        case "float":
          return ZC(CC, DC);
        case "v2f":
          return function(CC, DC) {
            return [ZC(CC, DC), ZC(CC, DC)]
          }(CC, DC);
        case "v3f":
          return function(CC, DC) {
            return [ZC(CC, DC), ZC(CC, DC), ZC(CC, DC)]
          }(CC, DC);
        case "int":
          return wC(CC, DC);
        case "rational":
          return function(CC, DC) {
            return [wC(CC, DC), uC(CC, DC)]
          }(CC, DC);
        case "timecode":
          return function(CC, DC) {
            return [uC(CC, DC), uC(CC, DC)]
          }(CC, DC);
        case "preview":
          return DC.value += oC, "skipped";
        default:
          return void(DC.value += oC)
      }
    }

    function MC(CC) {
      for (let DC = 1; DC < CC.length; DC++) {
        const lC = CC[DC - 1] + CC[DC] - 128;
        CC[DC] = lC
      }
    }

    function IC(CC, DC) {
      let lC = 0,
        oC = Math.floor((CC.length + 1) / 2),
        aC = 0;
      const PC = CC.length - 1;
      for (; !(aC > PC) && (DC[aC++] = CC[lC++], !(aC > PC));) DC[aC++] = CC[oC++]
    }! function(CC) {
      CC[CC.NO_COMPRESSION = 0] = "NO_COMPRESSION", CC[CC.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", CC[CC.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", CC[CC.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", CC[CC.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", CC[CC.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(EC || (EC = {})),
    function(CC) {
      CC[CC.INCREASING_Y = 0] = "INCREASING_Y", CC[CC.DECREASING_Y = 1] = "DECREASING_Y"
    }(xC || (xC = {}));
    const eC = 20000630;

    function qC(CC, DC) {
      if (CC.getUint32(0, !0) != eC) throw new Error("Incorrect OpenEXR format");
      const lC = CC.getUint8(4),
        aC = CC.getUint8(5),
        PC = {
          singleTile: !!(2 & aC),
          longName: !!(4 & aC),
          deepFormat: !!(8 & aC),
          multiPart: !!(16 & aC)
        };
      DC.value = 8;
      const AC = {};
      let KC = !0;
      for (; KC;) {
        const lC = nC(CC.buffer, DC);
        if (lC) {
          const aC = nC(CC.buffer, DC),
            PC = dC(CC, DC, aC, uC(CC, DC));
          void 0 === PC ? oC.c.Warn(`Unknown header attribute type ${aC}'.`) : AC[lC] = PC
        } else KC = !1
      }
      if (0 != (-5 & aC)) throw new Error("Unsupported file format");
      return {
        version: lC,
        spec: PC,
        ...AC
      }
    }
    const tC = 32768,
      FC = 65535;

    function JC(CC, DC, lC, oC, aC) {
      for (; lC < CC;) DC = DC << 8 | BC(oC, aC), lC += 8;
      return {
        l: DC >> (lC -= CC) & (1 << CC) - 1,
        c: DC,
        lc: lC
      }
    }

    function OC(CC, DC, lC, oC) {
      return {
        c: CC = CC << 8 | BC(lC, oC),
        lc: DC += 8
      }
    }

    function VC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      if (CC == DC) {
        if (oC < 8) {
          const CC = OC(lC, oC, aC, PC);
          lC = CC.c, oC = CC.lc
        }
        let CC = lC >> (oC -= 8);
        if (CC = new Uint8Array([CC])[0], KC.value + CC > LC) return null;
        const DC = AC[KC.value - 1];
        for (; CC-- > 0;) AC[KC.value++] = DC
      } else {
        if (!(KC.value < LC)) return null;
        AC[KC.value++] = CC
      }
      return {
        c: lC,
        lc: oC
      }
    }
    const HC = new Array(59);

    function WC(CC, DC, lC, oC, aC, PC) {
      const AC = DC;
      let KC = 0,
        LC = 0;
      for (; oC <= aC; oC++) {
        if (AC.value - DC.value > lC) return;
        let vC = JC(6, KC, LC, CC, AC);
        const bC = vC.l;
        if (KC = vC.c, LC = vC.lc, PC[oC] = bC, bC == XC) {
          if (AC.value - DC.value > lC) throw new Error("Error in HufUnpackEncTable");
          vC = JC(8, KC, LC, CC, AC);
          let bC = vC.l + RC;
          if (KC = vC.c, LC = vC.lc, oC + bC > aC + 1) throw new Error("Error in HufUnpackEncTable");
          for (; bC--;) PC[oC++] = 0;
          oC--
        } else if (bC >= iC) {
          let CC = bC - iC + 2;
          if (oC + CC > aC + 1) throw new Error("Error in HufUnpackEncTable");
          for (; CC--;) PC[oC++] = 0;
          oC--
        }
      }! function(CC) {
        for (let lC = 0; lC <= 58; ++lC) HC[lC] = 0;
        for (let lC = 0; lC < QC; ++lC) HC[CC[lC]] += 1;
        let DC = 0;
        for (let lC = 58; lC > 0; --lC) {
          const CC = DC + HC[lC] >> 1;
          HC[lC] = DC, DC = CC
        }
        for (let lC = 0; lC < QC; ++lC) {
          const DC = CC[lC];
          DC > 0 && (CC[lC] = DC | HC[DC]++ << 6)
        }
      }(PC)
    }

    function mC(CC) {
      return 63 & CC
    }

    function fC(CC) {
      return CC >> 6
    }

    function GC(CC, DC, lC, oC, aC, PC) {
      const AC = lC.value,
        KC = uC(DC, lC),
        LC = uC(DC, lC);
      lC.value += 4;
      const vC = uC(DC, lC);
      if (lC.value += 4, KC < 0 || KC >= QC || LC < 0 || LC >= QC) throw new Error("Wrong HUF_ENCSIZE");
      const bC = new Array(QC),
        cC = new Array(rC);
      ! function(CC) {
        for (let DC = 0; DC < rC; DC++) CC[DC] = {}, CC[DC].len = 0, CC[DC].lit = 0, CC[DC].p = null
      }(cC);
      if (WC(CC, lC, oC - (lC.value - AC), KC, LC, bC), vC > 8 * (oC - (lC.value - AC))) throw new Error("Wrong hufUncompress");
      ! function(CC, DC, lC, oC) {
        for (; DC <= lC; DC++) {
          const lC = fC(CC[DC]),
            aC = mC(CC[DC]);
          if (lC >> aC) throw new Error("Invalid table entry");
          if (aC > kC) {
            const CC = oC[lC >> aC - kC];
            if (CC.len) throw new Error("Invalid table entry");
            if (CC.lit++, CC.p) {
              const DC = CC.p;
              CC.p = new Array(CC.lit);
              for (let lC = 0; lC < CC.lit - 1; ++lC) CC.p[lC] = DC[lC]
            } else CC.p = new Array(1);
            CC.p[CC.lit - 1] = DC
          } else if (aC) {
            let CC = 0;
            for (let PC = 1 << kC - aC; PC > 0; PC--) {
              const PC = oC[(lC << kC - aC) + CC];
              if (PC.len || PC.p) throw new Error("Invalid table entry");
              PC.len = aC, PC.lit = DC, CC++
            }
          }
        }
      }(bC, KC, LC, cC),
      function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        let vC = 0,
          bC = 0;
        const cC = AC,
          hC = Math.trunc(oC.value + (aC + 7) / 8);
        for (; oC.value < hC;) {
          let aC = OC(vC, bC, lC, oC);
          for (vC = aC.c, bC = aC.lc; bC >= kC;) {
            const AC = DC[vC >> bC - kC & yC];
            if (AC.len) {
              bC -= AC.len;
              const CC = VC(AC.lit, PC, vC, bC, lC, oC, KC, LC, cC);
              CC && (vC = CC.c, bC = CC.lc)
            } else {
              if (!AC.p) throw new Error("hufDecode issues");
              let DC;
              for (DC = 0; DC < AC.lit; DC++) {
                const kC = mC(CC[AC.p[DC]]);
                for (; bC < kC && oC.value < hC;) aC = OC(vC, bC, lC, oC), vC = aC.c, bC = aC.lc;
                if (bC >= kC && fC(CC[AC.p[DC]]) == (vC >> bC - kC & (1 << kC) - 1)) {
                  bC -= kC;
                  const CC = VC(AC.p[DC], PC, vC, bC, lC, oC, KC, LC, cC);
                  CC && (vC = CC.c, bC = CC.lc);
                  break
                }
              }
              if (DC == AC.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const QC = 8 - aC & 7;
        for (vC >>= QC, bC -= QC; bC > 0;) {
          const CC = DC[vC << kC - bC & yC];
          if (!CC.len) throw new Error("HufDecode issues");
          {
            bC -= CC.len;
            const DC = VC(CC.lit, PC, vC, bC, lC, oC, KC, LC, cC);
            DC && (vC = DC.c, bC = DC.lc)
          }
        }
      }(bC, cC, CC, lC, vC, LC, PC, aC, {
        value: 0
      })
    }

    function gC(CC) {
      return 65535 & CC
    }

    function zC(CC) {
      const DC = gC(CC);
      return DC > 32767 ? DC - 65536 : DC
    }

    function YC(CC, DC) {
      const lC = zC(CC),
        oC = zC(DC),
        aC = lC + (1 & oC) + (oC >> 1);
      return {
        a: aC,
        b: aC - oC
      }
    }

    function NC(CC, DC) {
      const lC = gC(CC),
        oC = gC(DC),
        aC = lC - (oC >> 1) & FC;
      return {
        a: oC + aC - tC & FC,
        b: aC
      }
    }

    function pC(CC, DC, lC, oC, aC, PC, AC) {
      const KC = AC < 16384,
        LC = lC > aC ? aC : lC;
      let vC, bC, cC = 1;
      for (; cC <= LC;) cC <<= 1;
      for (cC >>= 1, vC = cC, cC >>= 1; cC >= 1;) {
        bC = 0;
        const AC = bC + PC * (aC - vC),
          LC = PC * cC,
          hC = PC * vC,
          kC = oC * cC,
          QC = oC * vC;
        let rC, yC, iC, XC;
        for (; bC <= AC; bC += hC) {
          let aC = bC;
          const PC = bC + oC * (lC - vC);
          for (; aC <= PC; aC += QC) {
            const lC = aC + kC,
              oC = aC + LC,
              PC = oC + kC;
            if (KC) {
              let AC = YC(CC[aC + DC], CC[oC + DC]);
              rC = AC.a, iC = AC.b, AC = YC(CC[lC + DC], CC[PC + DC]), yC = AC.a, XC = AC.b, AC = YC(rC, yC), CC[aC + DC] = AC.a, CC[lC + DC] = AC.b, AC = YC(iC, XC), CC[oC + DC] = AC.a, CC[PC + DC] = AC.b
            } else {
              let AC = NC(CC[aC + DC], CC[oC + DC]);
              rC = AC.a, iC = AC.b, AC = NC(CC[lC + DC], CC[PC + DC]), yC = AC.a, XC = AC.b, AC = NC(rC, yC), CC[aC + DC] = AC.a, CC[lC + DC] = AC.b, AC = NC(iC, XC), CC[oC + DC] = AC.a, CC[PC + DC] = AC.b
            }
          }
          if (lC & cC) {
            const lC = aC + LC;
            let oC;
            oC = KC ? YC(CC[aC + DC], CC[lC + DC]) : NC(CC[aC + DC], CC[lC + DC]), rC = oC.a, CC[lC + DC] = oC.b, CC[aC + DC] = rC
          }
        }
        if (aC & cC) {
          let aC = bC;
          const PC = bC + oC * (lC - vC);
          for (; aC <= PC; aC += QC) {
            const lC = aC + kC;
            let oC;
            oC = KC ? YC(CC[aC + DC], CC[lC + DC]) : NC(CC[aC + DC], CC[lC + DC]), rC = oC.a, CC[lC + DC] = oC.b, CC[aC + DC] = rC
          }
        }
        vC = cC, cC >>= 1
      }
      return bC
    }

    function CD(CC) {
      return new DataView(CC.array.buffer, CC.offset.value, CC.size)
    }

    function DD(CC) {
      const DC = CC.viewer.buffer.slice(CC.offset.value, CC.offset.value + CC.size),
        lC = new Uint8Array(function(CC) {
          let DC = CC.byteLength;
          const lC = [];
          let oC = 0;
          const aC = new DataView(CC);
          for (; DC > 0;) {
            const CC = aC.getInt8(oC++);
            if (CC < 0) {
              const PC = -CC;
              DC -= PC + 1;
              for (let CC = 0; CC < PC; CC++) lC.push(aC.getUint8(oC++))
            } else {
              const PC = CC;
              DC -= 2;
              const AC = aC.getUint8(oC++);
              for (let CC = 0; CC < PC + 1; CC++) lC.push(AC)
            }
          }
          return lC
        }(DC)),
        oC = new Uint8Array(lC.length);
      return MC(lC), IC(lC, oC), new DataView(oC.buffer)
    }

    function lD(CC) {
      const DC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
        lC = fflate.unzlibSync(DC),
        oC = new Uint8Array(lC.length);
      return MC(lC), IC(lC, oC), new DataView(oC.buffer)
    }

    function oD(CC) {
      const DC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
        lC = fflate.unzlibSync(DC),
        oC = CC.lines * CC.channels * CC.width,
        aC = 1 == CC.type ? new Uint16Array(oC) : new Uint32Array(oC);
      let PC = 0,
        AC = 0;
      const KC = new Array(4);
      for (let LC = 0; LC < CC.lines; LC++)
        for (let DC = 0; DC < CC.channels; DC++) {
          let DC = 0;
          switch (CC.type) {
            case 1:
              KC[0] = PC, KC[1] = KC[0] + CC.width, PC = KC[1] + CC.width;
              for (let oC = 0; oC < CC.width; ++oC) {
                DC += lC[KC[0]++] << 8 | lC[KC[1]++], aC[AC] = DC, AC++
              }
              break;
            case 2:
              KC[0] = PC, KC[1] = KC[0] + CC.width, KC[2] = KC[1] + CC.width, PC = KC[2] + CC.width;
              for (let oC = 0; oC < CC.width; ++oC) {
                DC += lC[KC[0]++] << 24 | lC[KC[1]++] << 16 | lC[KC[2]++] << 8, aC[AC] = DC, AC++
              }
          }
        }
      return new DataView(aC.buffer)
    }

    function aD(CC) {
      const DC = CC.viewer,
        lC = {
          value: CC.offset.value
        },
        oC = new Uint16Array(CC.width * CC.scanlineBlockSize * (CC.channels * CC.type)),
        aC = new Uint8Array(hC);
      let PC = 0;
      const AC = new Array(CC.channels);
      for (let vC = 0; vC < CC.channels; vC++) AC[vC] = {}, AC[vC].start = PC, AC[vC].end = AC[vC].start, AC[vC].nx = CC.width, AC[vC].ny = CC.lines, AC[vC].size = CC.type, PC += AC[vC].nx * AC[vC].ny * AC[vC].size;
      const KC = SC(DC, lC),
        LC = SC(DC, lC);
      if (LC >= hC) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (KC <= LC)
        for (let vC = 0; vC < LC - KC + 1; vC++) aC[vC + KC] = jC(DC, lC);
      const bC = new Uint16Array(cC),
        kC = function(CC, DC) {
          let lC = 0;
          for (let aC = 0; aC < cC; ++aC)(0 == aC || CC[aC >> 3] & 1 << (7 & aC)) && (DC[lC++] = aC);
          const oC = lC - 1;
          for (; lC < cC;) DC[lC++] = 0;
          return oC
        }(aC, bC),
        QC = uC(DC, lC);
      GC(CC.array, DC, lC, QC, oC, PC);
      for (let vC = 0; vC < CC.channels; ++vC) {
        const CC = AC[vC];
        for (let DC = 0; DC < AC[vC].size; ++DC) pC(oC, CC.start + DC, CC.nx, CC.size, CC.ny, CC.nx * CC.size, kC)
      }! function(CC, DC, lC) {
        for (let oC = 0; oC < lC; ++oC) DC[oC] = CC[DC[oC]]
      }(bC, oC, PC);
      let rC = 0;
      const yC = new Uint8Array(oC.buffer.byteLength);
      for (let cC = 0; cC < CC.lines; cC++)
        for (let DC = 0; DC < CC.channels; DC++) {
          const CC = AC[DC],
            lC = CC.nx * CC.size,
            aC = new Uint8Array(oC.buffer, CC.end * vC, lC * vC);
          yC.set(aC, rC), rC += lC * vC, CC.end += lC
        }
      return new DataView(yC.buffer)
    }
    var PD, AD = lC(42651);
    ! function(CC) {
      CC[CC.Float = 0] = "Float", CC[CC.HalfFloat = 1] = "HalfFloat"
    }(PD || (PD = {}));
    class KD {}
    async function LD(CC, DC, lC, oC) {
      const aC = {
        size: 0,
        viewer: DC,
        array: new Uint8Array(DC.buffer),
        offset: lC,
        width: CC.dataWindow.xMax - CC.dataWindow.xMin + 1,
        height: CC.dataWindow.yMax - CC.dataWindow.yMin + 1,
        channels: CC.channels.length,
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
      switch (CC.compression) {
        case EC.NO_COMPRESSION:
          aC.lines = 1, aC.uncompress = CD;
          break;
        case EC.RLE_COMPRESSION:
          aC.lines = 1, aC.uncompress = DD;
          break;
        case EC.ZIPS_COMPRESSION:
          aC.lines = 1, aC.uncompress = lD, await AD.j.LoadScriptAsync(KD.FFLATEUrl);
          break;
        case EC.ZIP_COMPRESSION:
          aC.lines = 16, aC.uncompress = lD, await AD.j.LoadScriptAsync(KD.FFLATEUrl);
          break;
        case EC.PIZ_COMPRESSION:
          aC.lines = 32, aC.uncompress = aD;
          break;
        case EC.PXR24_COMPRESSION:
          aC.lines = 16, aC.uncompress = oD, await AD.j.LoadScriptAsync(KD.FFLATEUrl);
          break;
        default:
          throw new Error(EC[CC.compression] + " is unsupported")
      }
      aC.scanlineBlockSize = aC.lines;
      const PC = {};
      for (const KC of CC.channels) switch (KC.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          PC[KC.name] = !0, aC.type = KC.pixelType
      }
      let AC = !1;
      if (PC.R && PC.G && PC.B && PC.A) aC.outputChannels = 4, aC.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (PC.R && PC.G && PC.B) AC = !0, aC.outputChannels = 4, aC.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (PC.R && PC.G) aC.outputChannels = 2, aC.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (PC.R) aC.outputChannels = 1, aC.decodeChannels = {
        R: 0
      };
      else {
        if (!PC.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        aC.outputChannels = 1, aC.decodeChannels = {
          Y: 0
        }
      }
      if (1 === aC.type) switch (oC) {
        case PD.Float:
          aC.getter = UC, aC.inputSize = vC;
          break;
        case PD.HalfFloat:
          aC.getter = SC, aC.inputSize = vC
      } else {
        if (2 !== aC.type) throw new Error("Unsupported pixelType " + aC.type + " for " + CC.compression);
        switch (oC) {
          case PD.Float:
            aC.getter = ZC, aC.inputSize = KC;
            break;
          case PD.HalfFloat:
            aC.getter = TC, aC.inputSize = KC
        }
      }
      aC.blockCount = aC.height / aC.scanlineBlockSize;
      for (let KC = 0; KC < aC.blockCount; KC++) sC(DC, lC);
      const LC = aC.width * aC.height * aC.outputChannels;
      switch (oC) {
        case PD.Float:
          aC.byteArray = new Float32Array(LC), aC.textureType = 1, AC && aC.byteArray.fill(1, 0, LC);
          break;
        case PD.HalfFloat:
          aC.byteArray = new Uint16Array(LC), aC.textureType = 2, AC && aC.byteArray.fill(15360, 0, LC);
          break;
        default:
          throw new Error("Unsupported type: " + oC)
      }
      let bC = 0;
      for (const KC of CC.channels) void 0 !== aC.decodeChannels[KC.name] && (aC.channelLineOffsets[KC.name] = bC * aC.width), bC += 2 * KC.pixelType;
      return aC.bytesPerLine = aC.width * bC, aC.outLineWidth = aC.width * aC.outputChannels, "INCREASING_Y" === CC.lineOrder ? aC.scanOrder = CC => CC : aC.scanOrder = CC => aC.height - 1 - CC, 4 == aC.outputChannels ? (aC.format = 5, aC.linearSpace = !0) : (aC.format = 6, aC.linearSpace = !1), aC
    }

    function vD(CC, DC, lC, oC) {
      const aC = {
        value: 0
      };
      for (let PC = 0; PC < CC.height / CC.scanlineBlockSize; PC++) {
        const AC = wC(lC, oC) - DC.dataWindow.yMin;
        CC.size = uC(lC, oC), CC.lines = AC + CC.scanlineBlockSize > CC.height ? CC.height - AC : CC.scanlineBlockSize;
        const KC = CC.size < CC.lines * CC.bytesPerLine && CC.uncompress ? CC.uncompress(CC) : CD(CC);
        oC.value += CC.size;
        for (let lC = 0; lC < CC.scanlineBlockSize; lC++) {
          const oC = PC * CC.scanlineBlockSize,
            AC = lC + CC.scanOrder(oC);
          if (AC >= CC.height) continue;
          const LC = lC * CC.bytesPerLine,
            vC = (CC.height - 1 - AC) * CC.outLineWidth;
          for (let lC = 0; lC < CC.channels; lC++) {
            const oC = DC.channels[lC].name,
              PC = CC.channelLineOffsets[oC],
              AC = CC.decodeChannels[oC];
            if (void 0 !== AC) {
              aC.value = LC + PC;
              for (let DC = 0; DC < CC.width; DC++) {
                const lC = vC + DC * CC.outputChannels + AC;
                CC.byteArray && (CC.byteArray[lC] = CC.getter(KC, aC))
              }
            }
          }
        }
      }
    }
    KD.DefaultOutputType = PD.HalfFloat, KD.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class bD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, DC, lC, oC, aC) {
        throw ".exr not supported in Cube."
      }
      loadData(CC, DC, lC) {
        const aC = new DataView(CC.buffer),
          PC = {
            value: 0
          },
          AC = qC(aC, PC);
        LD(AC, aC, PC, KD.DefaultOutputType).then((CC => {
          vD(CC, AC, aC, PC);
          const oC = AC.dataWindow.xMax - AC.dataWindow.xMin + 1,
            KC = AC.dataWindow.yMax - AC.dataWindow.yMin + 1;
          lC(oC, KC, DC.generateMipMaps, !1, (() => {
            const lC = DC.eQ();
            DC.format = AC.format, DC.type = CC.textureType, DC.invertY = !1, DC._gammaSpace = !AC.linearSpace, CC.byteArray && lC._uploadDataToTextureDirectly(DC, CC.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((CC => {
          oC.c.Error("Failed to load EXR texture: ", CC)
        }))
      }
    }
    async function cD(CC) {
      const DC = new DataView(CC),
        lC = {
          value: 0
        },
        aC = qC(DC, lC);
      try {
        const CC = await LD(aC, DC, lC, PD.Float);
        return vD(CC, aC, DC, lC), CC.byteArray ? {
          width: aC.dataWindow.xMax - aC.dataWindow.xMin + 1,
          height: aC.dataWindow.yMax - aC.dataWindow.yMin + 1,
          data: new Float32Array(CC.byteArray)
        } : (oC.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (PC) {
        oC.c.Error("Failed to load EXR data: ", PC)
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
for (const CC in modules) Object.freeze(modules[CC]);