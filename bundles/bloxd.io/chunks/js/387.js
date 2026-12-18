export const id = 387;
export const ids = [387];
export const modules = {
  55648: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ReadExrDataAsync: () => xP,
      _ExrTextureLoader: () => QP
    });
    var Me = Ne(42956),
      qe = Ne(43127),
      ye = Ne(43220);
    const Ye = 4,
      te = 4,
      le = 1,
      se = 2,
      Qe = 8,
      xe = 65536,
      Re = xe >> 3,
      Le = 14,
      me = 65537,
      he = 1 << Le,
      ue = he - 1,
      He = 59,
      Xe = 63,
      de = 2 + Xe - He;
    var Ve, Fe;

    function Se(ee, Pe) {
      const Ne = new Uint8Array(ee);
      let Me = 0;
      for (; 0 != Ne[Pe.value + Me];) Me += 1;
      const qe = (new TextDecoder).decode(Ne.slice(Pe.value, Pe.value + Me));
      return Pe.value = Pe.value + Me + 1, qe
    }

    function Ze(ee, Pe) {
      const Ne = ee.getInt32(Pe.value, !0);
      return Pe.value += Ye, Ne
    }

    function je(ee, Pe) {
      const Ne = ee.getUint32(Pe.value, !0);
      return Pe.value += Ye, Ne
    }

    function Ke(ee, Pe) {
      const Ne = ee.getUint8(Pe.value);
      return Pe.value += le, Ne
    }

    function ze(ee, Pe) {
      const Ne = ee.getUint16(Pe.value, !0);
      return Pe.value += se, Ne
    }

    function We(ee, Pe) {
      const Ne = ee[Pe.value];
      return Pe.value += le, Ne
    }

    function ke(ee, Pe) {
      let Ne;
      return Ne = "getBigInt64" in DataView.prototype ? Number(ee.getBigInt64(Pe.value, !0)) : ee.getUint32(Pe.value + 4, !0) + Number(ee.getUint32(Pe.value, !0) << 32), Pe.value += Qe, Ne
    }

    function De(ee, Pe) {
      const Ne = ee.getFloat32(Pe.value, !0);
      return Pe.value += te, Ne
    }

    function Je(ee, Pe) {
      return (0, ye.d)(ze(ee, Pe))
    }

    function ve(ee, Pe) {
      return (0, ye.j)((0, qe.d)(De(ee, Pe), -ye.h, ye.h))
    }

    function pe(ee, Pe, Ne, Me) {
      switch (Ne) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ee, Pe, Ne) {
            const Me = (new TextDecoder).decode(new Uint8Array(ee).slice(Pe.value, Pe.value + Ne));
            return Pe.value = Pe.value + Ne, Me
          }(ee.buffer, Pe, Me);
        case "chlist":
          return function(ee, Pe, Ne) {
            const Me = Pe.value,
              qe = [];
            for (; Pe.value < Me + Ne - 1;) {
              const Ne = Se(ee.buffer, Pe),
                Me = Ze(ee, Pe),
                ye = Ke(ee, Pe);
              Pe.value += 3;
              const Ye = Ze(ee, Pe),
                te = Ze(ee, Pe);
              qe.push({
                name: Ne,
                pixelType: Me,
                pLinear: ye,
                xSampling: Ye,
                ySampling: te
              })
            }
            return Pe.value += 1, qe
          }(ee, Pe, Me);
        case "chromaticities":
          return function(ee, Pe) {
            return {
              redX: De(ee, Pe),
              redY: De(ee, Pe),
              greenX: De(ee, Pe),
              greenY: De(ee, Pe),
              blueX: De(ee, Pe),
              blueY: De(ee, Pe),
              whiteX: De(ee, Pe),
              whiteY: De(ee, Pe)
            }
          }(ee, Pe);
        case "compression":
          return function(ee, Pe) {
            return Ke(ee, Pe)
          }(ee, Pe);
        case "box2i":
          return function(ee, Pe) {
            return {
              xMin: Ze(ee, Pe),
              yMin: Ze(ee, Pe),
              xMax: Ze(ee, Pe),
              yMax: Ze(ee, Pe)
            }
          }(ee, Pe);
        case "lineOrder":
          return function(ee, Pe) {
            const Ne = Ke(ee, Pe);
            return Fe[Ne]
          }(ee, Pe);
        case "float":
          return De(ee, Pe);
        case "v2f":
          return function(ee, Pe) {
            return [De(ee, Pe), De(ee, Pe)]
          }(ee, Pe);
        case "v3f":
          return function(ee, Pe) {
            return [De(ee, Pe), De(ee, Pe), De(ee, Pe)]
          }(ee, Pe);
        case "int":
          return Ze(ee, Pe);
        case "rational":
          return function(ee, Pe) {
            return [Ze(ee, Pe), je(ee, Pe)]
          }(ee, Pe);
        case "timecode":
          return function(ee, Pe) {
            return [je(ee, Pe), je(ee, Pe)]
          }(ee, Pe);
        case "preview":
          return Pe.value += Me, "skipped";
        default:
          return void(Pe.value += Me)
      }
    }

    function Ae(ee) {
      for (let Pe = 1; Pe < ee.length; Pe++) {
        const Ne = ee[Pe - 1] + ee[Pe] - 128;
        ee[Pe] = Ne
      }
    }

    function ne(ee, Pe) {
      let Ne = 0,
        Me = Math.floor((ee.length + 1) / 2),
        qe = 0;
      const ye = ee.length - 1;
      for (; !(qe > ye) && (Pe[qe++] = ee[Ne++], !(qe > ye));) Pe[qe++] = ee[Me++]
    }! function(ee) {
      ee[ee.NO_COMPRESSION = 0] = "NO_COMPRESSION", ee[ee.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ee[ee.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ee[ee.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ee[ee.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ee[ee.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Ve || (Ve = {})),
    function(ee) {
      ee[ee.INCREASING_Y = 0] = "INCREASING_Y", ee[ee.DECREASING_Y = 1] = "DECREASING_Y"
    }(Fe || (Fe = {}));
    const Ue = 20000630;

    function we(ee, Pe) {
      if (ee.getUint32(0, !0) != Ue) throw new Error("Incorrect OpenEXR format");
      const Ne = ee.getUint8(4),
        qe = ee.getUint8(5),
        ye = {
          singleTile: !!(2 & qe),
          longName: !!(4 & qe),
          deepFormat: !!(8 & qe),
          multiPart: !!(16 & qe)
        };
      Pe.value = 8;
      const Ye = {};
      let te = !0;
      for (; te;) {
        const Ne = Se(ee.buffer, Pe);
        if (Ne) {
          const qe = Se(ee.buffer, Pe),
            ye = pe(ee, Pe, qe, je(ee, Pe));
          void 0 === ye ? Me.c.Warn(`Unknown header attribute type ${qe}'.`) : Ye[Ne] = ye
        } else te = !1
      }
      if (0 != (-5 & qe)) throw new Error("Unsupported file format");
      return {
        version: Ne,
        spec: ye,
        ...Ye
      }
    }
    const Ee = 32768,
      Te = 65535;

    function oe(ee, Pe, Ne, Me, qe) {
      for (; Ne < ee;) Pe = Pe << 8 | We(Me, qe), Ne += 8;
      return {
        l: Pe >> (Ne -= ee) & (1 << ee) - 1,
        c: Pe,
        lc: Ne
      }
    }

    function ge(ee, Pe, Ne, Me) {
      return {
        c: ee = ee << 8 | We(Ne, Me),
        lc: Pe += 8
      }
    }

    function Ge(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      if (ee == Pe) {
        if (Me < 8) {
          const ee = ge(Ne, Me, qe, ye);
          Ne = ee.c, Me = ee.lc
        }
        let ee = Ne >> (Me -= 8);
        if (ee = new Uint8Array([ee])[0], te.value + ee > le) return null;
        const Pe = Ye[te.value - 1];
        for (; ee-- > 0;) Ye[te.value++] = Pe
      } else {
        if (!(te.value < le)) return null;
        Ye[te.value++] = ee
      }
      return {
        c: Ne,
        lc: Me
      }
    }
    const re = new Array(59);

    function Be(ee, Pe, Ne, Me, qe, ye) {
      const Ye = Pe;
      let te = 0,
        le = 0;
      for (; Me <= qe; Me++) {
        if (Ye.value - Pe.value > Ne) return;
        let se = oe(6, te, le, ee, Ye);
        const Qe = se.l;
        if (te = se.c, le = se.lc, ye[Me] = Qe, Qe == Xe) {
          if (Ye.value - Pe.value > Ne) throw new Error("Error in HufUnpackEncTable");
          se = oe(8, te, le, ee, Ye);
          let Qe = se.l + de;
          if (te = se.c, le = se.lc, Me + Qe > qe + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Qe--;) ye[Me++] = 0;
          Me--
        } else if (Qe >= He) {
          let ee = Qe - He + 2;
          if (Me + ee > qe + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ee--;) ye[Me++] = 0;
          Me--
        }
      }! function(ee) {
        for (let Ne = 0; Ne <= 58; ++Ne) re[Ne] = 0;
        for (let Ne = 0; Ne < me; ++Ne) re[ee[Ne]] += 1;
        let Pe = 0;
        for (let Ne = 58; Ne > 0; --Ne) {
          const ee = Pe + re[Ne] >> 1;
          re[Ne] = Pe, Pe = ee
        }
        for (let Ne = 0; Ne < me; ++Ne) {
          const Pe = ee[Ne];
          Pe > 0 && (ee[Ne] = Pe | re[Pe]++ << 6)
        }
      }(ye)
    }

    function Ce(ee) {
      return 63 & ee
    }

    function fe(ee) {
      return ee >> 6
    }

    function Ie(ee, Pe, Ne, Me, qe, ye) {
      const Ye = Ne.value,
        te = je(Pe, Ne),
        le = je(Pe, Ne);
      Ne.value += 4;
      const se = je(Pe, Ne);
      if (Ne.value += 4, te < 0 || te >= me || le < 0 || le >= me) throw new Error("Wrong HUF_ENCSIZE");
      const Qe = new Array(me),
        xe = new Array(he);
      ! function(ee) {
        for (let Pe = 0; Pe < he; Pe++) ee[Pe] = {}, ee[Pe].len = 0, ee[Pe].lit = 0, ee[Pe].p = null
      }(xe);
      if (Be(ee, Ne, Me - (Ne.value - Ye), te, le, Qe), se > 8 * (Me - (Ne.value - Ye))) throw new Error("Wrong hufUncompress");
      ! function(ee, Pe, Ne, Me) {
        for (; Pe <= Ne; Pe++) {
          const Ne = fe(ee[Pe]),
            qe = Ce(ee[Pe]);
          if (Ne >> qe) throw new Error("Invalid table entry");
          if (qe > Le) {
            const ee = Me[Ne >> qe - Le];
            if (ee.len) throw new Error("Invalid table entry");
            if (ee.lit++, ee.p) {
              const Pe = ee.p;
              ee.p = new Array(ee.lit);
              for (let Ne = 0; Ne < ee.lit - 1; ++Ne) ee.p[Ne] = Pe[Ne]
            } else ee.p = new Array(1);
            ee.p[ee.lit - 1] = Pe
          } else if (qe) {
            let ee = 0;
            for (let ye = 1 << Le - qe; ye > 0; ye--) {
              const ye = Me[(Ne << Le - qe) + ee];
              if (ye.len || ye.p) throw new Error("Invalid table entry");
              ye.len = qe, ye.lit = Pe, ee++
            }
          }
        }
      }(Qe, te, le, xe),
      function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        let se = 0,
          Qe = 0;
        const xe = Ye,
          Re = Math.trunc(Me.value + (qe + 7) / 8);
        for (; Me.value < Re;) {
          let qe = ge(se, Qe, Ne, Me);
          for (se = qe.c, Qe = qe.lc; Qe >= Le;) {
            const Ye = Pe[se >> Qe - Le & ue];
            if (Ye.len) {
              Qe -= Ye.len;
              const ee = Ge(Ye.lit, ye, se, Qe, Ne, Me, te, le, xe);
              ee && (se = ee.c, Qe = ee.lc)
            } else {
              if (!Ye.p) throw new Error("hufDecode issues");
              let Pe;
              for (Pe = 0; Pe < Ye.lit; Pe++) {
                const Le = Ce(ee[Ye.p[Pe]]);
                for (; Qe < Le && Me.value < Re;) qe = ge(se, Qe, Ne, Me), se = qe.c, Qe = qe.lc;
                if (Qe >= Le && fe(ee[Ye.p[Pe]]) == (se >> Qe - Le & (1 << Le) - 1)) {
                  Qe -= Le;
                  const ee = Ge(Ye.p[Pe], ye, se, Qe, Ne, Me, te, le, xe);
                  ee && (se = ee.c, Qe = ee.lc);
                  break
                }
              }
              if (Pe == Ye.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const me = 8 - qe & 7;
        for (se >>= me, Qe -= me; Qe > 0;) {
          const ee = Pe[se << Le - Qe & ue];
          if (!ee.len) throw new Error("HufDecode issues");
          {
            Qe -= ee.len;
            const Pe = Ge(ee.lit, ye, se, Qe, Ne, Me, te, le, xe);
            Pe && (se = Pe.c, Qe = Pe.lc)
          }
        }
      }(Qe, xe, ee, Ne, se, le, ye, qe, {
        value: 0
      })
    }

    function ie(ee) {
      return 65535 & ee
    }

    function Oe(ee) {
      const Pe = ie(ee);
      return Pe > 32767 ? Pe - 65536 : Pe
    }

    function ce(ee, Pe) {
      const Ne = Oe(ee),
        Me = Oe(Pe),
        qe = Ne + (1 & Me) + (Me >> 1);
      return {
        a: qe,
        b: qe - Me
      }
    }

    function ae(ee, Pe) {
      const Ne = ie(ee),
        Me = ie(Pe),
        qe = Ne - (Me >> 1) & Te;
      return {
        a: Me + qe - Ee & Te,
        b: qe
      }
    }

    function be(ee, Pe, Ne, Me, qe, ye, Ye) {
      const te = Ye < 16384,
        le = Ne > qe ? qe : Ne;
      let se, Qe, xe = 1;
      for (; xe <= le;) xe <<= 1;
      for (xe >>= 1, se = xe, xe >>= 1; xe >= 1;) {
        Qe = 0;
        const Ye = Qe + ye * (qe - se),
          le = ye * xe,
          Re = ye * se,
          Le = Me * xe,
          me = Me * se;
        let he, ue, He, Xe;
        for (; Qe <= Ye; Qe += Re) {
          let qe = Qe;
          const ye = Qe + Me * (Ne - se);
          for (; qe <= ye; qe += me) {
            const Ne = qe + Le,
              Me = qe + le,
              ye = Me + Le;
            if (te) {
              let Ye = ce(ee[qe + Pe], ee[Me + Pe]);
              he = Ye.a, He = Ye.b, Ye = ce(ee[Ne + Pe], ee[ye + Pe]), ue = Ye.a, Xe = Ye.b, Ye = ce(he, ue), ee[qe + Pe] = Ye.a, ee[Ne + Pe] = Ye.b, Ye = ce(He, Xe), ee[Me + Pe] = Ye.a, ee[ye + Pe] = Ye.b
            } else {
              let Ye = ae(ee[qe + Pe], ee[Me + Pe]);
              he = Ye.a, He = Ye.b, Ye = ae(ee[Ne + Pe], ee[ye + Pe]), ue = Ye.a, Xe = Ye.b, Ye = ae(he, ue), ee[qe + Pe] = Ye.a, ee[Ne + Pe] = Ye.b, Ye = ae(He, Xe), ee[Me + Pe] = Ye.a, ee[ye + Pe] = Ye.b
            }
          }
          if (Ne & xe) {
            const Ne = qe + le;
            let Me;
            Me = te ? ce(ee[qe + Pe], ee[Ne + Pe]) : ae(ee[qe + Pe], ee[Ne + Pe]), he = Me.a, ee[Ne + Pe] = Me.b, ee[qe + Pe] = he
          }
        }
        if (qe & xe) {
          let qe = Qe;
          const ye = Qe + Me * (Ne - se);
          for (; qe <= ye; qe += me) {
            const Ne = qe + Le;
            let Me;
            Me = te ? ce(ee[qe + Pe], ee[Ne + Pe]) : ae(ee[qe + Pe], ee[Ne + Pe]), he = Me.a, ee[Ne + Pe] = Me.b, ee[qe + Pe] = he
          }
        }
        se = xe, xe >>= 1
      }
      return Qe
    }

    function eP(ee) {
      return new DataView(ee.array.buffer, ee.offset.value, ee.size)
    }

    function PP(ee) {
      const Pe = ee.viewer.buffer.slice(ee.offset.value, ee.offset.value + ee.size),
        Ne = new Uint8Array(function(ee) {
          let Pe = ee.byteLength;
          const Ne = [];
          let Me = 0;
          const qe = new DataView(ee);
          for (; Pe > 0;) {
            const ee = qe.getInt8(Me++);
            if (ee < 0) {
              const ye = -ee;
              Pe -= ye + 1;
              for (let ee = 0; ee < ye; ee++) Ne.push(qe.getUint8(Me++))
            } else {
              const ye = ee;
              Pe -= 2;
              const Ye = qe.getUint8(Me++);
              for (let ee = 0; ee < ye + 1; ee++) Ne.push(Ye)
            }
          }
          return Ne
        }(Pe)),
        Me = new Uint8Array(Ne.length);
      return Ae(Ne), ne(Ne, Me), new DataView(Me.buffer)
    }

    function NP(ee) {
      const Pe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        Ne = fflate.unzlibSync(Pe),
        Me = new Uint8Array(Ne.length);
      return Ae(Ne), ne(Ne, Me), new DataView(Me.buffer)
    }

    function MP(ee) {
      const Pe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        Ne = fflate.unzlibSync(Pe),
        Me = ee.lines * ee.channels * ee.width,
        qe = 1 == ee.type ? new Uint16Array(Me) : new Uint32Array(Me);
      let ye = 0,
        Ye = 0;
      const te = new Array(4);
      for (let le = 0; le < ee.lines; le++)
        for (let Pe = 0; Pe < ee.channels; Pe++) {
          let Pe = 0;
          switch (ee.type) {
            case 1:
              te[0] = ye, te[1] = te[0] + ee.width, ye = te[1] + ee.width;
              for (let Me = 0; Me < ee.width; ++Me) {
                Pe += Ne[te[0]++] << 8 | Ne[te[1]++], qe[Ye] = Pe, Ye++
              }
              break;
            case 2:
              te[0] = ye, te[1] = te[0] + ee.width, te[2] = te[1] + ee.width, ye = te[2] + ee.width;
              for (let Me = 0; Me < ee.width; ++Me) {
                Pe += Ne[te[0]++] << 24 | Ne[te[1]++] << 16 | Ne[te[2]++] << 8, qe[Ye] = Pe, Ye++
              }
          }
        }
      return new DataView(qe.buffer)
    }

    function qP(ee) {
      const Pe = ee.viewer,
        Ne = {
          value: ee.offset.value
        },
        Me = new Uint16Array(ee.width * ee.scanlineBlockSize * (ee.channels * ee.type)),
        qe = new Uint8Array(Re);
      let ye = 0;
      const Ye = new Array(ee.channels);
      for (let se = 0; se < ee.channels; se++) Ye[se] = {}, Ye[se].start = ye, Ye[se].end = Ye[se].start, Ye[se].nx = ee.width, Ye[se].ny = ee.lines, Ye[se].size = ee.type, ye += Ye[se].nx * Ye[se].ny * Ye[se].size;
      const te = ze(Pe, Ne),
        le = ze(Pe, Ne);
      if (le >= Re) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (te <= le)
        for (let se = 0; se < le - te + 1; se++) qe[se + te] = Ke(Pe, Ne);
      const Qe = new Uint16Array(xe),
        Le = function(ee, Pe) {
          let Ne = 0;
          for (let qe = 0; qe < xe; ++qe)(0 == qe || ee[qe >> 3] & 1 << (7 & qe)) && (Pe[Ne++] = qe);
          const Me = Ne - 1;
          for (; Ne < xe;) Pe[Ne++] = 0;
          return Me
        }(qe, Qe),
        me = je(Pe, Ne);
      Ie(ee.array, Pe, Ne, me, Me, ye);
      for (let se = 0; se < ee.channels; ++se) {
        const ee = Ye[se];
        for (let Pe = 0; Pe < Ye[se].size; ++Pe) be(Me, ee.start + Pe, ee.nx, ee.size, ee.ny, ee.nx * ee.size, Le)
      }! function(ee, Pe, Ne) {
        for (let Me = 0; Me < Ne; ++Me) Pe[Me] = ee[Pe[Me]]
      }(Qe, Me, ye);
      let he = 0;
      const ue = new Uint8Array(Me.buffer.byteLength);
      for (let xe = 0; xe < ee.lines; xe++)
        for (let Pe = 0; Pe < ee.channels; Pe++) {
          const ee = Ye[Pe],
            Ne = ee.nx * ee.size,
            qe = new Uint8Array(Me.buffer, ee.end * se, Ne * se);
          ue.set(qe, he), he += Ne * se, ee.end += Ne
        }
      return new DataView(ue.buffer)
    }
    var yP, YP = Ne(43243);
    ! function(ee) {
      ee[ee.Float = 0] = "Float", ee[ee.HalfFloat = 1] = "HalfFloat"
    }(yP || (yP = {}));
    class tP {}
    async function lP(ee, Pe, Ne, Me) {
      const qe = {
        size: 0,
        viewer: Pe,
        array: new Uint8Array(Pe.buffer),
        offset: Ne,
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
        case Ve.NO_COMPRESSION:
          qe.lines = 1, qe.uncompress = eP;
          break;
        case Ve.RLE_COMPRESSION:
          qe.lines = 1, qe.uncompress = PP;
          break;
        case Ve.ZIPS_COMPRESSION:
          qe.lines = 1, qe.uncompress = NP, await YP.f.LoadScriptAsync(tP.FFLATEUrl);
          break;
        case Ve.ZIP_COMPRESSION:
          qe.lines = 16, qe.uncompress = NP, await YP.f.LoadScriptAsync(tP.FFLATEUrl);
          break;
        case Ve.PIZ_COMPRESSION:
          qe.lines = 32, qe.uncompress = qP;
          break;
        case Ve.PXR24_COMPRESSION:
          qe.lines = 16, qe.uncompress = MP, await YP.f.LoadScriptAsync(tP.FFLATEUrl);
          break;
        default:
          throw new Error(Ve[ee.compression] + " is unsupported")
      }
      qe.scanlineBlockSize = qe.lines;
      const ye = {};
      for (const te of ee.channels) switch (te.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          ye[te.name] = !0, qe.type = te.pixelType
      }
      let Ye = !1;
      if (ye.R && ye.G && ye.B && ye.A) qe.outputChannels = 4, qe.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ye.R && ye.G && ye.B) Ye = !0, qe.outputChannels = 4, qe.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ye.R && ye.G) qe.outputChannels = 2, qe.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (ye.R) qe.outputChannels = 1, qe.decodeChannels = {
        R: 0
      };
      else {
        if (!ye.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        qe.outputChannels = 1, qe.decodeChannels = {
          Y: 0
        }
      }
      if (1 === qe.type) switch (Me) {
        case yP.Float:
          qe.getter = Je, qe.inputSize = se;
          break;
        case yP.HalfFloat:
          qe.getter = ze, qe.inputSize = se
      } else {
        if (2 !== qe.type) throw new Error("Unsupported pixelType " + qe.type + " for " + ee.compression);
        switch (Me) {
          case yP.Float:
            qe.getter = De, qe.inputSize = te;
            break;
          case yP.HalfFloat:
            qe.getter = ve, qe.inputSize = te
        }
      }
      qe.blockCount = qe.height / qe.scanlineBlockSize;
      for (let te = 0; te < qe.blockCount; te++) ke(Pe, Ne);
      const le = qe.width * qe.height * qe.outputChannels;
      switch (Me) {
        case yP.Float:
          qe.byteArray = new Float32Array(le), qe.textureType = 1, Ye && qe.byteArray.fill(1, 0, le);
          break;
        case yP.HalfFloat:
          qe.byteArray = new Uint16Array(le), qe.textureType = 2, Ye && qe.byteArray.fill(15360, 0, le);
          break;
        default:
          throw new Error("Unsupported type: " + Me)
      }
      let Qe = 0;
      for (const te of ee.channels) void 0 !== qe.decodeChannels[te.name] && (qe.channelLineOffsets[te.name] = Qe * qe.width), Qe += 2 * te.pixelType;
      return qe.bytesPerLine = qe.width * Qe, qe.outLineWidth = qe.width * qe.outputChannels, "INCREASING_Y" === ee.lineOrder ? qe.scanOrder = ee => ee : qe.scanOrder = ee => qe.height - 1 - ee, 4 == qe.outputChannels ? (qe.format = 5, qe.linearSpace = !0) : (qe.format = 6, qe.linearSpace = !1), qe
    }

    function sP(ee, Pe, Ne, Me) {
      const qe = {
        value: 0
      };
      for (let ye = 0; ye < ee.height / ee.scanlineBlockSize; ye++) {
        const Ye = Ze(Ne, Me) - Pe.dataWindow.yMin;
        ee.size = je(Ne, Me), ee.lines = Ye + ee.scanlineBlockSize > ee.height ? ee.height - Ye : ee.scanlineBlockSize;
        const te = ee.size < ee.lines * ee.bytesPerLine && ee.uncompress ? ee.uncompress(ee) : eP(ee);
        Me.value += ee.size;
        for (let Ne = 0; Ne < ee.scanlineBlockSize; Ne++) {
          const Me = ye * ee.scanlineBlockSize,
            Ye = Ne + ee.scanOrder(Me);
          if (Ye >= ee.height) continue;
          const le = Ne * ee.bytesPerLine,
            se = (ee.height - 1 - Ye) * ee.outLineWidth;
          for (let Ne = 0; Ne < ee.channels; Ne++) {
            const Me = Pe.channels[Ne].name,
              ye = ee.channelLineOffsets[Me],
              Ye = ee.decodeChannels[Me];
            if (void 0 !== Ye) {
              qe.value = le + ye;
              for (let Pe = 0; Pe < ee.width; Pe++) {
                const Ne = se + Pe * ee.outputChannels + Ye;
                ee.byteArray && (ee.byteArray[Ne] = ee.getter(te, qe))
              }
            }
          }
        }
      }
    }
    tP.DefaultOutputType = yP.HalfFloat, tP.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class QP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Pe, Ne, Me, qe) {
        throw ".exr not supported in Cube."
      }
      loadData(ee, Pe, Ne) {
        const qe = new DataView(ee.buffer),
          ye = {
            value: 0
          },
          Ye = we(qe, ye);
        lP(Ye, qe, ye, tP.DefaultOutputType).then((ee => {
          sP(ee, Ye, qe, ye);
          const Me = Ye.dataWindow.xMax - Ye.dataWindow.xMin + 1,
            te = Ye.dataWindow.yMax - Ye.dataWindow.yMin + 1;
          Ne(Me, te, Pe.generateMipMaps, !1, (() => {
            const Ne = Pe.IH();
            Pe.format = Ye.format, Pe.type = ee.textureType, Pe.invertY = !1, Pe._gammaSpace = !Ye.linearSpace, ee.byteArray && Ne._uploadDataToTextureDirectly(Pe, ee.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ee => {
          Me.c.Error("Failed to load EXR texture: ", ee)
        }))
      }
    }
    async function xP(ee) {
      const Pe = new DataView(ee),
        Ne = {
          value: 0
        },
        qe = we(Pe, Ne);
      try {
        const ee = await lP(qe, Pe, Ne, yP.Float);
        return sP(ee, qe, Pe, Ne), ee.byteArray ? {
          width: qe.dataWindow.xMax - qe.dataWindow.xMin + 1,
          height: qe.dataWindow.yMax - qe.dataWindow.yMin + 1,
          data: new Float32Array(ee.byteArray)
        } : (Me.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (ye) {
        Me.c.Error("Failed to load EXR data: ", ye)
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