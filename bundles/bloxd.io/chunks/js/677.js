export const id = 677;
export const ids = [677];
export const modules = {
  57669: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ReadExrDataAsync: () => KQ,
      _ExrTextureLoader: () => oQ
    });
    var le = je(42668),
      Me = je(40951),
      ae = je(44495);
    const Re = 4,
      ne = 4,
      Ye = 1,
      re = 2,
      oe = 8,
      Ke = 65536,
      ie = Ke >> 3,
      Ae = 14,
      we = 65537,
      fe = 1 << Ae,
      Ne = fe - 1,
      Pe = 59,
      me = 63,
      pe = 2 + me - Pe;
    var ce, ve;

    function Se(ee, Qe) {
      const je = new Uint8Array(ee);
      let le = 0;
      for (; 0 != je[Qe.value + le];) le += 1;
      const Me = (new TextDecoder).decode(je.slice(Qe.value, Qe.value + le));
      return Qe.value = Qe.value + le + 1, Me
    }

    function he(ee, Qe) {
      const je = ee.getInt32(Qe.value, !0);
      return Qe.value += Re, je
    }

    function Ge(ee, Qe) {
      const je = ee.getUint32(Qe.value, !0);
      return Qe.value += Re, je
    }

    function Fe(ee, Qe) {
      const je = ee.getUint8(Qe.value);
      return Qe.value += Ye, je
    }

    function ge(ee, Qe) {
      const je = ee.getUint16(Qe.value, !0);
      return Qe.value += re, je
    }

    function te(ee, Qe) {
      const je = ee[Qe.value];
      return Qe.value += Ye, je
    }

    function Be(ee, Qe) {
      let je;
      return je = "getBigInt64" in DataView.prototype ? Number(ee.getBigInt64(Qe.value, !0)) : ee.getUint32(Qe.value + 4, !0) + Number(ee.getUint32(Qe.value, !0) << 32), Qe.value += oe, je
    }

    function ze(ee, Qe) {
      const je = ee.getFloat32(Qe.value, !0);
      return Qe.value += ne, je
    }

    function Le(ee, Qe) {
      return (0, ae.d)(ge(ee, Qe))
    }

    function Te(ee, Qe) {
      return (0, ae.k)((0, Me.Clamp)(ze(ee, Qe), -ae.g, ae.g))
    }

    function Ue(ee, Qe, je, le) {
      switch (je) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ee, Qe, je) {
            const le = (new TextDecoder).decode(new Uint8Array(ee).slice(Qe.value, Qe.value + je));
            return Qe.value = Qe.value + je, le
          }(ee.buffer, Qe, le);
        case "chlist":
          return function(ee, Qe, je) {
            const le = Qe.value,
              Me = [];
            for (; Qe.value < le + je - 1;) {
              const je = Se(ee.buffer, Qe),
                le = he(ee, Qe),
                ae = Fe(ee, Qe);
              Qe.value += 3;
              const Re = he(ee, Qe),
                ne = he(ee, Qe);
              Me.push({
                name: je,
                pixelType: le,
                pLinear: ae,
                xSampling: Re,
                ySampling: ne
              })
            }
            return Qe.value += 1, Me
          }(ee, Qe, le);
        case "chromaticities":
          return function(ee, Qe) {
            return {
              redX: ze(ee, Qe),
              redY: ze(ee, Qe),
              greenX: ze(ee, Qe),
              greenY: ze(ee, Qe),
              blueX: ze(ee, Qe),
              blueY: ze(ee, Qe),
              whiteX: ze(ee, Qe),
              whiteY: ze(ee, Qe)
            }
          }(ee, Qe);
        case "compression":
          return function(ee, Qe) {
            return Fe(ee, Qe)
          }(ee, Qe);
        case "box2i":
          return function(ee, Qe) {
            return {
              xMin: he(ee, Qe),
              yMin: he(ee, Qe),
              xMax: he(ee, Qe),
              yMax: he(ee, Qe)
            }
          }(ee, Qe);
        case "lineOrder":
          return function(ee, Qe) {
            const je = Fe(ee, Qe);
            return ve[je]
          }(ee, Qe);
        case "float":
          return ze(ee, Qe);
        case "v2f":
          return function(ee, Qe) {
            return [ze(ee, Qe), ze(ee, Qe)]
          }(ee, Qe);
        case "v3f":
          return function(ee, Qe) {
            return [ze(ee, Qe), ze(ee, Qe), ze(ee, Qe)]
          }(ee, Qe);
        case "int":
          return he(ee, Qe);
        case "rational":
          return function(ee, Qe) {
            return [he(ee, Qe), Ge(ee, Qe)]
          }(ee, Qe);
        case "timecode":
          return function(ee, Qe) {
            return [Ge(ee, Qe), Ge(ee, Qe)]
          }(ee, Qe);
        case "preview":
          return Qe.value += le, "skipped";
        default:
          return void(Qe.value += le)
      }
    }

    function qe(ee) {
      for (let Qe = 1; Qe < ee.length; Qe++) {
        const je = ee[Qe - 1] + ee[Qe] - 128;
        ee[Qe] = je
      }
    }

    function Je(ee, Qe) {
      let je = 0,
        le = Math.floor((ee.length + 1) / 2),
        Me = 0;
      const ae = ee.length - 1;
      for (; !(Me > ae) && (Qe[Me++] = ee[je++], !(Me > ae));) Qe[Me++] = ee[le++]
    }! function(ee) {
      ee[ee.NO_COMPRESSION = 0] = "NO_COMPRESSION", ee[ee.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ee[ee.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ee[ee.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ee[ee.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ee[ee.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(ce || (ce = {})),
    function(ee) {
      ee[ee.INCREASING_Y = 0] = "INCREASING_Y", ee[ee.DECREASING_Y = 1] = "DECREASING_Y"
    }(ve || (ve = {}));
    const We = 20000630;

    function Ce(ee, Qe) {
      if (ee.getUint32(0, !0) != We) throw new Error("Incorrect OpenEXR format");
      const je = ee.getUint8(4),
        Me = ee.getUint8(5),
        ae = {
          singleTile: !!(2 & Me),
          longName: !!(4 & Me),
          deepFormat: !!(8 & Me),
          multiPart: !!(16 & Me)
        };
      Qe.value = 8;
      const Re = {};
      let ne = !0;
      for (; ne;) {
        const je = Se(ee.buffer, Qe);
        if (je) {
          const Me = Se(ee.buffer, Qe),
            ae = Ue(ee, Qe, Me, Ge(ee, Qe));
          void 0 === ae ? le.d.Warn(`Unknown header attribute type ${Me}'.`) : Re[je] = ae
        } else ne = !1
      }
      if (0 != (-5 & Me)) throw new Error("Unsupported file format");
      return {
        version: je,
        spec: ae,
        ...Re
      }
    }
    const ye = 32768,
      Ie = 65535;

    function He(ee, Qe, je, le, Me) {
      for (; je < ee;) Qe = Qe << 8 | te(le, Me), je += 8;
      return {
        l: Qe >> (je -= ee) & (1 << ee) - 1,
        c: Qe,
        lc: je
      }
    }

    function se(ee, Qe, je, le) {
      return {
        c: ee = ee << 8 | te(je, le),
        lc: Qe += 8
      }
    }

    function be(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
      if (ee == Qe) {
        if (le < 8) {
          const ee = se(je, le, Me, ae);
          je = ee.c, le = ee.lc
        }
        let ee = je >> (le -= 8);
        if (ee = new Uint8Array([ee])[0], ne.value + ee > Ye) return null;
        const Qe = Re[ne.value - 1];
        for (; ee-- > 0;) Re[ne.value++] = Qe
      } else {
        if (!(ne.value < Ye)) return null;
        Re[ne.value++] = ee
      }
      return {
        c: je,
        lc: le
      }
    }
    const de = new Array(59);

    function ke(ee, Qe, je, le, Me, ae) {
      const Re = Qe;
      let ne = 0,
        Ye = 0;
      for (; le <= Me; le++) {
        if (Re.value - Qe.value > je) return;
        let re = He(6, ne, Ye, ee, Re);
        const oe = re.l;
        if (ne = re.c, Ye = re.lc, ae[le] = oe, oe == me) {
          if (Re.value - Qe.value > je) throw new Error("Error in HufUnpackEncTable");
          re = He(8, ne, Ye, ee, Re);
          let oe = re.l + pe;
          if (ne = re.c, Ye = re.lc, le + oe > Me + 1) throw new Error("Error in HufUnpackEncTable");
          for (; oe--;) ae[le++] = 0;
          le--
        } else if (oe >= Pe) {
          let ee = oe - Pe + 2;
          if (le + ee > Me + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ee--;) ae[le++] = 0;
          le--
        }
      }! function(ee) {
        for (let je = 0; je <= 58; ++je) de[je] = 0;
        for (let je = 0; je < we; ++je) de[ee[je]] += 1;
        let Qe = 0;
        for (let je = 58; je > 0; --je) {
          const ee = Qe + de[je] >> 1;
          de[je] = Qe, Qe = ee
        }
        for (let je = 0; je < we; ++je) {
          const Qe = ee[je];
          Qe > 0 && (ee[je] = Qe | de[Qe]++ << 6)
        }
      }(ae)
    }

    function Oe(ee) {
      return 63 & ee
    }

    function Xe(ee) {
      return ee >> 6
    }

    function xe(ee, Qe, je, le, Me, ae) {
      const Re = je.value,
        ne = Ge(Qe, je),
        Ye = Ge(Qe, je);
      je.value += 4;
      const re = Ge(Qe, je);
      if (je.value += 4, ne < 0 || ne >= we || Ye < 0 || Ye >= we) throw new Error("Wrong HUF_ENCSIZE");
      const oe = new Array(we),
        Ke = new Array(fe);
      ! function(ee) {
        for (let Qe = 0; Qe < fe; Qe++) ee[Qe] = {}, ee[Qe].len = 0, ee[Qe].lit = 0, ee[Qe].p = null
      }(Ke);
      if (ke(ee, je, le - (je.value - Re), ne, Ye, oe), re > 8 * (le - (je.value - Re))) throw new Error("Wrong hufUncompress");
      ! function(ee, Qe, je, le) {
        for (; Qe <= je; Qe++) {
          const je = Xe(ee[Qe]),
            Me = Oe(ee[Qe]);
          if (je >> Me) throw new Error("Invalid table entry");
          if (Me > Ae) {
            const ee = le[je >> Me - Ae];
            if (ee.len) throw new Error("Invalid table entry");
            if (ee.lit++, ee.p) {
              const Qe = ee.p;
              ee.p = new Array(ee.lit);
              for (let je = 0; je < ee.lit - 1; ++je) ee.p[je] = Qe[je]
            } else ee.p = new Array(1);
            ee.p[ee.lit - 1] = Qe
          } else if (Me) {
            let ee = 0;
            for (let ae = 1 << Ae - Me; ae > 0; ae--) {
              const ae = le[(je << Ae - Me) + ee];
              if (ae.len || ae.p) throw new Error("Invalid table entry");
              ae.len = Me, ae.lit = Qe, ee++
            }
          }
        }
      }(oe, ne, Ye, Ke),
      function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        let re = 0,
          oe = 0;
        const Ke = Re,
          ie = Math.trunc(le.value + (Me + 7) / 8);
        for (; le.value < ie;) {
          let Me = se(re, oe, je, le);
          for (re = Me.c, oe = Me.lc; oe >= Ae;) {
            const Re = Qe[re >> oe - Ae & Ne];
            if (Re.len) {
              oe -= Re.len;
              const ee = be(Re.lit, ae, re, oe, je, le, ne, Ye, Ke);
              ee && (re = ee.c, oe = ee.lc)
            } else {
              if (!Re.p) throw new Error("hufDecode issues");
              let Qe;
              for (Qe = 0; Qe < Re.lit; Qe++) {
                const Ae = Oe(ee[Re.p[Qe]]);
                for (; oe < Ae && le.value < ie;) Me = se(re, oe, je, le), re = Me.c, oe = Me.lc;
                if (oe >= Ae && Xe(ee[Re.p[Qe]]) == (re >> oe - Ae & (1 << Ae) - 1)) {
                  oe -= Ae;
                  const ee = be(Re.p[Qe], ae, re, oe, je, le, ne, Ye, Ke);
                  ee && (re = ee.c, oe = ee.lc);
                  break
                }
              }
              if (Qe == Re.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const we = 8 - Me & 7;
        for (re >>= we, oe -= we; oe > 0;) {
          const ee = Qe[re << Ae - oe & Ne];
          if (!ee.len) throw new Error("HufDecode issues");
          {
            oe -= ee.len;
            const Qe = be(ee.lit, ae, re, oe, je, le, ne, Ye, Ke);
            Qe && (re = Qe.c, oe = Qe.lc)
          }
        }
      }(oe, Ke, ee, je, re, Ye, ae, Me, {
        value: 0
      })
    }

    function Ee(ee) {
      return 65535 & ee
    }

    function Ve(ee) {
      const Qe = Ee(ee);
      return Qe > 32767 ? Qe - 65536 : Qe
    }

    function ue(ee, Qe) {
      const je = Ve(ee),
        le = Ve(Qe),
        Me = je + (1 & le) + (le >> 1);
      return {
        a: Me,
        b: Me - le
      }
    }

    function Ze(ee, Qe) {
      const je = Ee(ee),
        le = Ee(Qe),
        Me = je - (le >> 1) & Ie;
      return {
        a: le + Me - ye & Ie,
        b: Me
      }
    }

    function De(ee, Qe, je, le, Me, ae, Re) {
      const ne = Re < 16384,
        Ye = je > Me ? Me : je;
      let re, oe, Ke = 1;
      for (; Ke <= Ye;) Ke <<= 1;
      for (Ke >>= 1, re = Ke, Ke >>= 1; Ke >= 1;) {
        oe = 0;
        const Re = oe + ae * (Me - re),
          Ye = ae * Ke,
          ie = ae * re,
          Ae = le * Ke,
          we = le * re;
        let fe, Ne, Pe, me;
        for (; oe <= Re; oe += ie) {
          let Me = oe;
          const ae = oe + le * (je - re);
          for (; Me <= ae; Me += we) {
            const je = Me + Ae,
              le = Me + Ye,
              ae = le + Ae;
            if (ne) {
              let Re = ue(ee[Me + Qe], ee[le + Qe]);
              fe = Re.a, Pe = Re.b, Re = ue(ee[je + Qe], ee[ae + Qe]), Ne = Re.a, me = Re.b, Re = ue(fe, Ne), ee[Me + Qe] = Re.a, ee[je + Qe] = Re.b, Re = ue(Pe, me), ee[le + Qe] = Re.a, ee[ae + Qe] = Re.b
            } else {
              let Re = Ze(ee[Me + Qe], ee[le + Qe]);
              fe = Re.a, Pe = Re.b, Re = Ze(ee[je + Qe], ee[ae + Qe]), Ne = Re.a, me = Re.b, Re = Ze(fe, Ne), ee[Me + Qe] = Re.a, ee[je + Qe] = Re.b, Re = Ze(Pe, me), ee[le + Qe] = Re.a, ee[ae + Qe] = Re.b
            }
          }
          if (je & Ke) {
            const je = Me + Ye;
            let le;
            le = ne ? ue(ee[Me + Qe], ee[je + Qe]) : Ze(ee[Me + Qe], ee[je + Qe]), fe = le.a, ee[je + Qe] = le.b, ee[Me + Qe] = fe
          }
        }
        if (Me & Ke) {
          let Me = oe;
          const ae = oe + le * (je - re);
          for (; Me <= ae; Me += we) {
            const je = Me + Ae;
            let le;
            le = ne ? ue(ee[Me + Qe], ee[je + Qe]) : Ze(ee[Me + Qe], ee[je + Qe]), fe = le.a, ee[je + Qe] = le.b, ee[Me + Qe] = fe
          }
        }
        re = Ke, Ke >>= 1
      }
      return oe
    }

    function eQ(ee) {
      return new DataView(ee.array.buffer, ee.offset.value, ee.size)
    }

    function QQ(ee) {
      const Qe = ee.viewer.buffer.slice(ee.offset.value, ee.offset.value + ee.size),
        je = new Uint8Array(function(ee) {
          let Qe = ee.byteLength;
          const je = [];
          let le = 0;
          const Me = new DataView(ee);
          for (; Qe > 0;) {
            const ee = Me.getInt8(le++);
            if (ee < 0) {
              const ae = -ee;
              Qe -= ae + 1;
              for (let ee = 0; ee < ae; ee++) je.push(Me.getUint8(le++))
            } else {
              const ae = ee;
              Qe -= 2;
              const Re = Me.getUint8(le++);
              for (let ee = 0; ee < ae + 1; ee++) je.push(Re)
            }
          }
          return je
        }(Qe)),
        le = new Uint8Array(je.length);
      return qe(je), Je(je, le), new DataView(le.buffer)
    }

    function jQ(ee) {
      const Qe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        je = fflate.unzlibSync(Qe),
        le = new Uint8Array(je.length);
      return qe(je), Je(je, le), new DataView(le.buffer)
    }

    function lQ(ee) {
      const Qe = ee.array.slice(ee.offset.value, ee.offset.value + ee.size),
        je = fflate.unzlibSync(Qe),
        le = ee.lines * ee.channels * ee.width,
        Me = 1 == ee.type ? new Uint16Array(le) : new Uint32Array(le);
      let ae = 0,
        Re = 0;
      const ne = new Array(4);
      for (let Ye = 0; Ye < ee.lines; Ye++)
        for (let Qe = 0; Qe < ee.channels; Qe++) {
          let Qe = 0;
          switch (ee.type) {
            case 1:
              ne[0] = ae, ne[1] = ne[0] + ee.width, ae = ne[1] + ee.width;
              for (let le = 0; le < ee.width; ++le) {
                Qe += je[ne[0]++] << 8 | je[ne[1]++], Me[Re] = Qe, Re++
              }
              break;
            case 2:
              ne[0] = ae, ne[1] = ne[0] + ee.width, ne[2] = ne[1] + ee.width, ae = ne[2] + ee.width;
              for (let le = 0; le < ee.width; ++le) {
                Qe += je[ne[0]++] << 24 | je[ne[1]++] << 16 | je[ne[2]++] << 8, Me[Re] = Qe, Re++
              }
          }
        }
      return new DataView(Me.buffer)
    }

    function MQ(ee) {
      const Qe = ee.viewer,
        je = {
          value: ee.offset.value
        },
        le = new Uint16Array(ee.width * ee.scanlineBlockSize * (ee.channels * ee.type)),
        Me = new Uint8Array(ie);
      let ae = 0;
      const Re = new Array(ee.channels);
      for (let re = 0; re < ee.channels; re++) Re[re] = {}, Re[re].start = ae, Re[re].end = Re[re].start, Re[re].nx = ee.width, Re[re].ny = ee.lines, Re[re].size = ee.type, ae += Re[re].nx * Re[re].ny * Re[re].size;
      const ne = ge(Qe, je),
        Ye = ge(Qe, je);
      if (Ye >= ie) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (ne <= Ye)
        for (let re = 0; re < Ye - ne + 1; re++) Me[re + ne] = Fe(Qe, je);
      const oe = new Uint16Array(Ke),
        Ae = function(ee, Qe) {
          let je = 0;
          for (let Me = 0; Me < Ke; ++Me)(0 == Me || ee[Me >> 3] & 1 << (7 & Me)) && (Qe[je++] = Me);
          const le = je - 1;
          for (; je < Ke;) Qe[je++] = 0;
          return le
        }(Me, oe),
        we = Ge(Qe, je);
      xe(ee.array, Qe, je, we, le, ae);
      for (let re = 0; re < ee.channels; ++re) {
        const ee = Re[re];
        for (let Qe = 0; Qe < Re[re].size; ++Qe) De(le, ee.start + Qe, ee.nx, ee.size, ee.ny, ee.nx * ee.size, Ae)
      }! function(ee, Qe, je) {
        for (let le = 0; le < je; ++le) Qe[le] = ee[Qe[le]]
      }(oe, le, ae);
      let fe = 0;
      const Ne = new Uint8Array(le.buffer.byteLength);
      for (let Ke = 0; Ke < ee.lines; Ke++)
        for (let Qe = 0; Qe < ee.channels; Qe++) {
          const ee = Re[Qe],
            je = ee.nx * ee.size,
            Me = new Uint8Array(le.buffer, ee.end * re, je * re);
          Ne.set(Me, fe), fe += je * re, ee.end += je
        }
      return new DataView(Ne.buffer)
    }
    var aQ, RQ = je(44522);
    ! function(ee) {
      ee[ee.Float = 0] = "Float", ee[ee.HalfFloat = 1] = "HalfFloat"
    }(aQ || (aQ = {}));
    class nQ {}
    async function YQ(ee, Qe, je, le) {
      const Me = {
        size: 0,
        viewer: Qe,
        array: new Uint8Array(Qe.buffer),
        offset: je,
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
        case ce.NO_COMPRESSION:
          Me.lines = 1, Me.uncompress = eQ;
          break;
        case ce.RLE_COMPRESSION:
          Me.lines = 1, Me.uncompress = QQ;
          break;
        case ce.ZIPS_COMPRESSION:
          Me.lines = 1, Me.uncompress = jQ, await RQ.f.LoadScriptAsync(nQ.FFLATEUrl);
          break;
        case ce.ZIP_COMPRESSION:
          Me.lines = 16, Me.uncompress = jQ, await RQ.f.LoadScriptAsync(nQ.FFLATEUrl);
          break;
        case ce.PIZ_COMPRESSION:
          Me.lines = 32, Me.uncompress = MQ;
          break;
        case ce.PXR24_COMPRESSION:
          Me.lines = 16, Me.uncompress = lQ, await RQ.f.LoadScriptAsync(nQ.FFLATEUrl);
          break;
        default:
          throw new Error(ce[ee.compression] + " is unsupported")
      }
      Me.scanlineBlockSize = Me.lines;
      const ae = {};
      for (const ne of ee.channels) switch (ne.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          ae[ne.name] = !0, Me.type = ne.pixelType
      }
      let Re = !1;
      if (ae.R && ae.G && ae.B && ae.A) Me.outputChannels = 4, Me.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ae.R && ae.G && ae.B) Re = !0, Me.outputChannels = 4, Me.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ae.R && ae.G) Me.outputChannels = 2, Me.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (ae.R) Me.outputChannels = 1, Me.decodeChannels = {
        R: 0
      };
      else {
        if (!ae.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Me.outputChannels = 1, Me.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Me.type) switch (le) {
        case aQ.Float:
          Me.getter = Le, Me.inputSize = re;
          break;
        case aQ.HalfFloat:
          Me.getter = ge, Me.inputSize = re
      } else {
        if (2 !== Me.type) throw new Error("Unsupported pixelType " + Me.type + " for " + ee.compression);
        switch (le) {
          case aQ.Float:
            Me.getter = ze, Me.inputSize = ne;
            break;
          case aQ.HalfFloat:
            Me.getter = Te, Me.inputSize = ne
        }
      }
      Me.blockCount = Me.height / Me.scanlineBlockSize;
      for (let ne = 0; ne < Me.blockCount; ne++) Be(Qe, je);
      const Ye = Me.width * Me.height * Me.outputChannels;
      switch (le) {
        case aQ.Float:
          Me.byteArray = new Float32Array(Ye), Me.textureType = 1, Re && Me.byteArray.fill(1, 0, Ye);
          break;
        case aQ.HalfFloat:
          Me.byteArray = new Uint16Array(Ye), Me.textureType = 2, Re && Me.byteArray.fill(15360, 0, Ye);
          break;
        default:
          throw new Error("Unsupported type: " + le)
      }
      let oe = 0;
      for (const ne of ee.channels) void 0 !== Me.decodeChannels[ne.name] && (Me.channelLineOffsets[ne.name] = oe * Me.width), oe += 2 * ne.pixelType;
      return Me.bytesPerLine = Me.width * oe, Me.outLineWidth = Me.width * Me.outputChannels, "INCREASING_Y" === ee.lineOrder ? Me.scanOrder = ee => ee : Me.scanOrder = ee => Me.height - 1 - ee, 4 == Me.outputChannels ? (Me.format = 5, Me.linearSpace = !0) : (Me.format = 6, Me.linearSpace = !1), Me
    }

    function rQ(ee, Qe, je, le) {
      const Me = {
        value: 0
      };
      for (let ae = 0; ae < ee.height / ee.scanlineBlockSize; ae++) {
        const Re = he(je, le) - Qe.dataWindow.yMin;
        ee.size = Ge(je, le), ee.lines = Re + ee.scanlineBlockSize > ee.height ? ee.height - Re : ee.scanlineBlockSize;
        const ne = ee.size < ee.lines * ee.bytesPerLine && ee.uncompress ? ee.uncompress(ee) : eQ(ee);
        le.value += ee.size;
        for (let je = 0; je < ee.scanlineBlockSize; je++) {
          const le = ae * ee.scanlineBlockSize,
            Re = je + ee.scanOrder(le);
          if (Re >= ee.height) continue;
          const Ye = je * ee.bytesPerLine,
            re = (ee.height - 1 - Re) * ee.outLineWidth;
          for (let je = 0; je < ee.channels; je++) {
            const le = Qe.channels[je].name,
              ae = ee.channelLineOffsets[le],
              Re = ee.decodeChannels[le];
            if (void 0 !== Re) {
              Me.value = Ye + ae;
              for (let Qe = 0; Qe < ee.width; Qe++) {
                const je = re + Qe * ee.outputChannels + Re;
                ee.byteArray && (ee.byteArray[je] = ee.getter(ne, Me))
              }
            }
          }
        }
      }
    }
    nQ.DefaultOutputType = aQ.HalfFloat, nQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class oQ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Qe, je, le, Me) {
        throw ".exr not supported in Cube."
      }
      loadData(ee, Qe, je) {
        const Me = new DataView(ee.buffer),
          ae = {
            value: 0
          },
          Re = Ce(Me, ae);
        YQ(Re, Me, ae, nQ.DefaultOutputType).then((ee => {
          rQ(ee, Re, Me, ae);
          const le = Re.dataWindow.xMax - Re.dataWindow.xMin + 1,
            ne = Re.dataWindow.yMax - Re.dataWindow.yMin + 1;
          je(le, ne, Qe.generateMipMaps, !1, (() => {
            const je = Qe.Dw();
            Qe.format = Re.format, Qe.type = ee.textureType, Qe.invertY = !1, Qe._gammaSpace = !Re.linearSpace, ee.byteArray && je._uploadDataToTextureDirectly(Qe, ee.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ee => {
          le.d.Error("Failed to load EXR texture: ", ee)
        }))
      }
    }
    async function KQ(ee) {
      const Qe = new DataView(ee),
        je = {
          value: 0
        },
        Me = Ce(Qe, je);
      try {
        const ee = await YQ(Me, Qe, je, aQ.Float);
        return rQ(ee, Me, Qe, je), ee.byteArray ? {
          width: Me.dataWindow.xMax - Me.dataWindow.xMin + 1,
          height: Me.dataWindow.yMax - Me.dataWindow.yMin + 1,
          data: new Float32Array(ee.byteArray)
        } : (le.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (ae) {
        le.d.Error("Failed to load EXR data: ", ae)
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