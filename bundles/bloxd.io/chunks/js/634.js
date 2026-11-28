export const id = 634;
export const ids = [634];
export const modules = {
  54251: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ReadExrDataAsync: () => Vj,
      _ExrTextureLoader: () => Jj
    });
    var dt = bt(40187),
      qt = bt(38584),
      Kt = bt(41882);
    const Wt = 4,
      Dt = 4,
      Qt = 1,
      Ct = 2,
      Jt = 8,
      Vt = 65536,
      pt = Vt >> 3,
      It = 14,
      Tt = 65537,
      nt = 1 << It,
      ot = nt - 1,
      rt = 59,
      it = 63,
      Rt = 2 + it - rt;
    var zt, lt;

    function Bt(tt, jt) {
      const bt = new Uint8Array(tt);
      let dt = 0;
      for (; 0 != bt[jt.value + dt];) dt += 1;
      const qt = (new TextDecoder).decode(bt.slice(jt.value, jt.value + dt));
      return jt.value = jt.value + dt + 1, qt
    }

    function Yt(tt, jt) {
      const bt = tt.getInt32(jt.value, !0);
      return jt.value += Wt, bt
    }

    function Nt(tt, jt) {
      const bt = tt.getUint32(jt.value, !0);
      return jt.value += Wt, bt
    }

    function vt(tt, jt) {
      const bt = tt.getUint8(jt.value);
      return jt.value += Qt, bt
    }

    function Ot(tt, jt) {
      const bt = tt.getUint16(jt.value, !0);
      return jt.value += Ct, bt
    }

    function St(tt, jt) {
      const bt = tt[jt.value];
      return jt.value += Qt, bt
    }

    function Mt(tt, jt) {
      let bt;
      return bt = "getBigInt64" in DataView.prototype ? Number(tt.getBigInt64(jt.value, !0)) : tt.getUint32(jt.value + 4, !0) + Number(tt.getUint32(jt.value, !0) << 32), jt.value += Jt, bt
    }

    function Ht(tt, jt) {
      const bt = tt.getFloat32(jt.value, !0);
      return jt.value += Dt, bt
    }

    function ct(tt, jt) {
      return (0, Kt.c)(Ot(tt, jt))
    }

    function st(tt, jt) {
      return (0, Kt.g)((0, qt.Clamp)(Ht(tt, jt), -Kt.f, Kt.f))
    }

    function mt(tt, jt, bt, dt) {
      switch (bt) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(tt, jt, bt) {
            const dt = (new TextDecoder).decode(new Uint8Array(tt).slice(jt.value, jt.value + bt));
            return jt.value = jt.value + bt, dt
          }(tt.buffer, jt, dt);
        case "chlist":
          return function(tt, jt, bt) {
            const dt = jt.value,
              qt = [];
            for (; jt.value < dt + bt - 1;) {
              const bt = Bt(tt.buffer, jt),
                dt = Yt(tt, jt),
                Kt = vt(tt, jt);
              jt.value += 3;
              const Wt = Yt(tt, jt),
                Dt = Yt(tt, jt);
              qt.push({
                name: bt,
                pixelType: dt,
                pLinear: Kt,
                xSampling: Wt,
                ySampling: Dt
              })
            }
            return jt.value += 1, qt
          }(tt, jt, dt);
        case "chromaticities":
          return function(tt, jt) {
            return {
              redX: Ht(tt, jt),
              redY: Ht(tt, jt),
              greenX: Ht(tt, jt),
              greenY: Ht(tt, jt),
              blueX: Ht(tt, jt),
              blueY: Ht(tt, jt),
              whiteX: Ht(tt, jt),
              whiteY: Ht(tt, jt)
            }
          }(tt, jt);
        case "compression":
          return function(tt, jt) {
            return vt(tt, jt)
          }(tt, jt);
        case "box2i":
          return function(tt, jt) {
            return {
              xMin: Yt(tt, jt),
              yMin: Yt(tt, jt),
              xMax: Yt(tt, jt),
              yMax: Yt(tt, jt)
            }
          }(tt, jt);
        case "lineOrder":
          return function(tt, jt) {
            const bt = vt(tt, jt);
            return lt[bt]
          }(tt, jt);
        case "float":
          return Ht(tt, jt);
        case "v2f":
          return function(tt, jt) {
            return [Ht(tt, jt), Ht(tt, jt)]
          }(tt, jt);
        case "v3f":
          return function(tt, jt) {
            return [Ht(tt, jt), Ht(tt, jt), Ht(tt, jt)]
          }(tt, jt);
        case "int":
          return Yt(tt, jt);
        case "rational":
          return function(tt, jt) {
            return [Yt(tt, jt), Nt(tt, jt)]
          }(tt, jt);
        case "timecode":
          return function(tt, jt) {
            return [Nt(tt, jt), Nt(tt, jt)]
          }(tt, jt);
        case "preview":
          return jt.value += dt, "skipped";
        default:
          return void(jt.value += dt)
      }
    }

    function et(tt) {
      for (let jt = 1; jt < tt.length; jt++) {
        const bt = tt[jt - 1] + tt[jt] - 128;
        tt[jt] = bt
      }
    }

    function Ut(tt, jt) {
      let bt = 0,
        dt = Math.floor((tt.length + 1) / 2),
        qt = 0;
      const Kt = tt.length - 1;
      for (; !(qt > Kt) && (jt[qt++] = tt[bt++], !(qt > Kt));) jt[qt++] = tt[dt++]
    }! function(tt) {
      tt[tt.NO_COMPRESSION = 0] = "NO_COMPRESSION", tt[tt.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", tt[tt.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", tt[tt.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", tt[tt.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", tt[tt.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(zt || (zt = {})),
    function(tt) {
      tt[tt.INCREASING_Y = 0] = "INCREASING_Y", tt[tt.DECREASING_Y = 1] = "DECREASING_Y"
    }(lt || (lt = {}));
    const Gt = 20000630;

    function xt(tt, jt) {
      if (tt.getUint32(0, !0) != Gt) throw new Error("Incorrect OpenEXR format");
      const bt = tt.getUint8(4),
        qt = tt.getUint8(5),
        Kt = {
          singleTile: !!(2 & qt),
          longName: !!(4 & qt),
          deepFormat: !!(8 & qt),
          multiPart: !!(16 & qt)
        };
      jt.value = 8;
      const Wt = {};
      let Dt = !0;
      for (; Dt;) {
        const bt = Bt(tt.buffer, jt);
        if (bt) {
          const qt = Bt(tt.buffer, jt),
            Kt = mt(tt, jt, qt, Nt(tt, jt));
          void 0 === Kt ? dt.d.Warn(`Unknown header attribute type ${qt}'.`) : Wt[bt] = Kt
        } else Dt = !1
      }
      if (0 != (-5 & qt)) throw new Error("Unsupported file format");
      return {
        version: bt,
        spec: Kt,
        ...Wt
      }
    }
    const ht = 32768,
      Zt = 65535;

    function Pt(tt, jt, bt, dt, qt) {
      for (; bt < tt;) jt = jt << 8 | St(dt, qt), bt += 8;
      return {
        l: jt >> (bt -= tt) & (1 << tt) - 1,
        c: jt,
        lc: bt
      }
    }

    function ut(tt, jt, bt, dt) {
      return {
        c: tt = tt << 8 | St(bt, dt),
        lc: jt += 8
      }
    }

    function gt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
      if (tt == jt) {
        if (dt < 8) {
          const tt = ut(bt, dt, qt, Kt);
          bt = tt.c, dt = tt.lc
        }
        let tt = bt >> (dt -= 8);
        if (tt = new Uint8Array([tt])[0], Dt.value + tt > Qt) return null;
        const jt = Wt[Dt.value - 1];
        for (; tt-- > 0;) Wt[Dt.value++] = jt
      } else {
        if (!(Dt.value < Qt)) return null;
        Wt[Dt.value++] = tt
      }
      return {
        c: bt,
        lc: dt
      }
    }
    const Xt = new Array(59);

    function Et(tt, jt, bt, dt, qt, Kt) {
      const Wt = jt;
      let Dt = 0,
        Qt = 0;
      for (; dt <= qt; dt++) {
        if (Wt.value - jt.value > bt) return;
        let Ct = Pt(6, Dt, Qt, tt, Wt);
        const Jt = Ct.l;
        if (Dt = Ct.c, Qt = Ct.lc, Kt[dt] = Jt, Jt == it) {
          if (Wt.value - jt.value > bt) throw new Error("Error in HufUnpackEncTable");
          Ct = Pt(8, Dt, Qt, tt, Wt);
          let Jt = Ct.l + Rt;
          if (Dt = Ct.c, Qt = Ct.lc, dt + Jt > qt + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Jt--;) Kt[dt++] = 0;
          dt--
        } else if (Jt >= rt) {
          let tt = Jt - rt + 2;
          if (dt + tt > qt + 1) throw new Error("Error in HufUnpackEncTable");
          for (; tt--;) Kt[dt++] = 0;
          dt--
        }
      }! function(tt) {
        for (let bt = 0; bt <= 58; ++bt) Xt[bt] = 0;
        for (let bt = 0; bt < Tt; ++bt) Xt[tt[bt]] += 1;
        let jt = 0;
        for (let bt = 58; bt > 0; --bt) {
          const tt = jt + Xt[bt] >> 1;
          Xt[bt] = jt, jt = tt
        }
        for (let bt = 0; bt < Tt; ++bt) {
          const jt = tt[bt];
          jt > 0 && (tt[bt] = jt | Xt[jt]++ << 6)
        }
      }(Kt)
    }

    function Ft(tt) {
      return 63 & tt
    }

    function yt(tt) {
      return tt >> 6
    }

    function Lt(tt, jt, bt, dt, qt, Kt) {
      const Wt = bt.value,
        Dt = Nt(jt, bt),
        Qt = Nt(jt, bt);
      bt.value += 4;
      const Ct = Nt(jt, bt);
      if (bt.value += 4, Dt < 0 || Dt >= Tt || Qt < 0 || Qt >= Tt) throw new Error("Wrong HUF_ENCSIZE");
      const Jt = new Array(Tt),
        Vt = new Array(nt);
      ! function(tt) {
        for (let jt = 0; jt < nt; jt++) tt[jt] = {}, tt[jt].len = 0, tt[jt].lit = 0, tt[jt].p = null
      }(Vt);
      if (Et(tt, bt, dt - (bt.value - Wt), Dt, Qt, Jt), Ct > 8 * (dt - (bt.value - Wt))) throw new Error("Wrong hufUncompress");
      ! function(tt, jt, bt, dt) {
        for (; jt <= bt; jt++) {
          const bt = yt(tt[jt]),
            qt = Ft(tt[jt]);
          if (bt >> qt) throw new Error("Invalid table entry");
          if (qt > It) {
            const tt = dt[bt >> qt - It];
            if (tt.len) throw new Error("Invalid table entry");
            if (tt.lit++, tt.p) {
              const jt = tt.p;
              tt.p = new Array(tt.lit);
              for (let bt = 0; bt < tt.lit - 1; ++bt) tt.p[bt] = jt[bt]
            } else tt.p = new Array(1);
            tt.p[tt.lit - 1] = jt
          } else if (qt) {
            let tt = 0;
            for (let Kt = 1 << It - qt; Kt > 0; Kt--) {
              const Kt = dt[(bt << It - qt) + tt];
              if (Kt.len || Kt.p) throw new Error("Invalid table entry");
              Kt.len = qt, Kt.lit = jt, tt++
            }
          }
        }
      }(Jt, Dt, Qt, Vt),
      function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        let Ct = 0,
          Jt = 0;
        const Vt = Wt,
          pt = Math.trunc(dt.value + (qt + 7) / 8);
        for (; dt.value < pt;) {
          let qt = ut(Ct, Jt, bt, dt);
          for (Ct = qt.c, Jt = qt.lc; Jt >= It;) {
            const Wt = jt[Ct >> Jt - It & ot];
            if (Wt.len) {
              Jt -= Wt.len;
              const tt = gt(Wt.lit, Kt, Ct, Jt, bt, dt, Dt, Qt, Vt);
              tt && (Ct = tt.c, Jt = tt.lc)
            } else {
              if (!Wt.p) throw new Error("hufDecode issues");
              let jt;
              for (jt = 0; jt < Wt.lit; jt++) {
                const It = Ft(tt[Wt.p[jt]]);
                for (; Jt < It && dt.value < pt;) qt = ut(Ct, Jt, bt, dt), Ct = qt.c, Jt = qt.lc;
                if (Jt >= It && yt(tt[Wt.p[jt]]) == (Ct >> Jt - It & (1 << It) - 1)) {
                  Jt -= It;
                  const tt = gt(Wt.p[jt], Kt, Ct, Jt, bt, dt, Dt, Qt, Vt);
                  tt && (Ct = tt.c, Jt = tt.lc);
                  break
                }
              }
              if (jt == Wt.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Tt = 8 - qt & 7;
        for (Ct >>= Tt, Jt -= Tt; Jt > 0;) {
          const tt = jt[Ct << It - Jt & ot];
          if (!tt.len) throw new Error("HufDecode issues");
          {
            Jt -= tt.len;
            const jt = gt(tt.lit, Kt, Ct, Jt, bt, dt, Dt, Qt, Vt);
            jt && (Ct = jt.c, Jt = jt.lc)
          }
        }
      }(Jt, Vt, tt, bt, Ct, Qt, Kt, qt, {
        value: 0
      })
    }

    function kt(tt) {
      return 65535 & tt
    }

    function ft(tt) {
      const jt = kt(tt);
      return jt > 32767 ? jt - 65536 : jt
    }

    function wt(tt, jt) {
      const bt = ft(tt),
        dt = ft(jt),
        qt = bt + (1 & dt) + (dt >> 1);
      return {
        a: qt,
        b: qt - dt
      }
    }

    function At(tt, jt) {
      const bt = kt(tt),
        dt = kt(jt),
        qt = bt - (dt >> 1) & Zt;
      return {
        a: dt + qt - ht & Zt,
        b: qt
      }
    }

    function tj(tt, jt, bt, dt, qt, Kt, Wt) {
      const Dt = Wt < 16384,
        Qt = bt > qt ? qt : bt;
      let Ct, Jt, Vt = 1;
      for (; Vt <= Qt;) Vt <<= 1;
      for (Vt >>= 1, Ct = Vt, Vt >>= 1; Vt >= 1;) {
        Jt = 0;
        const Wt = Jt + Kt * (qt - Ct),
          Qt = Kt * Vt,
          pt = Kt * Ct,
          It = dt * Vt,
          Tt = dt * Ct;
        let nt, ot, rt, it;
        for (; Jt <= Wt; Jt += pt) {
          let qt = Jt;
          const Kt = Jt + dt * (bt - Ct);
          for (; qt <= Kt; qt += Tt) {
            const bt = qt + It,
              dt = qt + Qt,
              Kt = dt + It;
            if (Dt) {
              let Wt = wt(tt[qt + jt], tt[dt + jt]);
              nt = Wt.a, rt = Wt.b, Wt = wt(tt[bt + jt], tt[Kt + jt]), ot = Wt.a, it = Wt.b, Wt = wt(nt, ot), tt[qt + jt] = Wt.a, tt[bt + jt] = Wt.b, Wt = wt(rt, it), tt[dt + jt] = Wt.a, tt[Kt + jt] = Wt.b
            } else {
              let Wt = At(tt[qt + jt], tt[dt + jt]);
              nt = Wt.a, rt = Wt.b, Wt = At(tt[bt + jt], tt[Kt + jt]), ot = Wt.a, it = Wt.b, Wt = At(nt, ot), tt[qt + jt] = Wt.a, tt[bt + jt] = Wt.b, Wt = At(rt, it), tt[dt + jt] = Wt.a, tt[Kt + jt] = Wt.b
            }
          }
          if (bt & Vt) {
            const bt = qt + Qt;
            let dt;
            dt = Dt ? wt(tt[qt + jt], tt[bt + jt]) : At(tt[qt + jt], tt[bt + jt]), nt = dt.a, tt[bt + jt] = dt.b, tt[qt + jt] = nt
          }
        }
        if (qt & Vt) {
          let qt = Jt;
          const Kt = Jt + dt * (bt - Ct);
          for (; qt <= Kt; qt += Tt) {
            const bt = qt + It;
            let dt;
            dt = Dt ? wt(tt[qt + jt], tt[bt + jt]) : At(tt[qt + jt], tt[bt + jt]), nt = dt.a, tt[bt + jt] = dt.b, tt[qt + jt] = nt
          }
        }
        Ct = Vt, Vt >>= 1
      }
      return Jt
    }

    function jj(tt) {
      return new DataView(tt.array.buffer, tt.offset.value, tt.size)
    }

    function bj(tt) {
      const jt = tt.viewer.buffer.slice(tt.offset.value, tt.offset.value + tt.size),
        bt = new Uint8Array(function(tt) {
          let jt = tt.byteLength;
          const bt = [];
          let dt = 0;
          const qt = new DataView(tt);
          for (; jt > 0;) {
            const tt = qt.getInt8(dt++);
            if (tt < 0) {
              const Kt = -tt;
              jt -= Kt + 1;
              for (let tt = 0; tt < Kt; tt++) bt.push(qt.getUint8(dt++))
            } else {
              const Kt = tt;
              jt -= 2;
              const Wt = qt.getUint8(dt++);
              for (let tt = 0; tt < Kt + 1; tt++) bt.push(Wt)
            }
          }
          return bt
        }(jt)),
        dt = new Uint8Array(bt.length);
      return et(bt), Ut(bt, dt), new DataView(dt.buffer)
    }

    function dj(tt) {
      const jt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        bt = fflate.unzlibSync(jt),
        dt = new Uint8Array(bt.length);
      return et(bt), Ut(bt, dt), new DataView(dt.buffer)
    }

    function qj(tt) {
      const jt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        bt = fflate.unzlibSync(jt),
        dt = tt.lines * tt.channels * tt.width,
        qt = 1 == tt.type ? new Uint16Array(dt) : new Uint32Array(dt);
      let Kt = 0,
        Wt = 0;
      const Dt = new Array(4);
      for (let Qt = 0; Qt < tt.lines; Qt++)
        for (let jt = 0; jt < tt.channels; jt++) {
          let jt = 0;
          switch (tt.type) {
            case 1:
              Dt[0] = Kt, Dt[1] = Dt[0] + tt.width, Kt = Dt[1] + tt.width;
              for (let dt = 0; dt < tt.width; ++dt) {
                jt += bt[Dt[0]++] << 8 | bt[Dt[1]++], qt[Wt] = jt, Wt++
              }
              break;
            case 2:
              Dt[0] = Kt, Dt[1] = Dt[0] + tt.width, Dt[2] = Dt[1] + tt.width, Kt = Dt[2] + tt.width;
              for (let dt = 0; dt < tt.width; ++dt) {
                jt += bt[Dt[0]++] << 24 | bt[Dt[1]++] << 16 | bt[Dt[2]++] << 8, qt[Wt] = jt, Wt++
              }
          }
        }
      return new DataView(qt.buffer)
    }

    function Kj(tt) {
      const jt = tt.viewer,
        bt = {
          value: tt.offset.value
        },
        dt = new Uint16Array(tt.width * tt.scanlineBlockSize * (tt.channels * tt.type)),
        qt = new Uint8Array(pt);
      let Kt = 0;
      const Wt = new Array(tt.channels);
      for (let Ct = 0; Ct < tt.channels; Ct++) Wt[Ct] = {}, Wt[Ct].start = Kt, Wt[Ct].end = Wt[Ct].start, Wt[Ct].nx = tt.width, Wt[Ct].ny = tt.lines, Wt[Ct].size = tt.type, Kt += Wt[Ct].nx * Wt[Ct].ny * Wt[Ct].size;
      const Dt = Ot(jt, bt),
        Qt = Ot(jt, bt);
      if (Qt >= pt) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Dt <= Qt)
        for (let Ct = 0; Ct < Qt - Dt + 1; Ct++) qt[Ct + Dt] = vt(jt, bt);
      const Jt = new Uint16Array(Vt),
        It = function(tt, jt) {
          let bt = 0;
          for (let qt = 0; qt < Vt; ++qt)(0 == qt || tt[qt >> 3] & 1 << (7 & qt)) && (jt[bt++] = qt);
          const dt = bt - 1;
          for (; bt < Vt;) jt[bt++] = 0;
          return dt
        }(qt, Jt),
        Tt = Nt(jt, bt);
      Lt(tt.array, jt, bt, Tt, dt, Kt);
      for (let Ct = 0; Ct < tt.channels; ++Ct) {
        const tt = Wt[Ct];
        for (let jt = 0; jt < Wt[Ct].size; ++jt) tj(dt, tt.start + jt, tt.nx, tt.size, tt.ny, tt.nx * tt.size, It)
      }! function(tt, jt, bt) {
        for (let dt = 0; dt < bt; ++dt) jt[dt] = tt[jt[dt]]
      }(Jt, dt, Kt);
      let nt = 0;
      const ot = new Uint8Array(dt.buffer.byteLength);
      for (let Vt = 0; Vt < tt.lines; Vt++)
        for (let jt = 0; jt < tt.channels; jt++) {
          const tt = Wt[jt],
            bt = tt.nx * tt.size,
            qt = new Uint8Array(dt.buffer, tt.end * Ct, bt * Ct);
          ot.set(qt, nt), nt += bt * Ct, tt.end += bt
        }
      return new DataView(ot.buffer)
    }
    var Wj, Dj = bt(41912);
    ! function(tt) {
      tt[tt.Float = 0] = "Float", tt[tt.HalfFloat = 1] = "HalfFloat"
    }(Wj || (Wj = {}));
    class aj {}
    async function Qj(tt, jt, bt, dt) {
      const qt = {
        size: 0,
        viewer: jt,
        array: new Uint8Array(jt.buffer),
        offset: bt,
        width: tt.dataWindow.xMax - tt.dataWindow.xMin + 1,
        height: tt.dataWindow.yMax - tt.dataWindow.yMin + 1,
        channels: tt.channels.length,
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
      switch (tt.compression) {
        case zt.NO_COMPRESSION:
          qt.lines = 1, qt.uncompress = jj;
          break;
        case zt.RLE_COMPRESSION:
          qt.lines = 1, qt.uncompress = bj;
          break;
        case zt.ZIPS_COMPRESSION:
          qt.lines = 1, qt.uncompress = dj, await Dj.e.LoadScriptAsync(aj.FFLATEUrl);
          break;
        case zt.ZIP_COMPRESSION:
          qt.lines = 16, qt.uncompress = dj, await Dj.e.LoadScriptAsync(aj.FFLATEUrl);
          break;
        case zt.PIZ_COMPRESSION:
          qt.lines = 32, qt.uncompress = Kj;
          break;
        case zt.PXR24_COMPRESSION:
          qt.lines = 16, qt.uncompress = qj, await Dj.e.LoadScriptAsync(aj.FFLATEUrl);
          break;
        default:
          throw new Error(zt[tt.compression] + " is unsupported")
      }
      qt.scanlineBlockSize = qt.lines;
      const Kt = {};
      for (const Dt of tt.channels) switch (Dt.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Kt[Dt.name] = !0, qt.type = Dt.pixelType
      }
      let Wt = !1;
      if (Kt.R && Kt.G && Kt.B && Kt.A) qt.outputChannels = 4, qt.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Kt.R && Kt.G && Kt.B) Wt = !0, qt.outputChannels = 4, qt.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Kt.R && Kt.G) qt.outputChannels = 2, qt.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Kt.R) qt.outputChannels = 1, qt.decodeChannels = {
        R: 0
      };
      else {
        if (!Kt.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        qt.outputChannels = 1, qt.decodeChannels = {
          Y: 0
        }
      }
      if (1 === qt.type) switch (dt) {
        case Wj.Float:
          qt.getter = ct, qt.inputSize = Ct;
          break;
        case Wj.HalfFloat:
          qt.getter = Ot, qt.inputSize = Ct
      } else {
        if (2 !== qt.type) throw new Error("Unsupported pixelType " + qt.type + " for " + tt.compression);
        switch (dt) {
          case Wj.Float:
            qt.getter = Ht, qt.inputSize = Dt;
            break;
          case Wj.HalfFloat:
            qt.getter = st, qt.inputSize = Dt
        }
      }
      qt.blockCount = qt.height / qt.scanlineBlockSize;
      for (let Dt = 0; Dt < qt.blockCount; Dt++) Mt(jt, bt);
      const Qt = qt.width * qt.height * qt.outputChannels;
      switch (dt) {
        case Wj.Float:
          qt.byteArray = new Float32Array(Qt), qt.textureType = 1, Wt && qt.byteArray.fill(1, 0, Qt);
          break;
        case Wj.HalfFloat:
          qt.byteArray = new Uint16Array(Qt), qt.textureType = 2, Wt && qt.byteArray.fill(15360, 0, Qt);
          break;
        default:
          throw new Error("Unsupported type: " + dt)
      }
      let Jt = 0;
      for (const Dt of tt.channels) void 0 !== qt.decodeChannels[Dt.name] && (qt.channelLineOffsets[Dt.name] = Jt * qt.width), Jt += 2 * Dt.pixelType;
      return qt.bytesPerLine = qt.width * Jt, qt.outLineWidth = qt.width * qt.outputChannels, "INCREASING_Y" === tt.lineOrder ? qt.scanOrder = tt => tt : qt.scanOrder = tt => qt.height - 1 - tt, 4 == qt.outputChannels ? (qt.format = 5, qt.linearSpace = !0) : (qt.format = 6, qt.linearSpace = !1), qt
    }

    function Cj(tt, jt, bt, dt) {
      const qt = {
        value: 0
      };
      for (let Kt = 0; Kt < tt.height / tt.scanlineBlockSize; Kt++) {
        const Wt = Yt(bt, dt) - jt.dataWindow.yMin;
        tt.size = Nt(bt, dt), tt.lines = Wt + tt.scanlineBlockSize > tt.height ? tt.height - Wt : tt.scanlineBlockSize;
        const Dt = tt.size < tt.lines * tt.bytesPerLine && tt.uncompress ? tt.uncompress(tt) : jj(tt);
        dt.value += tt.size;
        for (let bt = 0; bt < tt.scanlineBlockSize; bt++) {
          const dt = Kt * tt.scanlineBlockSize,
            Wt = bt + tt.scanOrder(dt);
          if (Wt >= tt.height) continue;
          const Qt = bt * tt.bytesPerLine,
            Ct = (tt.height - 1 - Wt) * tt.outLineWidth;
          for (let bt = 0; bt < tt.channels; bt++) {
            const dt = jt.channels[bt].name,
              Kt = tt.channelLineOffsets[dt],
              Wt = tt.decodeChannels[dt];
            if (void 0 !== Wt) {
              qt.value = Qt + Kt;
              for (let jt = 0; jt < tt.width; jt++) {
                const bt = Ct + jt * tt.outputChannels + Wt;
                tt.byteArray && (tt.byteArray[bt] = tt.getter(Dt, qt))
              }
            }
          }
        }
      }
    }
    aj.DefaultOutputType = Wj.HalfFloat, aj.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Jj {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, jt, bt, dt, qt) {
        throw ".exr not supported in Cube."
      }
      loadData(tt, jt, bt) {
        const qt = new DataView(tt.buffer),
          Kt = {
            value: 0
          },
          Wt = xt(qt, Kt);
        Qj(Wt, qt, Kt, aj.DefaultOutputType).then((tt => {
          Cj(tt, Wt, qt, Kt);
          const dt = Wt.dataWindow.xMax - Wt.dataWindow.xMin + 1,
            Dt = Wt.dataWindow.yMax - Wt.dataWindow.yMin + 1;
          bt(dt, Dt, jt.generateMipMaps, !1, (() => {
            const bt = jt.HI();
            jt.format = Wt.format, jt.type = tt.textureType, jt.invertY = !1, jt._gammaSpace = !Wt.linearSpace, tt.byteArray && bt._uploadDataToTextureDirectly(jt, tt.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((tt => {
          dt.d.Error("Failed to load EXR texture: ", tt)
        }))
      }
    }
    async function Vj(tt) {
      const jt = new DataView(tt),
        bt = {
          value: 0
        },
        qt = xt(jt, bt);
      try {
        const tt = await Qj(qt, jt, bt, Wj.Float);
        return Cj(tt, qt, jt, bt), tt.byteArray ? {
          width: qt.dataWindow.xMax - qt.dataWindow.xMin + 1,
          height: qt.dataWindow.yMax - qt.dataWindow.yMin + 1,
          data: new Float32Array(tt.byteArray)
        } : (dt.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Kt) {
        dt.d.Error("Failed to load EXR data: ", Kt)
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
for (const tt in modules) Object.freeze(modules[tt]);