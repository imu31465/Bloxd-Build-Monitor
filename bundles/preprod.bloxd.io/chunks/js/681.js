export const id = 681;
export const ids = [681];
export const modules = {
  58033: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ReadExrDataAsync: () => Tp,
      _ExrTextureLoader: () => mp
    });
    var Lt = ht(42964),
      Rt = ht(41267),
      At = ht(44903);
    const bt = 4,
      Ut = 4,
      Gt = 1,
      et = 2,
      kt = 8,
      mt = 65536,
      Tt = mt >> 3,
      Ot = 14,
      rt = 65537,
      ft = 1 << Ot,
      Kt = ft - 1,
      it = 59,
      qt = 63,
      ot = 2 + qt - it;
    var It, Qt;

    function Yt(tt, pt) {
      const ht = new Uint8Array(tt);
      let Lt = 0;
      for (; 0 != ht[pt.value + Lt];) Lt += 1;
      const Rt = (new TextDecoder).decode(ht.slice(pt.value, pt.value + Lt));
      return pt.value = pt.value + Lt + 1, Rt
    }

    function Bt(tt, pt) {
      const ht = tt.getInt32(pt.value, !0);
      return pt.value += bt, ht
    }

    function Dt(tt, pt) {
      const ht = tt.getUint32(pt.value, !0);
      return pt.value += bt, ht
    }

    function Mt(tt, pt) {
      const ht = tt.getUint8(pt.value);
      return pt.value += Gt, ht
    }

    function Ct(tt, pt) {
      const ht = tt.getUint16(pt.value, !0);
      return pt.value += et, ht
    }

    function jt(tt, pt) {
      const ht = tt[pt.value];
      return pt.value += Gt, ht
    }

    function lt(tt, pt) {
      let ht;
      return ht = "getBigInt64" in DataView.prototype ? Number(tt.getBigInt64(pt.value, !0)) : tt.getUint32(pt.value + 4, !0) + Number(tt.getUint32(pt.value, !0) << 32), pt.value += kt, ht
    }

    function Xt(tt, pt) {
      const ht = tt.getFloat32(pt.value, !0);
      return pt.value += Ut, ht
    }

    function st(tt, pt) {
      return (0, At.c)(Ct(tt, pt))
    }

    function dt(tt, pt) {
      return (0, At.h)((0, Rt.Clamp)(Xt(tt, pt), -At.f, At.f))
    }

    function Wt(tt, pt, ht, Lt) {
      switch (ht) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(tt, pt, ht) {
            const Lt = (new TextDecoder).decode(new Uint8Array(tt).slice(pt.value, pt.value + ht));
            return pt.value = pt.value + ht, Lt
          }(tt.buffer, pt, Lt);
        case "chlist":
          return function(tt, pt, ht) {
            const Lt = pt.value,
              Rt = [];
            for (; pt.value < Lt + ht - 1;) {
              const ht = Yt(tt.buffer, pt),
                Lt = Bt(tt, pt),
                At = Mt(tt, pt);
              pt.value += 3;
              const bt = Bt(tt, pt),
                Ut = Bt(tt, pt);
              Rt.push({
                name: ht,
                pixelType: Lt,
                pLinear: At,
                xSampling: bt,
                ySampling: Ut
              })
            }
            return pt.value += 1, Rt
          }(tt, pt, Lt);
        case "chromaticities":
          return function(tt, pt) {
            return {
              redX: Xt(tt, pt),
              redY: Xt(tt, pt),
              greenX: Xt(tt, pt),
              greenY: Xt(tt, pt),
              blueX: Xt(tt, pt),
              blueY: Xt(tt, pt),
              whiteX: Xt(tt, pt),
              whiteY: Xt(tt, pt)
            }
          }(tt, pt);
        case "compression":
          return function(tt, pt) {
            return Mt(tt, pt)
          }(tt, pt);
        case "box2i":
          return function(tt, pt) {
            return {
              xMin: Bt(tt, pt),
              yMin: Bt(tt, pt),
              xMax: Bt(tt, pt),
              yMax: Bt(tt, pt)
            }
          }(tt, pt);
        case "lineOrder":
          return function(tt, pt) {
            const ht = Mt(tt, pt);
            return Qt[ht]
          }(tt, pt);
        case "float":
          return Xt(tt, pt);
        case "v2f":
          return function(tt, pt) {
            return [Xt(tt, pt), Xt(tt, pt)]
          }(tt, pt);
        case "v3f":
          return function(tt, pt) {
            return [Xt(tt, pt), Xt(tt, pt), Xt(tt, pt)]
          }(tt, pt);
        case "int":
          return Bt(tt, pt);
        case "rational":
          return function(tt, pt) {
            return [Bt(tt, pt), Dt(tt, pt)]
          }(tt, pt);
        case "timecode":
          return function(tt, pt) {
            return [Dt(tt, pt), Dt(tt, pt)]
          }(tt, pt);
        case "preview":
          return pt.value += Lt, "skipped";
        default:
          return void(pt.value += Lt)
      }
    }

    function ut(tt) {
      for (let pt = 1; pt < tt.length; pt++) {
        const ht = tt[pt - 1] + tt[pt] - 128;
        tt[pt] = ht
      }
    }

    function Pt(tt, pt) {
      let ht = 0,
        Lt = Math.floor((tt.length + 1) / 2),
        Rt = 0;
      const At = tt.length - 1;
      for (; !(Rt > At) && (pt[Rt++] = tt[ht++], !(Rt > At));) pt[Rt++] = tt[Lt++]
    }! function(tt) {
      tt[tt.NO_COMPRESSION = 0] = "NO_COMPRESSION", tt[tt.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", tt[tt.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", tt[tt.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", tt[tt.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", tt[tt.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(It || (It = {})),
    function(tt) {
      tt[tt.INCREASING_Y = 0] = "INCREASING_Y", tt[tt.DECREASING_Y = 1] = "DECREASING_Y"
    }(Qt || (Qt = {}));
    const gt = 20000630;

    function Ft(tt, pt) {
      if (tt.getUint32(0, !0) != gt) throw new Error("Incorrect OpenEXR format");
      const ht = tt.getUint8(4),
        Rt = tt.getUint8(5),
        At = {
          singleTile: !!(2 & Rt),
          longName: !!(4 & Rt),
          deepFormat: !!(8 & Rt),
          multiPart: !!(16 & Rt)
        };
      pt.value = 8;
      const bt = {};
      let Ut = !0;
      for (; Ut;) {
        const ht = Yt(tt.buffer, pt);
        if (ht) {
          const Rt = Yt(tt.buffer, pt),
            At = Wt(tt, pt, Rt, Dt(tt, pt));
          void 0 === At ? Lt.c.Warn(`Unknown header attribute type ${Rt}'.`) : bt[ht] = At
        } else Ut = !1
      }
      if (0 != (-5 & Rt)) throw new Error("Unsupported file format");
      return {
        version: ht,
        spec: At,
        ...bt
      }
    }
    const nt = 32768,
      vt = 65535;

    function Zt(tt, pt, ht, Lt, Rt) {
      for (; ht < tt;) pt = pt << 8 | jt(Lt, Rt), ht += 8;
      return {
        l: pt >> (ht -= tt) & (1 << tt) - 1,
        c: pt,
        lc: ht
      }
    }

    function yt(tt, pt, ht, Lt) {
      return {
        c: tt = tt << 8 | jt(ht, Lt),
        lc: pt += 8
      }
    }

    function Nt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
      if (tt == pt) {
        if (Lt < 8) {
          const tt = yt(ht, Lt, Rt, At);
          ht = tt.c, Lt = tt.lc
        }
        let tt = ht >> (Lt -= 8);
        if (tt = new Uint8Array([tt])[0], Ut.value + tt > Gt) return null;
        const pt = bt[Ut.value - 1];
        for (; tt-- > 0;) bt[Ut.value++] = pt
      } else {
        if (!(Ut.value < Gt)) return null;
        bt[Ut.value++] = tt
      }
      return {
        c: ht,
        lc: Lt
      }
    }
    const wt = new Array(59);

    function xt(tt, pt, ht, Lt, Rt, At) {
      const bt = pt;
      let Ut = 0,
        Gt = 0;
      for (; Lt <= Rt; Lt++) {
        if (bt.value - pt.value > ht) return;
        let et = Zt(6, Ut, Gt, tt, bt);
        const kt = et.l;
        if (Ut = et.c, Gt = et.lc, At[Lt] = kt, kt == qt) {
          if (bt.value - pt.value > ht) throw new Error("Error in HufUnpackEncTable");
          et = Zt(8, Ut, Gt, tt, bt);
          let kt = et.l + ot;
          if (Ut = et.c, Gt = et.lc, Lt + kt > Rt + 1) throw new Error("Error in HufUnpackEncTable");
          for (; kt--;) At[Lt++] = 0;
          Lt--
        } else if (kt >= it) {
          let tt = kt - it + 2;
          if (Lt + tt > Rt + 1) throw new Error("Error in HufUnpackEncTable");
          for (; tt--;) At[Lt++] = 0;
          Lt--
        }
      }! function(tt) {
        for (let ht = 0; ht <= 58; ++ht) wt[ht] = 0;
        for (let ht = 0; ht < rt; ++ht) wt[tt[ht]] += 1;
        let pt = 0;
        for (let ht = 58; ht > 0; --ht) {
          const tt = pt + wt[ht] >> 1;
          wt[ht] = pt, pt = tt
        }
        for (let ht = 0; ht < rt; ++ht) {
          const pt = tt[ht];
          pt > 0 && (tt[ht] = pt | wt[pt]++ << 6)
        }
      }(At)
    }

    function Ht(tt) {
      return 63 & tt
    }

    function Vt(tt) {
      return tt >> 6
    }

    function ct(tt, pt, ht, Lt, Rt, At) {
      const bt = ht.value,
        Ut = Dt(pt, ht),
        Gt = Dt(pt, ht);
      ht.value += 4;
      const et = Dt(pt, ht);
      if (ht.value += 4, Ut < 0 || Ut >= rt || Gt < 0 || Gt >= rt) throw new Error("Wrong HUF_ENCSIZE");
      const kt = new Array(rt),
        mt = new Array(ft);
      ! function(tt) {
        for (let pt = 0; pt < ft; pt++) tt[pt] = {}, tt[pt].len = 0, tt[pt].lit = 0, tt[pt].p = null
      }(mt);
      if (xt(tt, ht, Lt - (ht.value - bt), Ut, Gt, kt), et > 8 * (Lt - (ht.value - bt))) throw new Error("Wrong hufUncompress");
      ! function(tt, pt, ht, Lt) {
        for (; pt <= ht; pt++) {
          const ht = Vt(tt[pt]),
            Rt = Ht(tt[pt]);
          if (ht >> Rt) throw new Error("Invalid table entry");
          if (Rt > Ot) {
            const tt = Lt[ht >> Rt - Ot];
            if (tt.len) throw new Error("Invalid table entry");
            if (tt.lit++, tt.p) {
              const pt = tt.p;
              tt.p = new Array(tt.lit);
              for (let ht = 0; ht < tt.lit - 1; ++ht) tt.p[ht] = pt[ht]
            } else tt.p = new Array(1);
            tt.p[tt.lit - 1] = pt
          } else if (Rt) {
            let tt = 0;
            for (let At = 1 << Ot - Rt; At > 0; At--) {
              const At = Lt[(ht << Ot - Rt) + tt];
              if (At.len || At.p) throw new Error("Invalid table entry");
              At.len = Rt, At.lit = pt, tt++
            }
          }
        }
      }(kt, Ut, Gt, mt),
      function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        let et = 0,
          kt = 0;
        const mt = bt,
          Tt = Math.trunc(Lt.value + (Rt + 7) / 8);
        for (; Lt.value < Tt;) {
          let Rt = yt(et, kt, ht, Lt);
          for (et = Rt.c, kt = Rt.lc; kt >= Ot;) {
            const bt = pt[et >> kt - Ot & Kt];
            if (bt.len) {
              kt -= bt.len;
              const tt = Nt(bt.lit, At, et, kt, ht, Lt, Ut, Gt, mt);
              tt && (et = tt.c, kt = tt.lc)
            } else {
              if (!bt.p) throw new Error("hufDecode issues");
              let pt;
              for (pt = 0; pt < bt.lit; pt++) {
                const Ot = Ht(tt[bt.p[pt]]);
                for (; kt < Ot && Lt.value < Tt;) Rt = yt(et, kt, ht, Lt), et = Rt.c, kt = Rt.lc;
                if (kt >= Ot && Vt(tt[bt.p[pt]]) == (et >> kt - Ot & (1 << Ot) - 1)) {
                  kt -= Ot;
                  const tt = Nt(bt.p[pt], At, et, kt, ht, Lt, Ut, Gt, mt);
                  tt && (et = tt.c, kt = tt.lc);
                  break
                }
              }
              if (pt == bt.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const rt = 8 - Rt & 7;
        for (et >>= rt, kt -= rt; kt > 0;) {
          const tt = pt[et << Ot - kt & Kt];
          if (!tt.len) throw new Error("HufDecode issues");
          {
            kt -= tt.len;
            const pt = Nt(tt.lit, At, et, kt, ht, Lt, Ut, Gt, mt);
            pt && (et = pt.c, kt = pt.lc)
          }
        }
      }(kt, mt, tt, ht, et, Gt, At, Rt, {
        value: 0
      })
    }

    function zt(tt) {
      return 65535 & tt
    }

    function Et(tt) {
      const pt = zt(tt);
      return pt > 32767 ? pt - 65536 : pt
    }

    function St(tt, pt) {
      const ht = Et(tt),
        Lt = Et(pt),
        Rt = ht + (1 & Lt) + (Lt >> 1);
      return {
        a: Rt,
        b: Rt - Lt
      }
    }

    function Jt(tt, pt) {
      const ht = zt(tt),
        Lt = zt(pt),
        Rt = ht - (Lt >> 1) & vt;
      return {
        a: Lt + Rt - nt & vt,
        b: Rt
      }
    }

    function tp(tt, pt, ht, Lt, Rt, At, bt) {
      const Ut = bt < 16384,
        Gt = ht > Rt ? Rt : ht;
      let et, kt, mt = 1;
      for (; mt <= Gt;) mt <<= 1;
      for (mt >>= 1, et = mt, mt >>= 1; mt >= 1;) {
        kt = 0;
        const bt = kt + At * (Rt - et),
          Gt = At * mt,
          Tt = At * et,
          Ot = Lt * mt,
          rt = Lt * et;
        let ft, Kt, it, qt;
        for (; kt <= bt; kt += Tt) {
          let Rt = kt;
          const At = kt + Lt * (ht - et);
          for (; Rt <= At; Rt += rt) {
            const ht = Rt + Ot,
              Lt = Rt + Gt,
              At = Lt + Ot;
            if (Ut) {
              let bt = St(tt[Rt + pt], tt[Lt + pt]);
              ft = bt.a, it = bt.b, bt = St(tt[ht + pt], tt[At + pt]), Kt = bt.a, qt = bt.b, bt = St(ft, Kt), tt[Rt + pt] = bt.a, tt[ht + pt] = bt.b, bt = St(it, qt), tt[Lt + pt] = bt.a, tt[At + pt] = bt.b
            } else {
              let bt = Jt(tt[Rt + pt], tt[Lt + pt]);
              ft = bt.a, it = bt.b, bt = Jt(tt[ht + pt], tt[At + pt]), Kt = bt.a, qt = bt.b, bt = Jt(ft, Kt), tt[Rt + pt] = bt.a, tt[ht + pt] = bt.b, bt = Jt(it, qt), tt[Lt + pt] = bt.a, tt[At + pt] = bt.b
            }
          }
          if (ht & mt) {
            const ht = Rt + Gt;
            let Lt;
            Lt = Ut ? St(tt[Rt + pt], tt[ht + pt]) : Jt(tt[Rt + pt], tt[ht + pt]), ft = Lt.a, tt[ht + pt] = Lt.b, tt[Rt + pt] = ft
          }
        }
        if (Rt & mt) {
          let Rt = kt;
          const At = kt + Lt * (ht - et);
          for (; Rt <= At; Rt += rt) {
            const ht = Rt + Ot;
            let Lt;
            Lt = Ut ? St(tt[Rt + pt], tt[ht + pt]) : Jt(tt[Rt + pt], tt[ht + pt]), ft = Lt.a, tt[ht + pt] = Lt.b, tt[Rt + pt] = ft
          }
        }
        et = mt, mt >>= 1
      }
      return kt
    }

    function pp(tt) {
      return new DataView(tt.array.buffer, tt.offset.value, tt.size)
    }

    function hp(tt) {
      const pt = tt.viewer.buffer.slice(tt.offset.value, tt.offset.value + tt.size),
        ht = new Uint8Array(function(tt) {
          let pt = tt.byteLength;
          const ht = [];
          let Lt = 0;
          const Rt = new DataView(tt);
          for (; pt > 0;) {
            const tt = Rt.getInt8(Lt++);
            if (tt < 0) {
              const At = -tt;
              pt -= At + 1;
              for (let tt = 0; tt < At; tt++) ht.push(Rt.getUint8(Lt++))
            } else {
              const At = tt;
              pt -= 2;
              const bt = Rt.getUint8(Lt++);
              for (let tt = 0; tt < At + 1; tt++) ht.push(bt)
            }
          }
          return ht
        }(pt)),
        Lt = new Uint8Array(ht.length);
      return ut(ht), Pt(ht, Lt), new DataView(Lt.buffer)
    }

    function Lp(tt) {
      const pt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        ht = fflate.unzlibSync(pt),
        Lt = new Uint8Array(ht.length);
      return ut(ht), Pt(ht, Lt), new DataView(Lt.buffer)
    }

    function Rp(tt) {
      const pt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        ht = fflate.unzlibSync(pt),
        Lt = tt.lines * tt.channels * tt.width,
        Rt = 1 == tt.type ? new Uint16Array(Lt) : new Uint32Array(Lt);
      let At = 0,
        bt = 0;
      const Ut = new Array(4);
      for (let Gt = 0; Gt < tt.lines; Gt++)
        for (let pt = 0; pt < tt.channels; pt++) {
          let pt = 0;
          switch (tt.type) {
            case 1:
              Ut[0] = At, Ut[1] = Ut[0] + tt.width, At = Ut[1] + tt.width;
              for (let Lt = 0; Lt < tt.width; ++Lt) {
                pt += ht[Ut[0]++] << 8 | ht[Ut[1]++], Rt[bt] = pt, bt++
              }
              break;
            case 2:
              Ut[0] = At, Ut[1] = Ut[0] + tt.width, Ut[2] = Ut[1] + tt.width, At = Ut[2] + tt.width;
              for (let Lt = 0; Lt < tt.width; ++Lt) {
                pt += ht[Ut[0]++] << 24 | ht[Ut[1]++] << 16 | ht[Ut[2]++] << 8, Rt[bt] = pt, bt++
              }
          }
        }
      return new DataView(Rt.buffer)
    }

    function Ap(tt) {
      const pt = tt.viewer,
        ht = {
          value: tt.offset.value
        },
        Lt = new Uint16Array(tt.width * tt.scanlineBlockSize * (tt.channels * tt.type)),
        Rt = new Uint8Array(Tt);
      let At = 0;
      const bt = new Array(tt.channels);
      for (let et = 0; et < tt.channels; et++) bt[et] = {}, bt[et].start = At, bt[et].end = bt[et].start, bt[et].nx = tt.width, bt[et].ny = tt.lines, bt[et].size = tt.type, At += bt[et].nx * bt[et].ny * bt[et].size;
      const Ut = Ct(pt, ht),
        Gt = Ct(pt, ht);
      if (Gt >= Tt) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Ut <= Gt)
        for (let et = 0; et < Gt - Ut + 1; et++) Rt[et + Ut] = Mt(pt, ht);
      const kt = new Uint16Array(mt),
        Ot = function(tt, pt) {
          let ht = 0;
          for (let Rt = 0; Rt < mt; ++Rt)(0 == Rt || tt[Rt >> 3] & 1 << (7 & Rt)) && (pt[ht++] = Rt);
          const Lt = ht - 1;
          for (; ht < mt;) pt[ht++] = 0;
          return Lt
        }(Rt, kt),
        rt = Dt(pt, ht);
      ct(tt.array, pt, ht, rt, Lt, At);
      for (let et = 0; et < tt.channels; ++et) {
        const tt = bt[et];
        for (let pt = 0; pt < bt[et].size; ++pt) tp(Lt, tt.start + pt, tt.nx, tt.size, tt.ny, tt.nx * tt.size, Ot)
      }! function(tt, pt, ht) {
        for (let Lt = 0; Lt < ht; ++Lt) pt[Lt] = tt[pt[Lt]]
      }(kt, Lt, At);
      let ft = 0;
      const Kt = new Uint8Array(Lt.buffer.byteLength);
      for (let mt = 0; mt < tt.lines; mt++)
        for (let pt = 0; pt < tt.channels; pt++) {
          const tt = bt[pt],
            ht = tt.nx * tt.size,
            Rt = new Uint8Array(Lt.buffer, tt.end * et, ht * et);
          Kt.set(Rt, ft), ft += ht * et, tt.end += ht
        }
      return new DataView(Kt.buffer)
    }
    var bp, Up = ht(44928);
    ! function(tt) {
      tt[tt.Float = 0] = "Float", tt[tt.HalfFloat = 1] = "HalfFloat"
    }(bp || (bp = {}));
    class Gp {}
    async function ep(tt, pt, ht, Lt) {
      const Rt = {
        size: 0,
        viewer: pt,
        array: new Uint8Array(pt.buffer),
        offset: ht,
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
        case It.NO_COMPRESSION:
          Rt.lines = 1, Rt.uncompress = pp;
          break;
        case It.RLE_COMPRESSION:
          Rt.lines = 1, Rt.uncompress = hp;
          break;
        case It.ZIPS_COMPRESSION:
          Rt.lines = 1, Rt.uncompress = Lp, await Up.j.LoadScriptAsync(Gp.FFLATEUrl);
          break;
        case It.ZIP_COMPRESSION:
          Rt.lines = 16, Rt.uncompress = Lp, await Up.j.LoadScriptAsync(Gp.FFLATEUrl);
          break;
        case It.PIZ_COMPRESSION:
          Rt.lines = 32, Rt.uncompress = Ap;
          break;
        case It.PXR24_COMPRESSION:
          Rt.lines = 16, Rt.uncompress = Rp, await Up.j.LoadScriptAsync(Gp.FFLATEUrl);
          break;
        default:
          throw new Error(It[tt.compression] + " is unsupported")
      }
      Rt.scanlineBlockSize = Rt.lines;
      const At = {};
      for (const Ut of tt.channels) switch (Ut.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          At[Ut.name] = !0, Rt.type = Ut.pixelType
      }
      let bt = !1;
      if (At.R && At.G && At.B && At.A) Rt.outputChannels = 4, Rt.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (At.R && At.G && At.B) bt = !0, Rt.outputChannels = 4, Rt.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (At.R && At.G) Rt.outputChannels = 2, Rt.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (At.R) Rt.outputChannels = 1, Rt.decodeChannels = {
        R: 0
      };
      else {
        if (!At.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Rt.outputChannels = 1, Rt.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Rt.type) switch (Lt) {
        case bp.Float:
          Rt.getter = st, Rt.inputSize = et;
          break;
        case bp.HalfFloat:
          Rt.getter = Ct, Rt.inputSize = et
      } else {
        if (2 !== Rt.type) throw new Error("Unsupported pixelType " + Rt.type + " for " + tt.compression);
        switch (Lt) {
          case bp.Float:
            Rt.getter = Xt, Rt.inputSize = Ut;
            break;
          case bp.HalfFloat:
            Rt.getter = dt, Rt.inputSize = Ut
        }
      }
      Rt.blockCount = Rt.height / Rt.scanlineBlockSize;
      for (let Ut = 0; Ut < Rt.blockCount; Ut++) lt(pt, ht);
      const Gt = Rt.width * Rt.height * Rt.outputChannels;
      switch (Lt) {
        case bp.Float:
          Rt.byteArray = new Float32Array(Gt), Rt.textureType = 1, bt && Rt.byteArray.fill(1, 0, Gt);
          break;
        case bp.HalfFloat:
          Rt.byteArray = new Uint16Array(Gt), Rt.textureType = 2, bt && Rt.byteArray.fill(15360, 0, Gt);
          break;
        default:
          throw new Error("Unsupported type: " + Lt)
      }
      let kt = 0;
      for (const Ut of tt.channels) void 0 !== Rt.decodeChannels[Ut.name] && (Rt.channelLineOffsets[Ut.name] = kt * Rt.width), kt += 2 * Ut.pixelType;
      return Rt.bytesPerLine = Rt.width * kt, Rt.outLineWidth = Rt.width * Rt.outputChannels, "INCREASING_Y" === tt.lineOrder ? Rt.scanOrder = tt => tt : Rt.scanOrder = tt => Rt.height - 1 - tt, 4 == Rt.outputChannels ? (Rt.format = 5, Rt.linearSpace = !0) : (Rt.format = 6, Rt.linearSpace = !1), Rt
    }

    function kp(tt, pt, ht, Lt) {
      const Rt = {
        value: 0
      };
      for (let At = 0; At < tt.height / tt.scanlineBlockSize; At++) {
        const bt = Bt(ht, Lt) - pt.dataWindow.yMin;
        tt.size = Dt(ht, Lt), tt.lines = bt + tt.scanlineBlockSize > tt.height ? tt.height - bt : tt.scanlineBlockSize;
        const Ut = tt.size < tt.lines * tt.bytesPerLine && tt.uncompress ? tt.uncompress(tt) : pp(tt);
        Lt.value += tt.size;
        for (let ht = 0; ht < tt.scanlineBlockSize; ht++) {
          const Lt = At * tt.scanlineBlockSize,
            bt = ht + tt.scanOrder(Lt);
          if (bt >= tt.height) continue;
          const Gt = ht * tt.bytesPerLine,
            et = (tt.height - 1 - bt) * tt.outLineWidth;
          for (let ht = 0; ht < tt.channels; ht++) {
            const Lt = pt.channels[ht].name,
              At = tt.channelLineOffsets[Lt],
              bt = tt.decodeChannels[Lt];
            if (void 0 !== bt) {
              Rt.value = Gt + At;
              for (let pt = 0; pt < tt.width; pt++) {
                const ht = et + pt * tt.outputChannels + bt;
                tt.byteArray && (tt.byteArray[ht] = tt.getter(Ut, Rt))
              }
            }
          }
        }
      }
    }
    Gp.DefaultOutputType = bp.HalfFloat, Gp.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class mp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, pt, ht, Lt, Rt) {
        throw ".exr not supported in Cube."
      }
      loadData(tt, pt, ht) {
        const Rt = new DataView(tt.buffer),
          At = {
            value: 0
          },
          bt = Ft(Rt, At);
        ep(bt, Rt, At, Gp.DefaultOutputType).then((tt => {
          kp(tt, bt, Rt, At);
          const Lt = bt.dataWindow.xMax - bt.dataWindow.xMin + 1,
            Ut = bt.dataWindow.yMax - bt.dataWindow.yMin + 1;
          ht(Lt, Ut, pt.generateMipMaps, !1, (() => {
            const ht = pt.Vr();
            pt.format = bt.format, pt.type = tt.textureType, pt.invertY = !1, pt._gammaSpace = !bt.linearSpace, tt.byteArray && ht._uploadDataToTextureDirectly(pt, tt.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((tt => {
          Lt.c.Error("Failed to load EXR texture: ", tt)
        }))
      }
    }
    async function Tp(tt) {
      const pt = new DataView(tt),
        ht = {
          value: 0
        },
        Rt = Ft(pt, ht);
      try {
        const tt = await ep(Rt, pt, ht, bp.Float);
        return kp(tt, Rt, pt, ht), tt.byteArray ? {
          width: Rt.dataWindow.xMax - Rt.dataWindow.xMin + 1,
          height: Rt.dataWindow.yMax - Rt.dataWindow.yMin + 1,
          data: new Float32Array(tt.byteArray)
        } : (Lt.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (At) {
        Lt.c.Error("Failed to load EXR data: ", At)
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