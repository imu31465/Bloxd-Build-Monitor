export const id = 675;
export const ids = [675];
export const modules = {
  57480: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ReadExrDataAsync: () => FL,
      _ExrTextureLoader: () => AL
    });
    var Yb = Qb(42366),
      Vb = Qb(40659),
      Hb = Qb(44260);
    const Sb = 4,
      rb = 4,
      fb = 1,
      mb = 2,
      Ab = 8,
      Fb = 65536,
      wb = Fb >> 3,
      Xb = 14,
      Gb = 65537,
      Tb = 1 << Xb,
      kb = Tb - 1,
      ib = 59,
      ab = 63,
      lb = 2 + ab - ib;
    var Nb, sb;

    function xb(bb, Lb) {
      const Qb = new Uint8Array(bb);
      let Yb = 0;
      for (; 0 != Qb[Lb.value + Yb];) Yb += 1;
      const Vb = (new TextDecoder).decode(Qb.slice(Lb.value, Lb.value + Yb));
      return Lb.value = Lb.value + Yb + 1, Vb
    }

    function zb(bb, Lb) {
      const Qb = bb.getInt32(Lb.value, !0);
      return Lb.value += Sb, Qb
    }

    function Pb(bb, Lb) {
      const Qb = bb.getUint32(Lb.value, !0);
      return Lb.value += Sb, Qb
    }

    function gb(bb, Lb) {
      const Qb = bb.getUint8(Lb.value);
      return Lb.value += fb, Qb
    }

    function Jb(bb, Lb) {
      const Qb = bb.getUint16(Lb.value, !0);
      return Lb.value += mb, Qb
    }

    function eb(bb, Lb) {
      const Qb = bb[Lb.value];
      return Lb.value += fb, Qb
    }

    function Kb(bb, Lb) {
      let Qb;
      return Qb = "getBigInt64" in DataView.prototype ? Number(bb.getBigInt64(Lb.value, !0)) : bb.getUint32(Lb.value + 4, !0) + Number(bb.getUint32(Lb.value, !0) << 32), Lb.value += Ab, Qb
    }

    function pb(bb, Lb) {
      const Qb = bb.getFloat32(Lb.value, !0);
      return Lb.value += rb, Qb
    }

    function Mb(bb, Lb) {
      return (0, Hb.c)(Jb(bb, Lb))
    }

    function ob(bb, Lb) {
      return (0, Hb.j)((0, Vb.Clamp)(pb(bb, Lb), -Hb.g, Hb.g))
    }

    function jb(bb, Lb, Qb, Yb) {
      switch (Qb) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(bb, Lb, Qb) {
            const Yb = (new TextDecoder).decode(new Uint8Array(bb).slice(Lb.value, Lb.value + Qb));
            return Lb.value = Lb.value + Qb, Yb
          }(bb.buffer, Lb, Yb);
        case "chlist":
          return function(bb, Lb, Qb) {
            const Yb = Lb.value,
              Vb = [];
            for (; Lb.value < Yb + Qb - 1;) {
              const Qb = xb(bb.buffer, Lb),
                Yb = zb(bb, Lb),
                Hb = gb(bb, Lb);
              Lb.value += 3;
              const Sb = zb(bb, Lb),
                rb = zb(bb, Lb);
              Vb.push({
                name: Qb,
                pixelType: Yb,
                pLinear: Hb,
                xSampling: Sb,
                ySampling: rb
              })
            }
            return Lb.value += 1, Vb
          }(bb, Lb, Yb);
        case "chromaticities":
          return function(bb, Lb) {
            return {
              redX: pb(bb, Lb),
              redY: pb(bb, Lb),
              greenX: pb(bb, Lb),
              greenY: pb(bb, Lb),
              blueX: pb(bb, Lb),
              blueY: pb(bb, Lb),
              whiteX: pb(bb, Lb),
              whiteY: pb(bb, Lb)
            }
          }(bb, Lb);
        case "compression":
          return function(bb, Lb) {
            return gb(bb, Lb)
          }(bb, Lb);
        case "box2i":
          return function(bb, Lb) {
            return {
              xMin: zb(bb, Lb),
              yMin: zb(bb, Lb),
              xMax: zb(bb, Lb),
              yMax: zb(bb, Lb)
            }
          }(bb, Lb);
        case "lineOrder":
          return function(bb, Lb) {
            const Qb = gb(bb, Lb);
            return sb[Qb]
          }(bb, Lb);
        case "float":
          return pb(bb, Lb);
        case "v2f":
          return function(bb, Lb) {
            return [pb(bb, Lb), pb(bb, Lb)]
          }(bb, Lb);
        case "v3f":
          return function(bb, Lb) {
            return [pb(bb, Lb), pb(bb, Lb), pb(bb, Lb)]
          }(bb, Lb);
        case "int":
          return zb(bb, Lb);
        case "rational":
          return function(bb, Lb) {
            return [zb(bb, Lb), Pb(bb, Lb)]
          }(bb, Lb);
        case "timecode":
          return function(bb, Lb) {
            return [Pb(bb, Lb), Pb(bb, Lb)]
          }(bb, Lb);
        case "preview":
          return Lb.value += Yb, "skipped";
        default:
          return void(Lb.value += Yb)
      }
    }

    function Ib(bb) {
      for (let Lb = 1; Lb < bb.length; Lb++) {
        const Qb = bb[Lb - 1] + bb[Lb] - 128;
        bb[Lb] = Qb
      }
    }

    function Eb(bb, Lb) {
      let Qb = 0,
        Yb = Math.floor((bb.length + 1) / 2),
        Vb = 0;
      const Hb = bb.length - 1;
      for (; !(Vb > Hb) && (Lb[Vb++] = bb[Qb++], !(Vb > Hb));) Lb[Vb++] = bb[Yb++]
    }! function(bb) {
      bb[bb.NO_COMPRESSION = 0] = "NO_COMPRESSION", bb[bb.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", bb[bb.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", bb[bb.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", bb[bb.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", bb[bb.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Nb || (Nb = {})),
    function(bb) {
      bb[bb.INCREASING_Y = 0] = "INCREASING_Y", bb[bb.DECREASING_Y = 1] = "DECREASING_Y"
    }(sb || (sb = {}));
    const Ob = 20000630;

    function Bb(bb, Lb) {
      if (bb.getUint32(0, !0) != Ob) throw new Error("Incorrect OpenEXR format");
      const Qb = bb.getUint8(4),
        Vb = bb.getUint8(5),
        Hb = {
          singleTile: !!(2 & Vb),
          longName: !!(4 & Vb),
          deepFormat: !!(8 & Vb),
          multiPart: !!(16 & Vb)
        };
      Lb.value = 8;
      const Sb = {};
      let rb = !0;
      for (; rb;) {
        const Qb = xb(bb.buffer, Lb);
        if (Qb) {
          const Vb = xb(bb.buffer, Lb),
            Hb = jb(bb, Lb, Vb, Pb(bb, Lb));
          void 0 === Hb ? Yb.d.Warn(`Unknown header attribute type ${Vb}'.`) : Sb[Qb] = Hb
        } else rb = !1
      }
      if (0 != (-5 & Vb)) throw new Error("Unsupported file format");
      return {
        version: Qb,
        spec: Hb,
        ...Sb
      }
    }
    const hb = 32768,
      tb = 65535;

    function Cb(bb, Lb, Qb, Yb, Vb) {
      for (; Qb < bb;) Lb = Lb << 8 | eb(Yb, Vb), Qb += 8;
      return {
        l: Lb >> (Qb -= bb) & (1 << bb) - 1,
        c: Lb,
        lc: Qb
      }
    }

    function qb(bb, Lb, Qb, Yb) {
      return {
        c: bb = bb << 8 | eb(Qb, Yb),
        lc: Lb += 8
      }
    }

    function ub(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      if (bb == Lb) {
        if (Yb < 8) {
          const bb = qb(Qb, Yb, Vb, Hb);
          Qb = bb.c, Yb = bb.lc
        }
        let bb = Qb >> (Yb -= 8);
        if (bb = new Uint8Array([bb])[0], rb.value + bb > fb) return null;
        const Lb = Sb[rb.value - 1];
        for (; bb-- > 0;) Sb[rb.value++] = Lb
      } else {
        if (!(rb.value < fb)) return null;
        Sb[rb.value++] = bb
      }
      return {
        c: Qb,
        lc: Yb
      }
    }
    const cb = new Array(59);

    function yb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Lb;
      let rb = 0,
        fb = 0;
      for (; Yb <= Vb; Yb++) {
        if (Sb.value - Lb.value > Qb) return;
        let mb = Cb(6, rb, fb, bb, Sb);
        const Ab = mb.l;
        if (rb = mb.c, fb = mb.lc, Hb[Yb] = Ab, Ab == ab) {
          if (Sb.value - Lb.value > Qb) throw new Error("Error in HufUnpackEncTable");
          mb = Cb(8, rb, fb, bb, Sb);
          let Ab = mb.l + lb;
          if (rb = mb.c, fb = mb.lc, Yb + Ab > Vb + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Ab--;) Hb[Yb++] = 0;
          Yb--
        } else if (Ab >= ib) {
          let bb = Ab - ib + 2;
          if (Yb + bb > Vb + 1) throw new Error("Error in HufUnpackEncTable");
          for (; bb--;) Hb[Yb++] = 0;
          Yb--
        }
      }! function(bb) {
        for (let Qb = 0; Qb <= 58; ++Qb) cb[Qb] = 0;
        for (let Qb = 0; Qb < Gb; ++Qb) cb[bb[Qb]] += 1;
        let Lb = 0;
        for (let Qb = 58; Qb > 0; --Qb) {
          const bb = Lb + cb[Qb] >> 1;
          cb[Qb] = Lb, Lb = bb
        }
        for (let Qb = 0; Qb < Gb; ++Qb) {
          const Lb = bb[Qb];
          Lb > 0 && (bb[Qb] = Lb | cb[Lb]++ << 6)
        }
      }(Hb)
    }

    function Wb(bb) {
      return 63 & bb
    }

    function Db(bb) {
      return bb >> 6
    }

    function Ub(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Qb.value,
        rb = Pb(Lb, Qb),
        fb = Pb(Lb, Qb);
      Qb.value += 4;
      const mb = Pb(Lb, Qb);
      if (Qb.value += 4, rb < 0 || rb >= Gb || fb < 0 || fb >= Gb) throw new Error("Wrong HUF_ENCSIZE");
      const Ab = new Array(Gb),
        Fb = new Array(Tb);
      ! function(bb) {
        for (let Lb = 0; Lb < Tb; Lb++) bb[Lb] = {}, bb[Lb].len = 0, bb[Lb].lit = 0, bb[Lb].p = null
      }(Fb);
      if (yb(bb, Qb, Yb - (Qb.value - Sb), rb, fb, Ab), mb > 8 * (Yb - (Qb.value - Sb))) throw new Error("Wrong hufUncompress");
      ! function(bb, Lb, Qb, Yb) {
        for (; Lb <= Qb; Lb++) {
          const Qb = Db(bb[Lb]),
            Vb = Wb(bb[Lb]);
          if (Qb >> Vb) throw new Error("Invalid table entry");
          if (Vb > Xb) {
            const bb = Yb[Qb >> Vb - Xb];
            if (bb.len) throw new Error("Invalid table entry");
            if (bb.lit++, bb.p) {
              const Lb = bb.p;
              bb.p = new Array(bb.lit);
              for (let Qb = 0; Qb < bb.lit - 1; ++Qb) bb.p[Qb] = Lb[Qb]
            } else bb.p = new Array(1);
            bb.p[bb.lit - 1] = Lb
          } else if (Vb) {
            let bb = 0;
            for (let Hb = 1 << Xb - Vb; Hb > 0; Hb--) {
              const Hb = Yb[(Qb << Xb - Vb) + bb];
              if (Hb.len || Hb.p) throw new Error("Invalid table entry");
              Hb.len = Vb, Hb.lit = Lb, bb++
            }
          }
        }
      }(Ab, rb, fb, Fb),
      function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        let mb = 0,
          Ab = 0;
        const Fb = Sb,
          wb = Math.trunc(Yb.value + (Vb + 7) / 8);
        for (; Yb.value < wb;) {
          let Vb = qb(mb, Ab, Qb, Yb);
          for (mb = Vb.c, Ab = Vb.lc; Ab >= Xb;) {
            const Sb = Lb[mb >> Ab - Xb & kb];
            if (Sb.len) {
              Ab -= Sb.len;
              const bb = ub(Sb.lit, Hb, mb, Ab, Qb, Yb, rb, fb, Fb);
              bb && (mb = bb.c, Ab = bb.lc)
            } else {
              if (!Sb.p) throw new Error("hufDecode issues");
              let Lb;
              for (Lb = 0; Lb < Sb.lit; Lb++) {
                const Xb = Wb(bb[Sb.p[Lb]]);
                for (; Ab < Xb && Yb.value < wb;) Vb = qb(mb, Ab, Qb, Yb), mb = Vb.c, Ab = Vb.lc;
                if (Ab >= Xb && Db(bb[Sb.p[Lb]]) == (mb >> Ab - Xb & (1 << Xb) - 1)) {
                  Ab -= Xb;
                  const bb = ub(Sb.p[Lb], Hb, mb, Ab, Qb, Yb, rb, fb, Fb);
                  bb && (mb = bb.c, Ab = bb.lc);
                  break
                }
              }
              if (Lb == Sb.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Gb = 8 - Vb & 7;
        for (mb >>= Gb, Ab -= Gb; Ab > 0;) {
          const bb = Lb[mb << Xb - Ab & kb];
          if (!bb.len) throw new Error("HufDecode issues");
          {
            Ab -= bb.len;
            const Lb = ub(bb.lit, Hb, mb, Ab, Qb, Yb, rb, fb, Fb);
            Lb && (mb = Lb.c, Ab = Lb.lc)
          }
        }
      }(Ab, Fb, bb, Qb, mb, fb, Hb, Vb, {
        value: 0
      })
    }

    function Zb(bb) {
      return 65535 & bb
    }

    function nb(bb) {
      const Lb = Zb(bb);
      return Lb > 32767 ? Lb - 65536 : Lb
    }

    function vb(bb, Lb) {
      const Qb = nb(bb),
        Yb = nb(Lb),
        Vb = Qb + (1 & Yb) + (Yb >> 1);
      return {
        a: Vb,
        b: Vb - Yb
      }
    }

    function Rb(bb, Lb) {
      const Qb = Zb(bb),
        Yb = Zb(Lb),
        Vb = Qb - (Yb >> 1) & tb;
      return {
        a: Yb + Vb - hb & tb,
        b: Vb
      }
    }

    function db(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const rb = Sb < 16384,
        fb = Qb > Vb ? Vb : Qb;
      let mb, Ab, Fb = 1;
      for (; Fb <= fb;) Fb <<= 1;
      for (Fb >>= 1, mb = Fb, Fb >>= 1; Fb >= 1;) {
        Ab = 0;
        const Sb = Ab + Hb * (Vb - mb),
          fb = Hb * Fb,
          wb = Hb * mb,
          Xb = Yb * Fb,
          Gb = Yb * mb;
        let Tb, kb, ib, ab;
        for (; Ab <= Sb; Ab += wb) {
          let Vb = Ab;
          const Hb = Ab + Yb * (Qb - mb);
          for (; Vb <= Hb; Vb += Gb) {
            const Qb = Vb + Xb,
              Yb = Vb + fb,
              Hb = Yb + Xb;
            if (rb) {
              let Sb = vb(bb[Vb + Lb], bb[Yb + Lb]);
              Tb = Sb.a, ib = Sb.b, Sb = vb(bb[Qb + Lb], bb[Hb + Lb]), kb = Sb.a, ab = Sb.b, Sb = vb(Tb, kb), bb[Vb + Lb] = Sb.a, bb[Qb + Lb] = Sb.b, Sb = vb(ib, ab), bb[Yb + Lb] = Sb.a, bb[Hb + Lb] = Sb.b
            } else {
              let Sb = Rb(bb[Vb + Lb], bb[Yb + Lb]);
              Tb = Sb.a, ib = Sb.b, Sb = Rb(bb[Qb + Lb], bb[Hb + Lb]), kb = Sb.a, ab = Sb.b, Sb = Rb(Tb, kb), bb[Vb + Lb] = Sb.a, bb[Qb + Lb] = Sb.b, Sb = Rb(ib, ab), bb[Yb + Lb] = Sb.a, bb[Hb + Lb] = Sb.b
            }
          }
          if (Qb & Fb) {
            const Qb = Vb + fb;
            let Yb;
            Yb = rb ? vb(bb[Vb + Lb], bb[Qb + Lb]) : Rb(bb[Vb + Lb], bb[Qb + Lb]), Tb = Yb.a, bb[Qb + Lb] = Yb.b, bb[Vb + Lb] = Tb
          }
        }
        if (Vb & Fb) {
          let Vb = Ab;
          const Hb = Ab + Yb * (Qb - mb);
          for (; Vb <= Hb; Vb += Gb) {
            const Qb = Vb + Xb;
            let Yb;
            Yb = rb ? vb(bb[Vb + Lb], bb[Qb + Lb]) : Rb(bb[Vb + Lb], bb[Qb + Lb]), Tb = Yb.a, bb[Qb + Lb] = Yb.b, bb[Vb + Lb] = Tb
          }
        }
        mb = Fb, Fb >>= 1
      }
      return Ab
    }

    function bL(bb) {
      return new DataView(bb.array.buffer, bb.offset.value, bb.size)
    }

    function LL(bb) {
      const Lb = bb.viewer.buffer.slice(bb.offset.value, bb.offset.value + bb.size),
        Qb = new Uint8Array(function(bb) {
          let Lb = bb.byteLength;
          const Qb = [];
          let Yb = 0;
          const Vb = new DataView(bb);
          for (; Lb > 0;) {
            const bb = Vb.getInt8(Yb++);
            if (bb < 0) {
              const Hb = -bb;
              Lb -= Hb + 1;
              for (let bb = 0; bb < Hb; bb++) Qb.push(Vb.getUint8(Yb++))
            } else {
              const Hb = bb;
              Lb -= 2;
              const Sb = Vb.getUint8(Yb++);
              for (let bb = 0; bb < Hb + 1; bb++) Qb.push(Sb)
            }
          }
          return Qb
        }(Lb)),
        Yb = new Uint8Array(Qb.length);
      return Ib(Qb), Eb(Qb, Yb), new DataView(Yb.buffer)
    }

    function QL(bb) {
      const Lb = bb.array.slice(bb.offset.value, bb.offset.value + bb.size),
        Qb = fflate.unzlibSync(Lb),
        Yb = new Uint8Array(Qb.length);
      return Ib(Qb), Eb(Qb, Yb), new DataView(Yb.buffer)
    }

    function YL(bb) {
      const Lb = bb.array.slice(bb.offset.value, bb.offset.value + bb.size),
        Qb = fflate.unzlibSync(Lb),
        Yb = bb.lines * bb.channels * bb.width,
        Vb = 1 == bb.type ? new Uint16Array(Yb) : new Uint32Array(Yb);
      let Hb = 0,
        Sb = 0;
      const rb = new Array(4);
      for (let fb = 0; fb < bb.lines; fb++)
        for (let Lb = 0; Lb < bb.channels; Lb++) {
          let Lb = 0;
          switch (bb.type) {
            case 1:
              rb[0] = Hb, rb[1] = rb[0] + bb.width, Hb = rb[1] + bb.width;
              for (let Yb = 0; Yb < bb.width; ++Yb) {
                Lb += Qb[rb[0]++] << 8 | Qb[rb[1]++], Vb[Sb] = Lb, Sb++
              }
              break;
            case 2:
              rb[0] = Hb, rb[1] = rb[0] + bb.width, rb[2] = rb[1] + bb.width, Hb = rb[2] + bb.width;
              for (let Yb = 0; Yb < bb.width; ++Yb) {
                Lb += Qb[rb[0]++] << 24 | Qb[rb[1]++] << 16 | Qb[rb[2]++] << 8, Vb[Sb] = Lb, Sb++
              }
          }
        }
      return new DataView(Vb.buffer)
    }

    function VL(bb) {
      const Lb = bb.viewer,
        Qb = {
          value: bb.offset.value
        },
        Yb = new Uint16Array(bb.width * bb.scanlineBlockSize * (bb.channels * bb.type)),
        Vb = new Uint8Array(wb);
      let Hb = 0;
      const Sb = new Array(bb.channels);
      for (let mb = 0; mb < bb.channels; mb++) Sb[mb] = {}, Sb[mb].start = Hb, Sb[mb].end = Sb[mb].start, Sb[mb].nx = bb.width, Sb[mb].ny = bb.lines, Sb[mb].size = bb.type, Hb += Sb[mb].nx * Sb[mb].ny * Sb[mb].size;
      const rb = Jb(Lb, Qb),
        fb = Jb(Lb, Qb);
      if (fb >= wb) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (rb <= fb)
        for (let mb = 0; mb < fb - rb + 1; mb++) Vb[mb + rb] = gb(Lb, Qb);
      const Ab = new Uint16Array(Fb),
        Xb = function(bb, Lb) {
          let Qb = 0;
          for (let Vb = 0; Vb < Fb; ++Vb)(0 == Vb || bb[Vb >> 3] & 1 << (7 & Vb)) && (Lb[Qb++] = Vb);
          const Yb = Qb - 1;
          for (; Qb < Fb;) Lb[Qb++] = 0;
          return Yb
        }(Vb, Ab),
        Gb = Pb(Lb, Qb);
      Ub(bb.array, Lb, Qb, Gb, Yb, Hb);
      for (let mb = 0; mb < bb.channels; ++mb) {
        const bb = Sb[mb];
        for (let Lb = 0; Lb < Sb[mb].size; ++Lb) db(Yb, bb.start + Lb, bb.nx, bb.size, bb.ny, bb.nx * bb.size, Xb)
      }! function(bb, Lb, Qb) {
        for (let Yb = 0; Yb < Qb; ++Yb) Lb[Yb] = bb[Lb[Yb]]
      }(Ab, Yb, Hb);
      let Tb = 0;
      const kb = new Uint8Array(Yb.buffer.byteLength);
      for (let Fb = 0; Fb < bb.lines; Fb++)
        for (let Lb = 0; Lb < bb.channels; Lb++) {
          const bb = Sb[Lb],
            Qb = bb.nx * bb.size,
            Vb = new Uint8Array(Yb.buffer, bb.end * mb, Qb * mb);
          kb.set(Vb, Tb), Tb += Qb * mb, bb.end += Qb
        }
      return new DataView(kb.buffer)
    }
    var HL, SL = Qb(44290);
    ! function(bb) {
      bb[bb.Float = 0] = "Float", bb[bb.HalfFloat = 1] = "HalfFloat"
    }(HL || (HL = {}));
    class rL {}
    async function fL(bb, Lb, Qb, Yb) {
      const Vb = {
        size: 0,
        viewer: Lb,
        array: new Uint8Array(Lb.buffer),
        offset: Qb,
        width: bb.dataWindow.xMax - bb.dataWindow.xMin + 1,
        height: bb.dataWindow.yMax - bb.dataWindow.yMin + 1,
        channels: bb.channels.length,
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
      switch (bb.compression) {
        case Nb.NO_COMPRESSION:
          Vb.lines = 1, Vb.uncompress = bL;
          break;
        case Nb.RLE_COMPRESSION:
          Vb.lines = 1, Vb.uncompress = LL;
          break;
        case Nb.ZIPS_COMPRESSION:
          Vb.lines = 1, Vb.uncompress = QL, await SL.g.LoadScriptAsync(rL.FFLATEUrl);
          break;
        case Nb.ZIP_COMPRESSION:
          Vb.lines = 16, Vb.uncompress = QL, await SL.g.LoadScriptAsync(rL.FFLATEUrl);
          break;
        case Nb.PIZ_COMPRESSION:
          Vb.lines = 32, Vb.uncompress = VL;
          break;
        case Nb.PXR24_COMPRESSION:
          Vb.lines = 16, Vb.uncompress = YL, await SL.g.LoadScriptAsync(rL.FFLATEUrl);
          break;
        default:
          throw new Error(Nb[bb.compression] + " is unsupported")
      }
      Vb.scanlineBlockSize = Vb.lines;
      const Hb = {};
      for (const rb of bb.channels) switch (rb.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Hb[rb.name] = !0, Vb.type = rb.pixelType
      }
      let Sb = !1;
      if (Hb.R && Hb.G && Hb.B && Hb.A) Vb.outputChannels = 4, Vb.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Hb.R && Hb.G && Hb.B) Sb = !0, Vb.outputChannels = 4, Vb.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Hb.R && Hb.G) Vb.outputChannels = 2, Vb.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Hb.R) Vb.outputChannels = 1, Vb.decodeChannels = {
        R: 0
      };
      else {
        if (!Hb.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Vb.outputChannels = 1, Vb.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Vb.type) switch (Yb) {
        case HL.Float:
          Vb.getter = Mb, Vb.inputSize = mb;
          break;
        case HL.HalfFloat:
          Vb.getter = Jb, Vb.inputSize = mb
      } else {
        if (2 !== Vb.type) throw new Error("Unsupported pixelType " + Vb.type + " for " + bb.compression);
        switch (Yb) {
          case HL.Float:
            Vb.getter = pb, Vb.inputSize = rb;
            break;
          case HL.HalfFloat:
            Vb.getter = ob, Vb.inputSize = rb
        }
      }
      Vb.blockCount = Vb.height / Vb.scanlineBlockSize;
      for (let rb = 0; rb < Vb.blockCount; rb++) Kb(Lb, Qb);
      const fb = Vb.width * Vb.height * Vb.outputChannels;
      switch (Yb) {
        case HL.Float:
          Vb.byteArray = new Float32Array(fb), Vb.textureType = 1, Sb && Vb.byteArray.fill(1, 0, fb);
          break;
        case HL.HalfFloat:
          Vb.byteArray = new Uint16Array(fb), Vb.textureType = 2, Sb && Vb.byteArray.fill(15360, 0, fb);
          break;
        default:
          throw new Error("Unsupported type: " + Yb)
      }
      let Ab = 0;
      for (const rb of bb.channels) void 0 !== Vb.decodeChannels[rb.name] && (Vb.channelLineOffsets[rb.name] = Ab * Vb.width), Ab += 2 * rb.pixelType;
      return Vb.bytesPerLine = Vb.width * Ab, Vb.outLineWidth = Vb.width * Vb.outputChannels, "INCREASING_Y" === bb.lineOrder ? Vb.scanOrder = bb => bb : Vb.scanOrder = bb => Vb.height - 1 - bb, 4 == Vb.outputChannels ? (Vb.format = 5, Vb.linearSpace = !0) : (Vb.format = 6, Vb.linearSpace = !1), Vb
    }

    function mL(bb, Lb, Qb, Yb) {
      const Vb = {
        value: 0
      };
      for (let Hb = 0; Hb < bb.height / bb.scanlineBlockSize; Hb++) {
        const Sb = zb(Qb, Yb) - Lb.dataWindow.yMin;
        bb.size = Pb(Qb, Yb), bb.lines = Sb + bb.scanlineBlockSize > bb.height ? bb.height - Sb : bb.scanlineBlockSize;
        const rb = bb.size < bb.lines * bb.bytesPerLine && bb.uncompress ? bb.uncompress(bb) : bL(bb);
        Yb.value += bb.size;
        for (let Qb = 0; Qb < bb.scanlineBlockSize; Qb++) {
          const Yb = Hb * bb.scanlineBlockSize,
            Sb = Qb + bb.scanOrder(Yb);
          if (Sb >= bb.height) continue;
          const fb = Qb * bb.bytesPerLine,
            mb = (bb.height - 1 - Sb) * bb.outLineWidth;
          for (let Qb = 0; Qb < bb.channels; Qb++) {
            const Yb = Lb.channels[Qb].name,
              Hb = bb.channelLineOffsets[Yb],
              Sb = bb.decodeChannels[Yb];
            if (void 0 !== Sb) {
              Vb.value = fb + Hb;
              for (let Lb = 0; Lb < bb.width; Lb++) {
                const Qb = mb + Lb * bb.outputChannels + Sb;
                bb.byteArray && (bb.byteArray[Qb] = bb.getter(rb, Vb))
              }
            }
          }
        }
      }
    }
    rL.DefaultOutputType = HL.HalfFloat, rL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class AL {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(bb, Lb, Qb, Yb, Vb) {
        throw ".exr not supported in Cube."
      }
      loadData(bb, Lb, Qb) {
        const Vb = new DataView(bb.buffer),
          Hb = {
            value: 0
          },
          Sb = Bb(Vb, Hb);
        fL(Sb, Vb, Hb, rL.DefaultOutputType).then((bb => {
          mL(bb, Sb, Vb, Hb);
          const Yb = Sb.dataWindow.xMax - Sb.dataWindow.xMin + 1,
            rb = Sb.dataWindow.yMax - Sb.dataWindow.yMin + 1;
          Qb(Yb, rb, Lb.generateMipMaps, !1, (() => {
            const Qb = Lb.MG();
            Lb.format = Sb.format, Lb.type = bb.textureType, Lb.invertY = !1, Lb._gammaSpace = !Sb.linearSpace, bb.byteArray && Qb._uploadDataToTextureDirectly(Lb, bb.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((bb => {
          Yb.d.Error("Failed to load EXR texture: ", bb)
        }))
      }
    }
    async function FL(bb) {
      const Lb = new DataView(bb),
        Qb = {
          value: 0
        },
        Vb = Bb(Lb, Qb);
      try {
        const bb = await fL(Vb, Lb, Qb, HL.Float);
        return mL(bb, Vb, Lb, Qb), bb.byteArray ? {
          width: Vb.dataWindow.xMax - Vb.dataWindow.xMin + 1,
          height: Vb.dataWindow.yMax - Vb.dataWindow.yMin + 1,
          data: new Float32Array(bb.byteArray)
        } : (Yb.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Hb) {
        Yb.d.Error("Failed to load EXR data: ", Hb)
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
for (const bb in modules) Object.freeze(modules[bb]);