export const id = 368;
export const ids = [368];
export const modules = {
  55203: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      ReadExrDataAsync: () => jo,
      _ExrTextureLoader: () => bo
    });
    var Zp = gp(42162),
      Tp = gp(42337),
      zp = gp(42419);
    const Op = 4,
      Dp = 4,
      ap = 1,
      Bp = 2,
      Ip = 8,
      lp = 65536,
      bp = lp >> 3,
      jp = 14,
      qp = 65537,
      Cp = 1 << jp,
      ip = Cp - 1,
      Up = 59,
      rp = 63,
      dp = 2 + rp - Up;
    var Vp, vp;

    function Sp(pp, op) {
      const gp = new Uint8Array(pp);
      let Zp = 0;
      for (; 0 != gp[op.value + Zp];) Zp += 1;
      const Tp = (new TextDecoder).decode(gp.slice(op.value, op.value + Zp));
      return op.value = op.value + Zp + 1, Tp
    }

    function Rp(pp, op) {
      const gp = pp.getInt32(op.value, !0);
      return op.value += Op, gp
    }

    function Fp(pp, op) {
      const gp = pp.getUint32(op.value, !0);
      return op.value += Op, gp
    }

    function Ap(pp, op) {
      const gp = pp.getUint8(op.value);
      return op.value += ap, gp
    }

    function yp(pp, op) {
      const gp = pp.getUint16(op.value, !0);
      return op.value += Bp, gp
    }

    function sp(pp, op) {
      const gp = pp[op.value];
      return op.value += ap, gp
    }

    function Jp(pp, op) {
      let gp;
      return gp = "getBigInt64" in DataView.prototype ? Number(pp.getBigInt64(op.value, !0)) : pp.getUint32(op.value + 4, !0) + Number(pp.getUint32(op.value, !0) << 32), op.value += Ip, gp
    }

    function Lp(pp, op) {
      const gp = pp.getFloat32(op.value, !0);
      return op.value += Dp, gp
    }

    function kp(pp, op) {
      return (0, zp.e)(yp(pp, op))
    }

    function Mp(pp, op) {
      return (0, zp.m)((0, Tp.d)(Lp(pp, op), -zp.i, zp.i))
    }

    function np(pp, op, gp, Zp) {
      switch (gp) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(pp, op, gp) {
            const Zp = (new TextDecoder).decode(new Uint8Array(pp).slice(op.value, op.value + gp));
            return op.value = op.value + gp, Zp
          }(pp.buffer, op, Zp);
        case "chlist":
          return function(pp, op, gp) {
            const Zp = op.value,
              Tp = [];
            for (; op.value < Zp + gp - 1;) {
              const gp = Sp(pp.buffer, op),
                Zp = Rp(pp, op),
                zp = Ap(pp, op);
              op.value += 3;
              const Op = Rp(pp, op),
                Dp = Rp(pp, op);
              Tp.push({
                name: gp,
                pixelType: Zp,
                pLinear: zp,
                xSampling: Op,
                ySampling: Dp
              })
            }
            return op.value += 1, Tp
          }(pp, op, Zp);
        case "chromaticities":
          return function(pp, op) {
            return {
              redX: Lp(pp, op),
              redY: Lp(pp, op),
              greenX: Lp(pp, op),
              greenY: Lp(pp, op),
              blueX: Lp(pp, op),
              blueY: Lp(pp, op),
              whiteX: Lp(pp, op),
              whiteY: Lp(pp, op)
            }
          }(pp, op);
        case "compression":
          return function(pp, op) {
            return Ap(pp, op)
          }(pp, op);
        case "box2i":
          return function(pp, op) {
            return {
              xMin: Rp(pp, op),
              yMin: Rp(pp, op),
              xMax: Rp(pp, op),
              yMax: Rp(pp, op)
            }
          }(pp, op);
        case "lineOrder":
          return function(pp, op) {
            const gp = Ap(pp, op);
            return vp[gp]
          }(pp, op);
        case "float":
          return Lp(pp, op);
        case "v2f":
          return function(pp, op) {
            return [Lp(pp, op), Lp(pp, op)]
          }(pp, op);
        case "v3f":
          return function(pp, op) {
            return [Lp(pp, op), Lp(pp, op), Lp(pp, op)]
          }(pp, op);
        case "int":
          return Rp(pp, op);
        case "rational":
          return function(pp, op) {
            return [Rp(pp, op), Fp(pp, op)]
          }(pp, op);
        case "timecode":
          return function(pp, op) {
            return [Fp(pp, op), Fp(pp, op)]
          }(pp, op);
        case "preview":
          return op.value += Zp, "skipped";
        default:
          return void(op.value += Zp)
      }
    }

    function Xp(pp) {
      for (let op = 1; op < pp.length; op++) {
        const gp = pp[op - 1] + pp[op] - 128;
        pp[op] = gp
      }
    }

    function mp(pp, op) {
      let gp = 0,
        Zp = Math.floor((pp.length + 1) / 2),
        Tp = 0;
      const zp = pp.length - 1;
      for (; !(Tp > zp) && (op[Tp++] = pp[gp++], !(Tp > zp));) op[Tp++] = pp[Zp++]
    }! function(pp) {
      pp[pp.NO_COMPRESSION = 0] = "NO_COMPRESSION", pp[pp.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", pp[pp.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", pp[pp.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", pp[pp.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", pp[pp.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Vp || (Vp = {})),
    function(pp) {
      pp[pp.INCREASING_Y = 0] = "INCREASING_Y", pp[pp.DECREASING_Y = 1] = "DECREASING_Y"
    }(vp || (vp = {}));
    const Wp = 20000630;

    function cp(pp, op) {
      if (pp.getUint32(0, !0) != Wp) throw new Error("Incorrect OpenEXR format");
      const gp = pp.getUint8(4),
        Tp = pp.getUint8(5),
        zp = {
          singleTile: !!(2 & Tp),
          longName: !!(4 & Tp),
          deepFormat: !!(8 & Tp),
          multiPart: !!(16 & Tp)
        };
      op.value = 8;
      const Op = {};
      let Dp = !0;
      for (; Dp;) {
        const gp = Sp(pp.buffer, op);
        if (gp) {
          const Tp = Sp(pp.buffer, op),
            zp = np(pp, op, Tp, Fp(pp, op));
          void 0 === zp ? Zp.c.Warn(`Unknown header attribute type ${Tp}'.`) : Op[gp] = zp
        } else Dp = !1
      }
      if (0 != (-5 & Tp)) throw new Error("Unsupported file format");
      return {
        version: gp,
        spec: zp,
        ...Op
      }
    }
    const Gp = 32768,
      wp = 65535;

    function Pp(pp, op, gp, Zp, Tp) {
      for (; gp < pp;) op = op << 8 | sp(Zp, Tp), gp += 8;
      return {
        l: op >> (gp -= pp) & (1 << pp) - 1,
        c: op,
        lc: gp
      }
    }

    function Hp(pp, op, gp, Zp) {
      return {
        c: pp = pp << 8 | sp(gp, Zp),
        lc: op += 8
      }
    }

    function Yp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
      if (pp == op) {
        if (Zp < 8) {
          const pp = Hp(gp, Zp, Tp, zp);
          gp = pp.c, Zp = pp.lc
        }
        let pp = gp >> (Zp -= 8);
        if (pp = new Uint8Array([pp])[0], Dp.value + pp > ap) return null;
        const op = Op[Dp.value - 1];
        for (; pp-- > 0;) Op[Dp.value++] = op
      } else {
        if (!(Dp.value < ap)) return null;
        Op[Dp.value++] = pp
      }
      return {
        c: gp,
        lc: Zp
      }
    }
    const xp = new Array(59);

    function Qp(pp, op, gp, Zp, Tp, zp) {
      const Op = op;
      let Dp = 0,
        ap = 0;
      for (; Zp <= Tp; Zp++) {
        if (Op.value - op.value > gp) return;
        let Bp = Pp(6, Dp, ap, pp, Op);
        const Ip = Bp.l;
        if (Dp = Bp.c, ap = Bp.lc, zp[Zp] = Ip, Ip == rp) {
          if (Op.value - op.value > gp) throw new Error("Error in HufUnpackEncTable");
          Bp = Pp(8, Dp, ap, pp, Op);
          let Ip = Bp.l + dp;
          if (Dp = Bp.c, ap = Bp.lc, Zp + Ip > Tp + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Ip--;) zp[Zp++] = 0;
          Zp--
        } else if (Ip >= Up) {
          let pp = Ip - Up + 2;
          if (Zp + pp > Tp + 1) throw new Error("Error in HufUnpackEncTable");
          for (; pp--;) zp[Zp++] = 0;
          Zp--
        }
      }! function(pp) {
        for (let gp = 0; gp <= 58; ++gp) xp[gp] = 0;
        for (let gp = 0; gp < qp; ++gp) xp[pp[gp]] += 1;
        let op = 0;
        for (let gp = 58; gp > 0; --gp) {
          const pp = op + xp[gp] >> 1;
          xp[gp] = op, op = pp
        }
        for (let gp = 0; gp < qp; ++gp) {
          const op = pp[gp];
          op > 0 && (pp[gp] = op | xp[op]++ << 6)
        }
      }(zp)
    }

    function Ep(pp) {
      return 63 & pp
    }

    function hp(pp) {
      return pp >> 6
    }

    function tp(pp, op, gp, Zp, Tp, zp) {
      const Op = gp.value,
        Dp = Fp(op, gp),
        ap = Fp(op, gp);
      gp.value += 4;
      const Bp = Fp(op, gp);
      if (gp.value += 4, Dp < 0 || Dp >= qp || ap < 0 || ap >= qp) throw new Error("Wrong HUF_ENCSIZE");
      const Ip = new Array(qp),
        lp = new Array(Cp);
      ! function(pp) {
        for (let op = 0; op < Cp; op++) pp[op] = {}, pp[op].len = 0, pp[op].lit = 0, pp[op].p = null
      }(lp);
      if (Qp(pp, gp, Zp - (gp.value - Op), Dp, ap, Ip), Bp > 8 * (Zp - (gp.value - Op))) throw new Error("Wrong hufUncompress");
      ! function(pp, op, gp, Zp) {
        for (; op <= gp; op++) {
          const gp = hp(pp[op]),
            Tp = Ep(pp[op]);
          if (gp >> Tp) throw new Error("Invalid table entry");
          if (Tp > jp) {
            const pp = Zp[gp >> Tp - jp];
            if (pp.len) throw new Error("Invalid table entry");
            if (pp.lit++, pp.p) {
              const op = pp.p;
              pp.p = new Array(pp.lit);
              for (let gp = 0; gp < pp.lit - 1; ++gp) pp.p[gp] = op[gp]
            } else pp.p = new Array(1);
            pp.p[pp.lit - 1] = op
          } else if (Tp) {
            let pp = 0;
            for (let zp = 1 << jp - Tp; zp > 0; zp--) {
              const zp = Zp[(gp << jp - Tp) + pp];
              if (zp.len || zp.p) throw new Error("Invalid table entry");
              zp.len = Tp, zp.lit = op, pp++
            }
          }
        }
      }(Ip, Dp, ap, lp),
      function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        let Bp = 0,
          Ip = 0;
        const lp = Op,
          bp = Math.trunc(Zp.value + (Tp + 7) / 8);
        for (; Zp.value < bp;) {
          let Tp = Hp(Bp, Ip, gp, Zp);
          for (Bp = Tp.c, Ip = Tp.lc; Ip >= jp;) {
            const Op = op[Bp >> Ip - jp & ip];
            if (Op.len) {
              Ip -= Op.len;
              const pp = Yp(Op.lit, zp, Bp, Ip, gp, Zp, Dp, ap, lp);
              pp && (Bp = pp.c, Ip = pp.lc)
            } else {
              if (!Op.p) throw new Error("hufDecode issues");
              let op;
              for (op = 0; op < Op.lit; op++) {
                const jp = Ep(pp[Op.p[op]]);
                for (; Ip < jp && Zp.value < bp;) Tp = Hp(Bp, Ip, gp, Zp), Bp = Tp.c, Ip = Tp.lc;
                if (Ip >= jp && hp(pp[Op.p[op]]) == (Bp >> Ip - jp & (1 << jp) - 1)) {
                  Ip -= jp;
                  const pp = Yp(Op.p[op], zp, Bp, Ip, gp, Zp, Dp, ap, lp);
                  pp && (Bp = pp.c, Ip = pp.lc);
                  break
                }
              }
              if (op == Op.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const qp = 8 - Tp & 7;
        for (Bp >>= qp, Ip -= qp; Ip > 0;) {
          const pp = op[Bp << jp - Ip & ip];
          if (!pp.len) throw new Error("HufDecode issues");
          {
            Ip -= pp.len;
            const op = Yp(pp.lit, zp, Bp, Ip, gp, Zp, Dp, ap, lp);
            op && (Bp = op.c, Ip = op.lc)
          }
        }
      }(Ip, lp, pp, gp, Bp, ap, zp, Tp, {
        value: 0
      })
    }

    function ep(pp) {
      return 65535 & pp
    }

    function fp(pp) {
      const op = ep(pp);
      return op > 32767 ? op - 65536 : op
    }

    function Kp(pp, op) {
      const gp = fp(pp),
        Zp = fp(op),
        Tp = gp + (1 & Zp) + (Zp >> 1);
      return {
        a: Tp,
        b: Tp - Zp
      }
    }

    function Np(pp, op) {
      const gp = ep(pp),
        Zp = ep(op),
        Tp = gp - (Zp >> 1) & wp;
      return {
        a: Zp + Tp - Gp & wp,
        b: Tp
      }
    }

    function po(pp, op, gp, Zp, Tp, zp, Op) {
      const Dp = Op < 16384,
        ap = gp > Tp ? Tp : gp;
      let Bp, Ip, lp = 1;
      for (; lp <= ap;) lp <<= 1;
      for (lp >>= 1, Bp = lp, lp >>= 1; lp >= 1;) {
        Ip = 0;
        const Op = Ip + zp * (Tp - Bp),
          ap = zp * lp,
          bp = zp * Bp,
          jp = Zp * lp,
          qp = Zp * Bp;
        let Cp, ip, Up, rp;
        for (; Ip <= Op; Ip += bp) {
          let Tp = Ip;
          const zp = Ip + Zp * (gp - Bp);
          for (; Tp <= zp; Tp += qp) {
            const gp = Tp + jp,
              Zp = Tp + ap,
              zp = Zp + jp;
            if (Dp) {
              let Op = Kp(pp[Tp + op], pp[Zp + op]);
              Cp = Op.a, Up = Op.b, Op = Kp(pp[gp + op], pp[zp + op]), ip = Op.a, rp = Op.b, Op = Kp(Cp, ip), pp[Tp + op] = Op.a, pp[gp + op] = Op.b, Op = Kp(Up, rp), pp[Zp + op] = Op.a, pp[zp + op] = Op.b
            } else {
              let Op = Np(pp[Tp + op], pp[Zp + op]);
              Cp = Op.a, Up = Op.b, Op = Np(pp[gp + op], pp[zp + op]), ip = Op.a, rp = Op.b, Op = Np(Cp, ip), pp[Tp + op] = Op.a, pp[gp + op] = Op.b, Op = Np(Up, rp), pp[Zp + op] = Op.a, pp[zp + op] = Op.b
            }
          }
          if (gp & lp) {
            const gp = Tp + ap;
            let Zp;
            Zp = Dp ? Kp(pp[Tp + op], pp[gp + op]) : Np(pp[Tp + op], pp[gp + op]), Cp = Zp.a, pp[gp + op] = Zp.b, pp[Tp + op] = Cp
          }
        }
        if (Tp & lp) {
          let Tp = Ip;
          const zp = Ip + Zp * (gp - Bp);
          for (; Tp <= zp; Tp += qp) {
            const gp = Tp + jp;
            let Zp;
            Zp = Dp ? Kp(pp[Tp + op], pp[gp + op]) : Np(pp[Tp + op], pp[gp + op]), Cp = Zp.a, pp[gp + op] = Zp.b, pp[Tp + op] = Cp
          }
        }
        Bp = lp, lp >>= 1
      }
      return Ip
    }

    function oo(pp) {
      return new DataView(pp.array.buffer, pp.offset.value, pp.size)
    }

    function go(pp) {
      const op = pp.viewer.buffer.slice(pp.offset.value, pp.offset.value + pp.size),
        gp = new Uint8Array(function(pp) {
          let op = pp.byteLength;
          const gp = [];
          let Zp = 0;
          const Tp = new DataView(pp);
          for (; op > 0;) {
            const pp = Tp.getInt8(Zp++);
            if (pp < 0) {
              const zp = -pp;
              op -= zp + 1;
              for (let pp = 0; pp < zp; pp++) gp.push(Tp.getUint8(Zp++))
            } else {
              const zp = pp;
              op -= 2;
              const Op = Tp.getUint8(Zp++);
              for (let pp = 0; pp < zp + 1; pp++) gp.push(Op)
            }
          }
          return gp
        }(op)),
        Zp = new Uint8Array(gp.length);
      return Xp(gp), mp(gp, Zp), new DataView(Zp.buffer)
    }

    function Zo(pp) {
      const op = pp.array.slice(pp.offset.value, pp.offset.value + pp.size),
        gp = fflate.unzlibSync(op),
        Zp = new Uint8Array(gp.length);
      return Xp(gp), mp(gp, Zp), new DataView(Zp.buffer)
    }

    function To(pp) {
      const op = pp.array.slice(pp.offset.value, pp.offset.value + pp.size),
        gp = fflate.unzlibSync(op),
        Zp = pp.lines * pp.channels * pp.width,
        Tp = 1 == pp.type ? new Uint16Array(Zp) : new Uint32Array(Zp);
      let zp = 0,
        Op = 0;
      const Dp = new Array(4);
      for (let ap = 0; ap < pp.lines; ap++)
        for (let op = 0; op < pp.channels; op++) {
          let op = 0;
          switch (pp.type) {
            case 1:
              Dp[0] = zp, Dp[1] = Dp[0] + pp.width, zp = Dp[1] + pp.width;
              for (let Zp = 0; Zp < pp.width; ++Zp) {
                op += gp[Dp[0]++] << 8 | gp[Dp[1]++], Tp[Op] = op, Op++
              }
              break;
            case 2:
              Dp[0] = zp, Dp[1] = Dp[0] + pp.width, Dp[2] = Dp[1] + pp.width, zp = Dp[2] + pp.width;
              for (let Zp = 0; Zp < pp.width; ++Zp) {
                op += gp[Dp[0]++] << 24 | gp[Dp[1]++] << 16 | gp[Dp[2]++] << 8, Tp[Op] = op, Op++
              }
          }
        }
      return new DataView(Tp.buffer)
    }

    function zo(pp) {
      const op = pp.viewer,
        gp = {
          value: pp.offset.value
        },
        Zp = new Uint16Array(pp.width * pp.scanlineBlockSize * (pp.channels * pp.type)),
        Tp = new Uint8Array(bp);
      let zp = 0;
      const Op = new Array(pp.channels);
      for (let Bp = 0; Bp < pp.channels; Bp++) Op[Bp] = {}, Op[Bp].start = zp, Op[Bp].end = Op[Bp].start, Op[Bp].nx = pp.width, Op[Bp].ny = pp.lines, Op[Bp].size = pp.type, zp += Op[Bp].nx * Op[Bp].ny * Op[Bp].size;
      const Dp = yp(op, gp),
        ap = yp(op, gp);
      if (ap >= bp) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Dp <= ap)
        for (let Bp = 0; Bp < ap - Dp + 1; Bp++) Tp[Bp + Dp] = Ap(op, gp);
      const Ip = new Uint16Array(lp),
        jp = function(pp, op) {
          let gp = 0;
          for (let Tp = 0; Tp < lp; ++Tp)(0 == Tp || pp[Tp >> 3] & 1 << (7 & Tp)) && (op[gp++] = Tp);
          const Zp = gp - 1;
          for (; gp < lp;) op[gp++] = 0;
          return Zp
        }(Tp, Ip),
        qp = Fp(op, gp);
      tp(pp.array, op, gp, qp, Zp, zp);
      for (let Bp = 0; Bp < pp.channels; ++Bp) {
        const pp = Op[Bp];
        for (let op = 0; op < Op[Bp].size; ++op) po(Zp, pp.start + op, pp.nx, pp.size, pp.ny, pp.nx * pp.size, jp)
      }! function(pp, op, gp) {
        for (let Zp = 0; Zp < gp; ++Zp) op[Zp] = pp[op[Zp]]
      }(Ip, Zp, zp);
      let Cp = 0;
      const ip = new Uint8Array(Zp.buffer.byteLength);
      for (let lp = 0; lp < pp.lines; lp++)
        for (let op = 0; op < pp.channels; op++) {
          const pp = Op[op],
            gp = pp.nx * pp.size,
            Tp = new Uint8Array(Zp.buffer, pp.end * Bp, gp * Bp);
          ip.set(Tp, Cp), Cp += gp * Bp, pp.end += gp
        }
      return new DataView(ip.buffer)
    }
    var Oo, Do = gp(42436);
    ! function(pp) {
      pp[pp.Float = 0] = "Float", pp[pp.HalfFloat = 1] = "HalfFloat"
    }(Oo || (Oo = {}));
    class ao {}
    async function Bo(pp, op, gp, Zp) {
      const Tp = {
        size: 0,
        viewer: op,
        array: new Uint8Array(op.buffer),
        offset: gp,
        width: pp.dataWindow.xMax - pp.dataWindow.xMin + 1,
        height: pp.dataWindow.yMax - pp.dataWindow.yMin + 1,
        channels: pp.channels.length,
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
      switch (pp.compression) {
        case Vp.NO_COMPRESSION:
          Tp.lines = 1, Tp.uncompress = oo;
          break;
        case Vp.RLE_COMPRESSION:
          Tp.lines = 1, Tp.uncompress = go;
          break;
        case Vp.ZIPS_COMPRESSION:
          Tp.lines = 1, Tp.uncompress = Zo, await Do.f.LoadScriptAsync(ao.FFLATEUrl);
          break;
        case Vp.ZIP_COMPRESSION:
          Tp.lines = 16, Tp.uncompress = Zo, await Do.f.LoadScriptAsync(ao.FFLATEUrl);
          break;
        case Vp.PIZ_COMPRESSION:
          Tp.lines = 32, Tp.uncompress = zo;
          break;
        case Vp.PXR24_COMPRESSION:
          Tp.lines = 16, Tp.uncompress = To, await Do.f.LoadScriptAsync(ao.FFLATEUrl);
          break;
        default:
          throw new Error(Vp[pp.compression] + " is unsupported")
      }
      Tp.scanlineBlockSize = Tp.lines;
      const zp = {};
      for (const Dp of pp.channels) switch (Dp.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          zp[Dp.name] = !0, Tp.type = Dp.pixelType
      }
      let Op = !1;
      if (zp.R && zp.G && zp.B && zp.A) Tp.outputChannels = 4, Tp.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (zp.R && zp.G && zp.B) Op = !0, Tp.outputChannels = 4, Tp.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (zp.R && zp.G) Tp.outputChannels = 2, Tp.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (zp.R) Tp.outputChannels = 1, Tp.decodeChannels = {
        R: 0
      };
      else {
        if (!zp.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Tp.outputChannels = 1, Tp.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Tp.type) switch (Zp) {
        case Oo.Float:
          Tp.getter = kp, Tp.inputSize = Bp;
          break;
        case Oo.HalfFloat:
          Tp.getter = yp, Tp.inputSize = Bp
      } else {
        if (2 !== Tp.type) throw new Error("Unsupported pixelType " + Tp.type + " for " + pp.compression);
        switch (Zp) {
          case Oo.Float:
            Tp.getter = Lp, Tp.inputSize = Dp;
            break;
          case Oo.HalfFloat:
            Tp.getter = Mp, Tp.inputSize = Dp
        }
      }
      Tp.blockCount = Tp.height / Tp.scanlineBlockSize;
      for (let Dp = 0; Dp < Tp.blockCount; Dp++) Jp(op, gp);
      const ap = Tp.width * Tp.height * Tp.outputChannels;
      switch (Zp) {
        case Oo.Float:
          Tp.byteArray = new Float32Array(ap), Tp.textureType = 1, Op && Tp.byteArray.fill(1, 0, ap);
          break;
        case Oo.HalfFloat:
          Tp.byteArray = new Uint16Array(ap), Tp.textureType = 2, Op && Tp.byteArray.fill(15360, 0, ap);
          break;
        default:
          throw new Error("Unsupported type: " + Zp)
      }
      let Ip = 0;
      for (const Dp of pp.channels) void 0 !== Tp.decodeChannels[Dp.name] && (Tp.channelLineOffsets[Dp.name] = Ip * Tp.width), Ip += 2 * Dp.pixelType;
      return Tp.bytesPerLine = Tp.width * Ip, Tp.outLineWidth = Tp.width * Tp.outputChannels, "INCREASING_Y" === pp.lineOrder ? Tp.scanOrder = pp => pp : Tp.scanOrder = pp => Tp.height - 1 - pp, 4 == Tp.outputChannels ? (Tp.format = 5, Tp.linearSpace = !0) : (Tp.format = 6, Tp.linearSpace = !1), Tp
    }

    function Io(pp, op, gp, Zp) {
      const Tp = {
        value: 0
      };
      for (let zp = 0; zp < pp.height / pp.scanlineBlockSize; zp++) {
        const Op = Rp(gp, Zp) - op.dataWindow.yMin;
        pp.size = Fp(gp, Zp), pp.lines = Op + pp.scanlineBlockSize > pp.height ? pp.height - Op : pp.scanlineBlockSize;
        const Dp = pp.size < pp.lines * pp.bytesPerLine && pp.uncompress ? pp.uncompress(pp) : oo(pp);
        Zp.value += pp.size;
        for (let gp = 0; gp < pp.scanlineBlockSize; gp++) {
          const Zp = zp * pp.scanlineBlockSize,
            Op = gp + pp.scanOrder(Zp);
          if (Op >= pp.height) continue;
          const ap = gp * pp.bytesPerLine,
            Bp = (pp.height - 1 - Op) * pp.outLineWidth;
          for (let gp = 0; gp < pp.channels; gp++) {
            const Zp = op.channels[gp].name,
              zp = pp.channelLineOffsets[Zp],
              Op = pp.decodeChannels[Zp];
            if (void 0 !== Op) {
              Tp.value = ap + zp;
              for (let op = 0; op < pp.width; op++) {
                const gp = Bp + op * pp.outputChannels + Op;
                pp.byteArray && (pp.byteArray[gp] = pp.getter(Dp, Tp))
              }
            }
          }
        }
      }
    }
    ao.DefaultOutputType = Oo.HalfFloat, ao.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class bo {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(pp, op, gp, Zp, Tp) {
        throw ".exr not supported in Cube."
      }
      loadData(pp, op, gp) {
        const Tp = new DataView(pp.buffer),
          zp = {
            value: 0
          },
          Op = cp(Tp, zp);
        Bo(Op, Tp, zp, ao.DefaultOutputType).then((pp => {
          Io(pp, Op, Tp, zp);
          const Zp = Op.dataWindow.xMax - Op.dataWindow.xMin + 1,
            Dp = Op.dataWindow.yMax - Op.dataWindow.yMin + 1;
          gp(Zp, Dp, op.generateMipMaps, !1, (() => {
            const gp = op.kU();
            op.format = Op.format, op.type = pp.textureType, op.invertY = !1, op._gammaSpace = !Op.linearSpace, pp.byteArray && gp._uploadDataToTextureDirectly(op, pp.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((pp => {
          Zp.c.Error("Failed to load EXR texture: ", pp)
        }))
      }
    }
    async function jo(pp) {
      const op = new DataView(pp),
        gp = {
          value: 0
        },
        Tp = cp(op, gp);
      try {
        const pp = await Bo(Tp, op, gp, Oo.Float);
        return Io(pp, Tp, op, gp), pp.byteArray ? {
          width: Tp.dataWindow.xMax - Tp.dataWindow.xMin + 1,
          height: Tp.dataWindow.yMax - Tp.dataWindow.yMin + 1,
          data: new Float32Array(pp.byteArray)
        } : (Zp.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (zp) {
        Zp.c.Error("Failed to load EXR data: ", zp)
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
for (const pp in modules) Object.freeze(modules[pp]);