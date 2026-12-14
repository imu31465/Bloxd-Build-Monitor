/*! For license information please see wzxp2c.146.015edb7e.chunk.js.LICENSE.txt */
export const id = 146;
export const ids = [146];
export const modules = {
  8814: function(pp, op, gp) {
    var Zp;
    ! function() {
      var Tp, zp = 1e9,
        Op = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        Dp = !0,
        ap = "[DecimalError] ",
        Bp = ap + "Invalid argument: ",
        Ip = ap + "Exponent out of range: ",
        lp = Math.floor,
        bp = Math.pow,
        jp = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        qp = 1e7,
        Cp = 9007199254740991,
        ip = lp(1286742750677284.5),
        Up = {};

      function rp(pp, op) {
        var gp, Zp, Tp, zp, Op, ap, Bp, Ip, lp = pp.constructor,
          bp = lp.precision;
        if (!pp.s || !op.s) return op.s || (op = new lp(pp)), Dp ? Jp(op, bp) : op;
        if (Bp = pp.d, Ip = op.d, Op = pp.e, Tp = op.e, Bp = Bp.slice(), zp = Op - Tp) {
          for (zp < 0 ? (Zp = Bp, zp = -zp, ap = Ip.length) : (Zp = Ip, Tp = Op, ap = Bp.length), zp > (ap = (Op = Math.ceil(bp / 7)) > ap ? Op + 1 : ap + 1) && (zp = ap, Zp.length = 1), Zp.reverse(); zp--;) Zp.push(0);
          Zp.reverse()
        }
        for ((ap = Bp.length) - (zp = Ip.length) < 0 && (zp = ap, Zp = Ip, Ip = Bp, Bp = Zp), gp = 0; zp;) gp = (Bp[--zp] = Bp[zp] + Ip[zp] + gp) / qp | 0, Bp[zp] %= qp;
        for (gp && (Bp.unshift(gp), ++Tp), ap = Bp.length; 0 == Bp[--ap];) Bp.pop();
        return op.d = Bp, op.e = Tp, Dp ? Jp(op, bp) : op
      }

      function dp(pp, op, gp) {
        if (pp !== ~~pp || pp < op || pp > gp) throw Error(Bp + pp)
      }

      function Vp(pp) {
        var op, gp, Zp, Tp = pp.length - 1,
          zp = "",
          Op = pp[0];
        if (Tp > 0) {
          for (zp += Op, op = 1; op < Tp; op++)(gp = 7 - (Zp = pp[op] + "").length) && (zp += Ap(gp)), zp += Zp;
          (gp = 7 - (Zp = (Op = pp[op]) + "").length) && (zp += Ap(gp))
        } else if (0 === Op) return "0";
        for (; Op % 10 === 0;) Op /= 10;
        return zp + Op
      }
      Up.absoluteValue = Up.abs = function() {
        var pp = new this.constructor(this);
        return pp.s && (pp.s = 1), pp
      }, Up.comparedTo = Up.cmp = function(pp) {
        var op, gp, Zp, Tp, zp = this;
        if (pp = new zp.constructor(pp), zp.s !== pp.s) return zp.s || -pp.s;
        if (zp.e !== pp.e) return zp.e > pp.e ^ zp.s < 0 ? 1 : -1;
        for (op = 0, gp = (Zp = zp.d.length) < (Tp = pp.d.length) ? Zp : Tp; op < gp; ++op)
          if (zp.d[op] !== pp.d[op]) return zp.d[op] > pp.d[op] ^ zp.s < 0 ? 1 : -1;
        return Zp === Tp ? 0 : Zp > Tp ^ zp.s < 0 ? 1 : -1
      }, Up.decimalPlaces = Up.dp = function() {
        var pp = this,
          op = pp.d.length - 1,
          gp = 7 * (op - pp.e);
        if (op = pp.d[op])
          for (; op % 10 == 0; op /= 10) gp--;
        return gp < 0 ? 0 : gp
      }, Up.dividedBy = Up.div = function(pp) {
        return vp(this, new this.constructor(pp))
      }, Up.dividedToIntegerBy = Up.idiv = function(pp) {
        var op = this.constructor;
        return Jp(vp(this, new op(pp), 0, 1), op.precision)
      }, Up.equals = Up.eq = function(pp) {
        return !this.cmp(pp)
      }, Up.exponent = function() {
        return Rp(this)
      }, Up.greaterThan = Up.gt = function(pp) {
        return this.cmp(pp) > 0
      }, Up.greaterThanOrEqualTo = Up.gte = function(pp) {
        return this.cmp(pp) >= 0
      }, Up.isInteger = Up.isint = function() {
        return this.e > this.d.length - 2
      }, Up.isNegative = Up.isneg = function() {
        return this.s < 0
      }, Up.isPositive = Up.ispos = function() {
        return this.s > 0
      }, Up.isZero = function() {
        return 0 === this.s
      }, Up.lessThan = Up.lt = function(pp) {
        return this.cmp(pp) < 0
      }, Up.lessThanOrEqualTo = Up.lte = function(pp) {
        return this.cmp(pp) < 1
      }, Up.logarithm = Up.log = function(pp) {
        var op, gp = this,
          Zp = gp.constructor,
          zp = Zp.precision,
          Op = zp + 5;
        if (void 0 === pp) pp = new Zp(10);
        else if ((pp = new Zp(pp)).s < 1 || pp.eq(Tp)) throw Error(ap + "NaN");
        if (gp.s < 1) throw Error(ap + (gp.s ? "NaN" : "-Infinity"));
        return gp.eq(Tp) ? new Zp(0) : (Dp = !1, op = vp(yp(gp, Op), yp(pp, Op), Op), Dp = !0, Jp(op, zp))
      }, Up.minus = Up.sub = function(pp) {
        var op = this;
        return pp = new op.constructor(pp), op.s == pp.s ? Lp(op, pp) : rp(op, (pp.s = -pp.s, pp))
      }, Up.modulo = Up.mod = function(pp) {
        var op, gp = this,
          Zp = gp.constructor,
          Tp = Zp.precision;
        if (!(pp = new Zp(pp)).s) throw Error(ap + "NaN");
        return gp.s ? (Dp = !1, op = vp(gp, pp, 0, 1).times(pp), Dp = !0, gp.minus(op)) : Jp(new Zp(gp), Tp)
      }, Up.naturalExponential = Up.exp = function() {
        return Sp(this)
      }, Up.naturalLogarithm = Up.ln = function() {
        return yp(this)
      }, Up.negated = Up.neg = function() {
        var pp = new this.constructor(this);
        return pp.s = -pp.s || 0, pp
      }, Up.plus = Up.add = function(pp) {
        var op = this;
        return pp = new op.constructor(pp), op.s == pp.s ? rp(op, pp) : Lp(op, (pp.s = -pp.s, pp))
      }, Up.precision = Up.sd = function(pp) {
        var op, gp, Zp, Tp = this;
        if (void 0 !== pp && pp !== !!pp && 1 !== pp && 0 !== pp) throw Error(Bp + pp);
        if (op = Rp(Tp) + 1, gp = 7 * (Zp = Tp.d.length - 1) + 1, Zp = Tp.d[Zp]) {
          for (; Zp % 10 == 0; Zp /= 10) gp--;
          for (Zp = Tp.d[0]; Zp >= 10; Zp /= 10) gp++
        }
        return pp && op > gp ? op : gp
      }, Up.squareRoot = Up.sqrt = function() {
        var pp, op, gp, Zp, Tp, zp, Op, Bp = this,
          Ip = Bp.constructor;
        if (Bp.s < 1) {
          if (!Bp.s) return new Ip(0);
          throw Error(ap + "NaN")
        }
        for (pp = Rp(Bp), Dp = !1, 0 == (Tp = Math.sqrt(+Bp)) || Tp == 1 / 0 ? (((op = Vp(Bp.d)).length + pp) % 2 == 0 && (op += "0"), Tp = Math.sqrt(op), pp = lp((pp + 1) / 2) - (pp < 0 || pp % 2), Zp = new Ip(op = Tp == 1 / 0 ? "1e" + pp : (op = Tp.toExponential()).slice(0, op.indexOf("e") + 1) + pp)) : Zp = new Ip(Tp.toString()), Tp = Op = (gp = Ip.precision) + 3;;)
          if (Zp = (zp = Zp).plus(vp(Bp, zp, Op + 2)).times(.5), Vp(zp.d).slice(0, Op) === (op = Vp(Zp.d)).slice(0, Op)) {
            if (op = op.slice(Op - 3, Op + 1), Tp == Op && "4999" == op) {
              if (Jp(zp, gp + 1, 0), zp.times(zp).eq(Bp)) {
                Zp = zp;
                break
              }
            } else if ("9999" != op) break;
            Op += 4
          } return Dp = !0, Jp(Zp, gp)
      }, Up.times = Up.mul = function(pp) {
        var op, gp, Zp, Tp, zp, Op, ap, Bp, Ip, lp = this,
          bp = lp.constructor,
          jp = lp.d,
          Cp = (pp = new bp(pp)).d;
        if (!lp.s || !pp.s) return new bp(0);
        for (pp.s *= lp.s, gp = lp.e + pp.e, (Bp = jp.length) < (Ip = Cp.length) && (zp = jp, jp = Cp, Cp = zp, Op = Bp, Bp = Ip, Ip = Op), zp = [], Zp = Op = Bp + Ip; Zp--;) zp.push(0);
        for (Zp = Ip; --Zp >= 0;) {
          for (op = 0, Tp = Bp + Zp; Tp > Zp;) ap = zp[Tp] + Cp[Zp] * jp[Tp - Zp - 1] + op, zp[Tp--] = ap % qp | 0, op = ap / qp | 0;
          zp[Tp] = (zp[Tp] + op) % qp | 0
        }
        for (; !zp[--Op];) zp.pop();
        return op ? ++gp : zp.shift(), pp.d = zp, pp.e = gp, Dp ? Jp(pp, bp.precision) : pp
      }, Up.toDecimalPlaces = Up.todp = function(pp, op) {
        var gp = this,
          Zp = gp.constructor;
        return gp = new Zp(gp), void 0 === pp ? gp : (dp(pp, 0, zp), void 0 === op ? op = Zp.rounding : dp(op, 0, 8), Jp(gp, pp + Rp(gp) + 1, op))
      }, Up.toExponential = function(pp, op) {
        var gp, Zp = this,
          Tp = Zp.constructor;
        return void 0 === pp ? gp = kp(Zp, !0) : (dp(pp, 0, zp), void 0 === op ? op = Tp.rounding : dp(op, 0, 8), gp = kp(Zp = Jp(new Tp(Zp), pp + 1, op), !0, pp + 1)), gp
      }, Up.toFixed = function(pp, op) {
        var gp, Zp, Tp = this,
          Op = Tp.constructor;
        return void 0 === pp ? kp(Tp) : (dp(pp, 0, zp), void 0 === op ? op = Op.rounding : dp(op, 0, 8), gp = kp((Zp = Jp(new Op(Tp), pp + Rp(Tp) + 1, op)).abs(), !1, pp + Rp(Zp) + 1), Tp.isneg() && !Tp.isZero() ? "-" + gp : gp)
      }, Up.toInteger = Up.toint = function() {
        var pp = this,
          op = pp.constructor;
        return Jp(new op(pp), Rp(pp) + 1, op.rounding)
      }, Up.toNumber = function() {
        return +this
      }, Up.toPower = Up.pow = function(pp) {
        var op, gp, Zp, zp, Op, Bp, Ip = this,
          bp = Ip.constructor,
          jp = +(pp = new bp(pp));
        if (!pp.s) return new bp(Tp);
        if (!(Ip = new bp(Ip)).s) {
          if (pp.s < 1) throw Error(ap + "Infinity");
          return Ip
        }
        if (Ip.eq(Tp)) return Ip;
        if (Zp = bp.precision, pp.eq(Tp)) return Jp(Ip, Zp);
        if (Bp = (op = pp.e) >= (gp = pp.d.length - 1), Op = Ip.s, Bp) {
          if ((gp = jp < 0 ? -jp : jp) <= Cp) {
            for (zp = new bp(Tp), op = Math.ceil(Zp / 7 + 4), Dp = !1; gp % 2 && Mp((zp = zp.times(Ip)).d, op), 0 !== (gp = lp(gp / 2));) Mp((Ip = Ip.times(Ip)).d, op);
            return Dp = !0, pp.s < 0 ? new bp(Tp).div(zp) : Jp(zp, Zp)
          }
        } else if (Op < 0) throw Error(ap + "NaN");
        return Op = Op < 0 && 1 & pp.d[Math.max(op, gp)] ? -1 : 1, Ip.s = 1, Dp = !1, zp = pp.times(yp(Ip, Zp + 12)), Dp = !0, (zp = Sp(zp)).s = Op, zp
      }, Up.toPrecision = function(pp, op) {
        var gp, Zp, Tp = this,
          Op = Tp.constructor;
        return void 0 === pp ? Zp = kp(Tp, (gp = Rp(Tp)) <= Op.toExpNeg || gp >= Op.toExpPos) : (dp(pp, 1, zp), void 0 === op ? op = Op.rounding : dp(op, 0, 8), Zp = kp(Tp = Jp(new Op(Tp), pp, op), pp <= (gp = Rp(Tp)) || gp <= Op.toExpNeg, pp)), Zp
      }, Up.toSignificantDigits = Up.tosd = function(pp, op) {
        var gp = this.constructor;
        return void 0 === pp ? (pp = gp.precision, op = gp.rounding) : (dp(pp, 1, zp), void 0 === op ? op = gp.rounding : dp(op, 0, 8)), Jp(new gp(this), pp, op)
      }, Up.toString = Up.valueOf = Up.val = Up.toJSON = function() {
        var pp = this,
          op = Rp(pp),
          gp = pp.constructor;
        return kp(pp, op <= gp.toExpNeg || op >= gp.toExpPos)
      };
      var vp = function() {
        function pp(pp, op) {
          var gp, Zp = 0,
            Tp = pp.length;
          for (pp = pp.slice(); Tp--;) gp = pp[Tp] * op + Zp, pp[Tp] = gp % qp | 0, Zp = gp / qp | 0;
          return Zp && pp.unshift(Zp), pp
        }

        function op(pp, op, gp, Zp) {
          var Tp, zp;
          if (gp != Zp) zp = gp > Zp ? 1 : -1;
          else
            for (Tp = zp = 0; Tp < gp; Tp++)
              if (pp[Tp] != op[Tp]) {
                zp = pp[Tp] > op[Tp] ? 1 : -1;
                break
              } return zp
        }

        function gp(pp, op, gp) {
          for (var Zp = 0; gp--;) pp[gp] -= Zp, Zp = pp[gp] < op[gp] ? 1 : 0, pp[gp] = Zp * qp + pp[gp] - op[gp];
          for (; !pp[0] && pp.length > 1;) pp.shift()
        }
        return function(Zp, Tp, zp, Op) {
          var Dp, Bp, Ip, lp, bp, jp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Fp, Ap, yp, sp, Lp = Zp.constructor,
            kp = Zp.s == Tp.s ? 1 : -1,
            Mp = Zp.d,
            np = Tp.d;
          if (!Zp.s) return new Lp(Zp);
          if (!Tp.s) throw Error(ap + "Division by zero");
          for (Bp = Zp.e - Tp.e, yp = np.length, Fp = Mp.length, ip = (Cp = new Lp(kp)).d = [], Ip = 0; np[Ip] == (Mp[Ip] || 0);) ++Ip;
          if (np[Ip] > (Mp[Ip] || 0) && --Bp, (Vp = null == zp ? zp = Lp.precision : Op ? zp + (Rp(Zp) - Rp(Tp)) + 1 : zp) < 0) return new Lp(0);
          if (Vp = Vp / 7 + 2 | 0, Ip = 0, 1 == yp)
            for (lp = 0, np = np[0], Vp++;
              (Ip < Fp || lp) && Vp--; Ip++) vp = lp * qp + (Mp[Ip] || 0), ip[Ip] = vp / np | 0, lp = vp % np | 0;
          else {
            for ((lp = qp / (np[0] + 1) | 0) > 1 && (np = pp(np, lp), Mp = pp(Mp, lp), yp = np.length, Fp = Mp.length), Sp = yp, rp = (Up = Mp.slice(0, yp)).length; rp < yp;) Up[rp++] = 0;
            (sp = np.slice()).unshift(0), Ap = np[0], np[1] >= qp / 2 && ++Ap;
            do {
              lp = 0, (Dp = op(np, Up, yp, rp)) < 0 ? (dp = Up[0], yp != rp && (dp = dp * qp + (Up[1] || 0)), (lp = dp / Ap | 0) > 1 ? (lp >= qp && (lp = qp - 1), 1 == (Dp = op(bp = pp(np, lp), Up, jp = bp.length, rp = Up.length)) && (lp--, gp(bp, yp < jp ? sp : np, jp))) : (0 == lp && (Dp = lp = 1), bp = np.slice()), (jp = bp.length) < rp && bp.unshift(0), gp(Up, bp, rp), -1 == Dp && (Dp = op(np, Up, yp, rp = Up.length)) < 1 && (lp++, gp(Up, yp < rp ? sp : np, rp)), rp = Up.length) : 0 === Dp && (lp++, Up = [0]), ip[Ip++] = lp, Dp && Up[0] ? Up[rp++] = Mp[Sp] || 0 : (Up = [Mp[Sp]], rp = 1)
            } while ((Sp++ < Fp || void 0 !== Up[0]) && Vp--)
          }
          return ip[0] || ip.shift(), Cp.e = Bp, Jp(Cp, Op ? zp + Rp(Cp) + 1 : zp)
        }
      }();

      function Sp(pp, op) {
        var gp, Zp, zp, Op, ap, Bp = 0,
          lp = 0,
          jp = pp.constructor,
          qp = jp.precision;
        if (Rp(pp) > 16) throw Error(Ip + Rp(pp));
        if (!pp.s) return new jp(Tp);
        for (null == op ? (Dp = !1, ap = qp) : ap = op, Op = new jp(.03125); pp.abs().gte(.1);) pp = pp.times(Op), lp += 5;
        for (ap += Math.log(bp(2, lp)) / Math.LN10 * 2 + 5 | 0, gp = Zp = zp = new jp(Tp), jp.precision = ap;;) {
          if (Zp = Jp(Zp.times(pp), ap), gp = gp.times(++Bp), Vp((Op = zp.plus(vp(Zp, gp, ap))).d).slice(0, ap) === Vp(zp.d).slice(0, ap)) {
            for (; lp--;) zp = Jp(zp.times(zp), ap);
            return jp.precision = qp, null == op ? (Dp = !0, Jp(zp, qp)) : zp
          }
          zp = Op
        }
      }

      function Rp(pp) {
        for (var op = 7 * pp.e, gp = pp.d[0]; gp >= 10; gp /= 10) op++;
        return op
      }

      function Fp(pp, op, gp) {
        if (op > pp.LN10.sd()) throw Dp = !0, gp && (pp.precision = gp), Error(ap + "LN10 precision limit exceeded");
        return Jp(new pp(pp.LN10), op)
      }

      function Ap(pp) {
        for (var op = ""; pp--;) op += "0";
        return op
      }

      function yp(pp, op) {
        var gp, Zp, zp, Op, Bp, Ip, lp, bp, jp, qp = 1,
          Cp = pp,
          ip = Cp.d,
          Up = Cp.constructor,
          rp = Up.precision;
        if (Cp.s < 1) throw Error(ap + (Cp.s ? "NaN" : "-Infinity"));
        if (Cp.eq(Tp)) return new Up(0);
        if (null == op ? (Dp = !1, bp = rp) : bp = op, Cp.eq(10)) return null == op && (Dp = !0), Fp(Up, bp);
        if (bp += 10, Up.precision = bp, Zp = (gp = Vp(ip)).charAt(0), Op = Rp(Cp), !(Math.abs(Op) < 15e14)) return lp = Fp(Up, bp + 2, rp).times(Op + ""), Cp = yp(new Up(Zp + "." + gp.slice(1)), bp - 10).plus(lp), Up.precision = rp, null == op ? (Dp = !0, Jp(Cp, rp)) : Cp;
        for (; Zp < 7 && 1 != Zp || 1 == Zp && gp.charAt(1) > 3;) Zp = (gp = Vp((Cp = Cp.times(pp)).d)).charAt(0), qp++;
        for (Op = Rp(Cp), Zp > 1 ? (Cp = new Up("0." + gp), Op++) : Cp = new Up(Zp + "." + gp.slice(1)), Ip = Bp = Cp = vp(Cp.minus(Tp), Cp.plus(Tp), bp), jp = Jp(Cp.times(Cp), bp), zp = 3;;) {
          if (Bp = Jp(Bp.times(jp), bp), Vp((lp = Ip.plus(vp(Bp, new Up(zp), bp))).d).slice(0, bp) === Vp(Ip.d).slice(0, bp)) return Ip = Ip.times(2), 0 !== Op && (Ip = Ip.plus(Fp(Up, bp + 2, rp).times(Op + ""))), Ip = vp(Ip, new Up(qp), bp), Up.precision = rp, null == op ? (Dp = !0, Jp(Ip, rp)) : Ip;
          Ip = lp, zp += 2
        }
      }

      function sp(pp, op) {
        var gp, Zp, Tp;
        for ((gp = op.indexOf(".")) > -1 && (op = op.replace(".", "")), (Zp = op.search(/e/i)) > 0 ? (gp < 0 && (gp = Zp), gp += +op.slice(Zp + 1), op = op.substring(0, Zp)) : gp < 0 && (gp = op.length), Zp = 0; 48 === op.charCodeAt(Zp);) ++Zp;
        for (Tp = op.length; 48 === op.charCodeAt(Tp - 1);) --Tp;
        if (op = op.slice(Zp, Tp)) {
          if (Tp -= Zp, gp = gp - Zp - 1, pp.e = lp(gp / 7), pp.d = [], Zp = (gp + 1) % 7, gp < 0 && (Zp += 7), Zp < Tp) {
            for (Zp && pp.d.push(+op.slice(0, Zp)), Tp -= 7; Zp < Tp;) pp.d.push(+op.slice(Zp, Zp += 7));
            Zp = 7 - (op = op.slice(Zp)).length
          } else Zp -= Tp;
          for (; Zp--;) op += "0";
          if (pp.d.push(+op), Dp && (pp.e > ip || pp.e < -ip)) throw Error(Ip + gp)
        } else pp.s = 0, pp.e = 0, pp.d = [0];
        return pp
      }

      function Jp(pp, op, gp) {
        var Zp, Tp, zp, Op, ap, Bp, jp, Cp, Up = pp.d;
        for (Op = 1, zp = Up[0]; zp >= 10; zp /= 10) Op++;
        if ((Zp = op - Op) < 0) Zp += 7, Tp = op, jp = Up[Cp = 0];
        else {
          if ((Cp = Math.ceil((Zp + 1) / 7)) >= (zp = Up.length)) return pp;
          for (jp = zp = Up[Cp], Op = 1; zp >= 10; zp /= 10) Op++;
          Tp = (Zp %= 7) - 7 + Op
        }
        if (void 0 !== gp && (ap = jp / (zp = bp(10, Op - Tp - 1)) % 10 | 0, Bp = op < 0 || void 0 !== Up[Cp + 1] || jp % zp, Bp = gp < 4 ? (ap || Bp) && (0 == gp || gp == (pp.s < 0 ? 3 : 2)) : ap > 5 || 5 == ap && (4 == gp || Bp || 6 == gp && (Zp > 0 ? Tp > 0 ? jp / bp(10, Op - Tp) : 0 : Up[Cp - 1]) % 10 & 1 || gp == (pp.s < 0 ? 8 : 7))), op < 1 || !Up[0]) return Bp ? (zp = Rp(pp), Up.length = 1, op = op - zp - 1, Up[0] = bp(10, (7 - op % 7) % 7), pp.e = lp(-op / 7) || 0) : (Up.length = 1, Up[0] = pp.e = pp.s = 0), pp;
        if (0 == Zp ? (Up.length = Cp, zp = 1, Cp--) : (Up.length = Cp + 1, zp = bp(10, 7 - Zp), Up[Cp] = Tp > 0 ? (jp / bp(10, Op - Tp) % bp(10, Tp) | 0) * zp : 0), Bp)
          for (;;) {
            if (0 == Cp) {
              (Up[0] += zp) == qp && (Up[0] = 1, ++pp.e);
              break
            }
            if (Up[Cp] += zp, Up[Cp] != qp) break;
            Up[Cp--] = 0, zp = 1
          }
        for (Zp = Up.length; 0 === Up[--Zp];) Up.pop();
        if (Dp && (pp.e > ip || pp.e < -ip)) throw Error(Ip + Rp(pp));
        return pp
      }

      function Lp(pp, op) {
        var gp, Zp, Tp, zp, Op, ap, Bp, Ip, lp, bp, jp = pp.constructor,
          Cp = jp.precision;
        if (!pp.s || !op.s) return op.s ? op.s = -op.s : op = new jp(pp), Dp ? Jp(op, Cp) : op;
        if (Bp = pp.d, bp = op.d, Zp = op.e, Ip = pp.e, Bp = Bp.slice(), Op = Ip - Zp) {
          for ((lp = Op < 0) ? (gp = Bp, Op = -Op, ap = bp.length) : (gp = bp, Zp = Ip, ap = Bp.length), Op > (Tp = Math.max(Math.ceil(Cp / 7), ap) + 2) && (Op = Tp, gp.length = 1), gp.reverse(), Tp = Op; Tp--;) gp.push(0);
          gp.reverse()
        } else {
          for ((lp = (Tp = Bp.length) < (ap = bp.length)) && (ap = Tp), Tp = 0; Tp < ap; Tp++)
            if (Bp[Tp] != bp[Tp]) {
              lp = Bp[Tp] < bp[Tp];
              break
            } Op = 0
        }
        for (lp && (gp = Bp, Bp = bp, bp = gp, op.s = -op.s), ap = Bp.length, Tp = bp.length - ap; Tp > 0; --Tp) Bp[ap++] = 0;
        for (Tp = bp.length; Tp > Op;) {
          if (Bp[--Tp] < bp[Tp]) {
            for (zp = Tp; zp && 0 === Bp[--zp];) Bp[zp] = qp - 1;
            --Bp[zp], Bp[Tp] += qp
          }
          Bp[Tp] -= bp[Tp]
        }
        for (; 0 === Bp[--ap];) Bp.pop();
        for (; 0 === Bp[0]; Bp.shift()) --Zp;
        return Bp[0] ? (op.d = Bp, op.e = Zp, Dp ? Jp(op, Cp) : op) : new jp(0)
      }

      function kp(pp, op, gp) {
        var Zp, Tp = Rp(pp),
          zp = Vp(pp.d),
          Op = zp.length;
        return op ? (gp && (Zp = gp - Op) > 0 ? zp = zp.charAt(0) + "." + zp.slice(1) + Ap(Zp) : Op > 1 && (zp = zp.charAt(0) + "." + zp.slice(1)), zp = zp + (Tp < 0 ? "e" : "e+") + Tp) : Tp < 0 ? (zp = "0." + Ap(-Tp - 1) + zp, gp && (Zp = gp - Op) > 0 && (zp += Ap(Zp))) : Tp >= Op ? (zp += Ap(Tp + 1 - Op), gp && (Zp = gp - Tp - 1) > 0 && (zp = zp + "." + Ap(Zp))) : ((Zp = Tp + 1) < Op && (zp = zp.slice(0, Zp) + "." + zp.slice(Zp)), gp && (Zp = gp - Op) > 0 && (Tp + 1 === Op && (zp += "."), zp += Ap(Zp))), pp.s < 0 ? "-" + zp : zp
      }

      function Mp(pp, op) {
        if (pp.length > op) return pp.length = op, !0
      }

      function np(pp) {
        if (!pp || "object" !== typeof pp) throw Error(ap + "Object expected");
        var op, gp, Zp, Tp = ["precision", 1, zp, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (op = 0; op < Tp.length; op += 3)
          if (void 0 !== (Zp = pp[gp = Tp[op]])) {
            if (!(lp(Zp) === Zp && Zp >= Tp[op + 1] && Zp <= Tp[op + 2])) throw Error(Bp + gp + ": " + Zp);
            this[gp] = Zp
          } if (void 0 !== (Zp = pp[gp = "LN10"])) {
          if (Zp != Math.LN10) throw Error(Bp + gp + ": " + Zp);
          this[gp] = new this(Zp)
        }
        return this
      }
      Op = function pp(op) {
        var gp, Zp, Tp;

        function zp(pp) {
          var op = this;
          if (!(op instanceof zp)) return new zp(pp);
          if (op.constructor = zp, pp instanceof zp) return op.s = pp.s, op.e = pp.e, void(op.d = (pp = pp.d) ? pp.slice() : pp);
          if ("number" === typeof pp) {
            if (0 * pp !== 0) throw Error(Bp + pp);
            if (pp > 0) op.s = 1;
            else {
              if (!(pp < 0)) return op.s = 0, op.e = 0, void(op.d = [0]);
              pp = -pp, op.s = -1
            }
            return pp === ~~pp && pp < 1e7 ? (op.e = 0, void(op.d = [pp])) : sp(op, pp.toString())
          }
          if ("string" !== typeof pp) throw Error(Bp + pp);
          if (45 === pp.charCodeAt(0) ? (pp = pp.slice(1), op.s = -1) : op.s = 1, !jp.test(pp)) throw Error(Bp + pp);
          sp(op, pp)
        }
        if (zp.prototype = Up, zp.ROUND_UP = 0, zp.ROUND_DOWN = 1, zp.ROUND_CEIL = 2, zp.ROUND_FLOOR = 3, zp.ROUND_HALF_UP = 4, zp.ROUND_HALF_DOWN = 5, zp.ROUND_HALF_EVEN = 6, zp.ROUND_HALF_CEIL = 7, zp.ROUND_HALF_FLOOR = 8, zp.clone = pp, zp.config = zp.set = np, void 0 === op && (op = {}), op)
          for (Tp = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], gp = 0; gp < Tp.length;) op.hasOwnProperty(Zp = Tp[gp++]) || (op[Zp] = this[Zp]);
        return zp.config(op), zp
      }(Op), Op.default = Op.Decimal = Op, Tp = new Op(1), void 0 === (Zp = function() {
        return Op
      }.call(op, gp, op, pp)) || (pp.exports = Zp)
    }()
  },
  8417: (pp, op, gp) => {
    var Zp = gp(7879)(gp(7714), "DataView");
    pp.exports = Zp
  },
  7865: (pp, op, gp) => {
    var Zp = gp(7867),
      Tp = gp(7908),
      zp = gp(7911),
      Op = gp(7918),
      Dp = gp(7926);

    function ap(pp) {
      var op = -1,
        gp = null == pp ? 0 : pp.length;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }
    ap.prototype.clear = Zp, ap.prototype.delete = Tp, ap.prototype.get = zp, ap.prototype.has = Op, ap.prototype.set = Dp, pp.exports = ap
  },
  7933: (pp, op, gp) => {
    var Zp = gp(7939),
      Tp = gp(7947),
      zp = gp(7969),
      Op = gp(7971),
      Dp = gp(7974);

    function ap(pp) {
      var op = -1,
        gp = null == pp ? 0 : pp.length;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }
    ap.prototype.clear = Zp, ap.prototype.delete = Tp, ap.prototype.get = zp, ap.prototype.has = Op, ap.prototype.set = Dp, pp.exports = ap
  },
  7977: (pp, op, gp) => {
    var Zp = gp(7879)(gp(7714), "Map");
    pp.exports = Zp
  },
  7850: (pp, op, gp) => {
    var Zp = gp(7858),
      Tp = gp(7986),
      zp = gp(8004),
      Op = gp(8008),
      Dp = gp(8011);

    function ap(pp) {
      var op = -1,
        gp = null == pp ? 0 : pp.length;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }
    ap.prototype.clear = Zp, ap.prototype.delete = Tp, ap.prototype.get = zp, ap.prototype.has = Op, ap.prototype.set = Dp, pp.exports = ap
  },
  8419: (pp, op, gp) => {
    var Zp = gp(7879)(gp(7714), "Promise");
    pp.exports = Zp
  },
  8428: (pp, op, gp) => {
    var Zp = gp(7879)(gp(7714), "Set");
    pp.exports = Zp
  },
  8244: (pp, op, gp) => {
    var Zp = gp(7850),
      Tp = gp(8253),
      zp = gp(8255);

    function Op(pp) {
      var op = -1,
        gp = null == pp ? 0 : pp.length;
      for (this.__data__ = new Zp; ++op < gp;) this.add(pp[op])
    }
    Op.prototype.add = Op.prototype.push = Tp, Op.prototype.has = zp, pp.exports = Op
  },
  8192: (pp, op, gp) => {
    var Zp = gp(7933),
      Tp = gp(8194),
      zp = gp(8201),
      Op = gp(8209),
      Dp = gp(8215),
      ap = gp(8224);

    function Bp(pp) {
      var op = this.__data__ = new Zp(pp);
      this.size = op.size
    }
    Bp.prototype.clear = Tp, Bp.prototype.delete = zp, Bp.prototype.get = Op, Bp.prototype.has = Dp, Bp.prototype.set = ap, pp.exports = Bp
  },
  7749: (pp, op, gp) => {
    var Zp = gp(7714).Symbol;
    pp.exports = Zp
  },
  8275: (pp, op, gp) => {
    var Zp = gp(7714).Uint8Array;
    pp.exports = Zp
  },
  8437: (pp, op, gp) => {
    var Zp = gp(7879)(gp(7714), "WeakMap");
    pp.exports = Zp
  },
  8550: pp => {
    pp.exports = function(pp, op, gp) {
      switch (gp.length) {
        case 0:
          return pp.call(op);
        case 1:
          return pp.call(op, gp[0]);
        case 2:
          return pp.call(op, gp[0], gp[1]);
        case 3:
          return pp.call(op, gp[0], gp[1], gp[2])
      }
      return pp.apply(op, gp)
    }
  },
  8874: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = null == pp ? 0 : pp.length; ++gp < Zp;)
        if (!op(pp[gp], gp, pp)) return !1;
      return !0
    }
  },
  8319: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = null == pp ? 0 : pp.length, Tp = 0, zp = []; ++gp < Zp;) {
        var Op = pp[gp];
        op(Op, gp, pp) && (zp[Tp++] = Op)
      }
      return zp
    }
  },
  8624: (pp, op, gp) => {
    var Zp = gp(8628);
    pp.exports = function(pp, op) {
      return !!(null == pp ? 0 : pp.length) && Zp(pp, op, 0) > -1
    }
  },
  8646: pp => {
    pp.exports = function(pp, op, gp) {
      for (var Zp = -1, Tp = null == pp ? 0 : pp.length; ++Zp < Tp;)
        if (gp(op, pp[Zp])) return !0;
      return !1
    }
  },
  8337: (pp, op, gp) => {
    var Zp = gp(8345),
      Tp = gp(8161),
      zp = gp(7791),
      Op = gp(8353),
      Dp = gp(8129),
      ap = gp(8364),
      Bp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp, op) {
      var gp = zp(pp),
        Ip = !gp && Tp(pp),
        lp = !gp && !Ip && Op(pp),
        bp = !gp && !Ip && !lp && ap(pp),
        jp = gp || Ip || lp || bp,
        qp = jp ? Zp(pp.length, String) : [],
        Cp = qp.length;
      for (var ip in pp) !op && !Bp.call(pp, ip) || jp && ("length" == ip || lp && ("offset" == ip || "parent" == ip) || bp && ("buffer" == ip || "byteLength" == ip || "byteOffset" == ip) || Dp(ip, Cp)) || qp.push(ip);
      return qp
    }
  },
  8026: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = null == pp ? 0 : pp.length, Tp = Array(Zp); ++gp < Zp;) Tp[gp] = op(pp[gp], gp, pp);
      return Tp
    }
  },
  8149: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = op.length, Tp = pp.length; ++gp < Zp;) pp[Tp + gp] = op[gp];
      return pp
    }
  },
  8258: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = null == pp ? 0 : pp.length; ++gp < Zp;)
        if (op(pp[gp], gp, pp)) return !0;
      return !1
    }
  },
  8710: pp => {
    pp.exports = function(pp) {
      return pp.split("")
    }
  },
  7955: (pp, op, gp) => {
    var Zp = gp(7964);
    pp.exports = function(pp, op) {
      for (var gp = pp.length; gp--;)
        if (Zp(pp[gp][0], op)) return gp;
      return -1
    }
  },
  8856: (pp, op, gp) => {
    var Zp = gp(8565);
    pp.exports = function(pp, op, gp) {
      "__proto__" == op && Zp ? Zp(pp, op, {
        configurable: !0,
        enumerable: !0,
        value: gp,
        writable: !0
      }) : pp[op] = gp
    }
  },
  8499: (pp, op, gp) => {
    var Zp = gp(8504),
      Tp = gp(8523)(Zp);
    pp.exports = Tp
  },
  8877: (pp, op, gp) => {
    var Zp = gp(8499);
    pp.exports = function(pp, op) {
      var gp = !0;
      return Zp(pp, (function(pp, Zp, Tp) {
        return gp = !!op(pp, Zp, Tp)
      })), gp
    }
  },
  8781: (pp, op, gp) => {
    var Zp = gp(7739);
    pp.exports = function(pp, op, gp) {
      for (var Tp = -1, zp = pp.length; ++Tp < zp;) {
        var Op = pp[Tp],
          Dp = op(Op);
        if (null != Dp && (void 0 === ap ? Dp === Dp && !Zp(Dp) : gp(Dp, ap))) var ap = Dp,
          Bp = Op
      }
      return Bp
    }
  },
  8636: pp => {
    pp.exports = function(pp, op, gp, Zp) {
      for (var Tp = pp.length, zp = gp + (Zp ? 1 : -1); Zp ? zp-- : ++zp < Tp;)
        if (op(pp[zp], zp, pp)) return zp;
      return -1
    }
  },
  8145: (pp, op, gp) => {
    var Zp = gp(8149),
      Tp = gp(8157);
    pp.exports = function pp(op, gp, zp, Op, Dp) {
      var ap = -1,
        Bp = op.length;
      for (zp || (zp = Tp), Dp || (Dp = []); ++ap < Bp;) {
        var Ip = op[ap];
        gp > 0 && zp(Ip) ? gp > 1 ? pp(Ip, gp - 1, zp, Op, Dp) : Zp(Dp, Ip) : Op || (Dp[Dp.length] = Ip)
      }
      return Dp
    }
  },
  8511: (pp, op, gp) => {
    var Zp = gp(8518)();
    pp.exports = Zp
  },
  8504: (pp, op, gp) => {
    var Zp = gp(8511),
      Tp = gp(8331);
    pp.exports = function(pp, op) {
      return pp && Zp(pp, op, Tp)
    }
  },
  7814: (pp, op, gp) => {
    var Zp = gp(7818),
      Tp = gp(8030);
    pp.exports = function(pp, op) {
      for (var gp = 0, zp = (op = Zp(op, pp)).length; null != pp && gp < zp;) pp = pp[Tp(op[gp++])];
      return gp && gp == zp ? pp : void 0
    }
  },
  8309: (pp, op, gp) => {
    var Zp = gp(8149),
      Tp = gp(7791);
    pp.exports = function(pp, op, gp) {
      var zp = op(pp);
      return Tp(pp) ? zp : Zp(zp, gp(pp))
    }
  },
  7745: (pp, op, gp) => {
    var Zp = gp(7749),
      Tp = gp(7753),
      zp = gp(7762),
      Op = Zp ? Zp.toStringTag : void 0;
    pp.exports = function(pp) {
      return null == pp ? void 0 === pp ? "[object Undefined]" : "[object Null]" : Op && Op in Object(pp) ? Tp(pp) : zp(pp)
    }
  },
  8787: pp => {
    pp.exports = function(pp, op) {
      return pp > op
    }
  },
  8470: pp => {
    pp.exports = function(pp, op) {
      return null != pp && op in Object(pp)
    }
  },
  8628: (pp, op, gp) => {
    var Zp = gp(8636),
      Tp = gp(8638),
      zp = gp(8642);
    pp.exports = function(pp, op, gp) {
      return op === op ? zp(pp, op, gp) : Zp(pp, Tp, gp)
    }
  },
  8163: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7767);
    pp.exports = function(pp) {
      return Tp(pp) && "[object Arguments]" == Zp(pp)
    }
  },
  8231: (pp, op, gp) => {
    var Zp = gp(8239),
      Tp = gp(7767);
    pp.exports = function pp(op, gp, zp, Op, Dp) {
      return op === gp || (null == op || null == gp || !Tp(op) && !Tp(gp) ? op !== op && gp !== gp : Zp(op, gp, zp, Op, pp, Dp))
    }
  },
  8239: (pp, op, gp) => {
    var Zp = gp(8192),
      Tp = gp(8241),
      zp = gp(8268),
      Op = gp(8295),
      Dp = gp(8411),
      ap = gp(7791),
      Bp = gp(8353),
      Ip = gp(8364),
      lp = "[object Arguments]",
      bp = "[object Array]",
      jp = "[object Object]",
      qp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp, op, gp, Cp, ip, Up) {
      var rp = ap(pp),
        dp = ap(op),
        Vp = rp ? bp : Dp(pp),
        vp = dp ? bp : Dp(op),
        Sp = (Vp = Vp == lp ? jp : Vp) == jp,
        Rp = (vp = vp == lp ? jp : vp) == jp,
        Fp = Vp == vp;
      if (Fp && Bp(pp)) {
        if (!Bp(op)) return !1;
        rp = !0, Sp = !1
      }
      if (Fp && !Sp) return Up || (Up = new Zp), rp || Ip(pp) ? Tp(pp, op, gp, Cp, ip, Up) : zp(pp, op, Vp, gp, Cp, ip, Up);
      if (!(1 & gp)) {
        var Ap = Sp && qp.call(pp, "__wrapped__"),
          yp = Rp && qp.call(op, "__wrapped__");
        if (Ap || yp) {
          var sp = Ap ? pp.value() : pp,
            Jp = yp ? op.value() : op;
          return Up || (Up = new Zp), ip(sp, Jp, gp, Cp, Up)
        }
      }
      return !!Fp && (Up || (Up = new Zp), Op(pp, op, gp, Cp, ip, Up))
    }
  },
  8190: (pp, op, gp) => {
    var Zp = gp(8192),
      Tp = gp(8231);
    pp.exports = function(pp, op, gp, zp) {
      var Op = gp.length,
        Dp = Op,
        ap = !zp;
      if (null == pp) return !Dp;
      for (pp = Object(pp); Op--;) {
        var Bp = gp[Op];
        if (ap && Bp[2] ? Bp[1] !== pp[Bp[0]] : !(Bp[0] in pp)) return !1
      }
      for (; ++Op < Dp;) {
        var Ip = (Bp = gp[Op])[0],
          lp = pp[Ip],
          bp = Bp[1];
        if (ap && Bp[2]) {
          if (void 0 === lp && !(Ip in pp)) return !1
        } else {
          var jp = new Zp;
          if (zp) var qp = zp(lp, bp, Ip, pp, op, jp);
          if (!(void 0 === qp ? Tp(bp, lp, 3, zp, jp) : qp)) return !1
        }
      }
      return !0
    }
  },
  8638: pp => {
    pp.exports = function(pp) {
      return pp !== pp
    }
  },
  7885: (pp, op, gp) => {
    var Zp = gp(7889),
      Tp = gp(7892),
      zp = gp(7701),
      Op = gp(7901),
      Dp = /^\[object .+?Constructor\]$/,
      ap = Function.prototype,
      Bp = Object.prototype,
      Ip = ap.toString,
      lp = Bp.hasOwnProperty,
      bp = RegExp("^" + Ip.call(lp).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    pp.exports = function(pp) {
      return !(!zp(pp) || Tp(pp)) && (Zp(pp) ? bp : Dp).test(Op(pp))
    }
  },
  8372: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(8120),
      zp = gp(7767),
      Op = {};
    Op["[object Float32Array]"] = Op["[object Float64Array]"] = Op["[object Int8Array]"] = Op["[object Int16Array]"] = Op["[object Int32Array]"] = Op["[object Uint8Array]"] = Op["[object Uint8ClampedArray]"] = Op["[object Uint16Array]"] = Op["[object Uint32Array]"] = !0, Op["[object Arguments]"] = Op["[object Array]"] = Op["[object ArrayBuffer]"] = Op["[object Boolean]"] = Op["[object DataView]"] = Op["[object Date]"] = Op["[object Error]"] = Op["[object Function]"] = Op["[object Map]"] = Op["[object Number]"] = Op["[object Object]"] = Op["[object RegExp]"] = Op["[object Set]"] = Op["[object String]"] = Op["[object WeakMap]"] = !1, pp.exports = function(pp) {
      return zp(pp) && Tp(pp.length) && !!Op[Zp(pp)]
    }
  },
  8174: (pp, op, gp) => {
    var Zp = gp(8183),
      Tp = gp(8458),
      zp = gp(8477),
      Op = gp(7791),
      Dp = gp(8482);
    pp.exports = function(pp) {
      return "function" == typeof pp ? pp : null == pp ? zp : "object" == typeof pp ? Op(pp) ? Tp(pp[0], pp[1]) : Zp(pp) : Dp(pp)
    }
  },
  8392: (pp, op, gp) => {
    var Zp = gp(8394),
      Tp = gp(8403),
      zp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp) {
      if (!Zp(pp)) return Tp(pp);
      var op = [];
      for (var gp in Object(pp)) zp.call(pp, gp) && "constructor" != gp && op.push(gp);
      return op
    }
  },
  8795: pp => {
    pp.exports = function(pp, op) {
      return pp < op
    }
  },
  8497: (pp, op, gp) => {
    var Zp = gp(8499),
      Tp = gp(8115);
    pp.exports = function(pp, op) {
      var gp = -1,
        zp = Tp(pp) ? Array(pp.length) : [];
      return Zp(pp, (function(pp, Zp, Tp) {
        zp[++gp] = op(pp, Zp, Tp)
      })), zp
    }
  },
  8183: (pp, op, gp) => {
    var Zp = gp(8190),
      Tp = gp(8443),
      zp = gp(8453);
    pp.exports = function(pp) {
      var op = Tp(pp);
      return 1 == op.length && op[0][2] ? zp(op[0][0], op[0][1]) : function(gp) {
        return gp === pp || Zp(gp, pp, op)
      }
    }
  },
  8458: (pp, op, gp) => {
    var Zp = gp(8231),
      Tp = gp(7808),
      zp = gp(8462),
      Op = gp(7823),
      Dp = gp(8445),
      ap = gp(8453),
      Bp = gp(8030);
    pp.exports = function(pp, op) {
      return Op(pp) && Dp(op) ? ap(Bp(pp), op) : function(gp) {
        var Op = Tp(gp, pp);
        return void 0 === Op && Op === op ? zp(gp, pp) : Zp(op, Op, 3)
      }
    }
  },
  8169: (pp, op, gp) => {
    var Zp = gp(8026),
      Tp = gp(7814),
      zp = gp(8174),
      Op = gp(8497),
      Dp = gp(8527),
      ap = gp(8380),
      Bp = gp(8534),
      Ip = gp(8477),
      lp = gp(7791);
    pp.exports = function(pp, op, gp) {
      op = op.length ? Zp(op, (function(pp) {
        return lp(pp) ? function(op) {
          return Tp(op, 1 === pp.length ? pp[0] : pp)
        } : pp
      })) : [Ip];
      var bp = -1;
      op = Zp(op, ap(zp));
      var jp = Op(pp, (function(pp, gp, Tp) {
        return {
          criteria: Zp(op, (function(op) {
            return op(pp)
          })),
          index: ++bp,
          value: pp
        }
      }));
      return Dp(jp, (function(pp, op) {
        return Bp(pp, op, gp)
      }))
    }
  },
  8489: pp => {
    pp.exports = function(pp) {
      return function(op) {
        return null == op ? void 0 : op[pp]
      }
    }
  },
  8492: (pp, op, gp) => {
    var Zp = gp(7814);
    pp.exports = function(pp) {
      return function(op) {
        return Zp(op, pp)
      }
    }
  },
  8108: pp => {
    var op = Math.ceil,
      gp = Math.max;
    pp.exports = function(pp, Zp, Tp, zp) {
      for (var Op = -1, Dp = gp(op((Zp - pp) / (Tp || 1)), 0), ap = Array(Dp); Dp--;) ap[zp ? Dp : ++Op] = pp, pp += Tp;
      return ap
    }
  },
  8542: (pp, op, gp) => {
    var Zp = gp(8477),
      Tp = gp(8544),
      zp = gp(8554);
    pp.exports = function(pp, op) {
      return zp(Tp(pp, op, Zp), pp + "")
    }
  },
  8557: (pp, op, gp) => {
    var Zp = gp(8559),
      Tp = gp(8565),
      zp = gp(8477),
      Op = Tp ? function(pp, op) {
        return Tp(pp, "toString", {
          configurable: !0,
          enumerable: !1,
          value: Zp(op),
          writable: !0
        })
      } : zp;
    pp.exports = Op
  },
  8692: pp => {
    pp.exports = function(pp, op, gp) {
      var Zp = -1,
        Tp = pp.length;
      op < 0 && (op = -op > Tp ? 0 : Tp + op), (gp = gp > Tp ? Tp : gp) < 0 && (gp += Tp), Tp = op > gp ? 0 : gp - op >>> 0, op >>>= 0;
      for (var zp = Array(Tp); ++Zp < Tp;) zp[Zp] = pp[Zp + op];
      return zp
    }
  },
  8930: (pp, op, gp) => {
    var Zp = gp(8499);
    pp.exports = function(pp, op) {
      var gp;
      return Zp(pp, (function(pp, Zp, Tp) {
        return !(gp = op(pp, Zp, Tp))
      })), !!gp
    }
  },
  8527: pp => {
    pp.exports = function(pp, op) {
      var gp = pp.length;
      for (pp.sort(op); gp--;) pp[gp] = pp[gp].value;
      return pp
    }
  },
  8345: pp => {
    pp.exports = function(pp, op) {
      for (var gp = -1, Zp = Array(pp); ++gp < pp;) Zp[gp] = op(gp);
      return Zp
    }
  },
  8018: (pp, op, gp) => {
    var Zp = gp(7749),
      Tp = gp(8026),
      zp = gp(7791),
      Op = gp(7739),
      Dp = Zp ? Zp.prototype : void 0,
      ap = Dp ? Dp.toString : void 0;
    pp.exports = function pp(op) {
      if ("string" == typeof op) return op;
      if (zp(op)) return Tp(op, pp) + "";
      if (Op(op)) return ap ? ap.call(op) : "";
      var gp = op + "";
      return "0" == gp && 1 / op == -1 / 0 ? "-0" : gp
    }
  },
  7728: (pp, op, gp) => {
    var Zp = gp(7736),
      Tp = /^\s+/;
    pp.exports = function(pp) {
      return pp ? pp.slice(0, Zp(pp) + 1).replace(Tp, "") : pp
    }
  },
  8380: pp => {
    pp.exports = function(pp) {
      return function(op) {
        return pp(op)
      }
    }
  },
  8615: (pp, op, gp) => {
    var Zp = gp(8244),
      Tp = gp(8624),
      zp = gp(8646),
      Op = gp(8261),
      Dp = gp(8652),
      ap = gp(8290);
    pp.exports = function(pp, op, gp) {
      var Bp = -1,
        Ip = Tp,
        lp = pp.length,
        bp = !0,
        jp = [],
        qp = jp;
      if (gp) bp = !1, Ip = zp;
      else if (lp >= 200) {
        var Cp = op ? null : Dp(pp);
        if (Cp) return ap(Cp);
        bp = !1, Ip = Op, qp = new Zp
      } else qp = op ? [] : jp;
      pp: for (; ++Bp < lp;) {
        var ip = pp[Bp],
          Up = op ? op(ip) : ip;
        if (ip = gp || 0 !== ip ? ip : 0, bp && Up === Up) {
          for (var rp = qp.length; rp--;)
            if (qp[rp] === Up) continue pp;
          op && qp.push(Up), jp.push(ip)
        } else Ip(qp, Up, gp) || (qp !== jp && qp.push(Up), jp.push(ip))
      }
      return jp
    }
  },
  8261: pp => {
    pp.exports = function(pp, op) {
      return pp.has(op)
    }
  },
  7818: (pp, op, gp) => {
    var Zp = gp(7791),
      Tp = gp(7823),
      zp = gp(7831),
      Op = gp(8014);
    pp.exports = function(pp, op) {
      return Zp(pp) ? pp : Tp(pp, op) ? [pp] : zp(Op(pp))
    }
  },
  8686: (pp, op, gp) => {
    var Zp = gp(8692);
    pp.exports = function(pp, op, gp) {
      var Tp = pp.length;
      return gp = void 0 === gp ? Tp : gp, !op && gp >= Tp ? pp : Zp(pp, op, gp)
    }
  },
  8537: (pp, op, gp) => {
    var Zp = gp(7739);
    pp.exports = function(pp, op) {
      if (pp !== op) {
        var gp = void 0 !== pp,
          Tp = null === pp,
          zp = pp === pp,
          Op = Zp(pp),
          Dp = void 0 !== op,
          ap = null === op,
          Bp = op === op,
          Ip = Zp(op);
        if (!ap && !Ip && !Op && pp > op || Op && Dp && Bp && !ap && !Ip || Tp && Dp && Bp || !gp && Bp || !zp) return 1;
        if (!Tp && !Op && !Ip && pp < op || Ip && gp && zp && !Tp && !Op || ap && gp && zp || !Dp && zp || !Bp) return -1
      }
      return 0
    }
  },
  8534: (pp, op, gp) => {
    var Zp = gp(8537);
    pp.exports = function(pp, op, gp) {
      for (var Tp = -1, zp = pp.criteria, Op = op.criteria, Dp = zp.length, ap = gp.length; ++Tp < Dp;) {
        var Bp = Zp(zp[Tp], Op[Tp]);
        if (Bp) return Tp >= ap ? Bp : Bp * ("desc" == gp[Tp] ? -1 : 1)
      }
      return pp.index - op.index
    }
  },
  7898: (pp, op, gp) => {
    var Zp = gp(7714)["__core-js_shared__"];
    pp.exports = Zp
  },
  8523: (pp, op, gp) => {
    var Zp = gp(8115);
    pp.exports = function(pp, op) {
      return function(gp, Tp) {
        if (null == gp) return gp;
        if (!Zp(gp)) return pp(gp, Tp);
        for (var zp = gp.length, Op = op ? zp : -1, Dp = Object(gp);
          (op ? Op-- : ++Op < zp) && !1 !== Tp(Dp[Op], Op, Dp););
        return gp
      }
    }
  },
  8518: pp => {
    pp.exports = function(pp) {
      return function(op, gp, Zp) {
        for (var Tp = -1, zp = Object(op), Op = Zp(op), Dp = Op.length; Dp--;) {
          var ap = Op[pp ? Dp : ++Tp];
          if (!1 === gp(zp[ap], ap, zp)) break
        }
        return op
      }
    }
  },
  8680: (pp, op, gp) => {
    var Zp = gp(8686),
      Tp = gp(8699),
      zp = gp(8704),
      Op = gp(8014);
    pp.exports = function(pp) {
      return function(op) {
        op = Op(op);
        var gp = Tp(op) ? zp(op) : void 0,
          Dp = gp ? gp[0] : op.charAt(0),
          ap = gp ? Zp(gp, 1).join("") : op.slice(1);
        return Dp[pp]() + ap
      }
    }
  },
  8943: (pp, op, gp) => {
    var Zp = gp(8174),
      Tp = gp(8115),
      zp = gp(8331);
    pp.exports = function(pp) {
      return function(op, gp, Op) {
        var Dp = Object(op);
        if (!Tp(op)) {
          var ap = Zp(gp, 3);
          op = zp(op), gp = function(pp) {
            return ap(Dp[pp], pp, Dp)
          }
        }
        var Bp = pp(op, gp, Op);
        return Bp > -1 ? Dp[ap ? op[Bp] : Bp] : void 0
      }
    }
  },
  8104: (pp, op, gp) => {
    var Zp = gp(8108),
      Tp = gp(8112),
      zp = gp(8134);
    pp.exports = function(pp) {
      return function(op, gp, Op) {
        return Op && "number" != typeof Op && Tp(op, gp, Op) && (gp = Op = void 0), op = zp(op), void 0 === gp ? (gp = op, op = 0) : gp = zp(gp), Op = void 0 === Op ? op < gp ? 1 : -1 : zp(Op), Zp(op, gp, Op, pp)
      }
    }
  },
  8652: (pp, op, gp) => {
    var Zp = gp(8428),
      Tp = gp(8661),
      zp = gp(8290),
      Op = Zp && 1 / zp(new Zp([, -0]))[1] == 1 / 0 ? function(pp) {
        return new Zp(pp)
      } : Tp;
    pp.exports = Op
  },
  8565: (pp, op, gp) => {
    var Zp = gp(7879),
      Tp = function() {
        try {
          var pp = Zp(Object, "defineProperty");
          return pp({}, "", {}), pp
        } catch (op) {}
      }();
    pp.exports = Tp
  },
  8241: (pp, op, gp) => {
    var Zp = gp(8244),
      Tp = gp(8258),
      zp = gp(8261);
    pp.exports = function(pp, op, gp, Op, Dp, ap) {
      var Bp = 1 & gp,
        Ip = pp.length,
        lp = op.length;
      if (Ip != lp && !(Bp && lp > Ip)) return !1;
      var bp = ap.get(pp),
        jp = ap.get(op);
      if (bp && jp) return bp == op && jp == pp;
      var qp = -1,
        Cp = !0,
        ip = 2 & gp ? new Zp : void 0;
      for (ap.set(pp, op), ap.set(op, pp); ++qp < Ip;) {
        var Up = pp[qp],
          rp = op[qp];
        if (Op) var dp = Bp ? Op(rp, Up, qp, op, pp, ap) : Op(Up, rp, qp, pp, op, ap);
        if (void 0 !== dp) {
          if (dp) continue;
          Cp = !1;
          break
        }
        if (ip) {
          if (!Tp(op, (function(pp, op) {
              if (!zp(ip, op) && (Up === pp || Dp(Up, pp, gp, Op, ap))) return ip.push(op)
            }))) {
            Cp = !1;
            break
          }
        } else if (Up !== rp && !Dp(Up, rp, gp, Op, ap)) {
          Cp = !1;
          break
        }
      }
      return ap.delete(pp), ap.delete(op), Cp
    }
  },
  8268: (pp, op, gp) => {
    var Zp = gp(7749),
      Tp = gp(8275),
      zp = gp(7964),
      Op = gp(8241),
      Dp = gp(8284),
      ap = gp(8290),
      Bp = Zp ? Zp.prototype : void 0,
      Ip = Bp ? Bp.valueOf : void 0;
    pp.exports = function(pp, op, gp, Zp, Bp, lp, bp) {
      switch (gp) {
        case "[object DataView]":
          if (pp.byteLength != op.byteLength || pp.byteOffset != op.byteOffset) return !1;
          pp = pp.buffer, op = op.buffer;
        case "[object ArrayBuffer]":
          return !(pp.byteLength != op.byteLength || !lp(new Tp(pp), new Tp(op)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return zp(+pp, +op);
        case "[object Error]":
          return pp.name == op.name && pp.message == op.message;
        case "[object RegExp]":
        case "[object String]":
          return pp == op + "";
        case "[object Map]":
          var jp = Dp;
        case "[object Set]":
          var qp = 1 & Zp;
          if (jp || (jp = ap), pp.size != op.size && !qp) return !1;
          var Cp = bp.get(pp);
          if (Cp) return Cp == op;
          Zp |= 2, bp.set(pp, op);
          var ip = Op(jp(pp), jp(op), Zp, Bp, lp, bp);
          return bp.delete(pp), ip;
        case "[object Symbol]":
          if (Ip) return Ip.call(pp) == Ip.call(op)
      }
      return !1
    }
  },
  8295: (pp, op, gp) => {
    var Zp = gp(8303),
      Tp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp, op, gp, zp, Op, Dp) {
      var ap = 1 & gp,
        Bp = Zp(pp),
        Ip = Bp.length;
      if (Ip != Zp(op).length && !ap) return !1;
      for (var lp = Ip; lp--;) {
        var bp = Bp[lp];
        if (!(ap ? bp in op : Tp.call(op, bp))) return !1
      }
      var jp = Dp.get(pp),
        qp = Dp.get(op);
      if (jp && qp) return jp == op && qp == pp;
      var Cp = !0;
      Dp.set(pp, op), Dp.set(op, pp);
      for (var ip = ap; ++lp < Ip;) {
        var Up = pp[bp = Bp[lp]],
          rp = op[bp];
        if (zp) var dp = ap ? zp(rp, Up, bp, op, pp, Dp) : zp(Up, rp, bp, pp, op, Dp);
        if (!(void 0 === dp ? Up === rp || Op(Up, rp, gp, zp, Dp) : dp)) {
          Cp = !1;
          break
        }
        ip || (ip = "constructor" == bp)
      }
      if (Cp && !ip) {
        var Vp = pp.constructor,
          vp = op.constructor;
        Vp == vp || !("constructor" in pp) || !("constructor" in op) || "function" == typeof Vp && Vp instanceof Vp && "function" == typeof vp && vp instanceof vp || (Cp = !1)
      }
      return Dp.delete(pp), Dp.delete(op), Cp
    }
  },
  7719: (pp, op, gp) => {
    var Zp = "object" == typeof gp.g && gp.g && gp.g.Object === Object && gp.g;
    pp.exports = Zp
  },
  8303: (pp, op, gp) => {
    var Zp = gp(8309),
      Tp = gp(8317),
      zp = gp(8331);
    pp.exports = function(pp) {
      return Zp(pp, zp, Tp)
    }
  },
  7990: (pp, op, gp) => {
    var Zp = gp(7999);
    pp.exports = function(pp, op) {
      var gp = pp.__data__;
      return Zp(op) ? gp["string" == typeof op ? "string" : "hash"] : gp.map
    }
  },
  8443: (pp, op, gp) => {
    var Zp = gp(8445),
      Tp = gp(8331);
    pp.exports = function(pp) {
      for (var op = Tp(pp), gp = op.length; gp--;) {
        var zp = op[gp],
          Op = pp[zp];
        op[gp] = [zp, Op, Zp(Op)]
      }
      return op
    }
  },
  7879: (pp, op, gp) => {
    var Zp = gp(7885),
      Tp = gp(7906);
    pp.exports = function(pp, op) {
      var gp = Tp(pp, op);
      return Zp(gp) ? gp : void 0
    }
  },
  8909: (pp, op, gp) => {
    var Zp = gp(8407)(Object.getPrototypeOf, Object);
    pp.exports = Zp
  },
  7753: (pp, op, gp) => {
    var Zp = gp(7749),
      Tp = Object.prototype,
      zp = Tp.hasOwnProperty,
      Op = Tp.toString,
      Dp = Zp ? Zp.toStringTag : void 0;
    pp.exports = function(pp) {
      var op = zp.call(pp, Dp),
        gp = pp[Dp];
      try {
        pp[Dp] = void 0;
        var Zp = !0
      } catch (ap) {}
      var Tp = Op.call(pp);
      return Zp && (op ? pp[Dp] = gp : delete pp[Dp]), Tp
    }
  },
  8317: (pp, op, gp) => {
    var Zp = gp(8319),
      Tp = gp(8323),
      zp = Object.prototype.propertyIsEnumerable,
      Op = Object.getOwnPropertySymbols,
      Dp = Op ? function(pp) {
        return null == pp ? [] : (pp = Object(pp), Zp(Op(pp), (function(op) {
          return zp.call(pp, op)
        })))
      } : Tp;
    pp.exports = Dp
  },
  8411: (pp, op, gp) => {
    var Zp = gp(8417),
      Tp = gp(7977),
      zp = gp(8419),
      Op = gp(8428),
      Dp = gp(8437),
      ap = gp(7745),
      Bp = gp(7901),
      Ip = "[object Map]",
      lp = "[object Promise]",
      bp = "[object Set]",
      jp = "[object WeakMap]",
      qp = "[object DataView]",
      Cp = Bp(Zp),
      ip = Bp(Tp),
      Up = Bp(zp),
      rp = Bp(Op),
      dp = Bp(Dp),
      Vp = ap;
    (Zp && Vp(new Zp(new ArrayBuffer(1))) != qp || Tp && Vp(new Tp) != Ip || zp && Vp(zp.resolve()) != lp || Op && Vp(new Op) != bp || Dp && Vp(new Dp) != jp) && (Vp = function(pp) {
      var op = ap(pp),
        gp = "[object Object]" == op ? pp.constructor : void 0,
        Zp = gp ? Bp(gp) : "";
      if (Zp) switch (Zp) {
        case Cp:
          return qp;
        case ip:
          return Ip;
        case Up:
          return lp;
        case rp:
          return bp;
        case dp:
          return jp
      }
      return op
    }), pp.exports = Vp
  },
  7906: pp => {
    pp.exports = function(pp, op) {
      return null == pp ? void 0 : pp[op]
    }
  },
  8472: (pp, op, gp) => {
    var Zp = gp(7818),
      Tp = gp(8161),
      zp = gp(7791),
      Op = gp(8129),
      Dp = gp(8120),
      ap = gp(8030);
    pp.exports = function(pp, op, gp) {
      for (var Bp = -1, Ip = (op = Zp(op, pp)).length, lp = !1; ++Bp < Ip;) {
        var bp = ap(op[Bp]);
        if (!(lp = null != pp && gp(pp, bp))) break;
        pp = pp[bp]
      }
      return lp || ++Bp != Ip ? lp : !!(Ip = null == pp ? 0 : pp.length) && Dp(Ip) && Op(bp, Ip) && (zp(pp) || Tp(pp))
    }
  },
  8699: pp => {
    var op = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    pp.exports = function(pp) {
      return op.test(pp)
    }
  },
  7867: (pp, op, gp) => {
    var Zp = gp(7873);
    pp.exports = function() {
      this.__data__ = Zp ? Zp(null) : {}, this.size = 0
    }
  },
  7908: pp => {
    pp.exports = function(pp) {
      var op = this.has(pp) && delete this.__data__[pp];
      return this.size -= op ? 1 : 0, op
    }
  },
  7911: (pp, op, gp) => {
    var Zp = gp(7873),
      Tp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp) {
      var op = this.__data__;
      if (Zp) {
        var gp = op[pp];
        return "__lodash_hash_undefined__" === gp ? void 0 : gp
      }
      return Tp.call(op, pp) ? op[pp] : void 0
    }
  },
  7918: (pp, op, gp) => {
    var Zp = gp(7873),
      Tp = Object.prototype.hasOwnProperty;
    pp.exports = function(pp) {
      var op = this.__data__;
      return Zp ? void 0 !== op[pp] : Tp.call(op, pp)
    }
  },
  7926: (pp, op, gp) => {
    var Zp = gp(7873);
    pp.exports = function(pp, op) {
      var gp = this.__data__;
      return this.size += this.has(pp) ? 0 : 1, gp[pp] = Zp && void 0 === op ? "__lodash_hash_undefined__" : op, this
    }
  },
  8157: (pp, op, gp) => {
    var Zp = gp(7749),
      Tp = gp(8161),
      zp = gp(7791),
      Op = Zp ? Zp.isConcatSpreadable : void 0;
    pp.exports = function(pp) {
      return zp(pp) || Tp(pp) || !!(Op && pp && pp[Op])
    }
  },
  8129: pp => {
    var op = /^(?:0|[1-9]\d*)$/;
    pp.exports = function(pp, gp) {
      var Zp = typeof pp;
      return !!(gp = null == gp ? 9007199254740991 : gp) && ("number" == Zp || "symbol" != Zp && op.test(pp)) && pp > -1 && pp % 1 == 0 && pp < gp
    }
  },
  8112: (pp, op, gp) => {
    var Zp = gp(7964),
      Tp = gp(8115),
      zp = gp(8129),
      Op = gp(7701);
    pp.exports = function(pp, op, gp) {
      if (!Op(gp)) return !1;
      var Dp = typeof op;
      return !!("number" == Dp ? Tp(gp) && zp(op, gp.length) : "string" == Dp && op in gp) && Zp(gp[op], pp)
    }
  },
  7823: (pp, op, gp) => {
    var Zp = gp(7791),
      Tp = gp(7739),
      zp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Op = /^\w*$/;
    pp.exports = function(pp, op) {
      if (Zp(pp)) return !1;
      var gp = typeof pp;
      return !("number" != gp && "symbol" != gp && "boolean" != gp && null != pp && !Tp(pp)) || (Op.test(pp) || !zp.test(pp) || null != op && pp in Object(op))
    }
  },
  7999: pp => {
    pp.exports = function(pp) {
      var op = typeof pp;
      return "string" == op || "number" == op || "symbol" == op || "boolean" == op ? "__proto__" !== pp : null === pp
    }
  },
  7892: (pp, op, gp) => {
    var Zp = gp(7898),
      Tp = function() {
        var pp = /[^.]+$/.exec(Zp && Zp.keys && Zp.keys.IE_PROTO || "");
        return pp ? "Symbol(src)_1." + pp : ""
      }();
    pp.exports = function(pp) {
      return !!Tp && Tp in pp
    }
  },
  8394: pp => {
    var op = Object.prototype;
    pp.exports = function(pp) {
      var gp = pp && pp.constructor;
      return pp === ("function" == typeof gp && gp.prototype || op)
    }
  },
  8445: (pp, op, gp) => {
    var Zp = gp(7701);
    pp.exports = function(pp) {
      return pp === pp && !Zp(pp)
    }
  },
  7939: pp => {
    pp.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7947: (pp, op, gp) => {
    var Zp = gp(7955),
      Tp = Array.prototype.splice;
    pp.exports = function(pp) {
      var op = this.__data__,
        gp = Zp(op, pp);
      return !(gp < 0) && (gp == op.length - 1 ? op.pop() : Tp.call(op, gp, 1), --this.size, !0)
    }
  },
  7969: (pp, op, gp) => {
    var Zp = gp(7955);
    pp.exports = function(pp) {
      var op = this.__data__,
        gp = Zp(op, pp);
      return gp < 0 ? void 0 : op[gp][1]
    }
  },
  7971: (pp, op, gp) => {
    var Zp = gp(7955);
    pp.exports = function(pp) {
      return Zp(this.__data__, pp) > -1
    }
  },
  7974: (pp, op, gp) => {
    var Zp = gp(7955);
    pp.exports = function(pp, op) {
      var gp = this.__data__,
        Tp = Zp(gp, pp);
      return Tp < 0 ? (++this.size, gp.push([pp, op])) : gp[Tp][1] = op, this
    }
  },
  7858: (pp, op, gp) => {
    var Zp = gp(7865),
      Tp = gp(7933),
      zp = gp(7977);
    pp.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new Zp,
        map: new(zp || Tp),
        string: new Zp
      }
    }
  },
  7986: (pp, op, gp) => {
    var Zp = gp(7990);
    pp.exports = function(pp) {
      var op = Zp(this, pp).delete(pp);
      return this.size -= op ? 1 : 0, op
    }
  },
  8004: (pp, op, gp) => {
    var Zp = gp(7990);
    pp.exports = function(pp) {
      return Zp(this, pp).get(pp)
    }
  },
  8008: (pp, op, gp) => {
    var Zp = gp(7990);
    pp.exports = function(pp) {
      return Zp(this, pp).has(pp)
    }
  },
  8011: (pp, op, gp) => {
    var Zp = gp(7990);
    pp.exports = function(pp, op) {
      var gp = Zp(this, pp),
        Tp = gp.size;
      return gp.set(pp, op), this.size += gp.size == Tp ? 0 : 1, this
    }
  },
  8284: pp => {
    pp.exports = function(pp) {
      var op = -1,
        gp = Array(pp.size);
      return pp.forEach((function(pp, Zp) {
        gp[++op] = [Zp, pp]
      })), gp
    }
  },
  8453: pp => {
    pp.exports = function(pp, op) {
      return function(gp) {
        return null != gp && (gp[pp] === op && (void 0 !== op || pp in Object(gp)))
      }
    }
  },
  7837: (pp, op, gp) => {
    var Zp = gp(7844);
    pp.exports = function(pp) {
      var op = Zp(pp, (function(pp) {
          return 500 === gp.size && gp.clear(), pp
        })),
        gp = op.cache;
      return op
    }
  },
  7873: (pp, op, gp) => {
    var Zp = gp(7879)(Object, "create");
    pp.exports = Zp
  },
  8403: (pp, op, gp) => {
    var Zp = gp(8407)(Object.keys, Object);
    pp.exports = Zp
  },
  8385: (pp, op, gp) => {
    pp = gp.nmd(pp);
    var Zp = gp(7719),
      Tp = op && !op.nodeType && op,
      zp = Tp && pp && !pp.nodeType && pp,
      Op = zp && zp.exports === Tp && Zp.process,
      Dp = function() {
        try {
          var pp = zp && zp.require && zp.require("util").types;
          return pp || Op && Op.binding && Op.binding("util")
        } catch (op) {}
      }();
    pp.exports = Dp
  },
  7762: pp => {
    var op = Object.prototype.toString;
    pp.exports = function(pp) {
      return op.call(pp)
    }
  },
  8407: pp => {
    pp.exports = function(pp, op) {
      return function(gp) {
        return pp(op(gp))
      }
    }
  },
  8544: (pp, op, gp) => {
    var Zp = gp(8550),
      Tp = Math.max;
    pp.exports = function(pp, op, gp) {
      return op = Tp(void 0 === op ? pp.length - 1 : op, 0),
        function() {
          for (var zp = arguments, Op = -1, Dp = Tp(zp.length - op, 0), ap = Array(Dp); ++Op < Dp;) ap[Op] = zp[op + Op];
          Op = -1;
          for (var Bp = Array(op + 1); ++Op < op;) Bp[Op] = zp[Op];
          return Bp[op] = gp(ap), Zp(pp, this, Bp)
        }
    }
  },
  7714: (pp, op, gp) => {
    var Zp = gp(7719),
      Tp = "object" == typeof self && self && self.Object === Object && self,
      zp = Zp || Tp || Function("return this")();
    pp.exports = zp
  },
  8253: pp => {
    pp.exports = function(pp) {
      return this.__data__.set(pp, "__lodash_hash_undefined__"), this
    }
  },
  8255: pp => {
    pp.exports = function(pp) {
      return this.__data__.has(pp)
    }
  },
  8290: pp => {
    pp.exports = function(pp) {
      var op = -1,
        gp = Array(pp.size);
      return pp.forEach((function(pp) {
        gp[++op] = pp
      })), gp
    }
  },
  8554: (pp, op, gp) => {
    var Zp = gp(8557),
      Tp = gp(8569)(Zp);
    pp.exports = Tp
  },
  8569: pp => {
    var op = Date.now;
    pp.exports = function(pp) {
      var gp = 0,
        Zp = 0;
      return function() {
        var Tp = op(),
          zp = 16 - (Tp - Zp);
        if (Zp = Tp, zp > 0) {
          if (++gp >= 800) return arguments[0]
        } else gp = 0;
        return pp.apply(void 0, arguments)
      }
    }
  },
  8194: (pp, op, gp) => {
    var Zp = gp(7933);
    pp.exports = function() {
      this.__data__ = new Zp, this.size = 0
    }
  },
  8201: pp => {
    pp.exports = function(pp) {
      var op = this.__data__,
        gp = op.delete(pp);
      return this.size = op.size, gp
    }
  },
  8209: pp => {
    pp.exports = function(pp) {
      return this.__data__.get(pp)
    }
  },
  8215: pp => {
    pp.exports = function(pp) {
      return this.__data__.has(pp)
    }
  },
  8224: (pp, op, gp) => {
    var Zp = gp(7933),
      Tp = gp(7977),
      zp = gp(7850);
    pp.exports = function(pp, op) {
      var gp = this.__data__;
      if (gp instanceof Zp) {
        var Op = gp.__data__;
        if (!Tp || Op.length < 199) return Op.push([pp, op]), this.size = ++gp.size, this;
        gp = this.__data__ = new zp(Op)
      }
      return gp.set(pp, op), this.size = gp.size, this
    }
  },
  8642: pp => {
    pp.exports = function(pp, op, gp) {
      for (var Zp = gp - 1, Tp = pp.length; ++Zp < Tp;)
        if (pp[Zp] === op) return Zp;
      return -1
    }
  },
  8704: (pp, op, gp) => {
    var Zp = gp(8710),
      Tp = gp(8699),
      zp = gp(8715);
    pp.exports = function(pp) {
      return Tp(pp) ? zp(pp) : Zp(pp)
    }
  },
  7831: (pp, op, gp) => {
    var Zp = gp(7837),
      Tp = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      zp = /\\(\\)?/g,
      Op = Zp((function(pp) {
        var op = [];
        return 46 === pp.charCodeAt(0) && op.push(""), pp.replace(Tp, (function(pp, gp, Zp, Tp) {
          op.push(Zp ? Tp.replace(zp, "$1") : gp || pp)
        })), op
      }));
    pp.exports = Op
  },
  8030: (pp, op, gp) => {
    var Zp = gp(7739);
    pp.exports = function(pp) {
      if ("string" == typeof pp || Zp(pp)) return pp;
      var op = pp + "";
      return "0" == op && 1 / pp == -1 / 0 ? "-0" : op
    }
  },
  7901: pp => {
    var op = Function.prototype.toString;
    pp.exports = function(pp) {
      if (null != pp) {
        try {
          return op.call(pp)
        } catch (gp) {}
        try {
          return pp + ""
        } catch (gp) {}
      }
      return ""
    }
  },
  7736: pp => {
    var op = /\s/;
    pp.exports = function(pp) {
      for (var gp = pp.length; gp-- && op.test(pp.charAt(gp)););
      return gp
    }
  },
  8715: pp => {
    var op = "\\ud800-\\udfff",
      gp = "[" + op + "]",
      Zp = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      Tp = "\\ud83c[\\udffb-\\udfff]",
      zp = "[^" + op + "]",
      Op = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Dp = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      ap = "(?:" + Zp + "|" + Tp + ")" + "?",
      Bp = "[\\ufe0e\\ufe0f]?",
      Ip = Bp + ap + ("(?:\\u200d(?:" + [zp, Op, Dp].join("|") + ")" + Bp + ap + ")*"),
      lp = "(?:" + [zp + Zp + "?", Zp, Op, Dp, gp].join("|") + ")",
      bp = RegExp(Tp + "(?=" + Tp + ")|" + lp + Ip, "g");
    pp.exports = function(pp) {
      return pp.match(bp) || []
    }
  },
  8559: pp => {
    pp.exports = function(pp) {
      return function() {
        return pp
      }
    }
  },
  7699: (pp, op, gp) => {
    var Zp = gp(7701),
      Tp = gp(7708),
      zp = gp(7725),
      Op = Math.max,
      Dp = Math.min;
    pp.exports = function(pp, op, gp) {
      var ap, Bp, Ip, lp, bp, jp, qp = 0,
        Cp = !1,
        ip = !1,
        Up = !0;
      if ("function" != typeof pp) throw new TypeError("Expected a function");

      function rp(op) {
        var gp = ap,
          Zp = Bp;
        return ap = Bp = void 0, qp = op, lp = pp.apply(Zp, gp)
      }

      function dp(pp) {
        var gp = pp - jp;
        return void 0 === jp || gp >= op || gp < 0 || ip && pp - qp >= Ip
      }

      function Vp() {
        var pp = Tp();
        if (dp(pp)) return vp(pp);
        bp = setTimeout(Vp, function(pp) {
          var gp = op - (pp - jp);
          return ip ? Dp(gp, Ip - (pp - qp)) : gp
        }(pp))
      }

      function vp(pp) {
        return bp = void 0, Up && ap ? rp(pp) : (ap = Bp = void 0, lp)
      }

      function Sp() {
        var pp = Tp(),
          gp = dp(pp);
        if (ap = arguments, Bp = this, jp = pp, gp) {
          if (void 0 === bp) return function(pp) {
            return qp = pp, bp = setTimeout(Vp, op), Cp ? rp(pp) : lp
          }(jp);
          if (ip) return clearTimeout(bp), bp = setTimeout(Vp, op), rp(jp)
        }
        return void 0 === bp && (bp = setTimeout(Vp, op)), lp
      }
      return op = zp(op) || 0, Zp(gp) && (Cp = !!gp.leading, Ip = (ip = "maxWait" in gp) ? Op(zp(gp.maxWait) || 0, op) : Ip, Up = "trailing" in gp ? !!gp.trailing : Up), Sp.cancel = function() {
        void 0 !== bp && clearTimeout(bp), qp = 0, ap = jp = Bp = bp = void 0
      }, Sp.flush = function() {
        return void 0 === bp ? lp : vp(Tp())
      }, Sp
    }
  },
  7964: pp => {
    pp.exports = function(pp, op) {
      return pp === op || pp !== pp && op !== op
    }
  },
  8865: (pp, op, gp) => {
    var Zp = gp(8874),
      Tp = gp(8877),
      zp = gp(8174),
      Op = gp(7791),
      Dp = gp(8112);
    pp.exports = function(pp, op, gp) {
      var ap = Op(pp) ? Zp : Tp;
      return gp && Dp(pp, op, gp) && (op = void 0), ap(pp, zp(op, 3))
    }
  },
  8937: (pp, op, gp) => {
    var Zp = gp(8943)(gp(8947));
    pp.exports = Zp
  },
  8947: (pp, op, gp) => {
    var Zp = gp(8636),
      Tp = gp(8174),
      zp = gp(8955),
      Op = Math.max;
    pp.exports = function(pp, op, gp) {
      var Dp = null == pp ? 0 : pp.length;
      if (!Dp) return -1;
      var ap = null == gp ? 0 : zp(gp);
      return ap < 0 && (ap = Op(Dp + ap, 0)), Zp(pp, Tp(op, 3), ap)
    }
  },
  8797: (pp, op, gp) => {
    var Zp = gp(8145),
      Tp = gp(8803);
    pp.exports = function(pp, op) {
      return Zp(Tp(pp, op), 1)
    }
  },
  7808: (pp, op, gp) => {
    var Zp = gp(7814);
    pp.exports = function(pp, op, gp) {
      var Tp = null == pp ? void 0 : Zp(pp, op);
      return void 0 === Tp ? gp : Tp
    }
  },
  8462: (pp, op, gp) => {
    var Zp = gp(8470),
      Tp = gp(8472);
    pp.exports = function(pp, op) {
      return null != pp && Tp(pp, op, Zp)
    }
  },
  8477: pp => {
    pp.exports = function(pp) {
      return pp
    }
  },
  8161: (pp, op, gp) => {
    var Zp = gp(8163),
      Tp = gp(7767),
      zp = Object.prototype,
      Op = zp.hasOwnProperty,
      Dp = zp.propertyIsEnumerable,
      ap = Zp(function() {
        return arguments
      }()) ? Zp : function(pp) {
        return Tp(pp) && Op.call(pp, "callee") && !Dp.call(pp, "callee")
      };
    pp.exports = ap
  },
  7791: pp => {
    var op = Array.isArray;
    pp.exports = op
  },
  8115: (pp, op, gp) => {
    var Zp = gp(7889),
      Tp = gp(8120);
    pp.exports = function(pp) {
      return null != pp && Tp(pp.length) && !Zp(pp)
    }
  },
  8912: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7767);
    pp.exports = function(pp) {
      return !0 === pp || !1 === pp || Tp(pp) && "[object Boolean]" == Zp(pp)
    }
  },
  8353: (pp, op, gp) => {
    pp = gp.nmd(pp);
    var Zp = gp(7714),
      Tp = gp(8360),
      zp = op && !op.nodeType && op,
      Op = zp && pp && !pp.nodeType && pp,
      Dp = Op && Op.exports === zp ? Zp.Tl : void 0,
      ap = (Dp ? Dp.isBuffer : void 0) || Tp;
    pp.exports = ap
  },
  8809: (pp, op, gp) => {
    var Zp = gp(8231);
    pp.exports = function(pp, op) {
      return Zp(pp, op)
    }
  },
  7889: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7701);
    pp.exports = function(pp) {
      if (!Tp(pp)) return !1;
      var op = Zp(pp);
      return "[object Function]" == op || "[object GeneratorFunction]" == op || "[object AsyncFunction]" == op || "[object Proxy]" == op
    }
  },
  8120: pp => {
    pp.exports = function(pp) {
      return "number" == typeof pp && pp > -1 && pp % 1 == 0 && pp <= 9007199254740991
    }
  },
  7794: (pp, op, gp) => {
    var Zp = gp(7800);
    pp.exports = function(pp) {
      return Zp(pp) && pp != +pp
    }
  },
  8038: pp => {
    pp.exports = function(pp) {
      return null == pp
    }
  },
  7800: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7767);
    pp.exports = function(pp) {
      return "number" == typeof pp || Tp(pp) && "[object Number]" == Zp(pp)
    }
  },
  7701: pp => {
    pp.exports = function(pp) {
      var op = typeof pp;
      return null != pp && ("object" == op || "function" == op)
    }
  },
  7767: pp => {
    pp.exports = function(pp) {
      return null != pp && "object" == typeof pp
    }
  },
  8903: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(8909),
      zp = gp(7767),
      Op = Function.prototype,
      Dp = Object.prototype,
      ap = Op.toString,
      Bp = Dp.hasOwnProperty,
      Ip = ap.call(Object);
    pp.exports = function(pp) {
      if (!zp(pp) || "[object Object]" != Zp(pp)) return !1;
      var op = Tp(pp);
      if (null === op) return !0;
      var gp = Bp.call(op, "constructor") && op.constructor;
      return "function" == typeof gp && gp instanceof gp && ap.call(gp) == Ip
    }
  },
  7782: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7791),
      zp = gp(7767);
    pp.exports = function(pp) {
      return "string" == typeof pp || !Tp(pp) && zp(pp) && "[object String]" == Zp(pp)
    }
  },
  7739: (pp, op, gp) => {
    var Zp = gp(7745),
      Tp = gp(7767);
    pp.exports = function(pp) {
      return "symbol" == typeof pp || Tp(pp) && "[object Symbol]" == Zp(pp)
    }
  },
  8364: (pp, op, gp) => {
    var Zp = gp(8372),
      Tp = gp(8380),
      zp = gp(8385),
      Op = zp && zp.isTypedArray,
      Dp = Op ? Tp(Op) : Zp;
    pp.exports = Dp
  },
  8331: (pp, op, gp) => {
    var Zp = gp(8337),
      Tp = gp(8392),
      zp = gp(8115);
    pp.exports = function(pp) {
      return zp(pp) ? Zp(pp) : Tp(pp)
    }
  },
  8899: pp => {
    pp.exports = function(pp) {
      var op = null == pp ? 0 : pp.length;
      return op ? pp[op - 1] : void 0
    }
  },
  8803: (pp, op, gp) => {
    var Zp = gp(8026),
      Tp = gp(8174),
      zp = gp(8497),
      Op = gp(7791);
    pp.exports = function(pp, op) {
      return (Op(pp) ? Zp : zp)(pp, Tp(op, 3))
    }
  },
  8849: (pp, op, gp) => {
    var Zp = gp(8856),
      Tp = gp(8504),
      zp = gp(8174);
    pp.exports = function(pp, op) {
      var gp = {};
      return op = zp(op, 3), Tp(pp, (function(pp, Tp, zp) {
        Zp(gp, Tp, op(pp, Tp, zp))
      })), gp
    }
  },
  8778: (pp, op, gp) => {
    var Zp = gp(8781),
      Tp = gp(8787),
      zp = gp(8477);
    pp.exports = function(pp) {
      return pp && pp.length ? Zp(pp, zp, Tp) : void 0
    }
  },
  7844: (pp, op, gp) => {
    var Zp = gp(7850);

    function Tp(pp, op) {
      if ("function" != typeof pp || null != op && "function" != typeof op) throw new TypeError("Expected a function");
      var gp = function() {
        var Zp = arguments,
          Tp = op ? op.apply(this, Zp) : Zp[0],
          zp = gp.cache;
        if (zp.has(Tp)) return zp.get(Tp);
        var Op = pp.apply(this, Zp);
        return gp.cache = zp.set(Tp, Op) || zp, Op
      };
      return gp.cache = new(Tp.Cache || Zp), gp
    }
    Tp.Cache = Zp, pp.exports = Tp
  },
  8792: (pp, op, gp) => {
    var Zp = gp(8781),
      Tp = gp(8795),
      zp = gp(8477);
    pp.exports = function(pp) {
      return pp && pp.length ? Zp(pp, zp, Tp) : void 0
    }
  },
  8661: pp => {
    pp.exports = function() {}
  },
  7708: (pp, op, gp) => {
    var Zp = gp(7714);
    pp.exports = function() {
      return Zp.Date.now()
    }
  },
  8482: (pp, op, gp) => {
    var Zp = gp(8489),
      Tp = gp(8492),
      zp = gp(7823),
      Op = gp(8030);
    pp.exports = function(pp) {
      return zp(pp) ? Zp(Op(pp)) : Tp(pp)
    }
  },
  8097: (pp, op, gp) => {
    var Zp = gp(8104)();
    pp.exports = Zp
  },
  8922: (pp, op, gp) => {
    var Zp = gp(8258),
      Tp = gp(8174),
      zp = gp(8930),
      Op = gp(7791),
      Dp = gp(8112);
    pp.exports = function(pp, op, gp) {
      var ap = Op(pp) ? Zp : zp;
      return gp && Dp(pp, op, gp) && (op = void 0), ap(pp, Tp(op, 3))
    }
  },
  8141: (pp, op, gp) => {
    var Zp = gp(8145),
      Tp = gp(8169),
      zp = gp(8542),
      Op = gp(8112),
      Dp = zp((function(pp, op) {
        if (null == pp) return [];
        var gp = op.length;
        return gp > 1 && Op(pp, op[0], op[1]) ? op = [] : gp > 2 && Op(op[0], op[1], op[2]) && (op = [op[0]]), Tp(pp, Zp(op, 1), [])
      }));
    pp.exports = Dp
  },
  8323: pp => {
    pp.exports = function() {
      return []
    }
  },
  8360: pp => {
    pp.exports = function() {
      return !1
    }
  },
  7694: (pp, op, gp) => {
    var Zp = gp(7699),
      Tp = gp(7701);
    pp.exports = function(pp, op, gp) {
      var zp = !0,
        Op = !0;
      if ("function" != typeof pp) throw new TypeError("Expected a function");
      return Tp(gp) && (zp = "leading" in gp ? !!gp.leading : zp, Op = "trailing" in gp ? !!gp.trailing : Op), Zp(pp, op, {
        leading: zp,
        maxWait: op,
        trailing: Op
      })
    }
  },
  8134: (pp, op, gp) => {
    var Zp = gp(7725),
      Tp = 1 / 0;
    pp.exports = function(pp) {
      return pp ? (pp = Zp(pp)) === Tp || pp === -1 / 0 ? 17976931348623157e292 * (pp < 0 ? -1 : 1) : pp === pp ? pp : 0 : 0 === pp ? pp : 0
    }
  },
  8955: (pp, op, gp) => {
    var Zp = gp(8134);
    pp.exports = function(pp) {
      var op = Zp(pp),
        gp = op % 1;
      return op === op ? gp ? op - gp : op : 0
    }
  },
  7725: (pp, op, gp) => {
    var Zp = gp(7728),
      Tp = gp(7701),
      zp = gp(7739),
      Op = /^[-+]0x[0-9a-f]+$/i,
      Dp = /^0b[01]+$/i,
      ap = /^0o[0-7]+$/i,
      Bp = parseInt;
    pp.exports = function(pp) {
      if ("number" == typeof pp) return pp;
      if (zp(pp)) return NaN;
      if (Tp(pp)) {
        var op = "function" == typeof pp.valueOf ? pp.valueOf() : pp;
        pp = Tp(op) ? op + "" : op
      }
      if ("string" != typeof pp) return 0 === pp ? pp : +pp;
      pp = Zp(pp);
      var gp = Dp.test(pp);
      return gp || ap.test(pp) ? Bp(pp.slice(2), gp ? 2 : 8) : Op.test(pp) ? NaN : +pp
    }
  },
  8014: (pp, op, gp) => {
    var Zp = gp(8018);
    pp.exports = function(pp) {
      return null == pp ? "" : Zp(pp)
    }
  },
  8610: (pp, op, gp) => {
    var Zp = gp(8174),
      Tp = gp(8615);
    pp.exports = function(pp, op) {
      return pp && pp.length ? Tp(pp, Zp(op, 2)) : []
    }
  },
  8674: (pp, op, gp) => {
    var Zp = gp(8680)("toUpperCase");
    pp.exports = Zp
  },
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8739: (pp, op, gp) => {
    gp.d(op, {
      c: () => wo
    });
    var Zp = gp(64),
      Tp = gp(7600),
      zp = gp.n(Tp);
    const {
      getOwnPropertyNames: Op,
      getOwnPropertySymbols: Dp
    } = Object, {
      hasOwnProperty: ap
    } = Object.prototype;

    function Bp(pp, op) {
      return function(gp, Zp, Tp) {
        return pp(gp, Zp, Tp) && op(gp, Zp, Tp)
      }
    }

    function Ip(pp) {
      return function(op, gp, Zp) {
        if (!op || !gp || "object" !== typeof op || "object" !== typeof gp) return pp(op, gp, Zp);
        const {
          cache: Tp
        } = Zp, zp = Tp.get(op), Op = Tp.get(gp);
        if (zp && Op) return zp === gp && Op === op;
        Tp.set(op, gp), Tp.set(gp, op);
        const Dp = pp(op, gp, Zp);
        return Tp.delete(op), Tp.delete(gp), Dp
      }
    }

    function lp(pp) {
      return Op(pp).concat(Dp(pp))
    }
    const bp = Object.hasOwn || ((pp, op) => ap.call(pp, op));

    function jp(pp, op) {
      return pp === op || !pp && !op && pp !== pp && op !== op
    }
    const {
      getOwnPropertyDescriptor: qp,
      keys: Cp
    } = Object;

    function ip(pp, op) {
      return pp.byteLength === op.byteLength && Lp(new Uint8Array(pp), new Uint8Array(op))
    }

    function Up(pp, op, gp) {
      let Zp = pp.length;
      if (op.length !== Zp) return !1;
      for (; Zp-- > 0;)
        if (!gp.equals(pp[Zp], op[Zp], Zp, Zp, pp, op, gp)) return !1;
      return !0
    }

    function rp(pp, op) {
      return pp.byteLength === op.byteLength && Lp(new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength), new Uint8Array(op.buffer, op.byteOffset, op.byteLength))
    }

    function dp(pp, op) {
      return jp(pp.getTime(), op.getTime())
    }

    function Vp(pp, op) {
      return pp.name === op.name && pp.message === op.message && pp.cause === op.cause && pp.stack === op.stack
    }

    function vp(pp, op) {
      return pp === op
    }

    function Sp(pp, op, gp) {
      const Zp = pp.size;
      if (Zp !== op.size) return !1;
      if (!Zp) return !0;
      const Tp = new Array(Zp),
        zp = pp.entries();
      let Op, Dp, ap = 0;
      for (;
        (Op = zp.next()) && !Op.done;) {
        const Zp = op.entries();
        let zp = !1,
          Bp = 0;
        for (;
          (Dp = Zp.next()) && !Dp.done;) {
          if (Tp[Bp]) {
            Bp++;
            continue
          }
          const Zp = Op.value,
            Ip = Dp.value;
          if (gp.equals(Zp[0], Ip[0], ap, Bp, pp, op, gp) && gp.equals(Zp[1], Ip[1], Zp[0], Ip[0], pp, op, gp)) {
            zp = Tp[Bp] = !0;
            break
          }
          Bp++
        }
        if (!zp) return !1;
        ap++
      }
      return !0
    }
    const Rp = jp;

    function Fp(pp, op, gp) {
      const Zp = Cp(pp);
      let Tp = Zp.length;
      if (Cp(op).length !== Tp) return !1;
      for (; Tp-- > 0;)
        if (!Mp(pp, op, gp, Zp[Tp])) return !1;
      return !0
    }

    function Ap(pp, op, gp) {
      const Zp = lp(pp);
      let Tp, zp, Op, Dp = Zp.length;
      if (lp(op).length !== Dp) return !1;
      for (; Dp-- > 0;) {
        if (Tp = Zp[Dp], !Mp(pp, op, gp, Tp)) return !1;
        if (zp = qp(pp, Tp), Op = qp(op, Tp), (zp || Op) && (!zp || !Op || zp.configurable !== Op.configurable || zp.enumerable !== Op.enumerable || zp.writable !== Op.writable)) return !1
      }
      return !0
    }

    function yp(pp, op) {
      return jp(pp.valueOf(), op.valueOf())
    }

    function sp(pp, op) {
      return pp.source === op.source && pp.flags === op.flags
    }

    function Jp(pp, op, gp) {
      const Zp = pp.size;
      if (Zp !== op.size) return !1;
      if (!Zp) return !0;
      const Tp = new Array(Zp),
        zp = pp.values();
      let Op, Dp;
      for (;
        (Op = zp.next()) && !Op.done;) {
        const Zp = op.values();
        let zp = !1,
          ap = 0;
        for (;
          (Dp = Zp.next()) && !Dp.done;) {
          if (!Tp[ap] && gp.equals(Op.value, Dp.value, Op.value, Dp.value, pp, op, gp)) {
            zp = Tp[ap] = !0;
            break
          }
          ap++
        }
        if (!zp) return !1
      }
      return !0
    }

    function Lp(pp, op) {
      let gp = pp.byteLength;
      if (op.byteLength !== gp || pp.byteOffset !== op.byteOffset) return !1;
      for (; gp-- > 0;)
        if (pp[gp] !== op[gp]) return !1;
      return !0
    }

    function kp(pp, op) {
      return pp.hostname === op.hostname && pp.pathname === op.pathname && pp.protocol === op.protocol && pp.port === op.port && pp.hash === op.hash && pp.username === op.username && pp.password === op.password
    }

    function Mp(pp, op, gp, Zp) {
      return !("_owner" !== Zp && "__o" !== Zp && "__v" !== Zp || !pp.$$typeof && !op.$$typeof) || bp(op, Zp) && gp.equals(pp[Zp], op[Zp], Zp, Zp, pp, op, gp)
    }
    const np = {
        "[object Int8Array]": !0,
        "[object Uint8Array]": !0,
        "[object Uint8ClampedArray]": !0,
        "[object Int16Array]": !0,
        "[object Uint16Array]": !0,
        "[object Int32Array]": !0,
        "[object Uint32Array]": !0,
        "[object Float16Array]": !0,
        "[object Float32Array]": !0,
        "[object Float64Array]": !0,
        "[object BigInt64Array]": !0,
        "[object BigUint64Array]": !0
      },
      Xp = Object.prototype.toString;

    function mp(pp) {
      let {
        areArrayBuffersEqual: op,
        areArraysEqual: gp,
        areDataViewsEqual: Zp,
        areDatesEqual: Tp,
        areErrorsEqual: zp,
        areFunctionsEqual: Op,
        areMapsEqual: Dp,
        areNumbersEqual: ap,
        areObjectsEqual: Bp,
        arePrimitiveWrappersEqual: Ip,
        areRegExpsEqual: lp,
        areSetsEqual: bp,
        areTypedArraysEqual: jp,
        areUrlsEqual: qp,
        unknownTagComparators: Cp
      } = pp;
      return function(pp, ip, Up) {
        if (pp === ip) return !0;
        if (null == pp || null == ip) return !1;
        const rp = typeof pp;
        if (rp !== typeof ip) return !1;
        if ("object" !== rp) return "number" === rp ? ap(pp, ip, Up) : "function" === rp && Op(pp, ip, Up);
        const dp = pp.constructor;
        if (dp !== ip.constructor) return !1;
        if (dp === Object) return Bp(pp, ip, Up);
        if (Array.isArray(pp)) return gp(pp, ip, Up);
        if (dp === Date) return Tp(pp, ip, Up);
        if (dp === RegExp) return lp(pp, ip, Up);
        if (dp === Map) return Dp(pp, ip, Up);
        if (dp === Set) return bp(pp, ip, Up);
        const Vp = Xp.call(pp);
        if ("[object Date]" === Vp) return Tp(pp, ip, Up);
        if ("[object RegExp]" === Vp) return lp(pp, ip, Up);
        if ("[object Map]" === Vp) return Dp(pp, ip, Up);
        if ("[object Set]" === Vp) return bp(pp, ip, Up);
        if ("[object Object]" === Vp) return "function" !== typeof pp.then && "function" !== typeof ip.then && Bp(pp, ip, Up);
        if ("[object URL]" === Vp) return qp(pp, ip, Up);
        if ("[object Error]" === Vp) return zp(pp, ip, Up);
        if ("[object Arguments]" === Vp) return Bp(pp, ip, Up);
        if (np[Vp]) return jp(pp, ip, Up);
        if ("[object ArrayBuffer]" === Vp) return op(pp, ip, Up);
        if ("[object DataView]" === Vp) return Zp(pp, ip, Up);
        if ("[object Boolean]" === Vp || "[object Number]" === Vp || "[object String]" === Vp) return Ip(pp, ip, Up);
        if (Cp) {
          let op = Cp[Vp];
          if (!op) {
            const gp = null != (vp = pp) ? vp[Symbol.toStringTag] : void 0;
            gp && (op = Cp[gp])
          }
          if (op) return op(pp, ip, Up)
        }
        var vp;
        return !1
      }
    }
    const Wp = cp();
    cp({
      strict: !0
    }), cp({
      circular: !0
    }), cp({
      circular: !0,
      strict: !0
    }), cp({
      createInternalComparator: () => jp
    }), cp({
      strict: !0,
      createInternalComparator: () => jp
    }), cp({
      circular: !0,
      createInternalComparator: () => jp
    }), cp({
      circular: !0,
      createInternalComparator: () => jp,
      strict: !0
    });

    function cp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: op = !1,
        createInternalComparator: gp,
        createState: Zp,
        strict: Tp = !1
      } = pp, zp = function(pp) {
        let {
          circular: op,
          createCustomConfig: gp,
          strict: Zp
        } = pp, Tp = {
          areArrayBuffersEqual: ip,
          areArraysEqual: Zp ? Ap : Up,
          areDataViewsEqual: rp,
          areDatesEqual: dp,
          areErrorsEqual: Vp,
          areFunctionsEqual: vp,
          areMapsEqual: Zp ? Bp(Sp, Ap) : Sp,
          areNumbersEqual: Rp,
          areObjectsEqual: Zp ? Ap : Fp,
          arePrimitiveWrappersEqual: yp,
          areRegExpsEqual: sp,
          areSetsEqual: Zp ? Bp(Jp, Ap) : Jp,
          areTypedArraysEqual: Zp ? Bp(Lp, Ap) : Lp,
          areUrlsEqual: kp,
          unknownTagComparators: void 0
        };
        if (gp && (Tp = Object.assign({}, Tp, gp(Tp))), op) {
          const pp = Ip(Tp.areArraysEqual),
            op = Ip(Tp.areMapsEqual),
            gp = Ip(Tp.areObjectsEqual),
            Zp = Ip(Tp.areSetsEqual);
          Tp = Object.assign({}, Tp, {
            areArraysEqual: pp,
            areMapsEqual: op,
            areObjectsEqual: gp,
            areSetsEqual: Zp
          })
        }
        return Tp
      }(pp), Op = mp(zp);
      var Dp;
      return function(pp) {
        let {
          circular: op,
          comparator: gp,
          createState: Zp,
          equals: Tp,
          strict: zp
        } = pp;
        if (Zp) return function(pp, Op) {
          const {
            cache: Dp = (op ? new WeakMap : void 0),
            meta: ap
          } = Zp();
          return gp(pp, Op, {
            cache: Dp,
            equals: Tp,
            meta: ap,
            strict: zp
          })
        };
        if (op) return function(pp, op) {
          return gp(pp, op, {
            cache: new WeakMap,
            equals: Tp,
            meta: void 0,
            strict: zp
          })
        };
        const Op = {
          cache: void 0,
          equals: Tp,
          meta: void 0,
          strict: zp
        };
        return function(pp, op) {
          return gp(pp, op, Op)
        }
      }({
        circular: op,
        comparator: Op,
        createState: Zp,
        equals: gp ? gp(Op) : (Dp = Op, function(pp, op, gp, Zp, Tp, zp, Op) {
          return Dp(pp, op, Op)
        }),
        strict: Tp
      })
    }

    function Gp(pp) {
      var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gp = -1;
      requestAnimationFrame((function Zp(Tp) {
        gp < 0 && (gp = Tp), Tp - gp > op ? (pp(Tp), gp = -1) : function(pp) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(pp)
        }(Zp)
      }))
    }

    function wp(pp) {
      return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, wp(pp)
    }

    function Pp(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Hp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Hp(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Yp() {
      var pp = function() {
          return null
        },
        op = !1,
        gp = function gp(Zp) {
          if (!op) {
            if (Array.isArray(Zp)) {
              if (!Zp.length) return;
              var Tp = Pp(Zp),
                zp = Tp[0],
                Op = Tp.slice(1);
              return "number" === typeof zp ? void Gp(gp.bind(null, Op), zp) : (gp(zp), void Gp(gp.bind(null, Op)))
            }
            "object" === wp(Zp) && pp(Zp), "function" === typeof Zp && Zp()
          }
        };
      return {
        stop: function() {
          op = !0
        },
        start: function(pp) {
          op = !1, gp(pp)
        },
        subscribe: function(op) {
          return pp = op,
            function() {
              pp = function() {
                return null
              }
            }
        }
      }
    }

    function xp(pp) {
      return xp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, xp(pp)
    }

    function Qp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Ep(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Qp(Object(gp), !0).forEach((function(op) {
          hp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Qp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function hp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" !== xp(pp) || null === pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" !== xp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" === xp(op) ? op : String(op)
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var tp = function(pp) {
        return pp
      },
      ep = function(pp, op) {
        return Object.keys(op).reduce((function(gp, Zp) {
          return Ep(Ep({}, gp), {}, hp({}, Zp, pp(Zp, op[Zp])))
        }), {})
      },
      fp = function(pp, op, gp) {
        return pp.map((function(pp) {
          return "".concat((Zp = pp, Zp.replace(/([A-Z])/g, (function(pp) {
            return "-".concat(pp.toLowerCase())
          }))), " ").concat(op, "ms ").concat(gp);
          var Zp
        })).join(",")
      };

    function Kp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || po(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Np(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return oo(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || po(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function po(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return oo(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? oo(pp, op) : void 0
      }
    }

    function oo(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var go = 1e-4,
      Zo = function(pp, op) {
        return [0, 3 * pp, 3 * op - 6 * pp, 3 * pp - 3 * op + 1]
      },
      To = function(pp, op) {
        return pp.map((function(pp, gp) {
          return pp * Math.pow(op, gp)
        })).reduce((function(pp, op) {
          return pp + op
        }))
      },
      zo = function(pp, op) {
        return function(gp) {
          var Zp = Zo(pp, op);
          return To(Zp, gp)
        }
      },
      Oo = function() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        var Zp = op[0],
          Tp = op[1],
          zp = op[2],
          Op = op[3];
        if (1 === op.length) switch (op[0]) {
          case "linear":
            Zp = 0, Tp = 0, zp = 1, Op = 1;
            break;
          case "ease":
            Zp = .25, Tp = .1, zp = .25, Op = 1;
            break;
          case "ease-in":
            Zp = .42, Tp = 0, zp = 1, Op = 1;
            break;
          case "ease-out":
            Zp = .42, Tp = 0, zp = .58, Op = 1;
            break;
          case "ease-in-out":
            Zp = 0, Tp = 0, zp = .58, Op = 1;
            break;
          default:
            var Dp = op[0].split("(");
            if ("cubic-bezier" === Dp[0] && 4 === Dp[1].split(")")[0].split(",").length) {
              var ap = Kp(Dp[1].split(")")[0].split(",").map((function(pp) {
                return parseFloat(pp)
              })), 4);
              Zp = ap[0], Tp = ap[1], zp = ap[2], Op = ap[3]
            }
        } [Zp, zp, Tp, Op].every((function(pp) {
          return "number" === typeof pp && pp >= 0 && pp <= 1
        }));
        var Bp, Ip, lp = zo(Zp, zp),
          bp = zo(Tp, Op),
          jp = (Bp = Zp, Ip = zp, function(pp) {
            var op = Zo(Bp, Ip),
              gp = [].concat(Np(op.map((function(pp, op) {
                return pp * op
              })).slice(1)), [0]);
            return To(gp, pp)
          }),
          qp = function(pp) {
            for (var op, gp = pp > 1 ? 1 : pp, Zp = gp, Tp = 0; Tp < 8; ++Tp) {
              var zp = lp(Zp) - gp,
                Op = jp(Zp);
              if (Math.abs(zp - gp) < go || Op < go) return bp(Zp);
              Zp = (op = Zp - zp / Op) > 1 ? 1 : op < 0 ? 0 : op
            }
            return bp(Zp)
          };
        return qp.isStepper = !1, qp
      },
      Do = function() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        var Zp = op[0];
        if ("string" === typeof Zp) switch (Zp) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Oo(Zp);
          case "spring":
            return function() {
              var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                op = pp.stiff,
                gp = void 0 === op ? 100 : op,
                Zp = pp.damping,
                Tp = void 0 === Zp ? 8 : Zp,
                zp = pp.dt,
                Op = void 0 === zp ? 17 : zp,
                Dp = function(pp, op, Zp) {
                  var zp = Zp + (-(pp - op) * gp - Zp * Tp) * Op / 1e3,
                    Dp = Zp * Op / 1e3 + pp;
                  return Math.abs(Dp - op) < go && Math.abs(zp) < go ? [op, 0] : [Dp, zp]
                };
              return Dp.isStepper = !0, Dp.dt = Op, Dp
            }();
          default:
            if ("cubic-bezier" === Zp.split("(")[0]) return Oo(Zp)
        }
        return "function" === typeof Zp ? Zp : null
      };

    function ao(pp) {
      return ao = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ao(pp)
    }

    function Bo(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return io(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || Co(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Io(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function bo(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Io(Object(gp), !0).forEach((function(op) {
          jo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Io(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function jo(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" !== ao(pp) || null === pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" !== ao(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" === ao(op) ? op : String(op)
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function qo(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || Co(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Co(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return io(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? io(pp, op) : void 0
      }
    }

    function io(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var Uo = function(pp, op, gp) {
        return pp + (op - pp) * gp
      },
      ro = function(pp) {
        return pp.from !== pp.to
      },
      Vo = function pp(op, gp, Zp) {
        var Tp = ep((function(pp, gp) {
          if (ro(gp)) {
            var Zp = qo(op(gp.from, gp.to, gp.wC), 2),
              Tp = Zp[0],
              zp = Zp[1];
            return bo(bo({}, gp), {}, {
              from: Tp,
              wC: zp
            })
          }
          return gp
        }), gp);
        return Zp < 1 ? ep((function(pp, op) {
          return ro(op) ? bo(bo({}, op), {}, {
            wC: Uo(op.wC, Tp[pp].wC, Zp),
            from: Uo(op.from, Tp[pp].from, Zp)
          }) : op
        }), gp) : pp(op, Tp, Zp - 1)
      };
    const vo = function(pp, op, gp, Zp, Tp) {
      var zp, Op, Dp, ap, Bp = (zp = pp, Op = op, [Object.keys(zp), Object.keys(Op)].reduce((function(pp, op) {
          return pp.filter((function(pp) {
            return op.includes(pp)
          }))
        }))),
        Ip = Bp.reduce((function(gp, Zp) {
          return bo(bo({}, gp), {}, jo({}, Zp, [pp[Zp], op[Zp]]))
        }), {}),
        lp = Bp.reduce((function(gp, Zp) {
          return bo(bo({}, gp), {}, jo({}, Zp, {
            from: pp[Zp],
            wC: 0,
            to: op[Zp]
          }))
        }), {}),
        bp = -1,
        jp = function() {
          return null
        };
      return jp = gp.isStepper ? function(Zp) {
          Dp || (Dp = Zp);
          var zp = (Zp - Dp) / gp.dt;
          lp = Vo(gp, lp, zp), Tp(bo(bo(bo({}, pp), op), ep((function(pp, op) {
            return op.from
          }), lp))), Dp = Zp, Object.values(lp).filter(ro).length && (bp = requestAnimationFrame(jp))
        } : function(zp) {
          ap || (ap = zp);
          var Op = (zp - ap) / Zp,
            Dp = ep((function(pp, op) {
              return Uo.apply(void 0, Bo(op).concat([gp(Op)]))
            }), Ip);
          if (Tp(bo(bo(bo({}, pp), op), Dp)), Op < 1) bp = requestAnimationFrame(jp);
          else {
            var Bp = ep((function(pp, op) {
              return Uo.apply(void 0, Bo(op).concat([gp(1)]))
            }), Ip);
            Tp(bo(bo(bo({}, pp), op), Bp))
          }
        },
        function() {
          return requestAnimationFrame(jp),
            function() {
              cancelAnimationFrame(bp)
            }
        }
    };

    function So(pp) {
      return So = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, So(pp)
    }
    var Ro = ["children", "vl", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Fo(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp, Zp, Tp = {},
          zp = Object.keys(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || (Tp[gp] = pp[gp]);
        return Tp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Ao(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return yo(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return yo(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return yo(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yo(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function so(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Jo(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? so(Object(gp), !0).forEach((function(op) {
          Lo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : so(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Lo(pp, op, gp) {
      return (op = Mo(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function ko(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Mo(Zp.key), Zp)
      }
    }

    function Mo(pp) {
      var op = function(pp, op) {
        if ("object" !== So(pp) || null === pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" !== So(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" === So(op) ? op : String(op)
    }

    function no(pp, op) {
      return no = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, no(pp, op)
    }

    function Xo(pp) {
      var op = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (pp) {
          return !1
        }
      }();
      return function() {
        var gp, Zp = co(pp);
        if (op) {
          var Tp = co(this).constructor;
          gp = Reflect.construct(Zp, arguments, Tp)
        } else gp = Zp.apply(this, arguments);
        return mo(this, gp)
      }
    }

    function mo(pp, op) {
      if (op && ("object" === So(op) || "function" === typeof op)) return op;
      if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
      return Wo(pp)
    }

    function Wo(pp) {
      if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return pp
    }

    function co(pp) {
      return co = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, co(pp)
    }
    var Go = function(pp) {
      ! function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && no(pp, op)
      }(Op, pp);
      var op, gp, Tp, zp = Xo(Op);

      function Op(pp, op) {
        var gp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, Op);
        var Zp = (gp = zp.call(this, pp, op)).props,
          Tp = Zp.isActive,
          Dp = Zp.attributeName,
          ap = Zp.from,
          Bp = Zp.to,
          Ip = Zp.steps,
          lp = Zp.children,
          bp = Zp.duration;
        if (gp.handleStyleChange = gp.handleStyleChange.bind(Wo(gp)), gp.changeStyle = gp.changeStyle.bind(Wo(gp)), !Tp || bp <= 0) return gp.state = {
          style: {}
        }, "function" === typeof lp && (gp.state = {
          style: Bp
        }), mo(gp);
        if (Ip && Ip.length) gp.state = {
          style: Ip[0].style
        };
        else if (ap) {
          if ("function" === typeof lp) return gp.state = {
            style: ap
          }, mo(gp);
          gp.state = {
            style: Dp ? Lo({}, Dp, ap) : ap
          }
        } else gp.state = {
          style: {}
        };
        return gp
      }
      return op = Op, (gp = [{
        key: "componentDidMount",
        value: function() {
          var pp = this.props,
            op = pp.isActive,
            gp = pp.canBegin;
          this.mounted = !0, op && gp && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(pp) {
          var op = this.props,
            gp = op.isActive,
            Zp = op.canBegin,
            Tp = op.attributeName,
            zp = op.shouldReAnimate,
            Op = op.to,
            Dp = op.from,
            ap = this.state.style;
          if (Zp)
            if (gp) {
              if (!(Wp(pp.to, Op) && pp.canBegin && pp.isActive)) {
                var Bp = !pp.canBegin || !pp.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Ip = Bp || zp ? Dp : pp.to;
                if (this.state && ap) {
                  var lp = {
                    style: Tp ? Lo({}, Tp, Ip) : Ip
                  };
                  (Tp && ap[Tp] !== Ip || !Tp && ap !== Ip) && this.setState(lp)
                }
                this.runAnimation(Jo(Jo({}, this.props), {}, {
                  from: Ip,
                  vl: 0
                }))
              }
            } else {
              var bp = {
                style: Tp ? Lo({}, Tp, Op) : Op
              };
              this.state && ap && (Tp && ap[Tp] !== Op || !Tp && ap !== Op) && this.setState(bp)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var pp = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), pp && pp()
        }
      }, {
        key: "handleStyleChange",
        value: function(pp) {
          this.changeStyle(pp)
        }
      }, {
        key: "changeStyle",
        value: function(pp) {
          this.mounted && this.setState({
            style: pp
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(pp) {
          var op = this,
            gp = pp.from,
            Zp = pp.to,
            Tp = pp.duration,
            zp = pp.easing,
            Op = pp.vl,
            Dp = pp.onAnimationEnd,
            ap = pp.onAnimationStart,
            Bp = vo(gp, Zp, Do(zp), Tp, this.changeStyle);
          this.manager.start([ap, Op, function() {
            op.stopJSAnimation = Bp()
          }, Tp, Dp])
        }
      }, {
        key: "runStepAnimation",
        value: function(pp) {
          var op = this,
            gp = pp.steps,
            Zp = pp.vl,
            Tp = pp.onAnimationStart,
            zp = gp[0],
            Op = zp.style,
            Dp = zp.duration,
            ap = void 0 === Dp ? 0 : Dp;
          return this.manager.start([Tp].concat(Ao(gp.reduce((function(pp, Zp, Tp) {
            if (0 === Tp) return pp;
            var zp = Zp.duration,
              Op = Zp.easing,
              Dp = void 0 === Op ? "ease" : Op,
              ap = Zp.style,
              Bp = Zp.properties,
              Ip = Zp.onAnimationEnd,
              lp = Tp > 0 ? gp[Tp - 1] : Zp,
              bp = Bp || Object.keys(ap);
            if ("function" === typeof Dp || "spring" === Dp) return [].concat(Ao(pp), [op.runJSAnimation.bind(op, {
              from: lp.style,
              to: ap,
              duration: zp,
              easing: Dp
            }), zp]);
            var jp = fp(bp, zp, Dp),
              qp = Jo(Jo(Jo({}, lp.style), ap), {}, {
                transition: jp
              });
            return [].concat(Ao(pp), [qp, zp, Ip]).filter(tp)
          }), [Op, Math.max(ap, Zp)])), [pp.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(pp) {
          this.manager || (this.manager = Yp());
          var op = pp.vl,
            gp = pp.duration,
            Zp = pp.attributeName,
            Tp = pp.to,
            zp = pp.easing,
            Op = pp.onAnimationStart,
            Dp = pp.onAnimationEnd,
            ap = pp.steps,
            Bp = pp.children,
            Ip = this.manager;
          if (this.unSubscribe = Ip.subscribe(this.handleStyleChange), "function" !== typeof zp && "function" !== typeof Bp && "spring" !== zp)
            if (ap.length > 1) this.runStepAnimation(pp);
            else {
              var lp = Zp ? Lo({}, Zp, Tp) : Tp,
                bp = fp(Object.keys(lp), gp, zp);
              Ip.start([Op, op, Jo(Jo({}, lp), {}, {
                transition: bp
              }), gp, Dp])
            }
          else this.runJSAnimation(pp)
        }
      }, {
        key: "render",
        value: function() {
          var pp = this.props,
            op = pp.children,
            gp = (pp.vl, pp.duration),
            Tp = (pp.attributeName, pp.easing, pp.isActive),
            zp = (pp.steps, pp.from, pp.to, pp.canBegin, pp.onAnimationEnd, pp.shouldReAnimate, pp.onAnimationReStart, Fo(pp, Ro)),
            Op = Zp.Children.count(op),
            Dp = this.state.style;
          if ("function" === typeof op) return op(Dp);
          if (!Tp || 0 === Op || gp <= 0) return op;
          var ap = function(pp) {
            var op = pp.props,
              gp = op.style,
              Tp = void 0 === gp ? {} : gp,
              Op = op.className;
            return (0, Zp.cloneElement)(pp, Jo(Jo({}, zp), {}, {
              style: Jo(Jo({}, Tp), Dp),
              className: Op
            }))
          };
          return 1 === Op ? ap(Zp.Children.only(op)) : Zp.createElement("div", null, Zp.Children.map(op, (function(pp) {
            return ap(pp)
          })))
        }
      }]) && ko(op.prototype, gp), Tp && ko(op, Tp), Object.defineProperty(op, "prototype", {
        writable: !1
      }), Op
    }(Zp.PureComponent);
    Go.displayName = "Animate", Go.defaultProps = {
      vl: 0,
      duration: 1e3,
      from: "",
      to: "",
      attributeName: "",
      easing: "ease",
      isActive: !0,
      canBegin: !0,
      steps: [],
      onAnimationEnd: function() {},
      onAnimationStart: function() {}
    }, Go.propTypes = {
      from: zp().oneOfType([zp().object, zp().string]),
      to: zp().oneOfType([zp().object, zp().string]),
      attributeName: zp().string,
      duration: zp().number,
      vl: zp().number,
      easing: zp().oneOfType([zp().string, zp().func]),
      steps: zp().arrayOf(zp().shape({
        duration: zp().number.isRequired,
        style: zp().object.isRequired,
        easing: zp().oneOfType([zp().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), zp().func]),
        properties: zp().arrayOf("string"),
        onAnimationEnd: zp().func
      })),
      children: zp().oneOfType([zp().node, zp().func]),
      isActive: zp().bool,
      canBegin: zp().bool,
      onAnimationEnd: zp().func,
      shouldReAnimate: zp().bool,
      onAnimationStart: zp().func,
      onAnimationReStart: zp().func
    };
    const wo = Go
  },
  8967: (pp, op, gp) => {
    gp.d(op, {
      c: () => Pp
    });
    var Zp, Tp = gp(64),
      zp = gp(7691),
      Op = gp(8739),
      Dp = gp(7889),
      ap = gp.n(Dp),
      Bp = gp(8778),
      Ip = gp.n(Bp),
      lp = gp(8038),
      bp = gp.n(lp),
      jp = gp(7794),
      qp = gp.n(jp),
      Cp = gp(8809),
      ip = gp.n(Cp),
      Up = gp(8961),
      rp = gp(8733),
      dp = gp(8584),
      Vp = gp(8895),
      vp = gp(8596),
      Sp = gp(7775),
      Rp = gp(8758),
      Fp = gp(8053),
      Ap = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      yp = ["key"];

    function sp(pp) {
      return sp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, sp(pp)
    }

    function Jp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Lp() {
      return Lp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Lp.apply(this, arguments)
    }

    function kp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Mp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? kp(Object(gp), !0).forEach((function(op) {
          Gp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : kp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function np(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, wp(Zp.key), Zp)
      }
    }

    function Xp(pp, op, gp) {
      return op = Wp(op),
        function(pp, op) {
          if (op && ("object" === sp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, mp() ? Reflect.construct(op, gp || [], Wp(pp).constructor) : op.apply(pp, gp))
    }

    function mp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (mp = function() {
        return !!pp
      })()
    }

    function Wp(pp) {
      return Wp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Wp(pp)
    }

    function cp(pp, op) {
      return cp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, cp(pp, op)
    }

    function Gp(pp, op, gp) {
      return (op = wp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function wp(pp) {
      var op = function(pp, op) {
        if ("object" != sp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != sp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == sp(op) ? op : op + ""
    }
    var Pp = function(pp) {
      function op() {
        var pp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op);
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        return Gp(pp = Xp(this, op, [].concat(Zp)), "state", {
          isAnimationFinished: !0
        }), Gp(pp, "id", (0, Sp.A)("recharts-area-")), Gp(pp, "handleAnimationEnd", (function() {
          var op = pp.props.onAnimationEnd;
          pp.setState({
            isAnimationFinished: !0
          }), ap()(op) && op()
        })), Gp(pp, "handleAnimationStart", (function() {
          var op = pp.props.onAnimationStart;
          pp.setState({
            isAnimationFinished: !1
          }), ap()(op) && op()
        })), pp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && cp(pp, op)
      }(op, pp), gp = op, Zp = [{
        key: "renderDots",
        value: function(pp, gp, Zp) {
          var zp = this.props.isAnimationActive,
            Op = this.state.isAnimationFinished;
          if (zp && !Op) return null;
          var Dp = this.props,
            ap = Dp.dot,
            Bp = Dp.points,
            Ip = Dp.dataKey,
            lp = (0, Fp.d)(this.props, !1),
            bp = (0, Fp.d)(ap, !0),
            jp = Bp.map((function(pp, gp) {
              var Zp = Mp(Mp(Mp({
                key: "dot-".concat(gp),
                r: 3
              }, lp), bp), {}, {
                index: gp,
                cx: pp.x,
                cy: pp.y,
                dataKey: Ip,
                value: pp.value,
                payload: pp.payload,
                points: Bp
              });
              return op.renderDotItem(ap, Zp)
            })),
            qp = {
              clipPath: pp ? "url(#clipPath-".concat(gp ? "" : "dots-").concat(Zp, ")") : null
            };
          return Tp.createElement(dp.b, Lp({
            className: "recharts-area-dots"
          }, qp), jp)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(pp) {
          var op = this.props,
            gp = op.baseLine,
            Zp = op.points,
            zp = op.strokeWidth,
            Op = Zp[0].x,
            Dp = Zp[Zp.length - 1].x,
            ap = pp * Math.abs(Op - Dp),
            Bp = Ip()(Zp.map((function(pp) {
              return pp.y || 0
            })));
          return (0, Sp.u)(gp) && "number" === typeof gp ? Bp = Math.max(gp, Bp) : gp && Array.isArray(gp) && gp.length && (Bp = Math.max(Ip()(gp.map((function(pp) {
            return pp.y || 0
          }))), Bp)), (0, Sp.u)(Bp) ? Tp.createElement("rect", {
            x: Op < Dp ? Op : Op - ap,
            y: 0,
            width: ap,
            height: Math.floor(Bp + (zp ? parseInt("".concat(zp), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(pp) {
          var op = this.props,
            gp = op.baseLine,
            Zp = op.points,
            zp = op.strokeWidth,
            Op = Zp[0].y,
            Dp = Zp[Zp.length - 1].y,
            ap = pp * Math.abs(Op - Dp),
            Bp = Ip()(Zp.map((function(pp) {
              return pp.x || 0
            })));
          return (0, Sp.u)(gp) && "number" === typeof gp ? Bp = Math.max(gp, Bp) : gp && Array.isArray(gp) && gp.length && (Bp = Math.max(Ip()(gp.map((function(pp) {
            return pp.x || 0
          }))), Bp)), (0, Sp.u)(Bp) ? Tp.createElement("rect", {
            x: 0,
            y: Op < Dp ? Op : Op - ap,
            width: Bp + (zp ? parseInt("".concat(zp), 10) : 1),
            height: Math.floor(ap)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(pp) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(pp) : this.renderHorizontalRect(pp)
        }
      }, {
        key: "renderAreaStatically",
        value: function(pp, op, gp, Zp) {
          var zp = this.props,
            Op = zp.layout,
            Dp = zp.type,
            ap = zp.stroke,
            Bp = zp.connectNulls,
            Ip = zp.isRange,
            lp = (zp.ref, Jp(zp, Ap));
          return Tp.createElement(dp.b, {
            clipPath: gp ? "url(#clipPath-".concat(Zp, ")") : null
          }, Tp.createElement(Up.d, Lp({}, (0, Fp.d)(lp, !0), {
            points: pp,
            connectNulls: Bp,
            type: Dp,
            baseLine: op,
            layout: Op,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== ap && Tp.createElement(Up.d, Lp({}, (0, Fp.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Op,
            type: Dp,
            connectNulls: Bp,
            fill: "none",
            points: pp
          })), "none" !== ap && Ip && Tp.createElement(Up.d, Lp({}, (0, Fp.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Op,
            type: Dp,
            connectNulls: Bp,
            fill: "none",
            points: op
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(pp, op) {
          var gp = this,
            Zp = this.props,
            zp = Zp.points,
            Dp = Zp.baseLine,
            ap = Zp.isAnimationActive,
            Bp = Zp.animationBegin,
            Ip = Zp.animationDuration,
            lp = Zp.animationEasing,
            jp = Zp.animationId,
            Cp = this.state,
            ip = Cp.prevPoints,
            Up = Cp.prevBaseLine;
          return Tp.createElement(Op.c, {
            vl: Bp,
            duration: Ip,
            isActive: ap,
            easing: lp,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(jp),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Zp) {
            var Op = Zp.t;
            if (ip) {
              var ap, Bp = ip.length / zp.length,
                Ip = zp.map((function(pp, op) {
                  var gp = Math.floor(op * Bp);
                  if (ip[gp]) {
                    var Zp = ip[gp],
                      Tp = (0, Sp.q)(Zp.x, pp.x),
                      zp = (0, Sp.q)(Zp.y, pp.y);
                    return Mp(Mp({}, pp), {}, {
                      x: Tp(Op),
                      y: zp(Op)
                    })
                  }
                  return pp
                }));
              return ap = (0, Sp.u)(Dp) && "number" === typeof Dp ? (0, Sp.q)(Up, Dp)(Op) : bp()(Dp) || qp()(Dp) ? (0, Sp.q)(Up, 0)(Op) : Dp.map((function(pp, op) {
                var gp = Math.floor(op * Bp);
                if (Up[gp]) {
                  var Zp = Up[gp],
                    Tp = (0, Sp.q)(Zp.x, pp.x),
                    zp = (0, Sp.q)(Zp.y, pp.y);
                  return Mp(Mp({}, pp), {}, {
                    x: Tp(Op),
                    y: zp(Op)
                  })
                }
                return pp
              })), gp.renderAreaStatically(Ip, ap, pp, op)
            }
            return Tp.createElement(dp.b, null, Tp.createElement("defs", null, Tp.createElement("clipPath", {
              id: "animationClipPath-".concat(op)
            }, gp.renderClipRect(Op))), Tp.createElement(dp.b, {
              clipPath: "url(#animationClipPath-".concat(op, ")")
            }, gp.renderAreaStatically(zp, Dp, pp, op)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(pp, op) {
          var gp = this.props,
            Zp = gp.points,
            Tp = gp.baseLine,
            zp = gp.isAnimationActive,
            Op = this.state,
            Dp = Op.prevPoints,
            ap = Op.prevBaseLine,
            Bp = Op.totalLength;
          return zp && Zp && Zp.length && (!Dp && Bp > 0 || !ip()(Dp, Zp) || !ip()(ap, Tp)) ? this.renderAreaWithAnimation(pp, op) : this.renderAreaStatically(Zp, Tp, pp, op)
        }
      }, {
        key: "render",
        value: function() {
          var pp, op = this.props,
            gp = op.hide,
            Zp = op.dot,
            Op = op.points,
            Dp = op.className,
            ap = op.top,
            Bp = op.left,
            Ip = op.xAxis,
            lp = op.yAxis,
            jp = op.width,
            qp = op.height,
            Cp = op.isAnimationActive,
            ip = op.id;
          if (gp || !Op || !Op.length) return null;
          var Up = this.state.isAnimationFinished,
            rp = 1 === Op.length,
            vp = (0, zp.e)("recharts-area", Dp),
            Sp = Ip && Ip.allowDataOverflow,
            Rp = lp && lp.allowDataOverflow,
            Ap = Sp || Rp,
            yp = bp()(ip) ? this.id : ip,
            sp = null !== (pp = (0, Fp.d)(Zp, !1)) && void 0 !== pp ? pp : {
              r: 3,
              strokeWidth: 2
            },
            Jp = sp.r,
            Lp = void 0 === Jp ? 3 : Jp,
            kp = sp.strokeWidth,
            Mp = void 0 === kp ? 2 : kp,
            np = ((0, Fp.t)(Zp) ? Zp : {}).clipDot,
            Xp = void 0 === np || np,
            mp = 2 * Lp + Mp;
          return Tp.createElement(dp.b, {
            className: vp
          }, Sp || Rp ? Tp.createElement("defs", null, Tp.createElement("clipPath", {
            id: "clipPath-".concat(yp)
          }, Tp.createElement("rect", {
            x: Sp ? Bp : Bp - jp / 2,
            y: Rp ? ap : ap - qp / 2,
            width: Sp ? jp : 2 * jp,
            height: Rp ? qp : 2 * qp
          })), !Xp && Tp.createElement("clipPath", {
            id: "clipPath-dots-".concat(yp)
          }, Tp.createElement("rect", {
            x: Bp - mp / 2,
            y: ap - mp / 2,
            width: jp + mp,
            height: qp + mp
          }))) : null, rp ? null : this.renderArea(Ap, yp), (Zp || rp) && this.renderDots(Ap, Xp, yp), (!Cp || Up) && Vp.d.renderCallByParent(this.props, Op))
        }
      }], Dp = [{
        key: "getDerivedStateFromProps",
        value: function(pp, op) {
          return pp.animationId !== op.prevAnimationId ? {
            prevAnimationId: pp.animationId,
            curPoints: pp.points,
            curBaseLine: pp.baseLine,
            prevPoints: op.curPoints,
            prevBaseLine: op.curBaseLine
          } : pp.points !== op.curPoints || pp.baseLine !== op.curBaseLine ? {
            curPoints: pp.points,
            curBaseLine: pp.baseLine
          } : null
        }
      }], Zp && np(gp.prototype, Zp), Dp && np(gp, Dp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Zp, Dp
    }(Tp.PureComponent);
    Zp = Pp, Gp(Pp, "displayName", "Area"), Gp(Pp, "defaultProps", {
      stroke: "#3182bd",
      fill: "#3182bd",
      fillOpacity: .6,
      xAxisId: 0,
      yAxisId: 0,
      legendType: "line",
      connectNulls: !1,
      points: [],
      dot: !1,
      activeDot: !0,
      hide: !1,
      isAnimationActive: !vp.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), Gp(Pp, "getBaseValue", (function(pp, op, gp, Zp) {
      var Tp = pp.layout,
        zp = pp.baseValue,
        Op = op.props.baseValue,
        Dp = null !== Op && void 0 !== Op ? Op : zp;
      if ((0, Sp.u)(Dp) && "number" === typeof Dp) return Dp;
      var ap = "horizontal" === Tp ? Zp : gp,
        Bp = ap.scale.domain();
      if ("number" === ap.type) {
        var Ip = Math.max(Bp[0], Bp[1]),
          lp = Math.min(Bp[0], Bp[1]);
        return "dataMin" === Dp ? lp : "dataMax" === Dp || Ip < 0 ? Ip : Math.max(Math.min(Bp[0], Bp[1]), 0)
      }
      return "dataMin" === Dp ? Bp[0] : "dataMax" === Dp ? Bp[1] : Bp[0]
    })), Gp(Pp, "getComposedData", (function(pp) {
      var op, gp = pp.props,
        Tp = pp.item,
        zp = pp.xAxis,
        Op = pp.yAxis,
        Dp = pp.xAxisTicks,
        ap = pp.yAxisTicks,
        Bp = pp.bandSize,
        Ip = pp.dataKey,
        lp = pp.stackedData,
        bp = pp.dataStartIndex,
        jp = pp.displayedData,
        qp = pp.offset,
        Cp = gp.layout,
        ip = lp && lp.length,
        Up = Zp.getBaseValue(gp, Tp, zp, Op),
        rp = "horizontal" === Cp,
        dp = !1,
        Vp = jp.map((function(pp, op) {
          var gp;
          ip ? gp = lp[bp + op] : (gp = (0, Rp._)(pp, Ip), Array.isArray(gp) ? dp = !0 : gp = [Up, gp]);
          var Zp = null == gp[1] || ip && null == (0, Rp._)(pp, Ip);
          return rp ? {
            x: (0, Rp.G)({
              axis: zp,
              ticks: Dp,
              bandSize: Bp,
              entry: pp,
              index: op
            }),
            y: Zp ? null : Op.scale(gp[1]),
            value: gp,
            payload: pp
          } : {
            x: Zp ? null : zp.scale(gp[1]),
            y: (0, Rp.G)({
              axis: Op,
              ticks: ap,
              bandSize: Bp,
              entry: pp,
              index: op
            }),
            value: gp,
            payload: pp
          }
        }));
      return op = ip || dp ? Vp.map((function(pp) {
        var op = Array.isArray(pp.value) ? pp.value[0] : null;
        return rp ? {
          x: pp.x,
          y: null != op && null != pp.y ? Op.scale(op) : null
        } : {
          x: null != op ? zp.scale(op) : null,
          y: pp.y
        }
      })) : rp ? Op.scale(Up) : zp.scale(Up), Mp({
        points: Vp,
        baseLine: op,
        layout: Cp,
        isRange: dp
      }, qp)
    })), Gp(Pp, "renderDotItem", (function(pp, op) {
      var gp;
      if (Tp.isValidElement(pp)) gp = Tp.cloneElement(pp, op);
      else if (ap()(pp)) gp = pp(op);
      else {
        var Zp = (0, zp.e)("recharts-area-dot", "boolean" !== typeof pp ? pp.className : ""),
          Op = op.key,
          Dp = Jp(op, yp);
        gp = Tp.createElement(rp.b, Lp({}, Dp, {
          key: Op,
          className: Zp
        }))
      }
      return gp
    }))
  },
  8882: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ep
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8739),
      Op = gp(8809),
      Dp = gp.n(Op),
      ap = gp(8038),
      Bp = gp.n(ap),
      Ip = gp(8584),
      lp = gp(8820),
      bp = gp(8890),
      jp = gp(8895),
      qp = gp(7775),
      Cp = gp(8053),
      ip = gp(8596),
      Up = gp(8758),
      rp = gp(8082),
      dp = gp(8574),
      Vp = gp(8901),
      vp = ["x", "y"];

    function Sp(pp) {
      return Sp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Sp(pp)
    }

    function Rp() {
      return Rp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Rp.apply(this, arguments)
    }

    function Fp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Ap(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Fp(Object(gp), !0).forEach((function(op) {
          yp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Fp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function yp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Sp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Sp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Sp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function sp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Jp(pp, op) {
      var gp = pp.x,
        Zp = pp.y,
        Tp = sp(pp, vp),
        zp = "".concat(gp),
        Op = parseInt(zp, 10),
        Dp = "".concat(Zp),
        ap = parseInt(Dp, 10),
        Bp = "".concat(op.height || Tp.height),
        Ip = parseInt(Bp, 10),
        lp = "".concat(op.width || Tp.width),
        bp = parseInt(lp, 10);
      return Ap(Ap(Ap(Ap(Ap({}, op), Tp), Op ? {
        x: Op
      } : {}), ap ? {
        y: ap
      } : {}), {}, {
        height: Ip,
        width: bp,
        name: op.name,
        radius: op.radius
      })
    }

    function Lp(pp) {
      return Zp.createElement(Vp.b, Rp({
        shapeType: "rectangle",
        propTransformer: Jp,
        activeClassName: "recharts-active-bar"
      }, pp))
    }
    var kp, Mp = ["value", "background"];

    function np(pp) {
      return np = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, np(pp)
    }

    function Xp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function mp() {
      return mp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, mp.apply(this, arguments)
    }

    function Wp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function cp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Wp(Object(gp), !0).forEach((function(op) {
          xp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Wp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Gp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Qp(Zp.key), Zp)
      }
    }

    function wp(pp, op, gp) {
      return op = Hp(op),
        function(pp, op) {
          if (op && ("object" === np(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Pp() ? Reflect.construct(op, gp || [], Hp(pp).constructor) : op.apply(pp, gp))
    }

    function Pp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Pp = function() {
        return !!pp
      })()
    }

    function Hp(pp) {
      return Hp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Hp(pp)
    }

    function Yp(pp, op) {
      return Yp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Yp(pp, op)
    }

    function xp(pp, op, gp) {
      return (op = Qp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Qp(pp) {
      var op = function(pp, op) {
        if ("object" != np(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != np(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == np(op) ? op : op + ""
    }
    var Ep = function(pp) {
      function op() {
        var pp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op);
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        return xp(pp = wp(this, op, [].concat(Zp)), "state", {
          isAnimationFinished: !1
        }), xp(pp, "id", (0, qp.A)("recharts-bar-")), xp(pp, "handleAnimationEnd", (function() {
          var op = pp.props.onAnimationEnd;
          pp.setState({
            isAnimationFinished: !0
          }), op && op()
        })), xp(pp, "handleAnimationStart", (function() {
          var op = pp.props.onAnimationStart;
          pp.setState({
            isAnimationFinished: !1
          }), op && op()
        })), pp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Yp(pp, op)
      }(op, pp), gp = op, Op = [{
        key: "renderRectanglesStatically",
        value: function(pp) {
          var op = this,
            gp = this.props,
            Tp = gp.shape,
            zp = gp.dataKey,
            Op = gp.activeIndex,
            Dp = gp.activeBar,
            ap = (0, Cp.d)(this.props, !1);
          return pp && pp.map((function(pp, gp) {
            var Bp = gp === Op,
              lp = Bp ? Dp : Tp,
              bp = cp(cp(cp({}, ap), pp), {}, {
                isActive: Bp,
                option: lp,
                index: gp,
                dataKey: zp,
                onAnimationStart: op.handleAnimationStart,
                onAnimationEnd: op.handleAnimationEnd
              });
            return Zp.createElement(Ip.b, mp({
              className: "recharts-bar-rectangle"
            }, (0, rp.q)(op.props, pp, gp), {
              key: "rectangle-".concat(null === pp || void 0 === pp ? void 0 : pp.x, "-").concat(null === pp || void 0 === pp ? void 0 : pp.y, "-").concat(null === pp || void 0 === pp ? void 0 : pp.value, "-").concat(gp)
            }), Zp.createElement(Lp, bp))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.data,
            Tp = op.layout,
            Op = op.isAnimationActive,
            Dp = op.animationBegin,
            ap = op.animationDuration,
            Bp = op.animationEasing,
            lp = op.animationId,
            bp = this.state.prevData;
          return Zp.createElement(zp.c, {
            vl: Dp,
            duration: ap,
            isActive: Op,
            easing: Bp,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(lp),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(op) {
            var zp = op.t,
              Op = gp.map((function(pp, op) {
                var gp = bp && bp[op];
                if (gp) {
                  var Zp = (0, qp.q)(gp.x, pp.x),
                    Op = (0, qp.q)(gp.y, pp.y),
                    Dp = (0, qp.q)(gp.width, pp.width),
                    ap = (0, qp.q)(gp.height, pp.height);
                  return cp(cp({}, pp), {}, {
                    x: Zp(zp),
                    y: Op(zp),
                    width: Dp(zp),
                    height: ap(zp)
                  })
                }
                if ("horizontal" === Tp) {
                  var Bp = (0, qp.q)(0, pp.height)(zp);
                  return cp(cp({}, pp), {}, {
                    y: pp.y + pp.height - Bp,
                    height: Bp
                  })
                }
                var Ip = (0, qp.q)(0, pp.width)(zp);
                return cp(cp({}, pp), {}, {
                  width: Ip
                })
              }));
            return Zp.createElement(Ip.b, null, pp.renderRectanglesStatically(Op))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var pp = this.props,
            op = pp.data,
            gp = pp.isAnimationActive,
            Zp = this.state.prevData;
          return !(gp && op && op.length) || Zp && Dp()(Zp, op) ? this.renderRectanglesStatically(op) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.data,
            Tp = op.dataKey,
            zp = op.activeIndex,
            Op = (0, Cp.d)(this.props.background, !1);
          return gp.map((function(op, gp) {
            op.value;
            var Dp = op.background,
              ap = Xp(op, Mp);
            if (!Dp) return null;
            var Bp = cp(cp(cp(cp(cp({}, ap), {}, {
              fill: "#eee"
            }, Dp), Op), (0, rp.q)(pp.props, op, gp)), {}, {
              onAnimationStart: pp.handleAnimationStart,
              onAnimationEnd: pp.handleAnimationEnd,
              dataKey: Tp,
              index: gp,
              className: "recharts-bar-background-rectangle"
            });
            return Zp.createElement(Lp, mp({
              key: "background-bar-".concat(gp),
              option: pp.props.background,
              isActive: gp === zp
            }, Bp))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(pp, op) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var gp = this.props,
            Tp = gp.data,
            zp = gp.xAxis,
            Op = gp.yAxis,
            Dp = gp.layout,
            ap = gp.children,
            Bp = (0, Cp.h)(ap, lp.d);
          if (!Bp) return null;
          var bp = "vertical" === Dp ? Tp[0].height / 2 : Tp[0].width / 2,
            jp = function(pp, op) {
              var gp = Array.isArray(pp.value) ? pp.value[1] : pp.value;
              return {
                x: pp.x,
                y: pp.y,
                value: gp,
                errorVal: (0, Up._)(pp, op)
              }
            },
            qp = {
              clipPath: pp ? "url(#clipPath-".concat(op, ")") : null
            };
          return Zp.createElement(Ip.b, qp, Bp.map((function(pp) {
            return Zp.cloneElement(pp, {
              key: "error-bar-".concat(op, "-").concat(pp.props.dataKey),
              data: Tp,
              xAxis: zp,
              yAxis: Op,
              layout: Dp,
              offset: bp,
              dataPointFormatter: jp
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var pp = this.props,
            op = pp.hide,
            gp = pp.data,
            zp = pp.className,
            Op = pp.xAxis,
            Dp = pp.yAxis,
            ap = pp.left,
            lp = pp.top,
            bp = pp.width,
            qp = pp.height,
            Cp = pp.isAnimationActive,
            ip = pp.background,
            Up = pp.id;
          if (op || !gp || !gp.length) return null;
          var rp = this.state.isAnimationFinished,
            dp = (0, Tp.e)("recharts-bar", zp),
            Vp = Op && Op.allowDataOverflow,
            vp = Dp && Dp.allowDataOverflow,
            Sp = Vp || vp,
            Rp = Bp()(Up) ? this.id : Up;
          return Zp.createElement(Ip.b, {
            className: dp
          }, Vp || vp ? Zp.createElement("defs", null, Zp.createElement("clipPath", {
            id: "clipPath-".concat(Rp)
          }, Zp.createElement("rect", {
            x: Vp ? ap : ap - bp / 2,
            y: vp ? lp : lp - qp / 2,
            width: Vp ? bp : 2 * bp,
            height: vp ? qp : 2 * qp
          }))) : null, Zp.createElement(Ip.b, {
            className: "recharts-bar-rectangles",
            clipPath: Sp ? "url(#clipPath-".concat(Rp, ")") : null
          }, ip ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Sp, Rp), (!Cp || rp) && jp.d.renderCallByParent(this.props, gp))
        }
      }], ap = [{
        key: "getDerivedStateFromProps",
        value: function(pp, op) {
          return pp.animationId !== op.prevAnimationId ? {
            prevAnimationId: pp.animationId,
            curData: pp.data,
            prevData: op.curData
          } : pp.data !== op.curData ? {
            curData: pp.data
          } : null
        }
      }], Op && Gp(gp.prototype, Op), ap && Gp(gp, ap), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Op, ap
    }(Zp.PureComponent);
    kp = Ep, xp(Ep, "displayName", "Bar"), xp(Ep, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !ip.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), xp(Ep, "getComposedData", (function(pp) {
      var op = pp.props,
        gp = pp.item,
        Zp = pp.barPosition,
        Tp = pp.bandSize,
        zp = pp.xAxis,
        Op = pp.yAxis,
        Dp = pp.xAxisTicks,
        ap = pp.yAxisTicks,
        Bp = pp.stackedData,
        Ip = pp.dataStartIndex,
        lp = pp.displayedData,
        jp = pp.offset,
        ip = (0, Up.o)(Zp, gp);
      if (!ip) return null;
      var rp = op.layout,
        Vp = gp.type.defaultProps,
        vp = void 0 !== Vp ? cp(cp({}, Vp), gp.props) : gp.props,
        Sp = vp.dataKey,
        Rp = vp.children,
        Fp = vp.minPointSize,
        Ap = "horizontal" === rp ? Op : zp,
        yp = Bp ? Ap.scale.domain() : null,
        sp = (0, Up.C)({
          numericAxis: Ap
        }),
        Jp = (0, Cp.h)(Rp, bp.d),
        Lp = lp.map((function(pp, op) {
          var Zp, lp, bp, jp, Cp, Vp;
          Bp ? Zp = (0, Up.sb)(Bp[Ip + op], yp) : (Zp = (0, Up._)(pp, Sp), Array.isArray(Zp) || (Zp = [sp, Zp]));
          var vp = function(pp) {
            var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(gp, Zp) {
              if ("number" === typeof pp) return pp;
              var Tp = (0, qp.u)(gp) || (0, qp.r)(gp);
              return Tp ? pp(gp, Zp) : (Tp || (0, dp.c)(!1), op)
            }
          }(Fp, kp.defaultProps.minPointSize)(Zp[1], op);
          if ("horizontal" === rp) {
            var Rp, Ap = [Op.scale(Zp[0]), Op.scale(Zp[1])],
              Lp = Ap[0],
              Mp = Ap[1];
            lp = (0, Up.E)({
              axis: zp,
              ticks: Dp,
              bandSize: Tp,
              offset: ip.offset,
              entry: pp,
              index: op
            }), bp = null !== (Rp = null !== Mp && void 0 !== Mp ? Mp : Lp) && void 0 !== Rp ? Rp : void 0, jp = ip.size;
            var np = Lp - Mp;
            if (Cp = Number.isNaN(np) ? 0 : np, Vp = {
                x: lp,
                y: Op.y,
                width: jp,
                height: Op.height
              }, Math.abs(vp) > 0 && Math.abs(Cp) < Math.abs(vp)) {
              var Xp = (0, qp.y)(Cp || vp) * (Math.abs(vp) - Math.abs(Cp));
              bp -= Xp, Cp += Xp
            }
          } else {
            var mp = [zp.scale(Zp[0]), zp.scale(Zp[1])],
              Wp = mp[0],
              Gp = mp[1];
            if (lp = Wp, bp = (0, Up.E)({
                axis: Op,
                ticks: ap,
                bandSize: Tp,
                offset: ip.offset,
                entry: pp,
                index: op
              }), jp = Gp - Wp, Cp = ip.size, Vp = {
                x: zp.x,
                y: bp,
                width: zp.width,
                height: Cp
              }, Math.abs(vp) > 0 && Math.abs(jp) < Math.abs(vp)) jp += (0, qp.y)(jp || vp) * (Math.abs(vp) - Math.abs(jp))
          }
          return cp(cp(cp({}, pp), {}, {
            x: lp,
            y: bp,
            width: jp,
            height: Cp,
            value: Bp ? Zp : Zp[1],
            payload: pp,
            background: Vp
          }, Jp && Jp[op] && Jp[op].props), {}, {
            tooltipPayload: [(0, Up.Z)(gp, pp)],
            tooltipPosition: {
              x: lp + jp / 2,
              y: bp + Cp / 2
            }
          })
        }));
      return cp({
        data: Lp,
        layout: rp
      }, jp)
    }))
  },
  8985: (pp, op, gp) => {
    gp.d(op, {
      e: () => np
    });
    var Zp = gp(64),
      Tp = gp(7889),
      zp = gp.n(Tp),
      Op = gp(7808),
      Dp = gp.n(Op),
      ap = gp(7691),
      Bp = gp(8073),
      Ip = gp(8584),
      lp = gp(8747),
      bp = gp(8830),
      jp = gp(7775),
      qp = gp(8082),
      Cp = gp(8053),
      ip = gp(8994),
      Up = ["viewBox"],
      rp = ["viewBox"],
      dp = ["ticks"];

    function Vp(pp) {
      return Vp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Vp(pp)
    }

    function vp() {
      return vp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, vp.apply(this, arguments)
    }

    function Sp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Rp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Sp(Object(gp), !0).forEach((function(op) {
          kp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Sp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Fp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Ap(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Mp(Zp.key), Zp)
      }
    }

    function yp(pp, op, gp) {
      return op = Jp(op),
        function(pp, op) {
          if (op && ("object" === Vp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, sp() ? Reflect.construct(op, gp || [], Jp(pp).constructor) : op.apply(pp, gp))
    }

    function sp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (sp = function() {
        return !!pp
      })()
    }

    function Jp(pp) {
      return Jp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Jp(pp)
    }

    function Lp(pp, op) {
      return Lp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Lp(pp, op)
    }

    function kp(pp, op, gp) {
      return (op = Mp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Mp(pp) {
      var op = function(pp, op) {
        if ("object" != Vp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Vp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Vp(op) ? op : op + ""
    }
    var np = function(pp) {
      function op(pp) {
        var gp;
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), (gp = yp(this, op, [pp])).state = {
          fontSize: "",
          letterSpacing: ""
        }, gp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Lp(pp, op)
      }(op, pp), gp = op, Op = [{
        key: "renderTickItem",
        value: function(pp, op, gp) {
          var Tp = (0, ap.e)(op.className, "recharts-cartesian-axis-tick-value");
          return Zp.isValidElement(pp) ? Zp.cloneElement(pp, Rp(Rp({}, op), {}, {
            className: Tp
          })) : zp()(pp) ? pp(Rp(Rp({}, op), {}, {
            className: Tp
          })) : Zp.createElement(lp.d, vp({}, op, {
            className: "recharts-cartesian-axis-tick-value"
          }), gp)
        }
      }], (Tp = [{
        key: "shouldComponentUpdate",
        value: function(pp, op) {
          var gp = pp.viewBox,
            Zp = Fp(pp, Up),
            Tp = this.props,
            zp = Tp.viewBox,
            Op = Fp(Tp, rp);
          return !(0, Bp.d)(gp, zp) || !(0, Bp.d)(Zp, Op) || !(0, Bp.d)(op, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var pp = this.layerReference;
          if (pp) {
            var op = pp.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            op && this.setState({
              fontSize: window.getComputedStyle(op).fontSize,
              letterSpacing: window.getComputedStyle(op).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(pp) {
          var op, gp, Zp, Tp, zp, Op, Dp = this.props,
            ap = Dp.x,
            Bp = Dp.y,
            Ip = Dp.width,
            lp = Dp.height,
            bp = Dp.orientation,
            qp = Dp.tickSize,
            Cp = Dp.mirror,
            ip = Dp.tickMargin,
            Up = Cp ? -1 : 1,
            rp = pp.tickSize || qp,
            dp = (0, jp.u)(pp.tickCoord) ? pp.tickCoord : pp.coordinate;
          switch (bp) {
            case "top":
              op = gp = pp.coordinate, Op = (Zp = (Tp = Bp + +!Cp * lp) - Up * rp) - Up * ip, zp = dp;
              break;
            case "left":
              Zp = Tp = pp.coordinate, zp = (op = (gp = ap + +!Cp * Ip) - Up * rp) - Up * ip, Op = dp;
              break;
            case "right":
              Zp = Tp = pp.coordinate, zp = (op = (gp = ap + +Cp * Ip) + Up * rp) + Up * ip, Op = dp;
              break;
            default:
              op = gp = pp.coordinate, Op = (Zp = (Tp = Bp + +Cp * lp) + Up * rp) + Up * ip, zp = dp
          }
          return {
            line: {
              x1: op,
              y1: Zp,
              x2: gp,
              y2: Tp
            },
            Ll: {
              x: zp,
              y: Op
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var pp, op = this.props,
            gp = op.orientation,
            Zp = op.mirror;
          switch (gp) {
            case "left":
              pp = Zp ? "start" : "end";
              break;
            case "right":
              pp = Zp ? "end" : "start";
              break;
            default:
              pp = "middle"
          }
          return pp
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var pp = this.props,
            op = pp.orientation,
            gp = pp.mirror,
            Zp = "end";
          switch (op) {
            case "left":
            case "right":
              Zp = "middle";
              break;
            case "top":
              Zp = gp ? "start" : "end";
              break;
            default:
              Zp = gp ? "end" : "start"
          }
          return Zp
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var pp = this.props,
            op = pp.x,
            gp = pp.y,
            Tp = pp.width,
            zp = pp.height,
            Op = pp.orientation,
            Bp = pp.mirror,
            Ip = pp.axisLine,
            lp = Rp(Rp(Rp({}, (0, Cp.d)(this.props, !1)), (0, Cp.d)(Ip, !1)), {}, {
              fill: "none"
            });
          if ("top" === Op || "bottom" === Op) {
            var bp = +("top" === Op && !Bp || "bottom" === Op && Bp);
            lp = Rp(Rp({}, lp), {}, {
              x1: op,
              y1: gp + bp * zp,
              x2: op + Tp,
              y2: gp + bp * zp
            })
          } else {
            var jp = +("left" === Op && !Bp || "right" === Op && Bp);
            lp = Rp(Rp({}, lp), {}, {
              x1: op + jp * Tp,
              y1: gp,
              x2: op + jp * Tp,
              y2: gp + zp
            })
          }
          return Zp.createElement("line", vp({}, lp, {
            className: (0, ap.e)("recharts-cartesian-axis-line", Dp()(Ip, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(pp, gp, Tp) {
          var Op = this,
            Bp = this.props,
            lp = Bp.tickLine,
            bp = Bp.stroke,
            jp = Bp.Ll,
            Up = Bp.tickFormatter,
            rp = Bp.unit,
            dp = (0, ip.e)(Rp(Rp({}, this.props), {}, {
              ticks: pp
            }), gp, Tp),
            Vp = this.getTickTextAnchor(),
            Sp = this.getTickVerticalAnchor(),
            Fp = (0, Cp.d)(this.props, !1),
            Ap = (0, Cp.d)(jp, !1),
            yp = Rp(Rp({}, Fp), {}, {
              fill: "none"
            }, (0, Cp.d)(lp, !1)),
            sp = dp.map((function(pp, gp) {
              var Tp = Op.getTickLineCoord(pp),
                Bp = Tp.line,
                Cp = Tp.Ll,
                ip = Rp(Rp(Rp(Rp({
                  textAnchor: Vp,
                  verticalAnchor: Sp
                }, Fp), {}, {
                  stroke: "none",
                  fill: bp
                }, Ap), Cp), {}, {
                  index: gp,
                  payload: pp,
                  visibleTicksCount: dp.length,
                  tickFormatter: Up
                });
              return Zp.createElement(Ip.b, vp({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(pp.value, "-").concat(pp.coordinate, "-").concat(pp.tickCoord)
              }, (0, qp.q)(Op.props, pp, gp)), lp && Zp.createElement("line", vp({}, yp, Bp, {
                className: (0, ap.e)("recharts-cartesian-axis-tick-line", Dp()(lp, "className"))
              })), jp && op.renderTickItem(jp, ip, "".concat(zp()(Up) ? Up(pp.value, gp) : pp.value).concat(rp || "")))
            }));
          return Zp.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, sp)
        }
      }, {
        key: "render",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.axisLine,
            Tp = op.width,
            Op = op.height,
            Dp = op.ticksGenerator,
            Bp = op.className;
          if (op.hide) return null;
          var lp = this.props,
            jp = lp.ticks,
            qp = Fp(lp, dp),
            Cp = jp;
          return zp()(Dp) && (Cp = jp && jp.length > 0 ? Dp(this.props) : Dp(qp)), Tp <= 0 || Op <= 0 || !Cp || !Cp.length ? null : Zp.createElement(Ip.b, {
            className: (0, ap.e)("recharts-cartesian-axis", Bp),
            ref: function(op) {
              pp.layerReference = op
            }
          }, gp && this.renderAxisLine(), this.renderTicks(Cp, this.state.fontSize, this.state.letterSpacing), bp.e.renderCallByParent(this.props))
        }
      }]) && Ap(gp.prototype, Tp), Op && Ap(gp, Op), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, Op
    }(Zp.Component);
    kp(np, "displayName", "CartesianAxis"), kp(np, "defaultProps", {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      viewBox: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      orientation: "bottom",
      ticks: [],
      stroke: "#666",
      tickLine: !0,
      axisLine: !0,
      Ll: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9004: (pp, op, gp) => {
    gp.d(op, {
      e: () => kp
    });
    var Zp = gp(64),
      Tp = gp(7889),
      zp = gp.n(Tp),
      Op = gp(8045),
      Dp = gp(7775),
      ap = gp(8053),
      Bp = gp(8758),
      Ip = gp(8994),
      lp = gp(8985),
      bp = gp(8933),
      jp = ["x1", "y1", "x2", "y2", "key"],
      qp = ["offset"];

    function Cp(pp) {
      return Cp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Cp(pp)
    }

    function ip(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Up(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? ip(Object(gp), !0).forEach((function(op) {
          rp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : ip(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function rp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Cp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Cp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Cp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function dp() {
      return dp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, dp.apply(this, arguments)
    }

    function Vp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var vp = function(pp) {
      var op = pp.fill;
      if (!op || "none" === op) return null;
      var gp = pp.fillOpacity,
        Tp = pp.x,
        zp = pp.y,
        Op = pp.width,
        Dp = pp.height,
        ap = pp.ry;
      return Zp.createElement("rect", {
        x: Tp,
        y: zp,
        ry: ap,
        width: Op,
        height: Dp,
        stroke: "none",
        fill: op,
        fillOpacity: gp,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Sp(pp, op) {
      var gp;
      if (Zp.isValidElement(pp)) gp = Zp.cloneElement(pp, op);
      else if (zp()(pp)) gp = pp(op);
      else {
        var Tp = op.x1,
          Op = op.y1,
          Dp = op.x2,
          Bp = op.y2,
          Ip = op.key,
          lp = Vp(op, jp),
          bp = (0, ap.d)(lp, !1),
          Cp = (bp.offset, Vp(bp, qp));
        gp = Zp.createElement("line", dp({}, Cp, {
          x1: Tp,
          y1: Op,
          x2: Dp,
          y2: Bp,
          fill: "none",
          key: Ip
        }))
      }
      return gp
    }

    function Rp(pp) {
      var op = pp.x,
        gp = pp.width,
        Tp = pp.horizontal,
        zp = void 0 === Tp || Tp,
        Op = pp.horizontalPoints;
      if (!zp || !Op || !Op.length) return null;
      var Dp = Op.map((function(Zp, Tp) {
        var Op = Up(Up({}, pp), {}, {
          x1: op,
          y1: Zp,
          x2: op + gp,
          y2: Zp,
          key: "line-".concat(Tp),
          index: Tp
        });
        return Sp(zp, Op)
      }));
      return Zp.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, Dp)
    }

    function Fp(pp) {
      var op = pp.y,
        gp = pp.height,
        Tp = pp.vertical,
        zp = void 0 === Tp || Tp,
        Op = pp.verticalPoints;
      if (!zp || !Op || !Op.length) return null;
      var Dp = Op.map((function(Zp, Tp) {
        var Op = Up(Up({}, pp), {}, {
          x1: Zp,
          y1: op,
          x2: Zp,
          y2: op + gp,
          key: "line-".concat(Tp),
          index: Tp
        });
        return Sp(zp, Op)
      }));
      return Zp.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, Dp)
    }

    function Ap(pp) {
      var op = pp.horizontalFill,
        gp = pp.fillOpacity,
        Tp = pp.x,
        zp = pp.y,
        Op = pp.width,
        Dp = pp.height,
        ap = pp.horizontalPoints,
        Bp = pp.horizontal;
      if (!(void 0 === Bp || Bp) || !op || !op.length) return null;
      var Ip = ap.map((function(pp) {
        return Math.round(pp + zp - zp)
      })).sort((function(pp, op) {
        return pp - op
      }));
      zp !== Ip[0] && Ip.unshift(0);
      var lp = Ip.map((function(pp, ap) {
        var Bp = !Ip[ap + 1] ? zp + Dp - pp : Ip[ap + 1] - pp;
        if (Bp <= 0) return null;
        var lp = ap % op.length;
        return Zp.createElement("rect", {
          key: "react-".concat(ap),
          y: pp,
          x: Tp,
          height: Bp,
          width: Op,
          stroke: "none",
          fill: op[lp],
          fillOpacity: gp,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Zp.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, lp)
    }

    function yp(pp) {
      var op = pp.vertical,
        gp = void 0 === op || op,
        Tp = pp.verticalFill,
        zp = pp.fillOpacity,
        Op = pp.x,
        Dp = pp.y,
        ap = pp.width,
        Bp = pp.height,
        Ip = pp.verticalPoints;
      if (!gp || !Tp || !Tp.length) return null;
      var lp = Ip.map((function(pp) {
        return Math.round(pp + Op - Op)
      })).sort((function(pp, op) {
        return pp - op
      }));
      Op !== lp[0] && lp.unshift(0);
      var bp = lp.map((function(pp, op) {
        var gp = !lp[op + 1] ? Op + ap - pp : lp[op + 1] - pp;
        if (gp <= 0) return null;
        var Ip = op % Tp.length;
        return Zp.createElement("rect", {
          key: "react-".concat(op),
          x: pp,
          y: Dp,
          width: gp,
          height: Bp,
          stroke: "none",
          fill: Tp[Ip],
          fillOpacity: zp,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Zp.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, bp)
    }
    var sp = function(pp, op) {
        var gp = pp.xAxis,
          Zp = pp.width,
          Tp = pp.height,
          zp = pp.offset;
        return (0, Bp.K)((0, Ip.e)(Up(Up(Up({}, lp.e.defaultProps), gp), {}, {
          ticks: (0, Bp.T)(gp, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Zp,
            height: Tp
          }
        })), zp.left, zp.left + zp.width, op)
      },
      Jp = function(pp, op) {
        var gp = pp.yAxis,
          Zp = pp.width,
          Tp = pp.height,
          zp = pp.offset;
        return (0, Bp.K)((0, Ip.e)(Up(Up(Up({}, lp.e.defaultProps), gp), {}, {
          ticks: (0, Bp.T)(gp, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Zp,
            height: Tp
          }
        })), zp.top, zp.top + zp.height, op)
      },
      Lp = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function kp(pp) {
      var op, gp, Tp, ap, Bp, Ip, lp = (0, bp.i)(),
        jp = (0, bp.g)(),
        qp = (0, bp.p)(),
        ip = Up(Up({}, pp), {}, {
          stroke: null !== (op = pp.stroke) && void 0 !== op ? op : Lp.stroke,
          fill: null !== (gp = pp.fill) && void 0 !== gp ? gp : Lp.fill,
          horizontal: null !== (Tp = pp.horizontal) && void 0 !== Tp ? Tp : Lp.horizontal,
          horizontalFill: null !== (ap = pp.horizontalFill) && void 0 !== ap ? ap : Lp.horizontalFill,
          vertical: null !== (Bp = pp.vertical) && void 0 !== Bp ? Bp : Lp.vertical,
          verticalFill: null !== (Ip = pp.verticalFill) && void 0 !== Ip ? Ip : Lp.verticalFill,
          x: (0, Dp.u)(pp.x) ? pp.x : qp.left,
          y: (0, Dp.u)(pp.y) ? pp.y : qp.top,
          width: (0, Dp.u)(pp.width) ? pp.width : qp.width,
          height: (0, Dp.u)(pp.height) ? pp.height : qp.height
        }),
        rp = ip.x,
        Vp = ip.y,
        Sp = ip.width,
        kp = ip.height,
        Mp = ip.syncWithTicks,
        np = ip.horizontalValues,
        Xp = ip.verticalValues,
        mp = (0, bp.f)(),
        Wp = (0, bp.y)();
      if (!(0, Dp.u)(Sp) || Sp <= 0 || !(0, Dp.u)(kp) || kp <= 0 || !(0, Dp.u)(rp) || rp !== +rp || !(0, Dp.u)(Vp) || Vp !== +Vp) return null;
      var cp = ip.verticalCoordinatesGenerator || sp,
        Gp = ip.horizontalCoordinatesGenerator || Jp,
        wp = ip.horizontalPoints,
        Pp = ip.verticalPoints;
      if ((!wp || !wp.length) && zp()(Gp)) {
        var Hp = np && np.length,
          Yp = Gp({
            yAxis: Wp ? Up(Up({}, Wp), {}, {
              ticks: Hp ? np : Wp.ticks
            }) : void 0,
            width: lp,
            height: jp,
            offset: qp
          }, !!Hp || Mp);
        (0, Op.e)(Array.isArray(Yp), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Cp(Yp), "]")), Array.isArray(Yp) && (wp = Yp)
      }
      if ((!Pp || !Pp.length) && zp()(cp)) {
        var xp = Xp && Xp.length,
          Qp = cp({
            xAxis: mp ? Up(Up({}, mp), {}, {
              ticks: xp ? Xp : mp.ticks
            }) : void 0,
            width: lp,
            height: jp,
            offset: qp
          }, !!xp || Mp);
        (0, Op.e)(Array.isArray(Qp), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Cp(Qp), "]")), Array.isArray(Qp) && (Pp = Qp)
      }
      return Zp.createElement("g", {
        className: "recharts-cartesian-grid"
      }, Zp.createElement(vp, {
        fill: ip.fill,
        fillOpacity: ip.fillOpacity,
        x: ip.x,
        y: ip.y,
        width: ip.width,
        height: ip.height,
        ry: ip.ry
      }), Zp.createElement(Rp, dp({}, ip, {
        offset: qp,
        horizontalPoints: wp,
        xAxis: mp,
        yAxis: Wp
      })), Zp.createElement(Fp, dp({}, ip, {
        offset: qp,
        verticalPoints: Pp,
        xAxis: mp,
        yAxis: Wp
      })), Zp.createElement(Ap, dp({}, ip, {
        horizontalPoints: wp
      })), Zp.createElement(yp, dp({}, ip, {
        verticalPoints: Pp
      })))
    }
    kp.displayName = "CartesianGrid"
  },
  8820: (pp, op, gp) => {
    gp.d(op, {
      d: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(8574),
      zp = gp(8584),
      Op = gp(8053),
      Dp = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function ap(pp) {
      return ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ap(pp)
    }

    function Bp() {
      return Bp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Bp.apply(this, arguments)
    }

    function Ip(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return lp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return lp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function bp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function jp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, dp(Zp.key), Zp)
      }
    }

    function qp(pp, op, gp) {
      return op = ip(op),
        function(pp, op) {
          if (op && ("object" === ap(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Cp() ? Reflect.construct(op, gp || [], ip(pp).constructor) : op.apply(pp, gp))
    }

    function Cp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Cp = function() {
        return !!pp
      })()
    }

    function ip(pp) {
      return ip = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, ip(pp)
    }

    function Up(pp, op) {
      return Up = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Up(pp, op)
    }

    function rp(pp, op, gp) {
      return (op = dp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function dp(pp) {
      var op = function(pp, op) {
        if ("object" != ap(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != ap(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == ap(op) ? op : op + ""
    }
    var Vp = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), qp(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Up(pp, op)
      }(op, pp), gp = op, (ap = [{
        key: "render",
        value: function() {
          var pp = this.props,
            op = pp.offset,
            gp = pp.layout,
            ap = pp.width,
            lp = pp.dataKey,
            jp = pp.data,
            qp = pp.dataPointFormatter,
            Cp = pp.xAxis,
            ip = pp.yAxis,
            Up = bp(pp, Dp),
            rp = (0, Op.d)(Up, !1);
          "x" === this.props.direction && "number" !== Cp.type && (0, Tp.c)(!1);
          var dp = jp.map((function(pp) {
            var Tp = qp(pp, lp),
              Op = Tp.x,
              Dp = Tp.y,
              bp = Tp.value,
              jp = Tp.errorVal;
            if (!jp) return null;
            var Up, dp, Vp = [];
            if (Array.isArray(jp)) {
              var vp = Ip(jp, 2);
              Up = vp[0], dp = vp[1]
            } else Up = dp = jp;
            if ("vertical" === gp) {
              var Sp = Cp.scale,
                Rp = Dp + op,
                Fp = Rp + ap,
                Ap = Rp - ap,
                yp = Sp(bp - Up),
                sp = Sp(bp + dp);
              Vp.push({
                x1: sp,
                y1: Fp,
                x2: sp,
                y2: Ap
              }), Vp.push({
                x1: yp,
                y1: Rp,
                x2: sp,
                y2: Rp
              }), Vp.push({
                x1: yp,
                y1: Fp,
                x2: yp,
                y2: Ap
              })
            } else if ("horizontal" === gp) {
              var Jp = ip.scale,
                Lp = Op + op,
                kp = Lp - ap,
                Mp = Lp + ap,
                np = Jp(bp - Up),
                Xp = Jp(bp + dp);
              Vp.push({
                x1: kp,
                y1: Xp,
                x2: Mp,
                y2: Xp
              }), Vp.push({
                x1: Lp,
                y1: np,
                x2: Lp,
                y2: Xp
              }), Vp.push({
                x1: kp,
                y1: np,
                x2: Mp,
                y2: np
              })
            }
            return Zp.createElement(zp.b, Bp({
              className: "recharts-errorBar",
              key: "bar-".concat(Vp.map((function(pp) {
                return "".concat(pp.x1, "-").concat(pp.x2, "-").concat(pp.y1, "-").concat(pp.y2)
              })))
            }, rp), Vp.map((function(pp) {
              return Zp.createElement("line", Bp({}, pp, {
                key: "line-".concat(pp.x1, "-").concat(pp.x2, "-").concat(pp.y1, "-").concat(pp.y2)
              }))
            })))
          }));
          return Zp.createElement(zp.b, {
            className: "recharts-errorBars"
          }, dp)
        }
      }]) && jp(gp.prototype, ap), lp && jp(gp, lp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, ap, lp
    }(Zp.Component);
    rp(Vp, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), rp(Vp, "displayName", "ErrorBar")
  },
  8971: (pp, op, gp) => {
    gp.d(op, {
      b: () => Gp
    });
    var Zp = gp(64),
      Tp = gp(8739),
      zp = gp(7889),
      Op = gp.n(zp),
      Dp = gp(8038),
      ap = gp.n(Dp),
      Bp = gp(8809),
      Ip = gp.n(Bp),
      lp = gp(7691),
      bp = gp(8961),
      jp = gp(8733),
      qp = gp(8584),
      Cp = gp(8895),
      ip = gp(8820),
      Up = gp(7775),
      rp = gp(8053),
      dp = gp(8596),
      Vp = gp(8758),
      vp = ["type", "layout", "connectNulls", "ref"],
      Sp = ["key"];

    function Rp(pp) {
      return Rp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Rp(pp)
    }

    function Fp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Ap() {
      return Ap = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Ap.apply(this, arguments)
    }

    function yp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function sp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? yp(Object(gp), !0).forEach((function(op) {
          Wp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : yp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Jp(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Lp(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Lp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Lp(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Lp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function kp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, cp(Zp.key), Zp)
      }
    }

    function Mp(pp, op, gp) {
      return op = Xp(op),
        function(pp, op) {
          if (op && ("object" === Rp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, np() ? Reflect.construct(op, gp || [], Xp(pp).constructor) : op.apply(pp, gp))
    }

    function np() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (np = function() {
        return !!pp
      })()
    }

    function Xp(pp) {
      return Xp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Xp(pp)
    }

    function mp(pp, op) {
      return mp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, mp(pp, op)
    }

    function Wp(pp, op, gp) {
      return (op = cp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function cp(pp) {
      var op = function(pp, op) {
        if ("object" != Rp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Rp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Rp(op) ? op : op + ""
    }
    var Gp = function(pp) {
      function op() {
        var pp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op);
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        return Wp(pp = Mp(this, op, [].concat(Zp)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), Wp(pp, "generateSimpleStrokeDasharray", (function(pp, op) {
          return "".concat(op, "px ").concat(pp - op, "px")
        })), Wp(pp, "getStrokeDasharray", (function(gp, Zp, Tp) {
          var zp = Tp.reduce((function(pp, op) {
            return pp + op
          }));
          if (!zp) return pp.generateSimpleStrokeDasharray(Zp, gp);
          for (var Op = Math.floor(gp / zp), Dp = gp % zp, ap = Zp - gp, Bp = [], Ip = 0, lp = 0; Ip < Tp.length; lp += Tp[Ip], ++Ip)
            if (lp + Tp[Ip] > Dp) {
              Bp = [].concat(Jp(Tp.slice(0, Ip)), [Dp - lp]);
              break
            } var bp = Bp.length % 2 === 0 ? [0, ap] : [ap];
          return [].concat(Jp(op.repeat(Tp, Op)), Jp(Bp), bp).map((function(pp) {
            return "".concat(pp, "px")
          })).join(", ")
        })), Wp(pp, "id", (0, Up.A)("recharts-line-")), Wp(pp, "pathRef", (function(op) {
          pp.mainCurve = op
        })), Wp(pp, "handleAnimationEnd", (function() {
          pp.setState({
            isAnimationFinished: !0
          }), pp.props.onAnimationEnd && pp.props.onAnimationEnd()
        })), Wp(pp, "handleAnimationStart", (function() {
          pp.setState({
            isAnimationFinished: !1
          }), pp.props.onAnimationStart && pp.props.onAnimationStart()
        })), pp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && mp(pp, op)
      }(op, pp), gp = op, zp = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var pp = this.getTotalLength();
            this.setState({
              totalLength: pp
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var pp = this.getTotalLength();
            pp !== this.state.totalLength && this.setState({
              totalLength: pp
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var pp = this.mainCurve;
          try {
            return pp && pp.getTotalLength && pp.getTotalLength() || 0
          } catch (op) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(pp, op) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var gp = this.props,
            Tp = gp.points,
            zp = gp.xAxis,
            Op = gp.yAxis,
            Dp = gp.layout,
            ap = gp.children,
            Bp = (0, rp.h)(ap, ip.d);
          if (!Bp) return null;
          var Ip = function(pp, op) {
              return {
                x: pp.x,
                y: pp.y,
                value: pp.value,
                errorVal: (0, Vp._)(pp.payload, op)
              }
            },
            lp = {
              clipPath: pp ? "url(#clipPath-".concat(op, ")") : null
            };
          return Zp.createElement(qp.b, lp, Bp.map((function(pp) {
            return Zp.cloneElement(pp, {
              key: "bar-".concat(pp.props.dataKey),
              data: Tp,
              xAxis: zp,
              yAxis: Op,
              layout: Dp,
              dataPointFormatter: Ip
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(pp, gp, Tp) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var zp = this.props,
            Op = zp.dot,
            Dp = zp.points,
            ap = zp.dataKey,
            Bp = (0, rp.d)(this.props, !1),
            Ip = (0, rp.d)(Op, !0),
            lp = Dp.map((function(pp, gp) {
              var Zp = sp(sp(sp({
                key: "dot-".concat(gp),
                r: 3
              }, Bp), Ip), {}, {
                index: gp,
                cx: pp.x,
                cy: pp.y,
                value: pp.value,
                dataKey: ap,
                payload: pp.payload,
                points: Dp
              });
              return op.renderDotItem(Op, Zp)
            })),
            bp = {
              clipPath: pp ? "url(#clipPath-".concat(gp ? "" : "dots-").concat(Tp, ")") : null
            };
          return Zp.createElement(qp.b, Ap({
            className: "recharts-line-dots",
            key: "dots"
          }, bp), lp)
        }
      }, {
        key: "renderCurveStatically",
        value: function(pp, op, gp, Tp) {
          var zp = this.props,
            Op = zp.type,
            Dp = zp.layout,
            ap = zp.connectNulls,
            Bp = (zp.ref, Fp(zp, vp)),
            Ip = sp(sp(sp({}, (0, rp.d)(Bp, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: op ? "url(#clipPath-".concat(gp, ")") : null,
              points: pp
            }, Tp), {}, {
              type: Op,
              layout: Dp,
              connectNulls: ap
            });
          return Zp.createElement(bp.d, Ap({}, Ip, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(pp, op) {
          var gp = this,
            zp = this.props,
            Op = zp.points,
            Dp = zp.strokeDasharray,
            ap = zp.isAnimationActive,
            Bp = zp.animationBegin,
            Ip = zp.animationDuration,
            lp = zp.animationEasing,
            bp = zp.animationId,
            jp = zp.animateNewValues,
            qp = zp.width,
            Cp = zp.height,
            ip = this.state,
            rp = ip.prevPoints,
            dp = ip.totalLength;
          return Zp.createElement(Tp.c, {
            vl: Bp,
            duration: Ip,
            isActive: ap,
            easing: lp,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(bp),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Zp) {
            var Tp = Zp.t;
            if (rp) {
              var zp = rp.length / Op.length,
                ap = Op.map((function(pp, op) {
                  var gp = Math.floor(op * zp);
                  if (rp[gp]) {
                    var Zp = rp[gp],
                      Op = (0, Up.q)(Zp.x, pp.x),
                      Dp = (0, Up.q)(Zp.y, pp.y);
                    return sp(sp({}, pp), {}, {
                      x: Op(Tp),
                      y: Dp(Tp)
                    })
                  }
                  if (jp) {
                    var ap = (0, Up.q)(2 * qp, pp.x),
                      Bp = (0, Up.q)(Cp / 2, pp.y);
                    return sp(sp({}, pp), {}, {
                      x: ap(Tp),
                      y: Bp(Tp)
                    })
                  }
                  return sp(sp({}, pp), {}, {
                    x: pp.x,
                    y: pp.y
                  })
                }));
              return gp.renderCurveStatically(ap, pp, op)
            }
            var Bp, Ip = (0, Up.q)(0, dp)(Tp);
            if (Dp) {
              var lp = "".concat(Dp).split(/[,\s]+/gim).map((function(pp) {
                return parseFloat(pp)
              }));
              Bp = gp.getStrokeDasharray(Ip, dp, lp)
            } else Bp = gp.generateSimpleStrokeDasharray(dp, Ip);
            return gp.renderCurveStatically(Op, pp, op, {
              strokeDasharray: Bp
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(pp, op) {
          var gp = this.props,
            Zp = gp.points,
            Tp = gp.isAnimationActive,
            zp = this.state,
            Op = zp.prevPoints,
            Dp = zp.totalLength;
          return Tp && Zp && Zp.length && (!Op && Dp > 0 || !Ip()(Op, Zp)) ? this.renderCurveWithAnimation(pp, op) : this.renderCurveStatically(Zp, pp, op)
        }
      }, {
        key: "render",
        value: function() {
          var pp, op = this.props,
            gp = op.hide,
            Tp = op.dot,
            zp = op.points,
            Op = op.className,
            Dp = op.xAxis,
            Bp = op.yAxis,
            Ip = op.top,
            bp = op.left,
            jp = op.width,
            ip = op.height,
            Up = op.isAnimationActive,
            dp = op.id;
          if (gp || !zp || !zp.length) return null;
          var Vp = this.state.isAnimationFinished,
            vp = 1 === zp.length,
            Sp = (0, lp.e)("recharts-line", Op),
            Rp = Dp && Dp.allowDataOverflow,
            Fp = Bp && Bp.allowDataOverflow,
            Ap = Rp || Fp,
            yp = ap()(dp) ? this.id : dp,
            sp = null !== (pp = (0, rp.d)(Tp, !1)) && void 0 !== pp ? pp : {
              r: 3,
              strokeWidth: 2
            },
            Jp = sp.r,
            Lp = void 0 === Jp ? 3 : Jp,
            kp = sp.strokeWidth,
            Mp = void 0 === kp ? 2 : kp,
            np = ((0, rp.t)(Tp) ? Tp : {}).clipDot,
            Xp = void 0 === np || np,
            mp = 2 * Lp + Mp;
          return Zp.createElement(qp.b, {
            className: Sp
          }, Rp || Fp ? Zp.createElement("defs", null, Zp.createElement("clipPath", {
            id: "clipPath-".concat(yp)
          }, Zp.createElement("rect", {
            x: Rp ? bp : bp - jp / 2,
            y: Fp ? Ip : Ip - ip / 2,
            width: Rp ? jp : 2 * jp,
            height: Fp ? ip : 2 * ip
          })), !Xp && Zp.createElement("clipPath", {
            id: "clipPath-dots-".concat(yp)
          }, Zp.createElement("rect", {
            x: bp - mp / 2,
            y: Ip - mp / 2,
            width: jp + mp,
            height: ip + mp
          }))) : null, !vp && this.renderCurve(Ap, yp), this.renderErrorBar(Ap, yp), (vp || Tp) && this.renderDots(Ap, Xp, yp), (!Up || Vp) && Cp.d.renderCallByParent(this.props, zp))
        }
      }], Dp = [{
        key: "getDerivedStateFromProps",
        value: function(pp, op) {
          return pp.animationId !== op.prevAnimationId ? {
            prevAnimationId: pp.animationId,
            curPoints: pp.points,
            prevPoints: op.curPoints
          } : pp.points !== op.curPoints ? {
            curPoints: pp.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(pp, op) {
          for (var gp = pp.length % 2 !== 0 ? [].concat(Jp(pp), [0]) : pp, Zp = [], Tp = 0; Tp < op; ++Tp) Zp = [].concat(Jp(Zp), Jp(gp));
          return Zp
        }
      }, {
        key: "renderDotItem",
        value: function(pp, op) {
          var gp;
          if (Zp.isValidElement(pp)) gp = Zp.cloneElement(pp, op);
          else if (Op()(pp)) gp = pp(op);
          else {
            var Tp = op.key,
              zp = Fp(op, Sp),
              Dp = (0, lp.e)("recharts-line-dot", "boolean" !== typeof pp ? pp.className : "");
            gp = Zp.createElement(jp.b, Ap({
              key: Tp
            }, zp, {
              className: Dp
            }))
          }
          return gp
        }
      }], zp && kp(gp.prototype, zp), Dp && kp(gp, Dp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, zp, Dp
    }(Zp.PureComponent);
    Wp(Gp, "displayName", "Line"), Wp(Gp, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      connectNulls: !1,
      activeDot: !0,
      dot: !0,
      legendType: "line",
      stroke: "#3182bd",
      strokeWidth: 1,
      fill: "#fff",
      points: [],
      isAnimationActive: !dp.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), Wp(Gp, "getComposedData", (function(pp) {
      var op = pp.props,
        gp = pp.xAxis,
        Zp = pp.yAxis,
        Tp = pp.xAxisTicks,
        zp = pp.yAxisTicks,
        Op = pp.dataKey,
        Dp = pp.bandSize,
        Bp = pp.displayedData,
        Ip = pp.offset,
        lp = op.layout;
      return sp({
        points: Bp.map((function(pp, op) {
          var Bp = (0, Vp._)(pp, Op);
          return "horizontal" === lp ? {
            x: (0, Vp.G)({
              axis: gp,
              ticks: Tp,
              bandSize: Dp,
              entry: pp,
              index: op
            }),
            y: ap()(Bp) ? null : Zp.scale(Bp),
            value: Bp,
            payload: pp
          } : {
            x: ap()(Bp) ? null : gp.scale(Bp),
            y: (0, Vp.G)({
              axis: Zp,
              ticks: zp,
              bandSize: Dp,
              entry: pp,
              index: op
            }),
            value: Bp,
            payload: pp
          }
        })),
        layout: lp
      }, Ip)
    }))
  },
  8920: (pp, op, gp) => {
    gp.d(op, {
      c: () => Mp
    });
    var Zp = gp(64),
      Tp = gp(7889),
      zp = gp.n(Tp),
      Op = gp(8922),
      Dp = gp.n(Op),
      ap = gp(7691),
      Bp = gp(8584),
      Ip = gp(8830),
      lp = gp(8837),
      bp = gp(7775),
      jp = gp(8845),
      qp = gp(8045),
      Cp = gp(8053),
      ip = gp(8933);

    function Up(pp) {
      return Up = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Up(pp)
    }

    function rp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, yp(Zp.key), Zp)
      }
    }

    function dp(pp, op, gp) {
      return op = vp(op),
        function(pp, op) {
          if (op && ("object" === Up(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Vp() ? Reflect.construct(op, gp || [], vp(pp).constructor) : op.apply(pp, gp))
    }

    function Vp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Vp = function() {
        return !!pp
      })()
    }

    function vp(pp) {
      return vp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, vp(pp)
    }

    function Sp(pp, op) {
      return Sp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Sp(pp, op)
    }

    function Rp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Fp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Rp(Object(gp), !0).forEach((function(op) {
          Ap(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Rp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Ap(pp, op, gp) {
      return (op = yp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function yp(pp) {
      var op = function(pp, op) {
        if ("object" != Up(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Up(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Up(op) ? op : op + ""
    }

    function sp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Jp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Jp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Lp() {
      return Lp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Lp.apply(this, arguments)
    }

    function kp(pp) {
      var op = pp.x,
        gp = pp.y,
        Tp = pp.segment,
        Op = pp.xAxisId,
        Up = pp.yAxisId,
        rp = pp.shape,
        dp = pp.className,
        Vp = pp.alwaysShow,
        vp = (0, ip.m)(),
        Sp = (0, ip.v)(Op),
        Rp = (0, ip.x)(Up),
        Ap = (0, ip.s)();
      if (!vp || !Ap) return null;
      (0, qp.e)(void 0 === Vp, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var yp = function(pp, op, gp, Zp, Tp, zp, Op, ap, Bp) {
        var Ip = Tp.x,
          bp = Tp.y,
          jp = Tp.width,
          qp = Tp.height;
        if (gp) {
          var Cp = Bp.y,
            ip = pp.y.apply(Cp, {
              position: zp
            });
          if ((0, lp.d)(Bp, "discard") && !pp.y.isInRange(ip)) return null;
          var Up = [{
            x: Ip + jp,
            y: ip
          }, {
            x: Ip,
            y: ip
          }];
          return "left" === ap ? Up.reverse() : Up
        }
        if (op) {
          var rp = Bp.x,
            dp = pp.x.apply(rp, {
              position: zp
            });
          if ((0, lp.d)(Bp, "discard") && !pp.x.isInRange(dp)) return null;
          var Vp = [{
            x: dp,
            y: bp + qp
          }, {
            x: dp,
            y: bp
          }];
          return "top" === Op ? Vp.reverse() : Vp
        }
        if (Zp) {
          var vp = Bp.segment.map((function(op) {
            return pp.apply(op, {
              position: zp
            })
          }));
          return (0, lp.d)(Bp, "discard") && Dp()(vp, (function(op) {
            return !pp.isInRange(op)
          })) ? null : vp
        }
        return null
      }((0, jp.e)({
        x: Sp.scale,
        y: Rp.scale
      }), (0, bp.s)(op), (0, bp.s)(gp), Tp && 2 === Tp.length, Ap, pp.position, Sp.orientation, Rp.orientation, pp);
      if (!yp) return null;
      var Jp = sp(yp, 2),
        kp = Jp[0],
        Mp = kp.x,
        np = kp.y,
        Xp = Jp[1],
        mp = Xp.x,
        Wp = Xp.y,
        cp = Fp(Fp({
          clipPath: (0, lp.d)(pp, "hidden") ? "url(#".concat(vp, ")") : void 0
        }, (0, Cp.d)(pp, !0)), {}, {
          x1: Mp,
          y1: np,
          x2: mp,
          y2: Wp
        });
      return Zp.createElement(Bp.b, {
        className: (0, ap.e)("recharts-reference-line", dp)
      }, function(pp, op) {
        return Zp.isValidElement(pp) ? Zp.cloneElement(pp, op) : zp()(pp) ? pp(op) : Zp.createElement("line", Lp({}, op, {
          className: "recharts-reference-line-line"
        }))
      }(rp, cp), Ip.e.renderCallByParent(pp, (0, jp.l)({
        x1: Mp,
        y1: np,
        x2: mp,
        y2: Wp
      })))
    }
    var Mp = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), dp(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Sp(pp, op)
      }(op, pp), gp = op, (Tp = [{
        key: "render",
        value: function() {
          return Zp.createElement(kp, this.props)
        }
      }]) && rp(gp.prototype, Tp), zp && rp(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.Component);
    Ap(Mp, "displayName", "ReferenceLine"), Ap(Mp, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      fill: "none",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1,
      position: "middle"
    })
  },
  8978: (pp, op, gp) => {
    gp.d(op, {
      c: () => rp
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8933),
      Op = gp(8985),
      Dp = gp(8758);

    function ap(pp) {
      return ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ap(pp)
    }

    function Bp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Cp(Zp.key), Zp)
      }
    }

    function Ip(pp, op, gp) {
      return op = bp(op),
        function(pp, op) {
          if (op && ("object" === ap(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, lp() ? Reflect.construct(op, gp || [], bp(pp).constructor) : op.apply(pp, gp))
    }

    function lp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (lp = function() {
        return !!pp
      })()
    }

    function bp(pp) {
      return bp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, bp(pp)
    }

    function jp(pp, op) {
      return jp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, jp(pp, op)
    }

    function qp(pp, op, gp) {
      return (op = Cp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Cp(pp) {
      var op = function(pp, op) {
        if ("object" != ap(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != ap(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == ap(op) ? op : op + ""
    }

    function ip() {
      return ip = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, ip.apply(this, arguments)
    }

    function Up(pp) {
      var op = pp.xAxisId,
        gp = (0, zp.i)(),
        ap = (0, zp.g)(),
        Bp = (0, zp.v)(op);
      return null == Bp ? null : Zp.createElement(Op.e, ip({}, Bp, {
        className: (0, Tp.e)("recharts-".concat(Bp.axisType, " ").concat(Bp.axisType), Bp.className),
        viewBox: {
          x: 0,
          y: 0,
          width: gp,
          height: ap
        },
        ticksGenerator: function(pp) {
          return (0, Dp.T)(pp, !0)
        }
      }))
    }
    var rp = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), Ip(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && jp(pp, op)
      }(op, pp), gp = op, (Tp = [{
        key: "render",
        value: function() {
          return Zp.createElement(Up, this.props)
        }
      }]) && Bp(gp.prototype, Tp), zp && Bp(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.Component);
    qp(rp, "displayName", "XAxis"), qp(rp, "defaultProps", {
      allowDecimals: !0,
      hide: !1,
      orientation: "bottom",
      width: 0,
      height: 30,
      mirror: !1,
      xAxisId: 0,
      tickCount: 5,
      type: "category",
      padding: {
        left: 0,
        right: 0
      },
      allowDataOverflow: !1,
      scale: "auto",
      reversed: !1,
      allowDuplicatedCategory: !0
    })
  },
  8997: (pp, op, gp) => {
    gp.d(op, {
      d: () => rp
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8933),
      Op = gp(8985),
      Dp = gp(8758);

    function ap(pp) {
      return ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ap(pp)
    }

    function Bp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Cp(Zp.key), Zp)
      }
    }

    function Ip(pp, op, gp) {
      return op = bp(op),
        function(pp, op) {
          if (op && ("object" === ap(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, lp() ? Reflect.construct(op, gp || [], bp(pp).constructor) : op.apply(pp, gp))
    }

    function lp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (lp = function() {
        return !!pp
      })()
    }

    function bp(pp) {
      return bp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, bp(pp)
    }

    function jp(pp, op) {
      return jp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, jp(pp, op)
    }

    function qp(pp, op, gp) {
      return (op = Cp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Cp(pp) {
      var op = function(pp, op) {
        if ("object" != ap(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != ap(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == ap(op) ? op : op + ""
    }

    function ip() {
      return ip = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, ip.apply(this, arguments)
    }
    var Up = function(pp) {
        var op = pp.yAxisId,
          gp = (0, zp.i)(),
          ap = (0, zp.g)(),
          Bp = (0, zp.x)(op);
        return null == Bp ? null : Zp.createElement(Op.e, ip({}, Bp, {
          className: (0, Tp.e)("recharts-".concat(Bp.axisType, " ").concat(Bp.axisType), Bp.className),
          viewBox: {
            x: 0,
            y: 0,
            width: gp,
            height: ap
          },
          ticksGenerator: function(pp) {
            return (0, Dp.T)(pp, !0)
          }
        }))
      },
      rp = function(pp) {
        function op() {
          return function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, op), Ip(this, op, arguments)
        }
        return function(pp, op) {
          if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
          pp.prototype = Object.create(op && op.prototype, {
            constructor: {
              value: pp,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(pp, "prototype", {
            writable: !1
          }), op && jp(pp, op)
        }(op, pp), gp = op, (Tp = [{
          key: "render",
          value: function() {
            return Zp.createElement(Up, this.props)
          }
        }]) && Bp(gp.prototype, Tp), zp && Bp(gp, zp), Object.defineProperty(gp, "prototype", {
          writable: !1
        }), gp;
        var gp, Tp, zp
      }(Zp.Component);
    qp(rp, "displayName", "YAxis"), qp(rp, "defaultProps", {
      allowDuplicatedCategory: !0,
      allowDecimals: !0,
      hide: !1,
      orientation: "left",
      width: 60,
      height: 0,
      mirror: !1,
      yAxisId: 0,
      tickCount: 5,
      type: "number",
      padding: {
        top: 0,
        bottom: 0
      },
      allowDataOverflow: !1,
      scale: "auto",
      reversed: !1
    })
  },
  8994: (pp, op, gp) => {
    gp.d(op, {
      e: () => Cp
    });
    var Zp = gp(7889),
      Tp = gp.n(Zp),
      zp = gp(7775),
      Op = gp(8754),
      Dp = gp(8596),
      ap = gp(8845);

    function Bp(pp, op, gp) {
      if (op < 1) return [];
      if (1 === op && void 0 === gp) return pp;
      for (var Zp = [], Tp = 0; Tp < pp.length; Tp += op) {
        if (void 0 !== gp && !0 !== gp(pp[Tp])) return;
        Zp.push(pp[Tp])
      }
      return Zp
    }

    function Ip(pp, op, gp, Zp, Tp) {
      if (pp * op < pp * Zp || pp * op > pp * Tp) return !1;
      var zp = gp();
      return pp * (op - pp * zp / 2 - Zp) >= 0 && pp * (op + pp * zp / 2 - Tp) <= 0
    }

    function lp(pp) {
      return lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, lp(pp)
    }

    function bp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function jp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? bp(Object(gp), !0).forEach((function(op) {
          qp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : bp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function qp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != lp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != lp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == lp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Cp(pp, op, gp) {
      var Zp = pp.Ll,
        lp = pp.ticks,
        bp = pp.viewBox,
        qp = pp.minTickGap,
        Cp = pp.orientation,
        ip = pp.interval,
        Up = pp.tickFormatter,
        rp = pp.unit,
        dp = pp.angle;
      if (!lp || !lp.length || !Zp) return [];
      if ((0, zp.u)(ip) || Dp.b.isSsr) return function(pp, op) {
        return Bp(pp, op + 1)
      }(lp, "number" === typeof ip && (0, zp.u)(ip) ? ip : 0);
      var Vp = [],
        vp = "top" === Cp || "bottom" === Cp ? "width" : "height",
        Sp = rp && "width" === vp ? (0, Op.g)(rp, {
          fontSize: op,
          letterSpacing: gp
        }) : {
          width: 0,
          height: 0
        },
        Rp = function(pp, Zp) {
          var zp = Tp()(Up) ? Up(pp.value, Zp) : pp.value;
          return "width" === vp ? function(pp, op, gp) {
            var Zp = {
              width: pp.width + op.width,
              height: pp.height + op.height
            };
            return (0, ap.i)(Zp, gp)
          }((0, Op.g)(zp, {
            fontSize: op,
            letterSpacing: gp
          }), Sp, dp) : (0, Op.g)(zp, {
            fontSize: op,
            letterSpacing: gp
          })[vp]
        },
        Fp = lp.length >= 2 ? (0, zp.y)(lp[1].coordinate - lp[0].coordinate) : 1,
        Ap = function(pp, op, gp) {
          var Zp = "width" === gp,
            Tp = pp.x,
            zp = pp.y,
            Op = pp.width,
            Dp = pp.height;
          return 1 === op ? {
            start: Zp ? Tp : zp,
            end: Zp ? Tp + Op : zp + Dp
          } : {
            start: Zp ? Tp + Op : zp + Dp,
            end: Zp ? Tp : zp
          }
        }(bp, Fp, vp);
      return "equidistantPreserveStart" === ip ? function(pp, op, gp, Zp, Tp) {
        for (var zp, Op = (Zp || []).slice(), Dp = op.start, ap = op.end, lp = 0, bp = 1, jp = Dp, qp = function() {
            var op = null === Zp || void 0 === Zp ? void 0 : Zp[lp];
            if (void 0 === op) return {
              v: Bp(Zp, bp)
            };
            var zp, Op = lp,
              qp = function() {
                return void 0 === zp && (zp = gp(op, Op)), zp
              },
              Cp = op.coordinate,
              ip = 0 === lp || Ip(pp, Cp, qp, jp, ap);
            ip || (lp = 0, jp = Dp, bp += 1), ip && (jp = Cp + pp * (qp() / 2 + Tp), lp += bp)
          }; bp <= Op.length;)
          if (zp = qp()) return zp.v;
        return []
      }(Fp, Ap, Rp, lp, qp) : (Vp = "preserveStart" === ip || "preserveStartEnd" === ip ? function(pp, op, gp, Zp, Tp, zp) {
        var Op = (Zp || []).slice(),
          Dp = Op.length,
          ap = op.start,
          Bp = op.end;
        if (zp) {
          var lp = Zp[Dp - 1],
            bp = gp(lp, Dp - 1),
            qp = pp * (lp.coordinate + pp * bp / 2 - Bp);
          Op[Dp - 1] = lp = jp(jp({}, lp), {}, {
            tickCoord: qp > 0 ? lp.coordinate - qp * pp : lp.coordinate
          }), Ip(pp, lp.tickCoord, (function() {
            return bp
          }), ap, Bp) && (Bp = lp.tickCoord - pp * (bp / 2 + Tp), Op[Dp - 1] = jp(jp({}, lp), {}, {
            isShow: !0
          }))
        }
        for (var Cp = zp ? Dp - 1 : Dp, ip = function(op) {
            var Zp, zp = Op[op],
              Dp = function() {
                return void 0 === Zp && (Zp = gp(zp, op)), Zp
              };
            if (0 === op) {
              var lp = pp * (zp.coordinate - pp * Dp() / 2 - ap);
              Op[op] = zp = jp(jp({}, zp), {}, {
                tickCoord: lp < 0 ? zp.coordinate - lp * pp : zp.coordinate
              })
            } else Op[op] = zp = jp(jp({}, zp), {}, {
              tickCoord: zp.coordinate
            });
            Ip(pp, zp.tickCoord, Dp, ap, Bp) && (ap = zp.tickCoord + pp * (Dp() / 2 + Tp), Op[op] = jp(jp({}, zp), {}, {
              isShow: !0
            }))
          }, Up = 0; Up < Cp; Up++) ip(Up);
        return Op
      }(Fp, Ap, Rp, lp, qp, "preserveStartEnd" === ip) : function(pp, op, gp, Zp, Tp) {
        for (var zp = (Zp || []).slice(), Op = zp.length, Dp = op.start, ap = op.end, Bp = function(op) {
            var Zp, Bp = zp[op],
              lp = function() {
                return void 0 === Zp && (Zp = gp(Bp, op)), Zp
              };
            if (op === Op - 1) {
              var bp = pp * (Bp.coordinate + pp * lp() / 2 - ap);
              zp[op] = Bp = jp(jp({}, Bp), {}, {
                tickCoord: bp > 0 ? Bp.coordinate - bp * pp : Bp.coordinate
              })
            } else zp[op] = Bp = jp(jp({}, Bp), {}, {
              tickCoord: Bp.coordinate
            });
            Ip(pp, Bp.tickCoord, lp, Dp, ap) && (ap = Bp.tickCoord - pp * (lp() / 2 + Tp), zp[op] = jp(jp({}, Bp), {}, {
              isShow: !0
            }))
          }, lp = Op - 1; lp >= 0; lp--) Bp(lp);
        return zp
      }(Fp, Ap, Rp, lp, qp), Vp.filter((function(pp) {
        return pp.isShow
      })))
    }
  },
  9009: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(8094),
      Tp = gp(8882),
      zp = gp(8978),
      Op = gp(8997),
      Dp = gp(8845),
      ap = (0, Zp.d)({
        chartName: "BarChart",
        GraphicalChild: Tp.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: zp.c
        }, {
          axisType: "yAxis",
          AxisComp: Op.d
        }],
        formatAxisMap: Dp.f
      })
  },
  8091: (pp, op, gp) => {
    gp.d(op, {
      d: () => zo
    });
    var Zp = gp(8094),
      Tp = gp(8967),
      zp = gp(8882),
      Op = gp(8971),
      Dp = gp(64),
      ap = gp(8739),
      Bp = gp(8038),
      Ip = gp.n(Bp),
      lp = gp(8809),
      bp = gp.n(lp),
      jp = gp(7889),
      qp = gp.n(jp),
      Cp = gp(7691),
      ip = gp(8584),
      Up = gp(8895),
      rp = gp(8053),
      dp = gp(8596);

    function Vp(pp) {
      return Vp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Vp(pp)
    }

    function vp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, sp(Zp.key), Zp)
      }
    }

    function Sp(pp, op, gp) {
      return op = Fp(op),
        function(pp, op) {
          if (op && ("object" === Vp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Rp() ? Reflect.construct(op, gp || [], Fp(pp).constructor) : op.apply(pp, gp))
    }

    function Rp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Rp = function() {
        return !!pp
      })()
    }

    function Fp(pp) {
      return Fp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Fp(pp)
    }

    function Ap(pp, op) {
      return Ap = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Ap(pp, op)
    }

    function yp(pp, op, gp) {
      return (op = sp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function sp(pp) {
      var op = function(pp, op) {
        if ("object" != Vp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Vp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Vp(op) ? op : op + ""
    }
    var Jp = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), Sp(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Ap(pp, op)
      }(op, pp), gp = op, (Zp = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && vp(gp.prototype, Zp), Tp && vp(gp, Tp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Zp, Tp
    }(Dp.Component);
    yp(Jp, "displayName", "ZAxis"), yp(Jp, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var Lp = gp(8961),
      kp = gp(8820),
      Mp = gp(8890),
      np = gp(7775),
      Xp = gp(8758),
      mp = gp(8082),
      Wp = gp(8667),
      cp = gp(8901),
      Gp = ["option", "isActive"];

    function wp() {
      return wp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, wp.apply(this, arguments)
    }

    function Pp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Hp(pp) {
      var op = pp.option,
        gp = pp.isActive,
        Zp = Pp(pp, Gp);
      return "string" === typeof op ? Dp.createElement(cp.b, wp({
        option: Dp.createElement(Wp.b, wp({
          type: op
        }, Zp)),
        isActive: gp,
        shapeType: "symbols"
      }, Zp)) : Dp.createElement(cp.b, wp({
        option: op,
        isActive: gp,
        shapeType: "symbols"
      }, Zp))
    }

    function Yp(pp) {
      return Yp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Yp(pp)
    }

    function xp() {
      return xp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, xp.apply(this, arguments)
    }

    function Qp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Ep(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Qp(Object(gp), !0).forEach((function(op) {
          Np(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Qp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function hp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, po(Zp.key), Zp)
      }
    }

    function tp(pp, op, gp) {
      return op = fp(op),
        function(pp, op) {
          if (op && ("object" === Yp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, ep() ? Reflect.construct(op, gp || [], fp(pp).constructor) : op.apply(pp, gp))
    }

    function ep() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (ep = function() {
        return !!pp
      })()
    }

    function fp(pp) {
      return fp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, fp(pp)
    }

    function Kp(pp, op) {
      return Kp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Kp(pp, op)
    }

    function Np(pp, op, gp) {
      return (op = po(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function po(pp) {
      var op = function(pp, op) {
        if ("object" != Yp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Yp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Yp(op) ? op : op + ""
    }
    var oo = function(pp) {
      function op() {
        var pp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op);
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        return Np(pp = tp(this, op, [].concat(Zp)), "state", {
          isAnimationFinished: !1
        }), Np(pp, "handleAnimationEnd", (function() {
          pp.setState({
            isAnimationFinished: !0
          })
        })), Np(pp, "handleAnimationStart", (function() {
          pp.setState({
            isAnimationFinished: !1
          })
        })), Np(pp, "id", (0, np.A)("recharts-scatter-")), pp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Kp(pp, op)
      }(op, pp), gp = op, Zp = [{
        key: "renderSymbolsStatically",
        value: function(pp) {
          var op = this,
            gp = this.props,
            Zp = gp.shape,
            Tp = gp.activeShape,
            zp = gp.activeIndex,
            Op = (0, rp.d)(this.props, !1);
          return pp.map((function(pp, gp) {
            var ap = zp === gp,
              Bp = ap ? Tp : Zp,
              Ip = Ep(Ep({}, Op), pp);
            return Dp.createElement(ip.b, xp({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === pp || void 0 === pp ? void 0 : pp.cx, "-").concat(null === pp || void 0 === pp ? void 0 : pp.cy, "-").concat(null === pp || void 0 === pp ? void 0 : pp.size, "-").concat(gp)
            }, (0, mp.q)(op.props, pp, gp), {
              role: "img"
            }), Dp.createElement(Hp, xp({
              option: Bp,
              isActive: ap,
              key: "symbol-".concat(gp)
            }, Ip)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.points,
            Zp = op.isAnimationActive,
            Tp = op.animationBegin,
            zp = op.animationDuration,
            Op = op.animationEasing,
            Bp = op.animationId,
            Ip = this.state.prevPoints;
          return Dp.createElement(ap.c, {
            vl: Tp,
            duration: zp,
            isActive: Zp,
            easing: Op,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Bp),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(op) {
            var Zp = op.t,
              Tp = gp.map((function(pp, op) {
                var gp = Ip && Ip[op];
                if (gp) {
                  var Tp = (0, np.q)(gp.cx, pp.cx),
                    zp = (0, np.q)(gp.cy, pp.cy),
                    Op = (0, np.q)(gp.size, pp.size);
                  return Ep(Ep({}, pp), {}, {
                    cx: Tp(Zp),
                    cy: zp(Zp),
                    size: Op(Zp)
                  })
                }
                var Dp = (0, np.q)(0, pp.size);
                return Ep(Ep({}, pp), {}, {
                  size: Dp(Zp)
                })
              }));
            return Dp.createElement(ip.b, null, pp.renderSymbolsStatically(Tp))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var pp = this.props,
            op = pp.points,
            gp = pp.isAnimationActive,
            Zp = this.state.prevPoints;
          return !(gp && op && op.length) || Zp && bp()(Zp, op) ? this.renderSymbolsStatically(op) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var pp = this.props,
            op = pp.points,
            gp = pp.xAxis,
            Zp = pp.yAxis,
            Tp = pp.children,
            zp = (0, rp.h)(Tp, kp.d);
          return zp ? zp.map((function(pp, Tp) {
            var zp = pp.props,
              Op = zp.direction,
              ap = zp.dataKey;
            return Dp.cloneElement(pp, {
              key: "".concat(Op, "-").concat(ap, "-").concat(op[Tp]),
              data: op,
              xAxis: gp,
              yAxis: Zp,
              layout: "x" === Op ? "vertical" : "horizontal",
              dataPointFormatter: function(pp, op) {
                return {
                  x: pp.cx,
                  y: pp.cy,
                  value: "x" === Op ? +pp.node.x : +pp.node.y,
                  errorVal: (0, Xp._)(pp, op)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var pp, op, gp = this.props,
            Zp = gp.points,
            Tp = gp.line,
            zp = gp.lineType,
            Op = gp.lineJointType,
            ap = (0, rp.d)(this.props, !1),
            Bp = (0, rp.d)(Tp, !1);
          if ("joint" === zp) pp = Zp.map((function(pp) {
            return {
              x: pp.cx,
              y: pp.cy
            }
          }));
          else if ("fitting" === zp) {
            var Ip = (0, np.k)(Zp),
              lp = Ip.xmin,
              bp = Ip.xmax,
              jp = Ip.a,
              Cp = Ip.b,
              Up = function(pp) {
                return jp * pp + Cp
              };
            pp = [{
              x: lp,
              y: Up(lp)
            }, {
              x: bp,
              y: Up(bp)
            }]
          }
          var dp = Ep(Ep(Ep({}, ap), {}, {
            fill: "none",
            stroke: ap && ap.fill
          }, Bp), {}, {
            points: pp
          });
          return op = Dp.isValidElement(Tp) ? Dp.cloneElement(Tp, dp) : qp()(Tp) ? Tp(dp) : Dp.createElement(Lp.d, xp({}, dp, {
            type: Op
          })), Dp.createElement(ip.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, op)
        }
      }, {
        key: "render",
        value: function() {
          var pp = this.props,
            op = pp.hide,
            gp = pp.points,
            Zp = pp.line,
            Tp = pp.className,
            zp = pp.xAxis,
            Op = pp.yAxis,
            ap = pp.left,
            Bp = pp.top,
            lp = pp.width,
            bp = pp.height,
            jp = pp.id,
            qp = pp.isAnimationActive;
          if (op || !gp || !gp.length) return null;
          var rp = this.state.isAnimationFinished,
            dp = (0, Cp.e)("recharts-scatter", Tp),
            Vp = zp && zp.allowDataOverflow,
            vp = Op && Op.allowDataOverflow,
            Sp = Vp || vp,
            Rp = Ip()(jp) ? this.id : jp;
          return Dp.createElement(ip.b, {
            className: dp,
            clipPath: Sp ? "url(#clipPath-".concat(Rp, ")") : null
          }, Vp || vp ? Dp.createElement("defs", null, Dp.createElement("clipPath", {
            id: "clipPath-".concat(Rp)
          }, Dp.createElement("rect", {
            x: Vp ? ap : ap - lp / 2,
            y: vp ? Bp : Bp - bp / 2,
            width: Vp ? lp : 2 * lp,
            height: vp ? bp : 2 * bp
          }))) : null, Zp && this.renderLine(), this.renderErrorBar(), Dp.createElement(ip.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!qp || rp) && Up.d.renderCallByParent(this.props, gp))
        }
      }], Tp = [{
        key: "getDerivedStateFromProps",
        value: function(pp, op) {
          return pp.animationId !== op.prevAnimationId ? {
            prevAnimationId: pp.animationId,
            curPoints: pp.points,
            prevPoints: op.curPoints
          } : pp.points !== op.curPoints ? {
            curPoints: pp.points
          } : null
        }
      }], Zp && hp(gp.prototype, Zp), Tp && hp(gp, Tp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Zp, Tp
    }(Dp.PureComponent);
    Np(oo, "displayName", "Scatter"), Np(oo, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !dp.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), Np(oo, "getComposedData", (function(pp) {
      var op = pp.xAxis,
        gp = pp.yAxis,
        Zp = pp.zAxis,
        Tp = pp.item,
        zp = pp.displayedData,
        Op = pp.xAxisTicks,
        Dp = pp.yAxisTicks,
        ap = pp.offset,
        Bp = Tp.props.tooltipType,
        lp = (0, rp.h)(Tp.props.children, Mp.d),
        bp = Ip()(op.dataKey) ? Tp.props.dataKey : op.dataKey,
        jp = Ip()(gp.dataKey) ? Tp.props.dataKey : gp.dataKey,
        qp = Zp && Zp.dataKey,
        Cp = Zp ? Zp.range : Jp.defaultProps.range,
        ip = Cp && Cp[0],
        Up = op.scale.bandwidth ? op.scale.bandwidth() : 0,
        dp = gp.scale.bandwidth ? gp.scale.bandwidth() : 0,
        Vp = zp.map((function(pp, zp) {
          var ap = (0, Xp._)(pp, bp),
            Cp = (0, Xp._)(pp, jp),
            rp = !Ip()(qp) && (0, Xp._)(pp, qp) || "-",
            Vp = [{
              name: Ip()(op.dataKey) ? Tp.props.name : op.name || op.dataKey,
              unit: op.unit || "",
              value: ap,
              payload: pp,
              dataKey: bp,
              type: Bp
            }, {
              name: Ip()(gp.dataKey) ? Tp.props.name : gp.name || gp.dataKey,
              unit: gp.unit || "",
              value: Cp,
              payload: pp,
              dataKey: jp,
              type: Bp
            }];
          "-" !== rp && Vp.push({
            name: Zp.name || Zp.dataKey,
            unit: Zp.unit || "",
            value: rp,
            payload: pp,
            dataKey: qp,
            type: Bp
          });
          var vp = (0, Xp.G)({
              axis: op,
              ticks: Op,
              bandSize: Up,
              entry: pp,
              index: zp,
              dataKey: bp
            }),
            Sp = (0, Xp.G)({
              axis: gp,
              ticks: Dp,
              bandSize: dp,
              entry: pp,
              index: zp,
              dataKey: jp
            }),
            Rp = "-" !== rp ? Zp.scale(rp) : ip,
            Fp = Math.sqrt(Math.max(Rp, 0) / Math.PI);
          return Ep(Ep({}, pp), {}, {
            cx: vp,
            cy: Sp,
            x: vp - Fp,
            y: Sp - Fp,
            xAxis: op,
            yAxis: gp,
            zAxis: Zp,
            width: 2 * Fp,
            height: 2 * Fp,
            size: Rp,
            node: {
              x: ap,
              y: Cp,
              z: rp
            },
            tooltipPayload: Vp,
            tooltipPosition: {
              x: vp,
              y: Sp
            },
            payload: pp
          }, lp && lp[zp] && lp[zp].props)
        }));
      return Ep({
        points: Vp
      }, ap)
    }));
    var go = gp(8978),
      Zo = gp(8997),
      To = gp(8845),
      zo = (0, Zp.d)({
        chartName: "ComposedChart",
        GraphicalChild: [Op.b, Tp.c, zp.c, oo],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: go.c
        }, {
          axisType: "yAxis",
          AxisComp: Zo.d
        }, {
          axisType: "zAxis",
          AxisComp: Jp
        }],
        formatAxisMap: To.f
      })
  },
  8094: (pp, op, gp) => {
    gp.d(op, {
      d: () => ug
    });
    var Zp = gp(64),
      Tp = gp(8038),
      zp = gp.n(Tp),
      Op = gp(7889),
      Dp = gp.n(Op),
      ap = gp(8097),
      Bp = gp.n(ap),
      Ip = gp(7808),
      lp = gp.n(Ip),
      bp = gp(8141),
      jp = gp.n(bp),
      qp = gp(7694),
      Cp = gp.n(qp),
      ip = gp(7691),
      Up = gp(8574),
      rp = gp(8577),
      dp = gp(8584),
      Vp = gp(8590),
      vp = gp(8663),
      Sp = gp(8733),
      Rp = gp(8736),
      Fp = gp(8053),
      Ap = gp(8761),
      yp = gp(8747),
      sp = gp(8758),
      Jp = gp(7775);

    function Lp(pp) {
      return Lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Lp(pp)
    }

    function kp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Mp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? kp(Object(gp), !0).forEach((function(op) {
          np(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : kp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function np(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Lp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Lp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Lp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Xp = ["Webkit", "Moz", "O", "ms"];

    function mp(pp) {
      return mp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, mp(pp)
    }

    function Wp() {
      return Wp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Wp.apply(this, arguments)
    }

    function cp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Gp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? cp(Object(gp), !0).forEach((function(op) {
          Qp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : cp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function wp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Ep(Zp.key), Zp)
      }
    }

    function Pp(pp, op, gp) {
      return op = Yp(op),
        function(pp, op) {
          if (op && ("object" === mp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Hp() ? Reflect.construct(op, gp || [], Yp(pp).constructor) : op.apply(pp, gp))
    }

    function Hp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Hp = function() {
        return !!pp
      })()
    }

    function Yp(pp) {
      return Yp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Yp(pp)
    }

    function xp(pp, op) {
      return xp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, xp(pp, op)
    }

    function Qp(pp, op, gp) {
      return (op = Ep(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Ep(pp) {
      var op = function(pp, op) {
        if ("object" != mp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != mp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == mp(op) ? op : op + ""
    }
    var hp = function(pp) {
        return pp.changedTouches && !!pp.changedTouches.length
      },
      tp = function(pp) {
        function op(pp) {
          var gp;
          return function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, op), Qp(gp = Pp(this, op, [pp]), "handleDrag", (function(pp) {
            gp.leaveTimer && (clearTimeout(gp.leaveTimer), gp.leaveTimer = null), gp.state.isTravellerMoving ? gp.handleTravellerMove(pp) : gp.state.isSlideMoving && gp.handleSlideDrag(pp)
          })), Qp(gp, "handleTouchMove", (function(pp) {
            null != pp.changedTouches && pp.changedTouches.length > 0 && gp.handleDrag(pp.changedTouches[0])
          })), Qp(gp, "handleDragEnd", (function() {
            gp.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var pp = gp.props,
                op = pp.endIndex,
                Zp = pp.onDragEnd,
                Tp = pp.startIndex;
              null === Zp || void 0 === Zp || Zp({
                endIndex: op,
                startIndex: Tp
              })
            })), gp.detachDragEndListener()
          })), Qp(gp, "handleLeaveWrapper", (function() {
            (gp.state.isTravellerMoving || gp.state.isSlideMoving) && (gp.leaveTimer = window.setTimeout(gp.handleDragEnd, gp.props.leaveTimeOut))
          })), Qp(gp, "handleEnterSlideOrTraveller", (function() {
            gp.setState({
              isTextActive: !0
            })
          })), Qp(gp, "handleLeaveSlideOrTraveller", (function() {
            gp.setState({
              isTextActive: !1
            })
          })), Qp(gp, "handleSlideDragStart", (function(pp) {
            var op = hp(pp) ? pp.changedTouches[0] : pp;
            gp.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: op.pageX
            }), gp.attachDragEndListener()
          })), gp.travellerDragStartHandlers = {
            startX: gp.handleTravellerDragStart.bind(gp, "startX"),
            endX: gp.handleTravellerDragStart.bind(gp, "endX")
          }, gp.state = {}, gp
        }
        return function(pp, op) {
          if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
          pp.prototype = Object.create(op && op.prototype, {
            constructor: {
              value: pp,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(pp, "prototype", {
            writable: !1
          }), op && xp(pp, op)
        }(op, pp), gp = op, Tp = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(pp) {
            var gp = pp.startX,
              Zp = pp.endX,
              Tp = this.state.scaleValues,
              zp = this.props,
              Op = zp.gap,
              Dp = zp.data.length - 1,
              ap = Math.min(gp, Zp),
              Bp = Math.max(gp, Zp),
              Ip = op.getIndexInRange(Tp, ap),
              lp = op.getIndexInRange(Tp, Bp);
            return {
              startIndex: Ip - Ip % Op,
              endIndex: lp === Dp ? Dp : lp - lp % Op
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(pp) {
            var op = this.props,
              gp = op.data,
              Zp = op.tickFormatter,
              Tp = op.dataKey,
              zp = (0, sp._)(gp[pp], Tp, pp);
            return Dp()(Zp) ? Zp(zp, pp) : zp
          }
        }, {
          key: "attachDragEndListener",
          value: function() {
            window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
          }
        }, {
          key: "detachDragEndListener",
          value: function() {
            window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
          }
        }, {
          key: "handleSlideDrag",
          value: function(pp) {
            var op = this.state,
              gp = op.slideMoveStartX,
              Zp = op.startX,
              Tp = op.endX,
              zp = this.props,
              Op = zp.x,
              Dp = zp.width,
              ap = zp.travellerWidth,
              Bp = zp.startIndex,
              Ip = zp.endIndex,
              lp = zp.onChange,
              bp = pp.pageX - gp;
            bp > 0 ? bp = Math.min(bp, Op + Dp - ap - Tp, Op + Dp - ap - Zp) : bp < 0 && (bp = Math.max(bp, Op - Zp, Op - Tp));
            var jp = this.getIndex({
              startX: Zp + bp,
              endX: Tp + bp
            });
            jp.startIndex === Bp && jp.endIndex === Ip || !lp || lp(jp), this.setState({
              startX: Zp + bp,
              endX: Tp + bp,
              slideMoveStartX: pp.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(pp, op) {
            var gp = hp(op) ? op.changedTouches[0] : op;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: pp,
              brushMoveStartX: gp.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(pp) {
            var op = this.state,
              gp = op.brushMoveStartX,
              Zp = op.movingTravellerId,
              Tp = op.endX,
              zp = op.startX,
              Op = this.state[Zp],
              Dp = this.props,
              ap = Dp.x,
              Bp = Dp.width,
              Ip = Dp.travellerWidth,
              lp = Dp.onChange,
              bp = Dp.gap,
              jp = Dp.data,
              qp = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Cp = pp.pageX - gp;
            Cp > 0 ? Cp = Math.min(Cp, ap + Bp - Ip - Op) : Cp < 0 && (Cp = Math.max(Cp, ap - Op)), qp[Zp] = Op + Cp;
            var ip = this.getIndex(qp),
              Up = ip.startIndex,
              rp = ip.endIndex;
            this.setState(Qp(Qp({}, Zp, Op + Cp), "brushMoveStartX", pp.pageX), (function() {
              lp && function() {
                var pp = jp.length - 1;
                return "startX" === Zp && (Tp > zp ? Up % bp === 0 : rp % bp === 0) || Tp < zp && rp === pp || "endX" === Zp && (Tp > zp ? rp % bp === 0 : Up % bp === 0) || Tp > zp && rp === pp
              }() && lp(ip)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(pp, op) {
            var gp = this,
              Zp = this.state,
              Tp = Zp.scaleValues,
              zp = Zp.startX,
              Op = Zp.endX,
              Dp = this.state[op],
              ap = Tp.indexOf(Dp);
            if (-1 !== ap) {
              var Bp = ap + pp;
              if (!(-1 === Bp || Bp >= Tp.length)) {
                var Ip = Tp[Bp];
                "startX" === op && Ip >= Op || "endX" === op && Ip <= zp || this.setState(Qp({}, op, Ip), (function() {
                  gp.props.onChange(gp.getIndex({
                    startX: gp.state.startX,
                    endX: gp.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var pp = this.props,
              op = pp.x,
              gp = pp.y,
              Tp = pp.width,
              zp = pp.height,
              Op = pp.fill,
              Dp = pp.stroke;
            return Zp.createElement("rect", {
              stroke: Dp,
              fill: Op,
              x: op,
              y: gp,
              width: Tp,
              height: zp
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var pp = this.props,
              op = pp.x,
              gp = pp.y,
              Tp = pp.width,
              zp = pp.height,
              Op = pp.data,
              Dp = pp.children,
              ap = pp.padding,
              Bp = Zp.Children.only(Dp);
            return Bp ? Zp.cloneElement(Bp, {
              x: op,
              y: gp,
              width: Tp,
              height: zp,
              margin: ap,
              compact: !0,
              data: Op
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(pp, gp) {
            var Tp, zp, Op = this,
              Dp = this.props,
              ap = Dp.y,
              Bp = Dp.travellerWidth,
              Ip = Dp.height,
              lp = Dp.traveller,
              bp = Dp.ariaLabel,
              jp = Dp.data,
              qp = Dp.startIndex,
              Cp = Dp.endIndex,
              ip = Math.max(pp, this.props.x),
              Up = Gp(Gp({}, (0, Fp.d)(this.props, !1)), {}, {
                x: ip,
                y: ap,
                width: Bp,
                height: Ip
              }),
              rp = bp || "Min value: ".concat(null === (Tp = jp[qp]) || void 0 === Tp ? void 0 : Tp.name, ", Max value: ").concat(null === (zp = jp[Cp]) || void 0 === zp ? void 0 : zp.name);
            return Zp.createElement(dp.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": rp,
              "aria-valuenow": pp,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[gp],
              onTouchStart: this.travellerDragStartHandlers[gp],
              onKeyDown: function(pp) {
                ["ArrowLeft", "ArrowRight"].includes(pp.key) && (pp.preventDefault(), pp.stopPropagation(), Op.handleTravellerMoveKeyboard("ArrowRight" === pp.key ? 1 : -1, gp))
              },
              onFocus: function() {
                Op.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Op.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, op.renderTraveller(lp, Up))
          }
        }, {
          key: "renderSlide",
          value: function(pp, op) {
            var gp = this.props,
              Tp = gp.y,
              zp = gp.height,
              Op = gp.stroke,
              Dp = gp.travellerWidth,
              ap = Math.min(pp, op) + Dp,
              Bp = Math.max(Math.abs(op - pp) - Dp, 0);
            return Zp.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Op,
              fillOpacity: .2,
              x: ap,
              y: Tp,
              width: Bp,
              height: zp
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var pp = this.props,
              op = pp.startIndex,
              gp = pp.endIndex,
              Tp = pp.y,
              zp = pp.height,
              Op = pp.travellerWidth,
              Dp = pp.stroke,
              ap = this.state,
              Bp = ap.startX,
              Ip = ap.endX,
              lp = {
                pointerEvents: "none",
                fill: Dp
              };
            return Zp.createElement(dp.b, {
              className: "recharts-brush-texts"
            }, Zp.createElement(yp.d, Wp({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Bp, Ip) - 5,
              y: Tp + zp / 2
            }, lp), this.getTextOfTick(op)), Zp.createElement(yp.d, Wp({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Bp, Ip) + Op + 5,
              y: Tp + zp / 2
            }, lp), this.getTextOfTick(gp)))
          }
        }, {
          key: "render",
          value: function() {
            var pp = this.props,
              op = pp.data,
              gp = pp.className,
              Tp = pp.children,
              zp = pp.x,
              Op = pp.y,
              Dp = pp.width,
              ap = pp.height,
              Bp = pp.alwaysShowText,
              Ip = this.state,
              lp = Ip.startX,
              bp = Ip.endX,
              jp = Ip.isTextActive,
              qp = Ip.isSlideMoving,
              Cp = Ip.isTravellerMoving,
              Up = Ip.isTravellerFocused;
            if (!op || !op.length || !(0, Jp.u)(zp) || !(0, Jp.u)(Op) || !(0, Jp.u)(Dp) || !(0, Jp.u)(ap) || Dp <= 0 || ap <= 0) return null;
            var rp = (0, ip.e)("recharts-brush", gp),
              Vp = 1 === Zp.Children.count(Tp),
              vp = function(pp, op) {
                if (!pp) return null;
                var gp = pp.replace(/(\w)/, (function(pp) {
                    return pp.toUpperCase()
                  })),
                  Zp = Xp.reduce((function(pp, Zp) {
                    return Mp(Mp({}, pp), {}, np({}, Zp + gp, op))
                  }), {});
                return Zp[pp] = op, Zp
              }("userSelect", "none");
            return Zp.createElement(dp.b, {
              className: rp,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: vp
            }, this.renderBackground(), Vp && this.renderPanorama(), this.renderSlide(lp, bp), this.renderTravellerLayer(lp, "startX"), this.renderTravellerLayer(bp, "endX"), (jp || qp || Cp || Up || Bp) && this.renderText())
          }
        }], zp = [{
          key: "renderDefaultTraveller",
          value: function(pp) {
            var op = pp.x,
              gp = pp.y,
              Tp = pp.width,
              zp = pp.height,
              Op = pp.stroke,
              Dp = Math.floor(gp + zp / 2) - 1;
            return Zp.createElement(Zp.Fragment, null, Zp.createElement("rect", {
              x: op,
              y: gp,
              width: Tp,
              height: zp,
              fill: Op,
              stroke: "none"
            }), Zp.createElement("line", {
              x1: op + 1,
              y1: Dp,
              x2: op + Tp - 1,
              y2: Dp,
              fill: "none",
              stroke: "#fff"
            }), Zp.createElement("line", {
              x1: op + 1,
              y1: Dp + 2,
              x2: op + Tp - 1,
              y2: Dp + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(pp, gp) {
            return Zp.isValidElement(pp) ? Zp.cloneElement(pp, gp) : Dp()(pp) ? pp(gp) : op.renderDefaultTraveller(gp)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(pp, op) {
            var gp = pp.data,
              Zp = pp.width,
              Tp = pp.x,
              zp = pp.travellerWidth,
              Op = pp.updateId,
              Dp = pp.startIndex,
              ap = pp.endIndex;
            if (gp !== op.prevData || Op !== op.prevUpdateId) return Gp({
              prevData: gp,
              prevTravellerWidth: zp,
              prevUpdateId: Op,
              prevX: Tp,
              prevWidth: Zp
            }, gp && gp.length ? function(pp) {
              var op = pp.data,
                gp = pp.startIndex,
                Zp = pp.endIndex,
                Tp = pp.x,
                zp = pp.width,
                Op = pp.travellerWidth;
              if (!op || !op.length) return {};
              var Dp = op.length,
                ap = (0, Ap.f)().domain(Bp()(0, Dp)).range([Tp, Tp + zp - Op]),
                Ip = ap.domain().map((function(pp) {
                  return ap(pp)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: ap(gp),
                endX: ap(Zp),
                scale: ap,
                scaleValues: Ip
              }
            }({
              data: gp,
              width: Zp,
              x: Tp,
              travellerWidth: zp,
              startIndex: Dp,
              endIndex: ap
            }) : {
              scale: null,
              scaleValues: null
            });
            if (op.scale && (Zp !== op.prevWidth || Tp !== op.prevX || zp !== op.prevTravellerWidth)) {
              op.scale.range([Tp, Tp + Zp - zp]);
              var Ip = op.scale.domain().map((function(pp) {
                return op.scale(pp)
              }));
              return {
                prevData: gp,
                prevTravellerWidth: zp,
                prevUpdateId: Op,
                prevX: Tp,
                prevWidth: Zp,
                startX: op.scale(pp.startIndex),
                endX: op.scale(pp.endIndex),
                scaleValues: Ip
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(pp, op) {
            for (var gp = 0, Zp = pp.length - 1; Zp - gp > 1;) {
              var Tp = Math.floor((gp + Zp) / 2);
              pp[Tp] > op ? Zp = Tp : gp = Tp
            }
            return op >= pp[Zp] ? Zp : gp
          }
        }], Tp && wp(gp.prototype, Tp), zp && wp(gp, zp), Object.defineProperty(gp, "prototype", {
          writable: !1
        }), gp;
        var gp, Tp, zp
      }(Zp.PureComponent);
    Qp(tp, "displayName", "Brush"), Qp(tp, "defaultProps", {
      height: 40,
      travellerWidth: 5,
      gap: 1,
      fill: "#fff",
      stroke: "#666",
      padding: {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      },
      leaveTimeOut: 1e3,
      alwaysShowText: !1
    });
    var ep = gp(8754),
      fp = gp(8824),
      Kp = gp(8830),
      Np = gp(8837),
      po = gp(8845),
      oo = gp(8045);

    function go() {
      return go = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, go.apply(this, arguments)
    }

    function Zo(pp) {
      return Zo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Zo(pp)
    }

    function To(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function zo(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? To(Object(gp), !0).forEach((function(op) {
          bo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : To(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Oo(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, jo(Zp.key), Zp)
      }
    }

    function Do(pp, op, gp) {
      return op = Bo(op),
        function(pp, op) {
          if (op && ("object" === Zo(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, ao() ? Reflect.construct(op, gp || [], Bo(pp).constructor) : op.apply(pp, gp))
    }

    function ao() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (ao = function() {
        return !!pp
      })()
    }

    function Bo(pp) {
      return Bo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Bo(pp)
    }

    function Io(pp, op) {
      return Io = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Io(pp, op)
    }

    function bo(pp, op, gp) {
      return (op = jo(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function jo(pp) {
      var op = function(pp, op) {
        if ("object" != Zo(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Zo(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Zo(op) ? op : op + ""
    }
    var qo = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), Do(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Io(pp, op)
      }(op, pp), gp = op, (Tp = [{
        key: "render",
        value: function() {
          var pp = this.props,
            gp = pp.x,
            Tp = pp.y,
            zp = pp.r,
            Op = pp.alwaysShow,
            Dp = pp.clipPathId,
            ap = (0, Jp.s)(gp),
            Bp = (0, Jp.s)(Tp);
          if ((0, oo.e)(void 0 === Op, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !ap || !Bp) return null;
          var Ip = function(pp) {
            var op = pp.x,
              gp = pp.y,
              Zp = pp.xAxis,
              Tp = pp.yAxis,
              zp = (0, po.e)({
                x: Zp.scale,
                y: Tp.scale
              }),
              Op = zp.apply({
                x: op,
                y: gp
              }, {
                bandAware: !0
              });
            return (0, Np.d)(pp, "discard") && !zp.isInRange(Op) ? null : Op
          }(this.props);
          if (!Ip) return null;
          var lp = Ip.x,
            bp = Ip.y,
            jp = this.props,
            qp = jp.shape,
            Cp = jp.className,
            Up = zo(zo({
              clipPath: (0, Np.d)(this.props, "hidden") ? "url(#".concat(Dp, ")") : void 0
            }, (0, Fp.d)(this.props, !0)), {}, {
              cx: lp,
              cy: bp
            });
          return Zp.createElement(dp.b, {
            className: (0, ip.e)("recharts-reference-dot", Cp)
          }, op.renderDot(qp, Up), Kp.e.renderCallByParent(this.props, {
            x: lp - zp,
            y: bp - zp,
            width: 2 * zp,
            height: 2 * zp
          }))
        }
      }]) && Oo(gp.prototype, Tp), zp && Oo(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.Component);
    bo(qo, "displayName", "ReferenceDot"), bo(qo, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), bo(qo, "renderDot", (function(pp, op) {
      return Zp.isValidElement(pp) ? Zp.cloneElement(pp, op) : Dp()(pp) ? pp(op) : Zp.createElement(Sp.b, go({}, op, {
        cx: op.cx,
        cy: op.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Co = gp(8920);

    function io() {
      return io = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, io.apply(this, arguments)
    }

    function Uo(pp) {
      return Uo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Uo(pp)
    }

    function ro(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Vo(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? ro(Object(gp), !0).forEach((function(op) {
          yo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : ro(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function vo(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, so(Zp.key), Zp)
      }
    }

    function So(pp, op, gp) {
      return op = Fo(op),
        function(pp, op) {
          if (op && ("object" === Uo(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Ro() ? Reflect.construct(op, gp || [], Fo(pp).constructor) : op.apply(pp, gp))
    }

    function Ro() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Ro = function() {
        return !!pp
      })()
    }

    function Fo(pp) {
      return Fo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Fo(pp)
    }

    function Ao(pp, op) {
      return Ao = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Ao(pp, op)
    }

    function yo(pp, op, gp) {
      return (op = so(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function so(pp) {
      var op = function(pp, op) {
        if ("object" != Uo(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Uo(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Uo(op) ? op : op + ""
    }
    var Jo = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), So(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Ao(pp, op)
      }(op, pp), gp = op, (Tp = [{
        key: "render",
        value: function() {
          var pp = this.props,
            gp = pp.x1,
            Tp = pp.x2,
            zp = pp.y1,
            Op = pp.y2,
            Dp = pp.className,
            ap = pp.alwaysShow,
            Bp = pp.clipPathId;
          (0, oo.e)(void 0 === ap, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Ip = (0, Jp.s)(gp),
            lp = (0, Jp.s)(Tp),
            bp = (0, Jp.s)(zp),
            jp = (0, Jp.s)(Op),
            qp = this.props.shape;
          if (!Ip && !lp && !bp && !jp && !qp) return null;
          var Cp = function(pp, op, gp, Zp, Tp) {
            var zp = Tp.x1,
              Op = Tp.x2,
              Dp = Tp.y1,
              ap = Tp.y2,
              Bp = Tp.xAxis,
              Ip = Tp.yAxis;
            if (!Bp || !Ip) return null;
            var lp = (0, po.e)({
                x: Bp.scale,
                y: Ip.scale
              }),
              bp = {
                x: pp ? lp.x.apply(zp, {
                  position: "start"
                }) : lp.x.rangeMin,
                y: gp ? lp.y.apply(Dp, {
                  position: "start"
                }) : lp.y.rangeMin
              },
              jp = {
                x: op ? lp.x.apply(Op, {
                  position: "end"
                }) : lp.x.rangeMax,
                y: Zp ? lp.y.apply(ap, {
                  position: "end"
                }) : lp.y.rangeMax
              };
            return !(0, Np.d)(Tp, "discard") || lp.isInRange(bp) && lp.isInRange(jp) ? (0, po.o)(bp, jp) : null
          }(Ip, lp, bp, jp, this.props);
          if (!Cp && !qp) return null;
          var Up = (0, Np.d)(this.props, "hidden") ? "url(#".concat(Bp, ")") : void 0;
          return Zp.createElement(dp.b, {
            className: (0, ip.e)("recharts-reference-area", Dp)
          }, op.renderRect(qp, Vo(Vo({
            clipPath: Up
          }, (0, Fp.d)(this.props, !0)), Cp)), Kp.e.renderCallByParent(this.props, Cp))
        }
      }]) && vo(gp.prototype, Tp), zp && vo(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.Component);

    function Lo(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return ko(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return ko(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return ko(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ko(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    yo(Jo, "displayName", "ReferenceArea"), yo(Jo, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), yo(Jo, "renderRect", (function(pp, op) {
      return Zp.isValidElement(pp) ? Zp.cloneElement(pp, op) : Dp()(pp) ? pp(op) : Zp.createElement(Rp.c, io({}, op, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var Mo = function(pp, op, gp, Zp, Tp) {
        var zp = (0, Fp.h)(pp, Co.c),
          Op = (0, Fp.h)(pp, qo),
          Dp = [].concat(Lo(zp), Lo(Op)),
          ap = (0, Fp.h)(pp, Jo),
          Bp = "".concat(Zp, "Id"),
          Ip = Zp[0],
          lp = op;
        if (Dp.length && (lp = Dp.reduce((function(pp, op) {
            if (op.props[Bp] === gp && (0, Np.d)(op.props, "extendDomain") && (0, Jp.u)(op.props[Ip])) {
              var Zp = op.props[Ip];
              return [Math.min(pp[0], Zp), Math.max(pp[1], Zp)]
            }
            return pp
          }), lp)), ap.length) {
          var bp = "".concat(Ip, "1"),
            jp = "".concat(Ip, "2");
          lp = ap.reduce((function(pp, op) {
            if (op.props[Bp] === gp && (0, Np.d)(op.props, "extendDomain") && (0, Jp.u)(op.props[bp]) && (0, Jp.u)(op.props[jp])) {
              var Zp = op.props[bp],
                Tp = op.props[jp];
              return [Math.min(pp[0], Zp, Tp), Math.max(pp[1], Zp, Tp)]
            }
            return pp
          }), lp)
        }
        return Tp && Tp.length && (lp = Tp.reduce((function(pp, op) {
          return (0, Jp.u)(op) ? [Math.min(pp[0], op), Math.max(pp[1], op)] : pp
        }), lp)), lp
      },
      no = gp(8833),
      Xo = gp(8073),
      mo = gp(24),
      Wo = new(gp.n(mo)()),
      co = "recharts.syncMouseEvents",
      Go = gp(8082);

    function wo(pp) {
      return wo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, wo(pp)
    }

    function Po(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, uo(Zp.key), Zp)
      }
    }

    function Ho(pp, op, gp) {
      return (op = uo(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function uo(pp) {
      var op = function(pp, op) {
        if ("object" != wo(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != wo(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == wo(op) ? op : op + ""
    }
    var Yo = function() {
      return pp = function pp() {
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, pp), Ho(this, "activeIndex", 0), Ho(this, "coordinateList", []), Ho(this, "layout", "horizontal")
      }, (op = [{
        key: "setDetails",
        value: function(pp) {
          var op, gp = pp.coordinateList,
            Zp = void 0 === gp ? null : gp,
            Tp = pp.container,
            zp = void 0 === Tp ? null : Tp,
            Op = pp.layout,
            Dp = void 0 === Op ? null : Op,
            ap = pp.offset,
            Bp = void 0 === ap ? null : ap,
            Ip = pp.mouseHandlerCallback,
            lp = void 0 === Ip ? null : Ip;
          this.coordinateList = null !== (op = null !== Zp && void 0 !== Zp ? Zp : this.coordinateList) && void 0 !== op ? op : [], this.container = null !== zp && void 0 !== zp ? zp : this.container, this.layout = null !== Dp && void 0 !== Dp ? Dp : this.layout, this.offset = null !== Bp && void 0 !== Bp ? Bp : this.offset, this.mouseHandlerCallback = null !== lp && void 0 !== lp ? lp : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(pp) {
          if (0 !== this.coordinateList.length) switch (pp.key) {
            case "ArrowRight":
              if ("horizontal" !== this.layout) return;
              this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1), this.spoofMouse();
              break;
            case "ArrowLeft":
              if ("horizontal" !== this.layout) return;
              this.activeIndex = Math.max(this.activeIndex - 1, 0), this.spoofMouse()
          }
        }
      }, {
        key: "setIndex",
        value: function(pp) {
          this.activeIndex = pp
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var pp, op;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var gp = this.container.getBoundingClientRect(),
              Zp = gp.x,
              Tp = gp.y,
              zp = gp.height,
              Op = this.coordinateList[this.activeIndex].coordinate,
              Dp = (null === (pp = window) || void 0 === pp ? void 0 : pp.scrollX) || 0,
              ap = (null === (op = window) || void 0 === op ? void 0 : op.scrollY) || 0,
              Bp = Zp + Op + Dp,
              Ip = Tp + this.offset.top + zp / 2 + ap;
            this.mouseHandlerCallback({
              pageX: Bp,
              pageY: Ip
            })
          }
        }
      }]) && Po(pp.prototype, op), gp && Po(pp, gp), Object.defineProperty(pp, "prototype", {
        writable: !1
      }), pp;
      var pp, op, gp
    }();
    var xo = gp(8901),
      Qo = gp(8961);

    function Eo(pp) {
      return Eo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Eo(pp)
    }
    var ho = ["x", "y", "top", "left", "width", "height", "className"];

    function to() {
      return to = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, to.apply(this, arguments)
    }

    function eo(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function fo(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Eo(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Eo(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Eo(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Ko(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var No = function(pp, op, gp, Zp, Tp, zp) {
        return "M".concat(pp, ",").concat(Tp, "v").concat(Zp, "M").concat(zp, ",").concat(op, "h").concat(gp)
      },
      pg = function(pp) {
        var op = pp.x,
          gp = void 0 === op ? 0 : op,
          Tp = pp.y,
          zp = void 0 === Tp ? 0 : Tp,
          Op = pp.top,
          Dp = void 0 === Op ? 0 : Op,
          ap = pp.left,
          Bp = void 0 === ap ? 0 : ap,
          Ip = pp.width,
          lp = void 0 === Ip ? 0 : Ip,
          bp = pp.height,
          jp = void 0 === bp ? 0 : bp,
          qp = pp.className,
          Cp = function(pp) {
            for (var op = 1; op < arguments.length; op++) {
              var gp = null != arguments[op] ? arguments[op] : {};
              op % 2 ? eo(Object(gp), !0).forEach((function(op) {
                fo(pp, op, gp[op])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : eo(Object(gp)).forEach((function(op) {
                Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
              }))
            }
            return pp
          }({
            x: gp,
            y: zp,
            top: Dp,
            left: Bp,
            width: lp,
            height: jp
          }, Ko(pp, ho));
        return (0, Jp.u)(gp) && (0, Jp.u)(zp) && (0, Jp.u)(lp) && (0, Jp.u)(jp) && (0, Jp.u)(Dp) && (0, Jp.u)(Bp) ? Zp.createElement("path", to({}, (0, Fp.d)(Cp, !0), {
          className: (0, ip.e)("recharts-cross", qp),
          d: No(gp, zp, lp, jp, Dp, Bp)
        })) : null
      };

    function og(pp) {
      var op = pp.cx,
        gp = pp.cy,
        Zp = pp.radius,
        Tp = pp.startAngle,
        zp = pp.endAngle;
      return {
        points: [(0, no.j)(op, gp, Zp, Tp), (0, no.j)(op, gp, Zp, zp)],
        cx: op,
        cy: gp,
        radius: Zp,
        startAngle: Tp,
        endAngle: zp
      }
    }
    var gg = gp(8917);

    function Zg(pp, op, gp) {
      var Zp, Tp, zp, Op;
      if ("horizontal" === pp) zp = Zp = op.x, Tp = gp.top, Op = gp.top + gp.height;
      else if ("vertical" === pp) Op = Tp = op.y, Zp = gp.left, zp = gp.left + gp.width;
      else if (null != op.cx && null != op.cy) {
        if ("centric" !== pp) return og(op);
        var Dp = op.cx,
          ap = op.cy,
          Bp = op.innerRadius,
          Ip = op.outerRadius,
          lp = op.angle,
          bp = (0, no.j)(Dp, ap, Bp, lp),
          jp = (0, no.j)(Dp, ap, Ip, lp);
        Zp = bp.x, Tp = bp.y, zp = jp.x, Op = jp.y
      }
      return [{
        x: Zp,
        y: Tp
      }, {
        x: zp,
        y: Op
      }]
    }

    function Tg(pp) {
      return Tg = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Tg(pp)
    }

    function zg(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Og(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? zg(Object(gp), !0).forEach((function(op) {
          Dg(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : zg(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Dg(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Tg(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Tg(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Tg(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function ag(pp) {
      var op, gp, Tp, zp = pp.element,
        Op = pp.tooltipEventType,
        Dp = pp.isActive,
        ap = pp.activeCoordinate,
        Bp = pp.activePayload,
        Ip = pp.offset,
        lp = pp.activeTooltipIndex,
        bp = pp.tooltipAxisBandSize,
        jp = pp.layout,
        qp = pp.chartName,
        Cp = null !== (op = zp.props.cursor) && void 0 !== op ? op : null === (gp = zp.type.defaultProps) || void 0 === gp ? void 0 : gp.cursor;
      if (!zp || !Cp || !Dp || !ap || "ScatterChart" !== qp && "axis" !== Op) return null;
      var Up = Qo.d;
      if ("ScatterChart" === qp) Tp = ap, Up = pg;
      else if ("BarChart" === qp) Tp = function(pp, op, gp, Zp) {
        var Tp = Zp / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === pp ? op.x - Tp : gp.left + .5,
          y: "horizontal" === pp ? gp.top + .5 : op.y - Tp,
          width: "horizontal" === pp ? Zp : gp.width - 1,
          height: "horizontal" === pp ? gp.height - 1 : Zp
        }
      }(jp, ap, Ip, bp), Up = Rp.c;
      else if ("radial" === jp) {
        var rp = og(ap),
          dp = rp.cx,
          Vp = rp.cy,
          vp = rp.radius;
        Tp = {
          cx: dp,
          cy: Vp,
          startAngle: rp.startAngle,
          endAngle: rp.endAngle,
          innerRadius: vp,
          outerRadius: vp
        }, Up = gg.c
      } else Tp = {
        points: Zg(jp, ap, Ip)
      }, Up = Qo.d;
      var Sp = Og(Og(Og(Og({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Ip), Tp), (0, Fp.d)(Cp, !1)), {}, {
        payload: Bp,
        payloadIndex: lp,
        className: (0, ip.e)("recharts-tooltip-cursor", Cp.className)
      });
      return (0, Zp.isValidElement)(Cp) ? (0, Zp.cloneElement)(Cp, Sp) : (0, Zp.createElement)(Up, Sp)
    }
    var Bg = gp(8933),
      Ig = ["item"],
      lg = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function bg(pp) {
      return bg = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, bg(pp)
    }

    function jg() {
      return jg = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, jg.apply(this, arguments)
    }

    function qg(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || Sg(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cg(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function ig(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, sg(Zp.key), Zp)
      }
    }

    function Ug(pp, op, gp) {
      return op = dg(op),
        function(pp, op) {
          if (op && ("object" === bg(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, rg() ? Reflect.construct(op, gp || [], dg(pp).constructor) : op.apply(pp, gp))
    }

    function rg() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (rg = function() {
        return !!pp
      })()
    }

    function dg(pp) {
      return dg = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, dg(pp)
    }

    function Vg(pp, op) {
      return Vg = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Vg(pp, op)
    }

    function vg(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Rg(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || Sg(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Sg(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return Rg(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Rg(pp, op) : void 0
      }
    }

    function Rg(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Fg(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Ag(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Fg(Object(gp), !0).forEach((function(op) {
          yg(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Fg(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function yg(pp, op, gp) {
      return (op = sg(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function sg(pp) {
      var op = function(pp, op) {
        if ("object" != bg(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != bg(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == bg(op) ? op : op + ""
    }
    var Jg = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Lg = {
        width: "100%",
        height: "100%"
      },
      kg = {
        x: 0,
        y: 0
      };

    function Mg(pp) {
      return pp
    }
    var ng = function(pp, op) {
      var gp = op.graphicalItems,
        Zp = op.dataStartIndex,
        Tp = op.dataEndIndex,
        zp = (null !== gp && void 0 !== gp ? gp : []).reduce((function(pp, op) {
          var gp = op.props.data;
          return gp && gp.length ? [].concat(vg(pp), vg(gp)) : pp
        }), []);
      return zp.length > 0 ? zp : pp && pp.length && (0, Jp.u)(Zp) && (0, Jp.u)(Tp) ? pp.slice(Zp, Tp + 1) : []
    };

    function Xg(pp) {
      return "number" === pp ? [0, "auto"] : void 0
    }
    var mg = function(pp, op, gp, Zp) {
        var Tp = pp.graphicalItems,
          zp = pp.tooltipAxis,
          Op = ng(op, pp);
        return gp < 0 || !Tp || !Tp.length || gp >= Op.length ? null : Tp.reduce((function(Tp, Dp) {
          var ap, Bp, Ip = null !== (ap = Dp.props.data) && void 0 !== ap ? ap : op;
          if (Ip && pp.dataStartIndex + pp.dataEndIndex !== 0 && pp.dataEndIndex - pp.dataStartIndex >= gp && (Ip = Ip.slice(pp.dataStartIndex, pp.dataEndIndex + 1)), zp.dataKey && !zp.allowDuplicatedCategory) {
            var lp = void 0 === Ip ? Op : Ip;
            Bp = (0, Jp.f)(lp, zp.dataKey, Zp)
          } else Bp = Ip && Ip[gp] || Op[gp];
          return Bp ? [].concat(vg(Tp), [(0, sp.Z)(Dp, Bp)]) : Tp
        }), [])
      },
      Wg = function(pp, op, gp, Zp) {
        var Tp = Zp || {
            x: pp.chartX,
            y: pp.chartY
          },
          zp = function(pp, op) {
            return "horizontal" === op ? pp.x : "vertical" === op ? pp.y : "centric" === op ? pp.angle : pp.radius
          }(Tp, gp),
          Op = pp.orderedTooltipTicks,
          Dp = pp.tooltipAxis,
          ap = pp.tooltipTicks,
          Bp = (0, sp.g)(zp, Op, ap, Dp);
        if (Bp >= 0 && ap) {
          var Ip = ap[Bp] && ap[Bp].value,
            lp = mg(pp, op, Bp, Ip),
            bp = function(pp, op, gp, Zp) {
              var Tp = op.find((function(pp) {
                return pp && pp.index === gp
              }));
              if (Tp) {
                if ("horizontal" === pp) return {
                  x: Tp.coordinate,
                  y: Zp.y
                };
                if ("vertical" === pp) return {
                  x: Zp.x,
                  y: Tp.coordinate
                };
                if ("centric" === pp) {
                  var zp = Tp.coordinate,
                    Op = Zp.radius;
                  return Ag(Ag(Ag({}, Zp), (0, no.j)(Zp.cx, Zp.cy, Op, zp)), {}, {
                    angle: zp,
                    radius: Op
                  })
                }
                var Dp = Tp.coordinate,
                  ap = Zp.angle;
                return Ag(Ag(Ag({}, Zp), (0, no.j)(Zp.cx, Zp.cy, Dp, ap)), {}, {
                  angle: ap,
                  radius: Dp
                })
              }
              return kg
            }(gp, Op, Bp, Tp);
          return {
            activeTooltipIndex: Bp,
            activeLabel: Ip,
            activePayload: lp,
            activeCoordinate: bp
          }
        }
        return null
      },
      cg = function(pp, op) {
        var gp = op.axes,
          Zp = op.graphicalItems,
          Tp = op.axisType,
          Op = op.axisIdKey,
          Dp = op.stackGroups,
          ap = op.dataStartIndex,
          Ip = op.dataEndIndex,
          lp = pp.layout,
          bp = pp.children,
          jp = pp.stackOffset,
          qp = (0, sp.bb)(lp, Tp);
        return gp.reduce((function(op, gp) {
          var Cp, ip = void 0 !== gp.type.defaultProps ? Ag(Ag({}, gp.type.defaultProps), gp.props) : gp.props,
            Up = ip.type,
            rp = ip.dataKey,
            dp = ip.allowDataOverflow,
            Vp = ip.allowDuplicatedCategory,
            vp = ip.scale,
            Sp = ip.ticks,
            Rp = ip.includeHidden,
            Fp = ip[Op];
          if (op[Fp]) return op;
          var Ap, yp, Lp, kp = ng(pp.data, {
              graphicalItems: Zp.filter((function(pp) {
                var op;
                return (Op in pp.props ? pp.props[Op] : null === (op = pp.type.defaultProps) || void 0 === op ? void 0 : op[Op]) === Fp
              })),
              dataStartIndex: ap,
              dataEndIndex: Ip
            }),
            Mp = kp.length;
          (function(pp, op, gp) {
            if ("number" === gp && !0 === op && Array.isArray(pp)) {
              var Zp = null === pp || void 0 === pp ? void 0 : pp[0],
                Tp = null === pp || void 0 === pp ? void 0 : pp[1];
              if (Zp && Tp && (0, Jp.u)(Zp) && (0, Jp.u)(Tp)) return !0
            }
            return !1
          })(ip.domain, dp, Up) && (Ap = (0, sp.pb)(ip.domain, null, dp), !qp || "number" !== Up && "auto" === vp || (Lp = (0, sp.M)(kp, rp, "category")));
          var np = Xg(Up);
          if (!Ap || 0 === Ap.length) {
            var Xp, mp = null !== (Xp = ip.domain) && void 0 !== Xp ? Xp : np;
            if (rp) {
              if (Ap = (0, sp.M)(kp, rp, Up), "category" === Up && qp) {
                var Wp = (0, Jp.p)(Ap);
                Vp && Wp ? (yp = Ap, Ap = Bp()(0, Mp)) : Vp || (Ap = (0, sp.fb)(mp, Ap, gp).reduce((function(pp, op) {
                  return pp.indexOf(op) >= 0 ? pp : [].concat(vg(pp), [op])
                }), []))
              } else if ("category" === Up) Ap = Vp ? Ap.filter((function(pp) {
                return "" !== pp && !zp()(pp)
              })) : (0, sp.fb)(mp, Ap, gp).reduce((function(pp, op) {
                return pp.indexOf(op) >= 0 || "" === op || zp()(op) ? pp : [].concat(vg(pp), [op])
              }), []);
              else if ("number" === Up) {
                var cp = (0, sp.jb)(kp, Zp.filter((function(pp) {
                  var op, gp, Zp = Op in pp.props ? pp.props[Op] : null === (op = pp.type.defaultProps) || void 0 === op ? void 0 : op[Op],
                    Tp = "hide" in pp.props ? pp.props.hide : null === (gp = pp.type.defaultProps) || void 0 === gp ? void 0 : gp.hide;
                  return Zp === Fp && (Rp || !Tp)
                })), rp, Tp, lp);
                cp && (Ap = cp)
              }!qp || "number" !== Up && "auto" === vp || (Lp = (0, sp.M)(kp, rp, "category"))
            } else Ap = qp ? Bp()(0, Mp) : Dp && Dp[Fp] && Dp[Fp].hasStack && "number" === Up ? "expand" === jp ? [0, 1] : (0, sp.O)(Dp[Fp].stackGroups, ap, Ip) : (0, sp.N)(kp, Zp.filter((function(pp) {
              var op = Op in pp.props ? pp.props[Op] : pp.type.defaultProps[Op],
                gp = "hide" in pp.props ? pp.props.hide : pp.type.defaultProps.hide;
              return op === Fp && (Rp || !gp)
            })), Up, lp, !0);
            if ("number" === Up) Ap = Mo(bp, Ap, Fp, Tp, Sp), mp && (Ap = (0, sp.pb)(mp, Ap, dp));
            else if ("category" === Up && mp) {
              var Gp = mp;
              Ap.every((function(pp) {
                return Gp.indexOf(pp) >= 0
              })) && (Ap = Gp)
            }
          }
          return Ag(Ag({}, op), {}, yg({}, Fp, Ag(Ag({}, ip), {}, {
            axisType: Tp,
            domain: Ap,
            categoricalDomain: Lp,
            duplicateDomain: yp,
            originalDomain: null !== (Cp = ip.domain) && void 0 !== Cp ? Cp : np,
            isCategorical: qp,
            layout: lp
          })))
        }), {})
      },
      Gg = function(pp, op) {
        var gp = op.axisType,
          Zp = void 0 === gp ? "xAxis" : gp,
          Tp = op.AxisComp,
          zp = op.graphicalItems,
          Op = op.stackGroups,
          Dp = op.dataStartIndex,
          ap = op.dataEndIndex,
          Ip = pp.children,
          bp = "".concat(Zp, "Id"),
          jp = (0, Fp.h)(Ip, Tp),
          qp = {};
        return jp && jp.length ? qp = cg(pp, {
          axes: jp,
          graphicalItems: zp,
          axisType: Zp,
          axisIdKey: bp,
          stackGroups: Op,
          dataStartIndex: Dp,
          dataEndIndex: ap
        }) : zp && zp.length && (qp = function(pp, op) {
          var gp = op.graphicalItems,
            Zp = op.Axis,
            Tp = op.axisType,
            zp = op.axisIdKey,
            Op = op.stackGroups,
            Dp = op.dataStartIndex,
            ap = op.dataEndIndex,
            Ip = pp.layout,
            bp = pp.children,
            jp = ng(pp.data, {
              graphicalItems: gp,
              dataStartIndex: Dp,
              dataEndIndex: ap
            }),
            qp = jp.length,
            Cp = (0, sp.bb)(Ip, Tp),
            ip = -1;
          return gp.reduce((function(pp, op) {
            var Up, rp = (void 0 !== op.type.defaultProps ? Ag(Ag({}, op.type.defaultProps), op.props) : op.props)[zp],
              dp = Xg("number");
            return pp[rp] ? pp : (ip++, Cp ? Up = Bp()(0, qp) : Op && Op[rp] && Op[rp].hasStack ? (Up = (0, sp.O)(Op[rp].stackGroups, Dp, ap), Up = Mo(bp, Up, rp, Tp)) : (Up = (0, sp.pb)(dp, (0, sp.N)(jp, gp.filter((function(pp) {
              var op, gp, Zp = zp in pp.props ? pp.props[zp] : null === (op = pp.type.defaultProps) || void 0 === op ? void 0 : op[zp],
                Tp = "hide" in pp.props ? pp.props.hide : null === (gp = pp.type.defaultProps) || void 0 === gp ? void 0 : gp.hide;
              return Zp === rp && !Tp
            })), "number", Ip), Zp.defaultProps.allowDataOverflow), Up = Mo(bp, Up, rp, Tp)), Ag(Ag({}, pp), {}, yg({}, rp, Ag(Ag({
              axisType: Tp
            }, Zp.defaultProps), {}, {
              hide: !0,
              orientation: lp()(Jg, "".concat(Tp, ".").concat(ip % 2), null),
              domain: Up,
              originalDomain: dp,
              isCategorical: Cp,
              layout: Ip
            }))))
          }), {})
        }(pp, {
          Axis: Tp,
          graphicalItems: zp,
          axisType: Zp,
          axisIdKey: bp,
          stackGroups: Op,
          dataStartIndex: Dp,
          dataEndIndex: ap
        })), qp
      },
      wg = function(pp) {
        var op = pp.children,
          gp = pp.defaultShowTooltip,
          Zp = (0, Fp.k)(op, tp),
          Tp = 0,
          zp = 0;
        return pp.data && 0 !== pp.data.length && (zp = pp.data.length - 1), Zp && Zp.props && (Zp.props.startIndex >= 0 && (Tp = Zp.props.startIndex), Zp.props.endIndex >= 0 && (zp = Zp.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: Tp,
          dataEndIndex: zp,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(gp)
        }
      },
      Pg = function(pp) {
        return "horizontal" === pp ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === pp ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === pp ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      Hg = function(pp, op) {
        return "xAxis" === op ? pp[op].width : "yAxis" === op ? pp[op].height : void 0
      },
      ug = function(pp) {
        var op = pp.chartName,
          gp = pp.GraphicalChild,
          Tp = pp.defaultTooltipEventType,
          Op = void 0 === Tp ? "axis" : Tp,
          ap = pp.validateTooltipEventTypes,
          Bp = void 0 === ap ? ["axis"] : ap,
          Ip = pp.axisComponents,
          bp = pp.legendContent,
          qp = pp.formatAxisMap,
          Ap = pp.defaultProps,
          yp = function(pp, op) {
            var gp = op.graphicalItems,
              Zp = op.stackGroups,
              Tp = op.offset,
              Op = op.updateId,
              Dp = op.dataStartIndex,
              ap = op.dataEndIndex,
              Bp = pp.barSize,
              lp = pp.layout,
              bp = pp.barGap,
              jp = pp.barCategoryGap,
              qp = pp.maxBarSize,
              Cp = Pg(lp),
              ip = Cp.numericAxisName,
              rp = Cp.cateAxisName,
              dp = function(pp) {
                return !(!pp || !pp.length) && pp.some((function(pp) {
                  var op = (0, Fp.n)(pp && pp.type);
                  return op && op.indexOf("Bar") >= 0
                }))
              }(gp),
              Vp = [];
            return gp.forEach((function(gp, Cp) {
              var vp = ng(pp.data, {
                  graphicalItems: [gp],
                  dataStartIndex: Dp,
                  dataEndIndex: ap
                }),
                Sp = void 0 !== gp.type.defaultProps ? Ag(Ag({}, gp.type.defaultProps), gp.props) : gp.props,
                Rp = Sp.dataKey,
                Ap = Sp.maxBarSize,
                yp = Sp["".concat(ip, "Id")],
                Jp = Sp["".concat(rp, "Id")],
                Lp = Ip.reduce((function(pp, gp) {
                  var Zp = op["".concat(gp.axisType, "Map")],
                    Tp = Sp["".concat(gp.axisType, "Id")];
                  Zp && Zp[Tp] || "zAxis" === gp.axisType || (0, Up.c)(!1);
                  var zp = Zp[Tp];
                  return Ag(Ag({}, pp), {}, yg(yg({}, gp.axisType, zp), "".concat(gp.axisType, "Ticks"), (0, sp.T)(zp)))
                }), {}),
                kp = Lp[rp],
                Mp = Lp["".concat(rp, "Ticks")],
                np = Zp && Zp[yp] && Zp[yp].hasStack && (0, sp.S)(gp, Zp[yp].stackGroups),
                Xp = (0, Fp.n)(gp.type).indexOf("Bar") >= 0,
                mp = (0, sp.s)(kp, Mp),
                Wp = [],
                cp = dp && (0, sp.y)({
                  barSize: Bp,
                  stackGroups: Zp,
                  totalSize: Hg(Lp, rp)
                });
              if (Xp) {
                var Gp, wp, Pp = zp()(Ap) ? qp : Ap,
                  Hp = null !== (Gp = null !== (wp = (0, sp.s)(kp, Mp, !0)) && void 0 !== wp ? wp : Pp) && void 0 !== Gp ? Gp : 0;
                Wp = (0, sp.w)({
                  barGap: bp,
                  barCategoryGap: jp,
                  bandSize: Hp !== mp ? Hp : mp,
                  sizeList: cp[Jp],
                  maxBarSize: Pp
                }), Hp !== mp && (Wp = Wp.map((function(pp) {
                  return Ag(Ag({}, pp), {}, {
                    position: Ag(Ag({}, pp.position), {}, {
                      offset: pp.position.offset - Hp / 2
                    })
                  })
                })))
              }
              var Yp = gp && gp.type && gp.type.getComposedData;
              Yp && Vp.push({
                props: Ag(Ag({}, Yp(Ag(Ag({}, Lp), {}, {
                  displayedData: vp,
                  props: pp,
                  dataKey: Rp,
                  item: gp,
                  bandSize: mp,
                  barPosition: Wp,
                  offset: Tp,
                  stackedData: np,
                  layout: lp,
                  dataStartIndex: Dp,
                  dataEndIndex: ap
                }))), {}, yg(yg(yg({
                  key: gp.key || "item-".concat(Cp)
                }, ip, Lp[ip]), rp, Lp[rp]), "animationId", Op)),
                childIndex: (0, Fp.x)(gp, pp.children),
                item: gp
              })
            })), Vp
          },
          Lp = function(pp, Zp) {
            var Tp = pp.props,
              zp = pp.dataStartIndex,
              Op = pp.dataEndIndex,
              Dp = pp.updateId;
            if (!(0, Fp.C)({
                props: Tp
              })) return null;
            var ap = Tp.children,
              Bp = Tp.layout,
              bp = Tp.stackOffset,
              Cp = Tp.data,
              ip = Tp.reverseStackOrder,
              Up = Pg(Bp),
              rp = Up.numericAxisName,
              dp = Up.cateAxisName,
              Vp = (0, Fp.h)(ap, gp),
              Sp = (0, sp.Q)(Cp, Vp, "".concat(rp, "Id"), "".concat(dp, "Id"), bp, ip),
              Rp = Ip.reduce((function(pp, op) {
                var gp = "".concat(op.axisType, "Map");
                return Ag(Ag({}, pp), {}, yg({}, gp, Gg(Tp, Ag(Ag({}, op), {}, {
                  graphicalItems: Vp,
                  stackGroups: op.axisType === rp && Sp,
                  dataStartIndex: zp,
                  dataEndIndex: Op
                }))))
              }), {}),
              Ap = function(pp, op) {
                var gp = pp.props,
                  Zp = pp.graphicalItems,
                  Tp = pp.xAxisMap,
                  zp = void 0 === Tp ? {} : Tp,
                  Op = pp.yAxisMap,
                  Dp = void 0 === Op ? {} : Op,
                  ap = gp.width,
                  Bp = gp.height,
                  Ip = gp.children,
                  bp = gp.margin || {},
                  jp = (0, Fp.k)(Ip, tp),
                  qp = (0, Fp.k)(Ip, vp.d),
                  Cp = Object.keys(Dp).reduce((function(pp, op) {
                    var gp = Dp[op],
                      Zp = gp.orientation;
                    return gp.mirror || gp.hide ? pp : Ag(Ag({}, pp), {}, yg({}, Zp, pp[Zp] + gp.width))
                  }), {
                    left: bp.left || 0,
                    right: bp.right || 0
                  }),
                  ip = Object.keys(zp).reduce((function(pp, op) {
                    var gp = zp[op],
                      Zp = gp.orientation;
                    return gp.mirror || gp.hide ? pp : Ag(Ag({}, pp), {}, yg({}, Zp, lp()(pp, "".concat(Zp)) + gp.height))
                  }), {
                    top: bp.top || 0,
                    bottom: bp.bottom || 0
                  }),
                  Up = Ag(Ag({}, ip), Cp),
                  rp = Up.bottom;
                jp && (Up.bottom += jp.props.height || tp.defaultProps.height), qp && op && (Up = (0, sp.c)(Up, Zp, gp, op));
                var dp = ap - Up.left - Up.right,
                  Vp = Bp - Up.top - Up.bottom;
                return Ag(Ag({
                  brushBottom: rp
                }, Up), {}, {
                  width: Math.max(dp, 0),
                  height: Math.max(Vp, 0)
                })
              }(Ag(Ag({}, Rp), {}, {
                props: Tp,
                graphicalItems: Vp
              }), null === Zp || void 0 === Zp ? void 0 : Zp.legendBBox);
            Object.keys(Rp).forEach((function(pp) {
              Rp[pp] = qp(Tp, Rp[pp], Ap, pp.replace("Map", ""), op)
            }));
            var Lp = function(pp) {
                var op = (0, Jp.j)(pp),
                  gp = (0, sp.T)(op, !1, !0);
                return {
                  tooltipTicks: gp,
                  orderedTooltipTicks: jp()(gp, (function(pp) {
                    return pp.coordinate
                  })),
                  tooltipAxis: op,
                  tooltipAxisBandSize: (0, sp.s)(op, gp)
                }
              }(Rp["".concat(dp, "Map")]),
              kp = yp(Tp, Ag(Ag({}, Rp), {}, {
                dataStartIndex: zp,
                dataEndIndex: Op,
                updateId: Dp,
                graphicalItems: Vp,
                stackGroups: Sp,
                offset: Ap
              }));
            return Ag(Ag({
              formattedGraphicalItems: kp,
              graphicalItems: Vp,
              offset: Ap,
              stackGroups: Sp
            }, Lp), Rp)
          },
          kp = function(pp) {
            function gp(pp) {
              var Tp, Op, ap;
              return function(pp, op) {
                if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
              }(this, gp), yg(ap = Ug(this, gp, [pp]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), yg(ap, "accessibilityManager", new Yo), yg(ap, "handleLegendBBoxUpdate", (function(pp) {
                if (pp) {
                  var op = ap.state,
                    gp = op.dataStartIndex,
                    Zp = op.dataEndIndex,
                    Tp = op.updateId;
                  ap.setState(Ag({
                    legendBBox: pp
                  }, Lp({
                    props: ap.props,
                    dataStartIndex: gp,
                    dataEndIndex: Zp,
                    updateId: Tp
                  }, Ag(Ag({}, ap.state), {}, {
                    legendBBox: pp
                  }))))
                }
              })), yg(ap, "handleReceiveSyncEvent", (function(pp, op, gp) {
                if (ap.props.syncId === pp) {
                  if (gp === ap.eventEmitterSymbol && "function" !== typeof ap.props.syncMethod) return;
                  ap.applySyncEvent(op)
                }
              })), yg(ap, "handleBrushChange", (function(pp) {
                var op = pp.startIndex,
                  gp = pp.endIndex;
                if (op !== ap.state.dataStartIndex || gp !== ap.state.dataEndIndex) {
                  var Zp = ap.state.updateId;
                  ap.setState((function() {
                    return Ag({
                      dataStartIndex: op,
                      dataEndIndex: gp
                    }, Lp({
                      props: ap.props,
                      dataStartIndex: op,
                      dataEndIndex: gp,
                      updateId: Zp
                    }, ap.state))
                  })), ap.triggerSyncEvent({
                    dataStartIndex: op,
                    dataEndIndex: gp
                  })
                }
              })), yg(ap, "handleMouseEnter", (function(pp) {
                var op = ap.getMouseInfo(pp);
                if (op) {
                  var gp = Ag(Ag({}, op), {}, {
                    isTooltipActive: !0
                  });
                  ap.setState(gp), ap.triggerSyncEvent(gp);
                  var Zp = ap.props.onMouseEnter;
                  Dp()(Zp) && Zp(gp, pp)
                }
              })), yg(ap, "triggeredAfterMouseMove", (function(pp) {
                var op = ap.getMouseInfo(pp),
                  gp = op ? Ag(Ag({}, op), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                ap.setState(gp), ap.triggerSyncEvent(gp);
                var Zp = ap.props.onMouseMove;
                Dp()(Zp) && Zp(gp, pp)
              })), yg(ap, "handleItemMouseEnter", (function(pp) {
                ap.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: pp,
                    activePayload: pp.tooltipPayload,
                    activeCoordinate: pp.tooltipPosition || {
                      x: pp.cx,
                      y: pp.cy
                    }
                  }
                }))
              })), yg(ap, "handleItemMouseLeave", (function() {
                ap.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), yg(ap, "handleMouseMove", (function(pp) {
                pp.persist(), ap.throttleTriggeredAfterMouseMove(pp)
              })), yg(ap, "handleMouseLeave", (function(pp) {
                ap.throttleTriggeredAfterMouseMove.cancel();
                var op = {
                  isTooltipActive: !1
                };
                ap.setState(op), ap.triggerSyncEvent(op);
                var gp = ap.props.onMouseLeave;
                Dp()(gp) && gp(op, pp)
              })), yg(ap, "handleOuterEvent", (function(pp) {
                var op, gp = (0, Fp.q)(pp),
                  Zp = lp()(ap.props, "".concat(gp));
                gp && Dp()(Zp) && Zp(null !== (op = /.*touch.*/i.test(gp) ? ap.getMouseInfo(pp.changedTouches[0]) : ap.getMouseInfo(pp)) && void 0 !== op ? op : {}, pp)
              })), yg(ap, "handleClick", (function(pp) {
                var op = ap.getMouseInfo(pp);
                if (op) {
                  var gp = Ag(Ag({}, op), {}, {
                    isTooltipActive: !0
                  });
                  ap.setState(gp), ap.triggerSyncEvent(gp);
                  var Zp = ap.props.onClick;
                  Dp()(Zp) && Zp(gp, pp)
                }
              })), yg(ap, "handleMouseDown", (function(pp) {
                var op = ap.props.onMouseDown;
                Dp()(op) && op(ap.getMouseInfo(pp), pp)
              })), yg(ap, "handleMouseUp", (function(pp) {
                var op = ap.props.onMouseUp;
                Dp()(op) && op(ap.getMouseInfo(pp), pp)
              })), yg(ap, "handleTouchMove", (function(pp) {
                null != pp.changedTouches && pp.changedTouches.length > 0 && ap.throttleTriggeredAfterMouseMove(pp.changedTouches[0])
              })), yg(ap, "handleTouchStart", (function(pp) {
                null != pp.changedTouches && pp.changedTouches.length > 0 && ap.handleMouseDown(pp.changedTouches[0])
              })), yg(ap, "handleTouchEnd", (function(pp) {
                null != pp.changedTouches && pp.changedTouches.length > 0 && ap.handleMouseUp(pp.changedTouches[0])
              })), yg(ap, "handleDoubleClick", (function(pp) {
                var op = ap.props.onDoubleClick;
                Dp()(op) && op(ap.getMouseInfo(pp), pp)
              })), yg(ap, "handleContextMenu", (function(pp) {
                var op = ap.props.onContextMenu;
                Dp()(op) && op(ap.getMouseInfo(pp), pp)
              })), yg(ap, "triggerSyncEvent", (function(pp) {
                void 0 !== ap.props.syncId && Wo.emit(co, ap.props.syncId, pp, ap.eventEmitterSymbol)
              })), yg(ap, "applySyncEvent", (function(pp) {
                var op = ap.props,
                  gp = op.layout,
                  Zp = op.syncMethod,
                  Tp = ap.state.updateId,
                  zp = pp.dataStartIndex,
                  Op = pp.dataEndIndex;
                if (void 0 !== pp.dataStartIndex || void 0 !== pp.dataEndIndex) ap.setState(Ag({
                  dataStartIndex: zp,
                  dataEndIndex: Op
                }, Lp({
                  props: ap.props,
                  dataStartIndex: zp,
                  dataEndIndex: Op,
                  updateId: Tp
                }, ap.state)));
                else if (void 0 !== pp.activeTooltipIndex) {
                  var Dp = pp.chartX,
                    Bp = pp.chartY,
                    Ip = pp.activeTooltipIndex,
                    lp = ap.state,
                    bp = lp.offset,
                    jp = lp.tooltipTicks;
                  if (!bp) return;
                  if ("function" === typeof Zp) Ip = Zp(jp, pp);
                  else if ("value" === Zp) {
                    Ip = -1;
                    for (var qp = 0; qp < jp.length; qp++)
                      if (jp[qp].value === pp.activeLabel) {
                        Ip = qp;
                        break
                      }
                  }
                  var Cp = Ag(Ag({}, bp), {}, {
                      x: bp.left,
                      y: bp.top
                    }),
                    ip = Math.min(Dp, Cp.x + Cp.width),
                    Up = Math.min(Bp, Cp.y + Cp.height),
                    rp = jp[Ip] && jp[Ip].value,
                    dp = mg(ap.state, ap.props.data, Ip),
                    Vp = jp[Ip] ? {
                      x: "horizontal" === gp ? jp[Ip].coordinate : ip,
                      y: "horizontal" === gp ? Up : jp[Ip].coordinate
                    } : kg;
                  ap.setState(Ag(Ag({}, pp), {}, {
                    activeLabel: rp,
                    activeCoordinate: Vp,
                    activePayload: dp,
                    activeTooltipIndex: Ip
                  }))
                } else ap.setState(pp)
              })), yg(ap, "renderCursor", (function(pp) {
                var gp, Tp = ap.state,
                  zp = Tp.isTooltipActive,
                  Op = Tp.activeCoordinate,
                  Dp = Tp.activePayload,
                  Bp = Tp.offset,
                  Ip = Tp.activeTooltipIndex,
                  lp = Tp.tooltipAxisBandSize,
                  bp = ap.getTooltipEventType(),
                  jp = null !== (gp = pp.props.active) && void 0 !== gp ? gp : zp,
                  qp = ap.props.layout,
                  Cp = pp.key || "_recharts-cursor";
                return Zp.createElement(ag, {
                  key: Cp,
                  activeCoordinate: Op,
                  activePayload: Dp,
                  activeTooltipIndex: Ip,
                  chartName: op,
                  element: pp,
                  isActive: jp,
                  layout: qp,
                  offset: Bp,
                  tooltipAxisBandSize: lp,
                  tooltipEventType: bp
                })
              })), yg(ap, "renderPolarAxis", (function(pp, op, gp) {
                var Tp = lp()(pp, "type.axisType"),
                  zp = lp()(ap.state, "".concat(Tp, "Map")),
                  Op = pp.type.defaultProps,
                  Dp = void 0 !== Op ? Ag(Ag({}, Op), pp.props) : pp.props,
                  Bp = zp && zp[Dp["".concat(Tp, "Id")]];
                return (0, Zp.cloneElement)(pp, Ag(Ag({}, Bp), {}, {
                  className: (0, ip.e)(Tp, Bp.className),
                  key: pp.key || "".concat(op, "-").concat(gp),
                  ticks: (0, sp.T)(Bp, !0)
                }))
              })), yg(ap, "renderPolarGrid", (function(pp) {
                var op = pp.props,
                  gp = op.radialLines,
                  Tp = op.polarAngles,
                  zp = op.polarRadius,
                  Op = ap.state,
                  Dp = Op.radiusAxisMap,
                  Bp = Op.angleAxisMap,
                  Ip = (0, Jp.j)(Dp),
                  lp = (0, Jp.j)(Bp),
                  bp = lp.cx,
                  jp = lp.cy,
                  qp = lp.innerRadius,
                  Cp = lp.outerRadius;
                return (0, Zp.cloneElement)(pp, {
                  polarAngles: Array.isArray(Tp) ? Tp : (0, sp.T)(lp, !0).map((function(pp) {
                    return pp.coordinate
                  })),
                  polarRadius: Array.isArray(zp) ? zp : (0, sp.T)(Ip, !0).map((function(pp) {
                    return pp.coordinate
                  })),
                  cx: bp,
                  cy: jp,
                  innerRadius: qp,
                  outerRadius: Cp,
                  key: pp.key || "polar-grid",
                  radialLines: gp
                })
              })), yg(ap, "renderLegend", (function() {
                var pp = ap.state.formattedGraphicalItems,
                  op = ap.props,
                  gp = op.children,
                  Tp = op.width,
                  zp = op.height,
                  Op = ap.props.margin || {},
                  Dp = Tp - (Op.left || 0) - (Op.right || 0),
                  Bp = (0, fp.c)({
                    children: gp,
                    formattedGraphicalItems: pp,
                    legendWidth: Dp,
                    legendContent: bp
                  });
                if (!Bp) return null;
                var Ip = Bp.item,
                  lp = Cg(Bp, Ig);
                return (0, Zp.cloneElement)(Ip, Ag(Ag({}, lp), {}, {
                  chartWidth: Tp,
                  chartHeight: zp,
                  margin: Op,
                  onBBoxUpdate: ap.handleLegendBBoxUpdate
                }))
              })), yg(ap, "renderTooltip", (function() {
                var pp, op = ap.props,
                  gp = op.children,
                  Tp = op.accessibilityLayer,
                  zp = (0, Fp.k)(gp, Vp.e);
                if (!zp) return null;
                var Op = ap.state,
                  Dp = Op.isTooltipActive,
                  Bp = Op.activeCoordinate,
                  Ip = Op.activePayload,
                  lp = Op.activeLabel,
                  bp = Op.offset,
                  jp = null !== (pp = zp.props.active) && void 0 !== pp ? pp : Dp;
                return (0, Zp.cloneElement)(zp, {
                  viewBox: Ag(Ag({}, bp), {}, {
                    x: bp.left,
                    y: bp.top
                  }),
                  active: jp,
                  label: lp,
                  payload: jp ? Ip : [],
                  coordinate: Bp,
                  accessibilityLayer: Tp
                })
              })), yg(ap, "renderBrush", (function(pp) {
                var op = ap.props,
                  gp = op.margin,
                  Tp = op.data,
                  zp = ap.state,
                  Op = zp.offset,
                  Dp = zp.dataStartIndex,
                  Bp = zp.dataEndIndex,
                  Ip = zp.updateId;
                return (0, Zp.cloneElement)(pp, {
                  key: pp.key || "_recharts-brush",
                  onChange: (0, sp.m)(ap.handleBrushChange, pp.props.onChange),
                  data: Tp,
                  x: (0, Jp.u)(pp.props.x) ? pp.props.x : Op.left,
                  y: (0, Jp.u)(pp.props.y) ? pp.props.y : Op.top + Op.height + Op.brushBottom - (gp.bottom || 0),
                  width: (0, Jp.u)(pp.props.width) ? pp.props.width : Op.width,
                  startIndex: Dp,
                  endIndex: Bp,
                  updateId: "brush-".concat(Ip)
                })
              })), yg(ap, "renderReferenceElement", (function(pp, op, gp) {
                if (!pp) return null;
                var Tp = ap.clipPathId,
                  zp = ap.state,
                  Op = zp.xAxisMap,
                  Dp = zp.yAxisMap,
                  Bp = zp.offset,
                  Ip = pp.type.defaultProps || {},
                  lp = pp.props,
                  bp = lp.xAxisId,
                  jp = void 0 === bp ? Ip.xAxisId : bp,
                  qp = lp.yAxisId,
                  Cp = void 0 === qp ? Ip.yAxisId : qp;
                return (0, Zp.cloneElement)(pp, {
                  key: pp.key || "".concat(op, "-").concat(gp),
                  xAxis: Op[jp],
                  yAxis: Dp[Cp],
                  viewBox: {
                    x: Bp.left,
                    y: Bp.top,
                    width: Bp.width,
                    height: Bp.height
                  },
                  clipPathId: Tp
                })
              })), yg(ap, "renderActivePoints", (function(pp) {
                var op = pp.item,
                  Zp = pp.activePoint,
                  Tp = pp.basePoint,
                  zp = pp.childIndex,
                  Op = pp.isRange,
                  Dp = [],
                  ap = op.props.key,
                  Bp = void 0 !== op.item.type.defaultProps ? Ag(Ag({}, op.item.type.defaultProps), op.item.props) : op.item.props,
                  Ip = Bp.activeDot,
                  lp = Ag(Ag({
                    index: zp,
                    dataKey: Bp.dataKey,
                    cx: Zp.x,
                    cy: Zp.y,
                    r: 4,
                    fill: (0, sp.P)(op.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: Zp.payload,
                    value: Zp.value
                  }, (0, Fp.d)(Ip, !1)), (0, Go.n)(Ip));
                return Dp.push(gp.renderActiveDot(Ip, lp, "".concat(ap, "-activePoint-").concat(zp))), Tp ? Dp.push(gp.renderActiveDot(Ip, Ag(Ag({}, lp), {}, {
                  cx: Tp.x,
                  cy: Tp.y
                }), "".concat(ap, "-basePoint-").concat(zp))) : Op && Dp.push(null), Dp
              })), yg(ap, "renderGraphicChild", (function(pp, op, gp) {
                var Tp = ap.filterFormatItem(pp, op, gp);
                if (!Tp) return null;
                var Op = ap.getTooltipEventType(),
                  Dp = ap.state,
                  Bp = Dp.isTooltipActive,
                  Ip = Dp.tooltipAxis,
                  lp = Dp.activeTooltipIndex,
                  bp = Dp.activeLabel,
                  jp = ap.props.children,
                  qp = (0, Fp.k)(jp, Vp.e),
                  Cp = Tp.props,
                  ip = Cp.points,
                  Up = Cp.isRange,
                  rp = Cp.baseLine,
                  dp = void 0 !== Tp.item.type.defaultProps ? Ag(Ag({}, Tp.item.type.defaultProps), Tp.item.props) : Tp.item.props,
                  vp = dp.activeDot,
                  Sp = dp.hide,
                  Rp = dp.activeBar,
                  Ap = dp.activeShape,
                  yp = Boolean(!Sp && Bp && qp && (vp || Rp || Ap)),
                  Lp = {};
                "axis" !== Op && qp && "click" === qp.props.trigger ? Lp = {
                  onClick: (0, sp.m)(ap.handleItemMouseEnter, pp.props.onClick)
                } : "axis" !== Op && (Lp = {
                  onMouseLeave: (0, sp.m)(ap.handleItemMouseLeave, pp.props.onMouseLeave),
                  onMouseEnter: (0, sp.m)(ap.handleItemMouseEnter, pp.props.onMouseEnter)
                });
                var kp = (0, Zp.cloneElement)(pp, Ag(Ag({}, Tp.props), Lp));
                if (yp) {
                  if (!(lp >= 0)) {
                    var Mp, np = (null !== (Mp = ap.getItemByXY(ap.state.activeCoordinate)) && void 0 !== Mp ? Mp : {
                        graphicalItem: kp
                      }).graphicalItem,
                      Xp = np.item,
                      mp = void 0 === Xp ? pp : Xp,
                      Wp = np.childIndex,
                      cp = Ag(Ag(Ag({}, Tp.props), Lp), {}, {
                        activeIndex: Wp
                      });
                    return [(0, Zp.cloneElement)(mp, cp), null, null]
                  }
                  var Gp, wp;
                  if (Ip.dataKey && !Ip.allowDuplicatedCategory) {
                    var Pp = "function" === typeof Ip.dataKey ? function(pp) {
                      return "function" === typeof Ip.dataKey ? Ip.dataKey(pp.payload) : null
                    } : "payload.".concat(Ip.dataKey.toString());
                    Gp = (0, Jp.f)(ip, Pp, bp), wp = Up && rp && (0, Jp.f)(rp, Pp, bp)
                  } else Gp = null === ip || void 0 === ip ? void 0 : ip[lp], wp = Up && rp && rp[lp];
                  if (Ap || Rp) {
                    var Hp = void 0 !== pp.props.activeIndex ? pp.props.activeIndex : lp;
                    return [(0, Zp.cloneElement)(pp, Ag(Ag(Ag({}, Tp.props), Lp), {}, {
                      activeIndex: Hp
                    })), null, null]
                  }
                  if (!zp()(Gp)) return [kp].concat(vg(ap.renderActivePoints({
                    item: Tp,
                    activePoint: Gp,
                    basePoint: wp,
                    childIndex: lp,
                    isRange: Up
                  })))
                }
                return Up ? [kp, null, null] : [kp, null]
              })), yg(ap, "renderCustomized", (function(pp, op, gp) {
                return (0, Zp.cloneElement)(pp, Ag(Ag({
                  key: "recharts-customized-".concat(gp)
                }, ap.props), ap.state))
              })), yg(ap, "renderMap", {
                CartesianGrid: {
                  handler: Mg,
                  once: !0
                },
                ReferenceArea: {
                  handler: ap.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Mg
                },
                ReferenceDot: {
                  handler: ap.renderReferenceElement
                },
                XAxis: {
                  handler: Mg
                },
                YAxis: {
                  handler: Mg
                },
                Brush: {
                  handler: ap.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: ap.renderGraphicChild
                },
                Line: {
                  handler: ap.renderGraphicChild
                },
                Area: {
                  handler: ap.renderGraphicChild
                },
                Radar: {
                  handler: ap.renderGraphicChild
                },
                RadialBar: {
                  handler: ap.renderGraphicChild
                },
                Scatter: {
                  handler: ap.renderGraphicChild
                },
                Pie: {
                  handler: ap.renderGraphicChild
                },
                Funnel: {
                  handler: ap.renderGraphicChild
                },
                Tooltip: {
                  handler: ap.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: ap.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: ap.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: ap.renderPolarAxis
                },
                Customized: {
                  handler: ap.renderCustomized
                }
              }), ap.clipPathId = "".concat(null !== (Tp = pp.id) && void 0 !== Tp ? Tp : (0, Jp.A)("recharts"), "-clip"), ap.throttleTriggeredAfterMouseMove = Cp()(ap.triggeredAfterMouseMove, null !== (Op = pp.throttleDelay) && void 0 !== Op ? Op : 1e3 / 60), ap.state = {}, ap
            }
            return function(pp, op) {
              if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
              pp.prototype = Object.create(op && op.prototype, {
                constructor: {
                  value: pp,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(pp, "prototype", {
                writable: !1
              }), op && Vg(pp, op)
            }(gp, pp), Tp = gp, ap = [{
              key: "componentDidMount",
              value: function() {
                var pp, op;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (pp = this.props.margin.left) && void 0 !== pp ? pp : 0,
                    top: null !== (op = this.props.margin.top) && void 0 !== op ? op : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var pp = this.props,
                  op = pp.children,
                  gp = pp.data,
                  Zp = pp.height,
                  Tp = pp.layout,
                  zp = (0, Fp.k)(op, Vp.e);
                if (zp) {
                  var Op = zp.props.defaultIndex;
                  if (!("number" !== typeof Op || Op < 0 || Op > this.state.tooltipTicks.length - 1)) {
                    var Dp = this.state.tooltipTicks[Op] && this.state.tooltipTicks[Op].value,
                      ap = mg(this.state, gp, Op, Dp),
                      Bp = this.state.tooltipTicks[Op].coordinate,
                      Ip = (this.state.offset.top + Zp) / 2,
                      lp = "horizontal" === Tp ? {
                        x: Bp,
                        y: Ip
                      } : {
                        y: Bp,
                        x: Ip
                      },
                      bp = this.state.formattedGraphicalItems.find((function(pp) {
                        return "Scatter" === pp.item.type.name
                      }));
                    bp && (lp = Ag(Ag({}, lp), bp.props.points[Op].tooltipPosition), ap = bp.props.points[Op].tooltipPayload);
                    var jp = {
                      activeTooltipIndex: Op,
                      isTooltipActive: !0,
                      activeLabel: Dp,
                      activePayload: ap,
                      activeCoordinate: lp
                    };
                    this.setState(jp), this.renderCursor(zp), this.accessibilityManager.setIndex(Op)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(pp, op) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== op.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== pp.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== pp.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (gp = this.props.margin.left) && void 0 !== gp ? gp : 0,
                    top: null !== (Zp = this.props.margin.top) && void 0 !== Zp ? Zp : 0
                  }
                }), null) : null;
                var gp, Zp
              }
            }, {
              key: "componentDidUpdate",
              value: function(pp) {
                (0, Fp.v)([(0, Fp.k)(pp.children, Vp.e)], [(0, Fp.k)(this.props.children, Vp.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var pp = (0, Fp.k)(this.props.children, Vp.e);
                if (pp && "boolean" === typeof pp.props.shared) {
                  var op = pp.props.shared ? "axis" : "item";
                  return Bp.indexOf(op) >= 0 ? op : Op
                }
                return Op
              }
            }, {
              key: "getMouseInfo",
              value: function(pp) {
                if (!this.container) return null;
                var op = this.container,
                  gp = op.getBoundingClientRect(),
                  Zp = (0, ep.e)(gp),
                  Tp = {
                    chartX: Math.round(pp.pageX - Zp.left),
                    chartY: Math.round(pp.pageY - Zp.top)
                  },
                  zp = gp.width / op.offsetWidth || 1,
                  Op = this.inRange(Tp.chartX, Tp.chartY, zp);
                if (!Op) return null;
                var Dp = this.state,
                  ap = Dp.xAxisMap,
                  Bp = Dp.yAxisMap,
                  Ip = this.getTooltipEventType(),
                  lp = Wg(this.state, this.props.data, this.props.layout, Op);
                if ("axis" !== Ip && ap && Bp) {
                  var bp = (0, Jp.j)(ap).scale,
                    jp = (0, Jp.j)(Bp).scale,
                    qp = bp && bp.invert ? bp.invert(Tp.chartX) : null,
                    Cp = jp && jp.invert ? jp.invert(Tp.chartY) : null;
                  return Ag(Ag({}, Tp), {}, {
                    xValue: qp,
                    yValue: Cp
                  }, lp)
                }
                return lp ? Ag(Ag({}, Tp), lp) : null
              }
            }, {
              key: "inRange",
              value: function(pp, op) {
                var gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  Zp = this.props.layout,
                  Tp = pp / gp,
                  zp = op / gp;
                if ("horizontal" === Zp || "vertical" === Zp) {
                  var Op = this.state.offset;
                  return Tp >= Op.left && Tp <= Op.left + Op.width && zp >= Op.top && zp <= Op.top + Op.height ? {
                    x: Tp,
                    y: zp
                  } : null
                }
                var Dp = this.state,
                  ap = Dp.angleAxisMap,
                  Bp = Dp.radiusAxisMap;
                if (ap && Bp) {
                  var Ip = (0, Jp.j)(ap);
                  return (0, no.g)({
                    x: Tp,
                    y: zp
                  }, Ip)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var pp = this.props.children,
                  op = this.getTooltipEventType(),
                  gp = (0, Fp.k)(pp, Vp.e),
                  Zp = {};
                return gp && "axis" === op && (Zp = "click" === gp.props.trigger ? {
                  onClick: this.handleClick
                } : {
                  onMouseEnter: this.handleMouseEnter,
                  onDoubleClick: this.handleDoubleClick,
                  onMouseMove: this.handleMouseMove,
                  onMouseLeave: this.handleMouseLeave,
                  onTouchMove: this.handleTouchMove,
                  onTouchStart: this.handleTouchStart,
                  onTouchEnd: this.handleTouchEnd,
                  onContextMenu: this.handleContextMenu
                }), Ag(Ag({}, (0, Go.n)(this.props, this.handleOuterEvent)), Zp)
              }
            }, {
              key: "addListener",
              value: function() {
                Wo.on(co, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Wo.removeListener(co, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(pp, op, gp) {
                for (var Zp = this.state.formattedGraphicalItems, Tp = 0, zp = Zp.length; Tp < zp; Tp++) {
                  var Op = Zp[Tp];
                  if (Op.item === pp || Op.props.key === pp.key || op === (0, Fp.n)(Op.item.type) && gp === Op.childIndex) return Op
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var pp = this.clipPathId,
                  op = this.state.offset,
                  gp = op.left,
                  Tp = op.top,
                  zp = op.height,
                  Op = op.width;
                return Zp.createElement("defs", null, Zp.createElement("clipPath", {
                  id: pp
                }, Zp.createElement("rect", {
                  x: gp,
                  y: Tp,
                  height: zp,
                  width: Op
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var pp = this.state.xAxisMap;
                return pp ? Object.entries(pp).reduce((function(pp, op) {
                  var gp = qg(op, 2),
                    Zp = gp[0],
                    Tp = gp[1];
                  return Ag(Ag({}, pp), {}, yg({}, Zp, Tp.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var pp = this.state.yAxisMap;
                return pp ? Object.entries(pp).reduce((function(pp, op) {
                  var gp = qg(op, 2),
                    Zp = gp[0],
                    Tp = gp[1];
                  return Ag(Ag({}, pp), {}, yg({}, Zp, Tp.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(pp) {
                var op;
                return null === (op = this.state.xAxisMap) || void 0 === op || null === (op = op[pp]) || void 0 === op ? void 0 : op.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(pp) {
                var op;
                return null === (op = this.state.yAxisMap) || void 0 === op || null === (op = op[pp]) || void 0 === op ? void 0 : op.scale
              }
            }, {
              key: "getItemByXY",
              value: function(pp) {
                var op = this.state,
                  gp = op.formattedGraphicalItems,
                  Zp = op.activeItem;
                if (gp && gp.length)
                  for (var Tp = 0, zp = gp.length; Tp < zp; Tp++) {
                    var Op = gp[Tp],
                      Dp = Op.props,
                      ap = Op.item,
                      Bp = void 0 !== ap.type.defaultProps ? Ag(Ag({}, ap.type.defaultProps), ap.props) : ap.props,
                      Ip = (0, Fp.n)(ap.type);
                    if ("Bar" === Ip) {
                      var lp = (Dp.data || []).find((function(op) {
                        return (0, Rp.e)(pp, op)
                      }));
                      if (lp) return {
                        graphicalItem: Op,
                        payload: lp
                      }
                    } else if ("RadialBar" === Ip) {
                      var bp = (Dp.data || []).find((function(op) {
                        return (0, no.g)(pp, op)
                      }));
                      if (bp) return {
                        graphicalItem: Op,
                        payload: bp
                      }
                    } else if ((0, xo.i)(Op, Zp) || (0, xo.l)(Op, Zp) || (0, xo.n)(Op, Zp)) {
                      var jp = (0, xo.f)({
                          graphicalItem: Op,
                          activeTooltipItem: Zp,
                          itemData: Bp.data
                        }),
                        qp = void 0 === Bp.activeIndex ? jp : Bp.activeIndex;
                      return {
                        graphicalItem: Ag(Ag({}, Op), {}, {
                          childIndex: qp
                        }),
                        payload: (0, xo.n)(Op, Zp) ? Bp.data[jp] : Op.props.data[jp]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var pp = this;
                if (!(0, Fp.C)(this)) return null;
                var op, gp, Tp = this.props,
                  zp = Tp.children,
                  Op = Tp.className,
                  Dp = Tp.width,
                  ap = Tp.height,
                  Bp = Tp.style,
                  Ip = Tp.compact,
                  lp = Tp.title,
                  bp = Tp.desc,
                  jp = Cg(Tp, lg),
                  qp = (0, Fp.d)(jp, !1);
                if (Ip) return Zp.createElement(Bg.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Zp.createElement(rp.d, jg({}, qp, {
                  width: Dp,
                  height: ap,
                  title: lp,
                  desc: bp
                }), this.renderClipPath(), (0, Fp.B)(zp, this.renderMap)));
                this.props.accessibilityLayer && (qp.tabIndex = null !== (op = this.props.tabIndex) && void 0 !== op ? op : 0, qp.role = null !== (gp = this.props.role) && void 0 !== gp ? gp : "application", qp.onKeyDown = function(op) {
                  pp.accessibilityManager.keyboardEvent(op)
                }, qp.onFocus = function() {
                  pp.accessibilityManager.focus()
                });
                var Cp = this.parseEventsOfWrapper();
                return Zp.createElement(Bg.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Zp.createElement("div", jg({
                  className: (0, ip.e)("recharts-wrapper", Op),
                  style: Ag({
                    position: "relative",
                    cursor: "default",
                    width: Dp,
                    height: ap
                  }, Bp)
                }, Cp, {
                  ref: function(op) {
                    pp.container = op
                  }
                }), Zp.createElement(rp.d, jg({}, qp, {
                  width: Dp,
                  height: ap,
                  title: lp,
                  desc: bp,
                  style: Lg
                }), this.renderClipPath(), (0, Fp.B)(zp, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], ap && ig(Tp.prototype, ap), Ip && ig(Tp, Ip), Object.defineProperty(Tp, "prototype", {
              writable: !1
            }), Tp;
            var Tp, ap, Ip
          }(Zp.Component);
        yg(kp, "displayName", op), yg(kp, "defaultProps", Ag({
          layout: "horizontal",
          stackOffset: "none",
          barCategoryGap: "10%",
          barGap: 4,
          margin: {
            top: 5,
            right: 5,
            bottom: 5,
            left: 5
          },
          reverseStackOrder: !1,
          syncMethod: "index"
        }, Ap)), yg(kp, "getDerivedStateFromProps", (function(pp, op) {
          var gp = pp.dataKey,
            Zp = pp.data,
            Tp = pp.children,
            Op = pp.width,
            Dp = pp.height,
            ap = pp.layout,
            Bp = pp.stackOffset,
            Ip = pp.margin,
            lp = op.dataStartIndex,
            bp = op.dataEndIndex;
          if (void 0 === op.updateId) {
            var jp = wg(pp);
            return Ag(Ag(Ag({}, jp), {}, {
              updateId: 0
            }, Lp(Ag(Ag({
              props: pp
            }, jp), {}, {
              updateId: 0
            }), op)), {}, {
              prevDataKey: gp,
              prevData: Zp,
              prevWidth: Op,
              prevHeight: Dp,
              prevLayout: ap,
              prevStackOffset: Bp,
              prevMargin: Ip,
              prevChildren: Tp
            })
          }
          if (gp !== op.prevDataKey || Zp !== op.prevData || Op !== op.prevWidth || Dp !== op.prevHeight || ap !== op.prevLayout || Bp !== op.prevStackOffset || !(0, Xo.d)(Ip, op.prevMargin)) {
            var qp = wg(pp),
              Cp = {
                chartX: op.chartX,
                chartY: op.chartY,
                isTooltipActive: op.isTooltipActive
              },
              ip = Ag(Ag({}, Wg(op, Zp, ap)), {}, {
                updateId: op.updateId + 1
              }),
              Up = Ag(Ag(Ag({}, qp), Cp), ip);
            return Ag(Ag(Ag({}, Up), Lp(Ag({
              props: pp
            }, Up), op)), {}, {
              prevDataKey: gp,
              prevData: Zp,
              prevWidth: Op,
              prevHeight: Dp,
              prevLayout: ap,
              prevStackOffset: Bp,
              prevMargin: Ip,
              prevChildren: Tp
            })
          }
          if (!(0, Fp.v)(Tp, op.prevChildren)) {
            var rp, dp, Vp, vp, Sp = (0, Fp.k)(Tp, tp),
              Rp = Sp && null !== (rp = null === (dp = Sp.props) || void 0 === dp ? void 0 : dp.startIndex) && void 0 !== rp ? rp : lp,
              Ap = Sp && null !== (Vp = null === (vp = Sp.props) || void 0 === vp ? void 0 : vp.endIndex) && void 0 !== Vp ? Vp : bp,
              yp = Rp !== lp || Ap !== bp,
              sp = !zp()(Zp) && !yp ? op.updateId : op.updateId + 1;
            return Ag(Ag({
              updateId: sp
            }, Lp(Ag(Ag({
              props: pp
            }, op), {}, {
              updateId: sp,
              dataStartIndex: Rp,
              dataEndIndex: Ap
            }), op)), {}, {
              prevChildren: Tp,
              dataStartIndex: Rp,
              dataEndIndex: Ap
            })
          }
          return null
        })), yg(kp, "renderActiveDot", (function(pp, op, gp) {
          var Tp;
          return Tp = (0, Zp.isValidElement)(pp) ? (0, Zp.cloneElement)(pp, op) : Dp()(pp) ? pp(op) : Zp.createElement(Sp.b, op), Zp.createElement(dp.b, {
            className: "recharts-active-dot",
            key: gp
          }, Tp)
        }));
        var Mp = (0, Zp.forwardRef)((function(pp, op) {
          return Zp.createElement(kp, jg({}, pp, {
            ref: op
          }))
        }));
        return Mp.displayName = kp.displayName, Mp
      }
  },
  8890: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    var Zp = function(pp) {
      return null
    };
    Zp.displayName = "Cell"
  },
  8830: (pp, op, gp) => {
    gp.d(op, {
      e: () => Lp
    });
    var Zp = gp(64),
      Tp = gp(8038),
      zp = gp.n(Tp),
      Op = gp(7889),
      Dp = gp.n(Op),
      ap = gp(7701),
      Bp = gp.n(ap),
      Ip = gp(7691),
      lp = gp(8747),
      bp = gp(8053),
      jp = gp(7775),
      qp = gp(8833);

    function Cp(pp) {
      return Cp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Cp(pp)
    }
    var ip = ["offset"];

    function Up(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return rp(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return rp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return rp(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function dp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Vp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function vp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Vp(Object(gp), !0).forEach((function(op) {
          Sp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Vp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Sp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Cp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Cp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Cp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Rp() {
      return Rp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Rp.apply(this, arguments)
    }
    var Fp = function(pp) {
        var op = pp.value,
          gp = pp.formatter,
          Zp = zp()(pp.children) ? op : pp.children;
        return Dp()(gp) ? gp(Zp) : Zp
      },
      Ap = function(pp, op, gp) {
        var Tp, Op, Dp = pp.position,
          ap = pp.viewBox,
          Bp = pp.offset,
          lp = pp.className,
          bp = ap,
          Cp = bp.cx,
          ip = bp.cy,
          Up = bp.innerRadius,
          rp = bp.outerRadius,
          dp = bp.startAngle,
          Vp = bp.endAngle,
          vp = bp.clockWise,
          Sp = (Up + rp) / 2,
          Fp = function(pp, op) {
            return (0, jp.y)(op - pp) * Math.min(Math.abs(op - pp), 360)
          }(dp, Vp),
          Ap = Fp >= 0 ? 1 : -1;
        "insideStart" === Dp ? (Tp = dp + Ap * Bp, Op = vp) : "insideEnd" === Dp ? (Tp = Vp - Ap * Bp, Op = !vp) : "end" === Dp && (Tp = Vp + Ap * Bp, Op = vp), Op = Fp <= 0 ? Op : !Op;
        var yp = (0, qp.j)(Cp, ip, Sp, Tp),
          sp = (0, qp.j)(Cp, ip, Sp, Tp + 359 * (Op ? 1 : -1)),
          Jp = "M".concat(yp.x, ",").concat(yp.y, "\n    A").concat(Sp, ",").concat(Sp, ",0,1,").concat(Op ? 0 : 1, ",\n    ").concat(sp.x, ",").concat(sp.y),
          Lp = zp()(pp.id) ? (0, jp.A)("recharts-radial-line-") : pp.id;
        return Zp.createElement("text", Rp({}, gp, {
          dominantBaseline: "central",
          className: (0, Ip.e)("recharts-radial-bar-label", lp)
        }), Zp.createElement("defs", null, Zp.createElement("path", {
          id: Lp,
          d: Jp
        })), Zp.createElement("textPath", {
          xlinkHref: "#".concat(Lp)
        }, op))
      },
      yp = function(pp) {
        var op = pp.viewBox,
          gp = pp.offset,
          Zp = pp.position,
          Tp = op,
          zp = Tp.cx,
          Op = Tp.cy,
          Dp = Tp.innerRadius,
          ap = Tp.outerRadius,
          Bp = (Tp.startAngle + Tp.endAngle) / 2;
        if ("outside" === Zp) {
          var Ip = (0, qp.j)(zp, Op, ap + gp, Bp),
            lp = Ip.x;
          return {
            x: lp,
            y: Ip.y,
            textAnchor: lp >= zp ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === Zp) return {
          x: zp,
          y: Op,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === Zp) return {
          x: zp,
          y: Op,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === Zp) return {
          x: zp,
          y: Op,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var bp = (Dp + ap) / 2,
          jp = (0, qp.j)(zp, Op, bp, Bp);
        return {
          x: jp.x,
          y: jp.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      sp = function(pp) {
        var op = pp.viewBox,
          gp = pp.parentViewBox,
          Zp = pp.offset,
          Tp = pp.position,
          zp = op,
          Op = zp.x,
          Dp = zp.y,
          ap = zp.width,
          Ip = zp.height,
          lp = Ip >= 0 ? 1 : -1,
          bp = lp * Zp,
          qp = lp > 0 ? "end" : "start",
          Cp = lp > 0 ? "start" : "end",
          ip = ap >= 0 ? 1 : -1,
          Up = ip * Zp,
          rp = ip > 0 ? "end" : "start",
          dp = ip > 0 ? "start" : "end";
        if ("top" === Tp) return vp(vp({}, {
          x: Op + ap / 2,
          y: Dp - lp * Zp,
          textAnchor: "middle",
          verticalAnchor: qp
        }), gp ? {
          height: Math.max(Dp - gp.y, 0),
          width: ap
        } : {});
        if ("bottom" === Tp) return vp(vp({}, {
          x: Op + ap / 2,
          y: Dp + Ip + bp,
          textAnchor: "middle",
          verticalAnchor: Cp
        }), gp ? {
          height: Math.max(gp.y + gp.height - (Dp + Ip), 0),
          width: ap
        } : {});
        if ("left" === Tp) {
          var Vp = {
            x: Op - Up,
            y: Dp + Ip / 2,
            textAnchor: rp,
            verticalAnchor: "middle"
          };
          return vp(vp({}, Vp), gp ? {
            width: Math.max(Vp.x - gp.x, 0),
            height: Ip
          } : {})
        }
        if ("right" === Tp) {
          var Sp = {
            x: Op + ap + Up,
            y: Dp + Ip / 2,
            textAnchor: dp,
            verticalAnchor: "middle"
          };
          return vp(vp({}, Sp), gp ? {
            width: Math.max(gp.x + gp.width - Sp.x, 0),
            height: Ip
          } : {})
        }
        var Rp = gp ? {
          width: ap,
          height: Ip
        } : {};
        return "insideLeft" === Tp ? vp({
          x: Op + Up,
          y: Dp + Ip / 2,
          textAnchor: dp,
          verticalAnchor: "middle"
        }, Rp) : "insideRight" === Tp ? vp({
          x: Op + ap - Up,
          y: Dp + Ip / 2,
          textAnchor: rp,
          verticalAnchor: "middle"
        }, Rp) : "insideTop" === Tp ? vp({
          x: Op + ap / 2,
          y: Dp + bp,
          textAnchor: "middle",
          verticalAnchor: Cp
        }, Rp) : "insideBottom" === Tp ? vp({
          x: Op + ap / 2,
          y: Dp + Ip - bp,
          textAnchor: "middle",
          verticalAnchor: qp
        }, Rp) : "insideTopLeft" === Tp ? vp({
          x: Op + Up,
          y: Dp + bp,
          textAnchor: dp,
          verticalAnchor: Cp
        }, Rp) : "insideTopRight" === Tp ? vp({
          x: Op + ap - Up,
          y: Dp + bp,
          textAnchor: rp,
          verticalAnchor: Cp
        }, Rp) : "insideBottomLeft" === Tp ? vp({
          x: Op + Up,
          y: Dp + Ip - bp,
          textAnchor: dp,
          verticalAnchor: qp
        }, Rp) : "insideBottomRight" === Tp ? vp({
          x: Op + ap - Up,
          y: Dp + Ip - bp,
          textAnchor: rp,
          verticalAnchor: qp
        }, Rp) : Bp()(Tp) && ((0, jp.u)(Tp.x) || (0, jp.x)(Tp.x)) && ((0, jp.u)(Tp.y) || (0, jp.x)(Tp.y)) ? vp({
          x: Op + (0, jp.o)(Tp.x, ap),
          y: Dp + (0, jp.o)(Tp.y, Ip),
          textAnchor: "end",
          verticalAnchor: "end"
        }, Rp) : vp({
          x: Op + ap / 2,
          y: Dp + Ip / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, Rp)
      },
      Jp = function(pp) {
        return "cx" in pp && (0, jp.u)(pp.cx)
      };

    function Lp(pp) {
      var op, gp = pp.offset,
        Tp = vp({
          offset: void 0 === gp ? 5 : gp
        }, dp(pp, ip)),
        Op = Tp.viewBox,
        ap = Tp.position,
        Bp = Tp.value,
        jp = Tp.children,
        qp = Tp.content,
        Cp = Tp.className,
        Up = void 0 === Cp ? "" : Cp,
        rp = Tp.textBreakAll;
      if (!Op || zp()(Bp) && zp()(jp) && !(0, Zp.isValidElement)(qp) && !Dp()(qp)) return null;
      if ((0, Zp.isValidElement)(qp)) return (0, Zp.cloneElement)(qp, Tp);
      if (Dp()(qp)) {
        if (op = (0, Zp.createElement)(qp, Tp), (0, Zp.isValidElement)(op)) return op
      } else op = Fp(Tp);
      var Vp = Jp(Op),
        Sp = (0, bp.d)(Tp, !0);
      if (Vp && ("insideStart" === ap || "insideEnd" === ap || "end" === ap)) return Ap(Tp, op, Sp);
      var Lp = Vp ? yp(Tp) : sp(Tp);
      return Zp.createElement(lp.d, Rp({
        className: (0, Ip.e)("recharts-label", Up)
      }, Sp, Lp, {
        breakAll: rp
      }), op)
    }
    Lp.displayName = "Label";
    var kp = function(pp) {
      var op = pp.cx,
        gp = pp.cy,
        Zp = pp.angle,
        Tp = pp.startAngle,
        zp = pp.endAngle,
        Op = pp.r,
        Dp = pp.radius,
        ap = pp.innerRadius,
        Bp = pp.outerRadius,
        Ip = pp.x,
        lp = pp.y,
        bp = pp.top,
        qp = pp.left,
        Cp = pp.width,
        ip = pp.height,
        Up = pp.clockWise,
        rp = pp.labelViewBox;
      if (rp) return rp;
      if ((0, jp.u)(Cp) && (0, jp.u)(ip)) {
        if ((0, jp.u)(Ip) && (0, jp.u)(lp)) return {
          x: Ip,
          y: lp,
          width: Cp,
          height: ip
        };
        if ((0, jp.u)(bp) && (0, jp.u)(qp)) return {
          x: bp,
          y: qp,
          width: Cp,
          height: ip
        }
      }
      return (0, jp.u)(Ip) && (0, jp.u)(lp) ? {
        x: Ip,
        y: lp,
        width: 0,
        height: 0
      } : (0, jp.u)(op) && (0, jp.u)(gp) ? {
        cx: op,
        cy: gp,
        startAngle: Tp || Zp || 0,
        endAngle: zp || Zp || 0,
        innerRadius: ap || 0,
        outerRadius: Bp || Dp || Op || 0,
        clockWise: Up
      } : pp.viewBox ? pp.viewBox : {}
    };
    Lp.parseViewBox = kp, Lp.renderCallByParent = function(pp, op) {
      var gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!pp || !pp.children && gp && !pp.label) return null;
      var Tp = pp.children,
        zp = kp(pp),
        Op = (0, bp.h)(Tp, Lp).map((function(pp, gp) {
          return (0, Zp.cloneElement)(pp, {
            viewBox: op || zp,
            key: "label-".concat(gp)
          })
        }));
      if (!gp) return Op;
      var ap = function(pp, op) {
        return pp ? !0 === pp ? Zp.createElement(Lp, {
          key: "label-implicit",
          viewBox: op
        }) : (0, jp.s)(pp) ? Zp.createElement(Lp, {
          key: "label-implicit",
          viewBox: op,
          value: pp
        }) : (0, Zp.isValidElement)(pp) ? pp.type === Lp ? (0, Zp.cloneElement)(pp, {
          key: "label-implicit",
          viewBox: op
        }) : Zp.createElement(Lp, {
          key: "label-implicit",
          content: pp,
          viewBox: op
        }) : Dp()(pp) ? Zp.createElement(Lp, {
          key: "label-implicit",
          content: pp,
          viewBox: op
        }) : Bp()(pp) ? Zp.createElement(Lp, Rp({
          viewBox: op
        }, pp, {
          key: "label-implicit"
        })) : null : null
      }(pp.label, op || zp);
      return [ap].concat(Up(Op))
    }
  },
  8895: (pp, op, gp) => {
    gp.d(op, {
      d: () => sp
    });
    var Zp = gp(64),
      Tp = gp(8038),
      zp = gp.n(Tp),
      Op = gp(7701),
      Dp = gp.n(Op),
      ap = gp(7889),
      Bp = gp.n(ap),
      Ip = gp(8899),
      lp = gp.n(Ip),
      bp = gp(8830),
      jp = gp(8584),
      qp = gp(8053),
      Cp = gp(8758);

    function ip(pp) {
      return ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ip(pp)
    }
    var Up = ["valueAccessor"],
      rp = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function dp(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Vp(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Vp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Vp(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function vp() {
      return vp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, vp.apply(this, arguments)
    }

    function Sp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Rp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Sp(Object(gp), !0).forEach((function(op) {
          Fp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Sp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Fp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != ip(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != ip(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == ip(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Ap(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var yp = function(pp) {
      return Array.isArray(pp.value) ? lp()(pp.value) : pp.value
    };

    function sp(pp) {
      var op = pp.valueAccessor,
        gp = void 0 === op ? yp : op,
        Tp = Ap(pp, Up),
        Op = Tp.data,
        Dp = Tp.dataKey,
        ap = Tp.clockWise,
        Bp = Tp.id,
        Ip = Tp.textBreakAll,
        lp = Ap(Tp, rp);
      return Op && Op.length ? Zp.createElement(jp.b, {
        className: "recharts-label-list"
      }, Op.map((function(pp, op) {
        var Tp = zp()(Dp) ? gp(pp, op) : (0, Cp._)(pp && pp.payload, Dp),
          Op = zp()(Bp) ? {} : {
            id: "".concat(Bp, "-").concat(op)
          };
        return Zp.createElement(bp.e, vp({}, (0, qp.d)(pp, !0), lp, Op, {
          parentViewBox: pp.parentViewBox,
          value: Tp,
          textBreakAll: Ip,
          viewBox: bp.e.parseViewBox(zp()(ap) ? pp : Rp(Rp({}, pp), {}, {
            clockWise: ap
          })),
          key: "label-".concat(op),
          index: op
        }))
      }))) : null
    }
    sp.displayName = "LabelList", sp.renderCallByParent = function(pp, op) {
      var gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!pp || !pp.children && gp && !pp.label) return null;
      var Tp = pp.children,
        zp = (0, qp.h)(Tp, sp).map((function(pp, gp) {
          return (0, Zp.cloneElement)(pp, {
            data: op,
            key: "labelList-".concat(gp)
          })
        }));
      return gp ? [function(pp, op) {
        return pp ? !0 === pp ? Zp.createElement(sp, {
          key: "labelList-implicit",
          data: op
        }) : Zp.isValidElement(pp) || Bp()(pp) ? Zp.createElement(sp, {
          key: "labelList-implicit",
          data: op,
          content: pp
        }) : Dp()(pp) ? Zp.createElement(sp, vp({
          data: op
        }, pp, {
          key: "labelList-implicit"
        })) : null : null
      }(pp.label, op)].concat(dp(zp)) : zp
    }
  },
  8663: (pp, op, gp) => {
    gp.d(op, {
      d: () => wp
    });
    var Zp = gp(64),
      Tp = gp(7889),
      zp = gp.n(Tp),
      Op = gp(7691),
      Dp = gp(8045),
      ap = gp(8577),
      Bp = gp(8667),
      Ip = gp(8082);

    function lp(pp) {
      return lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, lp(pp)
    }

    function bp() {
      return bp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, bp.apply(this, arguments)
    }

    function jp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function qp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Vp(Zp.key), Zp)
      }
    }

    function Cp(pp, op, gp) {
      return op = Up(op),
        function(pp, op) {
          if (op && ("object" === lp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, ip() ? Reflect.construct(op, gp || [], Up(pp).constructor) : op.apply(pp, gp))
    }

    function ip() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (ip = function() {
        return !!pp
      })()
    }

    function Up(pp) {
      return Up = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Up(pp)
    }

    function rp(pp, op) {
      return rp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, rp(pp, op)
    }

    function dp(pp, op, gp) {
      return (op = Vp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Vp(pp) {
      var op = function(pp, op) {
        if ("object" != lp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != lp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == lp(op) ? op : op + ""
    }
    var vp = 32,
      Sp = function(pp) {
        function op() {
          return function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, op), Cp(this, op, arguments)
        }
        return function(pp, op) {
          if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
          pp.prototype = Object.create(op && op.prototype, {
            constructor: {
              value: pp,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(pp, "prototype", {
            writable: !1
          }), op && rp(pp, op)
        }(op, pp), gp = op, Tp = [{
          key: "renderIcon",
          value: function(pp) {
            var op = this.props.inactiveColor,
              gp = 16,
              Tp = vp / 6,
              zp = vp / 3,
              Op = pp.inactive ? op : pp.color;
            if ("plainline" === pp.type) return Zp.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Op,
              strokeDasharray: pp.payload.strokeDasharray,
              x1: 0,
              y1: gp,
              x2: vp,
              y2: gp,
              className: "recharts-legend-icon"
            });
            if ("line" === pp.type) return Zp.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Op,
              d: "M0,".concat(gp, "h").concat(zp, "\n            A").concat(Tp, ",").concat(Tp, ",0,1,1,").concat(2 * zp, ",").concat(gp, "\n            H").concat(vp, "M").concat(2 * zp, ",").concat(gp, "\n            A").concat(Tp, ",").concat(Tp, ",0,1,1,").concat(zp, ",").concat(gp),
              className: "recharts-legend-icon"
            });
            if ("rect" === pp.type) return Zp.createElement("path", {
              stroke: "none",
              fill: Op,
              d: "M0,".concat(4, "h").concat(vp, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (Zp.isValidElement(pp.legendIcon)) {
              var Dp = function(pp) {
                for (var op = 1; op < arguments.length; op++) {
                  var gp = null != arguments[op] ? arguments[op] : {};
                  op % 2 ? jp(Object(gp), !0).forEach((function(op) {
                    dp(pp, op, gp[op])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : jp(Object(gp)).forEach((function(op) {
                    Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
                  }))
                }
                return pp
              }({}, pp);
              return delete Dp.legendIcon, Zp.cloneElement(pp.legendIcon, Dp)
            }
            return Zp.createElement(Bp.b, {
              fill: Op,
              cx: gp,
              cy: gp,
              size: vp,
              sizeType: "diameter",
              type: pp.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var pp = this,
              op = this.props,
              gp = op.payload,
              Tp = op.iconSize,
              Bp = op.layout,
              lp = op.formatter,
              jp = op.inactiveColor,
              qp = {
                x: 0,
                y: 0,
                width: vp,
                height: vp
              },
              Cp = {
                display: "horizontal" === Bp ? "inline-block" : "block",
                marginRight: 10
              },
              ip = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return gp.map((function(op, gp) {
              var Bp = op.formatter || lp,
                Up = (0, Op.e)(dp(dp({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(gp), !0), "inactive", op.inactive));
              if ("none" === op.type) return null;
              var rp = zp()(op.value) ? null : op.value;
              (0, Dp.e)(!zp()(op.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var Vp = op.inactive ? jp : op.color;
              return Zp.createElement("li", bp({
                className: Up,
                style: Cp,
                key: "legend-item-".concat(gp)
              }, (0, Ip.q)(pp.props, op, gp)), Zp.createElement(ap.d, {
                width: Tp,
                height: Tp,
                viewBox: qp,
                style: ip
              }, pp.renderIcon(op)), Zp.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: Vp
                }
              }, Bp ? Bp(rp, op, gp) : rp))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var pp = this.props,
              op = pp.payload,
              gp = pp.layout,
              Tp = pp.align;
            if (!op || !op.length) return null;
            var zp = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === gp ? Tp : "left"
            };
            return Zp.createElement("ul", {
              className: "recharts-default-legend",
              style: zp
            }, this.renderItems())
          }
        }], Tp && qp(gp.prototype, Tp), lp && qp(gp, lp), Object.defineProperty(gp, "prototype", {
          writable: !1
        }), gp;
        var gp, Tp, lp
      }(Zp.PureComponent);
    dp(Sp, "displayName", "Legend"), dp(Sp, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var Rp = gp(7775),
      Fp = gp(8605);

    function Ap(pp) {
      return Ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Ap(pp)
    }
    var yp = ["ref"];

    function sp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Jp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? sp(Object(gp), !0).forEach((function(op) {
          mp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : sp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Lp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Wp(Zp.key), Zp)
      }
    }

    function kp(pp, op, gp) {
      return op = np(op),
        function(pp, op) {
          if (op && ("object" === Ap(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Mp() ? Reflect.construct(op, gp || [], np(pp).constructor) : op.apply(pp, gp))
    }

    function Mp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Mp = function() {
        return !!pp
      })()
    }

    function np(pp) {
      return np = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, np(pp)
    }

    function Xp(pp, op) {
      return Xp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, Xp(pp, op)
    }

    function mp(pp, op, gp) {
      return (op = Wp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Wp(pp) {
      var op = function(pp, op) {
        if ("object" != Ap(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Ap(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Ap(op) ? op : op + ""
    }

    function cp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Gp(pp) {
      return pp.value
    }
    var wp = function(pp) {
      function op() {
        var pp;
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op);
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        return mp(pp = kp(this, op, [].concat(Zp)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), pp
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && Xp(pp, op)
      }(op, pp), gp = op, zp = [{
        key: "getWithHeight",
        value: function(pp, op) {
          var gp = Jp(Jp({}, this.defaultProps), pp.props).layout;
          return "vertical" === gp && (0, Rp.u)(pp.props.height) ? {
            height: pp.props.height
          } : "horizontal" === gp ? {
            width: pp.props.width || op
          } : null
        }
      }], (Tp = [{
        key: "componentDidMount",
        value: function() {
          this.updateBBox()
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          this.updateBBox()
        }
      }, {
        key: "getBBox",
        value: function() {
          if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
            var pp = this.wrapperNode.getBoundingClientRect();
            return pp.height = this.wrapperNode.offsetHeight, pp.width = this.wrapperNode.offsetWidth, pp
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var pp = this.props.onBBoxUpdate,
            op = this.getBBox();
          op ? (Math.abs(op.width - this.lastBoundingBox.width) > 1 || Math.abs(op.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = op.width, this.lastBoundingBox.height = op.height, pp && pp(op)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, pp && pp(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? Jp({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(pp) {
          var op, gp, Zp = this.props,
            Tp = Zp.layout,
            zp = Zp.align,
            Op = Zp.verticalAlign,
            Dp = Zp.margin,
            ap = Zp.chartWidth,
            Bp = Zp.chartHeight;
          return pp && (void 0 !== pp.left && null !== pp.left || void 0 !== pp.right && null !== pp.right) || (op = "center" === zp && "vertical" === Tp ? {
            left: ((ap || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === zp ? {
            right: Dp && Dp.right || 0
          } : {
            left: Dp && Dp.left || 0
          }), pp && (void 0 !== pp.top && null !== pp.top || void 0 !== pp.bottom && null !== pp.bottom) || (gp = "middle" === Op ? {
            top: ((Bp || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Op ? {
            bottom: Dp && Dp.bottom || 0
          } : {
            top: Dp && Dp.top || 0
          }), Jp(Jp({}, op), gp)
        }
      }, {
        key: "render",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.content,
            Tp = op.width,
            zp = op.height,
            Op = op.wrapperStyle,
            Dp = op.payloadUniqBy,
            ap = op.payload,
            Bp = Jp(Jp({
              position: "absolute",
              width: Tp || "auto",
              height: zp || "auto"
            }, this.getDefaultPosition(Op)), Op);
          return Zp.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Bp,
            ref: function(op) {
              pp.wrapperNode = op
            }
          }, function(pp, op) {
            if (Zp.isValidElement(pp)) return Zp.cloneElement(pp, op);
            if ("function" === typeof pp) return Zp.createElement(pp, op);
            op.ref;
            var gp = cp(op, yp);
            return Zp.createElement(Sp, gp)
          }(gp, Jp(Jp({}, this.props), {}, {
            payload: (0, Fp.b)(ap, Dp, Gp)
          })))
        }
      }]) && Lp(gp.prototype, Tp), zp && Lp(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.PureComponent);
    mp(wp, "displayName", "Legend"), mp(wp, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7688: (pp, op, gp) => {
    gp.d(op, {
      b: () => ip
    });
    var Zp = gp(7691),
      Tp = gp(64),
      zp = gp(7694),
      Op = gp.n(zp),
      Dp = gp(7775),
      ap = gp(8045),
      Bp = gp(8053);

    function Ip(pp) {
      return Ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Ip(pp)
    }

    function lp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function bp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? lp(Object(gp), !0).forEach((function(op) {
          jp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : lp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function jp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Ip(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Ip(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Ip(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function qp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Cp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Cp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var ip = (0, Tp.forwardRef)((function(pp, op) {
      var gp = pp.aspect,
        zp = pp.initialDimension,
        Ip = void 0 === zp ? {
          width: -1,
          height: -1
        } : zp,
        lp = pp.width,
        jp = void 0 === lp ? "100%" : lp,
        Cp = pp.height,
        ip = void 0 === Cp ? "100%" : Cp,
        Up = pp.minWidth,
        rp = void 0 === Up ? 0 : Up,
        dp = pp.minHeight,
        Vp = pp.maxHeight,
        vp = pp.children,
        Sp = pp.debounce,
        Rp = void 0 === Sp ? 0 : Sp,
        Fp = pp.id,
        Ap = pp.className,
        yp = pp.rV,
        sp = pp.style,
        Jp = void 0 === sp ? {} : sp,
        Lp = (0, Tp.useRef)(null),
        kp = (0, Tp.useRef)();
      kp.current = yp, (0, Tp.useImperativeHandle)(op, (function() {
        return Object.defineProperty(Lp.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), Lp.current
          },
          configurable: !0
        })
      }));
      var Mp = qp((0, Tp.useState)({
          containerWidth: Ip.width,
          containerHeight: Ip.height
        }), 2),
        np = Mp[0],
        Xp = Mp[1],
        mp = (0, Tp.useCallback)((function(pp, op) {
          Xp((function(gp) {
            var Zp = Math.round(pp),
              Tp = Math.round(op);
            return gp.containerWidth === Zp && gp.containerHeight === Tp ? gp : {
              containerWidth: Zp,
              containerHeight: Tp
            }
          }))
        }), []);
      (0, Tp.useEffect)((function() {
        var pp = function(pp) {
          var op, gp = pp[0].contentRect,
            Zp = gp.width,
            Tp = gp.height;
          mp(Zp, Tp), null === (op = kp.current) || void 0 === op || op.call(kp, Zp, Tp)
        };
        Rp > 0 && (pp = Op()(pp, Rp, {
          trailing: !0,
          leading: !1
        }));
        var op = new ResizeObserver(pp),
          gp = Lp.current.getBoundingClientRect(),
          Zp = gp.width,
          Tp = gp.height;
        return mp(Zp, Tp), op.observe(Lp.current),
          function() {
            op.disconnect()
          }
      }), [mp, Rp]);
      var Wp = (0, Tp.useMemo)((function() {
        var pp = np.containerWidth,
          op = np.containerHeight;
        if (pp < 0 || op < 0) return null;
        (0, ap.e)((0, Dp.x)(jp) || (0, Dp.x)(ip), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", jp, ip), (0, ap.e)(!gp || gp > 0, "The aspect(%s) must be greater than zero.", gp);
        var Zp = (0, Dp.x)(jp) ? pp : jp,
          zp = (0, Dp.x)(ip) ? op : ip;
        gp && gp > 0 && (Zp ? zp = Zp / gp : zp && (Zp = zp * gp), Vp && zp > Vp && (zp = Vp)), (0, ap.e)(Zp > 0 || zp > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", Zp, zp, jp, ip, rp, dp, gp);
        var Op = !Array.isArray(vp) && (0, Bp.n)(vp.type).endsWith("Chart");
        return Tp.Children.map(vp, (function(pp) {
          return Tp.isValidElement(pp) ? (0, Tp.cloneElement)(pp, bp({
            width: Zp,
            height: zp
          }, Op ? {
            style: bp({
              height: "100%",
              width: "100%",
              maxHeight: zp,
              maxWidth: Zp
            }, pp.props.style)
          } : {})) : pp
        }))
      }), [gp, vp, ip, Vp, dp, rp, np, jp]);
      return Tp.createElement("div", {
        id: Fp ? "".concat(Fp) : void 0,
        className: (0, Zp.e)("recharts-responsive-container", Ap),
        style: bp(bp({}, Jp), {}, {
          width: jp,
          height: ip,
          minWidth: rp,
          minHeight: dp,
          maxHeight: Vp
        }),
        ref: Lp
      }, Wp)
    }))
  },
  8747: (pp, op, gp) => {
    gp.d(op, {
      d: () => Pp
    });
    var Zp = gp(64),
      Tp = gp(8038),
      zp = gp.n(Tp),
      Op = gp(7691),
      Dp = gp(7775),
      ap = gp(8596),
      Bp = gp(8053),
      Ip = gp(8754);

    function lp(pp) {
      return lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, lp(pp)
    }

    function bp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return jp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return jp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function qp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Cp(Zp.key), Zp)
      }
    }

    function Cp(pp) {
      var op = function(pp, op) {
        if ("object" != lp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != lp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == lp(op) ? op : op + ""
    }
    var ip = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Up = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      rp = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      dp = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      Vp = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      vp = Object.keys(Vp),
      Sp = "NaN";
    var Rp = function() {
      function pp(op, gp) {
        ! function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, pp), this.num = op, this.unit = gp, this.num = op, this.unit = gp, Number.isNaN(op) && (this.unit = ""), "" === gp || rp.test(gp) || (this.num = NaN, this.unit = ""), vp.includes(gp) && (this.num = function(pp, op) {
          return pp * Vp[op]
        }(op, gp), this.unit = "px")
      }
      return op = pp, Zp = [{
        key: "parse",
        value: function(op) {
          var gp, Zp = bp(null !== (gp = dp.exec(op)) && void 0 !== gp ? gp : [], 3),
            Tp = Zp[1],
            zp = Zp[2];
          return new pp(parseFloat(Tp), null !== zp && void 0 !== zp ? zp : "")
        }
      }], (gp = [{
        key: "add",
        value: function(op) {
          return this.unit !== op.unit ? new pp(NaN, "") : new pp(this.num + op.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(op) {
          return this.unit !== op.unit ? new pp(NaN, "") : new pp(this.num - op.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(op) {
          return "" !== this.unit && "" !== op.unit && this.unit !== op.unit ? new pp(NaN, "") : new pp(this.num * op.num, this.unit || op.unit)
        }
      }, {
        key: "divide",
        value: function(op) {
          return "" !== this.unit && "" !== op.unit && this.unit !== op.unit ? new pp(NaN, "") : new pp(this.num / op.num, this.unit || op.unit)
        }
      }, {
        key: "toString",
        value: function() {
          return "".concat(this.num).concat(this.unit)
        }
      }, {
        key: "isNaN",
        value: function() {
          return Number.isNaN(this.num)
        }
      }]) && qp(op.prototype, gp), Zp && qp(op, Zp), Object.defineProperty(op, "prototype", {
        writable: !1
      }), op;
      var op, gp, Zp
    }();

    function Fp(pp) {
      if (pp.includes(Sp)) return Sp;
      for (var op = pp; op.includes("*") || op.includes("/");) {
        var gp, Zp = bp(null !== (gp = ip.exec(op)) && void 0 !== gp ? gp : [], 4),
          Tp = Zp[1],
          zp = Zp[2],
          Op = Zp[3],
          Dp = Rp.parse(null !== Tp && void 0 !== Tp ? Tp : ""),
          ap = Rp.parse(null !== Op && void 0 !== Op ? Op : ""),
          Bp = "*" === zp ? Dp.multiply(ap) : Dp.divide(ap);
        if (Bp.isNaN()) return Sp;
        op = op.replace(ip, Bp.toString())
      }
      for (; op.includes("+") || /.-\d+(?:\.\d+)?/.test(op);) {
        var Ip, lp = bp(null !== (Ip = Up.exec(op)) && void 0 !== Ip ? Ip : [], 4),
          jp = lp[1],
          qp = lp[2],
          Cp = lp[3],
          rp = Rp.parse(null !== jp && void 0 !== jp ? jp : ""),
          dp = Rp.parse(null !== Cp && void 0 !== Cp ? Cp : ""),
          Vp = "+" === qp ? rp.add(dp) : rp.subtract(dp);
        if (Vp.isNaN()) return Sp;
        op = op.replace(Up, Vp.toString())
      }
      return op
    }
    var Ap = /\(([^()]*)\)/;

    function yp(pp) {
      var op = pp.replace(/\s+/g, "");
      return op = function(pp) {
        for (var op = pp; op.includes("(");) {
          var gp = bp(Ap.exec(op), 2)[1];
          op = op.replace(Ap, Fp(gp))
        }
        return op
      }(op), op = Fp(op)
    }

    function sp(pp) {
      var op = function(pp) {
        try {
          return yp(pp)
        } catch (op) {
          return Sp
        }
      }(pp.slice(5, -1));
      return op === Sp ? "" : op
    }
    var Jp = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      Lp = ["dx", "dy", "angle", "className", "breakAll"];

    function kp() {
      return kp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, kp.apply(this, arguments)
    }

    function Mp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function np(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Xp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Xp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var mp = /[ \f\n\r\t\v\u2028\u2029]+/,
      Wp = function(pp) {
        var op = pp.children,
          gp = pp.breakAll,
          Zp = pp.style;
        try {
          var Tp = [];
          return zp()(op) || (Tp = gp ? op.toString().split("") : op.toString().split(mp)), {
            wordsWithComputedWidth: Tp.map((function(pp) {
              return {
                word: pp,
                width: (0, Ip.g)(pp, Zp).width
              }
            })),
            spaceWidth: gp ? 0 : (0, Ip.g)("\xa0", Zp).width
          }
        } catch (Op) {
          return null
        }
      },
      cp = function(pp) {
        return [{
          words: zp()(pp) ? [] : pp.toString().split(mp)
        }]
      },
      Gp = function(pp) {
        var op = pp.width,
          gp = pp.scaleToFit,
          Zp = pp.children,
          Tp = pp.style,
          zp = pp.breakAll,
          Op = pp.maxLines;
        if ((op || gp) && !ap.b.isSsr) {
          var Bp = Wp({
            breakAll: zp,
            children: Zp,
            style: Tp
          });
          return Bp ? function(pp, op, gp, Zp, Tp) {
            var zp = pp.maxLines,
              Op = pp.children,
              ap = pp.style,
              Bp = pp.breakAll,
              Ip = (0, Dp.u)(zp),
              lp = Op,
              bp = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(pp, op) {
                  var zp = op.word,
                    Op = op.width,
                    Dp = pp[pp.length - 1];
                  if (Dp && (null == Zp || Tp || Dp.width + Op + gp < Number(Zp))) Dp.words.push(zp), Dp.width += Op + gp;
                  else {
                    var ap = {
                      words: [zp],
                      width: Op
                    };
                    pp.push(ap)
                  }
                  return pp
                }), [])
              },
              jp = bp(op);
            if (!Ip) return jp;
            for (var qp, Cp = function(pp) {
                var op = lp.slice(0, pp),
                  gp = Wp({
                    breakAll: Bp,
                    style: ap,
                    children: op + "\u2026"
                  }).wordsWithComputedWidth,
                  Tp = bp(gp),
                  Op = Tp.length > zp || function(pp) {
                    return pp.reduce((function(pp, op) {
                      return pp.width > op.width ? pp : op
                    }))
                  }(Tp).width > Number(Zp);
                return [Op, Tp]
              }, ip = 0, Up = lp.length - 1, rp = 0; ip <= Up && rp <= lp.length - 1;) {
              var dp = Math.floor((ip + Up) / 2),
                Vp = np(Cp(dp - 1), 2),
                vp = Vp[0],
                Sp = Vp[1],
                Rp = np(Cp(dp), 1)[0];
              if (vp || Rp || (ip = dp + 1), vp && Rp && (Up = dp - 1), !vp && Rp) {
                qp = Sp;
                break
              }
              rp++
            }
            return qp || jp
          }({
            breakAll: zp,
            children: Zp,
            maxLines: Op,
            style: Tp
          }, Bp.wordsWithComputedWidth, Bp.spaceWidth, op, gp) : cp(Zp)
        }
        return cp(Zp)
      },
      wp = "#808080",
      Pp = function(pp) {
        var op = pp.x,
          gp = void 0 === op ? 0 : op,
          Tp = pp.y,
          zp = void 0 === Tp ? 0 : Tp,
          ap = pp.lineHeight,
          Ip = void 0 === ap ? "1em" : ap,
          lp = pp.capHeight,
          bp = void 0 === lp ? "0.71em" : lp,
          jp = pp.scaleToFit,
          qp = void 0 !== jp && jp,
          Cp = pp.textAnchor,
          ip = void 0 === Cp ? "start" : Cp,
          Up = pp.verticalAnchor,
          rp = void 0 === Up ? "end" : Up,
          dp = pp.fill,
          Vp = void 0 === dp ? wp : dp,
          vp = Mp(pp, Jp),
          Sp = (0, Zp.useMemo)((function() {
            return Gp({
              breakAll: vp.breakAll,
              children: vp.children,
              maxLines: vp.maxLines,
              scaleToFit: qp,
              style: vp.style,
              width: vp.width
            })
          }), [vp.breakAll, vp.children, vp.maxLines, qp, vp.style, vp.width]),
          Rp = vp.dx,
          Fp = vp.dy,
          Ap = vp.angle,
          yp = vp.className,
          np = vp.breakAll,
          Xp = Mp(vp, Lp);
        if (!(0, Dp.s)(gp) || !(0, Dp.s)(zp)) return null;
        var mp, Wp = gp + ((0, Dp.u)(Rp) ? Rp : 0),
          cp = zp + ((0, Dp.u)(Fp) ? Fp : 0);
        switch (rp) {
          case "start":
            mp = sp("calc(".concat(bp, ")"));
            break;
          case "middle":
            mp = sp("calc(".concat((Sp.length - 1) / 2, " * -").concat(Ip, " + (").concat(bp, " / 2))"));
            break;
          default:
            mp = sp("calc(".concat(Sp.length - 1, " * -").concat(Ip, ")"))
        }
        var Pp = [];
        if (qp) {
          var Hp = Sp[0].width,
            Yp = vp.width;
          Pp.push("scale(".concat(((0, Dp.u)(Yp) ? Yp / Hp : 1) / Hp, ")"))
        }
        return Ap && Pp.push("rotate(".concat(Ap, ", ").concat(Wp, ", ").concat(cp, ")")), Pp.length && (Xp.transform = Pp.join(" ")), Zp.createElement("text", kp({}, (0, Bp.d)(Xp, !0), {
          x: Wp,
          y: cp,
          className: (0, Op.e)("recharts-text", yp),
          textAnchor: ip,
          fill: Vp.includes("url") ? wp : Vp
        }), Sp.map((function(pp, op) {
          var gp = pp.words.join(np ? "" : " ");
          return Zp.createElement("tspan", {
            x: Wp,
            dy: 0 === op ? mp : Ip,
            key: "".concat(gp, "-").concat(op)
          }, gp)
        })))
      }
  },
  8590: (pp, op, gp) => {
    gp.d(op, {
      e: () => Kp
    });
    var Zp = gp(64),
      Tp = gp(8141),
      zp = gp.n(Tp),
      Op = gp(8038),
      Dp = gp.n(Op),
      ap = gp(7691),
      Bp = gp(7775);

    function Ip(pp) {
      return Ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Ip(pp)
    }

    function lp() {
      return lp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, lp.apply(this, arguments)
    }

    function bp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return jp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return jp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function qp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Cp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? qp(Object(gp), !0).forEach((function(op) {
          ip(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : qp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function ip(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Ip(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Ip(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Ip(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Up(pp) {
      return Array.isArray(pp) && (0, Bp.s)(pp[0]) && (0, Bp.s)(pp[1]) ? pp.join(" ~ ") : pp
    }
    var rp = function(pp) {
      var op = pp.separator,
        gp = void 0 === op ? " : " : op,
        Tp = pp.contentStyle,
        Op = void 0 === Tp ? {} : Tp,
        Ip = pp.itemStyle,
        jp = void 0 === Ip ? {} : Ip,
        qp = pp.labelStyle,
        ip = void 0 === qp ? {} : qp,
        rp = pp.payload,
        dp = pp.formatter,
        Vp = pp.itemSorter,
        vp = pp.wrapperClassName,
        Sp = pp.labelClassName,
        Rp = pp.label,
        Fp = pp.labelFormatter,
        Ap = pp.accessibilityLayer,
        yp = void 0 !== Ap && Ap,
        sp = Cp({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Op),
        Jp = Cp({
          margin: 0
        }, ip),
        Lp = !Dp()(Rp),
        kp = Lp ? Rp : "",
        Mp = (0, ap.e)("recharts-default-tooltip", vp),
        np = (0, ap.e)("recharts-tooltip-label", Sp);
      Lp && Fp && void 0 !== rp && null !== rp && (kp = Fp(Rp, rp));
      var Xp = yp ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return Zp.createElement("div", lp({
        className: Mp,
        style: sp
      }, Xp), Zp.createElement("p", {
        className: np,
        style: Jp
      }, Zp.isValidElement(kp) ? kp : "".concat(kp)), function() {
        if (rp && rp.length) {
          var pp = (Vp ? zp()(rp, Vp) : rp).map((function(pp, op) {
            if ("none" === pp.type) return null;
            var Tp = Cp({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: pp.color || "#000"
              }, jp),
              zp = pp.formatter || dp || Up,
              Op = pp.value,
              Dp = pp.name,
              ap = Op,
              Ip = Dp;
            if (zp && null != ap && null != Ip) {
              var lp = zp(Op, Dp, pp, op, rp);
              if (Array.isArray(lp)) {
                var qp = bp(lp, 2);
                ap = qp[0], Ip = qp[1]
              } else ap = lp
            }
            return Zp.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(op),
              style: Tp
            }, (0, Bp.s)(Ip) ? Zp.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Ip) : null, (0, Bp.s)(Ip) ? Zp.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, gp) : null, Zp.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, ap), Zp.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, pp.unit || ""))
          }));
          return Zp.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, pp)
        }
        return null
      }())
    };

    function dp(pp) {
      return dp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, dp(pp)
    }

    function Vp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != dp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != dp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == dp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var vp = "recharts-tooltip-wrapper",
      Sp = {
        visibility: "hidden"
      };

    function Rp(pp) {
      var op = pp.coordinate,
        gp = pp.translateX,
        Zp = pp.translateY;
      return (0, ap.e)(vp, Vp(Vp(Vp(Vp({}, "".concat(vp, "-right"), (0, Bp.u)(gp) && op && (0, Bp.u)(op.x) && gp >= op.x), "".concat(vp, "-left"), (0, Bp.u)(gp) && op && (0, Bp.u)(op.x) && gp < op.x), "".concat(vp, "-bottom"), (0, Bp.u)(Zp) && op && (0, Bp.u)(op.y) && Zp >= op.y), "".concat(vp, "-top"), (0, Bp.u)(Zp) && op && (0, Bp.u)(op.y) && Zp < op.y))
    }

    function Fp(pp) {
      var op = pp.allowEscapeViewBox,
        gp = pp.coordinate,
        Zp = pp.key,
        Tp = pp.offsetTopLeft,
        zp = pp.position,
        Op = pp.reverseDirection,
        Dp = pp.tooltipDimension,
        ap = pp.viewBox,
        Ip = pp.viewBoxDimension;
      if (zp && (0, Bp.u)(zp[Zp])) return zp[Zp];
      var lp = gp[Zp] - Dp - Tp,
        bp = gp[Zp] + Tp;
      return op[Zp] ? Op[Zp] ? lp : bp : Op[Zp] ? lp < ap[Zp] ? Math.max(bp, ap[Zp]) : Math.max(lp, ap[Zp]) : bp + Dp > ap[Zp] + Ip ? Math.max(lp, ap[Zp]) : Math.max(bp, ap[Zp])
    }

    function Ap(pp) {
      return Ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Ap(pp)
    }

    function yp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function sp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? yp(Object(gp), !0).forEach((function(op) {
          Xp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : yp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Jp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, mp(Zp.key), Zp)
      }
    }

    function Lp(pp, op, gp) {
      return op = Mp(op),
        function(pp, op) {
          if (op && ("object" === Ap(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, kp() ? Reflect.construct(op, gp || [], Mp(pp).constructor) : op.apply(pp, gp))
    }

    function kp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (kp = function() {
        return !!pp
      })()
    }

    function Mp(pp) {
      return Mp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Mp(pp)
    }

    function np(pp, op) {
      return np = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, np(pp, op)
    }

    function Xp(pp, op, gp) {
      return (op = mp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function mp(pp) {
      var op = function(pp, op) {
        if ("object" != Ap(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Ap(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Ap(op) ? op : op + ""
    }
    var Wp = function(pp) {
        function op() {
          var pp;
          ! function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, op);
          for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
          return Xp(pp = Lp(this, op, [].concat(Zp)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), Xp(pp, "handleKeyDown", (function(op) {
            var gp, Zp, Tp, zp;
            "Escape" === op.key && pp.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (gp = null === (Zp = pp.props.coordinate) || void 0 === Zp ? void 0 : Zp.x) && void 0 !== gp ? gp : 0,
                y: null !== (Tp = null === (zp = pp.props.coordinate) || void 0 === zp ? void 0 : zp.y) && void 0 !== Tp ? Tp : 0
              }
            })
          })), pp
        }
        return function(pp, op) {
          if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
          pp.prototype = Object.create(op && op.prototype, {
            constructor: {
              value: pp,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(pp, "prototype", {
            writable: !1
          }), op && np(pp, op)
        }(op, pp), gp = op, (Tp = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var pp = this.wrapperNode.getBoundingClientRect();
              (Math.abs(pp.width - this.state.lastBoundingBox.width) > 1 || Math.abs(pp.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: pp.width,
                  height: pp.height
                }
              })
            } else - 1 === this.state.lastBoundingBox.width && -1 === this.state.lastBoundingBox.height || this.setState({
              lastBoundingBox: {
                width: -1,
                height: -1
              }
            })
          }
        }, {
          key: "componentDidMount",
          value: function() {
            document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
          }
        }, {
          key: "componentWillUnmount",
          value: function() {
            document.removeEventListener("keydown", this.handleKeyDown)
          }
        }, {
          key: "componentDidUpdate",
          value: function() {
            var pp, op;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (pp = this.props.coordinate) || void 0 === pp ? void 0 : pp.x) === this.state.dismissedAtCoordinate.x && (null === (op = this.props.coordinate) || void 0 === op ? void 0 : op.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var pp = this,
              op = this.props,
              gp = op.active,
              Tp = op.allowEscapeViewBox,
              zp = op.animationDuration,
              Op = op.animationEasing,
              Dp = op.children,
              ap = op.coordinate,
              Bp = op.hasPayload,
              Ip = op.isAnimationActive,
              lp = op.offset,
              bp = op.position,
              jp = op.reverseDirection,
              qp = op.useTranslate3d,
              Cp = op.viewBox,
              ip = op.wrapperStyle,
              Up = function(pp) {
                var op, gp, Zp = pp.allowEscapeViewBox,
                  Tp = pp.coordinate,
                  zp = pp.offsetTopLeft,
                  Op = pp.position,
                  Dp = pp.reverseDirection,
                  ap = pp.tooltipBox,
                  Bp = pp.useTranslate3d,
                  Ip = pp.viewBox;
                return {
                  cssProperties: ap.height > 0 && ap.width > 0 && Tp ? function(pp) {
                    var op = pp.translateX,
                      gp = pp.translateY;
                    return {
                      transform: pp.useTranslate3d ? "translate3d(".concat(op, "px, ").concat(gp, "px, 0)") : "translate(".concat(op, "px, ").concat(gp, "px)")
                    }
                  }({
                    translateX: op = Fp({
                      allowEscapeViewBox: Zp,
                      coordinate: Tp,
                      key: "x",
                      offsetTopLeft: zp,
                      position: Op,
                      reverseDirection: Dp,
                      tooltipDimension: ap.width,
                      viewBox: Ip,
                      viewBoxDimension: Ip.width
                    }),
                    translateY: gp = Fp({
                      allowEscapeViewBox: Zp,
                      coordinate: Tp,
                      key: "y",
                      offsetTopLeft: zp,
                      position: Op,
                      reverseDirection: Dp,
                      tooltipDimension: ap.height,
                      viewBox: Ip,
                      viewBoxDimension: Ip.height
                    }),
                    useTranslate3d: Bp
                  }) : Sp,
                  cssClasses: Rp({
                    translateX: op,
                    translateY: gp,
                    coordinate: Tp
                  })
                }
              }({
                allowEscapeViewBox: Tp,
                coordinate: ap,
                offsetTopLeft: lp,
                position: bp,
                reverseDirection: jp,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: qp,
                viewBox: Cp
              }),
              rp = Up.cssClasses,
              dp = Up.cssProperties,
              Vp = sp(sp({
                transition: Ip && gp ? "transform ".concat(zp, "ms ").concat(Op) : void 0
              }, dp), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && gp && Bp ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, ip);
            return Zp.createElement("div", {
              tabIndex: -1,
              className: rp,
              style: Vp,
              ref: function(op) {
                pp.wrapperNode = op
              }
            }, Dp)
          }
        }]) && Jp(gp.prototype, Tp), zp && Jp(gp, zp), Object.defineProperty(gp, "prototype", {
          writable: !1
        }), gp;
        var gp, Tp, zp
      }(Zp.PureComponent),
      cp = gp(8596),
      Gp = gp(8605);

    function wp(pp) {
      return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, wp(pp)
    }

    function Pp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Hp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Pp(Object(gp), !0).forEach((function(op) {
          tp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Pp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Yp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, ep(Zp.key), Zp)
      }
    }

    function xp(pp, op, gp) {
      return op = Ep(op),
        function(pp, op) {
          if (op && ("object" === wp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return function(pp) {
            if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return pp
          }(pp)
        }(pp, Qp() ? Reflect.construct(op, gp || [], Ep(pp).constructor) : op.apply(pp, gp))
    }

    function Qp() {
      try {
        var pp = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (pp) {}
      return (Qp = function() {
        return !!pp
      })()
    }

    function Ep(pp) {
      return Ep = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, Ep(pp)
    }

    function hp(pp, op) {
      return hp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(pp, op) {
        return pp.__proto__ = op, pp
      }, hp(pp, op)
    }

    function tp(pp, op, gp) {
      return (op = ep(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function ep(pp) {
      var op = function(pp, op) {
        if ("object" != wp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != wp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == wp(op) ? op : op + ""
    }

    function fp(pp) {
      return pp.dataKey
    }
    var Kp = function(pp) {
      function op() {
        return function(pp, op) {
          if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
        }(this, op), xp(this, op, arguments)
      }
      return function(pp, op) {
        if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
        pp.prototype = Object.create(op && op.prototype, {
          constructor: {
            value: pp,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(pp, "prototype", {
          writable: !1
        }), op && hp(pp, op)
      }(op, pp), gp = op, (Tp = [{
        key: "render",
        value: function() {
          var pp = this,
            op = this.props,
            gp = op.active,
            Tp = op.allowEscapeViewBox,
            zp = op.animationDuration,
            Op = op.animationEasing,
            Dp = op.content,
            ap = op.coordinate,
            Bp = op.filterNull,
            Ip = op.isAnimationActive,
            lp = op.offset,
            bp = op.payload,
            jp = op.payloadUniqBy,
            qp = op.position,
            Cp = op.reverseDirection,
            ip = op.useTranslate3d,
            Up = op.viewBox,
            dp = op.wrapperStyle,
            Vp = null !== bp && void 0 !== bp ? bp : [];
          Bp && Vp.length && (Vp = (0, Gp.b)(bp.filter((function(op) {
            return null != op.value && (!0 !== op.hide || pp.props.includeHidden)
          })), jp, fp));
          var vp = Vp.length > 0;
          return Zp.createElement(Wp, {
            allowEscapeViewBox: Tp,
            animationDuration: zp,
            animationEasing: Op,
            isAnimationActive: Ip,
            active: gp,
            coordinate: ap,
            hasPayload: vp,
            offset: lp,
            position: qp,
            reverseDirection: Cp,
            useTranslate3d: ip,
            viewBox: Up,
            wrapperStyle: dp
          }, function(pp, op) {
            return Zp.isValidElement(pp) ? Zp.cloneElement(pp, op) : "function" === typeof pp ? Zp.createElement(pp, op) : Zp.createElement(rp, op)
          }(Dp, Hp(Hp({}, this.props), {}, {
            payload: Vp
          })))
        }
      }]) && Yp(gp.prototype, Tp), zp && Yp(gp, zp), Object.defineProperty(gp, "prototype", {
        writable: !1
      }), gp;
      var gp, Tp, zp
    }(Zp.PureComponent);
    tp(Kp, "displayName", "Tooltip"), tp(Kp, "defaultProps", {
      accessibilityLayer: !1,
      allowEscapeViewBox: {
        x: !1,
        y: !1
      },
      animationDuration: 400,
      animationEasing: "ease",
      contentStyle: {},
      coordinate: {
        x: 0,
        y: 0
      },
      cursor: !0,
      cursorStyle: {},
      filterNull: !0,
      isAnimationActive: !cp.b.isSsr,
      itemStyle: {},
      labelStyle: {},
      offset: 10,
      reverseDirection: {
        x: !1,
        y: !1
      },
      separator: " : ",
      trigger: "hover",
      useTranslate3d: !1,
      viewBox: {
        x: 0,
        y: 0,
        height: 0,
        width: 0
      },
      wrapperStyle: {}
    })
  },
  8584: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8053),
      Op = ["children", "className"];

    function Dp() {
      return Dp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Dp.apply(this, arguments)
    }

    function ap(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var Bp = Zp.forwardRef((function(pp, op) {
      var gp = pp.children,
        Bp = pp.className,
        Ip = ap(pp, Op),
        lp = (0, Tp.e)("recharts-layer", Bp);
      return Zp.createElement("g", Dp({
        className: lp
      }, (0, zp.d)(Ip, !0), {
        ref: op
      }), gp)
    }))
  },
  8577: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8053),
      Op = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function Dp() {
      return Dp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Dp.apply(this, arguments)
    }

    function ap(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Bp(pp) {
      var op = pp.children,
        gp = pp.width,
        Bp = pp.height,
        Ip = pp.viewBox,
        lp = pp.className,
        bp = pp.style,
        jp = pp.title,
        qp = pp.desc,
        Cp = ap(pp, Op),
        ip = Ip || {
          width: gp,
          height: Bp,
          x: 0,
          y: 0
        },
        Up = (0, Tp.e)("recharts-surface", lp);
      return Zp.createElement("svg", Dp({}, (0, zp.d)(Cp, !0, "svg"), {
        className: Up,
        width: gp,
        height: Bp,
        style: bp,
        viewBox: "".concat(ip.x, " ").concat(ip.y, " ").concat(ip.width, " ").concat(ip.height)
      }), Zp.createElement("title", null, jp), Zp.createElement("desc", null, qp), op)
    }
  },
  8933: (pp, op, gp) => {
    gp.d(op, {
      e: () => dp,
      f: () => Sp,
      g: () => Jp,
      i: () => sp,
      m: () => Vp,
      p: () => yp,
      s: () => Ap,
      v: () => vp,
      x: () => Fp,
      y: () => Rp
    });
    var Zp = gp(64),
      Tp = gp(8574),
      zp = gp(8937),
      Op = gp.n(zp),
      Dp = gp(8865),
      ap = gp.n(Dp),
      Bp = gp(7844),
      Ip = gp.n(Bp)()((function(pp) {
        return {
          x: pp.left,
          y: pp.top,
          width: pp.width,
          height: pp.height
        }
      }), (function(pp) {
        return ["l", pp.left, "t", pp.top, "w", pp.width, "h", pp.height].join("")
      })),
      lp = gp(7775);
    var bp = (0, Zp.createContext)(void 0),
      jp = (0, Zp.createContext)(void 0),
      qp = (0, Zp.createContext)(void 0),
      Cp = (0, Zp.createContext)({}),
      ip = (0, Zp.createContext)(void 0),
      Up = (0, Zp.createContext)(0),
      rp = (0, Zp.createContext)(0),
      dp = function(pp) {
        var op = pp.state,
          gp = op.xAxisMap,
          Tp = op.yAxisMap,
          zp = op.offset,
          Op = pp.clipPathId,
          Dp = pp.children,
          ap = pp.width,
          Bp = pp.height,
          lp = Ip(zp);
        return Zp.createElement(bp.Provider, {
          value: gp
        }, Zp.createElement(jp.Provider, {
          value: Tp
        }, Zp.createElement(Cp.Provider, {
          value: zp
        }, Zp.createElement(qp.Provider, {
          value: lp
        }, Zp.createElement(ip.Provider, {
          value: Op
        }, Zp.createElement(Up.Provider, {
          value: Bp
        }, Zp.createElement(rp.Provider, {
          value: ap
        }, Dp)))))))
      },
      Vp = function() {
        return (0, Zp.useContext)(ip)
      };
    var vp = function(pp) {
        var op = (0, Zp.useContext)(bp);
        null == op && (0, Tp.c)(!1);
        var gp = op[pp];
        return null == gp && (0, Tp.c)(!1), gp
      },
      Sp = function() {
        var pp = (0, Zp.useContext)(bp);
        return (0, lp.j)(pp)
      },
      Rp = function() {
        var pp = (0, Zp.useContext)(jp);
        return Op()(pp, (function(pp) {
          return ap()(pp.domain, Number.isFinite)
        })) || (0, lp.j)(pp)
      },
      Fp = function(pp) {
        var op = (0, Zp.useContext)(jp);
        null == op && (0, Tp.c)(!1);
        var gp = op[pp];
        return null == gp && (0, Tp.c)(!1), gp
      },
      Ap = function() {
        return (0, Zp.useContext)(qp)
      },
      yp = function() {
        return (0, Zp.useContext)(Cp)
      },
      sp = function() {
        return (0, Zp.useContext)(rp)
      },
      Jp = function() {
        return (0, Zp.useContext)(Up)
      }
  },
  8961: (pp, op, gp) => {
    gp.d(op, {
      d: () => fp
    });
    var Zp = gp(64);

    function Tp() {}

    function zp(pp, op, gp) {
      pp._context.bezierCurveTo((2 * pp._x0 + pp._x1) / 3, (2 * pp._y0 + pp._y1) / 3, (pp._x0 + 2 * pp._x1) / 3, (pp._y0 + 2 * pp._y1) / 3, (pp._x0 + 4 * pp._x1 + op) / 6, (pp._y0 + 4 * pp._y1 + gp) / 6)
    }

    function Op(pp) {
      this._context = pp
    }

    function Dp(pp) {
      this._context = pp
    }

    function ap(pp) {
      this._context = pp
    }
    Op.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 3:
            zp(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(pp, op) : this._context.moveTo(pp, op);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            zp(this, pp, op)
        }
        this._x0 = this._x1, this._x1 = pp, this._y0 = this._y1, this._y1 = op
      }
    }, Dp.prototype = {
      areaStart: Tp,
      areaEnd: Tp,
      lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 1:
            this._context.moveTo(this._x2, this._y2), this._context.closePath();
            break;
          case 2:
            this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
            break;
          case 3:
            this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
        }
      },
      point: function(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1, this._x2 = pp, this._y2 = op;
            break;
          case 1:
            this._point = 2, this._x3 = pp, this._y3 = op;
            break;
          case 2:
            this._point = 3, this._x4 = pp, this._y4 = op, this._context.moveTo((this._x0 + 4 * this._x1 + pp) / 6, (this._y0 + 4 * this._y1 + op) / 6);
            break;
          default:
            zp(this, pp, op)
        }
        this._x0 = this._x1, this._x1 = pp, this._y0 = this._y1, this._y1 = op
      }
    }, ap.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
      },
      lineEnd: function() {
        (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var gp = (this._x0 + 4 * this._x1 + pp) / 6,
              Zp = (this._y0 + 4 * this._y1 + op) / 6;
            this._line ? this._context.lineTo(gp, Zp) : this._context.moveTo(gp, Zp);
            break;
          case 3:
            this._point = 4;
          default:
            zp(this, pp, op)
        }
        this._x0 = this._x1, this._x1 = pp, this._y0 = this._y1, this._y1 = op
      }
    };
    class Bp {
      constructor(pp, op) {
        this._context = pp, this._x = op
      }
      areaStart() {
        this._line = 0
      }
      areaEnd() {
        this._line = NaN
      }
      lineStart() {
        this._point = 0
      }
      lineEnd() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      }
      point(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(pp, op) : this._context.moveTo(pp, op);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + pp) / 2, this._y0, this._x0, op, pp, op) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + op) / 2, pp, this._y0, pp, op)
        }
        this._x0 = pp, this._y0 = op
      }
    }

    function Ip(pp) {
      this._context = pp
    }

    function lp(pp) {
      this._context = pp
    }

    function bp(pp) {
      return new lp(pp)
    }

    function jp(pp) {
      return pp < 0 ? -1 : 1
    }

    function qp(pp, op, gp) {
      var Zp = pp._x1 - pp._x0,
        Tp = op - pp._x1,
        zp = (pp._y1 - pp._y0) / (Zp || Tp < 0 && -0),
        Op = (gp - pp._y1) / (Tp || Zp < 0 && -0),
        Dp = (zp * Tp + Op * Zp) / (Zp + Tp);
      return (jp(zp) + jp(Op)) * Math.min(Math.abs(zp), Math.abs(Op), .5 * Math.abs(Dp)) || 0
    }

    function Cp(pp, op) {
      var gp = pp._x1 - pp._x0;
      return gp ? (3 * (pp._y1 - pp._y0) / gp - op) / 2 : op
    }

    function ip(pp, op, gp) {
      var Zp = pp._x0,
        Tp = pp._y0,
        zp = pp._x1,
        Op = pp._y1,
        Dp = (zp - Zp) / 3;
      pp._context.bezierCurveTo(Zp + Dp, Tp + Dp * op, zp - Dp, Op - Dp * gp, zp, Op)
    }

    function Up(pp) {
      this._context = pp
    }

    function rp(pp) {
      this._context = new dp(pp)
    }

    function dp(pp) {
      this._context = pp
    }

    function Vp(pp) {
      this._context = pp
    }

    function vp(pp) {
      var op, gp, Zp = pp.length - 1,
        Tp = new Array(Zp),
        zp = new Array(Zp),
        Op = new Array(Zp);
      for (Tp[0] = 0, zp[0] = 2, Op[0] = pp[0] + 2 * pp[1], op = 1; op < Zp - 1; ++op) Tp[op] = 1, zp[op] = 4, Op[op] = 4 * pp[op] + 2 * pp[op + 1];
      for (Tp[Zp - 1] = 2, zp[Zp - 1] = 7, Op[Zp - 1] = 8 * pp[Zp - 1] + pp[Zp], op = 1; op < Zp; ++op) gp = Tp[op] / zp[op - 1], zp[op] -= gp, Op[op] -= gp * Op[op - 1];
      for (Tp[Zp - 1] = Op[Zp - 1] / zp[Zp - 1], op = Zp - 2; op >= 0; --op) Tp[op] = (Op[op] - Tp[op + 1]) / zp[op];
      for (zp[Zp - 1] = (pp[Zp] + Tp[Zp - 1]) / 2, op = 0; op < Zp - 1; ++op) zp[op] = 2 * pp[op + 1] - Tp[op + 1];
      return [Tp, zp]
    }

    function Sp(pp, op) {
      this._context = pp, this._t = op
    }
    Ip.prototype = {
      areaStart: Tp,
      areaEnd: Tp,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(pp, op) {
        pp = +pp, op = +op, this._point ? this._context.lineTo(pp, op) : (this._point = 1, this._context.moveTo(pp, op))
      }
    }, lp.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(pp, op) : this._context.moveTo(pp, op);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(pp, op)
        }
      }
    }, Up.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x1, this._y1);
            break;
          case 3:
            ip(this, this._t0, Cp(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(pp, op) {
        var gp = NaN;
        if (op = +op, (pp = +pp) !== this._x1 || op !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(pp, op) : this._context.moveTo(pp, op);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, ip(this, Cp(this, gp = qp(this, pp, op)), gp);
              break;
            default:
              ip(this, this._t0, gp = qp(this, pp, op))
          }
          this._x0 = this._x1, this._x1 = pp, this._y0 = this._y1, this._y1 = op, this._t0 = gp
        }
      }
    }, (rp.prototype = Object.create(Up.prototype)).point = function(pp, op) {
      Up.prototype.point.call(this, op, pp)
    }, dp.prototype = {
      moveTo: function(pp, op) {
        this._context.moveTo(op, pp)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(pp, op) {
        this._context.lineTo(op, pp)
      },
      bezierCurveTo: function(pp, op, gp, Zp, Tp, zp) {
        this._context.bezierCurveTo(op, pp, Zp, gp, zp, Tp)
      }
    }, Vp.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x = [], this._y = []
      },
      lineEnd: function() {
        var pp = this._x,
          op = this._y,
          gp = pp.length;
        if (gp)
          if (this._line ? this._context.lineTo(pp[0], op[0]) : this._context.moveTo(pp[0], op[0]), 2 === gp) this._context.lineTo(pp[1], op[1]);
          else
            for (var Zp = vp(pp), Tp = vp(op), zp = 0, Op = 1; Op < gp; ++zp, ++Op) this._context.bezierCurveTo(Zp[0][zp], Tp[0][zp], Zp[1][zp], Tp[1][zp], pp[Op], op[Op]);
        (this._line || 0 !== this._line && 1 === gp) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(pp, op) {
        this._x.push(+pp), this._y.push(+op)
      }
    }, Sp.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x = this._y = NaN, this._point = 0
      },
      lineEnd: function() {
        0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
      },
      point: function(pp, op) {
        switch (pp = +pp, op = +op, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(pp, op) : this._context.moveTo(pp, op);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, op), this._context.lineTo(pp, op);
            else {
              var gp = this._x * (1 - this._t) + pp * this._t;
              this._context.lineTo(gp, this._y), this._context.lineTo(gp, op)
            }
        }
        this._x = pp, this._y = op
      }
    };
    var Rp = gp(8828),
      Fp = gp(8722),
      Ap = gp(8725);

    function yp(pp) {
      return pp[0]
    }

    function sp(pp) {
      return pp[1]
    }

    function Jp(pp, op) {
      var gp = (0, Fp.b)(!0),
        Zp = null,
        Tp = bp,
        zp = null,
        Op = (0, Ap.c)(Dp);

      function Dp(Dp) {
        var ap, Bp, Ip, lp = (Dp = (0, Rp.b)(Dp)).length,
          bp = !1;
        for (null == Zp && (zp = Tp(Ip = Op())), ap = 0; ap <= lp; ++ap) !(ap < lp && gp(Bp = Dp[ap], ap, Dp)) === bp && ((bp = !bp) ? zp.lineStart() : zp.lineEnd()), bp && zp.point(+pp(Bp, ap, Dp), +op(Bp, ap, Dp));
        if (Ip) return zp = null, Ip + "" || null
      }
      return pp = "function" === typeof pp ? pp : void 0 === pp ? yp : (0, Fp.b)(pp), op = "function" === typeof op ? op : void 0 === op ? sp : (0, Fp.b)(op), Dp.x = function(op) {
        return arguments.length ? (pp = "function" === typeof op ? op : (0, Fp.b)(+op), Dp) : pp
      }, Dp.y = function(pp) {
        return arguments.length ? (op = "function" === typeof pp ? pp : (0, Fp.b)(+pp), Dp) : op
      }, Dp.defined = function(pp) {
        return arguments.length ? (gp = "function" === typeof pp ? pp : (0, Fp.b)(!!pp), Dp) : gp
      }, Dp.curve = function(pp) {
        return arguments.length ? (Tp = pp, null != Zp && (zp = Tp(Zp)), Dp) : Tp
      }, Dp.context = function(pp) {
        return arguments.length ? (null == pp ? Zp = zp = null : zp = Tp(Zp = pp), Dp) : Zp
      }, Dp
    }

    function Lp(pp, op, gp) {
      var Zp = null,
        Tp = (0, Fp.b)(!0),
        zp = null,
        Op = bp,
        Dp = null,
        ap = (0, Ap.c)(Bp);

      function Bp(Bp) {
        var Ip, lp, bp, jp, qp, Cp = (Bp = (0, Rp.b)(Bp)).length,
          ip = !1,
          Up = new Array(Cp),
          rp = new Array(Cp);
        for (null == zp && (Dp = Op(qp = ap())), Ip = 0; Ip <= Cp; ++Ip) {
          if (!(Ip < Cp && Tp(jp = Bp[Ip], Ip, Bp)) === ip)
            if (ip = !ip) lp = Ip, Dp.areaStart(), Dp.lineStart();
            else {
              for (Dp.lineEnd(), Dp.lineStart(), bp = Ip - 1; bp >= lp; --bp) Dp.point(Up[bp], rp[bp]);
              Dp.lineEnd(), Dp.areaEnd()
            } ip && (Up[Ip] = +pp(jp, Ip, Bp), rp[Ip] = +op(jp, Ip, Bp), Dp.point(Zp ? +Zp(jp, Ip, Bp) : Up[Ip], gp ? +gp(jp, Ip, Bp) : rp[Ip]))
        }
        if (qp) return Dp = null, qp + "" || null
      }

      function Ip() {
        return Jp().defined(Tp).curve(Op).context(zp)
      }
      return pp = "function" === typeof pp ? pp : void 0 === pp ? yp : (0, Fp.b)(+pp), op = "function" === typeof op ? op : void 0 === op ? (0, Fp.b)(0) : (0, Fp.b)(+op), gp = "function" === typeof gp ? gp : void 0 === gp ? sp : (0, Fp.b)(+gp), Bp.x = function(op) {
        return arguments.length ? (pp = "function" === typeof op ? op : (0, Fp.b)(+op), Zp = null, Bp) : pp
      }, Bp.x0 = function(op) {
        return arguments.length ? (pp = "function" === typeof op ? op : (0, Fp.b)(+op), Bp) : pp
      }, Bp.x1 = function(pp) {
        return arguments.length ? (Zp = null == pp ? null : "function" === typeof pp ? pp : (0, Fp.b)(+pp), Bp) : Zp
      }, Bp.y = function(pp) {
        return arguments.length ? (op = "function" === typeof pp ? pp : (0, Fp.b)(+pp), gp = null, Bp) : op
      }, Bp.y0 = function(pp) {
        return arguments.length ? (op = "function" === typeof pp ? pp : (0, Fp.b)(+pp), Bp) : op
      }, Bp.y1 = function(pp) {
        return arguments.length ? (gp = null == pp ? null : "function" === typeof pp ? pp : (0, Fp.b)(+pp), Bp) : gp
      }, Bp.lineX0 = Bp.lineY0 = function() {
        return Ip().x(pp).y(op)
      }, Bp.lineY1 = function() {
        return Ip().x(pp).y(gp)
      }, Bp.lineX1 = function() {
        return Ip().x(Zp).y(op)
      }, Bp.defined = function(pp) {
        return arguments.length ? (Tp = "function" === typeof pp ? pp : (0, Fp.b)(!!pp), Bp) : Tp
      }, Bp.curve = function(pp) {
        return arguments.length ? (Op = pp, null != zp && (Dp = Op(zp)), Bp) : Op
      }, Bp.context = function(pp) {
        return arguments.length ? (null == pp ? zp = Dp = null : Dp = Op(zp = pp), Bp) : zp
      }, Bp
    }
    var kp = gp(8674),
      Mp = gp.n(kp),
      np = gp(7889),
      Xp = gp.n(np),
      mp = gp(7691),
      Wp = gp(8082),
      cp = gp(8053),
      Gp = gp(7775);

    function wp(pp) {
      return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, wp(pp)
    }

    function Pp() {
      return Pp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Pp.apply(this, arguments)
    }

    function Hp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Yp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Hp(Object(gp), !0).forEach((function(op) {
          xp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Hp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function xp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != wp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != wp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == wp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Qp = {
        curveBasisClosed: function(pp) {
          return new Dp(pp)
        },
        curveBasisOpen: function(pp) {
          return new ap(pp)
        },
        curveBasis: function(pp) {
          return new Op(pp)
        },
        curveBumpX: function(pp) {
          return new Bp(pp, !0)
        },
        curveBumpY: function(pp) {
          return new Bp(pp, !1)
        },
        curveLinearClosed: function(pp) {
          return new Ip(pp)
        },
        curveLinear: bp,
        curveMonotoneX: function(pp) {
          return new Up(pp)
        },
        curveMonotoneY: function(pp) {
          return new rp(pp)
        },
        curveNatural: function(pp) {
          return new Vp(pp)
        },
        curveStep: function(pp) {
          return new Sp(pp, .5)
        },
        curveStepAfter: function(pp) {
          return new Sp(pp, 1)
        },
        curveStepBefore: function(pp) {
          return new Sp(pp, 0)
        }
      },
      Ep = function(pp) {
        return pp.x === +pp.x && pp.y === +pp.y
      },
      hp = function(pp) {
        return pp.x
      },
      tp = function(pp) {
        return pp.y
      },
      ep = function(pp) {
        var op, gp = pp.type,
          Zp = void 0 === gp ? "linear" : gp,
          Tp = pp.points,
          zp = void 0 === Tp ? [] : Tp,
          Op = pp.baseLine,
          Dp = pp.layout,
          ap = pp.connectNulls,
          Bp = void 0 !== ap && ap,
          Ip = function(pp, op) {
            if (Xp()(pp)) return pp;
            var gp = "curve".concat(Mp()(pp));
            return "curveMonotone" !== gp && "curveBump" !== gp || !op ? Qp[gp] || bp : Qp["".concat(gp).concat("vertical" === op ? "Y" : "X")]
          }(Zp, Dp),
          lp = Bp ? zp.filter((function(pp) {
            return Ep(pp)
          })) : zp;
        if (Array.isArray(Op)) {
          var jp = Bp ? Op.filter((function(pp) {
              return Ep(pp)
            })) : Op,
            qp = lp.map((function(pp, op) {
              return Yp(Yp({}, pp), {}, {
                base: jp[op]
              })
            }));
          return (op = "vertical" === Dp ? Lp().y(tp).x1(hp).x0((function(pp) {
            return pp.base.x
          })) : Lp().x(hp).y1(tp).y0((function(pp) {
            return pp.base.y
          }))).defined(Ep).curve(Ip), op(qp)
        }
        return (op = "vertical" === Dp && (0, Gp.u)(Op) ? Lp().y(tp).x1(hp).x0(Op) : (0, Gp.u)(Op) ? Lp().x(hp).y1(tp).y0(Op) : Jp().x(hp).y(tp)).defined(Ep).curve(Ip), op(lp)
      },
      fp = function(pp) {
        var op = pp.className,
          gp = pp.points,
          Tp = pp.path,
          zp = pp.pathRef;
        if ((!gp || !gp.length) && !Tp) return null;
        var Op = gp && gp.length ? ep(pp) : Tp;
        return Zp.createElement("path", Pp({}, (0, cp.d)(pp, !1), (0, Wp.n)(pp), {
          className: (0, mp.e)("recharts-curve", op),
          d: Op,
          ref: zp
        }))
      }
  },
  8733: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8082),
      Op = gp(8053);

    function Dp() {
      return Dp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Dp.apply(this, arguments)
    }
    var ap = function(pp) {
      var op = pp.cx,
        gp = pp.cy,
        ap = pp.r,
        Bp = pp.className,
        Ip = (0, Tp.e)("recharts-dot", Bp);
      return op === +op && gp === +gp && ap === +ap ? Zp.createElement("circle", Dp({}, (0, Op.d)(pp, !1), (0, zp.n)(pp), {
        className: Ip,
        cx: op,
        cy: gp,
        r: ap
      })) : null
    }
  },
  8736: (pp, op, gp) => {
    gp.d(op, {
      c: () => Up,
      e: () => Cp
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8739),
      Op = gp(8053);

    function Dp(pp) {
      return Dp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Dp(pp)
    }

    function ap() {
      return ap = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, ap.apply(this, arguments)
    }

    function Bp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return Ip(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return Ip(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ip(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function lp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function bp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? lp(Object(gp), !0).forEach((function(op) {
          jp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : lp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function jp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Dp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Dp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Dp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var qp = function(pp, op, gp, Zp, Tp) {
        var zp, Op = Math.min(Math.abs(gp) / 2, Math.abs(Zp) / 2),
          Dp = Zp >= 0 ? 1 : -1,
          ap = gp >= 0 ? 1 : -1,
          Bp = Zp >= 0 && gp >= 0 || Zp < 0 && gp < 0 ? 1 : 0;
        if (Op > 0 && Tp instanceof Array) {
          for (var Ip = [0, 0, 0, 0], lp = 0; lp < 4; lp++) Ip[lp] = Tp[lp] > Op ? Op : Tp[lp];
          zp = "M".concat(pp, ",").concat(op + Dp * Ip[0]), Ip[0] > 0 && (zp += "A ".concat(Ip[0], ",").concat(Ip[0], ",0,0,").concat(Bp, ",").concat(pp + ap * Ip[0], ",").concat(op)), zp += "L ".concat(pp + gp - ap * Ip[1], ",").concat(op), Ip[1] > 0 && (zp += "A ".concat(Ip[1], ",").concat(Ip[1], ",0,0,").concat(Bp, ",\n        ").concat(pp + gp, ",").concat(op + Dp * Ip[1])), zp += "L ".concat(pp + gp, ",").concat(op + Zp - Dp * Ip[2]), Ip[2] > 0 && (zp += "A ".concat(Ip[2], ",").concat(Ip[2], ",0,0,").concat(Bp, ",\n        ").concat(pp + gp - ap * Ip[2], ",").concat(op + Zp)), zp += "L ".concat(pp + ap * Ip[3], ",").concat(op + Zp), Ip[3] > 0 && (zp += "A ".concat(Ip[3], ",").concat(Ip[3], ",0,0,").concat(Bp, ",\n        ").concat(pp, ",").concat(op + Zp - Dp * Ip[3])), zp += "Z"
        } else if (Op > 0 && Tp === +Tp && Tp > 0) {
          var bp = Math.min(Op, Tp);
          zp = "M ".concat(pp, ",").concat(op + Dp * bp, "\n            A ").concat(bp, ",").concat(bp, ",0,0,").concat(Bp, ",").concat(pp + ap * bp, ",").concat(op, "\n            L ").concat(pp + gp - ap * bp, ",").concat(op, "\n            A ").concat(bp, ",").concat(bp, ",0,0,").concat(Bp, ",").concat(pp + gp, ",").concat(op + Dp * bp, "\n            L ").concat(pp + gp, ",").concat(op + Zp - Dp * bp, "\n            A ").concat(bp, ",").concat(bp, ",0,0,").concat(Bp, ",").concat(pp + gp - ap * bp, ",").concat(op + Zp, "\n            L ").concat(pp + ap * bp, ",").concat(op + Zp, "\n            A ").concat(bp, ",").concat(bp, ",0,0,").concat(Bp, ",").concat(pp, ",").concat(op + Zp - Dp * bp, " Z")
        } else zp = "M ".concat(pp, ",").concat(op, " h ").concat(gp, " v ").concat(Zp, " h ").concat(-gp, " Z");
        return zp
      },
      Cp = function(pp, op) {
        if (!pp || !op) return !1;
        var gp = pp.x,
          Zp = pp.y,
          Tp = op.x,
          zp = op.y,
          Op = op.width,
          Dp = op.height;
        if (Math.abs(Op) > 0 && Math.abs(Dp) > 0) {
          var ap = Math.min(Tp, Tp + Op),
            Bp = Math.max(Tp, Tp + Op),
            Ip = Math.min(zp, zp + Dp),
            lp = Math.max(zp, zp + Dp);
          return gp >= ap && gp <= Bp && Zp >= Ip && Zp <= lp
        }
        return !1
      },
      ip = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
      },
      Up = function(pp) {
        var op = bp(bp({}, ip), pp),
          gp = (0, Zp.useRef)(),
          Dp = Bp((0, Zp.useState)(-1), 2),
          Ip = Dp[0],
          lp = Dp[1];
        (0, Zp.useEffect)((function() {
          if (gp.current && gp.current.getTotalLength) try {
            var pp = gp.current.getTotalLength();
            pp && lp(pp)
          } catch (op) {}
        }), []);
        var jp = op.x,
          Cp = op.y,
          Up = op.width,
          rp = op.height,
          dp = op.radius,
          Vp = op.className,
          vp = op.animationEasing,
          Sp = op.animationDuration,
          Rp = op.animationBegin,
          Fp = op.isAnimationActive,
          Ap = op.isUpdateAnimationActive;
        if (jp !== +jp || Cp !== +Cp || Up !== +Up || rp !== +rp || 0 === Up || 0 === rp) return null;
        var yp = (0, Tp.e)("recharts-rectangle", Vp);
        return Ap ? Zp.createElement(zp.c, {
          canBegin: Ip > 0,
          from: {
            width: Up,
            height: rp,
            x: jp,
            y: Cp
          },
          to: {
            width: Up,
            height: rp,
            x: jp,
            y: Cp
          },
          duration: Sp,
          animationEasing: vp,
          isActive: Ap
        }, (function(pp) {
          var Tp = pp.width,
            Dp = pp.height,
            Bp = pp.x,
            lp = pp.y;
          return Zp.createElement(zp.c, {
            canBegin: Ip > 0,
            from: "0px ".concat(-1 === Ip ? 1 : Ip, "px"),
            to: "".concat(Ip, "px 0px"),
            attributeName: "strokeDasharray",
            vl: Rp,
            duration: Sp,
            isActive: Fp,
            easing: vp
          }, Zp.createElement("path", ap({}, (0, Op.d)(op, !0), {
            className: yp,
            d: qp(Bp, lp, Tp, Dp, dp),
            ref: gp
          })))
        })) : Zp.createElement("path", ap({}, (0, Op.d)(op, !0), {
          className: yp,
          d: qp(jp, Cp, Up, rp, dp)
        }))
      }
  },
  8917: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip
    });
    var Zp = gp(64),
      Tp = gp(7691),
      zp = gp(8053),
      Op = gp(8833),
      Dp = gp(7775);

    function ap(pp) {
      return ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ap(pp)
    }

    function Bp() {
      return Bp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Bp.apply(this, arguments)
    }

    function Ip(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function lp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Ip(Object(gp), !0).forEach((function(op) {
          bp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Ip(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function bp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != ap(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != ap(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == ap(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var jp = function(pp) {
        var op = pp.cx,
          gp = pp.cy,
          Zp = pp.radius,
          Tp = pp.angle,
          zp = pp.sign,
          Dp = pp.isExternal,
          ap = pp.cornerRadius,
          Bp = pp.cornerIsExternal,
          Ip = ap * (Dp ? 1 : -1) + Zp,
          lp = Math.asin(ap / Ip) / Op.d,
          bp = Bp ? Tp : Tp + zp * lp,
          jp = Bp ? Tp - zp * lp : Tp;
        return {
          center: (0, Op.j)(op, gp, Ip, bp),
          circleTangency: (0, Op.j)(op, gp, Zp, bp),
          lineTangency: (0, Op.j)(op, gp, Ip * Math.cos(lp * Op.d), jp),
          al: lp
        }
      },
      qp = function(pp) {
        var op = pp.cx,
          gp = pp.cy,
          Zp = pp.innerRadius,
          Tp = pp.outerRadius,
          zp = pp.startAngle,
          ap = function(pp, op) {
            return (0, Dp.y)(op - pp) * Math.min(Math.abs(op - pp), 359.999)
          }(zp, pp.endAngle),
          Bp = zp + ap,
          Ip = (0, Op.j)(op, gp, Tp, zp),
          lp = (0, Op.j)(op, gp, Tp, Bp),
          bp = "M ".concat(Ip.x, ",").concat(Ip.y, "\n    A ").concat(Tp, ",").concat(Tp, ",0,\n    ").concat(+(Math.abs(ap) > 180), ",").concat(+(zp > Bp), ",\n    ").concat(lp.x, ",").concat(lp.y, "\n  ");
        if (Zp > 0) {
          var jp = (0, Op.j)(op, gp, Zp, zp),
            qp = (0, Op.j)(op, gp, Zp, Bp);
          bp += "L ".concat(qp.x, ",").concat(qp.y, "\n            A ").concat(Zp, ",").concat(Zp, ",0,\n            ").concat(+(Math.abs(ap) > 180), ",").concat(+(zp <= Bp), ",\n            ").concat(jp.x, ",").concat(jp.y, " Z")
        } else bp += "L ".concat(op, ",").concat(gp, " Z");
        return bp
      },
      Cp = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1
      },
      ip = function(pp) {
        var op = lp(lp({}, Cp), pp),
          gp = op.cx,
          Op = op.cy,
          ap = op.innerRadius,
          Ip = op.outerRadius,
          bp = op.cornerRadius,
          ip = op.forceCornerRadius,
          Up = op.cornerIsExternal,
          rp = op.startAngle,
          dp = op.endAngle,
          Vp = op.className;
        if (Ip < ap || rp === dp) return null;
        var vp, Sp = (0, Tp.e)("recharts-sector", Vp),
          Rp = Ip - ap,
          Fp = (0, Dp.o)(bp, Rp, 0, !0);
        return vp = Fp > 0 && Math.abs(rp - dp) < 360 ? function(pp) {
          var op = pp.cx,
            gp = pp.cy,
            Zp = pp.innerRadius,
            Tp = pp.outerRadius,
            zp = pp.cornerRadius,
            Op = pp.forceCornerRadius,
            ap = pp.cornerIsExternal,
            Bp = pp.startAngle,
            Ip = pp.endAngle,
            lp = (0, Dp.y)(Ip - Bp),
            bp = jp({
              cx: op,
              cy: gp,
              radius: Tp,
              angle: Bp,
              sign: lp,
              cornerRadius: zp,
              cornerIsExternal: ap
            }),
            Cp = bp.circleTangency,
            ip = bp.lineTangency,
            Up = bp.al,
            rp = jp({
              cx: op,
              cy: gp,
              radius: Tp,
              angle: Ip,
              sign: -lp,
              cornerRadius: zp,
              cornerIsExternal: ap
            }),
            dp = rp.circleTangency,
            Vp = rp.lineTangency,
            vp = rp.al,
            Sp = ap ? Math.abs(Bp - Ip) : Math.abs(Bp - Ip) - Up - vp;
          if (Sp < 0) return Op ? "M ".concat(ip.x, ",").concat(ip.y, "\n        a").concat(zp, ",").concat(zp, ",0,0,1,").concat(2 * zp, ",0\n        a").concat(zp, ",").concat(zp, ",0,0,1,").concat(2 * -zp, ",0\n      ") : qp({
            cx: op,
            cy: gp,
            innerRadius: Zp,
            outerRadius: Tp,
            startAngle: Bp,
            endAngle: Ip
          });
          var Rp = "M ".concat(ip.x, ",").concat(ip.y, "\n    A").concat(zp, ",").concat(zp, ",0,0,").concat(+(lp < 0), ",").concat(Cp.x, ",").concat(Cp.y, "\n    A").concat(Tp, ",").concat(Tp, ",0,").concat(+(Sp > 180), ",").concat(+(lp < 0), ",").concat(dp.x, ",").concat(dp.y, "\n    A").concat(zp, ",").concat(zp, ",0,0,").concat(+(lp < 0), ",").concat(Vp.x, ",").concat(Vp.y, "\n  ");
          if (Zp > 0) {
            var Fp = jp({
                cx: op,
                cy: gp,
                radius: Zp,
                angle: Bp,
                sign: lp,
                isExternal: !0,
                cornerRadius: zp,
                cornerIsExternal: ap
              }),
              Ap = Fp.circleTangency,
              yp = Fp.lineTangency,
              sp = Fp.al,
              Jp = jp({
                cx: op,
                cy: gp,
                radius: Zp,
                angle: Ip,
                sign: -lp,
                isExternal: !0,
                cornerRadius: zp,
                cornerIsExternal: ap
              }),
              Lp = Jp.circleTangency,
              kp = Jp.lineTangency,
              Mp = Jp.al,
              np = ap ? Math.abs(Bp - Ip) : Math.abs(Bp - Ip) - sp - Mp;
            if (np < 0 && 0 === zp) return "".concat(Rp, "L").concat(op, ",").concat(gp, "Z");
            Rp += "L".concat(kp.x, ",").concat(kp.y, "\n      A").concat(zp, ",").concat(zp, ",0,0,").concat(+(lp < 0), ",").concat(Lp.x, ",").concat(Lp.y, "\n      A").concat(Zp, ",").concat(Zp, ",0,").concat(+(np > 180), ",").concat(+(lp > 0), ",").concat(Ap.x, ",").concat(Ap.y, "\n      A").concat(zp, ",").concat(zp, ",0,0,").concat(+(lp < 0), ",").concat(yp.x, ",").concat(yp.y, "Z")
          } else Rp += "L".concat(op, ",").concat(gp, "Z");
          return Rp
        }({
          cx: gp,
          cy: Op,
          innerRadius: ap,
          outerRadius: Ip,
          cornerRadius: Math.min(Fp, Rp / 2),
          forceCornerRadius: ip,
          cornerIsExternal: Up,
          startAngle: rp,
          endAngle: dp
        }) : qp({
          cx: gp,
          cy: Op,
          innerRadius: ap,
          outerRadius: Ip,
          startAngle: rp,
          endAngle: dp
        }), Zp.createElement("path", Bp({}, (0, zp.d)(op, !0), {
          className: Sp,
          d: vp,
          role: "img"
        }))
      }
  },
  8667: (pp, op, gp) => {
    gp.d(op, {
      b: () => Yp
    });
    var Zp = gp(64),
      Tp = gp(8674),
      zp = gp.n(Tp);
    Math.abs, Math.atan2;
    const Op = Math.cos,
      Dp = (Math.max, Math.min, Math.sin),
      ap = Math.sqrt,
      Bp = Math.PI,
      Ip = 2 * Bp;
    const lp = {
        draw(pp, op) {
          const gp = ap(op / Bp);
          pp.moveTo(gp, 0), pp.arc(0, 0, gp, 0, Ip)
        }
      },
      bp = {
        draw(pp, op) {
          const gp = ap(op / 5) / 2;
          pp.moveTo(-3 * gp, -gp), pp.lineTo(-gp, -gp), pp.lineTo(-gp, -3 * gp), pp.lineTo(gp, -3 * gp), pp.lineTo(gp, -gp), pp.lineTo(3 * gp, -gp), pp.lineTo(3 * gp, gp), pp.lineTo(gp, gp), pp.lineTo(gp, 3 * gp), pp.lineTo(-gp, 3 * gp), pp.lineTo(-gp, gp), pp.lineTo(-3 * gp, gp), pp.closePath()
        }
      },
      jp = ap(1 / 3),
      qp = 2 * jp,
      Cp = {
        draw(pp, op) {
          const gp = ap(op / qp),
            Zp = gp * jp;
          pp.moveTo(0, -gp), pp.lineTo(Zp, 0), pp.lineTo(0, gp), pp.lineTo(-Zp, 0), pp.closePath()
        }
      },
      ip = {
        draw(pp, op) {
          const gp = ap(op),
            Zp = -gp / 2;
          pp.rect(Zp, Zp, gp, gp)
        }
      },
      Up = Dp(Bp / 10) / Dp(7 * Bp / 10),
      rp = Dp(Ip / 10) * Up,
      dp = -Op(Ip / 10) * Up,
      Vp = {
        draw(pp, op) {
          const gp = ap(.8908130915292852 * op),
            Zp = rp * gp,
            Tp = dp * gp;
          pp.moveTo(0, -gp), pp.lineTo(Zp, Tp);
          for (let zp = 1; zp < 5; ++zp) {
            const op = Ip * zp / 5,
              ap = Op(op),
              Bp = Dp(op);
            pp.lineTo(Bp * gp, -ap * gp), pp.lineTo(ap * Zp - Bp * Tp, Bp * Zp + ap * Tp)
          }
          pp.closePath()
        }
      },
      vp = ap(3),
      Sp = {
        draw(pp, op) {
          const gp = -ap(op / (3 * vp));
          pp.moveTo(0, 2 * gp), pp.lineTo(-vp * gp, -gp), pp.lineTo(vp * gp, -gp), pp.closePath()
        }
      },
      Rp = -.5,
      Fp = ap(3) / 2,
      Ap = 1 / ap(12),
      yp = 3 * (Ap / 2 + 1),
      sp = {
        draw(pp, op) {
          const gp = ap(op / yp),
            Zp = gp / 2,
            Tp = gp * Ap,
            zp = Zp,
            Op = gp * Ap + gp,
            Dp = -zp,
            Bp = Op;
          pp.moveTo(Zp, Tp), pp.lineTo(zp, Op), pp.lineTo(Dp, Bp), pp.lineTo(Rp * Zp - Fp * Tp, Fp * Zp + Rp * Tp), pp.lineTo(Rp * zp - Fp * Op, Fp * zp + Rp * Op), pp.lineTo(Rp * Dp - Fp * Bp, Fp * Dp + Rp * Bp), pp.lineTo(Rp * Zp + Fp * Tp, Rp * Tp - Fp * Zp), pp.lineTo(Rp * zp + Fp * Op, Rp * Op - Fp * zp), pp.lineTo(Rp * Dp + Fp * Bp, Rp * Bp - Fp * Dp), pp.closePath()
        }
      };
    var Jp = gp(8722),
      Lp = gp(8725);
    ap(3), ap(3);
    var kp = gp(7691),
      Mp = gp(8053);

    function np(pp) {
      return np = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, np(pp)
    }
    var Xp = ["type", "size", "sizeType"];

    function mp() {
      return mp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, mp.apply(this, arguments)
    }

    function Wp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function cp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Wp(Object(gp), !0).forEach((function(op) {
          Gp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Wp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Gp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != np(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != np(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == np(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function wp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var Pp = {
        symbolCircle: lp,
        symbolCross: bp,
        symbolDiamond: Cp,
        symbolSquare: ip,
        symbolStar: Vp,
        symbolTriangle: Sp,
        symbolWye: sp
      },
      Hp = Math.PI / 180,
      Yp = function(pp) {
        var op = pp.type,
          gp = void 0 === op ? "circle" : op,
          Tp = pp.size,
          Op = void 0 === Tp ? 64 : Tp,
          Dp = pp.sizeType,
          ap = void 0 === Dp ? "area" : Dp,
          Bp = cp(cp({}, wp(pp, Xp)), {}, {
            type: gp,
            size: Op,
            sizeType: ap
          }),
          Ip = Bp.className,
          bp = Bp.cx,
          jp = Bp.cy,
          qp = (0, Mp.d)(Bp, !0);
        return bp === +bp && jp === +jp && Op === +Op ? Zp.createElement("path", mp({}, qp, {
          className: (0, kp.e)("recharts-symbols", Ip),
          transform: "translate(".concat(bp, ", ").concat(jp, ")"),
          d: function() {
            var pp = function(pp) {
                var op = "symbol".concat(zp()(pp));
                return Pp[op] || lp
              }(gp),
              op = function(pp, op) {
                let gp = null,
                  Zp = (0, Lp.c)(Tp);

                function Tp() {
                  let Tp;
                  if (gp || (gp = Tp = Zp()), pp.apply(this, arguments).draw(gp, +op.apply(this, arguments)), Tp) return gp = null, Tp + "" || null
                }
                return pp = "function" === typeof pp ? pp : (0, Jp.b)(pp || lp), op = "function" === typeof op ? op : (0, Jp.b)(void 0 === op ? 64 : +op), Tp.type = function(op) {
                  return arguments.length ? (pp = "function" === typeof op ? op : (0, Jp.b)(op), Tp) : pp
                }, Tp.size = function(pp) {
                  return arguments.length ? (op = "function" === typeof pp ? pp : (0, Jp.b)(+pp), Tp) : op
                }, Tp.context = function(pp) {
                  return arguments.length ? (gp = null == pp ? null : pp, Tp) : gp
                }, Tp
              }().type(pp).size(function(pp, op, gp) {
                if ("area" === op) return pp;
                switch (gp) {
                  case "cross":
                    return 5 * pp * pp / 9;
                  case "diamond":
                    return .5 * pp * pp / Math.sqrt(3);
                  case "square":
                    return pp * pp;
                  case "star":
                    var Zp = 18 * Hp;
                    return 1.25 * pp * pp * (Math.tan(Zp) - Math.tan(2 * Zp) * Math.pow(Math.tan(Zp), 2));
                  case "triangle":
                    return Math.sqrt(3) * pp * pp / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * pp * pp / 8;
                  default:
                    return Math.PI * pp * pp / 4
                }
              }(Op, ap, gp));
            return op()
          }()
        })) : null
      };
    Yp.registerSymbol = function(pp, op) {
      Pp["symbol".concat(zp()(pp))] = op
    }
  },
  8901: (pp, op, gp) => {
    gp.d(op, {
      b: () => Gp,
      f: () => Ep,
      i: () => wp,
      l: () => Pp,
      n: () => Hp
    });
    var Zp = gp(64),
      Tp = gp(7889),
      zp = gp.n(Tp),
      Op = gp(8903),
      Dp = gp.n(Op),
      ap = gp(8912),
      Bp = gp.n(ap),
      Ip = gp(8809),
      lp = gp.n(Ip),
      bp = gp(8736),
      jp = gp(7691),
      qp = gp(8739),
      Cp = gp(8053);

    function ip(pp) {
      return ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, ip(pp)
    }

    function Up() {
      return Up = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp) Object.prototype.hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Up.apply(this, arguments)
    }

    function rp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return dp(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return dp(pp, op)
      }(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Vp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function vp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Vp(Object(gp), !0).forEach((function(op) {
          Sp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Vp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Sp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != ip(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != ip(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == ip(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Rp = function(pp, op, gp, Zp, Tp) {
        var zp, Op = gp - Zp;
        return zp = "M ".concat(pp, ",").concat(op), zp += "L ".concat(pp + gp, ",").concat(op), zp += "L ".concat(pp + gp - Op / 2, ",").concat(op + Tp), zp += "L ".concat(pp + gp - Op / 2 - Zp, ",").concat(op + Tp), zp += "L ".concat(pp, ",").concat(op, " Z")
      },
      Fp = {
        x: 0,
        y: 0,
        upperWidth: 0,
        lowerWidth: 0,
        height: 0,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
      },
      Ap = function(pp) {
        var op = vp(vp({}, Fp), pp),
          gp = (0, Zp.useRef)(),
          Tp = rp((0, Zp.useState)(-1), 2),
          zp = Tp[0],
          Op = Tp[1];
        (0, Zp.useEffect)((function() {
          if (gp.current && gp.current.getTotalLength) try {
            var pp = gp.current.getTotalLength();
            pp && Op(pp)
          } catch (op) {}
        }), []);
        var Dp = op.x,
          ap = op.y,
          Bp = op.upperWidth,
          Ip = op.lowerWidth,
          lp = op.height,
          bp = op.className,
          ip = op.animationEasing,
          dp = op.animationDuration,
          Vp = op.animationBegin,
          Sp = op.isUpdateAnimationActive;
        if (Dp !== +Dp || ap !== +ap || Bp !== +Bp || Ip !== +Ip || lp !== +lp || 0 === Bp && 0 === Ip || 0 === lp) return null;
        var Ap = (0, jp.e)("recharts-trapezoid", bp);
        return Sp ? Zp.createElement(qp.c, {
          canBegin: zp > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: lp,
            x: Dp,
            y: ap
          },
          to: {
            upperWidth: Bp,
            lowerWidth: Ip,
            height: lp,
            x: Dp,
            y: ap
          },
          duration: dp,
          animationEasing: ip,
          isActive: Sp
        }, (function(pp) {
          var Tp = pp.upperWidth,
            Op = pp.lowerWidth,
            Dp = pp.height,
            ap = pp.x,
            Bp = pp.y;
          return Zp.createElement(qp.c, {
            canBegin: zp > 0,
            from: "0px ".concat(-1 === zp ? 1 : zp, "px"),
            to: "".concat(zp, "px 0px"),
            attributeName: "strokeDasharray",
            vl: Vp,
            duration: dp,
            easing: ip
          }, Zp.createElement("path", Up({}, (0, Cp.d)(op, !0), {
            className: Ap,
            d: Rp(ap, Bp, Tp, Op, Dp),
            ref: gp
          })))
        })) : Zp.createElement("g", null, Zp.createElement("path", Up({}, (0, Cp.d)(op, !0), {
          className: Ap,
          d: Rp(Dp, ap, Bp, Ip, lp)
        })))
      },
      yp = gp(8917),
      sp = gp(8584),
      Jp = gp(8667),
      Lp = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function kp(pp) {
      return kp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, kp(pp)
    }

    function Mp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function np(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Xp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? np(Object(gp), !0).forEach((function(op) {
          mp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : np(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function mp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != kp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != kp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == kp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Wp(pp, op) {
      return Xp(Xp({}, op), pp)
    }

    function cp(pp) {
      var op = pp.shapeType,
        gp = pp.elementProps;
      switch (op) {
        case "rectangle":
          return Zp.createElement(bp.c, gp);
        case "trapezoid":
          return Zp.createElement(Ap, gp);
        case "sector":
          return Zp.createElement(yp.c, gp);
        case "symbols":
          if (function(pp) {
              return "symbols" === pp
            }(op)) return Zp.createElement(Jp.b, gp);
          break;
        default:
          return null
      }
    }

    function Gp(pp) {
      var op, gp = pp.option,
        Tp = pp.shapeType,
        Op = pp.propTransformer,
        ap = void 0 === Op ? Wp : Op,
        Ip = pp.activeClassName,
        lp = void 0 === Ip ? "recharts-active-shape" : Ip,
        bp = pp.isActive,
        jp = Mp(pp, Lp);
      if ((0, Zp.isValidElement)(gp)) op = (0, Zp.cloneElement)(gp, Xp(Xp({}, jp), function(pp) {
        return (0, Zp.isValidElement)(pp) ? pp.props : pp
      }(gp)));
      else if (zp()(gp)) op = gp(jp);
      else if (Dp()(gp) && !Bp()(gp)) {
        var qp = ap(gp, jp);
        op = Zp.createElement(cp, {
          shapeType: Tp,
          elementProps: qp
        })
      } else {
        var Cp = jp;
        op = Zp.createElement(cp, {
          shapeType: Tp,
          elementProps: Cp
        })
      }
      return bp ? Zp.createElement(sp.b, {
        className: lp
      }, op) : op
    }

    function wp(pp, op) {
      return null != op && "trapezoids" in pp.props
    }

    function Pp(pp, op) {
      return null != op && "sectors" in pp.props
    }

    function Hp(pp, op) {
      return null != op && "points" in pp.props
    }

    function Yp(pp, op) {
      var gp, Zp, Tp = pp.x === (null === op || void 0 === op || null === (gp = op.labelViewBox) || void 0 === gp ? void 0 : gp.x) || pp.x === op.x,
        zp = pp.y === (null === op || void 0 === op || null === (Zp = op.labelViewBox) || void 0 === Zp ? void 0 : Zp.y) || pp.y === op.y;
      return Tp && zp
    }

    function xp(pp, op) {
      var gp = pp.endAngle === op.endAngle,
        Zp = pp.startAngle === op.startAngle;
      return gp && Zp
    }

    function Qp(pp, op) {
      var gp = pp.x === op.x,
        Zp = pp.y === op.y,
        Tp = pp.z === op.z;
      return gp && Zp && Tp
    }

    function Ep(pp) {
      var op = pp.activeTooltipItem,
        gp = pp.graphicalItem,
        Zp = pp.itemData,
        Tp = function(pp, op) {
          var gp;
          return wp(pp, op) ? gp = "trapezoids" : Pp(pp, op) ? gp = "sectors" : Hp(pp, op) && (gp = "points"), gp
        }(gp, op),
        zp = function(pp, op) {
          var gp, Zp;
          return wp(pp, op) ? null === (gp = op.tooltipPayload) || void 0 === gp || null === (gp = gp[0]) || void 0 === gp || null === (gp = gp.payload) || void 0 === gp ? void 0 : gp.payload : Pp(pp, op) ? null === (Zp = op.tooltipPayload) || void 0 === Zp || null === (Zp = Zp[0]) || void 0 === Zp || null === (Zp = Zp.payload) || void 0 === Zp ? void 0 : Zp.payload : Hp(pp, op) ? op.payload : {}
        }(gp, op),
        Op = Zp.filter((function(pp, Zp) {
          var Op = lp()(zp, pp),
            Dp = gp.props[Tp].filter((function(pp) {
              var Zp = function(pp, op) {
                var gp;
                return wp(pp, op) ? gp = Yp : Pp(pp, op) ? gp = xp : Hp(pp, op) && (gp = Qp), gp
              }(gp, op);
              return Zp(pp, op)
            })),
            ap = gp.props[Tp].indexOf(Dp[Dp.length - 1]);
          return Op && Zp === ap
        }));
      return Zp.indexOf(Op[Op.length - 1])
    }
  },
  8845: (pp, op, gp) => {
    gp.d(op, {
      e: () => vp,
      f: () => Up,
      i: () => Sp,
      l: () => dp,
      o: () => rp
    });
    var Zp = gp(8849),
      Tp = gp.n(Zp),
      zp = gp(8865),
      Op = gp.n(zp),
      Dp = gp(8758),
      ap = gp(8053),
      Bp = gp(7775),
      Ip = gp(8882);

    function lp(pp) {
      return lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, lp(pp)
    }

    function bp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, ip(Zp.key), Zp)
      }
    }

    function jp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function qp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? jp(Object(gp), !0).forEach((function(op) {
          Cp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : jp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Cp(pp, op, gp) {
      return (op = ip(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function ip(pp) {
      var op = function(pp, op) {
        if ("object" != lp(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != lp(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == lp(op) ? op : op + ""
    }
    var Up = function(pp, op, gp, Zp, Tp) {
        var zp = pp.width,
          Op = pp.height,
          lp = pp.layout,
          bp = pp.children,
          jp = Object.keys(op),
          ip = {
            left: gp.left,
            leftMirror: gp.left,
            right: zp - gp.right,
            rightMirror: zp - gp.right,
            top: gp.top,
            topMirror: gp.top,
            bottom: Op - gp.bottom,
            bottomMirror: Op - gp.bottom
          },
          Up = !!(0, ap.k)(bp, Ip.c);
        return jp.reduce((function(zp, Op) {
          var ap, Ip, bp, jp, rp, dp = op[Op],
            Vp = dp.orientation,
            vp = dp.domain,
            Sp = dp.padding,
            Rp = void 0 === Sp ? {} : Sp,
            Fp = dp.mirror,
            Ap = dp.reversed,
            yp = "".concat(Vp).concat(Fp ? "Mirror" : "");
          if ("number" === dp.type && ("gap" === dp.padding || "no-gap" === dp.padding)) {
            var sp = vp[1] - vp[0],
              Jp = 1 / 0,
              Lp = dp.categoricalDomain.sort(Bp.d);
            if (Lp.forEach((function(pp, op) {
                op > 0 && (Jp = Math.min((pp || 0) - (Lp[op - 1] || 0), Jp))
              })), Number.isFinite(Jp)) {
              var kp = Jp / sp,
                Mp = "vertical" === dp.layout ? gp.height : gp.width;
              if ("gap" === dp.padding && (ap = kp * Mp / 2), "no-gap" === dp.padding) {
                var np = (0, Bp.o)(pp.barCategoryGap, kp * Mp),
                  Xp = kp * Mp / 2;
                ap = Xp - np - (Xp - np) / Mp * np
              }
            }
          }
          Ip = "xAxis" === Zp ? [gp.left + (Rp.left || 0) + (ap || 0), gp.left + gp.width - (Rp.right || 0) - (ap || 0)] : "yAxis" === Zp ? "horizontal" === lp ? [gp.top + gp.height - (Rp.bottom || 0), gp.top + (Rp.top || 0)] : [gp.top + (Rp.top || 0) + (ap || 0), gp.top + gp.height - (Rp.bottom || 0) - (ap || 0)] : dp.range, Ap && (Ip = [Ip[1], Ip[0]]);
          var mp = (0, Dp.nb)(dp, Tp, Up),
            Wp = mp.scale,
            cp = mp.realScaleType;
          Wp.domain(vp).range(Ip), (0, Dp.j)(Wp);
          var Gp = (0, Dp.X)(Wp, qp(qp({}, dp), {}, {
            realScaleType: cp
          }));
          "xAxis" === Zp ? (rp = "top" === Vp && !Fp || "bottom" === Vp && Fp, bp = gp.left, jp = ip[yp] - rp * dp.height) : "yAxis" === Zp && (rp = "left" === Vp && !Fp || "right" === Vp && Fp, bp = ip[yp] - rp * dp.width, jp = gp.top);
          var wp = qp(qp(qp({}, dp), Gp), {}, {
            realScaleType: cp,
            x: bp,
            y: jp,
            scale: Wp,
            width: "xAxis" === Zp ? gp.width : dp.width,
            height: "yAxis" === Zp ? gp.height : dp.height
          });
          return wp.bandSize = (0, Dp.s)(wp, Gp), dp.hide || "xAxis" !== Zp ? dp.hide || (ip[yp] += (rp ? -1 : 1) * wp.width) : ip[yp] += (rp ? -1 : 1) * wp.height, qp(qp({}, zp), {}, Cp({}, Op, wp))
        }), {})
      },
      rp = function(pp, op) {
        var gp = pp.x,
          Zp = pp.y,
          Tp = op.x,
          zp = op.y;
        return {
          x: Math.min(gp, Tp),
          y: Math.min(Zp, zp),
          width: Math.abs(Tp - gp),
          height: Math.abs(zp - Zp)
        }
      },
      dp = function(pp) {
        var op = pp.x1,
          gp = pp.y1,
          Zp = pp.x2,
          Tp = pp.y2;
        return rp({
          x: op,
          y: gp
        }, {
          x: Zp,
          y: Tp
        })
      },
      Vp = function() {
        function pp(op) {
          ! function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, pp), this.scale = op
        }
        return op = pp, gp = [{
          key: "domain",
          get: function() {
            return this.scale.domain
          }
        }, {
          key: "range",
          get: function() {
            return this.scale.range
          }
        }, {
          key: "rangeMin",
          get: function() {
            return this.range()[0]
          }
        }, {
          key: "rangeMax",
          get: function() {
            return this.range()[1]
          }
        }, {
          key: "bandwidth",
          get: function() {
            return this.scale.bandwidth
          }
        }, {
          key: "apply",
          value: function(pp) {
            var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              gp = op.bandAware,
              Zp = op.position;
            if (void 0 !== pp) {
              if (Zp) switch (Zp) {
                case "start":
                default:
                  return this.scale(pp);
                case "middle":
                  var Tp = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(pp) + Tp;
                case "end":
                  var zp = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(pp) + zp
              }
              if (gp) {
                var Op = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(pp) + Op
              }
              return this.scale(pp)
            }
          }
        }, {
          key: "isInRange",
          value: function(pp) {
            var op = this.range(),
              gp = op[0],
              Zp = op[op.length - 1];
            return gp <= Zp ? pp >= gp && pp <= Zp : pp >= Zp && pp <= gp
          }
        }], Zp = [{
          key: "create",
          value: function(op) {
            return new pp(op)
          }
        }], gp && bp(op.prototype, gp), Zp && bp(op, Zp), Object.defineProperty(op, "prototype", {
          writable: !1
        }), op;
        var op, gp, Zp
      }();
    Cp(Vp, "EPS", 1e-4);
    var vp = function(pp) {
      var op = Object.keys(pp).reduce((function(op, gp) {
        return qp(qp({}, op), {}, Cp({}, gp, Vp.create(pp[gp])))
      }), {});
      return qp(qp({}, op), {}, {
        apply: function(pp) {
          var gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Zp = gp.bandAware,
            zp = gp.position;
          return Tp()(pp, (function(pp, gp) {
            return op[gp].apply(pp, {
              bandAware: Zp,
              position: zp
            })
          }))
        },
        isInRange: function(pp) {
          return Op()(pp, (function(pp, gp) {
            return op[gp].isInRange(pp)
          }))
        }
      })
    };
    var Sp = function(pp) {
      var op = pp.width,
        gp = pp.height,
        Zp = function(pp) {
          return (pp % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        Tp = Zp * Math.PI / 180,
        zp = Math.atan(gp / op),
        Op = Tp > zp && Tp < Math.PI - zp ? gp / Math.sin(Tp) : op / Math.cos(Tp);
      return Math.abs(Op)
    }
  },
  8758: (pp, op, gp) => {
    gp.d(op, {
      c: () => mO,
      g: () => kO,
      j: () => EO,
      m: () => YO,
      o: () => hO,
      s: () => aD,
      w: () => XO,
      y: () => nO,
      C: () => gD,
      E: () => oD,
      G: () => pD,
      K: () => PO,
      M: () => LO,
      N: () => GO,
      O: () => TD,
      P: () => MO,
      Q: () => KO,
      S: () => ZD,
      T: () => HO,
      X: () => NO,
      Z: () => ID,
      _: () => JO,
      bb: () => wO,
      fb: () => BD,
      jb: () => cO,
      nb: () => xO,
      pb: () => DD,
      sb: () => tO
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      scaleBand: () => Tp.b,
      scaleDiverging: () => lz,
      scaleDivergingLog: () => bz,
      scaleDivergingPow: () => qz,
      scaleDivergingSqrt: () => Cz,
      scaleDivergingSymlog: () => jz,
      scaleIdentity: () => Ko,
      scaleImplicit: () => bg.f,
      scaleLinear: () => fo,
      scaleLog: () => Dg,
      scaleOrdinal: () => bg.b,
      scalePoint: () => Tp.f,
      scalePow: () => Ug,
      scaleQuantile: () => Lg,
      scaleQuantize: () => kg,
      scaleRadial: () => Vg,
      scaleSequential: () => Tz,
      scaleSequentialLog: () => zz,
      scaleSequentialPow: () => Dz,
      scaleSequentialQuantile: () => Bz,
      scaleSequentialSqrt: () => az,
      scaleSequentialSymlog: () => Oz,
      scaleSqrt: () => rg,
      scaleSymlog: () => lg,
      scaleThreshold: () => Mg,
      scaleTime: () => pz,
      scaleUtc: () => oz,
      tickFormat: () => to
    });
    var Tp = gp(8761);
    const zp = Math.sqrt(50),
      Op = Math.sqrt(10),
      Dp = Math.sqrt(2);

    function ap(pp, op, gp) {
      const Zp = (op - pp) / Math.max(0, gp),
        Tp = Math.floor(Math.log10(Zp)),
        Bp = Zp / Math.pow(10, Tp),
        Ip = Bp >= zp ? 10 : Bp >= Op ? 5 : Bp >= Dp ? 2 : 1;
      let lp, bp, jp;
      return Tp < 0 ? (jp = Math.pow(10, -Tp) / Ip, lp = Math.round(pp * jp), bp = Math.round(op * jp), lp / jp < pp && ++lp, bp / jp > op && --bp, jp = -jp) : (jp = Math.pow(10, Tp) * Ip, lp = Math.round(pp / jp), bp = Math.round(op / jp), lp * jp < pp && ++lp, bp * jp > op && --bp), bp < lp && .5 <= gp && gp < 2 ? ap(pp, op, 2 * gp) : [lp, bp, jp]
    }

    function Bp(pp, op, gp) {
      if (!((gp = +gp) > 0)) return [];
      if ((pp = +pp) === (op = +op)) return [pp];
      const Zp = op < pp,
        [Tp, zp, Op] = Zp ? ap(op, pp, gp) : ap(pp, op, gp);
      if (!(zp >= Tp)) return [];
      const Dp = zp - Tp + 1,
        Bp = new Array(Dp);
      if (Zp)
        if (Op < 0)
          for (let ap = 0; ap < Dp; ++ap) Bp[ap] = (zp - ap) / -Op;
        else
          for (let ap = 0; ap < Dp; ++ap) Bp[ap] = (zp - ap) * Op;
      else if (Op < 0)
        for (let ap = 0; ap < Dp; ++ap) Bp[ap] = (Tp + ap) / -Op;
      else
        for (let ap = 0; ap < Dp; ++ap) Bp[ap] = (Tp + ap) * Op;
      return Bp
    }

    function Ip(pp, op, gp) {
      return ap(pp = +pp, op = +op, gp = +gp)[2]
    }

    function lp(pp, op, gp) {
      gp = +gp;
      const Zp = (op = +op) < (pp = +pp),
        Tp = Zp ? Ip(op, pp, gp) : Ip(pp, op, gp);
      return (Zp ? -1 : 1) * (Tp < 0 ? 1 / -Tp : Tp)
    }

    function bp(pp, op) {
      return null == pp || null == op ? NaN : pp < op ? -1 : pp > op ? 1 : pp >= op ? 0 : NaN
    }

    function jp(pp, op) {
      return null == pp || null == op ? NaN : op < pp ? -1 : op > pp ? 1 : op >= pp ? 0 : NaN
    }

    function qp(pp) {
      let op, gp, Zp;

      function Tp(pp, Zp) {
        let Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.length;
        if (Tp < zp) {
          if (0 !== op(Zp, Zp)) return zp;
          do {
            const op = Tp + zp >>> 1;
            gp(pp[op], Zp) < 0 ? Tp = op + 1 : zp = op
          } while (Tp < zp)
        }
        return Tp
      }
      return 2 !== pp.length ? (op = bp, gp = (op, gp) => bp(pp(op), gp), Zp = (op, gp) => pp(op) - gp) : (op = pp === bp || pp === jp ? pp : Cp, gp = pp, Zp = pp), {
        left: Tp,
        center: function(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const zp = Tp(pp, op, gp, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.length) - 1);
          return zp > gp && Zp(pp[zp - 1], op) > -Zp(pp[zp], op) ? zp - 1 : zp
        },
        right: function(pp, Zp) {
          let Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.length;
          if (Tp < zp) {
            if (0 !== op(Zp, Zp)) return zp;
            do {
              const op = Tp + zp >>> 1;
              gp(pp[op], Zp) <= 0 ? Tp = op + 1 : zp = op
            } while (Tp < zp)
          }
          return Tp
        }
      }
    }

    function Cp() {
      return 0
    }

    function ip(pp) {
      return null === pp ? NaN : +pp
    }
    const Up = qp(bp),
      rp = Up.right,
      dp = (Up.left, qp(ip).center, rp);

    function Vp(pp, op, gp) {
      pp.prototype = op.prototype = gp, gp.constructor = pp
    }

    function vp(pp, op) {
      var gp = Object.create(pp.prototype);
      for (var Zp in op) gp[Zp] = op[Zp];
      return gp
    }

    function Sp() {}
    var Rp = .7,
      Fp = 1 / Rp,
      Ap = "\\s*([+-]?\\d+)\\s*",
      yp = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      sp = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      Jp = /^#([0-9a-f]{3,8})$/,
      Lp = new RegExp(`^rgb\\(${Ap},${Ap},${Ap}\\)$`),
      kp = new RegExp(`^rgb\\(${sp},${sp},${sp}\\)$`),
      Mp = new RegExp(`^rgba\\(${Ap},${Ap},${Ap},${yp}\\)$`),
      np = new RegExp(`^rgba\\(${sp},${sp},${sp},${yp}\\)$`),
      Xp = new RegExp(`^hsl\\(${yp},${sp},${sp}\\)$`),
      mp = new RegExp(`^hsla\\(${yp},${sp},${sp},${yp}\\)$`),
      Wp = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
      };

    function cp() {
      return this.rgb().formatHex()
    }

    function Gp() {
      return this.rgb().formatRgb()
    }

    function wp(pp) {
      var op, gp;
      return pp = (pp + "").trim().toLowerCase(), (op = Jp.exec(pp)) ? (gp = op[1].length, op = parseInt(op[1], 16), 6 === gp ? Pp(op) : 3 === gp ? new xp(op >> 8 & 15 | op >> 4 & 240, op >> 4 & 15 | 240 & op, (15 & op) << 4 | 15 & op, 1) : 8 === gp ? Hp(op >> 24 & 255, op >> 16 & 255, op >> 8 & 255, (255 & op) / 255) : 4 === gp ? Hp(op >> 12 & 15 | op >> 8 & 240, op >> 8 & 15 | op >> 4 & 240, op >> 4 & 15 | 240 & op, ((15 & op) << 4 | 15 & op) / 255) : null) : (op = Lp.exec(pp)) ? new xp(op[1], op[2], op[3], 1) : (op = kp.exec(pp)) ? new xp(255 * op[1] / 100, 255 * op[2] / 100, 255 * op[3] / 100, 1) : (op = Mp.exec(pp)) ? Hp(op[1], op[2], op[3], op[4]) : (op = np.exec(pp)) ? Hp(255 * op[1] / 100, 255 * op[2] / 100, 255 * op[3] / 100, op[4]) : (op = Xp.exec(pp)) ? fp(op[1], op[2] / 100, op[3] / 100, 1) : (op = mp.exec(pp)) ? fp(op[1], op[2] / 100, op[3] / 100, op[4]) : Wp.hasOwnProperty(pp) ? Pp(Wp[pp]) : "transparent" === pp ? new xp(NaN, NaN, NaN, 0) : null
    }

    function Pp(pp) {
      return new xp(pp >> 16 & 255, pp >> 8 & 255, 255 & pp, 1)
    }

    function Hp(pp, op, gp, Zp) {
      return Zp <= 0 && (pp = op = gp = NaN), new xp(pp, op, gp, Zp)
    }

    function Yp(pp, op, gp, Zp) {
      return 1 === arguments.length ? ((Tp = pp) instanceof Sp || (Tp = wp(Tp)), Tp ? new xp((Tp = Tp.rgb()).r, Tp.g, Tp.b, Tp.opacity) : new xp) : new xp(pp, op, gp, null == Zp ? 1 : Zp);
      var Tp
    }

    function xp(pp, op, gp, Zp) {
      this.r = +pp, this.g = +op, this.b = +gp, this.opacity = +Zp
    }

    function Qp() {
      return `#${ep(this.r)}${ep(this.g)}${ep(this.b)}`
    }

    function Ep() {
      const pp = hp(this.opacity);
      return `${1===pp?"rgb(":"rgba("}${tp(this.r)}, ${tp(this.g)}, ${tp(this.b)}${1===pp?")":`, ${pp})`}`
    }

    function hp(pp) {
      return isNaN(pp) ? 1 : Math.max(0, Math.min(1, pp))
    }

    function tp(pp) {
      return Math.max(0, Math.min(255, Math.round(pp) || 0))
    }

    function ep(pp) {
      return ((pp = tp(pp)) < 16 ? "0" : "") + pp.toString(16)
    }

    function fp(pp, op, gp, Zp) {
      return Zp <= 0 ? pp = op = gp = NaN : gp <= 0 || gp >= 1 ? pp = op = NaN : op <= 0 && (pp = NaN), new Np(pp, op, gp, Zp)
    }

    function Kp(pp) {
      if (pp instanceof Np) return new Np(pp.h, pp.s, pp.l, pp.opacity);
      if (pp instanceof Sp || (pp = wp(pp)), !pp) return new Np;
      if (pp instanceof Np) return pp;
      var op = (pp = pp.rgb()).r / 255,
        gp = pp.g / 255,
        Zp = pp.b / 255,
        Tp = Math.min(op, gp, Zp),
        zp = Math.max(op, gp, Zp),
        Op = NaN,
        Dp = zp - Tp,
        ap = (zp + Tp) / 2;
      return Dp ? (Op = op === zp ? (gp - Zp) / Dp + 6 * (gp < Zp) : gp === zp ? (Zp - op) / Dp + 2 : (op - gp) / Dp + 4, Dp /= ap < .5 ? zp + Tp : 2 - zp - Tp, Op *= 60) : Dp = ap > 0 && ap < 1 ? 0 : Op, new Np(Op, Dp, ap, pp.opacity)
    }

    function Np(pp, op, gp, Zp) {
      this.h = +pp, this.s = +op, this.l = +gp, this.opacity = +Zp
    }

    function po(pp) {
      return (pp = (pp || 0) % 360) < 0 ? pp + 360 : pp
    }

    function oo(pp) {
      return Math.max(0, Math.min(1, pp || 0))
    }

    function go(pp, op, gp) {
      return 255 * (pp < 60 ? op + (gp - op) * pp / 60 : pp < 180 ? gp : pp < 240 ? op + (gp - op) * (240 - pp) / 60 : op)
    }

    function Zo(pp, op, gp, Zp, Tp) {
      var zp = pp * pp,
        Op = zp * pp;
      return ((1 - 3 * pp + 3 * zp - Op) * op + (4 - 6 * zp + 3 * Op) * gp + (1 + 3 * pp + 3 * zp - 3 * Op) * Zp + Op * Tp) / 6
    }
    Vp(Sp, wp, {
      copy(pp) {
        return Object.assign(new this.constructor, this, pp)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: cp,
      formatHex: cp,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Kp(this).formatHsl()
      },
      formatRgb: Gp,
      toString: Gp
    }), Vp(xp, Yp, vp(Sp, {
      brighter(pp) {
        return pp = null == pp ? Fp : Math.pow(Fp, pp), new xp(this.r * pp, this.g * pp, this.b * pp, this.opacity)
      },
      darker(pp) {
        return pp = null == pp ? Rp : Math.pow(Rp, pp), new xp(this.r * pp, this.g * pp, this.b * pp, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new xp(tp(this.r), tp(this.g), tp(this.b), hp(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Qp,
      formatHex: Qp,
      formatHex8: function() {
        return `#${ep(this.r)}${ep(this.g)}${ep(this.b)}${ep(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Ep,
      toString: Ep
    })), Vp(Np, (function(pp, op, gp, Zp) {
      return 1 === arguments.length ? Kp(pp) : new Np(pp, op, gp, null == Zp ? 1 : Zp)
    }), vp(Sp, {
      brighter(pp) {
        return pp = null == pp ? Fp : Math.pow(Fp, pp), new Np(this.h, this.s, this.l * pp, this.opacity)
      },
      darker(pp) {
        return pp = null == pp ? Rp : Math.pow(Rp, pp), new Np(this.h, this.s, this.l * pp, this.opacity)
      },
      rgb() {
        var pp = this.h % 360 + 360 * (this.h < 0),
          op = isNaN(pp) || isNaN(this.s) ? 0 : this.s,
          gp = this.l,
          Zp = gp + (gp < .5 ? gp : 1 - gp) * op,
          Tp = 2 * gp - Zp;
        return new xp(go(pp >= 240 ? pp - 240 : pp + 120, Tp, Zp), go(pp, Tp, Zp), go(pp < 120 ? pp + 240 : pp - 120, Tp, Zp), this.opacity)
      },
      clamp() {
        return new Np(po(this.h), oo(this.s), oo(this.l), hp(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const pp = hp(this.opacity);
        return `${1===pp?"hsl(":"hsla("}${po(this.h)}, ${100*oo(this.s)}%, ${100*oo(this.l)}%${1===pp?")":`, ${pp})`}`
      }
    }));
    const To = pp => () => pp;

    function zo(pp, op) {
      return function(gp) {
        return pp + gp * op
      }
    }

    function Oo(pp) {
      return 1 === (pp = +pp) ? Do : function(op, gp) {
        return gp - op ? function(pp, op, gp) {
          return pp = Math.pow(pp, gp), op = Math.pow(op, gp) - pp, gp = 1 / gp,
            function(Zp) {
              return Math.pow(pp + Zp * op, gp)
            }
        }(op, gp, pp) : To(isNaN(op) ? gp : op)
      }
    }

    function Do(pp, op) {
      var gp = op - pp;
      return gp ? zo(pp, gp) : To(isNaN(pp) ? op : pp)
    }
    const ao = function pp(op) {
      var gp = Oo(op);

      function Zp(pp, op) {
        var Zp = gp((pp = Yp(pp)).r, (op = Yp(op)).r),
          Tp = gp(pp.g, op.g),
          zp = gp(pp.b, op.b),
          Op = Do(pp.opacity, op.opacity);
        return function(op) {
          return pp.r = Zp(op), pp.g = Tp(op), pp.b = zp(op), pp.opacity = Op(op), pp + ""
        }
      }
      return Zp.gamma = pp, Zp
    }(1);

    function Bo(pp) {
      return function(op) {
        var gp, Zp, Tp = op.length,
          zp = new Array(Tp),
          Op = new Array(Tp),
          Dp = new Array(Tp);
        for (gp = 0; gp < Tp; ++gp) Zp = Yp(op[gp]), zp[gp] = Zp.r || 0, Op[gp] = Zp.g || 0, Dp[gp] = Zp.b || 0;
        return zp = pp(zp), Op = pp(Op), Dp = pp(Dp), Zp.opacity = 1,
          function(pp) {
            return Zp.r = zp(pp), Zp.g = Op(pp), Zp.b = Dp(pp), Zp + ""
          }
      }
    }
    Bo((function(pp) {
      var op = pp.length - 1;
      return function(gp) {
        var Zp = gp <= 0 ? gp = 0 : gp >= 1 ? (gp = 1, op - 1) : Math.floor(gp * op),
          Tp = pp[Zp],
          zp = pp[Zp + 1],
          Op = Zp > 0 ? pp[Zp - 1] : 2 * Tp - zp,
          Dp = Zp < op - 1 ? pp[Zp + 2] : 2 * zp - Tp;
        return Zo((gp - Zp / op) * op, Op, Tp, zp, Dp)
      }
    })), Bo((function(pp) {
      var op = pp.length;
      return function(gp) {
        var Zp = Math.floor(((gp %= 1) < 0 ? ++gp : gp) * op),
          Tp = pp[(Zp + op - 1) % op],
          zp = pp[Zp % op],
          Op = pp[(Zp + 1) % op],
          Dp = pp[(Zp + 2) % op];
        return Zo((gp - Zp / op) * op, Tp, zp, Op, Dp)
      }
    }));

    function Io(pp, op) {
      var gp, Zp = op ? op.length : 0,
        Tp = pp ? Math.min(Zp, pp.length) : 0,
        zp = new Array(Tp),
        Op = new Array(Zp);
      for (gp = 0; gp < Tp; ++gp) zp[gp] = Vo(pp[gp], op[gp]);
      for (; gp < Zp; ++gp) Op[gp] = op[gp];
      return function(pp) {
        for (gp = 0; gp < Tp; ++gp) Op[gp] = zp[gp](pp);
        return Op
      }
    }

    function bo(pp, op) {
      var gp = new Date;
      return pp = +pp, op = +op,
        function(Zp) {
          return gp.setTime(pp * (1 - Zp) + op * Zp), gp
        }
    }

    function jo(pp, op) {
      return pp = +pp, op = +op,
        function(gp) {
          return pp * (1 - gp) + op * gp
        }
    }

    function qo(pp, op) {
      var gp, Zp = {},
        Tp = {};
      for (gp in null !== pp && "object" === typeof pp || (pp = {}), null !== op && "object" === typeof op || (op = {}), op) gp in pp ? Zp[gp] = Vo(pp[gp], op[gp]) : Tp[gp] = op[gp];
      return function(pp) {
        for (gp in Zp) Tp[gp] = Zp[gp](pp);
        return Tp
      }
    }
    var Co = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      io = new RegExp(Co.source, "g");

    function Uo(pp, op) {
      var gp, Zp, Tp, zp = Co.lastIndex = io.lastIndex = 0,
        Op = -1,
        Dp = [],
        ap = [];
      for (pp += "", op += "";
        (gp = Co.exec(pp)) && (Zp = io.exec(op));)(Tp = Zp.index) > zp && (Tp = op.slice(zp, Tp), Dp[Op] ? Dp[Op] += Tp : Dp[++Op] = Tp), (gp = gp[0]) === (Zp = Zp[0]) ? Dp[Op] ? Dp[Op] += Zp : Dp[++Op] = Zp : (Dp[++Op] = null, ap.push({
        i: Op,
        x: jo(gp, Zp)
      })), zp = io.lastIndex;
      return zp < op.length && (Tp = op.slice(zp), Dp[Op] ? Dp[Op] += Tp : Dp[++Op] = Tp), Dp.length < 2 ? ap[0] ? function(pp) {
        return function(op) {
          return pp(op) + ""
        }
      }(ap[0].x) : function(pp) {
        return function() {
          return pp
        }
      }(op) : (op = ap.length, function(pp) {
        for (var gp, Zp = 0; Zp < op; ++Zp) Dp[(gp = ap[Zp]).i] = gp.x(pp);
        return Dp.join("")
      })
    }

    function ro(pp, op) {
      op || (op = []);
      var gp, Zp = pp ? Math.min(op.length, pp.length) : 0,
        Tp = op.slice();
      return function(zp) {
        for (gp = 0; gp < Zp; ++gp) Tp[gp] = pp[gp] * (1 - zp) + op[gp] * zp;
        return Tp
      }
    }

    function Vo(pp, op) {
      var gp, Zp, Tp = typeof op;
      return null == op || "boolean" === Tp ? To(op) : ("number" === Tp ? jo : "string" === Tp ? (gp = wp(op)) ? (op = gp, ao) : Uo : op instanceof wp ? ao : op instanceof Date ? bo : (Zp = op, !ArrayBuffer.isView(Zp) || Zp instanceof DataView ? Array.isArray(op) ? Io : "function" !== typeof op.valueOf && "function" !== typeof op.toString || isNaN(op) ? qo : jo : ro))(pp, op)
    }

    function vo(pp, op) {
      return pp = +pp, op = +op,
        function(gp) {
          return Math.round(pp * (1 - gp) + op * gp)
        }
    }

    function So(pp) {
      return +pp
    }
    var Ro = [0, 1];

    function Fo(pp) {
      return pp
    }

    function Ao(pp, op) {
      return (op -= pp = +pp) ? function(gp) {
        return (gp - pp) / op
      } : (gp = isNaN(op) ? NaN : .5, function() {
        return gp
      });
      var gp
    }

    function yo(pp, op, gp) {
      var Zp = pp[0],
        Tp = pp[1],
        zp = op[0],
        Op = op[1];
      return Tp < Zp ? (Zp = Ao(Tp, Zp), zp = gp(Op, zp)) : (Zp = Ao(Zp, Tp), zp = gp(zp, Op)),
        function(pp) {
          return zp(Zp(pp))
        }
    }

    function so(pp, op, gp) {
      var Zp = Math.min(pp.length, op.length) - 1,
        Tp = new Array(Zp),
        zp = new Array(Zp),
        Op = -1;
      for (pp[Zp] < pp[0] && (pp = pp.slice().reverse(), op = op.slice().reverse()); ++Op < Zp;) Tp[Op] = Ao(pp[Op], pp[Op + 1]), zp[Op] = gp(op[Op], op[Op + 1]);
      return function(op) {
        var gp = dp(pp, op, 1, Zp) - 1;
        return zp[gp](Tp[gp](op))
      }
    }

    function Jo(pp, op) {
      return op.domain(pp.domain()).range(pp.range()).interpolate(pp.interpolate()).clamp(pp.clamp()).unknown(pp.unknown())
    }

    function Lo() {
      var pp, op, gp, Zp, Tp, zp, Op = Ro,
        Dp = Ro,
        ap = Vo,
        Bp = Fo;

      function Ip() {
        var pp = Math.min(Op.length, Dp.length);
        return Bp !== Fo && (Bp = function(pp, op) {
          var gp;
          return pp > op && (gp = pp, pp = op, op = gp),
            function(gp) {
              return Math.max(pp, Math.min(op, gp))
            }
        }(Op[0], Op[pp - 1])), Zp = pp > 2 ? so : yo, Tp = zp = null, lp
      }

      function lp(op) {
        return null == op || isNaN(op = +op) ? gp : (Tp || (Tp = Zp(Op.map(pp), Dp, ap)))(pp(Bp(op)))
      }
      return lp.invert = function(gp) {
          return Bp(op((zp || (zp = Zp(Dp, Op.map(pp), jo)))(gp)))
        }, lp.domain = function(pp) {
          return arguments.length ? (Op = Array.from(pp, So), Ip()) : Op.slice()
        }, lp.range = function(pp) {
          return arguments.length ? (Dp = Array.from(pp), Ip()) : Dp.slice()
        }, lp.rangeRound = function(pp) {
          return Dp = Array.from(pp), ap = vo, Ip()
        }, lp.clamp = function(pp) {
          return arguments.length ? (Bp = !!pp || Fo, Ip()) : Bp !== Fo
        }, lp.interpolate = function(pp) {
          return arguments.length ? (ap = pp, Ip()) : ap
        }, lp.unknown = function(pp) {
          return arguments.length ? (gp = pp, lp) : gp
        },
        function(gp, Zp) {
          return pp = gp, op = Zp, Ip()
        }
    }

    function ko() {
      return Lo()(Fo, Fo)
    }
    var Mo, no = gp(8770),
      Xo = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function mo(pp) {
      if (!(op = Xo.exec(pp))) throw new Error("invalid format: " + pp);
      var op;
      return new Wo({
        fill: op[1],
        align: op[2],
        sign: op[3],
        symbol: op[4],
        zero: op[5],
        width: op[6],
        comma: op[7],
        precision: op[8] && op[8].slice(1),
        trim: op[9],
        type: op[10]
      })
    }

    function Wo(pp) {
      this.fill = void 0 === pp.fill ? " " : pp.fill + "", this.align = void 0 === pp.align ? ">" : pp.align + "", this.sign = void 0 === pp.sign ? "-" : pp.sign + "", this.symbol = void 0 === pp.symbol ? "" : pp.symbol + "", this.zero = !!pp.zero, this.width = void 0 === pp.width ? void 0 : +pp.width, this.comma = !!pp.comma, this.precision = void 0 === pp.precision ? void 0 : +pp.precision, this.trim = !!pp.trim, this.type = void 0 === pp.type ? "" : pp.type + ""
    }

    function co(pp, op) {
      if (!isFinite(pp) || 0 === pp) return null;
      var gp = (pp = op ? pp.toExponential(op - 1) : pp.toExponential()).indexOf("e"),
        Zp = pp.slice(0, gp);
      return [Zp.length > 1 ? Zp[0] + Zp.slice(2) : Zp, +pp.slice(gp + 1)]
    }

    function Go(pp) {
      return (pp = co(Math.abs(pp))) ? pp[1] : NaN
    }

    function wo(pp, op) {
      var gp = co(pp, op);
      if (!gp) return pp + "";
      var Zp = gp[0],
        Tp = gp[1];
      return Tp < 0 ? "0." + new Array(-Tp).join("0") + Zp : Zp.length > Tp + 1 ? Zp.slice(0, Tp + 1) + "." + Zp.slice(Tp + 1) : Zp + new Array(Tp - Zp.length + 2).join("0")
    }
    mo.prototype = Wo.prototype, Wo.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Po = {
      "%": (pp, op) => (100 * pp).toFixed(op),
      b: pp => Math.round(pp).toString(2),
      c: pp => pp + "",
      d: function(pp) {
        return Math.abs(pp = Math.round(pp)) >= 1e21 ? pp.toLocaleString("en").replace(/,/g, "") : pp.toString(10)
      },
      e: (pp, op) => pp.toExponential(op),
      f: (pp, op) => pp.toFixed(op),
      g: (pp, op) => pp.toPrecision(op),
      o: pp => Math.round(pp).toString(8),
      p: (pp, op) => wo(100 * pp, op),
      r: wo,
      s: function(pp, op) {
        var gp = co(pp, op);
        if (!gp) return Mo = void 0, pp.toPrecision(op);
        var Zp = gp[0],
          Tp = gp[1],
          zp = Tp - (Mo = 3 * Math.max(-8, Math.min(8, Math.floor(Tp / 3)))) + 1,
          Op = Zp.length;
        return zp === Op ? Zp : zp > Op ? Zp + new Array(zp - Op + 1).join("0") : zp > 0 ? Zp.slice(0, zp) + "." + Zp.slice(zp) : "0." + new Array(1 - zp).join("0") + co(pp, Math.max(0, op + zp - 1))[0]
      },
      X: pp => Math.round(pp).toString(16).toUpperCase(),
      x: pp => Math.round(pp).toString(16)
    };

    function Ho(pp) {
      return pp
    }
    var uo, Yo, xo, Qo = Array.prototype.map,
      Eo = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function ho(pp) {
      var op, gp, Zp = void 0 === pp.grouping || void 0 === pp.thousands ? Ho : (op = Qo.call(pp.grouping, Number), gp = pp.thousands + "", function(pp, Zp) {
          for (var Tp = pp.length, zp = [], Op = 0, Dp = op[0], ap = 0; Tp > 0 && Dp > 0 && (ap + Dp + 1 > Zp && (Dp = Math.max(1, Zp - ap)), zp.push(pp.substring(Tp -= Dp, Tp + Dp)), !((ap += Dp + 1) > Zp));) Dp = op[Op = (Op + 1) % op.length];
          return zp.reverse().join(gp)
        }),
        Tp = void 0 === pp.currency ? "" : pp.currency[0] + "",
        zp = void 0 === pp.currency ? "" : pp.currency[1] + "",
        Op = void 0 === pp.decimal ? "." : pp.decimal + "",
        Dp = void 0 === pp.numerals ? Ho : function(pp) {
          return function(op) {
            return op.replace(/[0-9]/g, (function(op) {
              return pp[+op]
            }))
          }
        }(Qo.call(pp.numerals, String)),
        ap = void 0 === pp.percent ? "%" : pp.percent + "",
        Bp = void 0 === pp.minus ? "\u2212" : pp.minus + "",
        Ip = void 0 === pp.nan ? "NaN" : pp.nan + "";

      function lp(pp, op) {
        var gp = (pp = mo(pp)).fill,
          lp = pp.align,
          bp = pp.sign,
          jp = pp.symbol,
          qp = pp.zero,
          Cp = pp.width,
          ip = pp.comma,
          Up = pp.precision,
          rp = pp.trim,
          dp = pp.type;
        "n" === dp ? (ip = !0, dp = "g") : Po[dp] || (void 0 === Up && (Up = 12), rp = !0, dp = "g"), (qp || "0" === gp && "=" === lp) && (qp = !0, gp = "0", lp = "=");
        var Vp = (op && void 0 !== op.prefix ? op.prefix : "") + ("$" === jp ? Tp : "#" === jp && /[boxX]/.test(dp) ? "0" + dp.toLowerCase() : ""),
          vp = ("$" === jp ? zp : /[%p]/.test(dp) ? ap : "") + (op && void 0 !== op.suffix ? op.suffix : ""),
          Sp = Po[dp],
          Rp = /[defgprs%]/.test(dp);

        function Fp(pp) {
          var op, Tp, zp, ap = Vp,
            jp = vp;
          if ("c" === dp) jp = Sp(pp) + jp, pp = "";
          else {
            var Fp = (pp = +pp) < 0 || 1 / pp < 0;
            if (pp = isNaN(pp) ? Ip : Sp(Math.abs(pp), Up), rp && (pp = function(pp) {
                pp: for (var op, gp = pp.length, Zp = 1, Tp = -1; Zp < gp; ++Zp) switch (pp[Zp]) {
                  case ".":
                    Tp = op = Zp;
                    break;
                  case "0":
                    0 === Tp && (Tp = Zp), op = Zp;
                    break;
                  default:
                    if (!+pp[Zp]) break pp;
                    Tp > 0 && (Tp = 0)
                }
                return Tp > 0 ? pp.slice(0, Tp) + pp.slice(op + 1) : pp
              }(pp)), Fp && 0 === +pp && "+" !== bp && (Fp = !1), ap = (Fp ? "(" === bp ? bp : Bp : "-" === bp || "(" === bp ? "" : bp) + ap, jp = ("s" !== dp || isNaN(pp) || void 0 === Mo ? "" : Eo[8 + Mo / 3]) + jp + (Fp && "(" === bp ? ")" : ""), Rp)
              for (op = -1, Tp = pp.length; ++op < Tp;)
                if (48 > (zp = pp.charCodeAt(op)) || zp > 57) {
                  jp = (46 === zp ? Op + pp.slice(op + 1) : pp.slice(op)) + jp, pp = pp.slice(0, op);
                  break
                }
          }
          ip && !qp && (pp = Zp(pp, 1 / 0));
          var Ap = ap.length + pp.length + jp.length,
            yp = Ap < Cp ? new Array(Cp - Ap + 1).join(gp) : "";
          switch (ip && qp && (pp = Zp(yp + pp, yp.length ? Cp - jp.length : 1 / 0), yp = ""), lp) {
            case "<":
              pp = ap + pp + jp + yp;
              break;
            case "=":
              pp = ap + yp + pp + jp;
              break;
            case "^":
              pp = yp.slice(0, Ap = yp.length >> 1) + ap + pp + jp + yp.slice(Ap);
              break;
            default:
              pp = yp + ap + pp + jp
          }
          return Dp(pp)
        }
        return Up = void 0 === Up ? 6 : /[gprs]/.test(dp) ? Math.max(1, Math.min(21, Up)) : Math.max(0, Math.min(20, Up)), Fp.toString = function() {
          return pp + ""
        }, Fp
      }
      return {
        format: lp,
        formatPrefix: function(pp, op) {
          var gp = 3 * Math.max(-8, Math.min(8, Math.floor(Go(op) / 3))),
            Zp = Math.pow(10, -gp),
            Tp = lp(((pp = mo(pp)).type = "f", pp), {
              suffix: Eo[8 + gp / 3]
            });
          return function(pp) {
            return Tp(Zp * pp)
          }
        }
      }
    }

    function to(pp, op, gp, Zp) {
      var Tp, zp = lp(pp, op, gp);
      switch ((Zp = mo(null == Zp ? ",f" : Zp)).type) {
        case "s":
          var Op = Math.max(Math.abs(pp), Math.abs(op));
          return null != Zp.precision || isNaN(Tp = function(pp, op) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(Go(op) / 3))) - Go(Math.abs(pp)))
          }(zp, Op)) || (Zp.precision = Tp), xo(Zp, Op);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != Zp.precision || isNaN(Tp = function(pp, op) {
            return pp = Math.abs(pp), op = Math.abs(op) - pp, Math.max(0, Go(op) - Go(pp)) + 1
          }(zp, Math.max(Math.abs(pp), Math.abs(op)))) || (Zp.precision = Tp - ("e" === Zp.type));
          break;
        case "f":
        case "%":
          null != Zp.precision || isNaN(Tp = function(pp) {
            return Math.max(0, -Go(Math.abs(pp)))
          }(zp)) || (Zp.precision = Tp - 2 * ("%" === Zp.type))
      }
      return Yo(Zp)
    }

    function eo(pp) {
      var op = pp.domain;
      return pp.ticks = function(pp) {
        var gp = op();
        return Bp(gp[0], gp[gp.length - 1], null == pp ? 10 : pp)
      }, pp.tickFormat = function(pp, gp) {
        var Zp = op();
        return to(Zp[0], Zp[Zp.length - 1], null == pp ? 10 : pp, gp)
      }, pp.nice = function(gp) {
        null == gp && (gp = 10);
        var Zp, Tp, zp = op(),
          Op = 0,
          Dp = zp.length - 1,
          ap = zp[Op],
          Bp = zp[Dp],
          lp = 10;
        for (Bp < ap && (Tp = ap, ap = Bp, Bp = Tp, Tp = Op, Op = Dp, Dp = Tp); lp-- > 0;) {
          if ((Tp = Ip(ap, Bp, gp)) === Zp) return zp[Op] = ap, zp[Dp] = Bp, op(zp);
          if (Tp > 0) ap = Math.floor(ap / Tp) * Tp, Bp = Math.ceil(Bp / Tp) * Tp;
          else {
            if (!(Tp < 0)) break;
            ap = Math.ceil(ap * Tp) / Tp, Bp = Math.floor(Bp * Tp) / Tp
          }
          Zp = Tp
        }
        return pp
      }, pp
    }

    function fo() {
      var pp = ko();
      return pp.copy = function() {
        return Jo(pp, fo())
      }, no.d.apply(pp, arguments), eo(pp)
    }

    function Ko(pp) {
      var op;

      function gp(pp) {
        return null == pp || isNaN(pp = +pp) ? op : pp
      }
      return gp.invert = gp, gp.domain = gp.range = function(op) {
        return arguments.length ? (pp = Array.from(op, So), gp) : pp.slice()
      }, gp.unknown = function(pp) {
        return arguments.length ? (op = pp, gp) : op
      }, gp.copy = function() {
        return Ko(pp).unknown(op)
      }, pp = arguments.length ? Array.from(pp, So) : [0, 1], eo(gp)
    }

    function No(pp, op) {
      var gp, Zp = 0,
        Tp = (pp = pp.slice()).length - 1,
        zp = pp[Zp],
        Op = pp[Tp];
      return Op < zp && (gp = Zp, Zp = Tp, Tp = gp, gp = zp, zp = Op, Op = gp), pp[Zp] = op.floor(zp), pp[Tp] = op.ceil(Op), pp
    }

    function pg(pp) {
      return Math.log(pp)
    }

    function og(pp) {
      return Math.exp(pp)
    }

    function gg(pp) {
      return -Math.log(-pp)
    }

    function Zg(pp) {
      return -Math.exp(-pp)
    }

    function Tg(pp) {
      return isFinite(pp) ? +("1e" + pp) : pp < 0 ? 0 : pp
    }

    function zg(pp) {
      return (op, gp) => -pp(-op, gp)
    }

    function Og(pp) {
      const op = pp(pg, og),
        gp = op.domain;
      let Zp, Tp, zp = 10;

      function Op() {
        return Zp = function(pp) {
          return pp === Math.E ? Math.log : 10 === pp && Math.log10 || 2 === pp && Math.log2 || (pp = Math.log(pp), op => Math.log(op) / pp)
        }(zp), Tp = function(pp) {
          return 10 === pp ? Tg : pp === Math.E ? Math.exp : op => Math.pow(pp, op)
        }(zp), gp()[0] < 0 ? (Zp = zg(Zp), Tp = zg(Tp), pp(gg, Zg)) : pp(pg, og), op
      }
      return op.base = function(pp) {
        return arguments.length ? (zp = +pp, Op()) : zp
      }, op.domain = function(pp) {
        return arguments.length ? (gp(pp), Op()) : gp()
      }, op.ticks = pp => {
        const op = gp();
        let Op = op[0],
          Dp = op[op.length - 1];
        const ap = Dp < Op;
        ap && ([Op, Dp] = [Dp, Op]);
        let Ip, lp, bp = Zp(Op),
          jp = Zp(Dp);
        const qp = null == pp ? 10 : +pp;
        let Cp = [];
        if (!(zp % 1) && jp - bp < qp) {
          if (bp = Math.floor(bp), jp = Math.ceil(jp), Op > 0) {
            for (; bp <= jp; ++bp)
              for (Ip = 1; Ip < zp; ++Ip)
                if (lp = bp < 0 ? Ip / Tp(-bp) : Ip * Tp(bp), !(lp < Op)) {
                  if (lp > Dp) break;
                  Cp.push(lp)
                }
          } else
            for (; bp <= jp; ++bp)
              for (Ip = zp - 1; Ip >= 1; --Ip)
                if (lp = bp > 0 ? Ip / Tp(-bp) : Ip * Tp(bp), !(lp < Op)) {
                  if (lp > Dp) break;
                  Cp.push(lp)
                } 2 * Cp.length < qp && (Cp = Bp(Op, Dp, qp))
        } else Cp = Bp(bp, jp, Math.min(jp - bp, qp)).map(Tp);
        return ap ? Cp.reverse() : Cp
      }, op.tickFormat = (pp, gp) => {
        if (null == pp && (pp = 10), null == gp && (gp = 10 === zp ? "s" : ","), "function" !== typeof gp && (zp % 1 || null != (gp = mo(gp)).precision || (gp.trim = !0), gp = Yo(gp)), pp === 1 / 0) return gp;
        const Op = Math.max(1, zp * pp / op.ticks().length);
        return pp => {
          let op = pp / Tp(Math.round(Zp(pp)));
          return op * zp < zp - .5 && (op *= zp), op <= Op ? gp(pp) : ""
        }
      }, op.nice = () => gp(No(gp(), {
        floor: pp => Tp(Math.floor(Zp(pp))),
        ceil: pp => Tp(Math.ceil(Zp(pp)))
      })), op
    }

    function Dg() {
      const pp = Og(Lo()).domain([1, 10]);
      return pp.copy = () => Jo(pp, Dg()).base(pp.base()), no.d.apply(pp, arguments), pp
    }

    function ag(pp) {
      return function(op) {
        return Math.sign(op) * Math.log1p(Math.abs(op / pp))
      }
    }

    function Bg(pp) {
      return function(op) {
        return Math.sign(op) * Math.expm1(Math.abs(op)) * pp
      }
    }

    function Ig(pp) {
      var op = 1,
        gp = pp(ag(op), Bg(op));
      return gp.constant = function(gp) {
        return arguments.length ? pp(ag(op = +gp), Bg(op)) : op
      }, eo(gp)
    }

    function lg() {
      var pp = Ig(Lo());
      return pp.copy = function() {
        return Jo(pp, lg()).constant(pp.constant())
      }, no.d.apply(pp, arguments)
    }
    uo = ho({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Yo = uo.format, xo = uo.formatPrefix;
    var bg = gp(8774);

    function jg(pp) {
      return function(op) {
        return op < 0 ? -Math.pow(-op, pp) : Math.pow(op, pp)
      }
    }

    function qg(pp) {
      return pp < 0 ? -Math.sqrt(-pp) : Math.sqrt(pp)
    }

    function Cg(pp) {
      return pp < 0 ? -pp * pp : pp * pp
    }

    function ig(pp) {
      var op = pp(Fo, Fo),
        gp = 1;
      return op.exponent = function(op) {
        return arguments.length ? 1 === (gp = +op) ? pp(Fo, Fo) : .5 === gp ? pp(qg, Cg) : pp(jg(gp), jg(1 / gp)) : gp
      }, eo(op)
    }

    function Ug() {
      var pp = ig(Lo());
      return pp.copy = function() {
        return Jo(pp, Ug()).exponent(pp.exponent())
      }, no.d.apply(pp, arguments), pp
    }

    function rg() {
      return Ug.apply(null, arguments).exponent(.5)
    }

    function dg(pp) {
      return Math.sign(pp) * pp * pp
    }

    function Vg() {
      var pp, op = ko(),
        gp = [0, 1],
        Zp = !1;

      function Tp(gp) {
        var Tp = function(pp) {
          return Math.sign(pp) * Math.sqrt(Math.abs(pp))
        }(op(gp));
        return isNaN(Tp) ? pp : Zp ? Math.round(Tp) : Tp
      }
      return Tp.invert = function(pp) {
        return op.invert(dg(pp))
      }, Tp.domain = function(pp) {
        return arguments.length ? (op.domain(pp), Tp) : op.domain()
      }, Tp.range = function(pp) {
        return arguments.length ? (op.range((gp = Array.from(pp, So)).map(dg)), Tp) : gp.slice()
      }, Tp.rangeRound = function(pp) {
        return Tp.range(pp).round(!0)
      }, Tp.round = function(pp) {
        return arguments.length ? (Zp = !!pp, Tp) : Zp
      }, Tp.clamp = function(pp) {
        return arguments.length ? (op.clamp(pp), Tp) : op.clamp()
      }, Tp.unknown = function(op) {
        return arguments.length ? (pp = op, Tp) : pp
      }, Tp.copy = function() {
        return Vg(op.domain(), gp).round(Zp).clamp(op.clamp()).unknown(pp)
      }, no.d.apply(Tp, arguments), eo(Tp)
    }

    function vg(pp, op) {
      let gp;
      if (void 0 === op)
        for (const Zp of pp) null != Zp && (gp < Zp || void 0 === gp && Zp >= Zp) && (gp = Zp);
      else {
        let Zp = -1;
        for (let Tp of pp) null != (Tp = op(Tp, ++Zp, pp)) && (gp < Tp || void 0 === gp && Tp >= Tp) && (gp = Tp)
      }
      return gp
    }

    function Sg(pp, op) {
      let gp;
      if (void 0 === op)
        for (const Zp of pp) null != Zp && (gp > Zp || void 0 === gp && Zp >= Zp) && (gp = Zp);
      else {
        let Zp = -1;
        for (let Tp of pp) null != (Tp = op(Tp, ++Zp, pp)) && (gp > Tp || void 0 === gp && Tp >= Tp) && (gp = Tp)
      }
      return gp
    }

    function Rg() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bp;
      if (pp === bp) return Fg;
      if ("function" !== typeof pp) throw new TypeError("compare is not a function");
      return (op, gp) => {
        const Zp = pp(op, gp);
        return Zp || 0 === Zp ? Zp : (0 === pp(gp, gp)) - (0 === pp(op, op))
      }
    }

    function Fg(pp, op) {
      return (null == pp || !(pp >= pp)) - (null == op || !(op >= op)) || (pp < op ? -1 : pp > op ? 1 : 0)
    }

    function Ag(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        Tp = arguments.length > 4 ? arguments[4] : void 0;
      if (op = Math.floor(op), gp = Math.floor(Math.max(0, gp)), Zp = Math.floor(Math.min(pp.length - 1, Zp)), !(gp <= op && op <= Zp)) return pp;
      for (Tp = void 0 === Tp ? Fg : Rg(Tp); Zp > gp;) {
        if (Zp - gp > 600) {
          const zp = Zp - gp + 1,
            Op = op - gp + 1,
            Dp = Math.log(zp),
            ap = .5 * Math.exp(2 * Dp / 3),
            Bp = .5 * Math.sqrt(Dp * ap * (zp - ap) / zp) * (Op - zp / 2 < 0 ? -1 : 1);
          Ag(pp, op, Math.max(gp, Math.floor(op - Op * ap / zp + Bp)), Math.min(Zp, Math.floor(op + (zp - Op) * ap / zp + Bp)), Tp)
        }
        const zp = pp[op];
        let Op = gp,
          Dp = Zp;
        for (yg(pp, gp, op), Tp(pp[Zp], zp) > 0 && yg(pp, gp, Zp); Op < Dp;) {
          for (yg(pp, Op, Dp), ++Op, --Dp; Tp(pp[Op], zp) < 0;) ++Op;
          for (; Tp(pp[Dp], zp) > 0;) --Dp
        }
        0 === Tp(pp[gp], zp) ? yg(pp, gp, Dp) : (++Dp, yg(pp, Dp, Zp)), Dp <= op && (gp = Dp + 1), op <= Dp && (Zp = Dp - 1)
      }
      return pp
    }

    function yg(pp, op, gp) {
      const Zp = pp[op];
      pp[op] = pp[gp], pp[gp] = Zp
    }

    function sg(pp, op, gp) {
      if (pp = Float64Array.from(function*(pp, op) {
          if (void 0 === op)
            for (let gp of pp) null != gp && (gp = +gp) >= gp && (yield gp);
          else {
            let gp = -1;
            for (let Zp of pp) null != (Zp = op(Zp, ++gp, pp)) && (Zp = +Zp) >= Zp && (yield Zp)
          }
        }(pp, gp)), (Zp = pp.length) && !isNaN(op = +op)) {
        if (op <= 0 || Zp < 2) return Sg(pp);
        if (op >= 1) return vg(pp);
        var Zp, Tp = (Zp - 1) * op,
          zp = Math.floor(Tp),
          Op = vg(Ag(pp, zp).subarray(0, zp + 1));
        return Op + (Sg(pp.subarray(zp + 1)) - Op) * (Tp - zp)
      }
    }

    function Jg(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ip;
      if ((Zp = pp.length) && !isNaN(op = +op)) {
        if (op <= 0 || Zp < 2) return +gp(pp[0], 0, pp);
        if (op >= 1) return +gp(pp[Zp - 1], Zp - 1, pp);
        var Zp, Tp = (Zp - 1) * op,
          zp = Math.floor(Tp),
          Op = +gp(pp[zp], zp, pp);
        return Op + (+gp(pp[zp + 1], zp + 1, pp) - Op) * (Tp - zp)
      }
    }

    function Lg() {
      var pp, op = [],
        gp = [],
        Zp = [];

      function Tp() {
        var pp = 0,
          Tp = Math.max(1, gp.length);
        for (Zp = new Array(Tp - 1); ++pp < Tp;) Zp[pp - 1] = Jg(op, pp / Tp);
        return zp
      }

      function zp(op) {
        return null == op || isNaN(op = +op) ? pp : gp[dp(Zp, op)]
      }
      return zp.invertExtent = function(pp) {
        var Tp = gp.indexOf(pp);
        return Tp < 0 ? [NaN, NaN] : [Tp > 0 ? Zp[Tp - 1] : op[0], Tp < Zp.length ? Zp[Tp] : op[op.length - 1]]
      }, zp.domain = function(pp) {
        if (!arguments.length) return op.slice();
        op = [];
        for (let gp of pp) null == gp || isNaN(gp = +gp) || op.push(gp);
        return op.sort(bp), Tp()
      }, zp.range = function(pp) {
        return arguments.length ? (gp = Array.from(pp), Tp()) : gp.slice()
      }, zp.unknown = function(op) {
        return arguments.length ? (pp = op, zp) : pp
      }, zp.quantiles = function() {
        return Zp.slice()
      }, zp.copy = function() {
        return Lg().domain(op).range(gp).unknown(pp)
      }, no.d.apply(zp, arguments)
    }

    function kg() {
      var pp, op = 0,
        gp = 1,
        Zp = 1,
        Tp = [.5],
        zp = [0, 1];

      function Op(op) {
        return null != op && op <= op ? zp[dp(Tp, op, 0, Zp)] : pp
      }

      function Dp() {
        var pp = -1;
        for (Tp = new Array(Zp); ++pp < Zp;) Tp[pp] = ((pp + 1) * gp - (pp - Zp) * op) / (Zp + 1);
        return Op
      }
      return Op.domain = function(pp) {
        return arguments.length ? ([op, gp] = pp, op = +op, gp = +gp, Dp()) : [op, gp]
      }, Op.range = function(pp) {
        return arguments.length ? (Zp = (zp = Array.from(pp)).length - 1, Dp()) : zp.slice()
      }, Op.invertExtent = function(pp) {
        var Op = zp.indexOf(pp);
        return Op < 0 ? [NaN, NaN] : Op < 1 ? [op, Tp[0]] : Op >= Zp ? [Tp[Zp - 1], gp] : [Tp[Op - 1], Tp[Op]]
      }, Op.unknown = function(op) {
        return arguments.length ? (pp = op, Op) : Op
      }, Op.thresholds = function() {
        return Tp.slice()
      }, Op.copy = function() {
        return kg().domain([op, gp]).range(zp).unknown(pp)
      }, no.d.apply(eo(Op), arguments)
    }

    function Mg() {
      var pp, op = [.5],
        gp = [0, 1],
        Zp = 1;

      function Tp(Tp) {
        return null != Tp && Tp <= Tp ? gp[dp(op, Tp, 0, Zp)] : pp
      }
      return Tp.domain = function(pp) {
        return arguments.length ? (op = Array.from(pp), Zp = Math.min(op.length, gp.length - 1), Tp) : op.slice()
      }, Tp.range = function(pp) {
        return arguments.length ? (gp = Array.from(pp), Zp = Math.min(op.length, gp.length - 1), Tp) : gp.slice()
      }, Tp.invertExtent = function(pp) {
        var Zp = gp.indexOf(pp);
        return [op[Zp - 1], op[Zp]]
      }, Tp.unknown = function(op) {
        return arguments.length ? (pp = op, Tp) : pp
      }, Tp.copy = function() {
        return Mg().domain(op).range(gp).unknown(pp)
      }, no.d.apply(Tp, arguments)
    }
    const ng = 1e3,
      Xg = 6e4,
      mg = 36e5,
      Wg = 864e5,
      cg = 6048e5,
      Gg = 2592e6,
      wg = 31536e6,
      Pg = new Date,
      Hg = new Date;

    function ug(pp, op, gp, Zp) {
      function Tp(op) {
        return pp(op = 0 === arguments.length ? new Date : new Date(+op)), op
      }
      return Tp.floor = op => (pp(op = new Date(+op)), op), Tp.ceil = gp => (pp(gp = new Date(gp - 1)), op(gp, 1), pp(gp), gp), Tp.round = pp => {
        const op = Tp(pp),
          gp = Tp.ceil(pp);
        return pp - op < gp - pp ? op : gp
      }, Tp.offset = (pp, gp) => (op(pp = new Date(+pp), null == gp ? 1 : Math.floor(gp)), pp), Tp.range = (gp, Zp, zp) => {
        const Op = [];
        if (gp = Tp.ceil(gp), zp = null == zp ? 1 : Math.floor(zp), !(gp < Zp) || !(zp > 0)) return Op;
        let Dp;
        do {
          Op.push(Dp = new Date(+gp)), op(gp, zp), pp(gp)
        } while (Dp < gp && gp < Zp);
        return Op
      }, Tp.filter = gp => ug((op => {
        if (op >= op)
          for (; pp(op), !gp(op);) op.setTime(op - 1)
      }), ((pp, Zp) => {
        if (pp >= pp)
          if (Zp < 0)
            for (; ++Zp <= 0;)
              for (; op(pp, -1), !gp(pp););
          else
            for (; --Zp >= 0;)
              for (; op(pp, 1), !gp(pp););
      })), gp && (Tp.count = (op, Zp) => (Pg.setTime(+op), Hg.setTime(+Zp), pp(Pg), pp(Hg), Math.floor(gp(Pg, Hg))), Tp.every = pp => (pp = Math.floor(pp), isFinite(pp) && pp > 0 ? pp > 1 ? Tp.filter(Zp ? op => Zp(op) % pp === 0 : op => Tp.count(0, op) % pp === 0) : Tp : null)), Tp
    }
    const Yg = ug((() => {}), ((pp, op) => {
      pp.setTime(+pp + op)
    }), ((pp, op) => op - pp));
    Yg.every = pp => (pp = Math.floor(pp), isFinite(pp) && pp > 0 ? pp > 1 ? ug((op => {
      op.setTime(Math.floor(op / pp) * pp)
    }), ((op, gp) => {
      op.setTime(+op + gp * pp)
    }), ((op, gp) => (gp - op) / pp)) : Yg : null);
    Yg.range;
    const xg = ug((pp => {
        pp.setTime(pp - pp.getMilliseconds())
      }), ((pp, op) => {
        pp.setTime(+pp + op * ng)
      }), ((pp, op) => (op - pp) / ng), (pp => pp.getUTCSeconds())),
      Qg = (xg.range, ug((pp => {
        pp.setTime(pp - pp.getMilliseconds() - pp.getSeconds() * ng)
      }), ((pp, op) => {
        pp.setTime(+pp + op * Xg)
      }), ((pp, op) => (op - pp) / Xg), (pp => pp.getMinutes()))),
      Eg = (Qg.range, ug((pp => {
        pp.setUTCSeconds(0, 0)
      }), ((pp, op) => {
        pp.setTime(+pp + op * Xg)
      }), ((pp, op) => (op - pp) / Xg), (pp => pp.getUTCMinutes()))),
      hg = (Eg.range, ug((pp => {
        pp.setTime(pp - pp.getMilliseconds() - pp.getSeconds() * ng - pp.getMinutes() * Xg)
      }), ((pp, op) => {
        pp.setTime(+pp + op * mg)
      }), ((pp, op) => (op - pp) / mg), (pp => pp.getHours()))),
      tg = (hg.range, ug((pp => {
        pp.setUTCMinutes(0, 0, 0)
      }), ((pp, op) => {
        pp.setTime(+pp + op * mg)
      }), ((pp, op) => (op - pp) / mg), (pp => pp.getUTCHours()))),
      eg = (tg.range, ug((pp => pp.setHours(0, 0, 0, 0)), ((pp, op) => pp.setDate(pp.getDate() + op)), ((pp, op) => (op - pp - (op.getTimezoneOffset() - pp.getTimezoneOffset()) * Xg) / Wg), (pp => pp.getDate() - 1))),
      fg = (eg.range, ug((pp => {
        pp.setUTCHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setUTCDate(pp.getUTCDate() + op)
      }), ((pp, op) => (op - pp) / Wg), (pp => pp.getUTCDate() - 1))),
      Kg = (fg.range, ug((pp => {
        pp.setUTCHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setUTCDate(pp.getUTCDate() + op)
      }), ((pp, op) => (op - pp) / Wg), (pp => Math.floor(pp / Wg))));
    Kg.range;

    function Ng(pp) {
      return ug((op => {
        op.setDate(op.getDate() - (op.getDay() + 7 - pp) % 7), op.setHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setDate(pp.getDate() + 7 * op)
      }), ((pp, op) => (op - pp - (op.getTimezoneOffset() - pp.getTimezoneOffset()) * Xg) / cg))
    }
    const pZ = Ng(0),
      oZ = Ng(1),
      gZ = Ng(2),
      ZZ = Ng(3),
      TZ = Ng(4),
      zZ = Ng(5),
      OZ = Ng(6);
    pZ.range, oZ.range, gZ.range, ZZ.range, TZ.range, zZ.range, OZ.range;

    function DZ(pp) {
      return ug((op => {
        op.setUTCDate(op.getUTCDate() - (op.getUTCDay() + 7 - pp) % 7), op.setUTCHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setUTCDate(pp.getUTCDate() + 7 * op)
      }), ((pp, op) => (op - pp) / cg))
    }
    const aZ = DZ(0),
      BZ = DZ(1),
      IZ = DZ(2),
      lZ = DZ(3),
      bZ = DZ(4),
      jZ = DZ(5),
      qZ = DZ(6),
      CZ = (aZ.range, BZ.range, IZ.range, lZ.range, bZ.range, jZ.range, qZ.range, ug((pp => {
        pp.setDate(1), pp.setHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setMonth(pp.getMonth() + op)
      }), ((pp, op) => op.getMonth() - pp.getMonth() + 12 * (op.getFullYear() - pp.getFullYear())), (pp => pp.getMonth()))),
      iZ = (CZ.range, ug((pp => {
        pp.setUTCDate(1), pp.setUTCHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setUTCMonth(pp.getUTCMonth() + op)
      }), ((pp, op) => op.getUTCMonth() - pp.getUTCMonth() + 12 * (op.getUTCFullYear() - pp.getUTCFullYear())), (pp => pp.getUTCMonth()))),
      UZ = (iZ.range, ug((pp => {
        pp.setMonth(0, 1), pp.setHours(0, 0, 0, 0)
      }), ((pp, op) => {
        pp.setFullYear(pp.getFullYear() + op)
      }), ((pp, op) => op.getFullYear() - pp.getFullYear()), (pp => pp.getFullYear())));
    UZ.every = pp => isFinite(pp = Math.floor(pp)) && pp > 0 ? ug((op => {
      op.setFullYear(Math.floor(op.getFullYear() / pp) * pp), op.setMonth(0, 1), op.setHours(0, 0, 0, 0)
    }), ((op, gp) => {
      op.setFullYear(op.getFullYear() + gp * pp)
    })) : null;
    UZ.range;
    const rZ = ug((pp => {
      pp.setUTCMonth(0, 1), pp.setUTCHours(0, 0, 0, 0)
    }), ((pp, op) => {
      pp.setUTCFullYear(pp.getUTCFullYear() + op)
    }), ((pp, op) => op.getUTCFullYear() - pp.getUTCFullYear()), (pp => pp.getUTCFullYear()));
    rZ.every = pp => isFinite(pp = Math.floor(pp)) && pp > 0 ? ug((op => {
      op.setUTCFullYear(Math.floor(op.getUTCFullYear() / pp) * pp), op.setUTCMonth(0, 1), op.setUTCHours(0, 0, 0, 0)
    }), ((op, gp) => {
      op.setUTCFullYear(op.getUTCFullYear() + gp * pp)
    })) : null;
    rZ.range;

    function dZ(pp, op, gp, Zp, Tp, zp) {
      const Op = [
        [xg, 1, ng],
        [xg, 5, 5e3],
        [xg, 15, 15e3],
        [xg, 30, 3e4],
        [zp, 1, Xg],
        [zp, 5, 3e5],
        [zp, 15, 9e5],
        [zp, 30, 18e5],
        [Tp, 1, mg],
        [Tp, 3, 108e5],
        [Tp, 6, 216e5],
        [Tp, 12, 432e5],
        [Zp, 1, Wg],
        [Zp, 2, 1728e5],
        [gp, 1, cg],
        [op, 1, Gg],
        [op, 3, 7776e6],
        [pp, 1, wg]
      ];

      function Dp(op, gp, Zp) {
        const Tp = Math.abs(gp - op) / Zp,
          zp = qp((pp => {
            let [, , op] = pp;
            return op
          })).right(Op, Tp);
        if (zp === Op.length) return pp.every(lp(op / wg, gp / wg, Zp));
        if (0 === zp) return Yg.every(Math.max(lp(op, gp, Zp), 1));
        const [Dp, ap] = Op[Tp / Op[zp - 1][2] < Op[zp][2] / Tp ? zp - 1 : zp];
        return Dp.every(ap)
      }
      return [function(pp, op, gp) {
        const Zp = op < pp;
        Zp && ([pp, op] = [op, pp]);
        const Tp = gp && "function" === typeof gp.range ? gp : Dp(pp, op, gp),
          zp = Tp ? Tp.range(pp, +op + 1) : [];
        return Zp ? zp.reverse() : zp
      }, Dp]
    }
    const [VZ, vZ] = dZ(rZ, iZ, aZ, Kg, tg, Eg), [SZ, RZ] = dZ(UZ, CZ, pZ, eg, hg, Qg);

    function FZ(pp) {
      if (0 <= pp.y && pp.y < 100) {
        var op = new Date(-1, pp.m, pp.d, pp.H, pp.M, pp.S, pp.L);
        return op.setFullYear(pp.y), op
      }
      return new Date(pp.y, pp.m, pp.d, pp.H, pp.M, pp.S, pp.L)
    }

    function AZ(pp) {
      if (0 <= pp.y && pp.y < 100) {
        var op = new Date(Date.UTC(-1, pp.m, pp.d, pp.H, pp.M, pp.S, pp.L));
        return op.setUTCFullYear(pp.y), op
      }
      return new Date(Date.UTC(pp.y, pp.m, pp.d, pp.H, pp.M, pp.S, pp.L))
    }

    function yZ(pp, op, gp) {
      return {
        y: pp,
        m: op,
        d: gp,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var sZ, JZ, LZ, kZ = {
        "-": "",
        _: " ",
        0: "0"
      },
      MZ = /^\s*\d+/,
      nZ = /^%/,
      XZ = /[\\^$*+?|[\]().{}]/g;

    function mZ(pp, op, gp) {
      var Zp = pp < 0 ? "-" : "",
        Tp = (Zp ? -pp : pp) + "",
        zp = Tp.length;
      return Zp + (zp < gp ? new Array(gp - zp + 1).join(op) + Tp : Tp)
    }

    function WZ(pp) {
      return pp.replace(XZ, "\\$&")
    }

    function cZ(pp) {
      return new RegExp("^(?:" + pp.map(WZ).join("|") + ")", "i")
    }

    function GZ(pp) {
      return new Map(pp.map(((pp, op) => [pp.toLowerCase(), op])))
    }

    function wZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 1));
      return Zp ? (pp.w = +Zp[0], gp + Zp[0].length) : -1
    }

    function PZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 1));
      return Zp ? (pp.u = +Zp[0], gp + Zp[0].length) : -1
    }

    function HZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.U = +Zp[0], gp + Zp[0].length) : -1
    }

    function uZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.V = +Zp[0], gp + Zp[0].length) : -1
    }

    function YZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.W = +Zp[0], gp + Zp[0].length) : -1
    }

    function xZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 4));
      return Zp ? (pp.y = +Zp[0], gp + Zp[0].length) : -1
    }

    function QZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.y = +Zp[0] + (+Zp[0] > 68 ? 1900 : 2e3), gp + Zp[0].length) : -1
    }

    function EZ(pp, op, gp) {
      var Zp = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(op.slice(gp, gp + 6));
      return Zp ? (pp.Z = Zp[1] ? 0 : -(Zp[2] + (Zp[3] || "00")), gp + Zp[0].length) : -1
    }

    function hZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 1));
      return Zp ? (pp.q = 3 * Zp[0] - 3, gp + Zp[0].length) : -1
    }

    function tZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.m = Zp[0] - 1, gp + Zp[0].length) : -1
    }

    function eZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.d = +Zp[0], gp + Zp[0].length) : -1
    }

    function fZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 3));
      return Zp ? (pp.m = 0, pp.d = +Zp[0], gp + Zp[0].length) : -1
    }

    function KZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.H = +Zp[0], gp + Zp[0].length) : -1
    }

    function NZ(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.M = +Zp[0], gp + Zp[0].length) : -1
    }

    function pT(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 2));
      return Zp ? (pp.S = +Zp[0], gp + Zp[0].length) : -1
    }

    function oT(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 3));
      return Zp ? (pp.L = +Zp[0], gp + Zp[0].length) : -1
    }

    function gT(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp, gp + 6));
      return Zp ? (pp.L = Math.floor(Zp[0] / 1e3), gp + Zp[0].length) : -1
    }

    function ZT(pp, op, gp) {
      var Zp = nZ.exec(op.slice(gp, gp + 1));
      return Zp ? gp + Zp[0].length : -1
    }

    function TT(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp));
      return Zp ? (pp.Q = +Zp[0], gp + Zp[0].length) : -1
    }

    function zT(pp, op, gp) {
      var Zp = MZ.exec(op.slice(gp));
      return Zp ? (pp.s = +Zp[0], gp + Zp[0].length) : -1
    }

    function OT(pp, op) {
      return mZ(pp.getDate(), op, 2)
    }

    function DT(pp, op) {
      return mZ(pp.getHours(), op, 2)
    }

    function aT(pp, op) {
      return mZ(pp.getHours() % 12 || 12, op, 2)
    }

    function BT(pp, op) {
      return mZ(1 + eg.count(UZ(pp), pp), op, 3)
    }

    function IT(pp, op) {
      return mZ(pp.getMilliseconds(), op, 3)
    }

    function lT(pp, op) {
      return IT(pp, op) + "000"
    }

    function bT(pp, op) {
      return mZ(pp.getMonth() + 1, op, 2)
    }

    function jT(pp, op) {
      return mZ(pp.getMinutes(), op, 2)
    }

    function qT(pp, op) {
      return mZ(pp.getSeconds(), op, 2)
    }

    function CT(pp) {
      var op = pp.getDay();
      return 0 === op ? 7 : op
    }

    function iT(pp, op) {
      return mZ(pZ.count(UZ(pp) - 1, pp), op, 2)
    }

    function UT(pp) {
      var op = pp.getDay();
      return op >= 4 || 0 === op ? TZ(pp) : TZ.ceil(pp)
    }

    function rT(pp, op) {
      return pp = UT(pp), mZ(TZ.count(UZ(pp), pp) + (4 === UZ(pp).getDay()), op, 2)
    }

    function dT(pp) {
      return pp.getDay()
    }

    function VT(pp, op) {
      return mZ(oZ.count(UZ(pp) - 1, pp), op, 2)
    }

    function vT(pp, op) {
      return mZ(pp.getFullYear() % 100, op, 2)
    }

    function ST(pp, op) {
      return mZ((pp = UT(pp)).getFullYear() % 100, op, 2)
    }

    function RT(pp, op) {
      return mZ(pp.getFullYear() % 1e4, op, 4)
    }

    function FT(pp, op) {
      var gp = pp.getDay();
      return mZ((pp = gp >= 4 || 0 === gp ? TZ(pp) : TZ.ceil(pp)).getFullYear() % 1e4, op, 4)
    }

    function AT(pp) {
      var op = pp.getTimezoneOffset();
      return (op > 0 ? "-" : (op *= -1, "+")) + mZ(op / 60 | 0, "0", 2) + mZ(op % 60, "0", 2)
    }

    function yT(pp, op) {
      return mZ(pp.getUTCDate(), op, 2)
    }

    function sT(pp, op) {
      return mZ(pp.getUTCHours(), op, 2)
    }

    function JT(pp, op) {
      return mZ(pp.getUTCHours() % 12 || 12, op, 2)
    }

    function LT(pp, op) {
      return mZ(1 + fg.count(rZ(pp), pp), op, 3)
    }

    function kT(pp, op) {
      return mZ(pp.getUTCMilliseconds(), op, 3)
    }

    function MT(pp, op) {
      return kT(pp, op) + "000"
    }

    function nT(pp, op) {
      return mZ(pp.getUTCMonth() + 1, op, 2)
    }

    function XT(pp, op) {
      return mZ(pp.getUTCMinutes(), op, 2)
    }

    function mT(pp, op) {
      return mZ(pp.getUTCSeconds(), op, 2)
    }

    function WT(pp) {
      var op = pp.getUTCDay();
      return 0 === op ? 7 : op
    }

    function cT(pp, op) {
      return mZ(aZ.count(rZ(pp) - 1, pp), op, 2)
    }

    function GT(pp) {
      var op = pp.getUTCDay();
      return op >= 4 || 0 === op ? bZ(pp) : bZ.ceil(pp)
    }

    function wT(pp, op) {
      return pp = GT(pp), mZ(bZ.count(rZ(pp), pp) + (4 === rZ(pp).getUTCDay()), op, 2)
    }

    function PT(pp) {
      return pp.getUTCDay()
    }

    function HT(pp, op) {
      return mZ(BZ.count(rZ(pp) - 1, pp), op, 2)
    }

    function uT(pp, op) {
      return mZ(pp.getUTCFullYear() % 100, op, 2)
    }

    function YT(pp, op) {
      return mZ((pp = GT(pp)).getUTCFullYear() % 100, op, 2)
    }

    function xT(pp, op) {
      return mZ(pp.getUTCFullYear() % 1e4, op, 4)
    }

    function QT(pp, op) {
      var gp = pp.getUTCDay();
      return mZ((pp = gp >= 4 || 0 === gp ? bZ(pp) : bZ.ceil(pp)).getUTCFullYear() % 1e4, op, 4)
    }

    function ET() {
      return "+0000"
    }

    function hT() {
      return "%"
    }

    function tT(pp) {
      return +pp
    }

    function eT(pp) {
      return Math.floor(+pp / 1e3)
    }

    function fT(pp) {
      return new Date(pp)
    }

    function KT(pp) {
      return pp instanceof Date ? +pp : +new Date(+pp)
    }

    function NT(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
      var Ip = ko(),
        lp = Ip.invert,
        bp = Ip.domain,
        jp = Bp(".%L"),
        qp = Bp(":%S"),
        Cp = Bp("%I:%M"),
        ip = Bp("%I %p"),
        Up = Bp("%a %d"),
        rp = Bp("%b %d"),
        dp = Bp("%B"),
        Vp = Bp("%Y");

      function vp(pp) {
        return (ap(pp) < pp ? jp : Dp(pp) < pp ? qp : Op(pp) < pp ? Cp : zp(pp) < pp ? ip : Zp(pp) < pp ? Tp(pp) < pp ? Up : rp : gp(pp) < pp ? dp : Vp)(pp)
      }
      return Ip.invert = function(pp) {
        return new Date(lp(pp))
      }, Ip.domain = function(pp) {
        return arguments.length ? bp(Array.from(pp, KT)) : bp().map(fT)
      }, Ip.ticks = function(op) {
        var gp = bp();
        return pp(gp[0], gp[gp.length - 1], null == op ? 10 : op)
      }, Ip.tickFormat = function(pp, op) {
        return null == op ? vp : Bp(op)
      }, Ip.nice = function(pp) {
        var gp = bp();
        return pp && "function" === typeof pp.range || (pp = op(gp[0], gp[gp.length - 1], null == pp ? 10 : pp)), pp ? bp(No(gp, pp)) : Ip
      }, Ip.copy = function() {
        return Jo(Ip, NT(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp))
      }, Ip
    }

    function pz() {
      return no.d.apply(NT(SZ, RZ, UZ, CZ, pZ, eg, hg, Qg, xg, JZ).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function oz() {
      return no.d.apply(NT(VZ, vZ, rZ, iZ, aZ, fg, tg, Eg, xg, LZ).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function gz() {
      var pp, op, gp, Zp, Tp, zp = 0,
        Op = 1,
        Dp = Fo,
        ap = !1;

      function Bp(op) {
        return null == op || isNaN(op = +op) ? Tp : Dp(0 === gp ? .5 : (op = (Zp(op) - pp) * gp, ap ? Math.max(0, Math.min(1, op)) : op))
      }

      function Ip(pp) {
        return function(op) {
          var gp, Zp;
          return arguments.length ? ([gp, Zp] = op, Dp = pp(gp, Zp), Bp) : [Dp(0), Dp(1)]
        }
      }
      return Bp.domain = function(Tp) {
          return arguments.length ? ([zp, Op] = Tp, pp = Zp(zp = +zp), op = Zp(Op = +Op), gp = pp === op ? 0 : 1 / (op - pp), Bp) : [zp, Op]
        }, Bp.clamp = function(pp) {
          return arguments.length ? (ap = !!pp, Bp) : ap
        }, Bp.interpolator = function(pp) {
          return arguments.length ? (Dp = pp, Bp) : Dp
        }, Bp.range = Ip(Vo), Bp.rangeRound = Ip(vo), Bp.unknown = function(pp) {
          return arguments.length ? (Tp = pp, Bp) : Tp
        },
        function(Tp) {
          return Zp = Tp, pp = Tp(zp), op = Tp(Op), gp = pp === op ? 0 : 1 / (op - pp), Bp
        }
    }

    function Zz(pp, op) {
      return op.domain(pp.domain()).interpolator(pp.interpolator()).clamp(pp.clamp()).unknown(pp.unknown())
    }

    function Tz() {
      var pp = eo(gz()(Fo));
      return pp.copy = function() {
        return Zz(pp, Tz())
      }, no.c.apply(pp, arguments)
    }

    function zz() {
      var pp = Og(gz()).domain([1, 10]);
      return pp.copy = function() {
        return Zz(pp, zz()).base(pp.base())
      }, no.c.apply(pp, arguments)
    }

    function Oz() {
      var pp = Ig(gz());
      return pp.copy = function() {
        return Zz(pp, Oz()).constant(pp.constant())
      }, no.c.apply(pp, arguments)
    }

    function Dz() {
      var pp = ig(gz());
      return pp.copy = function() {
        return Zz(pp, Dz()).exponent(pp.exponent())
      }, no.c.apply(pp, arguments)
    }

    function az() {
      return Dz.apply(null, arguments).exponent(.5)
    }

    function Bz() {
      var pp = [],
        op = Fo;

      function gp(gp) {
        if (null != gp && !isNaN(gp = +gp)) return op((dp(pp, gp, 1) - 1) / (pp.length - 1))
      }
      return gp.domain = function(op) {
        if (!arguments.length) return pp.slice();
        pp = [];
        for (let gp of op) null == gp || isNaN(gp = +gp) || pp.push(gp);
        return pp.sort(bp), gp
      }, gp.interpolator = function(pp) {
        return arguments.length ? (op = pp, gp) : op
      }, gp.range = function() {
        return pp.map(((gp, Zp) => op(Zp / (pp.length - 1))))
      }, gp.quantiles = function(op) {
        return Array.from({
          length: op + 1
        }, ((gp, Zp) => sg(pp, Zp / op)))
      }, gp.copy = function() {
        return Bz(op).domain(pp)
      }, no.c.apply(gp, arguments)
    }

    function Iz() {
      var pp, op, gp, Zp, Tp, zp, Op, Dp = 0,
        ap = .5,
        Bp = 1,
        Ip = 1,
        lp = Fo,
        bp = !1;

      function jp(pp) {
        return isNaN(pp = +pp) ? Op : (pp = .5 + ((pp = +zp(pp)) - op) * (Ip * pp < Ip * op ? Zp : Tp), lp(bp ? Math.max(0, Math.min(1, pp)) : pp))
      }

      function qp(pp) {
        return function(op) {
          var gp, Zp, Tp;
          return arguments.length ? ([gp, Zp, Tp] = op, lp = function(pp, op) {
            void 0 === op && (op = pp, pp = Vo);
            for (var gp = 0, Zp = op.length - 1, Tp = op[0], zp = new Array(Zp < 0 ? 0 : Zp); gp < Zp;) zp[gp] = pp(Tp, Tp = op[++gp]);
            return function(pp) {
              var op = Math.max(0, Math.min(Zp - 1, Math.floor(pp *= Zp)));
              return zp[op](pp - op)
            }
          }(pp, [gp, Zp, Tp]), jp) : [lp(0), lp(.5), lp(1)]
        }
      }
      return jp.domain = function(Op) {
          return arguments.length ? ([Dp, ap, Bp] = Op, pp = zp(Dp = +Dp), op = zp(ap = +ap), gp = zp(Bp = +Bp), Zp = pp === op ? 0 : .5 / (op - pp), Tp = op === gp ? 0 : .5 / (gp - op), Ip = op < pp ? -1 : 1, jp) : [Dp, ap, Bp]
        }, jp.clamp = function(pp) {
          return arguments.length ? (bp = !!pp, jp) : bp
        }, jp.interpolator = function(pp) {
          return arguments.length ? (lp = pp, jp) : lp
        }, jp.range = qp(Vo), jp.rangeRound = qp(vo), jp.unknown = function(pp) {
          return arguments.length ? (Op = pp, jp) : Op
        },
        function(Op) {
          return zp = Op, pp = Op(Dp), op = Op(ap), gp = Op(Bp), Zp = pp === op ? 0 : .5 / (op - pp), Tp = op === gp ? 0 : .5 / (gp - op), Ip = op < pp ? -1 : 1, jp
        }
    }

    function lz() {
      var pp = eo(Iz()(Fo));
      return pp.copy = function() {
        return Zz(pp, lz())
      }, no.c.apply(pp, arguments)
    }

    function bz() {
      var pp = Og(Iz()).domain([.1, 1, 10]);
      return pp.copy = function() {
        return Zz(pp, bz()).base(pp.base())
      }, no.c.apply(pp, arguments)
    }

    function jz() {
      var pp = Ig(Iz());
      return pp.copy = function() {
        return Zz(pp, jz()).constant(pp.constant())
      }, no.c.apply(pp, arguments)
    }

    function qz() {
      var pp = ig(Iz());
      return pp.copy = function() {
        return Zz(pp, qz()).exponent(pp.exponent())
      }, no.c.apply(pp, arguments)
    }

    function Cz() {
      return qz.apply(null, arguments).exponent(.5)
    }

    function iz(pp, op) {
      if ((Tp = pp.length) > 1)
        for (var gp, Zp, Tp, zp = 1, Op = pp[op[0]], Dp = Op.length; zp < Tp; ++zp)
          for (Zp = Op, Op = pp[op[zp]], gp = 0; gp < Dp; ++gp) Op[gp][1] += Op[gp][0] = isNaN(Zp[gp][1]) ? Zp[gp][0] : Zp[gp][1]
    }! function(pp) {
      sZ = function(pp) {
        var op = pp.dateTime,
          gp = pp.date,
          Zp = pp.time,
          Tp = pp.periods,
          zp = pp.days,
          Op = pp.shortDays,
          Dp = pp.months,
          ap = pp.shortMonths,
          Bp = cZ(Tp),
          Ip = GZ(Tp),
          lp = cZ(zp),
          bp = GZ(zp),
          jp = cZ(Op),
          qp = GZ(Op),
          Cp = cZ(Dp),
          ip = GZ(Dp),
          Up = cZ(ap),
          rp = GZ(ap),
          dp = {
            a: function(pp) {
              return Op[pp.getDay()]
            },
            A: function(pp) {
              return zp[pp.getDay()]
            },
            b: function(pp) {
              return ap[pp.getMonth()]
            },
            B: function(pp) {
              return Dp[pp.getMonth()]
            },
            c: null,
            d: OT,
            e: OT,
            f: lT,
            g: ST,
            G: FT,
            H: DT,
            I: aT,
            j: BT,
            L: IT,
            m: bT,
            M: jT,
            p: function(pp) {
              return Tp[+(pp.getHours() >= 12)]
            },
            q: function(pp) {
              return 1 + ~~(pp.getMonth() / 3)
            },
            Q: tT,
            s: eT,
            S: qT,
            u: CT,
            U: iT,
            V: rT,
            w: dT,
            W: VT,
            x: null,
            X: null,
            y: vT,
            Y: RT,
            Z: AT,
            "%": hT
          },
          Vp = {
            a: function(pp) {
              return Op[pp.getUTCDay()]
            },
            A: function(pp) {
              return zp[pp.getUTCDay()]
            },
            b: function(pp) {
              return ap[pp.getUTCMonth()]
            },
            B: function(pp) {
              return Dp[pp.getUTCMonth()]
            },
            c: null,
            d: yT,
            e: yT,
            f: MT,
            g: YT,
            G: QT,
            H: sT,
            I: JT,
            j: LT,
            L: kT,
            m: nT,
            M: XT,
            p: function(pp) {
              return Tp[+(pp.getUTCHours() >= 12)]
            },
            q: function(pp) {
              return 1 + ~~(pp.getUTCMonth() / 3)
            },
            Q: tT,
            s: eT,
            S: mT,
            u: WT,
            U: cT,
            V: wT,
            w: PT,
            W: HT,
            x: null,
            X: null,
            y: uT,
            Y: xT,
            Z: ET,
            "%": hT
          },
          vp = {
            a: function(pp, op, gp) {
              var Zp = jp.exec(op.slice(gp));
              return Zp ? (pp.w = qp.get(Zp[0].toLowerCase()), gp + Zp[0].length) : -1
            },
            A: function(pp, op, gp) {
              var Zp = lp.exec(op.slice(gp));
              return Zp ? (pp.w = bp.get(Zp[0].toLowerCase()), gp + Zp[0].length) : -1
            },
            b: function(pp, op, gp) {
              var Zp = Up.exec(op.slice(gp));
              return Zp ? (pp.m = rp.get(Zp[0].toLowerCase()), gp + Zp[0].length) : -1
            },
            B: function(pp, op, gp) {
              var Zp = Cp.exec(op.slice(gp));
              return Zp ? (pp.m = ip.get(Zp[0].toLowerCase()), gp + Zp[0].length) : -1
            },
            c: function(pp, gp, Zp) {
              return Fp(pp, op, gp, Zp)
            },
            d: eZ,
            e: eZ,
            f: gT,
            g: QZ,
            G: xZ,
            H: KZ,
            I: KZ,
            j: fZ,
            L: oT,
            m: tZ,
            M: NZ,
            p: function(pp, op, gp) {
              var Zp = Bp.exec(op.slice(gp));
              return Zp ? (pp.p = Ip.get(Zp[0].toLowerCase()), gp + Zp[0].length) : -1
            },
            q: hZ,
            Q: TT,
            s: zT,
            S: pT,
            u: PZ,
            U: HZ,
            V: uZ,
            w: wZ,
            W: YZ,
            x: function(pp, op, Zp) {
              return Fp(pp, gp, op, Zp)
            },
            X: function(pp, op, gp) {
              return Fp(pp, Zp, op, gp)
            },
            y: QZ,
            Y: xZ,
            Z: EZ,
            "%": ZT
          };

        function Sp(pp, op) {
          return function(gp) {
            var Zp, Tp, zp, Op = [],
              Dp = -1,
              ap = 0,
              Bp = pp.length;
            for (gp instanceof Date || (gp = new Date(+gp)); ++Dp < Bp;) 37 === pp.charCodeAt(Dp) && (Op.push(pp.slice(ap, Dp)), null != (Tp = kZ[Zp = pp.charAt(++Dp)]) ? Zp = pp.charAt(++Dp) : Tp = "e" === Zp ? " " : "0", (zp = op[Zp]) && (Zp = zp(gp, Tp)), Op.push(Zp), ap = Dp + 1);
            return Op.push(pp.slice(ap, Dp)), Op.join("")
          }
        }

        function Rp(pp, op) {
          return function(gp) {
            var Zp, Tp, zp = yZ(1900, void 0, 1);
            if (Fp(zp, pp, gp += "", 0) != gp.length) return null;
            if ("Q" in zp) return new Date(zp.Q);
            if ("s" in zp) return new Date(1e3 * zp.s + ("L" in zp ? zp.L : 0));
            if (op && !("Z" in zp) && (zp.Z = 0), "p" in zp && (zp.H = zp.H % 12 + 12 * zp.p), void 0 === zp.m && (zp.m = "q" in zp ? zp.q : 0), "V" in zp) {
              if (zp.V < 1 || zp.V > 53) return null;
              "w" in zp || (zp.w = 1), "Z" in zp ? (Tp = (Zp = AZ(yZ(zp.y, 0, 1))).getUTCDay(), Zp = Tp > 4 || 0 === Tp ? BZ.ceil(Zp) : BZ(Zp), Zp = fg.offset(Zp, 7 * (zp.V - 1)), zp.y = Zp.getUTCFullYear(), zp.m = Zp.getUTCMonth(), zp.d = Zp.getUTCDate() + (zp.w + 6) % 7) : (Tp = (Zp = FZ(yZ(zp.y, 0, 1))).getDay(), Zp = Tp > 4 || 0 === Tp ? oZ.ceil(Zp) : oZ(Zp), Zp = eg.offset(Zp, 7 * (zp.V - 1)), zp.y = Zp.getFullYear(), zp.m = Zp.getMonth(), zp.d = Zp.getDate() + (zp.w + 6) % 7)
            } else("W" in zp || "U" in zp) && ("w" in zp || (zp.w = "u" in zp ? zp.u % 7 : "W" in zp ? 1 : 0), Tp = "Z" in zp ? AZ(yZ(zp.y, 0, 1)).getUTCDay() : FZ(yZ(zp.y, 0, 1)).getDay(), zp.m = 0, zp.d = "W" in zp ? (zp.w + 6) % 7 + 7 * zp.W - (Tp + 5) % 7 : zp.w + 7 * zp.U - (Tp + 6) % 7);
            return "Z" in zp ? (zp.H += zp.Z / 100 | 0, zp.M += zp.Z % 100, AZ(zp)) : FZ(zp)
          }
        }

        function Fp(pp, op, gp, Zp) {
          for (var Tp, zp, Op = 0, Dp = op.length, ap = gp.length; Op < Dp;) {
            if (Zp >= ap) return -1;
            if (37 === (Tp = op.charCodeAt(Op++))) {
              if (Tp = op.charAt(Op++), !(zp = vp[Tp in kZ ? op.charAt(Op++) : Tp]) || (Zp = zp(pp, gp, Zp)) < 0) return -1
            } else if (Tp != gp.charCodeAt(Zp++)) return -1
          }
          return Zp
        }
        return dp.x = Sp(gp, dp), dp.X = Sp(Zp, dp), dp.c = Sp(op, dp), Vp.x = Sp(gp, Vp), Vp.X = Sp(Zp, Vp), Vp.c = Sp(op, Vp), {
          format: function(pp) {
            var op = Sp(pp += "", dp);
            return op.toString = function() {
              return pp
            }, op
          },
          parse: function(pp) {
            var op = Rp(pp += "", !1);
            return op.toString = function() {
              return pp
            }, op
          },
          utcFormat: function(pp) {
            var op = Sp(pp += "", Vp);
            return op.toString = function() {
              return pp
            }, op
          },
          utcParse: function(pp) {
            var op = Rp(pp += "", !0);
            return op.toString = function() {
              return pp
            }, op
          }
        }
      }(pp), JZ = sZ.format, sZ.parse, LZ = sZ.utcFormat, sZ.utcParse
    }({
      dateTime: "%x, %X",
      date: "%-m/%-d/%Y",
      time: "%-I:%M:%S %p",
      periods: ["AM", "PM"],
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    });
    var Uz = gp(8828),
      rz = gp(8722);

    function dz(pp) {
      for (var op = pp.length, gp = new Array(op); --op >= 0;) gp[op] = op;
      return gp
    }

    function Vz(pp, op) {
      return pp[op]
    }

    function vz(pp) {
      const op = [];
      return op.key = pp, op
    }
    var Sz = gp(8778),
      Rz = gp.n(Sz),
      Fz = gp(8792),
      Az = gp.n(Fz),
      yz = gp(8038),
      sz = gp.n(yz),
      Jz = gp(7889),
      Lz = gp.n(Jz),
      kz = gp(7782),
      Mz = gp.n(kz),
      nz = gp(7808),
      Xz = gp.n(nz),
      mz = gp(8797),
      Wz = gp.n(mz),
      cz = gp(7794),
      Gz = gp.n(cz),
      wz = gp(8674),
      Pz = gp.n(wz),
      Hz = gp(8809),
      uz = gp.n(Hz),
      Yz = gp(8141),
      xz = gp.n(Yz),
      Qz = gp(8814),
      Ez = gp.n(Qz);

    function hz(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return tz(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(pp)) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return tz(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return tz(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tz(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var ez = function(pp) {
        return pp
      },
      fz = {
        "@@functional/placeholder": !0
      },
      Kz = function(pp) {
        return pp === fz
      },
      Nz = function(pp) {
        return function op() {
          return 0 === arguments.length || 1 === arguments.length && Kz(arguments.length <= 0 ? void 0 : arguments[0]) ? op : pp.apply(void 0, arguments)
        }
      },
      pO = function pp(op, gp) {
        return 1 === op ? gp : Nz((function() {
          for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
          var Op = Tp.filter((function(pp) {
            return pp !== fz
          })).length;
          return Op >= op ? gp.apply(void 0, Tp) : pp(op - Op, Nz((function() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            var zp = Tp.map((function(pp) {
              return Kz(pp) ? op.shift() : pp
            }));
            return gp.apply(void 0, hz(zp).concat(op))
          })))
        }))
      },
      oO = function(pp) {
        return pO(pp.length, pp)
      },
      gO = function(pp, op) {
        for (var gp = [], Zp = pp; Zp < op; ++Zp) gp[Zp - pp] = Zp;
        return gp
      },
      ZO = oO((function(pp, op) {
        return Array.isArray(op) ? op.map(pp) : Object.keys(op).map((function(pp) {
          return op[pp]
        })).map(pp)
      })),
      TO = function() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        if (!op.length) return ez;
        var Zp = op.reverse(),
          Tp = Zp[0],
          zp = Zp.slice(1);
        return function() {
          return zp.reduce((function(pp, op) {
            return op(pp)
          }), Tp.apply(void 0, arguments))
        }
      },
      zO = function(pp) {
        return Array.isArray(pp) ? pp.reverse() : pp.split("").reverse.join("")
      },
      OO = function(pp) {
        var op = null,
          gp = null;
        return function() {
          for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
          return op && Tp.every((function(pp, gp) {
            return pp === op[gp]
          })) ? gp : (op = Tp, gp = pp.apply(void 0, Tp))
        }
      };
    const DO = {
      rangeStep: function(pp, op, gp) {
        for (var Zp = new(Ez())(pp), Tp = 0, zp = []; Zp.lt(op) && Tp < 1e5;) zp.push(Zp.toNumber()), Zp = Zp.add(gp), Tp++;
        return zp
      },
      getDigitCount: function(pp) {
        return 0 === pp ? 1 : Math.floor(new(Ez())(pp).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: oO((function(pp, op, gp) {
        var Zp = +pp;
        return Zp + gp * (+op - Zp)
      })),
      uninterpolateNumber: oO((function(pp, op, gp) {
        var Zp = op - +pp;
        return (gp - pp) / (Zp = Zp || 1 / 0)
      })),
      uninterpolateTruncation: oO((function(pp, op, gp) {
        var Zp = op - +pp;
        return Zp = Zp || 1 / 0, Math.max(0, Math.min(1, (gp - pp) / Zp))
      }))
    };

    function aO(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return lO(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(pp)) return Array.from(pp)
      }(pp) || IO(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BO(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(pp))) return;
        var gp = [],
          Zp = !0,
          Tp = !1,
          zp = void 0;
        try {
          for (var Op, Dp = pp[Symbol.iterator](); !(Zp = (Op = Dp.next()).done) && (gp.push(Op.value), !op || gp.length !== op); Zp = !0);
        } catch (ap) {
          Tp = !0, zp = ap
        } finally {
          try {
            Zp || null == Dp.return || Dp.return()
          } finally {
            if (Tp) throw zp
          }
        }
        return gp
      }(pp, op) || IO(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IO(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return lO(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? lO(pp, op) : void 0
      }
    }

    function lO(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function bO(pp) {
      var op = BO(pp, 2),
        gp = op[0],
        Zp = op[1],
        Tp = gp,
        zp = Zp;
      return gp > Zp && (Tp = Zp, zp = gp), [Tp, zp]
    }

    function jO(pp, op, gp) {
      if (pp.lte(0)) return new(Ez())(0);
      var Zp = DO.getDigitCount(pp.toNumber()),
        Tp = new(Ez())(10).pow(Zp),
        zp = pp.div(Tp),
        Op = 1 !== Zp ? .05 : .1,
        Dp = new(Ez())(Math.ceil(zp.div(Op).toNumber())).add(gp).mul(Op).mul(Tp);
      return op ? Dp : new(Ez())(Math.ceil(Dp))
    }

    function qO(pp, op, gp) {
      var Zp = 1,
        Tp = new(Ez())(pp);
      if (!Tp.isint() && gp) {
        var zp = Math.abs(pp);
        zp < 1 ? (Zp = new(Ez())(10).pow(DO.getDigitCount(pp) - 1), Tp = new(Ez())(Math.floor(Tp.div(Zp).toNumber())).mul(Zp)) : zp > 1 && (Tp = new(Ez())(Math.floor(pp)))
      } else 0 === pp ? Tp = new(Ez())(Math.floor((op - 1) / 2)) : gp || (Tp = new(Ez())(Math.floor(pp)));
      var Op = Math.floor((op - 1) / 2);
      return TO(ZO((function(pp) {
        return Tp.add(new(Ez())(pp - Op).mul(Zp)).toNumber()
      })), gO)(0, op)
    }

    function CO(pp, op, gp, Zp) {
      var Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((op - pp) / (gp - 1))) return {
        step: new(Ez())(0),
        tickMin: new(Ez())(0),
        tickMax: new(Ez())(0)
      };
      var zp, Op = jO(new(Ez())(op).sub(pp).div(gp - 1), Zp, Tp);
      zp = pp <= 0 && op >= 0 ? new(Ez())(0) : (zp = new(Ez())(pp).add(op).div(2)).sub(new(Ez())(zp).mod(Op));
      var Dp = Math.ceil(zp.sub(pp).div(Op).toNumber()),
        ap = Math.ceil(new(Ez())(op).sub(zp).div(Op).toNumber()),
        Bp = Dp + ap + 1;
      return Bp > gp ? CO(pp, op, gp, Zp, Tp + 1) : (Bp < gp && (ap = op > 0 ? ap + (gp - Bp) : ap, Dp = op > 0 ? Dp : Dp + (gp - Bp)), {
        step: Op,
        tickMin: zp.sub(new(Ez())(Dp).mul(Op)),
        tickMax: zp.add(new(Ez())(ap).mul(Op))
      })
    }
    var iO = OO((function(pp) {
        var op = BO(pp, 2),
          gp = op[0],
          Zp = op[1],
          Tp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          zp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Op = Math.max(Tp, 2),
          Dp = BO(bO([gp, Zp]), 2),
          ap = Dp[0],
          Bp = Dp[1];
        if (ap === -1 / 0 || Bp === 1 / 0) {
          var Ip = Bp === 1 / 0 ? [ap].concat(aO(gO(0, Tp - 1).map((function() {
            return 1 / 0
          })))) : [].concat(aO(gO(0, Tp - 1).map((function() {
            return -1 / 0
          }))), [Bp]);
          return gp > Zp ? zO(Ip) : Ip
        }
        if (ap === Bp) return qO(ap, Tp, zp);
        var lp = CO(ap, Bp, Op, zp),
          bp = lp.step,
          jp = lp.tickMin,
          qp = lp.tickMax,
          Cp = DO.rangeStep(jp, qp.add(new(Ez())(.1).mul(bp)), bp);
        return gp > Zp ? zO(Cp) : Cp
      })),
      UO = (OO((function(pp) {
        var op = BO(pp, 2),
          gp = op[0],
          Zp = op[1],
          Tp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          zp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Op = Math.max(Tp, 2),
          Dp = BO(bO([gp, Zp]), 2),
          ap = Dp[0],
          Bp = Dp[1];
        if (ap === -1 / 0 || Bp === 1 / 0) return [gp, Zp];
        if (ap === Bp) return qO(ap, Tp, zp);
        var Ip = jO(new(Ez())(Bp).sub(ap).div(Op - 1), zp, 0),
          lp = TO(ZO((function(pp) {
            return new(Ez())(ap).add(new(Ez())(pp).mul(Ip)).toNumber()
          })), gO)(0, Op).filter((function(pp) {
            return pp >= ap && pp <= Bp
          }));
        return gp > Zp ? zO(lp) : lp
      })), OO((function(pp, op) {
        var gp = BO(pp, 2),
          Zp = gp[0],
          Tp = gp[1],
          zp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Op = BO(bO([Zp, Tp]), 2),
          Dp = Op[0],
          ap = Op[1];
        if (Dp === -1 / 0 || ap === 1 / 0) return [Zp, Tp];
        if (Dp === ap) return [Dp];
        var Bp = Math.max(op, 2),
          Ip = jO(new(Ez())(ap).sub(Dp).div(Bp - 1), zp, 0),
          lp = [].concat(aO(DO.rangeStep(new(Ez())(Dp), new(Ez())(ap).sub(new(Ez())(.99).mul(Ip)), Ip)), [ap]);
        return Zp > Tp ? zO(lp) : lp
      }))),
      rO = gp(8820),
      dO = gp(7775),
      VO = gp(8053),
      vO = gp(8824);

    function SO(pp) {
      return SO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, SO(pp)
    }

    function RO(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return FO(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || function(pp, op) {
        if (!pp) return;
        if ("string" === typeof pp) return FO(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        "Object" === gp && pp.constructor && (gp = pp.constructor.name);
        if ("Map" === gp || "Set" === gp) return Array.from(pp);
        if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return FO(pp, op)
      }(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FO(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function AO(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function yO(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? AO(Object(gp), !0).forEach((function(op) {
          sO(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : AO(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function sO(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != SO(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != SO(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == SO(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function JO(pp, op, gp) {
      return sz()(pp) || sz()(op) ? gp : (0, dO.s)(op) ? Xz()(pp, op, gp) : Lz()(op) ? op(pp) : gp
    }

    function LO(pp, op, gp, Zp) {
      var Tp = Wz()(pp, (function(pp) {
        return JO(pp, op)
      }));
      if ("number" === gp) {
        var zp = Tp.filter((function(pp) {
          return (0, dO.u)(pp) || parseFloat(pp)
        }));
        return zp.length ? [Az()(zp), Rz()(zp)] : [1 / 0, -1 / 0]
      }
      return (Zp ? Tp.filter((function(pp) {
        return !sz()(pp)
      })) : Tp).map((function(pp) {
        return (0, dO.s)(pp) || pp instanceof Date ? pp : ""
      }))
    }
    var kO = function(pp) {
        var op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Zp = arguments.length > 2 ? arguments[2] : void 0,
          Tp = arguments.length > 3 ? arguments[3] : void 0,
          zp = -1,
          Op = null !== (op = null === gp || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0;
        if (Op <= 1) return 0;
        if (Tp && "angleAxis" === Tp.axisType && Math.abs(Math.abs(Tp.range[1] - Tp.range[0]) - 360) <= 1e-6)
          for (var Dp = Tp.range, ap = 0; ap < Op; ap++) {
            var Bp = ap > 0 ? Zp[ap - 1].coordinate : Zp[Op - 1].coordinate,
              Ip = Zp[ap].coordinate,
              lp = ap >= Op - 1 ? Zp[0].coordinate : Zp[ap + 1].coordinate,
              bp = void 0;
            if ((0, dO.y)(Ip - Bp) !== (0, dO.y)(lp - Ip)) {
              var jp = [];
              if ((0, dO.y)(lp - Ip) === (0, dO.y)(Dp[1] - Dp[0])) {
                bp = lp;
                var qp = Ip + Dp[1] - Dp[0];
                jp[0] = Math.min(qp, (qp + Bp) / 2), jp[1] = Math.max(qp, (qp + Bp) / 2)
              } else {
                bp = Bp;
                var Cp = lp + Dp[1] - Dp[0];
                jp[0] = Math.min(Ip, (Cp + Ip) / 2), jp[1] = Math.max(Ip, (Cp + Ip) / 2)
              }
              var ip = [Math.min(Ip, (bp + Ip) / 2), Math.max(Ip, (bp + Ip) / 2)];
              if (pp > ip[0] && pp <= ip[1] || pp >= jp[0] && pp <= jp[1]) {
                zp = Zp[ap].index;
                break
              }
            } else {
              var Up = Math.min(Bp, lp),
                rp = Math.max(Bp, lp);
              if (pp > (Up + Ip) / 2 && pp <= (rp + Ip) / 2) {
                zp = Zp[ap].index;
                break
              }
            }
          } else
            for (var dp = 0; dp < Op; dp++)
              if (0 === dp && pp <= (gp[dp].coordinate + gp[dp + 1].coordinate) / 2 || dp > 0 && dp < Op - 1 && pp > (gp[dp].coordinate + gp[dp - 1].coordinate) / 2 && pp <= (gp[dp].coordinate + gp[dp + 1].coordinate) / 2 || dp === Op - 1 && pp > (gp[dp].coordinate + gp[dp - 1].coordinate) / 2) {
                zp = gp[dp].index;
                break
              } return zp
      },
      MO = function(pp) {
        var op, gp, Zp = pp.type.displayName,
          Tp = null !== (op = pp.type) && void 0 !== op && op.defaultProps ? yO(yO({}, pp.type.defaultProps), pp.props) : pp.props,
          zp = Tp.stroke,
          Op = Tp.fill;
        switch (Zp) {
          case "Line":
            gp = zp;
            break;
          case "Area":
          case "Radar":
            gp = zp && "none" !== zp ? zp : Op;
            break;
          default:
            gp = Op
        }
        return gp
      },
      nO = function(pp) {
        var op = pp.barSize,
          gp = pp.totalSize,
          Zp = pp.stackGroups,
          Tp = void 0 === Zp ? {} : Zp;
        if (!Tp) return {};
        for (var zp = {}, Op = Object.keys(Tp), Dp = 0, ap = Op.length; Dp < ap; Dp++)
          for (var Bp = Tp[Op[Dp]].stackGroups, Ip = Object.keys(Bp), lp = 0, bp = Ip.length; lp < bp; lp++) {
            var jp = Bp[Ip[lp]],
              qp = jp.items,
              Cp = jp.cateAxisId,
              ip = qp.filter((function(pp) {
                return (0, VO.n)(pp.type).indexOf("Bar") >= 0
              }));
            if (ip && ip.length) {
              var Up = ip[0].type.defaultProps,
                rp = void 0 !== Up ? yO(yO({}, Up), ip[0].props) : ip[0].props,
                dp = rp.barSize,
                Vp = rp[Cp];
              zp[Vp] || (zp[Vp] = []);
              var vp = sz()(dp) ? op : dp;
              zp[Vp].push({
                item: ip[0],
                stackList: ip.slice(1),
                barSize: sz()(vp) ? void 0 : (0, dO.o)(vp, gp, 0)
              })
            }
          }
        return zp
      },
      XO = function(pp) {
        var op = pp.barGap,
          gp = pp.barCategoryGap,
          Zp = pp.bandSize,
          Tp = pp.sizeList,
          zp = void 0 === Tp ? [] : Tp,
          Op = pp.maxBarSize,
          Dp = zp.length;
        if (Dp < 1) return null;
        var ap, Bp = (0, dO.o)(op, Zp, 0, !0),
          Ip = [];
        if (zp[0].barSize === +zp[0].barSize) {
          var lp = !1,
            bp = Zp / Dp,
            jp = zp.reduce((function(pp, op) {
              return pp + op.barSize || 0
            }), 0);
          (jp += (Dp - 1) * Bp) >= Zp && (jp -= (Dp - 1) * Bp, Bp = 0), jp >= Zp && bp > 0 && (lp = !0, jp = Dp * (bp *= .9));
          var qp = {
            offset: ((Zp - jp) / 2 | 0) - Bp,
            size: 0
          };
          ap = zp.reduce((function(pp, op) {
            var gp = {
                item: op.item,
                position: {
                  offset: qp.offset + qp.size + Bp,
                  size: lp ? bp : op.barSize
                }
              },
              Zp = [].concat(RO(pp), [gp]);
            return qp = Zp[Zp.length - 1].position, op.stackList && op.stackList.length && op.stackList.forEach((function(pp) {
              Zp.push({
                item: pp,
                position: qp
              })
            })), Zp
          }), Ip)
        } else {
          var Cp = (0, dO.o)(gp, Zp, 0, !0);
          Zp - 2 * Cp - (Dp - 1) * Bp <= 0 && (Bp = 0);
          var ip = (Zp - 2 * Cp - (Dp - 1) * Bp) / Dp;
          ip > 1 && (ip >>= 0);
          var Up = Op === +Op ? Math.min(ip, Op) : ip;
          ap = zp.reduce((function(pp, op, gp) {
            var Zp = [].concat(RO(pp), [{
              item: op.item,
              position: {
                offset: Cp + (ip + Bp) * gp + (ip - Up) / 2,
                size: Up
              }
            }]);
            return op.stackList && op.stackList.length && op.stackList.forEach((function(pp) {
              Zp.push({
                item: pp,
                position: Zp[Zp.length - 1].position
              })
            })), Zp
          }), Ip)
        }
        return ap
      },
      mO = function(pp, op, gp, Zp) {
        var Tp = gp.children,
          zp = gp.width,
          Op = gp.margin,
          Dp = zp - (Op.left || 0) - (Op.right || 0),
          ap = (0, vO.c)({
            children: Tp,
            legendWidth: Dp
          });
        if (ap) {
          var Bp = Zp || {},
            Ip = Bp.width,
            lp = Bp.height,
            bp = ap.align,
            jp = ap.verticalAlign,
            qp = ap.layout;
          if (("vertical" === qp || "horizontal" === qp && "middle" === jp) && "center" !== bp && (0, dO.u)(pp[bp])) return yO(yO({}, pp), {}, sO({}, bp, pp[bp] + (Ip || 0)));
          if (("horizontal" === qp || "vertical" === qp && "center" === bp) && "middle" !== jp && (0, dO.u)(pp[jp])) return yO(yO({}, pp), {}, sO({}, jp, pp[jp] + (lp || 0)))
        }
        return pp
      },
      WO = function(pp, op, gp, Zp, Tp) {
        var zp = op.props.children,
          Op = (0, VO.h)(zp, rO.d).filter((function(pp) {
            return function(pp, op, gp) {
              return !!sz()(op) || ("horizontal" === pp ? "yAxis" === op : "vertical" === pp || "x" === gp ? "xAxis" === op : "y" !== gp || "yAxis" === op)
            }(Zp, Tp, pp.props.direction)
          }));
        if (Op && Op.length) {
          var Dp = Op.map((function(pp) {
            return pp.props.dataKey
          }));
          return pp.reduce((function(pp, op) {
            var Zp = JO(op, gp);
            if (sz()(Zp)) return pp;
            var Tp = Array.isArray(Zp) ? [Az()(Zp), Rz()(Zp)] : [Zp, Zp],
              zp = Dp.reduce((function(pp, gp) {
                var Zp = JO(op, gp, 0),
                  zp = Tp[0] - Math.abs(Array.isArray(Zp) ? Zp[0] : Zp),
                  Op = Tp[1] + Math.abs(Array.isArray(Zp) ? Zp[1] : Zp);
                return [Math.min(zp, pp[0]), Math.max(Op, pp[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(zp[0], pp[0]), Math.max(zp[1], pp[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      cO = function(pp, op, gp, Zp, Tp) {
        var zp = op.map((function(op) {
          return WO(pp, op, gp, Tp, Zp)
        })).filter((function(pp) {
          return !sz()(pp)
        }));
        return zp && zp.length ? zp.reduce((function(pp, op) {
          return [Math.min(pp[0], op[0]), Math.max(pp[1], op[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      GO = function(pp, op, gp, Zp, Tp) {
        var zp = op.map((function(op) {
          var zp = op.props.dataKey;
          return "number" === gp && zp && WO(pp, op, zp, Zp) || LO(pp, zp, gp, Tp)
        }));
        if ("number" === gp) return zp.reduce((function(pp, op) {
          return [Math.min(pp[0], op[0]), Math.max(pp[1], op[1])]
        }), [1 / 0, -1 / 0]);
        var Op = {};
        return zp.reduce((function(pp, op) {
          for (var gp = 0, Zp = op.length; gp < Zp; gp++) Op[op[gp]] || (Op[op[gp]] = !0, pp.push(op[gp]));
          return pp
        }), [])
      },
      wO = function(pp, op) {
        return "horizontal" === pp && "xAxis" === op || "vertical" === pp && "yAxis" === op || "centric" === pp && "angleAxis" === op || "radial" === pp && "radiusAxis" === op
      },
      PO = function(pp, op, gp, Zp) {
        if (Zp) return pp.map((function(pp) {
          return pp.coordinate
        }));
        var Tp, zp, Op = pp.map((function(pp) {
          return pp.coordinate === op && (Tp = !0), pp.coordinate === gp && (zp = !0), pp.coordinate
        }));
        return Tp || Op.push(op), zp || Op.push(gp), Op
      },
      HO = function(pp, op, gp) {
        if (!pp) return null;
        var Zp = pp.scale,
          Tp = pp.duplicateDomain,
          zp = pp.type,
          Op = pp.range,
          Dp = "scaleBand" === pp.realScaleType ? Zp.bandwidth() / 2 : 2,
          ap = (op || gp) && "category" === zp && Zp.bandwidth ? Zp.bandwidth() / Dp : 0;
        return ap = "angleAxis" === pp.axisType && (null === Op || void 0 === Op ? void 0 : Op.length) >= 2 ? 2 * (0, dO.y)(Op[0] - Op[1]) * ap : ap, op && (pp.ticks || pp.niceTicks) ? (pp.ticks || pp.niceTicks).map((function(pp) {
          var op = Tp ? Tp.indexOf(pp) : pp;
          return {
            coordinate: Zp(op) + ap,
            value: pp,
            offset: ap
          }
        })).filter((function(pp) {
          return !Gz()(pp.coordinate)
        })) : pp.isCategorical && pp.categoricalDomain ? pp.categoricalDomain.map((function(pp, op) {
          return {
            coordinate: Zp(pp) + ap,
            value: pp,
            index: op,
            offset: ap
          }
        })) : Zp.ticks && !gp ? Zp.ticks(pp.tickCount).map((function(pp) {
          return {
            coordinate: Zp(pp) + ap,
            value: pp,
            offset: ap
          }
        })) : Zp.domain().map((function(pp, op) {
          return {
            coordinate: Zp(pp) + ap,
            value: Tp ? Tp[pp] : pp,
            index: op,
            offset: ap
          }
        }))
      },
      uO = new WeakMap,
      YO = function(pp, op) {
        if ("function" !== typeof op) return pp;
        uO.has(pp) || uO.set(pp, new WeakMap);
        var gp = uO.get(pp);
        if (gp.has(op)) return gp.get(op);
        var Zp = function() {
          pp.apply(void 0, arguments), op.apply(void 0, arguments)
        };
        return gp.set(op, Zp), Zp
      },
      xO = function(pp, op, gp) {
        var zp = pp.scale,
          Op = pp.type,
          Dp = pp.layout,
          ap = pp.axisType;
        if ("auto" === zp) return "radial" === Dp && "radiusAxis" === ap ? {
          scale: Tp.b(),
          realScaleType: "band"
        } : "radial" === Dp && "angleAxis" === ap ? {
          scale: fo(),
          realScaleType: "linear"
        } : "category" === Op && op && (op.indexOf("LineChart") >= 0 || op.indexOf("AreaChart") >= 0 || op.indexOf("ComposedChart") >= 0 && !gp) ? {
          scale: Tp.f(),
          realScaleType: "point"
        } : "category" === Op ? {
          scale: Tp.b(),
          realScaleType: "band"
        } : {
          scale: fo(),
          realScaleType: "linear"
        };
        if (Mz()(zp)) {
          var Bp = "scale".concat(Pz()(zp));
          return {
            scale: (Zp[Bp] || Tp.f)(),
            realScaleType: Zp[Bp] ? Bp : "point"
          }
        }
        return Lz()(zp) ? {
          scale: zp
        } : {
          scale: Tp.f(),
          realScaleType: "point"
        }
      },
      QO = 1e-4,
      EO = function(pp) {
        var op = pp.domain();
        if (op && !(op.length <= 2)) {
          var gp = op.length,
            Zp = pp.range(),
            Tp = Math.min(Zp[0], Zp[1]) - QO,
            zp = Math.max(Zp[0], Zp[1]) + QO,
            Op = pp(op[0]),
            Dp = pp(op[gp - 1]);
          (Op < Tp || Op > zp || Dp < Tp || Dp > zp) && pp.domain([op[0], op[gp - 1]])
        }
      },
      hO = function(pp, op) {
        if (!pp) return null;
        for (var gp = 0, Zp = pp.length; gp < Zp; gp++)
          if (pp[gp].item === op) return pp[gp].position;
        return null
      },
      tO = function(pp, op) {
        if (!op || 2 !== op.length || !(0, dO.u)(op[0]) || !(0, dO.u)(op[1])) return pp;
        var gp = Math.min(op[0], op[1]),
          Zp = Math.max(op[0], op[1]),
          Tp = [pp[0], pp[1]];
        return (!(0, dO.u)(pp[0]) || pp[0] < gp) && (Tp[0] = gp), (!(0, dO.u)(pp[1]) || pp[1] > Zp) && (Tp[1] = Zp), Tp[0] > Zp && (Tp[0] = Zp), Tp[1] < gp && (Tp[1] = gp), Tp
      },
      eO = {
        sign: function(pp) {
          var op = pp.length;
          if (!(op <= 0))
            for (var gp = 0, Zp = pp[0].length; gp < Zp; ++gp)
              for (var Tp = 0, zp = 0, Op = 0; Op < op; ++Op) {
                var Dp = Gz()(pp[Op][gp][1]) ? pp[Op][gp][0] : pp[Op][gp][1];
                Dp >= 0 ? (pp[Op][gp][0] = Tp, pp[Op][gp][1] = Tp + Dp, Tp = pp[Op][gp][1]) : (pp[Op][gp][0] = zp, pp[Op][gp][1] = zp + Dp, zp = pp[Op][gp][1])
              }
        },
        expand: function(pp, op) {
          if ((Zp = pp.length) > 0) {
            for (var gp, Zp, Tp, zp = 0, Op = pp[0].length; zp < Op; ++zp) {
              for (Tp = gp = 0; gp < Zp; ++gp) Tp += pp[gp][zp][1] || 0;
              if (Tp)
                for (gp = 0; gp < Zp; ++gp) pp[gp][zp][1] /= Tp
            }
            iz(pp, op)
          }
        },
        none: iz,
        silhouette: function(pp, op) {
          if ((gp = pp.length) > 0) {
            for (var gp, Zp = 0, Tp = pp[op[0]], zp = Tp.length; Zp < zp; ++Zp) {
              for (var Op = 0, Dp = 0; Op < gp; ++Op) Dp += pp[Op][Zp][1] || 0;
              Tp[Zp][1] += Tp[Zp][0] = -Dp / 2
            }
            iz(pp, op)
          }
        },
        wiggle: function(pp, op) {
          if ((Tp = pp.length) > 0 && (Zp = (gp = pp[op[0]]).length) > 0) {
            for (var gp, Zp, Tp, zp = 0, Op = 1; Op < Zp; ++Op) {
              for (var Dp = 0, ap = 0, Bp = 0; Dp < Tp; ++Dp) {
                for (var Ip = pp[op[Dp]], lp = Ip[Op][1] || 0, bp = (lp - (Ip[Op - 1][1] || 0)) / 2, jp = 0; jp < Dp; ++jp) {
                  var qp = pp[op[jp]];
                  bp += (qp[Op][1] || 0) - (qp[Op - 1][1] || 0)
                }
                ap += lp, Bp += bp * lp
              }
              gp[Op - 1][1] += gp[Op - 1][0] = zp, ap && (zp -= Bp / ap)
            }
            gp[Op - 1][1] += gp[Op - 1][0] = zp, iz(pp, op)
          }
        },
        positive: function(pp) {
          var op = pp.length;
          if (!(op <= 0))
            for (var gp = 0, Zp = pp[0].length; gp < Zp; ++gp)
              for (var Tp = 0, zp = 0; zp < op; ++zp) {
                var Op = Gz()(pp[zp][gp][1]) ? pp[zp][gp][0] : pp[zp][gp][1];
                Op >= 0 ? (pp[zp][gp][0] = Tp, pp[zp][gp][1] = Tp + Op, Tp = pp[zp][gp][1]) : (pp[zp][gp][0] = 0, pp[zp][gp][1] = 0)
              }
        }
      },
      fO = function(pp, op, gp) {
        var Zp = op.map((function(pp) {
            return pp.props.dataKey
          })),
          Tp = eO[gp],
          zp = function() {
            var pp = (0, rz.b)([]),
              op = dz,
              gp = iz,
              Zp = Vz;

            function Tp(Tp) {
              var zp, Op, Dp = Array.from(pp.apply(this, arguments), vz),
                ap = Dp.length,
                Bp = -1;
              for (const pp of Tp)
                for (zp = 0, ++Bp; zp < ap; ++zp)(Dp[zp][Bp] = [0, +Zp(pp, Dp[zp].key, Bp, Tp)]).data = pp;
              for (zp = 0, Op = (0, Uz.b)(op(Dp)); zp < ap; ++zp) Dp[Op[zp]].index = zp;
              return gp(Dp, Op), Dp
            }
            return Tp.keys = function(op) {
              return arguments.length ? (pp = "function" === typeof op ? op : (0, rz.b)(Array.from(op)), Tp) : pp
            }, Tp.value = function(pp) {
              return arguments.length ? (Zp = "function" === typeof pp ? pp : (0, rz.b)(+pp), Tp) : Zp
            }, Tp.order = function(pp) {
              return arguments.length ? (op = null == pp ? dz : "function" === typeof pp ? pp : (0, rz.b)(Array.from(pp)), Tp) : op
            }, Tp.offset = function(pp) {
              return arguments.length ? (gp = null == pp ? iz : pp, Tp) : gp
            }, Tp
          }().keys(Zp).value((function(pp, op) {
            return +JO(pp, op, 0)
          })).order(dz).offset(Tp);
        return zp(pp)
      },
      KO = function(pp, op, gp, Zp, Tp, zp) {
        if (!pp) return null;
        var Op = (zp ? op.reverse() : op).reduce((function(pp, op) {
          var Tp, zp = null !== (Tp = op.type) && void 0 !== Tp && Tp.defaultProps ? yO(yO({}, op.type.defaultProps), op.props) : op.props,
            Op = zp.stackId;
          if (zp.hide) return pp;
          var Dp = zp[gp],
            ap = pp[Dp] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, dO.s)(Op)) {
            var Bp = ap.stackGroups[Op] || {
              numericAxisId: gp,
              cateAxisId: Zp,
              items: []
            };
            Bp.items.push(op), ap.hasStack = !0, ap.stackGroups[Op] = Bp
          } else ap.stackGroups[(0, dO.A)("_stackId_")] = {
            numericAxisId: gp,
            cateAxisId: Zp,
            items: [op]
          };
          return yO(yO({}, pp), {}, sO({}, Dp, ap))
        }), {});
        return Object.keys(Op).reduce((function(op, zp) {
          var Dp = Op[zp];
          if (Dp.hasStack) {
            Dp.stackGroups = Object.keys(Dp.stackGroups).reduce((function(op, zp) {
              var Op = Dp.stackGroups[zp];
              return yO(yO({}, op), {}, sO({}, zp, {
                numericAxisId: gp,
                cateAxisId: Zp,
                items: Op.items,
                stackedData: fO(pp, Op.items, Tp)
              }))
            }), {})
          }
          return yO(yO({}, op), {}, sO({}, zp, Dp))
        }), {})
      },
      NO = function(pp, op) {
        var gp = op.realScaleType,
          Zp = op.type,
          Tp = op.tickCount,
          zp = op.originalDomain,
          Op = op.allowDecimals,
          Dp = gp || op.scale;
        if ("auto" !== Dp && "linear" !== Dp) return null;
        if (Tp && "number" === Zp && zp && ("auto" === zp[0] || "auto" === zp[1])) {
          var ap = pp.domain();
          if (!ap.length) return null;
          var Bp = iO(ap, Tp, Op);
          return pp.domain([Az()(Bp), Rz()(Bp)]), {
            niceTicks: Bp
          }
        }
        if (Tp && "number" === Zp) {
          var Ip = pp.domain();
          return {
            niceTicks: UO(Ip, Tp, Op)
          }
        }
        return null
      };

    function pD(pp) {
      var op = pp.axis,
        gp = pp.ticks,
        Zp = pp.bandSize,
        Tp = pp.entry,
        zp = pp.index,
        Op = pp.dataKey;
      if ("category" === op.type) {
        if (!op.allowDuplicatedCategory && op.dataKey && !sz()(Tp[op.dataKey])) {
          var Dp = (0, dO.f)(gp, "value", Tp[op.dataKey]);
          if (Dp) return Dp.coordinate + Zp / 2
        }
        return gp[zp] ? gp[zp].coordinate + Zp / 2 : null
      }
      var ap = JO(Tp, sz()(Op) ? op.dataKey : Op);
      return sz()(ap) ? null : op.scale(ap)
    }
    var oD = function(pp) {
        var op = pp.axis,
          gp = pp.ticks,
          Zp = pp.offset,
          Tp = pp.bandSize,
          zp = pp.entry,
          Op = pp.index;
        if ("category" === op.type) return gp[Op] ? gp[Op].coordinate + Zp : null;
        var Dp = JO(zp, op.dataKey, op.domain[Op]);
        return sz()(Dp) ? null : op.scale(Dp) - Tp / 2 + Zp
      },
      gD = function(pp) {
        var op = pp.numericAxis,
          gp = op.scale.domain();
        if ("number" === op.type) {
          var Zp = Math.min(gp[0], gp[1]),
            Tp = Math.max(gp[0], gp[1]);
          return Zp <= 0 && Tp >= 0 ? 0 : Tp < 0 ? Tp : Zp
        }
        return gp[0]
      },
      ZD = function(pp, op) {
        var gp, Zp = (null !== (gp = pp.type) && void 0 !== gp && gp.defaultProps ? yO(yO({}, pp.type.defaultProps), pp.props) : pp.props).stackId;
        if ((0, dO.s)(Zp)) {
          var Tp = op[Zp];
          if (Tp) {
            var zp = Tp.items.indexOf(pp);
            return zp >= 0 ? Tp.stackedData[zp] : null
          }
        }
        return null
      },
      TD = function(pp, op, gp) {
        return Object.keys(pp).reduce((function(Zp, Tp) {
          var zp = pp[Tp].stackedData.reduce((function(pp, Zp) {
            var Tp = Zp.slice(op, gp + 1).reduce((function(pp, op) {
              return [Az()(op.concat([pp[0]]).filter(dO.u)), Rz()(op.concat([pp[1]]).filter(dO.u))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(pp[0], Tp[0]), Math.max(pp[1], Tp[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(zp[0], Zp[0]), Math.max(zp[1], Zp[1])]
        }), [1 / 0, -1 / 0]).map((function(pp) {
          return pp === 1 / 0 || pp === -1 / 0 ? 0 : pp
        }))
      },
      zD = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      OD = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      DD = function(pp, op, gp) {
        if (Lz()(pp)) return pp(op, gp);
        if (!Array.isArray(pp)) return op;
        var Zp = [];
        if ((0, dO.u)(pp[0])) Zp[0] = gp ? pp[0] : Math.min(pp[0], op[0]);
        else if (zD.test(pp[0])) {
          var Tp = +zD.exec(pp[0])[1];
          Zp[0] = op[0] - Tp
        } else Lz()(pp[0]) ? Zp[0] = pp[0](op[0]) : Zp[0] = op[0];
        if ((0, dO.u)(pp[1])) Zp[1] = gp ? pp[1] : Math.max(pp[1], op[1]);
        else if (OD.test(pp[1])) {
          var zp = +OD.exec(pp[1])[1];
          Zp[1] = op[1] + zp
        } else Lz()(pp[1]) ? Zp[1] = pp[1](op[1]) : Zp[1] = op[1];
        return Zp
      },
      aD = function(pp, op, gp) {
        if (pp && pp.scale && pp.scale.bandwidth) {
          var Zp = pp.scale.bandwidth();
          if (!gp || Zp > 0) return Zp
        }
        if (pp && op && op.length >= 2) {
          for (var Tp = xz()(op, (function(pp) {
              return pp.coordinate
            })), zp = 1 / 0, Op = 1, Dp = Tp.length; Op < Dp; Op++) {
            var ap = Tp[Op],
              Bp = Tp[Op - 1];
            zp = Math.min((ap.coordinate || 0) - (Bp.coordinate || 0), zp)
          }
          return zp === 1 / 0 ? 0 : zp
        }
        return gp ? void 0 : 0
      },
      BD = function(pp, op, gp) {
        return pp && pp.length ? uz()(pp, Xz()(gp, "type.defaultProps.domain")) ? op : pp : op
      },
      ID = function(pp, op) {
        var gp = pp.type.defaultProps ? yO(yO({}, pp.type.defaultProps), pp.props) : pp.props,
          Zp = gp.dataKey,
          Tp = gp.name,
          zp = gp.unit,
          Op = gp.formatter,
          Dp = gp.tooltipType,
          ap = gp.chartType,
          Bp = gp.hide;
        return yO(yO({}, (0, VO.d)(pp, !1)), {}, {
          dataKey: Zp,
          unit: zp,
          formatter: Op,
          name: Tp || Zp,
          color: MO(pp),
          value: JO(op, Zp),
          type: Dp,
          payload: op,
          chartType: ap,
          hide: Bp
        })
      }
  },
  8754: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      g: () => lp
    });
    var Zp = gp(8596);

    function Tp(pp) {
      return Tp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Tp(pp)
    }

    function zp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Op(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? zp(Object(gp), !0).forEach((function(op) {
          Dp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : zp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Dp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Tp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Tp(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Tp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var ap = {
        widthCache: {},
        cacheCount: 0
      },
      Bp = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Ip = "recharts_measurement_span";
    var lp = function(pp) {
        var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === pp || null === pp || Zp.b.isSsr) return {
          width: 0,
          height: 0
        };
        var gp = function(pp) {
            var op = Op({}, pp);
            return Object.keys(op).forEach((function(pp) {
              op[pp] || delete op[pp]
            })), op
          }(op),
          Tp = JSON.stringify({
            text: pp,
            copyStyle: gp
          });
        if (ap.widthCache[Tp]) return ap.widthCache[Tp];
        try {
          var zp = document.getElementById(Ip);
          zp || ((zp = document.createElement("span")).setAttribute("id", Ip), zp.setAttribute("aria-hidden", "true"), document.body.appendChild(zp));
          var Dp = Op(Op({}, Bp), gp);
          Object.assign(zp.style, Dp), zp.textContent = "".concat(pp);
          var lp = zp.getBoundingClientRect(),
            bp = {
              width: lp.width,
              height: lp.height
            };
          return ap.widthCache[Tp] = bp, ++ap.cacheCount > 2e3 && (ap.cacheCount = 0, ap.widthCache = {}), bp
        } catch (jp) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      bp = function(pp) {
        return {
          top: pp.top + window.scrollY - document.documentElement.clientTop,
          left: pp.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7775: (pp, op, gp) => {
    gp.d(op, {
      A: () => dp,
      d: () => yp,
      f: () => Fp,
      j: () => vp,
      k: () => Ap,
      o: () => Vp,
      p: () => Sp,
      q: () => Rp,
      r: () => ip,
      s: () => Up,
      u: () => Cp,
      x: () => qp,
      y: () => jp
    });
    var Zp = gp(7782),
      Tp = gp.n(Zp),
      zp = gp(7794),
      Op = gp.n(zp),
      Dp = gp(7808),
      ap = gp.n(Dp),
      Bp = gp(7800),
      Ip = gp.n(Bp),
      lp = gp(8038),
      bp = gp.n(lp),
      jp = function(pp) {
        return 0 === pp ? 0 : pp > 0 ? 1 : -1
      },
      qp = function(pp) {
        return Tp()(pp) && pp.indexOf("%") === pp.length - 1
      },
      Cp = function(pp) {
        return Ip()(pp) && !Op()(pp)
      },
      ip = function(pp) {
        return bp()(pp)
      },
      Up = function(pp) {
        return Cp(pp) || Tp()(pp)
      },
      rp = 0,
      dp = function(pp) {
        var op = ++rp;
        return "".concat(pp || "").concat(op)
      },
      Vp = function(pp, op) {
        var gp, Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Cp(pp) && !Tp()(pp)) return Zp;
        if (qp(pp)) {
          var Dp = pp.indexOf("%");
          gp = op * parseFloat(pp.slice(0, Dp)) / 100
        } else gp = +pp;
        return Op()(gp) && (gp = Zp), zp && gp > op && (gp = op), gp
      },
      vp = function(pp) {
        if (!pp) return null;
        var op = Object.keys(pp);
        return op && op.length ? pp[op[0]] : null
      },
      Sp = function(pp) {
        if (!Array.isArray(pp)) return !1;
        for (var op = pp.length, gp = {}, Zp = 0; Zp < op; Zp++) {
          if (gp[pp[Zp]]) return !0;
          gp[pp[Zp]] = !0
        }
        return !1
      },
      Rp = function(pp, op) {
        return Cp(pp) && Cp(op) ? function(gp) {
          return pp + gp * (op - pp)
        } : function() {
          return op
        }
      };

    function Fp(pp, op, gp) {
      return pp && pp.length ? pp.find((function(pp) {
        return pp && ("function" === typeof op ? op(pp) : ap()(pp, op)) === gp
      })) : null
    }
    var Ap = function(pp) {
        if (!pp || !pp.length) return null;
        for (var op = pp.length, gp = 0, Zp = 0, Tp = 0, zp = 0, Op = 1 / 0, Dp = -1 / 0, ap = 0, Bp = 0, Ip = 0; Ip < op; Ip++) gp += ap = pp[Ip].cx || 0, Zp += Bp = pp[Ip].cy || 0, Tp += ap * Bp, zp += ap * ap, Op = Math.min(Op, ap), Dp = Math.max(Dp, ap);
        var lp = op * zp !== gp * gp ? (op * Tp - gp * Zp) / (op * zp - gp * gp) : 0;
        return {
          xmin: Op,
          xmax: Dp,
          a: lp,
          b: (Zp - lp * gp) / op
        }
      },
      yp = function(pp, op) {
        return Cp(pp) && Cp(op) ? pp - op : Tp()(pp) && Tp()(op) ? pp.localeCompare(op) : pp instanceof Date && op instanceof Date ? pp.getTime() - op.getTime() : String(pp).localeCompare(String(op))
      }
  },
  8596: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    var Zp = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(pp) {
        return Zp[pp]
      },
      set: function(pp, op) {
        if ("string" === typeof pp) Zp[pp] = op;
        else {
          var gp = Object.keys(pp);
          gp && gp.length && gp.forEach((function(op) {
            Zp[op] = pp[op]
          }))
        }
      }
    }
  },
  8837: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    var Zp = function(pp, op) {
      var gp = pp.alwaysShow,
        Zp = pp.ifOverflow;
      return gp && (Zp = "extendDomain"), Zp === op
    }
  },
  8045: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    var Zp = function(pp, op) {
      for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp]
    }
  },
  8833: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => bp,
      j: () => Bp
    });
    gp(8038), gp(64), gp(7889);

    function Zp(pp) {
      return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Zp(pp)
    }

    function Tp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function zp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Tp(Object(gp), !0).forEach((function(op) {
          Op(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Tp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Op(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Zp(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Tp = gp.call(pp, op || "default");
            if ("object" != Zp(Tp)) return Tp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Zp(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Dp = Math.PI / 180,
      ap = function(pp) {
        return 180 * pp / Math.PI
      },
      Bp = function(pp, op, gp, Zp) {
        return {
          x: pp + Math.cos(-Dp * Zp) * gp,
          y: op + Math.sin(-Dp * Zp) * gp
        }
      },
      Ip = function(pp, op) {
        var gp = pp.x,
          Zp = pp.y,
          Tp = op.cx,
          zp = op.cy,
          Op = function(pp, op) {
            var gp = pp.x,
              Zp = pp.y,
              Tp = op.x,
              zp = op.y;
            return Math.sqrt(Math.pow(gp - Tp, 2) + Math.pow(Zp - zp, 2))
          }({
            x: gp,
            y: Zp
          }, {
            x: Tp,
            y: zp
          });
        if (Op <= 0) return {
          radius: Op
        };
        var Dp = (gp - Tp) / Op,
          Bp = Math.acos(Dp);
        return Zp > zp && (Bp = 2 * Math.PI - Bp), {
          radius: Op,
          angle: ap(Bp),
          angleInRadian: Bp
        }
      },
      lp = function(pp, op) {
        var gp = op.startAngle,
          Zp = op.endAngle,
          Tp = Math.floor(gp / 360),
          zp = Math.floor(Zp / 360);
        return pp + 360 * Math.min(Tp, zp)
      },
      bp = function(pp, op) {
        var gp = pp.x,
          Zp = pp.y,
          Tp = Ip({
            x: gp,
            y: Zp
          }, op),
          Op = Tp.radius,
          Dp = Tp.angle,
          ap = op.innerRadius,
          Bp = op.outerRadius;
        if (Op < ap || Op > Bp) return !1;
        if (0 === Op) return !0;
        var bp, jp = function(pp) {
            var op = pp.startAngle,
              gp = pp.endAngle,
              Zp = Math.floor(op / 360),
              Tp = Math.floor(gp / 360),
              zp = Math.min(Zp, Tp);
            return {
              startAngle: op - 360 * zp,
              endAngle: gp - 360 * zp
            }
          }(op),
          qp = jp.startAngle,
          Cp = jp.endAngle,
          ip = Dp;
        if (qp <= Cp) {
          for (; ip > Cp;) ip -= 360;
          for (; ip < qp;) ip += 360;
          bp = ip >= qp && ip <= Cp
        } else {
          for (; ip > qp;) ip -= 360;
          for (; ip < Cp;) ip += 360;
          bp = ip >= Cp && ip <= qp
        }
        return bp ? zp(zp({}, op), {}, {
          radius: Op,
          angle: lp(ip, op)
        }) : null
      }
  },
  8053: (pp, op, gp) => {
    gp.d(op, {
      B: () => cp,
      C: () => Lp,
      d: () => Xp,
      h: () => sp,
      k: () => Jp,
      n: () => Rp,
      q: () => Gp,
      t: () => np,
      v: () => mp,
      x: () => wp
    });
    var Zp = gp(7808),
      Tp = gp.n(Zp),
      zp = gp(8038),
      Op = gp.n(zp),
      Dp = gp(7782),
      ap = gp.n(Dp),
      Bp = gp(7889),
      Ip = gp.n(Bp),
      lp = gp(7701),
      bp = gp.n(lp),
      jp = gp(64),
      qp = gp(8061),
      Cp = gp(7775),
      ip = gp(8073),
      Up = gp(8082),
      rp = ["children"],
      dp = ["children"];

    function Vp(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if (Object.prototype.hasOwnProperty.call(pp, Zp)) {
            if (op.indexOf(Zp) >= 0) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function vp(pp) {
      return vp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, vp(pp)
    }
    var Sp = {
        click: "onClick",
        mousedown: "onMouseDown",
        mouseup: "onMouseUp",
        mouseover: "onMouseOver",
        mousemove: "onMouseMove",
        mouseout: "onMouseOut",
        mouseenter: "onMouseEnter",
        mouseleave: "onMouseLeave",
        touchcancel: "onTouchCancel",
        touchend: "onTouchEnd",
        touchmove: "onTouchMove",
        touchstart: "onTouchStart",
        contextmenu: "onContextMenu",
        dblclick: "onDoubleClick"
      },
      Rp = function(pp) {
        return "string" === typeof pp ? pp : pp ? pp.displayName || pp.name || "Component" : ""
      },
      Fp = null,
      Ap = null,
      yp = function pp(op) {
        if (op === Fp && Array.isArray(Ap)) return Ap;
        var gp = [];
        return jp.Children.forEach(op, (function(op) {
          Op()(op) || ((0, qp.isFragment)(op) ? gp = gp.concat(pp(op.props.children)) : gp.push(op))
        })), Ap = gp, Fp = op, gp
      };

    function sp(pp, op) {
      var gp = [],
        Zp = [];
      return Zp = Array.isArray(op) ? op.map((function(pp) {
        return Rp(pp)
      })) : [Rp(op)], yp(pp).forEach((function(pp) {
        var op = Tp()(pp, "type.displayName") || Tp()(pp, "type.name"); - 1 !== Zp.indexOf(op) && gp.push(pp)
      })), gp
    }

    function Jp(pp, op) {
      var gp = sp(pp, op);
      return gp && gp[0]
    }
    var Lp = function(pp) {
        if (!pp || !pp.props) return !1;
        var op = pp.props,
          gp = op.width,
          Zp = op.height;
        return !(!(0, Cp.u)(gp) || gp <= 0 || !(0, Cp.u)(Zp) || Zp <= 0)
      },
      kp = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Mp = function(pp) {
        return pp && pp.type && ap()(pp.type) && kp.indexOf(pp.type) >= 0
      },
      np = function(pp) {
        return pp && "object" === vp(pp) && "clipDot" in pp
      },
      Xp = function(pp, op, gp) {
        if (!pp || "function" === typeof pp || "boolean" === typeof pp) return null;
        var Zp = pp;
        if ((0, jp.isValidElement)(pp) && (Zp = pp.props), !bp()(Zp)) return null;
        var Tp = {};
        return Object.keys(Zp).forEach((function(pp) {
          var zp;
          (function(pp, op, gp, Zp) {
            var Tp, zp = null !== (Tp = null === Up.i || void 0 === Up.i ? void 0 : Up.i[Zp]) && void 0 !== Tp ? Tp : [];
            return op.startsWith("data-") || !Ip()(pp) && (Zp && zp.includes(op) || Up.m.includes(op)) || gp && Up.e.includes(op)
          })(null === (zp = Zp) || void 0 === zp ? void 0 : zp[pp], pp, op, gp) && (Tp[pp] = Zp[pp])
        })), Tp
      },
      mp = function pp(op, gp) {
        if (op === gp) return !0;
        var Zp = jp.Children.count(op);
        if (Zp !== jp.Children.count(gp)) return !1;
        if (0 === Zp) return !0;
        if (1 === Zp) return Wp(Array.isArray(op) ? op[0] : op, Array.isArray(gp) ? gp[0] : gp);
        for (var Tp = 0; Tp < Zp; Tp++) {
          var zp = op[Tp],
            Op = gp[Tp];
          if (Array.isArray(zp) || Array.isArray(Op)) {
            if (!pp(zp, Op)) return !1
          } else if (!Wp(zp, Op)) return !1
        }
        return !0
      },
      Wp = function(pp, op) {
        if (Op()(pp) && Op()(op)) return !0;
        if (!Op()(pp) && !Op()(op)) {
          var gp = pp.props || {},
            Zp = gp.children,
            Tp = Vp(gp, rp),
            zp = op.props || {},
            Dp = zp.children,
            ap = Vp(zp, dp);
          return Zp && Dp ? (0, ip.d)(Tp, ap) && mp(Zp, Dp) : !Zp && !Dp && (0, ip.d)(Tp, ap)
        }
        return !1
      },
      cp = function(pp, op) {
        var gp = [],
          Zp = {};
        return yp(pp).forEach((function(pp, Tp) {
          if (Mp(pp)) gp.push(pp);
          else if (pp) {
            var zp = Rp(pp.type),
              Op = op[zp] || {},
              Dp = Op.handler,
              ap = Op.once;
            if (Dp && (!ap || !Zp[zp])) {
              var Bp = Dp(pp, zp, Tp);
              gp.push(Bp), Zp[zp] = !0
            }
          }
        })), gp
      },
      Gp = function(pp) {
        var op = pp && pp.type;
        return op && Sp[op] ? Sp[op] : null
      },
      wp = function(pp, op) {
        return yp(op).indexOf(pp)
      }
  },
  8073: (pp, op, gp) => {
    function Zp(pp, op) {
      for (var gp in pp)
        if ({}.hasOwnProperty.call(pp, gp) && (!{}.hasOwnProperty.call(op, gp) || pp[gp] !== op[gp])) return !1;
      for (var Zp in op)
        if ({}.hasOwnProperty.call(op, Zp) && !{}.hasOwnProperty.call(pp, Zp)) return !1;
      return !0
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  8824: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip
    });
    var Zp = gp(8663),
      Tp = gp(8758),
      zp = gp(8053);

    function Op(pp) {
      return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Op(pp)
    }

    function Dp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function ap(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Dp(Object(gp), !0).forEach((function(op) {
          Bp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Dp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Bp(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != Op(pp) || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != Op(Zp)) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == Op(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Ip = function(pp) {
      var op = pp.children,
        gp = pp.formattedGraphicalItems,
        Op = pp.legendWidth,
        Dp = pp.legendContent,
        Bp = (0, zp.k)(op, Zp.d);
      if (!Bp) return null;
      var Ip, lp = Zp.d.defaultProps,
        bp = void 0 !== lp ? ap(ap({}, lp), Bp.props) : {};
      return Ip = Bp.props && Bp.props.payload ? Bp.props && Bp.props.payload : "children" === Dp ? (gp || []).reduce((function(pp, op) {
        var gp = op.item,
          Zp = op.props,
          Tp = Zp.sectors || Zp.data || [];
        return pp.concat(Tp.map((function(pp) {
          return {
            type: Bp.props.iconType || gp.props.legendType,
            value: pp.name,
            color: pp.fill,
            payload: pp
          }
        })))
      }), []) : (gp || []).map((function(pp) {
        var op = pp.item,
          gp = op.type.defaultProps,
          Zp = void 0 !== gp ? ap(ap({}, gp), op.props) : {},
          zp = Zp.dataKey,
          Op = Zp.name,
          Dp = Zp.legendType;
        return {
          inactive: Zp.hide,
          dataKey: zp,
          type: bp.iconType || Dp || "square",
          color: (0, Tp.P)(op),
          value: Op || zp,
          payload: Zp
        }
      })), ap(ap(ap({}, bp), Zp.d.getWithHeight(Bp, Op)), {}, {
        payload: Ip,
        item: Bp
      })
    }
  },
  8605: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(8610),
      Tp = gp.n(Zp),
      zp = gp(7889),
      Op = gp.n(zp);

    function Dp(pp, op, gp) {
      return !0 === op ? Tp()(pp, gp) : Op()(op) ? Tp()(pp, op) : pp
    }
  },
  8082: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      i: () => Bp,
      m: () => Dp,
      n: () => lp,
      q: () => bp
    });
    var Zp = gp(64),
      Tp = gp(7701),
      zp = gp.n(Tp);

    function Op(pp) {
      return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Op(pp)
    }
    var Dp = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "vl", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      ap = ["points", "pathLength"],
      Bp = {
        svg: ["viewBox", "children"],
        polygon: ap,
        polyline: ap
      },
      Ip = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      lp = function(pp, op) {
        if (!pp || "function" === typeof pp || "boolean" === typeof pp) return null;
        var gp = pp;
        if ((0, Zp.isValidElement)(pp) && (gp = pp.props), !zp()(gp)) return null;
        var Tp = {};
        return Object.keys(gp).forEach((function(pp) {
          Ip.includes(pp) && (Tp[pp] = op || function(op) {
            return gp[pp](gp, op)
          })
        })), Tp
      },
      bp = function(pp, op, gp) {
        if (!zp()(pp) || "object" !== Op(pp)) return null;
        var Zp = null;
        return Object.keys(pp).forEach((function(Tp) {
          var zp = pp[Tp];
          Ip.includes(Tp) && "function" === typeof zp && (Zp || (Zp = {}), Zp[Tp] = function(pp, op, gp) {
            return function(Zp) {
              return pp(op, gp, Zp), null
            }
          }(zp, op, gp))
        })), Zp
      }
  },
  8067: (pp, op) => {
    var gp, Zp = Symbol.for("react.element"),
      Tp = Symbol.for("react.portal"),
      zp = Symbol.for("react.fragment"),
      Op = Symbol.for("react.strict_mode"),
      Dp = Symbol.for("react.profiler"),
      ap = Symbol.for("react.provider"),
      Bp = Symbol.for("react.context"),
      Ip = Symbol.for("react.server_context"),
      lp = Symbol.for("react.forward_ref"),
      bp = Symbol.for("react.suspense"),
      jp = Symbol.for("react.suspense_list"),
      qp = Symbol.for("react.memo"),
      Cp = Symbol.for("react.lazy"),
      ip = Symbol.for("react.offscreen");

    function Up(pp) {
      if ("object" === typeof pp && null !== pp) {
        var op = pp.$$typeof;
        switch (op) {
          case Zp:
            switch (pp = pp.type) {
              case zp:
              case Dp:
              case Op:
              case bp:
              case jp:
                return pp;
              default:
                switch (pp = pp && pp.$$typeof) {
                  case Ip:
                  case Bp:
                  case lp:
                  case Cp:
                  case qp:
                  case ap:
                    return pp;
                  default:
                    return op
                }
            }
          case Tp:
            return op
        }
      }
    }
    gp = Symbol.for("react.module.reference"), op.isFragment = function(pp) {
      return Up(pp) === zp
    }
  },
  8061: (pp, op, gp) => {
    pp.exports = gp(8067)
  },
  7691: (pp, op, gp) => {
    function Zp(pp) {
      var op, gp, Tp = "";
      if ("string" == typeof pp || "number" == typeof pp) Tp += pp;
      else if ("object" == typeof pp)
        if (Array.isArray(pp)) {
          var zp = pp.length;
          for (op = 0; op < zp; op++) pp[op] && (gp = Zp(pp[op])) && (Tp && (Tp += " "), Tp += gp)
        } else
          for (gp in pp) pp[gp] && (Tp && (Tp += " "), Tp += gp);
      return Tp
    }
    gp.d(op, {
      e: () => Tp
    });
    const Tp = function() {
      for (var pp, op, gp = 0, Tp = "", zp = arguments.length; gp < zp; gp++)(pp = arguments[gp]) && (op = Zp(pp)) && (Tp && (Tp += " "), Tp += op);
      return Tp
    }
  },
  8761: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      f: () => Dp
    });
    var Zp = gp(8770),
      Tp = gp(8774);

    function zp() {
      var pp, op, gp = (0, Tp.b)().unknown(void 0),
        Op = gp.domain,
        Dp = gp.range,
        ap = 0,
        Bp = 1,
        Ip = !1,
        lp = 0,
        bp = 0,
        jp = .5;

      function qp() {
        var gp = Op().length,
          Zp = Bp < ap,
          Tp = Zp ? Bp : ap,
          zp = Zp ? ap : Bp;
        pp = (zp - Tp) / Math.max(1, gp - lp + 2 * bp), Ip && (pp = Math.floor(pp)), Tp += (zp - Tp - pp * (gp - lp)) * jp, op = pp * (1 - lp), Ip && (Tp = Math.round(Tp), op = Math.round(op));
        var qp = function(pp, op, gp) {
          pp = +pp, op = +op, gp = (Tp = arguments.length) < 2 ? (op = pp, pp = 0, 1) : Tp < 3 ? 1 : +gp;
          for (var Zp = -1, Tp = 0 | Math.max(0, Math.ceil((op - pp) / gp)), zp = new Array(Tp); ++Zp < Tp;) zp[Zp] = pp + Zp * gp;
          return zp
        }(gp).map((function(op) {
          return Tp + pp * op
        }));
        return Dp(Zp ? qp.reverse() : qp)
      }
      return delete gp.unknown, gp.domain = function(pp) {
        return arguments.length ? (Op(pp), qp()) : Op()
      }, gp.range = function(pp) {
        return arguments.length ? ([ap, Bp] = pp, ap = +ap, Bp = +Bp, qp()) : [ap, Bp]
      }, gp.rangeRound = function(pp) {
        return [ap, Bp] = pp, ap = +ap, Bp = +Bp, Ip = !0, qp()
      }, gp.bandwidth = function() {
        return op
      }, gp.step = function() {
        return pp
      }, gp.round = function(pp) {
        return arguments.length ? (Ip = !!pp, qp()) : Ip
      }, gp.padding = function(pp) {
        return arguments.length ? (lp = Math.min(1, bp = +pp), qp()) : lp
      }, gp.paddingInner = function(pp) {
        return arguments.length ? (lp = Math.min(1, pp), qp()) : lp
      }, gp.paddingOuter = function(pp) {
        return arguments.length ? (bp = +pp, qp()) : bp
      }, gp.align = function(pp) {
        return arguments.length ? (jp = Math.max(0, Math.min(1, pp)), qp()) : jp
      }, gp.copy = function() {
        return zp(Op(), [ap, Bp]).round(Ip).paddingInner(lp).paddingOuter(bp).align(jp)
      }, Zp.d.apply(qp(), arguments)
    }

    function Op(pp) {
      var op = pp.copy;
      return pp.padding = pp.paddingOuter, delete pp.paddingInner, delete pp.paddingOuter, pp.copy = function() {
        return Op(op())
      }, pp
    }

    function Dp() {
      return Op(zp.apply(null, arguments).paddingInner(1))
    }
  },
  8770: (pp, op, gp) => {
    function Zp(pp, op) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(pp);
          break;
        default:
          this.range(op).domain(pp)
      }
      return this
    }

    function Tp(pp, op) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof pp ? this.interpolator(pp) : this.range(pp);
          break;
        default:
          this.domain(pp), "function" === typeof op ? this.interpolator(op) : this.range(op)
      }
      return this
    }
    gp.d(op, {
      c: () => Tp,
      d: () => Zp
    })
  },
  8774: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      f: () => Bp
    });
    class Zp extends Map {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: op
            }
          }), null != pp)
          for (const [gp, Zp] of pp) this.set(gp, Zp)
      }
      get(pp) {
        return super.get(Tp(this, pp))
      }
      has(pp) {
        return super.has(Tp(this, pp))
      }
      set(pp, op) {
        return super.set(zp(this, pp), op)
      }
      delete(pp) {
        return super.delete(Op(this, pp))
      }
    }
    Set;

    function Tp(pp, op) {
      let {
        _intern: gp,
        _key: Zp
      } = pp;
      const Tp = Zp(op);
      return gp.has(Tp) ? gp.get(Tp) : op
    }

    function zp(pp, op) {
      let {
        _intern: gp,
        _key: Zp
      } = pp;
      const Tp = Zp(op);
      return gp.has(Tp) ? gp.get(Tp) : (gp.set(Tp, op), op)
    }

    function Op(pp, op) {
      let {
        _intern: gp,
        _key: Zp
      } = pp;
      const Tp = Zp(op);
      return gp.has(Tp) && (op = gp.get(Tp), gp.delete(Tp)), op
    }

    function Dp(pp) {
      return null !== pp && "object" === typeof pp ? pp.valueOf() : pp
    }
    var ap = gp(8770);
    const Bp = Symbol("implicit");

    function Ip() {
      var pp = new Zp,
        op = [],
        gp = [],
        Tp = Bp;

      function zp(Zp) {
        let zp = pp.get(Zp);
        if (void 0 === zp) {
          if (Tp !== Bp) return Tp;
          pp.set(Zp, zp = op.push(Zp) - 1)
        }
        return gp[zp % gp.length]
      }
      return zp.domain = function(gp) {
        if (!arguments.length) return op.slice();
        op = [], pp = new Zp;
        for (const Zp of gp) pp.has(Zp) || pp.set(Zp, op.push(Zp) - 1);
        return zp
      }, zp.range = function(pp) {
        return arguments.length ? (gp = Array.from(pp), zp) : gp.slice()
      }, zp.unknown = function(pp) {
        return arguments.length ? (Tp = pp, zp) : Tp
      }, zp.copy = function() {
        return Ip(op, gp).unknown(Tp)
      }, ap.d.apply(zp, arguments), zp
    }
  },
  8828: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    Array.prototype.slice;

    function Zp(pp) {
      return "object" === typeof pp && "length" in pp ? pp : Array.from(pp)
    }
  },
  8722: (pp, op, gp) => {
    function Zp(pp) {
      return function() {
        return pp
      }
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  8725: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp
    });
    const Zp = Math.PI,
      Tp = 2 * Zp,
      zp = 1e-6,
      Op = Tp - zp;

    function Dp(pp) {
      this._ += pp[0];
      for (let op = 1, gp = pp.length; op < gp; ++op) this._ += arguments[op] + pp[op]
    }
    class ap {
      constructor(pp) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == pp ? Dp : function(pp) {
          let op = Math.floor(pp);
          if (!(op >= 0)) throw new Error(`invalid digits: ${pp}`);
          if (op > 15) return Dp;
          const gp = 10 ** op;
          return function(pp) {
            this._ += pp[0];
            for (let op = 1, Zp = pp.length; op < Zp; ++op) this._ += Math.round(arguments[op] * gp) / gp + pp[op]
          }
        }(pp)
      }
      moveTo(pp, op) {
        this._append`M${this._x0=this._x1=+pp},${this._y0=this._y1=+op}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(pp, op) {
        this._append`L${this._x1=+pp},${this._y1=+op}`
      }
      quadraticCurveTo(pp, op, gp, Zp) {
        this._append`Q${+pp},${+op},${this._x1=+gp},${this._y1=+Zp}`
      }
      bezierCurveTo(pp, op, gp, Zp, Tp, zp) {
        this._append`C${+pp},${+op},${+gp},${+Zp},${this._x1=+Tp},${this._y1=+zp}`
      }
      arcTo(pp, op, gp, Tp, Op) {
        if (pp = +pp, op = +op, gp = +gp, Tp = +Tp, (Op = +Op) < 0) throw new Error(`negative radius: ${Op}`);
        let Dp = this._x1,
          ap = this._y1,
          Bp = gp - pp,
          Ip = Tp - op,
          lp = Dp - pp,
          bp = ap - op,
          jp = lp * lp + bp * bp;
        if (null === this._x1) this._append`M${this._x1=pp},${this._y1=op}`;
        else if (jp > zp)
          if (Math.abs(bp * Bp - Ip * lp) > zp && Op) {
            let qp = gp - Dp,
              Cp = Tp - ap,
              ip = Bp * Bp + Ip * Ip,
              Up = qp * qp + Cp * Cp,
              rp = Math.sqrt(ip),
              dp = Math.sqrt(jp),
              Vp = Op * Math.tan((Zp - Math.acos((ip + jp - Up) / (2 * rp * dp))) / 2),
              vp = Vp / dp,
              Sp = Vp / rp;
            Math.abs(vp - 1) > zp && this._append`L${pp+vp*lp},${op+vp*bp}`, this._append`A${Op},${Op},0,0,${+(bp*qp>lp*Cp)},${this._x1=pp+Sp*Bp},${this._y1=op+Sp*Ip}`
          } else this._append`L${this._x1=pp},${this._y1=op}`;
        else;
      }
      arc(pp, op, gp, Dp, ap, Bp) {
        if (pp = +pp, op = +op, Bp = !!Bp, (gp = +gp) < 0) throw new Error(`negative radius: ${gp}`);
        let Ip = gp * Math.cos(Dp),
          lp = gp * Math.sin(Dp),
          bp = pp + Ip,
          jp = op + lp,
          qp = 1 ^ Bp,
          Cp = Bp ? Dp - ap : ap - Dp;
        null === this._x1 ? this._append`M${bp},${jp}` : (Math.abs(this._x1 - bp) > zp || Math.abs(this._y1 - jp) > zp) && this._append`L${bp},${jp}`, gp && (Cp < 0 && (Cp = Cp % Tp + Tp), Cp > Op ? this._append`A${gp},${gp},0,1,${qp},${pp-Ip},${op-lp}A${gp},${gp},0,1,${qp},${this._x1=bp},${this._y1=jp}` : Cp > zp && this._append`A${gp},${gp},0,${+(Cp>=Zp)},${qp},${this._x1=pp+gp*Math.cos(ap)},${this._y1=op+gp*Math.sin(ap)}`)
      }
      rect(pp, op, gp, Zp) {
        this._append`M${this._x0=this._x1=+pp},${this._y0=this._y1=+op}h${gp=+gp}v${+Zp}h${-gp}Z`
      }
      toString() {
        return this._
      }
    }

    function Bp(pp) {
      let op = 3;
      return pp.digits = function(gp) {
        if (!arguments.length) return op;
        if (null == gp) op = null;
        else {
          const pp = Math.floor(gp);
          if (!(pp >= 0)) throw new RangeError(`invalid digits: ${gp}`);
          op = pp
        }
        return pp
      }, () => new ap(op)
    }
    ap.prototype
  },
  8574: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = !0,
      Tp = "Invariant failed";

    function zp(pp, op) {
      if (!pp) {
        if (Zp) throw new Error(Tp);
        var gp = "function" === typeof op ? op() : op,
          zp = gp ? "".concat(Tp, ": ").concat(gp) : Tp;
        throw new Error(zp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);