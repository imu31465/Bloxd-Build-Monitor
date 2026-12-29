/*! For license information please see gzjsf9.156.d2c3d02d.chunk.js.LICENSE.txt */
export const id = 156;
export const ids = [156];
export const modules = {
  10031: function(kk, ek, Ck) {
    var Xk;
    ! function() {
      var Sk, Tk = 1e9,
        wk = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        ik = !0,
        Gk = "[DecimalError] ",
        Vk = Gk + "Invalid argument: ",
        Yk = Gk + "Exponent out of range: ",
        dk = Math.floor,
        uk = Math.pow,
        Kk = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Qk = 1e7,
        Jk = 9007199254740991,
        Pk = dk(1286742750677284.5),
        xk = {};

      function ck(kk, ek) {
        var Ck, Xk, Sk, Tk, wk, Gk, Vk, Yk, dk = kk.constructor,
          uk = dk.precision;
        if (!kk.s || !ek.s) return ek.s || (ek = new dk(kk)), ik ? ak(ek, uk) : ek;
        if (Vk = kk.d, Yk = ek.d, wk = kk.e, Sk = ek.e, Vk = Vk.slice(), Tk = wk - Sk) {
          for (Tk < 0 ? (Xk = Vk, Tk = -Tk, Gk = Yk.length) : (Xk = Yk, Sk = wk, Gk = Vk.length), Tk > (Gk = (wk = Math.ceil(uk / 7)) > Gk ? wk + 1 : Gk + 1) && (Tk = Gk, Xk.length = 1), Xk.reverse(); Tk--;) Xk.push(0);
          Xk.reverse()
        }
        for ((Gk = Vk.length) - (Tk = Yk.length) < 0 && (Tk = Gk, Xk = Yk, Yk = Vk, Vk = Xk), Ck = 0; Tk;) Ck = (Vk[--Tk] = Vk[Tk] + Yk[Tk] + Ck) / Qk | 0, Vk[Tk] %= Qk;
        for (Ck && (Vk.unshift(Ck), ++Sk), Gk = Vk.length; 0 == Vk[--Gk];) Vk.pop();
        return ek.d = Vk, ek.e = Sk, ik ? ak(ek, uk) : ek
      }

      function Ak(kk, ek, Ck) {
        if (kk !== ~~kk || kk < ek || kk > Ck) throw Error(Vk + kk)
      }

      function yk(kk) {
        var ek, Ck, Xk, Sk = kk.length - 1,
          Tk = "",
          wk = kk[0];
        if (Sk > 0) {
          for (Tk += wk, ek = 1; ek < Sk; ek++)(Ck = 7 - (Xk = kk[ek] + "").length) && (Tk += nk(Ck)), Tk += Xk;
          (Ck = 7 - (Xk = (wk = kk[ek]) + "").length) && (Tk += nk(Ck))
        } else if (0 === wk) return "0";
        for (; wk % 10 === 0;) wk /= 10;
        return Tk + wk
      }
      xk.absoluteValue = xk.abs = function() {
        var kk = new this.constructor(this);
        return kk.s && (kk.s = 1), kk
      }, xk.comparedTo = xk.cmp = function(kk) {
        var ek, Ck, Xk, Sk, Tk = this;
        if (kk = new Tk.constructor(kk), Tk.s !== kk.s) return Tk.s || -kk.s;
        if (Tk.e !== kk.e) return Tk.e > kk.e ^ Tk.s < 0 ? 1 : -1;
        for (ek = 0, Ck = (Xk = Tk.d.length) < (Sk = kk.d.length) ? Xk : Sk; ek < Ck; ++ek)
          if (Tk.d[ek] !== kk.d[ek]) return Tk.d[ek] > kk.d[ek] ^ Tk.s < 0 ? 1 : -1;
        return Xk === Sk ? 0 : Xk > Sk ^ Tk.s < 0 ? 1 : -1
      }, xk.decimalPlaces = xk.dp = function() {
        var kk = this,
          ek = kk.d.length - 1,
          Ck = 7 * (ek - kk.e);
        if (ek = kk.d[ek])
          for (; ek % 10 == 0; ek /= 10) Ck--;
        return Ck < 0 ? 0 : Ck
      }, xk.dividedBy = xk.div = function(kk) {
        return Uk(this, new this.constructor(kk))
      }, xk.dividedToIntegerBy = xk.idiv = function(kk) {
        var ek = this.constructor;
        return ak(Uk(this, new ek(kk), 0, 1), ek.precision)
      }, xk.equals = xk.eq = function(kk) {
        return !this.cmp(kk)
      }, xk.exponent = function() {
        return lk(this)
      }, xk.greaterThan = xk.gt = function(kk) {
        return this.cmp(kk) > 0
      }, xk.greaterThanOrEqualTo = xk.gte = function(kk) {
        return this.cmp(kk) >= 0
      }, xk.isInteger = xk.isint = function() {
        return this.e > this.d.length - 2
      }, xk.isNegative = xk.isneg = function() {
        return this.s < 0
      }, xk.isPositive = xk.ispos = function() {
        return this.s > 0
      }, xk.isZero = function() {
        return 0 === this.s
      }, xk.lessThan = xk.lt = function(kk) {
        return this.cmp(kk) < 0
      }, xk.lessThanOrEqualTo = xk.lte = function(kk) {
        return this.cmp(kk) < 1
      }, xk.logarithm = xk.log = function(kk) {
        var ek, Ck = this,
          Xk = Ck.constructor,
          Tk = Xk.precision,
          wk = Tk + 5;
        if (void 0 === kk) kk = new Xk(10);
        else if ((kk = new Xk(kk)).s < 1 || kk.eq(Sk)) throw Error(Gk + "NaN");
        if (Ck.s < 1) throw Error(Gk + (Ck.s ? "NaN" : "-Infinity"));
        return Ck.eq(Sk) ? new Xk(0) : (ik = !1, ek = Uk(fk(Ck, wk), fk(kk, wk), wk), ik = !0, ak(ek, Tk))
      }, xk.minus = xk.sub = function(kk) {
        var ek = this;
        return kk = new ek.constructor(kk), ek.s == kk.s ? qk(ek, kk) : ck(ek, (kk.s = -kk.s, kk))
      }, xk.modulo = xk.mod = function(kk) {
        var ek, Ck = this,
          Xk = Ck.constructor,
          Sk = Xk.precision;
        if (!(kk = new Xk(kk)).s) throw Error(Gk + "NaN");
        return Ck.s ? (ik = !1, ek = Uk(Ck, kk, 0, 1).times(kk), ik = !0, Ck.minus(ek)) : ak(new Xk(Ck), Sk)
      }, xk.naturalExponential = xk.exp = function() {
        return Rk(this)
      }, xk.naturalLogarithm = xk.ln = function() {
        return fk(this)
      }, xk.negated = xk.neg = function() {
        var kk = new this.constructor(this);
        return kk.s = -kk.s || 0, kk
      }, xk.plus = xk.add = function(kk) {
        var ek = this;
        return kk = new ek.constructor(kk), ek.s == kk.s ? ck(ek, kk) : qk(ek, (kk.s = -kk.s, kk))
      }, xk.precision = xk.sd = function(kk) {
        var ek, Ck, Xk, Sk = this;
        if (void 0 !== kk && kk !== !!kk && 1 !== kk && 0 !== kk) throw Error(Vk + kk);
        if (ek = lk(Sk) + 1, Ck = 7 * (Xk = Sk.d.length - 1) + 1, Xk = Sk.d[Xk]) {
          for (; Xk % 10 == 0; Xk /= 10) Ck--;
          for (Xk = Sk.d[0]; Xk >= 10; Xk /= 10) Ck++
        }
        return kk && ek > Ck ? ek : Ck
      }, xk.squareRoot = xk.sqrt = function() {
        var kk, ek, Ck, Xk, Sk, Tk, wk, Vk = this,
          Yk = Vk.constructor;
        if (Vk.s < 1) {
          if (!Vk.s) return new Yk(0);
          throw Error(Gk + "NaN")
        }
        for (kk = lk(Vk), ik = !1, 0 == (Sk = Math.sqrt(+Vk)) || Sk == 1 / 0 ? (((ek = yk(Vk.d)).length + kk) % 2 == 0 && (ek += "0"), Sk = Math.sqrt(ek), kk = dk((kk + 1) / 2) - (kk < 0 || kk % 2), Xk = new Yk(ek = Sk == 1 / 0 ? "1e" + kk : (ek = Sk.toExponential()).slice(0, ek.indexOf("e") + 1) + kk)) : Xk = new Yk(Sk.toString()), Sk = wk = (Ck = Yk.precision) + 3;;)
          if (Xk = (Tk = Xk).plus(Uk(Vk, Tk, wk + 2)).times(.5), yk(Tk.d).slice(0, wk) === (ek = yk(Xk.d)).slice(0, wk)) {
            if (ek = ek.slice(wk - 3, wk + 1), Sk == wk && "4999" == ek) {
              if (ak(Tk, Ck + 1, 0), Tk.times(Tk).eq(Vk)) {
                Xk = Tk;
                break
              }
            } else if ("9999" != ek) break;
            wk += 4
          } return ik = !0, ak(Xk, Ck)
      }, xk.times = xk.mul = function(kk) {
        var ek, Ck, Xk, Sk, Tk, wk, Gk, Vk, Yk, dk = this,
          uk = dk.constructor,
          Kk = dk.d,
          Jk = (kk = new uk(kk)).d;
        if (!dk.s || !kk.s) return new uk(0);
        for (kk.s *= dk.s, Ck = dk.e + kk.e, (Vk = Kk.length) < (Yk = Jk.length) && (Tk = Kk, Kk = Jk, Jk = Tk, wk = Vk, Vk = Yk, Yk = wk), Tk = [], Xk = wk = Vk + Yk; Xk--;) Tk.push(0);
        for (Xk = Yk; --Xk >= 0;) {
          for (ek = 0, Sk = Vk + Xk; Sk > Xk;) Gk = Tk[Sk] + Jk[Xk] * Kk[Sk - Xk - 1] + ek, Tk[Sk--] = Gk % Qk | 0, ek = Gk / Qk | 0;
          Tk[Sk] = (Tk[Sk] + ek) % Qk | 0
        }
        for (; !Tk[--wk];) Tk.pop();
        return ek ? ++Ck : Tk.shift(), kk.d = Tk, kk.e = Ck, ik ? ak(kk, uk.precision) : kk
      }, xk.toDecimalPlaces = xk.todp = function(kk, ek) {
        var Ck = this,
          Xk = Ck.constructor;
        return Ck = new Xk(Ck), void 0 === kk ? Ck : (Ak(kk, 0, Tk), void 0 === ek ? ek = Xk.rounding : Ak(ek, 0, 8), ak(Ck, kk + lk(Ck) + 1, ek))
      }, xk.toExponential = function(kk, ek) {
        var Ck, Xk = this,
          Sk = Xk.constructor;
        return void 0 === kk ? Ck = bk(Xk, !0) : (Ak(kk, 0, Tk), void 0 === ek ? ek = Sk.rounding : Ak(ek, 0, 8), Ck = bk(Xk = ak(new Sk(Xk), kk + 1, ek), !0, kk + 1)), Ck
      }, xk.toFixed = function(kk, ek) {
        var Ck, Xk, Sk = this,
          wk = Sk.constructor;
        return void 0 === kk ? bk(Sk) : (Ak(kk, 0, Tk), void 0 === ek ? ek = wk.rounding : Ak(ek, 0, 8), Ck = bk((Xk = ak(new wk(Sk), kk + lk(Sk) + 1, ek)).abs(), !1, kk + lk(Xk) + 1), Sk.isneg() && !Sk.isZero() ? "-" + Ck : Ck)
      }, xk.toInteger = xk.toint = function() {
        var kk = this,
          ek = kk.constructor;
        return ak(new ek(kk), lk(kk) + 1, ek.rounding)
      }, xk.toNumber = function() {
        return +this
      }, xk.toPower = xk.pow = function(kk) {
        var ek, Ck, Xk, Tk, wk, Vk, Yk = this,
          uk = Yk.constructor,
          Kk = +(kk = new uk(kk));
        if (!kk.s) return new uk(Sk);
        if (!(Yk = new uk(Yk)).s) {
          if (kk.s < 1) throw Error(Gk + "Infinity");
          return Yk
        }
        if (Yk.eq(Sk)) return Yk;
        if (Xk = uk.precision, kk.eq(Sk)) return ak(Yk, Xk);
        if (Vk = (ek = kk.e) >= (Ck = kk.d.length - 1), wk = Yk.s, Vk) {
          if ((Ck = Kk < 0 ? -Kk : Kk) <= Jk) {
            for (Tk = new uk(Sk), ek = Math.ceil(Xk / 7 + 4), ik = !1; Ck % 2 && rk((Tk = Tk.times(Yk)).d, ek), 0 !== (Ck = dk(Ck / 2));) rk((Yk = Yk.times(Yk)).d, ek);
            return ik = !0, kk.s < 0 ? new uk(Sk).div(Tk) : ak(Tk, Xk)
          }
        } else if (wk < 0) throw Error(Gk + "NaN");
        return wk = wk < 0 && 1 & kk.d[Math.max(ek, Ck)] ? -1 : 1, Yk.s = 1, ik = !1, Tk = kk.times(fk(Yk, Xk + 12)), ik = !0, (Tk = Rk(Tk)).s = wk, Tk
      }, xk.toPrecision = function(kk, ek) {
        var Ck, Xk, Sk = this,
          wk = Sk.constructor;
        return void 0 === kk ? Xk = bk(Sk, (Ck = lk(Sk)) <= wk.toExpNeg || Ck >= wk.toExpPos) : (Ak(kk, 1, Tk), void 0 === ek ? ek = wk.rounding : Ak(ek, 0, 8), Xk = bk(Sk = ak(new wk(Sk), kk, ek), kk <= (Ck = lk(Sk)) || Ck <= wk.toExpNeg, kk)), Xk
      }, xk.toSignificantDigits = xk.tosd = function(kk, ek) {
        var Ck = this.constructor;
        return void 0 === kk ? (kk = Ck.precision, ek = Ck.rounding) : (Ak(kk, 1, Tk), void 0 === ek ? ek = Ck.rounding : Ak(ek, 0, 8)), ak(new Ck(this), kk, ek)
      }, xk.toString = xk.valueOf = xk.val = xk.toJSON = function() {
        var kk = this,
          ek = lk(kk),
          Ck = kk.constructor;
        return bk(kk, ek <= Ck.toExpNeg || ek >= Ck.toExpPos)
      };
      var Uk = function() {
        function kk(kk, ek) {
          var Ck, Xk = 0,
            Sk = kk.length;
          for (kk = kk.slice(); Sk--;) Ck = kk[Sk] * ek + Xk, kk[Sk] = Ck % Qk | 0, Xk = Ck / Qk | 0;
          return Xk && kk.unshift(Xk), kk
        }

        function ek(kk, ek, Ck, Xk) {
          var Sk, Tk;
          if (Ck != Xk) Tk = Ck > Xk ? 1 : -1;
          else
            for (Sk = Tk = 0; Sk < Ck; Sk++)
              if (kk[Sk] != ek[Sk]) {
                Tk = kk[Sk] > ek[Sk] ? 1 : -1;
                break
              } return Tk
        }

        function Ck(kk, ek, Ck) {
          for (var Xk = 0; Ck--;) kk[Ck] -= Xk, Xk = kk[Ck] < ek[Ck] ? 1 : 0, kk[Ck] = Xk * Qk + kk[Ck] - ek[Ck];
          for (; !kk[0] && kk.length > 1;) kk.shift()
        }
        return function(Xk, Sk, Tk, wk) {
          var ik, Vk, Yk, dk, uk, Kk, Jk, Pk, xk, ck, Ak, yk, Uk, Rk, pk, nk, fk, Zk, qk = Xk.constructor,
            bk = Xk.s == Sk.s ? 1 : -1,
            rk = Xk.d,
            Mk = Sk.d;
          if (!Xk.s) return new qk(Xk);
          if (!Sk.s) throw Error(Gk + "Division by zero");
          for (Vk = Xk.e - Sk.e, fk = Mk.length, pk = rk.length, Pk = (Jk = new qk(bk)).d = [], Yk = 0; Mk[Yk] == (rk[Yk] || 0);) ++Yk;
          if (Mk[Yk] > (rk[Yk] || 0) && --Vk, (yk = null == Tk ? Tk = qk.precision : wk ? Tk + (lk(Xk) - lk(Sk)) + 1 : Tk) < 0) return new qk(0);
          if (yk = yk / 7 + 2 | 0, Yk = 0, 1 == fk)
            for (dk = 0, Mk = Mk[0], yk++;
              (Yk < pk || dk) && yk--; Yk++) Uk = dk * Qk + (rk[Yk] || 0), Pk[Yk] = Uk / Mk | 0, dk = Uk % Mk | 0;
          else {
            for ((dk = Qk / (Mk[0] + 1) | 0) > 1 && (Mk = kk(Mk, dk), rk = kk(rk, dk), fk = Mk.length, pk = rk.length), Rk = fk, ck = (xk = rk.slice(0, fk)).length; ck < fk;) xk[ck++] = 0;
            (Zk = Mk.slice()).unshift(0), nk = Mk[0], Mk[1] >= Qk / 2 && ++nk;
            do {
              dk = 0, (ik = ek(Mk, xk, fk, ck)) < 0 ? (Ak = xk[0], fk != ck && (Ak = Ak * Qk + (xk[1] || 0)), (dk = Ak / nk | 0) > 1 ? (dk >= Qk && (dk = Qk - 1), 1 == (ik = ek(uk = kk(Mk, dk), xk, Kk = uk.length, ck = xk.length)) && (dk--, Ck(uk, fk < Kk ? Zk : Mk, Kk))) : (0 == dk && (ik = dk = 1), uk = Mk.slice()), (Kk = uk.length) < ck && uk.unshift(0), Ck(xk, uk, ck), -1 == ik && (ik = ek(Mk, xk, fk, ck = xk.length)) < 1 && (dk++, Ck(xk, fk < ck ? Zk : Mk, ck)), ck = xk.length) : 0 === ik && (dk++, xk = [0]), Pk[Yk++] = dk, ik && xk[0] ? xk[ck++] = rk[Rk] || 0 : (xk = [rk[Rk]], ck = 1)
            } while ((Rk++ < pk || void 0 !== xk[0]) && yk--)
          }
          return Pk[0] || Pk.shift(), Jk.e = Vk, ak(Jk, wk ? Tk + lk(Jk) + 1 : Tk)
        }
      }();

      function Rk(kk, ek) {
        var Ck, Xk, Tk, wk, Gk, Vk = 0,
          dk = 0,
          Kk = kk.constructor,
          Qk = Kk.precision;
        if (lk(kk) > 16) throw Error(Yk + lk(kk));
        if (!kk.s) return new Kk(Sk);
        for (null == ek ? (ik = !1, Gk = Qk) : Gk = ek, wk = new Kk(.03125); kk.abs().gte(.1);) kk = kk.times(wk), dk += 5;
        for (Gk += Math.log(uk(2, dk)) / Math.LN10 * 2 + 5 | 0, Ck = Xk = Tk = new Kk(Sk), Kk.precision = Gk;;) {
          if (Xk = ak(Xk.times(kk), Gk), Ck = Ck.times(++Vk), yk((wk = Tk.plus(Uk(Xk, Ck, Gk))).d).slice(0, Gk) === yk(Tk.d).slice(0, Gk)) {
            for (; dk--;) Tk = ak(Tk.times(Tk), Gk);
            return Kk.precision = Qk, null == ek ? (ik = !0, ak(Tk, Qk)) : Tk
          }
          Tk = wk
        }
      }

      function lk(kk) {
        for (var ek = 7 * kk.e, Ck = kk.d[0]; Ck >= 10; Ck /= 10) ek++;
        return ek
      }

      function pk(kk, ek, Ck) {
        if (ek > kk.LN10.sd()) throw ik = !0, Ck && (kk.precision = Ck), Error(Gk + "LN10 precision limit exceeded");
        return ak(new kk(kk.LN10), ek)
      }

      function nk(kk) {
        for (var ek = ""; kk--;) ek += "0";
        return ek
      }

      function fk(kk, ek) {
        var Ck, Xk, Tk, wk, Vk, Yk, dk, uk, Kk, Qk = 1,
          Jk = kk,
          Pk = Jk.d,
          xk = Jk.constructor,
          ck = xk.precision;
        if (Jk.s < 1) throw Error(Gk + (Jk.s ? "NaN" : "-Infinity"));
        if (Jk.eq(Sk)) return new xk(0);
        if (null == ek ? (ik = !1, uk = ck) : uk = ek, Jk.eq(10)) return null == ek && (ik = !0), pk(xk, uk);
        if (uk += 10, xk.precision = uk, Xk = (Ck = yk(Pk)).charAt(0), wk = lk(Jk), !(Math.abs(wk) < 15e14)) return dk = pk(xk, uk + 2, ck).times(wk + ""), Jk = fk(new xk(Xk + "." + Ck.slice(1)), uk - 10).plus(dk), xk.precision = ck, null == ek ? (ik = !0, ak(Jk, ck)) : Jk;
        for (; Xk < 7 && 1 != Xk || 1 == Xk && Ck.charAt(1) > 3;) Xk = (Ck = yk((Jk = Jk.times(kk)).d)).charAt(0), Qk++;
        for (wk = lk(Jk), Xk > 1 ? (Jk = new xk("0." + Ck), wk++) : Jk = new xk(Xk + "." + Ck.slice(1)), Yk = Vk = Jk = Uk(Jk.minus(Sk), Jk.plus(Sk), uk), Kk = ak(Jk.times(Jk), uk), Tk = 3;;) {
          if (Vk = ak(Vk.times(Kk), uk), yk((dk = Yk.plus(Uk(Vk, new xk(Tk), uk))).d).slice(0, uk) === yk(Yk.d).slice(0, uk)) return Yk = Yk.times(2), 0 !== wk && (Yk = Yk.plus(pk(xk, uk + 2, ck).times(wk + ""))), Yk = Uk(Yk, new xk(Qk), uk), xk.precision = ck, null == ek ? (ik = !0, ak(Yk, ck)) : Yk;
          Yk = dk, Tk += 2
        }
      }

      function Zk(kk, ek) {
        var Ck, Xk, Sk;
        for ((Ck = ek.indexOf(".")) > -1 && (ek = ek.replace(".", "")), (Xk = ek.search(/e/i)) > 0 ? (Ck < 0 && (Ck = Xk), Ck += +ek.slice(Xk + 1), ek = ek.substring(0, Xk)) : Ck < 0 && (Ck = ek.length), Xk = 0; 48 === ek.charCodeAt(Xk);) ++Xk;
        for (Sk = ek.length; 48 === ek.charCodeAt(Sk - 1);) --Sk;
        if (ek = ek.slice(Xk, Sk)) {
          if (Sk -= Xk, Ck = Ck - Xk - 1, kk.e = dk(Ck / 7), kk.d = [], Xk = (Ck + 1) % 7, Ck < 0 && (Xk += 7), Xk < Sk) {
            for (Xk && kk.d.push(+ek.slice(0, Xk)), Sk -= 7; Xk < Sk;) kk.d.push(+ek.slice(Xk, Xk += 7));
            Xk = 7 - (ek = ek.slice(Xk)).length
          } else Xk -= Sk;
          for (; Xk--;) ek += "0";
          if (kk.d.push(+ek), ik && (kk.e > Pk || kk.e < -Pk)) throw Error(Yk + Ck)
        } else kk.s = 0, kk.e = 0, kk.d = [0];
        return kk
      }

      function ak(kk, ek, Ck) {
        var Xk, Sk, Tk, wk, Gk, Vk, Kk, Jk, xk = kk.d;
        for (wk = 1, Tk = xk[0]; Tk >= 10; Tk /= 10) wk++;
        if ((Xk = ek - wk) < 0) Xk += 7, Sk = ek, Kk = xk[Jk = 0];
        else {
          if ((Jk = Math.ceil((Xk + 1) / 7)) >= (Tk = xk.length)) return kk;
          for (Kk = Tk = xk[Jk], wk = 1; Tk >= 10; Tk /= 10) wk++;
          Sk = (Xk %= 7) - 7 + wk
        }
        if (void 0 !== Ck && (Gk = Kk / (Tk = uk(10, wk - Sk - 1)) % 10 | 0, Vk = ek < 0 || void 0 !== xk[Jk + 1] || Kk % Tk, Vk = Ck < 4 ? (Gk || Vk) && (0 == Ck || Ck == (kk.s < 0 ? 3 : 2)) : Gk > 5 || 5 == Gk && (4 == Ck || Vk || 6 == Ck && (Xk > 0 ? Sk > 0 ? Kk / uk(10, wk - Sk) : 0 : xk[Jk - 1]) % 10 & 1 || Ck == (kk.s < 0 ? 8 : 7))), ek < 1 || !xk[0]) return Vk ? (Tk = lk(kk), xk.length = 1, ek = ek - Tk - 1, xk[0] = uk(10, (7 - ek % 7) % 7), kk.e = dk(-ek / 7) || 0) : (xk.length = 1, xk[0] = kk.e = kk.s = 0), kk;
        if (0 == Xk ? (xk.length = Jk, Tk = 1, Jk--) : (xk.length = Jk + 1, Tk = uk(10, 7 - Xk), xk[Jk] = Sk > 0 ? (Kk / uk(10, wk - Sk) % uk(10, Sk) | 0) * Tk : 0), Vk)
          for (;;) {
            if (0 == Jk) {
              (xk[0] += Tk) == Qk && (xk[0] = 1, ++kk.e);
              break
            }
            if (xk[Jk] += Tk, xk[Jk] != Qk) break;
            xk[Jk--] = 0, Tk = 1
          }
        for (Xk = xk.length; 0 === xk[--Xk];) xk.pop();
        if (ik && (kk.e > Pk || kk.e < -Pk)) throw Error(Yk + lk(kk));
        return kk
      }

      function qk(kk, ek) {
        var Ck, Xk, Sk, Tk, wk, Gk, Vk, Yk, dk, uk, Kk = kk.constructor,
          Jk = Kk.precision;
        if (!kk.s || !ek.s) return ek.s ? ek.s = -ek.s : ek = new Kk(kk), ik ? ak(ek, Jk) : ek;
        if (Vk = kk.d, uk = ek.d, Xk = ek.e, Yk = kk.e, Vk = Vk.slice(), wk = Yk - Xk) {
          for ((dk = wk < 0) ? (Ck = Vk, wk = -wk, Gk = uk.length) : (Ck = uk, Xk = Yk, Gk = Vk.length), wk > (Sk = Math.max(Math.ceil(Jk / 7), Gk) + 2) && (wk = Sk, Ck.length = 1), Ck.reverse(), Sk = wk; Sk--;) Ck.push(0);
          Ck.reverse()
        } else {
          for ((dk = (Sk = Vk.length) < (Gk = uk.length)) && (Gk = Sk), Sk = 0; Sk < Gk; Sk++)
            if (Vk[Sk] != uk[Sk]) {
              dk = Vk[Sk] < uk[Sk];
              break
            } wk = 0
        }
        for (dk && (Ck = Vk, Vk = uk, uk = Ck, ek.s = -ek.s), Gk = Vk.length, Sk = uk.length - Gk; Sk > 0; --Sk) Vk[Gk++] = 0;
        for (Sk = uk.length; Sk > wk;) {
          if (Vk[--Sk] < uk[Sk]) {
            for (Tk = Sk; Tk && 0 === Vk[--Tk];) Vk[Tk] = Qk - 1;
            --Vk[Tk], Vk[Sk] += Qk
          }
          Vk[Sk] -= uk[Sk]
        }
        for (; 0 === Vk[--Gk];) Vk.pop();
        for (; 0 === Vk[0]; Vk.shift()) --Xk;
        return Vk[0] ? (ek.d = Vk, ek.e = Xk, ik ? ak(ek, Jk) : ek) : new Kk(0)
      }

      function bk(kk, ek, Ck) {
        var Xk, Sk = lk(kk),
          Tk = yk(kk.d),
          wk = Tk.length;
        return ek ? (Ck && (Xk = Ck - wk) > 0 ? Tk = Tk.charAt(0) + "." + Tk.slice(1) + nk(Xk) : wk > 1 && (Tk = Tk.charAt(0) + "." + Tk.slice(1)), Tk = Tk + (Sk < 0 ? "e" : "e+") + Sk) : Sk < 0 ? (Tk = "0." + nk(-Sk - 1) + Tk, Ck && (Xk = Ck - wk) > 0 && (Tk += nk(Xk))) : Sk >= wk ? (Tk += nk(Sk + 1 - wk), Ck && (Xk = Ck - Sk - 1) > 0 && (Tk = Tk + "." + nk(Xk))) : ((Xk = Sk + 1) < wk && (Tk = Tk.slice(0, Xk) + "." + Tk.slice(Xk)), Ck && (Xk = Ck - wk) > 0 && (Sk + 1 === wk && (Tk += "."), Tk += nk(Xk))), kk.s < 0 ? "-" + Tk : Tk
      }

      function rk(kk, ek) {
        if (kk.length > ek) return kk.length = ek, !0
      }

      function Mk(kk) {
        if (!kk || "object" !== typeof kk) throw Error(Gk + "Object expected");
        var ek, Ck, Xk, Sk = ["precision", 1, Tk, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (ek = 0; ek < Sk.length; ek += 3)
          if (void 0 !== (Xk = kk[Ck = Sk[ek]])) {
            if (!(dk(Xk) === Xk && Xk >= Sk[ek + 1] && Xk <= Sk[ek + 2])) throw Error(Vk + Ck + ": " + Xk);
            this[Ck] = Xk
          } if (void 0 !== (Xk = kk[Ck = "LN10"])) {
          if (Xk != Math.LN10) throw Error(Vk + Ck + ": " + Xk);
          this[Ck] = new this(Xk)
        }
        return this
      }
      wk = function kk(ek) {
        var Ck, Xk, Sk;

        function Tk(kk) {
          var ek = this;
          if (!(ek instanceof Tk)) return new Tk(kk);
          if (ek.constructor = Tk, kk instanceof Tk) return ek.s = kk.s, ek.e = kk.e, void(ek.d = (kk = kk.d) ? kk.slice() : kk);
          if ("number" === typeof kk) {
            if (0 * kk !== 0) throw Error(Vk + kk);
            if (kk > 0) ek.s = 1;
            else {
              if (!(kk < 0)) return ek.s = 0, ek.e = 0, void(ek.d = [0]);
              kk = -kk, ek.s = -1
            }
            return kk === ~~kk && kk < 1e7 ? (ek.e = 0, void(ek.d = [kk])) : Zk(ek, kk.toString())
          }
          if ("string" !== typeof kk) throw Error(Vk + kk);
          if (45 === kk.charCodeAt(0) ? (kk = kk.slice(1), ek.s = -1) : ek.s = 1, !Kk.test(kk)) throw Error(Vk + kk);
          Zk(ek, kk)
        }
        if (Tk.prototype = xk, Tk.ROUND_UP = 0, Tk.ROUND_DOWN = 1, Tk.ROUND_CEIL = 2, Tk.ROUND_FLOOR = 3, Tk.ROUND_HALF_UP = 4, Tk.ROUND_HALF_DOWN = 5, Tk.ROUND_HALF_EVEN = 6, Tk.ROUND_HALF_CEIL = 7, Tk.ROUND_HALF_FLOOR = 8, Tk.clone = kk, Tk.config = Tk.set = Mk, void 0 === ek && (ek = {}), ek)
          for (Sk = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ck = 0; Ck < Sk.length;) ek.hasOwnProperty(Xk = Sk[Ck++]) || (ek[Xk] = this[Xk]);
        return Tk.config(ek), Tk
      }(wk), wk.default = wk.Decimal = wk, Sk = new wk(1), void 0 === (Xk = function() {
        return wk
      }.call(ek, Ck, ek, kk)) || (kk.exports = Xk)
    }()
  },
  9601: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Ck(8952), "DataView");
    kk.exports = Xk
  },
  9095: (kk, ek, Ck) => {
    var Xk = Ck(9098),
      Sk = Ck(9149),
      Tk = Ck(9155),
      wk = Ck(9163),
      ik = Ck(9172);

    function Gk(kk) {
      var ek = -1,
        Ck = null == kk ? 0 : kk.length;
      for (this.clear(); ++ek < Ck;) {
        var Xk = kk[ek];
        this.set(Xk[0], Xk[1])
      }
    }
    Gk.prototype.clear = Xk, Gk.prototype.delete = Sk, Gk.prototype.get = Tk, Gk.prototype.has = wk, Gk.prototype.set = ik, kk.exports = Gk
  },
  9174: (kk, ek, Ck) => {
    var Xk = Ck(9183),
      Sk = Ck(9186),
      Tk = Ck(9200),
      wk = Ck(9206),
      ik = Ck(9213);

    function Gk(kk) {
      var ek = -1,
        Ck = null == kk ? 0 : kk.length;
      for (this.clear(); ++ek < Ck;) {
        var Xk = kk[ek];
        this.set(Xk[0], Xk[1])
      }
    }
    Gk.prototype.clear = Xk, Gk.prototype.delete = Sk, Gk.prototype.get = Tk, Gk.prototype.has = wk, Gk.prototype.set = ik, kk.exports = Gk
  },
  9217: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Ck(8952), "Map");
    kk.exports = Xk
  },
  9083: (kk, ek, Ck) => {
    var Xk = Ck(9087),
      Sk = Ck(9223),
      Tk = Ck(9234),
      wk = Ck(9237),
      ik = Ck(9246);

    function Gk(kk) {
      var ek = -1,
        Ck = null == kk ? 0 : kk.length;
      for (this.clear(); ++ek < Ck;) {
        var Xk = kk[ek];
        this.set(Xk[0], Xk[1])
      }
    }
    Gk.prototype.clear = Xk, Gk.prototype.delete = Sk, Gk.prototype.get = Tk, Gk.prototype.has = wk, Gk.prototype.set = ik, kk.exports = Gk
  },
  9606: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Ck(8952), "Promise");
    kk.exports = Xk
  },
  9613: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Ck(8952), "Set");
    kk.exports = Xk
  },
  9467: (kk, ek, Ck) => {
    var Xk = Ck(9083),
      Sk = Ck(9469),
      Tk = Ck(9476);

    function wk(kk) {
      var ek = -1,
        Ck = null == kk ? 0 : kk.length;
      for (this.__data__ = new Xk; ++ek < Ck;) this.add(kk[ek])
    }
    wk.prototype.add = wk.prototype.push = Sk, wk.prototype.has = Tk, kk.exports = wk
  },
  9412: (kk, ek, Ck) => {
    var Xk = Ck(9174),
      Sk = Ck(9421),
      Tk = Ck(9424),
      wk = Ck(9429),
      ik = Ck(9432),
      Gk = Ck(9441);

    function Vk(kk) {
      var ek = this.__data__ = new Xk(kk);
      this.size = ek.size
    }
    Vk.prototype.clear = Sk, Vk.prototype.delete = Tk, Vk.prototype.get = wk, Vk.prototype.has = ik, Vk.prototype.set = Gk, kk.exports = Vk
  },
  8999: (kk, ek, Ck) => {
    var Xk = Ck(8952).Symbol;
    kk.exports = Xk
  },
  9501: (kk, ek, Ck) => {
    var Xk = Ck(8952).Uint8Array;
    kk.exports = Xk
  },
  9617: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Ck(8952), "WeakMap");
    kk.exports = Xk
  },
  9748: kk => {
    kk.exports = function(kk, ek, Ck) {
      switch (Ck.length) {
        case 0:
          return kk.call(ek);
        case 1:
          return kk.call(ek, Ck[0]);
        case 2:
          return kk.call(ek, Ck[0], Ck[1]);
        case 3:
          return kk.call(ek, Ck[0], Ck[1], Ck[2])
      }
      return kk.apply(ek, Ck)
    }
  },
  10099: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = null == kk ? 0 : kk.length; ++Ck < Xk;)
        if (!ek(kk[Ck], Ck, kk)) return !1;
      return !0
    }
  },
  9528: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = null == kk ? 0 : kk.length, Sk = 0, Tk = []; ++Ck < Xk;) {
        var wk = kk[Ck];
        ek(wk, Ck, kk) && (Tk[Sk++] = wk)
      }
      return Tk
    }
  },
  9827: (kk, ek, Ck) => {
    var Xk = Ck(9830);
    kk.exports = function(kk, ek) {
      return !!(null == kk ? 0 : kk.length) && Xk(kk, ek, 0) > -1
    }
  },
  9853: kk => {
    kk.exports = function(kk, ek, Ck) {
      for (var Xk = -1, Sk = null == kk ? 0 : kk.length; ++Xk < Sk;)
        if (Ck(ek, kk[Xk])) return !0;
      return !1
    }
  },
  9544: (kk, ek, Ck) => {
    var Xk = Ck(9553),
      Sk = Ck(9376),
      Tk = Ck(9034),
      wk = Ck(9560),
      ik = Ck(9352),
      Gk = Ck(9577),
      Vk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk, ek) {
      var Ck = Tk(kk),
        Yk = !Ck && Sk(kk),
        dk = !Ck && !Yk && wk(kk),
        uk = !Ck && !Yk && !dk && Gk(kk),
        Kk = Ck || Yk || dk || uk,
        Qk = Kk ? Xk(kk.length, String) : [],
        Jk = Qk.length;
      for (var Pk in kk) !ek && !Vk.call(kk, Pk) || Kk && ("length" == Pk || dk && ("offset" == Pk || "parent" == Pk) || uk && ("buffer" == Pk || "byteLength" == Pk || "byteOffset" == Pk) || ik(Pk, Jk)) || Qk.push(Pk);
      return Qk
    }
  },
  9262: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = null == kk ? 0 : kk.length, Sk = Array(Xk); ++Ck < Xk;) Sk[Ck] = ek(kk[Ck], Ck, kk);
      return Sk
    }
  },
  9368: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = ek.length, Sk = kk.length; ++Ck < Xk;) kk[Sk + Ck] = ek[Ck];
      return kk
    }
  },
  9484: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = null == kk ? 0 : kk.length; ++Ck < Xk;)
        if (ek(kk[Ck], Ck, kk)) return !0;
      return !1
    }
  },
  9917: kk => {
    kk.exports = function(kk) {
      return kk.split("")
    }
  },
  9189: (kk, ek, Ck) => {
    var Xk = Ck(9194);
    kk.exports = function(kk, ek) {
      for (var Ck = kk.length; Ck--;)
        if (Xk(kk[Ck][0], ek)) return Ck;
      return -1
    }
  },
  10092: (kk, ek, Ck) => {
    var Xk = Ck(9766);
    kk.exports = function(kk, ek, Ck) {
      "__proto__" == ek && Xk ? Xk(kk, ek, {
        configurable: !0,
        enumerable: !0,
        value: Ck,
        writable: !0
      }) : kk[ek] = Ck
    }
  },
  9692: (kk, ek, Ck) => {
    var Xk = Ck(9696),
      Sk = Ck(9709)(Xk);
    kk.exports = Sk
  },
  10106: (kk, ek, Ck) => {
    var Xk = Ck(9692);
    kk.exports = function(kk, ek) {
      var Ck = !0;
      return Xk(kk, (function(kk, Xk, Sk) {
        return Ck = !!ek(kk, Xk, Sk)
      })), Ck
    }
  },
  10005: (kk, ek, Ck) => {
    var Xk = Ck(8986);
    kk.exports = function(kk, ek, Ck) {
      for (var Sk = -1, Tk = kk.length; ++Sk < Tk;) {
        var wk = kk[Sk],
          ik = ek(wk);
        if (null != ik && (void 0 === Gk ? ik === ik && !Xk(ik) : Ck(ik, Gk))) var Gk = ik,
          Vk = wk
      }
      return Vk
    }
  },
  9839: kk => {
    kk.exports = function(kk, ek, Ck, Xk) {
      for (var Sk = kk.length, Tk = Ck + (Xk ? 1 : -1); Xk ? Tk-- : ++Tk < Sk;)
        if (ek(kk[Tk], Tk, kk)) return Tk;
      return -1
    }
  },
  9365: (kk, ek, Ck) => {
    var Xk = Ck(9368),
      Sk = Ck(9370);
    kk.exports = function kk(ek, Ck, Tk, wk, ik) {
      var Gk = -1,
        Vk = ek.length;
      for (Tk || (Tk = Sk), ik || (ik = []); ++Gk < Vk;) {
        var Yk = ek[Gk];
        Ck > 0 && Tk(Yk) ? Ck > 1 ? kk(Yk, Ck - 1, Tk, wk, ik) : Xk(ik, Yk) : wk || (ik[ik.length] = Yk)
      }
      return ik
    }
  },
  9699: (kk, ek, Ck) => {
    var Xk = Ck(9705)();
    kk.exports = Xk
  },
  9696: (kk, ek, Ck) => {
    var Xk = Ck(9699),
      Sk = Ck(9537);
    kk.exports = function(kk, ek) {
      return kk && Xk(kk, ek, Sk)
    }
  },
  9057: (kk, ek, Ck) => {
    var Xk = Ck(9061),
      Sk = Ck(9265);
    kk.exports = function(kk, ek) {
      for (var Ck = 0, Tk = (ek = Xk(ek, kk)).length; null != kk && Ck < Tk;) kk = kk[Sk(ek[Ck++])];
      return Ck && Ck == Tk ? kk : void 0
    }
  },
  9523: (kk, ek, Ck) => {
    var Xk = Ck(9368),
      Sk = Ck(9034);
    kk.exports = function(kk, ek, Ck) {
      var Tk = ek(kk);
      return Sk(kk) ? Tk : Xk(Tk, Ck(kk))
    }
  },
  8993: (kk, ek, Ck) => {
    var Xk = Ck(8999),
      Sk = Ck(9005),
      Tk = Ck(9011),
      wk = Xk ? Xk.toStringTag : void 0;
    kk.exports = function(kk) {
      return null == kk ? void 0 === kk ? "[object Undefined]" : "[object Null]" : wk && wk in Object(kk) ? Sk(kk) : Tk(kk)
    }
  },
  10013: kk => {
    kk.exports = function(kk, ek) {
      return kk > ek
    }
  },
  9653: kk => {
    kk.exports = function(kk, ek) {
      return null != kk && ek in Object(kk)
    }
  },
  9830: (kk, ek, Ck) => {
    var Xk = Ck(9839),
      Sk = Ck(9841),
      Tk = Ck(9846);
    kk.exports = function(kk, ek, Ck) {
      return ek === ek ? Tk(kk, ek, Ck) : Xk(kk, Sk, Ck)
    }
  },
  9383: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9015);
    kk.exports = function(kk) {
      return Sk(kk) && "[object Arguments]" == Xk(kk)
    }
  },
  9447: (kk, ek, Ck) => {
    var Xk = Ck(9455),
      Sk = Ck(9015);
    kk.exports = function kk(ek, Ck, Tk, wk, ik) {
      return ek === Ck || (null == ek || null == Ck || !Sk(ek) && !Sk(Ck) ? ek !== ek && Ck !== Ck : Xk(ek, Ck, Tk, wk, kk, ik))
    }
  },
  9455: (kk, ek, Ck) => {
    var Xk = Ck(9412),
      Sk = Ck(9460),
      Tk = Ck(9494),
      wk = Ck(9516),
      ik = Ck(9597),
      Gk = Ck(9034),
      Vk = Ck(9560),
      Yk = Ck(9577),
      dk = "[object Arguments]",
      uk = "[object Array]",
      Kk = "[object Object]",
      Qk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk, ek, Ck, Jk, Pk, xk) {
      var ck = Gk(kk),
        Ak = Gk(ek),
        yk = ck ? uk : ik(kk),
        Uk = Ak ? uk : ik(ek),
        Rk = (yk = yk == dk ? Kk : yk) == Kk,
        lk = (Uk = Uk == dk ? Kk : Uk) == Kk,
        pk = yk == Uk;
      if (pk && Vk(kk)) {
        if (!Vk(ek)) return !1;
        ck = !0, Rk = !1
      }
      if (pk && !Rk) return xk || (xk = new Xk), ck || Yk(kk) ? Sk(kk, ek, Ck, Jk, Pk, xk) : Tk(kk, ek, yk, Ck, Jk, Pk, xk);
      if (!(1 & Ck)) {
        var nk = Rk && Qk.call(kk, "__wrapped__"),
          fk = lk && Qk.call(ek, "__wrapped__");
        if (nk || fk) {
          var Zk = nk ? kk.value() : kk,
            ak = fk ? ek.value() : ek;
          return xk || (xk = new Xk), Pk(Zk, ak, Ck, Jk, xk)
        }
      }
      return !!pk && (xk || (xk = new Xk), wk(kk, ek, Ck, Jk, Pk, xk))
    }
  },
  9407: (kk, ek, Ck) => {
    var Xk = Ck(9412),
      Sk = Ck(9447);
    kk.exports = function(kk, ek, Ck, Tk) {
      var wk = Ck.length,
        ik = wk,
        Gk = !Tk;
      if (null == kk) return !ik;
      for (kk = Object(kk); wk--;) {
        var Vk = Ck[wk];
        if (Gk && Vk[2] ? Vk[1] !== kk[Vk[0]] : !(Vk[0] in kk)) return !1
      }
      for (; ++wk < ik;) {
        var Yk = (Vk = Ck[wk])[0],
          dk = kk[Yk],
          uk = Vk[1];
        if (Gk && Vk[2]) {
          if (void 0 === dk && !(Yk in kk)) return !1
        } else {
          var Kk = new Xk;
          if (Tk) var Qk = Tk(dk, uk, Yk, kk, ek, Kk);
          if (!(void 0 === Qk ? Sk(uk, dk, 3, Tk, Kk) : Qk)) return !1
        }
      }
      return !0
    }
  },
  9841: kk => {
    kk.exports = function(kk) {
      return kk !== kk
    }
  },
  9113: (kk, ek, Ck) => {
    var Xk = Ck(9117),
      Sk = Ck(9122),
      Tk = Ck(8936),
      wk = Ck(9134),
      ik = /^\[object .+?Constructor\]$/,
      Gk = Function.prototype,
      Vk = Object.prototype,
      Yk = Gk.toString,
      dk = Vk.hasOwnProperty,
      uk = RegExp("^" + Yk.call(dk).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    kk.exports = function(kk) {
      return !(!Tk(kk) || Sk(kk)) && (Xk(kk) ? uk : ik).test(wk(kk))
    }
  },
  9579: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9347),
      Tk = Ck(9015),
      wk = {};
    wk["[object Float32Array]"] = wk["[object Float64Array]"] = wk["[object Int8Array]"] = wk["[object Int16Array]"] = wk["[object Int32Array]"] = wk["[object Uint8Array]"] = wk["[object Uint8ClampedArray]"] = wk["[object Uint16Array]"] = wk["[object Uint32Array]"] = !0, wk["[object Arguments]"] = wk["[object Array]"] = wk["[object ArrayBuffer]"] = wk["[object Boolean]"] = wk["[object DataView]"] = wk["[object Date]"] = wk["[object Error]"] = wk["[object Function]"] = wk["[object Map]"] = wk["[object Number]"] = wk["[object Object]"] = wk["[object RegExp]"] = wk["[object Set]"] = wk["[object String]"] = wk["[object WeakMap]"] = !1, kk.exports = function(kk) {
      return Tk(kk) && Sk(kk.length) && !!wk[Xk(kk)]
    }
  },
  9395: (kk, ek, Ck) => {
    var Xk = Ck(9404),
      Sk = Ck(9642),
      Tk = Ck(9661),
      wk = Ck(9034),
      ik = Ck(9668);
    kk.exports = function(kk) {
      return "function" == typeof kk ? kk : null == kk ? Tk : "object" == typeof kk ? wk(kk) ? Sk(kk[0], kk[1]) : Xk(kk) : ik(kk)
    }
  },
  9586: (kk, ek, Ck) => {
    var Xk = Ck(9588),
      Sk = Ck(9591),
      Tk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk) {
      if (!Xk(kk)) return Sk(kk);
      var ek = [];
      for (var Ck in Object(kk)) Tk.call(kk, Ck) && "constructor" != Ck && ek.push(Ck);
      return ek
    }
  },
  10018: kk => {
    kk.exports = function(kk, ek) {
      return kk < ek
    }
  },
  9690: (kk, ek, Ck) => {
    var Xk = Ck(9692),
      Sk = Ck(9341);
    kk.exports = function(kk, ek) {
      var Ck = -1,
        Tk = Sk(kk) ? Array(kk.length) : [];
      return Xk(kk, (function(kk, Xk, Sk) {
        Tk[++Ck] = ek(kk, Xk, Sk)
      })), Tk
    }
  },
  9404: (kk, ek, Ck) => {
    var Xk = Ck(9407),
      Sk = Ck(9623),
      Tk = Ck(9637);
    kk.exports = function(kk) {
      var ek = Sk(kk);
      return 1 == ek.length && ek[0][2] ? Tk(ek[0][0], ek[0][1]) : function(Ck) {
        return Ck === kk || Xk(Ck, kk, ek)
      }
    }
  },
  9642: (kk, ek, Ck) => {
    var Xk = Ck(9447),
      Sk = Ck(9055),
      Tk = Ck(9651),
      wk = Ck(9068),
      ik = Ck(9631),
      Gk = Ck(9637),
      Vk = Ck(9265);
    kk.exports = function(kk, ek) {
      return wk(kk) && ik(ek) ? Gk(Vk(kk), ek) : function(Ck) {
        var wk = Sk(Ck, kk);
        return void 0 === wk && wk === ek ? Tk(Ck, kk) : Xk(ek, wk, 3)
      }
    }
  },
  9390: (kk, ek, Ck) => {
    var Xk = Ck(9262),
      Sk = Ck(9057),
      Tk = Ck(9395),
      wk = Ck(9690),
      ik = Ck(9715),
      Gk = Ck(9581),
      Vk = Ck(9723),
      Yk = Ck(9661),
      dk = Ck(9034);
    kk.exports = function(kk, ek, Ck) {
      ek = ek.length ? Xk(ek, (function(kk) {
        return dk(kk) ? function(ek) {
          return Sk(ek, 1 === kk.length ? kk[0] : kk)
        } : kk
      })) : [Yk];
      var uk = -1;
      ek = Xk(ek, Gk(Tk));
      var Kk = wk(kk, (function(kk, Ck, Sk) {
        return {
          criteria: Xk(ek, (function(ek) {
            return ek(kk)
          })),
          index: ++uk,
          value: kk
        }
      }));
      return ik(Kk, (function(kk, ek) {
        return Vk(kk, ek, Ck)
      }))
    }
  },
  9675: kk => {
    kk.exports = function(kk) {
      return function(ek) {
        return null == ek ? void 0 : ek[kk]
      }
    }
  },
  9681: (kk, ek, Ck) => {
    var Xk = Ck(9057);
    kk.exports = function(kk) {
      return function(ek) {
        return Xk(ek, kk)
      }
    }
  },
  9329: kk => {
    var ek = Math.ceil,
      Ck = Math.max;
    kk.exports = function(kk, Xk, Sk, Tk) {
      for (var wk = -1, ik = Ck(ek((Xk - kk) / (Sk || 1)), 0), Gk = Array(ik); ik--;) Gk[Tk ? ik : ++wk] = kk, kk += Sk;
      return Gk
    }
  },
  9741: (kk, ek, Ck) => {
    var Xk = Ck(9661),
      Sk = Ck(9745),
      Tk = Ck(9753);
    kk.exports = function(kk, ek) {
      return Tk(Sk(kk, ek, Xk), kk + "")
    }
  },
  9757: (kk, ek, Ck) => {
    var Xk = Ck(9763),
      Sk = Ck(9766),
      Tk = Ck(9661),
      wk = Sk ? function(kk, ek) {
        return Sk(kk, "toString", {
          configurable: !0,
          enumerable: !1,
          value: Xk(ek),
          writable: !0
        })
      } : Tk;
    kk.exports = wk
  },
  9900: kk => {
    kk.exports = function(kk, ek, Ck) {
      var Xk = -1,
        Sk = kk.length;
      ek < 0 && (ek = -ek > Sk ? 0 : Sk + ek), (Ck = Ck > Sk ? Sk : Ck) < 0 && (Ck += Sk), Sk = ek > Ck ? 0 : Ck - ek >>> 0, ek >>>= 0;
      for (var Tk = Array(Sk); ++Xk < Sk;) Tk[Xk] = kk[Xk + ek];
      return Tk
    }
  },
  10171: (kk, ek, Ck) => {
    var Xk = Ck(9692);
    kk.exports = function(kk, ek) {
      var Ck;
      return Xk(kk, (function(kk, Xk, Sk) {
        return !(Ck = ek(kk, Xk, Sk))
      })), !!Ck
    }
  },
  9715: kk => {
    kk.exports = function(kk, ek) {
      var Ck = kk.length;
      for (kk.sort(ek); Ck--;) kk[Ck] = kk[Ck].value;
      return kk
    }
  },
  9553: kk => {
    kk.exports = function(kk, ek) {
      for (var Ck = -1, Xk = Array(kk); ++Ck < kk;) Xk[Ck] = ek(Ck);
      return Xk
    }
  },
  9257: (kk, ek, Ck) => {
    var Xk = Ck(8999),
      Sk = Ck(9262),
      Tk = Ck(9034),
      wk = Ck(8986),
      ik = Xk ? Xk.prototype : void 0,
      Gk = ik ? ik.toString : void 0;
    kk.exports = function kk(ek) {
      if ("string" == typeof ek) return ek;
      if (Tk(ek)) return Sk(ek, kk) + "";
      if (wk(ek)) return Gk ? Gk.call(ek) : "";
      var Ck = ek + "";
      return "0" == Ck && 1 / ek == -1 / 0 ? "-0" : Ck
    }
  },
  8975: (kk, ek, Ck) => {
    var Xk = Ck(8977),
      Sk = /^\s+/;
    kk.exports = function(kk) {
      return kk ? kk.slice(0, Xk(kk) + 1).replace(Sk, "") : kk
    }
  },
  9581: kk => {
    kk.exports = function(kk) {
      return function(ek) {
        return kk(ek)
      }
    }
  },
  9820: (kk, ek, Ck) => {
    var Xk = Ck(9467),
      Sk = Ck(9827),
      Tk = Ck(9853),
      wk = Ck(9486),
      ik = Ck(9857),
      Gk = Ck(9512);
    kk.exports = function(kk, ek, Ck) {
      var Vk = -1,
        Yk = Sk,
        dk = kk.length,
        uk = !0,
        Kk = [],
        Qk = Kk;
      if (Ck) uk = !1, Yk = Tk;
      else if (dk >= 200) {
        var Jk = ek ? null : ik(kk);
        if (Jk) return Gk(Jk);
        uk = !1, Yk = wk, Qk = new Xk
      } else Qk = ek ? [] : Kk;
      kk: for (; ++Vk < dk;) {
        var Pk = kk[Vk],
          xk = ek ? ek(Pk) : Pk;
        if (Pk = Ck || 0 !== Pk ? Pk : 0, uk && xk === xk) {
          for (var ck = Qk.length; ck--;)
            if (Qk[ck] === xk) continue kk;
          ek && Qk.push(xk), Kk.push(Pk)
        } else Yk(Qk, xk, Ck) || (Qk !== Kk && Qk.push(xk), Kk.push(Pk))
      }
      return Kk
    }
  },
  9486: kk => {
    kk.exports = function(kk, ek) {
      return kk.has(ek)
    }
  },
  9061: (kk, ek, Ck) => {
    var Xk = Ck(9034),
      Sk = Ck(9068),
      Tk = Ck(9074),
      wk = Ck(9252);
    kk.exports = function(kk, ek) {
      return Xk(kk) ? kk : Sk(kk, ek) ? [kk] : Tk(wk(kk))
    }
  },
  9891: (kk, ek, Ck) => {
    var Xk = Ck(9900);
    kk.exports = function(kk, ek, Ck) {
      var Sk = kk.length;
      return Ck = void 0 === Ck ? Sk : Ck, !ek && Ck >= Sk ? kk : Xk(kk, ek, Ck)
    }
  },
  9732: (kk, ek, Ck) => {
    var Xk = Ck(8986);
    kk.exports = function(kk, ek) {
      if (kk !== ek) {
        var Ck = void 0 !== kk,
          Sk = null === kk,
          Tk = kk === kk,
          wk = Xk(kk),
          ik = void 0 !== ek,
          Gk = null === ek,
          Vk = ek === ek,
          Yk = Xk(ek);
        if (!Gk && !Yk && !wk && kk > ek || wk && ik && Vk && !Gk && !Yk || Sk && ik && Vk || !Ck && Vk || !Tk) return 1;
        if (!Sk && !wk && !Yk && kk < ek || Yk && Ck && Tk && !Sk && !wk || Gk && Ck && Tk || !ik && Tk || !Vk) return -1
      }
      return 0
    }
  },
  9723: (kk, ek, Ck) => {
    var Xk = Ck(9732);
    kk.exports = function(kk, ek, Ck) {
      for (var Sk = -1, Tk = kk.criteria, wk = ek.criteria, ik = Tk.length, Gk = Ck.length; ++Sk < ik;) {
        var Vk = Xk(Tk[Sk], wk[Sk]);
        if (Vk) return Sk >= Gk ? Vk : Vk * ("desc" == Ck[Sk] ? -1 : 1)
      }
      return kk.index - ek.index
    }
  },
  9126: (kk, ek, Ck) => {
    var Xk = Ck(8952)["__core-js_shared__"];
    kk.exports = Xk
  },
  9709: (kk, ek, Ck) => {
    var Xk = Ck(9341);
    kk.exports = function(kk, ek) {
      return function(Ck, Sk) {
        if (null == Ck) return Ck;
        if (!Xk(Ck)) return kk(Ck, Sk);
        for (var Tk = Ck.length, wk = ek ? Tk : -1, ik = Object(Ck);
          (ek ? wk-- : ++wk < Tk) && !1 !== Sk(ik[wk], wk, ik););
        return Ck
      }
    }
  },
  9705: kk => {
    kk.exports = function(kk) {
      return function(ek, Ck, Xk) {
        for (var Sk = -1, Tk = Object(ek), wk = Xk(ek), ik = wk.length; ik--;) {
          var Gk = wk[kk ? ik : ++Sk];
          if (!1 === Ck(Tk[Gk], Gk, Tk)) break
        }
        return ek
      }
    }
  },
  9888: (kk, ek, Ck) => {
    var Xk = Ck(9891),
      Sk = Ck(9904),
      Tk = Ck(9908),
      wk = Ck(9252);
    kk.exports = function(kk) {
      return function(ek) {
        ek = wk(ek);
        var Ck = Sk(ek) ? Tk(ek) : void 0,
          ik = Ck ? Ck[0] : ek.charAt(0),
          Gk = Ck ? Xk(Ck, 1).join("") : ek.slice(1);
        return ik[kk]() + Gk
      }
    }
  },
  10192: (kk, ek, Ck) => {
    var Xk = Ck(9395),
      Sk = Ck(9341),
      Tk = Ck(9537);
    kk.exports = function(kk) {
      return function(ek, Ck, wk) {
        var ik = Object(ek);
        if (!Sk(ek)) {
          var Gk = Xk(Ck, 3);
          ek = Tk(ek), Ck = function(kk) {
            return Gk(ik[kk], kk, ik)
          }
        }
        var Vk = kk(ek, Ck, wk);
        return Vk > -1 ? ik[Gk ? ek[Vk] : Vk] : void 0
      }
    }
  },
  9322: (kk, ek, Ck) => {
    var Xk = Ck(9329),
      Sk = Ck(9333),
      Tk = Ck(9356);
    kk.exports = function(kk) {
      return function(ek, Ck, wk) {
        return wk && "number" != typeof wk && Sk(ek, Ck, wk) && (Ck = wk = void 0), ek = Tk(ek), void 0 === Ck ? (Ck = ek, ek = 0) : Ck = Tk(Ck), wk = void 0 === wk ? ek < Ck ? 1 : -1 : Tk(wk), Xk(ek, Ck, wk, kk)
      }
    }
  },
  9857: (kk, ek, Ck) => {
    var Xk = Ck(9613),
      Sk = Ck(9863),
      Tk = Ck(9512),
      wk = Xk && 1 / Tk(new Xk([, -0]))[1] == 1 / 0 ? function(kk) {
        return new Xk(kk)
      } : Sk;
    kk.exports = wk
  },
  9766: (kk, ek, Ck) => {
    var Xk = Ck(9109),
      Sk = function() {
        try {
          var kk = Xk(Object, "defineProperty");
          return kk({}, "", {}), kk
        } catch (ek) {}
      }();
    kk.exports = Sk
  },
  9460: (kk, ek, Ck) => {
    var Xk = Ck(9467),
      Sk = Ck(9484),
      Tk = Ck(9486);
    kk.exports = function(kk, ek, Ck, wk, ik, Gk) {
      var Vk = 1 & Ck,
        Yk = kk.length,
        dk = ek.length;
      if (Yk != dk && !(Vk && dk > Yk)) return !1;
      var uk = Gk.get(kk),
        Kk = Gk.get(ek);
      if (uk && Kk) return uk == ek && Kk == kk;
      var Qk = -1,
        Jk = !0,
        Pk = 2 & Ck ? new Xk : void 0;
      for (Gk.set(kk, ek), Gk.set(ek, kk); ++Qk < Yk;) {
        var xk = kk[Qk],
          ck = ek[Qk];
        if (wk) var Ak = Vk ? wk(ck, xk, Qk, ek, kk, Gk) : wk(xk, ck, Qk, kk, ek, Gk);
        if (void 0 !== Ak) {
          if (Ak) continue;
          Jk = !1;
          break
        }
        if (Pk) {
          if (!Sk(ek, (function(kk, ek) {
              if (!Tk(Pk, ek) && (xk === kk || ik(xk, kk, Ck, wk, Gk))) return Pk.push(ek)
            }))) {
            Jk = !1;
            break
          }
        } else if (xk !== ck && !ik(xk, ck, Ck, wk, Gk)) {
          Jk = !1;
          break
        }
      }
      return Gk.delete(kk), Gk.delete(ek), Jk
    }
  },
  9494: (kk, ek, Ck) => {
    var Xk = Ck(8999),
      Sk = Ck(9501),
      Tk = Ck(9194),
      wk = Ck(9460),
      ik = Ck(9510),
      Gk = Ck(9512),
      Vk = Xk ? Xk.prototype : void 0,
      Yk = Vk ? Vk.valueOf : void 0;
    kk.exports = function(kk, ek, Ck, Xk, Vk, dk, uk) {
      switch (Ck) {
        case "[object DataView]":
          if (kk.byteLength != ek.byteLength || kk.byteOffset != ek.byteOffset) return !1;
          kk = kk.buffer, ek = ek.buffer;
        case "[object ArrayBuffer]":
          return !(kk.byteLength != ek.byteLength || !dk(new Sk(kk), new Sk(ek)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Tk(+kk, +ek);
        case "[object Error]":
          return kk.name == ek.name && kk.message == ek.message;
        case "[object RegExp]":
        case "[object String]":
          return kk == ek + "";
        case "[object Map]":
          var Kk = ik;
        case "[object Set]":
          var Qk = 1 & Xk;
          if (Kk || (Kk = Gk), kk.size != ek.size && !Qk) return !1;
          var Jk = uk.get(kk);
          if (Jk) return Jk == ek;
          Xk |= 2, uk.set(kk, ek);
          var Pk = wk(Kk(kk), Kk(ek), Xk, Vk, dk, uk);
          return uk.delete(kk), Pk;
        case "[object Symbol]":
          if (Yk) return Yk.call(kk) == Yk.call(ek)
      }
      return !1
    }
  },
  9516: (kk, ek, Ck) => {
    var Xk = Ck(9521),
      Sk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk, ek, Ck, Tk, wk, ik) {
      var Gk = 1 & Ck,
        Vk = Xk(kk),
        Yk = Vk.length;
      if (Yk != Xk(ek).length && !Gk) return !1;
      for (var dk = Yk; dk--;) {
        var uk = Vk[dk];
        if (!(Gk ? uk in ek : Sk.call(ek, uk))) return !1
      }
      var Kk = ik.get(kk),
        Qk = ik.get(ek);
      if (Kk && Qk) return Kk == ek && Qk == kk;
      var Jk = !0;
      ik.set(kk, ek), ik.set(ek, kk);
      for (var Pk = Gk; ++dk < Yk;) {
        var xk = kk[uk = Vk[dk]],
          ck = ek[uk];
        if (Tk) var Ak = Gk ? Tk(ck, xk, uk, ek, kk, ik) : Tk(xk, ck, uk, kk, ek, ik);
        if (!(void 0 === Ak ? xk === ck || wk(xk, ck, Ck, Tk, ik) : Ak)) {
          Jk = !1;
          break
        }
        Pk || (Pk = "constructor" == uk)
      }
      if (Jk && !Pk) {
        var yk = kk.constructor,
          Uk = ek.constructor;
        yk == Uk || !("constructor" in kk) || !("constructor" in ek) || "function" == typeof yk && yk instanceof yk && "function" == typeof Uk && Uk instanceof Uk || (Jk = !1)
      }
      return ik.delete(kk), ik.delete(ek), Jk
    }
  },
  8961: (kk, ek, Ck) => {
    var Xk = "object" == typeof Ck.g && Ck.g && Ck.g.Object === Object && Ck.g;
    kk.exports = Xk
  },
  9521: (kk, ek, Ck) => {
    var Xk = Ck(9523),
      Sk = Ck(9525),
      Tk = Ck(9537);
    kk.exports = function(kk) {
      return Xk(kk, Tk, Sk)
    }
  },
  9228: (kk, ek, Ck) => {
    var Xk = Ck(9232);
    kk.exports = function(kk, ek) {
      var Ck = kk.__data__;
      return Xk(ek) ? Ck["string" == typeof ek ? "string" : "hash"] : Ck.map
    }
  },
  9623: (kk, ek, Ck) => {
    var Xk = Ck(9631),
      Sk = Ck(9537);
    kk.exports = function(kk) {
      for (var ek = Sk(kk), Ck = ek.length; Ck--;) {
        var Tk = ek[Ck],
          wk = kk[Tk];
        ek[Ck] = [Tk, wk, Xk(wk)]
      }
      return ek
    }
  },
  9109: (kk, ek, Ck) => {
    var Xk = Ck(9113),
      Sk = Ck(9142);
    kk.exports = function(kk, ek) {
      var Ck = Sk(kk, ek);
      return Xk(Ck) ? Ck : void 0
    }
  },
  10145: (kk, ek, Ck) => {
    var Xk = Ck(9593)(Object.getPrototypeOf, Object);
    kk.exports = Xk
  },
  9005: (kk, ek, Ck) => {
    var Xk = Ck(8999),
      Sk = Object.prototype,
      Tk = Sk.hasOwnProperty,
      wk = Sk.toString,
      ik = Xk ? Xk.toStringTag : void 0;
    kk.exports = function(kk) {
      var ek = Tk.call(kk, ik),
        Ck = kk[ik];
      try {
        kk[ik] = void 0;
        var Xk = !0
      } catch (Gk) {}
      var Sk = wk.call(kk);
      return Xk && (ek ? kk[ik] = Ck : delete kk[ik]), Sk
    }
  },
  9525: (kk, ek, Ck) => {
    var Xk = Ck(9528),
      Sk = Ck(9530),
      Tk = Object.prototype.propertyIsEnumerable,
      wk = Object.getOwnPropertySymbols,
      ik = wk ? function(kk) {
        return null == kk ? [] : (kk = Object(kk), Xk(wk(kk), (function(ek) {
          return Tk.call(kk, ek)
        })))
      } : Sk;
    kk.exports = ik
  },
  9597: (kk, ek, Ck) => {
    var Xk = Ck(9601),
      Sk = Ck(9217),
      Tk = Ck(9606),
      wk = Ck(9613),
      ik = Ck(9617),
      Gk = Ck(8993),
      Vk = Ck(9134),
      Yk = "[object Map]",
      dk = "[object Promise]",
      uk = "[object Set]",
      Kk = "[object WeakMap]",
      Qk = "[object DataView]",
      Jk = Vk(Xk),
      Pk = Vk(Sk),
      xk = Vk(Tk),
      ck = Vk(wk),
      Ak = Vk(ik),
      yk = Gk;
    (Xk && yk(new Xk(new ArrayBuffer(1))) != Qk || Sk && yk(new Sk) != Yk || Tk && yk(Tk.resolve()) != dk || wk && yk(new wk) != uk || ik && yk(new ik) != Kk) && (yk = function(kk) {
      var ek = Gk(kk),
        Ck = "[object Object]" == ek ? kk.constructor : void 0,
        Xk = Ck ? Vk(Ck) : "";
      if (Xk) switch (Xk) {
        case Jk:
          return Qk;
        case Pk:
          return Yk;
        case xk:
          return dk;
        case ck:
          return uk;
        case Ak:
          return Kk
      }
      return ek
    }), kk.exports = yk
  },
  9142: kk => {
    kk.exports = function(kk, ek) {
      return null == kk ? void 0 : kk[ek]
    }
  },
  9656: (kk, ek, Ck) => {
    var Xk = Ck(9061),
      Sk = Ck(9376),
      Tk = Ck(9034),
      wk = Ck(9352),
      ik = Ck(9347),
      Gk = Ck(9265);
    kk.exports = function(kk, ek, Ck) {
      for (var Vk = -1, Yk = (ek = Xk(ek, kk)).length, dk = !1; ++Vk < Yk;) {
        var uk = Gk(ek[Vk]);
        if (!(dk = null != kk && Ck(kk, uk))) break;
        kk = kk[uk]
      }
      return dk || ++Vk != Yk ? dk : !!(Yk = null == kk ? 0 : kk.length) && ik(Yk) && wk(uk, Yk) && (Tk(kk) || Sk(kk))
    }
  },
  9904: kk => {
    var ek = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    kk.exports = function(kk) {
      return ek.test(kk)
    }
  },
  9098: (kk, ek, Ck) => {
    var Xk = Ck(9103);
    kk.exports = function() {
      this.__data__ = Xk ? Xk(null) : {}, this.size = 0
    }
  },
  9149: kk => {
    kk.exports = function(kk) {
      var ek = this.has(kk) && delete this.__data__[kk];
      return this.size -= ek ? 1 : 0, ek
    }
  },
  9155: (kk, ek, Ck) => {
    var Xk = Ck(9103),
      Sk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk) {
      var ek = this.__data__;
      if (Xk) {
        var Ck = ek[kk];
        return "__lodash_hash_undefined__" === Ck ? void 0 : Ck
      }
      return Sk.call(ek, kk) ? ek[kk] : void 0
    }
  },
  9163: (kk, ek, Ck) => {
    var Xk = Ck(9103),
      Sk = Object.prototype.hasOwnProperty;
    kk.exports = function(kk) {
      var ek = this.__data__;
      return Xk ? void 0 !== ek[kk] : Sk.call(ek, kk)
    }
  },
  9172: (kk, ek, Ck) => {
    var Xk = Ck(9103);
    kk.exports = function(kk, ek) {
      var Ck = this.__data__;
      return this.size += this.has(kk) ? 0 : 1, Ck[kk] = Xk && void 0 === ek ? "__lodash_hash_undefined__" : ek, this
    }
  },
  9370: (kk, ek, Ck) => {
    var Xk = Ck(8999),
      Sk = Ck(9376),
      Tk = Ck(9034),
      wk = Xk ? Xk.isConcatSpreadable : void 0;
    kk.exports = function(kk) {
      return Tk(kk) || Sk(kk) || !!(wk && kk && kk[wk])
    }
  },
  9352: kk => {
    var ek = /^(?:0|[1-9]\d*)$/;
    kk.exports = function(kk, Ck) {
      var Xk = typeof kk;
      return !!(Ck = null == Ck ? 9007199254740991 : Ck) && ("number" == Xk || "symbol" != Xk && ek.test(kk)) && kk > -1 && kk % 1 == 0 && kk < Ck
    }
  },
  9333: (kk, ek, Ck) => {
    var Xk = Ck(9194),
      Sk = Ck(9341),
      Tk = Ck(9352),
      wk = Ck(8936);
    kk.exports = function(kk, ek, Ck) {
      if (!wk(Ck)) return !1;
      var ik = typeof ek;
      return !!("number" == ik ? Sk(Ck) && Tk(ek, Ck.length) : "string" == ik && ek in Ck) && Xk(Ck[ek], kk)
    }
  },
  9068: (kk, ek, Ck) => {
    var Xk = Ck(9034),
      Sk = Ck(8986),
      Tk = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      wk = /^\w*$/;
    kk.exports = function(kk, ek) {
      if (Xk(kk)) return !1;
      var Ck = typeof kk;
      return !("number" != Ck && "symbol" != Ck && "boolean" != Ck && null != kk && !Sk(kk)) || (wk.test(kk) || !Tk.test(kk) || null != ek && kk in Object(ek))
    }
  },
  9232: kk => {
    kk.exports = function(kk) {
      var ek = typeof kk;
      return "string" == ek || "number" == ek || "symbol" == ek || "boolean" == ek ? "__proto__" !== kk : null === kk
    }
  },
  9122: (kk, ek, Ck) => {
    var Xk = Ck(9126),
      Sk = function() {
        var kk = /[^.]+$/.exec(Xk && Xk.keys && Xk.keys.IE_PROTO || "");
        return kk ? "Symbol(src)_1." + kk : ""
      }();
    kk.exports = function(kk) {
      return !!Sk && Sk in kk
    }
  },
  9588: kk => {
    var ek = Object.prototype;
    kk.exports = function(kk) {
      var Ck = kk && kk.constructor;
      return kk === ("function" == typeof Ck && Ck.prototype || ek)
    }
  },
  9631: (kk, ek, Ck) => {
    var Xk = Ck(8936);
    kk.exports = function(kk) {
      return kk === kk && !Xk(kk)
    }
  },
  9183: kk => {
    kk.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  9186: (kk, ek, Ck) => {
    var Xk = Ck(9189),
      Sk = Array.prototype.splice;
    kk.exports = function(kk) {
      var ek = this.__data__,
        Ck = Xk(ek, kk);
      return !(Ck < 0) && (Ck == ek.length - 1 ? ek.pop() : Sk.call(ek, Ck, 1), --this.size, !0)
    }
  },
  9200: (kk, ek, Ck) => {
    var Xk = Ck(9189);
    kk.exports = function(kk) {
      var ek = this.__data__,
        Ck = Xk(ek, kk);
      return Ck < 0 ? void 0 : ek[Ck][1]
    }
  },
  9206: (kk, ek, Ck) => {
    var Xk = Ck(9189);
    kk.exports = function(kk) {
      return Xk(this.__data__, kk) > -1
    }
  },
  9213: (kk, ek, Ck) => {
    var Xk = Ck(9189);
    kk.exports = function(kk, ek) {
      var Ck = this.__data__,
        Sk = Xk(Ck, kk);
      return Sk < 0 ? (++this.size, Ck.push([kk, ek])) : Ck[Sk][1] = ek, this
    }
  },
  9087: (kk, ek, Ck) => {
    var Xk = Ck(9095),
      Sk = Ck(9174),
      Tk = Ck(9217);
    kk.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new Xk,
        map: new(Tk || Sk),
        string: new Xk
      }
    }
  },
  9223: (kk, ek, Ck) => {
    var Xk = Ck(9228);
    kk.exports = function(kk) {
      var ek = Xk(this, kk).delete(kk);
      return this.size -= ek ? 1 : 0, ek
    }
  },
  9234: (kk, ek, Ck) => {
    var Xk = Ck(9228);
    kk.exports = function(kk) {
      return Xk(this, kk).get(kk)
    }
  },
  9237: (kk, ek, Ck) => {
    var Xk = Ck(9228);
    kk.exports = function(kk) {
      return Xk(this, kk).has(kk)
    }
  },
  9246: (kk, ek, Ck) => {
    var Xk = Ck(9228);
    kk.exports = function(kk, ek) {
      var Ck = Xk(this, kk),
        Sk = Ck.size;
      return Ck.set(kk, ek), this.size += Ck.size == Sk ? 0 : 1, this
    }
  },
  9510: kk => {
    kk.exports = function(kk) {
      var ek = -1,
        Ck = Array(kk.size);
      return kk.forEach((function(kk, Xk) {
        Ck[++ek] = [Xk, kk]
      })), Ck
    }
  },
  9637: kk => {
    kk.exports = function(kk, ek) {
      return function(Ck) {
        return null != Ck && (Ck[kk] === ek && (void 0 !== ek || kk in Object(Ck)))
      }
    }
  },
  9078: (kk, ek, Ck) => {
    var Xk = Ck(9080);
    kk.exports = function(kk) {
      var ek = Xk(kk, (function(kk) {
          return 500 === Ck.size && Ck.clear(), kk
        })),
        Ck = ek.cache;
      return ek
    }
  },
  9103: (kk, ek, Ck) => {
    var Xk = Ck(9109)(Object, "create");
    kk.exports = Xk
  },
  9591: (kk, ek, Ck) => {
    var Xk = Ck(9593)(Object.keys, Object);
    kk.exports = Xk
  },
  9583: (kk, ek, Ck) => {
    kk = Ck.nmd(kk);
    var Xk = Ck(8961),
      Sk = ek && !ek.nodeType && ek,
      Tk = Sk && kk && !kk.nodeType && kk,
      wk = Tk && Tk.exports === Sk && Xk.process,
      ik = function() {
        try {
          var kk = Tk && Tk.require && Tk.require("util").types;
          return kk || wk && wk.binding && wk.binding("util")
        } catch (ek) {}
      }();
    kk.exports = ik
  },
  9011: kk => {
    var ek = Object.prototype.toString;
    kk.exports = function(kk) {
      return ek.call(kk)
    }
  },
  9593: kk => {
    kk.exports = function(kk, ek) {
      return function(Ck) {
        return kk(ek(Ck))
      }
    }
  },
  9745: (kk, ek, Ck) => {
    var Xk = Ck(9748),
      Sk = Math.max;
    kk.exports = function(kk, ek, Ck) {
      return ek = Sk(void 0 === ek ? kk.length - 1 : ek, 0),
        function() {
          for (var Tk = arguments, wk = -1, ik = Sk(Tk.length - ek, 0), Gk = Array(ik); ++wk < ik;) Gk[wk] = Tk[ek + wk];
          wk = -1;
          for (var Vk = Array(ek + 1); ++wk < ek;) Vk[wk] = Tk[wk];
          return Vk[ek] = Ck(Gk), Xk(kk, this, Vk)
        }
    }
  },
  8952: (kk, ek, Ck) => {
    var Xk = Ck(8961),
      Sk = "object" == typeof self && self && self.Object === Object && self,
      Tk = Xk || Sk || Function("return this")();
    kk.exports = Tk
  },
  9469: kk => {
    kk.exports = function(kk) {
      return this.__data__.set(kk, "__lodash_hash_undefined__"), this
    }
  },
  9476: kk => {
    kk.exports = function(kk) {
      return this.__data__.has(kk)
    }
  },
  9512: kk => {
    kk.exports = function(kk) {
      var ek = -1,
        Ck = Array(kk.size);
      return kk.forEach((function(kk) {
        Ck[++ek] = kk
      })), Ck
    }
  },
  9753: (kk, ek, Ck) => {
    var Xk = Ck(9757),
      Sk = Ck(9770)(Xk);
    kk.exports = Sk
  },
  9770: kk => {
    var ek = Date.now;
    kk.exports = function(kk) {
      var Ck = 0,
        Xk = 0;
      return function() {
        var Sk = ek(),
          Tk = 16 - (Sk - Xk);
        if (Xk = Sk, Tk > 0) {
          if (++Ck >= 800) return arguments[0]
        } else Ck = 0;
        return kk.apply(void 0, arguments)
      }
    }
  },
  9421: (kk, ek, Ck) => {
    var Xk = Ck(9174);
    kk.exports = function() {
      this.__data__ = new Xk, this.size = 0
    }
  },
  9424: kk => {
    kk.exports = function(kk) {
      var ek = this.__data__,
        Ck = ek.delete(kk);
      return this.size = ek.size, Ck
    }
  },
  9429: kk => {
    kk.exports = function(kk) {
      return this.__data__.get(kk)
    }
  },
  9432: kk => {
    kk.exports = function(kk) {
      return this.__data__.has(kk)
    }
  },
  9441: (kk, ek, Ck) => {
    var Xk = Ck(9174),
      Sk = Ck(9217),
      Tk = Ck(9083);
    kk.exports = function(kk, ek) {
      var Ck = this.__data__;
      if (Ck instanceof Xk) {
        var wk = Ck.__data__;
        if (!Sk || wk.length < 199) return wk.push([kk, ek]), this.size = ++Ck.size, this;
        Ck = this.__data__ = new Tk(wk)
      }
      return Ck.set(kk, ek), this.size = Ck.size, this
    }
  },
  9846: kk => {
    kk.exports = function(kk, ek, Ck) {
      for (var Xk = Ck - 1, Sk = kk.length; ++Xk < Sk;)
        if (kk[Xk] === ek) return Xk;
      return -1
    }
  },
  9908: (kk, ek, Ck) => {
    var Xk = Ck(9917),
      Sk = Ck(9904),
      Tk = Ck(9926);
    kk.exports = function(kk) {
      return Sk(kk) ? Tk(kk) : Xk(kk)
    }
  },
  9074: (kk, ek, Ck) => {
    var Xk = Ck(9078),
      Sk = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Tk = /\\(\\)?/g,
      wk = Xk((function(kk) {
        var ek = [];
        return 46 === kk.charCodeAt(0) && ek.push(""), kk.replace(Sk, (function(kk, Ck, Xk, Sk) {
          ek.push(Xk ? Sk.replace(Tk, "$1") : Ck || kk)
        })), ek
      }));
    kk.exports = wk
  },
  9265: (kk, ek, Ck) => {
    var Xk = Ck(8986);
    kk.exports = function(kk) {
      if ("string" == typeof kk || Xk(kk)) return kk;
      var ek = kk + "";
      return "0" == ek && 1 / kk == -1 / 0 ? "-0" : ek
    }
  },
  9134: kk => {
    var ek = Function.prototype.toString;
    kk.exports = function(kk) {
      if (null != kk) {
        try {
          return ek.call(kk)
        } catch (Ck) {}
        try {
          return kk + ""
        } catch (Ck) {}
      }
      return ""
    }
  },
  8977: kk => {
    var ek = /\s/;
    kk.exports = function(kk) {
      for (var Ck = kk.length; Ck-- && ek.test(kk.charAt(Ck)););
      return Ck
    }
  },
  9926: kk => {
    var ek = "\\ud800-\\udfff",
      Ck = "[" + ek + "]",
      Xk = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      Sk = "\\ud83c[\\udffb-\\udfff]",
      Tk = "[^" + ek + "]",
      wk = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      ik = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Gk = "(?:" + Xk + "|" + Sk + ")" + "?",
      Vk = "[\\ufe0e\\ufe0f]?",
      Yk = Vk + Gk + ("(?:\\u200d(?:" + [Tk, wk, ik].join("|") + ")" + Vk + Gk + ")*"),
      dk = "(?:" + [Tk + Xk + "?", Xk, wk, ik, Ck].join("|") + ")",
      uk = RegExp(Sk + "(?=" + Sk + ")|" + dk + Yk, "g");
    kk.exports = function(kk) {
      return kk.match(uk) || []
    }
  },
  9763: kk => {
    kk.exports = function(kk) {
      return function() {
        return kk
      }
    }
  },
  8927: (kk, ek, Ck) => {
    var Xk = Ck(8936),
      Sk = Ck(8943),
      Tk = Ck(8967),
      wk = Math.max,
      ik = Math.min;
    kk.exports = function(kk, ek, Ck) {
      var Gk, Vk, Yk, dk, uk, Kk, Qk = 0,
        Jk = !1,
        Pk = !1,
        xk = !0;
      if ("function" != typeof kk) throw new TypeError("Expected a function");

      function ck(ek) {
        var Ck = Gk,
          Xk = Vk;
        return Gk = Vk = void 0, Qk = ek, dk = kk.apply(Xk, Ck)
      }

      function Ak(kk) {
        var Ck = kk - Kk;
        return void 0 === Kk || Ck >= ek || Ck < 0 || Pk && kk - Qk >= Yk
      }

      function yk() {
        var kk = Sk();
        if (Ak(kk)) return Uk(kk);
        uk = setTimeout(yk, function(kk) {
          var Ck = ek - (kk - Kk);
          return Pk ? ik(Ck, Yk - (kk - Qk)) : Ck
        }(kk))
      }

      function Uk(kk) {
        return uk = void 0, xk && Gk ? ck(kk) : (Gk = Vk = void 0, dk)
      }

      function Rk() {
        var kk = Sk(),
          Ck = Ak(kk);
        if (Gk = arguments, Vk = this, Kk = kk, Ck) {
          if (void 0 === uk) return function(kk) {
            return Qk = kk, uk = setTimeout(yk, ek), Jk ? ck(kk) : dk
          }(Kk);
          if (Pk) return clearTimeout(uk), uk = setTimeout(yk, ek), ck(Kk)
        }
        return void 0 === uk && (uk = setTimeout(yk, ek)), dk
      }
      return ek = Tk(ek) || 0, Xk(Ck) && (Jk = !!Ck.leading, Yk = (Pk = "maxWait" in Ck) ? wk(Tk(Ck.maxWait) || 0, ek) : Yk, xk = "trailing" in Ck ? !!Ck.trailing : xk), Rk.cancel = function() {
        void 0 !== uk && clearTimeout(uk), Qk = 0, Gk = Kk = Vk = uk = void 0
      }, Rk.flush = function() {
        return void 0 === uk ? dk : Uk(Sk())
      }, Rk
    }
  },
  9194: kk => {
    kk.exports = function(kk, ek) {
      return kk === ek || kk !== kk && ek !== ek
    }
  },
  10097: (kk, ek, Ck) => {
    var Xk = Ck(10099),
      Sk = Ck(10106),
      Tk = Ck(9395),
      wk = Ck(9034),
      ik = Ck(9333);
    kk.exports = function(kk, ek, Ck) {
      var Gk = wk(kk) ? Xk : Sk;
      return Ck && ik(kk, ek, Ck) && (ek = void 0), Gk(kk, Tk(ek, 3))
    }
  },
  10186: (kk, ek, Ck) => {
    var Xk = Ck(10192)(Ck(10196));
    kk.exports = Xk
  },
  10196: (kk, ek, Ck) => {
    var Xk = Ck(9839),
      Sk = Ck(9395),
      Tk = Ck(10202),
      wk = Math.max;
    kk.exports = function(kk, ek, Ck) {
      var ik = null == kk ? 0 : kk.length;
      if (!ik) return -1;
      var Gk = null == Ck ? 0 : Tk(Ck);
      return Gk < 0 && (Gk = wk(ik + Gk, 0)), Xk(kk, Sk(ek, 3), Gk)
    }
  },
  10020: (kk, ek, Ck) => {
    var Xk = Ck(9365),
      Sk = Ck(10024);
    kk.exports = function(kk, ek) {
      return Xk(Sk(kk, ek), 1)
    }
  },
  9055: (kk, ek, Ck) => {
    var Xk = Ck(9057);
    kk.exports = function(kk, ek, Ck) {
      var Sk = null == kk ? void 0 : Xk(kk, ek);
      return void 0 === Sk ? Ck : Sk
    }
  },
  9651: (kk, ek, Ck) => {
    var Xk = Ck(9653),
      Sk = Ck(9656);
    kk.exports = function(kk, ek) {
      return null != kk && Sk(kk, ek, Xk)
    }
  },
  9661: kk => {
    kk.exports = function(kk) {
      return kk
    }
  },
  9376: (kk, ek, Ck) => {
    var Xk = Ck(9383),
      Sk = Ck(9015),
      Tk = Object.prototype,
      wk = Tk.hasOwnProperty,
      ik = Tk.propertyIsEnumerable,
      Gk = Xk(function() {
        return arguments
      }()) ? Xk : function(kk) {
        return Sk(kk) && wk.call(kk, "callee") && !ik.call(kk, "callee")
      };
    kk.exports = Gk
  },
  9034: kk => {
    var ek = Array.isArray;
    kk.exports = ek
  },
  9341: (kk, ek, Ck) => {
    var Xk = Ck(9117),
      Sk = Ck(9347);
    kk.exports = function(kk) {
      return null != kk && Sk(kk.length) && !Xk(kk)
    }
  },
  10152: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9015);
    kk.exports = function(kk) {
      return !0 === kk || !1 === kk || Sk(kk) && "[object Boolean]" == Xk(kk)
    }
  },
  9560: (kk, ek, Ck) => {
    kk = Ck.nmd(kk);
    var Xk = Ck(8952),
      Sk = Ck(9568),
      Tk = ek && !ek.nodeType && ek,
      wk = Tk && kk && !kk.nodeType && kk,
      ik = wk && wk.exports === Tk ? Xk.Sd : void 0,
      Gk = (ik ? ik.isBuffer : void 0) || Sk;
    kk.exports = Gk
  },
  10028: (kk, ek, Ck) => {
    var Xk = Ck(9447);
    kk.exports = function(kk, ek) {
      return Xk(kk, ek)
    }
  },
  9117: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(8936);
    kk.exports = function(kk) {
      if (!Sk(kk)) return !1;
      var ek = Xk(kk);
      return "[object Function]" == ek || "[object GeneratorFunction]" == ek || "[object AsyncFunction]" == ek || "[object Proxy]" == ek
    }
  },
  9347: kk => {
    kk.exports = function(kk) {
      return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= 9007199254740991
    }
  },
  9042: (kk, ek, Ck) => {
    var Xk = Ck(9048);
    kk.exports = function(kk) {
      return Xk(kk) && kk != +kk
    }
  },
  9269: kk => {
    kk.exports = function(kk) {
      return null == kk
    }
  },
  9048: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9015);
    kk.exports = function(kk) {
      return "number" == typeof kk || Sk(kk) && "[object Number]" == Xk(kk)
    }
  },
  8936: kk => {
    kk.exports = function(kk) {
      var ek = typeof kk;
      return null != kk && ("object" == ek || "function" == ek)
    }
  },
  9015: kk => {
    kk.exports = function(kk) {
      return null != kk && "object" == typeof kk
    }
  },
  10136: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(10145),
      Tk = Ck(9015),
      wk = Function.prototype,
      ik = Object.prototype,
      Gk = wk.toString,
      Vk = ik.hasOwnProperty,
      Yk = Gk.call(Object);
    kk.exports = function(kk) {
      if (!Tk(kk) || "[object Object]" != Xk(kk)) return !1;
      var ek = Sk(kk);
      if (null === ek) return !0;
      var Ck = Vk.call(ek, "constructor") && ek.constructor;
      return "function" == typeof Ck && Ck instanceof Ck && Gk.call(Ck) == Yk
    }
  },
  9028: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9034),
      Tk = Ck(9015);
    kk.exports = function(kk) {
      return "string" == typeof kk || !Sk(kk) && Tk(kk) && "[object String]" == Xk(kk)
    }
  },
  8986: (kk, ek, Ck) => {
    var Xk = Ck(8993),
      Sk = Ck(9015);
    kk.exports = function(kk) {
      return "symbol" == typeof kk || Sk(kk) && "[object Symbol]" == Xk(kk)
    }
  },
  9577: (kk, ek, Ck) => {
    var Xk = Ck(9579),
      Sk = Ck(9581),
      Tk = Ck(9583),
      wk = Tk && Tk.isTypedArray,
      ik = wk ? Sk(wk) : Xk;
    kk.exports = ik
  },
  9537: (kk, ek, Ck) => {
    var Xk = Ck(9544),
      Sk = Ck(9586),
      Tk = Ck(9341);
    kk.exports = function(kk) {
      return Tk(kk) ? Xk(kk) : Sk(kk)
    }
  },
  10132: kk => {
    kk.exports = function(kk) {
      var ek = null == kk ? 0 : kk.length;
      return ek ? kk[ek - 1] : void 0
    }
  },
  10024: (kk, ek, Ck) => {
    var Xk = Ck(9262),
      Sk = Ck(9395),
      Tk = Ck(9690),
      wk = Ck(9034);
    kk.exports = function(kk, ek) {
      return (wk(kk) ? Xk : Tk)(kk, Sk(ek, 3))
    }
  },
  10083: (kk, ek, Ck) => {
    var Xk = Ck(10092),
      Sk = Ck(9696),
      Tk = Ck(9395);
    kk.exports = function(kk, ek) {
      var Ck = {};
      return ek = Tk(ek, 3), Sk(kk, (function(kk, Sk, Tk) {
        Xk(Ck, Sk, ek(kk, Sk, Tk))
      })), Ck
    }
  },
  9999: (kk, ek, Ck) => {
    var Xk = Ck(10005),
      Sk = Ck(10013),
      Tk = Ck(9661);
    kk.exports = function(kk) {
      return kk && kk.length ? Xk(kk, Tk, Sk) : void 0
    }
  },
  9080: (kk, ek, Ck) => {
    var Xk = Ck(9083);

    function Sk(kk, ek) {
      if ("function" != typeof kk || null != ek && "function" != typeof ek) throw new TypeError("Expected a function");
      var Ck = function() {
        var Xk = arguments,
          Sk = ek ? ek.apply(this, Xk) : Xk[0],
          Tk = Ck.cache;
        if (Tk.has(Sk)) return Tk.get(Sk);
        var wk = kk.apply(this, Xk);
        return Ck.cache = Tk.set(Sk, wk) || Tk, wk
      };
      return Ck.cache = new(Sk.Cache || Xk), Ck
    }
    Sk.Cache = Xk, kk.exports = Sk
  },
  10016: (kk, ek, Ck) => {
    var Xk = Ck(10005),
      Sk = Ck(10018),
      Tk = Ck(9661);
    kk.exports = function(kk) {
      return kk && kk.length ? Xk(kk, Tk, Sk) : void 0
    }
  },
  9863: kk => {
    kk.exports = function() {}
  },
  8943: (kk, ek, Ck) => {
    var Xk = Ck(8952);
    kk.exports = function() {
      return Xk.Date.now()
    }
  },
  9668: (kk, ek, Ck) => {
    var Xk = Ck(9675),
      Sk = Ck(9681),
      Tk = Ck(9068),
      wk = Ck(9265);
    kk.exports = function(kk) {
      return Tk(kk) ? Xk(wk(kk)) : Sk(kk)
    }
  },
  9314: (kk, ek, Ck) => {
    var Xk = Ck(9322)();
    kk.exports = Xk
  },
  10167: (kk, ek, Ck) => {
    var Xk = Ck(9484),
      Sk = Ck(9395),
      Tk = Ck(10171),
      wk = Ck(9034),
      ik = Ck(9333);
    kk.exports = function(kk, ek, Ck) {
      var Gk = wk(kk) ? Xk : Tk;
      return Ck && ik(kk, ek, Ck) && (ek = void 0), Gk(kk, Sk(ek, 3))
    }
  },
  9359: (kk, ek, Ck) => {
    var Xk = Ck(9365),
      Sk = Ck(9390),
      Tk = Ck(9741),
      wk = Ck(9333),
      ik = Tk((function(kk, ek) {
        if (null == kk) return [];
        var Ck = ek.length;
        return Ck > 1 && wk(kk, ek[0], ek[1]) ? ek = [] : Ck > 2 && wk(ek[0], ek[1], ek[2]) && (ek = [ek[0]]), Sk(kk, Xk(ek, 1), [])
      }));
    kk.exports = ik
  },
  9530: kk => {
    kk.exports = function() {
      return []
    }
  },
  9568: kk => {
    kk.exports = function() {
      return !1
    }
  },
  8922: (kk, ek, Ck) => {
    var Xk = Ck(8927),
      Sk = Ck(8936);
    kk.exports = function(kk, ek, Ck) {
      var Tk = !0,
        wk = !0;
      if ("function" != typeof kk) throw new TypeError("Expected a function");
      return Sk(Ck) && (Tk = "leading" in Ck ? !!Ck.leading : Tk, wk = "trailing" in Ck ? !!Ck.trailing : wk), Xk(kk, ek, {
        leading: Tk,
        maxWait: ek,
        trailing: wk
      })
    }
  },
  9356: (kk, ek, Ck) => {
    var Xk = Ck(8967),
      Sk = 1 / 0;
    kk.exports = function(kk) {
      return kk ? (kk = Xk(kk)) === Sk || kk === -1 / 0 ? 17976931348623157e292 * (kk < 0 ? -1 : 1) : kk === kk ? kk : 0 : 0 === kk ? kk : 0
    }
  },
  10202: (kk, ek, Ck) => {
    var Xk = Ck(9356);
    kk.exports = function(kk) {
      var ek = Xk(kk),
        Ck = ek % 1;
      return ek === ek ? Ck ? ek - Ck : ek : 0
    }
  },
  8967: (kk, ek, Ck) => {
    var Xk = Ck(8975),
      Sk = Ck(8936),
      Tk = Ck(8986),
      wk = /^[-+]0x[0-9a-f]+$/i,
      ik = /^0b[01]+$/i,
      Gk = /^0o[0-7]+$/i,
      Vk = parseInt;
    kk.exports = function(kk) {
      if ("number" == typeof kk) return kk;
      if (Tk(kk)) return NaN;
      if (Sk(kk)) {
        var ek = "function" == typeof kk.valueOf ? kk.valueOf() : kk;
        kk = Sk(ek) ? ek + "" : ek
      }
      if ("string" != typeof kk) return 0 === kk ? kk : +kk;
      kk = Xk(kk);
      var Ck = ik.test(kk);
      return Ck || Gk.test(kk) ? Vk(kk.slice(2), Ck ? 2 : 8) : wk.test(kk) ? NaN : +kk
    }
  },
  9252: (kk, ek, Ck) => {
    var Xk = Ck(9257);
    kk.exports = function(kk) {
      return null == kk ? "" : Xk(kk)
    }
  },
  9816: (kk, ek, Ck) => {
    var Xk = Ck(9395),
      Sk = Ck(9820);
    kk.exports = function(kk, ek) {
      return kk && kk.length ? Sk(kk, Xk(ek, 2)) : []
    }
  },
  9880: (kk, ek, Ck) => {
    var Xk = Ck(9888)("toUpperCase");
    kk.exports = Xk
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9956: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ze
    });
    var Xk = Ck(62),
      Sk = Ck(8807),
      Tk = Ck.n(Sk);
    const {
      getOwnPropertyNames: wk,
      getOwnPropertySymbols: ik
    } = Object, {
      hasOwnProperty: Gk
    } = Object.prototype;

    function Vk(kk, ek) {
      return function(Ck, Xk, Sk) {
        return kk(Ck, Xk, Sk) && ek(Ck, Xk, Sk)
      }
    }

    function Yk(kk) {
      return function(ek, Ck, Xk) {
        if (!ek || !Ck || "object" !== typeof ek || "object" !== typeof Ck) return kk(ek, Ck, Xk);
        const {
          cache: Sk
        } = Xk, Tk = Sk.get(ek), wk = Sk.get(Ck);
        if (Tk && wk) return Tk === Ck && wk === ek;
        Sk.set(ek, Ck), Sk.set(Ck, ek);
        const ik = kk(ek, Ck, Xk);
        return Sk.delete(ek), Sk.delete(Ck), ik
      }
    }

    function dk(kk) {
      return wk(kk).concat(ik(kk))
    }
    const uk = Object.hasOwn || ((kk, ek) => Gk.call(kk, ek));

    function Kk(kk, ek) {
      return kk === ek || !kk && !ek && kk !== kk && ek !== ek
    }
    const {
      getOwnPropertyDescriptor: Qk,
      keys: Jk
    } = Object;

    function Pk(kk, ek) {
      return kk.byteLength === ek.byteLength && qk(new Uint8Array(kk), new Uint8Array(ek))
    }

    function xk(kk, ek, Ck) {
      let Xk = kk.length;
      if (ek.length !== Xk) return !1;
      for (; Xk-- > 0;)
        if (!Ck.equals(kk[Xk], ek[Xk], Xk, Xk, kk, ek, Ck)) return !1;
      return !0
    }

    function ck(kk, ek) {
      return kk.byteLength === ek.byteLength && qk(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength), new Uint8Array(ek.buffer, ek.byteOffset, ek.byteLength))
    }

    function Ak(kk, ek) {
      return Kk(kk.getTime(), ek.getTime())
    }

    function yk(kk, ek) {
      return kk.name === ek.name && kk.message === ek.message && kk.cause === ek.cause && kk.stack === ek.stack
    }

    function Uk(kk, ek) {
      return kk === ek
    }

    function Rk(kk, ek, Ck) {
      const Xk = kk.size;
      if (Xk !== ek.size) return !1;
      if (!Xk) return !0;
      const Sk = new Array(Xk),
        Tk = kk.entries();
      let wk, ik, Gk = 0;
      for (;
        (wk = Tk.next()) && !wk.done;) {
        const Xk = ek.entries();
        let Tk = !1,
          Vk = 0;
        for (;
          (ik = Xk.next()) && !ik.done;) {
          if (Sk[Vk]) {
            Vk++;
            continue
          }
          const Xk = wk.value,
            Yk = ik.value;
          if (Ck.equals(Xk[0], Yk[0], Gk, Vk, kk, ek, Ck) && Ck.equals(Xk[1], Yk[1], Xk[0], Yk[0], kk, ek, Ck)) {
            Tk = Sk[Vk] = !0;
            break
          }
          Vk++
        }
        if (!Tk) return !1;
        Gk++
      }
      return !0
    }
    const lk = Kk;

    function pk(kk, ek, Ck) {
      const Xk = Jk(kk);
      let Sk = Xk.length;
      if (Jk(ek).length !== Sk) return !1;
      for (; Sk-- > 0;)
        if (!rk(kk, ek, Ck, Xk[Sk])) return !1;
      return !0
    }

    function nk(kk, ek, Ck) {
      const Xk = dk(kk);
      let Sk, Tk, wk, ik = Xk.length;
      if (dk(ek).length !== ik) return !1;
      for (; ik-- > 0;) {
        if (Sk = Xk[ik], !rk(kk, ek, Ck, Sk)) return !1;
        if (Tk = Qk(kk, Sk), wk = Qk(ek, Sk), (Tk || wk) && (!Tk || !wk || Tk.configurable !== wk.configurable || Tk.enumerable !== wk.enumerable || Tk.writable !== wk.writable)) return !1
      }
      return !0
    }

    function fk(kk, ek) {
      return Kk(kk.valueOf(), ek.valueOf())
    }

    function Zk(kk, ek) {
      return kk.source === ek.source && kk.flags === ek.flags
    }

    function ak(kk, ek, Ck) {
      const Xk = kk.size;
      if (Xk !== ek.size) return !1;
      if (!Xk) return !0;
      const Sk = new Array(Xk),
        Tk = kk.values();
      let wk, ik;
      for (;
        (wk = Tk.next()) && !wk.done;) {
        const Xk = ek.values();
        let Tk = !1,
          Gk = 0;
        for (;
          (ik = Xk.next()) && !ik.done;) {
          if (!Sk[Gk] && Ck.equals(wk.value, ik.value, wk.value, ik.value, kk, ek, Ck)) {
            Tk = Sk[Gk] = !0;
            break
          }
          Gk++
        }
        if (!Tk) return !1
      }
      return !0
    }

    function qk(kk, ek) {
      let Ck = kk.byteLength;
      if (ek.byteLength !== Ck || kk.byteOffset !== ek.byteOffset) return !1;
      for (; Ck-- > 0;)
        if (kk[Ck] !== ek[Ck]) return !1;
      return !0
    }

    function bk(kk, ek) {
      return kk.hostname === ek.hostname && kk.pathname === ek.pathname && kk.protocol === ek.protocol && kk.port === ek.port && kk.hash === ek.hash && kk.username === ek.username && kk.password === ek.password
    }

    function rk(kk, ek, Ck, Xk) {
      return !("_owner" !== Xk && "__o" !== Xk && "__v" !== Xk || !kk.$$typeof && !ek.$$typeof) || uk(ek, Xk) && Ck.equals(kk[Xk], ek[Xk], Xk, Xk, kk, ek, Ck)
    }
    const Mk = {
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
      jk = Object.prototype.toString;

    function Lk(kk) {
      let {
        areArrayBuffersEqual: ek,
        areArraysEqual: Ck,
        areDataViewsEqual: Xk,
        areDatesEqual: Sk,
        areErrorsEqual: Tk,
        areFunctionsEqual: wk,
        areMapsEqual: ik,
        areNumbersEqual: Gk,
        areObjectsEqual: Vk,
        arePrimitiveWrappersEqual: Yk,
        areRegExpsEqual: dk,
        areSetsEqual: uk,
        areTypedArraysEqual: Kk,
        areUrlsEqual: Qk,
        unknownTagComparators: Jk
      } = kk;
      return function(kk, Pk, xk) {
        if (kk === Pk) return !0;
        if (null == kk || null == Pk) return !1;
        const ck = typeof kk;
        if (ck !== typeof Pk) return !1;
        if ("object" !== ck) return "number" === ck ? Gk(kk, Pk, xk) : "function" === ck && wk(kk, Pk, xk);
        const Ak = kk.constructor;
        if (Ak !== Pk.constructor) return !1;
        if (Ak === Object) return Vk(kk, Pk, xk);
        if (Array.isArray(kk)) return Ck(kk, Pk, xk);
        if (Ak === Date) return Sk(kk, Pk, xk);
        if (Ak === RegExp) return dk(kk, Pk, xk);
        if (Ak === Map) return ik(kk, Pk, xk);
        if (Ak === Set) return uk(kk, Pk, xk);
        const yk = jk.call(kk);
        if ("[object Date]" === yk) return Sk(kk, Pk, xk);
        if ("[object RegExp]" === yk) return dk(kk, Pk, xk);
        if ("[object Map]" === yk) return ik(kk, Pk, xk);
        if ("[object Set]" === yk) return uk(kk, Pk, xk);
        if ("[object Object]" === yk) return "function" !== typeof kk.then && "function" !== typeof Pk.then && Vk(kk, Pk, xk);
        if ("[object URL]" === yk) return Qk(kk, Pk, xk);
        if ("[object Error]" === yk) return Tk(kk, Pk, xk);
        if ("[object Arguments]" === yk) return Vk(kk, Pk, xk);
        if (Mk[yk]) return Kk(kk, Pk, xk);
        if ("[object ArrayBuffer]" === yk) return ek(kk, Pk, xk);
        if ("[object DataView]" === yk) return Xk(kk, Pk, xk);
        if ("[object Boolean]" === yk || "[object Number]" === yk || "[object String]" === yk) return Yk(kk, Pk, xk);
        if (Jk) {
          let ek = Jk[yk];
          if (!ek) {
            const Ck = null != (Uk = kk) ? Uk[Symbol.toStringTag] : void 0;
            Ck && (ek = Jk[Ck])
          }
          if (ek) return ek(kk, Pk, xk)
        }
        var Uk;
        return !1
      }
    }
    const zk = hk();
    hk({
      strict: !0
    }), hk({
      circular: !0
    }), hk({
      circular: !0,
      strict: !0
    }), hk({
      createInternalComparator: () => Kk
    }), hk({
      strict: !0,
      createInternalComparator: () => Kk
    }), hk({
      circular: !0,
      createInternalComparator: () => Kk
    }), hk({
      circular: !0,
      createInternalComparator: () => Kk,
      strict: !0
    });

    function hk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: ek = !1,
        createInternalComparator: Ck,
        createState: Xk,
        strict: Sk = !1
      } = kk, Tk = function(kk) {
        let {
          circular: ek,
          createCustomConfig: Ck,
          strict: Xk
        } = kk, Sk = {
          areArrayBuffersEqual: Pk,
          areArraysEqual: Xk ? nk : xk,
          areDataViewsEqual: ck,
          areDatesEqual: Ak,
          areErrorsEqual: yk,
          areFunctionsEqual: Uk,
          areMapsEqual: Xk ? Vk(Rk, nk) : Rk,
          areNumbersEqual: lk,
          areObjectsEqual: Xk ? nk : pk,
          arePrimitiveWrappersEqual: fk,
          areRegExpsEqual: Zk,
          areSetsEqual: Xk ? Vk(ak, nk) : ak,
          areTypedArraysEqual: Xk ? Vk(qk, nk) : qk,
          areUrlsEqual: bk,
          unknownTagComparators: void 0
        };
        if (Ck && (Sk = Object.assign({}, Sk, Ck(Sk))), ek) {
          const kk = Yk(Sk.areArraysEqual),
            ek = Yk(Sk.areMapsEqual),
            Ck = Yk(Sk.areObjectsEqual),
            Xk = Yk(Sk.areSetsEqual);
          Sk = Object.assign({}, Sk, {
            areArraysEqual: kk,
            areMapsEqual: ek,
            areObjectsEqual: Ck,
            areSetsEqual: Xk
          })
        }
        return Sk
      }(kk), wk = Lk(Tk);
      var ik;
      return function(kk) {
        let {
          circular: ek,
          comparator: Ck,
          createState: Xk,
          equals: Sk,
          strict: Tk
        } = kk;
        if (Xk) return function(kk, wk) {
          const {
            cache: ik = (ek ? new WeakMap : void 0),
            meta: Gk
          } = Xk();
          return Ck(kk, wk, {
            cache: ik,
            equals: Sk,
            meta: Gk,
            strict: Tk
          })
        };
        if (ek) return function(kk, ek) {
          return Ck(kk, ek, {
            cache: new WeakMap,
            equals: Sk,
            meta: void 0,
            strict: Tk
          })
        };
        const wk = {
          cache: void 0,
          equals: Sk,
          meta: void 0,
          strict: Tk
        };
        return function(kk, ek) {
          return Ck(kk, ek, wk)
        }
      }({
        circular: ek,
        comparator: wk,
        createState: Xk,
        equals: Ck ? Ck(wk) : (ik = wk, function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          return ik(kk, ek, wk)
        }),
        strict: Sk
      })
    }

    function Dk(kk) {
      var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ck = -1;
      requestAnimationFrame((function Xk(Sk) {
        Ck < 0 && (Ck = Sk), Sk - Ck > ek ? (kk(Sk), Ck = -1) : function(kk) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(kk)
        }(Xk)
      }))
    }

    function Ek(kk) {
      return Ek = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ek(kk)
    }

    function sk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Ik(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Ik(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ik(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function tk() {
      var kk = function() {
          return null
        },
        ek = !1,
        Ck = function Ck(Xk) {
          if (!ek) {
            if (Array.isArray(Xk)) {
              if (!Xk.length) return;
              var Sk = sk(Xk),
                Tk = Sk[0],
                wk = Sk.slice(1);
              return "number" === typeof Tk ? void Dk(Ck.bind(null, wk), Tk) : (Ck(Tk), void Dk(Ck.bind(null, wk)))
            }
            "object" === Ek(Xk) && kk(Xk), "function" === typeof Xk && Xk()
          }
        };
      return {
        stop: function() {
          ek = !0
        },
        start: function(kk) {
          ek = !1, Ck(kk)
        },
        subscribe: function(ek) {
          return kk = ek,
            function() {
              kk = function() {
                return null
              }
            }
        }
      }
    }

    function Wk(kk) {
      return Wk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Wk(kk)
    }

    function Hk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function vk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Hk(Object(Ck), !0).forEach((function(ek) {
          mk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Hk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function mk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" !== Wk(kk) || null === kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" !== Wk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" === Wk(ek) ? ek : String(ek)
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Ok = function(kk) {
        return kk
      },
      gk = function(kk, ek) {
        return Object.keys(ek).reduce((function(Ck, Xk) {
          return vk(vk({}, Ck), {}, mk({}, Xk, kk(Xk, ek[Xk])))
        }), {})
      },
      Nk = function(kk, ek, Ck) {
        return kk.map((function(kk) {
          return "".concat((Xk = kk, Xk.replace(/([A-Z])/g, (function(kk) {
            return "-".concat(kk.toLowerCase())
          }))), " ").concat(ek, "ms ").concat(Ck);
          var Xk
        })).join(",")
      };

    function Bk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || ke(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return ee(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || ke(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ke(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return ee(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? ee(kk, ek) : void 0
      }
    }

    function ee(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var Ce = 1e-4,
      Xe = function(kk, ek) {
        return [0, 3 * kk, 3 * ek - 6 * kk, 3 * kk - 3 * ek + 1]
      },
      Se = function(kk, ek) {
        return kk.map((function(kk, Ck) {
          return kk * Math.pow(ek, Ck)
        })).reduce((function(kk, ek) {
          return kk + ek
        }))
      },
      oe = function(kk, ek) {
        return function(Ck) {
          var Xk = Xe(kk, ek);
          return Se(Xk, Ck)
        }
      },
      Te = function() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        var Xk = ek[0],
          Sk = ek[1],
          Tk = ek[2],
          wk = ek[3];
        if (1 === ek.length) switch (ek[0]) {
          case "linear":
            Xk = 0, Sk = 0, Tk = 1, wk = 1;
            break;
          case "ease":
            Xk = .25, Sk = .1, Tk = .25, wk = 1;
            break;
          case "ease-in":
            Xk = .42, Sk = 0, Tk = 1, wk = 1;
            break;
          case "ease-out":
            Xk = .42, Sk = 0, Tk = .58, wk = 1;
            break;
          case "ease-in-out":
            Xk = 0, Sk = 0, Tk = .58, wk = 1;
            break;
          default:
            var ik = ek[0].split("(");
            if ("cubic-bezier" === ik[0] && 4 === ik[1].split(")")[0].split(",").length) {
              var Gk = Bk(ik[1].split(")")[0].split(",").map((function(kk) {
                return parseFloat(kk)
              })), 4);
              Xk = Gk[0], Sk = Gk[1], Tk = Gk[2], wk = Gk[3]
            }
        } [Xk, Tk, Sk, wk].every((function(kk) {
          return "number" === typeof kk && kk >= 0 && kk <= 1
        }));
        var Vk, Yk, dk = oe(Xk, Tk),
          uk = oe(Sk, wk),
          Kk = (Vk = Xk, Yk = Tk, function(kk) {
            var ek = Xe(Vk, Yk),
              Ck = [].concat(Fk(ek.map((function(kk, ek) {
                return kk * ek
              })).slice(1)), [0]);
            return Se(Ck, kk)
          }),
          Qk = function(kk) {
            for (var ek, Ck = kk > 1 ? 1 : kk, Xk = Ck, Sk = 0; Sk < 8; ++Sk) {
              var Tk = dk(Xk) - Ck,
                wk = Kk(Xk);
              if (Math.abs(Tk - Ck) < Ce || wk < Ce) return uk(Xk);
              Xk = (ek = Xk - Tk / wk) > 1 ? 1 : ek < 0 ? 0 : ek
            }
            return uk(Xk)
          };
        return Qk.isStepper = !1, Qk
      },
      we = function() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        var Xk = ek[0];
        if ("string" === typeof Xk) switch (Xk) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Te(Xk);
          case "spring":
            return function() {
              var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                ek = kk.stiff,
                Ck = void 0 === ek ? 100 : ek,
                Xk = kk.damping,
                Sk = void 0 === Xk ? 8 : Xk,
                Tk = kk.dt,
                wk = void 0 === Tk ? 17 : Tk,
                ik = function(kk, ek, Xk) {
                  var Tk = Xk + (-(kk - ek) * Ck - Xk * Sk) * wk / 1e3,
                    ik = Xk * wk / 1e3 + kk;
                  return Math.abs(ik - ek) < Ce && Math.abs(Tk) < Ce ? [ek, 0] : [ik, Tk]
                };
              return ik.isStepper = !0, ik.dt = wk, ik
            }();
          default:
            if ("cubic-bezier" === Xk.split("(")[0]) return Te(Xk)
        }
        return "function" === typeof Xk ? Xk : null
      };

    function ie(kk) {
      return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, ie(kk)
    }

    function Ge(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Qe(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Ke(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ve(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Ye(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Ve(Object(Ck), !0).forEach((function(ek) {
          de(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Ve(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function de(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" !== ie(kk) || null === kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" !== ie(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" === ie(ek) ? ek : String(ek)
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function ue(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || Ke(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ke(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return Qe(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Qe(kk, ek) : void 0
      }
    }

    function Qe(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var Je = function(kk, ek, Ck) {
        return kk + (ek - kk) * Ck
      },
      Pe = function(kk) {
        return kk.from !== kk.to
      },
      xe = function kk(ek, Ck, Xk) {
        var Sk = gk((function(kk, Ck) {
          if (Pe(Ck)) {
            var Xk = ue(ek(Ck.from, Ck.to, Ck.rM), 2),
              Sk = Xk[0],
              Tk = Xk[1];
            return Ye(Ye({}, Ck), {}, {
              from: Sk,
              rM: Tk
            })
          }
          return Ck
        }), Ck);
        return Xk < 1 ? gk((function(kk, ek) {
          return Pe(ek) ? Ye(Ye({}, ek), {}, {
            rM: Je(ek.rM, Sk[kk].rM, Xk),
            from: Je(ek.from, Sk[kk].from, Xk)
          }) : ek
        }), Ck) : kk(ek, Sk, Xk - 1)
      };
    const ce = function(kk, ek, Ck, Xk, Sk) {
      var Tk, wk, ik, Gk, Vk = (Tk = kk, wk = ek, [Object.keys(Tk), Object.keys(wk)].reduce((function(kk, ek) {
          return kk.filter((function(kk) {
            return ek.includes(kk)
          }))
        }))),
        Yk = Vk.reduce((function(Ck, Xk) {
          return Ye(Ye({}, Ck), {}, de({}, Xk, [kk[Xk], ek[Xk]]))
        }), {}),
        dk = Vk.reduce((function(Ck, Xk) {
          return Ye(Ye({}, Ck), {}, de({}, Xk, {
            from: kk[Xk],
            rM: 0,
            to: ek[Xk]
          }))
        }), {}),
        uk = -1,
        Kk = function() {
          return null
        };
      return Kk = Ck.isStepper ? function(Xk) {
          ik || (ik = Xk);
          var Tk = (Xk - ik) / Ck.dt;
          dk = xe(Ck, dk, Tk), Sk(Ye(Ye(Ye({}, kk), ek), gk((function(kk, ek) {
            return ek.from
          }), dk))), ik = Xk, Object.values(dk).filter(Pe).length && (uk = requestAnimationFrame(Kk))
        } : function(Tk) {
          Gk || (Gk = Tk);
          var wk = (Tk - Gk) / Xk,
            ik = gk((function(kk, ek) {
              return Je.apply(void 0, Ge(ek).concat([Ck(wk)]))
            }), Yk);
          if (Sk(Ye(Ye(Ye({}, kk), ek), ik)), wk < 1) uk = requestAnimationFrame(Kk);
          else {
            var Vk = gk((function(kk, ek) {
              return Je.apply(void 0, Ge(ek).concat([Ck(1)]))
            }), Yk);
            Sk(Ye(Ye(Ye({}, kk), ek), Vk))
          }
        },
        function() {
          return requestAnimationFrame(Kk),
            function() {
              cancelAnimationFrame(uk)
            }
        }
    };

    function Ae(kk) {
      return Ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ae(kk)
    }
    var ye = ["children", "xd", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Ue(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck, Xk, Sk = {},
          Tk = Object.keys(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || (Sk[Ck] = kk[Ck]);
        return Sk
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Re(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return le(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return le(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return le(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function le(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function pe(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function ne(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? pe(Object(Ck), !0).forEach((function(ek) {
          fe(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : pe(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function fe(kk, ek, Ck) {
      return (ek = ae(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ze(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, ae(Xk.key), Xk)
      }
    }

    function ae(kk) {
      var ek = function(kk, ek) {
        if ("object" !== Ae(kk) || null === kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" !== Ae(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" === Ae(ek) ? ek : String(ek)
    }

    function qe(kk, ek) {
      return qe = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, qe(kk, ek)
    }

    function be(kk) {
      var ek = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (kk) {
          return !1
        }
      }();
      return function() {
        var Ck, Xk = je(kk);
        if (ek) {
          var Sk = je(this).constructor;
          Ck = Reflect.construct(Xk, arguments, Sk)
        } else Ck = Xk.apply(this, arguments);
        return re(this, Ck)
      }
    }

    function re(kk, ek) {
      if (ek && ("object" === Ae(ek) || "function" === typeof ek)) return ek;
      if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
      return Me(kk)
    }

    function Me(kk) {
      if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return kk
    }

    function je(kk) {
      return je = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, je(kk)
    }
    var Le = function(kk) {
      ! function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && qe(kk, ek)
      }(wk, kk);
      var ek, Ck, Sk, Tk = be(wk);

      function wk(kk, ek) {
        var Ck;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, wk);
        var Xk = (Ck = Tk.call(this, kk, ek)).props,
          Sk = Xk.isActive,
          ik = Xk.attributeName,
          Gk = Xk.from,
          Vk = Xk.to,
          Yk = Xk.steps,
          dk = Xk.children,
          uk = Xk.duration;
        if (Ck.handleStyleChange = Ck.handleStyleChange.bind(Me(Ck)), Ck.changeStyle = Ck.changeStyle.bind(Me(Ck)), !Sk || uk <= 0) return Ck.state = {
          style: {}
        }, "function" === typeof dk && (Ck.state = {
          style: Vk
        }), re(Ck);
        if (Yk && Yk.length) Ck.state = {
          style: Yk[0].style
        };
        else if (Gk) {
          if ("function" === typeof dk) return Ck.state = {
            style: Gk
          }, re(Ck);
          Ck.state = {
            style: ik ? fe({}, ik, Gk) : Gk
          }
        } else Ck.state = {
          style: {}
        };
        return Ck
      }
      return ek = wk, (Ck = [{
        key: "componentDidMount",
        value: function() {
          var kk = this.props,
            ek = kk.isActive,
            Ck = kk.canBegin;
          this.mounted = !0, ek && Ck && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(kk) {
          var ek = this.props,
            Ck = ek.isActive,
            Xk = ek.canBegin,
            Sk = ek.attributeName,
            Tk = ek.shouldReAnimate,
            wk = ek.to,
            ik = ek.from,
            Gk = this.state.style;
          if (Xk)
            if (Ck) {
              if (!(zk(kk.to, wk) && kk.canBegin && kk.isActive)) {
                var Vk = !kk.canBegin || !kk.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Yk = Vk || Tk ? ik : kk.to;
                if (this.state && Gk) {
                  var dk = {
                    style: Sk ? fe({}, Sk, Yk) : Yk
                  };
                  (Sk && Gk[Sk] !== Yk || !Sk && Gk !== Yk) && this.setState(dk)
                }
                this.runAnimation(ne(ne({}, this.props), {}, {
                  from: Yk,
                  xd: 0
                }))
              }
            } else {
              var uk = {
                style: Sk ? fe({}, Sk, wk) : wk
              };
              this.state && Gk && (Sk && Gk[Sk] !== wk || !Sk && Gk !== wk) && this.setState(uk)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var kk = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), kk && kk()
        }
      }, {
        key: "handleStyleChange",
        value: function(kk) {
          this.changeStyle(kk)
        }
      }, {
        key: "changeStyle",
        value: function(kk) {
          this.mounted && this.setState({
            style: kk
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(kk) {
          var ek = this,
            Ck = kk.from,
            Xk = kk.to,
            Sk = kk.duration,
            Tk = kk.easing,
            wk = kk.xd,
            ik = kk.onAnimationEnd,
            Gk = kk.onAnimationStart,
            Vk = ce(Ck, Xk, we(Tk), Sk, this.changeStyle);
          this.manager.start([Gk, wk, function() {
            ek.stopJSAnimation = Vk()
          }, Sk, ik])
        }
      }, {
        key: "runStepAnimation",
        value: function(kk) {
          var ek = this,
            Ck = kk.steps,
            Xk = kk.xd,
            Sk = kk.onAnimationStart,
            Tk = Ck[0],
            wk = Tk.style,
            ik = Tk.duration,
            Gk = void 0 === ik ? 0 : ik;
          return this.manager.start([Sk].concat(Re(Ck.reduce((function(kk, Xk, Sk) {
            if (0 === Sk) return kk;
            var Tk = Xk.duration,
              wk = Xk.easing,
              ik = void 0 === wk ? "ease" : wk,
              Gk = Xk.style,
              Vk = Xk.properties,
              Yk = Xk.onAnimationEnd,
              dk = Sk > 0 ? Ck[Sk - 1] : Xk,
              uk = Vk || Object.keys(Gk);
            if ("function" === typeof ik || "spring" === ik) return [].concat(Re(kk), [ek.runJSAnimation.bind(ek, {
              from: dk.style,
              to: Gk,
              duration: Tk,
              easing: ik
            }), Tk]);
            var Kk = Nk(uk, Tk, ik),
              Qk = ne(ne(ne({}, dk.style), Gk), {}, {
                transition: Kk
              });
            return [].concat(Re(kk), [Qk, Tk, Yk]).filter(Ok)
          }), [wk, Math.max(Gk, Xk)])), [kk.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(kk) {
          this.manager || (this.manager = tk());
          var ek = kk.xd,
            Ck = kk.duration,
            Xk = kk.attributeName,
            Sk = kk.to,
            Tk = kk.easing,
            wk = kk.onAnimationStart,
            ik = kk.onAnimationEnd,
            Gk = kk.steps,
            Vk = kk.children,
            Yk = this.manager;
          if (this.unSubscribe = Yk.subscribe(this.handleStyleChange), "function" !== typeof Tk && "function" !== typeof Vk && "spring" !== Tk)
            if (Gk.length > 1) this.runStepAnimation(kk);
            else {
              var dk = Xk ? fe({}, Xk, Sk) : Sk,
                uk = Nk(Object.keys(dk), Ck, Tk);
              Yk.start([wk, ek, ne(ne({}, dk), {}, {
                transition: uk
              }), Ck, ik])
            }
          else this.runJSAnimation(kk)
        }
      }, {
        key: "render",
        value: function() {
          var kk = this.props,
            ek = kk.children,
            Ck = (kk.xd, kk.duration),
            Sk = (kk.attributeName, kk.easing, kk.isActive),
            Tk = (kk.steps, kk.from, kk.to, kk.canBegin, kk.onAnimationEnd, kk.shouldReAnimate, kk.onAnimationReStart, Ue(kk, ye)),
            wk = Xk.Children.count(ek),
            ik = this.state.style;
          if ("function" === typeof ek) return ek(ik);
          if (!Sk || 0 === wk || Ck <= 0) return ek;
          var Gk = function(kk) {
            var ek = kk.props,
              Ck = ek.style,
              Sk = void 0 === Ck ? {} : Ck,
              wk = ek.className;
            return (0, Xk.cloneElement)(kk, ne(ne({}, Tk), {}, {
              style: ne(ne({}, Sk), ik),
              className: wk
            }))
          };
          return 1 === wk ? Gk(Xk.Children.only(ek)) : Xk.createElement("div", null, Xk.Children.map(ek, (function(kk) {
            return Gk(kk)
          })))
        }
      }]) && Ze(ek.prototype, Ck), Sk && Ze(ek, Sk), Object.defineProperty(ek, "prototype", {
        writable: !1
      }), wk
    }(Xk.PureComponent);
    Le.displayName = "Animate", Le.defaultProps = {
      xd: 0,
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
    }, Le.propTypes = {
      from: Tk().oneOfType([Tk().object, Tk().string]),
      to: Tk().oneOfType([Tk().object, Tk().string]),
      attributeName: Tk().string,
      duration: Tk().number,
      xd: Tk().number,
      easing: Tk().oneOfType([Tk().string, Tk().func]),
      steps: Tk().arrayOf(Tk().shape({
        duration: Tk().number.isRequired,
        style: Tk().object.isRequired,
        easing: Tk().oneOfType([Tk().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Tk().func]),
        properties: Tk().arrayOf("string"),
        onAnimationEnd: Tk().func
      })),
      children: Tk().oneOfType([Tk().node, Tk().func]),
      isActive: Tk().bool,
      canBegin: Tk().bool,
      onAnimationEnd: Tk().func,
      shouldReAnimate: Tk().bool,
      onAnimationStart: Tk().func,
      onAnimationReStart: Tk().func
    };
    const ze = Le
  },
  10213: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => sk
    });
    var Xk, Sk = Ck(62),
      Tk = Ck(8914),
      wk = Ck(9956),
      ik = Ck(9117),
      Gk = Ck.n(ik),
      Vk = Ck(9999),
      Yk = Ck.n(Vk),
      dk = Ck(9269),
      uk = Ck.n(dk),
      Kk = Ck(9042),
      Qk = Ck.n(Kk),
      Jk = Ck(10028),
      Pk = Ck.n(Jk),
      xk = Ck(10205),
      ck = Ck(9944),
      Ak = Ck(9786),
      yk = Ck(10123),
      Uk = Ck(9800),
      Rk = Ck(9019),
      lk = Ck(9977),
      pk = Ck(9273),
      nk = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      fk = ["key"];

    function Zk(kk) {
      return Zk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Zk(kk)
    }

    function ak(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function qk() {
      return qk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, qk.apply(this, arguments)
    }

    function bk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function rk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? bk(Object(Ck), !0).forEach((function(ek) {
          Dk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : bk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Mk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Ek(Xk.key), Xk)
      }
    }

    function jk(kk, ek, Ck) {
      return ek = zk(ek),
        function(kk, ek) {
          if (ek && ("object" === Zk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Lk() ? Reflect.construct(ek, Ck || [], zk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Lk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Lk = function() {
        return !!kk
      })()
    }

    function zk(kk) {
      return zk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, zk(kk)
    }

    function hk(kk, ek) {
      return hk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, hk(kk, ek)
    }

    function Dk(kk, ek, Ck) {
      return (ek = Ek(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ek(kk) {
      var ek = function(kk, ek) {
        if ("object" != Zk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Zk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Zk(ek) ? ek : ek + ""
    }
    var sk = function(kk) {
      function ek() {
        var kk;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek);
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        return Dk(kk = jk(this, ek, [].concat(Xk)), "state", {
          isAnimationFinished: !0
        }), Dk(kk, "id", (0, Rk.K)("recharts-area-")), Dk(kk, "handleAnimationEnd", (function() {
          var ek = kk.props.onAnimationEnd;
          kk.setState({
            isAnimationFinished: !0
          }), Gk()(ek) && ek()
        })), Dk(kk, "handleAnimationStart", (function() {
          var ek = kk.props.onAnimationStart;
          kk.setState({
            isAnimationFinished: !1
          }), Gk()(ek) && ek()
        })), kk
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && hk(kk, ek)
      }(ek, kk), Ck = ek, Xk = [{
        key: "renderDots",
        value: function(kk, Ck, Xk) {
          var Tk = this.props.isAnimationActive,
            wk = this.state.isAnimationFinished;
          if (Tk && !wk) return null;
          var ik = this.props,
            Gk = ik.dot,
            Vk = ik.points,
            Yk = ik.dataKey,
            dk = (0, pk.c)(this.props, !1),
            uk = (0, pk.c)(Gk, !0),
            Kk = Vk.map((function(kk, Ck) {
              var Xk = rk(rk(rk({
                key: "dot-".concat(Ck),
                r: 3
              }, dk), uk), {}, {
                index: Ck,
                cx: kk.x,
                cy: kk.y,
                dataKey: Yk,
                value: kk.value,
                payload: kk.payload,
                points: Vk
              });
              return ek.renderDotItem(Gk, Xk)
            })),
            Qk = {
              clipPath: kk ? "url(#clipPath-".concat(Ck ? "" : "dots-").concat(Xk, ")") : null
            };
          return Sk.createElement(Ak.d, qk({
            className: "recharts-area-dots"
          }, Qk), Kk)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(kk) {
          var ek = this.props,
            Ck = ek.baseLine,
            Xk = ek.points,
            Tk = ek.strokeWidth,
            wk = Xk[0].x,
            ik = Xk[Xk.length - 1].x,
            Gk = kk * Math.abs(wk - ik),
            Vk = Yk()(Xk.map((function(kk) {
              return kk.y || 0
            })));
          return (0, Rk.A)(Ck) && "number" === typeof Ck ? Vk = Math.max(Ck, Vk) : Ck && Array.isArray(Ck) && Ck.length && (Vk = Math.max(Yk()(Ck.map((function(kk) {
            return kk.y || 0
          }))), Vk)), (0, Rk.A)(Vk) ? Sk.createElement("rect", {
            x: wk < ik ? wk : wk - Gk,
            y: 0,
            width: Gk,
            height: Math.floor(Vk + (Tk ? parseInt("".concat(Tk), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(kk) {
          var ek = this.props,
            Ck = ek.baseLine,
            Xk = ek.points,
            Tk = ek.strokeWidth,
            wk = Xk[0].y,
            ik = Xk[Xk.length - 1].y,
            Gk = kk * Math.abs(wk - ik),
            Vk = Yk()(Xk.map((function(kk) {
              return kk.x || 0
            })));
          return (0, Rk.A)(Ck) && "number" === typeof Ck ? Vk = Math.max(Ck, Vk) : Ck && Array.isArray(Ck) && Ck.length && (Vk = Math.max(Yk()(Ck.map((function(kk) {
            return kk.x || 0
          }))), Vk)), (0, Rk.A)(Vk) ? Sk.createElement("rect", {
            x: 0,
            y: wk < ik ? wk : wk - Gk,
            width: Vk + (Tk ? parseInt("".concat(Tk), 10) : 1),
            height: Math.floor(Gk)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(kk) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(kk) : this.renderHorizontalRect(kk)
        }
      }, {
        key: "renderAreaStatically",
        value: function(kk, ek, Ck, Xk) {
          var Tk = this.props,
            wk = Tk.layout,
            ik = Tk.type,
            Gk = Tk.stroke,
            Vk = Tk.connectNulls,
            Yk = Tk.isRange,
            dk = (Tk.ref, ak(Tk, nk));
          return Sk.createElement(Ak.d, {
            clipPath: Ck ? "url(#clipPath-".concat(Xk, ")") : null
          }, Sk.createElement(xk.c, qk({}, (0, pk.c)(dk, !0), {
            points: kk,
            connectNulls: Vk,
            type: ik,
            baseLine: ek,
            layout: wk,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Gk && Sk.createElement(xk.c, qk({}, (0, pk.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: wk,
            type: ik,
            connectNulls: Vk,
            fill: "none",
            points: kk
          })), "none" !== Gk && Yk && Sk.createElement(xk.c, qk({}, (0, pk.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: wk,
            type: ik,
            connectNulls: Vk,
            fill: "none",
            points: ek
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(kk, ek) {
          var Ck = this,
            Xk = this.props,
            Tk = Xk.points,
            ik = Xk.baseLine,
            Gk = Xk.isAnimationActive,
            Vk = Xk.animationBegin,
            Yk = Xk.animationDuration,
            dk = Xk.animationEasing,
            Kk = Xk.animationId,
            Jk = this.state,
            Pk = Jk.prevPoints,
            xk = Jk.prevBaseLine;
          return Sk.createElement(wk.d, {
            xd: Vk,
            duration: Yk,
            isActive: Gk,
            easing: dk,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Kk),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Xk) {
            var wk = Xk.t;
            if (Pk) {
              var Gk, Vk = Pk.length / Tk.length,
                Yk = Tk.map((function(kk, ek) {
                  var Ck = Math.floor(ek * Vk);
                  if (Pk[Ck]) {
                    var Xk = Pk[Ck],
                      Sk = (0, Rk.v)(Xk.x, kk.x),
                      Tk = (0, Rk.v)(Xk.y, kk.y);
                    return rk(rk({}, kk), {}, {
                      x: Sk(wk),
                      y: Tk(wk)
                    })
                  }
                  return kk
                }));
              return Gk = (0, Rk.A)(ik) && "number" === typeof ik ? (0, Rk.v)(xk, ik)(wk) : uk()(ik) || Qk()(ik) ? (0, Rk.v)(xk, 0)(wk) : ik.map((function(kk, ek) {
                var Ck = Math.floor(ek * Vk);
                if (xk[Ck]) {
                  var Xk = xk[Ck],
                    Sk = (0, Rk.v)(Xk.x, kk.x),
                    Tk = (0, Rk.v)(Xk.y, kk.y);
                  return rk(rk({}, kk), {}, {
                    x: Sk(wk),
                    y: Tk(wk)
                  })
                }
                return kk
              })), Ck.renderAreaStatically(Yk, Gk, kk, ek)
            }
            return Sk.createElement(Ak.d, null, Sk.createElement("defs", null, Sk.createElement("clipPath", {
              id: "animationClipPath-".concat(ek)
            }, Ck.renderClipRect(wk))), Sk.createElement(Ak.d, {
              clipPath: "url(#animationClipPath-".concat(ek, ")")
            }, Ck.renderAreaStatically(Tk, ik, kk, ek)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(kk, ek) {
          var Ck = this.props,
            Xk = Ck.points,
            Sk = Ck.baseLine,
            Tk = Ck.isAnimationActive,
            wk = this.state,
            ik = wk.prevPoints,
            Gk = wk.prevBaseLine,
            Vk = wk.totalLength;
          return Tk && Xk && Xk.length && (!ik && Vk > 0 || !Pk()(ik, Xk) || !Pk()(Gk, Sk)) ? this.renderAreaWithAnimation(kk, ek) : this.renderAreaStatically(Xk, Sk, kk, ek)
        }
      }, {
        key: "render",
        value: function() {
          var kk, ek = this.props,
            Ck = ek.hide,
            Xk = ek.dot,
            wk = ek.points,
            ik = ek.className,
            Gk = ek.top,
            Vk = ek.left,
            Yk = ek.xAxis,
            dk = ek.yAxis,
            Kk = ek.width,
            Qk = ek.height,
            Jk = ek.isAnimationActive,
            Pk = ek.id;
          if (Ck || !wk || !wk.length) return null;
          var xk = this.state.isAnimationFinished,
            ck = 1 === wk.length,
            Uk = (0, Tk.d)("recharts-area", ik),
            Rk = Yk && Yk.allowDataOverflow,
            lk = dk && dk.allowDataOverflow,
            nk = Rk || lk,
            fk = uk()(Pk) ? this.id : Pk,
            Zk = null !== (kk = (0, pk.c)(Xk, !1)) && void 0 !== kk ? kk : {
              r: 3,
              strokeWidth: 2
            },
            ak = Zk.r,
            qk = void 0 === ak ? 3 : ak,
            bk = Zk.strokeWidth,
            rk = void 0 === bk ? 2 : bk,
            Mk = ((0, pk.q)(Xk) ? Xk : {}).clipDot,
            jk = void 0 === Mk || Mk,
            Lk = 2 * qk + rk;
          return Sk.createElement(Ak.d, {
            className: Uk
          }, Rk || lk ? Sk.createElement("defs", null, Sk.createElement("clipPath", {
            id: "clipPath-".concat(fk)
          }, Sk.createElement("rect", {
            x: Rk ? Vk : Vk - Kk / 2,
            y: lk ? Gk : Gk - Qk / 2,
            width: Rk ? Kk : 2 * Kk,
            height: lk ? Qk : 2 * Qk
          })), !jk && Sk.createElement("clipPath", {
            id: "clipPath-dots-".concat(fk)
          }, Sk.createElement("rect", {
            x: Vk - Lk / 2,
            y: Gk - Lk / 2,
            width: Kk + Lk,
            height: Qk + Lk
          }))) : null, ck ? null : this.renderArea(nk, fk), (Xk || ck) && this.renderDots(nk, jk, fk), (!Jk || xk) && yk.d.renderCallByParent(this.props, wk))
        }
      }], ik = [{
        key: "getDerivedStateFromProps",
        value: function(kk, ek) {
          return kk.animationId !== ek.prevAnimationId ? {
            prevAnimationId: kk.animationId,
            curPoints: kk.points,
            curBaseLine: kk.baseLine,
            prevPoints: ek.curPoints,
            prevBaseLine: ek.curBaseLine
          } : kk.points !== ek.curPoints || kk.baseLine !== ek.curBaseLine ? {
            curPoints: kk.points,
            curBaseLine: kk.baseLine
          } : null
        }
      }], Xk && Mk(Ck.prototype, Xk), ik && Mk(Ck, ik), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Xk, ik
    }(Sk.PureComponent);
    Xk = sk, Dk(sk, "displayName", "Area"), Dk(sk, "defaultProps", {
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
      isAnimationActive: !Uk.c.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), Dk(sk, "getBaseValue", (function(kk, ek, Ck, Xk) {
      var Sk = kk.layout,
        Tk = kk.baseValue,
        wk = ek.props.baseValue,
        ik = null !== wk && void 0 !== wk ? wk : Tk;
      if ((0, Rk.A)(ik) && "number" === typeof ik) return ik;
      var Gk = "horizontal" === Sk ? Xk : Ck,
        Vk = Gk.scale.domain();
      if ("number" === Gk.type) {
        var Yk = Math.max(Vk[0], Vk[1]),
          dk = Math.min(Vk[0], Vk[1]);
        return "dataMin" === ik ? dk : "dataMax" === ik || Yk < 0 ? Yk : Math.max(Math.min(Vk[0], Vk[1]), 0)
      }
      return "dataMin" === ik ? Vk[0] : "dataMax" === ik ? Vk[1] : Vk[0]
    })), Dk(sk, "getComposedData", (function(kk) {
      var ek, Ck = kk.props,
        Sk = kk.item,
        Tk = kk.xAxis,
        wk = kk.yAxis,
        ik = kk.xAxisTicks,
        Gk = kk.yAxisTicks,
        Vk = kk.bandSize,
        Yk = kk.dataKey,
        dk = kk.stackedData,
        uk = kk.dataStartIndex,
        Kk = kk.displayedData,
        Qk = kk.offset,
        Jk = Ck.layout,
        Pk = dk && dk.length,
        xk = Xk.getBaseValue(Ck, Sk, Tk, wk),
        ck = "horizontal" === Jk,
        Ak = !1,
        yk = Kk.map((function(kk, ek) {
          var Ck;
          Pk ? Ck = dk[uk + ek] : (Ck = (0, lk.cb)(kk, Yk), Array.isArray(Ck) ? Ak = !0 : Ck = [xk, Ck]);
          var Xk = null == Ck[1] || Pk && null == (0, lk.cb)(kk, Yk);
          return ck ? {
            x: (0, lk.C)({
              axis: Tk,
              ticks: ik,
              bandSize: Vk,
              entry: kk,
              index: ek
            }),
            y: Xk ? null : wk.scale(Ck[1]),
            value: Ck,
            payload: kk
          } : {
            x: Xk ? null : Tk.scale(Ck[1]),
            y: (0, lk.C)({
              axis: wk,
              ticks: Gk,
              bandSize: Vk,
              entry: kk,
              index: ek
            }),
            value: Ck,
            payload: kk
          }
        }));
      return ek = Pk || Ak ? yk.map((function(kk) {
        var ek = Array.isArray(kk.value) ? kk.value[0] : null;
        return ck ? {
          x: kk.x,
          y: null != ek && null != kk.y ? wk.scale(ek) : null
        } : {
          x: null != ek ? Tk.scale(ek) : null,
          y: kk.y
        }
      })) : ck ? wk.scale(xk) : Tk.scale(xk), rk({
        points: yk,
        baseLine: ek,
        layout: Jk,
        isRange: Ak
      }, Qk)
    })), Dk(sk, "renderDotItem", (function(kk, ek) {
      var Ck;
      if (Sk.isValidElement(kk)) Ck = Sk.cloneElement(kk, ek);
      else if (Gk()(kk)) Ck = kk(ek);
      else {
        var Xk = (0, Tk.d)("recharts-area-dot", "boolean" !== typeof kk ? kk.className : ""),
          wk = ek.key,
          ik = ak(ek, fk);
        Ck = Sk.createElement(ck.e, qk({}, ik, {
          key: wk,
          className: Xk
        }))
      }
      return Ck
    }))
  },
  10109: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => vk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9956),
      wk = Ck(10028),
      ik = Ck.n(wk),
      Gk = Ck(9269),
      Vk = Ck.n(Gk),
      Yk = Ck(9786),
      dk = Ck(10033),
      uk = Ck(10118),
      Kk = Ck(10123),
      Qk = Ck(9019),
      Jk = Ck(9273),
      Pk = Ck(9800),
      xk = Ck(9977),
      ck = Ck(9299),
      Ak = Ck(9774),
      yk = Ck(10134),
      Uk = ["x", "y"];

    function Rk(kk) {
      return Rk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Rk(kk)
    }

    function lk() {
      return lk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, lk.apply(this, arguments)
    }

    function pk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function nk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? pk(Object(Ck), !0).forEach((function(ek) {
          fk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : pk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function fk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Rk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Rk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Rk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Zk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function ak(kk, ek) {
      var Ck = kk.x,
        Xk = kk.y,
        Sk = Zk(kk, Uk),
        Tk = "".concat(Ck),
        wk = parseInt(Tk, 10),
        ik = "".concat(Xk),
        Gk = parseInt(ik, 10),
        Vk = "".concat(ek.height || Sk.height),
        Yk = parseInt(Vk, 10),
        dk = "".concat(ek.width || Sk.width),
        uk = parseInt(dk, 10);
      return nk(nk(nk(nk(nk({}, ek), Sk), wk ? {
        x: wk
      } : {}), Gk ? {
        y: Gk
      } : {}), {}, {
        height: Yk,
        width: uk,
        name: ek.name,
        radius: ek.radius
      })
    }

    function qk(kk) {
      return Xk.createElement(yk.d, lk({
        shapeType: "rectangle",
        propTransformer: ak,
        activeClassName: "recharts-active-bar"
      }, kk))
    }
    var bk, rk = ["value", "background"];

    function Mk(kk) {
      return Mk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Mk(kk)
    }

    function jk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Lk() {
      return Lk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Lk.apply(this, arguments)
    }

    function zk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function hk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? zk(Object(Ck), !0).forEach((function(ek) {
          Wk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : zk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Dk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Hk(Xk.key), Xk)
      }
    }

    function Ek(kk, ek, Ck) {
      return ek = Ik(ek),
        function(kk, ek) {
          if (ek && ("object" === Mk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, sk() ? Reflect.construct(ek, Ck || [], Ik(kk).constructor) : ek.apply(kk, Ck))
    }

    function sk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (sk = function() {
        return !!kk
      })()
    }

    function Ik(kk) {
      return Ik = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Ik(kk)
    }

    function tk(kk, ek) {
      return tk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, tk(kk, ek)
    }

    function Wk(kk, ek, Ck) {
      return (ek = Hk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Hk(kk) {
      var ek = function(kk, ek) {
        if ("object" != Mk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Mk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Mk(ek) ? ek : ek + ""
    }
    var vk = function(kk) {
      function ek() {
        var kk;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek);
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        return Wk(kk = Ek(this, ek, [].concat(Xk)), "state", {
          isAnimationFinished: !1
        }), Wk(kk, "id", (0, Qk.K)("recharts-bar-")), Wk(kk, "handleAnimationEnd", (function() {
          var ek = kk.props.onAnimationEnd;
          kk.setState({
            isAnimationFinished: !0
          }), ek && ek()
        })), Wk(kk, "handleAnimationStart", (function() {
          var ek = kk.props.onAnimationStart;
          kk.setState({
            isAnimationFinished: !1
          }), ek && ek()
        })), kk
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && tk(kk, ek)
      }(ek, kk), Ck = ek, wk = [{
        key: "renderRectanglesStatically",
        value: function(kk) {
          var ek = this,
            Ck = this.props,
            Sk = Ck.shape,
            Tk = Ck.dataKey,
            wk = Ck.activeIndex,
            ik = Ck.activeBar,
            Gk = (0, Jk.c)(this.props, !1);
          return kk && kk.map((function(kk, Ck) {
            var Vk = Ck === wk,
              dk = Vk ? ik : Sk,
              uk = hk(hk(hk({}, Gk), kk), {}, {
                isActive: Vk,
                option: dk,
                index: Ck,
                dataKey: Tk,
                onAnimationStart: ek.handleAnimationStart,
                onAnimationEnd: ek.handleAnimationEnd
              });
            return Xk.createElement(Yk.d, Lk({
              className: "recharts-bar-rectangle"
            }, (0, ck.k)(ek.props, kk, Ck), {
              key: "rectangle-".concat(null === kk || void 0 === kk ? void 0 : kk.x, "-").concat(null === kk || void 0 === kk ? void 0 : kk.y, "-").concat(null === kk || void 0 === kk ? void 0 : kk.value, "-").concat(Ck)
            }), Xk.createElement(qk, uk))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.data,
            Sk = ek.layout,
            wk = ek.isAnimationActive,
            ik = ek.animationBegin,
            Gk = ek.animationDuration,
            Vk = ek.animationEasing,
            dk = ek.animationId,
            uk = this.state.prevData;
          return Xk.createElement(Tk.d, {
            xd: ik,
            duration: Gk,
            isActive: wk,
            easing: Vk,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(dk),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ek) {
            var Tk = ek.t,
              wk = Ck.map((function(kk, ek) {
                var Ck = uk && uk[ek];
                if (Ck) {
                  var Xk = (0, Qk.v)(Ck.x, kk.x),
                    wk = (0, Qk.v)(Ck.y, kk.y),
                    ik = (0, Qk.v)(Ck.width, kk.width),
                    Gk = (0, Qk.v)(Ck.height, kk.height);
                  return hk(hk({}, kk), {}, {
                    x: Xk(Tk),
                    y: wk(Tk),
                    width: ik(Tk),
                    height: Gk(Tk)
                  })
                }
                if ("horizontal" === Sk) {
                  var Vk = (0, Qk.v)(0, kk.height)(Tk);
                  return hk(hk({}, kk), {}, {
                    y: kk.y + kk.height - Vk,
                    height: Vk
                  })
                }
                var Yk = (0, Qk.v)(0, kk.width)(Tk);
                return hk(hk({}, kk), {}, {
                  width: Yk
                })
              }));
            return Xk.createElement(Yk.d, null, kk.renderRectanglesStatically(wk))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var kk = this.props,
            ek = kk.data,
            Ck = kk.isAnimationActive,
            Xk = this.state.prevData;
          return !(Ck && ek && ek.length) || Xk && ik()(Xk, ek) ? this.renderRectanglesStatically(ek) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.data,
            Sk = ek.dataKey,
            Tk = ek.activeIndex,
            wk = (0, Jk.c)(this.props.background, !1);
          return Ck.map((function(ek, Ck) {
            ek.value;
            var ik = ek.background,
              Gk = jk(ek, rk);
            if (!ik) return null;
            var Vk = hk(hk(hk(hk(hk({}, Gk), {}, {
              fill: "#eee"
            }, ik), wk), (0, ck.k)(kk.props, ek, Ck)), {}, {
              onAnimationStart: kk.handleAnimationStart,
              onAnimationEnd: kk.handleAnimationEnd,
              dataKey: Sk,
              index: Ck,
              className: "recharts-bar-background-rectangle"
            });
            return Xk.createElement(qk, Lk({
              key: "background-bar-".concat(Ck),
              option: kk.props.background,
              isActive: Ck === Tk
            }, Vk))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(kk, ek) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Ck = this.props,
            Sk = Ck.data,
            Tk = Ck.xAxis,
            wk = Ck.yAxis,
            ik = Ck.layout,
            Gk = Ck.children,
            Vk = (0, Jk.f)(Gk, dk.b);
          if (!Vk) return null;
          var uk = "vertical" === ik ? Sk[0].height / 2 : Sk[0].width / 2,
            Kk = function(kk, ek) {
              var Ck = Array.isArray(kk.value) ? kk.value[1] : kk.value;
              return {
                x: kk.x,
                y: kk.y,
                value: Ck,
                errorVal: (0, xk.cb)(kk, ek)
              }
            },
            Qk = {
              clipPath: kk ? "url(#clipPath-".concat(ek, ")") : null
            };
          return Xk.createElement(Yk.d, Qk, Vk.map((function(kk) {
            return Xk.cloneElement(kk, {
              key: "error-bar-".concat(ek, "-").concat(kk.props.dataKey),
              data: Sk,
              xAxis: Tk,
              yAxis: wk,
              layout: ik,
              offset: uk,
              dataPointFormatter: Kk
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var kk = this.props,
            ek = kk.hide,
            Ck = kk.data,
            Tk = kk.className,
            wk = kk.xAxis,
            ik = kk.yAxis,
            Gk = kk.left,
            dk = kk.top,
            uk = kk.width,
            Qk = kk.height,
            Jk = kk.isAnimationActive,
            Pk = kk.background,
            xk = kk.id;
          if (ek || !Ck || !Ck.length) return null;
          var ck = this.state.isAnimationFinished,
            Ak = (0, Sk.d)("recharts-bar", Tk),
            yk = wk && wk.allowDataOverflow,
            Uk = ik && ik.allowDataOverflow,
            Rk = yk || Uk,
            lk = Vk()(xk) ? this.id : xk;
          return Xk.createElement(Yk.d, {
            className: Ak
          }, yk || Uk ? Xk.createElement("defs", null, Xk.createElement("clipPath", {
            id: "clipPath-".concat(lk)
          }, Xk.createElement("rect", {
            x: yk ? Gk : Gk - uk / 2,
            y: Uk ? dk : dk - Qk / 2,
            width: yk ? uk : 2 * uk,
            height: Uk ? Qk : 2 * Qk
          }))) : null, Xk.createElement(Yk.d, {
            className: "recharts-bar-rectangles",
            clipPath: Rk ? "url(#clipPath-".concat(lk, ")") : null
          }, Pk ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Rk, lk), (!Jk || ck) && Kk.d.renderCallByParent(this.props, Ck))
        }
      }], Gk = [{
        key: "getDerivedStateFromProps",
        value: function(kk, ek) {
          return kk.animationId !== ek.prevAnimationId ? {
            prevAnimationId: kk.animationId,
            curData: kk.data,
            prevData: ek.curData
          } : kk.data !== ek.curData ? {
            curData: kk.data
          } : null
        }
      }], wk && Dk(Ck.prototype, wk), Gk && Dk(Ck, Gk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, wk, Gk
    }(Xk.PureComponent);
    bk = vk, Wk(vk, "displayName", "Bar"), Wk(vk, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Pk.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), Wk(vk, "getComposedData", (function(kk) {
      var ek = kk.props,
        Ck = kk.item,
        Xk = kk.barPosition,
        Sk = kk.bandSize,
        Tk = kk.xAxis,
        wk = kk.yAxis,
        ik = kk.xAxisTicks,
        Gk = kk.yAxisTicks,
        Vk = kk.stackedData,
        Yk = kk.dataStartIndex,
        dk = kk.displayedData,
        Kk = kk.offset,
        Pk = (0, xk.j)(Xk, Ck);
      if (!Pk) return null;
      var ck = ek.layout,
        yk = Ck.type.defaultProps,
        Uk = void 0 !== yk ? hk(hk({}, yk), Ck.props) : Ck.props,
        Rk = Uk.dataKey,
        lk = Uk.children,
        pk = Uk.minPointSize,
        nk = "horizontal" === ck ? wk : Tk,
        fk = Vk ? nk.scale.domain() : null,
        Zk = (0, xk.w)({
          numericAxis: nk
        }),
        ak = (0, Jk.f)(lk, uk.b),
        qk = dk.map((function(kk, ek) {
          var Xk, dk, uk, Kk, Jk, yk;
          Vk ? Xk = (0, xk.ob)(Vk[Yk + ek], fk) : (Xk = (0, xk.cb)(kk, Rk), Array.isArray(Xk) || (Xk = [Zk, Xk]));
          var Uk = function(kk) {
            var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Ck, Xk) {
              if ("number" === typeof kk) return kk;
              var Sk = (0, Qk.A)(Ck) || (0, Qk.w)(Ck);
              return Sk ? kk(Ck, Xk) : (Sk || (0, Ak.e)(!1), ek)
            }
          }(pk, bk.defaultProps.minPointSize)(Xk[1], ek);
          if ("horizontal" === ck) {
            var lk, nk = [wk.scale(Xk[0]), wk.scale(Xk[1])],
              qk = nk[0],
              rk = nk[1];
            dk = (0, xk.y)({
              axis: Tk,
              ticks: ik,
              bandSize: Sk,
              offset: Pk.offset,
              entry: kk,
              index: ek
            }), uk = null !== (lk = null !== rk && void 0 !== rk ? rk : qk) && void 0 !== lk ? lk : void 0, Kk = Pk.size;
            var Mk = qk - rk;
            if (Jk = Number.isNaN(Mk) ? 0 : Mk, yk = {
                x: dk,
                y: wk.y,
                width: Kk,
                height: wk.height
              }, Math.abs(Uk) > 0 && Math.abs(Jk) < Math.abs(Uk)) {
              var jk = (0, Qk.G)(Jk || Uk) * (Math.abs(Uk) - Math.abs(Jk));
              uk -= jk, Jk += jk
            }
          } else {
            var Lk = [Tk.scale(Xk[0]), Tk.scale(Xk[1])],
              zk = Lk[0],
              Dk = Lk[1];
            if (dk = zk, uk = (0, xk.y)({
                axis: wk,
                ticks: Gk,
                bandSize: Sk,
                offset: Pk.offset,
                entry: kk,
                index: ek
              }), Kk = Dk - zk, Jk = Pk.size, yk = {
                x: Tk.x,
                y: uk,
                width: Tk.width,
                height: Jk
              }, Math.abs(Uk) > 0 && Math.abs(Kk) < Math.abs(Uk)) Kk += (0, Qk.G)(Kk || Uk) * (Math.abs(Uk) - Math.abs(Kk))
          }
          return hk(hk(hk({}, kk), {}, {
            x: dk,
            y: uk,
            width: Kk,
            height: Jk,
            value: Vk ? Xk : Xk[1],
            payload: kk,
            background: yk
          }, ak && ak[ek] && ak[ek].props), {}, {
            tooltipPayload: [(0, xk.$)(Ck, kk)],
            tooltipPosition: {
              x: dk + Kk / 2,
              y: uk + Jk / 2
            }
          })
        }));
      return hk({
        data: qk,
        layout: ck
      }, Kk)
    }))
  },
  10228: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Mk
    });
    var Xk = Ck(62),
      Sk = Ck(9117),
      Tk = Ck.n(Sk),
      wk = Ck(9055),
      ik = Ck.n(wk),
      Gk = Ck(8914),
      Vk = Ck(9292),
      Yk = Ck(9786),
      dk = Ck(9964),
      uk = Ck(10057),
      Kk = Ck(9019),
      Qk = Ck(9299),
      Jk = Ck(9273),
      Pk = Ck(10233),
      xk = ["viewBox"],
      ck = ["viewBox"],
      Ak = ["ticks"];

    function yk(kk) {
      return yk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, yk(kk)
    }

    function Uk() {
      return Uk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Uk.apply(this, arguments)
    }

    function Rk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function lk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Rk(Object(Ck), !0).forEach((function(ek) {
          bk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Rk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function pk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function nk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, rk(Xk.key), Xk)
      }
    }

    function fk(kk, ek, Ck) {
      return ek = ak(ek),
        function(kk, ek) {
          if (ek && ("object" === yk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Zk() ? Reflect.construct(ek, Ck || [], ak(kk).constructor) : ek.apply(kk, Ck))
    }

    function Zk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Zk = function() {
        return !!kk
      })()
    }

    function ak(kk) {
      return ak = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, ak(kk)
    }

    function qk(kk, ek) {
      return qk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, qk(kk, ek)
    }

    function bk(kk, ek, Ck) {
      return (ek = rk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function rk(kk) {
      var ek = function(kk, ek) {
        if ("object" != yk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != yk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == yk(ek) ? ek : ek + ""
    }
    var Mk = function(kk) {
      function ek(kk) {
        var Ck;
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), (Ck = fk(this, ek, [kk])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Ck
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && qk(kk, ek)
      }(ek, kk), Ck = ek, wk = [{
        key: "renderTickItem",
        value: function(kk, ek, Ck) {
          var Sk = (0, Gk.d)(ek.className, "recharts-cartesian-axis-tick-value");
          return Xk.isValidElement(kk) ? Xk.cloneElement(kk, lk(lk({}, ek), {}, {
            className: Sk
          })) : Tk()(kk) ? kk(lk(lk({}, ek), {}, {
            className: Sk
          })) : Xk.createElement(dk.b, Uk({}, ek, {
            className: "recharts-cartesian-axis-tick-value"
          }), Ck)
        }
      }], (Sk = [{
        key: "shouldComponentUpdate",
        value: function(kk, ek) {
          var Ck = kk.viewBox,
            Xk = pk(kk, xk),
            Sk = this.props,
            Tk = Sk.viewBox,
            wk = pk(Sk, ck);
          return !(0, Vk.d)(Ck, Tk) || !(0, Vk.d)(Xk, wk) || !(0, Vk.d)(ek, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var kk = this.layerReference;
          if (kk) {
            var ek = kk.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            ek && this.setState({
              fontSize: window.getComputedStyle(ek).fontSize,
              letterSpacing: window.getComputedStyle(ek).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(kk) {
          var ek, Ck, Xk, Sk, Tk, wk, ik = this.props,
            Gk = ik.x,
            Vk = ik.y,
            Yk = ik.width,
            dk = ik.height,
            uk = ik.orientation,
            Qk = ik.tickSize,
            Jk = ik.mirror,
            Pk = ik.tickMargin,
            xk = Jk ? -1 : 1,
            ck = kk.tickSize || Qk,
            Ak = (0, Kk.A)(kk.tickCoord) ? kk.tickCoord : kk.coordinate;
          switch (uk) {
            case "top":
              ek = Ck = kk.coordinate, wk = (Xk = (Sk = Vk + +!Jk * dk) - xk * ck) - xk * Pk, Tk = Ak;
              break;
            case "left":
              Xk = Sk = kk.coordinate, Tk = (ek = (Ck = Gk + +!Jk * Yk) - xk * ck) - xk * Pk, wk = Ak;
              break;
            case "right":
              Xk = Sk = kk.coordinate, Tk = (ek = (Ck = Gk + +Jk * Yk) + xk * ck) + xk * Pk, wk = Ak;
              break;
            default:
              ek = Ck = kk.coordinate, wk = (Xk = (Sk = Vk + +Jk * dk) + xk * ck) + xk * Pk, Tk = Ak
          }
          return {
            line: {
              x1: ek,
              y1: Xk,
              x2: Ck,
              y2: Sk
            },
            pd: {
              x: Tk,
              y: wk
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var kk, ek = this.props,
            Ck = ek.orientation,
            Xk = ek.mirror;
          switch (Ck) {
            case "left":
              kk = Xk ? "start" : "end";
              break;
            case "right":
              kk = Xk ? "end" : "start";
              break;
            default:
              kk = "middle"
          }
          return kk
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var kk = this.props,
            ek = kk.orientation,
            Ck = kk.mirror,
            Xk = "end";
          switch (ek) {
            case "left":
            case "right":
              Xk = "middle";
              break;
            case "top":
              Xk = Ck ? "start" : "end";
              break;
            default:
              Xk = Ck ? "end" : "start"
          }
          return Xk
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var kk = this.props,
            ek = kk.x,
            Ck = kk.y,
            Sk = kk.width,
            Tk = kk.height,
            wk = kk.orientation,
            Vk = kk.mirror,
            Yk = kk.axisLine,
            dk = lk(lk(lk({}, (0, Jk.c)(this.props, !1)), (0, Jk.c)(Yk, !1)), {}, {
              fill: "none"
            });
          if ("top" === wk || "bottom" === wk) {
            var uk = +("top" === wk && !Vk || "bottom" === wk && Vk);
            dk = lk(lk({}, dk), {}, {
              x1: ek,
              y1: Ck + uk * Tk,
              x2: ek + Sk,
              y2: Ck + uk * Tk
            })
          } else {
            var Kk = +("left" === wk && !Vk || "right" === wk && Vk);
            dk = lk(lk({}, dk), {}, {
              x1: ek + Kk * Sk,
              y1: Ck,
              x2: ek + Kk * Sk,
              y2: Ck + Tk
            })
          }
          return Xk.createElement("line", Uk({}, dk, {
            className: (0, Gk.d)("recharts-cartesian-axis-line", ik()(Yk, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(kk, Ck, Sk) {
          var wk = this,
            Vk = this.props,
            dk = Vk.tickLine,
            uk = Vk.stroke,
            Kk = Vk.pd,
            xk = Vk.tickFormatter,
            ck = Vk.unit,
            Ak = (0, Pk.c)(lk(lk({}, this.props), {}, {
              ticks: kk
            }), Ck, Sk),
            yk = this.getTickTextAnchor(),
            Rk = this.getTickVerticalAnchor(),
            pk = (0, Jk.c)(this.props, !1),
            nk = (0, Jk.c)(Kk, !1),
            fk = lk(lk({}, pk), {}, {
              fill: "none"
            }, (0, Jk.c)(dk, !1)),
            Zk = Ak.map((function(kk, Ck) {
              var Sk = wk.getTickLineCoord(kk),
                Vk = Sk.line,
                Jk = Sk.pd,
                Pk = lk(lk(lk(lk({
                  textAnchor: yk,
                  verticalAnchor: Rk
                }, pk), {}, {
                  stroke: "none",
                  fill: uk
                }, nk), Jk), {}, {
                  index: Ck,
                  payload: kk,
                  visibleTicksCount: Ak.length,
                  tickFormatter: xk
                });
              return Xk.createElement(Yk.d, Uk({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(kk.value, "-").concat(kk.coordinate, "-").concat(kk.tickCoord)
              }, (0, Qk.k)(wk.props, kk, Ck)), dk && Xk.createElement("line", Uk({}, fk, Vk, {
                className: (0, Gk.d)("recharts-cartesian-axis-tick-line", ik()(dk, "className"))
              })), Kk && ek.renderTickItem(Kk, Pk, "".concat(Tk()(xk) ? xk(kk.value, Ck) : kk.value).concat(ck || "")))
            }));
          return Xk.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Zk)
        }
      }, {
        key: "render",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.axisLine,
            Sk = ek.width,
            wk = ek.height,
            ik = ek.ticksGenerator,
            Vk = ek.className;
          if (ek.hide) return null;
          var dk = this.props,
            Kk = dk.ticks,
            Qk = pk(dk, Ak),
            Jk = Kk;
          return Tk()(ik) && (Jk = Kk && Kk.length > 0 ? ik(this.props) : ik(Qk)), Sk <= 0 || wk <= 0 || !Jk || !Jk.length ? null : Xk.createElement(Yk.d, {
            className: (0, Gk.d)("recharts-cartesian-axis", Vk),
            ref: function(ek) {
              kk.layerReference = ek
            }
          }, Ck && this.renderAxisLine(), this.renderTicks(Jk, this.state.fontSize, this.state.letterSpacing), uk.b.renderCallByParent(this.props))
        }
      }]) && nk(Ck.prototype, Sk), wk && nk(Ck, wk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, wk
    }(Xk.Component);
    bk(Mk, "displayName", "CartesianAxis"), bk(Mk, "defaultProps", {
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
      pd: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  10248: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => bk
    });
    var Xk = Ck(62),
      Sk = Ck(9117),
      Tk = Ck.n(Sk),
      wk = Ck(9271),
      ik = Ck(9019),
      Gk = Ck(9273),
      Vk = Ck(9977),
      Yk = Ck(10233),
      dk = Ck(10228),
      uk = Ck(10178),
      Kk = ["x1", "y1", "x2", "y2", "key"],
      Qk = ["offset"];

    function Jk(kk) {
      return Jk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Jk(kk)
    }

    function Pk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function xk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Pk(Object(Ck), !0).forEach((function(ek) {
          ck(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Pk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function ck(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Jk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Jk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Jk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ak() {
      return Ak = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Ak.apply(this, arguments)
    }

    function yk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var Uk = function(kk) {
      var ek = kk.fill;
      if (!ek || "none" === ek) return null;
      var Ck = kk.fillOpacity,
        Sk = kk.x,
        Tk = kk.y,
        wk = kk.width,
        ik = kk.height,
        Gk = kk.ry;
      return Xk.createElement("rect", {
        x: Sk,
        y: Tk,
        ry: Gk,
        width: wk,
        height: ik,
        stroke: "none",
        fill: ek,
        fillOpacity: Ck,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Rk(kk, ek) {
      var Ck;
      if (Xk.isValidElement(kk)) Ck = Xk.cloneElement(kk, ek);
      else if (Tk()(kk)) Ck = kk(ek);
      else {
        var Sk = ek.x1,
          wk = ek.y1,
          ik = ek.x2,
          Vk = ek.y2,
          Yk = ek.key,
          dk = yk(ek, Kk),
          uk = (0, Gk.c)(dk, !1),
          Jk = (uk.offset, yk(uk, Qk));
        Ck = Xk.createElement("line", Ak({}, Jk, {
          x1: Sk,
          y1: wk,
          x2: ik,
          y2: Vk,
          fill: "none",
          key: Yk
        }))
      }
      return Ck
    }

    function lk(kk) {
      var ek = kk.x,
        Ck = kk.width,
        Sk = kk.horizontal,
        Tk = void 0 === Sk || Sk,
        wk = kk.horizontalPoints;
      if (!Tk || !wk || !wk.length) return null;
      var ik = wk.map((function(Xk, Sk) {
        var wk = xk(xk({}, kk), {}, {
          x1: ek,
          y1: Xk,
          x2: ek + Ck,
          y2: Xk,
          key: "line-".concat(Sk),
          index: Sk
        });
        return Rk(Tk, wk)
      }));
      return Xk.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, ik)
    }

    function pk(kk) {
      var ek = kk.y,
        Ck = kk.height,
        Sk = kk.vertical,
        Tk = void 0 === Sk || Sk,
        wk = kk.verticalPoints;
      if (!Tk || !wk || !wk.length) return null;
      var ik = wk.map((function(Xk, Sk) {
        var wk = xk(xk({}, kk), {}, {
          x1: Xk,
          y1: ek,
          x2: Xk,
          y2: ek + Ck,
          key: "line-".concat(Sk),
          index: Sk
        });
        return Rk(Tk, wk)
      }));
      return Xk.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, ik)
    }

    function nk(kk) {
      var ek = kk.horizontalFill,
        Ck = kk.fillOpacity,
        Sk = kk.x,
        Tk = kk.y,
        wk = kk.width,
        ik = kk.height,
        Gk = kk.horizontalPoints,
        Vk = kk.horizontal;
      if (!(void 0 === Vk || Vk) || !ek || !ek.length) return null;
      var Yk = Gk.map((function(kk) {
        return Math.round(kk + Tk - Tk)
      })).sort((function(kk, ek) {
        return kk - ek
      }));
      Tk !== Yk[0] && Yk.unshift(0);
      var dk = Yk.map((function(kk, Gk) {
        var Vk = !Yk[Gk + 1] ? Tk + ik - kk : Yk[Gk + 1] - kk;
        if (Vk <= 0) return null;
        var dk = Gk % ek.length;
        return Xk.createElement("rect", {
          key: "react-".concat(Gk),
          y: kk,
          x: Sk,
          height: Vk,
          width: wk,
          stroke: "none",
          fill: ek[dk],
          fillOpacity: Ck,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Xk.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, dk)
    }

    function fk(kk) {
      var ek = kk.vertical,
        Ck = void 0 === ek || ek,
        Sk = kk.verticalFill,
        Tk = kk.fillOpacity,
        wk = kk.x,
        ik = kk.y,
        Gk = kk.width,
        Vk = kk.height,
        Yk = kk.verticalPoints;
      if (!Ck || !Sk || !Sk.length) return null;
      var dk = Yk.map((function(kk) {
        return Math.round(kk + wk - wk)
      })).sort((function(kk, ek) {
        return kk - ek
      }));
      wk !== dk[0] && dk.unshift(0);
      var uk = dk.map((function(kk, ek) {
        var Ck = !dk[ek + 1] ? wk + Gk - kk : dk[ek + 1] - kk;
        if (Ck <= 0) return null;
        var Yk = ek % Sk.length;
        return Xk.createElement("rect", {
          key: "react-".concat(ek),
          x: kk,
          y: ik,
          width: Ck,
          height: Vk,
          stroke: "none",
          fill: Sk[Yk],
          fillOpacity: Tk,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Xk.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, uk)
    }
    var Zk = function(kk, ek) {
        var Ck = kk.xAxis,
          Xk = kk.width,
          Sk = kk.height,
          Tk = kk.offset;
        return (0, Vk.G)((0, Yk.c)(xk(xk(xk({}, dk.c.defaultProps), Ck), {}, {
          ticks: (0, Vk.Z)(Ck, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Xk,
            height: Sk
          }
        })), Tk.left, Tk.left + Tk.width, ek)
      },
      ak = function(kk, ek) {
        var Ck = kk.yAxis,
          Xk = kk.width,
          Sk = kk.height,
          Tk = kk.offset;
        return (0, Vk.G)((0, Yk.c)(xk(xk(xk({}, dk.c.defaultProps), Ck), {}, {
          ticks: (0, Vk.Z)(Ck, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Xk,
            height: Sk
          }
        })), Tk.top, Tk.top + Tk.height, ek)
      },
      qk = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function bk(kk) {
      var ek, Ck, Sk, Gk, Vk, Yk, dk = (0, uk.n)(),
        Kk = (0, uk.k)(),
        Qk = (0, uk.r)(),
        Pk = xk(xk({}, kk), {}, {
          stroke: null !== (ek = kk.stroke) && void 0 !== ek ? ek : qk.stroke,
          fill: null !== (Ck = kk.fill) && void 0 !== Ck ? Ck : qk.fill,
          horizontal: null !== (Sk = kk.horizontal) && void 0 !== Sk ? Sk : qk.horizontal,
          horizontalFill: null !== (Gk = kk.horizontalFill) && void 0 !== Gk ? Gk : qk.horizontalFill,
          vertical: null !== (Vk = kk.vertical) && void 0 !== Vk ? Vk : qk.vertical,
          verticalFill: null !== (Yk = kk.verticalFill) && void 0 !== Yk ? Yk : qk.verticalFill,
          x: (0, ik.A)(kk.x) ? kk.x : Qk.left,
          y: (0, ik.A)(kk.y) ? kk.y : Qk.top,
          width: (0, ik.A)(kk.width) ? kk.width : Qk.width,
          height: (0, ik.A)(kk.height) ? kk.height : Qk.height
        }),
        ck = Pk.x,
        yk = Pk.y,
        Rk = Pk.width,
        bk = Pk.height,
        rk = Pk.syncWithTicks,
        Mk = Pk.horizontalValues,
        jk = Pk.verticalValues,
        Lk = (0, uk.h)(),
        zk = (0, uk.E)();
      if (!(0, ik.A)(Rk) || Rk <= 0 || !(0, ik.A)(bk) || bk <= 0 || !(0, ik.A)(ck) || ck !== +ck || !(0, ik.A)(yk) || yk !== +yk) return null;
      var hk = Pk.verticalCoordinatesGenerator || Zk,
        Dk = Pk.horizontalCoordinatesGenerator || ak,
        Ek = Pk.horizontalPoints,
        sk = Pk.verticalPoints;
      if ((!Ek || !Ek.length) && Tk()(Dk)) {
        var Ik = Mk && Mk.length,
          tk = Dk({
            yAxis: zk ? xk(xk({}, zk), {}, {
              ticks: Ik ? Mk : zk.ticks
            }) : void 0,
            width: dk,
            height: Kk,
            offset: Qk
          }, !!Ik || rk);
        (0, wk.b)(Array.isArray(tk), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Jk(tk), "]")), Array.isArray(tk) && (Ek = tk)
      }
      if ((!sk || !sk.length) && Tk()(hk)) {
        var Wk = jk && jk.length,
          Hk = hk({
            xAxis: Lk ? xk(xk({}, Lk), {}, {
              ticks: Wk ? jk : Lk.ticks
            }) : void 0,
            width: dk,
            height: Kk,
            offset: Qk
          }, !!Wk || rk);
        (0, wk.b)(Array.isArray(Hk), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Jk(Hk), "]")), Array.isArray(Hk) && (sk = Hk)
      }
      return Xk.createElement("g", {
        className: "recharts-cartesian-grid"
      }, Xk.createElement(Uk, {
        fill: Pk.fill,
        fillOpacity: Pk.fillOpacity,
        x: Pk.x,
        y: Pk.y,
        width: Pk.width,
        height: Pk.height,
        ry: Pk.ry
      }), Xk.createElement(lk, Ak({}, Pk, {
        offset: Qk,
        horizontalPoints: Ek,
        xAxis: Lk,
        yAxis: zk
      })), Xk.createElement(pk, Ak({}, Pk, {
        offset: Qk,
        verticalPoints: sk,
        xAxis: Lk,
        yAxis: zk
      })), Xk.createElement(nk, Ak({}, Pk, {
        horizontalPoints: Ek
      })), Xk.createElement(fk, Ak({}, Pk, {
        verticalPoints: sk
      })))
    }
    bk.displayName = "CartesianGrid"
  },
  10033: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => yk
    });
    var Xk = Ck(62),
      Sk = Ck(9774),
      Tk = Ck(9786),
      wk = Ck(9273),
      ik = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Gk(kk) {
      return Gk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Gk(kk)
    }

    function Vk() {
      return Vk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Vk.apply(this, arguments)
    }

    function Yk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return dk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return dk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function uk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Kk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Ak(Xk.key), Xk)
      }
    }

    function Qk(kk, ek, Ck) {
      return ek = Pk(ek),
        function(kk, ek) {
          if (ek && ("object" === Gk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Jk() ? Reflect.construct(ek, Ck || [], Pk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Jk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Jk = function() {
        return !!kk
      })()
    }

    function Pk(kk) {
      return Pk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Pk(kk)
    }

    function xk(kk, ek) {
      return xk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, xk(kk, ek)
    }

    function ck(kk, ek, Ck) {
      return (ek = Ak(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ak(kk) {
      var ek = function(kk, ek) {
        if ("object" != Gk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Gk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Gk(ek) ? ek : ek + ""
    }
    var yk = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Qk(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && xk(kk, ek)
      }(ek, kk), Ck = ek, (Gk = [{
        key: "render",
        value: function() {
          var kk = this.props,
            ek = kk.offset,
            Ck = kk.layout,
            Gk = kk.width,
            dk = kk.dataKey,
            Kk = kk.data,
            Qk = kk.dataPointFormatter,
            Jk = kk.xAxis,
            Pk = kk.yAxis,
            xk = uk(kk, ik),
            ck = (0, wk.c)(xk, !1);
          "x" === this.props.direction && "number" !== Jk.type && (0, Sk.e)(!1);
          var Ak = Kk.map((function(kk) {
            var Sk = Qk(kk, dk),
              wk = Sk.x,
              ik = Sk.y,
              uk = Sk.value,
              Kk = Sk.errorVal;
            if (!Kk) return null;
            var xk, Ak, yk = [];
            if (Array.isArray(Kk)) {
              var Uk = Yk(Kk, 2);
              xk = Uk[0], Ak = Uk[1]
            } else xk = Ak = Kk;
            if ("vertical" === Ck) {
              var Rk = Jk.scale,
                lk = ik + ek,
                pk = lk + Gk,
                nk = lk - Gk,
                fk = Rk(uk - xk),
                Zk = Rk(uk + Ak);
              yk.push({
                x1: Zk,
                y1: pk,
                x2: Zk,
                y2: nk
              }), yk.push({
                x1: fk,
                y1: lk,
                x2: Zk,
                y2: lk
              }), yk.push({
                x1: fk,
                y1: pk,
                x2: fk,
                y2: nk
              })
            } else if ("horizontal" === Ck) {
              var ak = Pk.scale,
                qk = wk + ek,
                bk = qk - Gk,
                rk = qk + Gk,
                Mk = ak(uk - xk),
                jk = ak(uk + Ak);
              yk.push({
                x1: bk,
                y1: jk,
                x2: rk,
                y2: jk
              }), yk.push({
                x1: qk,
                y1: Mk,
                x2: qk,
                y2: jk
              }), yk.push({
                x1: bk,
                y1: Mk,
                x2: rk,
                y2: Mk
              })
            }
            return Xk.createElement(Tk.d, Vk({
              className: "recharts-errorBar",
              key: "bar-".concat(yk.map((function(kk) {
                return "".concat(kk.x1, "-").concat(kk.x2, "-").concat(kk.y1, "-").concat(kk.y2)
              })))
            }, ck), yk.map((function(kk) {
              return Xk.createElement("line", Vk({}, kk, {
                key: "line-".concat(kk.x1, "-").concat(kk.x2, "-").concat(kk.y1, "-").concat(kk.y2)
              }))
            })))
          }));
          return Xk.createElement(Tk.d, {
            className: "recharts-errorBars"
          }, Ak)
        }
      }]) && Kk(Ck.prototype, Gk), dk && Kk(Ck, dk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Gk, dk
    }(Xk.Component);
    ck(yk, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), ck(yk, "displayName", "ErrorBar")
  },
  10216: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Dk
    });
    var Xk = Ck(62),
      Sk = Ck(9956),
      Tk = Ck(9117),
      wk = Ck.n(Tk),
      ik = Ck(9269),
      Gk = Ck.n(ik),
      Vk = Ck(10028),
      Yk = Ck.n(Vk),
      dk = Ck(8914),
      uk = Ck(10205),
      Kk = Ck(9944),
      Qk = Ck(9786),
      Jk = Ck(10123),
      Pk = Ck(10033),
      xk = Ck(9019),
      ck = Ck(9273),
      Ak = Ck(9800),
      yk = Ck(9977),
      Uk = ["type", "layout", "connectNulls", "ref"],
      Rk = ["key"];

    function lk(kk) {
      return lk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, lk(kk)
    }

    function pk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function nk() {
      return nk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, nk.apply(this, arguments)
    }

    function fk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Zk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? fk(Object(Ck), !0).forEach((function(ek) {
          zk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : fk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function ak(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return qk(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return qk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return qk(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function bk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, hk(Xk.key), Xk)
      }
    }

    function rk(kk, ek, Ck) {
      return ek = jk(ek),
        function(kk, ek) {
          if (ek && ("object" === lk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Mk() ? Reflect.construct(ek, Ck || [], jk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Mk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Mk = function() {
        return !!kk
      })()
    }

    function jk(kk) {
      return jk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, jk(kk)
    }

    function Lk(kk, ek) {
      return Lk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Lk(kk, ek)
    }

    function zk(kk, ek, Ck) {
      return (ek = hk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function hk(kk) {
      var ek = function(kk, ek) {
        if ("object" != lk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != lk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == lk(ek) ? ek : ek + ""
    }
    var Dk = function(kk) {
      function ek() {
        var kk;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek);
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        return zk(kk = rk(this, ek, [].concat(Xk)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), zk(kk, "generateSimpleStrokeDasharray", (function(kk, ek) {
          return "".concat(ek, "px ").concat(kk - ek, "px")
        })), zk(kk, "getStrokeDasharray", (function(Ck, Xk, Sk) {
          var Tk = Sk.reduce((function(kk, ek) {
            return kk + ek
          }));
          if (!Tk) return kk.generateSimpleStrokeDasharray(Xk, Ck);
          for (var wk = Math.floor(Ck / Tk), ik = Ck % Tk, Gk = Xk - Ck, Vk = [], Yk = 0, dk = 0; Yk < Sk.length; dk += Sk[Yk], ++Yk)
            if (dk + Sk[Yk] > ik) {
              Vk = [].concat(ak(Sk.slice(0, Yk)), [ik - dk]);
              break
            } var uk = Vk.length % 2 === 0 ? [0, Gk] : [Gk];
          return [].concat(ak(ek.repeat(Sk, wk)), ak(Vk), uk).map((function(kk) {
            return "".concat(kk, "px")
          })).join(", ")
        })), zk(kk, "id", (0, xk.K)("recharts-line-")), zk(kk, "pathRef", (function(ek) {
          kk.mainCurve = ek
        })), zk(kk, "handleAnimationEnd", (function() {
          kk.setState({
            isAnimationFinished: !0
          }), kk.props.onAnimationEnd && kk.props.onAnimationEnd()
        })), zk(kk, "handleAnimationStart", (function() {
          kk.setState({
            isAnimationFinished: !1
          }), kk.props.onAnimationStart && kk.props.onAnimationStart()
        })), kk
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Lk(kk, ek)
      }(ek, kk), Ck = ek, Tk = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var kk = this.getTotalLength();
            this.setState({
              totalLength: kk
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var kk = this.getTotalLength();
            kk !== this.state.totalLength && this.setState({
              totalLength: kk
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var kk = this.mainCurve;
          try {
            return kk && kk.getTotalLength && kk.getTotalLength() || 0
          } catch (ek) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(kk, ek) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Ck = this.props,
            Sk = Ck.points,
            Tk = Ck.xAxis,
            wk = Ck.yAxis,
            ik = Ck.layout,
            Gk = Ck.children,
            Vk = (0, ck.f)(Gk, Pk.b);
          if (!Vk) return null;
          var Yk = function(kk, ek) {
              return {
                x: kk.x,
                y: kk.y,
                value: kk.value,
                errorVal: (0, yk.cb)(kk.payload, ek)
              }
            },
            dk = {
              clipPath: kk ? "url(#clipPath-".concat(ek, ")") : null
            };
          return Xk.createElement(Qk.d, dk, Vk.map((function(kk) {
            return Xk.cloneElement(kk, {
              key: "bar-".concat(kk.props.dataKey),
              data: Sk,
              xAxis: Tk,
              yAxis: wk,
              layout: ik,
              dataPointFormatter: Yk
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(kk, Ck, Sk) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Tk = this.props,
            wk = Tk.dot,
            ik = Tk.points,
            Gk = Tk.dataKey,
            Vk = (0, ck.c)(this.props, !1),
            Yk = (0, ck.c)(wk, !0),
            dk = ik.map((function(kk, Ck) {
              var Xk = Zk(Zk(Zk({
                key: "dot-".concat(Ck),
                r: 3
              }, Vk), Yk), {}, {
                index: Ck,
                cx: kk.x,
                cy: kk.y,
                value: kk.value,
                dataKey: Gk,
                payload: kk.payload,
                points: ik
              });
              return ek.renderDotItem(wk, Xk)
            })),
            uk = {
              clipPath: kk ? "url(#clipPath-".concat(Ck ? "" : "dots-").concat(Sk, ")") : null
            };
          return Xk.createElement(Qk.d, nk({
            className: "recharts-line-dots",
            key: "dots"
          }, uk), dk)
        }
      }, {
        key: "renderCurveStatically",
        value: function(kk, ek, Ck, Sk) {
          var Tk = this.props,
            wk = Tk.type,
            ik = Tk.layout,
            Gk = Tk.connectNulls,
            Vk = (Tk.ref, pk(Tk, Uk)),
            Yk = Zk(Zk(Zk({}, (0, ck.c)(Vk, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: ek ? "url(#clipPath-".concat(Ck, ")") : null,
              points: kk
            }, Sk), {}, {
              type: wk,
              layout: ik,
              connectNulls: Gk
            });
          return Xk.createElement(uk.c, nk({}, Yk, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(kk, ek) {
          var Ck = this,
            Tk = this.props,
            wk = Tk.points,
            ik = Tk.strokeDasharray,
            Gk = Tk.isAnimationActive,
            Vk = Tk.animationBegin,
            Yk = Tk.animationDuration,
            dk = Tk.animationEasing,
            uk = Tk.animationId,
            Kk = Tk.animateNewValues,
            Qk = Tk.width,
            Jk = Tk.height,
            Pk = this.state,
            ck = Pk.prevPoints,
            Ak = Pk.totalLength;
          return Xk.createElement(Sk.d, {
            xd: Vk,
            duration: Yk,
            isActive: Gk,
            easing: dk,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(uk),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Xk) {
            var Sk = Xk.t;
            if (ck) {
              var Tk = ck.length / wk.length,
                Gk = wk.map((function(kk, ek) {
                  var Ck = Math.floor(ek * Tk);
                  if (ck[Ck]) {
                    var Xk = ck[Ck],
                      wk = (0, xk.v)(Xk.x, kk.x),
                      ik = (0, xk.v)(Xk.y, kk.y);
                    return Zk(Zk({}, kk), {}, {
                      x: wk(Sk),
                      y: ik(Sk)
                    })
                  }
                  if (Kk) {
                    var Gk = (0, xk.v)(2 * Qk, kk.x),
                      Vk = (0, xk.v)(Jk / 2, kk.y);
                    return Zk(Zk({}, kk), {}, {
                      x: Gk(Sk),
                      y: Vk(Sk)
                    })
                  }
                  return Zk(Zk({}, kk), {}, {
                    x: kk.x,
                    y: kk.y
                  })
                }));
              return Ck.renderCurveStatically(Gk, kk, ek)
            }
            var Vk, Yk = (0, xk.v)(0, Ak)(Sk);
            if (ik) {
              var dk = "".concat(ik).split(/[,\s]+/gim).map((function(kk) {
                return parseFloat(kk)
              }));
              Vk = Ck.getStrokeDasharray(Yk, Ak, dk)
            } else Vk = Ck.generateSimpleStrokeDasharray(Ak, Yk);
            return Ck.renderCurveStatically(wk, kk, ek, {
              strokeDasharray: Vk
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(kk, ek) {
          var Ck = this.props,
            Xk = Ck.points,
            Sk = Ck.isAnimationActive,
            Tk = this.state,
            wk = Tk.prevPoints,
            ik = Tk.totalLength;
          return Sk && Xk && Xk.length && (!wk && ik > 0 || !Yk()(wk, Xk)) ? this.renderCurveWithAnimation(kk, ek) : this.renderCurveStatically(Xk, kk, ek)
        }
      }, {
        key: "render",
        value: function() {
          var kk, ek = this.props,
            Ck = ek.hide,
            Sk = ek.dot,
            Tk = ek.points,
            wk = ek.className,
            ik = ek.xAxis,
            Vk = ek.yAxis,
            Yk = ek.top,
            uk = ek.left,
            Kk = ek.width,
            Pk = ek.height,
            xk = ek.isAnimationActive,
            Ak = ek.id;
          if (Ck || !Tk || !Tk.length) return null;
          var yk = this.state.isAnimationFinished,
            Uk = 1 === Tk.length,
            Rk = (0, dk.d)("recharts-line", wk),
            lk = ik && ik.allowDataOverflow,
            pk = Vk && Vk.allowDataOverflow,
            nk = lk || pk,
            fk = Gk()(Ak) ? this.id : Ak,
            Zk = null !== (kk = (0, ck.c)(Sk, !1)) && void 0 !== kk ? kk : {
              r: 3,
              strokeWidth: 2
            },
            ak = Zk.r,
            qk = void 0 === ak ? 3 : ak,
            bk = Zk.strokeWidth,
            rk = void 0 === bk ? 2 : bk,
            Mk = ((0, ck.q)(Sk) ? Sk : {}).clipDot,
            jk = void 0 === Mk || Mk,
            Lk = 2 * qk + rk;
          return Xk.createElement(Qk.d, {
            className: Rk
          }, lk || pk ? Xk.createElement("defs", null, Xk.createElement("clipPath", {
            id: "clipPath-".concat(fk)
          }, Xk.createElement("rect", {
            x: lk ? uk : uk - Kk / 2,
            y: pk ? Yk : Yk - Pk / 2,
            width: lk ? Kk : 2 * Kk,
            height: pk ? Pk : 2 * Pk
          })), !jk && Xk.createElement("clipPath", {
            id: "clipPath-dots-".concat(fk)
          }, Xk.createElement("rect", {
            x: uk - Lk / 2,
            y: Yk - Lk / 2,
            width: Kk + Lk,
            height: Pk + Lk
          }))) : null, !Uk && this.renderCurve(nk, fk), this.renderErrorBar(nk, fk), (Uk || Sk) && this.renderDots(nk, jk, fk), (!xk || yk) && Jk.d.renderCallByParent(this.props, Tk))
        }
      }], ik = [{
        key: "getDerivedStateFromProps",
        value: function(kk, ek) {
          return kk.animationId !== ek.prevAnimationId ? {
            prevAnimationId: kk.animationId,
            curPoints: kk.points,
            prevPoints: ek.curPoints
          } : kk.points !== ek.curPoints ? {
            curPoints: kk.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(kk, ek) {
          for (var Ck = kk.length % 2 !== 0 ? [].concat(ak(kk), [0]) : kk, Xk = [], Sk = 0; Sk < ek; ++Sk) Xk = [].concat(ak(Xk), ak(Ck));
          return Xk
        }
      }, {
        key: "renderDotItem",
        value: function(kk, ek) {
          var Ck;
          if (Xk.isValidElement(kk)) Ck = Xk.cloneElement(kk, ek);
          else if (wk()(kk)) Ck = kk(ek);
          else {
            var Sk = ek.key,
              Tk = pk(ek, Rk),
              ik = (0, dk.d)("recharts-line-dot", "boolean" !== typeof kk ? kk.className : "");
            Ck = Xk.createElement(Kk.e, nk({
              key: Sk
            }, Tk, {
              className: ik
            }))
          }
          return Ck
        }
      }], Tk && bk(Ck.prototype, Tk), ik && bk(Ck, ik), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Tk, ik
    }(Xk.PureComponent);
    zk(Dk, "displayName", "Line"), zk(Dk, "defaultProps", {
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
      isAnimationActive: !Ak.c.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), zk(Dk, "getComposedData", (function(kk) {
      var ek = kk.props,
        Ck = kk.xAxis,
        Xk = kk.yAxis,
        Sk = kk.xAxisTicks,
        Tk = kk.yAxisTicks,
        wk = kk.dataKey,
        ik = kk.bandSize,
        Vk = kk.displayedData,
        Yk = kk.offset,
        dk = ek.layout;
      return Zk({
        points: Vk.map((function(kk, ek) {
          var Vk = (0, yk.cb)(kk, wk);
          return "horizontal" === dk ? {
            x: (0, yk.C)({
              axis: Ck,
              ticks: Sk,
              bandSize: ik,
              entry: kk,
              index: ek
            }),
            y: Gk()(Vk) ? null : Xk.scale(Vk),
            value: Vk,
            payload: kk
          } : {
            x: Gk()(Vk) ? null : Ck.scale(Vk),
            y: (0, yk.C)({
              axis: Xk,
              ticks: Tk,
              bandSize: ik,
              entry: kk,
              index: ek
            }),
            value: Vk,
            payload: kk
          }
        })),
        layout: dk
      }, Yk)
    }))
  },
  10165: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => rk
    });
    var Xk = Ck(62),
      Sk = Ck(9117),
      Tk = Ck.n(Sk),
      wk = Ck(10167),
      ik = Ck.n(wk),
      Gk = Ck(8914),
      Vk = Ck(9786),
      Yk = Ck(10057),
      dk = Ck(10071),
      uk = Ck(9019),
      Kk = Ck(10080),
      Qk = Ck(9271),
      Jk = Ck(9273),
      Pk = Ck(10178);

    function xk(kk) {
      return xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, xk(kk)
    }

    function ck(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, fk(Xk.key), Xk)
      }
    }

    function Ak(kk, ek, Ck) {
      return ek = Uk(ek),
        function(kk, ek) {
          if (ek && ("object" === xk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, yk() ? Reflect.construct(ek, Ck || [], Uk(kk).constructor) : ek.apply(kk, Ck))
    }

    function yk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (yk = function() {
        return !!kk
      })()
    }

    function Uk(kk) {
      return Uk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Uk(kk)
    }

    function Rk(kk, ek) {
      return Rk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Rk(kk, ek)
    }

    function lk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function pk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? lk(Object(Ck), !0).forEach((function(ek) {
          nk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : lk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function nk(kk, ek, Ck) {
      return (ek = fk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function fk(kk) {
      var ek = function(kk, ek) {
        if ("object" != xk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != xk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == xk(ek) ? ek : ek + ""
    }

    function Zk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return ak(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return ak(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ak(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function qk() {
      return qk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, qk.apply(this, arguments)
    }

    function bk(kk) {
      var ek = kk.x,
        Ck = kk.y,
        Sk = kk.segment,
        wk = kk.xAxisId,
        xk = kk.yAxisId,
        ck = kk.shape,
        Ak = kk.className,
        yk = kk.alwaysShow,
        Uk = (0, Pk.p)(),
        Rk = (0, Pk.z)(wk),
        lk = (0, Pk.A)(xk),
        nk = (0, Pk.v)();
      if (!Uk || !nk) return null;
      (0, Qk.b)(void 0 === yk, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var fk = function(kk, ek, Ck, Xk, Sk, Tk, wk, Gk, Vk) {
        var Yk = Sk.x,
          uk = Sk.y,
          Kk = Sk.width,
          Qk = Sk.height;
        if (Ck) {
          var Jk = Vk.y,
            Pk = kk.y.apply(Jk, {
              position: Tk
            });
          if ((0, dk.d)(Vk, "discard") && !kk.y.isInRange(Pk)) return null;
          var xk = [{
            x: Yk + Kk,
            y: Pk
          }, {
            x: Yk,
            y: Pk
          }];
          return "left" === Gk ? xk.reverse() : xk
        }
        if (ek) {
          var ck = Vk.x,
            Ak = kk.x.apply(ck, {
              position: Tk
            });
          if ((0, dk.d)(Vk, "discard") && !kk.x.isInRange(Ak)) return null;
          var yk = [{
            x: Ak,
            y: uk + Qk
          }, {
            x: Ak,
            y: uk
          }];
          return "top" === wk ? yk.reverse() : yk
        }
        if (Xk) {
          var Uk = Vk.segment.map((function(ek) {
            return kk.apply(ek, {
              position: Tk
            })
          }));
          return (0, dk.d)(Vk, "discard") && ik()(Uk, (function(ek) {
            return !kk.isInRange(ek)
          })) ? null : Uk
        }
        return null
      }((0, Kk.c)({
        x: Rk.scale,
        y: lk.scale
      }), (0, uk.x)(ek), (0, uk.x)(Ck), Sk && 2 === Sk.length, nk, kk.position, Rk.orientation, lk.orientation, kk);
      if (!fk) return null;
      var ak = Zk(fk, 2),
        bk = ak[0],
        rk = bk.x,
        Mk = bk.y,
        jk = ak[1],
        Lk = jk.x,
        zk = jk.y,
        hk = pk(pk({
          clipPath: (0, dk.d)(kk, "hidden") ? "url(#".concat(Uk, ")") : void 0
        }, (0, Jk.c)(kk, !0)), {}, {
          x1: rk,
          y1: Mk,
          x2: Lk,
          y2: zk
        });
      return Xk.createElement(Vk.d, {
        className: (0, Gk.d)("recharts-reference-line", Ak)
      }, function(kk, ek) {
        return Xk.isValidElement(kk) ? Xk.cloneElement(kk, ek) : Tk()(kk) ? kk(ek) : Xk.createElement("line", qk({}, ek, {
          className: "recharts-reference-line-line"
        }))
      }(ck, hk), Yk.b.renderCallByParent(kk, (0, Kk.k)({
        x1: rk,
        y1: Mk,
        x2: Lk,
        y2: zk
      })))
    }
    var rk = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Ak(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Rk(kk, ek)
      }(ek, kk), Ck = ek, (Sk = [{
        key: "render",
        value: function() {
          return Xk.createElement(bk, this.props)
        }
      }]) && ck(Ck.prototype, Sk), Tk && ck(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.Component);
    nk(rk, "displayName", "ReferenceLine"), nk(rk, "defaultProps", {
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
  10220: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(10178),
      wk = Ck(10228),
      ik = Ck(9977);

    function Gk(kk) {
      return Gk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Gk(kk)
    }

    function Vk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Jk(Xk.key), Xk)
      }
    }

    function Yk(kk, ek, Ck) {
      return ek = uk(ek),
        function(kk, ek) {
          if (ek && ("object" === Gk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, dk() ? Reflect.construct(ek, Ck || [], uk(kk).constructor) : ek.apply(kk, Ck))
    }

    function dk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (dk = function() {
        return !!kk
      })()
    }

    function uk(kk) {
      return uk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, uk(kk)
    }

    function Kk(kk, ek) {
      return Kk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Kk(kk, ek)
    }

    function Qk(kk, ek, Ck) {
      return (ek = Jk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Jk(kk) {
      var ek = function(kk, ek) {
        if ("object" != Gk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Gk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Gk(ek) ? ek : ek + ""
    }

    function Pk() {
      return Pk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Pk.apply(this, arguments)
    }

    function xk(kk) {
      var ek = kk.xAxisId,
        Ck = (0, Tk.n)(),
        Gk = (0, Tk.k)(),
        Vk = (0, Tk.z)(ek);
      return null == Vk ? null : Xk.createElement(wk.c, Pk({}, Vk, {
        className: (0, Sk.d)("recharts-".concat(Vk.axisType, " ").concat(Vk.axisType), Vk.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Ck,
          height: Gk
        },
        ticksGenerator: function(kk) {
          return (0, ik.Z)(kk, !0)
        }
      }))
    }
    var ck = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Yk(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Kk(kk, ek)
      }(ek, kk), Ck = ek, (Sk = [{
        key: "render",
        value: function() {
          return Xk.createElement(xk, this.props)
        }
      }]) && Vk(Ck.prototype, Sk), Tk && Vk(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.Component);
    Qk(ck, "displayName", "XAxis"), Qk(ck, "defaultProps", {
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
  10239: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(10178),
      wk = Ck(10228),
      ik = Ck(9977);

    function Gk(kk) {
      return Gk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Gk(kk)
    }

    function Vk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Jk(Xk.key), Xk)
      }
    }

    function Yk(kk, ek, Ck) {
      return ek = uk(ek),
        function(kk, ek) {
          if (ek && ("object" === Gk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, dk() ? Reflect.construct(ek, Ck || [], uk(kk).constructor) : ek.apply(kk, Ck))
    }

    function dk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (dk = function() {
        return !!kk
      })()
    }

    function uk(kk) {
      return uk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, uk(kk)
    }

    function Kk(kk, ek) {
      return Kk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Kk(kk, ek)
    }

    function Qk(kk, ek, Ck) {
      return (ek = Jk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Jk(kk) {
      var ek = function(kk, ek) {
        if ("object" != Gk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Gk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Gk(ek) ? ek : ek + ""
    }

    function Pk() {
      return Pk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Pk.apply(this, arguments)
    }
    var xk = function(kk) {
        var ek = kk.yAxisId,
          Ck = (0, Tk.n)(),
          Gk = (0, Tk.k)(),
          Vk = (0, Tk.A)(ek);
        return null == Vk ? null : Xk.createElement(wk.c, Pk({}, Vk, {
          className: (0, Sk.d)("recharts-".concat(Vk.axisType, " ").concat(Vk.axisType), Vk.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Ck,
            height: Gk
          },
          ticksGenerator: function(kk) {
            return (0, ik.Z)(kk, !0)
          }
        }))
      },
      ck = function(kk) {
        function ek() {
          return function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, ek), Yk(this, ek, arguments)
        }
        return function(kk, ek) {
          if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
          kk.prototype = Object.create(ek && ek.prototype, {
            constructor: {
              value: kk,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), ek && Kk(kk, ek)
        }(ek, kk), Ck = ek, (Sk = [{
          key: "render",
          value: function() {
            return Xk.createElement(xk, this.props)
          }
        }]) && Vk(Ck.prototype, Sk), Tk && Vk(Ck, Tk), Object.defineProperty(Ck, "prototype", {
          writable: !1
        }), Ck;
        var Ck, Sk, Tk
      }(Xk.Component);
    Qk(ck, "displayName", "YAxis"), Qk(ck, "defaultProps", {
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
  10233: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk
    });
    var Xk = Ck(9117),
      Sk = Ck.n(Xk),
      Tk = Ck(9019),
      wk = Ck(9973),
      ik = Ck(9800),
      Gk = Ck(10080);

    function Vk(kk, ek, Ck) {
      if (ek < 1) return [];
      if (1 === ek && void 0 === Ck) return kk;
      for (var Xk = [], Sk = 0; Sk < kk.length; Sk += ek) {
        if (void 0 !== Ck && !0 !== Ck(kk[Sk])) return;
        Xk.push(kk[Sk])
      }
      return Xk
    }

    function Yk(kk, ek, Ck, Xk, Sk) {
      if (kk * ek < kk * Xk || kk * ek > kk * Sk) return !1;
      var Tk = Ck();
      return kk * (ek - kk * Tk / 2 - Xk) >= 0 && kk * (ek + kk * Tk / 2 - Sk) <= 0
    }

    function dk(kk) {
      return dk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, dk(kk)
    }

    function uk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Kk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? uk(Object(Ck), !0).forEach((function(ek) {
          Qk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : uk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Qk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != dk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != dk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == dk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Jk(kk, ek, Ck) {
      var Xk = kk.pd,
        dk = kk.ticks,
        uk = kk.viewBox,
        Qk = kk.minTickGap,
        Jk = kk.orientation,
        Pk = kk.interval,
        xk = kk.tickFormatter,
        ck = kk.unit,
        Ak = kk.angle;
      if (!dk || !dk.length || !Xk) return [];
      if ((0, Tk.A)(Pk) || ik.c.isSsr) return function(kk, ek) {
        return Vk(kk, ek + 1)
      }(dk, "number" === typeof Pk && (0, Tk.A)(Pk) ? Pk : 0);
      var yk = [],
        Uk = "top" === Jk || "bottom" === Jk ? "width" : "height",
        Rk = ck && "width" === Uk ? (0, wk.g)(ck, {
          fontSize: ek,
          letterSpacing: Ck
        }) : {
          width: 0,
          height: 0
        },
        lk = function(kk, Xk) {
          var Tk = Sk()(xk) ? xk(kk.value, Xk) : kk.value;
          return "width" === Uk ? function(kk, ek, Ck) {
            var Xk = {
              width: kk.width + ek.width,
              height: kk.height + ek.height
            };
            return (0, Gk.i)(Xk, Ck)
          }((0, wk.g)(Tk, {
            fontSize: ek,
            letterSpacing: Ck
          }), Rk, Ak) : (0, wk.g)(Tk, {
            fontSize: ek,
            letterSpacing: Ck
          })[Uk]
        },
        pk = dk.length >= 2 ? (0, Tk.G)(dk[1].coordinate - dk[0].coordinate) : 1,
        nk = function(kk, ek, Ck) {
          var Xk = "width" === Ck,
            Sk = kk.x,
            Tk = kk.y,
            wk = kk.width,
            ik = kk.height;
          return 1 === ek ? {
            start: Xk ? Sk : Tk,
            end: Xk ? Sk + wk : Tk + ik
          } : {
            start: Xk ? Sk + wk : Tk + ik,
            end: Xk ? Sk : Tk
          }
        }(uk, pk, Uk);
      return "equidistantPreserveStart" === Pk ? function(kk, ek, Ck, Xk, Sk) {
        for (var Tk, wk = (Xk || []).slice(), ik = ek.start, Gk = ek.end, dk = 0, uk = 1, Kk = ik, Qk = function() {
            var ek = null === Xk || void 0 === Xk ? void 0 : Xk[dk];
            if (void 0 === ek) return {
              v: Vk(Xk, uk)
            };
            var Tk, wk = dk,
              Qk = function() {
                return void 0 === Tk && (Tk = Ck(ek, wk)), Tk
              },
              Jk = ek.coordinate,
              Pk = 0 === dk || Yk(kk, Jk, Qk, Kk, Gk);
            Pk || (dk = 0, Kk = ik, uk += 1), Pk && (Kk = Jk + kk * (Qk() / 2 + Sk), dk += uk)
          }; uk <= wk.length;)
          if (Tk = Qk()) return Tk.v;
        return []
      }(pk, nk, lk, dk, Qk) : (yk = "preserveStart" === Pk || "preserveStartEnd" === Pk ? function(kk, ek, Ck, Xk, Sk, Tk) {
        var wk = (Xk || []).slice(),
          ik = wk.length,
          Gk = ek.start,
          Vk = ek.end;
        if (Tk) {
          var dk = Xk[ik - 1],
            uk = Ck(dk, ik - 1),
            Qk = kk * (dk.coordinate + kk * uk / 2 - Vk);
          wk[ik - 1] = dk = Kk(Kk({}, dk), {}, {
            tickCoord: Qk > 0 ? dk.coordinate - Qk * kk : dk.coordinate
          }), Yk(kk, dk.tickCoord, (function() {
            return uk
          }), Gk, Vk) && (Vk = dk.tickCoord - kk * (uk / 2 + Sk), wk[ik - 1] = Kk(Kk({}, dk), {}, {
            isShow: !0
          }))
        }
        for (var Jk = Tk ? ik - 1 : ik, Pk = function(ek) {
            var Xk, Tk = wk[ek],
              ik = function() {
                return void 0 === Xk && (Xk = Ck(Tk, ek)), Xk
              };
            if (0 === ek) {
              var dk = kk * (Tk.coordinate - kk * ik() / 2 - Gk);
              wk[ek] = Tk = Kk(Kk({}, Tk), {}, {
                tickCoord: dk < 0 ? Tk.coordinate - dk * kk : Tk.coordinate
              })
            } else wk[ek] = Tk = Kk(Kk({}, Tk), {}, {
              tickCoord: Tk.coordinate
            });
            Yk(kk, Tk.tickCoord, ik, Gk, Vk) && (Gk = Tk.tickCoord + kk * (ik() / 2 + Sk), wk[ek] = Kk(Kk({}, Tk), {}, {
              isShow: !0
            }))
          }, xk = 0; xk < Jk; xk++) Pk(xk);
        return wk
      }(pk, nk, lk, dk, Qk, "preserveStartEnd" === Pk) : function(kk, ek, Ck, Xk, Sk) {
        for (var Tk = (Xk || []).slice(), wk = Tk.length, ik = ek.start, Gk = ek.end, Vk = function(ek) {
            var Xk, Vk = Tk[ek],
              dk = function() {
                return void 0 === Xk && (Xk = Ck(Vk, ek)), Xk
              };
            if (ek === wk - 1) {
              var uk = kk * (Vk.coordinate + kk * dk() / 2 - Gk);
              Tk[ek] = Vk = Kk(Kk({}, Vk), {}, {
                tickCoord: uk > 0 ? Vk.coordinate - uk * kk : Vk.coordinate
              })
            } else Tk[ek] = Vk = Kk(Kk({}, Vk), {}, {
              tickCoord: Vk.coordinate
            });
            Yk(kk, Vk.tickCoord, dk, ik, Gk) && (Gk = Vk.tickCoord - kk * (dk() / 2 + Sk), Tk[ek] = Kk(Kk({}, Vk), {}, {
              isShow: !0
            }))
          }, dk = wk - 1; dk >= 0; dk--) Vk(dk);
        return Tk
      }(pk, nk, lk, dk, Qk), yk.filter((function(kk) {
        return kk.isShow
      })))
    }
  },
  10254: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(9309),
      Sk = Ck(10109),
      Tk = Ck(10220),
      wk = Ck(10239),
      ik = Ck(10080),
      Gk = (0, Xk.d)({
        chartName: "BarChart",
        GraphicalChild: Sk.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Tk.c
        }, {
          axisType: "yAxis",
          AxisComp: wk.c
        }],
        formatAxisMap: ik.e
      })
  },
  9304: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => oe
    });
    var Xk = Ck(9309),
      Sk = Ck(10213),
      Tk = Ck(10109),
      wk = Ck(10216),
      ik = Ck(62),
      Gk = Ck(9956),
      Vk = Ck(9269),
      Yk = Ck.n(Vk),
      dk = Ck(10028),
      uk = Ck.n(dk),
      Kk = Ck(9117),
      Qk = Ck.n(Kk),
      Jk = Ck(8914),
      Pk = Ck(9786),
      xk = Ck(10123),
      ck = Ck(9273),
      Ak = Ck(9800);

    function yk(kk) {
      return yk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, yk(kk)
    }

    function Uk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Zk(Xk.key), Xk)
      }
    }

    function Rk(kk, ek, Ck) {
      return ek = pk(ek),
        function(kk, ek) {
          if (ek && ("object" === yk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, lk() ? Reflect.construct(ek, Ck || [], pk(kk).constructor) : ek.apply(kk, Ck))
    }

    function lk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (lk = function() {
        return !!kk
      })()
    }

    function pk(kk) {
      return pk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, pk(kk)
    }

    function nk(kk, ek) {
      return nk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, nk(kk, ek)
    }

    function fk(kk, ek, Ck) {
      return (ek = Zk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Zk(kk) {
      var ek = function(kk, ek) {
        if ("object" != yk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != yk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == yk(ek) ? ek : ek + ""
    }
    var ak = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Rk(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && nk(kk, ek)
      }(ek, kk), Ck = ek, (Xk = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Uk(Ck.prototype, Xk), Sk && Uk(Ck, Sk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Xk, Sk
    }(ik.Component);
    fk(ak, "displayName", "ZAxis"), fk(ak, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var qk = Ck(10205),
      bk = Ck(10033),
      rk = Ck(10118),
      Mk = Ck(9019),
      jk = Ck(9977),
      Lk = Ck(9299),
      zk = Ck(9872),
      hk = Ck(10134),
      Dk = ["option", "isActive"];

    function Ek() {
      return Ek = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Ek.apply(this, arguments)
    }

    function sk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Ik(kk) {
      var ek = kk.option,
        Ck = kk.isActive,
        Xk = sk(kk, Dk);
      return "string" === typeof ek ? ik.createElement(hk.d, Ek({
        option: ik.createElement(zk.c, Ek({
          type: ek
        }, Xk)),
        isActive: Ck,
        shapeType: "symbols"
      }, Xk)) : ik.createElement(hk.d, Ek({
        option: ek,
        isActive: Ck,
        shapeType: "symbols"
      }, Xk))
    }

    function tk(kk) {
      return tk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, tk(kk)
    }

    function Wk() {
      return Wk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Wk.apply(this, arguments)
    }

    function Hk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function vk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Hk(Object(Ck), !0).forEach((function(ek) {
          Fk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Hk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function mk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, ke(Xk.key), Xk)
      }
    }

    function Ok(kk, ek, Ck) {
      return ek = Nk(ek),
        function(kk, ek) {
          if (ek && ("object" === tk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, gk() ? Reflect.construct(ek, Ck || [], Nk(kk).constructor) : ek.apply(kk, Ck))
    }

    function gk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (gk = function() {
        return !!kk
      })()
    }

    function Nk(kk) {
      return Nk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Nk(kk)
    }

    function Bk(kk, ek) {
      return Bk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Bk(kk, ek)
    }

    function Fk(kk, ek, Ck) {
      return (ek = ke(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function ke(kk) {
      var ek = function(kk, ek) {
        if ("object" != tk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != tk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == tk(ek) ? ek : ek + ""
    }
    var ee = function(kk) {
      function ek() {
        var kk;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek);
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        return Fk(kk = Ok(this, ek, [].concat(Xk)), "state", {
          isAnimationFinished: !1
        }), Fk(kk, "handleAnimationEnd", (function() {
          kk.setState({
            isAnimationFinished: !0
          })
        })), Fk(kk, "handleAnimationStart", (function() {
          kk.setState({
            isAnimationFinished: !1
          })
        })), Fk(kk, "id", (0, Mk.K)("recharts-scatter-")), kk
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Bk(kk, ek)
      }(ek, kk), Ck = ek, Xk = [{
        key: "renderSymbolsStatically",
        value: function(kk) {
          var ek = this,
            Ck = this.props,
            Xk = Ck.shape,
            Sk = Ck.activeShape,
            Tk = Ck.activeIndex,
            wk = (0, ck.c)(this.props, !1);
          return kk.map((function(kk, Ck) {
            var Gk = Tk === Ck,
              Vk = Gk ? Sk : Xk,
              Yk = vk(vk({}, wk), kk);
            return ik.createElement(Pk.d, Wk({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === kk || void 0 === kk ? void 0 : kk.cx, "-").concat(null === kk || void 0 === kk ? void 0 : kk.cy, "-").concat(null === kk || void 0 === kk ? void 0 : kk.size, "-").concat(Ck)
            }, (0, Lk.k)(ek.props, kk, Ck), {
              role: "img"
            }), ik.createElement(Ik, Wk({
              option: Vk,
              isActive: Gk,
              key: "symbol-".concat(Ck)
            }, Yk)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.points,
            Xk = ek.isAnimationActive,
            Sk = ek.animationBegin,
            Tk = ek.animationDuration,
            wk = ek.animationEasing,
            Vk = ek.animationId,
            Yk = this.state.prevPoints;
          return ik.createElement(Gk.d, {
            xd: Sk,
            duration: Tk,
            isActive: Xk,
            easing: wk,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Vk),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ek) {
            var Xk = ek.t,
              Sk = Ck.map((function(kk, ek) {
                var Ck = Yk && Yk[ek];
                if (Ck) {
                  var Sk = (0, Mk.v)(Ck.cx, kk.cx),
                    Tk = (0, Mk.v)(Ck.cy, kk.cy),
                    wk = (0, Mk.v)(Ck.size, kk.size);
                  return vk(vk({}, kk), {}, {
                    cx: Sk(Xk),
                    cy: Tk(Xk),
                    size: wk(Xk)
                  })
                }
                var ik = (0, Mk.v)(0, kk.size);
                return vk(vk({}, kk), {}, {
                  size: ik(Xk)
                })
              }));
            return ik.createElement(Pk.d, null, kk.renderSymbolsStatically(Sk))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var kk = this.props,
            ek = kk.points,
            Ck = kk.isAnimationActive,
            Xk = this.state.prevPoints;
          return !(Ck && ek && ek.length) || Xk && uk()(Xk, ek) ? this.renderSymbolsStatically(ek) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var kk = this.props,
            ek = kk.points,
            Ck = kk.xAxis,
            Xk = kk.yAxis,
            Sk = kk.children,
            Tk = (0, ck.f)(Sk, bk.b);
          return Tk ? Tk.map((function(kk, Sk) {
            var Tk = kk.props,
              wk = Tk.direction,
              Gk = Tk.dataKey;
            return ik.cloneElement(kk, {
              key: "".concat(wk, "-").concat(Gk, "-").concat(ek[Sk]),
              data: ek,
              xAxis: Ck,
              yAxis: Xk,
              layout: "x" === wk ? "vertical" : "horizontal",
              dataPointFormatter: function(kk, ek) {
                return {
                  x: kk.cx,
                  y: kk.cy,
                  value: "x" === wk ? +kk.node.x : +kk.node.y,
                  errorVal: (0, jk.cb)(kk, ek)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var kk, ek, Ck = this.props,
            Xk = Ck.points,
            Sk = Ck.line,
            Tk = Ck.lineType,
            wk = Ck.lineJointType,
            Gk = (0, ck.c)(this.props, !1),
            Vk = (0, ck.c)(Sk, !1);
          if ("joint" === Tk) kk = Xk.map((function(kk) {
            return {
              x: kk.cx,
              y: kk.cy
            }
          }));
          else if ("fitting" === Tk) {
            var Yk = (0, Mk.j)(Xk),
              dk = Yk.xmin,
              uk = Yk.xmax,
              Kk = Yk.a,
              Jk = Yk.b,
              xk = function(kk) {
                return Kk * kk + Jk
              };
            kk = [{
              x: dk,
              y: xk(dk)
            }, {
              x: uk,
              y: xk(uk)
            }]
          }
          var Ak = vk(vk(vk({}, Gk), {}, {
            fill: "none",
            stroke: Gk && Gk.fill
          }, Vk), {}, {
            points: kk
          });
          return ek = ik.isValidElement(Sk) ? ik.cloneElement(Sk, Ak) : Qk()(Sk) ? Sk(Ak) : ik.createElement(qk.c, Wk({}, Ak, {
            type: wk
          })), ik.createElement(Pk.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, ek)
        }
      }, {
        key: "render",
        value: function() {
          var kk = this.props,
            ek = kk.hide,
            Ck = kk.points,
            Xk = kk.line,
            Sk = kk.className,
            Tk = kk.xAxis,
            wk = kk.yAxis,
            Gk = kk.left,
            Vk = kk.top,
            dk = kk.width,
            uk = kk.height,
            Kk = kk.id,
            Qk = kk.isAnimationActive;
          if (ek || !Ck || !Ck.length) return null;
          var ck = this.state.isAnimationFinished,
            Ak = (0, Jk.d)("recharts-scatter", Sk),
            yk = Tk && Tk.allowDataOverflow,
            Uk = wk && wk.allowDataOverflow,
            Rk = yk || Uk,
            lk = Yk()(Kk) ? this.id : Kk;
          return ik.createElement(Pk.d, {
            className: Ak,
            clipPath: Rk ? "url(#clipPath-".concat(lk, ")") : null
          }, yk || Uk ? ik.createElement("defs", null, ik.createElement("clipPath", {
            id: "clipPath-".concat(lk)
          }, ik.createElement("rect", {
            x: yk ? Gk : Gk - dk / 2,
            y: Uk ? Vk : Vk - uk / 2,
            width: yk ? dk : 2 * dk,
            height: Uk ? uk : 2 * uk
          }))) : null, Xk && this.renderLine(), this.renderErrorBar(), ik.createElement(Pk.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Qk || ck) && xk.d.renderCallByParent(this.props, Ck))
        }
      }], Sk = [{
        key: "getDerivedStateFromProps",
        value: function(kk, ek) {
          return kk.animationId !== ek.prevAnimationId ? {
            prevAnimationId: kk.animationId,
            curPoints: kk.points,
            prevPoints: ek.curPoints
          } : kk.points !== ek.curPoints ? {
            curPoints: kk.points
          } : null
        }
      }], Xk && mk(Ck.prototype, Xk), Sk && mk(Ck, Sk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Xk, Sk
    }(ik.PureComponent);
    Fk(ee, "displayName", "Scatter"), Fk(ee, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Ak.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), Fk(ee, "getComposedData", (function(kk) {
      var ek = kk.xAxis,
        Ck = kk.yAxis,
        Xk = kk.zAxis,
        Sk = kk.item,
        Tk = kk.displayedData,
        wk = kk.xAxisTicks,
        ik = kk.yAxisTicks,
        Gk = kk.offset,
        Vk = Sk.props.tooltipType,
        dk = (0, ck.f)(Sk.props.children, rk.b),
        uk = Yk()(ek.dataKey) ? Sk.props.dataKey : ek.dataKey,
        Kk = Yk()(Ck.dataKey) ? Sk.props.dataKey : Ck.dataKey,
        Qk = Xk && Xk.dataKey,
        Jk = Xk ? Xk.range : ak.defaultProps.range,
        Pk = Jk && Jk[0],
        xk = ek.scale.bandwidth ? ek.scale.bandwidth() : 0,
        Ak = Ck.scale.bandwidth ? Ck.scale.bandwidth() : 0,
        yk = Tk.map((function(kk, Tk) {
          var Gk = (0, jk.cb)(kk, uk),
            Jk = (0, jk.cb)(kk, Kk),
            ck = !Yk()(Qk) && (0, jk.cb)(kk, Qk) || "-",
            yk = [{
              name: Yk()(ek.dataKey) ? Sk.props.name : ek.name || ek.dataKey,
              unit: ek.unit || "",
              value: Gk,
              payload: kk,
              dataKey: uk,
              type: Vk
            }, {
              name: Yk()(Ck.dataKey) ? Sk.props.name : Ck.name || Ck.dataKey,
              unit: Ck.unit || "",
              value: Jk,
              payload: kk,
              dataKey: Kk,
              type: Vk
            }];
          "-" !== ck && yk.push({
            name: Xk.name || Xk.dataKey,
            unit: Xk.unit || "",
            value: ck,
            payload: kk,
            dataKey: Qk,
            type: Vk
          });
          var Uk = (0, jk.C)({
              axis: ek,
              ticks: wk,
              bandSize: xk,
              entry: kk,
              index: Tk,
              dataKey: uk
            }),
            Rk = (0, jk.C)({
              axis: Ck,
              ticks: ik,
              bandSize: Ak,
              entry: kk,
              index: Tk,
              dataKey: Kk
            }),
            lk = "-" !== ck ? Xk.scale(ck) : Pk,
            pk = Math.sqrt(Math.max(lk, 0) / Math.PI);
          return vk(vk({}, kk), {}, {
            cx: Uk,
            cy: Rk,
            x: Uk - pk,
            y: Rk - pk,
            xAxis: ek,
            yAxis: Ck,
            zAxis: Xk,
            width: 2 * pk,
            height: 2 * pk,
            size: lk,
            node: {
              x: Gk,
              y: Jk,
              z: ck
            },
            tooltipPayload: yk,
            tooltipPosition: {
              x: Uk,
              y: Rk
            },
            payload: kk
          }, dk && dk[Tk] && dk[Tk].props)
        }));
      return vk({
        points: yk
      }, Gk)
    }));
    var Ce = Ck(10220),
      Xe = Ck(10239),
      Se = Ck(10080),
      oe = (0, Xk.d)({
        chartName: "ComposedChart",
        GraphicalChild: [wk.c, Sk.c, Tk.e, ee],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Ce.c
        }, {
          axisType: "yAxis",
          AxisComp: Xe.c
        }, {
          axisType: "zAxis",
          AxisComp: ak
        }],
        formatAxisMap: Se.e
      })
  },
  9309: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => EC
    });
    var Xk = Ck(62),
      Sk = Ck(9269),
      Tk = Ck.n(Sk),
      wk = Ck(9117),
      ik = Ck.n(wk),
      Gk = Ck(9314),
      Vk = Ck.n(Gk),
      Yk = Ck(9055),
      dk = Ck.n(Yk),
      uk = Ck(9359),
      Kk = Ck.n(uk),
      Qk = Ck(8922),
      Jk = Ck.n(Qk),
      Pk = Ck(8914),
      xk = Ck(9774),
      ck = Ck(9782),
      Ak = Ck(9786),
      yk = Ck(9793),
      Uk = Ck(9870),
      Rk = Ck(9944),
      lk = Ck(9949),
      pk = Ck(9273),
      nk = Ck(9979),
      fk = Ck(9964),
      Zk = Ck(9977),
      ak = Ck(9019);

    function qk(kk) {
      return qk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, qk(kk)
    }

    function bk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function rk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? bk(Object(Ck), !0).forEach((function(ek) {
          Mk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : bk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Mk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != qk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != qk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == qk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var jk = ["Webkit", "Moz", "O", "ms"];

    function Lk(kk) {
      return Lk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Lk(kk)
    }

    function zk() {
      return zk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, zk.apply(this, arguments)
    }

    function hk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Dk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? hk(Object(Ck), !0).forEach((function(ek) {
          Hk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : hk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Ek(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, vk(Xk.key), Xk)
      }
    }

    function sk(kk, ek, Ck) {
      return ek = tk(ek),
        function(kk, ek) {
          if (ek && ("object" === Lk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Ik() ? Reflect.construct(ek, Ck || [], tk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Ik() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Ik = function() {
        return !!kk
      })()
    }

    function tk(kk) {
      return tk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, tk(kk)
    }

    function Wk(kk, ek) {
      return Wk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Wk(kk, ek)
    }

    function Hk(kk, ek, Ck) {
      return (ek = vk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function vk(kk) {
      var ek = function(kk, ek) {
        if ("object" != Lk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Lk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Lk(ek) ? ek : ek + ""
    }
    var mk = function(kk) {
        return kk.changedTouches && !!kk.changedTouches.length
      },
      Ok = function(kk) {
        function ek(kk) {
          var Ck;
          return function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, ek), Hk(Ck = sk(this, ek, [kk]), "handleDrag", (function(kk) {
            Ck.leaveTimer && (clearTimeout(Ck.leaveTimer), Ck.leaveTimer = null), Ck.state.isTravellerMoving ? Ck.handleTravellerMove(kk) : Ck.state.isSlideMoving && Ck.handleSlideDrag(kk)
          })), Hk(Ck, "handleTouchMove", (function(kk) {
            null != kk.changedTouches && kk.changedTouches.length > 0 && Ck.handleDrag(kk.changedTouches[0])
          })), Hk(Ck, "handleDragEnd", (function() {
            Ck.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var kk = Ck.props,
                ek = kk.endIndex,
                Xk = kk.onDragEnd,
                Sk = kk.startIndex;
              null === Xk || void 0 === Xk || Xk({
                endIndex: ek,
                startIndex: Sk
              })
            })), Ck.detachDragEndListener()
          })), Hk(Ck, "handleLeaveWrapper", (function() {
            (Ck.state.isTravellerMoving || Ck.state.isSlideMoving) && (Ck.leaveTimer = window.setTimeout(Ck.handleDragEnd, Ck.props.leaveTimeOut))
          })), Hk(Ck, "handleEnterSlideOrTraveller", (function() {
            Ck.setState({
              isTextActive: !0
            })
          })), Hk(Ck, "handleLeaveSlideOrTraveller", (function() {
            Ck.setState({
              isTextActive: !1
            })
          })), Hk(Ck, "handleSlideDragStart", (function(kk) {
            var ek = mk(kk) ? kk.changedTouches[0] : kk;
            Ck.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: ek.pageX
            }), Ck.attachDragEndListener()
          })), Ck.travellerDragStartHandlers = {
            startX: Ck.handleTravellerDragStart.bind(Ck, "startX"),
            endX: Ck.handleTravellerDragStart.bind(Ck, "endX")
          }, Ck.state = {}, Ck
        }
        return function(kk, ek) {
          if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
          kk.prototype = Object.create(ek && ek.prototype, {
            constructor: {
              value: kk,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), ek && Wk(kk, ek)
        }(ek, kk), Ck = ek, Sk = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(kk) {
            var Ck = kk.startX,
              Xk = kk.endX,
              Sk = this.state.scaleValues,
              Tk = this.props,
              wk = Tk.gap,
              ik = Tk.data.length - 1,
              Gk = Math.min(Ck, Xk),
              Vk = Math.max(Ck, Xk),
              Yk = ek.getIndexInRange(Sk, Gk),
              dk = ek.getIndexInRange(Sk, Vk);
            return {
              startIndex: Yk - Yk % wk,
              endIndex: dk === ik ? ik : dk - dk % wk
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(kk) {
            var ek = this.props,
              Ck = ek.data,
              Xk = ek.tickFormatter,
              Sk = ek.dataKey,
              Tk = (0, Zk.cb)(Ck[kk], Sk, kk);
            return ik()(Xk) ? Xk(Tk, kk) : Tk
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
          value: function(kk) {
            var ek = this.state,
              Ck = ek.slideMoveStartX,
              Xk = ek.startX,
              Sk = ek.endX,
              Tk = this.props,
              wk = Tk.x,
              ik = Tk.width,
              Gk = Tk.travellerWidth,
              Vk = Tk.startIndex,
              Yk = Tk.endIndex,
              dk = Tk.onChange,
              uk = kk.pageX - Ck;
            uk > 0 ? uk = Math.min(uk, wk + ik - Gk - Sk, wk + ik - Gk - Xk) : uk < 0 && (uk = Math.max(uk, wk - Xk, wk - Sk));
            var Kk = this.getIndex({
              startX: Xk + uk,
              endX: Sk + uk
            });
            Kk.startIndex === Vk && Kk.endIndex === Yk || !dk || dk(Kk), this.setState({
              startX: Xk + uk,
              endX: Sk + uk,
              slideMoveStartX: kk.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(kk, ek) {
            var Ck = mk(ek) ? ek.changedTouches[0] : ek;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: kk,
              brushMoveStartX: Ck.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(kk) {
            var ek = this.state,
              Ck = ek.brushMoveStartX,
              Xk = ek.movingTravellerId,
              Sk = ek.endX,
              Tk = ek.startX,
              wk = this.state[Xk],
              ik = this.props,
              Gk = ik.x,
              Vk = ik.width,
              Yk = ik.travellerWidth,
              dk = ik.onChange,
              uk = ik.gap,
              Kk = ik.data,
              Qk = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Jk = kk.pageX - Ck;
            Jk > 0 ? Jk = Math.min(Jk, Gk + Vk - Yk - wk) : Jk < 0 && (Jk = Math.max(Jk, Gk - wk)), Qk[Xk] = wk + Jk;
            var Pk = this.getIndex(Qk),
              xk = Pk.startIndex,
              ck = Pk.endIndex;
            this.setState(Hk(Hk({}, Xk, wk + Jk), "brushMoveStartX", kk.pageX), (function() {
              dk && function() {
                var kk = Kk.length - 1;
                return "startX" === Xk && (Sk > Tk ? xk % uk === 0 : ck % uk === 0) || Sk < Tk && ck === kk || "endX" === Xk && (Sk > Tk ? ck % uk === 0 : xk % uk === 0) || Sk > Tk && ck === kk
              }() && dk(Pk)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(kk, ek) {
            var Ck = this,
              Xk = this.state,
              Sk = Xk.scaleValues,
              Tk = Xk.startX,
              wk = Xk.endX,
              ik = this.state[ek],
              Gk = Sk.indexOf(ik);
            if (-1 !== Gk) {
              var Vk = Gk + kk;
              if (!(-1 === Vk || Vk >= Sk.length)) {
                var Yk = Sk[Vk];
                "startX" === ek && Yk >= wk || "endX" === ek && Yk <= Tk || this.setState(Hk({}, ek, Yk), (function() {
                  Ck.props.onChange(Ck.getIndex({
                    startX: Ck.state.startX,
                    endX: Ck.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var kk = this.props,
              ek = kk.x,
              Ck = kk.y,
              Sk = kk.width,
              Tk = kk.height,
              wk = kk.fill,
              ik = kk.stroke;
            return Xk.createElement("rect", {
              stroke: ik,
              fill: wk,
              x: ek,
              y: Ck,
              width: Sk,
              height: Tk
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var kk = this.props,
              ek = kk.x,
              Ck = kk.y,
              Sk = kk.width,
              Tk = kk.height,
              wk = kk.data,
              ik = kk.children,
              Gk = kk.padding,
              Vk = Xk.Children.only(ik);
            return Vk ? Xk.cloneElement(Vk, {
              x: ek,
              y: Ck,
              width: Sk,
              height: Tk,
              margin: Gk,
              compact: !0,
              data: wk
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(kk, Ck) {
            var Sk, Tk, wk = this,
              ik = this.props,
              Gk = ik.y,
              Vk = ik.travellerWidth,
              Yk = ik.height,
              dk = ik.traveller,
              uk = ik.ariaLabel,
              Kk = ik.data,
              Qk = ik.startIndex,
              Jk = ik.endIndex,
              Pk = Math.max(kk, this.props.x),
              xk = Dk(Dk({}, (0, pk.c)(this.props, !1)), {}, {
                x: Pk,
                y: Gk,
                width: Vk,
                height: Yk
              }),
              ck = uk || "Min value: ".concat(null === (Sk = Kk[Qk]) || void 0 === Sk ? void 0 : Sk.name, ", Max value: ").concat(null === (Tk = Kk[Jk]) || void 0 === Tk ? void 0 : Tk.name);
            return Xk.createElement(Ak.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": ck,
              "aria-valuenow": kk,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Ck],
              onTouchStart: this.travellerDragStartHandlers[Ck],
              onKeyDown: function(kk) {
                ["ArrowLeft", "ArrowRight"].includes(kk.key) && (kk.preventDefault(), kk.stopPropagation(), wk.handleTravellerMoveKeyboard("ArrowRight" === kk.key ? 1 : -1, Ck))
              },
              onFocus: function() {
                wk.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                wk.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, ek.renderTraveller(dk, xk))
          }
        }, {
          key: "renderSlide",
          value: function(kk, ek) {
            var Ck = this.props,
              Sk = Ck.y,
              Tk = Ck.height,
              wk = Ck.stroke,
              ik = Ck.travellerWidth,
              Gk = Math.min(kk, ek) + ik,
              Vk = Math.max(Math.abs(ek - kk) - ik, 0);
            return Xk.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: wk,
              fillOpacity: .2,
              x: Gk,
              y: Sk,
              width: Vk,
              height: Tk
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var kk = this.props,
              ek = kk.startIndex,
              Ck = kk.endIndex,
              Sk = kk.y,
              Tk = kk.height,
              wk = kk.travellerWidth,
              ik = kk.stroke,
              Gk = this.state,
              Vk = Gk.startX,
              Yk = Gk.endX,
              dk = {
                pointerEvents: "none",
                fill: ik
              };
            return Xk.createElement(Ak.d, {
              className: "recharts-brush-texts"
            }, Xk.createElement(fk.b, zk({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Vk, Yk) - 5,
              y: Sk + Tk / 2
            }, dk), this.getTextOfTick(ek)), Xk.createElement(fk.b, zk({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Vk, Yk) + wk + 5,
              y: Sk + Tk / 2
            }, dk), this.getTextOfTick(Ck)))
          }
        }, {
          key: "render",
          value: function() {
            var kk = this.props,
              ek = kk.data,
              Ck = kk.className,
              Sk = kk.children,
              Tk = kk.x,
              wk = kk.y,
              ik = kk.width,
              Gk = kk.height,
              Vk = kk.alwaysShowText,
              Yk = this.state,
              dk = Yk.startX,
              uk = Yk.endX,
              Kk = Yk.isTextActive,
              Qk = Yk.isSlideMoving,
              Jk = Yk.isTravellerMoving,
              xk = Yk.isTravellerFocused;
            if (!ek || !ek.length || !(0, ak.A)(Tk) || !(0, ak.A)(wk) || !(0, ak.A)(ik) || !(0, ak.A)(Gk) || ik <= 0 || Gk <= 0) return null;
            var ck = (0, Pk.d)("recharts-brush", Ck),
              yk = 1 === Xk.Children.count(Sk),
              Uk = function(kk, ek) {
                if (!kk) return null;
                var Ck = kk.replace(/(\w)/, (function(kk) {
                    return kk.toUpperCase()
                  })),
                  Xk = jk.reduce((function(kk, Xk) {
                    return rk(rk({}, kk), {}, Mk({}, Xk + Ck, ek))
                  }), {});
                return Xk[kk] = ek, Xk
              }("userSelect", "none");
            return Xk.createElement(Ak.d, {
              className: ck,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Uk
            }, this.renderBackground(), yk && this.renderPanorama(), this.renderSlide(dk, uk), this.renderTravellerLayer(dk, "startX"), this.renderTravellerLayer(uk, "endX"), (Kk || Qk || Jk || xk || Vk) && this.renderText())
          }
        }], Tk = [{
          key: "renderDefaultTraveller",
          value: function(kk) {
            var ek = kk.x,
              Ck = kk.y,
              Sk = kk.width,
              Tk = kk.height,
              wk = kk.stroke,
              ik = Math.floor(Ck + Tk / 2) - 1;
            return Xk.createElement(Xk.Fragment, null, Xk.createElement("rect", {
              x: ek,
              y: Ck,
              width: Sk,
              height: Tk,
              fill: wk,
              stroke: "none"
            }), Xk.createElement("line", {
              x1: ek + 1,
              y1: ik,
              x2: ek + Sk - 1,
              y2: ik,
              fill: "none",
              stroke: "#fff"
            }), Xk.createElement("line", {
              x1: ek + 1,
              y1: ik + 2,
              x2: ek + Sk - 1,
              y2: ik + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(kk, Ck) {
            return Xk.isValidElement(kk) ? Xk.cloneElement(kk, Ck) : ik()(kk) ? kk(Ck) : ek.renderDefaultTraveller(Ck)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(kk, ek) {
            var Ck = kk.data,
              Xk = kk.width,
              Sk = kk.x,
              Tk = kk.travellerWidth,
              wk = kk.updateId,
              ik = kk.startIndex,
              Gk = kk.endIndex;
            if (Ck !== ek.prevData || wk !== ek.prevUpdateId) return Dk({
              prevData: Ck,
              prevTravellerWidth: Tk,
              prevUpdateId: wk,
              prevX: Sk,
              prevWidth: Xk
            }, Ck && Ck.length ? function(kk) {
              var ek = kk.data,
                Ck = kk.startIndex,
                Xk = kk.endIndex,
                Sk = kk.x,
                Tk = kk.width,
                wk = kk.travellerWidth;
              if (!ek || !ek.length) return {};
              var ik = ek.length,
                Gk = (0, nk.f)().domain(Vk()(0, ik)).range([Sk, Sk + Tk - wk]),
                Yk = Gk.domain().map((function(kk) {
                  return Gk(kk)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Gk(Ck),
                endX: Gk(Xk),
                scale: Gk,
                scaleValues: Yk
              }
            }({
              data: Ck,
              width: Xk,
              x: Sk,
              travellerWidth: Tk,
              startIndex: ik,
              endIndex: Gk
            }) : {
              scale: null,
              scaleValues: null
            });
            if (ek.scale && (Xk !== ek.prevWidth || Sk !== ek.prevX || Tk !== ek.prevTravellerWidth)) {
              ek.scale.range([Sk, Sk + Xk - Tk]);
              var Yk = ek.scale.domain().map((function(kk) {
                return ek.scale(kk)
              }));
              return {
                prevData: Ck,
                prevTravellerWidth: Tk,
                prevUpdateId: wk,
                prevX: Sk,
                prevWidth: Xk,
                startX: ek.scale(kk.startIndex),
                endX: ek.scale(kk.endIndex),
                scaleValues: Yk
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(kk, ek) {
            for (var Ck = 0, Xk = kk.length - 1; Xk - Ck > 1;) {
              var Sk = Math.floor((Ck + Xk) / 2);
              kk[Sk] > ek ? Xk = Sk : Ck = Sk
            }
            return ek >= kk[Xk] ? Xk : Ck
          }
        }], Sk && Ek(Ck.prototype, Sk), Tk && Ek(Ck, Tk), Object.defineProperty(Ck, "prototype", {
          writable: !1
        }), Ck;
        var Ck, Sk, Tk
      }(Xk.PureComponent);
    Hk(Ok, "displayName", "Brush"), Hk(Ok, "defaultProps", {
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
    var gk = Ck(9973),
      Nk = Ck(10042),
      Bk = Ck(10057),
      Fk = Ck(10071),
      ke = Ck(10080),
      ee = Ck(9271);

    function Ce() {
      return Ce = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Ce.apply(this, arguments)
    }

    function Xe(kk) {
      return Xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Xe(kk)
    }

    function Se(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function oe(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Se(Object(Ck), !0).forEach((function(ek) {
          Ye(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Se(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Te(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, de(Xk.key), Xk)
      }
    }

    function we(kk, ek, Ck) {
      return ek = Ge(ek),
        function(kk, ek) {
          if (ek && ("object" === Xe(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, ie() ? Reflect.construct(ek, Ck || [], Ge(kk).constructor) : ek.apply(kk, Ck))
    }

    function ie() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (ie = function() {
        return !!kk
      })()
    }

    function Ge(kk) {
      return Ge = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Ge(kk)
    }

    function Ve(kk, ek) {
      return Ve = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Ve(kk, ek)
    }

    function Ye(kk, ek, Ck) {
      return (ek = de(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function de(kk) {
      var ek = function(kk, ek) {
        if ("object" != Xe(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Xe(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Xe(ek) ? ek : ek + ""
    }
    var ue = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), we(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Ve(kk, ek)
      }(ek, kk), Ck = ek, (Sk = [{
        key: "render",
        value: function() {
          var kk = this.props,
            Ck = kk.x,
            Sk = kk.y,
            Tk = kk.r,
            wk = kk.alwaysShow,
            ik = kk.clipPathId,
            Gk = (0, ak.x)(Ck),
            Vk = (0, ak.x)(Sk);
          if ((0, ee.b)(void 0 === wk, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Gk || !Vk) return null;
          var Yk = function(kk) {
            var ek = kk.x,
              Ck = kk.y,
              Xk = kk.xAxis,
              Sk = kk.yAxis,
              Tk = (0, ke.c)({
                x: Xk.scale,
                y: Sk.scale
              }),
              wk = Tk.apply({
                x: ek,
                y: Ck
              }, {
                bandAware: !0
              });
            return (0, Fk.d)(kk, "discard") && !Tk.isInRange(wk) ? null : wk
          }(this.props);
          if (!Yk) return null;
          var dk = Yk.x,
            uk = Yk.y,
            Kk = this.props,
            Qk = Kk.shape,
            Jk = Kk.className,
            xk = oe(oe({
              clipPath: (0, Fk.d)(this.props, "hidden") ? "url(#".concat(ik, ")") : void 0
            }, (0, pk.c)(this.props, !0)), {}, {
              cx: dk,
              cy: uk
            });
          return Xk.createElement(Ak.d, {
            className: (0, Pk.d)("recharts-reference-dot", Jk)
          }, ek.renderDot(Qk, xk), Bk.b.renderCallByParent(this.props, {
            x: dk - Tk,
            y: uk - Tk,
            width: 2 * Tk,
            height: 2 * Tk
          }))
        }
      }]) && Te(Ck.prototype, Sk), Tk && Te(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.Component);
    Ye(ue, "displayName", "ReferenceDot"), Ye(ue, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Ye(ue, "renderDot", (function(kk, ek) {
      return Xk.isValidElement(kk) ? Xk.cloneElement(kk, ek) : ik()(kk) ? kk(ek) : Xk.createElement(Rk.e, Ce({}, ek, {
        cx: ek.cx,
        cy: ek.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Ke = Ck(10165);

    function Qe() {
      return Qe = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Qe.apply(this, arguments)
    }

    function Je(kk) {
      return Je = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Je(kk)
    }

    function Pe(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function xe(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Pe(Object(Ck), !0).forEach((function(ek) {
          le(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Pe(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function ce(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, pe(Xk.key), Xk)
      }
    }

    function Ae(kk, ek, Ck) {
      return ek = Ue(ek),
        function(kk, ek) {
          if (ek && ("object" === Je(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, ye() ? Reflect.construct(ek, Ck || [], Ue(kk).constructor) : ek.apply(kk, Ck))
    }

    function ye() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (ye = function() {
        return !!kk
      })()
    }

    function Ue(kk) {
      return Ue = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Ue(kk)
    }

    function Re(kk, ek) {
      return Re = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Re(kk, ek)
    }

    function le(kk, ek, Ck) {
      return (ek = pe(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function pe(kk) {
      var ek = function(kk, ek) {
        if ("object" != Je(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Je(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Je(ek) ? ek : ek + ""
    }
    var ne = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Ae(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && Re(kk, ek)
      }(ek, kk), Ck = ek, (Sk = [{
        key: "render",
        value: function() {
          var kk = this.props,
            Ck = kk.x1,
            Sk = kk.x2,
            Tk = kk.y1,
            wk = kk.y2,
            ik = kk.className,
            Gk = kk.alwaysShow,
            Vk = kk.clipPathId;
          (0, ee.b)(void 0 === Gk, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Yk = (0, ak.x)(Ck),
            dk = (0, ak.x)(Sk),
            uk = (0, ak.x)(Tk),
            Kk = (0, ak.x)(wk),
            Qk = this.props.shape;
          if (!Yk && !dk && !uk && !Kk && !Qk) return null;
          var Jk = function(kk, ek, Ck, Xk, Sk) {
            var Tk = Sk.x1,
              wk = Sk.x2,
              ik = Sk.y1,
              Gk = Sk.y2,
              Vk = Sk.xAxis,
              Yk = Sk.yAxis;
            if (!Vk || !Yk) return null;
            var dk = (0, ke.c)({
                x: Vk.scale,
                y: Yk.scale
              }),
              uk = {
                x: kk ? dk.x.apply(Tk, {
                  position: "start"
                }) : dk.x.rangeMin,
                y: Ck ? dk.y.apply(ik, {
                  position: "start"
                }) : dk.y.rangeMin
              },
              Kk = {
                x: ek ? dk.x.apply(wk, {
                  position: "end"
                }) : dk.x.rangeMax,
                y: Xk ? dk.y.apply(Gk, {
                  position: "end"
                }) : dk.y.rangeMax
              };
            return !(0, Fk.d)(Sk, "discard") || dk.isInRange(uk) && dk.isInRange(Kk) ? (0, ke.l)(uk, Kk) : null
          }(Yk, dk, uk, Kk, this.props);
          if (!Jk && !Qk) return null;
          var xk = (0, Fk.d)(this.props, "hidden") ? "url(#".concat(Vk, ")") : void 0;
          return Xk.createElement(Ak.d, {
            className: (0, Pk.d)("recharts-reference-area", ik)
          }, ek.renderRect(Qk, xe(xe({
            clipPath: xk
          }, (0, pk.c)(this.props, !0)), Jk)), Bk.b.renderCallByParent(this.props, Jk))
        }
      }]) && ce(Ck.prototype, Sk), Tk && ce(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.Component);

    function fe(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Ze(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Ze(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Ze(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ze(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    le(ne, "displayName", "ReferenceArea"), le(ne, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), le(ne, "renderRect", (function(kk, ek) {
      return Xk.isValidElement(kk) ? Xk.cloneElement(kk, ek) : ik()(kk) ? kk(ek) : Xk.createElement(lk.c, Qe({}, ek, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var ae = function(kk, ek, Ck, Xk, Sk) {
        var Tk = (0, pk.f)(kk, Ke.e),
          wk = (0, pk.f)(kk, ue),
          ik = [].concat(fe(Tk), fe(wk)),
          Gk = (0, pk.f)(kk, ne),
          Vk = "".concat(Xk, "Id"),
          Yk = Xk[0],
          dk = ek;
        if (ik.length && (dk = ik.reduce((function(kk, ek) {
            if (ek.props[Vk] === Ck && (0, Fk.d)(ek.props, "extendDomain") && (0, ak.A)(ek.props[Yk])) {
              var Xk = ek.props[Yk];
              return [Math.min(kk[0], Xk), Math.max(kk[1], Xk)]
            }
            return kk
          }), dk)), Gk.length) {
          var uk = "".concat(Yk, "1"),
            Kk = "".concat(Yk, "2");
          dk = Gk.reduce((function(kk, ek) {
            if (ek.props[Vk] === Ck && (0, Fk.d)(ek.props, "extendDomain") && (0, ak.A)(ek.props[uk]) && (0, ak.A)(ek.props[Kk])) {
              var Xk = ek.props[uk],
                Sk = ek.props[Kk];
              return [Math.min(kk[0], Xk, Sk), Math.max(kk[1], Xk, Sk)]
            }
            return kk
          }), dk)
        }
        return Sk && Sk.length && (dk = Sk.reduce((function(kk, ek) {
          return (0, ak.A)(ek) ? [Math.min(kk[0], ek), Math.max(kk[1], ek)] : kk
        }), dk)), dk
      },
      qe = Ck(10062),
      be = Ck(9292),
      re = Ck(32),
      Me = new(Ck.n(re)()),
      je = "recharts.syncMouseEvents",
      Le = Ck(9299);

    function ze(kk) {
      return ze = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, ze(kk)
    }

    function he(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Ee(Xk.key), Xk)
      }
    }

    function De(kk, ek, Ck) {
      return (ek = Ee(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ee(kk) {
      var ek = function(kk, ek) {
        if ("object" != ze(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != ze(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == ze(ek) ? ek : ek + ""
    }
    var se = function() {
      return kk = function kk() {
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, kk), De(this, "activeIndex", 0), De(this, "coordinateList", []), De(this, "layout", "horizontal")
      }, (ek = [{
        key: "setDetails",
        value: function(kk) {
          var ek, Ck = kk.coordinateList,
            Xk = void 0 === Ck ? null : Ck,
            Sk = kk.container,
            Tk = void 0 === Sk ? null : Sk,
            wk = kk.layout,
            ik = void 0 === wk ? null : wk,
            Gk = kk.offset,
            Vk = void 0 === Gk ? null : Gk,
            Yk = kk.mouseHandlerCallback,
            dk = void 0 === Yk ? null : Yk;
          this.coordinateList = null !== (ek = null !== Xk && void 0 !== Xk ? Xk : this.coordinateList) && void 0 !== ek ? ek : [], this.container = null !== Tk && void 0 !== Tk ? Tk : this.container, this.layout = null !== ik && void 0 !== ik ? ik : this.layout, this.offset = null !== Vk && void 0 !== Vk ? Vk : this.offset, this.mouseHandlerCallback = null !== dk && void 0 !== dk ? dk : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(kk) {
          if (0 !== this.coordinateList.length) switch (kk.key) {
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
        value: function(kk) {
          this.activeIndex = kk
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var kk, ek;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Ck = this.container.getBoundingClientRect(),
              Xk = Ck.x,
              Sk = Ck.y,
              Tk = Ck.height,
              wk = this.coordinateList[this.activeIndex].coordinate,
              ik = (null === (kk = window) || void 0 === kk ? void 0 : kk.scrollX) || 0,
              Gk = (null === (ek = window) || void 0 === ek ? void 0 : ek.scrollY) || 0,
              Vk = Xk + wk + ik,
              Yk = Sk + this.offset.top + Tk / 2 + Gk;
            this.mouseHandlerCallback({
              pageX: Vk,
              pageY: Yk
            })
          }
        }
      }]) && he(kk.prototype, ek), Ck && he(kk, Ck), Object.defineProperty(kk, "prototype", {
        writable: !1
      }), kk;
      var kk, ek, Ck
    }();
    var Ie = Ck(10134),
      te = Ck(10205);

    function We(kk) {
      return We = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, We(kk)
    }
    var He = ["x", "y", "top", "left", "width", "height", "className"];

    function ve() {
      return ve = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, ve.apply(this, arguments)
    }

    function me(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Oe(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != We(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != We(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == We(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function ge(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var Ne = function(kk, ek, Ck, Xk, Sk, Tk) {
        return "M".concat(kk, ",").concat(Sk, "v").concat(Xk, "M").concat(Tk, ",").concat(ek, "h").concat(Ck)
      },
      Be = function(kk) {
        var ek = kk.x,
          Ck = void 0 === ek ? 0 : ek,
          Sk = kk.y,
          Tk = void 0 === Sk ? 0 : Sk,
          wk = kk.top,
          ik = void 0 === wk ? 0 : wk,
          Gk = kk.left,
          Vk = void 0 === Gk ? 0 : Gk,
          Yk = kk.width,
          dk = void 0 === Yk ? 0 : Yk,
          uk = kk.height,
          Kk = void 0 === uk ? 0 : uk,
          Qk = kk.className,
          Jk = function(kk) {
            for (var ek = 1; ek < arguments.length; ek++) {
              var Ck = null != arguments[ek] ? arguments[ek] : {};
              ek % 2 ? me(Object(Ck), !0).forEach((function(ek) {
                Oe(kk, ek, Ck[ek])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : me(Object(Ck)).forEach((function(ek) {
                Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
              }))
            }
            return kk
          }({
            x: Ck,
            y: Tk,
            top: ik,
            left: Vk,
            width: dk,
            height: Kk
          }, ge(kk, He));
        return (0, ak.A)(Ck) && (0, ak.A)(Tk) && (0, ak.A)(dk) && (0, ak.A)(Kk) && (0, ak.A)(ik) && (0, ak.A)(Vk) ? Xk.createElement("path", ve({}, (0, pk.c)(Jk, !0), {
          className: (0, Pk.d)("recharts-cross", Qk),
          d: Ne(Ck, Tk, dk, Kk, ik, Vk)
        })) : null
      };

    function Fe(kk) {
      var ek = kk.cx,
        Ck = kk.cy,
        Xk = kk.radius,
        Sk = kk.startAngle,
        Tk = kk.endAngle;
      return {
        points: [(0, qe.h)(ek, Ck, Xk, Sk), (0, qe.h)(ek, Ck, Xk, Tk)],
        cx: ek,
        cy: Ck,
        radius: Xk,
        startAngle: Sk,
        endAngle: Tk
      }
    }
    var kC = Ck(10156);

    function eC(kk, ek, Ck) {
      var Xk, Sk, Tk, wk;
      if ("horizontal" === kk) Tk = Xk = ek.x, Sk = Ck.top, wk = Ck.top + Ck.height;
      else if ("vertical" === kk) wk = Sk = ek.y, Xk = Ck.left, Tk = Ck.left + Ck.width;
      else if (null != ek.cx && null != ek.cy) {
        if ("centric" !== kk) return Fe(ek);
        var ik = ek.cx,
          Gk = ek.cy,
          Vk = ek.innerRadius,
          Yk = ek.outerRadius,
          dk = ek.angle,
          uk = (0, qe.h)(ik, Gk, Vk, dk),
          Kk = (0, qe.h)(ik, Gk, Yk, dk);
        Xk = uk.x, Sk = uk.y, Tk = Kk.x, wk = Kk.y
      }
      return [{
        x: Xk,
        y: Sk
      }, {
        x: Tk,
        y: wk
      }]
    }

    function CC(kk) {
      return CC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, CC(kk)
    }

    function XC(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function SC(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? XC(Object(Ck), !0).forEach((function(ek) {
          oC(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : XC(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function oC(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != CC(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != CC(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == CC(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function TC(kk) {
      var ek, Ck, Sk, Tk = kk.element,
        wk = kk.tooltipEventType,
        ik = kk.isActive,
        Gk = kk.activeCoordinate,
        Vk = kk.activePayload,
        Yk = kk.offset,
        dk = kk.activeTooltipIndex,
        uk = kk.tooltipAxisBandSize,
        Kk = kk.layout,
        Qk = kk.chartName,
        Jk = null !== (ek = Tk.props.cursor) && void 0 !== ek ? ek : null === (Ck = Tk.type.defaultProps) || void 0 === Ck ? void 0 : Ck.cursor;
      if (!Tk || !Jk || !ik || !Gk || "ScatterChart" !== Qk && "axis" !== wk) return null;
      var xk = te.c;
      if ("ScatterChart" === Qk) Sk = Gk, xk = Be;
      else if ("BarChart" === Qk) Sk = function(kk, ek, Ck, Xk) {
        var Sk = Xk / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === kk ? ek.x - Sk : Ck.left + .5,
          y: "horizontal" === kk ? Ck.top + .5 : ek.y - Sk,
          width: "horizontal" === kk ? Xk : Ck.width - 1,
          height: "horizontal" === kk ? Ck.height - 1 : Xk
        }
      }(Kk, Gk, Yk, uk), xk = lk.c;
      else if ("radial" === Kk) {
        var ck = Fe(Gk),
          Ak = ck.cx,
          yk = ck.cy,
          Uk = ck.radius;
        Sk = {
          cx: Ak,
          cy: yk,
          startAngle: ck.startAngle,
          endAngle: ck.endAngle,
          innerRadius: Uk,
          outerRadius: Uk
        }, xk = kC.b
      } else Sk = {
        points: eC(Kk, Gk, Yk)
      }, xk = te.c;
      var Rk = SC(SC(SC(SC({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Yk), Sk), (0, pk.c)(Jk, !1)), {}, {
        payload: Vk,
        payloadIndex: dk,
        className: (0, Pk.d)("recharts-tooltip-cursor", Jk.className)
      });
      return (0, Xk.isValidElement)(Jk) ? (0, Xk.cloneElement)(Jk, Rk) : (0, Xk.createElement)(xk, Rk)
    }
    var wC = Ck(10178),
      iC = ["item"],
      GC = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function VC(kk) {
      return VC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, VC(kk)
    }

    function YC() {
      return YC = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, YC.apply(this, arguments)
    }

    function dC(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || AC(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uC(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function KC(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, pC(Xk.key), Xk)
      }
    }

    function QC(kk, ek, Ck) {
      return ek = PC(ek),
        function(kk, ek) {
          if (ek && ("object" === VC(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, JC() ? Reflect.construct(ek, Ck || [], PC(kk).constructor) : ek.apply(kk, Ck))
    }

    function JC() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (JC = function() {
        return !!kk
      })()
    }

    function PC(kk) {
      return PC = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, PC(kk)
    }

    function xC(kk, ek) {
      return xC = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, xC(kk, ek)
    }

    function cC(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return yC(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || AC(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AC(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return yC(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? yC(kk, ek) : void 0
      }
    }

    function yC(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function UC(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function RC(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? UC(Object(Ck), !0).forEach((function(ek) {
          lC(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : UC(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function lC(kk, ek, Ck) {
      return (ek = pC(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function pC(kk) {
      var ek = function(kk, ek) {
        if ("object" != VC(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != VC(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == VC(ek) ? ek : ek + ""
    }
    var nC = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      fC = {
        width: "100%",
        height: "100%"
      },
      ZC = {
        x: 0,
        y: 0
      };

    function aC(kk) {
      return kk
    }
    var qC = function(kk, ek) {
      var Ck = ek.graphicalItems,
        Xk = ek.dataStartIndex,
        Sk = ek.dataEndIndex,
        Tk = (null !== Ck && void 0 !== Ck ? Ck : []).reduce((function(kk, ek) {
          var Ck = ek.props.data;
          return Ck && Ck.length ? [].concat(cC(kk), cC(Ck)) : kk
        }), []);
      return Tk.length > 0 ? Tk : kk && kk.length && (0, ak.A)(Xk) && (0, ak.A)(Sk) ? kk.slice(Xk, Sk + 1) : []
    };

    function bC(kk) {
      return "number" === kk ? [0, "auto"] : void 0
    }
    var rC = function(kk, ek, Ck, Xk) {
        var Sk = kk.graphicalItems,
          Tk = kk.tooltipAxis,
          wk = qC(ek, kk);
        return Ck < 0 || !Sk || !Sk.length || Ck >= wk.length ? null : Sk.reduce((function(Sk, ik) {
          var Gk, Vk, Yk = null !== (Gk = ik.props.data) && void 0 !== Gk ? Gk : ek;
          if (Yk && kk.dataStartIndex + kk.dataEndIndex !== 0 && kk.dataEndIndex - kk.dataStartIndex >= Ck && (Yk = Yk.slice(kk.dataStartIndex, kk.dataEndIndex + 1)), Tk.dataKey && !Tk.allowDuplicatedCategory) {
            var dk = void 0 === Yk ? wk : Yk;
            Vk = (0, ak.g)(dk, Tk.dataKey, Xk)
          } else Vk = Yk && Yk[Ck] || wk[Ck];
          return Vk ? [].concat(cC(Sk), [(0, Zk.$)(ik, Vk)]) : Sk
        }), [])
      },
      MC = function(kk, ek, Ck, Xk) {
        var Sk = Xk || {
            x: kk.chartX,
            y: kk.chartY
          },
          Tk = function(kk, ek) {
            return "horizontal" === ek ? kk.x : "vertical" === ek ? kk.y : "centric" === ek ? kk.angle : kk.radius
          }(Sk, Ck),
          wk = kk.orderedTooltipTicks,
          ik = kk.tooltipAxis,
          Gk = kk.tooltipTicks,
          Vk = (0, Zk.d)(Tk, wk, Gk, ik);
        if (Vk >= 0 && Gk) {
          var Yk = Gk[Vk] && Gk[Vk].value,
            dk = rC(kk, ek, Vk, Yk),
            uk = function(kk, ek, Ck, Xk) {
              var Sk = ek.find((function(kk) {
                return kk && kk.index === Ck
              }));
              if (Sk) {
                if ("horizontal" === kk) return {
                  x: Sk.coordinate,
                  y: Xk.y
                };
                if ("vertical" === kk) return {
                  x: Xk.x,
                  y: Sk.coordinate
                };
                if ("centric" === kk) {
                  var Tk = Sk.coordinate,
                    wk = Xk.radius;
                  return RC(RC(RC({}, Xk), (0, qe.h)(Xk.cx, Xk.cy, wk, Tk)), {}, {
                    angle: Tk,
                    radius: wk
                  })
                }
                var ik = Sk.coordinate,
                  Gk = Xk.angle;
                return RC(RC(RC({}, Xk), (0, qe.h)(Xk.cx, Xk.cy, ik, Gk)), {}, {
                  angle: Gk,
                  radius: ik
                })
              }
              return ZC
            }(Ck, wk, Vk, Sk);
          return {
            activeTooltipIndex: Vk,
            activeLabel: Yk,
            activePayload: dk,
            activeCoordinate: uk
          }
        }
        return null
      },
      jC = function(kk, ek) {
        var Ck = ek.axes,
          Xk = ek.graphicalItems,
          Sk = ek.axisType,
          wk = ek.axisIdKey,
          ik = ek.stackGroups,
          Gk = ek.dataStartIndex,
          Yk = ek.dataEndIndex,
          dk = kk.layout,
          uk = kk.children,
          Kk = kk.stackOffset,
          Qk = (0, Zk.fb)(dk, Sk);
        return Ck.reduce((function(ek, Ck) {
          var Jk, Pk = void 0 !== Ck.type.defaultProps ? RC(RC({}, Ck.type.defaultProps), Ck.props) : Ck.props,
            xk = Pk.type,
            ck = Pk.dataKey,
            Ak = Pk.allowDataOverflow,
            yk = Pk.allowDuplicatedCategory,
            Uk = Pk.scale,
            Rk = Pk.ticks,
            lk = Pk.includeHidden,
            pk = Pk[wk];
          if (ek[pk]) return ek;
          var nk, fk, qk, bk = qC(kk.data, {
              graphicalItems: Xk.filter((function(kk) {
                var ek;
                return (wk in kk.props ? kk.props[wk] : null === (ek = kk.type.defaultProps) || void 0 === ek ? void 0 : ek[wk]) === pk
              })),
              dataStartIndex: Gk,
              dataEndIndex: Yk
            }),
            rk = bk.length;
          (function(kk, ek, Ck) {
            if ("number" === Ck && !0 === ek && Array.isArray(kk)) {
              var Xk = null === kk || void 0 === kk ? void 0 : kk[0],
                Sk = null === kk || void 0 === kk ? void 0 : kk[1];
              if (Xk && Sk && (0, ak.A)(Xk) && (0, ak.A)(Sk)) return !0
            }
            return !1
          })(Pk.domain, Ak, xk) && (nk = (0, Zk.mb)(Pk.domain, null, Ak), !Qk || "number" !== xk && "auto" === Uk || (qk = (0, Zk.J)(bk, ck, "category")));
          var Mk = bC(xk);
          if (!nk || 0 === nk.length) {
            var jk, Lk = null !== (jk = Pk.domain) && void 0 !== jk ? jk : Mk;
            if (ck) {
              if (nk = (0, Zk.J)(bk, ck, xk), "category" === xk && Qk) {
                var zk = (0, ak.r)(nk);
                yk && zk ? (fk = nk, nk = Vk()(0, rk)) : yk || (nk = (0, Zk.hb)(Lk, nk, Ck).reduce((function(kk, ek) {
                  return kk.indexOf(ek) >= 0 ? kk : [].concat(cC(kk), [ek])
                }), []))
              } else if ("category" === xk) nk = yk ? nk.filter((function(kk) {
                return "" !== kk && !Tk()(kk)
              })) : (0, Zk.hb)(Lk, nk, Ck).reduce((function(kk, ek) {
                return kk.indexOf(ek) >= 0 || "" === ek || Tk()(ek) ? kk : [].concat(cC(kk), [ek])
              }), []);
              else if ("number" === xk) {
                var hk = (0, Zk.kb)(bk, Xk.filter((function(kk) {
                  var ek, Ck, Xk = wk in kk.props ? kk.props[wk] : null === (ek = kk.type.defaultProps) || void 0 === ek ? void 0 : ek[wk],
                    Sk = "hide" in kk.props ? kk.props.hide : null === (Ck = kk.type.defaultProps) || void 0 === Ck ? void 0 : Ck.hide;
                  return Xk === pk && (lk || !Sk)
                })), ck, Sk, dk);
                hk && (nk = hk)
              }!Qk || "number" !== xk && "auto" === Uk || (qk = (0, Zk.J)(bk, ck, "category"))
            } else nk = Qk ? Vk()(0, rk) : ik && ik[pk] && ik[pk].hasStack && "number" === xk ? "expand" === Kk ? [0, 1] : (0, Zk.Q)(ik[pk].stackGroups, Gk, Yk) : (0, Zk.M)(bk, Xk.filter((function(kk) {
              var ek = wk in kk.props ? kk.props[wk] : kk.type.defaultProps[wk],
                Ck = "hide" in kk.props ? kk.props.hide : kk.type.defaultProps.hide;
              return ek === pk && (lk || !Ck)
            })), xk, dk, !0);
            if ("number" === xk) nk = ae(uk, nk, pk, Sk, Rk), Lk && (nk = (0, Zk.mb)(Lk, nk, Ak));
            else if ("category" === xk && Lk) {
              var Dk = Lk;
              nk.every((function(kk) {
                return Dk.indexOf(kk) >= 0
              })) && (nk = Dk)
            }
          }
          return RC(RC({}, ek), {}, lC({}, pk, RC(RC({}, Pk), {}, {
            axisType: Sk,
            domain: nk,
            categoricalDomain: qk,
            duplicateDomain: fk,
            originalDomain: null !== (Jk = Pk.domain) && void 0 !== Jk ? Jk : Mk,
            isCategorical: Qk,
            layout: dk
          })))
        }), {})
      },
      LC = function(kk, ek) {
        var Ck = ek.axisType,
          Xk = void 0 === Ck ? "xAxis" : Ck,
          Sk = ek.AxisComp,
          Tk = ek.graphicalItems,
          wk = ek.stackGroups,
          ik = ek.dataStartIndex,
          Gk = ek.dataEndIndex,
          Yk = kk.children,
          uk = "".concat(Xk, "Id"),
          Kk = (0, pk.f)(Yk, Sk),
          Qk = {};
        return Kk && Kk.length ? Qk = jC(kk, {
          axes: Kk,
          graphicalItems: Tk,
          axisType: Xk,
          axisIdKey: uk,
          stackGroups: wk,
          dataStartIndex: ik,
          dataEndIndex: Gk
        }) : Tk && Tk.length && (Qk = function(kk, ek) {
          var Ck = ek.graphicalItems,
            Xk = ek.Axis,
            Sk = ek.axisType,
            Tk = ek.axisIdKey,
            wk = ek.stackGroups,
            ik = ek.dataStartIndex,
            Gk = ek.dataEndIndex,
            Yk = kk.layout,
            uk = kk.children,
            Kk = qC(kk.data, {
              graphicalItems: Ck,
              dataStartIndex: ik,
              dataEndIndex: Gk
            }),
            Qk = Kk.length,
            Jk = (0, Zk.fb)(Yk, Sk),
            Pk = -1;
          return Ck.reduce((function(kk, ek) {
            var xk, ck = (void 0 !== ek.type.defaultProps ? RC(RC({}, ek.type.defaultProps), ek.props) : ek.props)[Tk],
              Ak = bC("number");
            return kk[ck] ? kk : (Pk++, Jk ? xk = Vk()(0, Qk) : wk && wk[ck] && wk[ck].hasStack ? (xk = (0, Zk.Q)(wk[ck].stackGroups, ik, Gk), xk = ae(uk, xk, ck, Sk)) : (xk = (0, Zk.mb)(Ak, (0, Zk.M)(Kk, Ck.filter((function(kk) {
              var ek, Ck, Xk = Tk in kk.props ? kk.props[Tk] : null === (ek = kk.type.defaultProps) || void 0 === ek ? void 0 : ek[Tk],
                Sk = "hide" in kk.props ? kk.props.hide : null === (Ck = kk.type.defaultProps) || void 0 === Ck ? void 0 : Ck.hide;
              return Xk === ck && !Sk
            })), "number", Yk), Xk.defaultProps.allowDataOverflow), xk = ae(uk, xk, ck, Sk)), RC(RC({}, kk), {}, lC({}, ck, RC(RC({
              axisType: Sk
            }, Xk.defaultProps), {}, {
              hide: !0,
              orientation: dk()(nC, "".concat(Sk, ".").concat(Pk % 2), null),
              domain: xk,
              originalDomain: Ak,
              isCategorical: Jk,
              layout: Yk
            }))))
          }), {})
        }(kk, {
          Axis: Sk,
          graphicalItems: Tk,
          axisType: Xk,
          axisIdKey: uk,
          stackGroups: wk,
          dataStartIndex: ik,
          dataEndIndex: Gk
        })), Qk
      },
      zC = function(kk) {
        var ek = kk.children,
          Ck = kk.defaultShowTooltip,
          Xk = (0, pk.h)(ek, Ok),
          Sk = 0,
          Tk = 0;
        return kk.data && 0 !== kk.data.length && (Tk = kk.data.length - 1), Xk && Xk.props && (Xk.props.startIndex >= 0 && (Sk = Xk.props.startIndex), Xk.props.endIndex >= 0 && (Tk = Xk.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: Sk,
          dataEndIndex: Tk,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Ck)
        }
      },
      hC = function(kk) {
        return "horizontal" === kk ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === kk ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === kk ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      DC = function(kk, ek) {
        return "xAxis" === ek ? kk[ek].width : "yAxis" === ek ? kk[ek].height : void 0
      },
      EC = function(kk) {
        var ek = kk.chartName,
          Ck = kk.GraphicalChild,
          Sk = kk.defaultTooltipEventType,
          wk = void 0 === Sk ? "axis" : Sk,
          Gk = kk.validateTooltipEventTypes,
          Vk = void 0 === Gk ? ["axis"] : Gk,
          Yk = kk.axisComponents,
          uk = kk.legendContent,
          Qk = kk.formatAxisMap,
          nk = kk.defaultProps,
          fk = function(kk, ek) {
            var Ck = ek.graphicalItems,
              Xk = ek.stackGroups,
              Sk = ek.offset,
              wk = ek.updateId,
              ik = ek.dataStartIndex,
              Gk = ek.dataEndIndex,
              Vk = kk.barSize,
              dk = kk.layout,
              uk = kk.barGap,
              Kk = kk.barCategoryGap,
              Qk = kk.maxBarSize,
              Jk = hC(dk),
              Pk = Jk.numericAxisName,
              ck = Jk.cateAxisName,
              Ak = function(kk) {
                return !(!kk || !kk.length) && kk.some((function(kk) {
                  var ek = (0, pk.k)(kk && kk.type);
                  return ek && ek.indexOf("Bar") >= 0
                }))
              }(Ck),
              yk = [];
            return Ck.forEach((function(Ck, Jk) {
              var Uk = qC(kk.data, {
                  graphicalItems: [Ck],
                  dataStartIndex: ik,
                  dataEndIndex: Gk
                }),
                Rk = void 0 !== Ck.type.defaultProps ? RC(RC({}, Ck.type.defaultProps), Ck.props) : Ck.props,
                lk = Rk.dataKey,
                nk = Rk.maxBarSize,
                fk = Rk["".concat(Pk, "Id")],
                ak = Rk["".concat(ck, "Id")],
                qk = Yk.reduce((function(kk, Ck) {
                  var Xk = ek["".concat(Ck.axisType, "Map")],
                    Sk = Rk["".concat(Ck.axisType, "Id")];
                  Xk && Xk[Sk] || "zAxis" === Ck.axisType || (0, xk.e)(!1);
                  var Tk = Xk[Sk];
                  return RC(RC({}, kk), {}, lC(lC({}, Ck.axisType, Tk), "".concat(Ck.axisType, "Ticks"), (0, Zk.Z)(Tk)))
                }), {}),
                bk = qk[ck],
                rk = qk["".concat(ck, "Ticks")],
                Mk = Xk && Xk[fk] && Xk[fk].hasStack && (0, Zk.Y)(Ck, Xk[fk].stackGroups),
                jk = (0, pk.k)(Ck.type).indexOf("Bar") >= 0,
                Lk = (0, Zk.m)(bk, rk),
                zk = [],
                hk = Ak && (0, Zk.u)({
                  barSize: Vk,
                  stackGroups: Xk,
                  totalSize: DC(qk, ck)
                });
              if (jk) {
                var Dk, Ek, sk = Tk()(nk) ? Qk : nk,
                  Ik = null !== (Dk = null !== (Ek = (0, Zk.m)(bk, rk, !0)) && void 0 !== Ek ? Ek : sk) && void 0 !== Dk ? Dk : 0;
                zk = (0, Zk.q)({
                  barGap: uk,
                  barCategoryGap: Kk,
                  bandSize: Ik !== Lk ? Ik : Lk,
                  sizeList: hk[ak],
                  maxBarSize: sk
                }), Ik !== Lk && (zk = zk.map((function(kk) {
                  return RC(RC({}, kk), {}, {
                    position: RC(RC({}, kk.position), {}, {
                      offset: kk.position.offset - Ik / 2
                    })
                  })
                })))
              }
              var tk = Ck && Ck.type && Ck.type.getComposedData;
              tk && yk.push({
                props: RC(RC({}, tk(RC(RC({}, qk), {}, {
                  displayedData: Uk,
                  props: kk,
                  dataKey: lk,
                  item: Ck,
                  bandSize: Lk,
                  barPosition: zk,
                  offset: Sk,
                  stackedData: Mk,
                  layout: dk,
                  dataStartIndex: ik,
                  dataEndIndex: Gk
                }))), {}, lC(lC(lC({
                  key: Ck.key || "item-".concat(Jk)
                }, Pk, qk[Pk]), ck, qk[ck]), "animationId", wk)),
                childIndex: (0, pk.x)(Ck, kk.children),
                item: Ck
              })
            })), yk
          },
          qk = function(kk, Xk) {
            var Sk = kk.props,
              Tk = kk.dataStartIndex,
              wk = kk.dataEndIndex,
              ik = kk.updateId;
            if (!(0, pk.E)({
                props: Sk
              })) return null;
            var Gk = Sk.children,
              Vk = Sk.layout,
              uk = Sk.stackOffset,
              Jk = Sk.data,
              Pk = Sk.reverseStackOrder,
              xk = hC(Vk),
              ck = xk.numericAxisName,
              Ak = xk.cateAxisName,
              yk = (0, pk.f)(Gk, Ck),
              Rk = (0, Zk.X)(Jk, yk, "".concat(ck, "Id"), "".concat(Ak, "Id"), uk, Pk),
              lk = Yk.reduce((function(kk, ek) {
                var Ck = "".concat(ek.axisType, "Map");
                return RC(RC({}, kk), {}, lC({}, Ck, LC(Sk, RC(RC({}, ek), {}, {
                  graphicalItems: yk,
                  stackGroups: ek.axisType === ck && Rk,
                  dataStartIndex: Tk,
                  dataEndIndex: wk
                }))))
              }), {}),
              nk = function(kk, ek) {
                var Ck = kk.props,
                  Xk = kk.graphicalItems,
                  Sk = kk.xAxisMap,
                  Tk = void 0 === Sk ? {} : Sk,
                  wk = kk.yAxisMap,
                  ik = void 0 === wk ? {} : wk,
                  Gk = Ck.width,
                  Vk = Ck.height,
                  Yk = Ck.children,
                  uk = Ck.margin || {},
                  Kk = (0, pk.h)(Yk, Ok),
                  Qk = (0, pk.h)(Yk, Uk.e),
                  Jk = Object.keys(ik).reduce((function(kk, ek) {
                    var Ck = ik[ek],
                      Xk = Ck.orientation;
                    return Ck.mirror || Ck.hide ? kk : RC(RC({}, kk), {}, lC({}, Xk, kk[Xk] + Ck.width))
                  }), {
                    left: uk.left || 0,
                    right: uk.right || 0
                  }),
                  Pk = Object.keys(Tk).reduce((function(kk, ek) {
                    var Ck = Tk[ek],
                      Xk = Ck.orientation;
                    return Ck.mirror || Ck.hide ? kk : RC(RC({}, kk), {}, lC({}, Xk, dk()(kk, "".concat(Xk)) + Ck.height))
                  }), {
                    top: uk.top || 0,
                    bottom: uk.bottom || 0
                  }),
                  xk = RC(RC({}, Pk), Jk),
                  ck = xk.bottom;
                Kk && (xk.bottom += Kk.props.height || Ok.defaultProps.height), Qk && ek && (xk = (0, Zk.c)(xk, Xk, Ck, ek));
                var Ak = Gk - xk.left - xk.right,
                  yk = Vk - xk.top - xk.bottom;
                return RC(RC({
                  brushBottom: ck
                }, xk), {}, {
                  width: Math.max(Ak, 0),
                  height: Math.max(yk, 0)
                })
              }(RC(RC({}, lk), {}, {
                props: Sk,
                graphicalItems: yk
              }), null === Xk || void 0 === Xk ? void 0 : Xk.legendBBox);
            Object.keys(lk).forEach((function(kk) {
              lk[kk] = Qk(Sk, lk[kk], nk, kk.replace("Map", ""), ek)
            }));
            var qk = function(kk) {
                var ek = (0, ak.i)(kk),
                  Ck = (0, Zk.Z)(ek, !1, !0);
                return {
                  tooltipTicks: Ck,
                  orderedTooltipTicks: Kk()(Ck, (function(kk) {
                    return kk.coordinate
                  })),
                  tooltipAxis: ek,
                  tooltipAxisBandSize: (0, Zk.m)(ek, Ck)
                }
              }(lk["".concat(Ak, "Map")]),
              bk = fk(Sk, RC(RC({}, lk), {}, {
                dataStartIndex: Tk,
                dataEndIndex: wk,
                updateId: ik,
                graphicalItems: yk,
                stackGroups: Rk,
                offset: nk
              }));
            return RC(RC({
              formattedGraphicalItems: bk,
              graphicalItems: yk,
              offset: nk,
              stackGroups: Rk
            }, qk), lk)
          },
          bk = function(kk) {
            function Ck(kk) {
              var Sk, wk, Gk;
              return function(kk, ek) {
                if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
              }(this, Ck), lC(Gk = QC(this, Ck, [kk]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), lC(Gk, "accessibilityManager", new se), lC(Gk, "handleLegendBBoxUpdate", (function(kk) {
                if (kk) {
                  var ek = Gk.state,
                    Ck = ek.dataStartIndex,
                    Xk = ek.dataEndIndex,
                    Sk = ek.updateId;
                  Gk.setState(RC({
                    legendBBox: kk
                  }, qk({
                    props: Gk.props,
                    dataStartIndex: Ck,
                    dataEndIndex: Xk,
                    updateId: Sk
                  }, RC(RC({}, Gk.state), {}, {
                    legendBBox: kk
                  }))))
                }
              })), lC(Gk, "handleReceiveSyncEvent", (function(kk, ek, Ck) {
                if (Gk.props.syncId === kk) {
                  if (Ck === Gk.eventEmitterSymbol && "function" !== typeof Gk.props.syncMethod) return;
                  Gk.applySyncEvent(ek)
                }
              })), lC(Gk, "handleBrushChange", (function(kk) {
                var ek = kk.startIndex,
                  Ck = kk.endIndex;
                if (ek !== Gk.state.dataStartIndex || Ck !== Gk.state.dataEndIndex) {
                  var Xk = Gk.state.updateId;
                  Gk.setState((function() {
                    return RC({
                      dataStartIndex: ek,
                      dataEndIndex: Ck
                    }, qk({
                      props: Gk.props,
                      dataStartIndex: ek,
                      dataEndIndex: Ck,
                      updateId: Xk
                    }, Gk.state))
                  })), Gk.triggerSyncEvent({
                    dataStartIndex: ek,
                    dataEndIndex: Ck
                  })
                }
              })), lC(Gk, "handleMouseEnter", (function(kk) {
                var ek = Gk.getMouseInfo(kk);
                if (ek) {
                  var Ck = RC(RC({}, ek), {}, {
                    isTooltipActive: !0
                  });
                  Gk.setState(Ck), Gk.triggerSyncEvent(Ck);
                  var Xk = Gk.props.onMouseEnter;
                  ik()(Xk) && Xk(Ck, kk)
                }
              })), lC(Gk, "triggeredAfterMouseMove", (function(kk) {
                var ek = Gk.getMouseInfo(kk),
                  Ck = ek ? RC(RC({}, ek), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Gk.setState(Ck), Gk.triggerSyncEvent(Ck);
                var Xk = Gk.props.onMouseMove;
                ik()(Xk) && Xk(Ck, kk)
              })), lC(Gk, "handleItemMouseEnter", (function(kk) {
                Gk.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: kk,
                    activePayload: kk.tooltipPayload,
                    activeCoordinate: kk.tooltipPosition || {
                      x: kk.cx,
                      y: kk.cy
                    }
                  }
                }))
              })), lC(Gk, "handleItemMouseLeave", (function() {
                Gk.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), lC(Gk, "handleMouseMove", (function(kk) {
                kk.persist(), Gk.throttleTriggeredAfterMouseMove(kk)
              })), lC(Gk, "handleMouseLeave", (function(kk) {
                Gk.throttleTriggeredAfterMouseMove.cancel();
                var ek = {
                  isTooltipActive: !1
                };
                Gk.setState(ek), Gk.triggerSyncEvent(ek);
                var Ck = Gk.props.onMouseLeave;
                ik()(Ck) && Ck(ek, kk)
              })), lC(Gk, "handleOuterEvent", (function(kk) {
                var ek, Ck = (0, pk.o)(kk),
                  Xk = dk()(Gk.props, "".concat(Ck));
                Ck && ik()(Xk) && Xk(null !== (ek = /.*touch.*/i.test(Ck) ? Gk.getMouseInfo(kk.changedTouches[0]) : Gk.getMouseInfo(kk)) && void 0 !== ek ? ek : {}, kk)
              })), lC(Gk, "handleClick", (function(kk) {
                var ek = Gk.getMouseInfo(kk);
                if (ek) {
                  var Ck = RC(RC({}, ek), {}, {
                    isTooltipActive: !0
                  });
                  Gk.setState(Ck), Gk.triggerSyncEvent(Ck);
                  var Xk = Gk.props.onClick;
                  ik()(Xk) && Xk(Ck, kk)
                }
              })), lC(Gk, "handleMouseDown", (function(kk) {
                var ek = Gk.props.onMouseDown;
                ik()(ek) && ek(Gk.getMouseInfo(kk), kk)
              })), lC(Gk, "handleMouseUp", (function(kk) {
                var ek = Gk.props.onMouseUp;
                ik()(ek) && ek(Gk.getMouseInfo(kk), kk)
              })), lC(Gk, "handleTouchMove", (function(kk) {
                null != kk.changedTouches && kk.changedTouches.length > 0 && Gk.throttleTriggeredAfterMouseMove(kk.changedTouches[0])
              })), lC(Gk, "handleTouchStart", (function(kk) {
                null != kk.changedTouches && kk.changedTouches.length > 0 && Gk.handleMouseDown(kk.changedTouches[0])
              })), lC(Gk, "handleTouchEnd", (function(kk) {
                null != kk.changedTouches && kk.changedTouches.length > 0 && Gk.handleMouseUp(kk.changedTouches[0])
              })), lC(Gk, "handleDoubleClick", (function(kk) {
                var ek = Gk.props.onDoubleClick;
                ik()(ek) && ek(Gk.getMouseInfo(kk), kk)
              })), lC(Gk, "handleContextMenu", (function(kk) {
                var ek = Gk.props.onContextMenu;
                ik()(ek) && ek(Gk.getMouseInfo(kk), kk)
              })), lC(Gk, "triggerSyncEvent", (function(kk) {
                void 0 !== Gk.props.syncId && Me.emit(je, Gk.props.syncId, kk, Gk.eventEmitterSymbol)
              })), lC(Gk, "applySyncEvent", (function(kk) {
                var ek = Gk.props,
                  Ck = ek.layout,
                  Xk = ek.syncMethod,
                  Sk = Gk.state.updateId,
                  Tk = kk.dataStartIndex,
                  wk = kk.dataEndIndex;
                if (void 0 !== kk.dataStartIndex || void 0 !== kk.dataEndIndex) Gk.setState(RC({
                  dataStartIndex: Tk,
                  dataEndIndex: wk
                }, qk({
                  props: Gk.props,
                  dataStartIndex: Tk,
                  dataEndIndex: wk,
                  updateId: Sk
                }, Gk.state)));
                else if (void 0 !== kk.activeTooltipIndex) {
                  var ik = kk.chartX,
                    Vk = kk.chartY,
                    Yk = kk.activeTooltipIndex,
                    dk = Gk.state,
                    uk = dk.offset,
                    Kk = dk.tooltipTicks;
                  if (!uk) return;
                  if ("function" === typeof Xk) Yk = Xk(Kk, kk);
                  else if ("value" === Xk) {
                    Yk = -1;
                    for (var Qk = 0; Qk < Kk.length; Qk++)
                      if (Kk[Qk].value === kk.activeLabel) {
                        Yk = Qk;
                        break
                      }
                  }
                  var Jk = RC(RC({}, uk), {}, {
                      x: uk.left,
                      y: uk.top
                    }),
                    Pk = Math.min(ik, Jk.x + Jk.width),
                    xk = Math.min(Vk, Jk.y + Jk.height),
                    ck = Kk[Yk] && Kk[Yk].value,
                    Ak = rC(Gk.state, Gk.props.data, Yk),
                    yk = Kk[Yk] ? {
                      x: "horizontal" === Ck ? Kk[Yk].coordinate : Pk,
                      y: "horizontal" === Ck ? xk : Kk[Yk].coordinate
                    } : ZC;
                  Gk.setState(RC(RC({}, kk), {}, {
                    activeLabel: ck,
                    activeCoordinate: yk,
                    activePayload: Ak,
                    activeTooltipIndex: Yk
                  }))
                } else Gk.setState(kk)
              })), lC(Gk, "renderCursor", (function(kk) {
                var Ck, Sk = Gk.state,
                  Tk = Sk.isTooltipActive,
                  wk = Sk.activeCoordinate,
                  ik = Sk.activePayload,
                  Vk = Sk.offset,
                  Yk = Sk.activeTooltipIndex,
                  dk = Sk.tooltipAxisBandSize,
                  uk = Gk.getTooltipEventType(),
                  Kk = null !== (Ck = kk.props.active) && void 0 !== Ck ? Ck : Tk,
                  Qk = Gk.props.layout,
                  Jk = kk.key || "_recharts-cursor";
                return Xk.createElement(TC, {
                  key: Jk,
                  activeCoordinate: wk,
                  activePayload: ik,
                  activeTooltipIndex: Yk,
                  chartName: ek,
                  element: kk,
                  isActive: Kk,
                  layout: Qk,
                  offset: Vk,
                  tooltipAxisBandSize: dk,
                  tooltipEventType: uk
                })
              })), lC(Gk, "renderPolarAxis", (function(kk, ek, Ck) {
                var Sk = dk()(kk, "type.axisType"),
                  Tk = dk()(Gk.state, "".concat(Sk, "Map")),
                  wk = kk.type.defaultProps,
                  ik = void 0 !== wk ? RC(RC({}, wk), kk.props) : kk.props,
                  Vk = Tk && Tk[ik["".concat(Sk, "Id")]];
                return (0, Xk.cloneElement)(kk, RC(RC({}, Vk), {}, {
                  className: (0, Pk.d)(Sk, Vk.className),
                  key: kk.key || "".concat(ek, "-").concat(Ck),
                  ticks: (0, Zk.Z)(Vk, !0)
                }))
              })), lC(Gk, "renderPolarGrid", (function(kk) {
                var ek = kk.props,
                  Ck = ek.radialLines,
                  Sk = ek.polarAngles,
                  Tk = ek.polarRadius,
                  wk = Gk.state,
                  ik = wk.radiusAxisMap,
                  Vk = wk.angleAxisMap,
                  Yk = (0, ak.i)(ik),
                  dk = (0, ak.i)(Vk),
                  uk = dk.cx,
                  Kk = dk.cy,
                  Qk = dk.innerRadius,
                  Jk = dk.outerRadius;
                return (0, Xk.cloneElement)(kk, {
                  polarAngles: Array.isArray(Sk) ? Sk : (0, Zk.Z)(dk, !0).map((function(kk) {
                    return kk.coordinate
                  })),
                  polarRadius: Array.isArray(Tk) ? Tk : (0, Zk.Z)(Yk, !0).map((function(kk) {
                    return kk.coordinate
                  })),
                  cx: uk,
                  cy: Kk,
                  innerRadius: Qk,
                  outerRadius: Jk,
                  key: kk.key || "polar-grid",
                  radialLines: Ck
                })
              })), lC(Gk, "renderLegend", (function() {
                var kk = Gk.state.formattedGraphicalItems,
                  ek = Gk.props,
                  Ck = ek.children,
                  Sk = ek.width,
                  Tk = ek.height,
                  wk = Gk.props.margin || {},
                  ik = Sk - (wk.left || 0) - (wk.right || 0),
                  Vk = (0, Nk.d)({
                    children: Ck,
                    formattedGraphicalItems: kk,
                    legendWidth: ik,
                    legendContent: uk
                  });
                if (!Vk) return null;
                var Yk = Vk.item,
                  dk = uC(Vk, iC);
                return (0, Xk.cloneElement)(Yk, RC(RC({}, dk), {}, {
                  chartWidth: Sk,
                  chartHeight: Tk,
                  margin: wk,
                  onBBoxUpdate: Gk.handleLegendBBoxUpdate
                }))
              })), lC(Gk, "renderTooltip", (function() {
                var kk, ek = Gk.props,
                  Ck = ek.children,
                  Sk = ek.accessibilityLayer,
                  Tk = (0, pk.h)(Ck, yk.c);
                if (!Tk) return null;
                var wk = Gk.state,
                  ik = wk.isTooltipActive,
                  Vk = wk.activeCoordinate,
                  Yk = wk.activePayload,
                  dk = wk.activeLabel,
                  uk = wk.offset,
                  Kk = null !== (kk = Tk.props.active) && void 0 !== kk ? kk : ik;
                return (0, Xk.cloneElement)(Tk, {
                  viewBox: RC(RC({}, uk), {}, {
                    x: uk.left,
                    y: uk.top
                  }),
                  active: Kk,
                  label: dk,
                  payload: Kk ? Yk : [],
                  coordinate: Vk,
                  accessibilityLayer: Sk
                })
              })), lC(Gk, "renderBrush", (function(kk) {
                var ek = Gk.props,
                  Ck = ek.margin,
                  Sk = ek.data,
                  Tk = Gk.state,
                  wk = Tk.offset,
                  ik = Tk.dataStartIndex,
                  Vk = Tk.dataEndIndex,
                  Yk = Tk.updateId;
                return (0, Xk.cloneElement)(kk, {
                  key: kk.key || "_recharts-brush",
                  onChange: (0, Zk.i)(Gk.handleBrushChange, kk.props.onChange),
                  data: Sk,
                  x: (0, ak.A)(kk.props.x) ? kk.props.x : wk.left,
                  y: (0, ak.A)(kk.props.y) ? kk.props.y : wk.top + wk.height + wk.brushBottom - (Ck.bottom || 0),
                  width: (0, ak.A)(kk.props.width) ? kk.props.width : wk.width,
                  startIndex: ik,
                  endIndex: Vk,
                  updateId: "brush-".concat(Yk)
                })
              })), lC(Gk, "renderReferenceElement", (function(kk, ek, Ck) {
                if (!kk) return null;
                var Sk = Gk.clipPathId,
                  Tk = Gk.state,
                  wk = Tk.xAxisMap,
                  ik = Tk.yAxisMap,
                  Vk = Tk.offset,
                  Yk = kk.type.defaultProps || {},
                  dk = kk.props,
                  uk = dk.xAxisId,
                  Kk = void 0 === uk ? Yk.xAxisId : uk,
                  Qk = dk.yAxisId,
                  Jk = void 0 === Qk ? Yk.yAxisId : Qk;
                return (0, Xk.cloneElement)(kk, {
                  key: kk.key || "".concat(ek, "-").concat(Ck),
                  xAxis: wk[Kk],
                  yAxis: ik[Jk],
                  viewBox: {
                    x: Vk.left,
                    y: Vk.top,
                    width: Vk.width,
                    height: Vk.height
                  },
                  clipPathId: Sk
                })
              })), lC(Gk, "renderActivePoints", (function(kk) {
                var ek = kk.item,
                  Xk = kk.activePoint,
                  Sk = kk.basePoint,
                  Tk = kk.childIndex,
                  wk = kk.isRange,
                  ik = [],
                  Gk = ek.props.key,
                  Vk = void 0 !== ek.item.type.defaultProps ? RC(RC({}, ek.item.type.defaultProps), ek.item.props) : ek.item.props,
                  Yk = Vk.activeDot,
                  dk = RC(RC({
                    index: Tk,
                    dataKey: Vk.dataKey,
                    cx: Xk.x,
                    cy: Xk.y,
                    r: 4,
                    fill: (0, Zk.U)(ek.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: Xk.payload,
                    value: Xk.value
                  }, (0, pk.c)(Yk, !1)), (0, Le.h)(Yk));
                return ik.push(Ck.renderActiveDot(Yk, dk, "".concat(Gk, "-activePoint-").concat(Tk))), Sk ? ik.push(Ck.renderActiveDot(Yk, RC(RC({}, dk), {}, {
                  cx: Sk.x,
                  cy: Sk.y
                }), "".concat(Gk, "-basePoint-").concat(Tk))) : wk && ik.push(null), ik
              })), lC(Gk, "renderGraphicChild", (function(kk, ek, Ck) {
                var Sk = Gk.filterFormatItem(kk, ek, Ck);
                if (!Sk) return null;
                var wk = Gk.getTooltipEventType(),
                  ik = Gk.state,
                  Vk = ik.isTooltipActive,
                  Yk = ik.tooltipAxis,
                  dk = ik.activeTooltipIndex,
                  uk = ik.activeLabel,
                  Kk = Gk.props.children,
                  Qk = (0, pk.h)(Kk, yk.c),
                  Jk = Sk.props,
                  Pk = Jk.points,
                  xk = Jk.isRange,
                  ck = Jk.baseLine,
                  Ak = void 0 !== Sk.item.type.defaultProps ? RC(RC({}, Sk.item.type.defaultProps), Sk.item.props) : Sk.item.props,
                  Uk = Ak.activeDot,
                  Rk = Ak.hide,
                  lk = Ak.activeBar,
                  nk = Ak.activeShape,
                  fk = Boolean(!Rk && Vk && Qk && (Uk || lk || nk)),
                  qk = {};
                "axis" !== wk && Qk && "click" === Qk.props.trigger ? qk = {
                  onClick: (0, Zk.i)(Gk.handleItemMouseEnter, kk.props.onClick)
                } : "axis" !== wk && (qk = {
                  onMouseLeave: (0, Zk.i)(Gk.handleItemMouseLeave, kk.props.onMouseLeave),
                  onMouseEnter: (0, Zk.i)(Gk.handleItemMouseEnter, kk.props.onMouseEnter)
                });
                var bk = (0, Xk.cloneElement)(kk, RC(RC({}, Sk.props), qk));
                if (fk) {
                  if (!(dk >= 0)) {
                    var rk, Mk = (null !== (rk = Gk.getItemByXY(Gk.state.activeCoordinate)) && void 0 !== rk ? rk : {
                        graphicalItem: bk
                      }).graphicalItem,
                      jk = Mk.item,
                      Lk = void 0 === jk ? kk : jk,
                      zk = Mk.childIndex,
                      hk = RC(RC(RC({}, Sk.props), qk), {}, {
                        activeIndex: zk
                      });
                    return [(0, Xk.cloneElement)(Lk, hk), null, null]
                  }
                  var Dk, Ek;
                  if (Yk.dataKey && !Yk.allowDuplicatedCategory) {
                    var sk = "function" === typeof Yk.dataKey ? function(kk) {
                      return "function" === typeof Yk.dataKey ? Yk.dataKey(kk.payload) : null
                    } : "payload.".concat(Yk.dataKey.toString());
                    Dk = (0, ak.g)(Pk, sk, uk), Ek = xk && ck && (0, ak.g)(ck, sk, uk)
                  } else Dk = null === Pk || void 0 === Pk ? void 0 : Pk[dk], Ek = xk && ck && ck[dk];
                  if (nk || lk) {
                    var Ik = void 0 !== kk.props.activeIndex ? kk.props.activeIndex : dk;
                    return [(0, Xk.cloneElement)(kk, RC(RC(RC({}, Sk.props), qk), {}, {
                      activeIndex: Ik
                    })), null, null]
                  }
                  if (!Tk()(Dk)) return [bk].concat(cC(Gk.renderActivePoints({
                    item: Sk,
                    activePoint: Dk,
                    basePoint: Ek,
                    childIndex: dk,
                    isRange: xk
                  })))
                }
                return xk ? [bk, null, null] : [bk, null]
              })), lC(Gk, "renderCustomized", (function(kk, ek, Ck) {
                return (0, Xk.cloneElement)(kk, RC(RC({
                  key: "recharts-customized-".concat(Ck)
                }, Gk.props), Gk.state))
              })), lC(Gk, "renderMap", {
                CartesianGrid: {
                  handler: aC,
                  once: !0
                },
                ReferenceArea: {
                  handler: Gk.renderReferenceElement
                },
                ReferenceLine: {
                  handler: aC
                },
                ReferenceDot: {
                  handler: Gk.renderReferenceElement
                },
                XAxis: {
                  handler: aC
                },
                YAxis: {
                  handler: aC
                },
                Brush: {
                  handler: Gk.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Gk.renderGraphicChild
                },
                Line: {
                  handler: Gk.renderGraphicChild
                },
                Area: {
                  handler: Gk.renderGraphicChild
                },
                Radar: {
                  handler: Gk.renderGraphicChild
                },
                RadialBar: {
                  handler: Gk.renderGraphicChild
                },
                Scatter: {
                  handler: Gk.renderGraphicChild
                },
                Pie: {
                  handler: Gk.renderGraphicChild
                },
                Funnel: {
                  handler: Gk.renderGraphicChild
                },
                Tooltip: {
                  handler: Gk.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Gk.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Gk.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Gk.renderPolarAxis
                },
                Customized: {
                  handler: Gk.renderCustomized
                }
              }), Gk.clipPathId = "".concat(null !== (Sk = kk.id) && void 0 !== Sk ? Sk : (0, ak.K)("recharts"), "-clip"), Gk.throttleTriggeredAfterMouseMove = Jk()(Gk.triggeredAfterMouseMove, null !== (wk = kk.throttleDelay) && void 0 !== wk ? wk : 1e3 / 60), Gk.state = {}, Gk
            }
            return function(kk, ek) {
              if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
              kk.prototype = Object.create(ek && ek.prototype, {
                constructor: {
                  value: kk,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(kk, "prototype", {
                writable: !1
              }), ek && xC(kk, ek)
            }(Ck, kk), Sk = Ck, Gk = [{
              key: "componentDidMount",
              value: function() {
                var kk, ek;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (kk = this.props.margin.left) && void 0 !== kk ? kk : 0,
                    top: null !== (ek = this.props.margin.top) && void 0 !== ek ? ek : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var kk = this.props,
                  ek = kk.children,
                  Ck = kk.data,
                  Xk = kk.height,
                  Sk = kk.layout,
                  Tk = (0, pk.h)(ek, yk.c);
                if (Tk) {
                  var wk = Tk.props.defaultIndex;
                  if (!("number" !== typeof wk || wk < 0 || wk > this.state.tooltipTicks.length - 1)) {
                    var ik = this.state.tooltipTicks[wk] && this.state.tooltipTicks[wk].value,
                      Gk = rC(this.state, Ck, wk, ik),
                      Vk = this.state.tooltipTicks[wk].coordinate,
                      Yk = (this.state.offset.top + Xk) / 2,
                      dk = "horizontal" === Sk ? {
                        x: Vk,
                        y: Yk
                      } : {
                        y: Vk,
                        x: Yk
                      },
                      uk = this.state.formattedGraphicalItems.find((function(kk) {
                        return "Scatter" === kk.item.type.name
                      }));
                    uk && (dk = RC(RC({}, dk), uk.props.points[wk].tooltipPosition), Gk = uk.props.points[wk].tooltipPayload);
                    var Kk = {
                      activeTooltipIndex: wk,
                      isTooltipActive: !0,
                      activeLabel: ik,
                      activePayload: Gk,
                      activeCoordinate: dk
                    };
                    this.setState(Kk), this.renderCursor(Tk), this.accessibilityManager.setIndex(wk)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(kk, ek) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== ek.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== kk.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== kk.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Ck = this.props.margin.left) && void 0 !== Ck ? Ck : 0,
                    top: null !== (Xk = this.props.margin.top) && void 0 !== Xk ? Xk : 0
                  }
                }), null) : null;
                var Ck, Xk
              }
            }, {
              key: "componentDidUpdate",
              value: function(kk) {
                (0, pk.u)([(0, pk.h)(kk.children, yk.c)], [(0, pk.h)(this.props.children, yk.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var kk = (0, pk.h)(this.props.children, yk.c);
                if (kk && "boolean" === typeof kk.props.shared) {
                  var ek = kk.props.shared ? "axis" : "item";
                  return Vk.indexOf(ek) >= 0 ? ek : wk
                }
                return wk
              }
            }, {
              key: "getMouseInfo",
              value: function(kk) {
                if (!this.container) return null;
                var ek = this.container,
                  Ck = ek.getBoundingClientRect(),
                  Xk = (0, gk.c)(Ck),
                  Sk = {
                    chartX: Math.round(kk.pageX - Xk.left),
                    chartY: Math.round(kk.pageY - Xk.top)
                  },
                  Tk = Ck.width / ek.offsetWidth || 1,
                  wk = this.inRange(Sk.chartX, Sk.chartY, Tk);
                if (!wk) return null;
                var ik = this.state,
                  Gk = ik.xAxisMap,
                  Vk = ik.yAxisMap,
                  Yk = this.getTooltipEventType(),
                  dk = MC(this.state, this.props.data, this.props.layout, wk);
                if ("axis" !== Yk && Gk && Vk) {
                  var uk = (0, ak.i)(Gk).scale,
                    Kk = (0, ak.i)(Vk).scale,
                    Qk = uk && uk.invert ? uk.invert(Sk.chartX) : null,
                    Jk = Kk && Kk.invert ? Kk.invert(Sk.chartY) : null;
                  return RC(RC({}, Sk), {}, {
                    xValue: Qk,
                    yValue: Jk
                  }, dk)
                }
                return dk ? RC(RC({}, Sk), dk) : null
              }
            }, {
              key: "inRange",
              value: function(kk, ek) {
                var Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  Xk = this.props.layout,
                  Sk = kk / Ck,
                  Tk = ek / Ck;
                if ("horizontal" === Xk || "vertical" === Xk) {
                  var wk = this.state.offset;
                  return Sk >= wk.left && Sk <= wk.left + wk.width && Tk >= wk.top && Tk <= wk.top + wk.height ? {
                    x: Sk,
                    y: Tk
                  } : null
                }
                var ik = this.state,
                  Gk = ik.angleAxisMap,
                  Vk = ik.radiusAxisMap;
                if (Gk && Vk) {
                  var Yk = (0, ak.i)(Gk);
                  return (0, qe.f)({
                    x: Sk,
                    y: Tk
                  }, Yk)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var kk = this.props.children,
                  ek = this.getTooltipEventType(),
                  Ck = (0, pk.h)(kk, yk.c),
                  Xk = {};
                return Ck && "axis" === ek && (Xk = "click" === Ck.props.trigger ? {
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
                }), RC(RC({}, (0, Le.h)(this.props, this.handleOuterEvent)), Xk)
              }
            }, {
              key: "addListener",
              value: function() {
                Me.on(je, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Me.removeListener(je, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(kk, ek, Ck) {
                for (var Xk = this.state.formattedGraphicalItems, Sk = 0, Tk = Xk.length; Sk < Tk; Sk++) {
                  var wk = Xk[Sk];
                  if (wk.item === kk || wk.props.key === kk.key || ek === (0, pk.k)(wk.item.type) && Ck === wk.childIndex) return wk
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var kk = this.clipPathId,
                  ek = this.state.offset,
                  Ck = ek.left,
                  Sk = ek.top,
                  Tk = ek.height,
                  wk = ek.width;
                return Xk.createElement("defs", null, Xk.createElement("clipPath", {
                  id: kk
                }, Xk.createElement("rect", {
                  x: Ck,
                  y: Sk,
                  height: Tk,
                  width: wk
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var kk = this.state.xAxisMap;
                return kk ? Object.entries(kk).reduce((function(kk, ek) {
                  var Ck = dC(ek, 2),
                    Xk = Ck[0],
                    Sk = Ck[1];
                  return RC(RC({}, kk), {}, lC({}, Xk, Sk.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var kk = this.state.yAxisMap;
                return kk ? Object.entries(kk).reduce((function(kk, ek) {
                  var Ck = dC(ek, 2),
                    Xk = Ck[0],
                    Sk = Ck[1];
                  return RC(RC({}, kk), {}, lC({}, Xk, Sk.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(kk) {
                var ek;
                return null === (ek = this.state.xAxisMap) || void 0 === ek || null === (ek = ek[kk]) || void 0 === ek ? void 0 : ek.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(kk) {
                var ek;
                return null === (ek = this.state.yAxisMap) || void 0 === ek || null === (ek = ek[kk]) || void 0 === ek ? void 0 : ek.scale
              }
            }, {
              key: "getItemByXY",
              value: function(kk) {
                var ek = this.state,
                  Ck = ek.formattedGraphicalItems,
                  Xk = ek.activeItem;
                if (Ck && Ck.length)
                  for (var Sk = 0, Tk = Ck.length; Sk < Tk; Sk++) {
                    var wk = Ck[Sk],
                      ik = wk.props,
                      Gk = wk.item,
                      Vk = void 0 !== Gk.type.defaultProps ? RC(RC({}, Gk.type.defaultProps), Gk.props) : Gk.props,
                      Yk = (0, pk.k)(Gk.type);
                    if ("Bar" === Yk) {
                      var dk = (ik.data || []).find((function(ek) {
                        return (0, lk.d)(kk, ek)
                      }));
                      if (dk) return {
                        graphicalItem: wk,
                        payload: dk
                      }
                    } else if ("RadialBar" === Yk) {
                      var uk = (ik.data || []).find((function(ek) {
                        return (0, qe.f)(kk, ek)
                      }));
                      if (uk) return {
                        graphicalItem: wk,
                        payload: uk
                      }
                    } else if ((0, Ie.h)(wk, Xk) || (0, Ie.l)(wk, Xk) || (0, Ie.p)(wk, Xk)) {
                      var Kk = (0, Ie.f)({
                          graphicalItem: wk,
                          activeTooltipItem: Xk,
                          itemData: Vk.data
                        }),
                        Qk = void 0 === Vk.activeIndex ? Kk : Vk.activeIndex;
                      return {
                        graphicalItem: RC(RC({}, wk), {}, {
                          childIndex: Qk
                        }),
                        payload: (0, Ie.p)(wk, Xk) ? Vk.data[Kk] : wk.props.data[Kk]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var kk = this;
                if (!(0, pk.E)(this)) return null;
                var ek, Ck, Sk = this.props,
                  Tk = Sk.children,
                  wk = Sk.className,
                  ik = Sk.width,
                  Gk = Sk.height,
                  Vk = Sk.style,
                  Yk = Sk.compact,
                  dk = Sk.title,
                  uk = Sk.desc,
                  Kk = uC(Sk, GC),
                  Qk = (0, pk.c)(Kk, !1);
                if (Yk) return Xk.createElement(wC.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Xk.createElement(ck.c, YC({}, Qk, {
                  width: ik,
                  height: Gk,
                  title: dk,
                  desc: uk
                }), this.renderClipPath(), (0, pk.A)(Tk, this.renderMap)));
                this.props.accessibilityLayer && (Qk.tabIndex = null !== (ek = this.props.tabIndex) && void 0 !== ek ? ek : 0, Qk.role = null !== (Ck = this.props.role) && void 0 !== Ck ? Ck : "application", Qk.onKeyDown = function(ek) {
                  kk.accessibilityManager.keyboardEvent(ek)
                }, Qk.onFocus = function() {
                  kk.accessibilityManager.focus()
                });
                var Jk = this.parseEventsOfWrapper();
                return Xk.createElement(wC.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Xk.createElement("div", YC({
                  className: (0, Pk.d)("recharts-wrapper", wk),
                  style: RC({
                    position: "relative",
                    cursor: "default",
                    width: ik,
                    height: Gk
                  }, Vk)
                }, Jk, {
                  ref: function(ek) {
                    kk.container = ek
                  }
                }), Xk.createElement(ck.c, YC({}, Qk, {
                  width: ik,
                  height: Gk,
                  title: dk,
                  desc: uk,
                  style: fC
                }), this.renderClipPath(), (0, pk.A)(Tk, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Gk && KC(Sk.prototype, Gk), Yk && KC(Sk, Yk), Object.defineProperty(Sk, "prototype", {
              writable: !1
            }), Sk;
            var Sk, Gk, Yk
          }(Xk.Component);
        lC(bk, "displayName", ek), lC(bk, "defaultProps", RC({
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
        }, nk)), lC(bk, "getDerivedStateFromProps", (function(kk, ek) {
          var Ck = kk.dataKey,
            Xk = kk.data,
            Sk = kk.children,
            wk = kk.width,
            ik = kk.height,
            Gk = kk.layout,
            Vk = kk.stackOffset,
            Yk = kk.margin,
            dk = ek.dataStartIndex,
            uk = ek.dataEndIndex;
          if (void 0 === ek.updateId) {
            var Kk = zC(kk);
            return RC(RC(RC({}, Kk), {}, {
              updateId: 0
            }, qk(RC(RC({
              props: kk
            }, Kk), {}, {
              updateId: 0
            }), ek)), {}, {
              prevDataKey: Ck,
              prevData: Xk,
              prevWidth: wk,
              prevHeight: ik,
              prevLayout: Gk,
              prevStackOffset: Vk,
              prevMargin: Yk,
              prevChildren: Sk
            })
          }
          if (Ck !== ek.prevDataKey || Xk !== ek.prevData || wk !== ek.prevWidth || ik !== ek.prevHeight || Gk !== ek.prevLayout || Vk !== ek.prevStackOffset || !(0, be.d)(Yk, ek.prevMargin)) {
            var Qk = zC(kk),
              Jk = {
                chartX: ek.chartX,
                chartY: ek.chartY,
                isTooltipActive: ek.isTooltipActive
              },
              Pk = RC(RC({}, MC(ek, Xk, Gk)), {}, {
                updateId: ek.updateId + 1
              }),
              xk = RC(RC(RC({}, Qk), Jk), Pk);
            return RC(RC(RC({}, xk), qk(RC({
              props: kk
            }, xk), ek)), {}, {
              prevDataKey: Ck,
              prevData: Xk,
              prevWidth: wk,
              prevHeight: ik,
              prevLayout: Gk,
              prevStackOffset: Vk,
              prevMargin: Yk,
              prevChildren: Sk
            })
          }
          if (!(0, pk.u)(Sk, ek.prevChildren)) {
            var ck, Ak, yk, Uk, Rk = (0, pk.h)(Sk, Ok),
              lk = Rk && null !== (ck = null === (Ak = Rk.props) || void 0 === Ak ? void 0 : Ak.startIndex) && void 0 !== ck ? ck : dk,
              nk = Rk && null !== (yk = null === (Uk = Rk.props) || void 0 === Uk ? void 0 : Uk.endIndex) && void 0 !== yk ? yk : uk,
              fk = lk !== dk || nk !== uk,
              Zk = !Tk()(Xk) && !fk ? ek.updateId : ek.updateId + 1;
            return RC(RC({
              updateId: Zk
            }, qk(RC(RC({
              props: kk
            }, ek), {}, {
              updateId: Zk,
              dataStartIndex: lk,
              dataEndIndex: nk
            }), ek)), {}, {
              prevChildren: Sk,
              dataStartIndex: lk,
              dataEndIndex: nk
            })
          }
          return null
        })), lC(bk, "renderActiveDot", (function(kk, ek, Ck) {
          var Sk;
          return Sk = (0, Xk.isValidElement)(kk) ? (0, Xk.cloneElement)(kk, ek) : ik()(kk) ? kk(ek) : Xk.createElement(Rk.e, ek), Xk.createElement(Ak.d, {
            className: "recharts-active-dot",
            key: Ck
          }, Sk)
        }));
        var rk = (0, Xk.forwardRef)((function(kk, ek) {
          return Xk.createElement(bk, YC({}, kk, {
            ref: ek
          }))
        }));
        return rk.displayName = bk.displayName, rk
      }
  },
  10118: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    var Xk = function(kk) {
      return null
    };
    Xk.displayName = "Cell"
  },
  10057: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => qk
    });
    var Xk = Ck(62),
      Sk = Ck(9269),
      Tk = Ck.n(Sk),
      wk = Ck(9117),
      ik = Ck.n(wk),
      Gk = Ck(8936),
      Vk = Ck.n(Gk),
      Yk = Ck(8914),
      dk = Ck(9964),
      uk = Ck(9273),
      Kk = Ck(9019),
      Qk = Ck(10062);

    function Jk(kk) {
      return Jk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Jk(kk)
    }
    var Pk = ["offset"];

    function xk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return ck(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return ck(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return ck(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ck(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Ak(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function yk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Uk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? yk(Object(Ck), !0).forEach((function(ek) {
          Rk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : yk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Rk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Jk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Jk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Jk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function lk() {
      return lk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, lk.apply(this, arguments)
    }
    var pk = function(kk) {
        var ek = kk.value,
          Ck = kk.formatter,
          Xk = Tk()(kk.children) ? ek : kk.children;
        return ik()(Ck) ? Ck(Xk) : Xk
      },
      nk = function(kk, ek, Ck) {
        var Sk, wk, ik = kk.position,
          Gk = kk.viewBox,
          Vk = kk.offset,
          dk = kk.className,
          uk = Gk,
          Jk = uk.cx,
          Pk = uk.cy,
          xk = uk.innerRadius,
          ck = uk.outerRadius,
          Ak = uk.startAngle,
          yk = uk.endAngle,
          Uk = uk.clockWise,
          Rk = (xk + ck) / 2,
          pk = function(kk, ek) {
            return (0, Kk.G)(ek - kk) * Math.min(Math.abs(ek - kk), 360)
          }(Ak, yk),
          nk = pk >= 0 ? 1 : -1;
        "insideStart" === ik ? (Sk = Ak + nk * Vk, wk = Uk) : "insideEnd" === ik ? (Sk = yk - nk * Vk, wk = !Uk) : "end" === ik && (Sk = yk + nk * Vk, wk = Uk), wk = pk <= 0 ? wk : !wk;
        var fk = (0, Qk.h)(Jk, Pk, Rk, Sk),
          Zk = (0, Qk.h)(Jk, Pk, Rk, Sk + 359 * (wk ? 1 : -1)),
          ak = "M".concat(fk.x, ",").concat(fk.y, "\n    A").concat(Rk, ",").concat(Rk, ",0,1,").concat(wk ? 0 : 1, ",\n    ").concat(Zk.x, ",").concat(Zk.y),
          qk = Tk()(kk.id) ? (0, Kk.K)("recharts-radial-line-") : kk.id;
        return Xk.createElement("text", lk({}, Ck, {
          dominantBaseline: "central",
          className: (0, Yk.d)("recharts-radial-bar-label", dk)
        }), Xk.createElement("defs", null, Xk.createElement("path", {
          id: qk,
          d: ak
        })), Xk.createElement("textPath", {
          xlinkHref: "#".concat(qk)
        }, ek))
      },
      fk = function(kk) {
        var ek = kk.viewBox,
          Ck = kk.offset,
          Xk = kk.position,
          Sk = ek,
          Tk = Sk.cx,
          wk = Sk.cy,
          ik = Sk.innerRadius,
          Gk = Sk.outerRadius,
          Vk = (Sk.startAngle + Sk.endAngle) / 2;
        if ("outside" === Xk) {
          var Yk = (0, Qk.h)(Tk, wk, Gk + Ck, Vk),
            dk = Yk.x;
          return {
            x: dk,
            y: Yk.y,
            textAnchor: dk >= Tk ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === Xk) return {
          x: Tk,
          y: wk,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === Xk) return {
          x: Tk,
          y: wk,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === Xk) return {
          x: Tk,
          y: wk,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var uk = (ik + Gk) / 2,
          Kk = (0, Qk.h)(Tk, wk, uk, Vk);
        return {
          x: Kk.x,
          y: Kk.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Zk = function(kk) {
        var ek = kk.viewBox,
          Ck = kk.parentViewBox,
          Xk = kk.offset,
          Sk = kk.position,
          Tk = ek,
          wk = Tk.x,
          ik = Tk.y,
          Gk = Tk.width,
          Yk = Tk.height,
          dk = Yk >= 0 ? 1 : -1,
          uk = dk * Xk,
          Qk = dk > 0 ? "end" : "start",
          Jk = dk > 0 ? "start" : "end",
          Pk = Gk >= 0 ? 1 : -1,
          xk = Pk * Xk,
          ck = Pk > 0 ? "end" : "start",
          Ak = Pk > 0 ? "start" : "end";
        if ("top" === Sk) return Uk(Uk({}, {
          x: wk + Gk / 2,
          y: ik - dk * Xk,
          textAnchor: "middle",
          verticalAnchor: Qk
        }), Ck ? {
          height: Math.max(ik - Ck.y, 0),
          width: Gk
        } : {});
        if ("bottom" === Sk) return Uk(Uk({}, {
          x: wk + Gk / 2,
          y: ik + Yk + uk,
          textAnchor: "middle",
          verticalAnchor: Jk
        }), Ck ? {
          height: Math.max(Ck.y + Ck.height - (ik + Yk), 0),
          width: Gk
        } : {});
        if ("left" === Sk) {
          var yk = {
            x: wk - xk,
            y: ik + Yk / 2,
            textAnchor: ck,
            verticalAnchor: "middle"
          };
          return Uk(Uk({}, yk), Ck ? {
            width: Math.max(yk.x - Ck.x, 0),
            height: Yk
          } : {})
        }
        if ("right" === Sk) {
          var Rk = {
            x: wk + Gk + xk,
            y: ik + Yk / 2,
            textAnchor: Ak,
            verticalAnchor: "middle"
          };
          return Uk(Uk({}, Rk), Ck ? {
            width: Math.max(Ck.x + Ck.width - Rk.x, 0),
            height: Yk
          } : {})
        }
        var lk = Ck ? {
          width: Gk,
          height: Yk
        } : {};
        return "insideLeft" === Sk ? Uk({
          x: wk + xk,
          y: ik + Yk / 2,
          textAnchor: Ak,
          verticalAnchor: "middle"
        }, lk) : "insideRight" === Sk ? Uk({
          x: wk + Gk - xk,
          y: ik + Yk / 2,
          textAnchor: ck,
          verticalAnchor: "middle"
        }, lk) : "insideTop" === Sk ? Uk({
          x: wk + Gk / 2,
          y: ik + uk,
          textAnchor: "middle",
          verticalAnchor: Jk
        }, lk) : "insideBottom" === Sk ? Uk({
          x: wk + Gk / 2,
          y: ik + Yk - uk,
          textAnchor: "middle",
          verticalAnchor: Qk
        }, lk) : "insideTopLeft" === Sk ? Uk({
          x: wk + xk,
          y: ik + uk,
          textAnchor: Ak,
          verticalAnchor: Jk
        }, lk) : "insideTopRight" === Sk ? Uk({
          x: wk + Gk - xk,
          y: ik + uk,
          textAnchor: ck,
          verticalAnchor: Jk
        }, lk) : "insideBottomLeft" === Sk ? Uk({
          x: wk + xk,
          y: ik + Yk - uk,
          textAnchor: Ak,
          verticalAnchor: Qk
        }, lk) : "insideBottomRight" === Sk ? Uk({
          x: wk + Gk - xk,
          y: ik + Yk - uk,
          textAnchor: ck,
          verticalAnchor: Qk
        }, lk) : Vk()(Sk) && ((0, Kk.A)(Sk.x) || (0, Kk.C)(Sk.x)) && ((0, Kk.A)(Sk.y) || (0, Kk.C)(Sk.y)) ? Uk({
          x: wk + (0, Kk.n)(Sk.x, Gk),
          y: ik + (0, Kk.n)(Sk.y, Yk),
          textAnchor: "end",
          verticalAnchor: "end"
        }, lk) : Uk({
          x: wk + Gk / 2,
          y: ik + Yk / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, lk)
      },
      ak = function(kk) {
        return "cx" in kk && (0, Kk.A)(kk.cx)
      };

    function qk(kk) {
      var ek, Ck = kk.offset,
        Sk = Uk({
          offset: void 0 === Ck ? 5 : Ck
        }, Ak(kk, Pk)),
        wk = Sk.viewBox,
        Gk = Sk.position,
        Vk = Sk.value,
        Kk = Sk.children,
        Qk = Sk.content,
        Jk = Sk.className,
        xk = void 0 === Jk ? "" : Jk,
        ck = Sk.textBreakAll;
      if (!wk || Tk()(Vk) && Tk()(Kk) && !(0, Xk.isValidElement)(Qk) && !ik()(Qk)) return null;
      if ((0, Xk.isValidElement)(Qk)) return (0, Xk.cloneElement)(Qk, Sk);
      if (ik()(Qk)) {
        if (ek = (0, Xk.createElement)(Qk, Sk), (0, Xk.isValidElement)(ek)) return ek
      } else ek = pk(Sk);
      var yk = ak(wk),
        Rk = (0, uk.c)(Sk, !0);
      if (yk && ("insideStart" === Gk || "insideEnd" === Gk || "end" === Gk)) return nk(Sk, ek, Rk);
      var qk = yk ? fk(Sk) : Zk(Sk);
      return Xk.createElement(dk.b, lk({
        className: (0, Yk.d)("recharts-label", xk)
      }, Rk, qk, {
        breakAll: ck
      }), ek)
    }
    qk.displayName = "Label";
    var bk = function(kk) {
      var ek = kk.cx,
        Ck = kk.cy,
        Xk = kk.angle,
        Sk = kk.startAngle,
        Tk = kk.endAngle,
        wk = kk.r,
        ik = kk.radius,
        Gk = kk.innerRadius,
        Vk = kk.outerRadius,
        Yk = kk.x,
        dk = kk.y,
        uk = kk.top,
        Qk = kk.left,
        Jk = kk.width,
        Pk = kk.height,
        xk = kk.clockWise,
        ck = kk.labelViewBox;
      if (ck) return ck;
      if ((0, Kk.A)(Jk) && (0, Kk.A)(Pk)) {
        if ((0, Kk.A)(Yk) && (0, Kk.A)(dk)) return {
          x: Yk,
          y: dk,
          width: Jk,
          height: Pk
        };
        if ((0, Kk.A)(uk) && (0, Kk.A)(Qk)) return {
          x: uk,
          y: Qk,
          width: Jk,
          height: Pk
        }
      }
      return (0, Kk.A)(Yk) && (0, Kk.A)(dk) ? {
        x: Yk,
        y: dk,
        width: 0,
        height: 0
      } : (0, Kk.A)(ek) && (0, Kk.A)(Ck) ? {
        cx: ek,
        cy: Ck,
        startAngle: Sk || Xk || 0,
        endAngle: Tk || Xk || 0,
        innerRadius: Gk || 0,
        outerRadius: Vk || ik || wk || 0,
        clockWise: xk
      } : kk.viewBox ? kk.viewBox : {}
    };
    qk.parseViewBox = bk, qk.renderCallByParent = function(kk, ek) {
      var Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!kk || !kk.children && Ck && !kk.label) return null;
      var Sk = kk.children,
        Tk = bk(kk),
        wk = (0, uk.f)(Sk, qk).map((function(kk, Ck) {
          return (0, Xk.cloneElement)(kk, {
            viewBox: ek || Tk,
            key: "label-".concat(Ck)
          })
        }));
      if (!Ck) return wk;
      var Gk = function(kk, ek) {
        return kk ? !0 === kk ? Xk.createElement(qk, {
          key: "label-implicit",
          viewBox: ek
        }) : (0, Kk.x)(kk) ? Xk.createElement(qk, {
          key: "label-implicit",
          viewBox: ek,
          value: kk
        }) : (0, Xk.isValidElement)(kk) ? kk.type === qk ? (0, Xk.cloneElement)(kk, {
          key: "label-implicit",
          viewBox: ek
        }) : Xk.createElement(qk, {
          key: "label-implicit",
          content: kk,
          viewBox: ek
        }) : ik()(kk) ? Xk.createElement(qk, {
          key: "label-implicit",
          content: kk,
          viewBox: ek
        }) : Vk()(kk) ? Xk.createElement(qk, lk({
          viewBox: ek
        }, kk, {
          key: "label-implicit"
        })) : null : null
      }(kk.label, ek || Tk);
      return [Gk].concat(xk(wk))
    }
  },
  10123: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Zk
    });
    var Xk = Ck(62),
      Sk = Ck(9269),
      Tk = Ck.n(Sk),
      wk = Ck(8936),
      ik = Ck.n(wk),
      Gk = Ck(9117),
      Vk = Ck.n(Gk),
      Yk = Ck(10132),
      dk = Ck.n(Yk),
      uk = Ck(10057),
      Kk = Ck(9786),
      Qk = Ck(9273),
      Jk = Ck(9977);

    function Pk(kk) {
      return Pk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Pk(kk)
    }
    var xk = ["valueAccessor"],
      ck = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Ak(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return yk(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return yk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return yk(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Uk() {
      return Uk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Uk.apply(this, arguments)
    }

    function Rk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function lk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Rk(Object(Ck), !0).forEach((function(ek) {
          pk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Rk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function pk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Pk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Pk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Pk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function nk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var fk = function(kk) {
      return Array.isArray(kk.value) ? dk()(kk.value) : kk.value
    };

    function Zk(kk) {
      var ek = kk.valueAccessor,
        Ck = void 0 === ek ? fk : ek,
        Sk = nk(kk, xk),
        wk = Sk.data,
        ik = Sk.dataKey,
        Gk = Sk.clockWise,
        Vk = Sk.id,
        Yk = Sk.textBreakAll,
        dk = nk(Sk, ck);
      return wk && wk.length ? Xk.createElement(Kk.d, {
        className: "recharts-label-list"
      }, wk.map((function(kk, ek) {
        var Sk = Tk()(ik) ? Ck(kk, ek) : (0, Jk.cb)(kk && kk.payload, ik),
          wk = Tk()(Vk) ? {} : {
            id: "".concat(Vk, "-").concat(ek)
          };
        return Xk.createElement(uk.b, Uk({}, (0, Qk.c)(kk, !0), dk, wk, {
          parentViewBox: kk.parentViewBox,
          value: Sk,
          textBreakAll: Yk,
          viewBox: uk.b.parseViewBox(Tk()(Gk) ? kk : lk(lk({}, kk), {}, {
            clockWise: Gk
          })),
          key: "label-".concat(ek),
          index: ek
        }))
      }))) : null
    }
    Zk.displayName = "LabelList", Zk.renderCallByParent = function(kk, ek) {
      var Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!kk || !kk.children && Ck && !kk.label) return null;
      var Sk = kk.children,
        Tk = (0, Qk.f)(Sk, Zk).map((function(kk, Ck) {
          return (0, Xk.cloneElement)(kk, {
            data: ek,
            key: "labelList-".concat(Ck)
          })
        }));
      return Ck ? [function(kk, ek) {
        return kk ? !0 === kk ? Xk.createElement(Zk, {
          key: "labelList-implicit",
          data: ek
        }) : Xk.isValidElement(kk) || Vk()(kk) ? Xk.createElement(Zk, {
          key: "labelList-implicit",
          data: ek,
          content: kk
        }) : ik()(kk) ? Xk.createElement(Zk, Uk({
          data: ek
        }, kk, {
          key: "labelList-implicit"
        })) : null : null
      }(kk.label, ek)].concat(Ak(Tk)) : Tk
    }
  },
  9870: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ek
    });
    var Xk = Ck(62),
      Sk = Ck(9117),
      Tk = Ck.n(Sk),
      wk = Ck(8914),
      ik = Ck(9271),
      Gk = Ck(9782),
      Vk = Ck(9872),
      Yk = Ck(9299);

    function dk(kk) {
      return dk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, dk(kk)
    }

    function uk() {
      return uk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, uk.apply(this, arguments)
    }

    function Kk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Qk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, yk(Xk.key), Xk)
      }
    }

    function Jk(kk, ek, Ck) {
      return ek = xk(ek),
        function(kk, ek) {
          if (ek && ("object" === dk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Pk() ? Reflect.construct(ek, Ck || [], xk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Pk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Pk = function() {
        return !!kk
      })()
    }

    function xk(kk) {
      return xk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, xk(kk)
    }

    function ck(kk, ek) {
      return ck = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, ck(kk, ek)
    }

    function Ak(kk, ek, Ck) {
      return (ek = yk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function yk(kk) {
      var ek = function(kk, ek) {
        if ("object" != dk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != dk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == dk(ek) ? ek : ek + ""
    }
    var Uk = 32,
      Rk = function(kk) {
        function ek() {
          return function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, ek), Jk(this, ek, arguments)
        }
        return function(kk, ek) {
          if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
          kk.prototype = Object.create(ek && ek.prototype, {
            constructor: {
              value: kk,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), ek && ck(kk, ek)
        }(ek, kk), Ck = ek, Sk = [{
          key: "renderIcon",
          value: function(kk) {
            var ek = this.props.inactiveColor,
              Ck = 16,
              Sk = Uk / 6,
              Tk = Uk / 3,
              wk = kk.inactive ? ek : kk.color;
            if ("plainline" === kk.type) return Xk.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: wk,
              strokeDasharray: kk.payload.strokeDasharray,
              x1: 0,
              y1: Ck,
              x2: Uk,
              y2: Ck,
              className: "recharts-legend-icon"
            });
            if ("line" === kk.type) return Xk.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: wk,
              d: "M0,".concat(Ck, "h").concat(Tk, "\n            A").concat(Sk, ",").concat(Sk, ",0,1,1,").concat(2 * Tk, ",").concat(Ck, "\n            H").concat(Uk, "M").concat(2 * Tk, ",").concat(Ck, "\n            A").concat(Sk, ",").concat(Sk, ",0,1,1,").concat(Tk, ",").concat(Ck),
              className: "recharts-legend-icon"
            });
            if ("rect" === kk.type) return Xk.createElement("path", {
              stroke: "none",
              fill: wk,
              d: "M0,".concat(4, "h").concat(Uk, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (Xk.isValidElement(kk.legendIcon)) {
              var ik = function(kk) {
                for (var ek = 1; ek < arguments.length; ek++) {
                  var Ck = null != arguments[ek] ? arguments[ek] : {};
                  ek % 2 ? Kk(Object(Ck), !0).forEach((function(ek) {
                    Ak(kk, ek, Ck[ek])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Kk(Object(Ck)).forEach((function(ek) {
                    Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
                  }))
                }
                return kk
              }({}, kk);
              return delete ik.legendIcon, Xk.cloneElement(kk.legendIcon, ik)
            }
            return Xk.createElement(Vk.c, {
              fill: wk,
              cx: Ck,
              cy: Ck,
              size: Uk,
              sizeType: "diameter",
              type: kk.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var kk = this,
              ek = this.props,
              Ck = ek.payload,
              Sk = ek.iconSize,
              Vk = ek.layout,
              dk = ek.formatter,
              Kk = ek.inactiveColor,
              Qk = {
                x: 0,
                y: 0,
                width: Uk,
                height: Uk
              },
              Jk = {
                display: "horizontal" === Vk ? "inline-block" : "block",
                marginRight: 10
              },
              Pk = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Ck.map((function(ek, Ck) {
              var Vk = ek.formatter || dk,
                xk = (0, wk.d)(Ak(Ak({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Ck), !0), "inactive", ek.inactive));
              if ("none" === ek.type) return null;
              var ck = Tk()(ek.value) ? null : ek.value;
              (0, ik.b)(!Tk()(ek.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var yk = ek.inactive ? Kk : ek.color;
              return Xk.createElement("li", uk({
                className: xk,
                style: Jk,
                key: "legend-item-".concat(Ck)
              }, (0, Yk.k)(kk.props, ek, Ck)), Xk.createElement(Gk.c, {
                width: Sk,
                height: Sk,
                viewBox: Qk,
                style: Pk
              }, kk.renderIcon(ek)), Xk.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: yk
                }
              }, Vk ? Vk(ck, ek, Ck) : ck))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var kk = this.props,
              ek = kk.payload,
              Ck = kk.layout,
              Sk = kk.align;
            if (!ek || !ek.length) return null;
            var Tk = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Ck ? Sk : "left"
            };
            return Xk.createElement("ul", {
              className: "recharts-default-legend",
              style: Tk
            }, this.renderItems())
          }
        }], Sk && Qk(Ck.prototype, Sk), dk && Qk(Ck, dk), Object.defineProperty(Ck, "prototype", {
          writable: !1
        }), Ck;
        var Ck, Sk, dk
      }(Xk.PureComponent);
    Ak(Rk, "displayName", "Legend"), Ak(Rk, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var lk = Ck(9019),
      pk = Ck(9808);

    function nk(kk) {
      return nk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, nk(kk)
    }
    var fk = ["ref"];

    function Zk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function ak(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Zk(Object(Ck), !0).forEach((function(ek) {
          Lk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Zk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function qk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, zk(Xk.key), Xk)
      }
    }

    function bk(kk, ek, Ck) {
      return ek = Mk(ek),
        function(kk, ek) {
          if (ek && ("object" === nk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, rk() ? Reflect.construct(ek, Ck || [], Mk(kk).constructor) : ek.apply(kk, Ck))
    }

    function rk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (rk = function() {
        return !!kk
      })()
    }

    function Mk(kk) {
      return Mk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Mk(kk)
    }

    function jk(kk, ek) {
      return jk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, jk(kk, ek)
    }

    function Lk(kk, ek, Ck) {
      return (ek = zk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function zk(kk) {
      var ek = function(kk, ek) {
        if ("object" != nk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != nk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == nk(ek) ? ek : ek + ""
    }

    function hk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Dk(kk) {
      return kk.value
    }
    var Ek = function(kk) {
      function ek() {
        var kk;
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek);
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        return Lk(kk = bk(this, ek, [].concat(Xk)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), kk
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && jk(kk, ek)
      }(ek, kk), Ck = ek, Tk = [{
        key: "getWithHeight",
        value: function(kk, ek) {
          var Ck = ak(ak({}, this.defaultProps), kk.props).layout;
          return "vertical" === Ck && (0, lk.A)(kk.props.height) ? {
            height: kk.props.height
          } : "horizontal" === Ck ? {
            width: kk.props.width || ek
          } : null
        }
      }], (Sk = [{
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
            var kk = this.wrapperNode.getBoundingClientRect();
            return kk.height = this.wrapperNode.offsetHeight, kk.width = this.wrapperNode.offsetWidth, kk
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var kk = this.props.onBBoxUpdate,
            ek = this.getBBox();
          ek ? (Math.abs(ek.width - this.lastBoundingBox.width) > 1 || Math.abs(ek.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = ek.width, this.lastBoundingBox.height = ek.height, kk && kk(ek)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, kk && kk(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? ak({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(kk) {
          var ek, Ck, Xk = this.props,
            Sk = Xk.layout,
            Tk = Xk.align,
            wk = Xk.verticalAlign,
            ik = Xk.margin,
            Gk = Xk.chartWidth,
            Vk = Xk.chartHeight;
          return kk && (void 0 !== kk.left && null !== kk.left || void 0 !== kk.right && null !== kk.right) || (ek = "center" === Tk && "vertical" === Sk ? {
            left: ((Gk || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Tk ? {
            right: ik && ik.right || 0
          } : {
            left: ik && ik.left || 0
          }), kk && (void 0 !== kk.top && null !== kk.top || void 0 !== kk.bottom && null !== kk.bottom) || (Ck = "middle" === wk ? {
            top: ((Vk || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === wk ? {
            bottom: ik && ik.bottom || 0
          } : {
            top: ik && ik.top || 0
          }), ak(ak({}, ek), Ck)
        }
      }, {
        key: "render",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.content,
            Sk = ek.width,
            Tk = ek.height,
            wk = ek.wrapperStyle,
            ik = ek.payloadUniqBy,
            Gk = ek.payload,
            Vk = ak(ak({
              position: "absolute",
              width: Sk || "auto",
              height: Tk || "auto"
            }, this.getDefaultPosition(wk)), wk);
          return Xk.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Vk,
            ref: function(ek) {
              kk.wrapperNode = ek
            }
          }, function(kk, ek) {
            if (Xk.isValidElement(kk)) return Xk.cloneElement(kk, ek);
            if ("function" === typeof kk) return Xk.createElement(kk, ek);
            ek.ref;
            var Ck = hk(ek, fk);
            return Xk.createElement(Rk, Ck)
          }(Ck, ak(ak({}, this.props), {}, {
            payload: (0, pk.c)(Gk, ik, Dk)
          })))
        }
      }]) && qk(Ck.prototype, Sk), Tk && qk(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.PureComponent);
    Lk(Ek, "displayName", "Legend"), Lk(Ek, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8910: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk
    });
    var Xk = Ck(8914),
      Sk = Ck(62),
      Tk = Ck(8922),
      wk = Ck.n(Tk),
      ik = Ck(9019),
      Gk = Ck(9271),
      Vk = Ck(9273);

    function Yk(kk) {
      return Yk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Yk(kk)
    }

    function dk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function uk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? dk(Object(Ck), !0).forEach((function(ek) {
          Kk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : dk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Kk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Yk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Yk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Yk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Qk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Jk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Jk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var Pk = (0, Sk.forwardRef)((function(kk, ek) {
      var Ck = kk.aspect,
        Tk = kk.initialDimension,
        Yk = void 0 === Tk ? {
          width: -1,
          height: -1
        } : Tk,
        dk = kk.width,
        Kk = void 0 === dk ? "100%" : dk,
        Jk = kk.height,
        Pk = void 0 === Jk ? "100%" : Jk,
        xk = kk.minWidth,
        ck = void 0 === xk ? 0 : xk,
        Ak = kk.minHeight,
        yk = kk.maxHeight,
        Uk = kk.children,
        Rk = kk.debounce,
        lk = void 0 === Rk ? 0 : Rk,
        pk = kk.id,
        nk = kk.className,
        fk = kk.Nx,
        Zk = kk.style,
        ak = void 0 === Zk ? {} : Zk,
        qk = (0, Sk.useRef)(null),
        bk = (0, Sk.useRef)();
      bk.current = fk, (0, Sk.useImperativeHandle)(ek, (function() {
        return Object.defineProperty(qk.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), qk.current
          },
          configurable: !0
        })
      }));
      var rk = Qk((0, Sk.useState)({
          containerWidth: Yk.width,
          containerHeight: Yk.height
        }), 2),
        Mk = rk[0],
        jk = rk[1],
        Lk = (0, Sk.useCallback)((function(kk, ek) {
          jk((function(Ck) {
            var Xk = Math.round(kk),
              Sk = Math.round(ek);
            return Ck.containerWidth === Xk && Ck.containerHeight === Sk ? Ck : {
              containerWidth: Xk,
              containerHeight: Sk
            }
          }))
        }), []);
      (0, Sk.useEffect)((function() {
        var kk = function(kk) {
          var ek, Ck = kk[0].contentRect,
            Xk = Ck.width,
            Sk = Ck.height;
          Lk(Xk, Sk), null === (ek = bk.current) || void 0 === ek || ek.call(bk, Xk, Sk)
        };
        lk > 0 && (kk = wk()(kk, lk, {
          trailing: !0,
          leading: !1
        }));
        var ek = new ResizeObserver(kk),
          Ck = qk.current.getBoundingClientRect(),
          Xk = Ck.width,
          Sk = Ck.height;
        return Lk(Xk, Sk), ek.observe(qk.current),
          function() {
            ek.disconnect()
          }
      }), [Lk, lk]);
      var zk = (0, Sk.useMemo)((function() {
        var kk = Mk.containerWidth,
          ek = Mk.containerHeight;
        if (kk < 0 || ek < 0) return null;
        (0, Gk.b)((0, ik.C)(Kk) || (0, ik.C)(Pk), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Kk, Pk), (0, Gk.b)(!Ck || Ck > 0, "The aspect(%s) must be greater than zero.", Ck);
        var Xk = (0, ik.C)(Kk) ? kk : Kk,
          Tk = (0, ik.C)(Pk) ? ek : Pk;
        Ck && Ck > 0 && (Xk ? Tk = Xk / Ck : Tk && (Xk = Tk * Ck), yk && Tk > yk && (Tk = yk)), (0, Gk.b)(Xk > 0 || Tk > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", Xk, Tk, Kk, Pk, ck, Ak, Ck);
        var wk = !Array.isArray(Uk) && (0, Vk.k)(Uk.type).endsWith("Chart");
        return Sk.Children.map(Uk, (function(kk) {
          return Sk.isValidElement(kk) ? (0, Sk.cloneElement)(kk, uk({
            width: Xk,
            height: Tk
          }, wk ? {
            style: uk({
              height: "100%",
              width: "100%",
              maxHeight: Tk,
              maxWidth: Xk
            }, kk.props.style)
          } : {})) : kk
        }))
      }), [Ck, Uk, Pk, yk, Ak, ck, Mk, Kk]);
      return Sk.createElement("div", {
        id: pk ? "".concat(pk) : void 0,
        className: (0, Xk.d)("recharts-responsive-container", nk),
        style: uk(uk({}, ak), {}, {
          width: Kk,
          height: Pk,
          minWidth: ck,
          minHeight: Ak,
          maxHeight: yk
        }),
        ref: qk
      }, zk)
    }))
  },
  9964: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => sk
    });
    var Xk = Ck(62),
      Sk = Ck(9269),
      Tk = Ck.n(Sk),
      wk = Ck(8914),
      ik = Ck(9019),
      Gk = Ck(9800),
      Vk = Ck(9273),
      Yk = Ck(9973);

    function dk(kk) {
      return dk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, dk(kk)
    }

    function uk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Kk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Kk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Qk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Jk(Xk.key), Xk)
      }
    }

    function Jk(kk) {
      var ek = function(kk, ek) {
        if ("object" != dk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != dk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == dk(ek) ? ek : ek + ""
    }
    var Pk = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      xk = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      ck = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Ak = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      yk = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Uk = Object.keys(yk),
      Rk = "NaN";
    var lk = function() {
      function kk(ek, Ck) {
        ! function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, kk), this.num = ek, this.unit = Ck, this.num = ek, this.unit = Ck, Number.isNaN(ek) && (this.unit = ""), "" === Ck || ck.test(Ck) || (this.num = NaN, this.unit = ""), Uk.includes(Ck) && (this.num = function(kk, ek) {
          return kk * yk[ek]
        }(ek, Ck), this.unit = "px")
      }
      return ek = kk, Xk = [{
        key: "parse",
        value: function(ek) {
          var Ck, Xk = uk(null !== (Ck = Ak.exec(ek)) && void 0 !== Ck ? Ck : [], 3),
            Sk = Xk[1],
            Tk = Xk[2];
          return new kk(parseFloat(Sk), null !== Tk && void 0 !== Tk ? Tk : "")
        }
      }], (Ck = [{
        key: "add",
        value: function(ek) {
          return this.unit !== ek.unit ? new kk(NaN, "") : new kk(this.num + ek.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(ek) {
          return this.unit !== ek.unit ? new kk(NaN, "") : new kk(this.num - ek.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(ek) {
          return "" !== this.unit && "" !== ek.unit && this.unit !== ek.unit ? new kk(NaN, "") : new kk(this.num * ek.num, this.unit || ek.unit)
        }
      }, {
        key: "divide",
        value: function(ek) {
          return "" !== this.unit && "" !== ek.unit && this.unit !== ek.unit ? new kk(NaN, "") : new kk(this.num / ek.num, this.unit || ek.unit)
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
      }]) && Qk(ek.prototype, Ck), Xk && Qk(ek, Xk), Object.defineProperty(ek, "prototype", {
        writable: !1
      }), ek;
      var ek, Ck, Xk
    }();

    function pk(kk) {
      if (kk.includes(Rk)) return Rk;
      for (var ek = kk; ek.includes("*") || ek.includes("/");) {
        var Ck, Xk = uk(null !== (Ck = Pk.exec(ek)) && void 0 !== Ck ? Ck : [], 4),
          Sk = Xk[1],
          Tk = Xk[2],
          wk = Xk[3],
          ik = lk.parse(null !== Sk && void 0 !== Sk ? Sk : ""),
          Gk = lk.parse(null !== wk && void 0 !== wk ? wk : ""),
          Vk = "*" === Tk ? ik.multiply(Gk) : ik.divide(Gk);
        if (Vk.isNaN()) return Rk;
        ek = ek.replace(Pk, Vk.toString())
      }
      for (; ek.includes("+") || /.-\d+(?:\.\d+)?/.test(ek);) {
        var Yk, dk = uk(null !== (Yk = xk.exec(ek)) && void 0 !== Yk ? Yk : [], 4),
          Kk = dk[1],
          Qk = dk[2],
          Jk = dk[3],
          ck = lk.parse(null !== Kk && void 0 !== Kk ? Kk : ""),
          Ak = lk.parse(null !== Jk && void 0 !== Jk ? Jk : ""),
          yk = "+" === Qk ? ck.add(Ak) : ck.subtract(Ak);
        if (yk.isNaN()) return Rk;
        ek = ek.replace(xk, yk.toString())
      }
      return ek
    }
    var nk = /\(([^()]*)\)/;

    function fk(kk) {
      var ek = kk.replace(/\s+/g, "");
      return ek = function(kk) {
        for (var ek = kk; ek.includes("(");) {
          var Ck = uk(nk.exec(ek), 2)[1];
          ek = ek.replace(nk, pk(Ck))
        }
        return ek
      }(ek), ek = pk(ek)
    }

    function Zk(kk) {
      var ek = function(kk) {
        try {
          return fk(kk)
        } catch (ek) {
          return Rk
        }
      }(kk.slice(5, -1));
      return ek === Rk ? "" : ek
    }
    var ak = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      qk = ["dx", "dy", "angle", "className", "breakAll"];

    function bk() {
      return bk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, bk.apply(this, arguments)
    }

    function rk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Mk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return jk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return jk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var Lk = /[ \f\n\r\t\v\u2028\u2029]+/,
      zk = function(kk) {
        var ek = kk.children,
          Ck = kk.breakAll,
          Xk = kk.style;
        try {
          var Sk = [];
          return Tk()(ek) || (Sk = Ck ? ek.toString().split("") : ek.toString().split(Lk)), {
            wordsWithComputedWidth: Sk.map((function(kk) {
              return {
                word: kk,
                width: (0, Yk.g)(kk, Xk).width
              }
            })),
            spaceWidth: Ck ? 0 : (0, Yk.g)("\xa0", Xk).width
          }
        } catch (wk) {
          return null
        }
      },
      hk = function(kk) {
        return [{
          words: Tk()(kk) ? [] : kk.toString().split(Lk)
        }]
      },
      Dk = function(kk) {
        var ek = kk.width,
          Ck = kk.scaleToFit,
          Xk = kk.children,
          Sk = kk.style,
          Tk = kk.breakAll,
          wk = kk.maxLines;
        if ((ek || Ck) && !Gk.c.isSsr) {
          var Vk = zk({
            breakAll: Tk,
            children: Xk,
            style: Sk
          });
          return Vk ? function(kk, ek, Ck, Xk, Sk) {
            var Tk = kk.maxLines,
              wk = kk.children,
              Gk = kk.style,
              Vk = kk.breakAll,
              Yk = (0, ik.A)(Tk),
              dk = wk,
              uk = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(kk, ek) {
                  var Tk = ek.word,
                    wk = ek.width,
                    ik = kk[kk.length - 1];
                  if (ik && (null == Xk || Sk || ik.width + wk + Ck < Number(Xk))) ik.words.push(Tk), ik.width += wk + Ck;
                  else {
                    var Gk = {
                      words: [Tk],
                      width: wk
                    };
                    kk.push(Gk)
                  }
                  return kk
                }), [])
              },
              Kk = uk(ek);
            if (!Yk) return Kk;
            for (var Qk, Jk = function(kk) {
                var ek = dk.slice(0, kk),
                  Ck = zk({
                    breakAll: Vk,
                    style: Gk,
                    children: ek + "\u2026"
                  }).wordsWithComputedWidth,
                  Sk = uk(Ck),
                  wk = Sk.length > Tk || function(kk) {
                    return kk.reduce((function(kk, ek) {
                      return kk.width > ek.width ? kk : ek
                    }))
                  }(Sk).width > Number(Xk);
                return [wk, Sk]
              }, Pk = 0, xk = dk.length - 1, ck = 0; Pk <= xk && ck <= dk.length - 1;) {
              var Ak = Math.floor((Pk + xk) / 2),
                yk = Mk(Jk(Ak - 1), 2),
                Uk = yk[0],
                Rk = yk[1],
                lk = Mk(Jk(Ak), 1)[0];
              if (Uk || lk || (Pk = Ak + 1), Uk && lk && (xk = Ak - 1), !Uk && lk) {
                Qk = Rk;
                break
              }
              ck++
            }
            return Qk || Kk
          }({
            breakAll: Tk,
            children: Xk,
            maxLines: wk,
            style: Sk
          }, Vk.wordsWithComputedWidth, Vk.spaceWidth, ek, Ck) : hk(Xk)
        }
        return hk(Xk)
      },
      Ek = "#808080",
      sk = function(kk) {
        var ek = kk.x,
          Ck = void 0 === ek ? 0 : ek,
          Sk = kk.y,
          Tk = void 0 === Sk ? 0 : Sk,
          Gk = kk.lineHeight,
          Yk = void 0 === Gk ? "1em" : Gk,
          dk = kk.capHeight,
          uk = void 0 === dk ? "0.71em" : dk,
          Kk = kk.scaleToFit,
          Qk = void 0 !== Kk && Kk,
          Jk = kk.textAnchor,
          Pk = void 0 === Jk ? "start" : Jk,
          xk = kk.verticalAnchor,
          ck = void 0 === xk ? "end" : xk,
          Ak = kk.fill,
          yk = void 0 === Ak ? Ek : Ak,
          Uk = rk(kk, ak),
          Rk = (0, Xk.useMemo)((function() {
            return Dk({
              breakAll: Uk.breakAll,
              children: Uk.children,
              maxLines: Uk.maxLines,
              scaleToFit: Qk,
              style: Uk.style,
              width: Uk.width
            })
          }), [Uk.breakAll, Uk.children, Uk.maxLines, Qk, Uk.style, Uk.width]),
          lk = Uk.dx,
          pk = Uk.dy,
          nk = Uk.angle,
          fk = Uk.className,
          Mk = Uk.breakAll,
          jk = rk(Uk, qk);
        if (!(0, ik.x)(Ck) || !(0, ik.x)(Tk)) return null;
        var Lk, zk = Ck + ((0, ik.A)(lk) ? lk : 0),
          hk = Tk + ((0, ik.A)(pk) ? pk : 0);
        switch (ck) {
          case "start":
            Lk = Zk("calc(".concat(uk, ")"));
            break;
          case "middle":
            Lk = Zk("calc(".concat((Rk.length - 1) / 2, " * -").concat(Yk, " + (").concat(uk, " / 2))"));
            break;
          default:
            Lk = Zk("calc(".concat(Rk.length - 1, " * -").concat(Yk, ")"))
        }
        var sk = [];
        if (Qk) {
          var Ik = Rk[0].width,
            tk = Uk.width;
          sk.push("scale(".concat(((0, ik.A)(tk) ? tk / Ik : 1) / Ik, ")"))
        }
        return nk && sk.push("rotate(".concat(nk, ", ").concat(zk, ", ").concat(hk, ")")), sk.length && (jk.transform = sk.join(" ")), Xk.createElement("text", bk({}, (0, Vk.c)(jk, !0), {
          x: zk,
          y: hk,
          className: (0, wk.d)("recharts-text", fk),
          textAnchor: Pk,
          fill: yk.includes("url") ? Ek : yk
        }), Rk.map((function(kk, ek) {
          var Ck = kk.words.join(Mk ? "" : " ");
          return Xk.createElement("tspan", {
            x: zk,
            dy: 0 === ek ? Lk : Yk,
            key: "".concat(Ck, "-").concat(ek)
          }, Ck)
        })))
      }
  },
  9793: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Bk
    });
    var Xk = Ck(62),
      Sk = Ck(9359),
      Tk = Ck.n(Sk),
      wk = Ck(9269),
      ik = Ck.n(wk),
      Gk = Ck(8914),
      Vk = Ck(9019);

    function Yk(kk) {
      return Yk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Yk(kk)
    }

    function dk() {
      return dk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, dk.apply(this, arguments)
    }

    function uk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Kk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Kk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Qk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Jk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Qk(Object(Ck), !0).forEach((function(ek) {
          Pk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Qk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Pk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Yk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Yk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Yk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function xk(kk) {
      return Array.isArray(kk) && (0, Vk.x)(kk[0]) && (0, Vk.x)(kk[1]) ? kk.join(" ~ ") : kk
    }
    var ck = function(kk) {
      var ek = kk.separator,
        Ck = void 0 === ek ? " : " : ek,
        Sk = kk.contentStyle,
        wk = void 0 === Sk ? {} : Sk,
        Yk = kk.itemStyle,
        Kk = void 0 === Yk ? {} : Yk,
        Qk = kk.labelStyle,
        Pk = void 0 === Qk ? {} : Qk,
        ck = kk.payload,
        Ak = kk.formatter,
        yk = kk.itemSorter,
        Uk = kk.wrapperClassName,
        Rk = kk.labelClassName,
        lk = kk.label,
        pk = kk.labelFormatter,
        nk = kk.accessibilityLayer,
        fk = void 0 !== nk && nk,
        Zk = Jk({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, wk),
        ak = Jk({
          margin: 0
        }, Pk),
        qk = !ik()(lk),
        bk = qk ? lk : "",
        rk = (0, Gk.d)("recharts-default-tooltip", Uk),
        Mk = (0, Gk.d)("recharts-tooltip-label", Rk);
      qk && pk && void 0 !== ck && null !== ck && (bk = pk(lk, ck));
      var jk = fk ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return Xk.createElement("div", dk({
        className: rk,
        style: Zk
      }, jk), Xk.createElement("p", {
        className: Mk,
        style: ak
      }, Xk.isValidElement(bk) ? bk : "".concat(bk)), function() {
        if (ck && ck.length) {
          var kk = (yk ? Tk()(ck, yk) : ck).map((function(kk, ek) {
            if ("none" === kk.type) return null;
            var Sk = Jk({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: kk.color || "#000"
              }, Kk),
              Tk = kk.formatter || Ak || xk,
              wk = kk.value,
              ik = kk.name,
              Gk = wk,
              Yk = ik;
            if (Tk && null != Gk && null != Yk) {
              var dk = Tk(wk, ik, kk, ek, ck);
              if (Array.isArray(dk)) {
                var Qk = uk(dk, 2);
                Gk = Qk[0], Yk = Qk[1]
              } else Gk = dk
            }
            return Xk.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(ek),
              style: Sk
            }, (0, Vk.x)(Yk) ? Xk.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Yk) : null, (0, Vk.x)(Yk) ? Xk.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Ck) : null, Xk.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Gk), Xk.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, kk.unit || ""))
          }));
          return Xk.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, kk)
        }
        return null
      }())
    };

    function Ak(kk) {
      return Ak = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ak(kk)
    }

    function yk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Ak(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Ak(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Ak(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Uk = "recharts-tooltip-wrapper",
      Rk = {
        visibility: "hidden"
      };

    function lk(kk) {
      var ek = kk.coordinate,
        Ck = kk.translateX,
        Xk = kk.translateY;
      return (0, Gk.d)(Uk, yk(yk(yk(yk({}, "".concat(Uk, "-right"), (0, Vk.A)(Ck) && ek && (0, Vk.A)(ek.x) && Ck >= ek.x), "".concat(Uk, "-left"), (0, Vk.A)(Ck) && ek && (0, Vk.A)(ek.x) && Ck < ek.x), "".concat(Uk, "-bottom"), (0, Vk.A)(Xk) && ek && (0, Vk.A)(ek.y) && Xk >= ek.y), "".concat(Uk, "-top"), (0, Vk.A)(Xk) && ek && (0, Vk.A)(ek.y) && Xk < ek.y))
    }

    function pk(kk) {
      var ek = kk.allowEscapeViewBox,
        Ck = kk.coordinate,
        Xk = kk.key,
        Sk = kk.offsetTopLeft,
        Tk = kk.position,
        wk = kk.reverseDirection,
        ik = kk.tooltipDimension,
        Gk = kk.viewBox,
        Yk = kk.viewBoxDimension;
      if (Tk && (0, Vk.A)(Tk[Xk])) return Tk[Xk];
      var dk = Ck[Xk] - ik - Sk,
        uk = Ck[Xk] + Sk;
      return ek[Xk] ? wk[Xk] ? dk : uk : wk[Xk] ? dk < Gk[Xk] ? Math.max(uk, Gk[Xk]) : Math.max(dk, Gk[Xk]) : uk + ik > Gk[Xk] + Yk ? Math.max(dk, Gk[Xk]) : Math.max(uk, Gk[Xk])
    }

    function nk(kk) {
      return nk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, nk(kk)
    }

    function fk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Zk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? fk(Object(Ck), !0).forEach((function(ek) {
          jk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : fk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function ak(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Lk(Xk.key), Xk)
      }
    }

    function qk(kk, ek, Ck) {
      return ek = rk(ek),
        function(kk, ek) {
          if (ek && ("object" === nk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, bk() ? Reflect.construct(ek, Ck || [], rk(kk).constructor) : ek.apply(kk, Ck))
    }

    function bk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (bk = function() {
        return !!kk
      })()
    }

    function rk(kk) {
      return rk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, rk(kk)
    }

    function Mk(kk, ek) {
      return Mk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Mk(kk, ek)
    }

    function jk(kk, ek, Ck) {
      return (ek = Lk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Lk(kk) {
      var ek = function(kk, ek) {
        if ("object" != nk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != nk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == nk(ek) ? ek : ek + ""
    }
    var zk = function(kk) {
        function ek() {
          var kk;
          ! function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, ek);
          for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
          return jk(kk = qk(this, ek, [].concat(Xk)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), jk(kk, "handleKeyDown", (function(ek) {
            var Ck, Xk, Sk, Tk;
            "Escape" === ek.key && kk.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Ck = null === (Xk = kk.props.coordinate) || void 0 === Xk ? void 0 : Xk.x) && void 0 !== Ck ? Ck : 0,
                y: null !== (Sk = null === (Tk = kk.props.coordinate) || void 0 === Tk ? void 0 : Tk.y) && void 0 !== Sk ? Sk : 0
              }
            })
          })), kk
        }
        return function(kk, ek) {
          if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
          kk.prototype = Object.create(ek && ek.prototype, {
            constructor: {
              value: kk,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), ek && Mk(kk, ek)
        }(ek, kk), Ck = ek, (Sk = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var kk = this.wrapperNode.getBoundingClientRect();
              (Math.abs(kk.width - this.state.lastBoundingBox.width) > 1 || Math.abs(kk.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: kk.width,
                  height: kk.height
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
            var kk, ek;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (kk = this.props.coordinate) || void 0 === kk ? void 0 : kk.x) === this.state.dismissedAtCoordinate.x && (null === (ek = this.props.coordinate) || void 0 === ek ? void 0 : ek.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var kk = this,
              ek = this.props,
              Ck = ek.active,
              Sk = ek.allowEscapeViewBox,
              Tk = ek.animationDuration,
              wk = ek.animationEasing,
              ik = ek.children,
              Gk = ek.coordinate,
              Vk = ek.hasPayload,
              Yk = ek.isAnimationActive,
              dk = ek.offset,
              uk = ek.position,
              Kk = ek.reverseDirection,
              Qk = ek.useTranslate3d,
              Jk = ek.viewBox,
              Pk = ek.wrapperStyle,
              xk = function(kk) {
                var ek, Ck, Xk = kk.allowEscapeViewBox,
                  Sk = kk.coordinate,
                  Tk = kk.offsetTopLeft,
                  wk = kk.position,
                  ik = kk.reverseDirection,
                  Gk = kk.tooltipBox,
                  Vk = kk.useTranslate3d,
                  Yk = kk.viewBox;
                return {
                  cssProperties: Gk.height > 0 && Gk.width > 0 && Sk ? function(kk) {
                    var ek = kk.translateX,
                      Ck = kk.translateY;
                    return {
                      transform: kk.useTranslate3d ? "translate3d(".concat(ek, "px, ").concat(Ck, "px, 0)") : "translate(".concat(ek, "px, ").concat(Ck, "px)")
                    }
                  }({
                    translateX: ek = pk({
                      allowEscapeViewBox: Xk,
                      coordinate: Sk,
                      key: "x",
                      offsetTopLeft: Tk,
                      position: wk,
                      reverseDirection: ik,
                      tooltipDimension: Gk.width,
                      viewBox: Yk,
                      viewBoxDimension: Yk.width
                    }),
                    translateY: Ck = pk({
                      allowEscapeViewBox: Xk,
                      coordinate: Sk,
                      key: "y",
                      offsetTopLeft: Tk,
                      position: wk,
                      reverseDirection: ik,
                      tooltipDimension: Gk.height,
                      viewBox: Yk,
                      viewBoxDimension: Yk.height
                    }),
                    useTranslate3d: Vk
                  }) : Rk,
                  cssClasses: lk({
                    translateX: ek,
                    translateY: Ck,
                    coordinate: Sk
                  })
                }
              }({
                allowEscapeViewBox: Sk,
                coordinate: Gk,
                offsetTopLeft: dk,
                position: uk,
                reverseDirection: Kk,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Qk,
                viewBox: Jk
              }),
              ck = xk.cssClasses,
              Ak = xk.cssProperties,
              yk = Zk(Zk({
                transition: Yk && Ck ? "transform ".concat(Tk, "ms ").concat(wk) : void 0
              }, Ak), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Ck && Vk ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Pk);
            return Xk.createElement("div", {
              tabIndex: -1,
              className: ck,
              style: yk,
              ref: function(ek) {
                kk.wrapperNode = ek
              }
            }, ik)
          }
        }]) && ak(Ck.prototype, Sk), Tk && ak(Ck, Tk), Object.defineProperty(Ck, "prototype", {
          writable: !1
        }), Ck;
        var Ck, Sk, Tk
      }(Xk.PureComponent),
      hk = Ck(9800),
      Dk = Ck(9808);

    function Ek(kk) {
      return Ek = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ek(kk)
    }

    function sk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Ik(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? sk(Object(Ck), !0).forEach((function(ek) {
          Ok(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : sk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function tk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, gk(Xk.key), Xk)
      }
    }

    function Wk(kk, ek, Ck) {
      return ek = vk(ek),
        function(kk, ek) {
          if (ek && ("object" === Ek(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return function(kk) {
            if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return kk
          }(kk)
        }(kk, Hk() ? Reflect.construct(ek, Ck || [], vk(kk).constructor) : ek.apply(kk, Ck))
    }

    function Hk() {
      try {
        var kk = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (kk) {}
      return (Hk = function() {
        return !!kk
      })()
    }

    function vk(kk) {
      return vk = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, vk(kk)
    }

    function mk(kk, ek) {
      return mk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, mk(kk, ek)
    }

    function Ok(kk, ek, Ck) {
      return (ek = gk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function gk(kk) {
      var ek = function(kk, ek) {
        if ("object" != Ek(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Ek(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Ek(ek) ? ek : ek + ""
    }

    function Nk(kk) {
      return kk.dataKey
    }
    var Bk = function(kk) {
      function ek() {
        return function(kk, ek) {
          if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
        }(this, ek), Wk(this, ek, arguments)
      }
      return function(kk, ek) {
        if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
        kk.prototype = Object.create(ek && ek.prototype, {
          constructor: {
            value: kk,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(kk, "prototype", {
          writable: !1
        }), ek && mk(kk, ek)
      }(ek, kk), Ck = ek, (Sk = [{
        key: "render",
        value: function() {
          var kk = this,
            ek = this.props,
            Ck = ek.active,
            Sk = ek.allowEscapeViewBox,
            Tk = ek.animationDuration,
            wk = ek.animationEasing,
            ik = ek.content,
            Gk = ek.coordinate,
            Vk = ek.filterNull,
            Yk = ek.isAnimationActive,
            dk = ek.offset,
            uk = ek.payload,
            Kk = ek.payloadUniqBy,
            Qk = ek.position,
            Jk = ek.reverseDirection,
            Pk = ek.useTranslate3d,
            xk = ek.viewBox,
            Ak = ek.wrapperStyle,
            yk = null !== uk && void 0 !== uk ? uk : [];
          Vk && yk.length && (yk = (0, Dk.c)(uk.filter((function(ek) {
            return null != ek.value && (!0 !== ek.hide || kk.props.includeHidden)
          })), Kk, Nk));
          var Uk = yk.length > 0;
          return Xk.createElement(zk, {
            allowEscapeViewBox: Sk,
            animationDuration: Tk,
            animationEasing: wk,
            isAnimationActive: Yk,
            active: Ck,
            coordinate: Gk,
            hasPayload: Uk,
            offset: dk,
            position: Qk,
            reverseDirection: Jk,
            useTranslate3d: Pk,
            viewBox: xk,
            wrapperStyle: Ak
          }, function(kk, ek) {
            return Xk.isValidElement(kk) ? Xk.cloneElement(kk, ek) : "function" === typeof kk ? Xk.createElement(kk, ek) : Xk.createElement(ck, ek)
          }(ik, Ik(Ik({}, this.props), {}, {
            payload: yk
          })))
        }
      }]) && tk(Ck.prototype, Sk), Tk && tk(Ck, Tk), Object.defineProperty(Ck, "prototype", {
        writable: !1
      }), Ck;
      var Ck, Sk, Tk
    }(Xk.PureComponent);
    Ok(Bk, "displayName", "Tooltip"), Ok(Bk, "defaultProps", {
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
      isAnimationActive: !hk.c.isSsr,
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
  9786: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9273),
      wk = ["children", "className"];

    function ik() {
      return ik = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, ik.apply(this, arguments)
    }

    function Gk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var Vk = Xk.forwardRef((function(kk, ek) {
      var Ck = kk.children,
        Vk = kk.className,
        Yk = Gk(kk, wk),
        dk = (0, Sk.d)("recharts-layer", Vk);
      return Xk.createElement("g", ik({
        className: dk
      }, (0, Tk.c)(Yk, !0), {
        ref: ek
      }), Ck)
    }))
  },
  9782: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9273),
      wk = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function ik() {
      return ik = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, ik.apply(this, arguments)
    }

    function Gk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Vk(kk) {
      var ek = kk.children,
        Ck = kk.width,
        Vk = kk.height,
        Yk = kk.viewBox,
        dk = kk.className,
        uk = kk.style,
        Kk = kk.title,
        Qk = kk.desc,
        Jk = Gk(kk, wk),
        Pk = Yk || {
          width: Ck,
          height: Vk,
          x: 0,
          y: 0
        },
        xk = (0, Sk.d)("recharts-surface", dk);
      return Xk.createElement("svg", ik({}, (0, Tk.c)(Jk, !0, "svg"), {
        className: xk,
        width: Ck,
        height: Vk,
        style: uk,
        viewBox: "".concat(Pk.x, " ").concat(Pk.y, " ").concat(Pk.width, " ").concat(Pk.height)
      }), Xk.createElement("title", null, Kk), Xk.createElement("desc", null, Qk), ek)
    }
  },
  10178: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Ak,
      h: () => Rk,
      k: () => ak,
      n: () => Zk,
      p: () => yk,
      r: () => fk,
      v: () => nk,
      z: () => Uk,
      A: () => pk,
      E: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(9774),
      Tk = Ck(10186),
      wk = Ck.n(Tk),
      ik = Ck(10097),
      Gk = Ck.n(ik),
      Vk = Ck(9080),
      Yk = Ck.n(Vk)()((function(kk) {
        return {
          x: kk.left,
          y: kk.top,
          width: kk.width,
          height: kk.height
        }
      }), (function(kk) {
        return ["l", kk.left, "t", kk.top, "w", kk.width, "h", kk.height].join("")
      })),
      dk = Ck(9019);
    var uk = (0, Xk.createContext)(void 0),
      Kk = (0, Xk.createContext)(void 0),
      Qk = (0, Xk.createContext)(void 0),
      Jk = (0, Xk.createContext)({}),
      Pk = (0, Xk.createContext)(void 0),
      xk = (0, Xk.createContext)(0),
      ck = (0, Xk.createContext)(0),
      Ak = function(kk) {
        var ek = kk.state,
          Ck = ek.xAxisMap,
          Sk = ek.yAxisMap,
          Tk = ek.offset,
          wk = kk.clipPathId,
          ik = kk.children,
          Gk = kk.width,
          Vk = kk.height,
          dk = Yk(Tk);
        return Xk.createElement(uk.Provider, {
          value: Ck
        }, Xk.createElement(Kk.Provider, {
          value: Sk
        }, Xk.createElement(Jk.Provider, {
          value: Tk
        }, Xk.createElement(Qk.Provider, {
          value: dk
        }, Xk.createElement(Pk.Provider, {
          value: wk
        }, Xk.createElement(xk.Provider, {
          value: Vk
        }, Xk.createElement(ck.Provider, {
          value: Gk
        }, ik)))))))
      },
      yk = function() {
        return (0, Xk.useContext)(Pk)
      };
    var Uk = function(kk) {
        var ek = (0, Xk.useContext)(uk);
        null == ek && (0, Sk.e)(!1);
        var Ck = ek[kk];
        return null == Ck && (0, Sk.e)(!1), Ck
      },
      Rk = function() {
        var kk = (0, Xk.useContext)(uk);
        return (0, dk.i)(kk)
      },
      lk = function() {
        var kk = (0, Xk.useContext)(Kk);
        return wk()(kk, (function(kk) {
          return Gk()(kk.domain, Number.isFinite)
        })) || (0, dk.i)(kk)
      },
      pk = function(kk) {
        var ek = (0, Xk.useContext)(Kk);
        null == ek && (0, Sk.e)(!1);
        var Ck = ek[kk];
        return null == Ck && (0, Sk.e)(!1), Ck
      },
      nk = function() {
        return (0, Xk.useContext)(Qk)
      },
      fk = function() {
        return (0, Xk.useContext)(Jk)
      },
      Zk = function() {
        return (0, Xk.useContext)(ck)
      },
      ak = function() {
        return (0, Xk.useContext)(xk)
      }
  },
  10205: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Nk
    });
    var Xk = Ck(62);

    function Sk() {}

    function Tk(kk, ek, Ck) {
      kk._context.bezierCurveTo((2 * kk._x0 + kk._x1) / 3, (2 * kk._y0 + kk._y1) / 3, (kk._x0 + 2 * kk._x1) / 3, (kk._y0 + 2 * kk._y1) / 3, (kk._x0 + 4 * kk._x1 + ek) / 6, (kk._y0 + 4 * kk._y1 + Ck) / 6)
    }

    function wk(kk) {
      this._context = kk
    }

    function ik(kk) {
      this._context = kk
    }

    function Gk(kk) {
      this._context = kk
    }
    wk.prototype = {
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
            Tk(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(kk, ek) : this._context.moveTo(kk, ek);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Tk(this, kk, ek)
        }
        this._x0 = this._x1, this._x1 = kk, this._y0 = this._y1, this._y1 = ek
      }
    }, ik.prototype = {
      areaStart: Sk,
      areaEnd: Sk,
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
      point: function(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1, this._x2 = kk, this._y2 = ek;
            break;
          case 1:
            this._point = 2, this._x3 = kk, this._y3 = ek;
            break;
          case 2:
            this._point = 3, this._x4 = kk, this._y4 = ek, this._context.moveTo((this._x0 + 4 * this._x1 + kk) / 6, (this._y0 + 4 * this._y1 + ek) / 6);
            break;
          default:
            Tk(this, kk, ek)
        }
        this._x0 = this._x1, this._x1 = kk, this._y0 = this._y1, this._y1 = ek
      }
    }, Gk.prototype = {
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
      point: function(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Ck = (this._x0 + 4 * this._x1 + kk) / 6,
              Xk = (this._y0 + 4 * this._y1 + ek) / 6;
            this._line ? this._context.lineTo(Ck, Xk) : this._context.moveTo(Ck, Xk);
            break;
          case 3:
            this._point = 4;
          default:
            Tk(this, kk, ek)
        }
        this._x0 = this._x1, this._x1 = kk, this._y0 = this._y1, this._y1 = ek
      }
    };
    class Vk {
      constructor(kk, ek) {
        this._context = kk, this._x = ek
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
      point(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(kk, ek) : this._context.moveTo(kk, ek);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + kk) / 2, this._y0, this._x0, ek, kk, ek) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + ek) / 2, kk, this._y0, kk, ek)
        }
        this._x0 = kk, this._y0 = ek
      }
    }

    function Yk(kk) {
      this._context = kk
    }

    function dk(kk) {
      this._context = kk
    }

    function uk(kk) {
      return new dk(kk)
    }

    function Kk(kk) {
      return kk < 0 ? -1 : 1
    }

    function Qk(kk, ek, Ck) {
      var Xk = kk._x1 - kk._x0,
        Sk = ek - kk._x1,
        Tk = (kk._y1 - kk._y0) / (Xk || Sk < 0 && -0),
        wk = (Ck - kk._y1) / (Sk || Xk < 0 && -0),
        ik = (Tk * Sk + wk * Xk) / (Xk + Sk);
      return (Kk(Tk) + Kk(wk)) * Math.min(Math.abs(Tk), Math.abs(wk), .5 * Math.abs(ik)) || 0
    }

    function Jk(kk, ek) {
      var Ck = kk._x1 - kk._x0;
      return Ck ? (3 * (kk._y1 - kk._y0) / Ck - ek) / 2 : ek
    }

    function Pk(kk, ek, Ck) {
      var Xk = kk._x0,
        Sk = kk._y0,
        Tk = kk._x1,
        wk = kk._y1,
        ik = (Tk - Xk) / 3;
      kk._context.bezierCurveTo(Xk + ik, Sk + ik * ek, Tk - ik, wk - ik * Ck, Tk, wk)
    }

    function xk(kk) {
      this._context = kk
    }

    function ck(kk) {
      this._context = new Ak(kk)
    }

    function Ak(kk) {
      this._context = kk
    }

    function yk(kk) {
      this._context = kk
    }

    function Uk(kk) {
      var ek, Ck, Xk = kk.length - 1,
        Sk = new Array(Xk),
        Tk = new Array(Xk),
        wk = new Array(Xk);
      for (Sk[0] = 0, Tk[0] = 2, wk[0] = kk[0] + 2 * kk[1], ek = 1; ek < Xk - 1; ++ek) Sk[ek] = 1, Tk[ek] = 4, wk[ek] = 4 * kk[ek] + 2 * kk[ek + 1];
      for (Sk[Xk - 1] = 2, Tk[Xk - 1] = 7, wk[Xk - 1] = 8 * kk[Xk - 1] + kk[Xk], ek = 1; ek < Xk; ++ek) Ck = Sk[ek] / Tk[ek - 1], Tk[ek] -= Ck, wk[ek] -= Ck * wk[ek - 1];
      for (Sk[Xk - 1] = wk[Xk - 1] / Tk[Xk - 1], ek = Xk - 2; ek >= 0; --ek) Sk[ek] = (wk[ek] - Sk[ek + 1]) / Tk[ek];
      for (Tk[Xk - 1] = (kk[Xk] + Sk[Xk - 1]) / 2, ek = 0; ek < Xk - 1; ++ek) Tk[ek] = 2 * kk[ek + 1] - Sk[ek + 1];
      return [Sk, Tk]
    }

    function Rk(kk, ek) {
      this._context = kk, this._t = ek
    }
    Yk.prototype = {
      areaStart: Sk,
      areaEnd: Sk,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(kk, ek) {
        kk = +kk, ek = +ek, this._point ? this._context.lineTo(kk, ek) : (this._point = 1, this._context.moveTo(kk, ek))
      }
    }, dk.prototype = {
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
      point: function(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(kk, ek) : this._context.moveTo(kk, ek);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(kk, ek)
        }
      }
    }, xk.prototype = {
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
            Pk(this, this._t0, Jk(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(kk, ek) {
        var Ck = NaN;
        if (ek = +ek, (kk = +kk) !== this._x1 || ek !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(kk, ek) : this._context.moveTo(kk, ek);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Pk(this, Jk(this, Ck = Qk(this, kk, ek)), Ck);
              break;
            default:
              Pk(this, this._t0, Ck = Qk(this, kk, ek))
          }
          this._x0 = this._x1, this._x1 = kk, this._y0 = this._y1, this._y1 = ek, this._t0 = Ck
        }
      }
    }, (ck.prototype = Object.create(xk.prototype)).point = function(kk, ek) {
      xk.prototype.point.call(this, ek, kk)
    }, Ak.prototype = {
      moveTo: function(kk, ek) {
        this._context.moveTo(ek, kk)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(kk, ek) {
        this._context.lineTo(ek, kk)
      },
      bezierCurveTo: function(kk, ek, Ck, Xk, Sk, Tk) {
        this._context.bezierCurveTo(ek, kk, Xk, Ck, Tk, Sk)
      }
    }, yk.prototype = {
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
        var kk = this._x,
          ek = this._y,
          Ck = kk.length;
        if (Ck)
          if (this._line ? this._context.lineTo(kk[0], ek[0]) : this._context.moveTo(kk[0], ek[0]), 2 === Ck) this._context.lineTo(kk[1], ek[1]);
          else
            for (var Xk = Uk(kk), Sk = Uk(ek), Tk = 0, wk = 1; wk < Ck; ++Tk, ++wk) this._context.bezierCurveTo(Xk[0][Tk], Sk[0][Tk], Xk[1][Tk], Sk[1][Tk], kk[wk], ek[wk]);
        (this._line || 0 !== this._line && 1 === Ck) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(kk, ek) {
        this._x.push(+kk), this._y.push(+ek)
      }
    }, Rk.prototype = {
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
      point: function(kk, ek) {
        switch (kk = +kk, ek = +ek, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(kk, ek) : this._context.moveTo(kk, ek);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, ek), this._context.lineTo(kk, ek);
            else {
              var Ck = this._x * (1 - this._t) + kk * this._t;
              this._context.lineTo(Ck, this._y), this._context.lineTo(Ck, ek)
            }
        }
        this._x = kk, this._y = ek
      }
    };
    var lk = Ck(10050),
      pk = Ck(9934),
      nk = Ck(9937);

    function fk(kk) {
      return kk[0]
    }

    function Zk(kk) {
      return kk[1]
    }

    function ak(kk, ek) {
      var Ck = (0, pk.e)(!0),
        Xk = null,
        Sk = uk,
        Tk = null,
        wk = (0, nk.e)(ik);

      function ik(ik) {
        var Gk, Vk, Yk, dk = (ik = (0, lk.c)(ik)).length,
          uk = !1;
        for (null == Xk && (Tk = Sk(Yk = wk())), Gk = 0; Gk <= dk; ++Gk) !(Gk < dk && Ck(Vk = ik[Gk], Gk, ik)) === uk && ((uk = !uk) ? Tk.lineStart() : Tk.lineEnd()), uk && Tk.point(+kk(Vk, Gk, ik), +ek(Vk, Gk, ik));
        if (Yk) return Tk = null, Yk + "" || null
      }
      return kk = "function" === typeof kk ? kk : void 0 === kk ? fk : (0, pk.e)(kk), ek = "function" === typeof ek ? ek : void 0 === ek ? Zk : (0, pk.e)(ek), ik.x = function(ek) {
        return arguments.length ? (kk = "function" === typeof ek ? ek : (0, pk.e)(+ek), ik) : kk
      }, ik.y = function(kk) {
        return arguments.length ? (ek = "function" === typeof kk ? kk : (0, pk.e)(+kk), ik) : ek
      }, ik.defined = function(kk) {
        return arguments.length ? (Ck = "function" === typeof kk ? kk : (0, pk.e)(!!kk), ik) : Ck
      }, ik.curve = function(kk) {
        return arguments.length ? (Sk = kk, null != Xk && (Tk = Sk(Xk)), ik) : Sk
      }, ik.context = function(kk) {
        return arguments.length ? (null == kk ? Xk = Tk = null : Tk = Sk(Xk = kk), ik) : Xk
      }, ik
    }

    function qk(kk, ek, Ck) {
      var Xk = null,
        Sk = (0, pk.e)(!0),
        Tk = null,
        wk = uk,
        ik = null,
        Gk = (0, nk.e)(Vk);

      function Vk(Vk) {
        var Yk, dk, uk, Kk, Qk, Jk = (Vk = (0, lk.c)(Vk)).length,
          Pk = !1,
          xk = new Array(Jk),
          ck = new Array(Jk);
        for (null == Tk && (ik = wk(Qk = Gk())), Yk = 0; Yk <= Jk; ++Yk) {
          if (!(Yk < Jk && Sk(Kk = Vk[Yk], Yk, Vk)) === Pk)
            if (Pk = !Pk) dk = Yk, ik.areaStart(), ik.lineStart();
            else {
              for (ik.lineEnd(), ik.lineStart(), uk = Yk - 1; uk >= dk; --uk) ik.point(xk[uk], ck[uk]);
              ik.lineEnd(), ik.areaEnd()
            } Pk && (xk[Yk] = +kk(Kk, Yk, Vk), ck[Yk] = +ek(Kk, Yk, Vk), ik.point(Xk ? +Xk(Kk, Yk, Vk) : xk[Yk], Ck ? +Ck(Kk, Yk, Vk) : ck[Yk]))
        }
        if (Qk) return ik = null, Qk + "" || null
      }

      function Yk() {
        return ak().defined(Sk).curve(wk).context(Tk)
      }
      return kk = "function" === typeof kk ? kk : void 0 === kk ? fk : (0, pk.e)(+kk), ek = "function" === typeof ek ? ek : void 0 === ek ? (0, pk.e)(0) : (0, pk.e)(+ek), Ck = "function" === typeof Ck ? Ck : void 0 === Ck ? Zk : (0, pk.e)(+Ck), Vk.x = function(ek) {
        return arguments.length ? (kk = "function" === typeof ek ? ek : (0, pk.e)(+ek), Xk = null, Vk) : kk
      }, Vk.x0 = function(ek) {
        return arguments.length ? (kk = "function" === typeof ek ? ek : (0, pk.e)(+ek), Vk) : kk
      }, Vk.x1 = function(kk) {
        return arguments.length ? (Xk = null == kk ? null : "function" === typeof kk ? kk : (0, pk.e)(+kk), Vk) : Xk
      }, Vk.y = function(kk) {
        return arguments.length ? (ek = "function" === typeof kk ? kk : (0, pk.e)(+kk), Ck = null, Vk) : ek
      }, Vk.y0 = function(kk) {
        return arguments.length ? (ek = "function" === typeof kk ? kk : (0, pk.e)(+kk), Vk) : ek
      }, Vk.y1 = function(kk) {
        return arguments.length ? (Ck = null == kk ? null : "function" === typeof kk ? kk : (0, pk.e)(+kk), Vk) : Ck
      }, Vk.lineX0 = Vk.lineY0 = function() {
        return Yk().x(kk).y(ek)
      }, Vk.lineY1 = function() {
        return Yk().x(kk).y(Ck)
      }, Vk.lineX1 = function() {
        return Yk().x(Xk).y(ek)
      }, Vk.defined = function(kk) {
        return arguments.length ? (Sk = "function" === typeof kk ? kk : (0, pk.e)(!!kk), Vk) : Sk
      }, Vk.curve = function(kk) {
        return arguments.length ? (wk = kk, null != Tk && (ik = wk(Tk)), Vk) : wk
      }, Vk.context = function(kk) {
        return arguments.length ? (null == kk ? Tk = ik = null : ik = wk(Tk = kk), Vk) : Tk
      }, Vk
    }
    var bk = Ck(9880),
      rk = Ck.n(bk),
      Mk = Ck(9117),
      jk = Ck.n(Mk),
      Lk = Ck(8914),
      zk = Ck(9299),
      hk = Ck(9273),
      Dk = Ck(9019);

    function Ek(kk) {
      return Ek = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ek(kk)
    }

    function sk() {
      return sk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, sk.apply(this, arguments)
    }

    function Ik(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function tk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Ik(Object(Ck), !0).forEach((function(ek) {
          Wk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Ik(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Wk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Ek(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Ek(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Ek(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Hk = {
        curveBasisClosed: function(kk) {
          return new ik(kk)
        },
        curveBasisOpen: function(kk) {
          return new Gk(kk)
        },
        curveBasis: function(kk) {
          return new wk(kk)
        },
        curveBumpX: function(kk) {
          return new Vk(kk, !0)
        },
        curveBumpY: function(kk) {
          return new Vk(kk, !1)
        },
        curveLinearClosed: function(kk) {
          return new Yk(kk)
        },
        curveLinear: uk,
        curveMonotoneX: function(kk) {
          return new xk(kk)
        },
        curveMonotoneY: function(kk) {
          return new ck(kk)
        },
        curveNatural: function(kk) {
          return new yk(kk)
        },
        curveStep: function(kk) {
          return new Rk(kk, .5)
        },
        curveStepAfter: function(kk) {
          return new Rk(kk, 1)
        },
        curveStepBefore: function(kk) {
          return new Rk(kk, 0)
        }
      },
      vk = function(kk) {
        return kk.x === +kk.x && kk.y === +kk.y
      },
      mk = function(kk) {
        return kk.x
      },
      Ok = function(kk) {
        return kk.y
      },
      gk = function(kk) {
        var ek, Ck = kk.type,
          Xk = void 0 === Ck ? "linear" : Ck,
          Sk = kk.points,
          Tk = void 0 === Sk ? [] : Sk,
          wk = kk.baseLine,
          ik = kk.layout,
          Gk = kk.connectNulls,
          Vk = void 0 !== Gk && Gk,
          Yk = function(kk, ek) {
            if (jk()(kk)) return kk;
            var Ck = "curve".concat(rk()(kk));
            return "curveMonotone" !== Ck && "curveBump" !== Ck || !ek ? Hk[Ck] || uk : Hk["".concat(Ck).concat("vertical" === ek ? "Y" : "X")]
          }(Xk, ik),
          dk = Vk ? Tk.filter((function(kk) {
            return vk(kk)
          })) : Tk;
        if (Array.isArray(wk)) {
          var Kk = Vk ? wk.filter((function(kk) {
              return vk(kk)
            })) : wk,
            Qk = dk.map((function(kk, ek) {
              return tk(tk({}, kk), {}, {
                base: Kk[ek]
              })
            }));
          return (ek = "vertical" === ik ? qk().y(Ok).x1(mk).x0((function(kk) {
            return kk.base.x
          })) : qk().x(mk).y1(Ok).y0((function(kk) {
            return kk.base.y
          }))).defined(vk).curve(Yk), ek(Qk)
        }
        return (ek = "vertical" === ik && (0, Dk.A)(wk) ? qk().y(Ok).x1(mk).x0(wk) : (0, Dk.A)(wk) ? qk().x(mk).y1(Ok).y0(wk) : ak().x(mk).y(Ok)).defined(vk).curve(Yk), ek(dk)
      },
      Nk = function(kk) {
        var ek = kk.className,
          Ck = kk.points,
          Sk = kk.path,
          Tk = kk.pathRef;
        if ((!Ck || !Ck.length) && !Sk) return null;
        var wk = Ck && Ck.length ? gk(kk) : Sk;
        return Xk.createElement("path", sk({}, (0, hk.c)(kk, !1), (0, zk.h)(kk), {
          className: (0, Lk.d)("recharts-curve", ek),
          d: wk,
          ref: Tk
        }))
      }
  },
  9944: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9299),
      wk = Ck(9273);

    function ik() {
      return ik = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, ik.apply(this, arguments)
    }
    var Gk = function(kk) {
      var ek = kk.cx,
        Ck = kk.cy,
        Gk = kk.r,
        Vk = kk.className,
        Yk = (0, Sk.d)("recharts-dot", Vk);
      return ek === +ek && Ck === +Ck && Gk === +Gk ? Xk.createElement("circle", ik({}, (0, wk.c)(kk, !1), (0, Tk.h)(kk), {
        className: Yk,
        cx: ek,
        cy: Ck,
        r: Gk
      })) : null
    }
  },
  9949: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => xk,
      d: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9956),
      wk = Ck(9273);

    function ik(kk) {
      return ik = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, ik(kk)
    }

    function Gk() {
      return Gk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Gk.apply(this, arguments)
    }

    function Vk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Yk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Yk(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function dk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function uk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? dk(Object(Ck), !0).forEach((function(ek) {
          Kk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : dk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Kk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != ik(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != ik(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == ik(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Qk = function(kk, ek, Ck, Xk, Sk) {
        var Tk, wk = Math.min(Math.abs(Ck) / 2, Math.abs(Xk) / 2),
          ik = Xk >= 0 ? 1 : -1,
          Gk = Ck >= 0 ? 1 : -1,
          Vk = Xk >= 0 && Ck >= 0 || Xk < 0 && Ck < 0 ? 1 : 0;
        if (wk > 0 && Sk instanceof Array) {
          for (var Yk = [0, 0, 0, 0], dk = 0; dk < 4; dk++) Yk[dk] = Sk[dk] > wk ? wk : Sk[dk];
          Tk = "M".concat(kk, ",").concat(ek + ik * Yk[0]), Yk[0] > 0 && (Tk += "A ".concat(Yk[0], ",").concat(Yk[0], ",0,0,").concat(Vk, ",").concat(kk + Gk * Yk[0], ",").concat(ek)), Tk += "L ".concat(kk + Ck - Gk * Yk[1], ",").concat(ek), Yk[1] > 0 && (Tk += "A ".concat(Yk[1], ",").concat(Yk[1], ",0,0,").concat(Vk, ",\n        ").concat(kk + Ck, ",").concat(ek + ik * Yk[1])), Tk += "L ".concat(kk + Ck, ",").concat(ek + Xk - ik * Yk[2]), Yk[2] > 0 && (Tk += "A ".concat(Yk[2], ",").concat(Yk[2], ",0,0,").concat(Vk, ",\n        ").concat(kk + Ck - Gk * Yk[2], ",").concat(ek + Xk)), Tk += "L ".concat(kk + Gk * Yk[3], ",").concat(ek + Xk), Yk[3] > 0 && (Tk += "A ".concat(Yk[3], ",").concat(Yk[3], ",0,0,").concat(Vk, ",\n        ").concat(kk, ",").concat(ek + Xk - ik * Yk[3])), Tk += "Z"
        } else if (wk > 0 && Sk === +Sk && Sk > 0) {
          var uk = Math.min(wk, Sk);
          Tk = "M ".concat(kk, ",").concat(ek + ik * uk, "\n            A ").concat(uk, ",").concat(uk, ",0,0,").concat(Vk, ",").concat(kk + Gk * uk, ",").concat(ek, "\n            L ").concat(kk + Ck - Gk * uk, ",").concat(ek, "\n            A ").concat(uk, ",").concat(uk, ",0,0,").concat(Vk, ",").concat(kk + Ck, ",").concat(ek + ik * uk, "\n            L ").concat(kk + Ck, ",").concat(ek + Xk - ik * uk, "\n            A ").concat(uk, ",").concat(uk, ",0,0,").concat(Vk, ",").concat(kk + Ck - Gk * uk, ",").concat(ek + Xk, "\n            L ").concat(kk + Gk * uk, ",").concat(ek + Xk, "\n            A ").concat(uk, ",").concat(uk, ",0,0,").concat(Vk, ",").concat(kk, ",").concat(ek + Xk - ik * uk, " Z")
        } else Tk = "M ".concat(kk, ",").concat(ek, " h ").concat(Ck, " v ").concat(Xk, " h ").concat(-Ck, " Z");
        return Tk
      },
      Jk = function(kk, ek) {
        if (!kk || !ek) return !1;
        var Ck = kk.x,
          Xk = kk.y,
          Sk = ek.x,
          Tk = ek.y,
          wk = ek.width,
          ik = ek.height;
        if (Math.abs(wk) > 0 && Math.abs(ik) > 0) {
          var Gk = Math.min(Sk, Sk + wk),
            Vk = Math.max(Sk, Sk + wk),
            Yk = Math.min(Tk, Tk + ik),
            dk = Math.max(Tk, Tk + ik);
          return Ck >= Gk && Ck <= Vk && Xk >= Yk && Xk <= dk
        }
        return !1
      },
      Pk = {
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
      xk = function(kk) {
        var ek = uk(uk({}, Pk), kk),
          Ck = (0, Xk.useRef)(),
          ik = Vk((0, Xk.useState)(-1), 2),
          Yk = ik[0],
          dk = ik[1];
        (0, Xk.useEffect)((function() {
          if (Ck.current && Ck.current.getTotalLength) try {
            var kk = Ck.current.getTotalLength();
            kk && dk(kk)
          } catch (ek) {}
        }), []);
        var Kk = ek.x,
          Jk = ek.y,
          xk = ek.width,
          ck = ek.height,
          Ak = ek.radius,
          yk = ek.className,
          Uk = ek.animationEasing,
          Rk = ek.animationDuration,
          lk = ek.animationBegin,
          pk = ek.isAnimationActive,
          nk = ek.isUpdateAnimationActive;
        if (Kk !== +Kk || Jk !== +Jk || xk !== +xk || ck !== +ck || 0 === xk || 0 === ck) return null;
        var fk = (0, Sk.d)("recharts-rectangle", yk);
        return nk ? Xk.createElement(Tk.d, {
          canBegin: Yk > 0,
          from: {
            width: xk,
            height: ck,
            x: Kk,
            y: Jk
          },
          to: {
            width: xk,
            height: ck,
            x: Kk,
            y: Jk
          },
          duration: Rk,
          animationEasing: Uk,
          isActive: nk
        }, (function(kk) {
          var Sk = kk.width,
            ik = kk.height,
            Vk = kk.x,
            dk = kk.y;
          return Xk.createElement(Tk.d, {
            canBegin: Yk > 0,
            from: "0px ".concat(-1 === Yk ? 1 : Yk, "px"),
            to: "".concat(Yk, "px 0px"),
            attributeName: "strokeDasharray",
            xd: lk,
            duration: Rk,
            isActive: pk,
            easing: Uk
          }, Xk.createElement("path", Gk({}, (0, wk.c)(ek, !0), {
            className: fk,
            d: Qk(Vk, dk, Sk, ik, Ak),
            ref: Ck
          })))
        })) : Xk.createElement("path", Gk({}, (0, wk.c)(ek, !0), {
          className: fk,
          d: Qk(Kk, Jk, xk, ck, Ak)
        }))
      }
  },
  10156: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(8914),
      Tk = Ck(9273),
      wk = Ck(10062),
      ik = Ck(9019);

    function Gk(kk) {
      return Gk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Gk(kk)
    }

    function Vk() {
      return Vk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Vk.apply(this, arguments)
    }

    function Yk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function dk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Yk(Object(Ck), !0).forEach((function(ek) {
          uk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Yk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function uk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Gk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Gk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Gk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Kk = function(kk) {
        var ek = kk.cx,
          Ck = kk.cy,
          Xk = kk.radius,
          Sk = kk.angle,
          Tk = kk.sign,
          ik = kk.isExternal,
          Gk = kk.cornerRadius,
          Vk = kk.cornerIsExternal,
          Yk = Gk * (ik ? 1 : -1) + Xk,
          dk = Math.asin(Gk / Yk) / wk.b,
          uk = Vk ? Sk : Sk + Tk * dk,
          Kk = Vk ? Sk - Tk * dk : Sk;
        return {
          center: (0, wk.h)(ek, Ck, Yk, uk),
          circleTangency: (0, wk.h)(ek, Ck, Xk, uk),
          lineTangency: (0, wk.h)(ek, Ck, Yk * Math.cos(dk * wk.b), Kk),
          wd: dk
        }
      },
      Qk = function(kk) {
        var ek = kk.cx,
          Ck = kk.cy,
          Xk = kk.innerRadius,
          Sk = kk.outerRadius,
          Tk = kk.startAngle,
          Gk = function(kk, ek) {
            return (0, ik.G)(ek - kk) * Math.min(Math.abs(ek - kk), 359.999)
          }(Tk, kk.endAngle),
          Vk = Tk + Gk,
          Yk = (0, wk.h)(ek, Ck, Sk, Tk),
          dk = (0, wk.h)(ek, Ck, Sk, Vk),
          uk = "M ".concat(Yk.x, ",").concat(Yk.y, "\n    A ").concat(Sk, ",").concat(Sk, ",0,\n    ").concat(+(Math.abs(Gk) > 180), ",").concat(+(Tk > Vk), ",\n    ").concat(dk.x, ",").concat(dk.y, "\n  ");
        if (Xk > 0) {
          var Kk = (0, wk.h)(ek, Ck, Xk, Tk),
            Qk = (0, wk.h)(ek, Ck, Xk, Vk);
          uk += "L ".concat(Qk.x, ",").concat(Qk.y, "\n            A ").concat(Xk, ",").concat(Xk, ",0,\n            ").concat(+(Math.abs(Gk) > 180), ",").concat(+(Tk <= Vk), ",\n            ").concat(Kk.x, ",").concat(Kk.y, " Z")
        } else uk += "L ".concat(ek, ",").concat(Ck, " Z");
        return uk
      },
      Jk = {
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
      Pk = function(kk) {
        var ek = dk(dk({}, Jk), kk),
          Ck = ek.cx,
          wk = ek.cy,
          Gk = ek.innerRadius,
          Yk = ek.outerRadius,
          uk = ek.cornerRadius,
          Pk = ek.forceCornerRadius,
          xk = ek.cornerIsExternal,
          ck = ek.startAngle,
          Ak = ek.endAngle,
          yk = ek.className;
        if (Yk < Gk || ck === Ak) return null;
        var Uk, Rk = (0, Sk.d)("recharts-sector", yk),
          lk = Yk - Gk,
          pk = (0, ik.n)(uk, lk, 0, !0);
        return Uk = pk > 0 && Math.abs(ck - Ak) < 360 ? function(kk) {
          var ek = kk.cx,
            Ck = kk.cy,
            Xk = kk.innerRadius,
            Sk = kk.outerRadius,
            Tk = kk.cornerRadius,
            wk = kk.forceCornerRadius,
            Gk = kk.cornerIsExternal,
            Vk = kk.startAngle,
            Yk = kk.endAngle,
            dk = (0, ik.G)(Yk - Vk),
            uk = Kk({
              cx: ek,
              cy: Ck,
              radius: Sk,
              angle: Vk,
              sign: dk,
              cornerRadius: Tk,
              cornerIsExternal: Gk
            }),
            Jk = uk.circleTangency,
            Pk = uk.lineTangency,
            xk = uk.wd,
            ck = Kk({
              cx: ek,
              cy: Ck,
              radius: Sk,
              angle: Yk,
              sign: -dk,
              cornerRadius: Tk,
              cornerIsExternal: Gk
            }),
            Ak = ck.circleTangency,
            yk = ck.lineTangency,
            Uk = ck.wd,
            Rk = Gk ? Math.abs(Vk - Yk) : Math.abs(Vk - Yk) - xk - Uk;
          if (Rk < 0) return wk ? "M ".concat(Pk.x, ",").concat(Pk.y, "\n        a").concat(Tk, ",").concat(Tk, ",0,0,1,").concat(2 * Tk, ",0\n        a").concat(Tk, ",").concat(Tk, ",0,0,1,").concat(2 * -Tk, ",0\n      ") : Qk({
            cx: ek,
            cy: Ck,
            innerRadius: Xk,
            outerRadius: Sk,
            startAngle: Vk,
            endAngle: Yk
          });
          var lk = "M ".concat(Pk.x, ",").concat(Pk.y, "\n    A").concat(Tk, ",").concat(Tk, ",0,0,").concat(+(dk < 0), ",").concat(Jk.x, ",").concat(Jk.y, "\n    A").concat(Sk, ",").concat(Sk, ",0,").concat(+(Rk > 180), ",").concat(+(dk < 0), ",").concat(Ak.x, ",").concat(Ak.y, "\n    A").concat(Tk, ",").concat(Tk, ",0,0,").concat(+(dk < 0), ",").concat(yk.x, ",").concat(yk.y, "\n  ");
          if (Xk > 0) {
            var pk = Kk({
                cx: ek,
                cy: Ck,
                radius: Xk,
                angle: Vk,
                sign: dk,
                isExternal: !0,
                cornerRadius: Tk,
                cornerIsExternal: Gk
              }),
              nk = pk.circleTangency,
              fk = pk.lineTangency,
              Zk = pk.wd,
              ak = Kk({
                cx: ek,
                cy: Ck,
                radius: Xk,
                angle: Yk,
                sign: -dk,
                isExternal: !0,
                cornerRadius: Tk,
                cornerIsExternal: Gk
              }),
              qk = ak.circleTangency,
              bk = ak.lineTangency,
              rk = ak.wd,
              Mk = Gk ? Math.abs(Vk - Yk) : Math.abs(Vk - Yk) - Zk - rk;
            if (Mk < 0 && 0 === Tk) return "".concat(lk, "L").concat(ek, ",").concat(Ck, "Z");
            lk += "L".concat(bk.x, ",").concat(bk.y, "\n      A").concat(Tk, ",").concat(Tk, ",0,0,").concat(+(dk < 0), ",").concat(qk.x, ",").concat(qk.y, "\n      A").concat(Xk, ",").concat(Xk, ",0,").concat(+(Mk > 180), ",").concat(+(dk > 0), ",").concat(nk.x, ",").concat(nk.y, "\n      A").concat(Tk, ",").concat(Tk, ",0,0,").concat(+(dk < 0), ",").concat(fk.x, ",").concat(fk.y, "Z")
          } else lk += "L".concat(ek, ",").concat(Ck, "Z");
          return lk
        }({
          cx: Ck,
          cy: wk,
          innerRadius: Gk,
          outerRadius: Yk,
          cornerRadius: Math.min(pk, lk / 2),
          forceCornerRadius: Pk,
          cornerIsExternal: xk,
          startAngle: ck,
          endAngle: Ak
        }) : Qk({
          cx: Ck,
          cy: wk,
          innerRadius: Gk,
          outerRadius: Yk,
          startAngle: ck,
          endAngle: Ak
        }), Xk.createElement("path", Vk({}, (0, Tk.c)(ek, !0), {
          className: Rk,
          d: Uk,
          role: "img"
        }))
      }
  },
  9872: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => tk
    });
    var Xk = Ck(62),
      Sk = Ck(9880),
      Tk = Ck.n(Sk);
    Math.abs, Math.atan2;
    const wk = Math.cos,
      ik = (Math.max, Math.min, Math.sin),
      Gk = Math.sqrt,
      Vk = Math.PI,
      Yk = 2 * Vk;
    const dk = {
        draw(kk, ek) {
          const Ck = Gk(ek / Vk);
          kk.moveTo(Ck, 0), kk.arc(0, 0, Ck, 0, Yk)
        }
      },
      uk = {
        draw(kk, ek) {
          const Ck = Gk(ek / 5) / 2;
          kk.moveTo(-3 * Ck, -Ck), kk.lineTo(-Ck, -Ck), kk.lineTo(-Ck, -3 * Ck), kk.lineTo(Ck, -3 * Ck), kk.lineTo(Ck, -Ck), kk.lineTo(3 * Ck, -Ck), kk.lineTo(3 * Ck, Ck), kk.lineTo(Ck, Ck), kk.lineTo(Ck, 3 * Ck), kk.lineTo(-Ck, 3 * Ck), kk.lineTo(-Ck, Ck), kk.lineTo(-3 * Ck, Ck), kk.closePath()
        }
      },
      Kk = Gk(1 / 3),
      Qk = 2 * Kk,
      Jk = {
        draw(kk, ek) {
          const Ck = Gk(ek / Qk),
            Xk = Ck * Kk;
          kk.moveTo(0, -Ck), kk.lineTo(Xk, 0), kk.lineTo(0, Ck), kk.lineTo(-Xk, 0), kk.closePath()
        }
      },
      Pk = {
        draw(kk, ek) {
          const Ck = Gk(ek),
            Xk = -Ck / 2;
          kk.rect(Xk, Xk, Ck, Ck)
        }
      },
      xk = ik(Vk / 10) / ik(7 * Vk / 10),
      ck = ik(Yk / 10) * xk,
      Ak = -wk(Yk / 10) * xk,
      yk = {
        draw(kk, ek) {
          const Ck = Gk(.8908130915292852 * ek),
            Xk = ck * Ck,
            Sk = Ak * Ck;
          kk.moveTo(0, -Ck), kk.lineTo(Xk, Sk);
          for (let Tk = 1; Tk < 5; ++Tk) {
            const ek = Yk * Tk / 5,
              Gk = wk(ek),
              Vk = ik(ek);
            kk.lineTo(Vk * Ck, -Gk * Ck), kk.lineTo(Gk * Xk - Vk * Sk, Vk * Xk + Gk * Sk)
          }
          kk.closePath()
        }
      },
      Uk = Gk(3),
      Rk = {
        draw(kk, ek) {
          const Ck = -Gk(ek / (3 * Uk));
          kk.moveTo(0, 2 * Ck), kk.lineTo(-Uk * Ck, -Ck), kk.lineTo(Uk * Ck, -Ck), kk.closePath()
        }
      },
      lk = -.5,
      pk = Gk(3) / 2,
      nk = 1 / Gk(12),
      fk = 3 * (nk / 2 + 1),
      Zk = {
        draw(kk, ek) {
          const Ck = Gk(ek / fk),
            Xk = Ck / 2,
            Sk = Ck * nk,
            Tk = Xk,
            wk = Ck * nk + Ck,
            ik = -Tk,
            Vk = wk;
          kk.moveTo(Xk, Sk), kk.lineTo(Tk, wk), kk.lineTo(ik, Vk), kk.lineTo(lk * Xk - pk * Sk, pk * Xk + lk * Sk), kk.lineTo(lk * Tk - pk * wk, pk * Tk + lk * wk), kk.lineTo(lk * ik - pk * Vk, pk * ik + lk * Vk), kk.lineTo(lk * Xk + pk * Sk, lk * Sk - pk * Xk), kk.lineTo(lk * Tk + pk * wk, lk * wk - pk * Tk), kk.lineTo(lk * ik + pk * Vk, lk * Vk - pk * ik), kk.closePath()
        }
      };
    var ak = Ck(9934),
      qk = Ck(9937);
    Gk(3), Gk(3);
    var bk = Ck(8914),
      rk = Ck(9273);

    function Mk(kk) {
      return Mk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Mk(kk)
    }
    var jk = ["type", "size", "sizeType"];

    function Lk() {
      return Lk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Lk.apply(this, arguments)
    }

    function zk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function hk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? zk(Object(Ck), !0).forEach((function(ek) {
          Dk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : zk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Dk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Mk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Mk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Mk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ek(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var sk = {
        symbolCircle: dk,
        symbolCross: uk,
        symbolDiamond: Jk,
        symbolSquare: Pk,
        symbolStar: yk,
        symbolTriangle: Rk,
        symbolWye: Zk
      },
      Ik = Math.PI / 180,
      tk = function(kk) {
        var ek = kk.type,
          Ck = void 0 === ek ? "circle" : ek,
          Sk = kk.size,
          wk = void 0 === Sk ? 64 : Sk,
          ik = kk.sizeType,
          Gk = void 0 === ik ? "area" : ik,
          Vk = hk(hk({}, Ek(kk, jk)), {}, {
            type: Ck,
            size: wk,
            sizeType: Gk
          }),
          Yk = Vk.className,
          uk = Vk.cx,
          Kk = Vk.cy,
          Qk = (0, rk.c)(Vk, !0);
        return uk === +uk && Kk === +Kk && wk === +wk ? Xk.createElement("path", Lk({}, Qk, {
          className: (0, bk.d)("recharts-symbols", Yk),
          transform: "translate(".concat(uk, ", ").concat(Kk, ")"),
          d: function() {
            var kk = function(kk) {
                var ek = "symbol".concat(Tk()(kk));
                return sk[ek] || dk
              }(Ck),
              ek = function(kk, ek) {
                let Ck = null,
                  Xk = (0, qk.e)(Sk);

                function Sk() {
                  let Sk;
                  if (Ck || (Ck = Sk = Xk()), kk.apply(this, arguments).draw(Ck, +ek.apply(this, arguments)), Sk) return Ck = null, Sk + "" || null
                }
                return kk = "function" === typeof kk ? kk : (0, ak.e)(kk || dk), ek = "function" === typeof ek ? ek : (0, ak.e)(void 0 === ek ? 64 : +ek), Sk.type = function(ek) {
                  return arguments.length ? (kk = "function" === typeof ek ? ek : (0, ak.e)(ek), Sk) : kk
                }, Sk.size = function(kk) {
                  return arguments.length ? (ek = "function" === typeof kk ? kk : (0, ak.e)(+kk), Sk) : ek
                }, Sk.context = function(kk) {
                  return arguments.length ? (Ck = null == kk ? null : kk, Sk) : Ck
                }, Sk
              }().type(kk).size(function(kk, ek, Ck) {
                if ("area" === ek) return kk;
                switch (Ck) {
                  case "cross":
                    return 5 * kk * kk / 9;
                  case "diamond":
                    return .5 * kk * kk / Math.sqrt(3);
                  case "square":
                    return kk * kk;
                  case "star":
                    var Xk = 18 * Ik;
                    return 1.25 * kk * kk * (Math.tan(Xk) - Math.tan(2 * Xk) * Math.pow(Math.tan(Xk), 2));
                  case "triangle":
                    return Math.sqrt(3) * kk * kk / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * kk * kk / 8;
                  default:
                    return Math.PI * kk * kk / 4
                }
              }(wk, Gk, Ck));
            return ek()
          }()
        })) : null
      };
    tk.registerSymbol = function(kk, ek) {
      sk["symbol".concat(Tk()(kk))] = ek
    }
  },
  10134: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Dk,
      f: () => vk,
      h: () => Ek,
      l: () => sk,
      p: () => Ik
    });
    var Xk = Ck(62),
      Sk = Ck(9117),
      Tk = Ck.n(Sk),
      wk = Ck(10136),
      ik = Ck.n(wk),
      Gk = Ck(10152),
      Vk = Ck.n(Gk),
      Yk = Ck(10028),
      dk = Ck.n(Yk),
      uk = Ck(9949),
      Kk = Ck(8914),
      Qk = Ck(9956),
      Jk = Ck(9273);

    function Pk(kk) {
      return Pk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Pk(kk)
    }

    function xk() {
      return xk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck) Object.prototype.hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, xk.apply(this, arguments)
    }

    function ck(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Ak(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Ak(kk, ek)
      }(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ak(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function yk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Uk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? yk(Object(Ck), !0).forEach((function(ek) {
          Rk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : yk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Rk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Pk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Pk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Pk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var lk = function(kk, ek, Ck, Xk, Sk) {
        var Tk, wk = Ck - Xk;
        return Tk = "M ".concat(kk, ",").concat(ek), Tk += "L ".concat(kk + Ck, ",").concat(ek), Tk += "L ".concat(kk + Ck - wk / 2, ",").concat(ek + Sk), Tk += "L ".concat(kk + Ck - wk / 2 - Xk, ",").concat(ek + Sk), Tk += "L ".concat(kk, ",").concat(ek, " Z")
      },
      pk = {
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
      nk = function(kk) {
        var ek = Uk(Uk({}, pk), kk),
          Ck = (0, Xk.useRef)(),
          Sk = ck((0, Xk.useState)(-1), 2),
          Tk = Sk[0],
          wk = Sk[1];
        (0, Xk.useEffect)((function() {
          if (Ck.current && Ck.current.getTotalLength) try {
            var kk = Ck.current.getTotalLength();
            kk && wk(kk)
          } catch (ek) {}
        }), []);
        var ik = ek.x,
          Gk = ek.y,
          Vk = ek.upperWidth,
          Yk = ek.lowerWidth,
          dk = ek.height,
          uk = ek.className,
          Pk = ek.animationEasing,
          Ak = ek.animationDuration,
          yk = ek.animationBegin,
          Rk = ek.isUpdateAnimationActive;
        if (ik !== +ik || Gk !== +Gk || Vk !== +Vk || Yk !== +Yk || dk !== +dk || 0 === Vk && 0 === Yk || 0 === dk) return null;
        var nk = (0, Kk.d)("recharts-trapezoid", uk);
        return Rk ? Xk.createElement(Qk.d, {
          canBegin: Tk > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: dk,
            x: ik,
            y: Gk
          },
          to: {
            upperWidth: Vk,
            lowerWidth: Yk,
            height: dk,
            x: ik,
            y: Gk
          },
          duration: Ak,
          animationEasing: Pk,
          isActive: Rk
        }, (function(kk) {
          var Sk = kk.upperWidth,
            wk = kk.lowerWidth,
            ik = kk.height,
            Gk = kk.x,
            Vk = kk.y;
          return Xk.createElement(Qk.d, {
            canBegin: Tk > 0,
            from: "0px ".concat(-1 === Tk ? 1 : Tk, "px"),
            to: "".concat(Tk, "px 0px"),
            attributeName: "strokeDasharray",
            xd: yk,
            duration: Ak,
            easing: Pk
          }, Xk.createElement("path", xk({}, (0, Jk.c)(ek, !0), {
            className: nk,
            d: lk(Gk, Vk, Sk, wk, ik),
            ref: Ck
          })))
        })) : Xk.createElement("g", null, Xk.createElement("path", xk({}, (0, Jk.c)(ek, !0), {
          className: nk,
          d: lk(ik, Gk, Vk, Yk, dk)
        })))
      },
      fk = Ck(10156),
      Zk = Ck(9786),
      ak = Ck(9872),
      qk = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function bk(kk) {
      return bk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, bk(kk)
    }

    function rk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Mk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function jk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Mk(Object(Ck), !0).forEach((function(ek) {
          Lk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Mk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Lk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != bk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != bk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == bk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function zk(kk, ek) {
      return jk(jk({}, ek), kk)
    }

    function hk(kk) {
      var ek = kk.shapeType,
        Ck = kk.elementProps;
      switch (ek) {
        case "rectangle":
          return Xk.createElement(uk.c, Ck);
        case "trapezoid":
          return Xk.createElement(nk, Ck);
        case "sector":
          return Xk.createElement(fk.b, Ck);
        case "symbols":
          if (function(kk) {
              return "symbols" === kk
            }(ek)) return Xk.createElement(ak.c, Ck);
          break;
        default:
          return null
      }
    }

    function Dk(kk) {
      var ek, Ck = kk.option,
        Sk = kk.shapeType,
        wk = kk.propTransformer,
        Gk = void 0 === wk ? zk : wk,
        Yk = kk.activeClassName,
        dk = void 0 === Yk ? "recharts-active-shape" : Yk,
        uk = kk.isActive,
        Kk = rk(kk, qk);
      if ((0, Xk.isValidElement)(Ck)) ek = (0, Xk.cloneElement)(Ck, jk(jk({}, Kk), function(kk) {
        return (0, Xk.isValidElement)(kk) ? kk.props : kk
      }(Ck)));
      else if (Tk()(Ck)) ek = Ck(Kk);
      else if (ik()(Ck) && !Vk()(Ck)) {
        var Qk = Gk(Ck, Kk);
        ek = Xk.createElement(hk, {
          shapeType: Sk,
          elementProps: Qk
        })
      } else {
        var Jk = Kk;
        ek = Xk.createElement(hk, {
          shapeType: Sk,
          elementProps: Jk
        })
      }
      return uk ? Xk.createElement(Zk.d, {
        className: dk
      }, ek) : ek
    }

    function Ek(kk, ek) {
      return null != ek && "trapezoids" in kk.props
    }

    function sk(kk, ek) {
      return null != ek && "sectors" in kk.props
    }

    function Ik(kk, ek) {
      return null != ek && "points" in kk.props
    }

    function tk(kk, ek) {
      var Ck, Xk, Sk = kk.x === (null === ek || void 0 === ek || null === (Ck = ek.labelViewBox) || void 0 === Ck ? void 0 : Ck.x) || kk.x === ek.x,
        Tk = kk.y === (null === ek || void 0 === ek || null === (Xk = ek.labelViewBox) || void 0 === Xk ? void 0 : Xk.y) || kk.y === ek.y;
      return Sk && Tk
    }

    function Wk(kk, ek) {
      var Ck = kk.endAngle === ek.endAngle,
        Xk = kk.startAngle === ek.startAngle;
      return Ck && Xk
    }

    function Hk(kk, ek) {
      var Ck = kk.x === ek.x,
        Xk = kk.y === ek.y,
        Sk = kk.z === ek.z;
      return Ck && Xk && Sk
    }

    function vk(kk) {
      var ek = kk.activeTooltipItem,
        Ck = kk.graphicalItem,
        Xk = kk.itemData,
        Sk = function(kk, ek) {
          var Ck;
          return Ek(kk, ek) ? Ck = "trapezoids" : sk(kk, ek) ? Ck = "sectors" : Ik(kk, ek) && (Ck = "points"), Ck
        }(Ck, ek),
        Tk = function(kk, ek) {
          var Ck, Xk;
          return Ek(kk, ek) ? null === (Ck = ek.tooltipPayload) || void 0 === Ck || null === (Ck = Ck[0]) || void 0 === Ck || null === (Ck = Ck.payload) || void 0 === Ck ? void 0 : Ck.payload : sk(kk, ek) ? null === (Xk = ek.tooltipPayload) || void 0 === Xk || null === (Xk = Xk[0]) || void 0 === Xk || null === (Xk = Xk.payload) || void 0 === Xk ? void 0 : Xk.payload : Ik(kk, ek) ? ek.payload : {}
        }(Ck, ek),
        wk = Xk.filter((function(kk, Xk) {
          var wk = dk()(Tk, kk),
            ik = Ck.props[Sk].filter((function(kk) {
              var Xk = function(kk, ek) {
                var Ck;
                return Ek(kk, ek) ? Ck = tk : sk(kk, ek) ? Ck = Wk : Ik(kk, ek) && (Ck = Hk), Ck
              }(Ck, ek);
              return Xk(kk, ek)
            })),
            Gk = Ck.props[Sk].indexOf(ik[ik.length - 1]);
          return wk && Xk === Gk
        }));
      return Xk.indexOf(wk[wk.length - 1])
    }
  },
  10080: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Uk,
      e: () => xk,
      i: () => Rk,
      k: () => Ak,
      l: () => ck
    });
    var Xk = Ck(10083),
      Sk = Ck.n(Xk),
      Tk = Ck(10097),
      wk = Ck.n(Tk),
      ik = Ck(9977),
      Gk = Ck(9273),
      Vk = Ck(9019),
      Yk = Ck(10109);

    function dk(kk) {
      return dk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, dk(kk)
    }

    function uk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Pk(Xk.key), Xk)
      }
    }

    function Kk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Qk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Kk(Object(Ck), !0).forEach((function(ek) {
          Jk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Kk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Jk(kk, ek, Ck) {
      return (ek = Pk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Pk(kk) {
      var ek = function(kk, ek) {
        if ("object" != dk(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != dk(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == dk(ek) ? ek : ek + ""
    }
    var xk = function(kk, ek, Ck, Xk, Sk) {
        var Tk = kk.width,
          wk = kk.height,
          dk = kk.layout,
          uk = kk.children,
          Kk = Object.keys(ek),
          Pk = {
            left: Ck.left,
            leftMirror: Ck.left,
            right: Tk - Ck.right,
            rightMirror: Tk - Ck.right,
            top: Ck.top,
            topMirror: Ck.top,
            bottom: wk - Ck.bottom,
            bottomMirror: wk - Ck.bottom
          },
          xk = !!(0, Gk.h)(uk, Yk.e);
        return Kk.reduce((function(Tk, wk) {
          var Gk, Yk, uk, Kk, ck, Ak = ek[wk],
            yk = Ak.orientation,
            Uk = Ak.domain,
            Rk = Ak.padding,
            lk = void 0 === Rk ? {} : Rk,
            pk = Ak.mirror,
            nk = Ak.reversed,
            fk = "".concat(yk).concat(pk ? "Mirror" : "");
          if ("number" === Ak.type && ("gap" === Ak.padding || "no-gap" === Ak.padding)) {
            var Zk = Uk[1] - Uk[0],
              ak = 1 / 0,
              qk = Ak.categoricalDomain.sort(Vk.e);
            if (qk.forEach((function(kk, ek) {
                ek > 0 && (ak = Math.min((kk || 0) - (qk[ek - 1] || 0), ak))
              })), Number.isFinite(ak)) {
              var bk = ak / Zk,
                rk = "vertical" === Ak.layout ? Ck.height : Ck.width;
              if ("gap" === Ak.padding && (Gk = bk * rk / 2), "no-gap" === Ak.padding) {
                var Mk = (0, Vk.n)(kk.barCategoryGap, bk * rk),
                  jk = bk * rk / 2;
                Gk = jk - Mk - (jk - Mk) / rk * Mk
              }
            }
          }
          Yk = "xAxis" === Xk ? [Ck.left + (lk.left || 0) + (Gk || 0), Ck.left + Ck.width - (lk.right || 0) - (Gk || 0)] : "yAxis" === Xk ? "horizontal" === dk ? [Ck.top + Ck.height - (lk.bottom || 0), Ck.top + (lk.top || 0)] : [Ck.top + (lk.top || 0) + (Gk || 0), Ck.top + Ck.height - (lk.bottom || 0) - (Gk || 0)] : Ak.range, nk && (Yk = [Yk[1], Yk[0]]);
          var Lk = (0, ik.lb)(Ak, Sk, xk),
            zk = Lk.scale,
            hk = Lk.realScaleType;
          zk.domain(Uk).range(Yk), (0, ik.g)(zk);
          var Dk = (0, ik._)(zk, Qk(Qk({}, Ak), {}, {
            realScaleType: hk
          }));
          "xAxis" === Xk ? (ck = "top" === yk && !pk || "bottom" === yk && pk, uk = Ck.left, Kk = Pk[fk] - ck * Ak.height) : "yAxis" === Xk && (ck = "left" === yk && !pk || "right" === yk && pk, uk = Pk[fk] - ck * Ak.width, Kk = Ck.top);
          var Ek = Qk(Qk(Qk({}, Ak), Dk), {}, {
            realScaleType: hk,
            x: uk,
            y: Kk,
            scale: zk,
            width: "xAxis" === Xk ? Ck.width : Ak.width,
            height: "yAxis" === Xk ? Ck.height : Ak.height
          });
          return Ek.bandSize = (0, ik.m)(Ek, Dk), Ak.hide || "xAxis" !== Xk ? Ak.hide || (Pk[fk] += (ck ? -1 : 1) * Ek.width) : Pk[fk] += (ck ? -1 : 1) * Ek.height, Qk(Qk({}, Tk), {}, Jk({}, wk, Ek))
        }), {})
      },
      ck = function(kk, ek) {
        var Ck = kk.x,
          Xk = kk.y,
          Sk = ek.x,
          Tk = ek.y;
        return {
          x: Math.min(Ck, Sk),
          y: Math.min(Xk, Tk),
          width: Math.abs(Sk - Ck),
          height: Math.abs(Tk - Xk)
        }
      },
      Ak = function(kk) {
        var ek = kk.x1,
          Ck = kk.y1,
          Xk = kk.x2,
          Sk = kk.y2;
        return ck({
          x: ek,
          y: Ck
        }, {
          x: Xk,
          y: Sk
        })
      },
      yk = function() {
        function kk(ek) {
          ! function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, kk), this.scale = ek
        }
        return ek = kk, Ck = [{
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
          value: function(kk) {
            var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ck = ek.bandAware,
              Xk = ek.position;
            if (void 0 !== kk) {
              if (Xk) switch (Xk) {
                case "start":
                default:
                  return this.scale(kk);
                case "middle":
                  var Sk = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(kk) + Sk;
                case "end":
                  var Tk = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(kk) + Tk
              }
              if (Ck) {
                var wk = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(kk) + wk
              }
              return this.scale(kk)
            }
          }
        }, {
          key: "isInRange",
          value: function(kk) {
            var ek = this.range(),
              Ck = ek[0],
              Xk = ek[ek.length - 1];
            return Ck <= Xk ? kk >= Ck && kk <= Xk : kk >= Xk && kk <= Ck
          }
        }], Xk = [{
          key: "create",
          value: function(ek) {
            return new kk(ek)
          }
        }], Ck && uk(ek.prototype, Ck), Xk && uk(ek, Xk), Object.defineProperty(ek, "prototype", {
          writable: !1
        }), ek;
        var ek, Ck, Xk
      }();
    Jk(yk, "EPS", 1e-4);
    var Uk = function(kk) {
      var ek = Object.keys(kk).reduce((function(ek, Ck) {
        return Qk(Qk({}, ek), {}, Jk({}, Ck, yk.create(kk[Ck])))
      }), {});
      return Qk(Qk({}, ek), {}, {
        apply: function(kk) {
          var Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Xk = Ck.bandAware,
            Tk = Ck.position;
          return Sk()(kk, (function(kk, Ck) {
            return ek[Ck].apply(kk, {
              bandAware: Xk,
              position: Tk
            })
          }))
        },
        isInRange: function(kk) {
          return wk()(kk, (function(kk, Ck) {
            return ek[Ck].isInRange(kk)
          }))
        }
      })
    };
    var Rk = function(kk) {
      var ek = kk.width,
        Ck = kk.height,
        Xk = function(kk) {
          return (kk % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        Sk = Xk * Math.PI / 180,
        Tk = Math.atan(Ck / ek),
        wk = Sk > Tk && Sk < Math.PI - Tk ? Ck / Math.sin(Sk) : ek / Math.cos(Sk);
      return Math.abs(wk)
    }
  },
  9977: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => jT,
      d: () => qT,
      g: () => vT,
      i: () => tT,
      j: () => mT,
      m: () => iw,
      q: () => MT,
      u: () => rT,
      w: () => Cw,
      y: () => ew,
      C: () => kw,
      G: () => ET,
      J: () => aT,
      M: () => hT,
      Q: () => Sw,
      U: () => bT,
      X: () => BT,
      Y: () => Xw,
      Z: () => sT,
      _: () => FT,
      $: () => Vw,
      cb: () => ZT,
      fb: () => DT,
      hb: () => Gw,
      kb: () => zT,
      lb: () => WT,
      mb: () => ww,
      ob: () => OT
    });
    var Xk = {};
    Ck.r(Xk), Ck.d(Xk, {
      scaleBand: () => Sk.c,
      scaleDiverging: () => Go,
      scaleDivergingLog: () => Vo,
      scaleDivergingPow: () => uo,
      scaleDivergingSqrt: () => Ko,
      scaleDivergingSymlog: () => Yo,
      scaleIdentity: () => ge,
      scaleImplicit: () => VC.h,
      scaleLinear: () => Oe,
      scaleLog: () => oC,
      scaleOrdinal: () => VC.d,
      scalePoint: () => Sk.f,
      scalePow: () => QC,
      scaleQuantile: () => fC,
      scaleQuantize: () => ZC,
      scaleRadial: () => xC,
      scaleSequential: () => Co,
      scaleSequentialLog: () => Xo,
      scaleSequentialPow: () => oo,
      scaleSequentialQuantile: () => wo,
      scaleSequentialSqrt: () => To,
      scaleSequentialSymlog: () => So,
      scaleSqrt: () => JC,
      scaleSymlog: () => GC,
      scaleThreshold: () => aC,
      scaleTime: () => BS,
      scaleUtc: () => FS,
      tickFormat: () => ve
    });
    var Sk = Ck(9979);
    const Tk = Math.sqrt(50),
      wk = Math.sqrt(10),
      ik = Math.sqrt(2);

    function Gk(kk, ek, Ck) {
      const Xk = (ek - kk) / Math.max(0, Ck),
        Sk = Math.floor(Math.log10(Xk)),
        Vk = Xk / Math.pow(10, Sk),
        Yk = Vk >= Tk ? 10 : Vk >= wk ? 5 : Vk >= ik ? 2 : 1;
      let dk, uk, Kk;
      return Sk < 0 ? (Kk = Math.pow(10, -Sk) / Yk, dk = Math.round(kk * Kk), uk = Math.round(ek * Kk), dk / Kk < kk && ++dk, uk / Kk > ek && --uk, Kk = -Kk) : (Kk = Math.pow(10, Sk) * Yk, dk = Math.round(kk / Kk), uk = Math.round(ek / Kk), dk * Kk < kk && ++dk, uk * Kk > ek && --uk), uk < dk && .5 <= Ck && Ck < 2 ? Gk(kk, ek, 2 * Ck) : [dk, uk, Kk]
    }

    function Vk(kk, ek, Ck) {
      if (!((Ck = +Ck) > 0)) return [];
      if ((kk = +kk) === (ek = +ek)) return [kk];
      const Xk = ek < kk,
        [Sk, Tk, wk] = Xk ? Gk(ek, kk, Ck) : Gk(kk, ek, Ck);
      if (!(Tk >= Sk)) return [];
      const ik = Tk - Sk + 1,
        Vk = new Array(ik);
      if (Xk)
        if (wk < 0)
          for (let Gk = 0; Gk < ik; ++Gk) Vk[Gk] = (Tk - Gk) / -wk;
        else
          for (let Gk = 0; Gk < ik; ++Gk) Vk[Gk] = (Tk - Gk) * wk;
      else if (wk < 0)
        for (let Gk = 0; Gk < ik; ++Gk) Vk[Gk] = (Sk + Gk) / -wk;
      else
        for (let Gk = 0; Gk < ik; ++Gk) Vk[Gk] = (Sk + Gk) * wk;
      return Vk
    }

    function Yk(kk, ek, Ck) {
      return Gk(kk = +kk, ek = +ek, Ck = +Ck)[2]
    }

    function dk(kk, ek, Ck) {
      Ck = +Ck;
      const Xk = (ek = +ek) < (kk = +kk),
        Sk = Xk ? Yk(ek, kk, Ck) : Yk(kk, ek, Ck);
      return (Xk ? -1 : 1) * (Sk < 0 ? 1 / -Sk : Sk)
    }

    function uk(kk, ek) {
      return null == kk || null == ek ? NaN : kk < ek ? -1 : kk > ek ? 1 : kk >= ek ? 0 : NaN
    }

    function Kk(kk, ek) {
      return null == kk || null == ek ? NaN : ek < kk ? -1 : ek > kk ? 1 : ek >= kk ? 0 : NaN
    }

    function Qk(kk) {
      let ek, Ck, Xk;

      function Sk(kk, Xk) {
        let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length;
        if (Sk < Tk) {
          if (0 !== ek(Xk, Xk)) return Tk;
          do {
            const ek = Sk + Tk >>> 1;
            Ck(kk[ek], Xk) < 0 ? Sk = ek + 1 : Tk = ek
          } while (Sk < Tk)
        }
        return Sk
      }
      return 2 !== kk.length ? (ek = uk, Ck = (ek, Ck) => uk(kk(ek), Ck), Xk = (ek, Ck) => kk(ek) - Ck) : (ek = kk === uk || kk === Kk ? kk : Jk, Ck = kk, Xk = kk), {
        left: Sk,
        center: function(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Tk = Sk(kk, ek, Ck, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length) - 1);
          return Tk > Ck && Xk(kk[Tk - 1], ek) > -Xk(kk[Tk], ek) ? Tk - 1 : Tk
        },
        right: function(kk, Xk) {
          let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length;
          if (Sk < Tk) {
            if (0 !== ek(Xk, Xk)) return Tk;
            do {
              const ek = Sk + Tk >>> 1;
              Ck(kk[ek], Xk) <= 0 ? Sk = ek + 1 : Tk = ek
            } while (Sk < Tk)
          }
          return Sk
        }
      }
    }

    function Jk() {
      return 0
    }

    function Pk(kk) {
      return null === kk ? NaN : +kk
    }
    const xk = Qk(uk),
      ck = xk.right,
      Ak = (xk.left, Qk(Pk).center, ck);

    function yk(kk, ek, Ck) {
      kk.prototype = ek.prototype = Ck, Ck.constructor = kk
    }

    function Uk(kk, ek) {
      var Ck = Object.create(kk.prototype);
      for (var Xk in ek) Ck[Xk] = ek[Xk];
      return Ck
    }

    function Rk() {}
    var lk = .7,
      pk = 1 / lk,
      nk = "\\s*([+-]?\\d+)\\s*",
      fk = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Zk = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      ak = /^#([0-9a-f]{3,8})$/,
      qk = new RegExp(`^rgb\\(${nk},${nk},${nk}\\)$`),
      bk = new RegExp(`^rgb\\(${Zk},${Zk},${Zk}\\)$`),
      rk = new RegExp(`^rgba\\(${nk},${nk},${nk},${fk}\\)$`),
      Mk = new RegExp(`^rgba\\(${Zk},${Zk},${Zk},${fk}\\)$`),
      jk = new RegExp(`^hsl\\(${fk},${Zk},${Zk}\\)$`),
      Lk = new RegExp(`^hsla\\(${fk},${Zk},${Zk},${fk}\\)$`),
      zk = {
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

    function hk() {
      return this.rgb().formatHex()
    }

    function Dk() {
      return this.rgb().formatRgb()
    }

    function Ek(kk) {
      var ek, Ck;
      return kk = (kk + "").trim().toLowerCase(), (ek = ak.exec(kk)) ? (Ck = ek[1].length, ek = parseInt(ek[1], 16), 6 === Ck ? sk(ek) : 3 === Ck ? new Wk(ek >> 8 & 15 | ek >> 4 & 240, ek >> 4 & 15 | 240 & ek, (15 & ek) << 4 | 15 & ek, 1) : 8 === Ck ? Ik(ek >> 24 & 255, ek >> 16 & 255, ek >> 8 & 255, (255 & ek) / 255) : 4 === Ck ? Ik(ek >> 12 & 15 | ek >> 8 & 240, ek >> 8 & 15 | ek >> 4 & 240, ek >> 4 & 15 | 240 & ek, ((15 & ek) << 4 | 15 & ek) / 255) : null) : (ek = qk.exec(kk)) ? new Wk(ek[1], ek[2], ek[3], 1) : (ek = bk.exec(kk)) ? new Wk(255 * ek[1] / 100, 255 * ek[2] / 100, 255 * ek[3] / 100, 1) : (ek = rk.exec(kk)) ? Ik(ek[1], ek[2], ek[3], ek[4]) : (ek = Mk.exec(kk)) ? Ik(255 * ek[1] / 100, 255 * ek[2] / 100, 255 * ek[3] / 100, ek[4]) : (ek = jk.exec(kk)) ? Nk(ek[1], ek[2] / 100, ek[3] / 100, 1) : (ek = Lk.exec(kk)) ? Nk(ek[1], ek[2] / 100, ek[3] / 100, ek[4]) : zk.hasOwnProperty(kk) ? sk(zk[kk]) : "transparent" === kk ? new Wk(NaN, NaN, NaN, 0) : null
    }

    function sk(kk) {
      return new Wk(kk >> 16 & 255, kk >> 8 & 255, 255 & kk, 1)
    }

    function Ik(kk, ek, Ck, Xk) {
      return Xk <= 0 && (kk = ek = Ck = NaN), new Wk(kk, ek, Ck, Xk)
    }

    function tk(kk, ek, Ck, Xk) {
      return 1 === arguments.length ? ((Sk = kk) instanceof Rk || (Sk = Ek(Sk)), Sk ? new Wk((Sk = Sk.rgb()).r, Sk.g, Sk.b, Sk.opacity) : new Wk) : new Wk(kk, ek, Ck, null == Xk ? 1 : Xk);
      var Sk
    }

    function Wk(kk, ek, Ck, Xk) {
      this.r = +kk, this.g = +ek, this.b = +Ck, this.opacity = +Xk
    }

    function Hk() {
      return `#${gk(this.r)}${gk(this.g)}${gk(this.b)}`
    }

    function vk() {
      const kk = mk(this.opacity);
      return `${1===kk?"rgb(":"rgba("}${Ok(this.r)}, ${Ok(this.g)}, ${Ok(this.b)}${1===kk?")":`, ${kk})`}`
    }

    function mk(kk) {
      return isNaN(kk) ? 1 : Math.max(0, Math.min(1, kk))
    }

    function Ok(kk) {
      return Math.max(0, Math.min(255, Math.round(kk) || 0))
    }

    function gk(kk) {
      return ((kk = Ok(kk)) < 16 ? "0" : "") + kk.toString(16)
    }

    function Nk(kk, ek, Ck, Xk) {
      return Xk <= 0 ? kk = ek = Ck = NaN : Ck <= 0 || Ck >= 1 ? kk = ek = NaN : ek <= 0 && (kk = NaN), new Fk(kk, ek, Ck, Xk)
    }

    function Bk(kk) {
      if (kk instanceof Fk) return new Fk(kk.h, kk.s, kk.l, kk.opacity);
      if (kk instanceof Rk || (kk = Ek(kk)), !kk) return new Fk;
      if (kk instanceof Fk) return kk;
      var ek = (kk = kk.rgb()).r / 255,
        Ck = kk.g / 255,
        Xk = kk.b / 255,
        Sk = Math.min(ek, Ck, Xk),
        Tk = Math.max(ek, Ck, Xk),
        wk = NaN,
        ik = Tk - Sk,
        Gk = (Tk + Sk) / 2;
      return ik ? (wk = ek === Tk ? (Ck - Xk) / ik + 6 * (Ck < Xk) : Ck === Tk ? (Xk - ek) / ik + 2 : (ek - Ck) / ik + 4, ik /= Gk < .5 ? Tk + Sk : 2 - Tk - Sk, wk *= 60) : ik = Gk > 0 && Gk < 1 ? 0 : wk, new Fk(wk, ik, Gk, kk.opacity)
    }

    function Fk(kk, ek, Ck, Xk) {
      this.h = +kk, this.s = +ek, this.l = +Ck, this.opacity = +Xk
    }

    function ke(kk) {
      return (kk = (kk || 0) % 360) < 0 ? kk + 360 : kk
    }

    function ee(kk) {
      return Math.max(0, Math.min(1, kk || 0))
    }

    function Ce(kk, ek, Ck) {
      return 255 * (kk < 60 ? ek + (Ck - ek) * kk / 60 : kk < 180 ? Ck : kk < 240 ? ek + (Ck - ek) * (240 - kk) / 60 : ek)
    }

    function Xe(kk, ek, Ck, Xk, Sk) {
      var Tk = kk * kk,
        wk = Tk * kk;
      return ((1 - 3 * kk + 3 * Tk - wk) * ek + (4 - 6 * Tk + 3 * wk) * Ck + (1 + 3 * kk + 3 * Tk - 3 * wk) * Xk + wk * Sk) / 6
    }
    yk(Rk, Ek, {
      copy(kk) {
        return Object.assign(new this.constructor, this, kk)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: hk,
      formatHex: hk,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Bk(this).formatHsl()
      },
      formatRgb: Dk,
      toString: Dk
    }), yk(Wk, tk, Uk(Rk, {
      brighter(kk) {
        return kk = null == kk ? pk : Math.pow(pk, kk), new Wk(this.r * kk, this.g * kk, this.b * kk, this.opacity)
      },
      darker(kk) {
        return kk = null == kk ? lk : Math.pow(lk, kk), new Wk(this.r * kk, this.g * kk, this.b * kk, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new Wk(Ok(this.r), Ok(this.g), Ok(this.b), mk(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Hk,
      formatHex: Hk,
      formatHex8: function() {
        return `#${gk(this.r)}${gk(this.g)}${gk(this.b)}${gk(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: vk,
      toString: vk
    })), yk(Fk, (function(kk, ek, Ck, Xk) {
      return 1 === arguments.length ? Bk(kk) : new Fk(kk, ek, Ck, null == Xk ? 1 : Xk)
    }), Uk(Rk, {
      brighter(kk) {
        return kk = null == kk ? pk : Math.pow(pk, kk), new Fk(this.h, this.s, this.l * kk, this.opacity)
      },
      darker(kk) {
        return kk = null == kk ? lk : Math.pow(lk, kk), new Fk(this.h, this.s, this.l * kk, this.opacity)
      },
      rgb() {
        var kk = this.h % 360 + 360 * (this.h < 0),
          ek = isNaN(kk) || isNaN(this.s) ? 0 : this.s,
          Ck = this.l,
          Xk = Ck + (Ck < .5 ? Ck : 1 - Ck) * ek,
          Sk = 2 * Ck - Xk;
        return new Wk(Ce(kk >= 240 ? kk - 240 : kk + 120, Sk, Xk), Ce(kk, Sk, Xk), Ce(kk < 120 ? kk + 240 : kk - 120, Sk, Xk), this.opacity)
      },
      clamp() {
        return new Fk(ke(this.h), ee(this.s), ee(this.l), mk(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const kk = mk(this.opacity);
        return `${1===kk?"hsl(":"hsla("}${ke(this.h)}, ${100*ee(this.s)}%, ${100*ee(this.l)}%${1===kk?")":`, ${kk})`}`
      }
    }));
    const Se = kk => () => kk;

    function oe(kk, ek) {
      return function(Ck) {
        return kk + Ck * ek
      }
    }

    function Te(kk) {
      return 1 === (kk = +kk) ? we : function(ek, Ck) {
        return Ck - ek ? function(kk, ek, Ck) {
          return kk = Math.pow(kk, Ck), ek = Math.pow(ek, Ck) - kk, Ck = 1 / Ck,
            function(Xk) {
              return Math.pow(kk + Xk * ek, Ck)
            }
        }(ek, Ck, kk) : Se(isNaN(ek) ? Ck : ek)
      }
    }

    function we(kk, ek) {
      var Ck = ek - kk;
      return Ck ? oe(kk, Ck) : Se(isNaN(kk) ? ek : kk)
    }
    const ie = function kk(ek) {
      var Ck = Te(ek);

      function Xk(kk, ek) {
        var Xk = Ck((kk = tk(kk)).r, (ek = tk(ek)).r),
          Sk = Ck(kk.g, ek.g),
          Tk = Ck(kk.b, ek.b),
          wk = we(kk.opacity, ek.opacity);
        return function(ek) {
          return kk.r = Xk(ek), kk.g = Sk(ek), kk.b = Tk(ek), kk.opacity = wk(ek), kk + ""
        }
      }
      return Xk.gamma = kk, Xk
    }(1);

    function Ge(kk) {
      return function(ek) {
        var Ck, Xk, Sk = ek.length,
          Tk = new Array(Sk),
          wk = new Array(Sk),
          ik = new Array(Sk);
        for (Ck = 0; Ck < Sk; ++Ck) Xk = tk(ek[Ck]), Tk[Ck] = Xk.r || 0, wk[Ck] = Xk.g || 0, ik[Ck] = Xk.b || 0;
        return Tk = kk(Tk), wk = kk(wk), ik = kk(ik), Xk.opacity = 1,
          function(kk) {
            return Xk.r = Tk(kk), Xk.g = wk(kk), Xk.b = ik(kk), Xk + ""
          }
      }
    }
    Ge((function(kk) {
      var ek = kk.length - 1;
      return function(Ck) {
        var Xk = Ck <= 0 ? Ck = 0 : Ck >= 1 ? (Ck = 1, ek - 1) : Math.floor(Ck * ek),
          Sk = kk[Xk],
          Tk = kk[Xk + 1],
          wk = Xk > 0 ? kk[Xk - 1] : 2 * Sk - Tk,
          ik = Xk < ek - 1 ? kk[Xk + 2] : 2 * Tk - Sk;
        return Xe((Ck - Xk / ek) * ek, wk, Sk, Tk, ik)
      }
    })), Ge((function(kk) {
      var ek = kk.length;
      return function(Ck) {
        var Xk = Math.floor(((Ck %= 1) < 0 ? ++Ck : Ck) * ek),
          Sk = kk[(Xk + ek - 1) % ek],
          Tk = kk[Xk % ek],
          wk = kk[(Xk + 1) % ek],
          ik = kk[(Xk + 2) % ek];
        return Xe((Ck - Xk / ek) * ek, Sk, Tk, wk, ik)
      }
    }));

    function Ve(kk, ek) {
      var Ck, Xk = ek ? ek.length : 0,
        Sk = kk ? Math.min(Xk, kk.length) : 0,
        Tk = new Array(Sk),
        wk = new Array(Xk);
      for (Ck = 0; Ck < Sk; ++Ck) Tk[Ck] = xe(kk[Ck], ek[Ck]);
      for (; Ck < Xk; ++Ck) wk[Ck] = ek[Ck];
      return function(kk) {
        for (Ck = 0; Ck < Sk; ++Ck) wk[Ck] = Tk[Ck](kk);
        return wk
      }
    }

    function Ye(kk, ek) {
      var Ck = new Date;
      return kk = +kk, ek = +ek,
        function(Xk) {
          return Ck.setTime(kk * (1 - Xk) + ek * Xk), Ck
        }
    }

    function de(kk, ek) {
      return kk = +kk, ek = +ek,
        function(Ck) {
          return kk * (1 - Ck) + ek * Ck
        }
    }

    function ue(kk, ek) {
      var Ck, Xk = {},
        Sk = {};
      for (Ck in null !== kk && "object" === typeof kk || (kk = {}), null !== ek && "object" === typeof ek || (ek = {}), ek) Ck in kk ? Xk[Ck] = xe(kk[Ck], ek[Ck]) : Sk[Ck] = ek[Ck];
      return function(kk) {
        for (Ck in Xk) Sk[Ck] = Xk[Ck](kk);
        return Sk
      }
    }
    var Ke = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Qe = new RegExp(Ke.source, "g");

    function Je(kk, ek) {
      var Ck, Xk, Sk, Tk = Ke.lastIndex = Qe.lastIndex = 0,
        wk = -1,
        ik = [],
        Gk = [];
      for (kk += "", ek += "";
        (Ck = Ke.exec(kk)) && (Xk = Qe.exec(ek));)(Sk = Xk.index) > Tk && (Sk = ek.slice(Tk, Sk), ik[wk] ? ik[wk] += Sk : ik[++wk] = Sk), (Ck = Ck[0]) === (Xk = Xk[0]) ? ik[wk] ? ik[wk] += Xk : ik[++wk] = Xk : (ik[++wk] = null, Gk.push({
        i: wk,
        x: de(Ck, Xk)
      })), Tk = Qe.lastIndex;
      return Tk < ek.length && (Sk = ek.slice(Tk), ik[wk] ? ik[wk] += Sk : ik[++wk] = Sk), ik.length < 2 ? Gk[0] ? function(kk) {
        return function(ek) {
          return kk(ek) + ""
        }
      }(Gk[0].x) : function(kk) {
        return function() {
          return kk
        }
      }(ek) : (ek = Gk.length, function(kk) {
        for (var Ck, Xk = 0; Xk < ek; ++Xk) ik[(Ck = Gk[Xk]).i] = Ck.x(kk);
        return ik.join("")
      })
    }

    function Pe(kk, ek) {
      ek || (ek = []);
      var Ck, Xk = kk ? Math.min(ek.length, kk.length) : 0,
        Sk = ek.slice();
      return function(Tk) {
        for (Ck = 0; Ck < Xk; ++Ck) Sk[Ck] = kk[Ck] * (1 - Tk) + ek[Ck] * Tk;
        return Sk
      }
    }

    function xe(kk, ek) {
      var Ck, Xk, Sk = typeof ek;
      return null == ek || "boolean" === Sk ? Se(ek) : ("number" === Sk ? de : "string" === Sk ? (Ck = Ek(ek)) ? (ek = Ck, ie) : Je : ek instanceof Ek ? ie : ek instanceof Date ? Ye : (Xk = ek, !ArrayBuffer.isView(Xk) || Xk instanceof DataView ? Array.isArray(ek) ? Ve : "function" !== typeof ek.valueOf && "function" !== typeof ek.toString || isNaN(ek) ? ue : de : Pe))(kk, ek)
    }

    function ce(kk, ek) {
      return kk = +kk, ek = +ek,
        function(Ck) {
          return Math.round(kk * (1 - Ck) + ek * Ck)
        }
    }

    function Ae(kk) {
      return +kk
    }
    var ye = [0, 1];

    function Ue(kk) {
      return kk
    }

    function Re(kk, ek) {
      return (ek -= kk = +kk) ? function(Ck) {
        return (Ck - kk) / ek
      } : (Ck = isNaN(ek) ? NaN : .5, function() {
        return Ck
      });
      var Ck
    }

    function le(kk, ek, Ck) {
      var Xk = kk[0],
        Sk = kk[1],
        Tk = ek[0],
        wk = ek[1];
      return Sk < Xk ? (Xk = Re(Sk, Xk), Tk = Ck(wk, Tk)) : (Xk = Re(Xk, Sk), Tk = Ck(Tk, wk)),
        function(kk) {
          return Tk(Xk(kk))
        }
    }

    function pe(kk, ek, Ck) {
      var Xk = Math.min(kk.length, ek.length) - 1,
        Sk = new Array(Xk),
        Tk = new Array(Xk),
        wk = -1;
      for (kk[Xk] < kk[0] && (kk = kk.slice().reverse(), ek = ek.slice().reverse()); ++wk < Xk;) Sk[wk] = Re(kk[wk], kk[wk + 1]), Tk[wk] = Ck(ek[wk], ek[wk + 1]);
      return function(ek) {
        var Ck = Ak(kk, ek, 1, Xk) - 1;
        return Tk[Ck](Sk[Ck](ek))
      }
    }

    function ne(kk, ek) {
      return ek.domain(kk.domain()).range(kk.range()).interpolate(kk.interpolate()).clamp(kk.clamp()).unknown(kk.unknown())
    }

    function fe() {
      var kk, ek, Ck, Xk, Sk, Tk, wk = ye,
        ik = ye,
        Gk = xe,
        Vk = Ue;

      function Yk() {
        var kk = Math.min(wk.length, ik.length);
        return Vk !== Ue && (Vk = function(kk, ek) {
          var Ck;
          return kk > ek && (Ck = kk, kk = ek, ek = Ck),
            function(Ck) {
              return Math.max(kk, Math.min(ek, Ck))
            }
        }(wk[0], wk[kk - 1])), Xk = kk > 2 ? pe : le, Sk = Tk = null, dk
      }

      function dk(ek) {
        return null == ek || isNaN(ek = +ek) ? Ck : (Sk || (Sk = Xk(wk.map(kk), ik, Gk)))(kk(Vk(ek)))
      }
      return dk.invert = function(Ck) {
          return Vk(ek((Tk || (Tk = Xk(ik, wk.map(kk), de)))(Ck)))
        }, dk.domain = function(kk) {
          return arguments.length ? (wk = Array.from(kk, Ae), Yk()) : wk.slice()
        }, dk.range = function(kk) {
          return arguments.length ? (ik = Array.from(kk), Yk()) : ik.slice()
        }, dk.rangeRound = function(kk) {
          return ik = Array.from(kk), Gk = ce, Yk()
        }, dk.clamp = function(kk) {
          return arguments.length ? (Vk = !!kk || Ue, Yk()) : Vk !== Ue
        }, dk.interpolate = function(kk) {
          return arguments.length ? (Gk = kk, Yk()) : Gk
        }, dk.unknown = function(kk) {
          return arguments.length ? (Ck = kk, dk) : Ck
        },
        function(Ck, Xk) {
          return kk = Ck, ek = Xk, Yk()
        }
    }

    function Ze() {
      return fe()(Ue, Ue)
    }
    var ae, qe = Ck(9984),
      be = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function re(kk) {
      if (!(ek = be.exec(kk))) throw new Error("invalid format: " + kk);
      var ek;
      return new Me({
        fill: ek[1],
        align: ek[2],
        sign: ek[3],
        symbol: ek[4],
        zero: ek[5],
        width: ek[6],
        comma: ek[7],
        precision: ek[8] && ek[8].slice(1),
        trim: ek[9],
        type: ek[10]
      })
    }

    function Me(kk) {
      this.fill = void 0 === kk.fill ? " " : kk.fill + "", this.align = void 0 === kk.align ? ">" : kk.align + "", this.sign = void 0 === kk.sign ? "-" : kk.sign + "", this.symbol = void 0 === kk.symbol ? "" : kk.symbol + "", this.zero = !!kk.zero, this.width = void 0 === kk.width ? void 0 : +kk.width, this.comma = !!kk.comma, this.precision = void 0 === kk.precision ? void 0 : +kk.precision, this.trim = !!kk.trim, this.type = void 0 === kk.type ? "" : kk.type + ""
    }

    function je(kk, ek) {
      if (!isFinite(kk) || 0 === kk) return null;
      var Ck = (kk = ek ? kk.toExponential(ek - 1) : kk.toExponential()).indexOf("e"),
        Xk = kk.slice(0, Ck);
      return [Xk.length > 1 ? Xk[0] + Xk.slice(2) : Xk, +kk.slice(Ck + 1)]
    }

    function Le(kk) {
      return (kk = je(Math.abs(kk))) ? kk[1] : NaN
    }

    function ze(kk, ek) {
      var Ck = je(kk, ek);
      if (!Ck) return kk + "";
      var Xk = Ck[0],
        Sk = Ck[1];
      return Sk < 0 ? "0." + new Array(-Sk).join("0") + Xk : Xk.length > Sk + 1 ? Xk.slice(0, Sk + 1) + "." + Xk.slice(Sk + 1) : Xk + new Array(Sk - Xk.length + 2).join("0")
    }
    re.prototype = Me.prototype, Me.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const he = {
      "%": (kk, ek) => (100 * kk).toFixed(ek),
      b: kk => Math.round(kk).toString(2),
      c: kk => kk + "",
      d: function(kk) {
        return Math.abs(kk = Math.round(kk)) >= 1e21 ? kk.toLocaleString("en").replace(/,/g, "") : kk.toString(10)
      },
      e: (kk, ek) => kk.toExponential(ek),
      f: (kk, ek) => kk.toFixed(ek),
      g: (kk, ek) => kk.toPrecision(ek),
      o: kk => Math.round(kk).toString(8),
      p: (kk, ek) => ze(100 * kk, ek),
      r: ze,
      s: function(kk, ek) {
        var Ck = je(kk, ek);
        if (!Ck) return ae = void 0, kk.toPrecision(ek);
        var Xk = Ck[0],
          Sk = Ck[1],
          Tk = Sk - (ae = 3 * Math.max(-8, Math.min(8, Math.floor(Sk / 3)))) + 1,
          wk = Xk.length;
        return Tk === wk ? Xk : Tk > wk ? Xk + new Array(Tk - wk + 1).join("0") : Tk > 0 ? Xk.slice(0, Tk) + "." + Xk.slice(Tk) : "0." + new Array(1 - Tk).join("0") + je(kk, Math.max(0, ek + Tk - 1))[0]
      },
      X: kk => Math.round(kk).toString(16).toUpperCase(),
      x: kk => Math.round(kk).toString(16)
    };

    function De(kk) {
      return kk
    }
    var Ee, se, Ie, te = Array.prototype.map,
      We = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function He(kk) {
      var ek, Ck, Xk = void 0 === kk.grouping || void 0 === kk.thousands ? De : (ek = te.call(kk.grouping, Number), Ck = kk.thousands + "", function(kk, Xk) {
          for (var Sk = kk.length, Tk = [], wk = 0, ik = ek[0], Gk = 0; Sk > 0 && ik > 0 && (Gk + ik + 1 > Xk && (ik = Math.max(1, Xk - Gk)), Tk.push(kk.substring(Sk -= ik, Sk + ik)), !((Gk += ik + 1) > Xk));) ik = ek[wk = (wk + 1) % ek.length];
          return Tk.reverse().join(Ck)
        }),
        Sk = void 0 === kk.currency ? "" : kk.currency[0] + "",
        Tk = void 0 === kk.currency ? "" : kk.currency[1] + "",
        wk = void 0 === kk.decimal ? "." : kk.decimal + "",
        ik = void 0 === kk.numerals ? De : function(kk) {
          return function(ek) {
            return ek.replace(/[0-9]/g, (function(ek) {
              return kk[+ek]
            }))
          }
        }(te.call(kk.numerals, String)),
        Gk = void 0 === kk.percent ? "%" : kk.percent + "",
        Vk = void 0 === kk.minus ? "\u2212" : kk.minus + "",
        Yk = void 0 === kk.nan ? "NaN" : kk.nan + "";

      function dk(kk, ek) {
        var Ck = (kk = re(kk)).fill,
          dk = kk.align,
          uk = kk.sign,
          Kk = kk.symbol,
          Qk = kk.zero,
          Jk = kk.width,
          Pk = kk.comma,
          xk = kk.precision,
          ck = kk.trim,
          Ak = kk.type;
        "n" === Ak ? (Pk = !0, Ak = "g") : he[Ak] || (void 0 === xk && (xk = 12), ck = !0, Ak = "g"), (Qk || "0" === Ck && "=" === dk) && (Qk = !0, Ck = "0", dk = "=");
        var yk = (ek && void 0 !== ek.prefix ? ek.prefix : "") + ("$" === Kk ? Sk : "#" === Kk && /[boxX]/.test(Ak) ? "0" + Ak.toLowerCase() : ""),
          Uk = ("$" === Kk ? Tk : /[%p]/.test(Ak) ? Gk : "") + (ek && void 0 !== ek.suffix ? ek.suffix : ""),
          Rk = he[Ak],
          lk = /[defgprs%]/.test(Ak);

        function pk(kk) {
          var ek, Sk, Tk, Gk = yk,
            Kk = Uk;
          if ("c" === Ak) Kk = Rk(kk) + Kk, kk = "";
          else {
            var pk = (kk = +kk) < 0 || 1 / kk < 0;
            if (kk = isNaN(kk) ? Yk : Rk(Math.abs(kk), xk), ck && (kk = function(kk) {
                kk: for (var ek, Ck = kk.length, Xk = 1, Sk = -1; Xk < Ck; ++Xk) switch (kk[Xk]) {
                  case ".":
                    Sk = ek = Xk;
                    break;
                  case "0":
                    0 === Sk && (Sk = Xk), ek = Xk;
                    break;
                  default:
                    if (!+kk[Xk]) break kk;
                    Sk > 0 && (Sk = 0)
                }
                return Sk > 0 ? kk.slice(0, Sk) + kk.slice(ek + 1) : kk
              }(kk)), pk && 0 === +kk && "+" !== uk && (pk = !1), Gk = (pk ? "(" === uk ? uk : Vk : "-" === uk || "(" === uk ? "" : uk) + Gk, Kk = ("s" !== Ak || isNaN(kk) || void 0 === ae ? "" : We[8 + ae / 3]) + Kk + (pk && "(" === uk ? ")" : ""), lk)
              for (ek = -1, Sk = kk.length; ++ek < Sk;)
                if (48 > (Tk = kk.charCodeAt(ek)) || Tk > 57) {
                  Kk = (46 === Tk ? wk + kk.slice(ek + 1) : kk.slice(ek)) + Kk, kk = kk.slice(0, ek);
                  break
                }
          }
          Pk && !Qk && (kk = Xk(kk, 1 / 0));
          var nk = Gk.length + kk.length + Kk.length,
            fk = nk < Jk ? new Array(Jk - nk + 1).join(Ck) : "";
          switch (Pk && Qk && (kk = Xk(fk + kk, fk.length ? Jk - Kk.length : 1 / 0), fk = ""), dk) {
            case "<":
              kk = Gk + kk + Kk + fk;
              break;
            case "=":
              kk = Gk + fk + kk + Kk;
              break;
            case "^":
              kk = fk.slice(0, nk = fk.length >> 1) + Gk + kk + Kk + fk.slice(nk);
              break;
            default:
              kk = fk + Gk + kk + Kk
          }
          return ik(kk)
        }
        return xk = void 0 === xk ? 6 : /[gprs]/.test(Ak) ? Math.max(1, Math.min(21, xk)) : Math.max(0, Math.min(20, xk)), pk.toString = function() {
          return kk + ""
        }, pk
      }
      return {
        format: dk,
        formatPrefix: function(kk, ek) {
          var Ck = 3 * Math.max(-8, Math.min(8, Math.floor(Le(ek) / 3))),
            Xk = Math.pow(10, -Ck),
            Sk = dk(((kk = re(kk)).type = "f", kk), {
              suffix: We[8 + Ck / 3]
            });
          return function(kk) {
            return Sk(Xk * kk)
          }
        }
      }
    }

    function ve(kk, ek, Ck, Xk) {
      var Sk, Tk = dk(kk, ek, Ck);
      switch ((Xk = re(null == Xk ? ",f" : Xk)).type) {
        case "s":
          var wk = Math.max(Math.abs(kk), Math.abs(ek));
          return null != Xk.precision || isNaN(Sk = function(kk, ek) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(Le(ek) / 3))) - Le(Math.abs(kk)))
          }(Tk, wk)) || (Xk.precision = Sk), Ie(Xk, wk);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != Xk.precision || isNaN(Sk = function(kk, ek) {
            return kk = Math.abs(kk), ek = Math.abs(ek) - kk, Math.max(0, Le(ek) - Le(kk)) + 1
          }(Tk, Math.max(Math.abs(kk), Math.abs(ek)))) || (Xk.precision = Sk - ("e" === Xk.type));
          break;
        case "f":
        case "%":
          null != Xk.precision || isNaN(Sk = function(kk) {
            return Math.max(0, -Le(Math.abs(kk)))
          }(Tk)) || (Xk.precision = Sk - 2 * ("%" === Xk.type))
      }
      return se(Xk)
    }

    function me(kk) {
      var ek = kk.domain;
      return kk.ticks = function(kk) {
        var Ck = ek();
        return Vk(Ck[0], Ck[Ck.length - 1], null == kk ? 10 : kk)
      }, kk.tickFormat = function(kk, Ck) {
        var Xk = ek();
        return ve(Xk[0], Xk[Xk.length - 1], null == kk ? 10 : kk, Ck)
      }, kk.nice = function(Ck) {
        null == Ck && (Ck = 10);
        var Xk, Sk, Tk = ek(),
          wk = 0,
          ik = Tk.length - 1,
          Gk = Tk[wk],
          Vk = Tk[ik],
          dk = 10;
        for (Vk < Gk && (Sk = Gk, Gk = Vk, Vk = Sk, Sk = wk, wk = ik, ik = Sk); dk-- > 0;) {
          if ((Sk = Yk(Gk, Vk, Ck)) === Xk) return Tk[wk] = Gk, Tk[ik] = Vk, ek(Tk);
          if (Sk > 0) Gk = Math.floor(Gk / Sk) * Sk, Vk = Math.ceil(Vk / Sk) * Sk;
          else {
            if (!(Sk < 0)) break;
            Gk = Math.ceil(Gk * Sk) / Sk, Vk = Math.floor(Vk * Sk) / Sk
          }
          Xk = Sk
        }
        return kk
      }, kk
    }

    function Oe() {
      var kk = Ze();
      return kk.copy = function() {
        return ne(kk, Oe())
      }, qe.e.apply(kk, arguments), me(kk)
    }

    function ge(kk) {
      var ek;

      function Ck(kk) {
        return null == kk || isNaN(kk = +kk) ? ek : kk
      }
      return Ck.invert = Ck, Ck.domain = Ck.range = function(ek) {
        return arguments.length ? (kk = Array.from(ek, Ae), Ck) : kk.slice()
      }, Ck.unknown = function(kk) {
        return arguments.length ? (ek = kk, Ck) : ek
      }, Ck.copy = function() {
        return ge(kk).unknown(ek)
      }, kk = arguments.length ? Array.from(kk, Ae) : [0, 1], me(Ck)
    }

    function Ne(kk, ek) {
      var Ck, Xk = 0,
        Sk = (kk = kk.slice()).length - 1,
        Tk = kk[Xk],
        wk = kk[Sk];
      return wk < Tk && (Ck = Xk, Xk = Sk, Sk = Ck, Ck = Tk, Tk = wk, wk = Ck), kk[Xk] = ek.floor(Tk), kk[Sk] = ek.ceil(wk), kk
    }

    function Be(kk) {
      return Math.log(kk)
    }

    function Fe(kk) {
      return Math.exp(kk)
    }

    function kC(kk) {
      return -Math.log(-kk)
    }

    function eC(kk) {
      return -Math.exp(-kk)
    }

    function CC(kk) {
      return isFinite(kk) ? +("1e" + kk) : kk < 0 ? 0 : kk
    }

    function XC(kk) {
      return (ek, Ck) => -kk(-ek, Ck)
    }

    function SC(kk) {
      const ek = kk(Be, Fe),
        Ck = ek.domain;
      let Xk, Sk, Tk = 10;

      function wk() {
        return Xk = function(kk) {
          return kk === Math.E ? Math.log : 10 === kk && Math.log10 || 2 === kk && Math.log2 || (kk = Math.log(kk), ek => Math.log(ek) / kk)
        }(Tk), Sk = function(kk) {
          return 10 === kk ? CC : kk === Math.E ? Math.exp : ek => Math.pow(kk, ek)
        }(Tk), Ck()[0] < 0 ? (Xk = XC(Xk), Sk = XC(Sk), kk(kC, eC)) : kk(Be, Fe), ek
      }
      return ek.base = function(kk) {
        return arguments.length ? (Tk = +kk, wk()) : Tk
      }, ek.domain = function(kk) {
        return arguments.length ? (Ck(kk), wk()) : Ck()
      }, ek.ticks = kk => {
        const ek = Ck();
        let wk = ek[0],
          ik = ek[ek.length - 1];
        const Gk = ik < wk;
        Gk && ([wk, ik] = [ik, wk]);
        let Yk, dk, uk = Xk(wk),
          Kk = Xk(ik);
        const Qk = null == kk ? 10 : +kk;
        let Jk = [];
        if (!(Tk % 1) && Kk - uk < Qk) {
          if (uk = Math.floor(uk), Kk = Math.ceil(Kk), wk > 0) {
            for (; uk <= Kk; ++uk)
              for (Yk = 1; Yk < Tk; ++Yk)
                if (dk = uk < 0 ? Yk / Sk(-uk) : Yk * Sk(uk), !(dk < wk)) {
                  if (dk > ik) break;
                  Jk.push(dk)
                }
          } else
            for (; uk <= Kk; ++uk)
              for (Yk = Tk - 1; Yk >= 1; --Yk)
                if (dk = uk > 0 ? Yk / Sk(-uk) : Yk * Sk(uk), !(dk < wk)) {
                  if (dk > ik) break;
                  Jk.push(dk)
                } 2 * Jk.length < Qk && (Jk = Vk(wk, ik, Qk))
        } else Jk = Vk(uk, Kk, Math.min(Kk - uk, Qk)).map(Sk);
        return Gk ? Jk.reverse() : Jk
      }, ek.tickFormat = (kk, Ck) => {
        if (null == kk && (kk = 10), null == Ck && (Ck = 10 === Tk ? "s" : ","), "function" !== typeof Ck && (Tk % 1 || null != (Ck = re(Ck)).precision || (Ck.trim = !0), Ck = se(Ck)), kk === 1 / 0) return Ck;
        const wk = Math.max(1, Tk * kk / ek.ticks().length);
        return kk => {
          let ek = kk / Sk(Math.round(Xk(kk)));
          return ek * Tk < Tk - .5 && (ek *= Tk), ek <= wk ? Ck(kk) : ""
        }
      }, ek.nice = () => Ck(Ne(Ck(), {
        floor: kk => Sk(Math.floor(Xk(kk))),
        ceil: kk => Sk(Math.ceil(Xk(kk)))
      })), ek
    }

    function oC() {
      const kk = SC(fe()).domain([1, 10]);
      return kk.copy = () => ne(kk, oC()).base(kk.base()), qe.e.apply(kk, arguments), kk
    }

    function TC(kk) {
      return function(ek) {
        return Math.sign(ek) * Math.log1p(Math.abs(ek / kk))
      }
    }

    function wC(kk) {
      return function(ek) {
        return Math.sign(ek) * Math.expm1(Math.abs(ek)) * kk
      }
    }

    function iC(kk) {
      var ek = 1,
        Ck = kk(TC(ek), wC(ek));
      return Ck.constant = function(Ck) {
        return arguments.length ? kk(TC(ek = +Ck), wC(ek)) : ek
      }, me(Ck)
    }

    function GC() {
      var kk = iC(fe());
      return kk.copy = function() {
        return ne(kk, GC()).constant(kk.constant())
      }, qe.e.apply(kk, arguments)
    }
    Ee = He({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), se = Ee.format, Ie = Ee.formatPrefix;
    var VC = Ck(9991);

    function YC(kk) {
      return function(ek) {
        return ek < 0 ? -Math.pow(-ek, kk) : Math.pow(ek, kk)
      }
    }

    function dC(kk) {
      return kk < 0 ? -Math.sqrt(-kk) : Math.sqrt(kk)
    }

    function uC(kk) {
      return kk < 0 ? -kk * kk : kk * kk
    }

    function KC(kk) {
      var ek = kk(Ue, Ue),
        Ck = 1;
      return ek.exponent = function(ek) {
        return arguments.length ? 1 === (Ck = +ek) ? kk(Ue, Ue) : .5 === Ck ? kk(dC, uC) : kk(YC(Ck), YC(1 / Ck)) : Ck
      }, me(ek)
    }

    function QC() {
      var kk = KC(fe());
      return kk.copy = function() {
        return ne(kk, QC()).exponent(kk.exponent())
      }, qe.e.apply(kk, arguments), kk
    }

    function JC() {
      return QC.apply(null, arguments).exponent(.5)
    }

    function PC(kk) {
      return Math.sign(kk) * kk * kk
    }

    function xC() {
      var kk, ek = Ze(),
        Ck = [0, 1],
        Xk = !1;

      function Sk(Ck) {
        var Sk = function(kk) {
          return Math.sign(kk) * Math.sqrt(Math.abs(kk))
        }(ek(Ck));
        return isNaN(Sk) ? kk : Xk ? Math.round(Sk) : Sk
      }
      return Sk.invert = function(kk) {
        return ek.invert(PC(kk))
      }, Sk.domain = function(kk) {
        return arguments.length ? (ek.domain(kk), Sk) : ek.domain()
      }, Sk.range = function(kk) {
        return arguments.length ? (ek.range((Ck = Array.from(kk, Ae)).map(PC)), Sk) : Ck.slice()
      }, Sk.rangeRound = function(kk) {
        return Sk.range(kk).round(!0)
      }, Sk.round = function(kk) {
        return arguments.length ? (Xk = !!kk, Sk) : Xk
      }, Sk.clamp = function(kk) {
        return arguments.length ? (ek.clamp(kk), Sk) : ek.clamp()
      }, Sk.unknown = function(ek) {
        return arguments.length ? (kk = ek, Sk) : kk
      }, Sk.copy = function() {
        return xC(ek.domain(), Ck).round(Xk).clamp(ek.clamp()).unknown(kk)
      }, qe.e.apply(Sk, arguments), me(Sk)
    }

    function cC(kk, ek) {
      let Ck;
      if (void 0 === ek)
        for (const Xk of kk) null != Xk && (Ck < Xk || void 0 === Ck && Xk >= Xk) && (Ck = Xk);
      else {
        let Xk = -1;
        for (let Sk of kk) null != (Sk = ek(Sk, ++Xk, kk)) && (Ck < Sk || void 0 === Ck && Sk >= Sk) && (Ck = Sk)
      }
      return Ck
    }

    function AC(kk, ek) {
      let Ck;
      if (void 0 === ek)
        for (const Xk of kk) null != Xk && (Ck > Xk || void 0 === Ck && Xk >= Xk) && (Ck = Xk);
      else {
        let Xk = -1;
        for (let Sk of kk) null != (Sk = ek(Sk, ++Xk, kk)) && (Ck > Sk || void 0 === Ck && Sk >= Sk) && (Ck = Sk)
      }
      return Ck
    }

    function yC() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uk;
      if (kk === uk) return UC;
      if ("function" !== typeof kk) throw new TypeError("compare is not a function");
      return (ek, Ck) => {
        const Xk = kk(ek, Ck);
        return Xk || 0 === Xk ? Xk : (0 === kk(Ck, Ck)) - (0 === kk(ek, ek))
      }
    }

    function UC(kk, ek) {
      return (null == kk || !(kk >= kk)) - (null == ek || !(ek >= ek)) || (kk < ek ? -1 : kk > ek ? 1 : 0)
    }

    function RC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        Sk = arguments.length > 4 ? arguments[4] : void 0;
      if (ek = Math.floor(ek), Ck = Math.floor(Math.max(0, Ck)), Xk = Math.floor(Math.min(kk.length - 1, Xk)), !(Ck <= ek && ek <= Xk)) return kk;
      for (Sk = void 0 === Sk ? UC : yC(Sk); Xk > Ck;) {
        if (Xk - Ck > 600) {
          const Tk = Xk - Ck + 1,
            wk = ek - Ck + 1,
            ik = Math.log(Tk),
            Gk = .5 * Math.exp(2 * ik / 3),
            Vk = .5 * Math.sqrt(ik * Gk * (Tk - Gk) / Tk) * (wk - Tk / 2 < 0 ? -1 : 1);
          RC(kk, ek, Math.max(Ck, Math.floor(ek - wk * Gk / Tk + Vk)), Math.min(Xk, Math.floor(ek + (Tk - wk) * Gk / Tk + Vk)), Sk)
        }
        const Tk = kk[ek];
        let wk = Ck,
          ik = Xk;
        for (lC(kk, Ck, ek), Sk(kk[Xk], Tk) > 0 && lC(kk, Ck, Xk); wk < ik;) {
          for (lC(kk, wk, ik), ++wk, --ik; Sk(kk[wk], Tk) < 0;) ++wk;
          for (; Sk(kk[ik], Tk) > 0;) --ik
        }
        0 === Sk(kk[Ck], Tk) ? lC(kk, Ck, ik) : (++ik, lC(kk, ik, Xk)), ik <= ek && (Ck = ik + 1), ek <= ik && (Xk = ik - 1)
      }
      return kk
    }

    function lC(kk, ek, Ck) {
      const Xk = kk[ek];
      kk[ek] = kk[Ck], kk[Ck] = Xk
    }

    function pC(kk, ek, Ck) {
      if (kk = Float64Array.from(function*(kk, ek) {
          if (void 0 === ek)
            for (let Ck of kk) null != Ck && (Ck = +Ck) >= Ck && (yield Ck);
          else {
            let Ck = -1;
            for (let Xk of kk) null != (Xk = ek(Xk, ++Ck, kk)) && (Xk = +Xk) >= Xk && (yield Xk)
          }
        }(kk, Ck)), (Xk = kk.length) && !isNaN(ek = +ek)) {
        if (ek <= 0 || Xk < 2) return AC(kk);
        if (ek >= 1) return cC(kk);
        var Xk, Sk = (Xk - 1) * ek,
          Tk = Math.floor(Sk),
          wk = cC(RC(kk, Tk).subarray(0, Tk + 1));
        return wk + (AC(kk.subarray(Tk + 1)) - wk) * (Sk - Tk)
      }
    }

    function nC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pk;
      if ((Xk = kk.length) && !isNaN(ek = +ek)) {
        if (ek <= 0 || Xk < 2) return +Ck(kk[0], 0, kk);
        if (ek >= 1) return +Ck(kk[Xk - 1], Xk - 1, kk);
        var Xk, Sk = (Xk - 1) * ek,
          Tk = Math.floor(Sk),
          wk = +Ck(kk[Tk], Tk, kk);
        return wk + (+Ck(kk[Tk + 1], Tk + 1, kk) - wk) * (Sk - Tk)
      }
    }

    function fC() {
      var kk, ek = [],
        Ck = [],
        Xk = [];

      function Sk() {
        var kk = 0,
          Sk = Math.max(1, Ck.length);
        for (Xk = new Array(Sk - 1); ++kk < Sk;) Xk[kk - 1] = nC(ek, kk / Sk);
        return Tk
      }

      function Tk(ek) {
        return null == ek || isNaN(ek = +ek) ? kk : Ck[Ak(Xk, ek)]
      }
      return Tk.invertExtent = function(kk) {
        var Sk = Ck.indexOf(kk);
        return Sk < 0 ? [NaN, NaN] : [Sk > 0 ? Xk[Sk - 1] : ek[0], Sk < Xk.length ? Xk[Sk] : ek[ek.length - 1]]
      }, Tk.domain = function(kk) {
        if (!arguments.length) return ek.slice();
        ek = [];
        for (let Ck of kk) null == Ck || isNaN(Ck = +Ck) || ek.push(Ck);
        return ek.sort(uk), Sk()
      }, Tk.range = function(kk) {
        return arguments.length ? (Ck = Array.from(kk), Sk()) : Ck.slice()
      }, Tk.unknown = function(ek) {
        return arguments.length ? (kk = ek, Tk) : kk
      }, Tk.quantiles = function() {
        return Xk.slice()
      }, Tk.copy = function() {
        return fC().domain(ek).range(Ck).unknown(kk)
      }, qe.e.apply(Tk, arguments)
    }

    function ZC() {
      var kk, ek = 0,
        Ck = 1,
        Xk = 1,
        Sk = [.5],
        Tk = [0, 1];

      function wk(ek) {
        return null != ek && ek <= ek ? Tk[Ak(Sk, ek, 0, Xk)] : kk
      }

      function ik() {
        var kk = -1;
        for (Sk = new Array(Xk); ++kk < Xk;) Sk[kk] = ((kk + 1) * Ck - (kk - Xk) * ek) / (Xk + 1);
        return wk
      }
      return wk.domain = function(kk) {
        return arguments.length ? ([ek, Ck] = kk, ek = +ek, Ck = +Ck, ik()) : [ek, Ck]
      }, wk.range = function(kk) {
        return arguments.length ? (Xk = (Tk = Array.from(kk)).length - 1, ik()) : Tk.slice()
      }, wk.invertExtent = function(kk) {
        var wk = Tk.indexOf(kk);
        return wk < 0 ? [NaN, NaN] : wk < 1 ? [ek, Sk[0]] : wk >= Xk ? [Sk[Xk - 1], Ck] : [Sk[wk - 1], Sk[wk]]
      }, wk.unknown = function(ek) {
        return arguments.length ? (kk = ek, wk) : wk
      }, wk.thresholds = function() {
        return Sk.slice()
      }, wk.copy = function() {
        return ZC().domain([ek, Ck]).range(Tk).unknown(kk)
      }, qe.e.apply(me(wk), arguments)
    }

    function aC() {
      var kk, ek = [.5],
        Ck = [0, 1],
        Xk = 1;

      function Sk(Sk) {
        return null != Sk && Sk <= Sk ? Ck[Ak(ek, Sk, 0, Xk)] : kk
      }
      return Sk.domain = function(kk) {
        return arguments.length ? (ek = Array.from(kk), Xk = Math.min(ek.length, Ck.length - 1), Sk) : ek.slice()
      }, Sk.range = function(kk) {
        return arguments.length ? (Ck = Array.from(kk), Xk = Math.min(ek.length, Ck.length - 1), Sk) : Ck.slice()
      }, Sk.invertExtent = function(kk) {
        var Xk = Ck.indexOf(kk);
        return [ek[Xk - 1], ek[Xk]]
      }, Sk.unknown = function(ek) {
        return arguments.length ? (kk = ek, Sk) : kk
      }, Sk.copy = function() {
        return aC().domain(ek).range(Ck).unknown(kk)
      }, qe.e.apply(Sk, arguments)
    }
    const qC = 1e3,
      bC = 6e4,
      rC = 36e5,
      MC = 864e5,
      jC = 6048e5,
      LC = 2592e6,
      zC = 31536e6,
      hC = new Date,
      DC = new Date;

    function EC(kk, ek, Ck, Xk) {
      function Sk(ek) {
        return kk(ek = 0 === arguments.length ? new Date : new Date(+ek)), ek
      }
      return Sk.floor = ek => (kk(ek = new Date(+ek)), ek), Sk.ceil = Ck => (kk(Ck = new Date(Ck - 1)), ek(Ck, 1), kk(Ck), Ck), Sk.round = kk => {
        const ek = Sk(kk),
          Ck = Sk.ceil(kk);
        return kk - ek < Ck - kk ? ek : Ck
      }, Sk.offset = (kk, Ck) => (ek(kk = new Date(+kk), null == Ck ? 1 : Math.floor(Ck)), kk), Sk.range = (Ck, Xk, Tk) => {
        const wk = [];
        if (Ck = Sk.ceil(Ck), Tk = null == Tk ? 1 : Math.floor(Tk), !(Ck < Xk) || !(Tk > 0)) return wk;
        let ik;
        do {
          wk.push(ik = new Date(+Ck)), ek(Ck, Tk), kk(Ck)
        } while (ik < Ck && Ck < Xk);
        return wk
      }, Sk.filter = Ck => EC((ek => {
        if (ek >= ek)
          for (; kk(ek), !Ck(ek);) ek.setTime(ek - 1)
      }), ((kk, Xk) => {
        if (kk >= kk)
          if (Xk < 0)
            for (; ++Xk <= 0;)
              for (; ek(kk, -1), !Ck(kk););
          else
            for (; --Xk >= 0;)
              for (; ek(kk, 1), !Ck(kk););
      })), Ck && (Sk.count = (ek, Xk) => (hC.setTime(+ek), DC.setTime(+Xk), kk(hC), kk(DC), Math.floor(Ck(hC, DC))), Sk.every = kk => (kk = Math.floor(kk), isFinite(kk) && kk > 0 ? kk > 1 ? Sk.filter(Xk ? ek => Xk(ek) % kk === 0 : ek => Sk.count(0, ek) % kk === 0) : Sk : null)), Sk
    }
    const sC = EC((() => {}), ((kk, ek) => {
      kk.setTime(+kk + ek)
    }), ((kk, ek) => ek - kk));
    sC.every = kk => (kk = Math.floor(kk), isFinite(kk) && kk > 0 ? kk > 1 ? EC((ek => {
      ek.setTime(Math.floor(ek / kk) * kk)
    }), ((ek, Ck) => {
      ek.setTime(+ek + Ck * kk)
    }), ((ek, Ck) => (Ck - ek) / kk)) : sC : null);
    sC.range;
    const IC = EC((kk => {
        kk.setTime(kk - kk.getMilliseconds())
      }), ((kk, ek) => {
        kk.setTime(+kk + ek * qC)
      }), ((kk, ek) => (ek - kk) / qC), (kk => kk.getUTCSeconds())),
      tC = (IC.range, EC((kk => {
        kk.setTime(kk - kk.getMilliseconds() - kk.getSeconds() * qC)
      }), ((kk, ek) => {
        kk.setTime(+kk + ek * bC)
      }), ((kk, ek) => (ek - kk) / bC), (kk => kk.getMinutes()))),
      WC = (tC.range, EC((kk => {
        kk.setUTCSeconds(0, 0)
      }), ((kk, ek) => {
        kk.setTime(+kk + ek * bC)
      }), ((kk, ek) => (ek - kk) / bC), (kk => kk.getUTCMinutes()))),
      HC = (WC.range, EC((kk => {
        kk.setTime(kk - kk.getMilliseconds() - kk.getSeconds() * qC - kk.getMinutes() * bC)
      }), ((kk, ek) => {
        kk.setTime(+kk + ek * rC)
      }), ((kk, ek) => (ek - kk) / rC), (kk => kk.getHours()))),
      vC = (HC.range, EC((kk => {
        kk.setUTCMinutes(0, 0, 0)
      }), ((kk, ek) => {
        kk.setTime(+kk + ek * rC)
      }), ((kk, ek) => (ek - kk) / rC), (kk => kk.getUTCHours()))),
      mC = (vC.range, EC((kk => kk.setHours(0, 0, 0, 0)), ((kk, ek) => kk.setDate(kk.getDate() + ek)), ((kk, ek) => (ek - kk - (ek.getTimezoneOffset() - kk.getTimezoneOffset()) * bC) / MC), (kk => kk.getDate() - 1))),
      OC = (mC.range, EC((kk => {
        kk.setUTCHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setUTCDate(kk.getUTCDate() + ek)
      }), ((kk, ek) => (ek - kk) / MC), (kk => kk.getUTCDate() - 1))),
      gC = (OC.range, EC((kk => {
        kk.setUTCHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setUTCDate(kk.getUTCDate() + ek)
      }), ((kk, ek) => (ek - kk) / MC), (kk => Math.floor(kk / MC))));
    gC.range;

    function NC(kk) {
      return EC((ek => {
        ek.setDate(ek.getDate() - (ek.getDay() + 7 - kk) % 7), ek.setHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setDate(kk.getDate() + 7 * ek)
      }), ((kk, ek) => (ek - kk - (ek.getTimezoneOffset() - kk.getTimezoneOffset()) * bC) / jC))
    }
    const BC = NC(0),
      FC = NC(1),
      kX = NC(2),
      eX = NC(3),
      CX = NC(4),
      XX = NC(5),
      SX = NC(6);
    BC.range, FC.range, kX.range, eX.range, CX.range, XX.range, SX.range;

    function oX(kk) {
      return EC((ek => {
        ek.setUTCDate(ek.getUTCDate() - (ek.getUTCDay() + 7 - kk) % 7), ek.setUTCHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setUTCDate(kk.getUTCDate() + 7 * ek)
      }), ((kk, ek) => (ek - kk) / jC))
    }
    const TX = oX(0),
      wX = oX(1),
      iX = oX(2),
      GX = oX(3),
      VX = oX(4),
      YX = oX(5),
      dX = oX(6),
      uX = (TX.range, wX.range, iX.range, GX.range, VX.range, YX.range, dX.range, EC((kk => {
        kk.setDate(1), kk.setHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setMonth(kk.getMonth() + ek)
      }), ((kk, ek) => ek.getMonth() - kk.getMonth() + 12 * (ek.getFullYear() - kk.getFullYear())), (kk => kk.getMonth()))),
      KX = (uX.range, EC((kk => {
        kk.setUTCDate(1), kk.setUTCHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setUTCMonth(kk.getUTCMonth() + ek)
      }), ((kk, ek) => ek.getUTCMonth() - kk.getUTCMonth() + 12 * (ek.getUTCFullYear() - kk.getUTCFullYear())), (kk => kk.getUTCMonth()))),
      QX = (KX.range, EC((kk => {
        kk.setMonth(0, 1), kk.setHours(0, 0, 0, 0)
      }), ((kk, ek) => {
        kk.setFullYear(kk.getFullYear() + ek)
      }), ((kk, ek) => ek.getFullYear() - kk.getFullYear()), (kk => kk.getFullYear())));
    QX.every = kk => isFinite(kk = Math.floor(kk)) && kk > 0 ? EC((ek => {
      ek.setFullYear(Math.floor(ek.getFullYear() / kk) * kk), ek.setMonth(0, 1), ek.setHours(0, 0, 0, 0)
    }), ((ek, Ck) => {
      ek.setFullYear(ek.getFullYear() + Ck * kk)
    })) : null;
    QX.range;
    const JX = EC((kk => {
      kk.setUTCMonth(0, 1), kk.setUTCHours(0, 0, 0, 0)
    }), ((kk, ek) => {
      kk.setUTCFullYear(kk.getUTCFullYear() + ek)
    }), ((kk, ek) => ek.getUTCFullYear() - kk.getUTCFullYear()), (kk => kk.getUTCFullYear()));
    JX.every = kk => isFinite(kk = Math.floor(kk)) && kk > 0 ? EC((ek => {
      ek.setUTCFullYear(Math.floor(ek.getUTCFullYear() / kk) * kk), ek.setUTCMonth(0, 1), ek.setUTCHours(0, 0, 0, 0)
    }), ((ek, Ck) => {
      ek.setUTCFullYear(ek.getUTCFullYear() + Ck * kk)
    })) : null;
    JX.range;

    function PX(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = [
        [IC, 1, qC],
        [IC, 5, 5e3],
        [IC, 15, 15e3],
        [IC, 30, 3e4],
        [Tk, 1, bC],
        [Tk, 5, 3e5],
        [Tk, 15, 9e5],
        [Tk, 30, 18e5],
        [Sk, 1, rC],
        [Sk, 3, 108e5],
        [Sk, 6, 216e5],
        [Sk, 12, 432e5],
        [Xk, 1, MC],
        [Xk, 2, 1728e5],
        [Ck, 1, jC],
        [ek, 1, LC],
        [ek, 3, 7776e6],
        [kk, 1, zC]
      ];

      function ik(ek, Ck, Xk) {
        const Sk = Math.abs(Ck - ek) / Xk,
          Tk = Qk((kk => {
            let [, , ek] = kk;
            return ek
          })).right(wk, Sk);
        if (Tk === wk.length) return kk.every(dk(ek / zC, Ck / zC, Xk));
        if (0 === Tk) return sC.every(Math.max(dk(ek, Ck, Xk), 1));
        const [ik, Gk] = wk[Sk / wk[Tk - 1][2] < wk[Tk][2] / Sk ? Tk - 1 : Tk];
        return ik.every(Gk)
      }
      return [function(kk, ek, Ck) {
        const Xk = ek < kk;
        Xk && ([kk, ek] = [ek, kk]);
        const Sk = Ck && "function" === typeof Ck.range ? Ck : ik(kk, ek, Ck),
          Tk = Sk ? Sk.range(kk, +ek + 1) : [];
        return Xk ? Tk.reverse() : Tk
      }, ik]
    }
    const [xX, cX] = PX(JX, KX, TX, gC, vC, WC), [AX, yX] = PX(QX, uX, BC, mC, HC, tC);

    function UX(kk) {
      if (0 <= kk.y && kk.y < 100) {
        var ek = new Date(-1, kk.m, kk.d, kk.H, kk.M, kk.S, kk.L);
        return ek.setFullYear(kk.y), ek
      }
      return new Date(kk.y, kk.m, kk.d, kk.H, kk.M, kk.S, kk.L)
    }

    function RX(kk) {
      if (0 <= kk.y && kk.y < 100) {
        var ek = new Date(Date.UTC(-1, kk.m, kk.d, kk.H, kk.M, kk.S, kk.L));
        return ek.setUTCFullYear(kk.y), ek
      }
      return new Date(Date.UTC(kk.y, kk.m, kk.d, kk.H, kk.M, kk.S, kk.L))
    }

    function lX(kk, ek, Ck) {
      return {
        y: kk,
        m: ek,
        d: Ck,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var pX, nX, fX, ZX = {
        "-": "",
        _: " ",
        0: "0"
      },
      aX = /^\s*\d+/,
      qX = /^%/,
      bX = /[\\^$*+?|[\]().{}]/g;

    function rX(kk, ek, Ck) {
      var Xk = kk < 0 ? "-" : "",
        Sk = (Xk ? -kk : kk) + "",
        Tk = Sk.length;
      return Xk + (Tk < Ck ? new Array(Ck - Tk + 1).join(ek) + Sk : Sk)
    }

    function MX(kk) {
      return kk.replace(bX, "\\$&")
    }

    function jX(kk) {
      return new RegExp("^(?:" + kk.map(MX).join("|") + ")", "i")
    }

    function LX(kk) {
      return new Map(kk.map(((kk, ek) => [kk.toLowerCase(), ek])))
    }

    function zX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 1));
      return Xk ? (kk.w = +Xk[0], Ck + Xk[0].length) : -1
    }

    function hX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 1));
      return Xk ? (kk.u = +Xk[0], Ck + Xk[0].length) : -1
    }

    function DX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.U = +Xk[0], Ck + Xk[0].length) : -1
    }

    function EX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.V = +Xk[0], Ck + Xk[0].length) : -1
    }

    function sX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.W = +Xk[0], Ck + Xk[0].length) : -1
    }

    function IX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 4));
      return Xk ? (kk.y = +Xk[0], Ck + Xk[0].length) : -1
    }

    function tX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.y = +Xk[0] + (+Xk[0] > 68 ? 1900 : 2e3), Ck + Xk[0].length) : -1
    }

    function WX(kk, ek, Ck) {
      var Xk = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(ek.slice(Ck, Ck + 6));
      return Xk ? (kk.Z = Xk[1] ? 0 : -(Xk[2] + (Xk[3] || "00")), Ck + Xk[0].length) : -1
    }

    function HX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 1));
      return Xk ? (kk.q = 3 * Xk[0] - 3, Ck + Xk[0].length) : -1
    }

    function vX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.m = Xk[0] - 1, Ck + Xk[0].length) : -1
    }

    function mX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.d = +Xk[0], Ck + Xk[0].length) : -1
    }

    function OX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 3));
      return Xk ? (kk.m = 0, kk.d = +Xk[0], Ck + Xk[0].length) : -1
    }

    function gX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.H = +Xk[0], Ck + Xk[0].length) : -1
    }

    function NX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.M = +Xk[0], Ck + Xk[0].length) : -1
    }

    function BX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 2));
      return Xk ? (kk.S = +Xk[0], Ck + Xk[0].length) : -1
    }

    function FX(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 3));
      return Xk ? (kk.L = +Xk[0], Ck + Xk[0].length) : -1
    }

    function kS(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck, Ck + 6));
      return Xk ? (kk.L = Math.floor(Xk[0] / 1e3), Ck + Xk[0].length) : -1
    }

    function eS(kk, ek, Ck) {
      var Xk = qX.exec(ek.slice(Ck, Ck + 1));
      return Xk ? Ck + Xk[0].length : -1
    }

    function CS(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck));
      return Xk ? (kk.Q = +Xk[0], Ck + Xk[0].length) : -1
    }

    function XS(kk, ek, Ck) {
      var Xk = aX.exec(ek.slice(Ck));
      return Xk ? (kk.s = +Xk[0], Ck + Xk[0].length) : -1
    }

    function SS(kk, ek) {
      return rX(kk.getDate(), ek, 2)
    }

    function oS(kk, ek) {
      return rX(kk.getHours(), ek, 2)
    }

    function TS(kk, ek) {
      return rX(kk.getHours() % 12 || 12, ek, 2)
    }

    function wS(kk, ek) {
      return rX(1 + mC.count(QX(kk), kk), ek, 3)
    }

    function iS(kk, ek) {
      return rX(kk.getMilliseconds(), ek, 3)
    }

    function GS(kk, ek) {
      return iS(kk, ek) + "000"
    }

    function VS(kk, ek) {
      return rX(kk.getMonth() + 1, ek, 2)
    }

    function YS(kk, ek) {
      return rX(kk.getMinutes(), ek, 2)
    }

    function dS(kk, ek) {
      return rX(kk.getSeconds(), ek, 2)
    }

    function uS(kk) {
      var ek = kk.getDay();
      return 0 === ek ? 7 : ek
    }

    function KS(kk, ek) {
      return rX(BC.count(QX(kk) - 1, kk), ek, 2)
    }

    function QS(kk) {
      var ek = kk.getDay();
      return ek >= 4 || 0 === ek ? CX(kk) : CX.ceil(kk)
    }

    function JS(kk, ek) {
      return kk = QS(kk), rX(CX.count(QX(kk), kk) + (4 === QX(kk).getDay()), ek, 2)
    }

    function PS(kk) {
      return kk.getDay()
    }

    function xS(kk, ek) {
      return rX(FC.count(QX(kk) - 1, kk), ek, 2)
    }

    function cS(kk, ek) {
      return rX(kk.getFullYear() % 100, ek, 2)
    }

    function AS(kk, ek) {
      return rX((kk = QS(kk)).getFullYear() % 100, ek, 2)
    }

    function yS(kk, ek) {
      return rX(kk.getFullYear() % 1e4, ek, 4)
    }

    function US(kk, ek) {
      var Ck = kk.getDay();
      return rX((kk = Ck >= 4 || 0 === Ck ? CX(kk) : CX.ceil(kk)).getFullYear() % 1e4, ek, 4)
    }

    function RS(kk) {
      var ek = kk.getTimezoneOffset();
      return (ek > 0 ? "-" : (ek *= -1, "+")) + rX(ek / 60 | 0, "0", 2) + rX(ek % 60, "0", 2)
    }

    function lS(kk, ek) {
      return rX(kk.getUTCDate(), ek, 2)
    }

    function pS(kk, ek) {
      return rX(kk.getUTCHours(), ek, 2)
    }

    function nS(kk, ek) {
      return rX(kk.getUTCHours() % 12 || 12, ek, 2)
    }

    function fS(kk, ek) {
      return rX(1 + OC.count(JX(kk), kk), ek, 3)
    }

    function ZS(kk, ek) {
      return rX(kk.getUTCMilliseconds(), ek, 3)
    }

    function aS(kk, ek) {
      return ZS(kk, ek) + "000"
    }

    function qS(kk, ek) {
      return rX(kk.getUTCMonth() + 1, ek, 2)
    }

    function bS(kk, ek) {
      return rX(kk.getUTCMinutes(), ek, 2)
    }

    function rS(kk, ek) {
      return rX(kk.getUTCSeconds(), ek, 2)
    }

    function MS(kk) {
      var ek = kk.getUTCDay();
      return 0 === ek ? 7 : ek
    }

    function jS(kk, ek) {
      return rX(TX.count(JX(kk) - 1, kk), ek, 2)
    }

    function LS(kk) {
      var ek = kk.getUTCDay();
      return ek >= 4 || 0 === ek ? VX(kk) : VX.ceil(kk)
    }

    function zS(kk, ek) {
      return kk = LS(kk), rX(VX.count(JX(kk), kk) + (4 === JX(kk).getUTCDay()), ek, 2)
    }

    function hS(kk) {
      return kk.getUTCDay()
    }

    function DS(kk, ek) {
      return rX(wX.count(JX(kk) - 1, kk), ek, 2)
    }

    function ES(kk, ek) {
      return rX(kk.getUTCFullYear() % 100, ek, 2)
    }

    function sS(kk, ek) {
      return rX((kk = LS(kk)).getUTCFullYear() % 100, ek, 2)
    }

    function IS(kk, ek) {
      return rX(kk.getUTCFullYear() % 1e4, ek, 4)
    }

    function tS(kk, ek) {
      var Ck = kk.getUTCDay();
      return rX((kk = Ck >= 4 || 0 === Ck ? VX(kk) : VX.ceil(kk)).getUTCFullYear() % 1e4, ek, 4)
    }

    function WS() {
      return "+0000"
    }

    function HS() {
      return "%"
    }

    function vS(kk) {
      return +kk
    }

    function mS(kk) {
      return Math.floor(+kk / 1e3)
    }

    function OS(kk) {
      return new Date(kk)
    }

    function gS(kk) {
      return kk instanceof Date ? +kk : +new Date(+kk)
    }

    function NS(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk) {
      var Yk = Ze(),
        dk = Yk.invert,
        uk = Yk.domain,
        Kk = Vk(".%L"),
        Qk = Vk(":%S"),
        Jk = Vk("%I:%M"),
        Pk = Vk("%I %p"),
        xk = Vk("%a %d"),
        ck = Vk("%b %d"),
        Ak = Vk("%B"),
        yk = Vk("%Y");

      function Uk(kk) {
        return (Gk(kk) < kk ? Kk : ik(kk) < kk ? Qk : wk(kk) < kk ? Jk : Tk(kk) < kk ? Pk : Xk(kk) < kk ? Sk(kk) < kk ? xk : ck : Ck(kk) < kk ? Ak : yk)(kk)
      }
      return Yk.invert = function(kk) {
        return new Date(dk(kk))
      }, Yk.domain = function(kk) {
        return arguments.length ? uk(Array.from(kk, gS)) : uk().map(OS)
      }, Yk.ticks = function(ek) {
        var Ck = uk();
        return kk(Ck[0], Ck[Ck.length - 1], null == ek ? 10 : ek)
      }, Yk.tickFormat = function(kk, ek) {
        return null == ek ? Uk : Vk(ek)
      }, Yk.nice = function(kk) {
        var Ck = uk();
        return kk && "function" === typeof kk.range || (kk = ek(Ck[0], Ck[Ck.length - 1], null == kk ? 10 : kk)), kk ? uk(Ne(Ck, kk)) : Yk
      }, Yk.copy = function() {
        return ne(Yk, NS(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk))
      }, Yk
    }

    function BS() {
      return qe.e.apply(NS(AX, yX, QX, uX, BC, mC, HC, tC, IC, nX).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function FS() {
      return qe.e.apply(NS(xX, cX, JX, KX, TX, OC, vC, WC, IC, fX).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function ko() {
      var kk, ek, Ck, Xk, Sk, Tk = 0,
        wk = 1,
        ik = Ue,
        Gk = !1;

      function Vk(ek) {
        return null == ek || isNaN(ek = +ek) ? Sk : ik(0 === Ck ? .5 : (ek = (Xk(ek) - kk) * Ck, Gk ? Math.max(0, Math.min(1, ek)) : ek))
      }

      function Yk(kk) {
        return function(ek) {
          var Ck, Xk;
          return arguments.length ? ([Ck, Xk] = ek, ik = kk(Ck, Xk), Vk) : [ik(0), ik(1)]
        }
      }
      return Vk.domain = function(Sk) {
          return arguments.length ? ([Tk, wk] = Sk, kk = Xk(Tk = +Tk), ek = Xk(wk = +wk), Ck = kk === ek ? 0 : 1 / (ek - kk), Vk) : [Tk, wk]
        }, Vk.clamp = function(kk) {
          return arguments.length ? (Gk = !!kk, Vk) : Gk
        }, Vk.interpolator = function(kk) {
          return arguments.length ? (ik = kk, Vk) : ik
        }, Vk.range = Yk(xe), Vk.rangeRound = Yk(ce), Vk.unknown = function(kk) {
          return arguments.length ? (Sk = kk, Vk) : Sk
        },
        function(Sk) {
          return Xk = Sk, kk = Sk(Tk), ek = Sk(wk), Ck = kk === ek ? 0 : 1 / (ek - kk), Vk
        }
    }

    function eo(kk, ek) {
      return ek.domain(kk.domain()).interpolator(kk.interpolator()).clamp(kk.clamp()).unknown(kk.unknown())
    }

    function Co() {
      var kk = me(ko()(Ue));
      return kk.copy = function() {
        return eo(kk, Co())
      }, qe.b.apply(kk, arguments)
    }

    function Xo() {
      var kk = SC(ko()).domain([1, 10]);
      return kk.copy = function() {
        return eo(kk, Xo()).base(kk.base())
      }, qe.b.apply(kk, arguments)
    }

    function So() {
      var kk = iC(ko());
      return kk.copy = function() {
        return eo(kk, So()).constant(kk.constant())
      }, qe.b.apply(kk, arguments)
    }

    function oo() {
      var kk = KC(ko());
      return kk.copy = function() {
        return eo(kk, oo()).exponent(kk.exponent())
      }, qe.b.apply(kk, arguments)
    }

    function To() {
      return oo.apply(null, arguments).exponent(.5)
    }

    function wo() {
      var kk = [],
        ek = Ue;

      function Ck(Ck) {
        if (null != Ck && !isNaN(Ck = +Ck)) return ek((Ak(kk, Ck, 1) - 1) / (kk.length - 1))
      }
      return Ck.domain = function(ek) {
        if (!arguments.length) return kk.slice();
        kk = [];
        for (let Ck of ek) null == Ck || isNaN(Ck = +Ck) || kk.push(Ck);
        return kk.sort(uk), Ck
      }, Ck.interpolator = function(kk) {
        return arguments.length ? (ek = kk, Ck) : ek
      }, Ck.range = function() {
        return kk.map(((Ck, Xk) => ek(Xk / (kk.length - 1))))
      }, Ck.quantiles = function(ek) {
        return Array.from({
          length: ek + 1
        }, ((Ck, Xk) => pC(kk, Xk / ek)))
      }, Ck.copy = function() {
        return wo(ek).domain(kk)
      }, qe.b.apply(Ck, arguments)
    }

    function io() {
      var kk, ek, Ck, Xk, Sk, Tk, wk, ik = 0,
        Gk = .5,
        Vk = 1,
        Yk = 1,
        dk = Ue,
        uk = !1;

      function Kk(kk) {
        return isNaN(kk = +kk) ? wk : (kk = .5 + ((kk = +Tk(kk)) - ek) * (Yk * kk < Yk * ek ? Xk : Sk), dk(uk ? Math.max(0, Math.min(1, kk)) : kk))
      }

      function Qk(kk) {
        return function(ek) {
          var Ck, Xk, Sk;
          return arguments.length ? ([Ck, Xk, Sk] = ek, dk = function(kk, ek) {
            void 0 === ek && (ek = kk, kk = xe);
            for (var Ck = 0, Xk = ek.length - 1, Sk = ek[0], Tk = new Array(Xk < 0 ? 0 : Xk); Ck < Xk;) Tk[Ck] = kk(Sk, Sk = ek[++Ck]);
            return function(kk) {
              var ek = Math.max(0, Math.min(Xk - 1, Math.floor(kk *= Xk)));
              return Tk[ek](kk - ek)
            }
          }(kk, [Ck, Xk, Sk]), Kk) : [dk(0), dk(.5), dk(1)]
        }
      }
      return Kk.domain = function(wk) {
          return arguments.length ? ([ik, Gk, Vk] = wk, kk = Tk(ik = +ik), ek = Tk(Gk = +Gk), Ck = Tk(Vk = +Vk), Xk = kk === ek ? 0 : .5 / (ek - kk), Sk = ek === Ck ? 0 : .5 / (Ck - ek), Yk = ek < kk ? -1 : 1, Kk) : [ik, Gk, Vk]
        }, Kk.clamp = function(kk) {
          return arguments.length ? (uk = !!kk, Kk) : uk
        }, Kk.interpolator = function(kk) {
          return arguments.length ? (dk = kk, Kk) : dk
        }, Kk.range = Qk(xe), Kk.rangeRound = Qk(ce), Kk.unknown = function(kk) {
          return arguments.length ? (wk = kk, Kk) : wk
        },
        function(wk) {
          return Tk = wk, kk = wk(ik), ek = wk(Gk), Ck = wk(Vk), Xk = kk === ek ? 0 : .5 / (ek - kk), Sk = ek === Ck ? 0 : .5 / (Ck - ek), Yk = ek < kk ? -1 : 1, Kk
        }
    }

    function Go() {
      var kk = me(io()(Ue));
      return kk.copy = function() {
        return eo(kk, Go())
      }, qe.b.apply(kk, arguments)
    }

    function Vo() {
      var kk = SC(io()).domain([.1, 1, 10]);
      return kk.copy = function() {
        return eo(kk, Vo()).base(kk.base())
      }, qe.b.apply(kk, arguments)
    }

    function Yo() {
      var kk = iC(io());
      return kk.copy = function() {
        return eo(kk, Yo()).constant(kk.constant())
      }, qe.b.apply(kk, arguments)
    }

    function uo() {
      var kk = KC(io());
      return kk.copy = function() {
        return eo(kk, uo()).exponent(kk.exponent())
      }, qe.b.apply(kk, arguments)
    }

    function Ko() {
      return uo.apply(null, arguments).exponent(.5)
    }

    function Qo(kk, ek) {
      if ((Sk = kk.length) > 1)
        for (var Ck, Xk, Sk, Tk = 1, wk = kk[ek[0]], ik = wk.length; Tk < Sk; ++Tk)
          for (Xk = wk, wk = kk[ek[Tk]], Ck = 0; Ck < ik; ++Ck) wk[Ck][1] += wk[Ck][0] = isNaN(Xk[Ck][1]) ? Xk[Ck][0] : Xk[Ck][1]
    }! function(kk) {
      pX = function(kk) {
        var ek = kk.dateTime,
          Ck = kk.date,
          Xk = kk.time,
          Sk = kk.periods,
          Tk = kk.days,
          wk = kk.shortDays,
          ik = kk.months,
          Gk = kk.shortMonths,
          Vk = jX(Sk),
          Yk = LX(Sk),
          dk = jX(Tk),
          uk = LX(Tk),
          Kk = jX(wk),
          Qk = LX(wk),
          Jk = jX(ik),
          Pk = LX(ik),
          xk = jX(Gk),
          ck = LX(Gk),
          Ak = {
            a: function(kk) {
              return wk[kk.getDay()]
            },
            A: function(kk) {
              return Tk[kk.getDay()]
            },
            b: function(kk) {
              return Gk[kk.getMonth()]
            },
            B: function(kk) {
              return ik[kk.getMonth()]
            },
            c: null,
            d: SS,
            e: SS,
            f: GS,
            g: AS,
            G: US,
            H: oS,
            I: TS,
            j: wS,
            L: iS,
            m: VS,
            M: YS,
            p: function(kk) {
              return Sk[+(kk.getHours() >= 12)]
            },
            q: function(kk) {
              return 1 + ~~(kk.getMonth() / 3)
            },
            Q: vS,
            s: mS,
            S: dS,
            u: uS,
            U: KS,
            V: JS,
            w: PS,
            W: xS,
            x: null,
            X: null,
            y: cS,
            Y: yS,
            Z: RS,
            "%": HS
          },
          yk = {
            a: function(kk) {
              return wk[kk.getUTCDay()]
            },
            A: function(kk) {
              return Tk[kk.getUTCDay()]
            },
            b: function(kk) {
              return Gk[kk.getUTCMonth()]
            },
            B: function(kk) {
              return ik[kk.getUTCMonth()]
            },
            c: null,
            d: lS,
            e: lS,
            f: aS,
            g: sS,
            G: tS,
            H: pS,
            I: nS,
            j: fS,
            L: ZS,
            m: qS,
            M: bS,
            p: function(kk) {
              return Sk[+(kk.getUTCHours() >= 12)]
            },
            q: function(kk) {
              return 1 + ~~(kk.getUTCMonth() / 3)
            },
            Q: vS,
            s: mS,
            S: rS,
            u: MS,
            U: jS,
            V: zS,
            w: hS,
            W: DS,
            x: null,
            X: null,
            y: ES,
            Y: IS,
            Z: WS,
            "%": HS
          },
          Uk = {
            a: function(kk, ek, Ck) {
              var Xk = Kk.exec(ek.slice(Ck));
              return Xk ? (kk.w = Qk.get(Xk[0].toLowerCase()), Ck + Xk[0].length) : -1
            },
            A: function(kk, ek, Ck) {
              var Xk = dk.exec(ek.slice(Ck));
              return Xk ? (kk.w = uk.get(Xk[0].toLowerCase()), Ck + Xk[0].length) : -1
            },
            b: function(kk, ek, Ck) {
              var Xk = xk.exec(ek.slice(Ck));
              return Xk ? (kk.m = ck.get(Xk[0].toLowerCase()), Ck + Xk[0].length) : -1
            },
            B: function(kk, ek, Ck) {
              var Xk = Jk.exec(ek.slice(Ck));
              return Xk ? (kk.m = Pk.get(Xk[0].toLowerCase()), Ck + Xk[0].length) : -1
            },
            c: function(kk, Ck, Xk) {
              return pk(kk, ek, Ck, Xk)
            },
            d: mX,
            e: mX,
            f: kS,
            g: tX,
            G: IX,
            H: gX,
            I: gX,
            j: OX,
            L: FX,
            m: vX,
            M: NX,
            p: function(kk, ek, Ck) {
              var Xk = Vk.exec(ek.slice(Ck));
              return Xk ? (kk.p = Yk.get(Xk[0].toLowerCase()), Ck + Xk[0].length) : -1
            },
            q: HX,
            Q: CS,
            s: XS,
            S: BX,
            u: hX,
            U: DX,
            V: EX,
            w: zX,
            W: sX,
            x: function(kk, ek, Xk) {
              return pk(kk, Ck, ek, Xk)
            },
            X: function(kk, ek, Ck) {
              return pk(kk, Xk, ek, Ck)
            },
            y: tX,
            Y: IX,
            Z: WX,
            "%": eS
          };

        function Rk(kk, ek) {
          return function(Ck) {
            var Xk, Sk, Tk, wk = [],
              ik = -1,
              Gk = 0,
              Vk = kk.length;
            for (Ck instanceof Date || (Ck = new Date(+Ck)); ++ik < Vk;) 37 === kk.charCodeAt(ik) && (wk.push(kk.slice(Gk, ik)), null != (Sk = ZX[Xk = kk.charAt(++ik)]) ? Xk = kk.charAt(++ik) : Sk = "e" === Xk ? " " : "0", (Tk = ek[Xk]) && (Xk = Tk(Ck, Sk)), wk.push(Xk), Gk = ik + 1);
            return wk.push(kk.slice(Gk, ik)), wk.join("")
          }
        }

        function lk(kk, ek) {
          return function(Ck) {
            var Xk, Sk, Tk = lX(1900, void 0, 1);
            if (pk(Tk, kk, Ck += "", 0) != Ck.length) return null;
            if ("Q" in Tk) return new Date(Tk.Q);
            if ("s" in Tk) return new Date(1e3 * Tk.s + ("L" in Tk ? Tk.L : 0));
            if (ek && !("Z" in Tk) && (Tk.Z = 0), "p" in Tk && (Tk.H = Tk.H % 12 + 12 * Tk.p), void 0 === Tk.m && (Tk.m = "q" in Tk ? Tk.q : 0), "V" in Tk) {
              if (Tk.V < 1 || Tk.V > 53) return null;
              "w" in Tk || (Tk.w = 1), "Z" in Tk ? (Sk = (Xk = RX(lX(Tk.y, 0, 1))).getUTCDay(), Xk = Sk > 4 || 0 === Sk ? wX.ceil(Xk) : wX(Xk), Xk = OC.offset(Xk, 7 * (Tk.V - 1)), Tk.y = Xk.getUTCFullYear(), Tk.m = Xk.getUTCMonth(), Tk.d = Xk.getUTCDate() + (Tk.w + 6) % 7) : (Sk = (Xk = UX(lX(Tk.y, 0, 1))).getDay(), Xk = Sk > 4 || 0 === Sk ? FC.ceil(Xk) : FC(Xk), Xk = mC.offset(Xk, 7 * (Tk.V - 1)), Tk.y = Xk.getFullYear(), Tk.m = Xk.getMonth(), Tk.d = Xk.getDate() + (Tk.w + 6) % 7)
            } else("W" in Tk || "U" in Tk) && ("w" in Tk || (Tk.w = "u" in Tk ? Tk.u % 7 : "W" in Tk ? 1 : 0), Sk = "Z" in Tk ? RX(lX(Tk.y, 0, 1)).getUTCDay() : UX(lX(Tk.y, 0, 1)).getDay(), Tk.m = 0, Tk.d = "W" in Tk ? (Tk.w + 6) % 7 + 7 * Tk.W - (Sk + 5) % 7 : Tk.w + 7 * Tk.U - (Sk + 6) % 7);
            return "Z" in Tk ? (Tk.H += Tk.Z / 100 | 0, Tk.M += Tk.Z % 100, RX(Tk)) : UX(Tk)
          }
        }

        function pk(kk, ek, Ck, Xk) {
          for (var Sk, Tk, wk = 0, ik = ek.length, Gk = Ck.length; wk < ik;) {
            if (Xk >= Gk) return -1;
            if (37 === (Sk = ek.charCodeAt(wk++))) {
              if (Sk = ek.charAt(wk++), !(Tk = Uk[Sk in ZX ? ek.charAt(wk++) : Sk]) || (Xk = Tk(kk, Ck, Xk)) < 0) return -1
            } else if (Sk != Ck.charCodeAt(Xk++)) return -1
          }
          return Xk
        }
        return Ak.x = Rk(Ck, Ak), Ak.X = Rk(Xk, Ak), Ak.c = Rk(ek, Ak), yk.x = Rk(Ck, yk), yk.X = Rk(Xk, yk), yk.c = Rk(ek, yk), {
          format: function(kk) {
            var ek = Rk(kk += "", Ak);
            return ek.toString = function() {
              return kk
            }, ek
          },
          parse: function(kk) {
            var ek = lk(kk += "", !1);
            return ek.toString = function() {
              return kk
            }, ek
          },
          utcFormat: function(kk) {
            var ek = Rk(kk += "", yk);
            return ek.toString = function() {
              return kk
            }, ek
          },
          utcParse: function(kk) {
            var ek = lk(kk += "", !0);
            return ek.toString = function() {
              return kk
            }, ek
          }
        }
      }(kk), nX = pX.format, pX.parse, fX = pX.utcFormat, pX.utcParse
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
    var Jo = Ck(10050),
      Po = Ck(9934);

    function xo(kk) {
      for (var ek = kk.length, Ck = new Array(ek); --ek >= 0;) Ck[ek] = ek;
      return Ck
    }

    function co(kk, ek) {
      return kk[ek]
    }

    function Ao(kk) {
      const ek = [];
      return ek.key = kk, ek
    }
    var yo = Ck(9999),
      Uo = Ck.n(yo),
      Ro = Ck(10016),
      po = Ck.n(Ro),
      no = Ck(9269),
      fo = Ck.n(no),
      Zo = Ck(9117),
      ao = Ck.n(Zo),
      qo = Ck(9028),
      bo = Ck.n(qo),
      ro = Ck(9055),
      Mo = Ck.n(ro),
      jo = Ck(10020),
      Lo = Ck.n(jo),
      zo = Ck(9042),
      ho = Ck.n(zo),
      Do = Ck(9880),
      Eo = Ck.n(Do),
      so = Ck(10028),
      Io = Ck.n(so),
      to = Ck(9359),
      Wo = Ck.n(to),
      Ho = Ck(10031),
      vo = Ck.n(Ho);

    function mo(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Oo(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(kk)) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return Oo(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Oo(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Oo(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var go = function(kk) {
        return kk
      },
      No = {
        "@@functional/placeholder": !0
      },
      Bo = function(kk) {
        return kk === No
      },
      Fo = function(kk) {
        return function ek() {
          return 0 === arguments.length || 1 === arguments.length && Bo(arguments.length <= 0 ? void 0 : arguments[0]) ? ek : kk.apply(void 0, arguments)
        }
      },
      kT = function kk(ek, Ck) {
        return 1 === ek ? Ck : Fo((function() {
          for (var Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
          var wk = Sk.filter((function(kk) {
            return kk !== No
          })).length;
          return wk >= ek ? Ck.apply(void 0, Sk) : kk(ek - wk, Fo((function() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            var Tk = Sk.map((function(kk) {
              return Bo(kk) ? ek.shift() : kk
            }));
            return Ck.apply(void 0, mo(Tk).concat(ek))
          })))
        }))
      },
      eT = function(kk) {
        return kT(kk.length, kk)
      },
      CT = function(kk, ek) {
        for (var Ck = [], Xk = kk; Xk < ek; ++Xk) Ck[Xk - kk] = Xk;
        return Ck
      },
      XT = eT((function(kk, ek) {
        return Array.isArray(ek) ? ek.map(kk) : Object.keys(ek).map((function(kk) {
          return ek[kk]
        })).map(kk)
      })),
      ST = function() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        if (!ek.length) return go;
        var Xk = ek.reverse(),
          Sk = Xk[0],
          Tk = Xk.slice(1);
        return function() {
          return Tk.reduce((function(kk, ek) {
            return ek(kk)
          }), Sk.apply(void 0, arguments))
        }
      },
      oT = function(kk) {
        return Array.isArray(kk) ? kk.reverse() : kk.split("").reverse.join("")
      },
      TT = function(kk) {
        var ek = null,
          Ck = null;
        return function() {
          for (var Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
          return ek && Sk.every((function(kk, Ck) {
            return kk === ek[Ck]
          })) ? Ck : (ek = Sk, Ck = kk.apply(void 0, Sk))
        }
      };
    const wT = {
      rangeStep: function(kk, ek, Ck) {
        for (var Xk = new(vo())(kk), Sk = 0, Tk = []; Xk.lt(ek) && Sk < 1e5;) Tk.push(Xk.toNumber()), Xk = Xk.add(Ck), Sk++;
        return Tk
      },
      getDigitCount: function(kk) {
        return 0 === kk ? 1 : Math.floor(new(vo())(kk).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: eT((function(kk, ek, Ck) {
        var Xk = +kk;
        return Xk + Ck * (+ek - Xk)
      })),
      uninterpolateNumber: eT((function(kk, ek, Ck) {
        var Xk = ek - +kk;
        return (Ck - kk) / (Xk = Xk || 1 / 0)
      })),
      uninterpolateTruncation: eT((function(kk, ek, Ck) {
        var Xk = ek - +kk;
        return Xk = Xk || 1 / 0, Math.max(0, Math.min(1, (Ck - kk) / Xk))
      }))
    };

    function iT(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return YT(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(kk)) return Array.from(kk)
      }(kk) || VT(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GT(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(kk))) return;
        var Ck = [],
          Xk = !0,
          Sk = !1,
          Tk = void 0;
        try {
          for (var wk, ik = kk[Symbol.iterator](); !(Xk = (wk = ik.next()).done) && (Ck.push(wk.value), !ek || Ck.length !== ek); Xk = !0);
        } catch (Gk) {
          Sk = !0, Tk = Gk
        } finally {
          try {
            Xk || null == ik.return || ik.return()
          } finally {
            if (Sk) throw Tk
          }
        }
        return Ck
      }(kk, ek) || VT(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VT(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return YT(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? YT(kk, ek) : void 0
      }
    }

    function YT(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function dT(kk) {
      var ek = GT(kk, 2),
        Ck = ek[0],
        Xk = ek[1],
        Sk = Ck,
        Tk = Xk;
      return Ck > Xk && (Sk = Xk, Tk = Ck), [Sk, Tk]
    }

    function uT(kk, ek, Ck) {
      if (kk.lte(0)) return new(vo())(0);
      var Xk = wT.getDigitCount(kk.toNumber()),
        Sk = new(vo())(10).pow(Xk),
        Tk = kk.div(Sk),
        wk = 1 !== Xk ? .05 : .1,
        ik = new(vo())(Math.ceil(Tk.div(wk).toNumber())).add(Ck).mul(wk).mul(Sk);
      return ek ? ik : new(vo())(Math.ceil(ik))
    }

    function KT(kk, ek, Ck) {
      var Xk = 1,
        Sk = new(vo())(kk);
      if (!Sk.isint() && Ck) {
        var Tk = Math.abs(kk);
        Tk < 1 ? (Xk = new(vo())(10).pow(wT.getDigitCount(kk) - 1), Sk = new(vo())(Math.floor(Sk.div(Xk).toNumber())).mul(Xk)) : Tk > 1 && (Sk = new(vo())(Math.floor(kk)))
      } else 0 === kk ? Sk = new(vo())(Math.floor((ek - 1) / 2)) : Ck || (Sk = new(vo())(Math.floor(kk)));
      var wk = Math.floor((ek - 1) / 2);
      return ST(XT((function(kk) {
        return Sk.add(new(vo())(kk - wk).mul(Xk)).toNumber()
      })), CT)(0, ek)
    }

    function QT(kk, ek, Ck, Xk) {
      var Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((ek - kk) / (Ck - 1))) return {
        step: new(vo())(0),
        tickMin: new(vo())(0),
        tickMax: new(vo())(0)
      };
      var Tk, wk = uT(new(vo())(ek).sub(kk).div(Ck - 1), Xk, Sk);
      Tk = kk <= 0 && ek >= 0 ? new(vo())(0) : (Tk = new(vo())(kk).add(ek).div(2)).sub(new(vo())(Tk).mod(wk));
      var ik = Math.ceil(Tk.sub(kk).div(wk).toNumber()),
        Gk = Math.ceil(new(vo())(ek).sub(Tk).div(wk).toNumber()),
        Vk = ik + Gk + 1;
      return Vk > Ck ? QT(kk, ek, Ck, Xk, Sk + 1) : (Vk < Ck && (Gk = ek > 0 ? Gk + (Ck - Vk) : Gk, ik = ek > 0 ? ik : ik + (Ck - Vk)), {
        step: wk,
        tickMin: Tk.sub(new(vo())(ik).mul(wk)),
        tickMax: Tk.add(new(vo())(Gk).mul(wk))
      })
    }
    var JT = TT((function(kk) {
        var ek = GT(kk, 2),
          Ck = ek[0],
          Xk = ek[1],
          Sk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Tk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          wk = Math.max(Sk, 2),
          ik = GT(dT([Ck, Xk]), 2),
          Gk = ik[0],
          Vk = ik[1];
        if (Gk === -1 / 0 || Vk === 1 / 0) {
          var Yk = Vk === 1 / 0 ? [Gk].concat(iT(CT(0, Sk - 1).map((function() {
            return 1 / 0
          })))) : [].concat(iT(CT(0, Sk - 1).map((function() {
            return -1 / 0
          }))), [Vk]);
          return Ck > Xk ? oT(Yk) : Yk
        }
        if (Gk === Vk) return KT(Gk, Sk, Tk);
        var dk = QT(Gk, Vk, wk, Tk),
          uk = dk.step,
          Kk = dk.tickMin,
          Qk = dk.tickMax,
          Jk = wT.rangeStep(Kk, Qk.add(new(vo())(.1).mul(uk)), uk);
        return Ck > Xk ? oT(Jk) : Jk
      })),
      PT = (TT((function(kk) {
        var ek = GT(kk, 2),
          Ck = ek[0],
          Xk = ek[1],
          Sk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Tk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          wk = Math.max(Sk, 2),
          ik = GT(dT([Ck, Xk]), 2),
          Gk = ik[0],
          Vk = ik[1];
        if (Gk === -1 / 0 || Vk === 1 / 0) return [Ck, Xk];
        if (Gk === Vk) return KT(Gk, Sk, Tk);
        var Yk = uT(new(vo())(Vk).sub(Gk).div(wk - 1), Tk, 0),
          dk = ST(XT((function(kk) {
            return new(vo())(Gk).add(new(vo())(kk).mul(Yk)).toNumber()
          })), CT)(0, wk).filter((function(kk) {
            return kk >= Gk && kk <= Vk
          }));
        return Ck > Xk ? oT(dk) : dk
      })), TT((function(kk, ek) {
        var Ck = GT(kk, 2),
          Xk = Ck[0],
          Sk = Ck[1],
          Tk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          wk = GT(dT([Xk, Sk]), 2),
          ik = wk[0],
          Gk = wk[1];
        if (ik === -1 / 0 || Gk === 1 / 0) return [Xk, Sk];
        if (ik === Gk) return [ik];
        var Vk = Math.max(ek, 2),
          Yk = uT(new(vo())(Gk).sub(ik).div(Vk - 1), Tk, 0),
          dk = [].concat(iT(wT.rangeStep(new(vo())(ik), new(vo())(Gk).sub(new(vo())(.99).mul(Yk)), Yk)), [Gk]);
        return Xk > Sk ? oT(dk) : dk
      }))),
      xT = Ck(10033),
      cT = Ck(9019),
      AT = Ck(9273),
      yT = Ck(10042);

    function UT(kk) {
      return UT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, UT(kk)
    }

    function RT(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return lT(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || function(kk, ek) {
        if (!kk) return;
        if ("string" === typeof kk) return lT(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
        if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
        if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return lT(kk, ek)
      }(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lT(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function pT(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function nT(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? pT(Object(Ck), !0).forEach((function(ek) {
          fT(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : pT(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function fT(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != UT(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != UT(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == UT(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function ZT(kk, ek, Ck) {
      return fo()(kk) || fo()(ek) ? Ck : (0, cT.x)(ek) ? Mo()(kk, ek, Ck) : ao()(ek) ? ek(kk) : Ck
    }

    function aT(kk, ek, Ck, Xk) {
      var Sk = Lo()(kk, (function(kk) {
        return ZT(kk, ek)
      }));
      if ("number" === Ck) {
        var Tk = Sk.filter((function(kk) {
          return (0, cT.A)(kk) || parseFloat(kk)
        }));
        return Tk.length ? [po()(Tk), Uo()(Tk)] : [1 / 0, -1 / 0]
      }
      return (Xk ? Sk.filter((function(kk) {
        return !fo()(kk)
      })) : Sk).map((function(kk) {
        return (0, cT.x)(kk) || kk instanceof Date ? kk : ""
      }))
    }
    var qT = function(kk) {
        var ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Xk = arguments.length > 2 ? arguments[2] : void 0,
          Sk = arguments.length > 3 ? arguments[3] : void 0,
          Tk = -1,
          wk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0;
        if (wk <= 1) return 0;
        if (Sk && "angleAxis" === Sk.axisType && Math.abs(Math.abs(Sk.range[1] - Sk.range[0]) - 360) <= 1e-6)
          for (var ik = Sk.range, Gk = 0; Gk < wk; Gk++) {
            var Vk = Gk > 0 ? Xk[Gk - 1].coordinate : Xk[wk - 1].coordinate,
              Yk = Xk[Gk].coordinate,
              dk = Gk >= wk - 1 ? Xk[0].coordinate : Xk[Gk + 1].coordinate,
              uk = void 0;
            if ((0, cT.G)(Yk - Vk) !== (0, cT.G)(dk - Yk)) {
              var Kk = [];
              if ((0, cT.G)(dk - Yk) === (0, cT.G)(ik[1] - ik[0])) {
                uk = dk;
                var Qk = Yk + ik[1] - ik[0];
                Kk[0] = Math.min(Qk, (Qk + Vk) / 2), Kk[1] = Math.max(Qk, (Qk + Vk) / 2)
              } else {
                uk = Vk;
                var Jk = dk + ik[1] - ik[0];
                Kk[0] = Math.min(Yk, (Jk + Yk) / 2), Kk[1] = Math.max(Yk, (Jk + Yk) / 2)
              }
              var Pk = [Math.min(Yk, (uk + Yk) / 2), Math.max(Yk, (uk + Yk) / 2)];
              if (kk > Pk[0] && kk <= Pk[1] || kk >= Kk[0] && kk <= Kk[1]) {
                Tk = Xk[Gk].index;
                break
              }
            } else {
              var xk = Math.min(Vk, dk),
                ck = Math.max(Vk, dk);
              if (kk > (xk + Yk) / 2 && kk <= (ck + Yk) / 2) {
                Tk = Xk[Gk].index;
                break
              }
            }
          } else
            for (var Ak = 0; Ak < wk; Ak++)
              if (0 === Ak && kk <= (Ck[Ak].coordinate + Ck[Ak + 1].coordinate) / 2 || Ak > 0 && Ak < wk - 1 && kk > (Ck[Ak].coordinate + Ck[Ak - 1].coordinate) / 2 && kk <= (Ck[Ak].coordinate + Ck[Ak + 1].coordinate) / 2 || Ak === wk - 1 && kk > (Ck[Ak].coordinate + Ck[Ak - 1].coordinate) / 2) {
                Tk = Ck[Ak].index;
                break
              } return Tk
      },
      bT = function(kk) {
        var ek, Ck, Xk = kk.type.displayName,
          Sk = null !== (ek = kk.type) && void 0 !== ek && ek.defaultProps ? nT(nT({}, kk.type.defaultProps), kk.props) : kk.props,
          Tk = Sk.stroke,
          wk = Sk.fill;
        switch (Xk) {
          case "Line":
            Ck = Tk;
            break;
          case "Area":
          case "Radar":
            Ck = Tk && "none" !== Tk ? Tk : wk;
            break;
          default:
            Ck = wk
        }
        return Ck
      },
      rT = function(kk) {
        var ek = kk.barSize,
          Ck = kk.totalSize,
          Xk = kk.stackGroups,
          Sk = void 0 === Xk ? {} : Xk;
        if (!Sk) return {};
        for (var Tk = {}, wk = Object.keys(Sk), ik = 0, Gk = wk.length; ik < Gk; ik++)
          for (var Vk = Sk[wk[ik]].stackGroups, Yk = Object.keys(Vk), dk = 0, uk = Yk.length; dk < uk; dk++) {
            var Kk = Vk[Yk[dk]],
              Qk = Kk.items,
              Jk = Kk.cateAxisId,
              Pk = Qk.filter((function(kk) {
                return (0, AT.k)(kk.type).indexOf("Bar") >= 0
              }));
            if (Pk && Pk.length) {
              var xk = Pk[0].type.defaultProps,
                ck = void 0 !== xk ? nT(nT({}, xk), Pk[0].props) : Pk[0].props,
                Ak = ck.barSize,
                yk = ck[Jk];
              Tk[yk] || (Tk[yk] = []);
              var Uk = fo()(Ak) ? ek : Ak;
              Tk[yk].push({
                item: Pk[0],
                stackList: Pk.slice(1),
                barSize: fo()(Uk) ? void 0 : (0, cT.n)(Uk, Ck, 0)
              })
            }
          }
        return Tk
      },
      MT = function(kk) {
        var ek = kk.barGap,
          Ck = kk.barCategoryGap,
          Xk = kk.bandSize,
          Sk = kk.sizeList,
          Tk = void 0 === Sk ? [] : Sk,
          wk = kk.maxBarSize,
          ik = Tk.length;
        if (ik < 1) return null;
        var Gk, Vk = (0, cT.n)(ek, Xk, 0, !0),
          Yk = [];
        if (Tk[0].barSize === +Tk[0].barSize) {
          var dk = !1,
            uk = Xk / ik,
            Kk = Tk.reduce((function(kk, ek) {
              return kk + ek.barSize || 0
            }), 0);
          (Kk += (ik - 1) * Vk) >= Xk && (Kk -= (ik - 1) * Vk, Vk = 0), Kk >= Xk && uk > 0 && (dk = !0, Kk = ik * (uk *= .9));
          var Qk = {
            offset: ((Xk - Kk) / 2 | 0) - Vk,
            size: 0
          };
          Gk = Tk.reduce((function(kk, ek) {
            var Ck = {
                item: ek.item,
                position: {
                  offset: Qk.offset + Qk.size + Vk,
                  size: dk ? uk : ek.barSize
                }
              },
              Xk = [].concat(RT(kk), [Ck]);
            return Qk = Xk[Xk.length - 1].position, ek.stackList && ek.stackList.length && ek.stackList.forEach((function(kk) {
              Xk.push({
                item: kk,
                position: Qk
              })
            })), Xk
          }), Yk)
        } else {
          var Jk = (0, cT.n)(Ck, Xk, 0, !0);
          Xk - 2 * Jk - (ik - 1) * Vk <= 0 && (Vk = 0);
          var Pk = (Xk - 2 * Jk - (ik - 1) * Vk) / ik;
          Pk > 1 && (Pk >>= 0);
          var xk = wk === +wk ? Math.min(Pk, wk) : Pk;
          Gk = Tk.reduce((function(kk, ek, Ck) {
            var Xk = [].concat(RT(kk), [{
              item: ek.item,
              position: {
                offset: Jk + (Pk + Vk) * Ck + (Pk - xk) / 2,
                size: xk
              }
            }]);
            return ek.stackList && ek.stackList.length && ek.stackList.forEach((function(kk) {
              Xk.push({
                item: kk,
                position: Xk[Xk.length - 1].position
              })
            })), Xk
          }), Yk)
        }
        return Gk
      },
      jT = function(kk, ek, Ck, Xk) {
        var Sk = Ck.children,
          Tk = Ck.width,
          wk = Ck.margin,
          ik = Tk - (wk.left || 0) - (wk.right || 0),
          Gk = (0, yT.d)({
            children: Sk,
            legendWidth: ik
          });
        if (Gk) {
          var Vk = Xk || {},
            Yk = Vk.width,
            dk = Vk.height,
            uk = Gk.align,
            Kk = Gk.verticalAlign,
            Qk = Gk.layout;
          if (("vertical" === Qk || "horizontal" === Qk && "middle" === Kk) && "center" !== uk && (0, cT.A)(kk[uk])) return nT(nT({}, kk), {}, fT({}, uk, kk[uk] + (Yk || 0)));
          if (("horizontal" === Qk || "vertical" === Qk && "center" === uk) && "middle" !== Kk && (0, cT.A)(kk[Kk])) return nT(nT({}, kk), {}, fT({}, Kk, kk[Kk] + (dk || 0)))
        }
        return kk
      },
      LT = function(kk, ek, Ck, Xk, Sk) {
        var Tk = ek.props.children,
          wk = (0, AT.f)(Tk, xT.b).filter((function(kk) {
            return function(kk, ek, Ck) {
              return !!fo()(ek) || ("horizontal" === kk ? "yAxis" === ek : "vertical" === kk || "x" === Ck ? "xAxis" === ek : "y" !== Ck || "yAxis" === ek)
            }(Xk, Sk, kk.props.direction)
          }));
        if (wk && wk.length) {
          var ik = wk.map((function(kk) {
            return kk.props.dataKey
          }));
          return kk.reduce((function(kk, ek) {
            var Xk = ZT(ek, Ck);
            if (fo()(Xk)) return kk;
            var Sk = Array.isArray(Xk) ? [po()(Xk), Uo()(Xk)] : [Xk, Xk],
              Tk = ik.reduce((function(kk, Ck) {
                var Xk = ZT(ek, Ck, 0),
                  Tk = Sk[0] - Math.abs(Array.isArray(Xk) ? Xk[0] : Xk),
                  wk = Sk[1] + Math.abs(Array.isArray(Xk) ? Xk[1] : Xk);
                return [Math.min(Tk, kk[0]), Math.max(wk, kk[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Tk[0], kk[0]), Math.max(Tk[1], kk[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      zT = function(kk, ek, Ck, Xk, Sk) {
        var Tk = ek.map((function(ek) {
          return LT(kk, ek, Ck, Sk, Xk)
        })).filter((function(kk) {
          return !fo()(kk)
        }));
        return Tk && Tk.length ? Tk.reduce((function(kk, ek) {
          return [Math.min(kk[0], ek[0]), Math.max(kk[1], ek[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      hT = function(kk, ek, Ck, Xk, Sk) {
        var Tk = ek.map((function(ek) {
          var Tk = ek.props.dataKey;
          return "number" === Ck && Tk && LT(kk, ek, Tk, Xk) || aT(kk, Tk, Ck, Sk)
        }));
        if ("number" === Ck) return Tk.reduce((function(kk, ek) {
          return [Math.min(kk[0], ek[0]), Math.max(kk[1], ek[1])]
        }), [1 / 0, -1 / 0]);
        var wk = {};
        return Tk.reduce((function(kk, ek) {
          for (var Ck = 0, Xk = ek.length; Ck < Xk; Ck++) wk[ek[Ck]] || (wk[ek[Ck]] = !0, kk.push(ek[Ck]));
          return kk
        }), [])
      },
      DT = function(kk, ek) {
        return "horizontal" === kk && "xAxis" === ek || "vertical" === kk && "yAxis" === ek || "centric" === kk && "angleAxis" === ek || "radial" === kk && "radiusAxis" === ek
      },
      ET = function(kk, ek, Ck, Xk) {
        if (Xk) return kk.map((function(kk) {
          return kk.coordinate
        }));
        var Sk, Tk, wk = kk.map((function(kk) {
          return kk.coordinate === ek && (Sk = !0), kk.coordinate === Ck && (Tk = !0), kk.coordinate
        }));
        return Sk || wk.push(ek), Tk || wk.push(Ck), wk
      },
      sT = function(kk, ek, Ck) {
        if (!kk) return null;
        var Xk = kk.scale,
          Sk = kk.duplicateDomain,
          Tk = kk.type,
          wk = kk.range,
          ik = "scaleBand" === kk.realScaleType ? Xk.bandwidth() / 2 : 2,
          Gk = (ek || Ck) && "category" === Tk && Xk.bandwidth ? Xk.bandwidth() / ik : 0;
        return Gk = "angleAxis" === kk.axisType && (null === wk || void 0 === wk ? void 0 : wk.length) >= 2 ? 2 * (0, cT.G)(wk[0] - wk[1]) * Gk : Gk, ek && (kk.ticks || kk.niceTicks) ? (kk.ticks || kk.niceTicks).map((function(kk) {
          var ek = Sk ? Sk.indexOf(kk) : kk;
          return {
            coordinate: Xk(ek) + Gk,
            value: kk,
            offset: Gk
          }
        })).filter((function(kk) {
          return !ho()(kk.coordinate)
        })) : kk.isCategorical && kk.categoricalDomain ? kk.categoricalDomain.map((function(kk, ek) {
          return {
            coordinate: Xk(kk) + Gk,
            value: kk,
            index: ek,
            offset: Gk
          }
        })) : Xk.ticks && !Ck ? Xk.ticks(kk.tickCount).map((function(kk) {
          return {
            coordinate: Xk(kk) + Gk,
            value: kk,
            offset: Gk
          }
        })) : Xk.domain().map((function(kk, ek) {
          return {
            coordinate: Xk(kk) + Gk,
            value: Sk ? Sk[kk] : kk,
            index: ek,
            offset: Gk
          }
        }))
      },
      IT = new WeakMap,
      tT = function(kk, ek) {
        if ("function" !== typeof ek) return kk;
        IT.has(kk) || IT.set(kk, new WeakMap);
        var Ck = IT.get(kk);
        if (Ck.has(ek)) return Ck.get(ek);
        var Xk = function() {
          kk.apply(void 0, arguments), ek.apply(void 0, arguments)
        };
        return Ck.set(ek, Xk), Xk
      },
      WT = function(kk, ek, Ck) {
        var Tk = kk.scale,
          wk = kk.type,
          ik = kk.layout,
          Gk = kk.axisType;
        if ("auto" === Tk) return "radial" === ik && "radiusAxis" === Gk ? {
          scale: Sk.c(),
          realScaleType: "band"
        } : "radial" === ik && "angleAxis" === Gk ? {
          scale: Oe(),
          realScaleType: "linear"
        } : "category" === wk && ek && (ek.indexOf("LineChart") >= 0 || ek.indexOf("AreaChart") >= 0 || ek.indexOf("ComposedChart") >= 0 && !Ck) ? {
          scale: Sk.f(),
          realScaleType: "point"
        } : "category" === wk ? {
          scale: Sk.c(),
          realScaleType: "band"
        } : {
          scale: Oe(),
          realScaleType: "linear"
        };
        if (bo()(Tk)) {
          var Vk = "scale".concat(Eo()(Tk));
          return {
            scale: (Xk[Vk] || Sk.f)(),
            realScaleType: Xk[Vk] ? Vk : "point"
          }
        }
        return ao()(Tk) ? {
          scale: Tk
        } : {
          scale: Sk.f(),
          realScaleType: "point"
        }
      },
      HT = 1e-4,
      vT = function(kk) {
        var ek = kk.domain();
        if (ek && !(ek.length <= 2)) {
          var Ck = ek.length,
            Xk = kk.range(),
            Sk = Math.min(Xk[0], Xk[1]) - HT,
            Tk = Math.max(Xk[0], Xk[1]) + HT,
            wk = kk(ek[0]),
            ik = kk(ek[Ck - 1]);
          (wk < Sk || wk > Tk || ik < Sk || ik > Tk) && kk.domain([ek[0], ek[Ck - 1]])
        }
      },
      mT = function(kk, ek) {
        if (!kk) return null;
        for (var Ck = 0, Xk = kk.length; Ck < Xk; Ck++)
          if (kk[Ck].item === ek) return kk[Ck].position;
        return null
      },
      OT = function(kk, ek) {
        if (!ek || 2 !== ek.length || !(0, cT.A)(ek[0]) || !(0, cT.A)(ek[1])) return kk;
        var Ck = Math.min(ek[0], ek[1]),
          Xk = Math.max(ek[0], ek[1]),
          Sk = [kk[0], kk[1]];
        return (!(0, cT.A)(kk[0]) || kk[0] < Ck) && (Sk[0] = Ck), (!(0, cT.A)(kk[1]) || kk[1] > Xk) && (Sk[1] = Xk), Sk[0] > Xk && (Sk[0] = Xk), Sk[1] < Ck && (Sk[1] = Ck), Sk
      },
      gT = {
        sign: function(kk) {
          var ek = kk.length;
          if (!(ek <= 0))
            for (var Ck = 0, Xk = kk[0].length; Ck < Xk; ++Ck)
              for (var Sk = 0, Tk = 0, wk = 0; wk < ek; ++wk) {
                var ik = ho()(kk[wk][Ck][1]) ? kk[wk][Ck][0] : kk[wk][Ck][1];
                ik >= 0 ? (kk[wk][Ck][0] = Sk, kk[wk][Ck][1] = Sk + ik, Sk = kk[wk][Ck][1]) : (kk[wk][Ck][0] = Tk, kk[wk][Ck][1] = Tk + ik, Tk = kk[wk][Ck][1])
              }
        },
        expand: function(kk, ek) {
          if ((Xk = kk.length) > 0) {
            for (var Ck, Xk, Sk, Tk = 0, wk = kk[0].length; Tk < wk; ++Tk) {
              for (Sk = Ck = 0; Ck < Xk; ++Ck) Sk += kk[Ck][Tk][1] || 0;
              if (Sk)
                for (Ck = 0; Ck < Xk; ++Ck) kk[Ck][Tk][1] /= Sk
            }
            Qo(kk, ek)
          }
        },
        none: Qo,
        silhouette: function(kk, ek) {
          if ((Ck = kk.length) > 0) {
            for (var Ck, Xk = 0, Sk = kk[ek[0]], Tk = Sk.length; Xk < Tk; ++Xk) {
              for (var wk = 0, ik = 0; wk < Ck; ++wk) ik += kk[wk][Xk][1] || 0;
              Sk[Xk][1] += Sk[Xk][0] = -ik / 2
            }
            Qo(kk, ek)
          }
        },
        wiggle: function(kk, ek) {
          if ((Sk = kk.length) > 0 && (Xk = (Ck = kk[ek[0]]).length) > 0) {
            for (var Ck, Xk, Sk, Tk = 0, wk = 1; wk < Xk; ++wk) {
              for (var ik = 0, Gk = 0, Vk = 0; ik < Sk; ++ik) {
                for (var Yk = kk[ek[ik]], dk = Yk[wk][1] || 0, uk = (dk - (Yk[wk - 1][1] || 0)) / 2, Kk = 0; Kk < ik; ++Kk) {
                  var Qk = kk[ek[Kk]];
                  uk += (Qk[wk][1] || 0) - (Qk[wk - 1][1] || 0)
                }
                Gk += dk, Vk += uk * dk
              }
              Ck[wk - 1][1] += Ck[wk - 1][0] = Tk, Gk && (Tk -= Vk / Gk)
            }
            Ck[wk - 1][1] += Ck[wk - 1][0] = Tk, Qo(kk, ek)
          }
        },
        positive: function(kk) {
          var ek = kk.length;
          if (!(ek <= 0))
            for (var Ck = 0, Xk = kk[0].length; Ck < Xk; ++Ck)
              for (var Sk = 0, Tk = 0; Tk < ek; ++Tk) {
                var wk = ho()(kk[Tk][Ck][1]) ? kk[Tk][Ck][0] : kk[Tk][Ck][1];
                wk >= 0 ? (kk[Tk][Ck][0] = Sk, kk[Tk][Ck][1] = Sk + wk, Sk = kk[Tk][Ck][1]) : (kk[Tk][Ck][0] = 0, kk[Tk][Ck][1] = 0)
              }
        }
      },
      NT = function(kk, ek, Ck) {
        var Xk = ek.map((function(kk) {
            return kk.props.dataKey
          })),
          Sk = gT[Ck],
          Tk = function() {
            var kk = (0, Po.e)([]),
              ek = xo,
              Ck = Qo,
              Xk = co;

            function Sk(Sk) {
              var Tk, wk, ik = Array.from(kk.apply(this, arguments), Ao),
                Gk = ik.length,
                Vk = -1;
              for (const kk of Sk)
                for (Tk = 0, ++Vk; Tk < Gk; ++Tk)(ik[Tk][Vk] = [0, +Xk(kk, ik[Tk].key, Vk, Sk)]).data = kk;
              for (Tk = 0, wk = (0, Jo.c)(ek(ik)); Tk < Gk; ++Tk) ik[wk[Tk]].index = Tk;
              return Ck(ik, wk), ik
            }
            return Sk.keys = function(ek) {
              return arguments.length ? (kk = "function" === typeof ek ? ek : (0, Po.e)(Array.from(ek)), Sk) : kk
            }, Sk.value = function(kk) {
              return arguments.length ? (Xk = "function" === typeof kk ? kk : (0, Po.e)(+kk), Sk) : Xk
            }, Sk.order = function(kk) {
              return arguments.length ? (ek = null == kk ? xo : "function" === typeof kk ? kk : (0, Po.e)(Array.from(kk)), Sk) : ek
            }, Sk.offset = function(kk) {
              return arguments.length ? (Ck = null == kk ? Qo : kk, Sk) : Ck
            }, Sk
          }().keys(Xk).value((function(kk, ek) {
            return +ZT(kk, ek, 0)
          })).order(xo).offset(Sk);
        return Tk(kk)
      },
      BT = function(kk, ek, Ck, Xk, Sk, Tk) {
        if (!kk) return null;
        var wk = (Tk ? ek.reverse() : ek).reduce((function(kk, ek) {
          var Sk, Tk = null !== (Sk = ek.type) && void 0 !== Sk && Sk.defaultProps ? nT(nT({}, ek.type.defaultProps), ek.props) : ek.props,
            wk = Tk.stackId;
          if (Tk.hide) return kk;
          var ik = Tk[Ck],
            Gk = kk[ik] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, cT.x)(wk)) {
            var Vk = Gk.stackGroups[wk] || {
              numericAxisId: Ck,
              cateAxisId: Xk,
              items: []
            };
            Vk.items.push(ek), Gk.hasStack = !0, Gk.stackGroups[wk] = Vk
          } else Gk.stackGroups[(0, cT.K)("_stackId_")] = {
            numericAxisId: Ck,
            cateAxisId: Xk,
            items: [ek]
          };
          return nT(nT({}, kk), {}, fT({}, ik, Gk))
        }), {});
        return Object.keys(wk).reduce((function(ek, Tk) {
          var ik = wk[Tk];
          if (ik.hasStack) {
            ik.stackGroups = Object.keys(ik.stackGroups).reduce((function(ek, Tk) {
              var wk = ik.stackGroups[Tk];
              return nT(nT({}, ek), {}, fT({}, Tk, {
                numericAxisId: Ck,
                cateAxisId: Xk,
                items: wk.items,
                stackedData: NT(kk, wk.items, Sk)
              }))
            }), {})
          }
          return nT(nT({}, ek), {}, fT({}, Tk, ik))
        }), {})
      },
      FT = function(kk, ek) {
        var Ck = ek.realScaleType,
          Xk = ek.type,
          Sk = ek.tickCount,
          Tk = ek.originalDomain,
          wk = ek.allowDecimals,
          ik = Ck || ek.scale;
        if ("auto" !== ik && "linear" !== ik) return null;
        if (Sk && "number" === Xk && Tk && ("auto" === Tk[0] || "auto" === Tk[1])) {
          var Gk = kk.domain();
          if (!Gk.length) return null;
          var Vk = JT(Gk, Sk, wk);
          return kk.domain([po()(Vk), Uo()(Vk)]), {
            niceTicks: Vk
          }
        }
        if (Sk && "number" === Xk) {
          var Yk = kk.domain();
          return {
            niceTicks: PT(Yk, Sk, wk)
          }
        }
        return null
      };

    function kw(kk) {
      var ek = kk.axis,
        Ck = kk.ticks,
        Xk = kk.bandSize,
        Sk = kk.entry,
        Tk = kk.index,
        wk = kk.dataKey;
      if ("category" === ek.type) {
        if (!ek.allowDuplicatedCategory && ek.dataKey && !fo()(Sk[ek.dataKey])) {
          var ik = (0, cT.g)(Ck, "value", Sk[ek.dataKey]);
          if (ik) return ik.coordinate + Xk / 2
        }
        return Ck[Tk] ? Ck[Tk].coordinate + Xk / 2 : null
      }
      var Gk = ZT(Sk, fo()(wk) ? ek.dataKey : wk);
      return fo()(Gk) ? null : ek.scale(Gk)
    }
    var ew = function(kk) {
        var ek = kk.axis,
          Ck = kk.ticks,
          Xk = kk.offset,
          Sk = kk.bandSize,
          Tk = kk.entry,
          wk = kk.index;
        if ("category" === ek.type) return Ck[wk] ? Ck[wk].coordinate + Xk : null;
        var ik = ZT(Tk, ek.dataKey, ek.domain[wk]);
        return fo()(ik) ? null : ek.scale(ik) - Sk / 2 + Xk
      },
      Cw = function(kk) {
        var ek = kk.numericAxis,
          Ck = ek.scale.domain();
        if ("number" === ek.type) {
          var Xk = Math.min(Ck[0], Ck[1]),
            Sk = Math.max(Ck[0], Ck[1]);
          return Xk <= 0 && Sk >= 0 ? 0 : Sk < 0 ? Sk : Xk
        }
        return Ck[0]
      },
      Xw = function(kk, ek) {
        var Ck, Xk = (null !== (Ck = kk.type) && void 0 !== Ck && Ck.defaultProps ? nT(nT({}, kk.type.defaultProps), kk.props) : kk.props).stackId;
        if ((0, cT.x)(Xk)) {
          var Sk = ek[Xk];
          if (Sk) {
            var Tk = Sk.items.indexOf(kk);
            return Tk >= 0 ? Sk.stackedData[Tk] : null
          }
        }
        return null
      },
      Sw = function(kk, ek, Ck) {
        return Object.keys(kk).reduce((function(Xk, Sk) {
          var Tk = kk[Sk].stackedData.reduce((function(kk, Xk) {
            var Sk = Xk.slice(ek, Ck + 1).reduce((function(kk, ek) {
              return [po()(ek.concat([kk[0]]).filter(cT.A)), Uo()(ek.concat([kk[1]]).filter(cT.A))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(kk[0], Sk[0]), Math.max(kk[1], Sk[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Tk[0], Xk[0]), Math.max(Tk[1], Xk[1])]
        }), [1 / 0, -1 / 0]).map((function(kk) {
          return kk === 1 / 0 || kk === -1 / 0 ? 0 : kk
        }))
      },
      ow = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Tw = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      ww = function(kk, ek, Ck) {
        if (ao()(kk)) return kk(ek, Ck);
        if (!Array.isArray(kk)) return ek;
        var Xk = [];
        if ((0, cT.A)(kk[0])) Xk[0] = Ck ? kk[0] : Math.min(kk[0], ek[0]);
        else if (ow.test(kk[0])) {
          var Sk = +ow.exec(kk[0])[1];
          Xk[0] = ek[0] - Sk
        } else ao()(kk[0]) ? Xk[0] = kk[0](ek[0]) : Xk[0] = ek[0];
        if ((0, cT.A)(kk[1])) Xk[1] = Ck ? kk[1] : Math.max(kk[1], ek[1]);
        else if (Tw.test(kk[1])) {
          var Tk = +Tw.exec(kk[1])[1];
          Xk[1] = ek[1] + Tk
        } else ao()(kk[1]) ? Xk[1] = kk[1](ek[1]) : Xk[1] = ek[1];
        return Xk
      },
      iw = function(kk, ek, Ck) {
        if (kk && kk.scale && kk.scale.bandwidth) {
          var Xk = kk.scale.bandwidth();
          if (!Ck || Xk > 0) return Xk
        }
        if (kk && ek && ek.length >= 2) {
          for (var Sk = Wo()(ek, (function(kk) {
              return kk.coordinate
            })), Tk = 1 / 0, wk = 1, ik = Sk.length; wk < ik; wk++) {
            var Gk = Sk[wk],
              Vk = Sk[wk - 1];
            Tk = Math.min((Gk.coordinate || 0) - (Vk.coordinate || 0), Tk)
          }
          return Tk === 1 / 0 ? 0 : Tk
        }
        return Ck ? void 0 : 0
      },
      Gw = function(kk, ek, Ck) {
        return kk && kk.length ? Io()(kk, Mo()(Ck, "type.defaultProps.domain")) ? ek : kk : ek
      },
      Vw = function(kk, ek) {
        var Ck = kk.type.defaultProps ? nT(nT({}, kk.type.defaultProps), kk.props) : kk.props,
          Xk = Ck.dataKey,
          Sk = Ck.name,
          Tk = Ck.unit,
          wk = Ck.formatter,
          ik = Ck.tooltipType,
          Gk = Ck.chartType,
          Vk = Ck.hide;
        return nT(nT({}, (0, AT.c)(kk, !1)), {}, {
          dataKey: Xk,
          unit: Tk,
          formatter: wk,
          name: Sk || Xk,
          color: bT(kk),
          value: ZT(ek, Xk),
          type: ik,
          payload: ek,
          chartType: Gk,
          hide: Vk
        })
      }
  },
  9973: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk,
      g: () => dk
    });
    var Xk = Ck(9800);

    function Sk(kk) {
      return Sk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Sk(kk)
    }

    function Tk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function wk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Tk(Object(Ck), !0).forEach((function(ek) {
          ik(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Tk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function ik(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Sk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != Sk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Sk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Gk = {
        widthCache: {},
        cacheCount: 0
      },
      Vk = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Yk = "recharts_measurement_span";
    var dk = function(kk) {
        var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === kk || null === kk || Xk.c.isSsr) return {
          width: 0,
          height: 0
        };
        var Ck = function(kk) {
            var ek = wk({}, kk);
            return Object.keys(ek).forEach((function(kk) {
              ek[kk] || delete ek[kk]
            })), ek
          }(ek),
          Sk = JSON.stringify({
            text: kk,
            copyStyle: Ck
          });
        if (Gk.widthCache[Sk]) return Gk.widthCache[Sk];
        try {
          var Tk = document.getElementById(Yk);
          Tk || ((Tk = document.createElement("span")).setAttribute("id", Yk), Tk.setAttribute("aria-hidden", "true"), document.body.appendChild(Tk));
          var ik = wk(wk({}, Vk), Ck);
          Object.assign(Tk.style, ik), Tk.textContent = "".concat(kk);
          var dk = Tk.getBoundingClientRect(),
            uk = {
              width: dk.width,
              height: dk.height
            };
          return Gk.widthCache[Sk] = uk, ++Gk.cacheCount > 2e3 && (Gk.cacheCount = 0, Gk.widthCache = {}), uk
        } catch (Kk) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      uk = function(kk) {
        return {
          top: kk.top + window.scrollY - document.documentElement.clientTop,
          left: kk.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  9019: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Jk,
      C: () => Qk,
      G: () => Kk,
      K: () => Ak,
      e: () => fk,
      g: () => pk,
      i: () => Uk,
      j: () => nk,
      n: () => yk,
      r: () => Rk,
      v: () => lk,
      w: () => Pk,
      x: () => xk
    });
    var Xk = Ck(9028),
      Sk = Ck.n(Xk),
      Tk = Ck(9042),
      wk = Ck.n(Tk),
      ik = Ck(9055),
      Gk = Ck.n(ik),
      Vk = Ck(9048),
      Yk = Ck.n(Vk),
      dk = Ck(9269),
      uk = Ck.n(dk),
      Kk = function(kk) {
        return 0 === kk ? 0 : kk > 0 ? 1 : -1
      },
      Qk = function(kk) {
        return Sk()(kk) && kk.indexOf("%") === kk.length - 1
      },
      Jk = function(kk) {
        return Yk()(kk) && !wk()(kk)
      },
      Pk = function(kk) {
        return uk()(kk)
      },
      xk = function(kk) {
        return Jk(kk) || Sk()(kk)
      },
      ck = 0,
      Ak = function(kk) {
        var ek = ++ck;
        return "".concat(kk || "").concat(ek)
      },
      yk = function(kk, ek) {
        var Ck, Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Tk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Jk(kk) && !Sk()(kk)) return Xk;
        if (Qk(kk)) {
          var ik = kk.indexOf("%");
          Ck = ek * parseFloat(kk.slice(0, ik)) / 100
        } else Ck = +kk;
        return wk()(Ck) && (Ck = Xk), Tk && Ck > ek && (Ck = ek), Ck
      },
      Uk = function(kk) {
        if (!kk) return null;
        var ek = Object.keys(kk);
        return ek && ek.length ? kk[ek[0]] : null
      },
      Rk = function(kk) {
        if (!Array.isArray(kk)) return !1;
        for (var ek = kk.length, Ck = {}, Xk = 0; Xk < ek; Xk++) {
          if (Ck[kk[Xk]]) return !0;
          Ck[kk[Xk]] = !0
        }
        return !1
      },
      lk = function(kk, ek) {
        return Jk(kk) && Jk(ek) ? function(Ck) {
          return kk + Ck * (ek - kk)
        } : function() {
          return ek
        }
      };

    function pk(kk, ek, Ck) {
      return kk && kk.length ? kk.find((function(kk) {
        return kk && ("function" === typeof ek ? ek(kk) : Gk()(kk, ek)) === Ck
      })) : null
    }
    var nk = function(kk) {
        if (!kk || !kk.length) return null;
        for (var ek = kk.length, Ck = 0, Xk = 0, Sk = 0, Tk = 0, wk = 1 / 0, ik = -1 / 0, Gk = 0, Vk = 0, Yk = 0; Yk < ek; Yk++) Ck += Gk = kk[Yk].cx || 0, Xk += Vk = kk[Yk].cy || 0, Sk += Gk * Vk, Tk += Gk * Gk, wk = Math.min(wk, Gk), ik = Math.max(ik, Gk);
        var dk = ek * Tk !== Ck * Ck ? (ek * Sk - Ck * Xk) / (ek * Tk - Ck * Ck) : 0;
        return {
          xmin: wk,
          xmax: ik,
          a: dk,
          b: (Xk - dk * Ck) / ek
        }
      },
      fk = function(kk, ek) {
        return Jk(kk) && Jk(ek) ? kk - ek : Sk()(kk) && Sk()(ek) ? kk.localeCompare(ek) : kk instanceof Date && ek instanceof Date ? kk.getTime() - ek.getTime() : String(kk).localeCompare(String(ek))
      }
  },
  9800: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    var Xk = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(kk) {
        return Xk[kk]
      },
      set: function(kk, ek) {
        if ("string" === typeof kk) Xk[kk] = ek;
        else {
          var Ck = Object.keys(kk);
          Ck && Ck.length && Ck.forEach((function(ek) {
            Xk[ek] = kk[ek]
          }))
        }
      }
    }
  },
  10071: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    var Xk = function(kk, ek) {
      var Ck = kk.alwaysShow,
        Xk = kk.ifOverflow;
      return Ck && (Xk = "extendDomain"), Xk === ek
    }
  },
  9271: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    var Xk = function(kk, ek) {
      for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk]
    }
  },
  10062: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => uk,
      h: () => Vk
    });
    Ck(9269), Ck(62), Ck(9117);

    function Xk(kk) {
      return Xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Xk(kk)
    }

    function Sk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Tk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Sk(Object(Ck), !0).forEach((function(ek) {
          wk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Sk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function wk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != Xk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Sk = Ck.call(kk, ek || "default");
            if ("object" != Xk(Sk)) return Sk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == Xk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var ik = Math.PI / 180,
      Gk = function(kk) {
        return 180 * kk / Math.PI
      },
      Vk = function(kk, ek, Ck, Xk) {
        return {
          x: kk + Math.cos(-ik * Xk) * Ck,
          y: ek + Math.sin(-ik * Xk) * Ck
        }
      },
      Yk = function(kk, ek) {
        var Ck = kk.x,
          Xk = kk.y,
          Sk = ek.cx,
          Tk = ek.cy,
          wk = function(kk, ek) {
            var Ck = kk.x,
              Xk = kk.y,
              Sk = ek.x,
              Tk = ek.y;
            return Math.sqrt(Math.pow(Ck - Sk, 2) + Math.pow(Xk - Tk, 2))
          }({
            x: Ck,
            y: Xk
          }, {
            x: Sk,
            y: Tk
          });
        if (wk <= 0) return {
          radius: wk
        };
        var ik = (Ck - Sk) / wk,
          Vk = Math.acos(ik);
        return Xk > Tk && (Vk = 2 * Math.PI - Vk), {
          radius: wk,
          angle: Gk(Vk),
          angleInRadian: Vk
        }
      },
      dk = function(kk, ek) {
        var Ck = ek.startAngle,
          Xk = ek.endAngle,
          Sk = Math.floor(Ck / 360),
          Tk = Math.floor(Xk / 360);
        return kk + 360 * Math.min(Sk, Tk)
      },
      uk = function(kk, ek) {
        var Ck = kk.x,
          Xk = kk.y,
          Sk = Yk({
            x: Ck,
            y: Xk
          }, ek),
          wk = Sk.radius,
          ik = Sk.angle,
          Gk = ek.innerRadius,
          Vk = ek.outerRadius;
        if (wk < Gk || wk > Vk) return !1;
        if (0 === wk) return !0;
        var uk, Kk = function(kk) {
            var ek = kk.startAngle,
              Ck = kk.endAngle,
              Xk = Math.floor(ek / 360),
              Sk = Math.floor(Ck / 360),
              Tk = Math.min(Xk, Sk);
            return {
              startAngle: ek - 360 * Tk,
              endAngle: Ck - 360 * Tk
            }
          }(ek),
          Qk = Kk.startAngle,
          Jk = Kk.endAngle,
          Pk = ik;
        if (Qk <= Jk) {
          for (; Pk > Jk;) Pk -= 360;
          for (; Pk < Qk;) Pk += 360;
          uk = Pk >= Qk && Pk <= Jk
        } else {
          for (; Pk > Qk;) Pk -= 360;
          for (; Pk < Jk;) Pk += 360;
          uk = Pk >= Jk && Pk <= Qk
        }
        return uk ? Tk(Tk({}, ek), {}, {
          radius: wk,
          angle: dk(Pk, ek)
        }) : null
      }
  },
  9273: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => hk,
      E: () => qk,
      c: () => jk,
      f: () => Zk,
      h: () => ak,
      k: () => lk,
      o: () => Dk,
      q: () => Mk,
      u: () => Lk,
      x: () => Ek
    });
    var Xk = Ck(9055),
      Sk = Ck.n(Xk),
      Tk = Ck(9269),
      wk = Ck.n(Tk),
      ik = Ck(9028),
      Gk = Ck.n(ik),
      Vk = Ck(9117),
      Yk = Ck.n(Vk),
      dk = Ck(8936),
      uk = Ck.n(dk),
      Kk = Ck(62),
      Qk = Ck(9282),
      Jk = Ck(9019),
      Pk = Ck(9292),
      xk = Ck(9299),
      ck = ["children"],
      Ak = ["children"];

    function yk(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
            if (ek.indexOf(Xk) >= 0) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Uk(kk) {
      return Uk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Uk(kk)
    }
    var Rk = {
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
      lk = function(kk) {
        return "string" === typeof kk ? kk : kk ? kk.displayName || kk.name || "Component" : ""
      },
      pk = null,
      nk = null,
      fk = function kk(ek) {
        if (ek === pk && Array.isArray(nk)) return nk;
        var Ck = [];
        return Kk.Children.forEach(ek, (function(ek) {
          wk()(ek) || ((0, Qk.isFragment)(ek) ? Ck = Ck.concat(kk(ek.props.children)) : Ck.push(ek))
        })), nk = Ck, pk = ek, Ck
      };

    function Zk(kk, ek) {
      var Ck = [],
        Xk = [];
      return Xk = Array.isArray(ek) ? ek.map((function(kk) {
        return lk(kk)
      })) : [lk(ek)], fk(kk).forEach((function(kk) {
        var ek = Sk()(kk, "type.displayName") || Sk()(kk, "type.name"); - 1 !== Xk.indexOf(ek) && Ck.push(kk)
      })), Ck
    }

    function ak(kk, ek) {
      var Ck = Zk(kk, ek);
      return Ck && Ck[0]
    }
    var qk = function(kk) {
        if (!kk || !kk.props) return !1;
        var ek = kk.props,
          Ck = ek.width,
          Xk = ek.height;
        return !(!(0, Jk.A)(Ck) || Ck <= 0 || !(0, Jk.A)(Xk) || Xk <= 0)
      },
      bk = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      rk = function(kk) {
        return kk && kk.type && Gk()(kk.type) && bk.indexOf(kk.type) >= 0
      },
      Mk = function(kk) {
        return kk && "object" === Uk(kk) && "clipDot" in kk
      },
      jk = function(kk, ek, Ck) {
        if (!kk || "function" === typeof kk || "boolean" === typeof kk) return null;
        var Xk = kk;
        if ((0, Kk.isValidElement)(kk) && (Xk = kk.props), !uk()(Xk)) return null;
        var Sk = {};
        return Object.keys(Xk).forEach((function(kk) {
          var Tk;
          (function(kk, ek, Ck, Xk) {
            var Sk, Tk = null !== (Sk = null === xk.f || void 0 === xk.f ? void 0 : xk.f[Xk]) && void 0 !== Sk ? Sk : [];
            return ek.startsWith("data-") || !Yk()(kk) && (Xk && Tk.includes(ek) || xk.g.includes(ek)) || Ck && xk.e.includes(ek)
          })(null === (Tk = Xk) || void 0 === Tk ? void 0 : Tk[kk], kk, ek, Ck) && (Sk[kk] = Xk[kk])
        })), Sk
      },
      Lk = function kk(ek, Ck) {
        if (ek === Ck) return !0;
        var Xk = Kk.Children.count(ek);
        if (Xk !== Kk.Children.count(Ck)) return !1;
        if (0 === Xk) return !0;
        if (1 === Xk) return zk(Array.isArray(ek) ? ek[0] : ek, Array.isArray(Ck) ? Ck[0] : Ck);
        for (var Sk = 0; Sk < Xk; Sk++) {
          var Tk = ek[Sk],
            wk = Ck[Sk];
          if (Array.isArray(Tk) || Array.isArray(wk)) {
            if (!kk(Tk, wk)) return !1
          } else if (!zk(Tk, wk)) return !1
        }
        return !0
      },
      zk = function(kk, ek) {
        if (wk()(kk) && wk()(ek)) return !0;
        if (!wk()(kk) && !wk()(ek)) {
          var Ck = kk.props || {},
            Xk = Ck.children,
            Sk = yk(Ck, ck),
            Tk = ek.props || {},
            ik = Tk.children,
            Gk = yk(Tk, Ak);
          return Xk && ik ? (0, Pk.d)(Sk, Gk) && Lk(Xk, ik) : !Xk && !ik && (0, Pk.d)(Sk, Gk)
        }
        return !1
      },
      hk = function(kk, ek) {
        var Ck = [],
          Xk = {};
        return fk(kk).forEach((function(kk, Sk) {
          if (rk(kk)) Ck.push(kk);
          else if (kk) {
            var Tk = lk(kk.type),
              wk = ek[Tk] || {},
              ik = wk.handler,
              Gk = wk.once;
            if (ik && (!Gk || !Xk[Tk])) {
              var Vk = ik(kk, Tk, Sk);
              Ck.push(Vk), Xk[Tk] = !0
            }
          }
        })), Ck
      },
      Dk = function(kk) {
        var ek = kk && kk.type;
        return ek && Rk[ek] ? Rk[ek] : null
      },
      Ek = function(kk, ek) {
        return fk(ek).indexOf(kk)
      }
  },
  9292: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      for (var Ck in kk)
        if ({}.hasOwnProperty.call(kk, Ck) && (!{}.hasOwnProperty.call(ek, Ck) || kk[Ck] !== ek[Ck])) return !1;
      for (var Xk in ek)
        if ({}.hasOwnProperty.call(ek, Xk) && !{}.hasOwnProperty.call(kk, Xk)) return !1;
      return !0
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  10042: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk
    });
    var Xk = Ck(9870),
      Sk = Ck(9977),
      Tk = Ck(9273);

    function wk(kk) {
      return wk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, wk(kk)
    }

    function ik(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Gk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? ik(Object(Ck), !0).forEach((function(ek) {
          Vk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : ik(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Vk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != wk(kk) || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != wk(Xk)) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == wk(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var Yk = function(kk) {
      var ek = kk.children,
        Ck = kk.formattedGraphicalItems,
        wk = kk.legendWidth,
        ik = kk.legendContent,
        Vk = (0, Tk.h)(ek, Xk.e);
      if (!Vk) return null;
      var Yk, dk = Xk.e.defaultProps,
        uk = void 0 !== dk ? Gk(Gk({}, dk), Vk.props) : {};
      return Yk = Vk.props && Vk.props.payload ? Vk.props && Vk.props.payload : "children" === ik ? (Ck || []).reduce((function(kk, ek) {
        var Ck = ek.item,
          Xk = ek.props,
          Sk = Xk.sectors || Xk.data || [];
        return kk.concat(Sk.map((function(kk) {
          return {
            type: Vk.props.iconType || Ck.props.legendType,
            value: kk.name,
            color: kk.fill,
            payload: kk
          }
        })))
      }), []) : (Ck || []).map((function(kk) {
        var ek = kk.item,
          Ck = ek.type.defaultProps,
          Xk = void 0 !== Ck ? Gk(Gk({}, Ck), ek.props) : {},
          Tk = Xk.dataKey,
          wk = Xk.name,
          ik = Xk.legendType;
        return {
          inactive: Xk.hide,
          dataKey: Tk,
          type: uk.iconType || ik || "square",
          color: (0, Sk.U)(ek),
          value: wk || Tk,
          payload: Xk
        }
      })), Gk(Gk(Gk({}, uk), Xk.e.getWithHeight(Vk, wk)), {}, {
        payload: Yk,
        item: Vk
      })
    }
  },
  9808: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(9816),
      Sk = Ck.n(Xk),
      Tk = Ck(9117),
      wk = Ck.n(Tk);

    function ik(kk, ek, Ck) {
      return !0 === ek ? Sk()(kk, Ck) : wk()(ek) ? Sk()(kk, ek) : kk
    }
  },
  9299: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => Vk,
      g: () => ik,
      h: () => dk,
      k: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(8936),
      Tk = Ck.n(Sk);

    function wk(kk) {
      return wk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, wk(kk)
    }
    var ik = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "xd", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Gk = ["points", "pathLength"],
      Vk = {
        svg: ["viewBox", "children"],
        polygon: Gk,
        polyline: Gk
      },
      Yk = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      dk = function(kk, ek) {
        if (!kk || "function" === typeof kk || "boolean" === typeof kk) return null;
        var Ck = kk;
        if ((0, Xk.isValidElement)(kk) && (Ck = kk.props), !Tk()(Ck)) return null;
        var Sk = {};
        return Object.keys(Ck).forEach((function(kk) {
          Yk.includes(kk) && (Sk[kk] = ek || function(ek) {
            return Ck[kk](Ck, ek)
          })
        })), Sk
      },
      uk = function(kk, ek, Ck) {
        if (!Tk()(kk) || "object" !== wk(kk)) return null;
        var Xk = null;
        return Object.keys(kk).forEach((function(Sk) {
          var Tk = kk[Sk];
          Yk.includes(Sk) && "function" === typeof Tk && (Xk || (Xk = {}), Xk[Sk] = function(kk, ek, Ck) {
            return function(Xk) {
              return kk(ek, Ck, Xk), null
            }
          }(Tk, ek, Ck))
        })), Xk
      }
  },
  9286: (kk, ek) => {
    var Ck, Xk = Symbol.for("react.element"),
      Sk = Symbol.for("react.portal"),
      Tk = Symbol.for("react.fragment"),
      wk = Symbol.for("react.strict_mode"),
      ik = Symbol.for("react.profiler"),
      Gk = Symbol.for("react.provider"),
      Vk = Symbol.for("react.context"),
      Yk = Symbol.for("react.server_context"),
      dk = Symbol.for("react.forward_ref"),
      uk = Symbol.for("react.suspense"),
      Kk = Symbol.for("react.suspense_list"),
      Qk = Symbol.for("react.memo"),
      Jk = Symbol.for("react.lazy"),
      Pk = Symbol.for("react.offscreen");

    function xk(kk) {
      if ("object" === typeof kk && null !== kk) {
        var ek = kk.$$typeof;
        switch (ek) {
          case Xk:
            switch (kk = kk.type) {
              case Tk:
              case ik:
              case wk:
              case uk:
              case Kk:
                return kk;
              default:
                switch (kk = kk && kk.$$typeof) {
                  case Yk:
                  case Vk:
                  case dk:
                  case Jk:
                  case Qk:
                  case Gk:
                    return kk;
                  default:
                    return ek
                }
            }
          case Sk:
            return ek
        }
      }
    }
    Ck = Symbol.for("react.module.reference"), ek.isFragment = function(kk) {
      return xk(kk) === Tk
    }
  },
  9282: (kk, ek, Ck) => {
    kk.exports = Ck(9286)
  },
  8914: (kk, ek, Ck) => {
    function Xk(kk) {
      var ek, Ck, Sk = "";
      if ("string" == typeof kk || "number" == typeof kk) Sk += kk;
      else if ("object" == typeof kk)
        if (Array.isArray(kk)) {
          var Tk = kk.length;
          for (ek = 0; ek < Tk; ek++) kk[ek] && (Ck = Xk(kk[ek])) && (Sk && (Sk += " "), Sk += Ck)
        } else
          for (Ck in kk) kk[Ck] && (Sk && (Sk += " "), Sk += Ck);
      return Sk
    }
    Ck.d(ek, {
      d: () => Sk
    });
    const Sk = function() {
      for (var kk, ek, Ck = 0, Sk = "", Tk = arguments.length; Ck < Tk; Ck++)(kk = arguments[Ck]) && (ek = Xk(kk)) && (Sk && (Sk += " "), Sk += ek);
      return Sk
    }
  },
  9979: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => ik
    });
    var Xk = Ck(9984),
      Sk = Ck(9991);

    function Tk() {
      var kk, ek, Ck = (0, Sk.d)().unknown(void 0),
        wk = Ck.domain,
        ik = Ck.range,
        Gk = 0,
        Vk = 1,
        Yk = !1,
        dk = 0,
        uk = 0,
        Kk = .5;

      function Qk() {
        var Ck = wk().length,
          Xk = Vk < Gk,
          Sk = Xk ? Vk : Gk,
          Tk = Xk ? Gk : Vk;
        kk = (Tk - Sk) / Math.max(1, Ck - dk + 2 * uk), Yk && (kk = Math.floor(kk)), Sk += (Tk - Sk - kk * (Ck - dk)) * Kk, ek = kk * (1 - dk), Yk && (Sk = Math.round(Sk), ek = Math.round(ek));
        var Qk = function(kk, ek, Ck) {
          kk = +kk, ek = +ek, Ck = (Sk = arguments.length) < 2 ? (ek = kk, kk = 0, 1) : Sk < 3 ? 1 : +Ck;
          for (var Xk = -1, Sk = 0 | Math.max(0, Math.ceil((ek - kk) / Ck)), Tk = new Array(Sk); ++Xk < Sk;) Tk[Xk] = kk + Xk * Ck;
          return Tk
        }(Ck).map((function(ek) {
          return Sk + kk * ek
        }));
        return ik(Xk ? Qk.reverse() : Qk)
      }
      return delete Ck.unknown, Ck.domain = function(kk) {
        return arguments.length ? (wk(kk), Qk()) : wk()
      }, Ck.range = function(kk) {
        return arguments.length ? ([Gk, Vk] = kk, Gk = +Gk, Vk = +Vk, Qk()) : [Gk, Vk]
      }, Ck.rangeRound = function(kk) {
        return [Gk, Vk] = kk, Gk = +Gk, Vk = +Vk, Yk = !0, Qk()
      }, Ck.bandwidth = function() {
        return ek
      }, Ck.step = function() {
        return kk
      }, Ck.round = function(kk) {
        return arguments.length ? (Yk = !!kk, Qk()) : Yk
      }, Ck.padding = function(kk) {
        return arguments.length ? (dk = Math.min(1, uk = +kk), Qk()) : dk
      }, Ck.paddingInner = function(kk) {
        return arguments.length ? (dk = Math.min(1, kk), Qk()) : dk
      }, Ck.paddingOuter = function(kk) {
        return arguments.length ? (uk = +kk, Qk()) : uk
      }, Ck.align = function(kk) {
        return arguments.length ? (Kk = Math.max(0, Math.min(1, kk)), Qk()) : Kk
      }, Ck.copy = function() {
        return Tk(wk(), [Gk, Vk]).round(Yk).paddingInner(dk).paddingOuter(uk).align(Kk)
      }, Xk.e.apply(Qk(), arguments)
    }

    function wk(kk) {
      var ek = kk.copy;
      return kk.padding = kk.paddingOuter, delete kk.paddingInner, delete kk.paddingOuter, kk.copy = function() {
        return wk(ek())
      }, kk
    }

    function ik() {
      return wk(Tk.apply(null, arguments).paddingInner(1))
    }
  },
  9984: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(kk);
          break;
        default:
          this.range(ek).domain(kk)
      }
      return this
    }

    function Sk(kk, ek) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof kk ? this.interpolator(kk) : this.range(kk);
          break;
        default:
          this.domain(kk), "function" === typeof ek ? this.interpolator(ek) : this.range(ek)
      }
      return this
    }
    Ck.d(ek, {
      b: () => Sk,
      e: () => Xk
    })
  },
  9991: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      h: () => Vk
    });
    class Xk extends Map {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: ek
            }
          }), null != kk)
          for (const [Ck, Xk] of kk) this.set(Ck, Xk)
      }
      get(kk) {
        return super.get(Sk(this, kk))
      }
      has(kk) {
        return super.has(Sk(this, kk))
      }
      set(kk, ek) {
        return super.set(Tk(this, kk), ek)
      }
      delete(kk) {
        return super.delete(wk(this, kk))
      }
    }
    Set;

    function Sk(kk, ek) {
      let {
        _intern: Ck,
        _key: Xk
      } = kk;
      const Sk = Xk(ek);
      return Ck.has(Sk) ? Ck.get(Sk) : ek
    }

    function Tk(kk, ek) {
      let {
        _intern: Ck,
        _key: Xk
      } = kk;
      const Sk = Xk(ek);
      return Ck.has(Sk) ? Ck.get(Sk) : (Ck.set(Sk, ek), ek)
    }

    function wk(kk, ek) {
      let {
        _intern: Ck,
        _key: Xk
      } = kk;
      const Sk = Xk(ek);
      return Ck.has(Sk) && (ek = Ck.get(Sk), Ck.delete(Sk)), ek
    }

    function ik(kk) {
      return null !== kk && "object" === typeof kk ? kk.valueOf() : kk
    }
    var Gk = Ck(9984);
    const Vk = Symbol("implicit");

    function Yk() {
      var kk = new Xk,
        ek = [],
        Ck = [],
        Sk = Vk;

      function Tk(Xk) {
        let Tk = kk.get(Xk);
        if (void 0 === Tk) {
          if (Sk !== Vk) return Sk;
          kk.set(Xk, Tk = ek.push(Xk) - 1)
        }
        return Ck[Tk % Ck.length]
      }
      return Tk.domain = function(Ck) {
        if (!arguments.length) return ek.slice();
        ek = [], kk = new Xk;
        for (const Xk of Ck) kk.has(Xk) || kk.set(Xk, ek.push(Xk) - 1);
        return Tk
      }, Tk.range = function(kk) {
        return arguments.length ? (Ck = Array.from(kk), Tk) : Ck.slice()
      }, Tk.unknown = function(kk) {
        return arguments.length ? (Sk = kk, Tk) : Sk
      }, Tk.copy = function() {
        return Yk(ek, Ck).unknown(Sk)
      }, Gk.e.apply(Tk, arguments), Tk
    }
  },
  10050: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    Array.prototype.slice;

    function Xk(kk) {
      return "object" === typeof kk && "length" in kk ? kk : Array.from(kk)
    }
  },
  9934: (kk, ek, Ck) => {
    function Xk(kk) {
      return function() {
        return kk
      }
    }
    Ck.d(ek, {
      e: () => Xk
    })
  },
  9937: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk
    });
    const Xk = Math.PI,
      Sk = 2 * Xk,
      Tk = 1e-6,
      wk = Sk - Tk;

    function ik(kk) {
      this._ += kk[0];
      for (let ek = 1, Ck = kk.length; ek < Ck; ++ek) this._ += arguments[ek] + kk[ek]
    }
    class Gk {
      constructor(kk) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == kk ? ik : function(kk) {
          let ek = Math.floor(kk);
          if (!(ek >= 0)) throw new Error(`invalid digits: ${kk}`);
          if (ek > 15) return ik;
          const Ck = 10 ** ek;
          return function(kk) {
            this._ += kk[0];
            for (let ek = 1, Xk = kk.length; ek < Xk; ++ek) this._ += Math.round(arguments[ek] * Ck) / Ck + kk[ek]
          }
        }(kk)
      }
      moveTo(kk, ek) {
        this._append`M${this._x0=this._x1=+kk},${this._y0=this._y1=+ek}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(kk, ek) {
        this._append`L${this._x1=+kk},${this._y1=+ek}`
      }
      quadraticCurveTo(kk, ek, Ck, Xk) {
        this._append`Q${+kk},${+ek},${this._x1=+Ck},${this._y1=+Xk}`
      }
      bezierCurveTo(kk, ek, Ck, Xk, Sk, Tk) {
        this._append`C${+kk},${+ek},${+Ck},${+Xk},${this._x1=+Sk},${this._y1=+Tk}`
      }
      arcTo(kk, ek, Ck, Sk, wk) {
        if (kk = +kk, ek = +ek, Ck = +Ck, Sk = +Sk, (wk = +wk) < 0) throw new Error(`negative radius: ${wk}`);
        let ik = this._x1,
          Gk = this._y1,
          Vk = Ck - kk,
          Yk = Sk - ek,
          dk = ik - kk,
          uk = Gk - ek,
          Kk = dk * dk + uk * uk;
        if (null === this._x1) this._append`M${this._x1=kk},${this._y1=ek}`;
        else if (Kk > Tk)
          if (Math.abs(uk * Vk - Yk * dk) > Tk && wk) {
            let Qk = Ck - ik,
              Jk = Sk - Gk,
              Pk = Vk * Vk + Yk * Yk,
              xk = Qk * Qk + Jk * Jk,
              ck = Math.sqrt(Pk),
              Ak = Math.sqrt(Kk),
              yk = wk * Math.tan((Xk - Math.acos((Pk + Kk - xk) / (2 * ck * Ak))) / 2),
              Uk = yk / Ak,
              Rk = yk / ck;
            Math.abs(Uk - 1) > Tk && this._append`L${kk+Uk*dk},${ek+Uk*uk}`, this._append`A${wk},${wk},0,0,${+(uk*Qk>dk*Jk)},${this._x1=kk+Rk*Vk},${this._y1=ek+Rk*Yk}`
          } else this._append`L${this._x1=kk},${this._y1=ek}`;
        else;
      }
      arc(kk, ek, Ck, ik, Gk, Vk) {
        if (kk = +kk, ek = +ek, Vk = !!Vk, (Ck = +Ck) < 0) throw new Error(`negative radius: ${Ck}`);
        let Yk = Ck * Math.cos(ik),
          dk = Ck * Math.sin(ik),
          uk = kk + Yk,
          Kk = ek + dk,
          Qk = 1 ^ Vk,
          Jk = Vk ? ik - Gk : Gk - ik;
        null === this._x1 ? this._append`M${uk},${Kk}` : (Math.abs(this._x1 - uk) > Tk || Math.abs(this._y1 - Kk) > Tk) && this._append`L${uk},${Kk}`, Ck && (Jk < 0 && (Jk = Jk % Sk + Sk), Jk > wk ? this._append`A${Ck},${Ck},0,1,${Qk},${kk-Yk},${ek-dk}A${Ck},${Ck},0,1,${Qk},${this._x1=uk},${this._y1=Kk}` : Jk > Tk && this._append`A${Ck},${Ck},0,${+(Jk>=Xk)},${Qk},${this._x1=kk+Ck*Math.cos(Gk)},${this._y1=ek+Ck*Math.sin(Gk)}`)
      }
      rect(kk, ek, Ck, Xk) {
        this._append`M${this._x0=this._x1=+kk},${this._y0=this._y1=+ek}h${Ck=+Ck}v${+Xk}h${-Ck}Z`
      }
      toString() {
        return this._
      }
    }

    function Vk(kk) {
      let ek = 3;
      return kk.digits = function(Ck) {
        if (!arguments.length) return ek;
        if (null == Ck) ek = null;
        else {
          const kk = Math.floor(Ck);
          if (!(kk >= 0)) throw new RangeError(`invalid digits: ${Ck}`);
          ek = kk
        }
        return kk
      }, () => new Gk(ek)
    }
    Gk.prototype
  },
  9774: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = !0,
      Sk = "Invariant failed";

    function Tk(kk, ek) {
      if (!kk) {
        if (Xk) throw new Error(Sk);
        var Ck = "function" === typeof ek ? ek() : ek,
          Tk = Ck ? "".concat(Sk, ": ").concat(Ck) : Sk;
        throw new Error(Tk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);