export const id = 649;
export const ids = [649];
export const modules = {
  55530: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ReadExrDataAsync: () => KM,
      _ExrTextureLoader: () => UM
    });
    var Be = Pe(41287),
      fe = Pe(39582),
      Ee = Pe(43083);
    const Ne = 4,
      Qe = 4,
      Fe = 1,
      ge = 2,
      Ue = 8,
      Ke = 65536,
      ke = Ke >> 3,
      ie = 14,
      de = 65537,
      me = 1 << ie,
      Oe = me - 1,
      Re = 59,
      ue = 63,
      Ze = 2 + ue - Re;
    var Se, re;

    function Ie(ee, Me) {
      const Pe = new Uint8Array(ee);
      let Be = 0;
      for (; 0 != Pe[Me.value + Be];) Be += 1;
      const fe = (new TextDecoder).decode(Pe.slice(Me.value, Me.value + Be));
      return Me.value = Me.value + Be + 1, fe
    }

    function De(ee, Me) {
      const Pe = ee.getInt32(Me.value, !0);
      return Me.value += Ne, Pe
    }

    function be(ee, Me) {
      const Pe = ee.getUint32(Me.value, !0);
      return Me.value += Ne, Pe
    }

    function ve(ee, Me) {
      const Pe = ee.getUint8(Me.value);
      return Me.value += Fe, Pe
    }

    function ne(ee, Me) {
      const Pe = ee.getUint16(Me.value, !0);
      return Me.value += ge, Pe
    }

    function Ae(ee, Me) {
      const Pe = ee[Me.value];
      return Me.value += Fe, Pe
    }

    function ae(ee, Me) {
      let Pe;
      return Pe = "getBigInt64" in DataView.prototype ? Number(ee.getBigInt64(Me.value, !0)) : ee.getUint32(Me.value + 4, !0) + Number(ee.getUint32(Me.value, !0) << 32), Me.value += Ue, Pe
    }

    function oe(ee, Me) {
      const Pe = ee.getFloat32(Me.value, !0);
      return Me.value += Qe, Pe
    }

    function we(ee, Me) {
      return (0, Ee.c)(ne(ee, Me))
    }

    function Je(ee, Me) {
      return (0, Ee.h)((0, fe.Clamp)(oe(ee, Me), -Ee.g, Ee.g))
    }

    function Xe(ee, Me, Pe, Be) {
      switch (Pe) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ee, Me, Pe) {
            const Be = (new TextDecoder).decode(new Uint8Array(ee).slice(Me.value, Me.value + Pe));
            return Me.value = Me.value + Pe, Be
          }(ee.buffer, Me, Be);
        case "chlist":
          return function(ee, Me, Pe) {
            const Be = Me.value,
              fe = [];
            for (; Me.value < Be + Pe - 1;) {
              const Pe = Ie(ee.buffer, Me),
                Be = De(ee, Me),
                Ee = ve(ee, Me);
              Me.value += 3;
              const Ne = De(ee, Me),
                Qe = De(ee, Me);
              fe.push({
                name: Pe,
                pixelType: Be,
                pLinear: Ee,
                xSampling: Ne,
                ySampling: Qe
              })
            }
            return Me.value += 1, fe
          }(ee, Me, Be);
        case "chromaticities":
          return function(ee, Me) {
            return {
              redX: oe(ee, Me),
              redY: oe(ee, Me),
              greenX: oe(ee, Me),
              greenY: oe(ee, Me),
              blueX: oe(ee, Me),
              blueY: oe(ee, Me),
              whiteX: oe(ee, Me),
              whiteY: oe(ee, Me)
            }
          }(ee, Me);
        case "compression":
          return function(ee, Me) {
            return ve(ee, Me)
          }(ee, Me);
        case "box2i":
          return function(ee, Me) {
            return {
              xMin: De(ee, Me),
              yMin: De(ee, Me),
              xMax: De(ee, Me),
              yMax: De(ee, Me)
            }
          }(ee, Me);
        case "lineOrder":
          return function(ee, Me) {
            const Pe = ve(ee, Me);
            return re[Pe]
          }(ee, Me);
        case "float":
          return oe(ee, Me);
        case "v2f":
          return function(ee, Me) {
            return [oe(ee, Me), oe(ee, Me)]
          }(ee, Me);
        case "v3f":
          return function(ee, Me) {
            return [oe(ee, Me), oe(ee, Me), oe(ee, Me)]
          }(ee, Me);
        case "int":
          return De(ee, Me);
        case "rational":
          return function(ee, Me) {
            return [De(ee, Me), be(ee, Me)]
          }(ee, Me);
        case "timecode":
          return function(ee, Me) {
            return [be(ee, Me), be(ee, Me)]
          }(ee, Me);
        case "preview":
          return Me.value += Be, "skipped";
        default:
          return void(Me.value += Be)
      }
    }

    function le(ee) {
      for (let Me = 1; Me < ee.length; Me++) {
        const Pe = ee[Me - 1] + ee[Me] - 128;
        ee[Me] = Pe
      }
    }

    function Ge(ee, Me) {
      let Pe = 0,
        Be = Math.floor((ee.length + 1) / 2),
        fe = 0;
      const Ee = ee.length - 1;
      for (; !(fe > Ee) && (Me[fe++] = ee[Pe++], !(fe > Ee));) Me[fe++] = ee[Be++]
    }! function(ee) {
      ee[ee.NO_COMPRESSION = 0] = "NO_COMPRESSION", ee[ee.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ee[ee.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ee[ee.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ee[ee.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ee[ee.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Se || (Se = {})),
    function(ee) {
      ee[ee.INCREASING_Y = 0] = "INCREASING_Y", ee[ee.DECREASING_Y = 1] = "DECREASING_Y"
    }(re || (re = {}));
    const Ve = 20000630;

    function ye(ee, Me) {
      if (ee.getUint32(0, !0) != Ve) throw new Error("Incorrect OpenEXR format");
      const Pe = ee.getUint8(4),
        fe = ee.getUint8(5),
        Ee = {
          singleTile: !!(2 & fe),
          longName: !!(4 & fe),
          deepFormat: !!(8 & fe),
          multiPart: !!(16 & fe)
        };
      Me.value = 8;
      const Ne = {};
      let Qe = !0;
      for (; Qe;) {
        const Pe = Ie(ee.buffer, Me);
        if (Pe) {
          const fe = Ie(ee.buffer, Me),
            Ee = Xe(ee, Me, fe, be(ee, Me));
          void 0 === Ee ? Be.d.Warn(`Unknown header attribute type ${fe}'.`) : Ne[Pe] = Ee
        } else Qe = !1
      }
      if (0 != (-5 & fe)) throw new Error("Unsupported file format");
      return {
        version: Pe,
        spec: Ee,
        ...Ne
      }
    }
    const Le = 32768,
      Ce = 65535;

    function We(ee, Me, Pe, Be, fe) {
      for (; Pe < ee;) Me = Me << 8 | Ae(Be, fe), Pe += 8;
      return {
        l: Me >> (Pe -= ee) & (1 << ee) - 1,
        c: Me,
        lc: Pe
      }
    }

    function Ye(ee, Me, Pe, Be) {
      return {
        c: ee = ee << 8 | Ae(Pe, Be),
        lc: Me += 8
      }
    }

    function Te(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      if (ee == Me) {
        if (Be < 8) {
          const ee = Ye(Pe, Be, fe, Ee);
          Pe = ee.c, Be = ee.lc
        }
        let ee = Pe >> (Be -= 8);
        if (ee = new Uint8Array([ee])[0], Qe.value + ee > Fe) return null;
        const Me = Ne[Qe.value - 1];
        for (; ee-- > 0;) Ne[Qe.value++] = Me
      } else {
        if (!(Qe.value < Fe)) return null;
        Ne[Qe.value++] = ee
      }
      return {
        c: Pe,
        lc: Be
      }
    }
    const xe = new Array(59);

    function He(ee, Me, Pe, Be, fe, Ee) {
      const Ne = Me;
      let Qe = 0,
        Fe = 0;
      for (; Be <= fe; Be++) {
        if (Ne.value - Me.value > Pe) return;
        let ge = We(6, Qe, Fe, ee, Ne);
        const Ue = ge.l;
        if (Qe = ge.c, Fe = ge.lc, Ee[Be] = Ue, Ue == ue) {
          if (Ne.value - Me.value > Pe) throw new Error("Error in HufUnpackEncTable");
          ge = We(8, Qe, Fe, ee, Ne);
          let Ue = ge.l + Ze;
          if (Qe = ge.c, Fe = ge.lc, Be + Ue > fe + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Ue--;) Ee[Be++] = 0;
          Be--
        } else if (Ue >= Re) {
          let ee = Ue - Re + 2;
          if (Be + ee > fe + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ee--;) Ee[Be++] = 0;
          Be--
        }
      }! function(ee) {
        for (let Pe = 0; Pe <= 58; ++Pe) xe[Pe] = 0;
        for (let Pe = 0; Pe < de; ++Pe) xe[ee[Pe]] += 1;
        let Me = 0;
        for (let Pe = 58; Pe > 0; --Pe) {
          const ee = Me + xe[Pe] >> 1;
          xe[Pe] = Me, Me = ee
        }
        for (let Pe = 0; Pe < de; ++Pe) {
          const Me = ee[Pe];
          Me > 0 && (ee[Pe] = Me | xe[Me]++ << 6)
        }
      }(Ee)
    }

    function qe(ee) {
      return 63 & ee
    }

    function ze(ee) {
      return ee >> 6
    }

    function pe(ee, Me, Pe, Be, fe, Ee) {
      const Ne = Pe.value,
        Qe = be(Me, Pe),
        Fe = be(Me, Pe);
      Pe.value += 4;
      const ge = be(Me, Pe);
      if (Pe.value += 4, Qe < 0 || Qe >= de || Fe < 0 || Fe >= de) throw new Error("Wrong HUF_ENCSIZE");
      const Ue = new Array(de),
        Ke = new Array(me);
      ! function(ee) {
        for (let Me = 0; Me < me; Me++) ee[Me] = {}, ee[Me].len = 0, ee[Me].lit = 0, ee[Me].p = null
      }(Ke);
      if (He(ee, Pe, Be - (Pe.value - Ne), Qe, Fe, Ue), ge > 8 * (Be - (Pe.value - Ne))) throw new Error("Wrong hufUncompress");
      ! function(ee, Me, Pe, Be) {
        for (; Me <= Pe; Me++) {
          const Pe = ze(ee[Me]),
            fe = qe(ee[Me]);
          if (Pe >> fe) throw new Error("Invalid table entry");
          if (fe > ie) {
            const ee = Be[Pe >> fe - ie];
            if (ee.len) throw new Error("Invalid table entry");
            if (ee.lit++, ee.p) {
              const Me = ee.p;
              ee.p = new Array(ee.lit);
              for (let Pe = 0; Pe < ee.lit - 1; ++Pe) ee.p[Pe] = Me[Pe]
            } else ee.p = new Array(1);
            ee.p[ee.lit - 1] = Me
          } else if (fe) {
            let ee = 0;
            for (let Ee = 1 << ie - fe; Ee > 0; Ee--) {
              const Ee = Be[(Pe << ie - fe) + ee];
              if (Ee.len || Ee.p) throw new Error("Invalid table entry");
              Ee.len = fe, Ee.lit = Me, ee++
            }
          }
        }
      }(Ue, Qe, Fe, Ke),
      function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        let ge = 0,
          Ue = 0;
        const Ke = Ne,
          ke = Math.trunc(Be.value + (fe + 7) / 8);
        for (; Be.value < ke;) {
          let fe = Ye(ge, Ue, Pe, Be);
          for (ge = fe.c, Ue = fe.lc; Ue >= ie;) {
            const Ne = Me[ge >> Ue - ie & Oe];
            if (Ne.len) {
              Ue -= Ne.len;
              const ee = Te(Ne.lit, Ee, ge, Ue, Pe, Be, Qe, Fe, Ke);
              ee && (ge = ee.c, Ue = ee.lc)
            } else {
              if (!Ne.p) throw new Error("hufDecode issues");
              let Me;
              for (Me = 0; Me < Ne.lit; Me++) {
                const ie = qe(ee[Ne.p[Me]]);
                for (; Ue < ie && Be.value < ke;) fe = Ye(ge, Ue, Pe, Be), ge = fe.c, Ue = fe.lc;
                if (Ue >= ie && ze(ee[Ne.p[Me]]) == (ge >> Ue - ie & (1 << ie) - 1)) {
                  Ue -= ie;
                  const ee = Te(Ne.p[Me], Ee, ge, Ue, Pe, Be, Qe, Fe, Ke);
                  ee && (ge = ee.c, Ue = ee.lc);
                  break
                }
              }
              if (Me == Ne.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const de = 8 - fe & 7;
        for (ge >>= de, Ue -= de; Ue > 0;) {
          const ee = Me[ge << ie - Ue & Oe];
          if (!ee.len) throw new Error("HufDecode issues");
          {
            Ue -= ee.len;
            const Me = Te(ee.lit, Ee, ge, Ue, Pe, Be, Qe, Fe, Ke);
            Me && (ge = Me.c, Ue = Me.lc)
          }
        }
      }(Ue, Ke, ee, Pe, ge, Fe, Ee, fe, {
        value: 0
      })
    }

    function ce(ee) {
      return 65535 & ee
    }

    function je(ee) {
      const Me = ce(ee);
      return Me > 32767 ? Me - 65536 : Me
    }

    function se(ee, Me) {
      const Pe = je(ee),
        Be = je(Me),
        fe = Pe + (1 & Be) + (Be >> 1);
      return {
        a: fe,
        b: fe - Be
      }
    }

    function he(ee, Me) {
      const Pe = ce(ee),
        Be = ce(Me),
        fe = Pe - (Be >> 1) & Ce;
      return {
        a: Be + fe - Le & Ce,
        b: fe
      }
    }

    function te(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Qe = Ne < 16384,
        Fe = Pe > fe ? fe : Pe;
      let ge, Ue, Ke = 1;
      for (; Ke <= Fe;) Ke <<= 1;
      for (Ke >>= 1, ge = Ke, Ke >>= 1; Ke >= 1;) {
        Ue = 0;
        const Ne = Ue + Ee * (fe - ge),
          Fe = Ee * Ke,
          ke = Ee * ge,
          ie = Be * Ke,
          de = Be * ge;
        let me, Oe, Re, ue;
        for (; Ue <= Ne; Ue += ke) {
          let fe = Ue;
          const Ee = Ue + Be * (Pe - ge);
          for (; fe <= Ee; fe += de) {
            const Pe = fe + ie,
              Be = fe + Fe,
              Ee = Be + ie;
            if (Qe) {
              let Ne = se(ee[fe + Me], ee[Be + Me]);
              me = Ne.a, Re = Ne.b, Ne = se(ee[Pe + Me], ee[Ee + Me]), Oe = Ne.a, ue = Ne.b, Ne = se(me, Oe), ee[fe + Me] = Ne.a, ee[Pe + Me] = Ne.b, Ne = se(Re, ue), ee[Be + Me] = Ne.a, ee[Ee + Me] = Ne.b
            } else {
              let Ne = he(ee[fe + Me], ee[Be + Me]);
              me = Ne.a, Re = Ne.b, Ne = he(ee[Pe + Me], ee[Ee + Me]), Oe = Ne.a, ue = Ne.b, Ne = he(me, Oe), ee[fe + Me] = Ne.a, ee[Pe + Me] = Ne.b, Ne = he(Re, ue), ee[Be + Me] = Ne.a, ee[Ee + Me] = Ne.b
            }
          }
          if (Pe & Ke) {
            const Pe = fe + Fe;
            let Be;
            Be = Qe ? se(ee[fe + Me], ee[Pe + Me]) : he(ee[fe + Me], ee[Pe + Me]), me = Be.a, ee[Pe + Me] = Be.b, ee[fe + Me] = me
          }
        }
        if (fe & Ke) {
          let fe = Ue;
          const Ee = Ue + Be * (Pe - ge);
          for (; fe <= Ee; fe += de) {
            const Pe = fe + ie;
            let Be;
            Be = Qe ? se(ee[fe + Me], ee[Pe + Me]) : he(ee[fe + Me], ee[Pe + Me]), me = Be.a, ee[Pe + Me] = Be.b, ee[fe + Me] = me
          }
        }
        ge = Ke, Ke >>= 1
      }
      return Ue
    }

    function eM(ee) {
      return new DataView(ee.array.buffer, ee.offset.value, ee.size)
    }

    function MM(ee) {
      const Me = ee.viewer.buffer.slice(ee.offset.value, ee.offset.value + ee.size),
        Pe = new Uint8Array(function(ee) {
          let Me = ee.byteLength;
          const Pe = [];
          let Be = 0;
          const fe = new DataView(ee);
          for (; Me > 0;) {
            const ee = fe.getInt8(Be++);
            if (ee < 0) {
              const Ee = -ee;
              Me -= Ee + 1;
              for (let ee = 0; ee < Ee; ee++) Pe.push(fe.getUint8(Be++))
            } else {
              const Ee = ee;
              Me -= 2;
              const Ne = fe.getUint8(Be++);
              for (let ee = 0; ee < Ee + 1; ee++) Pe.push(Ne)
            }
          }
          return Pe
        }(Me)),
        Be = new Uint8Array(Pe.length);
      return le(Pe), Ge(Pe, Be), new DataView(Be.buffer)
    }

    function PM(ee) {
      const Me = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        Pe = fflate.unzlibSync(Me),
        Be = new Uint8Array(Pe.length);
      return le(Pe), Ge(Pe, Be), new DataView(Be.buffer)
    }

    function BM(ee) {
      const Me = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        Pe = fflate.unzlibSync(Me),
        Be = ee.lines * ee.channels * ee.width,
        fe = 1 == ee.type ? new Uint16Array(Be) : new Uint32Array(Be);
      let Ee = 0,
        Ne = 0;
      const Qe = new Array(4);
      for (let Fe = 0; Fe < ee.lines; Fe++)
        for (let Me = 0; Me < ee.channels; Me++) {
          let Me = 0;
          switch (ee.type) {
            case 1:
              Qe[0] = Ee, Qe[1] = Qe[0] + ee.width, Ee = Qe[1] + ee.width;
              for (let Be = 0; Be < ee.width; ++Be) {
                Me += Pe[Qe[0]++] << 8 | Pe[Qe[1]++], fe[Ne] = Me, Ne++
              }
              break;
            case 2:
              Qe[0] = Ee, Qe[1] = Qe[0] + ee.width, Qe[2] = Qe[1] + ee.width, Ee = Qe[2] + ee.width;
              for (let Be = 0; Be < ee.width; ++Be) {
                Me += Pe[Qe[0]++] << 24 | Pe[Qe[1]++] << 16 | Pe[Qe[2]++] << 8, fe[Ne] = Me, Ne++
              }
          }
        }
      return new DataView(fe.buffer)
    }

    function fM(ee) {
      const Me = ee.viewer,
        Pe = {
          value: ee.offset.value
        },
        Be = new Uint16Array(ee.width * ee.scanlineBlockSize * (ee.channels * ee.type)),
        fe = new Uint8Array(ke);
      let Ee = 0;
      const Ne = new Array(ee.channels);
      for (let ge = 0; ge < ee.channels; ge++) Ne[ge] = {}, Ne[ge].start = Ee, Ne[ge].end = Ne[ge].start, Ne[ge].nx = ee.width, Ne[ge].ny = ee.lines, Ne[ge].size = ee.type, Ee += Ne[ge].nx * Ne[ge].ny * Ne[ge].size;
      const Qe = ne(Me, Pe),
        Fe = ne(Me, Pe);
      if (Fe >= ke) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Qe <= Fe)
        for (let ge = 0; ge < Fe - Qe + 1; ge++) fe[ge + Qe] = ve(Me, Pe);
      const Ue = new Uint16Array(Ke),
        ie = function(ee, Me) {
          let Pe = 0;
          for (let fe = 0; fe < Ke; ++fe)(0 == fe || ee[fe >> 3] & 1 << (7 & fe)) && (Me[Pe++] = fe);
          const Be = Pe - 1;
          for (; Pe < Ke;) Me[Pe++] = 0;
          return Be
        }(fe, Ue),
        de = be(Me, Pe);
      pe(ee.array, Me, Pe, de, Be, Ee);
      for (let ge = 0; ge < ee.channels; ++ge) {
        const ee = Ne[ge];
        for (let Me = 0; Me < Ne[ge].size; ++Me) te(Be, ee.start + Me, ee.nx, ee.size, ee.ny, ee.nx * ee.size, ie)
      }! function(ee, Me, Pe) {
        for (let Be = 0; Be < Pe; ++Be) Me[Be] = ee[Me[Be]]
      }(Ue, Be, Ee);
      let me = 0;
      const Oe = new Uint8Array(Be.buffer.byteLength);
      for (let Ke = 0; Ke < ee.lines; Ke++)
        for (let Me = 0; Me < ee.channels; Me++) {
          const ee = Ne[Me],
            Pe = ee.nx * ee.size,
            fe = new Uint8Array(Be.buffer, ee.end * ge, Pe * ge);
          Oe.set(fe, me), me += Pe * ge, ee.end += Pe
        }
      return new DataView(Oe.buffer)
    }
    var EM, NM = Pe(43104);
    ! function(ee) {
      ee[ee.Float = 0] = "Float", ee[ee.HalfFloat = 1] = "HalfFloat"
    }(EM || (EM = {}));
    class QM {}
    async function FM(ee, Me, Pe, Be) {
      const fe = {
        size: 0,
        viewer: Me,
        array: new Uint8Array(Me.buffer),
        offset: Pe,
        width: ee.dataWindow.xMax - ee.dataWindow.xMin + 1,
        height: ee.dataWindow.yMax - ee.dataWindow.yMin + 1,
        channels: ee.channels.length,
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
      switch (ee.compression) {
        case Se.NO_COMPRESSION:
          fe.lines = 1, fe.uncompress = eM;
          break;
        case Se.RLE_COMPRESSION:
          fe.lines = 1, fe.uncompress = MM;
          break;
        case Se.ZIPS_COMPRESSION:
          fe.lines = 1, fe.uncompress = PM, await NM.f.LoadScriptAsync(QM.FFLATEUrl);
          break;
        case Se.ZIP_COMPRESSION:
          fe.lines = 16, fe.uncompress = PM, await NM.f.LoadScriptAsync(QM.FFLATEUrl);
          break;
        case Se.PIZ_COMPRESSION:
          fe.lines = 32, fe.uncompress = fM;
          break;
        case Se.PXR24_COMPRESSION:
          fe.lines = 16, fe.uncompress = BM, await NM.f.LoadScriptAsync(QM.FFLATEUrl);
          break;
        default:
          throw new Error(Se[ee.compression] + " is unsupported")
      }
      fe.scanlineBlockSize = fe.lines;
      const Ee = {};
      for (const Qe of ee.channels) switch (Qe.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Ee[Qe.name] = !0, fe.type = Qe.pixelType
      }
      let Ne = !1;
      if (Ee.R && Ee.G && Ee.B && Ee.A) fe.outputChannels = 4, fe.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ee.R && Ee.G && Ee.B) Ne = !0, fe.outputChannels = 4, fe.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Ee.R && Ee.G) fe.outputChannels = 2, fe.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Ee.R) fe.outputChannels = 1, fe.decodeChannels = {
        R: 0
      };
      else {
        if (!Ee.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        fe.outputChannels = 1, fe.decodeChannels = {
          Y: 0
        }
      }
      if (1 === fe.type) switch (Be) {
        case EM.Float:
          fe.getter = we, fe.inputSize = ge;
          break;
        case EM.HalfFloat:
          fe.getter = ne, fe.inputSize = ge
      } else {
        if (2 !== fe.type) throw new Error("Unsupported pixelType " + fe.type + " for " + ee.compression);
        switch (Be) {
          case EM.Float:
            fe.getter = oe, fe.inputSize = Qe;
            break;
          case EM.HalfFloat:
            fe.getter = Je, fe.inputSize = Qe
        }
      }
      fe.blockCount = fe.height / fe.scanlineBlockSize;
      for (let Qe = 0; Qe < fe.blockCount; Qe++) ae(Me, Pe);
      const Fe = fe.width * fe.height * fe.outputChannels;
      switch (Be) {
        case EM.Float:
          fe.byteArray = new Float32Array(Fe), fe.textureType = 1, Ne && fe.byteArray.fill(1, 0, Fe);
          break;
        case EM.HalfFloat:
          fe.byteArray = new Uint16Array(Fe), fe.textureType = 2, Ne && fe.byteArray.fill(15360, 0, Fe);
          break;
        default:
          throw new Error("Unsupported type: " + Be)
      }
      let Ue = 0;
      for (const Qe of ee.channels) void 0 !== fe.decodeChannels[Qe.name] && (fe.channelLineOffsets[Qe.name] = Ue * fe.width), Ue += 2 * Qe.pixelType;
      return fe.bytesPerLine = fe.width * Ue, fe.outLineWidth = fe.width * fe.outputChannels, "INCREASING_Y" === ee.lineOrder ? fe.scanOrder = ee => ee : fe.scanOrder = ee => fe.height - 1 - ee, 4 == fe.outputChannels ? (fe.format = 5, fe.linearSpace = !0) : (fe.format = 6, fe.linearSpace = !1), fe
    }

    function gM(ee, Me, Pe, Be) {
      const fe = {
        value: 0
      };
      for (let Ee = 0; Ee < ee.height / ee.scanlineBlockSize; Ee++) {
        const Ne = De(Pe, Be) - Me.dataWindow.yMin;
        ee.size = be(Pe, Be), ee.lines = Ne + ee.scanlineBlockSize > ee.height ? ee.height - Ne : ee.scanlineBlockSize;
        const Qe = ee.size < ee.lines * ee.bytesPerLine && ee.uncompress ? ee.uncompress(ee) : eM(ee);
        Be.value += ee.size;
        for (let Pe = 0; Pe < ee.scanlineBlockSize; Pe++) {
          const Be = Ee * ee.scanlineBlockSize,
            Ne = Pe + ee.scanOrder(Be);
          if (Ne >= ee.height) continue;
          const Fe = Pe * ee.bytesPerLine,
            ge = (ee.height - 1 - Ne) * ee.outLineWidth;
          for (let Pe = 0; Pe < ee.channels; Pe++) {
            const Be = Me.channels[Pe].name,
              Ee = ee.channelLineOffsets[Be],
              Ne = ee.decodeChannels[Be];
            if (void 0 !== Ne) {
              fe.value = Fe + Ee;
              for (let Me = 0; Me < ee.width; Me++) {
                const Pe = ge + Me * ee.outputChannels + Ne;
                ee.byteArray && (ee.byteArray[Pe] = ee.getter(Qe, fe))
              }
            }
          }
        }
      }
    }
    QM.DefaultOutputType = EM.HalfFloat, QM.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class UM {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Me, Pe, Be, fe) {
        throw ".exr not supported in Cube."
      }
      loadData(ee, Me, Pe) {
        const fe = new DataView(ee.buffer),
          Ee = {
            value: 0
          },
          Ne = ye(fe, Ee);
        FM(Ne, fe, Ee, QM.DefaultOutputType).then((ee => {
          gM(ee, Ne, fe, Ee);
          const Be = Ne.dataWindow.xMax - Ne.dataWindow.xMin + 1,
            Qe = Ne.dataWindow.yMax - Ne.dataWindow.yMin + 1;
          Pe(Be, Qe, Me.generateMipMaps, !1, (() => {
            const Pe = Me.xd();
            Me.format = Ne.format, Me.type = ee.textureType, Me.invertY = !1, Me._gammaSpace = !Ne.linearSpace, ee.byteArray && Pe._uploadDataToTextureDirectly(Me, ee.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ee => {
          Be.d.Error("Failed to load EXR texture: ", ee)
        }))
      }
    }
    async function KM(ee) {
      const Me = new DataView(ee),
        Pe = {
          value: 0
        },
        fe = ye(Me, Pe);
      try {
        const ee = await FM(fe, Me, Pe, EM.Float);
        return gM(ee, fe, Me, Pe), ee.byteArray ? {
          width: fe.dataWindow.xMax - fe.dataWindow.xMin + 1,
          height: fe.dataWindow.yMax - fe.dataWindow.yMin + 1,
          data: new Float32Array(ee.byteArray)
        } : (Be.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Ee) {
        Be.d.Error("Failed to load EXR data: ", Ee)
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
for (const ee in modules) Object.freeze(modules[ee]);