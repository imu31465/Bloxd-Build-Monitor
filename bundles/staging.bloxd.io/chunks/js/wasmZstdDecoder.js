(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var pp = __webpack_require__.u,
        op = __webpack_require__.e,
        gp = {},
        Zp = {};
      __webpack_require__.u = function(op) {
        return pp(op) + (gp.hasOwnProperty(op) ? "?" + gp[op] : "")
      }, __webpack_require__.e = function(Tp) {
        return op(Tp).catch((function(op) {
          var zp = Zp.hasOwnProperty(Tp) ? Zp[Tp] : 4;
          if (zp < 1) {
            var Op = pp(Tp);
            if (op.message = "Loading chunk " + Tp + " failed after 4 retries.\n(" + Op + ")", op.request = Op, gp[Tp] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Zp[Tp]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === op.code) {
              var Dp = __webpack_require__.miniCssF(Tp);
              op.message = op.message.replace("Loading chunk", "Loading CSS chunk").replace(Op, Dp), op.request = Dp, "function" === typeof reportError ? reportError(op) : console.error(op);
              var ap = [];
              return __webpack_require__.f.j(Tp, ap), Promise.all(ap)
            }
            throw op
          }
          return new Promise((function(pp) {
            var op = 4 - zp + 1;
            setTimeout((function() {
              var op = "cache-bust=" + Date.now();
              gp[Tp] = op, Zp[Tp] = zp - 1, pp(__webpack_require__.e(Tp))
            }), function(pp) {
              return 500 * Math.pow(2, pp)
            }(op))
          }))
        }))
      }
    }
  })();

  function pp(pp) {
    return pp instanceof Error ? pp.message : String(pp)
  }
  const op = ArrayBuffer,
    gp = Uint8Array,
    Zp = Uint16Array,
    Tp = Int16Array,
    zp = Int32Array,
    Op = (pp, op, Zp) => {
      if (gp.prototype.slice) return gp.prototype.slice.call(pp, op, Zp);
      (null == op || op < 0) && (op = 0), (null == Zp || Zp > pp.length) && (Zp = pp.length);
      const Tp = new gp(Zp - op);
      return Tp.set(pp.subarray(op, Zp)), Tp
    },
    Dp = (pp, op, Zp, Tp) => {
      if (gp.prototype.fill) return gp.prototype.fill.call(pp, op, Zp, Tp);
      for ((null == Zp || Zp < 0) && (Zp = 0), (null == Tp || Tp > pp.length) && (Tp = pp.length); Zp < Tp; ++Zp) pp[Zp] = op;
      return pp
    },
    ap = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Bp = (pp, op, gp) => {
      const Zp = new Error(op || ap[pp]);
      if (Zp.code = pp, Error.captureStackTrace && Error.captureStackTrace(Zp, Bp), !gp) throw Zp;
      return Zp
    },
    Ip = (pp, op, gp) => {
      let Zp = 0,
        Tp = 0;
      for (; Zp < gp; ++Zp) Tp |= pp[op++] << (Zp << 3);
      return Tp
    },
    lp = (pp, op) => {
      const Zp = pp[0] | pp[1] << 8 | pp[2] << 16;
      if (3126568 == Zp && 253 == pp[3]) {
        const Zp = pp[4],
          Tp = Zp >> 5 & 1,
          Op = Zp >> 2 & 1,
          Dp = 3 & Zp,
          ap = Zp >> 6;
        8 & Zp && Bp(0);
        let lp = 6 - Tp;
        const bp = 3 == Dp ? 4 : Dp,
          jp = Ip(pp, lp, bp);
        lp += bp;
        const qp = ap ? 1 << ap : Tp,
          Cp = Ip(pp, lp, qp) + (1 == ap && 256);
        let ip = Cp;
        if (!Tp) {
          const op = 1 << 10 + (pp[5] >> 3);
          ip = op + (op >> 3) * (7 & pp[5])
        }
        ip > 2145386496 && Bp(1);
        const Up = new gp((1 == op ? Cp || ip : op ? 0 : ip) + 12);
        return Up[0] = 1, Up[4] = 4, Up[8] = 8, {
          b: lp + qp,
          y: 0,
          l: 0,
          d: jp,
          w: op && 1 != op ? op : Up.subarray(12),
          e: ip,
          o: new zp(Up.buffer, 0, 3),
          u: Cp,
          c: Op,
          m: Math.min(131072, ip)
        }
      }
      if (25481893 == (Zp >> 4 | pp[3] << 20)) return 8 + (((Tp = pp)[Op = 4] | Tp[Op + 1] << 8 | Tp[Op + 2] << 16 | Tp[Op + 3] << 24) >>> 0);
      var Tp, Op;
      Bp(0)
    },
    bp = pp => {
      let op = 0;
      for (; 1 << op <= pp; ++op);
      return op - 1
    },
    jp = (pp, zp, Op) => {
      let Dp = 4 + (zp << 3);
      const ap = 5 + (15 & pp[zp]);
      ap > Op && Bp(3);
      const Ip = 1 << ap;
      let lp = Ip,
        jp = -1,
        qp = -1,
        Cp = -1,
        ip = Ip;
      const Up = new op(512 + (Ip << 2)),
        rp = new Tp(Up, 0, 256),
        dp = new Zp(Up, 0, 256),
        Vp = new Zp(Up, 512, Ip),
        vp = 512 + (Ip << 1),
        Sp = new gp(Up, vp, Ip),
        Rp = new gp(Up, vp + Ip);
      for (; jp < 255 && lp > 0;) {
        const op = bp(lp + 1),
          gp = Dp >> 3,
          Zp = (1 << op + 1) - 1;
        let Tp = (pp[gp] | pp[gp + 1] << 8 | pp[gp + 2] << 16) >> (7 & Dp) & Zp;
        const zp = (1 << op) - 1,
          Op = Zp - lp - 1,
          ap = Tp & zp;
        if (ap < Op ? (Dp += op, Tp = ap) : (Dp += op + 1, Tp > zp && (Tp -= Op)), rp[++jp] = --Tp, -1 == Tp ? (lp += Tp, Sp[--ip] = jp) : lp -= Tp, !Tp)
          do {
            const op = Dp >> 3;
            qp = (pp[op] | pp[op + 1] << 8) >> (7 & Dp) & 3, Dp += 2, jp += qp
          } while (3 == qp)
      }(jp > 255 || lp) && Bp(0);
      let Fp = 0;
      const Ap = (Ip >> 1) + (Ip >> 3) + 3,
        yp = Ip - 1;
      for (let op = 0; op <= jp; ++op) {
        const pp = rp[op];
        if (pp < 1) dp[op] = -pp;
        else
          for (Cp = 0; Cp < pp; ++Cp) {
            Sp[Fp] = op;
            do {
              Fp = Fp + Ap & yp
            } while (Fp >= ip)
          }
      }
      for (Fp && Bp(0), Cp = 0; Cp < Ip; ++Cp) {
        const pp = dp[Sp[Cp]]++,
          op = Rp[Cp] = ap - bp(pp);
        Vp[Cp] = (pp << op) - Ip
      }
      return [Dp + 7 >> 3, {
        b: ap,
        s: Sp,
        n: Rp,
        t: Vp
      }]
    },
    qp = jp(new gp([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Cp = jp(new gp([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    ip = jp(new gp([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Up = (pp, op) => {
      const gp = pp.length,
        Zp = new zp(gp);
      for (let Tp = 0; Tp < gp; ++Tp) Zp[Tp] = op, op += 1 << pp[Tp];
      return Zp
    },
    rp = new gp(new zp([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    dp = Up(rp, 0),
    Vp = new gp(new zp([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    vp = Up(Vp, 3),
    Sp = (pp, op, gp) => {
      const Zp = pp.length,
        Tp = op.length,
        zp = pp[Zp - 1],
        Op = (1 << gp.b) - 1,
        Dp = -gp.b;
      zp || Bp(0);
      let ap = 0,
        Ip = gp.b,
        lp = (Zp << 3) - 8 + bp(zp) - Ip,
        jp = -1;
      for (; lp > Dp && jp < Tp;) {
        const Zp = lp >> 3;
        ap = (ap << Ip | (pp[Zp] | pp[Zp + 1] << 8 | pp[Zp + 2] << 16) >> (7 & lp)) & Op, op[++jp] = gp.s[ap], lp -= Ip = gp.n[ap]
      }
      lp == Dp && jp + 1 == Tp || Bp(0)
    },
    Rp = (pp, op, gp) => {
      let Zp = 6;
      const Tp = op.length + 3 >> 2,
        zp = Tp << 1,
        Op = Tp + zp;
      Sp(pp.subarray(Zp, Zp += pp[0] | pp[1] << 8), op.subarray(0, Tp), gp), Sp(pp.subarray(Zp, Zp += pp[2] | pp[3] << 8), op.subarray(Tp, zp), gp), Sp(pp.subarray(Zp, Zp += pp[4] | pp[5] << 8), op.subarray(zp, Op), gp), Sp(pp.subarray(Zp), op.subarray(Op), gp)
    },
    Fp = (pp, op, Tp) => {
      let zp = op.b;
      const ap = pp[zp],
        Ip = ap >> 1 & 3;
      op.l = 1 & ap;
      const lp = ap >> 3 | pp[zp + 1] << 5 | pp[zp + 2] << 13,
        Up = (zp += 3) + lp;
      if (1 == Ip) {
        if (zp >= pp.length) return;
        return op.b = zp + 1, Tp ? (Dp(Tp, pp[zp], op.y, op.y += lp), Tp) : Dp(new gp(lp), pp[zp])
      }
      if (!(Up > pp.length)) {
        if (0 == Ip) return op.b = Up, Tp ? (Tp.set(pp.subarray(zp, Up), op.y), op.y += lp, Tp) : Op(pp, zp, Up);
        if (2 == Ip) {
          const ap = pp[zp],
            Ip = 3 & ap,
            lp = ap >> 2 & 3;
          let Fp = ap >> 4,
            Ap = 0,
            yp = 0;
          Ip < 2 ? 1 & lp ? Fp |= pp[++zp] << 4 | (2 & lp && pp[++zp] << 12) : Fp = ap >> 3 : (yp = lp, lp < 2 ? (Fp |= (63 & pp[++zp]) << 4, Ap = pp[zp] >> 6 | pp[++zp] << 2) : 2 == lp ? (Fp |= pp[++zp] << 4 | (3 & pp[++zp]) << 12, Ap = pp[zp] >> 2 | pp[++zp] << 6) : (Fp |= pp[++zp] << 4 | (63 & pp[++zp]) << 12, Ap = pp[zp] >> 6 | pp[++zp] << 2 | pp[++zp] << 10)), ++zp;
          let sp = Tp ? Tp.subarray(op.y, op.y + op.m) : new gp(op.m),
            Jp = sp.length - Fp;
          if (Jp < 0 && Bp(0), 0 == Ip) sp.set(pp.subarray(zp, zp += Fp), Jp);
          else if (1 == Ip) Dp(sp, pp[zp++], Jp);
          else {
            let Tp = op.h;
            if (2 == Ip) {
              const Op = ((pp, op) => {
                let Tp = 0,
                  zp = -1;
                const Op = new gp(292),
                  ap = pp[op],
                  Ip = Op.subarray(0, 256),
                  lp = Op.subarray(256, 268),
                  qp = new Zp(Op.buffer, 268);
                if (ap < 128) {
                  const [gp, Zp] = jp(pp, op + 1, 6), Tp = gp << 3, Op = pp[op += ap];
                  Op || Bp(0);
                  let Dp = 0,
                    lp = 0,
                    qp = Zp.b,
                    Cp = qp,
                    ip = (++op << 3) - 8 + bp(Op);
                  for (; zp > 254 && Bp(0), ip -= qp, !(ip < Tp);) {
                    let op = ip >> 3;
                    if (Dp += (pp[op] | pp[op + 1] << 8) >> (7 & ip) & (1 << qp) - 1, Ip[++zp] = Zp.s[Dp], ip -= Cp, ip < Tp) break;
                    op = ip >> 3, lp += (pp[op] | pp[op + 1] << 8) >> (7 & ip) & (1 << Cp) - 1, Ip[++zp] = Zp.s[lp], qp = Zp.n[Dp], Dp = Zp.t[Dp], Cp = Zp.n[lp], lp = Zp.t[lp]
                  }++zp > 255 && Bp(0)
                } else {
                  for (zp = ap - 127; Tp < zp; Tp += 2) {
                    const gp = pp[++op];
                    Ip[Tp] = gp >> 4, Ip[Tp + 1] = 15 & gp
                  }++op
                }
                let Cp = 0;
                for (Tp = 0; Tp < zp; ++Tp) {
                  const pp = Ip[Tp];
                  pp > 11 && Bp(0), Cp += pp && 1 << pp - 1
                }
                const ip = bp(Cp) + 1,
                  Up = 1 << ip,
                  rp = Up - Cp;
                for (rp & rp - 1 && Bp(0), Ip[zp++] = bp(rp) + 1, Tp = 0; Tp < zp; ++Tp) {
                  const pp = Ip[Tp];
                  ++lp[Ip[Tp] = pp && ip + 1 - pp]
                }
                const dp = new gp(Up << 1),
                  Vp = dp.subarray(0, Up),
                  vp = dp.subarray(Up);
                for (qp[ip] = 0, Tp = ip; Tp > 0; --Tp) {
                  const pp = qp[Tp];
                  Dp(vp, Tp, pp, qp[Tp - 1] = pp + lp[Tp] * (1 << ip - Tp))
                }
                for (qp[0] != Up && Bp(0), Tp = 0; Tp < zp; ++Tp) {
                  const pp = Ip[Tp];
                  if (pp) {
                    const op = qp[pp];
                    Dp(Vp, Tp, op, qp[pp] = op + (1 << ip - pp))
                  }
                }
                return [op, {
                  n: vp,
                  b: ip,
                  s: Vp
                }]
              })(pp, zp);
              Ap += zp - (zp = Op[0]), op.h = Tp = Op[1]
            } else Tp || Bp(0);
            (yp ? Rp : Sp)(pp.subarray(zp, zp += Ap), sp.subarray(Jp), Tp)
          }
          let Lp = pp[zp++];
          if (Lp) {
            255 == Lp ? Lp = 32512 + (pp[zp++] | pp[zp++] << 8) : Lp > 127 && (Lp = Lp - 128 << 8 | pp[zp++]);
            const Dp = pp[zp++];
            3 & Dp && Bp(0);
            const ap = [Cp, ip, qp];
            for (let Tp = 2; Tp > -1; --Tp) {
              const Op = Dp >> 2 + (Tp << 1) & 3;
              if (1 == Op) {
                const op = new gp([0, 0, pp[zp++]]);
                ap[Tp] = {
                  s: op.subarray(2, 3),
                  n: op.subarray(0, 1),
                  t: new Zp(op.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Op ? [zp, ap[Tp]] = jp(pp, zp, 9 - (1 & Tp)) : 3 == Op && (op.t || Bp(0), ap[Tp] = op.t[Tp])
            }
            const [Ip, lp, Sp] = op.t = ap, Rp = pp[Up - 1];
            Rp || Bp(0);
            let Fp = (Up << 3) - 8 + bp(Rp) - Sp.b,
              Ap = Fp >> 3,
              yp = 0,
              kp = (pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << Sp.b) - 1;
            Ap = (Fp -= lp.b) >> 3;
            let Mp = (pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << lp.b) - 1;
            Ap = (Fp -= Ip.b) >> 3;
            let np = (pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << Ip.b) - 1;
            for (++Lp; --Lp;) {
              const gp = Sp.s[kp],
                Zp = Sp.n[kp],
                Tp = Ip.s[np],
                zp = Ip.n[np],
                Op = lp.s[Mp],
                Dp = lp.n[Mp];
              Ap = (Fp -= Op) >> 3;
              const ap = 1 << Op;
              let bp = ap + ((pp[Ap] | pp[Ap + 1] << 8 | pp[Ap + 2] << 16 | pp[Ap + 3] << 24) >>> (7 & Fp) & ap - 1);
              Ap = (Fp -= Vp[Tp]) >> 3;
              let jp = vp[Tp] + ((pp[Ap] | pp[Ap + 1] << 8 | pp[Ap + 2] << 16) >> (7 & Fp) & (1 << Vp[Tp]) - 1);
              Ap = (Fp -= rp[gp]) >> 3;
              const qp = dp[gp] + ((pp[Ap] | pp[Ap + 1] << 8 | pp[Ap + 2] << 16) >> (7 & Fp) & (1 << rp[gp]) - 1);
              if ((Fp < 0 || Jp + qp > sp.length || yp + qp + jp > sp.length) && Bp(0), Ap = (Fp -= Zp) >> 3, kp = Sp.t[kp] + ((pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << Zp) - 1), Ap = (Fp -= zp) >> 3, np = Ip.t[np] + ((pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << zp) - 1), Ap = (Fp -= Dp) >> 3, Mp = lp.t[Mp] + ((pp[Ap] | pp[Ap + 1] << 8) >> (7 & Fp) & (1 << Dp) - 1), bp > 3) op.o[2] = op.o[1], op.o[1] = op.o[0], op.o[0] = bp -= 3;
              else {
                const pp = bp - (0 != qp);
                pp ? (bp = 3 == pp ? op.o[0] - 1 : op.o[pp], pp > 1 && (op.o[2] = op.o[1]), op.o[1] = op.o[0], op.o[0] = bp) : bp = op.o[0]
              }
              for (let pp = 0; pp < qp; ++pp) sp[yp + pp] = sp[Jp + pp];
              yp += qp, Jp += qp;
              let Cp = yp - bp;
              if (Cp < 0) {
                let pp = -Cp;
                const gp = op.e + Cp;
                gp < 0 && Bp(4), pp > jp && (pp = jp);
                for (let Zp = 0; Zp < pp; ++Zp) sp[yp + Zp] = op.w[gp + Zp];
                yp += pp, jp -= pp, Cp = 0
              }
              for (let pp = 0; pp < jp; ++pp) sp[yp + pp] = sp[Cp + pp];
              yp += jp
            }
            if (yp != Jp)
              for (; Jp < sp.length;) sp[yp++] = sp[Jp++];
            else yp = sp.length;
            Tp ? op.y += yp : sp = Op(sp, 0, yp)
          } else if (Tp) {
            if (op.y += Fp, Jp)
              for (let pp = 0; pp < Fp; ++pp) sp[pp] = sp[Jp + pp]
          } else Jp && (sp = Op(sp, Jp));
          return op.b = Up, sp
        }
        Bp(2)
      }
    };
  class Ap {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(pp) {
      this.size = pp
    }
    push(pp) {
      if (this.done) return;
      if (this.parts.push(pp), this.held += pp.length, this.held < this.needed) return;
      const op = ((pp, op) => {
        if (1 == pp.length) return pp[0];
        const Zp = new gp(op);
        for (let gp = 0, Tp = 0; gp < pp.length; ++gp) {
          const op = pp[gp];
          Zp.set(op, Tp), Tp += op.length
        }
        return Zp
      })(this.parts, this.held);
      let Zp = this.st;
      if (!Zp) {
        const pp = lp(op, new gp(0));
        "number" != typeof pp && pp.u === this.size || Bp(0, `not a zstd frame of ${this.size} bytes`), Zp = this.st = lp(op, 1), Zp.e = 0, this.output = Zp.w
      }
      for (;;) {
        const pp = op.length - Zp.b;
        if (pp < 3) {
          this.needed = 3;
          break
        }
        const gp = op[Zp.b],
          Tp = gp >> 1 & 3;
        3 == Tp && Bp(2);
        const zp = gp >> 3 | op[Zp.b + 1] << 5 | op[Zp.b + 2] << 13;
        zp > Zp.m && Bp(0), 0 == Tp && Zp.y + zp > Zp.u && Bp(0);
        const Op = 1 == Tp ? 4 : 3 + zp;
        if (pp < Op) {
          this.needed = Op;
          break
        }
        if (Fp(op, Zp, Zp.w) || Bp(5), Zp.e = Zp.y, (Zp.y > Zp.u || Zp.l && Zp.y != Zp.u) && Bp(0), Zp.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Zp.y;
      const Tp = op.subarray(Zp.b);
      this.parts = Tp.length ? [Tp] : [], this.held = Tp.length, Zp.b = 0
    }
  }
  class yp {
    post;
    href = "";
    jl = null;
    given = 0;
    stopped = !1;
    constructor(pp) {
      this.post = pp
    }
    take(op) {
      if (!this.stopped) try {
        this.answer(op)
      } catch (gp) {
        this.stop(gp instanceof RangeError ? `out of memory decoding ${this.href}: ${pp(gp)}` : `${this.href} did not decode: ${pp(gp)}`)
      }
    }
    answer(pp) {
      if (null === this.jl) {
        const [op, gp] = pp;
        return this.href = op, void(this.jl = new Ap(gp))
      }
      if (null === pp) return void this.stop(`${this.href} ended before its module did`);
      const op = this.jl;
      op.push(pp);
      const {
        output: gp,
        decoded: Zp
      } = op;
      if (null !== gp && Zp > this.given) {
        const pp = gp.slice(this.given, Zp).buffer;
        this.given = Zp, this.post(pp, [pp])
      }
      op.done && this.stop(!0)
    }
    stop(pp) {
      this.stopped = !0, this.post(pp)
    }
  }
  const sp = globalThis.WorkerGlobalScope;
  if (void 0 !== sp && globalThis instanceof sp) {
    const pp = globalThis,
      op = new yp((function(op) {
        let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        pp.postMessage(op, gp)
      }));
    pp.addEventListener("message", (pp => {
      let {
        data: gp
      } = pp;
      op.take(gp)
    }))
  }
})();