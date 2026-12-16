/*! For license information please see awn0ps.157.f236df85.chunk.js.LICENSE.txt */
export const id = 157;
export const ids = [157];
export const modules = {
  9117: function(ww, Pw, Uw) {
    var Fw;
    ! function() {
      var Dw, uw = 1e9,
        jw = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        pw = !0,
        ow = "[DecimalError] ",
        Lw = ow + "Invalid argument: ",
        Kw = ow + "Exponent out of range: ",
        tw = Math.floor,
        ew = Math.pow,
        Qw = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        hw = 1e7,
        Ew = 9007199254740991,
        Zw = tw(1286742750677284.5),
        gw = {};

      function Ww(ww, Pw) {
        var Uw, Fw, Dw, uw, jw, ow, Lw, Kw, tw = ww.constructor,
          ew = tw.precision;
        if (!ww.s || !Pw.s) return Pw.s || (Pw = new tw(ww)), pw ? mw(Pw, ew) : Pw;
        if (Lw = ww.d, Kw = Pw.d, jw = ww.e, Dw = Pw.e, Lw = Lw.slice(), uw = jw - Dw) {
          for (uw < 0 ? (Fw = Lw, uw = -uw, ow = Kw.length) : (Fw = Kw, Dw = jw, ow = Lw.length), uw > (ow = (jw = Math.ceil(ew / 7)) > ow ? jw + 1 : ow + 1) && (uw = ow, Fw.length = 1), Fw.reverse(); uw--;) Fw.push(0);
          Fw.reverse()
        }
        for ((ow = Lw.length) - (uw = Kw.length) < 0 && (uw = ow, Fw = Kw, Kw = Lw, Lw = Fw), Uw = 0; uw;) Uw = (Lw[--uw] = Lw[uw] + Kw[uw] + Uw) / hw | 0, Lw[uw] %= hw;
        for (Uw && (Lw.unshift(Uw), ++Dw), ow = Lw.length; 0 == Lw[--ow];) Lw.pop();
        return Pw.d = Lw, Pw.e = Dw, pw ? mw(Pw, ew) : Pw
      }

      function nw(ww, Pw, Uw) {
        if (ww !== ~~ww || ww < Pw || ww > Uw) throw Error(Lw + ww)
      }

      function sw(ww) {
        var Pw, Uw, Fw, Dw = ww.length - 1,
          uw = "",
          jw = ww[0];
        if (Dw > 0) {
          for (uw += jw, Pw = 1; Pw < Dw; Pw++)(Uw = 7 - (Fw = ww[Pw] + "").length) && (uw += Hw(Uw)), uw += Fw;
          (Uw = 7 - (Fw = (jw = ww[Pw]) + "").length) && (uw += Hw(Uw))
        } else if (0 === jw) return "0";
        for (; jw % 10 === 0;) jw /= 10;
        return uw + jw
      }
      gw.absoluteValue = gw.abs = function() {
        var ww = new this.constructor(this);
        return ww.s && (ww.s = 1), ww
      }, gw.comparedTo = gw.cmp = function(ww) {
        var Pw, Uw, Fw, Dw, uw = this;
        if (ww = new uw.constructor(ww), uw.s !== ww.s) return uw.s || -ww.s;
        if (uw.e !== ww.e) return uw.e > ww.e ^ uw.s < 0 ? 1 : -1;
        for (Pw = 0, Uw = (Fw = uw.d.length) < (Dw = ww.d.length) ? Fw : Dw; Pw < Uw; ++Pw)
          if (uw.d[Pw] !== ww.d[Pw]) return uw.d[Pw] > ww.d[Pw] ^ uw.s < 0 ? 1 : -1;
        return Fw === Dw ? 0 : Fw > Dw ^ uw.s < 0 ? 1 : -1
      }, gw.decimalPlaces = gw.dp = function() {
        var ww = this,
          Pw = ww.d.length - 1,
          Uw = 7 * (Pw - ww.e);
        if (Pw = ww.d[Pw])
          for (; Pw % 10 == 0; Pw /= 10) Uw--;
        return Uw < 0 ? 0 : Uw
      }, gw.dividedBy = gw.div = function(ww) {
        return aw(this, new this.constructor(ww))
      }, gw.dividedToIntegerBy = gw.idiv = function(ww) {
        var Pw = this.constructor;
        return mw(aw(this, new Pw(ww), 0, 1), Pw.precision)
      }, gw.equals = gw.eq = function(ww) {
        return !this.cmp(ww)
      }, gw.exponent = function() {
        return lw(this)
      }, gw.greaterThan = gw.gt = function(ww) {
        return this.cmp(ww) > 0
      }, gw.greaterThanOrEqualTo = gw.gte = function(ww) {
        return this.cmp(ww) >= 0
      }, gw.isInteger = gw.isint = function() {
        return this.e > this.d.length - 2
      }, gw.isNegative = gw.isneg = function() {
        return this.s < 0
      }, gw.isPositive = gw.ispos = function() {
        return this.s > 0
      }, gw.isZero = function() {
        return 0 === this.s
      }, gw.lessThan = gw.lt = function(ww) {
        return this.cmp(ww) < 0
      }, gw.lessThanOrEqualTo = gw.lte = function(ww) {
        return this.cmp(ww) < 1
      }, gw.logarithm = gw.log = function(ww) {
        var Pw, Uw = this,
          Fw = Uw.constructor,
          uw = Fw.precision,
          jw = uw + 5;
        if (void 0 === ww) ww = new Fw(10);
        else if ((ww = new Fw(ww)).s < 1 || ww.eq(Dw)) throw Error(ow + "NaN");
        if (Uw.s < 1) throw Error(ow + (Uw.s ? "NaN" : "-Infinity"));
        return Uw.eq(Dw) ? new Fw(0) : (pw = !1, Pw = aw(qw(Uw, jw), qw(ww, jw), jw), pw = !0, mw(Pw, uw))
      }, gw.minus = gw.sub = function(ww) {
        var Pw = this;
        return ww = new Pw.constructor(ww), Pw.s == ww.s ? fw(Pw, ww) : Ww(Pw, (ww.s = -ww.s, ww))
      }, gw.modulo = gw.mod = function(ww) {
        var Pw, Uw = this,
          Fw = Uw.constructor,
          Dw = Fw.precision;
        if (!(ww = new Fw(ww)).s) throw Error(ow + "NaN");
        return Uw.s ? (pw = !1, Pw = aw(Uw, ww, 0, 1).times(ww), pw = !0, Uw.minus(Pw)) : mw(new Fw(Uw), Dw)
      }, gw.naturalExponential = gw.exp = function() {
        return Aw(this)
      }, gw.naturalLogarithm = gw.ln = function() {
        return qw(this)
      }, gw.negated = gw.neg = function() {
        var ww = new this.constructor(this);
        return ww.s = -ww.s || 0, ww
      }, gw.plus = gw.add = function(ww) {
        var Pw = this;
        return ww = new Pw.constructor(ww), Pw.s == ww.s ? Ww(Pw, ww) : fw(Pw, (ww.s = -ww.s, ww))
      }, gw.precision = gw.sd = function(ww) {
        var Pw, Uw, Fw, Dw = this;
        if (void 0 !== ww && ww !== !!ww && 1 !== ww && 0 !== ww) throw Error(Lw + ww);
        if (Pw = lw(Dw) + 1, Uw = 7 * (Fw = Dw.d.length - 1) + 1, Fw = Dw.d[Fw]) {
          for (; Fw % 10 == 0; Fw /= 10) Uw--;
          for (Fw = Dw.d[0]; Fw >= 10; Fw /= 10) Uw++
        }
        return ww && Pw > Uw ? Pw : Uw
      }, gw.squareRoot = gw.sqrt = function() {
        var ww, Pw, Uw, Fw, Dw, uw, jw, Lw = this,
          Kw = Lw.constructor;
        if (Lw.s < 1) {
          if (!Lw.s) return new Kw(0);
          throw Error(ow + "NaN")
        }
        for (ww = lw(Lw), pw = !1, 0 == (Dw = Math.sqrt(+Lw)) || Dw == 1 / 0 ? (((Pw = sw(Lw.d)).length + ww) % 2 == 0 && (Pw += "0"), Dw = Math.sqrt(Pw), ww = tw((ww + 1) / 2) - (ww < 0 || ww % 2), Fw = new Kw(Pw = Dw == 1 / 0 ? "1e" + ww : (Pw = Dw.toExponential()).slice(0, Pw.indexOf("e") + 1) + ww)) : Fw = new Kw(Dw.toString()), Dw = jw = (Uw = Kw.precision) + 3;;)
          if (Fw = (uw = Fw).plus(aw(Lw, uw, jw + 2)).times(.5), sw(uw.d).slice(0, jw) === (Pw = sw(Fw.d)).slice(0, jw)) {
            if (Pw = Pw.slice(jw - 3, jw + 1), Dw == jw && "4999" == Pw) {
              if (mw(uw, Uw + 1, 0), uw.times(uw).eq(Lw)) {
                Fw = uw;
                break
              }
            } else if ("9999" != Pw) break;
            jw += 4
          } return pw = !0, mw(Fw, Uw)
      }, gw.times = gw.mul = function(ww) {
        var Pw, Uw, Fw, Dw, uw, jw, ow, Lw, Kw, tw = this,
          ew = tw.constructor,
          Qw = tw.d,
          Ew = (ww = new ew(ww)).d;
        if (!tw.s || !ww.s) return new ew(0);
        for (ww.s *= tw.s, Uw = tw.e + ww.e, (Lw = Qw.length) < (Kw = Ew.length) && (uw = Qw, Qw = Ew, Ew = uw, jw = Lw, Lw = Kw, Kw = jw), uw = [], Fw = jw = Lw + Kw; Fw--;) uw.push(0);
        for (Fw = Kw; --Fw >= 0;) {
          for (Pw = 0, Dw = Lw + Fw; Dw > Fw;) ow = uw[Dw] + Ew[Fw] * Qw[Dw - Fw - 1] + Pw, uw[Dw--] = ow % hw | 0, Pw = ow / hw | 0;
          uw[Dw] = (uw[Dw] + Pw) % hw | 0
        }
        for (; !uw[--jw];) uw.pop();
        return Pw ? ++Uw : uw.shift(), ww.d = uw, ww.e = Uw, pw ? mw(ww, ew.precision) : ww
      }, gw.toDecimalPlaces = gw.todp = function(ww, Pw) {
        var Uw = this,
          Fw = Uw.constructor;
        return Uw = new Fw(Uw), void 0 === ww ? Uw : (nw(ww, 0, uw), void 0 === Pw ? Pw = Fw.rounding : nw(Pw, 0, 8), mw(Uw, ww + lw(Uw) + 1, Pw))
      }, gw.toExponential = function(ww, Pw) {
        var Uw, Fw = this,
          Dw = Fw.constructor;
        return void 0 === ww ? Uw = Bw(Fw, !0) : (nw(ww, 0, uw), void 0 === Pw ? Pw = Dw.rounding : nw(Pw, 0, 8), Uw = Bw(Fw = mw(new Dw(Fw), ww + 1, Pw), !0, ww + 1)), Uw
      }, gw.toFixed = function(ww, Pw) {
        var Uw, Fw, Dw = this,
          jw = Dw.constructor;
        return void 0 === ww ? Bw(Dw) : (nw(ww, 0, uw), void 0 === Pw ? Pw = jw.rounding : nw(Pw, 0, 8), Uw = Bw((Fw = mw(new jw(Dw), ww + lw(Dw) + 1, Pw)).abs(), !1, ww + lw(Fw) + 1), Dw.isneg() && !Dw.isZero() ? "-" + Uw : Uw)
      }, gw.toInteger = gw.toint = function() {
        var ww = this,
          Pw = ww.constructor;
        return mw(new Pw(ww), lw(ww) + 1, Pw.rounding)
      }, gw.toNumber = function() {
        return +this
      }, gw.toPower = gw.pow = function(ww) {
        var Pw, Uw, Fw, uw, jw, Lw, Kw = this,
          ew = Kw.constructor,
          Qw = +(ww = new ew(ww));
        if (!ww.s) return new ew(Dw);
        if (!(Kw = new ew(Kw)).s) {
          if (ww.s < 1) throw Error(ow + "Infinity");
          return Kw
        }
        if (Kw.eq(Dw)) return Kw;
        if (Fw = ew.precision, ww.eq(Dw)) return mw(Kw, Fw);
        if (Lw = (Pw = ww.e) >= (Uw = ww.d.length - 1), jw = Kw.s, Lw) {
          if ((Uw = Qw < 0 ? -Qw : Qw) <= Ew) {
            for (uw = new ew(Dw), Pw = Math.ceil(Fw / 7 + 4), pw = !1; Uw % 2 && zw((uw = uw.times(Kw)).d, Pw), 0 !== (Uw = tw(Uw / 2));) zw((Kw = Kw.times(Kw)).d, Pw);
            return pw = !0, ww.s < 0 ? new ew(Dw).div(uw) : mw(uw, Fw)
          }
        } else if (jw < 0) throw Error(ow + "NaN");
        return jw = jw < 0 && 1 & ww.d[Math.max(Pw, Uw)] ? -1 : 1, Kw.s = 1, pw = !1, uw = ww.times(qw(Kw, Fw + 12)), pw = !0, (uw = Aw(uw)).s = jw, uw
      }, gw.toPrecision = function(ww, Pw) {
        var Uw, Fw, Dw = this,
          jw = Dw.constructor;
        return void 0 === ww ? Fw = Bw(Dw, (Uw = lw(Dw)) <= jw.toExpNeg || Uw >= jw.toExpPos) : (nw(ww, 1, uw), void 0 === Pw ? Pw = jw.rounding : nw(Pw, 0, 8), Fw = Bw(Dw = mw(new jw(Dw), ww, Pw), ww <= (Uw = lw(Dw)) || Uw <= jw.toExpNeg, ww)), Fw
      }, gw.toSignificantDigits = gw.tosd = function(ww, Pw) {
        var Uw = this.constructor;
        return void 0 === ww ? (ww = Uw.precision, Pw = Uw.rounding) : (nw(ww, 1, uw), void 0 === Pw ? Pw = Uw.rounding : nw(Pw, 0, 8)), mw(new Uw(this), ww, Pw)
      }, gw.toString = gw.valueOf = gw.val = gw.toJSON = function() {
        var ww = this,
          Pw = lw(ww),
          Uw = ww.constructor;
        return Bw(ww, Pw <= Uw.toExpNeg || Pw >= Uw.toExpPos)
      };
      var aw = function() {
        function ww(ww, Pw) {
          var Uw, Fw = 0,
            Dw = ww.length;
          for (ww = ww.slice(); Dw--;) Uw = ww[Dw] * Pw + Fw, ww[Dw] = Uw % hw | 0, Fw = Uw / hw | 0;
          return Fw && ww.unshift(Fw), ww
        }

        function Pw(ww, Pw, Uw, Fw) {
          var Dw, uw;
          if (Uw != Fw) uw = Uw > Fw ? 1 : -1;
          else
            for (Dw = uw = 0; Dw < Uw; Dw++)
              if (ww[Dw] != Pw[Dw]) {
                uw = ww[Dw] > Pw[Dw] ? 1 : -1;
                break
              } return uw
        }

        function Uw(ww, Pw, Uw) {
          for (var Fw = 0; Uw--;) ww[Uw] -= Fw, Fw = ww[Uw] < Pw[Uw] ? 1 : 0, ww[Uw] = Fw * hw + ww[Uw] - Pw[Uw];
          for (; !ww[0] && ww.length > 1;) ww.shift()
        }
        return function(Fw, Dw, uw, jw) {
          var pw, Lw, Kw, tw, ew, Qw, Ew, Zw, gw, Ww, nw, sw, aw, Aw, dw, Hw, qw, Mw, fw = Fw.constructor,
            Bw = Fw.s == Dw.s ? 1 : -1,
            zw = Fw.d,
            Yw = Dw.d;
          if (!Fw.s) return new fw(Fw);
          if (!Dw.s) throw Error(ow + "Division by zero");
          for (Lw = Fw.e - Dw.e, qw = Yw.length, dw = zw.length, Zw = (Ew = new fw(Bw)).d = [], Kw = 0; Yw[Kw] == (zw[Kw] || 0);) ++Kw;
          if (Yw[Kw] > (zw[Kw] || 0) && --Lw, (sw = null == uw ? uw = fw.precision : jw ? uw + (lw(Fw) - lw(Dw)) + 1 : uw) < 0) return new fw(0);
          if (sw = sw / 7 + 2 | 0, Kw = 0, 1 == qw)
            for (tw = 0, Yw = Yw[0], sw++;
              (Kw < dw || tw) && sw--; Kw++) aw = tw * hw + (zw[Kw] || 0), Zw[Kw] = aw / Yw | 0, tw = aw % Yw | 0;
          else {
            for ((tw = hw / (Yw[0] + 1) | 0) > 1 && (Yw = ww(Yw, tw), zw = ww(zw, tw), qw = Yw.length, dw = zw.length), Aw = qw, Ww = (gw = zw.slice(0, qw)).length; Ww < qw;) gw[Ww++] = 0;
            (Mw = Yw.slice()).unshift(0), Hw = Yw[0], Yw[1] >= hw / 2 && ++Hw;
            do {
              tw = 0, (pw = Pw(Yw, gw, qw, Ww)) < 0 ? (nw = gw[0], qw != Ww && (nw = nw * hw + (gw[1] || 0)), (tw = nw / Hw | 0) > 1 ? (tw >= hw && (tw = hw - 1), 1 == (pw = Pw(ew = ww(Yw, tw), gw, Qw = ew.length, Ww = gw.length)) && (tw--, Uw(ew, qw < Qw ? Mw : Yw, Qw))) : (0 == tw && (pw = tw = 1), ew = Yw.slice()), (Qw = ew.length) < Ww && ew.unshift(0), Uw(gw, ew, Ww), -1 == pw && (pw = Pw(Yw, gw, qw, Ww = gw.length)) < 1 && (tw++, Uw(gw, qw < Ww ? Mw : Yw, Ww)), Ww = gw.length) : 0 === pw && (tw++, gw = [0]), Zw[Kw++] = tw, pw && gw[0] ? gw[Ww++] = zw[Aw] || 0 : (gw = [zw[Aw]], Ww = 1)
            } while ((Aw++ < dw || void 0 !== gw[0]) && sw--)
          }
          return Zw[0] || Zw.shift(), Ew.e = Lw, mw(Ew, jw ? uw + lw(Ew) + 1 : uw)
        }
      }();

      function Aw(ww, Pw) {
        var Uw, Fw, uw, jw, ow, Lw = 0,
          tw = 0,
          Qw = ww.constructor,
          hw = Qw.precision;
        if (lw(ww) > 16) throw Error(Kw + lw(ww));
        if (!ww.s) return new Qw(Dw);
        for (null == Pw ? (pw = !1, ow = hw) : ow = Pw, jw = new Qw(.03125); ww.abs().gte(.1);) ww = ww.times(jw), tw += 5;
        for (ow += Math.log(ew(2, tw)) / Math.LN10 * 2 + 5 | 0, Uw = Fw = uw = new Qw(Dw), Qw.precision = ow;;) {
          if (Fw = mw(Fw.times(ww), ow), Uw = Uw.times(++Lw), sw((jw = uw.plus(aw(Fw, Uw, ow))).d).slice(0, ow) === sw(uw.d).slice(0, ow)) {
            for (; tw--;) uw = mw(uw.times(uw), ow);
            return Qw.precision = hw, null == Pw ? (pw = !0, mw(uw, hw)) : uw
          }
          uw = jw
        }
      }

      function lw(ww) {
        for (var Pw = 7 * ww.e, Uw = ww.d[0]; Uw >= 10; Uw /= 10) Pw++;
        return Pw
      }

      function dw(ww, Pw, Uw) {
        if (Pw > ww.LN10.sd()) throw pw = !0, Uw && (ww.precision = Uw), Error(ow + "LN10 precision limit exceeded");
        return mw(new ww(ww.LN10), Pw)
      }

      function Hw(ww) {
        for (var Pw = ""; ww--;) Pw += "0";
        return Pw
      }

      function qw(ww, Pw) {
        var Uw, Fw, uw, jw, Lw, Kw, tw, ew, Qw, hw = 1,
          Ew = ww,
          Zw = Ew.d,
          gw = Ew.constructor,
          Ww = gw.precision;
        if (Ew.s < 1) throw Error(ow + (Ew.s ? "NaN" : "-Infinity"));
        if (Ew.eq(Dw)) return new gw(0);
        if (null == Pw ? (pw = !1, ew = Ww) : ew = Pw, Ew.eq(10)) return null == Pw && (pw = !0), dw(gw, ew);
        if (ew += 10, gw.precision = ew, Fw = (Uw = sw(Zw)).charAt(0), jw = lw(Ew), !(Math.abs(jw) < 15e14)) return tw = dw(gw, ew + 2, Ww).times(jw + ""), Ew = qw(new gw(Fw + "." + Uw.slice(1)), ew - 10).plus(tw), gw.precision = Ww, null == Pw ? (pw = !0, mw(Ew, Ww)) : Ew;
        for (; Fw < 7 && 1 != Fw || 1 == Fw && Uw.charAt(1) > 3;) Fw = (Uw = sw((Ew = Ew.times(ww)).d)).charAt(0), hw++;
        for (jw = lw(Ew), Fw > 1 ? (Ew = new gw("0." + Uw), jw++) : Ew = new gw(Fw + "." + Uw.slice(1)), Kw = Lw = Ew = aw(Ew.minus(Dw), Ew.plus(Dw), ew), Qw = mw(Ew.times(Ew), ew), uw = 3;;) {
          if (Lw = mw(Lw.times(Qw), ew), sw((tw = Kw.plus(aw(Lw, new gw(uw), ew))).d).slice(0, ew) === sw(Kw.d).slice(0, ew)) return Kw = Kw.times(2), 0 !== jw && (Kw = Kw.plus(dw(gw, ew + 2, Ww).times(jw + ""))), Kw = aw(Kw, new gw(hw), ew), gw.precision = Ww, null == Pw ? (pw = !0, mw(Kw, Ww)) : Kw;
          Kw = tw, uw += 2
        }
      }

      function Mw(ww, Pw) {
        var Uw, Fw, Dw;
        for ((Uw = Pw.indexOf(".")) > -1 && (Pw = Pw.replace(".", "")), (Fw = Pw.search(/e/i)) > 0 ? (Uw < 0 && (Uw = Fw), Uw += +Pw.slice(Fw + 1), Pw = Pw.substring(0, Fw)) : Uw < 0 && (Uw = Pw.length), Fw = 0; 48 === Pw.charCodeAt(Fw);) ++Fw;
        for (Dw = Pw.length; 48 === Pw.charCodeAt(Dw - 1);) --Dw;
        if (Pw = Pw.slice(Fw, Dw)) {
          if (Dw -= Fw, Uw = Uw - Fw - 1, ww.e = tw(Uw / 7), ww.d = [], Fw = (Uw + 1) % 7, Uw < 0 && (Fw += 7), Fw < Dw) {
            for (Fw && ww.d.push(+Pw.slice(0, Fw)), Dw -= 7; Fw < Dw;) ww.d.push(+Pw.slice(Fw, Fw += 7));
            Fw = 7 - (Pw = Pw.slice(Fw)).length
          } else Fw -= Dw;
          for (; Fw--;) Pw += "0";
          if (ww.d.push(+Pw), pw && (ww.e > Zw || ww.e < -Zw)) throw Error(Kw + Uw)
        } else ww.s = 0, ww.e = 0, ww.d = [0];
        return ww
      }

      function mw(ww, Pw, Uw) {
        var Fw, Dw, uw, jw, ow, Lw, Qw, Ew, gw = ww.d;
        for (jw = 1, uw = gw[0]; uw >= 10; uw /= 10) jw++;
        if ((Fw = Pw - jw) < 0) Fw += 7, Dw = Pw, Qw = gw[Ew = 0];
        else {
          if ((Ew = Math.ceil((Fw + 1) / 7)) >= (uw = gw.length)) return ww;
          for (Qw = uw = gw[Ew], jw = 1; uw >= 10; uw /= 10) jw++;
          Dw = (Fw %= 7) - 7 + jw
        }
        if (void 0 !== Uw && (ow = Qw / (uw = ew(10, jw - Dw - 1)) % 10 | 0, Lw = Pw < 0 || void 0 !== gw[Ew + 1] || Qw % uw, Lw = Uw < 4 ? (ow || Lw) && (0 == Uw || Uw == (ww.s < 0 ? 3 : 2)) : ow > 5 || 5 == ow && (4 == Uw || Lw || 6 == Uw && (Fw > 0 ? Dw > 0 ? Qw / ew(10, jw - Dw) : 0 : gw[Ew - 1]) % 10 & 1 || Uw == (ww.s < 0 ? 8 : 7))), Pw < 1 || !gw[0]) return Lw ? (uw = lw(ww), gw.length = 1, Pw = Pw - uw - 1, gw[0] = ew(10, (7 - Pw % 7) % 7), ww.e = tw(-Pw / 7) || 0) : (gw.length = 1, gw[0] = ww.e = ww.s = 0), ww;
        if (0 == Fw ? (gw.length = Ew, uw = 1, Ew--) : (gw.length = Ew + 1, uw = ew(10, 7 - Fw), gw[Ew] = Dw > 0 ? (Qw / ew(10, jw - Dw) % ew(10, Dw) | 0) * uw : 0), Lw)
          for (;;) {
            if (0 == Ew) {
              (gw[0] += uw) == hw && (gw[0] = 1, ++ww.e);
              break
            }
            if (gw[Ew] += uw, gw[Ew] != hw) break;
            gw[Ew--] = 0, uw = 1
          }
        for (Fw = gw.length; 0 === gw[--Fw];) gw.pop();
        if (pw && (ww.e > Zw || ww.e < -Zw)) throw Error(Kw + lw(ww));
        return ww
      }

      function fw(ww, Pw) {
        var Uw, Fw, Dw, uw, jw, ow, Lw, Kw, tw, ew, Qw = ww.constructor,
          Ew = Qw.precision;
        if (!ww.s || !Pw.s) return Pw.s ? Pw.s = -Pw.s : Pw = new Qw(ww), pw ? mw(Pw, Ew) : Pw;
        if (Lw = ww.d, ew = Pw.d, Fw = Pw.e, Kw = ww.e, Lw = Lw.slice(), jw = Kw - Fw) {
          for ((tw = jw < 0) ? (Uw = Lw, jw = -jw, ow = ew.length) : (Uw = ew, Fw = Kw, ow = Lw.length), jw > (Dw = Math.max(Math.ceil(Ew / 7), ow) + 2) && (jw = Dw, Uw.length = 1), Uw.reverse(), Dw = jw; Dw--;) Uw.push(0);
          Uw.reverse()
        } else {
          for ((tw = (Dw = Lw.length) < (ow = ew.length)) && (ow = Dw), Dw = 0; Dw < ow; Dw++)
            if (Lw[Dw] != ew[Dw]) {
              tw = Lw[Dw] < ew[Dw];
              break
            } jw = 0
        }
        for (tw && (Uw = Lw, Lw = ew, ew = Uw, Pw.s = -Pw.s), ow = Lw.length, Dw = ew.length - ow; Dw > 0; --Dw) Lw[ow++] = 0;
        for (Dw = ew.length; Dw > jw;) {
          if (Lw[--Dw] < ew[Dw]) {
            for (uw = Dw; uw && 0 === Lw[--uw];) Lw[uw] = hw - 1;
            --Lw[uw], Lw[Dw] += hw
          }
          Lw[Dw] -= ew[Dw]
        }
        for (; 0 === Lw[--ow];) Lw.pop();
        for (; 0 === Lw[0]; Lw.shift()) --Fw;
        return Lw[0] ? (Pw.d = Lw, Pw.e = Fw, pw ? mw(Pw, Ew) : Pw) : new Qw(0)
      }

      function Bw(ww, Pw, Uw) {
        var Fw, Dw = lw(ww),
          uw = sw(ww.d),
          jw = uw.length;
        return Pw ? (Uw && (Fw = Uw - jw) > 0 ? uw = uw.charAt(0) + "." + uw.slice(1) + Hw(Fw) : jw > 1 && (uw = uw.charAt(0) + "." + uw.slice(1)), uw = uw + (Dw < 0 ? "e" : "e+") + Dw) : Dw < 0 ? (uw = "0." + Hw(-Dw - 1) + uw, Uw && (Fw = Uw - jw) > 0 && (uw += Hw(Fw))) : Dw >= jw ? (uw += Hw(Dw + 1 - jw), Uw && (Fw = Uw - Dw - 1) > 0 && (uw = uw + "." + Hw(Fw))) : ((Fw = Dw + 1) < jw && (uw = uw.slice(0, Fw) + "." + uw.slice(Fw)), Uw && (Fw = Uw - jw) > 0 && (Dw + 1 === jw && (uw += "."), uw += Hw(Fw))), ww.s < 0 ? "-" + uw : uw
      }

      function zw(ww, Pw) {
        if (ww.length > Pw) return ww.length = Pw, !0
      }

      function Yw(ww) {
        if (!ww || "object" !== typeof ww) throw Error(ow + "Object expected");
        var Pw, Uw, Fw, Dw = ["precision", 1, uw, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (Pw = 0; Pw < Dw.length; Pw += 3)
          if (void 0 !== (Fw = ww[Uw = Dw[Pw]])) {
            if (!(tw(Fw) === Fw && Fw >= Dw[Pw + 1] && Fw <= Dw[Pw + 2])) throw Error(Lw + Uw + ": " + Fw);
            this[Uw] = Fw
          } if (void 0 !== (Fw = ww[Uw = "LN10"])) {
          if (Fw != Math.LN10) throw Error(Lw + Uw + ": " + Fw);
          this[Uw] = new this(Fw)
        }
        return this
      }
      jw = function ww(Pw) {
        var Uw, Fw, Dw;

        function uw(ww) {
          var Pw = this;
          if (!(Pw instanceof uw)) return new uw(ww);
          if (Pw.constructor = uw, ww instanceof uw) return Pw.s = ww.s, Pw.e = ww.e, void(Pw.d = (ww = ww.d) ? ww.slice() : ww);
          if ("number" === typeof ww) {
            if (0 * ww !== 0) throw Error(Lw + ww);
            if (ww > 0) Pw.s = 1;
            else {
              if (!(ww < 0)) return Pw.s = 0, Pw.e = 0, void(Pw.d = [0]);
              ww = -ww, Pw.s = -1
            }
            return ww === ~~ww && ww < 1e7 ? (Pw.e = 0, void(Pw.d = [ww])) : Mw(Pw, ww.toString())
          }
          if ("string" !== typeof ww) throw Error(Lw + ww);
          if (45 === ww.charCodeAt(0) ? (ww = ww.slice(1), Pw.s = -1) : Pw.s = 1, !Qw.test(ww)) throw Error(Lw + ww);
          Mw(Pw, ww)
        }
        if (uw.prototype = gw, uw.ROUND_UP = 0, uw.ROUND_DOWN = 1, uw.ROUND_CEIL = 2, uw.ROUND_FLOOR = 3, uw.ROUND_HALF_UP = 4, uw.ROUND_HALF_DOWN = 5, uw.ROUND_HALF_EVEN = 6, uw.ROUND_HALF_CEIL = 7, uw.ROUND_HALF_FLOOR = 8, uw.clone = ww, uw.config = uw.set = Yw, void 0 === Pw && (Pw = {}), Pw)
          for (Dw = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Uw = 0; Uw < Dw.length;) Pw.hasOwnProperty(Fw = Dw[Uw++]) || (Pw[Fw] = this[Fw]);
        return uw.config(Pw), uw
      }(jw), jw.default = jw.Decimal = jw, Dw = new jw(1), void 0 === (Fw = function() {
        return jw
      }.call(Pw, Uw, Pw, ww)) || (ww.exports = Fw)
    }()
  },
  8725: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Uw(8077), "DataView");
    ww.exports = Fw
  },
  8223: (ww, Pw, Uw) => {
    var Fw = Uw(8225),
      Dw = Uw(8263),
      uw = Uw(8268),
      jw = Uw(8274),
      pw = Uw(8279);

    function ow(ww) {
      var Pw = -1,
        Uw = null == ww ? 0 : ww.length;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }
    ow.prototype.clear = Fw, ow.prototype.delete = Dw, ow.prototype.get = uw, ow.prototype.has = jw, ow.prototype.set = pw, ww.exports = ow
  },
  8283: (ww, Pw, Uw) => {
    var Fw = Uw(8287),
      Dw = Uw(8291),
      uw = Uw(8306),
      jw = Uw(8310),
      pw = Uw(8315);

    function ow(ww) {
      var Pw = -1,
        Uw = null == ww ? 0 : ww.length;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }
    ow.prototype.clear = Fw, ow.prototype.delete = Dw, ow.prototype.get = uw, ow.prototype.has = jw, ow.prototype.set = pw, ww.exports = ow
  },
  8322: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Uw(8077), "Map");
    ww.exports = Fw
  },
  8212: (ww, Pw, Uw) => {
    var Fw = Uw(8216),
      Dw = Uw(8328),
      uw = Uw(8349),
      jw = Uw(8355),
      pw = Uw(8364);

    function ow(ww) {
      var Pw = -1,
        Uw = null == ww ? 0 : ww.length;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }
    ow.prototype.clear = Fw, ow.prototype.delete = Dw, ow.prototype.get = uw, ow.prototype.has = jw, ow.prototype.set = pw, ww.exports = ow
  },
  8732: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Uw(8077), "Promise");
    ww.exports = Fw
  },
  8734: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Uw(8077), "Set");
    ww.exports = Fw
  },
  8579: (ww, Pw, Uw) => {
    var Fw = Uw(8212),
      Dw = Uw(8585),
      uw = Uw(8593);

    function jw(ww) {
      var Pw = -1,
        Uw = null == ww ? 0 : ww.length;
      for (this.__data__ = new Fw; ++Pw < Uw;) this.add(ww[Pw])
    }
    jw.prototype.add = jw.prototype.push = Dw, jw.prototype.has = uw, ww.exports = jw
  },
  8539: (ww, Pw, Uw) => {
    var Fw = Uw(8283),
      Dw = Uw(8543),
      uw = Uw(8546),
      jw = Uw(8552),
      pw = Uw(8555),
      ow = Uw(8557);

    function Lw(ww) {
      var Pw = this.__data__ = new Fw(ww);
      this.size = Pw.size
    }
    Lw.prototype.clear = Dw, Lw.prototype.delete = uw, Lw.prototype.get = jw, Lw.prototype.has = pw, Lw.prototype.set = ow, ww.exports = Lw
  },
  8119: (ww, Pw, Uw) => {
    var Fw = Uw(8077).Symbol;
    ww.exports = Fw
  },
  8616: (ww, Pw, Uw) => {
    var Fw = Uw(8077).Uint8Array;
    ww.exports = Fw
  },
  8741: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Uw(8077), "WeakMap");
    ww.exports = Fw
  },
  8861: ww => {
    ww.exports = function(ww, Pw, Uw) {
      switch (Uw.length) {
        case 0:
          return ww.call(Pw);
        case 1:
          return ww.call(Pw, Uw[0]);
        case 2:
          return ww.call(Pw, Uw[0], Uw[1]);
        case 3:
          return ww.call(Pw, Uw[0], Uw[1], Uw[2])
      }
      return ww.apply(Pw, Uw)
    }
  },
  9173: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = null == ww ? 0 : ww.length; ++Uw < Fw;)
        if (!Pw(ww[Uw], Uw, ww)) return !1;
      return !0
    }
  },
  8656: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = null == ww ? 0 : ww.length, Dw = 0, uw = []; ++Uw < Fw;) {
        var jw = ww[Uw];
        Pw(jw, Uw, ww) && (uw[Dw++] = jw)
      }
      return uw
    }
  },
  8941: (ww, Pw, Uw) => {
    var Fw = Uw(8950);
    ww.exports = function(ww, Pw) {
      return !!(null == ww ? 0 : ww.length) && Fw(ww, Pw, 0) > -1
    }
  },
  8971: ww => {
    ww.exports = function(ww, Pw, Uw) {
      for (var Fw = -1, Dw = null == ww ? 0 : ww.length; ++Fw < Dw;)
        if (Uw(Pw, ww[Fw])) return !0;
      return !1
    }
  },
  8670: (ww, Pw, Uw) => {
    var Fw = Uw(8672),
      Dw = Uw(8503),
      uw = Uw(8149),
      jw = Uw(8676),
      pw = Uw(8469),
      ow = Uw(8681),
      Lw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, Pw) {
      var Uw = uw(ww),
        Kw = !Uw && Dw(ww),
        tw = !Uw && !Kw && jw(ww),
        ew = !Uw && !Kw && !tw && ow(ww),
        Qw = Uw || Kw || tw || ew,
        hw = Qw ? Fw(ww.length, String) : [],
        Ew = hw.length;
      for (var Zw in ww) !Pw && !Lw.call(ww, Zw) || Qw && ("length" == Zw || tw && ("offset" == Zw || "parent" == Zw) || ew && ("buffer" == Zw || "byteLength" == Zw || "byteOffset" == Zw) || pw(Zw, Ew)) || hw.push(Zw);
      return hw
    }
  },
  8382: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = null == ww ? 0 : ww.length, Dw = Array(Fw); ++Uw < Fw;) Dw[Uw] = Pw(ww[Uw], Uw, ww);
      return Dw
    }
  },
  8493: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = Pw.length, Dw = ww.length; ++Uw < Fw;) ww[Dw + Uw] = Pw[Uw];
      return ww
    }
  },
  8598: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = null == ww ? 0 : ww.length; ++Uw < Fw;)
        if (Pw(ww[Uw], Uw, ww)) return !0;
      return !1
    }
  },
  9025: ww => {
    ww.exports = function(ww) {
      return ww.split("")
    }
  },
  8297: (ww, Pw, Uw) => {
    var Fw = Uw(8299);
    ww.exports = function(ww, Pw) {
      for (var Uw = ww.length; Uw--;)
        if (Fw(ww[Uw][0], Pw)) return Uw;
      return -1
    }
  },
  9164: (ww, Pw, Uw) => {
    var Fw = Uw(8884);
    ww.exports = function(ww, Pw, Uw) {
      "__proto__" == Pw && Fw ? Fw(ww, Pw, {
        configurable: !0,
        enumerable: !0,
        value: Uw,
        writable: !0
      }) : ww[Pw] = Uw
    }
  },
  8810: (ww, Pw, Uw) => {
    var Fw = Uw(8818),
      Dw = Uw(8834)(Fw);
    ww.exports = Dw
  },
  9176: (ww, Pw, Uw) => {
    var Fw = Uw(8810);
    ww.exports = function(ww, Pw) {
      var Uw = !0;
      return Fw(ww, (function(ww, Fw, Dw) {
        return Uw = !!Pw(ww, Fw, Dw)
      })), Uw
    }
  },
  9082: (ww, Pw, Uw) => {
    var Fw = Uw(8108);
    ww.exports = function(ww, Pw, Uw) {
      for (var Dw = -1, uw = ww.length; ++Dw < uw;) {
        var jw = ww[Dw],
          pw = Pw(jw);
        if (null != pw && (void 0 === ow ? pw === pw && !Fw(pw) : Uw(pw, ow))) var ow = pw,
          Lw = jw
      }
      return Lw
    }
  },
  8956: ww => {
    ww.exports = function(ww, Pw, Uw, Fw) {
      for (var Dw = ww.length, uw = Uw + (Fw ? 1 : -1); Fw ? uw-- : ++uw < Dw;)
        if (Pw(ww[uw], uw, ww)) return uw;
      return -1
    }
  },
  8486: (ww, Pw, Uw) => {
    var Fw = Uw(8493),
      Dw = Uw(8498);
    ww.exports = function ww(Pw, Uw, uw, jw, pw) {
      var ow = -1,
        Lw = Pw.length;
      for (uw || (uw = Dw), pw || (pw = []); ++ow < Lw;) {
        var Kw = Pw[ow];
        Uw > 0 && uw(Kw) ? Uw > 1 ? ww(Kw, Uw - 1, uw, jw, pw) : Fw(pw, Kw) : jw || (pw[pw.length] = Kw)
      }
      return pw
    }
  },
  8827: (ww, Pw, Uw) => {
    var Fw = Uw(8830)();
    ww.exports = Fw
  },
  8818: (ww, Pw, Uw) => {
    var Fw = Uw(8827),
      Dw = Uw(8668);
    ww.exports = function(ww, Pw) {
      return ww && Fw(ww, Pw, Dw)
    }
  },
  8176: (ww, Pw, Uw) => {
    var Fw = Uw(8185),
      Dw = Uw(8388);
    ww.exports = function(ww, Pw) {
      for (var Uw = 0, uw = (Pw = Fw(Pw, ww)).length; null != ww && Uw < uw;) ww = ww[Dw(Pw[Uw++])];
      return Uw && Uw == uw ? ww : void 0
    }
  },
  8643: (ww, Pw, Uw) => {
    var Fw = Uw(8493),
      Dw = Uw(8149);
    ww.exports = function(ww, Pw, Uw) {
      var uw = Pw(ww);
      return Dw(ww) ? uw : Fw(uw, Uw(ww))
    }
  },
  8112: (ww, Pw, Uw) => {
    var Fw = Uw(8119),
      Dw = Uw(8127),
      uw = Uw(8130),
      jw = Fw ? Fw.toStringTag : void 0;
    ww.exports = function(ww) {
      return null == ww ? void 0 === ww ? "[object Undefined]" : "[object Null]" : jw && jw in Object(ww) ? Dw(ww) : uw(ww)
    }
  },
  9088: ww => {
    ww.exports = function(ww, Pw) {
      return ww > Pw
    }
  },
  8769: ww => {
    ww.exports = function(ww, Pw) {
      return null != ww && Pw in Object(ww)
    }
  },
  8950: (ww, Pw, Uw) => {
    var Fw = Uw(8956),
      Dw = Uw(8962),
      uw = Uw(8966);
    ww.exports = function(ww, Pw, Uw) {
      return Pw === Pw ? uw(ww, Pw, Uw) : Fw(ww, Dw, Uw)
    }
  },
  8509: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8137);
    ww.exports = function(ww) {
      return Dw(ww) && "[object Arguments]" == Fw(ww)
    }
  },
  8562: (ww, Pw, Uw) => {
    var Fw = Uw(8567),
      Dw = Uw(8137);
    ww.exports = function ww(Pw, Uw, uw, jw, pw) {
      return Pw === Uw || (null == Pw || null == Uw || !Dw(Pw) && !Dw(Uw) ? Pw !== Pw && Uw !== Uw : Fw(Pw, Uw, uw, jw, ww, pw))
    }
  },
  8567: (ww, Pw, Uw) => {
    var Fw = Uw(8539),
      Dw = Uw(8575),
      uw = Uw(8609),
      jw = Uw(8629),
      pw = Uw(8719),
      ow = Uw(8149),
      Lw = Uw(8676),
      Kw = Uw(8681),
      tw = "[object Arguments]",
      ew = "[object Array]",
      Qw = "[object Object]",
      hw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, Pw, Uw, Ew, Zw, gw) {
      var Ww = ow(ww),
        nw = ow(Pw),
        sw = Ww ? ew : pw(ww),
        aw = nw ? ew : pw(Pw),
        Aw = (sw = sw == tw ? Qw : sw) == Qw,
        lw = (aw = aw == tw ? Qw : aw) == Qw,
        dw = sw == aw;
      if (dw && Lw(ww)) {
        if (!Lw(Pw)) return !1;
        Ww = !0, Aw = !1
      }
      if (dw && !Aw) return gw || (gw = new Fw), Ww || Kw(ww) ? Dw(ww, Pw, Uw, Ew, Zw, gw) : uw(ww, Pw, sw, Uw, Ew, Zw, gw);
      if (!(1 & Uw)) {
        var Hw = Aw && hw.call(ww, "__wrapped__"),
          qw = lw && hw.call(Pw, "__wrapped__");
        if (Hw || qw) {
          var Mw = Hw ? ww.value() : ww,
            mw = qw ? Pw.value() : Pw;
          return gw || (gw = new Fw), Zw(Mw, mw, Uw, Ew, gw)
        }
      }
      return !!dw && (gw || (gw = new Fw), jw(ww, Pw, Uw, Ew, Zw, gw))
    }
  },
  8532: (ww, Pw, Uw) => {
    var Fw = Uw(8539),
      Dw = Uw(8562);
    ww.exports = function(ww, Pw, Uw, uw) {
      var jw = Uw.length,
        pw = jw,
        ow = !uw;
      if (null == ww) return !pw;
      for (ww = Object(ww); jw--;) {
        var Lw = Uw[jw];
        if (ow && Lw[2] ? Lw[1] !== ww[Lw[0]] : !(Lw[0] in ww)) return !1
      }
      for (; ++jw < pw;) {
        var Kw = (Lw = Uw[jw])[0],
          tw = ww[Kw],
          ew = Lw[1];
        if (ow && Lw[2]) {
          if (void 0 === tw && !(Kw in ww)) return !1
        } else {
          var Qw = new Fw;
          if (uw) var hw = uw(tw, ew, Kw, ww, Pw, Qw);
          if (!(void 0 === hw ? Dw(ew, tw, 3, uw, Qw) : hw)) return !1
        }
      }
      return !0
    }
  },
  8962: ww => {
    ww.exports = function(ww) {
      return ww !== ww
    }
  },
  8237: (ww, Pw, Uw) => {
    var Fw = Uw(8243),
      Dw = Uw(8246),
      uw = Uw(8064),
      jw = Uw(8254),
      pw = /^\[object .+?Constructor\]$/,
      ow = Function.prototype,
      Lw = Object.prototype,
      Kw = ow.toString,
      tw = Lw.hasOwnProperty,
      ew = RegExp("^" + Kw.call(tw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ww.exports = function(ww) {
      return !(!uw(ww) || Dw(ww)) && (Fw(ww) ? ew : pw).test(jw(ww))
    }
  },
  8686: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8464),
      uw = Uw(8137),
      jw = {};
    jw["[object Float32Array]"] = jw["[object Float64Array]"] = jw["[object Int8Array]"] = jw["[object Int16Array]"] = jw["[object Int32Array]"] = jw["[object Uint8Array]"] = jw["[object Uint8ClampedArray]"] = jw["[object Uint16Array]"] = jw["[object Uint32Array]"] = !0, jw["[object Arguments]"] = jw["[object Array]"] = jw["[object ArrayBuffer]"] = jw["[object Boolean]"] = jw["[object DataView]"] = jw["[object Date]"] = jw["[object Error]"] = jw["[object Function]"] = jw["[object Map]"] = jw["[object Number]"] = jw["[object Object]"] = jw["[object RegExp]"] = jw["[object Set]"] = jw["[object String]"] = jw["[object WeakMap]"] = !1, ww.exports = function(ww) {
      return uw(ww) && Dw(ww.length) && !!jw[Fw(ww)]
    }
  },
  8519: (ww, Pw, Uw) => {
    var Fw = Uw(8525),
      Dw = Uw(8762),
      uw = Uw(8777),
      jw = Uw(8149),
      pw = Uw(8785);
    ww.exports = function(ww) {
      return "function" == typeof ww ? ww : null == ww ? uw : "object" == typeof ww ? jw(ww) ? Dw(ww[0], ww[1]) : Fw(ww) : pw(ww)
    }
  },
  8701: (ww, Pw, Uw) => {
    var Fw = Uw(8709),
      Dw = Uw(8713),
      uw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      if (!Fw(ww)) return Dw(ww);
      var Pw = [];
      for (var Uw in Object(ww)) uw.call(ww, Uw) && "constructor" != Uw && Pw.push(Uw);
      return Pw
    }
  },
  9096: ww => {
    ww.exports = function(ww, Pw) {
      return ww < Pw
    }
  },
  8805: (ww, Pw, Uw) => {
    var Fw = Uw(8810),
      Dw = Uw(8456);
    ww.exports = function(ww, Pw) {
      var Uw = -1,
        uw = Dw(ww) ? Array(ww.length) : [];
      return Fw(ww, (function(ww, Fw, Dw) {
        uw[++Uw] = Pw(ww, Fw, Dw)
      })), uw
    }
  },
  8525: (ww, Pw, Uw) => {
    var Fw = Uw(8532),
      Dw = Uw(8744),
      uw = Uw(8753);
    ww.exports = function(ww) {
      var Pw = Dw(ww);
      return 1 == Pw.length && Pw[0][2] ? uw(Pw[0][0], Pw[0][1]) : function(Uw) {
        return Uw === ww || Fw(Uw, ww, Pw)
      }
    }
  },
  8762: (ww, Pw, Uw) => {
    var Fw = Uw(8562),
      Dw = Uw(8171),
      uw = Uw(8766),
      jw = Uw(8189),
      pw = Uw(8747),
      ow = Uw(8753),
      Lw = Uw(8388);
    ww.exports = function(ww, Pw) {
      return jw(ww) && pw(Pw) ? ow(Lw(ww), Pw) : function(Uw) {
        var jw = Dw(Uw, ww);
        return void 0 === jw && jw === Pw ? uw(Uw, ww) : Fw(Pw, jw, 3)
      }
    }
  },
  8517: (ww, Pw, Uw) => {
    var Fw = Uw(8382),
      Dw = Uw(8176),
      uw = Uw(8519),
      jw = Uw(8805),
      pw = Uw(8837),
      ow = Uw(8694),
      Lw = Uw(8840),
      Kw = Uw(8777),
      tw = Uw(8149);
    ww.exports = function(ww, Pw, Uw) {
      Pw = Pw.length ? Fw(Pw, (function(ww) {
        return tw(ww) ? function(Pw) {
          return Dw(Pw, 1 === ww.length ? ww[0] : ww)
        } : ww
      })) : [Kw];
      var ew = -1;
      Pw = Fw(Pw, ow(uw));
      var Qw = jw(ww, (function(ww, Uw, Dw) {
        return {
          criteria: Fw(Pw, (function(Pw) {
            return Pw(ww)
          })),
          index: ++ew,
          value: ww
        }
      }));
      return pw(Qw, (function(ww, Pw) {
        return Lw(ww, Pw, Uw)
      }))
    }
  },
  8791: ww => {
    ww.exports = function(ww) {
      return function(Pw) {
        return null == Pw ? void 0 : Pw[ww]
      }
    }
  },
  8797: (ww, Pw, Uw) => {
    var Fw = Uw(8176);
    ww.exports = function(ww) {
      return function(Pw) {
        return Fw(Pw, ww)
      }
    }
  },
  8445: ww => {
    var Pw = Math.ceil,
      Uw = Math.max;
    ww.exports = function(ww, Fw, Dw, uw) {
      for (var jw = -1, pw = Uw(Pw((Fw - ww) / (Dw || 1)), 0), ow = Array(pw); pw--;) ow[uw ? pw : ++jw] = ww, ww += Dw;
      return ow
    }
  },
  8849: (ww, Pw, Uw) => {
    var Fw = Uw(8777),
      Dw = Uw(8852),
      uw = Uw(8868);
    ww.exports = function(ww, Pw) {
      return uw(Dw(ww, Pw, Fw), ww + "")
    }
  },
  8872: (ww, Pw, Uw) => {
    var Fw = Uw(8879),
      Dw = Uw(8884),
      uw = Uw(8777),
      jw = Dw ? function(ww, Pw) {
        return Dw(ww, "toString", {
          configurable: !0,
          enumerable: !1,
          value: Fw(Pw),
          writable: !0
        })
      } : uw;
    ww.exports = jw
  },
  9014: ww => {
    ww.exports = function(ww, Pw, Uw) {
      var Fw = -1,
        Dw = ww.length;
      Pw < 0 && (Pw = -Pw > Dw ? 0 : Dw + Pw), (Uw = Uw > Dw ? Dw : Uw) < 0 && (Uw += Dw), Dw = Pw > Uw ? 0 : Uw - Pw >>> 0, Pw >>>= 0;
      for (var uw = Array(Dw); ++Fw < Dw;) uw[Fw] = ww[Fw + Pw];
      return uw
    }
  },
  9235: (ww, Pw, Uw) => {
    var Fw = Uw(8810);
    ww.exports = function(ww, Pw) {
      var Uw;
      return Fw(ww, (function(ww, Fw, Dw) {
        return !(Uw = Pw(ww, Fw, Dw))
      })), !!Uw
    }
  },
  8837: ww => {
    ww.exports = function(ww, Pw) {
      var Uw = ww.length;
      for (ww.sort(Pw); Uw--;) ww[Uw] = ww[Uw].value;
      return ww
    }
  },
  8672: ww => {
    ww.exports = function(ww, Pw) {
      for (var Uw = -1, Fw = Array(ww); ++Uw < ww;) Fw[Uw] = Pw(Uw);
      return Fw
    }
  },
  8375: (ww, Pw, Uw) => {
    var Fw = Uw(8119),
      Dw = Uw(8382),
      uw = Uw(8149),
      jw = Uw(8108),
      pw = Fw ? Fw.prototype : void 0,
      ow = pw ? pw.toString : void 0;
    ww.exports = function ww(Pw) {
      if ("string" == typeof Pw) return Pw;
      if (uw(Pw)) return Dw(Pw, ww) + "";
      if (jw(Pw)) return ow ? ow.call(Pw) : "";
      var Uw = Pw + "";
      return "0" == Uw && 1 / Pw == -1 / 0 ? "-0" : Uw
    }
  },
  8090: (ww, Pw, Uw) => {
    var Fw = Uw(8099),
      Dw = /^\s+/;
    ww.exports = function(ww) {
      return ww ? ww.slice(0, Fw(ww) + 1).replace(Dw, "") : ww
    }
  },
  8694: ww => {
    ww.exports = function(ww) {
      return function(Pw) {
        return ww(Pw)
      }
    }
  },
  8934: (ww, Pw, Uw) => {
    var Fw = Uw(8579),
      Dw = Uw(8941),
      uw = Uw(8971),
      jw = Uw(8603),
      pw = Uw(8976),
      ow = Uw(8626);
    ww.exports = function(ww, Pw, Uw) {
      var Lw = -1,
        Kw = Dw,
        tw = ww.length,
        ew = !0,
        Qw = [],
        hw = Qw;
      if (Uw) ew = !1, Kw = uw;
      else if (tw >= 200) {
        var Ew = Pw ? null : pw(ww);
        if (Ew) return ow(Ew);
        ew = !1, Kw = jw, hw = new Fw
      } else hw = Pw ? [] : Qw;
      ww: for (; ++Lw < tw;) {
        var Zw = ww[Lw],
          gw = Pw ? Pw(Zw) : Zw;
        if (Zw = Uw || 0 !== Zw ? Zw : 0, ew && gw === gw) {
          for (var Ww = hw.length; Ww--;)
            if (hw[Ww] === gw) continue ww;
          Pw && hw.push(gw), Qw.push(Zw)
        } else Kw(hw, gw, Uw) || (hw !== Qw && hw.push(gw), Qw.push(Zw))
      }
      return Qw
    }
  },
  8603: ww => {
    ww.exports = function(ww, Pw) {
      return ww.has(Pw)
    }
  },
  8185: (ww, Pw, Uw) => {
    var Fw = Uw(8149),
      Dw = Uw(8189),
      uw = Uw(8195),
      jw = Uw(8367);
    ww.exports = function(ww, Pw) {
      return Fw(ww) ? ww : Dw(ww, Pw) ? [ww] : uw(jw(ww))
    }
  },
  9006: (ww, Pw, Uw) => {
    var Fw = Uw(9014);
    ww.exports = function(ww, Pw, Uw) {
      var Dw = ww.length;
      return Uw = void 0 === Uw ? Dw : Uw, !Pw && Uw >= Dw ? ww : Fw(ww, Pw, Uw)
    }
  },
  8847: (ww, Pw, Uw) => {
    var Fw = Uw(8108);
    ww.exports = function(ww, Pw) {
      if (ww !== Pw) {
        var Uw = void 0 !== ww,
          Dw = null === ww,
          uw = ww === ww,
          jw = Fw(ww),
          pw = void 0 !== Pw,
          ow = null === Pw,
          Lw = Pw === Pw,
          Kw = Fw(Pw);
        if (!ow && !Kw && !jw && ww > Pw || jw && pw && Lw && !ow && !Kw || Dw && pw && Lw || !Uw && Lw || !uw) return 1;
        if (!Dw && !jw && !Kw && ww < Pw || Kw && Uw && uw && !Dw && !jw || ow && Uw && uw || !pw && uw || !Lw) return -1
      }
      return 0
    }
  },
  8840: (ww, Pw, Uw) => {
    var Fw = Uw(8847);
    ww.exports = function(ww, Pw, Uw) {
      for (var Dw = -1, uw = ww.criteria, jw = Pw.criteria, pw = uw.length, ow = Uw.length; ++Dw < pw;) {
        var Lw = Fw(uw[Dw], jw[Dw]);
        if (Lw) return Dw >= ow ? Lw : Lw * ("desc" == Uw[Dw] ? -1 : 1)
      }
      return ww.index - Pw.index
    }
  },
  8250: (ww, Pw, Uw) => {
    var Fw = Uw(8077)["__core-js_shared__"];
    ww.exports = Fw
  },
  8834: (ww, Pw, Uw) => {
    var Fw = Uw(8456);
    ww.exports = function(ww, Pw) {
      return function(Uw, Dw) {
        if (null == Uw) return Uw;
        if (!Fw(Uw)) return ww(Uw, Dw);
        for (var uw = Uw.length, jw = Pw ? uw : -1, pw = Object(Uw);
          (Pw ? jw-- : ++jw < uw) && !1 !== Dw(pw[jw], jw, pw););
        return Uw
      }
    }
  },
  8830: ww => {
    ww.exports = function(ww) {
      return function(Pw, Uw, Fw) {
        for (var Dw = -1, uw = Object(Pw), jw = Fw(Pw), pw = jw.length; pw--;) {
          var ow = jw[ww ? pw : ++Dw];
          if (!1 === Uw(uw[ow], ow, uw)) break
        }
        return Pw
      }
    }
  },
  8998: (ww, Pw, Uw) => {
    var Fw = Uw(9006),
      Dw = Uw(9018),
      uw = Uw(9022),
      jw = Uw(8367);
    ww.exports = function(ww) {
      return function(Pw) {
        Pw = jw(Pw);
        var Uw = Dw(Pw) ? uw(Pw) : void 0,
          pw = Uw ? Uw[0] : Pw.charAt(0),
          ow = Uw ? Fw(Uw, 1).join("") : Pw.slice(1);
        return pw[ww]() + ow
      }
    }
  },
  9252: (ww, Pw, Uw) => {
    var Fw = Uw(8519),
      Dw = Uw(8456),
      uw = Uw(8668);
    ww.exports = function(ww) {
      return function(Pw, Uw, jw) {
        var pw = Object(Pw);
        if (!Dw(Pw)) {
          var ow = Fw(Uw, 3);
          Pw = uw(Pw), Uw = function(ww) {
            return ow(pw[ww], ww, pw)
          }
        }
        var Lw = ww(Pw, Uw, jw);
        return Lw > -1 ? pw[ow ? Pw[Lw] : Lw] : void 0
      }
    }
  },
  8438: (ww, Pw, Uw) => {
    var Fw = Uw(8445),
      Dw = Uw(8448),
      uw = Uw(8471);
    ww.exports = function(ww) {
      return function(Pw, Uw, jw) {
        return jw && "number" != typeof jw && Dw(Pw, Uw, jw) && (Uw = jw = void 0), Pw = uw(Pw), void 0 === Uw ? (Uw = Pw, Pw = 0) : Uw = uw(Uw), jw = void 0 === jw ? Pw < Uw ? 1 : -1 : uw(jw), Fw(Pw, Uw, jw, ww)
      }
    }
  },
  8976: (ww, Pw, Uw) => {
    var Fw = Uw(8734),
      Dw = Uw(8979),
      uw = Uw(8626),
      jw = Fw && 1 / uw(new Fw([, -0]))[1] == 1 / 0 ? function(ww) {
        return new Fw(ww)
      } : Dw;
    ww.exports = jw
  },
  8884: (ww, Pw, Uw) => {
    var Fw = Uw(8230),
      Dw = function() {
        try {
          var ww = Fw(Object, "defineProperty");
          return ww({}, "", {}), ww
        } catch (Pw) {}
      }();
    ww.exports = Dw
  },
  8575: (ww, Pw, Uw) => {
    var Fw = Uw(8579),
      Dw = Uw(8598),
      uw = Uw(8603);
    ww.exports = function(ww, Pw, Uw, jw, pw, ow) {
      var Lw = 1 & Uw,
        Kw = ww.length,
        tw = Pw.length;
      if (Kw != tw && !(Lw && tw > Kw)) return !1;
      var ew = ow.get(ww),
        Qw = ow.get(Pw);
      if (ew && Qw) return ew == Pw && Qw == ww;
      var hw = -1,
        Ew = !0,
        Zw = 2 & Uw ? new Fw : void 0;
      for (ow.set(ww, Pw), ow.set(Pw, ww); ++hw < Kw;) {
        var gw = ww[hw],
          Ww = Pw[hw];
        if (jw) var nw = Lw ? jw(Ww, gw, hw, Pw, ww, ow) : jw(gw, Ww, hw, ww, Pw, ow);
        if (void 0 !== nw) {
          if (nw) continue;
          Ew = !1;
          break
        }
        if (Zw) {
          if (!Dw(Pw, (function(ww, Pw) {
              if (!uw(Zw, Pw) && (gw === ww || pw(gw, ww, Uw, jw, ow))) return Zw.push(Pw)
            }))) {
            Ew = !1;
            break
          }
        } else if (gw !== Ww && !pw(gw, Ww, Uw, jw, ow)) {
          Ew = !1;
          break
        }
      }
      return ow.delete(ww), ow.delete(Pw), Ew
    }
  },
  8609: (ww, Pw, Uw) => {
    var Fw = Uw(8119),
      Dw = Uw(8616),
      uw = Uw(8299),
      jw = Uw(8575),
      pw = Uw(8622),
      ow = Uw(8626),
      Lw = Fw ? Fw.prototype : void 0,
      Kw = Lw ? Lw.valueOf : void 0;
    ww.exports = function(ww, Pw, Uw, Fw, Lw, tw, ew) {
      switch (Uw) {
        case "[object DataView]":
          if (ww.byteLength != Pw.byteLength || ww.byteOffset != Pw.byteOffset) return !1;
          ww = ww.buffer, Pw = Pw.buffer;
        case "[object ArrayBuffer]":
          return !(ww.byteLength != Pw.byteLength || !tw(new Dw(ww), new Dw(Pw)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return uw(+ww, +Pw);
        case "[object Error]":
          return ww.name == Pw.name && ww.message == Pw.message;
        case "[object RegExp]":
        case "[object String]":
          return ww == Pw + "";
        case "[object Map]":
          var Qw = pw;
        case "[object Set]":
          var hw = 1 & Fw;
          if (Qw || (Qw = ow), ww.size != Pw.size && !hw) return !1;
          var Ew = ew.get(ww);
          if (Ew) return Ew == Pw;
          Fw |= 2, ew.set(ww, Pw);
          var Zw = jw(Qw(ww), Qw(Pw), Fw, Lw, tw, ew);
          return ew.delete(ww), Zw;
        case "[object Symbol]":
          if (Kw) return Kw.call(ww) == Kw.call(Pw)
      }
      return !1
    }
  },
  8629: (ww, Pw, Uw) => {
    var Fw = Uw(8636),
      Dw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, Pw, Uw, uw, jw, pw) {
      var ow = 1 & Uw,
        Lw = Fw(ww),
        Kw = Lw.length;
      if (Kw != Fw(Pw).length && !ow) return !1;
      for (var tw = Kw; tw--;) {
        var ew = Lw[tw];
        if (!(ow ? ew in Pw : Dw.call(Pw, ew))) return !1
      }
      var Qw = pw.get(ww),
        hw = pw.get(Pw);
      if (Qw && hw) return Qw == Pw && hw == ww;
      var Ew = !0;
      pw.set(ww, Pw), pw.set(Pw, ww);
      for (var Zw = ow; ++tw < Kw;) {
        var gw = ww[ew = Lw[tw]],
          Ww = Pw[ew];
        if (uw) var nw = ow ? uw(Ww, gw, ew, Pw, ww, pw) : uw(gw, Ww, ew, ww, Pw, pw);
        if (!(void 0 === nw ? gw === Ww || jw(gw, Ww, Uw, uw, pw) : nw)) {
          Ew = !1;
          break
        }
        Zw || (Zw = "constructor" == ew)
      }
      if (Ew && !Zw) {
        var sw = ww.constructor,
          aw = Pw.constructor;
        sw == aw || !("constructor" in ww) || !("constructor" in Pw) || "function" == typeof sw && sw instanceof sw && "function" == typeof aw && aw instanceof aw || (Ew = !1)
      }
      return pw.delete(ww), pw.delete(Pw), Ew
    }
  },
  8079: (ww, Pw, Uw) => {
    var Fw = "object" == typeof Uw.g && Uw.g && Uw.g.Object === Object && Uw.g;
    ww.exports = Fw
  },
  8636: (ww, Pw, Uw) => {
    var Fw = Uw(8643),
      Dw = Uw(8652),
      uw = Uw(8668);
    ww.exports = function(ww) {
      return Fw(ww, uw, Dw)
    }
  },
  8332: (ww, Pw, Uw) => {
    var Fw = Uw(8341);
    ww.exports = function(ww, Pw) {
      var Uw = ww.__data__;
      return Fw(Pw) ? Uw["string" == typeof Pw ? "string" : "hash"] : Uw.map
    }
  },
  8744: (ww, Pw, Uw) => {
    var Fw = Uw(8747),
      Dw = Uw(8668);
    ww.exports = function(ww) {
      for (var Pw = Dw(ww), Uw = Pw.length; Uw--;) {
        var uw = Pw[Uw],
          jw = ww[uw];
        Pw[Uw] = [uw, jw, Fw(jw)]
      }
      return Pw
    }
  },
  8230: (ww, Pw, Uw) => {
    var Fw = Uw(8237),
      Dw = Uw(8257);
    ww.exports = function(ww, Pw) {
      var Uw = Dw(ww, Pw);
      return Fw(Uw) ? Uw : void 0
    }
  },
  9211: (ww, Pw, Uw) => {
    var Fw = Uw(8716)(Object.getPrototypeOf, Object);
    ww.exports = Fw
  },
  8127: (ww, Pw, Uw) => {
    var Fw = Uw(8119),
      Dw = Object.prototype,
      uw = Dw.hasOwnProperty,
      jw = Dw.toString,
      pw = Fw ? Fw.toStringTag : void 0;
    ww.exports = function(ww) {
      var Pw = uw.call(ww, pw),
        Uw = ww[pw];
      try {
        ww[pw] = void 0;
        var Fw = !0
      } catch (ow) {}
      var Dw = jw.call(ww);
      return Fw && (Pw ? ww[pw] = Uw : delete ww[pw]), Dw
    }
  },
  8652: (ww, Pw, Uw) => {
    var Fw = Uw(8656),
      Dw = Uw(8662),
      uw = Object.prototype.propertyIsEnumerable,
      jw = Object.getOwnPropertySymbols,
      pw = jw ? function(ww) {
        return null == ww ? [] : (ww = Object(ww), Fw(jw(ww), (function(Pw) {
          return uw.call(ww, Pw)
        })))
      } : Dw;
    ww.exports = pw
  },
  8719: (ww, Pw, Uw) => {
    var Fw = Uw(8725),
      Dw = Uw(8322),
      uw = Uw(8732),
      jw = Uw(8734),
      pw = Uw(8741),
      ow = Uw(8112),
      Lw = Uw(8254),
      Kw = "[object Map]",
      tw = "[object Promise]",
      ew = "[object Set]",
      Qw = "[object WeakMap]",
      hw = "[object DataView]",
      Ew = Lw(Fw),
      Zw = Lw(Dw),
      gw = Lw(uw),
      Ww = Lw(jw),
      nw = Lw(pw),
      sw = ow;
    (Fw && sw(new Fw(new ArrayBuffer(1))) != hw || Dw && sw(new Dw) != Kw || uw && sw(uw.resolve()) != tw || jw && sw(new jw) != ew || pw && sw(new pw) != Qw) && (sw = function(ww) {
      var Pw = ow(ww),
        Uw = "[object Object]" == Pw ? ww.constructor : void 0,
        Fw = Uw ? Lw(Uw) : "";
      if (Fw) switch (Fw) {
        case Ew:
          return hw;
        case Zw:
          return Kw;
        case gw:
          return tw;
        case Ww:
          return ew;
        case nw:
          return Qw
      }
      return Pw
    }), ww.exports = sw
  },
  8257: ww => {
    ww.exports = function(ww, Pw) {
      return null == ww ? void 0 : ww[Pw]
    }
  },
  8774: (ww, Pw, Uw) => {
    var Fw = Uw(8185),
      Dw = Uw(8503),
      uw = Uw(8149),
      jw = Uw(8469),
      pw = Uw(8464),
      ow = Uw(8388);
    ww.exports = function(ww, Pw, Uw) {
      for (var Lw = -1, Kw = (Pw = Fw(Pw, ww)).length, tw = !1; ++Lw < Kw;) {
        var ew = ow(Pw[Lw]);
        if (!(tw = null != ww && Uw(ww, ew))) break;
        ww = ww[ew]
      }
      return tw || ++Lw != Kw ? tw : !!(Kw = null == ww ? 0 : ww.length) && pw(Kw) && jw(ew, Kw) && (uw(ww) || Dw(ww))
    }
  },
  9018: ww => {
    var Pw = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ww.exports = function(ww) {
      return Pw.test(ww)
    }
  },
  8225: (ww, Pw, Uw) => {
    var Fw = Uw(8227);
    ww.exports = function() {
      this.__data__ = Fw ? Fw(null) : {}, this.size = 0
    }
  },
  8263: ww => {
    ww.exports = function(ww) {
      var Pw = this.has(ww) && delete this.__data__[ww];
      return this.size -= Pw ? 1 : 0, Pw
    }
  },
  8268: (ww, Pw, Uw) => {
    var Fw = Uw(8227),
      Dw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      var Pw = this.__data__;
      if (Fw) {
        var Uw = Pw[ww];
        return "__lodash_hash_undefined__" === Uw ? void 0 : Uw
      }
      return Dw.call(Pw, ww) ? Pw[ww] : void 0
    }
  },
  8274: (ww, Pw, Uw) => {
    var Fw = Uw(8227),
      Dw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      var Pw = this.__data__;
      return Fw ? void 0 !== Pw[ww] : Dw.call(Pw, ww)
    }
  },
  8279: (ww, Pw, Uw) => {
    var Fw = Uw(8227);
    ww.exports = function(ww, Pw) {
      var Uw = this.__data__;
      return this.size += this.has(ww) ? 0 : 1, Uw[ww] = Fw && void 0 === Pw ? "__lodash_hash_undefined__" : Pw, this
    }
  },
  8498: (ww, Pw, Uw) => {
    var Fw = Uw(8119),
      Dw = Uw(8503),
      uw = Uw(8149),
      jw = Fw ? Fw.isConcatSpreadable : void 0;
    ww.exports = function(ww) {
      return uw(ww) || Dw(ww) || !!(jw && ww && ww[jw])
    }
  },
  8469: ww => {
    var Pw = /^(?:0|[1-9]\d*)$/;
    ww.exports = function(ww, Uw) {
      var Fw = typeof ww;
      return !!(Uw = null == Uw ? 9007199254740991 : Uw) && ("number" == Fw || "symbol" != Fw && Pw.test(ww)) && ww > -1 && ww % 1 == 0 && ww < Uw
    }
  },
  8448: (ww, Pw, Uw) => {
    var Fw = Uw(8299),
      Dw = Uw(8456),
      uw = Uw(8469),
      jw = Uw(8064);
    ww.exports = function(ww, Pw, Uw) {
      if (!jw(Uw)) return !1;
      var pw = typeof Pw;
      return !!("number" == pw ? Dw(Uw) && uw(Pw, Uw.length) : "string" == pw && Pw in Uw) && Fw(Uw[Pw], ww)
    }
  },
  8189: (ww, Pw, Uw) => {
    var Fw = Uw(8149),
      Dw = Uw(8108),
      uw = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      jw = /^\w*$/;
    ww.exports = function(ww, Pw) {
      if (Fw(ww)) return !1;
      var Uw = typeof ww;
      return !("number" != Uw && "symbol" != Uw && "boolean" != Uw && null != ww && !Dw(ww)) || (jw.test(ww) || !uw.test(ww) || null != Pw && ww in Object(Pw))
    }
  },
  8341: ww => {
    ww.exports = function(ww) {
      var Pw = typeof ww;
      return "string" == Pw || "number" == Pw || "symbol" == Pw || "boolean" == Pw ? "__proto__" !== ww : null === ww
    }
  },
  8246: (ww, Pw, Uw) => {
    var Fw = Uw(8250),
      Dw = function() {
        var ww = /[^.]+$/.exec(Fw && Fw.keys && Fw.keys.IE_PROTO || "");
        return ww ? "Symbol(src)_1." + ww : ""
      }();
    ww.exports = function(ww) {
      return !!Dw && Dw in ww
    }
  },
  8709: ww => {
    var Pw = Object.prototype;
    ww.exports = function(ww) {
      var Uw = ww && ww.constructor;
      return ww === ("function" == typeof Uw && Uw.prototype || Pw)
    }
  },
  8747: (ww, Pw, Uw) => {
    var Fw = Uw(8064);
    ww.exports = function(ww) {
      return ww === ww && !Fw(ww)
    }
  },
  8287: ww => {
    ww.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8291: (ww, Pw, Uw) => {
    var Fw = Uw(8297),
      Dw = Array.prototype.splice;
    ww.exports = function(ww) {
      var Pw = this.__data__,
        Uw = Fw(Pw, ww);
      return !(Uw < 0) && (Uw == Pw.length - 1 ? Pw.pop() : Dw.call(Pw, Uw, 1), --this.size, !0)
    }
  },
  8306: (ww, Pw, Uw) => {
    var Fw = Uw(8297);
    ww.exports = function(ww) {
      var Pw = this.__data__,
        Uw = Fw(Pw, ww);
      return Uw < 0 ? void 0 : Pw[Uw][1]
    }
  },
  8310: (ww, Pw, Uw) => {
    var Fw = Uw(8297);
    ww.exports = function(ww) {
      return Fw(this.__data__, ww) > -1
    }
  },
  8315: (ww, Pw, Uw) => {
    var Fw = Uw(8297);
    ww.exports = function(ww, Pw) {
      var Uw = this.__data__,
        Dw = Fw(Uw, ww);
      return Dw < 0 ? (++this.size, Uw.push([ww, Pw])) : Uw[Dw][1] = Pw, this
    }
  },
  8216: (ww, Pw, Uw) => {
    var Fw = Uw(8223),
      Dw = Uw(8283),
      uw = Uw(8322);
    ww.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new Fw,
        map: new(uw || Dw),
        string: new Fw
      }
    }
  },
  8328: (ww, Pw, Uw) => {
    var Fw = Uw(8332);
    ww.exports = function(ww) {
      var Pw = Fw(this, ww).delete(ww);
      return this.size -= Pw ? 1 : 0, Pw
    }
  },
  8349: (ww, Pw, Uw) => {
    var Fw = Uw(8332);
    ww.exports = function(ww) {
      return Fw(this, ww).get(ww)
    }
  },
  8355: (ww, Pw, Uw) => {
    var Fw = Uw(8332);
    ww.exports = function(ww) {
      return Fw(this, ww).has(ww)
    }
  },
  8364: (ww, Pw, Uw) => {
    var Fw = Uw(8332);
    ww.exports = function(ww, Pw) {
      var Uw = Fw(this, ww),
        Dw = Uw.size;
      return Uw.set(ww, Pw), this.size += Uw.size == Dw ? 0 : 1, this
    }
  },
  8622: ww => {
    ww.exports = function(ww) {
      var Pw = -1,
        Uw = Array(ww.size);
      return ww.forEach((function(ww, Fw) {
        Uw[++Pw] = [Fw, ww]
      })), Uw
    }
  },
  8753: ww => {
    ww.exports = function(ww, Pw) {
      return function(Uw) {
        return null != Uw && (Uw[ww] === Pw && (void 0 !== Pw || ww in Object(Uw)))
      }
    }
  },
  8201: (ww, Pw, Uw) => {
    var Fw = Uw(8206);
    ww.exports = function(ww) {
      var Pw = Fw(ww, (function(ww) {
          return 500 === Uw.size && Uw.clear(), ww
        })),
        Uw = Pw.cache;
      return Pw
    }
  },
  8227: (ww, Pw, Uw) => {
    var Fw = Uw(8230)(Object, "create");
    ww.exports = Fw
  },
  8713: (ww, Pw, Uw) => {
    var Fw = Uw(8716)(Object.keys, Object);
    ww.exports = Fw
  },
  8698: (ww, Pw, Uw) => {
    ww = Uw.nmd(ww);
    var Fw = Uw(8079),
      Dw = Pw && !Pw.nodeType && Pw,
      uw = Dw && ww && !ww.nodeType && ww,
      jw = uw && uw.exports === Dw && Fw.process,
      pw = function() {
        try {
          var ww = uw && uw.require && uw.require("util").types;
          return ww || jw && jw.binding && jw.binding("util")
        } catch (Pw) {}
      }();
    ww.exports = pw
  },
  8130: ww => {
    var Pw = Object.prototype.toString;
    ww.exports = function(ww) {
      return Pw.call(ww)
    }
  },
  8716: ww => {
    ww.exports = function(ww, Pw) {
      return function(Uw) {
        return ww(Pw(Uw))
      }
    }
  },
  8852: (ww, Pw, Uw) => {
    var Fw = Uw(8861),
      Dw = Math.max;
    ww.exports = function(ww, Pw, Uw) {
      return Pw = Dw(void 0 === Pw ? ww.length - 1 : Pw, 0),
        function() {
          for (var uw = arguments, jw = -1, pw = Dw(uw.length - Pw, 0), ow = Array(pw); ++jw < pw;) ow[jw] = uw[Pw + jw];
          jw = -1;
          for (var Lw = Array(Pw + 1); ++jw < Pw;) Lw[jw] = uw[jw];
          return Lw[Pw] = Uw(ow), Fw(ww, this, Lw)
        }
    }
  },
  8077: (ww, Pw, Uw) => {
    var Fw = Uw(8079),
      Dw = "object" == typeof self && self && self.Object === Object && self,
      uw = Fw || Dw || Function("return this")();
    ww.exports = uw
  },
  8585: ww => {
    ww.exports = function(ww) {
      return this.__data__.set(ww, "__lodash_hash_undefined__"), this
    }
  },
  8593: ww => {
    ww.exports = function(ww) {
      return this.__data__.has(ww)
    }
  },
  8626: ww => {
    ww.exports = function(ww) {
      var Pw = -1,
        Uw = Array(ww.size);
      return ww.forEach((function(ww) {
        Uw[++Pw] = ww
      })), Uw
    }
  },
  8868: (ww, Pw, Uw) => {
    var Fw = Uw(8872),
      Dw = Uw(8889)(Fw);
    ww.exports = Dw
  },
  8889: ww => {
    var Pw = Date.now;
    ww.exports = function(ww) {
      var Uw = 0,
        Fw = 0;
      return function() {
        var Dw = Pw(),
          uw = 16 - (Dw - Fw);
        if (Fw = Dw, uw > 0) {
          if (++Uw >= 800) return arguments[0]
        } else Uw = 0;
        return ww.apply(void 0, arguments)
      }
    }
  },
  8543: (ww, Pw, Uw) => {
    var Fw = Uw(8283);
    ww.exports = function() {
      this.__data__ = new Fw, this.size = 0
    }
  },
  8546: ww => {
    ww.exports = function(ww) {
      var Pw = this.__data__,
        Uw = Pw.delete(ww);
      return this.size = Pw.size, Uw
    }
  },
  8552: ww => {
    ww.exports = function(ww) {
      return this.__data__.get(ww)
    }
  },
  8555: ww => {
    ww.exports = function(ww) {
      return this.__data__.has(ww)
    }
  },
  8557: (ww, Pw, Uw) => {
    var Fw = Uw(8283),
      Dw = Uw(8322),
      uw = Uw(8212);
    ww.exports = function(ww, Pw) {
      var Uw = this.__data__;
      if (Uw instanceof Fw) {
        var jw = Uw.__data__;
        if (!Dw || jw.length < 199) return jw.push([ww, Pw]), this.size = ++Uw.size, this;
        Uw = this.__data__ = new uw(jw)
      }
      return Uw.set(ww, Pw), this.size = Uw.size, this
    }
  },
  8966: ww => {
    ww.exports = function(ww, Pw, Uw) {
      for (var Fw = Uw - 1, Dw = ww.length; ++Fw < Dw;)
        if (ww[Fw] === Pw) return Fw;
      return -1
    }
  },
  9022: (ww, Pw, Uw) => {
    var Fw = Uw(9025),
      Dw = Uw(9018),
      uw = Uw(9028);
    ww.exports = function(ww) {
      return Dw(ww) ? uw(ww) : Fw(ww)
    }
  },
  8195: (ww, Pw, Uw) => {
    var Fw = Uw(8201),
      Dw = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      uw = /\\(\\)?/g,
      jw = Fw((function(ww) {
        var Pw = [];
        return 46 === ww.charCodeAt(0) && Pw.push(""), ww.replace(Dw, (function(ww, Uw, Fw, Dw) {
          Pw.push(Fw ? Dw.replace(uw, "$1") : Uw || ww)
        })), Pw
      }));
    ww.exports = jw
  },
  8388: (ww, Pw, Uw) => {
    var Fw = Uw(8108);
    ww.exports = function(ww) {
      if ("string" == typeof ww || Fw(ww)) return ww;
      var Pw = ww + "";
      return "0" == Pw && 1 / ww == -1 / 0 ? "-0" : Pw
    }
  },
  8254: ww => {
    var Pw = Function.prototype.toString;
    ww.exports = function(ww) {
      if (null != ww) {
        try {
          return Pw.call(ww)
        } catch (Uw) {}
        try {
          return ww + ""
        } catch (Uw) {}
      }
      return ""
    }
  },
  8099: ww => {
    var Pw = /\s/;
    ww.exports = function(ww) {
      for (var Uw = ww.length; Uw-- && Pw.test(ww.charAt(Uw)););
      return Uw
    }
  },
  9028: ww => {
    var Pw = "\\ud800-\\udfff",
      Uw = "[" + Pw + "]",
      Fw = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      Dw = "\\ud83c[\\udffb-\\udfff]",
      uw = "[^" + Pw + "]",
      jw = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      pw = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      ow = "(?:" + Fw + "|" + Dw + ")" + "?",
      Lw = "[\\ufe0e\\ufe0f]?",
      Kw = Lw + ow + ("(?:\\u200d(?:" + [uw, jw, pw].join("|") + ")" + Lw + ow + ")*"),
      tw = "(?:" + [uw + Fw + "?", Fw, jw, pw, Uw].join("|") + ")",
      ew = RegExp(Dw + "(?=" + Dw + ")|" + tw + Kw, "g");
    ww.exports = function(ww) {
      return ww.match(ew) || []
    }
  },
  8879: ww => {
    ww.exports = function(ww) {
      return function() {
        return ww
      }
    }
  },
  8062: (ww, Pw, Uw) => {
    var Fw = Uw(8064),
      Dw = Uw(8068),
      uw = Uw(8083),
      jw = Math.max,
      pw = Math.min;
    ww.exports = function(ww, Pw, Uw) {
      var ow, Lw, Kw, tw, ew, Qw, hw = 0,
        Ew = !1,
        Zw = !1,
        gw = !0;
      if ("function" != typeof ww) throw new TypeError("Expected a function");

      function Ww(Pw) {
        var Uw = ow,
          Fw = Lw;
        return ow = Lw = void 0, hw = Pw, tw = ww.apply(Fw, Uw)
      }

      function nw(ww) {
        var Uw = ww - Qw;
        return void 0 === Qw || Uw >= Pw || Uw < 0 || Zw && ww - hw >= Kw
      }

      function sw() {
        var ww = Dw();
        if (nw(ww)) return aw(ww);
        ew = setTimeout(sw, function(ww) {
          var Uw = Pw - (ww - Qw);
          return Zw ? pw(Uw, Kw - (ww - hw)) : Uw
        }(ww))
      }

      function aw(ww) {
        return ew = void 0, gw && ow ? Ww(ww) : (ow = Lw = void 0, tw)
      }

      function Aw() {
        var ww = Dw(),
          Uw = nw(ww);
        if (ow = arguments, Lw = this, Qw = ww, Uw) {
          if (void 0 === ew) return function(ww) {
            return hw = ww, ew = setTimeout(sw, Pw), Ew ? Ww(ww) : tw
          }(Qw);
          if (Zw) return clearTimeout(ew), ew = setTimeout(sw, Pw), Ww(Qw)
        }
        return void 0 === ew && (ew = setTimeout(sw, Pw)), tw
      }
      return Pw = uw(Pw) || 0, Fw(Uw) && (Ew = !!Uw.leading, Kw = (Zw = "maxWait" in Uw) ? jw(uw(Uw.maxWait) || 0, Pw) : Kw, gw = "trailing" in Uw ? !!Uw.trailing : gw), Aw.cancel = function() {
        void 0 !== ew && clearTimeout(ew), hw = 0, ow = Qw = Lw = ew = void 0
      }, Aw.flush = function() {
        return void 0 === ew ? tw : aw(Dw())
      }, Aw
    }
  },
  8299: ww => {
    ww.exports = function(ww, Pw) {
      return ww === Pw || ww !== ww && Pw !== Pw
    }
  },
  9166: (ww, Pw, Uw) => {
    var Fw = Uw(9173),
      Dw = Uw(9176),
      uw = Uw(8519),
      jw = Uw(8149),
      pw = Uw(8448);
    ww.exports = function(ww, Pw, Uw) {
      var ow = jw(ww) ? Fw : Dw;
      return Uw && pw(ww, Pw, Uw) && (Pw = void 0), ow(ww, uw(Pw, 3))
    }
  },
  9249: (ww, Pw, Uw) => {
    var Fw = Uw(9252)(Uw(9254));
    ww.exports = Fw
  },
  9254: (ww, Pw, Uw) => {
    var Fw = Uw(8956),
      Dw = Uw(8519),
      uw = Uw(9257),
      jw = Math.max;
    ww.exports = function(ww, Pw, Uw) {
      var pw = null == ww ? 0 : ww.length;
      if (!pw) return -1;
      var ow = null == Uw ? 0 : uw(Uw);
      return ow < 0 && (ow = jw(pw + ow, 0)), Fw(ww, Dw(Pw, 3), ow)
    }
  },
  9104: (ww, Pw, Uw) => {
    var Fw = Uw(8486),
      Dw = Uw(9109);
    ww.exports = function(ww, Pw) {
      return Fw(Dw(ww, Pw), 1)
    }
  },
  8171: (ww, Pw, Uw) => {
    var Fw = Uw(8176);
    ww.exports = function(ww, Pw, Uw) {
      var Dw = null == ww ? void 0 : Fw(ww, Pw);
      return void 0 === Dw ? Uw : Dw
    }
  },
  8766: (ww, Pw, Uw) => {
    var Fw = Uw(8769),
      Dw = Uw(8774);
    ww.exports = function(ww, Pw) {
      return null != ww && Dw(ww, Pw, Fw)
    }
  },
  8777: ww => {
    ww.exports = function(ww) {
      return ww
    }
  },
  8503: (ww, Pw, Uw) => {
    var Fw = Uw(8509),
      Dw = Uw(8137),
      uw = Object.prototype,
      jw = uw.hasOwnProperty,
      pw = uw.propertyIsEnumerable,
      ow = Fw(function() {
        return arguments
      }()) ? Fw : function(ww) {
        return Dw(ww) && jw.call(ww, "callee") && !pw.call(ww, "callee")
      };
    ww.exports = ow
  },
  8149: ww => {
    var Pw = Array.isArray;
    ww.exports = Pw
  },
  8456: (ww, Pw, Uw) => {
    var Fw = Uw(8243),
      Dw = Uw(8464);
    ww.exports = function(ww) {
      return null != ww && Dw(ww.length) && !Fw(ww)
    }
  },
  9220: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8137);
    ww.exports = function(ww) {
      return !0 === ww || !1 === ww || Dw(ww) && "[object Boolean]" == Fw(ww)
    }
  },
  8676: (ww, Pw, Uw) => {
    ww = Uw.nmd(ww);
    var Fw = Uw(8077),
      Dw = Uw(8679),
      uw = Pw && !Pw.nodeType && Pw,
      jw = uw && ww && !ww.nodeType && ww,
      pw = jw && jw.exports === uw ? Fw.tt : void 0,
      ow = (pw ? pw.isBuffer : void 0) || Dw;
    ww.exports = ow
  },
  9114: (ww, Pw, Uw) => {
    var Fw = Uw(8562);
    ww.exports = function(ww, Pw) {
      return Fw(ww, Pw)
    }
  },
  8243: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8064);
    ww.exports = function(ww) {
      if (!Dw(ww)) return !1;
      var Pw = Fw(ww);
      return "[object Function]" == Pw || "[object GeneratorFunction]" == Pw || "[object AsyncFunction]" == Pw || "[object Proxy]" == Pw
    }
  },
  8464: ww => {
    ww.exports = function(ww) {
      return "number" == typeof ww && ww > -1 && ww % 1 == 0 && ww <= 9007199254740991
    }
  },
  8158: (ww, Pw, Uw) => {
    var Fw = Uw(8164);
    ww.exports = function(ww) {
      return Fw(ww) && ww != +ww
    }
  },
  8390: ww => {
    ww.exports = function(ww) {
      return null == ww
    }
  },
  8164: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8137);
    ww.exports = function(ww) {
      return "number" == typeof ww || Dw(ww) && "[object Number]" == Fw(ww)
    }
  },
  8064: ww => {
    ww.exports = function(ww) {
      var Pw = typeof ww;
      return null != ww && ("object" == Pw || "function" == Pw)
    }
  },
  8137: ww => {
    ww.exports = function(ww) {
      return null != ww && "object" == typeof ww
    }
  },
  9208: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(9211),
      uw = Uw(8137),
      jw = Function.prototype,
      pw = Object.prototype,
      ow = jw.toString,
      Lw = pw.hasOwnProperty,
      Kw = ow.call(Object);
    ww.exports = function(ww) {
      if (!uw(ww) || "[object Object]" != Fw(ww)) return !1;
      var Pw = Dw(ww);
      if (null === Pw) return !0;
      var Uw = Lw.call(Pw, "constructor") && Pw.constructor;
      return "function" == typeof Uw && Uw instanceof Uw && ow.call(Uw) == Kw
    }
  },
  8147: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8149),
      uw = Uw(8137);
    ww.exports = function(ww) {
      return "string" == typeof ww || !Dw(ww) && uw(ww) && "[object String]" == Fw(ww)
    }
  },
  8108: (ww, Pw, Uw) => {
    var Fw = Uw(8112),
      Dw = Uw(8137);
    ww.exports = function(ww) {
      return "symbol" == typeof ww || Dw(ww) && "[object Symbol]" == Fw(ww)
    }
  },
  8681: (ww, Pw, Uw) => {
    var Fw = Uw(8686),
      Dw = Uw(8694),
      uw = Uw(8698),
      jw = uw && uw.isTypedArray,
      pw = jw ? Dw(jw) : Fw;
    ww.exports = pw
  },
  8668: (ww, Pw, Uw) => {
    var Fw = Uw(8670),
      Dw = Uw(8701),
      uw = Uw(8456);
    ww.exports = function(ww) {
      return uw(ww) ? Fw(ww) : Dw(ww)
    }
  },
  9194: ww => {
    ww.exports = function(ww) {
      var Pw = null == ww ? 0 : ww.length;
      return Pw ? ww[Pw - 1] : void 0
    }
  },
  9109: (ww, Pw, Uw) => {
    var Fw = Uw(8382),
      Dw = Uw(8519),
      uw = Uw(8805),
      jw = Uw(8149);
    ww.exports = function(ww, Pw) {
      return (jw(ww) ? Fw : uw)(ww, Dw(Pw, 3))
    }
  },
  9156: (ww, Pw, Uw) => {
    var Fw = Uw(9164),
      Dw = Uw(8818),
      uw = Uw(8519);
    ww.exports = function(ww, Pw) {
      var Uw = {};
      return Pw = uw(Pw, 3), Dw(ww, (function(ww, Dw, uw) {
        Fw(Uw, Dw, Pw(ww, Dw, uw))
      })), Uw
    }
  },
  9079: (ww, Pw, Uw) => {
    var Fw = Uw(9082),
      Dw = Uw(9088),
      uw = Uw(8777);
    ww.exports = function(ww) {
      return ww && ww.length ? Fw(ww, uw, Dw) : void 0
    }
  },
  8206: (ww, Pw, Uw) => {
    var Fw = Uw(8212);

    function Dw(ww, Pw) {
      if ("function" != typeof ww || null != Pw && "function" != typeof Pw) throw new TypeError("Expected a function");
      var Uw = function() {
        var Fw = arguments,
          Dw = Pw ? Pw.apply(this, Fw) : Fw[0],
          uw = Uw.cache;
        if (uw.has(Dw)) return uw.get(Dw);
        var jw = ww.apply(this, Fw);
        return Uw.cache = uw.set(Dw, jw) || uw, jw
      };
      return Uw.cache = new(Dw.Cache || Fw), Uw
    }
    Dw.Cache = Fw, ww.exports = Dw
  },
  9092: (ww, Pw, Uw) => {
    var Fw = Uw(9082),
      Dw = Uw(9096),
      uw = Uw(8777);
    ww.exports = function(ww) {
      return ww && ww.length ? Fw(ww, uw, Dw) : void 0
    }
  },
  8979: ww => {
    ww.exports = function() {}
  },
  8068: (ww, Pw, Uw) => {
    var Fw = Uw(8077);
    ww.exports = function() {
      return Fw.Date.now()
    }
  },
  8785: (ww, Pw, Uw) => {
    var Fw = Uw(8791),
      Dw = Uw(8797),
      uw = Uw(8189),
      jw = Uw(8388);
    ww.exports = function(ww) {
      return uw(ww) ? Fw(jw(ww)) : Dw(ww)
    }
  },
  8431: (ww, Pw, Uw) => {
    var Fw = Uw(8438)();
    ww.exports = Fw
  },
  9233: (ww, Pw, Uw) => {
    var Fw = Uw(8598),
      Dw = Uw(8519),
      uw = Uw(9235),
      jw = Uw(8149),
      pw = Uw(8448);
    ww.exports = function(ww, Pw, Uw) {
      var ow = jw(ww) ? Fw : uw;
      return Uw && pw(ww, Pw, Uw) && (Pw = void 0), ow(ww, Dw(Pw, 3))
    }
  },
  8478: (ww, Pw, Uw) => {
    var Fw = Uw(8486),
      Dw = Uw(8517),
      uw = Uw(8849),
      jw = Uw(8448),
      pw = uw((function(ww, Pw) {
        if (null == ww) return [];
        var Uw = Pw.length;
        return Uw > 1 && jw(ww, Pw[0], Pw[1]) ? Pw = [] : Uw > 2 && jw(Pw[0], Pw[1], Pw[2]) && (Pw = [Pw[0]]), Dw(ww, Fw(Pw, 1), [])
      }));
    ww.exports = pw
  },
  8662: ww => {
    ww.exports = function() {
      return []
    }
  },
  8679: ww => {
    ww.exports = function() {
      return !1
    }
  },
  8060: (ww, Pw, Uw) => {
    var Fw = Uw(8062),
      Dw = Uw(8064);
    ww.exports = function(ww, Pw, Uw) {
      var uw = !0,
        jw = !0;
      if ("function" != typeof ww) throw new TypeError("Expected a function");
      return Dw(Uw) && (uw = "leading" in Uw ? !!Uw.leading : uw, jw = "trailing" in Uw ? !!Uw.trailing : jw), Fw(ww, Pw, {
        leading: uw,
        maxWait: Pw,
        trailing: jw
      })
    }
  },
  8471: (ww, Pw, Uw) => {
    var Fw = Uw(8083),
      Dw = 1 / 0;
    ww.exports = function(ww) {
      return ww ? (ww = Fw(ww)) === Dw || ww === -1 / 0 ? 17976931348623157e292 * (ww < 0 ? -1 : 1) : ww === ww ? ww : 0 : 0 === ww ? ww : 0
    }
  },
  9257: (ww, Pw, Uw) => {
    var Fw = Uw(8471);
    ww.exports = function(ww) {
      var Pw = Fw(ww),
        Uw = Pw % 1;
      return Pw === Pw ? Uw ? Pw - Uw : Pw : 0
    }
  },
  8083: (ww, Pw, Uw) => {
    var Fw = Uw(8090),
      Dw = Uw(8064),
      uw = Uw(8108),
      jw = /^[-+]0x[0-9a-f]+$/i,
      pw = /^0b[01]+$/i,
      ow = /^0o[0-7]+$/i,
      Lw = parseInt;
    ww.exports = function(ww) {
      if ("number" == typeof ww) return ww;
      if (uw(ww)) return NaN;
      if (Dw(ww)) {
        var Pw = "function" == typeof ww.valueOf ? ww.valueOf() : ww;
        ww = Dw(Pw) ? Pw + "" : Pw
      }
      if ("string" != typeof ww) return 0 === ww ? ww : +ww;
      ww = Fw(ww);
      var Uw = pw.test(ww);
      return Uw || ow.test(ww) ? Lw(ww.slice(2), Uw ? 2 : 8) : jw.test(ww) ? NaN : +ww
    }
  },
  8367: (ww, Pw, Uw) => {
    var Fw = Uw(8375);
    ww.exports = function(ww) {
      return null == ww ? "" : Fw(ww)
    }
  },
  8930: (ww, Pw, Uw) => {
    var Fw = Uw(8519),
      Dw = Uw(8934);
    ww.exports = function(ww, Pw) {
      return ww && ww.length ? Dw(ww, Fw(Pw, 2)) : []
    }
  },
  8991: (ww, Pw, Uw) => {
    var Fw = Uw(8998)("toUpperCase");
    ww.exports = Fw
  },
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9057: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => xP
    });
    var Fw = Uw(76),
      Dw = Uw(7966),
      uw = Uw.n(Dw);
    const {
      getOwnPropertyNames: jw,
      getOwnPropertySymbols: pw
    } = Object, {
      hasOwnProperty: ow
    } = Object.prototype;

    function Lw(ww, Pw) {
      return function(Uw, Fw, Dw) {
        return ww(Uw, Fw, Dw) && Pw(Uw, Fw, Dw)
      }
    }

    function Kw(ww) {
      return function(Pw, Uw, Fw) {
        if (!Pw || !Uw || "object" !== typeof Pw || "object" !== typeof Uw) return ww(Pw, Uw, Fw);
        const {
          cache: Dw
        } = Fw, uw = Dw.get(Pw), jw = Dw.get(Uw);
        if (uw && jw) return uw === Uw && jw === Pw;
        Dw.set(Pw, Uw), Dw.set(Uw, Pw);
        const pw = ww(Pw, Uw, Fw);
        return Dw.delete(Pw), Dw.delete(Uw), pw
      }
    }

    function tw(ww) {
      return jw(ww).concat(pw(ww))
    }
    const ew = Object.hasOwn || ((ww, Pw) => ow.call(ww, Pw));

    function Qw(ww, Pw) {
      return ww === Pw || !ww && !Pw && ww !== ww && Pw !== Pw
    }
    const {
      getOwnPropertyDescriptor: hw,
      keys: Ew
    } = Object;

    function Zw(ww, Pw) {
      return ww.byteLength === Pw.byteLength && fw(new Uint8Array(ww), new Uint8Array(Pw))
    }

    function gw(ww, Pw, Uw) {
      let Fw = ww.length;
      if (Pw.length !== Fw) return !1;
      for (; Fw-- > 0;)
        if (!Uw.equals(ww[Fw], Pw[Fw], Fw, Fw, ww, Pw, Uw)) return !1;
      return !0
    }

    function Ww(ww, Pw) {
      return ww.byteLength === Pw.byteLength && fw(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength), new Uint8Array(Pw.buffer, Pw.byteOffset, Pw.byteLength))
    }

    function nw(ww, Pw) {
      return Qw(ww.getTime(), Pw.getTime())
    }

    function sw(ww, Pw) {
      return ww.name === Pw.name && ww.message === Pw.message && ww.cause === Pw.cause && ww.stack === Pw.stack
    }

    function aw(ww, Pw) {
      return ww === Pw
    }

    function Aw(ww, Pw, Uw) {
      const Fw = ww.size;
      if (Fw !== Pw.size) return !1;
      if (!Fw) return !0;
      const Dw = new Array(Fw),
        uw = ww.entries();
      let jw, pw, ow = 0;
      for (;
        (jw = uw.next()) && !jw.done;) {
        const Fw = Pw.entries();
        let uw = !1,
          Lw = 0;
        for (;
          (pw = Fw.next()) && !pw.done;) {
          if (Dw[Lw]) {
            Lw++;
            continue
          }
          const Fw = jw.value,
            Kw = pw.value;
          if (Uw.equals(Fw[0], Kw[0], ow, Lw, ww, Pw, Uw) && Uw.equals(Fw[1], Kw[1], Fw[0], Kw[0], ww, Pw, Uw)) {
            uw = Dw[Lw] = !0;
            break
          }
          Lw++
        }
        if (!uw) return !1;
        ow++
      }
      return !0
    }
    const lw = Qw;

    function dw(ww, Pw, Uw) {
      const Fw = Ew(ww);
      let Dw = Fw.length;
      if (Ew(Pw).length !== Dw) return !1;
      for (; Dw-- > 0;)
        if (!zw(ww, Pw, Uw, Fw[Dw])) return !1;
      return !0
    }

    function Hw(ww, Pw, Uw) {
      const Fw = tw(ww);
      let Dw, uw, jw, pw = Fw.length;
      if (tw(Pw).length !== pw) return !1;
      for (; pw-- > 0;) {
        if (Dw = Fw[pw], !zw(ww, Pw, Uw, Dw)) return !1;
        if (uw = hw(ww, Dw), jw = hw(Pw, Dw), (uw || jw) && (!uw || !jw || uw.configurable !== jw.configurable || uw.enumerable !== jw.enumerable || uw.writable !== jw.writable)) return !1
      }
      return !0
    }

    function qw(ww, Pw) {
      return Qw(ww.valueOf(), Pw.valueOf())
    }

    function Mw(ww, Pw) {
      return ww.source === Pw.source && ww.flags === Pw.flags
    }

    function mw(ww, Pw, Uw) {
      const Fw = ww.size;
      if (Fw !== Pw.size) return !1;
      if (!Fw) return !0;
      const Dw = new Array(Fw),
        uw = ww.values();
      let jw, pw;
      for (;
        (jw = uw.next()) && !jw.done;) {
        const Fw = Pw.values();
        let uw = !1,
          ow = 0;
        for (;
          (pw = Fw.next()) && !pw.done;) {
          if (!Dw[ow] && Uw.equals(jw.value, pw.value, jw.value, pw.value, ww, Pw, Uw)) {
            uw = Dw[ow] = !0;
            break
          }
          ow++
        }
        if (!uw) return !1
      }
      return !0
    }

    function fw(ww, Pw) {
      let Uw = ww.byteLength;
      if (Pw.byteLength !== Uw || ww.byteOffset !== Pw.byteOffset) return !1;
      for (; Uw-- > 0;)
        if (ww[Uw] !== Pw[Uw]) return !1;
      return !0
    }

    function Bw(ww, Pw) {
      return ww.hostname === Pw.hostname && ww.pathname === Pw.pathname && ww.protocol === Pw.protocol && ww.port === Pw.port && ww.hash === Pw.hash && ww.username === Pw.username && ww.password === Pw.password
    }

    function zw(ww, Pw, Uw, Fw) {
      return !("_owner" !== Fw && "__o" !== Fw && "__v" !== Fw || !ww.$$typeof && !Pw.$$typeof) || ew(Pw, Fw) && Uw.equals(ww[Fw], Pw[Fw], Fw, Fw, ww, Pw, Uw)
    }
    const Yw = {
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
      Sw = Object.prototype.toString;

    function iw(ww) {
      let {
        areArrayBuffersEqual: Pw,
        areArraysEqual: Uw,
        areDataViewsEqual: Fw,
        areDatesEqual: Dw,
        areErrorsEqual: uw,
        areFunctionsEqual: jw,
        areMapsEqual: pw,
        areNumbersEqual: ow,
        areObjectsEqual: Lw,
        arePrimitiveWrappersEqual: Kw,
        areRegExpsEqual: tw,
        areSetsEqual: ew,
        areTypedArraysEqual: Qw,
        areUrlsEqual: hw,
        unknownTagComparators: Ew
      } = ww;
      return function(ww, Zw, gw) {
        if (ww === Zw) return !0;
        if (null == ww || null == Zw) return !1;
        const Ww = typeof ww;
        if (Ww !== typeof Zw) return !1;
        if ("object" !== Ww) return "number" === Ww ? ow(ww, Zw, gw) : "function" === Ww && jw(ww, Zw, gw);
        const nw = ww.constructor;
        if (nw !== Zw.constructor) return !1;
        if (nw === Object) return Lw(ww, Zw, gw);
        if (Array.isArray(ww)) return Uw(ww, Zw, gw);
        if (nw === Date) return Dw(ww, Zw, gw);
        if (nw === RegExp) return tw(ww, Zw, gw);
        if (nw === Map) return pw(ww, Zw, gw);
        if (nw === Set) return ew(ww, Zw, gw);
        const sw = Sw.call(ww);
        if ("[object Date]" === sw) return Dw(ww, Zw, gw);
        if ("[object RegExp]" === sw) return tw(ww, Zw, gw);
        if ("[object Map]" === sw) return pw(ww, Zw, gw);
        if ("[object Set]" === sw) return ew(ww, Zw, gw);
        if ("[object Object]" === sw) return "function" !== typeof ww.then && "function" !== typeof Zw.then && Lw(ww, Zw, gw);
        if ("[object URL]" === sw) return hw(ww, Zw, gw);
        if ("[object Error]" === sw) return uw(ww, Zw, gw);
        if ("[object Arguments]" === sw) return Lw(ww, Zw, gw);
        if (Yw[sw]) return Qw(ww, Zw, gw);
        if ("[object ArrayBuffer]" === sw) return Pw(ww, Zw, gw);
        if ("[object DataView]" === sw) return Fw(ww, Zw, gw);
        if ("[object Boolean]" === sw || "[object Number]" === sw || "[object String]" === sw) return Kw(ww, Zw, gw);
        if (Ew) {
          let Pw = Ew[sw];
          if (!Pw) {
            const Uw = null != (aw = ww) ? aw[Symbol.toStringTag] : void 0;
            Uw && (Pw = Ew[Uw])
          }
          if (Pw) return Pw(ww, Zw, gw)
        }
        var aw;
        return !1
      }
    }
    const kw = xw();
    xw({
      strict: !0
    }), xw({
      circular: !0
    }), xw({
      circular: !0,
      strict: !0
    }), xw({
      createInternalComparator: () => Qw
    }), xw({
      strict: !0,
      createInternalComparator: () => Qw
    }), xw({
      circular: !0,
      createInternalComparator: () => Qw
    }), xw({
      circular: !0,
      createInternalComparator: () => Qw,
      strict: !0
    });

    function xw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: Pw = !1,
        createInternalComparator: Uw,
        createState: Fw,
        strict: Dw = !1
      } = ww, uw = function(ww) {
        let {
          circular: Pw,
          createCustomConfig: Uw,
          strict: Fw
        } = ww, Dw = {
          areArrayBuffersEqual: Zw,
          areArraysEqual: Fw ? Hw : gw,
          areDataViewsEqual: Ww,
          areDatesEqual: nw,
          areErrorsEqual: sw,
          areFunctionsEqual: aw,
          areMapsEqual: Fw ? Lw(Aw, Hw) : Aw,
          areNumbersEqual: lw,
          areObjectsEqual: Fw ? Hw : dw,
          arePrimitiveWrappersEqual: qw,
          areRegExpsEqual: Mw,
          areSetsEqual: Fw ? Lw(mw, Hw) : mw,
          areTypedArraysEqual: Fw ? Lw(fw, Hw) : fw,
          areUrlsEqual: Bw,
          unknownTagComparators: void 0
        };
        if (Uw && (Dw = Object.assign({}, Dw, Uw(Dw))), Pw) {
          const ww = Kw(Dw.areArraysEqual),
            Pw = Kw(Dw.areMapsEqual),
            Uw = Kw(Dw.areObjectsEqual),
            Fw = Kw(Dw.areSetsEqual);
          Dw = Object.assign({}, Dw, {
            areArraysEqual: ww,
            areMapsEqual: Pw,
            areObjectsEqual: Uw,
            areSetsEqual: Fw
          })
        }
        return Dw
      }(ww), jw = iw(uw);
      var pw;
      return function(ww) {
        let {
          circular: Pw,
          comparator: Uw,
          createState: Fw,
          equals: Dw,
          strict: uw
        } = ww;
        if (Fw) return function(ww, jw) {
          const {
            cache: pw = (Pw ? new WeakMap : void 0),
            meta: ow
          } = Fw();
          return Uw(ww, jw, {
            cache: pw,
            equals: Dw,
            meta: ow,
            strict: uw
          })
        };
        if (Pw) return function(ww, Pw) {
          return Uw(ww, Pw, {
            cache: new WeakMap,
            equals: Dw,
            meta: void 0,
            strict: uw
          })
        };
        const jw = {
          cache: void 0,
          equals: Dw,
          meta: void 0,
          strict: uw
        };
        return function(ww, Pw) {
          return Uw(ww, Pw, jw)
        }
      }({
        circular: Pw,
        comparator: jw,
        createState: Fw,
        equals: Uw ? Uw(jw) : (pw = jw, function(ww, Pw, Uw, Fw, Dw, uw, jw) {
          return pw(ww, Pw, jw)
        }),
        strict: Dw
      })
    }

    function Gw(ww) {
      var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Uw = -1;
      requestAnimationFrame((function Fw(Dw) {
        Uw < 0 && (Uw = Dw), Dw - Uw > Pw ? (ww(Dw), Uw = -1) : function(ww) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ww)
        }(Fw)
      }))
    }

    function vw(ww) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, vw(ww)
    }

    function Cw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return yw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return yw(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function Rw() {
      var ww = function() {
          return null
        },
        Pw = !1,
        Uw = function Uw(Fw) {
          if (!Pw) {
            if (Array.isArray(Fw)) {
              if (!Fw.length) return;
              var Dw = Cw(Fw),
                uw = Dw[0],
                jw = Dw.slice(1);
              return "number" === typeof uw ? void Gw(Uw.bind(null, jw), uw) : (Uw(uw), void Gw(Uw.bind(null, jw)))
            }
            "object" === vw(Fw) && ww(Fw), "function" === typeof Fw && Fw()
          }
        };
      return {
        stop: function() {
          Pw = !0
        },
        start: function(ww) {
          Pw = !1, Uw(ww)
        },
        subscribe: function(Pw) {
          return ww = Pw,
            function() {
              ww = function() {
                return null
              }
            }
        }
      }
    }

    function Ow(ww) {
      return Ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ow(ww)
    }

    function Tw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Jw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Tw(Object(Uw), !0).forEach((function(Pw) {
          Vw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Tw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Vw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" !== Ow(ww) || null === ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" !== Ow(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" === Ow(Pw) ? Pw : String(Pw)
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var rw = function(ww) {
        return ww
      },
      Iw = function(ww, Pw) {
        return Object.keys(Pw).reduce((function(Uw, Fw) {
          return Jw(Jw({}, Uw), {}, Vw({}, Fw, ww(Fw, Pw[Fw])))
        }), {})
      },
      Xw = function(ww, Pw, Uw) {
        return ww.map((function(ww) {
          return "".concat((Fw = ww, Fw.replace(/([A-Z])/g, (function(ww) {
            return "-".concat(ww.toLowerCase())
          }))), " ").concat(Pw, "ms ").concat(Uw);
          var Fw
        })).join(",")
      };

    function Nw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || wP(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return PP(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || wP(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wP(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return PP(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? PP(ww, Pw) : void 0
      }
    }

    function PP(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var UP = 1e-4,
      FP = function(ww, Pw) {
        return [0, 3 * ww, 3 * Pw - 6 * ww, 3 * ww - 3 * Pw + 1]
      },
      DP = function(ww, Pw) {
        return ww.map((function(ww, Uw) {
          return ww * Math.pow(Pw, Uw)
        })).reduce((function(ww, Pw) {
          return ww + Pw
        }))
      },
      uP = function(ww, Pw) {
        return function(Uw) {
          var Fw = FP(ww, Pw);
          return DP(Fw, Uw)
        }
      },
      jP = function() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        var Fw = Pw[0],
          Dw = Pw[1],
          uw = Pw[2],
          jw = Pw[3];
        if (1 === Pw.length) switch (Pw[0]) {
          case "linear":
            Fw = 0, Dw = 0, uw = 1, jw = 1;
            break;
          case "ease":
            Fw = .25, Dw = .1, uw = .25, jw = 1;
            break;
          case "ease-in":
            Fw = .42, Dw = 0, uw = 1, jw = 1;
            break;
          case "ease-out":
            Fw = .42, Dw = 0, uw = .58, jw = 1;
            break;
          case "ease-in-out":
            Fw = 0, Dw = 0, uw = .58, jw = 1;
            break;
          default:
            var pw = Pw[0].split("(");
            if ("cubic-bezier" === pw[0] && 4 === pw[1].split(")")[0].split(",").length) {
              var ow = Nw(pw[1].split(")")[0].split(",").map((function(ww) {
                return parseFloat(ww)
              })), 4);
              Fw = ow[0], Dw = ow[1], uw = ow[2], jw = ow[3]
            }
        } [Fw, uw, Dw, jw].every((function(ww) {
          return "number" === typeof ww && ww >= 0 && ww <= 1
        }));
        var Lw, Kw, tw = uP(Fw, uw),
          ew = uP(Dw, jw),
          Qw = (Lw = Fw, Kw = uw, function(ww) {
            var Pw = FP(Lw, Kw),
              Uw = [].concat(bw(Pw.map((function(ww, Pw) {
                return ww * Pw
              })).slice(1)), [0]);
            return DP(Uw, ww)
          }),
          hw = function(ww) {
            for (var Pw, Uw = ww > 1 ? 1 : ww, Fw = Uw, Dw = 0; Dw < 8; ++Dw) {
              var uw = tw(Fw) - Uw,
                jw = Qw(Fw);
              if (Math.abs(uw - Uw) < UP || jw < UP) return ew(Fw);
              Fw = (Pw = Fw - uw / jw) > 1 ? 1 : Pw < 0 ? 0 : Pw
            }
            return ew(Fw)
          };
        return hw.isStepper = !1, hw
      },
      pP = function() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        var Fw = Pw[0];
        if ("string" === typeof Fw) switch (Fw) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return jP(Fw);
          case "spring":
            return function() {
              var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                Pw = ww.stiff,
                Uw = void 0 === Pw ? 100 : Pw,
                Fw = ww.damping,
                Dw = void 0 === Fw ? 8 : Fw,
                uw = ww.dt,
                jw = void 0 === uw ? 17 : uw,
                pw = function(ww, Pw, Fw) {
                  var uw = Fw + (-(ww - Pw) * Uw - Fw * Dw) * jw / 1e3,
                    pw = Fw * jw / 1e3 + ww;
                  return Math.abs(pw - Pw) < UP && Math.abs(uw) < UP ? [Pw, 0] : [pw, uw]
                };
              return pw.isStepper = !0, pw.dt = jw, pw
            }();
          default:
            if ("cubic-bezier" === Fw.split("(")[0]) return jP(Fw)
        }
        return "function" === typeof Fw ? Fw : null
      };

    function oP(ww) {
      return oP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, oP(ww)
    }

    function LP(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return EP(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || hP(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function tP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? KP(Object(Uw), !0).forEach((function(Pw) {
          eP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : KP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function eP(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" !== oP(ww) || null === ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" !== oP(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" === oP(Pw) ? Pw : String(Pw)
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function QP(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || hP(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hP(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return EP(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? EP(ww, Pw) : void 0
      }
    }

    function EP(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var ZP = function(ww, Pw, Uw) {
        return ww + (Pw - ww) * Uw
      },
      gP = function(ww) {
        return ww.from !== ww.to
      },
      WP = function ww(Pw, Uw, Fw) {
        var Dw = Iw((function(ww, Uw) {
          if (gP(Uw)) {
            var Fw = QP(Pw(Uw.from, Uw.to, Uw.jZ), 2),
              Dw = Fw[0],
              uw = Fw[1];
            return tP(tP({}, Uw), {}, {
              from: Dw,
              jZ: uw
            })
          }
          return Uw
        }), Uw);
        return Fw < 1 ? Iw((function(ww, Pw) {
          return gP(Pw) ? tP(tP({}, Pw), {}, {
            jZ: ZP(Pw.jZ, Dw[ww].jZ, Fw),
            from: ZP(Pw.from, Dw[ww].from, Fw)
          }) : Pw
        }), Uw) : ww(Pw, Dw, Fw - 1)
      };
    const nP = function(ww, Pw, Uw, Fw, Dw) {
      var uw, jw, pw, ow, Lw = (uw = ww, jw = Pw, [Object.keys(uw), Object.keys(jw)].reduce((function(ww, Pw) {
          return ww.filter((function(ww) {
            return Pw.includes(ww)
          }))
        }))),
        Kw = Lw.reduce((function(Uw, Fw) {
          return tP(tP({}, Uw), {}, eP({}, Fw, [ww[Fw], Pw[Fw]]))
        }), {}),
        tw = Lw.reduce((function(Uw, Fw) {
          return tP(tP({}, Uw), {}, eP({}, Fw, {
            from: ww[Fw],
            jZ: 0,
            to: Pw[Fw]
          }))
        }), {}),
        ew = -1,
        Qw = function() {
          return null
        };
      return Qw = Uw.isStepper ? function(Fw) {
          pw || (pw = Fw);
          var uw = (Fw - pw) / Uw.dt;
          tw = WP(Uw, tw, uw), Dw(tP(tP(tP({}, ww), Pw), Iw((function(ww, Pw) {
            return Pw.from
          }), tw))), pw = Fw, Object.values(tw).filter(gP).length && (ew = requestAnimationFrame(Qw))
        } : function(uw) {
          ow || (ow = uw);
          var jw = (uw - ow) / Fw,
            pw = Iw((function(ww, Pw) {
              return ZP.apply(void 0, LP(Pw).concat([Uw(jw)]))
            }), Kw);
          if (Dw(tP(tP(tP({}, ww), Pw), pw)), jw < 1) ew = requestAnimationFrame(Qw);
          else {
            var Lw = Iw((function(ww, Pw) {
              return ZP.apply(void 0, LP(Pw).concat([Uw(1)]))
            }), Kw);
            Dw(tP(tP(tP({}, ww), Pw), Lw))
          }
        },
        function() {
          return requestAnimationFrame(Qw),
            function() {
              cancelAnimationFrame(ew)
            }
        }
    };

    function sP(ww) {
      return sP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sP(ww)
    }
    var aP = ["children", "zt", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function AP(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw, Fw, Dw = {},
          uw = Object.keys(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || (Dw[Uw] = ww[Uw]);
        return Dw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function lP(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return dP(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return dP(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return dP(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dP(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function HP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function qP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? HP(Object(Uw), !0).forEach((function(Pw) {
          MP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : HP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function MP(ww, Pw, Uw) {
      return (Pw = fP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function mP(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, fP(Fw.key), Fw)
      }
    }

    function fP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" !== sP(ww) || null === ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" !== sP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" === sP(Pw) ? Pw : String(Pw)
    }

    function BP(ww, Pw) {
      return BP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, BP(ww, Pw)
    }

    function zP(ww) {
      var Pw = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ww) {
          return !1
        }
      }();
      return function() {
        var Uw, Fw = iP(ww);
        if (Pw) {
          var Dw = iP(this).constructor;
          Uw = Reflect.construct(Fw, arguments, Dw)
        } else Uw = Fw.apply(this, arguments);
        return YP(this, Uw)
      }
    }

    function YP(ww, Pw) {
      if (Pw && ("object" === sP(Pw) || "function" === typeof Pw)) return Pw;
      if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
      return SP(ww)
    }

    function SP(ww) {
      if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ww
    }

    function iP(ww) {
      return iP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, iP(ww)
    }
    var kP = function(ww) {
      ! function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && BP(ww, Pw)
      }(jw, ww);
      var Pw, Uw, Dw, uw = zP(jw);

      function jw(ww, Pw) {
        var Uw;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, jw);
        var Fw = (Uw = uw.call(this, ww, Pw)).props,
          Dw = Fw.isActive,
          pw = Fw.attributeName,
          ow = Fw.from,
          Lw = Fw.to,
          Kw = Fw.steps,
          tw = Fw.children,
          ew = Fw.duration;
        if (Uw.handleStyleChange = Uw.handleStyleChange.bind(SP(Uw)), Uw.changeStyle = Uw.changeStyle.bind(SP(Uw)), !Dw || ew <= 0) return Uw.state = {
          style: {}
        }, "function" === typeof tw && (Uw.state = {
          style: Lw
        }), YP(Uw);
        if (Kw && Kw.length) Uw.state = {
          style: Kw[0].style
        };
        else if (ow) {
          if ("function" === typeof tw) return Uw.state = {
            style: ow
          }, YP(Uw);
          Uw.state = {
            style: pw ? MP({}, pw, ow) : ow
          }
        } else Uw.state = {
          style: {}
        };
        return Uw
      }
      return Pw = jw, (Uw = [{
        key: "componentDidMount",
        value: function() {
          var ww = this.props,
            Pw = ww.isActive,
            Uw = ww.canBegin;
          this.mounted = !0, Pw && Uw && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ww) {
          var Pw = this.props,
            Uw = Pw.isActive,
            Fw = Pw.canBegin,
            Dw = Pw.attributeName,
            uw = Pw.shouldReAnimate,
            jw = Pw.to,
            pw = Pw.from,
            ow = this.state.style;
          if (Fw)
            if (Uw) {
              if (!(kw(ww.to, jw) && ww.canBegin && ww.isActive)) {
                var Lw = !ww.canBegin || !ww.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Kw = Lw || uw ? pw : ww.to;
                if (this.state && ow) {
                  var tw = {
                    style: Dw ? MP({}, Dw, Kw) : Kw
                  };
                  (Dw && ow[Dw] !== Kw || !Dw && ow !== Kw) && this.setState(tw)
                }
                this.runAnimation(qP(qP({}, this.props), {}, {
                  from: Kw,
                  zt: 0
                }))
              }
            } else {
              var ew = {
                style: Dw ? MP({}, Dw, jw) : jw
              };
              this.state && ow && (Dw && ow[Dw] !== jw || !Dw && ow !== jw) && this.setState(ew)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var ww = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), ww && ww()
        }
      }, {
        key: "handleStyleChange",
        value: function(ww) {
          this.changeStyle(ww)
        }
      }, {
        key: "changeStyle",
        value: function(ww) {
          this.mounted && this.setState({
            style: ww
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(ww) {
          var Pw = this,
            Uw = ww.from,
            Fw = ww.to,
            Dw = ww.duration,
            uw = ww.easing,
            jw = ww.zt,
            pw = ww.onAnimationEnd,
            ow = ww.onAnimationStart,
            Lw = nP(Uw, Fw, pP(uw), Dw, this.changeStyle);
          this.manager.start([ow, jw, function() {
            Pw.stopJSAnimation = Lw()
          }, Dw, pw])
        }
      }, {
        key: "runStepAnimation",
        value: function(ww) {
          var Pw = this,
            Uw = ww.steps,
            Fw = ww.zt,
            Dw = ww.onAnimationStart,
            uw = Uw[0],
            jw = uw.style,
            pw = uw.duration,
            ow = void 0 === pw ? 0 : pw;
          return this.manager.start([Dw].concat(lP(Uw.reduce((function(ww, Fw, Dw) {
            if (0 === Dw) return ww;
            var uw = Fw.duration,
              jw = Fw.easing,
              pw = void 0 === jw ? "ease" : jw,
              ow = Fw.style,
              Lw = Fw.properties,
              Kw = Fw.onAnimationEnd,
              tw = Dw > 0 ? Uw[Dw - 1] : Fw,
              ew = Lw || Object.keys(ow);
            if ("function" === typeof pw || "spring" === pw) return [].concat(lP(ww), [Pw.runJSAnimation.bind(Pw, {
              from: tw.style,
              to: ow,
              duration: uw,
              easing: pw
            }), uw]);
            var Qw = Xw(ew, uw, pw),
              hw = qP(qP(qP({}, tw.style), ow), {}, {
                transition: Qw
              });
            return [].concat(lP(ww), [hw, uw, Kw]).filter(rw)
          }), [jw, Math.max(ow, Fw)])), [ww.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ww) {
          this.manager || (this.manager = Rw());
          var Pw = ww.zt,
            Uw = ww.duration,
            Fw = ww.attributeName,
            Dw = ww.to,
            uw = ww.easing,
            jw = ww.onAnimationStart,
            pw = ww.onAnimationEnd,
            ow = ww.steps,
            Lw = ww.children,
            Kw = this.manager;
          if (this.unSubscribe = Kw.subscribe(this.handleStyleChange), "function" !== typeof uw && "function" !== typeof Lw && "spring" !== uw)
            if (ow.length > 1) this.runStepAnimation(ww);
            else {
              var tw = Fw ? MP({}, Fw, Dw) : Dw,
                ew = Xw(Object.keys(tw), Uw, uw);
              Kw.start([jw, Pw, qP(qP({}, tw), {}, {
                transition: ew
              }), Uw, pw])
            }
          else this.runJSAnimation(ww)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            Pw = ww.children,
            Uw = (ww.zt, ww.duration),
            Dw = (ww.attributeName, ww.easing, ww.isActive),
            uw = (ww.steps, ww.from, ww.to, ww.canBegin, ww.onAnimationEnd, ww.shouldReAnimate, ww.onAnimationReStart, AP(ww, aP)),
            jw = Fw.Children.count(Pw),
            pw = this.state.style;
          if ("function" === typeof Pw) return Pw(pw);
          if (!Dw || 0 === jw || Uw <= 0) return Pw;
          var ow = function(ww) {
            var Pw = ww.props,
              Uw = Pw.style,
              Dw = void 0 === Uw ? {} : Uw,
              jw = Pw.className;
            return (0, Fw.cloneElement)(ww, qP(qP({}, uw), {}, {
              style: qP(qP({}, Dw), pw),
              className: jw
            }))
          };
          return 1 === jw ? ow(Fw.Children.only(Pw)) : Fw.createElement("div", null, Fw.Children.map(Pw, (function(ww) {
            return ow(ww)
          })))
        }
      }]) && mP(Pw.prototype, Uw), Dw && mP(Pw, Dw), Object.defineProperty(Pw, "prototype", {
        writable: !1
      }), jw
    }(Fw.PureComponent);
    kP.displayName = "Animate", kP.defaultProps = {
      zt: 0,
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
    }, kP.propTypes = {
      from: uw().oneOfType([uw().object, uw().string]),
      to: uw().oneOfType([uw().object, uw().string]),
      attributeName: uw().string,
      duration: uw().number,
      zt: uw().number,
      easing: uw().oneOfType([uw().string, uw().func]),
      steps: uw().arrayOf(uw().shape({
        duration: uw().number.isRequired,
        style: uw().object.isRequired,
        easing: uw().oneOfType([uw().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), uw().func]),
        properties: uw().arrayOf("string"),
        onAnimationEnd: uw().func
      })),
      children: uw().oneOfType([uw().node, uw().func]),
      isActive: uw().bool,
      canBegin: uw().bool,
      onAnimationEnd: uw().func,
      shouldReAnimate: uw().bool,
      onAnimationStart: uw().func,
      onAnimationReStart: uw().func
    };
    const xP = kP
  },
  9272: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Cw
    });
    var Fw, Dw = Uw(76),
      uw = Uw(8052),
      jw = Uw(9057),
      pw = Uw(8243),
      ow = Uw.n(pw),
      Lw = Uw(9079),
      Kw = Uw.n(Lw),
      tw = Uw(8390),
      ew = Uw.n(tw),
      Qw = Uw(8158),
      hw = Uw.n(Qw),
      Ew = Uw(9114),
      Zw = Uw.n(Ew),
      gw = Uw(9264),
      Ww = Uw(9044),
      nw = Uw(8910),
      sw = Uw(9191),
      aw = Uw(8920),
      Aw = Uw(8143),
      lw = Uw(9064),
      dw = Uw(8405),
      Hw = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      qw = ["key"];

    function Mw(ww) {
      return Mw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Mw(ww)
    }

    function mw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function fw() {
      return fw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, fw.apply(this, arguments)
    }

    function Bw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function zw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Bw(Object(Uw), !0).forEach((function(Pw) {
          Gw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Bw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Yw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, vw(Fw.key), Fw)
      }
    }

    function Sw(ww, Pw, Uw) {
      return Pw = kw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === Mw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, iw() ? Reflect.construct(Pw, Uw || [], kw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function iw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (iw = function() {
        return !!ww
      })()
    }

    function kw(ww) {
      return kw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, kw(ww)
    }

    function xw(ww, Pw) {
      return xw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, xw(ww, Pw)
    }

    function Gw(ww, Pw, Uw) {
      return (Pw = vw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function vw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != Mw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != Mw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Mw(Pw) ? Pw : Pw + ""
    }
    var Cw = function(ww) {
      function Pw() {
        var ww;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw);
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        return Gw(ww = Sw(this, Pw, [].concat(Fw)), "state", {
          isAnimationFinished: !0
        }), Gw(ww, "id", (0, Aw.H)("recharts-area-")), Gw(ww, "handleAnimationEnd", (function() {
          var Pw = ww.props.onAnimationEnd;
          ww.setState({
            isAnimationFinished: !0
          }), ow()(Pw) && Pw()
        })), Gw(ww, "handleAnimationStart", (function() {
          var Pw = ww.props.onAnimationStart;
          ww.setState({
            isAnimationFinished: !1
          }), ow()(Pw) && Pw()
        })), ww
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && xw(ww, Pw)
      }(Pw, ww), Uw = Pw, Fw = [{
        key: "renderDots",
        value: function(ww, Uw, Fw) {
          var uw = this.props.isAnimationActive,
            jw = this.state.isAnimationFinished;
          if (uw && !jw) return null;
          var pw = this.props,
            ow = pw.dot,
            Lw = pw.points,
            Kw = pw.dataKey,
            tw = (0, dw.b)(this.props, !1),
            ew = (0, dw.b)(ow, !0),
            Qw = Lw.map((function(ww, Uw) {
              var Fw = zw(zw(zw({
                key: "dot-".concat(Uw),
                r: 3
              }, tw), ew), {}, {
                index: Uw,
                cx: ww.x,
                cy: ww.y,
                dataKey: Kw,
                value: ww.value,
                payload: ww.payload,
                points: Lw
              });
              return Pw.renderDotItem(ow, Fw)
            })),
            hw = {
              clipPath: ww ? "url(#clipPath-".concat(Uw ? "" : "dots-").concat(Fw, ")") : null
            };
          return Dw.createElement(nw.b, fw({
            className: "recharts-area-dots"
          }, hw), Qw)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ww) {
          var Pw = this.props,
            Uw = Pw.baseLine,
            Fw = Pw.points,
            uw = Pw.strokeWidth,
            jw = Fw[0].x,
            pw = Fw[Fw.length - 1].x,
            ow = ww * Math.abs(jw - pw),
            Lw = Kw()(Fw.map((function(ww) {
              return ww.y || 0
            })));
          return (0, Aw.B)(Uw) && "number" === typeof Uw ? Lw = Math.max(Uw, Lw) : Uw && Array.isArray(Uw) && Uw.length && (Lw = Math.max(Kw()(Uw.map((function(ww) {
            return ww.y || 0
          }))), Lw)), (0, Aw.B)(Lw) ? Dw.createElement("rect", {
            x: jw < pw ? jw : jw - ow,
            y: 0,
            width: ow,
            height: Math.floor(Lw + (uw ? parseInt("".concat(uw), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ww) {
          var Pw = this.props,
            Uw = Pw.baseLine,
            Fw = Pw.points,
            uw = Pw.strokeWidth,
            jw = Fw[0].y,
            pw = Fw[Fw.length - 1].y,
            ow = ww * Math.abs(jw - pw),
            Lw = Kw()(Fw.map((function(ww) {
              return ww.x || 0
            })));
          return (0, Aw.B)(Uw) && "number" === typeof Uw ? Lw = Math.max(Uw, Lw) : Uw && Array.isArray(Uw) && Uw.length && (Lw = Math.max(Kw()(Uw.map((function(ww) {
            return ww.x || 0
          }))), Lw)), (0, Aw.B)(Lw) ? Dw.createElement("rect", {
            x: 0,
            y: jw < pw ? jw : jw - ow,
            width: Lw + (uw ? parseInt("".concat(uw), 10) : 1),
            height: Math.floor(ow)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ww) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ww) : this.renderHorizontalRect(ww)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ww, Pw, Uw, Fw) {
          var uw = this.props,
            jw = uw.layout,
            pw = uw.type,
            ow = uw.stroke,
            Lw = uw.connectNulls,
            Kw = uw.isRange,
            tw = (uw.ref, mw(uw, Hw));
          return Dw.createElement(nw.b, {
            clipPath: Uw ? "url(#clipPath-".concat(Fw, ")") : null
          }, Dw.createElement(gw.d, fw({}, (0, dw.b)(tw, !0), {
            points: ww,
            connectNulls: Lw,
            type: pw,
            baseLine: Pw,
            layout: jw,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== ow && Dw.createElement(gw.d, fw({}, (0, dw.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: jw,
            type: pw,
            connectNulls: Lw,
            fill: "none",
            points: ww
          })), "none" !== ow && Kw && Dw.createElement(gw.d, fw({}, (0, dw.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: jw,
            type: pw,
            connectNulls: Lw,
            fill: "none",
            points: Pw
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ww, Pw) {
          var Uw = this,
            Fw = this.props,
            uw = Fw.points,
            pw = Fw.baseLine,
            ow = Fw.isAnimationActive,
            Lw = Fw.animationBegin,
            Kw = Fw.animationDuration,
            tw = Fw.animationEasing,
            Qw = Fw.animationId,
            Ew = this.state,
            Zw = Ew.prevPoints,
            gw = Ew.prevBaseLine;
          return Dw.createElement(jw.e, {
            zt: Lw,
            duration: Kw,
            isActive: ow,
            easing: tw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Qw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Fw) {
            var jw = Fw.t;
            if (Zw) {
              var ow, Lw = Zw.length / uw.length,
                Kw = uw.map((function(ww, Pw) {
                  var Uw = Math.floor(Pw * Lw);
                  if (Zw[Uw]) {
                    var Fw = Zw[Uw],
                      Dw = (0, Aw.u)(Fw.x, ww.x),
                      uw = (0, Aw.u)(Fw.y, ww.y);
                    return zw(zw({}, ww), {}, {
                      x: Dw(jw),
                      y: uw(jw)
                    })
                  }
                  return ww
                }));
              return ow = (0, Aw.B)(pw) && "number" === typeof pw ? (0, Aw.u)(gw, pw)(jw) : ew()(pw) || hw()(pw) ? (0, Aw.u)(gw, 0)(jw) : pw.map((function(ww, Pw) {
                var Uw = Math.floor(Pw * Lw);
                if (gw[Uw]) {
                  var Fw = gw[Uw],
                    Dw = (0, Aw.u)(Fw.x, ww.x),
                    uw = (0, Aw.u)(Fw.y, ww.y);
                  return zw(zw({}, ww), {}, {
                    x: Dw(jw),
                    y: uw(jw)
                  })
                }
                return ww
              })), Uw.renderAreaStatically(Kw, ow, ww, Pw)
            }
            return Dw.createElement(nw.b, null, Dw.createElement("defs", null, Dw.createElement("clipPath", {
              id: "animationClipPath-".concat(Pw)
            }, Uw.renderClipRect(jw))), Dw.createElement(nw.b, {
              clipPath: "url(#animationClipPath-".concat(Pw, ")")
            }, Uw.renderAreaStatically(uw, pw, ww, Pw)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ww, Pw) {
          var Uw = this.props,
            Fw = Uw.points,
            Dw = Uw.baseLine,
            uw = Uw.isAnimationActive,
            jw = this.state,
            pw = jw.prevPoints,
            ow = jw.prevBaseLine,
            Lw = jw.totalLength;
          return uw && Fw && Fw.length && (!pw && Lw > 0 || !Zw()(pw, Fw) || !Zw()(ow, Dw)) ? this.renderAreaWithAnimation(ww, Pw) : this.renderAreaStatically(Fw, Dw, ww, Pw)
        }
      }, {
        key: "render",
        value: function() {
          var ww, Pw = this.props,
            Uw = Pw.hide,
            Fw = Pw.dot,
            jw = Pw.points,
            pw = Pw.className,
            ow = Pw.top,
            Lw = Pw.left,
            Kw = Pw.xAxis,
            tw = Pw.yAxis,
            Qw = Pw.width,
            hw = Pw.height,
            Ew = Pw.isAnimationActive,
            Zw = Pw.id;
          if (Uw || !jw || !jw.length) return null;
          var gw = this.state.isAnimationFinished,
            Ww = 1 === jw.length,
            aw = (0, uw.e)("recharts-area", pw),
            Aw = Kw && Kw.allowDataOverflow,
            lw = tw && tw.allowDataOverflow,
            Hw = Aw || lw,
            qw = ew()(Zw) ? this.id : Zw,
            Mw = null !== (ww = (0, dw.b)(Fw, !1)) && void 0 !== ww ? ww : {
              r: 3,
              strokeWidth: 2
            },
            mw = Mw.r,
            fw = void 0 === mw ? 3 : mw,
            Bw = Mw.strokeWidth,
            zw = void 0 === Bw ? 2 : Bw,
            Yw = ((0, dw.n)(Fw) ? Fw : {}).clipDot,
            Sw = void 0 === Yw || Yw,
            iw = 2 * fw + zw;
          return Dw.createElement(nw.b, {
            className: aw
          }, Aw || lw ? Dw.createElement("defs", null, Dw.createElement("clipPath", {
            id: "clipPath-".concat(qw)
          }, Dw.createElement("rect", {
            x: Aw ? Lw : Lw - Qw / 2,
            y: lw ? ow : ow - hw / 2,
            width: Aw ? Qw : 2 * Qw,
            height: lw ? hw : 2 * hw
          })), !Sw && Dw.createElement("clipPath", {
            id: "clipPath-dots-".concat(qw)
          }, Dw.createElement("rect", {
            x: Lw - iw / 2,
            y: ow - iw / 2,
            width: Qw + iw,
            height: hw + iw
          }))) : null, Ww ? null : this.renderArea(Hw, qw), (Fw || Ww) && this.renderDots(Hw, Sw, qw), (!Ew || gw) && sw.d.renderCallByParent(this.props, jw))
        }
      }], pw = [{
        key: "getDerivedStateFromProps",
        value: function(ww, Pw) {
          return ww.animationId !== Pw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            curBaseLine: ww.baseLine,
            prevPoints: Pw.curPoints,
            prevBaseLine: Pw.curBaseLine
          } : ww.points !== Pw.curPoints || ww.baseLine !== Pw.curBaseLine ? {
            curPoints: ww.points,
            curBaseLine: ww.baseLine
          } : null
        }
      }], Fw && Yw(Uw.prototype, Fw), pw && Yw(Uw, pw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Fw, pw
    }(Dw.PureComponent);
    Fw = Cw, Gw(Cw, "displayName", "Area"), Gw(Cw, "defaultProps", {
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
      isAnimationActive: !aw.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), Gw(Cw, "getBaseValue", (function(ww, Pw, Uw, Fw) {
      var Dw = ww.layout,
        uw = ww.baseValue,
        jw = Pw.props.baseValue,
        pw = null !== jw && void 0 !== jw ? jw : uw;
      if ((0, Aw.B)(pw) && "number" === typeof pw) return pw;
      var ow = "horizontal" === Dw ? Fw : Uw,
        Lw = ow.scale.domain();
      if ("number" === ow.type) {
        var Kw = Math.max(Lw[0], Lw[1]),
          tw = Math.min(Lw[0], Lw[1]);
        return "dataMin" === pw ? tw : "dataMax" === pw || Kw < 0 ? Kw : Math.max(Math.min(Lw[0], Lw[1]), 0)
      }
      return "dataMin" === pw ? Lw[0] : "dataMax" === pw ? Lw[1] : Lw[0]
    })), Gw(Cw, "getComposedData", (function(ww) {
      var Pw, Uw = ww.props,
        Dw = ww.item,
        uw = ww.xAxis,
        jw = ww.yAxis,
        pw = ww.xAxisTicks,
        ow = ww.yAxisTicks,
        Lw = ww.bandSize,
        Kw = ww.dataKey,
        tw = ww.stackedData,
        ew = ww.dataStartIndex,
        Qw = ww.displayedData,
        hw = ww.offset,
        Ew = Uw.layout,
        Zw = tw && tw.length,
        gw = Fw.getBaseValue(Uw, Dw, uw, jw),
        Ww = "horizontal" === Ew,
        nw = !1,
        sw = Qw.map((function(ww, Pw) {
          var Uw;
          Zw ? Uw = tw[ew + Pw] : (Uw = (0, lw.eb)(ww, Kw), Array.isArray(Uw) ? nw = !0 : Uw = [gw, Uw]);
          var Fw = null == Uw[1] || Zw && null == (0, lw.eb)(ww, Kw);
          return Ww ? {
            x: (0, lw.J)({
              axis: uw,
              ticks: pw,
              bandSize: Lw,
              entry: ww,
              index: Pw
            }),
            y: Fw ? null : jw.scale(Uw[1]),
            value: Uw,
            payload: ww
          } : {
            x: Fw ? null : uw.scale(Uw[1]),
            y: (0, lw.J)({
              axis: jw,
              ticks: ow,
              bandSize: Lw,
              entry: ww,
              index: Pw
            }),
            value: Uw,
            payload: ww
          }
        }));
      return Pw = Zw || nw ? sw.map((function(ww) {
        var Pw = Array.isArray(ww.value) ? ww.value[0] : null;
        return Ww ? {
          x: ww.x,
          y: null != Pw && null != ww.y ? jw.scale(Pw) : null
        } : {
          x: null != Pw ? uw.scale(Pw) : null,
          y: ww.y
        }
      })) : Ww ? jw.scale(gw) : uw.scale(gw), zw({
        points: sw,
        baseLine: Pw,
        layout: Ew,
        isRange: nw
      }, hw)
    })), Gw(Cw, "renderDotItem", (function(ww, Pw) {
      var Uw;
      if (Dw.isValidElement(ww)) Uw = Dw.cloneElement(ww, Pw);
      else if (ow()(ww)) Uw = ww(Pw);
      else {
        var Fw = (0, uw.e)("recharts-area-dot", "boolean" !== typeof ww ? ww.className : ""),
          jw = Pw.key,
          pw = mw(Pw, qw);
        Uw = Dw.createElement(Ww.c, fw({}, pw, {
          key: jw,
          className: Fw
        }))
      }
      return Uw
    }))
  },
  9179: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Jw
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(9057),
      jw = Uw(9114),
      pw = Uw.n(jw),
      ow = Uw(8390),
      Lw = Uw.n(ow),
      Kw = Uw(8910),
      tw = Uw(9120),
      ew = Uw(9188),
      Qw = Uw(9191),
      hw = Uw(8143),
      Ew = Uw(8405),
      Zw = Uw(8920),
      gw = Uw(9064),
      Ww = Uw(8416),
      nw = Uw(8898),
      sw = Uw(9203),
      aw = ["x", "y"];

    function Aw(ww) {
      return Aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Aw(ww)
    }

    function lw() {
      return lw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, lw.apply(this, arguments)
    }

    function dw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Hw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? dw(Object(Uw), !0).forEach((function(Pw) {
          qw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : dw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function qw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Aw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Aw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Aw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Mw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function mw(ww, Pw) {
      var Uw = ww.x,
        Fw = ww.y,
        Dw = Mw(ww, aw),
        uw = "".concat(Uw),
        jw = parseInt(uw, 10),
        pw = "".concat(Fw),
        ow = parseInt(pw, 10),
        Lw = "".concat(Pw.height || Dw.height),
        Kw = parseInt(Lw, 10),
        tw = "".concat(Pw.width || Dw.width),
        ew = parseInt(tw, 10);
      return Hw(Hw(Hw(Hw(Hw({}, Pw), Dw), jw ? {
        x: jw
      } : {}), ow ? {
        y: ow
      } : {}), {}, {
        height: Kw,
        width: ew,
        name: Pw.name,
        radius: Pw.radius
      })
    }

    function fw(ww) {
      return Fw.createElement(sw.b, lw({
        shapeType: "rectangle",
        propTransformer: mw,
        activeClassName: "recharts-active-bar"
      }, ww))
    }
    var Bw, zw = ["value", "background"];

    function Yw(ww) {
      return Yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Yw(ww)
    }

    function Sw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function iw() {
      return iw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, iw.apply(this, arguments)
    }

    function kw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function xw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? kw(Object(Uw), !0).forEach((function(Pw) {
          Ow(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : kw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Gw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Tw(Fw.key), Fw)
      }
    }

    function vw(ww, Pw, Uw) {
      return Pw = yw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === Yw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Cw() ? Reflect.construct(Pw, Uw || [], yw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Cw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Cw = function() {
        return !!ww
      })()
    }

    function yw(ww) {
      return yw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, yw(ww)
    }

    function Rw(ww, Pw) {
      return Rw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Rw(ww, Pw)
    }

    function Ow(ww, Pw, Uw) {
      return (Pw = Tw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Tw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != Yw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != Yw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Yw(Pw) ? Pw : Pw + ""
    }
    var Jw = function(ww) {
      function Pw() {
        var ww;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw);
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        return Ow(ww = vw(this, Pw, [].concat(Fw)), "state", {
          isAnimationFinished: !1
        }), Ow(ww, "id", (0, hw.H)("recharts-bar-")), Ow(ww, "handleAnimationEnd", (function() {
          var Pw = ww.props.onAnimationEnd;
          ww.setState({
            isAnimationFinished: !0
          }), Pw && Pw()
        })), Ow(ww, "handleAnimationStart", (function() {
          var Pw = ww.props.onAnimationStart;
          ww.setState({
            isAnimationFinished: !1
          }), Pw && Pw()
        })), ww
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Rw(ww, Pw)
      }(Pw, ww), Uw = Pw, jw = [{
        key: "renderRectanglesStatically",
        value: function(ww) {
          var Pw = this,
            Uw = this.props,
            Dw = Uw.shape,
            uw = Uw.dataKey,
            jw = Uw.activeIndex,
            pw = Uw.activeBar,
            ow = (0, Ew.b)(this.props, !1);
          return ww && ww.map((function(ww, Uw) {
            var Lw = Uw === jw,
              tw = Lw ? pw : Dw,
              ew = xw(xw(xw({}, ow), ww), {}, {
                isActive: Lw,
                option: tw,
                index: Uw,
                dataKey: uw,
                onAnimationStart: Pw.handleAnimationStart,
                onAnimationEnd: Pw.handleAnimationEnd
              });
            return Fw.createElement(Kw.b, iw({
              className: "recharts-bar-rectangle"
            }, (0, Ww.l)(Pw.props, ww, Uw), {
              key: "rectangle-".concat(null === ww || void 0 === ww ? void 0 : ww.x, "-").concat(null === ww || void 0 === ww ? void 0 : ww.y, "-").concat(null === ww || void 0 === ww ? void 0 : ww.value, "-").concat(Uw)
            }), Fw.createElement(fw, ew))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.data,
            Dw = Pw.layout,
            jw = Pw.isAnimationActive,
            pw = Pw.animationBegin,
            ow = Pw.animationDuration,
            Lw = Pw.animationEasing,
            tw = Pw.animationId,
            ew = this.state.prevData;
          return Fw.createElement(uw.e, {
            zt: pw,
            duration: ow,
            isActive: jw,
            easing: Lw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(tw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Pw) {
            var uw = Pw.t,
              jw = Uw.map((function(ww, Pw) {
                var Uw = ew && ew[Pw];
                if (Uw) {
                  var Fw = (0, hw.u)(Uw.x, ww.x),
                    jw = (0, hw.u)(Uw.y, ww.y),
                    pw = (0, hw.u)(Uw.width, ww.width),
                    ow = (0, hw.u)(Uw.height, ww.height);
                  return xw(xw({}, ww), {}, {
                    x: Fw(uw),
                    y: jw(uw),
                    width: pw(uw),
                    height: ow(uw)
                  })
                }
                if ("horizontal" === Dw) {
                  var Lw = (0, hw.u)(0, ww.height)(uw);
                  return xw(xw({}, ww), {}, {
                    y: ww.y + ww.height - Lw,
                    height: Lw
                  })
                }
                var Kw = (0, hw.u)(0, ww.width)(uw);
                return xw(xw({}, ww), {}, {
                  width: Kw
                })
              }));
            return Fw.createElement(Kw.b, null, ww.renderRectanglesStatically(jw))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ww = this.props,
            Pw = ww.data,
            Uw = ww.isAnimationActive,
            Fw = this.state.prevData;
          return !(Uw && Pw && Pw.length) || Fw && pw()(Fw, Pw) ? this.renderRectanglesStatically(Pw) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.data,
            Dw = Pw.dataKey,
            uw = Pw.activeIndex,
            jw = (0, Ew.b)(this.props.background, !1);
          return Uw.map((function(Pw, Uw) {
            Pw.value;
            var pw = Pw.background,
              ow = Sw(Pw, zw);
            if (!pw) return null;
            var Lw = xw(xw(xw(xw(xw({}, ow), {}, {
              fill: "#eee"
            }, pw), jw), (0, Ww.l)(ww.props, Pw, Uw)), {}, {
              onAnimationStart: ww.handleAnimationStart,
              onAnimationEnd: ww.handleAnimationEnd,
              dataKey: Dw,
              index: Uw,
              className: "recharts-bar-background-rectangle"
            });
            return Fw.createElement(fw, iw({
              key: "background-bar-".concat(Uw),
              option: ww.props.background,
              isActive: Uw === uw
            }, Lw))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ww, Pw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Uw = this.props,
            Dw = Uw.data,
            uw = Uw.xAxis,
            jw = Uw.yAxis,
            pw = Uw.layout,
            ow = Uw.children,
            Lw = (0, Ew.c)(ow, tw.c);
          if (!Lw) return null;
          var ew = "vertical" === pw ? Dw[0].height / 2 : Dw[0].width / 2,
            Qw = function(ww, Pw) {
              var Uw = Array.isArray(ww.value) ? ww.value[1] : ww.value;
              return {
                x: ww.x,
                y: ww.y,
                value: Uw,
                errorVal: (0, gw.eb)(ww, Pw)
              }
            },
            hw = {
              clipPath: ww ? "url(#clipPath-".concat(Pw, ")") : null
            };
          return Fw.createElement(Kw.b, hw, Lw.map((function(ww) {
            return Fw.cloneElement(ww, {
              key: "error-bar-".concat(Pw, "-").concat(ww.props.dataKey),
              data: Dw,
              xAxis: uw,
              yAxis: jw,
              layout: pw,
              offset: ew,
              dataPointFormatter: Qw
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            Pw = ww.hide,
            Uw = ww.data,
            uw = ww.className,
            jw = ww.xAxis,
            pw = ww.yAxis,
            ow = ww.left,
            tw = ww.top,
            ew = ww.width,
            hw = ww.height,
            Ew = ww.isAnimationActive,
            Zw = ww.background,
            gw = ww.id;
          if (Pw || !Uw || !Uw.length) return null;
          var Ww = this.state.isAnimationFinished,
            nw = (0, Dw.e)("recharts-bar", uw),
            sw = jw && jw.allowDataOverflow,
            aw = pw && pw.allowDataOverflow,
            Aw = sw || aw,
            lw = Lw()(gw) ? this.id : gw;
          return Fw.createElement(Kw.b, {
            className: nw
          }, sw || aw ? Fw.createElement("defs", null, Fw.createElement("clipPath", {
            id: "clipPath-".concat(lw)
          }, Fw.createElement("rect", {
            x: sw ? ow : ow - ew / 2,
            y: aw ? tw : tw - hw / 2,
            width: sw ? ew : 2 * ew,
            height: aw ? hw : 2 * hw
          }))) : null, Fw.createElement(Kw.b, {
            className: "recharts-bar-rectangles",
            clipPath: Aw ? "url(#clipPath-".concat(lw, ")") : null
          }, Zw ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Aw, lw), (!Ew || Ww) && Qw.d.renderCallByParent(this.props, Uw))
        }
      }], ow = [{
        key: "getDerivedStateFromProps",
        value: function(ww, Pw) {
          return ww.animationId !== Pw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curData: ww.data,
            prevData: Pw.curData
          } : ww.data !== Pw.curData ? {
            curData: ww.data
          } : null
        }
      }], jw && Gw(Uw.prototype, jw), ow && Gw(Uw, ow), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, jw, ow
    }(Fw.PureComponent);
    Bw = Jw, Ow(Jw, "displayName", "Bar"), Ow(Jw, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Zw.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), Ow(Jw, "getComposedData", (function(ww) {
      var Pw = ww.props,
        Uw = ww.item,
        Fw = ww.barPosition,
        Dw = ww.bandSize,
        uw = ww.xAxis,
        jw = ww.yAxis,
        pw = ww.xAxisTicks,
        ow = ww.yAxisTicks,
        Lw = ww.stackedData,
        Kw = ww.dataStartIndex,
        tw = ww.displayedData,
        Qw = ww.offset,
        Zw = (0, gw.q)(Fw, Uw);
      if (!Zw) return null;
      var Ww = Pw.layout,
        sw = Uw.type.defaultProps,
        aw = void 0 !== sw ? xw(xw({}, sw), Uw.props) : Uw.props,
        Aw = aw.dataKey,
        lw = aw.children,
        dw = aw.minPointSize,
        Hw = "horizontal" === Ww ? jw : uw,
        qw = Lw ? Hw.scale.domain() : null,
        Mw = (0, gw.E)({
          numericAxis: Hw
        }),
        mw = (0, Ew.c)(lw, ew.d),
        fw = tw.map((function(ww, Pw) {
          var Fw, tw, ew, Qw, Ew, sw;
          Lw ? Fw = (0, gw.ub)(Lw[Kw + Pw], qw) : (Fw = (0, gw.eb)(ww, Aw), Array.isArray(Fw) || (Fw = [Mw, Fw]));
          var aw = function(ww) {
            var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Uw, Fw) {
              if ("number" === typeof ww) return ww;
              var Dw = (0, hw.B)(Uw) || (0, hw.v)(Uw);
              return Dw ? ww(Uw, Fw) : (Dw || (0, nw.c)(!1), Pw)
            }
          }(dw, Bw.defaultProps.minPointSize)(Fw[1], Pw);
          if ("horizontal" === Ww) {
            var lw, Hw = [jw.scale(Fw[0]), jw.scale(Fw[1])],
              fw = Hw[0],
              zw = Hw[1];
            tw = (0, gw.G)({
              axis: uw,
              ticks: pw,
              bandSize: Dw,
              offset: Zw.offset,
              entry: ww,
              index: Pw
            }), ew = null !== (lw = null !== zw && void 0 !== zw ? zw : fw) && void 0 !== lw ? lw : void 0, Qw = Zw.size;
            var Yw = fw - zw;
            if (Ew = Number.isNaN(Yw) ? 0 : Yw, sw = {
                x: tw,
                y: jw.y,
                width: Qw,
                height: jw.height
              }, Math.abs(aw) > 0 && Math.abs(Ew) < Math.abs(aw)) {
              var Sw = (0, hw.F)(Ew || aw) * (Math.abs(aw) - Math.abs(Ew));
              ew -= Sw, Ew += Sw
            }
          } else {
            var iw = [uw.scale(Fw[0]), uw.scale(Fw[1])],
              kw = iw[0],
              Gw = iw[1];
            if (tw = kw, ew = (0, gw.G)({
                axis: jw,
                ticks: ow,
                bandSize: Dw,
                offset: Zw.offset,
                entry: ww,
                index: Pw
              }), Qw = Gw - kw, Ew = Zw.size, sw = {
                x: uw.x,
                y: ew,
                width: uw.width,
                height: Ew
              }, Math.abs(aw) > 0 && Math.abs(Qw) < Math.abs(aw)) Qw += (0, hw.F)(Qw || aw) * (Math.abs(aw) - Math.abs(Qw))
          }
          return xw(xw(xw({}, ww), {}, {
            x: tw,
            y: ew,
            width: Qw,
            height: Ew,
            value: Lw ? Fw : Fw[1],
            payload: ww,
            background: sw
          }, mw && mw[Pw] && mw[Pw].props), {}, {
            tooltipPayload: [(0, gw.db)(Uw, ww)],
            tooltipPosition: {
              x: tw + Qw / 2,
              y: ew + Ew / 2
            }
          })
        }));
      return xw({
        data: fw,
        layout: Ww
      }, Qw)
    }))
  },
  9290: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(8243),
      uw = Uw.n(Dw),
      jw = Uw(8171),
      pw = Uw.n(jw),
      ow = Uw(8052),
      Lw = Uw(8414),
      Kw = Uw(8910),
      tw = Uw(9060),
      ew = Uw(9138),
      Qw = Uw(8143),
      hw = Uw(8416),
      Ew = Uw(8405),
      Zw = Uw(9296),
      gw = ["viewBox"],
      Ww = ["viewBox"],
      nw = ["ticks"];

    function sw(ww) {
      return sw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sw(ww)
    }

    function aw() {
      return aw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, aw.apply(this, arguments)
    }

    function Aw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function lw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Aw(Object(Uw), !0).forEach((function(Pw) {
          Bw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Aw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function dw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Hw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, zw(Fw.key), Fw)
      }
    }

    function qw(ww, Pw, Uw) {
      return Pw = mw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === sw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Mw() ? Reflect.construct(Pw, Uw || [], mw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Mw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Mw = function() {
        return !!ww
      })()
    }

    function mw(ww) {
      return mw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, mw(ww)
    }

    function fw(ww, Pw) {
      return fw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, fw(ww, Pw)
    }

    function Bw(ww, Pw, Uw) {
      return (Pw = zw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function zw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != sw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != sw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == sw(Pw) ? Pw : Pw + ""
    }
    var Yw = function(ww) {
      function Pw(ww) {
        var Uw;
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), (Uw = qw(this, Pw, [ww])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Uw
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && fw(ww, Pw)
      }(Pw, ww), Uw = Pw, jw = [{
        key: "renderTickItem",
        value: function(ww, Pw, Uw) {
          var Dw = (0, ow.e)(Pw.className, "recharts-cartesian-axis-tick-value");
          return Fw.isValidElement(ww) ? Fw.cloneElement(ww, lw(lw({}, Pw), {}, {
            className: Dw
          })) : uw()(ww) ? ww(lw(lw({}, Pw), {}, {
            className: Dw
          })) : Fw.createElement(tw.b, aw({}, Pw, {
            className: "recharts-cartesian-axis-tick-value"
          }), Uw)
        }
      }], (Dw = [{
        key: "shouldComponentUpdate",
        value: function(ww, Pw) {
          var Uw = ww.viewBox,
            Fw = dw(ww, gw),
            Dw = this.props,
            uw = Dw.viewBox,
            jw = dw(Dw, Ww);
          return !(0, Lw.c)(Uw, uw) || !(0, Lw.c)(Fw, jw) || !(0, Lw.c)(Pw, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ww = this.layerReference;
          if (ww) {
            var Pw = ww.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            Pw && this.setState({
              fontSize: window.getComputedStyle(Pw).fontSize,
              letterSpacing: window.getComputedStyle(Pw).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw = this.props,
            ow = pw.x,
            Lw = pw.y,
            Kw = pw.width,
            tw = pw.height,
            ew = pw.orientation,
            hw = pw.tickSize,
            Ew = pw.mirror,
            Zw = pw.tickMargin,
            gw = Ew ? -1 : 1,
            Ww = ww.tickSize || hw,
            nw = (0, Qw.B)(ww.tickCoord) ? ww.tickCoord : ww.coordinate;
          switch (ew) {
            case "top":
              Pw = Uw = ww.coordinate, jw = (Fw = (Dw = Lw + +!Ew * tw) - gw * Ww) - gw * Zw, uw = nw;
              break;
            case "left":
              Fw = Dw = ww.coordinate, uw = (Pw = (Uw = ow + +!Ew * Kw) - gw * Ww) - gw * Zw, jw = nw;
              break;
            case "right":
              Fw = Dw = ww.coordinate, uw = (Pw = (Uw = ow + +Ew * Kw) + gw * Ww) + gw * Zw, jw = nw;
              break;
            default:
              Pw = Uw = ww.coordinate, jw = (Fw = (Dw = Lw + +Ew * tw) + gw * Ww) + gw * Zw, uw = nw
          }
          return {
            line: {
              x1: Pw,
              y1: Fw,
              x2: Uw,
              y2: Dw
            },
            yt: {
              x: uw,
              y: jw
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ww, Pw = this.props,
            Uw = Pw.orientation,
            Fw = Pw.mirror;
          switch (Uw) {
            case "left":
              ww = Fw ? "start" : "end";
              break;
            case "right":
              ww = Fw ? "end" : "start";
              break;
            default:
              ww = "middle"
          }
          return ww
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var ww = this.props,
            Pw = ww.orientation,
            Uw = ww.mirror,
            Fw = "end";
          switch (Pw) {
            case "left":
            case "right":
              Fw = "middle";
              break;
            case "top":
              Fw = Uw ? "start" : "end";
              break;
            default:
              Fw = Uw ? "end" : "start"
          }
          return Fw
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ww = this.props,
            Pw = ww.x,
            Uw = ww.y,
            Dw = ww.width,
            uw = ww.height,
            jw = ww.orientation,
            Lw = ww.mirror,
            Kw = ww.axisLine,
            tw = lw(lw(lw({}, (0, Ew.b)(this.props, !1)), (0, Ew.b)(Kw, !1)), {}, {
              fill: "none"
            });
          if ("top" === jw || "bottom" === jw) {
            var ew = +("top" === jw && !Lw || "bottom" === jw && Lw);
            tw = lw(lw({}, tw), {}, {
              x1: Pw,
              y1: Uw + ew * uw,
              x2: Pw + Dw,
              y2: Uw + ew * uw
            })
          } else {
            var Qw = +("left" === jw && !Lw || "right" === jw && Lw);
            tw = lw(lw({}, tw), {}, {
              x1: Pw + Qw * Dw,
              y1: Uw,
              x2: Pw + Qw * Dw,
              y2: Uw + uw
            })
          }
          return Fw.createElement("line", aw({}, tw, {
            className: (0, ow.e)("recharts-cartesian-axis-line", pw()(Kw, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ww, Uw, Dw) {
          var jw = this,
            Lw = this.props,
            tw = Lw.tickLine,
            ew = Lw.stroke,
            Qw = Lw.yt,
            gw = Lw.tickFormatter,
            Ww = Lw.unit,
            nw = (0, Zw.b)(lw(lw({}, this.props), {}, {
              ticks: ww
            }), Uw, Dw),
            sw = this.getTickTextAnchor(),
            Aw = this.getTickVerticalAnchor(),
            dw = (0, Ew.b)(this.props, !1),
            Hw = (0, Ew.b)(Qw, !1),
            qw = lw(lw({}, dw), {}, {
              fill: "none"
            }, (0, Ew.b)(tw, !1)),
            Mw = nw.map((function(ww, Uw) {
              var Dw = jw.getTickLineCoord(ww),
                Lw = Dw.line,
                Ew = Dw.yt,
                Zw = lw(lw(lw(lw({
                  textAnchor: sw,
                  verticalAnchor: Aw
                }, dw), {}, {
                  stroke: "none",
                  fill: ew
                }, Hw), Ew), {}, {
                  index: Uw,
                  payload: ww,
                  visibleTicksCount: nw.length,
                  tickFormatter: gw
                });
              return Fw.createElement(Kw.b, aw({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ww.value, "-").concat(ww.coordinate, "-").concat(ww.tickCoord)
              }, (0, hw.l)(jw.props, ww, Uw)), tw && Fw.createElement("line", aw({}, qw, Lw, {
                className: (0, ow.e)("recharts-cartesian-axis-tick-line", pw()(tw, "className"))
              })), Qw && Pw.renderTickItem(Qw, Zw, "".concat(uw()(gw) ? gw(ww.value, Uw) : ww.value).concat(Ww || "")))
            }));
          return Fw.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Mw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.axisLine,
            Dw = Pw.width,
            jw = Pw.height,
            pw = Pw.ticksGenerator,
            Lw = Pw.className;
          if (Pw.hide) return null;
          var tw = this.props,
            Qw = tw.ticks,
            hw = dw(tw, nw),
            Ew = Qw;
          return uw()(pw) && (Ew = Qw && Qw.length > 0 ? pw(this.props) : pw(hw)), Dw <= 0 || jw <= 0 || !Ew || !Ew.length ? null : Fw.createElement(Kw.b, {
            className: (0, ow.e)("recharts-cartesian-axis", Lw),
            ref: function(Pw) {
              ww.layerReference = Pw
            }
          }, Uw && this.renderAxisLine(), this.renderTicks(Ew, this.state.fontSize, this.state.letterSpacing), ew.e.renderCallByParent(this.props))
        }
      }]) && Hw(Uw.prototype, Dw), jw && Hw(Uw, jw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, jw
    }(Fw.Component);
    Bw(Yw, "displayName", "CartesianAxis"), Bw(Yw, "defaultProps", {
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
      yt: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9307: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Bw
    });
    var Fw = Uw(76),
      Dw = Uw(8243),
      uw = Uw.n(Dw),
      jw = Uw(8399),
      pw = Uw(8143),
      ow = Uw(8405),
      Lw = Uw(9064),
      Kw = Uw(9296),
      tw = Uw(9290),
      ew = Uw(9243),
      Qw = ["x1", "y1", "x2", "y2", "key"],
      hw = ["offset"];

    function Ew(ww) {
      return Ew = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ew(ww)
    }

    function Zw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function gw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Zw(Object(Uw), !0).forEach((function(Pw) {
          Ww(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Zw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Ww(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Ew(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Ew(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Ew(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function nw() {
      return nw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, nw.apply(this, arguments)
    }

    function sw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var aw = function(ww) {
      var Pw = ww.fill;
      if (!Pw || "none" === Pw) return null;
      var Uw = ww.fillOpacity,
        Dw = ww.x,
        uw = ww.y,
        jw = ww.width,
        pw = ww.height,
        ow = ww.ry;
      return Fw.createElement("rect", {
        x: Dw,
        y: uw,
        ry: ow,
        width: jw,
        height: pw,
        stroke: "none",
        fill: Pw,
        fillOpacity: Uw,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Aw(ww, Pw) {
      var Uw;
      if (Fw.isValidElement(ww)) Uw = Fw.cloneElement(ww, Pw);
      else if (uw()(ww)) Uw = ww(Pw);
      else {
        var Dw = Pw.x1,
          jw = Pw.y1,
          pw = Pw.x2,
          Lw = Pw.y2,
          Kw = Pw.key,
          tw = sw(Pw, Qw),
          ew = (0, ow.b)(tw, !1),
          Ew = (ew.offset, sw(ew, hw));
        Uw = Fw.createElement("line", nw({}, Ew, {
          x1: Dw,
          y1: jw,
          x2: pw,
          y2: Lw,
          fill: "none",
          key: Kw
        }))
      }
      return Uw
    }

    function lw(ww) {
      var Pw = ww.x,
        Uw = ww.width,
        Dw = ww.horizontal,
        uw = void 0 === Dw || Dw,
        jw = ww.horizontalPoints;
      if (!uw || !jw || !jw.length) return null;
      var pw = jw.map((function(Fw, Dw) {
        var jw = gw(gw({}, ww), {}, {
          x1: Pw,
          y1: Fw,
          x2: Pw + Uw,
          y2: Fw,
          key: "line-".concat(Dw),
          index: Dw
        });
        return Aw(uw, jw)
      }));
      return Fw.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, pw)
    }

    function dw(ww) {
      var Pw = ww.y,
        Uw = ww.height,
        Dw = ww.vertical,
        uw = void 0 === Dw || Dw,
        jw = ww.verticalPoints;
      if (!uw || !jw || !jw.length) return null;
      var pw = jw.map((function(Fw, Dw) {
        var jw = gw(gw({}, ww), {}, {
          x1: Fw,
          y1: Pw,
          x2: Fw,
          y2: Pw + Uw,
          key: "line-".concat(Dw),
          index: Dw
        });
        return Aw(uw, jw)
      }));
      return Fw.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, pw)
    }

    function Hw(ww) {
      var Pw = ww.horizontalFill,
        Uw = ww.fillOpacity,
        Dw = ww.x,
        uw = ww.y,
        jw = ww.width,
        pw = ww.height,
        ow = ww.horizontalPoints,
        Lw = ww.horizontal;
      if (!(void 0 === Lw || Lw) || !Pw || !Pw.length) return null;
      var Kw = ow.map((function(ww) {
        return Math.round(ww + uw - uw)
      })).sort((function(ww, Pw) {
        return ww - Pw
      }));
      uw !== Kw[0] && Kw.unshift(0);
      var tw = Kw.map((function(ww, ow) {
        var Lw = !Kw[ow + 1] ? uw + pw - ww : Kw[ow + 1] - ww;
        if (Lw <= 0) return null;
        var tw = ow % Pw.length;
        return Fw.createElement("rect", {
          key: "react-".concat(ow),
          y: ww,
          x: Dw,
          height: Lw,
          width: jw,
          stroke: "none",
          fill: Pw[tw],
          fillOpacity: Uw,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Fw.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, tw)
    }

    function qw(ww) {
      var Pw = ww.vertical,
        Uw = void 0 === Pw || Pw,
        Dw = ww.verticalFill,
        uw = ww.fillOpacity,
        jw = ww.x,
        pw = ww.y,
        ow = ww.width,
        Lw = ww.height,
        Kw = ww.verticalPoints;
      if (!Uw || !Dw || !Dw.length) return null;
      var tw = Kw.map((function(ww) {
        return Math.round(ww + jw - jw)
      })).sort((function(ww, Pw) {
        return ww - Pw
      }));
      jw !== tw[0] && tw.unshift(0);
      var ew = tw.map((function(ww, Pw) {
        var Uw = !tw[Pw + 1] ? jw + ow - ww : tw[Pw + 1] - ww;
        if (Uw <= 0) return null;
        var Kw = Pw % Dw.length;
        return Fw.createElement("rect", {
          key: "react-".concat(Pw),
          x: ww,
          y: pw,
          width: Uw,
          height: Lw,
          stroke: "none",
          fill: Dw[Kw],
          fillOpacity: uw,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Fw.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, ew)
    }
    var Mw = function(ww, Pw) {
        var Uw = ww.xAxis,
          Fw = ww.width,
          Dw = ww.height,
          uw = ww.offset;
        return (0, Lw.M)((0, Kw.b)(gw(gw(gw({}, tw.d.defaultProps), Uw), {}, {
          ticks: (0, Lw.Z)(Uw, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Fw,
            height: Dw
          }
        })), uw.left, uw.left + uw.width, Pw)
      },
      mw = function(ww, Pw) {
        var Uw = ww.yAxis,
          Fw = ww.width,
          Dw = ww.height,
          uw = ww.offset;
        return (0, Lw.M)((0, Kw.b)(gw(gw(gw({}, tw.d.defaultProps), Uw), {}, {
          ticks: (0, Lw.Z)(Uw, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Fw,
            height: Dw
          }
        })), uw.top, uw.top + uw.height, Pw)
      },
      fw = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Bw(ww) {
      var Pw, Uw, Dw, ow, Lw, Kw, tw = (0, ew.m)(),
        Qw = (0, ew.i)(),
        hw = (0, ew.p)(),
        Zw = gw(gw({}, ww), {}, {
          stroke: null !== (Pw = ww.stroke) && void 0 !== Pw ? Pw : fw.stroke,
          fill: null !== (Uw = ww.fill) && void 0 !== Uw ? Uw : fw.fill,
          horizontal: null !== (Dw = ww.horizontal) && void 0 !== Dw ? Dw : fw.horizontal,
          horizontalFill: null !== (ow = ww.horizontalFill) && void 0 !== ow ? ow : fw.horizontalFill,
          vertical: null !== (Lw = ww.vertical) && void 0 !== Lw ? Lw : fw.vertical,
          verticalFill: null !== (Kw = ww.verticalFill) && void 0 !== Kw ? Kw : fw.verticalFill,
          x: (0, pw.B)(ww.x) ? ww.x : hw.left,
          y: (0, pw.B)(ww.y) ? ww.y : hw.top,
          width: (0, pw.B)(ww.width) ? ww.width : hw.width,
          height: (0, pw.B)(ww.height) ? ww.height : hw.height
        }),
        Ww = Zw.x,
        sw = Zw.y,
        Aw = Zw.width,
        Bw = Zw.height,
        zw = Zw.syncWithTicks,
        Yw = Zw.horizontalValues,
        Sw = Zw.verticalValues,
        iw = (0, ew.f)(),
        kw = (0, ew.D)();
      if (!(0, pw.B)(Aw) || Aw <= 0 || !(0, pw.B)(Bw) || Bw <= 0 || !(0, pw.B)(Ww) || Ww !== +Ww || !(0, pw.B)(sw) || sw !== +sw) return null;
      var xw = Zw.verticalCoordinatesGenerator || Mw,
        Gw = Zw.horizontalCoordinatesGenerator || mw,
        vw = Zw.horizontalPoints,
        Cw = Zw.verticalPoints;
      if ((!vw || !vw.length) && uw()(Gw)) {
        var yw = Yw && Yw.length,
          Rw = Gw({
            yAxis: kw ? gw(gw({}, kw), {}, {
              ticks: yw ? Yw : kw.ticks
            }) : void 0,
            width: tw,
            height: Qw,
            offset: hw
          }, !!yw || zw);
        (0, jw.d)(Array.isArray(Rw), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Ew(Rw), "]")), Array.isArray(Rw) && (vw = Rw)
      }
      if ((!Cw || !Cw.length) && uw()(xw)) {
        var Ow = Sw && Sw.length,
          Tw = xw({
            xAxis: iw ? gw(gw({}, iw), {}, {
              ticks: Ow ? Sw : iw.ticks
            }) : void 0,
            width: tw,
            height: Qw,
            offset: hw
          }, !!Ow || zw);
        (0, jw.d)(Array.isArray(Tw), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Ew(Tw), "]")), Array.isArray(Tw) && (Cw = Tw)
      }
      return Fw.createElement("g", {
        className: "recharts-cartesian-grid"
      }, Fw.createElement(aw, {
        fill: Zw.fill,
        fillOpacity: Zw.fillOpacity,
        x: Zw.x,
        y: Zw.y,
        width: Zw.width,
        height: Zw.height,
        ry: Zw.ry
      }), Fw.createElement(lw, nw({}, Zw, {
        offset: hw,
        horizontalPoints: vw,
        xAxis: iw,
        yAxis: kw
      })), Fw.createElement(dw, nw({}, Zw, {
        offset: hw,
        verticalPoints: Cw,
        xAxis: iw,
        yAxis: kw
      })), Fw.createElement(Hw, nw({}, Zw, {
        horizontalPoints: vw
      })), Fw.createElement(qw, nw({}, Zw, {
        verticalPoints: Cw
      })))
    }
    Bw.displayName = "CartesianGrid"
  },
  9120: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(8898),
      uw = Uw(8910),
      jw = Uw(8405),
      pw = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function ow(ww) {
      return ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ow(ww)
    }

    function Lw() {
      return Lw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Lw.apply(this, arguments)
    }

    function Kw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return tw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return tw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function ew(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Qw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, nw(Fw.key), Fw)
      }
    }

    function hw(ww, Pw, Uw) {
      return Pw = Zw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === ow(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Ew() ? Reflect.construct(Pw, Uw || [], Zw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Ew() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Ew = function() {
        return !!ww
      })()
    }

    function Zw(ww) {
      return Zw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Zw(ww)
    }

    function gw(ww, Pw) {
      return gw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, gw(ww, Pw)
    }

    function Ww(ww, Pw, Uw) {
      return (Pw = nw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function nw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != ow(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != ow(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == ow(Pw) ? Pw : Pw + ""
    }
    var sw = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), hw(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && gw(ww, Pw)
      }(Pw, ww), Uw = Pw, (ow = [{
        key: "render",
        value: function() {
          var ww = this.props,
            Pw = ww.offset,
            Uw = ww.layout,
            ow = ww.width,
            tw = ww.dataKey,
            Qw = ww.data,
            hw = ww.dataPointFormatter,
            Ew = ww.xAxis,
            Zw = ww.yAxis,
            gw = ew(ww, pw),
            Ww = (0, jw.b)(gw, !1);
          "x" === this.props.direction && "number" !== Ew.type && (0, Dw.c)(!1);
          var nw = Qw.map((function(ww) {
            var Dw = hw(ww, tw),
              jw = Dw.x,
              pw = Dw.y,
              ew = Dw.value,
              Qw = Dw.errorVal;
            if (!Qw) return null;
            var gw, nw, sw = [];
            if (Array.isArray(Qw)) {
              var aw = Kw(Qw, 2);
              gw = aw[0], nw = aw[1]
            } else gw = nw = Qw;
            if ("vertical" === Uw) {
              var Aw = Ew.scale,
                lw = pw + Pw,
                dw = lw + ow,
                Hw = lw - ow,
                qw = Aw(ew - gw),
                Mw = Aw(ew + nw);
              sw.push({
                x1: Mw,
                y1: dw,
                x2: Mw,
                y2: Hw
              }), sw.push({
                x1: qw,
                y1: lw,
                x2: Mw,
                y2: lw
              }), sw.push({
                x1: qw,
                y1: dw,
                x2: qw,
                y2: Hw
              })
            } else if ("horizontal" === Uw) {
              var mw = Zw.scale,
                fw = jw + Pw,
                Bw = fw - ow,
                zw = fw + ow,
                Yw = mw(ew - gw),
                Sw = mw(ew + nw);
              sw.push({
                x1: Bw,
                y1: Sw,
                x2: zw,
                y2: Sw
              }), sw.push({
                x1: fw,
                y1: Yw,
                x2: fw,
                y2: Sw
              }), sw.push({
                x1: Bw,
                y1: Yw,
                x2: zw,
                y2: Yw
              })
            }
            return Fw.createElement(uw.b, Lw({
              className: "recharts-errorBar",
              key: "bar-".concat(sw.map((function(ww) {
                return "".concat(ww.x1, "-").concat(ww.x2, "-").concat(ww.y1, "-").concat(ww.y2)
              })))
            }, Ww), sw.map((function(ww) {
              return Fw.createElement("line", Lw({}, ww, {
                key: "line-".concat(ww.x1, "-").concat(ww.x2, "-").concat(ww.y1, "-").concat(ww.y2)
              }))
            })))
          }));
          return Fw.createElement(uw.b, {
            className: "recharts-errorBars"
          }, nw)
        }
      }]) && Qw(Uw.prototype, ow), tw && Qw(Uw, tw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, ow, tw
    }(Fw.Component);
    Ww(sw, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), Ww(sw, "displayName", "ErrorBar")
  },
  9276: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Gw
    });
    var Fw = Uw(76),
      Dw = Uw(9057),
      uw = Uw(8243),
      jw = Uw.n(uw),
      pw = Uw(8390),
      ow = Uw.n(pw),
      Lw = Uw(9114),
      Kw = Uw.n(Lw),
      tw = Uw(8052),
      ew = Uw(9264),
      Qw = Uw(9044),
      hw = Uw(8910),
      Ew = Uw(9191),
      Zw = Uw(9120),
      gw = Uw(8143),
      Ww = Uw(8405),
      nw = Uw(8920),
      sw = Uw(9064),
      aw = ["type", "layout", "connectNulls", "ref"],
      Aw = ["key"];

    function lw(ww) {
      return lw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, lw(ww)
    }

    function dw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Hw() {
      return Hw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Hw.apply(this, arguments)
    }

    function qw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Mw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? qw(Object(Uw), !0).forEach((function(Pw) {
          kw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : qw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function mw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return fw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return fw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return fw(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function Bw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, xw(Fw.key), Fw)
      }
    }

    function zw(ww, Pw, Uw) {
      return Pw = Sw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === lw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Yw() ? Reflect.construct(Pw, Uw || [], Sw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Yw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Yw = function() {
        return !!ww
      })()
    }

    function Sw(ww) {
      return Sw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Sw(ww)
    }

    function iw(ww, Pw) {
      return iw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, iw(ww, Pw)
    }

    function kw(ww, Pw, Uw) {
      return (Pw = xw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function xw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != lw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != lw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == lw(Pw) ? Pw : Pw + ""
    }
    var Gw = function(ww) {
      function Pw() {
        var ww;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw);
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        return kw(ww = zw(this, Pw, [].concat(Fw)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), kw(ww, "generateSimpleStrokeDasharray", (function(ww, Pw) {
          return "".concat(Pw, "px ").concat(ww - Pw, "px")
        })), kw(ww, "getStrokeDasharray", (function(Uw, Fw, Dw) {
          var uw = Dw.reduce((function(ww, Pw) {
            return ww + Pw
          }));
          if (!uw) return ww.generateSimpleStrokeDasharray(Fw, Uw);
          for (var jw = Math.floor(Uw / uw), pw = Uw % uw, ow = Fw - Uw, Lw = [], Kw = 0, tw = 0; Kw < Dw.length; tw += Dw[Kw], ++Kw)
            if (tw + Dw[Kw] > pw) {
              Lw = [].concat(mw(Dw.slice(0, Kw)), [pw - tw]);
              break
            } var ew = Lw.length % 2 === 0 ? [0, ow] : [ow];
          return [].concat(mw(Pw.repeat(Dw, jw)), mw(Lw), ew).map((function(ww) {
            return "".concat(ww, "px")
          })).join(", ")
        })), kw(ww, "id", (0, gw.H)("recharts-line-")), kw(ww, "pathRef", (function(Pw) {
          ww.mainCurve = Pw
        })), kw(ww, "handleAnimationEnd", (function() {
          ww.setState({
            isAnimationFinished: !0
          }), ww.props.onAnimationEnd && ww.props.onAnimationEnd()
        })), kw(ww, "handleAnimationStart", (function() {
          ww.setState({
            isAnimationFinished: !1
          }), ww.props.onAnimationStart && ww.props.onAnimationStart()
        })), ww
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && iw(ww, Pw)
      }(Pw, ww), Uw = Pw, uw = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var ww = this.getTotalLength();
            this.setState({
              totalLength: ww
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var ww = this.getTotalLength();
            ww !== this.state.totalLength && this.setState({
              totalLength: ww
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var ww = this.mainCurve;
          try {
            return ww && ww.getTotalLength && ww.getTotalLength() || 0
          } catch (Pw) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ww, Pw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Uw = this.props,
            Dw = Uw.points,
            uw = Uw.xAxis,
            jw = Uw.yAxis,
            pw = Uw.layout,
            ow = Uw.children,
            Lw = (0, Ww.c)(ow, Zw.c);
          if (!Lw) return null;
          var Kw = function(ww, Pw) {
              return {
                x: ww.x,
                y: ww.y,
                value: ww.value,
                errorVal: (0, sw.eb)(ww.payload, Pw)
              }
            },
            tw = {
              clipPath: ww ? "url(#clipPath-".concat(Pw, ")") : null
            };
          return Fw.createElement(hw.b, tw, Lw.map((function(ww) {
            return Fw.cloneElement(ww, {
              key: "bar-".concat(ww.props.dataKey),
              data: Dw,
              xAxis: uw,
              yAxis: jw,
              layout: pw,
              dataPointFormatter: Kw
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ww, Uw, Dw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var uw = this.props,
            jw = uw.dot,
            pw = uw.points,
            ow = uw.dataKey,
            Lw = (0, Ww.b)(this.props, !1),
            Kw = (0, Ww.b)(jw, !0),
            tw = pw.map((function(ww, Uw) {
              var Fw = Mw(Mw(Mw({
                key: "dot-".concat(Uw),
                r: 3
              }, Lw), Kw), {}, {
                index: Uw,
                cx: ww.x,
                cy: ww.y,
                value: ww.value,
                dataKey: ow,
                payload: ww.payload,
                points: pw
              });
              return Pw.renderDotItem(jw, Fw)
            })),
            ew = {
              clipPath: ww ? "url(#clipPath-".concat(Uw ? "" : "dots-").concat(Dw, ")") : null
            };
          return Fw.createElement(hw.b, Hw({
            className: "recharts-line-dots",
            key: "dots"
          }, ew), tw)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ww, Pw, Uw, Dw) {
          var uw = this.props,
            jw = uw.type,
            pw = uw.layout,
            ow = uw.connectNulls,
            Lw = (uw.ref, dw(uw, aw)),
            Kw = Mw(Mw(Mw({}, (0, Ww.b)(Lw, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: Pw ? "url(#clipPath-".concat(Uw, ")") : null,
              points: ww
            }, Dw), {}, {
              type: jw,
              layout: pw,
              connectNulls: ow
            });
          return Fw.createElement(ew.d, Hw({}, Kw, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ww, Pw) {
          var Uw = this,
            uw = this.props,
            jw = uw.points,
            pw = uw.strokeDasharray,
            ow = uw.isAnimationActive,
            Lw = uw.animationBegin,
            Kw = uw.animationDuration,
            tw = uw.animationEasing,
            ew = uw.animationId,
            Qw = uw.animateNewValues,
            hw = uw.width,
            Ew = uw.height,
            Zw = this.state,
            Ww = Zw.prevPoints,
            nw = Zw.totalLength;
          return Fw.createElement(Dw.e, {
            zt: Lw,
            duration: Kw,
            isActive: ow,
            easing: tw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(ew),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Fw) {
            var Dw = Fw.t;
            if (Ww) {
              var uw = Ww.length / jw.length,
                ow = jw.map((function(ww, Pw) {
                  var Uw = Math.floor(Pw * uw);
                  if (Ww[Uw]) {
                    var Fw = Ww[Uw],
                      jw = (0, gw.u)(Fw.x, ww.x),
                      pw = (0, gw.u)(Fw.y, ww.y);
                    return Mw(Mw({}, ww), {}, {
                      x: jw(Dw),
                      y: pw(Dw)
                    })
                  }
                  if (Qw) {
                    var ow = (0, gw.u)(2 * hw, ww.x),
                      Lw = (0, gw.u)(Ew / 2, ww.y);
                    return Mw(Mw({}, ww), {}, {
                      x: ow(Dw),
                      y: Lw(Dw)
                    })
                  }
                  return Mw(Mw({}, ww), {}, {
                    x: ww.x,
                    y: ww.y
                  })
                }));
              return Uw.renderCurveStatically(ow, ww, Pw)
            }
            var Lw, Kw = (0, gw.u)(0, nw)(Dw);
            if (pw) {
              var tw = "".concat(pw).split(/[,\s]+/gim).map((function(ww) {
                return parseFloat(ww)
              }));
              Lw = Uw.getStrokeDasharray(Kw, nw, tw)
            } else Lw = Uw.generateSimpleStrokeDasharray(nw, Kw);
            return Uw.renderCurveStatically(jw, ww, Pw, {
              strokeDasharray: Lw
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ww, Pw) {
          var Uw = this.props,
            Fw = Uw.points,
            Dw = Uw.isAnimationActive,
            uw = this.state,
            jw = uw.prevPoints,
            pw = uw.totalLength;
          return Dw && Fw && Fw.length && (!jw && pw > 0 || !Kw()(jw, Fw)) ? this.renderCurveWithAnimation(ww, Pw) : this.renderCurveStatically(Fw, ww, Pw)
        }
      }, {
        key: "render",
        value: function() {
          var ww, Pw = this.props,
            Uw = Pw.hide,
            Dw = Pw.dot,
            uw = Pw.points,
            jw = Pw.className,
            pw = Pw.xAxis,
            Lw = Pw.yAxis,
            Kw = Pw.top,
            ew = Pw.left,
            Qw = Pw.width,
            Zw = Pw.height,
            gw = Pw.isAnimationActive,
            nw = Pw.id;
          if (Uw || !uw || !uw.length) return null;
          var sw = this.state.isAnimationFinished,
            aw = 1 === uw.length,
            Aw = (0, tw.e)("recharts-line", jw),
            lw = pw && pw.allowDataOverflow,
            dw = Lw && Lw.allowDataOverflow,
            Hw = lw || dw,
            qw = ow()(nw) ? this.id : nw,
            Mw = null !== (ww = (0, Ww.b)(Dw, !1)) && void 0 !== ww ? ww : {
              r: 3,
              strokeWidth: 2
            },
            mw = Mw.r,
            fw = void 0 === mw ? 3 : mw,
            Bw = Mw.strokeWidth,
            zw = void 0 === Bw ? 2 : Bw,
            Yw = ((0, Ww.n)(Dw) ? Dw : {}).clipDot,
            Sw = void 0 === Yw || Yw,
            iw = 2 * fw + zw;
          return Fw.createElement(hw.b, {
            className: Aw
          }, lw || dw ? Fw.createElement("defs", null, Fw.createElement("clipPath", {
            id: "clipPath-".concat(qw)
          }, Fw.createElement("rect", {
            x: lw ? ew : ew - Qw / 2,
            y: dw ? Kw : Kw - Zw / 2,
            width: lw ? Qw : 2 * Qw,
            height: dw ? Zw : 2 * Zw
          })), !Sw && Fw.createElement("clipPath", {
            id: "clipPath-dots-".concat(qw)
          }, Fw.createElement("rect", {
            x: ew - iw / 2,
            y: Kw - iw / 2,
            width: Qw + iw,
            height: Zw + iw
          }))) : null, !aw && this.renderCurve(Hw, qw), this.renderErrorBar(Hw, qw), (aw || Dw) && this.renderDots(Hw, Sw, qw), (!gw || sw) && Ew.d.renderCallByParent(this.props, uw))
        }
      }], pw = [{
        key: "getDerivedStateFromProps",
        value: function(ww, Pw) {
          return ww.animationId !== Pw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            prevPoints: Pw.curPoints
          } : ww.points !== Pw.curPoints ? {
            curPoints: ww.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ww, Pw) {
          for (var Uw = ww.length % 2 !== 0 ? [].concat(mw(ww), [0]) : ww, Fw = [], Dw = 0; Dw < Pw; ++Dw) Fw = [].concat(mw(Fw), mw(Uw));
          return Fw
        }
      }, {
        key: "renderDotItem",
        value: function(ww, Pw) {
          var Uw;
          if (Fw.isValidElement(ww)) Uw = Fw.cloneElement(ww, Pw);
          else if (jw()(ww)) Uw = ww(Pw);
          else {
            var Dw = Pw.key,
              uw = dw(Pw, Aw),
              pw = (0, tw.e)("recharts-line-dot", "boolean" !== typeof ww ? ww.className : "");
            Uw = Fw.createElement(Qw.c, Hw({
              key: Dw
            }, uw, {
              className: pw
            }))
          }
          return Uw
        }
      }], uw && Bw(Uw.prototype, uw), pw && Bw(Uw, pw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, uw, pw
    }(Fw.PureComponent);
    kw(Gw, "displayName", "Line"), kw(Gw, "defaultProps", {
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
      isAnimationActive: !nw.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), kw(Gw, "getComposedData", (function(ww) {
      var Pw = ww.props,
        Uw = ww.xAxis,
        Fw = ww.yAxis,
        Dw = ww.xAxisTicks,
        uw = ww.yAxisTicks,
        jw = ww.dataKey,
        pw = ww.bandSize,
        Lw = ww.displayedData,
        Kw = ww.offset,
        tw = Pw.layout;
      return Mw({
        points: Lw.map((function(ww, Pw) {
          var Lw = (0, sw.eb)(ww, jw);
          return "horizontal" === tw ? {
            x: (0, sw.J)({
              axis: Uw,
              ticks: Dw,
              bandSize: pw,
              entry: ww,
              index: Pw
            }),
            y: ow()(Lw) ? null : Fw.scale(Lw),
            value: Lw,
            payload: ww
          } : {
            x: ow()(Lw) ? null : Uw.scale(Lw),
            y: (0, sw.J)({
              axis: Fw,
              ticks: uw,
              bandSize: pw,
              entry: ww,
              index: Pw
            }),
            value: Lw,
            payload: ww
          }
        })),
        layout: tw
      }, Kw)
    }))
  },
  9231: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => zw
    });
    var Fw = Uw(76),
      Dw = Uw(8243),
      uw = Uw.n(Dw),
      jw = Uw(9233),
      pw = Uw.n(jw),
      ow = Uw(8052),
      Lw = Uw(8910),
      Kw = Uw(9138),
      tw = Uw(9144),
      ew = Uw(8143),
      Qw = Uw(9153),
      hw = Uw(8399),
      Ew = Uw(8405),
      Zw = Uw(9243);

    function gw(ww) {
      return gw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, gw(ww)
    }

    function Ww(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, qw(Fw.key), Fw)
      }
    }

    function nw(ww, Pw, Uw) {
      return Pw = aw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === gw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, sw() ? Reflect.construct(Pw, Uw || [], aw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function sw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (sw = function() {
        return !!ww
      })()
    }

    function aw(ww) {
      return aw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, aw(ww)
    }

    function Aw(ww, Pw) {
      return Aw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Aw(ww, Pw)
    }

    function lw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function dw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? lw(Object(Uw), !0).forEach((function(Pw) {
          Hw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : lw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Hw(ww, Pw, Uw) {
      return (Pw = qw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function qw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != gw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != gw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == gw(Pw) ? Pw : Pw + ""
    }

    function Mw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return mw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return mw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function fw() {
      return fw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, fw.apply(this, arguments)
    }

    function Bw(ww) {
      var Pw = ww.x,
        Uw = ww.y,
        Dw = ww.segment,
        jw = ww.xAxisId,
        gw = ww.yAxisId,
        Ww = ww.shape,
        nw = ww.className,
        sw = ww.alwaysShow,
        aw = (0, Zw.n)(),
        Aw = (0, Zw.w)(jw),
        lw = (0, Zw.A)(gw),
        Hw = (0, Zw.s)();
      if (!aw || !Hw) return null;
      (0, hw.d)(void 0 === sw, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var qw = function(ww, Pw, Uw, Fw, Dw, uw, jw, ow, Lw) {
        var Kw = Dw.x,
          ew = Dw.y,
          Qw = Dw.width,
          hw = Dw.height;
        if (Uw) {
          var Ew = Lw.y,
            Zw = ww.y.apply(Ew, {
              position: uw
            });
          if ((0, tw.d)(Lw, "discard") && !ww.y.isInRange(Zw)) return null;
          var gw = [{
            x: Kw + Qw,
            y: Zw
          }, {
            x: Kw,
            y: Zw
          }];
          return "left" === ow ? gw.reverse() : gw
        }
        if (Pw) {
          var Ww = Lw.x,
            nw = ww.x.apply(Ww, {
              position: uw
            });
          if ((0, tw.d)(Lw, "discard") && !ww.x.isInRange(nw)) return null;
          var sw = [{
            x: nw,
            y: ew + hw
          }, {
            x: nw,
            y: ew
          }];
          return "top" === jw ? sw.reverse() : sw
        }
        if (Fw) {
          var aw = Lw.segment.map((function(Pw) {
            return ww.apply(Pw, {
              position: uw
            })
          }));
          return (0, tw.d)(Lw, "discard") && pw()(aw, (function(Pw) {
            return !ww.isInRange(Pw)
          })) ? null : aw
        }
        return null
      }((0, Qw.c)({
        x: Aw.scale,
        y: lw.scale
      }), (0, ew.y)(Pw), (0, ew.y)(Uw), Dw && 2 === Dw.length, Hw, ww.position, Aw.orientation, lw.orientation, ww);
      if (!qw) return null;
      var mw = Mw(qw, 2),
        Bw = mw[0],
        zw = Bw.x,
        Yw = Bw.y,
        Sw = mw[1],
        iw = Sw.x,
        kw = Sw.y,
        xw = dw(dw({
          clipPath: (0, tw.d)(ww, "hidden") ? "url(#".concat(aw, ")") : void 0
        }, (0, Ew.b)(ww, !0)), {}, {
          x1: zw,
          y1: Yw,
          x2: iw,
          y2: kw
        });
      return Fw.createElement(Lw.b, {
        className: (0, ow.e)("recharts-reference-line", nw)
      }, function(ww, Pw) {
        return Fw.isValidElement(ww) ? Fw.cloneElement(ww, Pw) : uw()(ww) ? ww(Pw) : Fw.createElement("line", fw({}, Pw, {
          className: "recharts-reference-line-line"
        }))
      }(Ww, xw), Kw.e.renderCallByParent(ww, (0, Qw.h)({
        x1: zw,
        y1: Yw,
        x2: iw,
        y2: kw
      })))
    }
    var zw = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), nw(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Aw(ww, Pw)
      }(Pw, ww), Uw = Pw, (Dw = [{
        key: "render",
        value: function() {
          return Fw.createElement(Bw, this.props)
        }
      }]) && Ww(Uw.prototype, Dw), uw && Ww(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.Component);
    Hw(zw, "displayName", "ReferenceLine"), Hw(zw, "defaultProps", {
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
  9284: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ww
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(9243),
      jw = Uw(9290),
      pw = Uw(9064);

    function ow(ww) {
      return ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ow(ww)
    }

    function Lw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Ew(Fw.key), Fw)
      }
    }

    function Kw(ww, Pw, Uw) {
      return Pw = ew(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === ow(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, tw() ? Reflect.construct(Pw, Uw || [], ew(ww).constructor) : Pw.apply(ww, Uw))
    }

    function tw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (tw = function() {
        return !!ww
      })()
    }

    function ew(ww) {
      return ew = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, ew(ww)
    }

    function Qw(ww, Pw) {
      return Qw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Qw(ww, Pw)
    }

    function hw(ww, Pw, Uw) {
      return (Pw = Ew(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Ew(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != ow(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != ow(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == ow(Pw) ? Pw : Pw + ""
    }

    function Zw() {
      return Zw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Zw.apply(this, arguments)
    }

    function gw(ww) {
      var Pw = ww.xAxisId,
        Uw = (0, uw.m)(),
        ow = (0, uw.i)(),
        Lw = (0, uw.w)(Pw);
      return null == Lw ? null : Fw.createElement(jw.d, Zw({}, Lw, {
        className: (0, Dw.e)("recharts-".concat(Lw.axisType, " ").concat(Lw.axisType), Lw.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Uw,
          height: ow
        },
        ticksGenerator: function(ww) {
          return (0, pw.Z)(ww, !0)
        }
      }))
    }
    var Ww = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), Kw(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Qw(ww, Pw)
      }(Pw, ww), Uw = Pw, (Dw = [{
        key: "render",
        value: function() {
          return Fw.createElement(gw, this.props)
        }
      }]) && Lw(Uw.prototype, Dw), uw && Lw(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.Component);
    hw(Ww, "displayName", "XAxis"), hw(Ww, "defaultProps", {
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
  9303: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ww
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(9243),
      jw = Uw(9290),
      pw = Uw(9064);

    function ow(ww) {
      return ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ow(ww)
    }

    function Lw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Ew(Fw.key), Fw)
      }
    }

    function Kw(ww, Pw, Uw) {
      return Pw = ew(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === ow(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, tw() ? Reflect.construct(Pw, Uw || [], ew(ww).constructor) : Pw.apply(ww, Uw))
    }

    function tw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (tw = function() {
        return !!ww
      })()
    }

    function ew(ww) {
      return ew = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, ew(ww)
    }

    function Qw(ww, Pw) {
      return Qw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Qw(ww, Pw)
    }

    function hw(ww, Pw, Uw) {
      return (Pw = Ew(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Ew(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != ow(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != ow(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == ow(Pw) ? Pw : Pw + ""
    }

    function Zw() {
      return Zw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Zw.apply(this, arguments)
    }
    var gw = function(ww) {
        var Pw = ww.yAxisId,
          Uw = (0, uw.m)(),
          ow = (0, uw.i)(),
          Lw = (0, uw.A)(Pw);
        return null == Lw ? null : Fw.createElement(jw.d, Zw({}, Lw, {
          className: (0, Dw.e)("recharts-".concat(Lw.axisType, " ").concat(Lw.axisType), Lw.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Uw,
            height: ow
          },
          ticksGenerator: function(ww) {
            return (0, pw.Z)(ww, !0)
          }
        }))
      },
      Ww = function(ww) {
        function Pw() {
          return function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, Pw), Kw(this, Pw, arguments)
        }
        return function(ww, Pw) {
          if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(Pw && Pw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), Pw && Qw(ww, Pw)
        }(Pw, ww), Uw = Pw, (Dw = [{
          key: "render",
          value: function() {
            return Fw.createElement(gw, this.props)
          }
        }]) && Lw(Uw.prototype, Dw), uw && Lw(Uw, uw), Object.defineProperty(Uw, "prototype", {
          writable: !1
        }), Uw;
        var Uw, Dw, uw
      }(Fw.Component);
    hw(Ww, "displayName", "YAxis"), hw(Ww, "defaultProps", {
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
  9296: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew
    });
    var Fw = Uw(8243),
      Dw = Uw.n(Fw),
      uw = Uw(8143),
      jw = Uw(9062),
      pw = Uw(8920),
      ow = Uw(9153);

    function Lw(ww, Pw, Uw) {
      if (Pw < 1) return [];
      if (1 === Pw && void 0 === Uw) return ww;
      for (var Fw = [], Dw = 0; Dw < ww.length; Dw += Pw) {
        if (void 0 !== Uw && !0 !== Uw(ww[Dw])) return;
        Fw.push(ww[Dw])
      }
      return Fw
    }

    function Kw(ww, Pw, Uw, Fw, Dw) {
      if (ww * Pw < ww * Fw || ww * Pw > ww * Dw) return !1;
      var uw = Uw();
      return ww * (Pw - ww * uw / 2 - Fw) >= 0 && ww * (Pw + ww * uw / 2 - Dw) <= 0
    }

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }

    function ew(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Qw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? ew(Object(Uw), !0).forEach((function(Pw) {
          hw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : ew(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function hw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != tw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != tw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == tw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Ew(ww, Pw, Uw) {
      var Fw = ww.yt,
        tw = ww.ticks,
        ew = ww.viewBox,
        hw = ww.minTickGap,
        Ew = ww.orientation,
        Zw = ww.interval,
        gw = ww.tickFormatter,
        Ww = ww.unit,
        nw = ww.angle;
      if (!tw || !tw.length || !Fw) return [];
      if ((0, uw.B)(Zw) || pw.b.isSsr) return function(ww, Pw) {
        return Lw(ww, Pw + 1)
      }(tw, "number" === typeof Zw && (0, uw.B)(Zw) ? Zw : 0);
      var sw = [],
        aw = "top" === Ew || "bottom" === Ew ? "width" : "height",
        Aw = Ww && "width" === aw ? (0, jw.f)(Ww, {
          fontSize: Pw,
          letterSpacing: Uw
        }) : {
          width: 0,
          height: 0
        },
        lw = function(ww, Fw) {
          var uw = Dw()(gw) ? gw(ww.value, Fw) : ww.value;
          return "width" === aw ? function(ww, Pw, Uw) {
            var Fw = {
              width: ww.width + Pw.width,
              height: ww.height + Pw.height
            };
            return (0, ow.f)(Fw, Uw)
          }((0, jw.f)(uw, {
            fontSize: Pw,
            letterSpacing: Uw
          }), Aw, nw) : (0, jw.f)(uw, {
            fontSize: Pw,
            letterSpacing: Uw
          })[aw]
        },
        dw = tw.length >= 2 ? (0, uw.F)(tw[1].coordinate - tw[0].coordinate) : 1,
        Hw = function(ww, Pw, Uw) {
          var Fw = "width" === Uw,
            Dw = ww.x,
            uw = ww.y,
            jw = ww.width,
            pw = ww.height;
          return 1 === Pw ? {
            start: Fw ? Dw : uw,
            end: Fw ? Dw + jw : uw + pw
          } : {
            start: Fw ? Dw + jw : uw + pw,
            end: Fw ? Dw : uw
          }
        }(ew, dw, aw);
      return "equidistantPreserveStart" === Zw ? function(ww, Pw, Uw, Fw, Dw) {
        for (var uw, jw = (Fw || []).slice(), pw = Pw.start, ow = Pw.end, tw = 0, ew = 1, Qw = pw, hw = function() {
            var Pw = null === Fw || void 0 === Fw ? void 0 : Fw[tw];
            if (void 0 === Pw) return {
              v: Lw(Fw, ew)
            };
            var uw, jw = tw,
              hw = function() {
                return void 0 === uw && (uw = Uw(Pw, jw)), uw
              },
              Ew = Pw.coordinate,
              Zw = 0 === tw || Kw(ww, Ew, hw, Qw, ow);
            Zw || (tw = 0, Qw = pw, ew += 1), Zw && (Qw = Ew + ww * (hw() / 2 + Dw), tw += ew)
          }; ew <= jw.length;)
          if (uw = hw()) return uw.v;
        return []
      }(dw, Hw, lw, tw, hw) : (sw = "preserveStart" === Zw || "preserveStartEnd" === Zw ? function(ww, Pw, Uw, Fw, Dw, uw) {
        var jw = (Fw || []).slice(),
          pw = jw.length,
          ow = Pw.start,
          Lw = Pw.end;
        if (uw) {
          var tw = Fw[pw - 1],
            ew = Uw(tw, pw - 1),
            hw = ww * (tw.coordinate + ww * ew / 2 - Lw);
          jw[pw - 1] = tw = Qw(Qw({}, tw), {}, {
            tickCoord: hw > 0 ? tw.coordinate - hw * ww : tw.coordinate
          }), Kw(ww, tw.tickCoord, (function() {
            return ew
          }), ow, Lw) && (Lw = tw.tickCoord - ww * (ew / 2 + Dw), jw[pw - 1] = Qw(Qw({}, tw), {}, {
            isShow: !0
          }))
        }
        for (var Ew = uw ? pw - 1 : pw, Zw = function(Pw) {
            var Fw, uw = jw[Pw],
              pw = function() {
                return void 0 === Fw && (Fw = Uw(uw, Pw)), Fw
              };
            if (0 === Pw) {
              var tw = ww * (uw.coordinate - ww * pw() / 2 - ow);
              jw[Pw] = uw = Qw(Qw({}, uw), {}, {
                tickCoord: tw < 0 ? uw.coordinate - tw * ww : uw.coordinate
              })
            } else jw[Pw] = uw = Qw(Qw({}, uw), {}, {
              tickCoord: uw.coordinate
            });
            Kw(ww, uw.tickCoord, pw, ow, Lw) && (ow = uw.tickCoord + ww * (pw() / 2 + Dw), jw[Pw] = Qw(Qw({}, uw), {}, {
              isShow: !0
            }))
          }, gw = 0; gw < Ew; gw++) Zw(gw);
        return jw
      }(dw, Hw, lw, tw, hw, "preserveStartEnd" === Zw) : function(ww, Pw, Uw, Fw, Dw) {
        for (var uw = (Fw || []).slice(), jw = uw.length, pw = Pw.start, ow = Pw.end, Lw = function(Pw) {
            var Fw, Lw = uw[Pw],
              tw = function() {
                return void 0 === Fw && (Fw = Uw(Lw, Pw)), Fw
              };
            if (Pw === jw - 1) {
              var ew = ww * (Lw.coordinate + ww * tw() / 2 - ow);
              uw[Pw] = Lw = Qw(Qw({}, Lw), {}, {
                tickCoord: ew > 0 ? Lw.coordinate - ew * ww : Lw.coordinate
              })
            } else uw[Pw] = Lw = Qw(Qw({}, Lw), {}, {
              tickCoord: Lw.coordinate
            });
            Kw(ww, Lw.tickCoord, tw, pw, ow) && (ow = Lw.tickCoord - ww * (tw() / 2 + Dw), uw[Pw] = Qw(Qw({}, Lw), {}, {
              isShow: !0
            }))
          }, tw = jw - 1; tw >= 0; tw--) Lw(tw);
        return uw
      }(dw, Hw, lw, tw, hw), sw.filter((function(ww) {
        return ww.isShow
      })))
    }
  },
  9311: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow
    });
    var Fw = Uw(8426),
      Dw = Uw(9179),
      uw = Uw(9284),
      jw = Uw(9303),
      pw = Uw(9153),
      ow = (0, Fw.b)({
        chartName: "BarChart",
        GraphicalChild: Dw.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: uw.c
        }, {
          axisType: "yAxis",
          AxisComp: jw.c
        }],
        formatAxisMap: pw.d
      })
  },
  8418: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uP
    });
    var Fw = Uw(8426),
      Dw = Uw(9272),
      uw = Uw(9179),
      jw = Uw(9276),
      pw = Uw(76),
      ow = Uw(9057),
      Lw = Uw(8390),
      Kw = Uw.n(Lw),
      tw = Uw(9114),
      ew = Uw.n(tw),
      Qw = Uw(8243),
      hw = Uw.n(Qw),
      Ew = Uw(8052),
      Zw = Uw(8910),
      gw = Uw(9191),
      Ww = Uw(8405),
      nw = Uw(8920);

    function sw(ww) {
      return sw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sw(ww)
    }

    function aw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Mw(Fw.key), Fw)
      }
    }

    function Aw(ww, Pw, Uw) {
      return Pw = dw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === sw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, lw() ? Reflect.construct(Pw, Uw || [], dw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function lw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (lw = function() {
        return !!ww
      })()
    }

    function dw(ww) {
      return dw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, dw(ww)
    }

    function Hw(ww, Pw) {
      return Hw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Hw(ww, Pw)
    }

    function qw(ww, Pw, Uw) {
      return (Pw = Mw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Mw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != sw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != sw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == sw(Pw) ? Pw : Pw + ""
    }
    var mw = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), Aw(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Hw(ww, Pw)
      }(Pw, ww), Uw = Pw, (Fw = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && aw(Uw.prototype, Fw), Dw && aw(Uw, Dw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Fw, Dw
    }(pw.Component);
    qw(mw, "displayName", "ZAxis"), qw(mw, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var fw = Uw(9264),
      Bw = Uw(9120),
      zw = Uw(9188),
      Yw = Uw(8143),
      Sw = Uw(9064),
      iw = Uw(8416),
      kw = Uw(8989),
      xw = Uw(9203),
      Gw = ["option", "isActive"];

    function vw() {
      return vw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, vw.apply(this, arguments)
    }

    function Cw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function yw(ww) {
      var Pw = ww.option,
        Uw = ww.isActive,
        Fw = Cw(ww, Gw);
      return "string" === typeof Pw ? pw.createElement(xw.b, vw({
        option: pw.createElement(kw.d, vw({
          type: Pw
        }, Fw)),
        isActive: Uw,
        shapeType: "symbols"
      }, Fw)) : pw.createElement(xw.b, vw({
        option: Pw,
        isActive: Uw,
        shapeType: "symbols"
      }, Fw))
    }

    function Rw(ww) {
      return Rw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Rw(ww)
    }

    function Ow() {
      return Ow = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Ow.apply(this, arguments)
    }

    function Tw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Jw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Tw(Object(Uw), !0).forEach((function(Pw) {
          bw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Tw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Vw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, wP(Fw.key), Fw)
      }
    }

    function rw(ww, Pw, Uw) {
      return Pw = Xw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === Rw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Iw() ? Reflect.construct(Pw, Uw || [], Xw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Iw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Iw = function() {
        return !!ww
      })()
    }

    function Xw(ww) {
      return Xw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Xw(ww)
    }

    function Nw(ww, Pw) {
      return Nw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Nw(ww, Pw)
    }

    function bw(ww, Pw, Uw) {
      return (Pw = wP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function wP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != Rw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != Rw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Rw(Pw) ? Pw : Pw + ""
    }
    var PP = function(ww) {
      function Pw() {
        var ww;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw);
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        return bw(ww = rw(this, Pw, [].concat(Fw)), "state", {
          isAnimationFinished: !1
        }), bw(ww, "handleAnimationEnd", (function() {
          ww.setState({
            isAnimationFinished: !0
          })
        })), bw(ww, "handleAnimationStart", (function() {
          ww.setState({
            isAnimationFinished: !1
          })
        })), bw(ww, "id", (0, Yw.H)("recharts-scatter-")), ww
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Nw(ww, Pw)
      }(Pw, ww), Uw = Pw, Fw = [{
        key: "renderSymbolsStatically",
        value: function(ww) {
          var Pw = this,
            Uw = this.props,
            Fw = Uw.shape,
            Dw = Uw.activeShape,
            uw = Uw.activeIndex,
            jw = (0, Ww.b)(this.props, !1);
          return ww.map((function(ww, Uw) {
            var ow = uw === Uw,
              Lw = ow ? Dw : Fw,
              Kw = Jw(Jw({}, jw), ww);
            return pw.createElement(Zw.b, Ow({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ww || void 0 === ww ? void 0 : ww.cx, "-").concat(null === ww || void 0 === ww ? void 0 : ww.cy, "-").concat(null === ww || void 0 === ww ? void 0 : ww.size, "-").concat(Uw)
            }, (0, iw.l)(Pw.props, ww, Uw), {
              role: "img"
            }), pw.createElement(yw, Ow({
              option: Lw,
              isActive: ow,
              key: "symbol-".concat(Uw)
            }, Kw)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.points,
            Fw = Pw.isAnimationActive,
            Dw = Pw.animationBegin,
            uw = Pw.animationDuration,
            jw = Pw.animationEasing,
            Lw = Pw.animationId,
            Kw = this.state.prevPoints;
          return pw.createElement(ow.e, {
            zt: Dw,
            duration: uw,
            isActive: Fw,
            easing: jw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Lw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Pw) {
            var Fw = Pw.t,
              Dw = Uw.map((function(ww, Pw) {
                var Uw = Kw && Kw[Pw];
                if (Uw) {
                  var Dw = (0, Yw.u)(Uw.cx, ww.cx),
                    uw = (0, Yw.u)(Uw.cy, ww.cy),
                    jw = (0, Yw.u)(Uw.size, ww.size);
                  return Jw(Jw({}, ww), {}, {
                    cx: Dw(Fw),
                    cy: uw(Fw),
                    size: jw(Fw)
                  })
                }
                var pw = (0, Yw.u)(0, ww.size);
                return Jw(Jw({}, ww), {}, {
                  size: pw(Fw)
                })
              }));
            return pw.createElement(Zw.b, null, ww.renderSymbolsStatically(Dw))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ww = this.props,
            Pw = ww.points,
            Uw = ww.isAnimationActive,
            Fw = this.state.prevPoints;
          return !(Uw && Pw && Pw.length) || Fw && ew()(Fw, Pw) ? this.renderSymbolsStatically(Pw) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ww = this.props,
            Pw = ww.points,
            Uw = ww.xAxis,
            Fw = ww.yAxis,
            Dw = ww.children,
            uw = (0, Ww.c)(Dw, Bw.c);
          return uw ? uw.map((function(ww, Dw) {
            var uw = ww.props,
              jw = uw.direction,
              ow = uw.dataKey;
            return pw.cloneElement(ww, {
              key: "".concat(jw, "-").concat(ow, "-").concat(Pw[Dw]),
              data: Pw,
              xAxis: Uw,
              yAxis: Fw,
              layout: "x" === jw ? "vertical" : "horizontal",
              dataPointFormatter: function(ww, Pw) {
                return {
                  x: ww.cx,
                  y: ww.cy,
                  value: "x" === jw ? +ww.node.x : +ww.node.y,
                  errorVal: (0, Sw.eb)(ww, Pw)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ww, Pw, Uw = this.props,
            Fw = Uw.points,
            Dw = Uw.line,
            uw = Uw.lineType,
            jw = Uw.lineJointType,
            ow = (0, Ww.b)(this.props, !1),
            Lw = (0, Ww.b)(Dw, !1);
          if ("joint" === uw) ww = Fw.map((function(ww) {
            return {
              x: ww.cx,
              y: ww.cy
            }
          }));
          else if ("fitting" === uw) {
            var Kw = (0, Yw.k)(Fw),
              tw = Kw.xmin,
              ew = Kw.xmax,
              Qw = Kw.a,
              Ew = Kw.b,
              gw = function(ww) {
                return Qw * ww + Ew
              };
            ww = [{
              x: tw,
              y: gw(tw)
            }, {
              x: ew,
              y: gw(ew)
            }]
          }
          var nw = Jw(Jw(Jw({}, ow), {}, {
            fill: "none",
            stroke: ow && ow.fill
          }, Lw), {}, {
            points: ww
          });
          return Pw = pw.isValidElement(Dw) ? pw.cloneElement(Dw, nw) : hw()(Dw) ? Dw(nw) : pw.createElement(fw.d, Ow({}, nw, {
            type: jw
          })), pw.createElement(Zw.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, Pw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            Pw = ww.hide,
            Uw = ww.points,
            Fw = ww.line,
            Dw = ww.className,
            uw = ww.xAxis,
            jw = ww.yAxis,
            ow = ww.left,
            Lw = ww.top,
            tw = ww.width,
            ew = ww.height,
            Qw = ww.id,
            hw = ww.isAnimationActive;
          if (Pw || !Uw || !Uw.length) return null;
          var Ww = this.state.isAnimationFinished,
            nw = (0, Ew.e)("recharts-scatter", Dw),
            sw = uw && uw.allowDataOverflow,
            aw = jw && jw.allowDataOverflow,
            Aw = sw || aw,
            lw = Kw()(Qw) ? this.id : Qw;
          return pw.createElement(Zw.b, {
            className: nw,
            clipPath: Aw ? "url(#clipPath-".concat(lw, ")") : null
          }, sw || aw ? pw.createElement("defs", null, pw.createElement("clipPath", {
            id: "clipPath-".concat(lw)
          }, pw.createElement("rect", {
            x: sw ? ow : ow - tw / 2,
            y: aw ? Lw : Lw - ew / 2,
            width: sw ? tw : 2 * tw,
            height: aw ? ew : 2 * ew
          }))) : null, Fw && this.renderLine(), this.renderErrorBar(), pw.createElement(Zw.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!hw || Ww) && gw.d.renderCallByParent(this.props, Uw))
        }
      }], Dw = [{
        key: "getDerivedStateFromProps",
        value: function(ww, Pw) {
          return ww.animationId !== Pw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            prevPoints: Pw.curPoints
          } : ww.points !== Pw.curPoints ? {
            curPoints: ww.points
          } : null
        }
      }], Fw && Vw(Uw.prototype, Fw), Dw && Vw(Uw, Dw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Fw, Dw
    }(pw.PureComponent);
    bw(PP, "displayName", "Scatter"), bw(PP, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !nw.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), bw(PP, "getComposedData", (function(ww) {
      var Pw = ww.xAxis,
        Uw = ww.yAxis,
        Fw = ww.zAxis,
        Dw = ww.item,
        uw = ww.displayedData,
        jw = ww.xAxisTicks,
        pw = ww.yAxisTicks,
        ow = ww.offset,
        Lw = Dw.props.tooltipType,
        tw = (0, Ww.c)(Dw.props.children, zw.d),
        ew = Kw()(Pw.dataKey) ? Dw.props.dataKey : Pw.dataKey,
        Qw = Kw()(Uw.dataKey) ? Dw.props.dataKey : Uw.dataKey,
        hw = Fw && Fw.dataKey,
        Ew = Fw ? Fw.range : mw.defaultProps.range,
        Zw = Ew && Ew[0],
        gw = Pw.scale.bandwidth ? Pw.scale.bandwidth() : 0,
        nw = Uw.scale.bandwidth ? Uw.scale.bandwidth() : 0,
        sw = uw.map((function(ww, uw) {
          var ow = (0, Sw.eb)(ww, ew),
            Ew = (0, Sw.eb)(ww, Qw),
            Ww = !Kw()(hw) && (0, Sw.eb)(ww, hw) || "-",
            sw = [{
              name: Kw()(Pw.dataKey) ? Dw.props.name : Pw.name || Pw.dataKey,
              unit: Pw.unit || "",
              value: ow,
              payload: ww,
              dataKey: ew,
              type: Lw
            }, {
              name: Kw()(Uw.dataKey) ? Dw.props.name : Uw.name || Uw.dataKey,
              unit: Uw.unit || "",
              value: Ew,
              payload: ww,
              dataKey: Qw,
              type: Lw
            }];
          "-" !== Ww && sw.push({
            name: Fw.name || Fw.dataKey,
            unit: Fw.unit || "",
            value: Ww,
            payload: ww,
            dataKey: hw,
            type: Lw
          });
          var aw = (0, Sw.J)({
              axis: Pw,
              ticks: jw,
              bandSize: gw,
              entry: ww,
              index: uw,
              dataKey: ew
            }),
            Aw = (0, Sw.J)({
              axis: Uw,
              ticks: pw,
              bandSize: nw,
              entry: ww,
              index: uw,
              dataKey: Qw
            }),
            lw = "-" !== Ww ? Fw.scale(Ww) : Zw,
            dw = Math.sqrt(Math.max(lw, 0) / Math.PI);
          return Jw(Jw({}, ww), {}, {
            cx: aw,
            cy: Aw,
            x: aw - dw,
            y: Aw - dw,
            xAxis: Pw,
            yAxis: Uw,
            zAxis: Fw,
            width: 2 * dw,
            height: 2 * dw,
            size: lw,
            node: {
              x: ow,
              y: Ew,
              z: Ww
            },
            tooltipPayload: sw,
            tooltipPosition: {
              x: aw,
              y: Aw
            },
            payload: ww
          }, tw && tw[uw] && tw[uw].props)
        }));
      return Jw({
        points: sw
      }, ow)
    }));
    var UP = Uw(9284),
      FP = Uw(9303),
      DP = Uw(9153),
      uP = (0, Fw.b)({
        chartName: "ComposedChart",
        GraphicalChild: [jw.d, Dw.c, uw.d, PP],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: UP.c
        }, {
          axisType: "yAxis",
          AxisComp: FP.c
        }, {
          axisType: "zAxis",
          AxisComp: mw
        }],
        formatAxisMap: DP.d
      })
  },
  8426: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => CU
    });
    var Fw = Uw(76),
      Dw = Uw(8390),
      uw = Uw.n(Dw),
      jw = Uw(8243),
      pw = Uw.n(jw),
      ow = Uw(8431),
      Lw = Uw.n(ow),
      Kw = Uw(8171),
      tw = Uw.n(Kw),
      ew = Uw(8478),
      Qw = Uw.n(ew),
      hw = Uw(8060),
      Ew = Uw.n(hw),
      Zw = Uw(8052),
      gw = Uw(8898),
      Ww = Uw(8903),
      nw = Uw(8910),
      sw = Uw(8915),
      aw = Uw(8983),
      Aw = Uw(9044),
      lw = Uw(9049),
      dw = Uw(8405),
      Hw = Uw(9068),
      qw = Uw(9060),
      Mw = Uw(9064),
      mw = Uw(8143);

    function fw(ww) {
      return fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, fw(ww)
    }

    function Bw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function zw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Bw(Object(Uw), !0).forEach((function(Pw) {
          Yw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Bw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Yw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != fw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != fw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == fw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var Sw = ["Webkit", "Moz", "O", "ms"];

    function iw(ww) {
      return iw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, iw(ww)
    }

    function kw() {
      return kw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, kw.apply(this, arguments)
    }

    function xw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Gw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? xw(Object(Uw), !0).forEach((function(Pw) {
          Tw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : xw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function vw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Jw(Fw.key), Fw)
      }
    }

    function Cw(ww, Pw, Uw) {
      return Pw = Rw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === iw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, yw() ? Reflect.construct(Pw, Uw || [], Rw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function yw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (yw = function() {
        return !!ww
      })()
    }

    function Rw(ww) {
      return Rw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Rw(ww)
    }

    function Ow(ww, Pw) {
      return Ow = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Ow(ww, Pw)
    }

    function Tw(ww, Pw, Uw) {
      return (Pw = Jw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Jw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != iw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != iw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == iw(Pw) ? Pw : Pw + ""
    }
    var Vw = function(ww) {
        return ww.changedTouches && !!ww.changedTouches.length
      },
      rw = function(ww) {
        function Pw(ww) {
          var Uw;
          return function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, Pw), Tw(Uw = Cw(this, Pw, [ww]), "handleDrag", (function(ww) {
            Uw.leaveTimer && (clearTimeout(Uw.leaveTimer), Uw.leaveTimer = null), Uw.state.isTravellerMoving ? Uw.handleTravellerMove(ww) : Uw.state.isSlideMoving && Uw.handleSlideDrag(ww)
          })), Tw(Uw, "handleTouchMove", (function(ww) {
            null != ww.changedTouches && ww.changedTouches.length > 0 && Uw.handleDrag(ww.changedTouches[0])
          })), Tw(Uw, "handleDragEnd", (function() {
            Uw.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ww = Uw.props,
                Pw = ww.endIndex,
                Fw = ww.onDragEnd,
                Dw = ww.startIndex;
              null === Fw || void 0 === Fw || Fw({
                endIndex: Pw,
                startIndex: Dw
              })
            })), Uw.detachDragEndListener()
          })), Tw(Uw, "handleLeaveWrapper", (function() {
            (Uw.state.isTravellerMoving || Uw.state.isSlideMoving) && (Uw.leaveTimer = window.setTimeout(Uw.handleDragEnd, Uw.props.leaveTimeOut))
          })), Tw(Uw, "handleEnterSlideOrTraveller", (function() {
            Uw.setState({
              isTextActive: !0
            })
          })), Tw(Uw, "handleLeaveSlideOrTraveller", (function() {
            Uw.setState({
              isTextActive: !1
            })
          })), Tw(Uw, "handleSlideDragStart", (function(ww) {
            var Pw = Vw(ww) ? ww.changedTouches[0] : ww;
            Uw.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: Pw.pageX
            }), Uw.attachDragEndListener()
          })), Uw.travellerDragStartHandlers = {
            startX: Uw.handleTravellerDragStart.bind(Uw, "startX"),
            endX: Uw.handleTravellerDragStart.bind(Uw, "endX")
          }, Uw.state = {}, Uw
        }
        return function(ww, Pw) {
          if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(Pw && Pw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), Pw && Ow(ww, Pw)
        }(Pw, ww), Uw = Pw, Dw = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ww) {
            var Uw = ww.startX,
              Fw = ww.endX,
              Dw = this.state.scaleValues,
              uw = this.props,
              jw = uw.gap,
              pw = uw.data.length - 1,
              ow = Math.min(Uw, Fw),
              Lw = Math.max(Uw, Fw),
              Kw = Pw.getIndexInRange(Dw, ow),
              tw = Pw.getIndexInRange(Dw, Lw);
            return {
              startIndex: Kw - Kw % jw,
              endIndex: tw === pw ? pw : tw - tw % jw
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ww) {
            var Pw = this.props,
              Uw = Pw.data,
              Fw = Pw.tickFormatter,
              Dw = Pw.dataKey,
              uw = (0, Mw.eb)(Uw[ww], Dw, ww);
            return pw()(Fw) ? Fw(uw, ww) : uw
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
          value: function(ww) {
            var Pw = this.state,
              Uw = Pw.slideMoveStartX,
              Fw = Pw.startX,
              Dw = Pw.endX,
              uw = this.props,
              jw = uw.x,
              pw = uw.width,
              ow = uw.travellerWidth,
              Lw = uw.startIndex,
              Kw = uw.endIndex,
              tw = uw.onChange,
              ew = ww.pageX - Uw;
            ew > 0 ? ew = Math.min(ew, jw + pw - ow - Dw, jw + pw - ow - Fw) : ew < 0 && (ew = Math.max(ew, jw - Fw, jw - Dw));
            var Qw = this.getIndex({
              startX: Fw + ew,
              endX: Dw + ew
            });
            Qw.startIndex === Lw && Qw.endIndex === Kw || !tw || tw(Qw), this.setState({
              startX: Fw + ew,
              endX: Dw + ew,
              slideMoveStartX: ww.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ww, Pw) {
            var Uw = Vw(Pw) ? Pw.changedTouches[0] : Pw;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ww,
              brushMoveStartX: Uw.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ww) {
            var Pw = this.state,
              Uw = Pw.brushMoveStartX,
              Fw = Pw.movingTravellerId,
              Dw = Pw.endX,
              uw = Pw.startX,
              jw = this.state[Fw],
              pw = this.props,
              ow = pw.x,
              Lw = pw.width,
              Kw = pw.travellerWidth,
              tw = pw.onChange,
              ew = pw.gap,
              Qw = pw.data,
              hw = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Ew = ww.pageX - Uw;
            Ew > 0 ? Ew = Math.min(Ew, ow + Lw - Kw - jw) : Ew < 0 && (Ew = Math.max(Ew, ow - jw)), hw[Fw] = jw + Ew;
            var Zw = this.getIndex(hw),
              gw = Zw.startIndex,
              Ww = Zw.endIndex;
            this.setState(Tw(Tw({}, Fw, jw + Ew), "brushMoveStartX", ww.pageX), (function() {
              tw && function() {
                var ww = Qw.length - 1;
                return "startX" === Fw && (Dw > uw ? gw % ew === 0 : Ww % ew === 0) || Dw < uw && Ww === ww || "endX" === Fw && (Dw > uw ? Ww % ew === 0 : gw % ew === 0) || Dw > uw && Ww === ww
              }() && tw(Zw)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ww, Pw) {
            var Uw = this,
              Fw = this.state,
              Dw = Fw.scaleValues,
              uw = Fw.startX,
              jw = Fw.endX,
              pw = this.state[Pw],
              ow = Dw.indexOf(pw);
            if (-1 !== ow) {
              var Lw = ow + ww;
              if (!(-1 === Lw || Lw >= Dw.length)) {
                var Kw = Dw[Lw];
                "startX" === Pw && Kw >= jw || "endX" === Pw && Kw <= uw || this.setState(Tw({}, Pw, Kw), (function() {
                  Uw.props.onChange(Uw.getIndex({
                    startX: Uw.state.startX,
                    endX: Uw.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ww = this.props,
              Pw = ww.x,
              Uw = ww.y,
              Dw = ww.width,
              uw = ww.height,
              jw = ww.fill,
              pw = ww.stroke;
            return Fw.createElement("rect", {
              stroke: pw,
              fill: jw,
              x: Pw,
              y: Uw,
              width: Dw,
              height: uw
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ww = this.props,
              Pw = ww.x,
              Uw = ww.y,
              Dw = ww.width,
              uw = ww.height,
              jw = ww.data,
              pw = ww.children,
              ow = ww.padding,
              Lw = Fw.Children.only(pw);
            return Lw ? Fw.cloneElement(Lw, {
              x: Pw,
              y: Uw,
              width: Dw,
              height: uw,
              margin: ow,
              compact: !0,
              data: jw
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ww, Uw) {
            var Dw, uw, jw = this,
              pw = this.props,
              ow = pw.y,
              Lw = pw.travellerWidth,
              Kw = pw.height,
              tw = pw.traveller,
              ew = pw.ariaLabel,
              Qw = pw.data,
              hw = pw.startIndex,
              Ew = pw.endIndex,
              Zw = Math.max(ww, this.props.x),
              gw = Gw(Gw({}, (0, dw.b)(this.props, !1)), {}, {
                x: Zw,
                y: ow,
                width: Lw,
                height: Kw
              }),
              Ww = ew || "Min value: ".concat(null === (Dw = Qw[hw]) || void 0 === Dw ? void 0 : Dw.name, ", Max value: ").concat(null === (uw = Qw[Ew]) || void 0 === uw ? void 0 : uw.name);
            return Fw.createElement(nw.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": Ww,
              "aria-valuenow": ww,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Uw],
              onTouchStart: this.travellerDragStartHandlers[Uw],
              onKeyDown: function(ww) {
                ["ArrowLeft", "ArrowRight"].includes(ww.key) && (ww.preventDefault(), ww.stopPropagation(), jw.handleTravellerMoveKeyboard("ArrowRight" === ww.key ? 1 : -1, Uw))
              },
              onFocus: function() {
                jw.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                jw.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, Pw.renderTraveller(tw, gw))
          }
        }, {
          key: "renderSlide",
          value: function(ww, Pw) {
            var Uw = this.props,
              Dw = Uw.y,
              uw = Uw.height,
              jw = Uw.stroke,
              pw = Uw.travellerWidth,
              ow = Math.min(ww, Pw) + pw,
              Lw = Math.max(Math.abs(Pw - ww) - pw, 0);
            return Fw.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: jw,
              fillOpacity: .2,
              x: ow,
              y: Dw,
              width: Lw,
              height: uw
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ww = this.props,
              Pw = ww.startIndex,
              Uw = ww.endIndex,
              Dw = ww.y,
              uw = ww.height,
              jw = ww.travellerWidth,
              pw = ww.stroke,
              ow = this.state,
              Lw = ow.startX,
              Kw = ow.endX,
              tw = {
                pointerEvents: "none",
                fill: pw
              };
            return Fw.createElement(nw.b, {
              className: "recharts-brush-texts"
            }, Fw.createElement(qw.b, kw({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Lw, Kw) - 5,
              y: Dw + uw / 2
            }, tw), this.getTextOfTick(Pw)), Fw.createElement(qw.b, kw({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Lw, Kw) + jw + 5,
              y: Dw + uw / 2
            }, tw), this.getTextOfTick(Uw)))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this.props,
              Pw = ww.data,
              Uw = ww.className,
              Dw = ww.children,
              uw = ww.x,
              jw = ww.y,
              pw = ww.width,
              ow = ww.height,
              Lw = ww.alwaysShowText,
              Kw = this.state,
              tw = Kw.startX,
              ew = Kw.endX,
              Qw = Kw.isTextActive,
              hw = Kw.isSlideMoving,
              Ew = Kw.isTravellerMoving,
              gw = Kw.isTravellerFocused;
            if (!Pw || !Pw.length || !(0, mw.B)(uw) || !(0, mw.B)(jw) || !(0, mw.B)(pw) || !(0, mw.B)(ow) || pw <= 0 || ow <= 0) return null;
            var Ww = (0, Zw.e)("recharts-brush", Uw),
              sw = 1 === Fw.Children.count(Dw),
              aw = function(ww, Pw) {
                if (!ww) return null;
                var Uw = ww.replace(/(\w)/, (function(ww) {
                    return ww.toUpperCase()
                  })),
                  Fw = Sw.reduce((function(ww, Fw) {
                    return zw(zw({}, ww), {}, Yw({}, Fw + Uw, Pw))
                  }), {});
                return Fw[ww] = Pw, Fw
              }("userSelect", "none");
            return Fw.createElement(nw.b, {
              className: Ww,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: aw
            }, this.renderBackground(), sw && this.renderPanorama(), this.renderSlide(tw, ew), this.renderTravellerLayer(tw, "startX"), this.renderTravellerLayer(ew, "endX"), (Qw || hw || Ew || gw || Lw) && this.renderText())
          }
        }], uw = [{
          key: "renderDefaultTraveller",
          value: function(ww) {
            var Pw = ww.x,
              Uw = ww.y,
              Dw = ww.width,
              uw = ww.height,
              jw = ww.stroke,
              pw = Math.floor(Uw + uw / 2) - 1;
            return Fw.createElement(Fw.Fragment, null, Fw.createElement("rect", {
              x: Pw,
              y: Uw,
              width: Dw,
              height: uw,
              fill: jw,
              stroke: "none"
            }), Fw.createElement("line", {
              x1: Pw + 1,
              y1: pw,
              x2: Pw + Dw - 1,
              y2: pw,
              fill: "none",
              stroke: "#fff"
            }), Fw.createElement("line", {
              x1: Pw + 1,
              y1: pw + 2,
              x2: Pw + Dw - 1,
              y2: pw + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ww, Uw) {
            return Fw.isValidElement(ww) ? Fw.cloneElement(ww, Uw) : pw()(ww) ? ww(Uw) : Pw.renderDefaultTraveller(Uw)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ww, Pw) {
            var Uw = ww.data,
              Fw = ww.width,
              Dw = ww.x,
              uw = ww.travellerWidth,
              jw = ww.updateId,
              pw = ww.startIndex,
              ow = ww.endIndex;
            if (Uw !== Pw.prevData || jw !== Pw.prevUpdateId) return Gw({
              prevData: Uw,
              prevTravellerWidth: uw,
              prevUpdateId: jw,
              prevX: Dw,
              prevWidth: Fw
            }, Uw && Uw.length ? function(ww) {
              var Pw = ww.data,
                Uw = ww.startIndex,
                Fw = ww.endIndex,
                Dw = ww.x,
                uw = ww.width,
                jw = ww.travellerWidth;
              if (!Pw || !Pw.length) return {};
              var pw = Pw.length,
                ow = (0, Hw.g)().domain(Lw()(0, pw)).range([Dw, Dw + uw - jw]),
                Kw = ow.domain().map((function(ww) {
                  return ow(ww)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: ow(Uw),
                endX: ow(Fw),
                scale: ow,
                scaleValues: Kw
              }
            }({
              data: Uw,
              width: Fw,
              x: Dw,
              travellerWidth: uw,
              startIndex: pw,
              endIndex: ow
            }) : {
              scale: null,
              scaleValues: null
            });
            if (Pw.scale && (Fw !== Pw.prevWidth || Dw !== Pw.prevX || uw !== Pw.prevTravellerWidth)) {
              Pw.scale.range([Dw, Dw + Fw - uw]);
              var Kw = Pw.scale.domain().map((function(ww) {
                return Pw.scale(ww)
              }));
              return {
                prevData: Uw,
                prevTravellerWidth: uw,
                prevUpdateId: jw,
                prevX: Dw,
                prevWidth: Fw,
                startX: Pw.scale(ww.startIndex),
                endX: Pw.scale(ww.endIndex),
                scaleValues: Kw
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ww, Pw) {
            for (var Uw = 0, Fw = ww.length - 1; Fw - Uw > 1;) {
              var Dw = Math.floor((Uw + Fw) / 2);
              ww[Dw] > Pw ? Fw = Dw : Uw = Dw
            }
            return Pw >= ww[Fw] ? Fw : Uw
          }
        }], Dw && vw(Uw.prototype, Dw), uw && vw(Uw, uw), Object.defineProperty(Uw, "prototype", {
          writable: !1
        }), Uw;
        var Uw, Dw, uw
      }(Fw.PureComponent);
    Tw(rw, "displayName", "Brush"), Tw(rw, "defaultProps", {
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
    var Iw = Uw(9062),
      Xw = Uw(9128),
      Nw = Uw(9138),
      bw = Uw(9144),
      wP = Uw(9153),
      PP = Uw(8399);

    function UP() {
      return UP = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, UP.apply(this, arguments)
    }

    function FP(ww) {
      return FP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, FP(ww)
    }

    function DP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function uP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? DP(Object(Uw), !0).forEach((function(Pw) {
          tP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : DP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function jP(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, eP(Fw.key), Fw)
      }
    }

    function pP(ww, Pw, Uw) {
      return Pw = LP(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === FP(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, oP() ? Reflect.construct(Pw, Uw || [], LP(ww).constructor) : Pw.apply(ww, Uw))
    }

    function oP() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (oP = function() {
        return !!ww
      })()
    }

    function LP(ww) {
      return LP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, LP(ww)
    }

    function KP(ww, Pw) {
      return KP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, KP(ww, Pw)
    }

    function tP(ww, Pw, Uw) {
      return (Pw = eP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function eP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != FP(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != FP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == FP(Pw) ? Pw : Pw + ""
    }
    var QP = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), pP(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && KP(ww, Pw)
      }(Pw, ww), Uw = Pw, (Dw = [{
        key: "render",
        value: function() {
          var ww = this.props,
            Uw = ww.x,
            Dw = ww.y,
            uw = ww.r,
            jw = ww.alwaysShow,
            pw = ww.clipPathId,
            ow = (0, mw.y)(Uw),
            Lw = (0, mw.y)(Dw);
          if ((0, PP.d)(void 0 === jw, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !ow || !Lw) return null;
          var Kw = function(ww) {
            var Pw = ww.x,
              Uw = ww.y,
              Fw = ww.xAxis,
              Dw = ww.yAxis,
              uw = (0, wP.c)({
                x: Fw.scale,
                y: Dw.scale
              }),
              jw = uw.apply({
                x: Pw,
                y: Uw
              }, {
                bandAware: !0
              });
            return (0, bw.d)(ww, "discard") && !uw.isInRange(jw) ? null : jw
          }(this.props);
          if (!Kw) return null;
          var tw = Kw.x,
            ew = Kw.y,
            Qw = this.props,
            hw = Qw.shape,
            Ew = Qw.className,
            gw = uP(uP({
              clipPath: (0, bw.d)(this.props, "hidden") ? "url(#".concat(pw, ")") : void 0
            }, (0, dw.b)(this.props, !0)), {}, {
              cx: tw,
              cy: ew
            });
          return Fw.createElement(nw.b, {
            className: (0, Zw.e)("recharts-reference-dot", Ew)
          }, Pw.renderDot(hw, gw), Nw.e.renderCallByParent(this.props, {
            x: tw - uw,
            y: ew - uw,
            width: 2 * uw,
            height: 2 * uw
          }))
        }
      }]) && jP(Uw.prototype, Dw), uw && jP(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.Component);
    tP(QP, "displayName", "ReferenceDot"), tP(QP, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), tP(QP, "renderDot", (function(ww, Pw) {
      return Fw.isValidElement(ww) ? Fw.cloneElement(ww, Pw) : pw()(ww) ? ww(Pw) : Fw.createElement(Aw.c, UP({}, Pw, {
        cx: Pw.cx,
        cy: Pw.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var hP = Uw(9231);

    function EP() {
      return EP = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, EP.apply(this, arguments)
    }

    function ZP(ww) {
      return ZP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ZP(ww)
    }

    function gP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function WP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? gP(Object(Uw), !0).forEach((function(Pw) {
          dP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : gP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function nP(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, HP(Fw.key), Fw)
      }
    }

    function sP(ww, Pw, Uw) {
      return Pw = AP(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === ZP(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, aP() ? Reflect.construct(Pw, Uw || [], AP(ww).constructor) : Pw.apply(ww, Uw))
    }

    function aP() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (aP = function() {
        return !!ww
      })()
    }

    function AP(ww) {
      return AP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, AP(ww)
    }

    function lP(ww, Pw) {
      return lP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, lP(ww, Pw)
    }

    function dP(ww, Pw, Uw) {
      return (Pw = HP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function HP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != ZP(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != ZP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == ZP(Pw) ? Pw : Pw + ""
    }
    var qP = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), sP(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && lP(ww, Pw)
      }(Pw, ww), Uw = Pw, (Dw = [{
        key: "render",
        value: function() {
          var ww = this.props,
            Uw = ww.x1,
            Dw = ww.x2,
            uw = ww.y1,
            jw = ww.y2,
            pw = ww.className,
            ow = ww.alwaysShow,
            Lw = ww.clipPathId;
          (0, PP.d)(void 0 === ow, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Kw = (0, mw.y)(Uw),
            tw = (0, mw.y)(Dw),
            ew = (0, mw.y)(uw),
            Qw = (0, mw.y)(jw),
            hw = this.props.shape;
          if (!Kw && !tw && !ew && !Qw && !hw) return null;
          var Ew = function(ww, Pw, Uw, Fw, Dw) {
            var uw = Dw.x1,
              jw = Dw.x2,
              pw = Dw.y1,
              ow = Dw.y2,
              Lw = Dw.xAxis,
              Kw = Dw.yAxis;
            if (!Lw || !Kw) return null;
            var tw = (0, wP.c)({
                x: Lw.scale,
                y: Kw.scale
              }),
              ew = {
                x: ww ? tw.x.apply(uw, {
                  position: "start"
                }) : tw.x.rangeMin,
                y: Uw ? tw.y.apply(pw, {
                  position: "start"
                }) : tw.y.rangeMin
              },
              Qw = {
                x: Pw ? tw.x.apply(jw, {
                  position: "end"
                }) : tw.x.rangeMax,
                y: Fw ? tw.y.apply(ow, {
                  position: "end"
                }) : tw.y.rangeMax
              };
            return !(0, bw.d)(Dw, "discard") || tw.isInRange(ew) && tw.isInRange(Qw) ? (0, wP.i)(ew, Qw) : null
          }(Kw, tw, ew, Qw, this.props);
          if (!Ew && !hw) return null;
          var gw = (0, bw.d)(this.props, "hidden") ? "url(#".concat(Lw, ")") : void 0;
          return Fw.createElement(nw.b, {
            className: (0, Zw.e)("recharts-reference-area", pw)
          }, Pw.renderRect(hw, WP(WP({
            clipPath: gw
          }, (0, dw.b)(this.props, !0)), Ew)), Nw.e.renderCallByParent(this.props, Ew))
        }
      }]) && nP(Uw.prototype, Dw), uw && nP(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.Component);

    function MP(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return mP(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return mP(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return mP(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mP(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    dP(qP, "displayName", "ReferenceArea"), dP(qP, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), dP(qP, "renderRect", (function(ww, Pw) {
      return Fw.isValidElement(ww) ? Fw.cloneElement(ww, Pw) : pw()(ww) ? ww(Pw) : Fw.createElement(lw.c, EP({}, Pw, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var fP = function(ww, Pw, Uw, Fw, Dw) {
        var uw = (0, dw.c)(ww, hP.c),
          jw = (0, dw.c)(ww, QP),
          pw = [].concat(MP(uw), MP(jw)),
          ow = (0, dw.c)(ww, qP),
          Lw = "".concat(Fw, "Id"),
          Kw = Fw[0],
          tw = Pw;
        if (pw.length && (tw = pw.reduce((function(ww, Pw) {
            if (Pw.props[Lw] === Uw && (0, bw.d)(Pw.props, "extendDomain") && (0, mw.B)(Pw.props[Kw])) {
              var Fw = Pw.props[Kw];
              return [Math.min(ww[0], Fw), Math.max(ww[1], Fw)]
            }
            return ww
          }), tw)), ow.length) {
          var ew = "".concat(Kw, "1"),
            Qw = "".concat(Kw, "2");
          tw = ow.reduce((function(ww, Pw) {
            if (Pw.props[Lw] === Uw && (0, bw.d)(Pw.props, "extendDomain") && (0, mw.B)(Pw.props[ew]) && (0, mw.B)(Pw.props[Qw])) {
              var Fw = Pw.props[ew],
                Dw = Pw.props[Qw];
              return [Math.min(ww[0], Fw, Dw), Math.max(ww[1], Fw, Dw)]
            }
            return ww
          }), tw)
        }
        return Dw && Dw.length && (tw = Dw.reduce((function(ww, Pw) {
          return (0, mw.B)(Pw) ? [Math.min(ww[0], Pw), Math.max(ww[1], Pw)] : ww
        }), tw)), tw
      },
      BP = Uw(9140),
      zP = Uw(8414),
      YP = Uw(33),
      SP = new(Uw.n(YP)()),
      iP = "recharts.syncMouseEvents",
      kP = Uw(8416);

    function xP(ww) {
      return xP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, xP(ww)
    }

    function GP(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, CP(Fw.key), Fw)
      }
    }

    function vP(ww, Pw, Uw) {
      return (Pw = CP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function CP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != xP(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != xP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == xP(Pw) ? Pw : Pw + ""
    }
    var yP = function() {
      return ww = function ww() {
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, ww), vP(this, "activeIndex", 0), vP(this, "coordinateList", []), vP(this, "layout", "horizontal")
      }, (Pw = [{
        key: "setDetails",
        value: function(ww) {
          var Pw, Uw = ww.coordinateList,
            Fw = void 0 === Uw ? null : Uw,
            Dw = ww.container,
            uw = void 0 === Dw ? null : Dw,
            jw = ww.layout,
            pw = void 0 === jw ? null : jw,
            ow = ww.offset,
            Lw = void 0 === ow ? null : ow,
            Kw = ww.mouseHandlerCallback,
            tw = void 0 === Kw ? null : Kw;
          this.coordinateList = null !== (Pw = null !== Fw && void 0 !== Fw ? Fw : this.coordinateList) && void 0 !== Pw ? Pw : [], this.container = null !== uw && void 0 !== uw ? uw : this.container, this.layout = null !== pw && void 0 !== pw ? pw : this.layout, this.offset = null !== Lw && void 0 !== Lw ? Lw : this.offset, this.mouseHandlerCallback = null !== tw && void 0 !== tw ? tw : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(ww) {
          if (0 !== this.coordinateList.length) switch (ww.key) {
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
        value: function(ww) {
          this.activeIndex = ww
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var ww, Pw;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Uw = this.container.getBoundingClientRect(),
              Fw = Uw.x,
              Dw = Uw.y,
              uw = Uw.height,
              jw = this.coordinateList[this.activeIndex].coordinate,
              pw = (null === (ww = window) || void 0 === ww ? void 0 : ww.scrollX) || 0,
              ow = (null === (Pw = window) || void 0 === Pw ? void 0 : Pw.scrollY) || 0,
              Lw = Fw + jw + pw,
              Kw = Dw + this.offset.top + uw / 2 + ow;
            this.mouseHandlerCallback({
              pageX: Lw,
              pageY: Kw
            })
          }
        }
      }]) && GP(ww.prototype, Pw), Uw && GP(ww, Uw), Object.defineProperty(ww, "prototype", {
        writable: !1
      }), ww;
      var ww, Pw, Uw
    }();
    var RP = Uw(9203),
      OP = Uw(9264);

    function cP(ww) {
      return cP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, cP(ww)
    }
    var TP = ["x", "y", "top", "left", "width", "height", "className"];

    function JP() {
      return JP = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, JP.apply(this, arguments)
    }

    function VP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function rP(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != cP(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != cP(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == cP(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function IP(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var XP = function(ww, Pw, Uw, Fw, Dw, uw) {
        return "M".concat(ww, ",").concat(Dw, "v").concat(Fw, "M").concat(uw, ",").concat(Pw, "h").concat(Uw)
      },
      NP = function(ww) {
        var Pw = ww.x,
          Uw = void 0 === Pw ? 0 : Pw,
          Dw = ww.y,
          uw = void 0 === Dw ? 0 : Dw,
          jw = ww.top,
          pw = void 0 === jw ? 0 : jw,
          ow = ww.left,
          Lw = void 0 === ow ? 0 : ow,
          Kw = ww.width,
          tw = void 0 === Kw ? 0 : Kw,
          ew = ww.height,
          Qw = void 0 === ew ? 0 : ew,
          hw = ww.className,
          Ew = function(ww) {
            for (var Pw = 1; Pw < arguments.length; Pw++) {
              var Uw = null != arguments[Pw] ? arguments[Pw] : {};
              Pw % 2 ? VP(Object(Uw), !0).forEach((function(Pw) {
                rP(ww, Pw, Uw[Pw])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : VP(Object(Uw)).forEach((function(Pw) {
                Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
              }))
            }
            return ww
          }({
            x: Uw,
            y: uw,
            top: pw,
            left: Lw,
            width: tw,
            height: Qw
          }, IP(ww, TP));
        return (0, mw.B)(Uw) && (0, mw.B)(uw) && (0, mw.B)(tw) && (0, mw.B)(Qw) && (0, mw.B)(pw) && (0, mw.B)(Lw) ? Fw.createElement("path", JP({}, (0, dw.b)(Ew, !0), {
          className: (0, Zw.e)("recharts-cross", hw),
          d: XP(Uw, uw, tw, Qw, pw, Lw)
        })) : null
      };

    function bP(ww) {
      var Pw = ww.cx,
        Uw = ww.cy,
        Fw = ww.radius,
        Dw = ww.startAngle,
        uw = ww.endAngle;
      return {
        points: [(0, BP.l)(Pw, Uw, Fw, Dw), (0, BP.l)(Pw, Uw, Fw, uw)],
        cx: Pw,
        cy: Uw,
        radius: Fw,
        startAngle: Dw,
        endAngle: uw
      }
    }
    var wU = Uw(9223);

    function PU(ww, Pw, Uw) {
      var Fw, Dw, uw, jw;
      if ("horizontal" === ww) uw = Fw = Pw.x, Dw = Uw.top, jw = Uw.top + Uw.height;
      else if ("vertical" === ww) jw = Dw = Pw.y, Fw = Uw.left, uw = Uw.left + Uw.width;
      else if (null != Pw.cx && null != Pw.cy) {
        if ("centric" !== ww) return bP(Pw);
        var pw = Pw.cx,
          ow = Pw.cy,
          Lw = Pw.innerRadius,
          Kw = Pw.outerRadius,
          tw = Pw.angle,
          ew = (0, BP.l)(pw, ow, Lw, tw),
          Qw = (0, BP.l)(pw, ow, Kw, tw);
        Fw = ew.x, Dw = ew.y, uw = Qw.x, jw = Qw.y
      }
      return [{
        x: Fw,
        y: Dw
      }, {
        x: uw,
        y: jw
      }]
    }

    function UU(ww) {
      return UU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, UU(ww)
    }

    function FU(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function DU(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? FU(Object(Uw), !0).forEach((function(Pw) {
          uU(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : FU(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function uU(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != UU(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != UU(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == UU(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function jU(ww) {
      var Pw, Uw, Dw, uw = ww.element,
        jw = ww.tooltipEventType,
        pw = ww.isActive,
        ow = ww.activeCoordinate,
        Lw = ww.activePayload,
        Kw = ww.offset,
        tw = ww.activeTooltipIndex,
        ew = ww.tooltipAxisBandSize,
        Qw = ww.layout,
        hw = ww.chartName,
        Ew = null !== (Pw = uw.props.cursor) && void 0 !== Pw ? Pw : null === (Uw = uw.type.defaultProps) || void 0 === Uw ? void 0 : Uw.cursor;
      if (!uw || !Ew || !pw || !ow || "ScatterChart" !== hw && "axis" !== jw) return null;
      var gw = OP.d;
      if ("ScatterChart" === hw) Dw = ow, gw = NP;
      else if ("BarChart" === hw) Dw = function(ww, Pw, Uw, Fw) {
        var Dw = Fw / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ww ? Pw.x - Dw : Uw.left + .5,
          y: "horizontal" === ww ? Uw.top + .5 : Pw.y - Dw,
          width: "horizontal" === ww ? Fw : Uw.width - 1,
          height: "horizontal" === ww ? Uw.height - 1 : Fw
        }
      }(Qw, ow, Kw, ew), gw = lw.c;
      else if ("radial" === Qw) {
        var Ww = bP(ow),
          nw = Ww.cx,
          sw = Ww.cy,
          aw = Ww.radius;
        Dw = {
          cx: nw,
          cy: sw,
          startAngle: Ww.startAngle,
          endAngle: Ww.endAngle,
          innerRadius: aw,
          outerRadius: aw
        }, gw = wU.c
      } else Dw = {
        points: PU(Qw, ow, Kw)
      }, gw = OP.d;
      var Aw = DU(DU(DU(DU({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Kw), Dw), (0, dw.b)(Ew, !1)), {}, {
        payload: Lw,
        payloadIndex: tw,
        className: (0, Zw.e)("recharts-tooltip-cursor", Ew.className)
      });
      return (0, Fw.isValidElement)(Ew) ? (0, Fw.cloneElement)(Ew, Aw) : (0, Fw.createElement)(gw, Aw)
    }
    var pU = Uw(9243),
      oU = ["item"],
      LU = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function KU(ww) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, KU(ww)
    }

    function tU() {
      return tU = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, tU.apply(this, arguments)
    }

    function eU(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || sU(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QU(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function hU(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, HU(Fw.key), Fw)
      }
    }

    function EU(ww, Pw, Uw) {
      return Pw = gU(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === KU(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, ZU() ? Reflect.construct(Pw, Uw || [], gU(ww).constructor) : Pw.apply(ww, Uw))
    }

    function ZU() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (ZU = function() {
        return !!ww
      })()
    }

    function gU(ww) {
      return gU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, gU(ww)
    }

    function WU(ww, Pw) {
      return WU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, WU(ww, Pw)
    }

    function nU(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return aU(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || sU(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sU(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return aU(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? aU(ww, Pw) : void 0
      }
    }

    function aU(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function AU(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function lU(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? AU(Object(Uw), !0).forEach((function(Pw) {
          dU(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : AU(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function dU(ww, Pw, Uw) {
      return (Pw = HU(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function HU(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != KU(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != KU(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == KU(Pw) ? Pw : Pw + ""
    }
    var qU = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      MU = {
        width: "100%",
        height: "100%"
      },
      mU = {
        x: 0,
        y: 0
      };

    function fU(ww) {
      return ww
    }
    var BU = function(ww, Pw) {
      var Uw = Pw.graphicalItems,
        Fw = Pw.dataStartIndex,
        Dw = Pw.dataEndIndex,
        uw = (null !== Uw && void 0 !== Uw ? Uw : []).reduce((function(ww, Pw) {
          var Uw = Pw.props.data;
          return Uw && Uw.length ? [].concat(nU(ww), nU(Uw)) : ww
        }), []);
      return uw.length > 0 ? uw : ww && ww.length && (0, mw.B)(Fw) && (0, mw.B)(Dw) ? ww.slice(Fw, Dw + 1) : []
    };

    function zU(ww) {
      return "number" === ww ? [0, "auto"] : void 0
    }
    var YU = function(ww, Pw, Uw, Fw) {
        var Dw = ww.graphicalItems,
          uw = ww.tooltipAxis,
          jw = BU(Pw, ww);
        return Uw < 0 || !Dw || !Dw.length || Uw >= jw.length ? null : Dw.reduce((function(Dw, pw) {
          var ow, Lw, Kw = null !== (ow = pw.props.data) && void 0 !== ow ? ow : Pw;
          if (Kw && ww.dataStartIndex + ww.dataEndIndex !== 0 && ww.dataEndIndex - ww.dataStartIndex >= Uw && (Kw = Kw.slice(ww.dataStartIndex, ww.dataEndIndex + 1)), uw.dataKey && !uw.allowDuplicatedCategory) {
            var tw = void 0 === Kw ? jw : Kw;
            Lw = (0, mw.e)(tw, uw.dataKey, Fw)
          } else Lw = Kw && Kw[Uw] || jw[Uw];
          return Lw ? [].concat(nU(Dw), [(0, Mw.db)(pw, Lw)]) : Dw
        }), [])
      },
      SU = function(ww, Pw, Uw, Fw) {
        var Dw = Fw || {
            x: ww.chartX,
            y: ww.chartY
          },
          uw = function(ww, Pw) {
            return "horizontal" === Pw ? ww.x : "vertical" === Pw ? ww.y : "centric" === Pw ? ww.angle : ww.radius
          }(Dw, Uw),
          jw = ww.orderedTooltipTicks,
          pw = ww.tooltipAxis,
          ow = ww.tooltipTicks,
          Lw = (0, Mw.g)(uw, jw, ow, pw);
        if (Lw >= 0 && ow) {
          var Kw = ow[Lw] && ow[Lw].value,
            tw = YU(ww, Pw, Lw, Kw),
            ew = function(ww, Pw, Uw, Fw) {
              var Dw = Pw.find((function(ww) {
                return ww && ww.index === Uw
              }));
              if (Dw) {
                if ("horizontal" === ww) return {
                  x: Dw.coordinate,
                  y: Fw.y
                };
                if ("vertical" === ww) return {
                  x: Fw.x,
                  y: Dw.coordinate
                };
                if ("centric" === ww) {
                  var uw = Dw.coordinate,
                    jw = Fw.radius;
                  return lU(lU(lU({}, Fw), (0, BP.l)(Fw.cx, Fw.cy, jw, uw)), {}, {
                    angle: uw,
                    radius: jw
                  })
                }
                var pw = Dw.coordinate,
                  ow = Fw.angle;
                return lU(lU(lU({}, Fw), (0, BP.l)(Fw.cx, Fw.cy, pw, ow)), {}, {
                  angle: ow,
                  radius: pw
                })
              }
              return mU
            }(Uw, jw, Lw, Dw);
          return {
            activeTooltipIndex: Lw,
            activeLabel: Kw,
            activePayload: tw,
            activeCoordinate: ew
          }
        }
        return null
      },
      iU = function(ww, Pw) {
        var Uw = Pw.axes,
          Fw = Pw.graphicalItems,
          Dw = Pw.axisType,
          jw = Pw.axisIdKey,
          pw = Pw.stackGroups,
          ow = Pw.dataStartIndex,
          Kw = Pw.dataEndIndex,
          tw = ww.layout,
          ew = ww.children,
          Qw = ww.stackOffset,
          hw = (0, Mw.hb)(tw, Dw);
        return Uw.reduce((function(Pw, Uw) {
          var Ew, Zw = void 0 !== Uw.type.defaultProps ? lU(lU({}, Uw.type.defaultProps), Uw.props) : Uw.props,
            gw = Zw.type,
            Ww = Zw.dataKey,
            nw = Zw.allowDataOverflow,
            sw = Zw.allowDuplicatedCategory,
            aw = Zw.scale,
            Aw = Zw.ticks,
            lw = Zw.includeHidden,
            dw = Zw[jw];
          if (Pw[dw]) return Pw;
          var Hw, qw, fw, Bw = BU(ww.data, {
              graphicalItems: Fw.filter((function(ww) {
                var Pw;
                return (jw in ww.props ? ww.props[jw] : null === (Pw = ww.type.defaultProps) || void 0 === Pw ? void 0 : Pw[jw]) === dw
              })),
              dataStartIndex: ow,
              dataEndIndex: Kw
            }),
            zw = Bw.length;
          (function(ww, Pw, Uw) {
            if ("number" === Uw && !0 === Pw && Array.isArray(ww)) {
              var Fw = null === ww || void 0 === ww ? void 0 : ww[0],
                Dw = null === ww || void 0 === ww ? void 0 : ww[1];
              if (Fw && Dw && (0, mw.B)(Fw) && (0, mw.B)(Dw)) return !0
            }
            return !1
          })(Zw.domain, nw, gw) && (Hw = (0, Mw.tb)(Zw.domain, null, nw), !hw || "number" !== gw && "auto" === aw || (fw = (0, Mw.P)(Bw, Ww, "category")));
          var Yw = zU(gw);
          if (!Hw || 0 === Hw.length) {
            var Sw, iw = null !== (Sw = Zw.domain) && void 0 !== Sw ? Sw : Yw;
            if (Ww) {
              if (Hw = (0, Mw.P)(Bw, Ww, gw), "category" === gw && hw) {
                var kw = (0, mw.q)(Hw);
                sw && kw ? (qw = Hw, Hw = Lw()(0, zw)) : sw || (Hw = (0, Mw.jb)(iw, Hw, Uw).reduce((function(ww, Pw) {
                  return ww.indexOf(Pw) >= 0 ? ww : [].concat(nU(ww), [Pw])
                }), []))
              } else if ("category" === gw) Hw = sw ? Hw.filter((function(ww) {
                return "" !== ww && !uw()(ww)
              })) : (0, Mw.jb)(iw, Hw, Uw).reduce((function(ww, Pw) {
                return ww.indexOf(Pw) >= 0 || "" === Pw || uw()(Pw) ? ww : [].concat(nU(ww), [Pw])
              }), []);
              else if ("number" === gw) {
                var xw = (0, Mw.nb)(Bw, Fw.filter((function(ww) {
                  var Pw, Uw, Fw = jw in ww.props ? ww.props[jw] : null === (Pw = ww.type.defaultProps) || void 0 === Pw ? void 0 : Pw[jw],
                    Dw = "hide" in ww.props ? ww.props.hide : null === (Uw = ww.type.defaultProps) || void 0 === Uw ? void 0 : Uw.hide;
                  return Fw === dw && (lw || !Dw)
                })), Ww, Dw, tw);
                xw && (Hw = xw)
              }!hw || "number" !== gw && "auto" === aw || (fw = (0, Mw.P)(Bw, Ww, "category"))
            } else Hw = hw ? Lw()(0, zw) : pw && pw[dw] && pw[dw].hasStack && "number" === gw ? "expand" === Qw ? [0, 1] : (0, Mw.S)(pw[dw].stackGroups, ow, Kw) : (0, Mw.R)(Bw, Fw.filter((function(ww) {
              var Pw = jw in ww.props ? ww.props[jw] : ww.type.defaultProps[jw],
                Uw = "hide" in ww.props ? ww.props.hide : ww.type.defaultProps.hide;
              return Pw === dw && (lw || !Uw)
            })), gw, tw, !0);
            if ("number" === gw) Hw = fP(ew, Hw, dw, Dw, Aw), iw && (Hw = (0, Mw.tb)(iw, Hw, nw));
            else if ("category" === gw && iw) {
              var Gw = iw;
              Hw.every((function(ww) {
                return Gw.indexOf(ww) >= 0
              })) && (Hw = Gw)
            }
          }
          return lU(lU({}, Pw), {}, dU({}, dw, lU(lU({}, Zw), {}, {
            axisType: Dw,
            domain: Hw,
            categoricalDomain: fw,
            duplicateDomain: qw,
            originalDomain: null !== (Ew = Zw.domain) && void 0 !== Ew ? Ew : Yw,
            isCategorical: hw,
            layout: tw
          })))
        }), {})
      },
      kU = function(ww, Pw) {
        var Uw = Pw.axisType,
          Fw = void 0 === Uw ? "xAxis" : Uw,
          Dw = Pw.AxisComp,
          uw = Pw.graphicalItems,
          jw = Pw.stackGroups,
          pw = Pw.dataStartIndex,
          ow = Pw.dataEndIndex,
          Kw = ww.children,
          ew = "".concat(Fw, "Id"),
          Qw = (0, dw.c)(Kw, Dw),
          hw = {};
        return Qw && Qw.length ? hw = iU(ww, {
          axes: Qw,
          graphicalItems: uw,
          axisType: Fw,
          axisIdKey: ew,
          stackGroups: jw,
          dataStartIndex: pw,
          dataEndIndex: ow
        }) : uw && uw.length && (hw = function(ww, Pw) {
          var Uw = Pw.graphicalItems,
            Fw = Pw.Axis,
            Dw = Pw.axisType,
            uw = Pw.axisIdKey,
            jw = Pw.stackGroups,
            pw = Pw.dataStartIndex,
            ow = Pw.dataEndIndex,
            Kw = ww.layout,
            ew = ww.children,
            Qw = BU(ww.data, {
              graphicalItems: Uw,
              dataStartIndex: pw,
              dataEndIndex: ow
            }),
            hw = Qw.length,
            Ew = (0, Mw.hb)(Kw, Dw),
            Zw = -1;
          return Uw.reduce((function(ww, Pw) {
            var gw, Ww = (void 0 !== Pw.type.defaultProps ? lU(lU({}, Pw.type.defaultProps), Pw.props) : Pw.props)[uw],
              nw = zU("number");
            return ww[Ww] ? ww : (Zw++, Ew ? gw = Lw()(0, hw) : jw && jw[Ww] && jw[Ww].hasStack ? (gw = (0, Mw.S)(jw[Ww].stackGroups, pw, ow), gw = fP(ew, gw, Ww, Dw)) : (gw = (0, Mw.tb)(nw, (0, Mw.R)(Qw, Uw.filter((function(ww) {
              var Pw, Uw, Fw = uw in ww.props ? ww.props[uw] : null === (Pw = ww.type.defaultProps) || void 0 === Pw ? void 0 : Pw[uw],
                Dw = "hide" in ww.props ? ww.props.hide : null === (Uw = ww.type.defaultProps) || void 0 === Uw ? void 0 : Uw.hide;
              return Fw === Ww && !Dw
            })), "number", Kw), Fw.defaultProps.allowDataOverflow), gw = fP(ew, gw, Ww, Dw)), lU(lU({}, ww), {}, dU({}, Ww, lU(lU({
              axisType: Dw
            }, Fw.defaultProps), {}, {
              hide: !0,
              orientation: tw()(qU, "".concat(Dw, ".").concat(Zw % 2), null),
              domain: gw,
              originalDomain: nw,
              isCategorical: Ew,
              layout: Kw
            }))))
          }), {})
        }(ww, {
          Axis: Dw,
          graphicalItems: uw,
          axisType: Fw,
          axisIdKey: ew,
          stackGroups: jw,
          dataStartIndex: pw,
          dataEndIndex: ow
        })), hw
      },
      xU = function(ww) {
        var Pw = ww.children,
          Uw = ww.defaultShowTooltip,
          Fw = (0, dw.f)(Pw, rw),
          Dw = 0,
          uw = 0;
        return ww.data && 0 !== ww.data.length && (uw = ww.data.length - 1), Fw && Fw.props && (Fw.props.startIndex >= 0 && (Dw = Fw.props.startIndex), Fw.props.endIndex >= 0 && (uw = Fw.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: Dw,
          dataEndIndex: uw,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Uw)
        }
      },
      GU = function(ww) {
        return "horizontal" === ww ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === ww ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === ww ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      vU = function(ww, Pw) {
        return "xAxis" === Pw ? ww[Pw].width : "yAxis" === Pw ? ww[Pw].height : void 0
      },
      CU = function(ww) {
        var Pw = ww.chartName,
          Uw = ww.GraphicalChild,
          Dw = ww.defaultTooltipEventType,
          jw = void 0 === Dw ? "axis" : Dw,
          ow = ww.validateTooltipEventTypes,
          Lw = void 0 === ow ? ["axis"] : ow,
          Kw = ww.axisComponents,
          ew = ww.legendContent,
          hw = ww.formatAxisMap,
          Hw = ww.defaultProps,
          qw = function(ww, Pw) {
            var Uw = Pw.graphicalItems,
              Fw = Pw.stackGroups,
              Dw = Pw.offset,
              jw = Pw.updateId,
              pw = Pw.dataStartIndex,
              ow = Pw.dataEndIndex,
              Lw = ww.barSize,
              tw = ww.layout,
              ew = ww.barGap,
              Qw = ww.barCategoryGap,
              hw = ww.maxBarSize,
              Ew = GU(tw),
              Zw = Ew.numericAxisName,
              Ww = Ew.cateAxisName,
              nw = function(ww) {
                return !(!ww || !ww.length) && ww.some((function(ww) {
                  var Pw = (0, dw.i)(ww && ww.type);
                  return Pw && Pw.indexOf("Bar") >= 0
                }))
              }(Uw),
              sw = [];
            return Uw.forEach((function(Uw, Ew) {
              var aw = BU(ww.data, {
                  graphicalItems: [Uw],
                  dataStartIndex: pw,
                  dataEndIndex: ow
                }),
                Aw = void 0 !== Uw.type.defaultProps ? lU(lU({}, Uw.type.defaultProps), Uw.props) : Uw.props,
                lw = Aw.dataKey,
                Hw = Aw.maxBarSize,
                qw = Aw["".concat(Zw, "Id")],
                mw = Aw["".concat(Ww, "Id")],
                fw = Kw.reduce((function(ww, Uw) {
                  var Fw = Pw["".concat(Uw.axisType, "Map")],
                    Dw = Aw["".concat(Uw.axisType, "Id")];
                  Fw && Fw[Dw] || "zAxis" === Uw.axisType || (0, gw.c)(!1);
                  var uw = Fw[Dw];
                  return lU(lU({}, ww), {}, dU(dU({}, Uw.axisType, uw), "".concat(Uw.axisType, "Ticks"), (0, Mw.Z)(uw)))
                }), {}),
                Bw = fw[Ww],
                zw = fw["".concat(Ww, "Ticks")],
                Yw = Fw && Fw[qw] && Fw[qw].hasStack && (0, Mw.Y)(Uw, Fw[qw].stackGroups),
                Sw = (0, dw.i)(Uw.type).indexOf("Bar") >= 0,
                iw = (0, Mw.u)(Bw, zw),
                kw = [],
                xw = nw && (0, Mw.C)({
                  barSize: Lw,
                  stackGroups: Fw,
                  totalSize: vU(fw, Ww)
                });
              if (Sw) {
                var Gw, vw, Cw = uw()(Hw) ? hw : Hw,
                  yw = null !== (Gw = null !== (vw = (0, Mw.u)(Bw, zw, !0)) && void 0 !== vw ? vw : Cw) && void 0 !== Gw ? Gw : 0;
                kw = (0, Mw.y)({
                  barGap: ew,
                  barCategoryGap: Qw,
                  bandSize: yw !== iw ? yw : iw,
                  sizeList: xw[mw],
                  maxBarSize: Cw
                }), yw !== iw && (kw = kw.map((function(ww) {
                  return lU(lU({}, ww), {}, {
                    position: lU(lU({}, ww.position), {}, {
                      offset: ww.position.offset - yw / 2
                    })
                  })
                })))
              }
              var Rw = Uw && Uw.type && Uw.type.getComposedData;
              Rw && sw.push({
                props: lU(lU({}, Rw(lU(lU({}, fw), {}, {
                  displayedData: aw,
                  props: ww,
                  dataKey: lw,
                  item: Uw,
                  bandSize: iw,
                  barPosition: kw,
                  offset: Dw,
                  stackedData: Yw,
                  layout: tw,
                  dataStartIndex: pw,
                  dataEndIndex: ow
                }))), {}, dU(dU(dU({
                  key: Uw.key || "item-".concat(Ew)
                }, Zw, fw[Zw]), Ww, fw[Ww]), "animationId", jw)),
                childIndex: (0, dw.q)(Uw, ww.children),
                item: Uw
              })
            })), sw
          },
          fw = function(ww, Fw) {
            var Dw = ww.props,
              uw = ww.dataStartIndex,
              jw = ww.dataEndIndex,
              pw = ww.updateId;
            if (!(0, dw.w)({
                props: Dw
              })) return null;
            var ow = Dw.children,
              Lw = Dw.layout,
              ew = Dw.stackOffset,
              Ew = Dw.data,
              Zw = Dw.reverseStackOrder,
              gw = GU(Lw),
              Ww = gw.numericAxisName,
              nw = gw.cateAxisName,
              sw = (0, dw.c)(ow, Uw),
              Aw = (0, Mw.X)(Ew, sw, "".concat(Ww, "Id"), "".concat(nw, "Id"), ew, Zw),
              lw = Kw.reduce((function(ww, Pw) {
                var Uw = "".concat(Pw.axisType, "Map");
                return lU(lU({}, ww), {}, dU({}, Uw, kU(Dw, lU(lU({}, Pw), {}, {
                  graphicalItems: sw,
                  stackGroups: Pw.axisType === Ww && Aw,
                  dataStartIndex: uw,
                  dataEndIndex: jw
                }))))
              }), {}),
              Hw = function(ww, Pw) {
                var Uw = ww.props,
                  Fw = ww.graphicalItems,
                  Dw = ww.xAxisMap,
                  uw = void 0 === Dw ? {} : Dw,
                  jw = ww.yAxisMap,
                  pw = void 0 === jw ? {} : jw,
                  ow = Uw.width,
                  Lw = Uw.height,
                  Kw = Uw.children,
                  ew = Uw.margin || {},
                  Qw = (0, dw.f)(Kw, rw),
                  hw = (0, dw.f)(Kw, aw.e),
                  Ew = Object.keys(pw).reduce((function(ww, Pw) {
                    var Uw = pw[Pw],
                      Fw = Uw.orientation;
                    return Uw.mirror || Uw.hide ? ww : lU(lU({}, ww), {}, dU({}, Fw, ww[Fw] + Uw.width))
                  }), {
                    left: ew.left || 0,
                    right: ew.right || 0
                  }),
                  Zw = Object.keys(uw).reduce((function(ww, Pw) {
                    var Uw = uw[Pw],
                      Fw = Uw.orientation;
                    return Uw.mirror || Uw.hide ? ww : lU(lU({}, ww), {}, dU({}, Fw, tw()(ww, "".concat(Fw)) + Uw.height))
                  }), {
                    top: ew.top || 0,
                    bottom: ew.bottom || 0
                  }),
                  gw = lU(lU({}, Zw), Ew),
                  Ww = gw.bottom;
                Qw && (gw.bottom += Qw.props.height || rw.defaultProps.height), hw && Pw && (gw = (0, Mw.d)(gw, Fw, Uw, Pw));
                var nw = ow - gw.left - gw.right,
                  sw = Lw - gw.top - gw.bottom;
                return lU(lU({
                  brushBottom: Ww
                }, gw), {}, {
                  width: Math.max(nw, 0),
                  height: Math.max(sw, 0)
                })
              }(lU(lU({}, lw), {}, {
                props: Dw,
                graphicalItems: sw
              }), null === Fw || void 0 === Fw ? void 0 : Fw.legendBBox);
            Object.keys(lw).forEach((function(ww) {
              lw[ww] = hw(Dw, lw[ww], Hw, ww.replace("Map", ""), Pw)
            }));
            var fw = function(ww) {
                var Pw = (0, mw.h)(ww),
                  Uw = (0, Mw.Z)(Pw, !1, !0);
                return {
                  tooltipTicks: Uw,
                  orderedTooltipTicks: Qw()(Uw, (function(ww) {
                    return ww.coordinate
                  })),
                  tooltipAxis: Pw,
                  tooltipAxisBandSize: (0, Mw.u)(Pw, Uw)
                }
              }(lw["".concat(nw, "Map")]),
              Bw = qw(Dw, lU(lU({}, lw), {}, {
                dataStartIndex: uw,
                dataEndIndex: jw,
                updateId: pw,
                graphicalItems: sw,
                stackGroups: Aw,
                offset: Hw
              }));
            return lU(lU({
              formattedGraphicalItems: Bw,
              graphicalItems: sw,
              offset: Hw,
              stackGroups: Aw
            }, fw), lw)
          },
          Bw = function(ww) {
            function Uw(ww) {
              var Dw, jw, ow;
              return function(ww, Pw) {
                if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
              }(this, Uw), dU(ow = EU(this, Uw, [ww]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), dU(ow, "accessibilityManager", new yP), dU(ow, "handleLegendBBoxUpdate", (function(ww) {
                if (ww) {
                  var Pw = ow.state,
                    Uw = Pw.dataStartIndex,
                    Fw = Pw.dataEndIndex,
                    Dw = Pw.updateId;
                  ow.setState(lU({
                    legendBBox: ww
                  }, fw({
                    props: ow.props,
                    dataStartIndex: Uw,
                    dataEndIndex: Fw,
                    updateId: Dw
                  }, lU(lU({}, ow.state), {}, {
                    legendBBox: ww
                  }))))
                }
              })), dU(ow, "handleReceiveSyncEvent", (function(ww, Pw, Uw) {
                if (ow.props.syncId === ww) {
                  if (Uw === ow.eventEmitterSymbol && "function" !== typeof ow.props.syncMethod) return;
                  ow.applySyncEvent(Pw)
                }
              })), dU(ow, "handleBrushChange", (function(ww) {
                var Pw = ww.startIndex,
                  Uw = ww.endIndex;
                if (Pw !== ow.state.dataStartIndex || Uw !== ow.state.dataEndIndex) {
                  var Fw = ow.state.updateId;
                  ow.setState((function() {
                    return lU({
                      dataStartIndex: Pw,
                      dataEndIndex: Uw
                    }, fw({
                      props: ow.props,
                      dataStartIndex: Pw,
                      dataEndIndex: Uw,
                      updateId: Fw
                    }, ow.state))
                  })), ow.triggerSyncEvent({
                    dataStartIndex: Pw,
                    dataEndIndex: Uw
                  })
                }
              })), dU(ow, "handleMouseEnter", (function(ww) {
                var Pw = ow.getMouseInfo(ww);
                if (Pw) {
                  var Uw = lU(lU({}, Pw), {}, {
                    isTooltipActive: !0
                  });
                  ow.setState(Uw), ow.triggerSyncEvent(Uw);
                  var Fw = ow.props.onMouseEnter;
                  pw()(Fw) && Fw(Uw, ww)
                }
              })), dU(ow, "triggeredAfterMouseMove", (function(ww) {
                var Pw = ow.getMouseInfo(ww),
                  Uw = Pw ? lU(lU({}, Pw), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                ow.setState(Uw), ow.triggerSyncEvent(Uw);
                var Fw = ow.props.onMouseMove;
                pw()(Fw) && Fw(Uw, ww)
              })), dU(ow, "handleItemMouseEnter", (function(ww) {
                ow.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: ww,
                    activePayload: ww.tooltipPayload,
                    activeCoordinate: ww.tooltipPosition || {
                      x: ww.cx,
                      y: ww.cy
                    }
                  }
                }))
              })), dU(ow, "handleItemMouseLeave", (function() {
                ow.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), dU(ow, "handleMouseMove", (function(ww) {
                ww.persist(), ow.throttleTriggeredAfterMouseMove(ww)
              })), dU(ow, "handleMouseLeave", (function(ww) {
                ow.throttleTriggeredAfterMouseMove.cancel();
                var Pw = {
                  isTooltipActive: !1
                };
                ow.setState(Pw), ow.triggerSyncEvent(Pw);
                var Uw = ow.props.onMouseLeave;
                pw()(Uw) && Uw(Pw, ww)
              })), dU(ow, "handleOuterEvent", (function(ww) {
                var Pw, Uw = (0, dw.l)(ww),
                  Fw = tw()(ow.props, "".concat(Uw));
                Uw && pw()(Fw) && Fw(null !== (Pw = /.*touch.*/i.test(Uw) ? ow.getMouseInfo(ww.changedTouches[0]) : ow.getMouseInfo(ww)) && void 0 !== Pw ? Pw : {}, ww)
              })), dU(ow, "handleClick", (function(ww) {
                var Pw = ow.getMouseInfo(ww);
                if (Pw) {
                  var Uw = lU(lU({}, Pw), {}, {
                    isTooltipActive: !0
                  });
                  ow.setState(Uw), ow.triggerSyncEvent(Uw);
                  var Fw = ow.props.onClick;
                  pw()(Fw) && Fw(Uw, ww)
                }
              })), dU(ow, "handleMouseDown", (function(ww) {
                var Pw = ow.props.onMouseDown;
                pw()(Pw) && Pw(ow.getMouseInfo(ww), ww)
              })), dU(ow, "handleMouseUp", (function(ww) {
                var Pw = ow.props.onMouseUp;
                pw()(Pw) && Pw(ow.getMouseInfo(ww), ww)
              })), dU(ow, "handleTouchMove", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && ow.throttleTriggeredAfterMouseMove(ww.changedTouches[0])
              })), dU(ow, "handleTouchStart", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && ow.handleMouseDown(ww.changedTouches[0])
              })), dU(ow, "handleTouchEnd", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && ow.handleMouseUp(ww.changedTouches[0])
              })), dU(ow, "handleDoubleClick", (function(ww) {
                var Pw = ow.props.onDoubleClick;
                pw()(Pw) && Pw(ow.getMouseInfo(ww), ww)
              })), dU(ow, "handleContextMenu", (function(ww) {
                var Pw = ow.props.onContextMenu;
                pw()(Pw) && Pw(ow.getMouseInfo(ww), ww)
              })), dU(ow, "triggerSyncEvent", (function(ww) {
                void 0 !== ow.props.syncId && SP.emit(iP, ow.props.syncId, ww, ow.eventEmitterSymbol)
              })), dU(ow, "applySyncEvent", (function(ww) {
                var Pw = ow.props,
                  Uw = Pw.layout,
                  Fw = Pw.syncMethod,
                  Dw = ow.state.updateId,
                  uw = ww.dataStartIndex,
                  jw = ww.dataEndIndex;
                if (void 0 !== ww.dataStartIndex || void 0 !== ww.dataEndIndex) ow.setState(lU({
                  dataStartIndex: uw,
                  dataEndIndex: jw
                }, fw({
                  props: ow.props,
                  dataStartIndex: uw,
                  dataEndIndex: jw,
                  updateId: Dw
                }, ow.state)));
                else if (void 0 !== ww.activeTooltipIndex) {
                  var pw = ww.chartX,
                    Lw = ww.chartY,
                    Kw = ww.activeTooltipIndex,
                    tw = ow.state,
                    ew = tw.offset,
                    Qw = tw.tooltipTicks;
                  if (!ew) return;
                  if ("function" === typeof Fw) Kw = Fw(Qw, ww);
                  else if ("value" === Fw) {
                    Kw = -1;
                    for (var hw = 0; hw < Qw.length; hw++)
                      if (Qw[hw].value === ww.activeLabel) {
                        Kw = hw;
                        break
                      }
                  }
                  var Ew = lU(lU({}, ew), {}, {
                      x: ew.left,
                      y: ew.top
                    }),
                    Zw = Math.min(pw, Ew.x + Ew.width),
                    gw = Math.min(Lw, Ew.y + Ew.height),
                    Ww = Qw[Kw] && Qw[Kw].value,
                    nw = YU(ow.state, ow.props.data, Kw),
                    sw = Qw[Kw] ? {
                      x: "horizontal" === Uw ? Qw[Kw].coordinate : Zw,
                      y: "horizontal" === Uw ? gw : Qw[Kw].coordinate
                    } : mU;
                  ow.setState(lU(lU({}, ww), {}, {
                    activeLabel: Ww,
                    activeCoordinate: sw,
                    activePayload: nw,
                    activeTooltipIndex: Kw
                  }))
                } else ow.setState(ww)
              })), dU(ow, "renderCursor", (function(ww) {
                var Uw, Dw = ow.state,
                  uw = Dw.isTooltipActive,
                  jw = Dw.activeCoordinate,
                  pw = Dw.activePayload,
                  Lw = Dw.offset,
                  Kw = Dw.activeTooltipIndex,
                  tw = Dw.tooltipAxisBandSize,
                  ew = ow.getTooltipEventType(),
                  Qw = null !== (Uw = ww.props.active) && void 0 !== Uw ? Uw : uw,
                  hw = ow.props.layout,
                  Ew = ww.key || "_recharts-cursor";
                return Fw.createElement(jU, {
                  key: Ew,
                  activeCoordinate: jw,
                  activePayload: pw,
                  activeTooltipIndex: Kw,
                  chartName: Pw,
                  element: ww,
                  isActive: Qw,
                  layout: hw,
                  offset: Lw,
                  tooltipAxisBandSize: tw,
                  tooltipEventType: ew
                })
              })), dU(ow, "renderPolarAxis", (function(ww, Pw, Uw) {
                var Dw = tw()(ww, "type.axisType"),
                  uw = tw()(ow.state, "".concat(Dw, "Map")),
                  jw = ww.type.defaultProps,
                  pw = void 0 !== jw ? lU(lU({}, jw), ww.props) : ww.props,
                  Lw = uw && uw[pw["".concat(Dw, "Id")]];
                return (0, Fw.cloneElement)(ww, lU(lU({}, Lw), {}, {
                  className: (0, Zw.e)(Dw, Lw.className),
                  key: ww.key || "".concat(Pw, "-").concat(Uw),
                  ticks: (0, Mw.Z)(Lw, !0)
                }))
              })), dU(ow, "renderPolarGrid", (function(ww) {
                var Pw = ww.props,
                  Uw = Pw.radialLines,
                  Dw = Pw.polarAngles,
                  uw = Pw.polarRadius,
                  jw = ow.state,
                  pw = jw.radiusAxisMap,
                  Lw = jw.angleAxisMap,
                  Kw = (0, mw.h)(pw),
                  tw = (0, mw.h)(Lw),
                  ew = tw.cx,
                  Qw = tw.cy,
                  hw = tw.innerRadius,
                  Ew = tw.outerRadius;
                return (0, Fw.cloneElement)(ww, {
                  polarAngles: Array.isArray(Dw) ? Dw : (0, Mw.Z)(tw, !0).map((function(ww) {
                    return ww.coordinate
                  })),
                  polarRadius: Array.isArray(uw) ? uw : (0, Mw.Z)(Kw, !0).map((function(ww) {
                    return ww.coordinate
                  })),
                  cx: ew,
                  cy: Qw,
                  innerRadius: hw,
                  outerRadius: Ew,
                  key: ww.key || "polar-grid",
                  radialLines: Uw
                })
              })), dU(ow, "renderLegend", (function() {
                var ww = ow.state.formattedGraphicalItems,
                  Pw = ow.props,
                  Uw = Pw.children,
                  Dw = Pw.width,
                  uw = Pw.height,
                  jw = ow.props.margin || {},
                  pw = Dw - (jw.left || 0) - (jw.right || 0),
                  Lw = (0, Xw.e)({
                    children: Uw,
                    formattedGraphicalItems: ww,
                    legendWidth: pw,
                    legendContent: ew
                  });
                if (!Lw) return null;
                var Kw = Lw.item,
                  tw = QU(Lw, oU);
                return (0, Fw.cloneElement)(Kw, lU(lU({}, tw), {}, {
                  chartWidth: Dw,
                  chartHeight: uw,
                  margin: jw,
                  onBBoxUpdate: ow.handleLegendBBoxUpdate
                }))
              })), dU(ow, "renderTooltip", (function() {
                var ww, Pw = ow.props,
                  Uw = Pw.children,
                  Dw = Pw.accessibilityLayer,
                  uw = (0, dw.f)(Uw, sw.c);
                if (!uw) return null;
                var jw = ow.state,
                  pw = jw.isTooltipActive,
                  Lw = jw.activeCoordinate,
                  Kw = jw.activePayload,
                  tw = jw.activeLabel,
                  ew = jw.offset,
                  Qw = null !== (ww = uw.props.active) && void 0 !== ww ? ww : pw;
                return (0, Fw.cloneElement)(uw, {
                  viewBox: lU(lU({}, ew), {}, {
                    x: ew.left,
                    y: ew.top
                  }),
                  active: Qw,
                  label: tw,
                  payload: Qw ? Kw : [],
                  coordinate: Lw,
                  accessibilityLayer: Dw
                })
              })), dU(ow, "renderBrush", (function(ww) {
                var Pw = ow.props,
                  Uw = Pw.margin,
                  Dw = Pw.data,
                  uw = ow.state,
                  jw = uw.offset,
                  pw = uw.dataStartIndex,
                  Lw = uw.dataEndIndex,
                  Kw = uw.updateId;
                return (0, Fw.cloneElement)(ww, {
                  key: ww.key || "_recharts-brush",
                  onChange: (0, Mw.m)(ow.handleBrushChange, ww.props.onChange),
                  data: Dw,
                  x: (0, mw.B)(ww.props.x) ? ww.props.x : jw.left,
                  y: (0, mw.B)(ww.props.y) ? ww.props.y : jw.top + jw.height + jw.brushBottom - (Uw.bottom || 0),
                  width: (0, mw.B)(ww.props.width) ? ww.props.width : jw.width,
                  startIndex: pw,
                  endIndex: Lw,
                  updateId: "brush-".concat(Kw)
                })
              })), dU(ow, "renderReferenceElement", (function(ww, Pw, Uw) {
                if (!ww) return null;
                var Dw = ow.clipPathId,
                  uw = ow.state,
                  jw = uw.xAxisMap,
                  pw = uw.yAxisMap,
                  Lw = uw.offset,
                  Kw = ww.type.defaultProps || {},
                  tw = ww.props,
                  ew = tw.xAxisId,
                  Qw = void 0 === ew ? Kw.xAxisId : ew,
                  hw = tw.yAxisId,
                  Ew = void 0 === hw ? Kw.yAxisId : hw;
                return (0, Fw.cloneElement)(ww, {
                  key: ww.key || "".concat(Pw, "-").concat(Uw),
                  xAxis: jw[Qw],
                  yAxis: pw[Ew],
                  viewBox: {
                    x: Lw.left,
                    y: Lw.top,
                    width: Lw.width,
                    height: Lw.height
                  },
                  clipPathId: Dw
                })
              })), dU(ow, "renderActivePoints", (function(ww) {
                var Pw = ww.item,
                  Fw = ww.activePoint,
                  Dw = ww.basePoint,
                  uw = ww.childIndex,
                  jw = ww.isRange,
                  pw = [],
                  ow = Pw.props.key,
                  Lw = void 0 !== Pw.item.type.defaultProps ? lU(lU({}, Pw.item.type.defaultProps), Pw.item.props) : Pw.item.props,
                  Kw = Lw.activeDot,
                  tw = lU(lU({
                    index: uw,
                    dataKey: Lw.dataKey,
                    cx: Fw.x,
                    cy: Fw.y,
                    r: 4,
                    fill: (0, Mw.U)(Pw.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: Fw.payload,
                    value: Fw.value
                  }, (0, dw.b)(Kw, !1)), (0, kP.i)(Kw));
                return pw.push(Uw.renderActiveDot(Kw, tw, "".concat(ow, "-activePoint-").concat(uw))), Dw ? pw.push(Uw.renderActiveDot(Kw, lU(lU({}, tw), {}, {
                  cx: Dw.x,
                  cy: Dw.y
                }), "".concat(ow, "-basePoint-").concat(uw))) : jw && pw.push(null), pw
              })), dU(ow, "renderGraphicChild", (function(ww, Pw, Uw) {
                var Dw = ow.filterFormatItem(ww, Pw, Uw);
                if (!Dw) return null;
                var jw = ow.getTooltipEventType(),
                  pw = ow.state,
                  Lw = pw.isTooltipActive,
                  Kw = pw.tooltipAxis,
                  tw = pw.activeTooltipIndex,
                  ew = pw.activeLabel,
                  Qw = ow.props.children,
                  hw = (0, dw.f)(Qw, sw.c),
                  Ew = Dw.props,
                  Zw = Ew.points,
                  gw = Ew.isRange,
                  Ww = Ew.baseLine,
                  nw = void 0 !== Dw.item.type.defaultProps ? lU(lU({}, Dw.item.type.defaultProps), Dw.item.props) : Dw.item.props,
                  aw = nw.activeDot,
                  Aw = nw.hide,
                  lw = nw.activeBar,
                  Hw = nw.activeShape,
                  qw = Boolean(!Aw && Lw && hw && (aw || lw || Hw)),
                  fw = {};
                "axis" !== jw && hw && "click" === hw.props.trigger ? fw = {
                  onClick: (0, Mw.m)(ow.handleItemMouseEnter, ww.props.onClick)
                } : "axis" !== jw && (fw = {
                  onMouseLeave: (0, Mw.m)(ow.handleItemMouseLeave, ww.props.onMouseLeave),
                  onMouseEnter: (0, Mw.m)(ow.handleItemMouseEnter, ww.props.onMouseEnter)
                });
                var Bw = (0, Fw.cloneElement)(ww, lU(lU({}, Dw.props), fw));
                if (qw) {
                  if (!(tw >= 0)) {
                    var zw, Yw = (null !== (zw = ow.getItemByXY(ow.state.activeCoordinate)) && void 0 !== zw ? zw : {
                        graphicalItem: Bw
                      }).graphicalItem,
                      Sw = Yw.item,
                      iw = void 0 === Sw ? ww : Sw,
                      kw = Yw.childIndex,
                      xw = lU(lU(lU({}, Dw.props), fw), {}, {
                        activeIndex: kw
                      });
                    return [(0, Fw.cloneElement)(iw, xw), null, null]
                  }
                  var Gw, vw;
                  if (Kw.dataKey && !Kw.allowDuplicatedCategory) {
                    var Cw = "function" === typeof Kw.dataKey ? function(ww) {
                      return "function" === typeof Kw.dataKey ? Kw.dataKey(ww.payload) : null
                    } : "payload.".concat(Kw.dataKey.toString());
                    Gw = (0, mw.e)(Zw, Cw, ew), vw = gw && Ww && (0, mw.e)(Ww, Cw, ew)
                  } else Gw = null === Zw || void 0 === Zw ? void 0 : Zw[tw], vw = gw && Ww && Ww[tw];
                  if (Hw || lw) {
                    var yw = void 0 !== ww.props.activeIndex ? ww.props.activeIndex : tw;
                    return [(0, Fw.cloneElement)(ww, lU(lU(lU({}, Dw.props), fw), {}, {
                      activeIndex: yw
                    })), null, null]
                  }
                  if (!uw()(Gw)) return [Bw].concat(nU(ow.renderActivePoints({
                    item: Dw,
                    activePoint: Gw,
                    basePoint: vw,
                    childIndex: tw,
                    isRange: gw
                  })))
                }
                return gw ? [Bw, null, null] : [Bw, null]
              })), dU(ow, "renderCustomized", (function(ww, Pw, Uw) {
                return (0, Fw.cloneElement)(ww, lU(lU({
                  key: "recharts-customized-".concat(Uw)
                }, ow.props), ow.state))
              })), dU(ow, "renderMap", {
                CartesianGrid: {
                  handler: fU,
                  once: !0
                },
                ReferenceArea: {
                  handler: ow.renderReferenceElement
                },
                ReferenceLine: {
                  handler: fU
                },
                ReferenceDot: {
                  handler: ow.renderReferenceElement
                },
                XAxis: {
                  handler: fU
                },
                YAxis: {
                  handler: fU
                },
                Brush: {
                  handler: ow.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: ow.renderGraphicChild
                },
                Line: {
                  handler: ow.renderGraphicChild
                },
                Area: {
                  handler: ow.renderGraphicChild
                },
                Radar: {
                  handler: ow.renderGraphicChild
                },
                RadialBar: {
                  handler: ow.renderGraphicChild
                },
                Scatter: {
                  handler: ow.renderGraphicChild
                },
                Pie: {
                  handler: ow.renderGraphicChild
                },
                Funnel: {
                  handler: ow.renderGraphicChild
                },
                Tooltip: {
                  handler: ow.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: ow.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: ow.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: ow.renderPolarAxis
                },
                Customized: {
                  handler: ow.renderCustomized
                }
              }), ow.clipPathId = "".concat(null !== (Dw = ww.id) && void 0 !== Dw ? Dw : (0, mw.H)("recharts"), "-clip"), ow.throttleTriggeredAfterMouseMove = Ew()(ow.triggeredAfterMouseMove, null !== (jw = ww.throttleDelay) && void 0 !== jw ? jw : 1e3 / 60), ow.state = {}, ow
            }
            return function(ww, Pw) {
              if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
              ww.prototype = Object.create(Pw && Pw.prototype, {
                constructor: {
                  value: ww,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ww, "prototype", {
                writable: !1
              }), Pw && WU(ww, Pw)
            }(Uw, ww), Dw = Uw, ow = [{
              key: "componentDidMount",
              value: function() {
                var ww, Pw;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ww = this.props.margin.left) && void 0 !== ww ? ww : 0,
                    top: null !== (Pw = this.props.margin.top) && void 0 !== Pw ? Pw : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var ww = this.props,
                  Pw = ww.children,
                  Uw = ww.data,
                  Fw = ww.height,
                  Dw = ww.layout,
                  uw = (0, dw.f)(Pw, sw.c);
                if (uw) {
                  var jw = uw.props.defaultIndex;
                  if (!("number" !== typeof jw || jw < 0 || jw > this.state.tooltipTicks.length - 1)) {
                    var pw = this.state.tooltipTicks[jw] && this.state.tooltipTicks[jw].value,
                      ow = YU(this.state, Uw, jw, pw),
                      Lw = this.state.tooltipTicks[jw].coordinate,
                      Kw = (this.state.offset.top + Fw) / 2,
                      tw = "horizontal" === Dw ? {
                        x: Lw,
                        y: Kw
                      } : {
                        y: Lw,
                        x: Kw
                      },
                      ew = this.state.formattedGraphicalItems.find((function(ww) {
                        return "Scatter" === ww.item.type.name
                      }));
                    ew && (tw = lU(lU({}, tw), ew.props.points[jw].tooltipPosition), ow = ew.props.points[jw].tooltipPayload);
                    var Qw = {
                      activeTooltipIndex: jw,
                      isTooltipActive: !0,
                      activeLabel: pw,
                      activePayload: ow,
                      activeCoordinate: tw
                    };
                    this.setState(Qw), this.renderCursor(uw), this.accessibilityManager.setIndex(jw)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ww, Pw) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== Pw.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ww.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ww.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Uw = this.props.margin.left) && void 0 !== Uw ? Uw : 0,
                    top: null !== (Fw = this.props.margin.top) && void 0 !== Fw ? Fw : 0
                  }
                }), null) : null;
                var Uw, Fw
              }
            }, {
              key: "componentDidUpdate",
              value: function(ww) {
                (0, dw.p)([(0, dw.f)(ww.children, sw.c)], [(0, dw.f)(this.props.children, sw.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ww = (0, dw.f)(this.props.children, sw.c);
                if (ww && "boolean" === typeof ww.props.shared) {
                  var Pw = ww.props.shared ? "axis" : "item";
                  return Lw.indexOf(Pw) >= 0 ? Pw : jw
                }
                return jw
              }
            }, {
              key: "getMouseInfo",
              value: function(ww) {
                if (!this.container) return null;
                var Pw = this.container,
                  Uw = Pw.getBoundingClientRect(),
                  Fw = (0, Iw.b)(Uw),
                  Dw = {
                    chartX: Math.round(ww.pageX - Fw.left),
                    chartY: Math.round(ww.pageY - Fw.top)
                  },
                  uw = Uw.width / Pw.offsetWidth || 1,
                  jw = this.inRange(Dw.chartX, Dw.chartY, uw);
                if (!jw) return null;
                var pw = this.state,
                  ow = pw.xAxisMap,
                  Lw = pw.yAxisMap,
                  Kw = this.getTooltipEventType(),
                  tw = SU(this.state, this.props.data, this.props.layout, jw);
                if ("axis" !== Kw && ow && Lw) {
                  var ew = (0, mw.h)(ow).scale,
                    Qw = (0, mw.h)(Lw).scale,
                    hw = ew && ew.invert ? ew.invert(Dw.chartX) : null,
                    Ew = Qw && Qw.invert ? Qw.invert(Dw.chartY) : null;
                  return lU(lU({}, Dw), {}, {
                    xValue: hw,
                    yValue: Ew
                  }, tw)
                }
                return tw ? lU(lU({}, Dw), tw) : null
              }
            }, {
              key: "inRange",
              value: function(ww, Pw) {
                var Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  Fw = this.props.layout,
                  Dw = ww / Uw,
                  uw = Pw / Uw;
                if ("horizontal" === Fw || "vertical" === Fw) {
                  var jw = this.state.offset;
                  return Dw >= jw.left && Dw <= jw.left + jw.width && uw >= jw.top && uw <= jw.top + jw.height ? {
                    x: Dw,
                    y: uw
                  } : null
                }
                var pw = this.state,
                  ow = pw.angleAxisMap,
                  Lw = pw.radiusAxisMap;
                if (ow && Lw) {
                  var Kw = (0, mw.h)(ow);
                  return (0, BP.h)({
                    x: Dw,
                    y: uw
                  }, Kw)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ww = this.props.children,
                  Pw = this.getTooltipEventType(),
                  Uw = (0, dw.f)(ww, sw.c),
                  Fw = {};
                return Uw && "axis" === Pw && (Fw = "click" === Uw.props.trigger ? {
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
                }), lU(lU({}, (0, kP.i)(this.props, this.handleOuterEvent)), Fw)
              }
            }, {
              key: "addListener",
              value: function() {
                SP.on(iP, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                SP.removeListener(iP, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ww, Pw, Uw) {
                for (var Fw = this.state.formattedGraphicalItems, Dw = 0, uw = Fw.length; Dw < uw; Dw++) {
                  var jw = Fw[Dw];
                  if (jw.item === ww || jw.props.key === ww.key || Pw === (0, dw.i)(jw.item.type) && Uw === jw.childIndex) return jw
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ww = this.clipPathId,
                  Pw = this.state.offset,
                  Uw = Pw.left,
                  Dw = Pw.top,
                  uw = Pw.height,
                  jw = Pw.width;
                return Fw.createElement("defs", null, Fw.createElement("clipPath", {
                  id: ww
                }, Fw.createElement("rect", {
                  x: Uw,
                  y: Dw,
                  height: uw,
                  width: jw
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ww = this.state.xAxisMap;
                return ww ? Object.entries(ww).reduce((function(ww, Pw) {
                  var Uw = eU(Pw, 2),
                    Fw = Uw[0],
                    Dw = Uw[1];
                  return lU(lU({}, ww), {}, dU({}, Fw, Dw.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ww = this.state.yAxisMap;
                return ww ? Object.entries(ww).reduce((function(ww, Pw) {
                  var Uw = eU(Pw, 2),
                    Fw = Uw[0],
                    Dw = Uw[1];
                  return lU(lU({}, ww), {}, dU({}, Fw, Dw.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ww) {
                var Pw;
                return null === (Pw = this.state.xAxisMap) || void 0 === Pw || null === (Pw = Pw[ww]) || void 0 === Pw ? void 0 : Pw.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ww) {
                var Pw;
                return null === (Pw = this.state.yAxisMap) || void 0 === Pw || null === (Pw = Pw[ww]) || void 0 === Pw ? void 0 : Pw.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ww) {
                var Pw = this.state,
                  Uw = Pw.formattedGraphicalItems,
                  Fw = Pw.activeItem;
                if (Uw && Uw.length)
                  for (var Dw = 0, uw = Uw.length; Dw < uw; Dw++) {
                    var jw = Uw[Dw],
                      pw = jw.props,
                      ow = jw.item,
                      Lw = void 0 !== ow.type.defaultProps ? lU(lU({}, ow.type.defaultProps), ow.props) : ow.props,
                      Kw = (0, dw.i)(ow.type);
                    if ("Bar" === Kw) {
                      var tw = (pw.data || []).find((function(Pw) {
                        return (0, lw.e)(ww, Pw)
                      }));
                      if (tw) return {
                        graphicalItem: jw,
                        payload: tw
                      }
                    } else if ("RadialBar" === Kw) {
                      var ew = (pw.data || []).find((function(Pw) {
                        return (0, BP.h)(ww, Pw)
                      }));
                      if (ew) return {
                        graphicalItem: jw,
                        payload: ew
                      }
                    } else if ((0, RP.f)(jw, Fw) || (0, RP.h)(jw, Fw) || (0, RP.l)(jw, Fw)) {
                      var Qw = (0, RP.c)({
                          graphicalItem: jw,
                          activeTooltipItem: Fw,
                          itemData: Lw.data
                        }),
                        hw = void 0 === Lw.activeIndex ? Qw : Lw.activeIndex;
                      return {
                        graphicalItem: lU(lU({}, jw), {}, {
                          childIndex: hw
                        }),
                        payload: (0, RP.l)(jw, Fw) ? Lw.data[Qw] : jw.props.data[Qw]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ww = this;
                if (!(0, dw.w)(this)) return null;
                var Pw, Uw, Dw = this.props,
                  uw = Dw.children,
                  jw = Dw.className,
                  pw = Dw.width,
                  ow = Dw.height,
                  Lw = Dw.style,
                  Kw = Dw.compact,
                  tw = Dw.title,
                  ew = Dw.desc,
                  Qw = QU(Dw, LU),
                  hw = (0, dw.b)(Qw, !1);
                if (Kw) return Fw.createElement(pU.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Fw.createElement(Ww.e, tU({}, hw, {
                  width: pw,
                  height: ow,
                  title: tw,
                  desc: ew
                }), this.renderClipPath(), (0, dw.u)(uw, this.renderMap)));
                this.props.accessibilityLayer && (hw.tabIndex = null !== (Pw = this.props.tabIndex) && void 0 !== Pw ? Pw : 0, hw.role = null !== (Uw = this.props.role) && void 0 !== Uw ? Uw : "application", hw.onKeyDown = function(Pw) {
                  ww.accessibilityManager.keyboardEvent(Pw)
                }, hw.onFocus = function() {
                  ww.accessibilityManager.focus()
                });
                var Ew = this.parseEventsOfWrapper();
                return Fw.createElement(pU.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Fw.createElement("div", tU({
                  className: (0, Zw.e)("recharts-wrapper", jw),
                  style: lU({
                    position: "relative",
                    cursor: "default",
                    width: pw,
                    height: ow
                  }, Lw)
                }, Ew, {
                  ref: function(Pw) {
                    ww.container = Pw
                  }
                }), Fw.createElement(Ww.e, tU({}, hw, {
                  width: pw,
                  height: ow,
                  title: tw,
                  desc: ew,
                  style: MU
                }), this.renderClipPath(), (0, dw.u)(uw, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], ow && hU(Dw.prototype, ow), Kw && hU(Dw, Kw), Object.defineProperty(Dw, "prototype", {
              writable: !1
            }), Dw;
            var Dw, ow, Kw
          }(Fw.Component);
        dU(Bw, "displayName", Pw), dU(Bw, "defaultProps", lU({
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
        }, Hw)), dU(Bw, "getDerivedStateFromProps", (function(ww, Pw) {
          var Uw = ww.dataKey,
            Fw = ww.data,
            Dw = ww.children,
            jw = ww.width,
            pw = ww.height,
            ow = ww.layout,
            Lw = ww.stackOffset,
            Kw = ww.margin,
            tw = Pw.dataStartIndex,
            ew = Pw.dataEndIndex;
          if (void 0 === Pw.updateId) {
            var Qw = xU(ww);
            return lU(lU(lU({}, Qw), {}, {
              updateId: 0
            }, fw(lU(lU({
              props: ww
            }, Qw), {}, {
              updateId: 0
            }), Pw)), {}, {
              prevDataKey: Uw,
              prevData: Fw,
              prevWidth: jw,
              prevHeight: pw,
              prevLayout: ow,
              prevStackOffset: Lw,
              prevMargin: Kw,
              prevChildren: Dw
            })
          }
          if (Uw !== Pw.prevDataKey || Fw !== Pw.prevData || jw !== Pw.prevWidth || pw !== Pw.prevHeight || ow !== Pw.prevLayout || Lw !== Pw.prevStackOffset || !(0, zP.c)(Kw, Pw.prevMargin)) {
            var hw = xU(ww),
              Ew = {
                chartX: Pw.chartX,
                chartY: Pw.chartY,
                isTooltipActive: Pw.isTooltipActive
              },
              Zw = lU(lU({}, SU(Pw, Fw, ow)), {}, {
                updateId: Pw.updateId + 1
              }),
              gw = lU(lU(lU({}, hw), Ew), Zw);
            return lU(lU(lU({}, gw), fw(lU({
              props: ww
            }, gw), Pw)), {}, {
              prevDataKey: Uw,
              prevData: Fw,
              prevWidth: jw,
              prevHeight: pw,
              prevLayout: ow,
              prevStackOffset: Lw,
              prevMargin: Kw,
              prevChildren: Dw
            })
          }
          if (!(0, dw.p)(Dw, Pw.prevChildren)) {
            var Ww, nw, sw, aw, Aw = (0, dw.f)(Dw, rw),
              lw = Aw && null !== (Ww = null === (nw = Aw.props) || void 0 === nw ? void 0 : nw.startIndex) && void 0 !== Ww ? Ww : tw,
              Hw = Aw && null !== (sw = null === (aw = Aw.props) || void 0 === aw ? void 0 : aw.endIndex) && void 0 !== sw ? sw : ew,
              qw = lw !== tw || Hw !== ew,
              Mw = !uw()(Fw) && !qw ? Pw.updateId : Pw.updateId + 1;
            return lU(lU({
              updateId: Mw
            }, fw(lU(lU({
              props: ww
            }, Pw), {}, {
              updateId: Mw,
              dataStartIndex: lw,
              dataEndIndex: Hw
            }), Pw)), {}, {
              prevChildren: Dw,
              dataStartIndex: lw,
              dataEndIndex: Hw
            })
          }
          return null
        })), dU(Bw, "renderActiveDot", (function(ww, Pw, Uw) {
          var Dw;
          return Dw = (0, Fw.isValidElement)(ww) ? (0, Fw.cloneElement)(ww, Pw) : pw()(ww) ? ww(Pw) : Fw.createElement(Aw.c, Pw), Fw.createElement(nw.b, {
            className: "recharts-active-dot",
            key: Uw
          }, Dw)
        }));
        var zw = (0, Fw.forwardRef)((function(ww, Pw) {
          return Fw.createElement(Bw, tU({}, ww, {
            ref: Pw
          }))
        }));
        return zw.displayName = Bw.displayName, zw
      }
  },
  9188: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    var Fw = function(ww) {
      return null
    };
    Fw.displayName = "Cell"
  },
  9138: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => fw
    });
    var Fw = Uw(76),
      Dw = Uw(8390),
      uw = Uw.n(Dw),
      jw = Uw(8243),
      pw = Uw.n(jw),
      ow = Uw(8064),
      Lw = Uw.n(ow),
      Kw = Uw(8052),
      tw = Uw(9060),
      ew = Uw(8405),
      Qw = Uw(8143),
      hw = Uw(9140);

    function Ew(ww) {
      return Ew = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ew(ww)
    }
    var Zw = ["offset"];

    function gw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Ww(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Ww(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Ww(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ww(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function nw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function sw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function aw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? sw(Object(Uw), !0).forEach((function(Pw) {
          Aw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : sw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Aw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Ew(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Ew(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Ew(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function lw() {
      return lw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, lw.apply(this, arguments)
    }
    var dw = function(ww) {
        var Pw = ww.value,
          Uw = ww.formatter,
          Fw = uw()(ww.children) ? Pw : ww.children;
        return pw()(Uw) ? Uw(Fw) : Fw
      },
      Hw = function(ww, Pw, Uw) {
        var Dw, jw, pw = ww.position,
          ow = ww.viewBox,
          Lw = ww.offset,
          tw = ww.className,
          ew = ow,
          Ew = ew.cx,
          Zw = ew.cy,
          gw = ew.innerRadius,
          Ww = ew.outerRadius,
          nw = ew.startAngle,
          sw = ew.endAngle,
          aw = ew.clockWise,
          Aw = (gw + Ww) / 2,
          dw = function(ww, Pw) {
            return (0, Qw.F)(Pw - ww) * Math.min(Math.abs(Pw - ww), 360)
          }(nw, sw),
          Hw = dw >= 0 ? 1 : -1;
        "insideStart" === pw ? (Dw = nw + Hw * Lw, jw = aw) : "insideEnd" === pw ? (Dw = sw - Hw * Lw, jw = !aw) : "end" === pw && (Dw = sw + Hw * Lw, jw = aw), jw = dw <= 0 ? jw : !jw;
        var qw = (0, hw.l)(Ew, Zw, Aw, Dw),
          Mw = (0, hw.l)(Ew, Zw, Aw, Dw + 359 * (jw ? 1 : -1)),
          mw = "M".concat(qw.x, ",").concat(qw.y, "\n    A").concat(Aw, ",").concat(Aw, ",0,1,").concat(jw ? 0 : 1, ",\n    ").concat(Mw.x, ",").concat(Mw.y),
          fw = uw()(ww.id) ? (0, Qw.H)("recharts-radial-line-") : ww.id;
        return Fw.createElement("text", lw({}, Uw, {
          dominantBaseline: "central",
          className: (0, Kw.e)("recharts-radial-bar-label", tw)
        }), Fw.createElement("defs", null, Fw.createElement("path", {
          id: fw,
          d: mw
        })), Fw.createElement("textPath", {
          xlinkHref: "#".concat(fw)
        }, Pw))
      },
      qw = function(ww) {
        var Pw = ww.viewBox,
          Uw = ww.offset,
          Fw = ww.position,
          Dw = Pw,
          uw = Dw.cx,
          jw = Dw.cy,
          pw = Dw.innerRadius,
          ow = Dw.outerRadius,
          Lw = (Dw.startAngle + Dw.endAngle) / 2;
        if ("outside" === Fw) {
          var Kw = (0, hw.l)(uw, jw, ow + Uw, Lw),
            tw = Kw.x;
          return {
            x: tw,
            y: Kw.y,
            textAnchor: tw >= uw ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === Fw) return {
          x: uw,
          y: jw,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === Fw) return {
          x: uw,
          y: jw,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === Fw) return {
          x: uw,
          y: jw,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var ew = (pw + ow) / 2,
          Qw = (0, hw.l)(uw, jw, ew, Lw);
        return {
          x: Qw.x,
          y: Qw.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Mw = function(ww) {
        var Pw = ww.viewBox,
          Uw = ww.parentViewBox,
          Fw = ww.offset,
          Dw = ww.position,
          uw = Pw,
          jw = uw.x,
          pw = uw.y,
          ow = uw.width,
          Kw = uw.height,
          tw = Kw >= 0 ? 1 : -1,
          ew = tw * Fw,
          hw = tw > 0 ? "end" : "start",
          Ew = tw > 0 ? "start" : "end",
          Zw = ow >= 0 ? 1 : -1,
          gw = Zw * Fw,
          Ww = Zw > 0 ? "end" : "start",
          nw = Zw > 0 ? "start" : "end";
        if ("top" === Dw) return aw(aw({}, {
          x: jw + ow / 2,
          y: pw - tw * Fw,
          textAnchor: "middle",
          verticalAnchor: hw
        }), Uw ? {
          height: Math.max(pw - Uw.y, 0),
          width: ow
        } : {});
        if ("bottom" === Dw) return aw(aw({}, {
          x: jw + ow / 2,
          y: pw + Kw + ew,
          textAnchor: "middle",
          verticalAnchor: Ew
        }), Uw ? {
          height: Math.max(Uw.y + Uw.height - (pw + Kw), 0),
          width: ow
        } : {});
        if ("left" === Dw) {
          var sw = {
            x: jw - gw,
            y: pw + Kw / 2,
            textAnchor: Ww,
            verticalAnchor: "middle"
          };
          return aw(aw({}, sw), Uw ? {
            width: Math.max(sw.x - Uw.x, 0),
            height: Kw
          } : {})
        }
        if ("right" === Dw) {
          var Aw = {
            x: jw + ow + gw,
            y: pw + Kw / 2,
            textAnchor: nw,
            verticalAnchor: "middle"
          };
          return aw(aw({}, Aw), Uw ? {
            width: Math.max(Uw.x + Uw.width - Aw.x, 0),
            height: Kw
          } : {})
        }
        var lw = Uw ? {
          width: ow,
          height: Kw
        } : {};
        return "insideLeft" === Dw ? aw({
          x: jw + gw,
          y: pw + Kw / 2,
          textAnchor: nw,
          verticalAnchor: "middle"
        }, lw) : "insideRight" === Dw ? aw({
          x: jw + ow - gw,
          y: pw + Kw / 2,
          textAnchor: Ww,
          verticalAnchor: "middle"
        }, lw) : "insideTop" === Dw ? aw({
          x: jw + ow / 2,
          y: pw + ew,
          textAnchor: "middle",
          verticalAnchor: Ew
        }, lw) : "insideBottom" === Dw ? aw({
          x: jw + ow / 2,
          y: pw + Kw - ew,
          textAnchor: "middle",
          verticalAnchor: hw
        }, lw) : "insideTopLeft" === Dw ? aw({
          x: jw + gw,
          y: pw + ew,
          textAnchor: nw,
          verticalAnchor: Ew
        }, lw) : "insideTopRight" === Dw ? aw({
          x: jw + ow - gw,
          y: pw + ew,
          textAnchor: Ww,
          verticalAnchor: Ew
        }, lw) : "insideBottomLeft" === Dw ? aw({
          x: jw + gw,
          y: pw + Kw - ew,
          textAnchor: nw,
          verticalAnchor: hw
        }, lw) : "insideBottomRight" === Dw ? aw({
          x: jw + ow - gw,
          y: pw + Kw - ew,
          textAnchor: Ww,
          verticalAnchor: hw
        }, lw) : Lw()(Dw) && ((0, Qw.B)(Dw.x) || (0, Qw.E)(Dw.x)) && ((0, Qw.B)(Dw.y) || (0, Qw.E)(Dw.y)) ? aw({
          x: jw + (0, Qw.n)(Dw.x, ow),
          y: pw + (0, Qw.n)(Dw.y, Kw),
          textAnchor: "end",
          verticalAnchor: "end"
        }, lw) : aw({
          x: jw + ow / 2,
          y: pw + Kw / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, lw)
      },
      mw = function(ww) {
        return "cx" in ww && (0, Qw.B)(ww.cx)
      };

    function fw(ww) {
      var Pw, Uw = ww.offset,
        Dw = aw({
          offset: void 0 === Uw ? 5 : Uw
        }, nw(ww, Zw)),
        jw = Dw.viewBox,
        ow = Dw.position,
        Lw = Dw.value,
        Qw = Dw.children,
        hw = Dw.content,
        Ew = Dw.className,
        gw = void 0 === Ew ? "" : Ew,
        Ww = Dw.textBreakAll;
      if (!jw || uw()(Lw) && uw()(Qw) && !(0, Fw.isValidElement)(hw) && !pw()(hw)) return null;
      if ((0, Fw.isValidElement)(hw)) return (0, Fw.cloneElement)(hw, Dw);
      if (pw()(hw)) {
        if (Pw = (0, Fw.createElement)(hw, Dw), (0, Fw.isValidElement)(Pw)) return Pw
      } else Pw = dw(Dw);
      var sw = mw(jw),
        Aw = (0, ew.b)(Dw, !0);
      if (sw && ("insideStart" === ow || "insideEnd" === ow || "end" === ow)) return Hw(Dw, Pw, Aw);
      var fw = sw ? qw(Dw) : Mw(Dw);
      return Fw.createElement(tw.b, lw({
        className: (0, Kw.e)("recharts-label", gw)
      }, Aw, fw, {
        breakAll: Ww
      }), Pw)
    }
    fw.displayName = "Label";
    var Bw = function(ww) {
      var Pw = ww.cx,
        Uw = ww.cy,
        Fw = ww.angle,
        Dw = ww.startAngle,
        uw = ww.endAngle,
        jw = ww.r,
        pw = ww.radius,
        ow = ww.innerRadius,
        Lw = ww.outerRadius,
        Kw = ww.x,
        tw = ww.y,
        ew = ww.top,
        hw = ww.left,
        Ew = ww.width,
        Zw = ww.height,
        gw = ww.clockWise,
        Ww = ww.labelViewBox;
      if (Ww) return Ww;
      if ((0, Qw.B)(Ew) && (0, Qw.B)(Zw)) {
        if ((0, Qw.B)(Kw) && (0, Qw.B)(tw)) return {
          x: Kw,
          y: tw,
          width: Ew,
          height: Zw
        };
        if ((0, Qw.B)(ew) && (0, Qw.B)(hw)) return {
          x: ew,
          y: hw,
          width: Ew,
          height: Zw
        }
      }
      return (0, Qw.B)(Kw) && (0, Qw.B)(tw) ? {
        x: Kw,
        y: tw,
        width: 0,
        height: 0
      } : (0, Qw.B)(Pw) && (0, Qw.B)(Uw) ? {
        cx: Pw,
        cy: Uw,
        startAngle: Dw || Fw || 0,
        endAngle: uw || Fw || 0,
        innerRadius: ow || 0,
        outerRadius: Lw || pw || jw || 0,
        clockWise: gw
      } : ww.viewBox ? ww.viewBox : {}
    };
    fw.parseViewBox = Bw, fw.renderCallByParent = function(ww, Pw) {
      var Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ww || !ww.children && Uw && !ww.label) return null;
      var Dw = ww.children,
        uw = Bw(ww),
        jw = (0, ew.c)(Dw, fw).map((function(ww, Uw) {
          return (0, Fw.cloneElement)(ww, {
            viewBox: Pw || uw,
            key: "label-".concat(Uw)
          })
        }));
      if (!Uw) return jw;
      var ow = function(ww, Pw) {
        return ww ? !0 === ww ? Fw.createElement(fw, {
          key: "label-implicit",
          viewBox: Pw
        }) : (0, Qw.y)(ww) ? Fw.createElement(fw, {
          key: "label-implicit",
          viewBox: Pw,
          value: ww
        }) : (0, Fw.isValidElement)(ww) ? ww.type === fw ? (0, Fw.cloneElement)(ww, {
          key: "label-implicit",
          viewBox: Pw
        }) : Fw.createElement(fw, {
          key: "label-implicit",
          content: ww,
          viewBox: Pw
        }) : pw()(ww) ? Fw.createElement(fw, {
          key: "label-implicit",
          content: ww,
          viewBox: Pw
        }) : Lw()(ww) ? Fw.createElement(fw, lw({
          viewBox: Pw
        }, ww, {
          key: "label-implicit"
        })) : null : null
      }(ww.label, Pw || uw);
      return [ow].concat(gw(jw))
    }
  },
  9191: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Mw
    });
    var Fw = Uw(76),
      Dw = Uw(8390),
      uw = Uw.n(Dw),
      jw = Uw(8064),
      pw = Uw.n(jw),
      ow = Uw(8243),
      Lw = Uw.n(ow),
      Kw = Uw(9194),
      tw = Uw.n(Kw),
      ew = Uw(9138),
      Qw = Uw(8910),
      hw = Uw(8405),
      Ew = Uw(9064);

    function Zw(ww) {
      return Zw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Zw(ww)
    }
    var gw = ["valueAccessor"],
      Ww = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function nw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return sw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return sw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return sw(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function aw() {
      return aw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, aw.apply(this, arguments)
    }

    function Aw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function lw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Aw(Object(Uw), !0).forEach((function(Pw) {
          dw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Aw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function dw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Zw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Zw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Zw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Hw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var qw = function(ww) {
      return Array.isArray(ww.value) ? tw()(ww.value) : ww.value
    };

    function Mw(ww) {
      var Pw = ww.valueAccessor,
        Uw = void 0 === Pw ? qw : Pw,
        Dw = Hw(ww, gw),
        jw = Dw.data,
        pw = Dw.dataKey,
        ow = Dw.clockWise,
        Lw = Dw.id,
        Kw = Dw.textBreakAll,
        tw = Hw(Dw, Ww);
      return jw && jw.length ? Fw.createElement(Qw.b, {
        className: "recharts-label-list"
      }, jw.map((function(ww, Pw) {
        var Dw = uw()(pw) ? Uw(ww, Pw) : (0, Ew.eb)(ww && ww.payload, pw),
          jw = uw()(Lw) ? {} : {
            id: "".concat(Lw, "-").concat(Pw)
          };
        return Fw.createElement(ew.e, aw({}, (0, hw.b)(ww, !0), tw, jw, {
          parentViewBox: ww.parentViewBox,
          value: Dw,
          textBreakAll: Kw,
          viewBox: ew.e.parseViewBox(uw()(ow) ? ww : lw(lw({}, ww), {}, {
            clockWise: ow
          })),
          key: "label-".concat(Pw),
          index: Pw
        }))
      }))) : null
    }
    Mw.displayName = "LabelList", Mw.renderCallByParent = function(ww, Pw) {
      var Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ww || !ww.children && Uw && !ww.label) return null;
      var Dw = ww.children,
        uw = (0, hw.c)(Dw, Mw).map((function(ww, Uw) {
          return (0, Fw.cloneElement)(ww, {
            data: Pw,
            key: "labelList-".concat(Uw)
          })
        }));
      return Uw ? [function(ww, Pw) {
        return ww ? !0 === ww ? Fw.createElement(Mw, {
          key: "labelList-implicit",
          data: Pw
        }) : Fw.isValidElement(ww) || Lw()(ww) ? Fw.createElement(Mw, {
          key: "labelList-implicit",
          data: Pw,
          content: ww
        }) : pw()(ww) ? Fw.createElement(Mw, aw({
          data: Pw
        }, ww, {
          key: "labelList-implicit"
        })) : null : null
      }(ww.label, Pw)].concat(nw(uw)) : uw
    }
  },
  8983: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => vw
    });
    var Fw = Uw(76),
      Dw = Uw(8243),
      uw = Uw.n(Dw),
      jw = Uw(8052),
      pw = Uw(8399),
      ow = Uw(8903),
      Lw = Uw(8989),
      Kw = Uw(8416);

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }

    function ew() {
      return ew = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, ew.apply(this, arguments)
    }

    function Qw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function hw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, sw(Fw.key), Fw)
      }
    }

    function Ew(ww, Pw, Uw) {
      return Pw = gw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === tw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Zw() ? Reflect.construct(Pw, Uw || [], gw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Zw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Zw = function() {
        return !!ww
      })()
    }

    function gw(ww) {
      return gw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, gw(ww)
    }

    function Ww(ww, Pw) {
      return Ww = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Ww(ww, Pw)
    }

    function nw(ww, Pw, Uw) {
      return (Pw = sw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function sw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != tw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != tw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == tw(Pw) ? Pw : Pw + ""
    }
    var aw = 32,
      Aw = function(ww) {
        function Pw() {
          return function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, Pw), Ew(this, Pw, arguments)
        }
        return function(ww, Pw) {
          if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(Pw && Pw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), Pw && Ww(ww, Pw)
        }(Pw, ww), Uw = Pw, Dw = [{
          key: "renderIcon",
          value: function(ww) {
            var Pw = this.props.inactiveColor,
              Uw = 16,
              Dw = aw / 6,
              uw = aw / 3,
              jw = ww.inactive ? Pw : ww.color;
            if ("plainline" === ww.type) return Fw.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: jw,
              strokeDasharray: ww.payload.strokeDasharray,
              x1: 0,
              y1: Uw,
              x2: aw,
              y2: Uw,
              className: "recharts-legend-icon"
            });
            if ("line" === ww.type) return Fw.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: jw,
              d: "M0,".concat(Uw, "h").concat(uw, "\n            A").concat(Dw, ",").concat(Dw, ",0,1,1,").concat(2 * uw, ",").concat(Uw, "\n            H").concat(aw, "M").concat(2 * uw, ",").concat(Uw, "\n            A").concat(Dw, ",").concat(Dw, ",0,1,1,").concat(uw, ",").concat(Uw),
              className: "recharts-legend-icon"
            });
            if ("rect" === ww.type) return Fw.createElement("path", {
              stroke: "none",
              fill: jw,
              d: "M0,".concat(4, "h").concat(aw, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (Fw.isValidElement(ww.legendIcon)) {
              var pw = function(ww) {
                for (var Pw = 1; Pw < arguments.length; Pw++) {
                  var Uw = null != arguments[Pw] ? arguments[Pw] : {};
                  Pw % 2 ? Qw(Object(Uw), !0).forEach((function(Pw) {
                    nw(ww, Pw, Uw[Pw])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Qw(Object(Uw)).forEach((function(Pw) {
                    Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
                  }))
                }
                return ww
              }({}, ww);
              return delete pw.legendIcon, Fw.cloneElement(ww.legendIcon, pw)
            }
            return Fw.createElement(Lw.d, {
              fill: jw,
              cx: Uw,
              cy: Uw,
              size: aw,
              sizeType: "diameter",
              type: ww.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ww = this,
              Pw = this.props,
              Uw = Pw.payload,
              Dw = Pw.iconSize,
              Lw = Pw.layout,
              tw = Pw.formatter,
              Qw = Pw.inactiveColor,
              hw = {
                x: 0,
                y: 0,
                width: aw,
                height: aw
              },
              Ew = {
                display: "horizontal" === Lw ? "inline-block" : "block",
                marginRight: 10
              },
              Zw = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Uw.map((function(Pw, Uw) {
              var Lw = Pw.formatter || tw,
                gw = (0, jw.e)(nw(nw({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Uw), !0), "inactive", Pw.inactive));
              if ("none" === Pw.type) return null;
              var Ww = uw()(Pw.value) ? null : Pw.value;
              (0, pw.d)(!uw()(Pw.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var sw = Pw.inactive ? Qw : Pw.color;
              return Fw.createElement("li", ew({
                className: gw,
                style: Ew,
                key: "legend-item-".concat(Uw)
              }, (0, Kw.l)(ww.props, Pw, Uw)), Fw.createElement(ow.e, {
                width: Dw,
                height: Dw,
                viewBox: hw,
                style: Zw
              }, ww.renderIcon(Pw)), Fw.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: sw
                }
              }, Lw ? Lw(Ww, Pw, Uw) : Ww))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this.props,
              Pw = ww.payload,
              Uw = ww.layout,
              Dw = ww.align;
            if (!Pw || !Pw.length) return null;
            var uw = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Uw ? Dw : "left"
            };
            return Fw.createElement("ul", {
              className: "recharts-default-legend",
              style: uw
            }, this.renderItems())
          }
        }], Dw && hw(Uw.prototype, Dw), tw && hw(Uw, tw), Object.defineProperty(Uw, "prototype", {
          writable: !1
        }), Uw;
        var Uw, Dw, tw
      }(Fw.PureComponent);
    nw(Aw, "displayName", "Legend"), nw(Aw, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var lw = Uw(8143),
      dw = Uw(8922);

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }
    var qw = ["ref"];

    function Mw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function mw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Mw(Object(Uw), !0).forEach((function(Pw) {
          iw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Mw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function fw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, kw(Fw.key), Fw)
      }
    }

    function Bw(ww, Pw, Uw) {
      return Pw = Yw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === Hw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, zw() ? Reflect.construct(Pw, Uw || [], Yw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function zw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (zw = function() {
        return !!ww
      })()
    }

    function Yw(ww) {
      return Yw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Yw(ww)
    }

    function Sw(ww, Pw) {
      return Sw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Sw(ww, Pw)
    }

    function iw(ww, Pw, Uw) {
      return (Pw = kw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function kw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != Hw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != Hw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Hw(Pw) ? Pw : Pw + ""
    }

    function xw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Gw(ww) {
      return ww.value
    }
    var vw = function(ww) {
      function Pw() {
        var ww;
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw);
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        return iw(ww = Bw(this, Pw, [].concat(Fw)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ww
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Sw(ww, Pw)
      }(Pw, ww), Uw = Pw, uw = [{
        key: "getWithHeight",
        value: function(ww, Pw) {
          var Uw = mw(mw({}, this.defaultProps), ww.props).layout;
          return "vertical" === Uw && (0, lw.B)(ww.props.height) ? {
            height: ww.props.height
          } : "horizontal" === Uw ? {
            width: ww.props.width || Pw
          } : null
        }
      }], (Dw = [{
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
            var ww = this.wrapperNode.getBoundingClientRect();
            return ww.height = this.wrapperNode.offsetHeight, ww.width = this.wrapperNode.offsetWidth, ww
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var ww = this.props.onBBoxUpdate,
            Pw = this.getBBox();
          Pw ? (Math.abs(Pw.width - this.lastBoundingBox.width) > 1 || Math.abs(Pw.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = Pw.width, this.lastBoundingBox.height = Pw.height, ww && ww(Pw)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ww && ww(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? mw({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ww) {
          var Pw, Uw, Fw = this.props,
            Dw = Fw.layout,
            uw = Fw.align,
            jw = Fw.verticalAlign,
            pw = Fw.margin,
            ow = Fw.chartWidth,
            Lw = Fw.chartHeight;
          return ww && (void 0 !== ww.left && null !== ww.left || void 0 !== ww.right && null !== ww.right) || (Pw = "center" === uw && "vertical" === Dw ? {
            left: ((ow || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === uw ? {
            right: pw && pw.right || 0
          } : {
            left: pw && pw.left || 0
          }), ww && (void 0 !== ww.top && null !== ww.top || void 0 !== ww.bottom && null !== ww.bottom) || (Uw = "middle" === jw ? {
            top: ((Lw || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === jw ? {
            bottom: pw && pw.bottom || 0
          } : {
            top: pw && pw.top || 0
          }), mw(mw({}, Pw), Uw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.content,
            Dw = Pw.width,
            uw = Pw.height,
            jw = Pw.wrapperStyle,
            pw = Pw.payloadUniqBy,
            ow = Pw.payload,
            Lw = mw(mw({
              position: "absolute",
              width: Dw || "auto",
              height: uw || "auto"
            }, this.getDefaultPosition(jw)), jw);
          return Fw.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Lw,
            ref: function(Pw) {
              ww.wrapperNode = Pw
            }
          }, function(ww, Pw) {
            if (Fw.isValidElement(ww)) return Fw.cloneElement(ww, Pw);
            if ("function" === typeof ww) return Fw.createElement(ww, Pw);
            Pw.ref;
            var Uw = xw(Pw, qw);
            return Fw.createElement(Aw, Uw)
          }(Uw, mw(mw({}, this.props), {}, {
            payload: (0, dw.d)(ow, pw, Gw)
          })))
        }
      }]) && fw(Uw.prototype, Dw), uw && fw(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.PureComponent);
    iw(vw, "displayName", "Legend"), iw(vw, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8045: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Zw
    });
    var Fw = Uw(8052),
      Dw = Uw(76),
      uw = Uw(8060),
      jw = Uw.n(uw),
      pw = Uw(8143),
      ow = Uw(8399),
      Lw = Uw(8405);

    function Kw(ww) {
      return Kw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Kw(ww)
    }

    function tw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function ew(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? tw(Object(Uw), !0).forEach((function(Pw) {
          Qw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : tw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Qw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Kw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Kw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Kw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function hw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Ew(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Ew(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ew(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var Zw = (0, Dw.forwardRef)((function(ww, Pw) {
      var Uw = ww.aspect,
        uw = ww.initialDimension,
        Kw = void 0 === uw ? {
          width: -1,
          height: -1
        } : uw,
        tw = ww.width,
        Qw = void 0 === tw ? "100%" : tw,
        Ew = ww.height,
        Zw = void 0 === Ew ? "100%" : Ew,
        gw = ww.minWidth,
        Ww = void 0 === gw ? 0 : gw,
        nw = ww.minHeight,
        sw = ww.maxHeight,
        aw = ww.children,
        Aw = ww.debounce,
        lw = void 0 === Aw ? 0 : Aw,
        dw = ww.id,
        Hw = ww.className,
        qw = ww.zW,
        Mw = ww.style,
        mw = void 0 === Mw ? {} : Mw,
        fw = (0, Dw.useRef)(null),
        Bw = (0, Dw.useRef)();
      Bw.current = qw, (0, Dw.useImperativeHandle)(Pw, (function() {
        return Object.defineProperty(fw.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), fw.current
          },
          configurable: !0
        })
      }));
      var zw = hw((0, Dw.useState)({
          containerWidth: Kw.width,
          containerHeight: Kw.height
        }), 2),
        Yw = zw[0],
        Sw = zw[1],
        iw = (0, Dw.useCallback)((function(ww, Pw) {
          Sw((function(Uw) {
            var Fw = Math.round(ww),
              Dw = Math.round(Pw);
            return Uw.containerWidth === Fw && Uw.containerHeight === Dw ? Uw : {
              containerWidth: Fw,
              containerHeight: Dw
            }
          }))
        }), []);
      (0, Dw.useEffect)((function() {
        var ww = function(ww) {
          var Pw, Uw = ww[0].contentRect,
            Fw = Uw.width,
            Dw = Uw.height;
          iw(Fw, Dw), null === (Pw = Bw.current) || void 0 === Pw || Pw.call(Bw, Fw, Dw)
        };
        lw > 0 && (ww = jw()(ww, lw, {
          trailing: !0,
          leading: !1
        }));
        var Pw = new ResizeObserver(ww),
          Uw = fw.current.getBoundingClientRect(),
          Fw = Uw.width,
          Dw = Uw.height;
        return iw(Fw, Dw), Pw.observe(fw.current),
          function() {
            Pw.disconnect()
          }
      }), [iw, lw]);
      var kw = (0, Dw.useMemo)((function() {
        var ww = Yw.containerWidth,
          Pw = Yw.containerHeight;
        if (ww < 0 || Pw < 0) return null;
        (0, ow.d)((0, pw.E)(Qw) || (0, pw.E)(Zw), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Qw, Zw), (0, ow.d)(!Uw || Uw > 0, "The aspect(%s) must be greater than zero.", Uw);
        var Fw = (0, pw.E)(Qw) ? ww : Qw,
          uw = (0, pw.E)(Zw) ? Pw : Zw;
        Uw && Uw > 0 && (Fw ? uw = Fw / Uw : uw && (Fw = uw * Uw), sw && uw > sw && (uw = sw)), (0, ow.d)(Fw > 0 || uw > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", Fw, uw, Qw, Zw, Ww, nw, Uw);
        var jw = !Array.isArray(aw) && (0, Lw.i)(aw.type).endsWith("Chart");
        return Dw.Children.map(aw, (function(ww) {
          return Dw.isValidElement(ww) ? (0, Dw.cloneElement)(ww, ew({
            width: Fw,
            height: uw
          }, jw ? {
            style: ew({
              height: "100%",
              width: "100%",
              maxHeight: uw,
              maxWidth: Fw
            }, ww.props.style)
          } : {})) : ww
        }))
      }), [Uw, aw, Zw, sw, nw, Ww, Yw, Qw]);
      return Dw.createElement("div", {
        id: dw ? "".concat(dw) : void 0,
        className: (0, Fw.e)("recharts-responsive-container", Hw),
        style: ew(ew({}, mw), {}, {
          width: Qw,
          height: Zw,
          minWidth: Ww,
          minHeight: nw,
          maxHeight: sw
        }),
        ref: fw
      }, kw)
    }))
  },
  9060: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Cw
    });
    var Fw = Uw(76),
      Dw = Uw(8390),
      uw = Uw.n(Dw),
      jw = Uw(8052),
      pw = Uw(8143),
      ow = Uw(8920),
      Lw = Uw(8405),
      Kw = Uw(9062);

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }

    function ew(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Qw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Qw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function hw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Ew(Fw.key), Fw)
      }
    }

    function Ew(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != tw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != tw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == tw(Pw) ? Pw : Pw + ""
    }
    var Zw = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      gw = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Ww = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      nw = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      sw = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      aw = Object.keys(sw),
      Aw = "NaN";
    var lw = function() {
      function ww(Pw, Uw) {
        ! function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, ww), this.num = Pw, this.unit = Uw, this.num = Pw, this.unit = Uw, Number.isNaN(Pw) && (this.unit = ""), "" === Uw || Ww.test(Uw) || (this.num = NaN, this.unit = ""), aw.includes(Uw) && (this.num = function(ww, Pw) {
          return ww * sw[Pw]
        }(Pw, Uw), this.unit = "px")
      }
      return Pw = ww, Fw = [{
        key: "parse",
        value: function(Pw) {
          var Uw, Fw = ew(null !== (Uw = nw.exec(Pw)) && void 0 !== Uw ? Uw : [], 3),
            Dw = Fw[1],
            uw = Fw[2];
          return new ww(parseFloat(Dw), null !== uw && void 0 !== uw ? uw : "")
        }
      }], (Uw = [{
        key: "add",
        value: function(Pw) {
          return this.unit !== Pw.unit ? new ww(NaN, "") : new ww(this.num + Pw.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(Pw) {
          return this.unit !== Pw.unit ? new ww(NaN, "") : new ww(this.num - Pw.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(Pw) {
          return "" !== this.unit && "" !== Pw.unit && this.unit !== Pw.unit ? new ww(NaN, "") : new ww(this.num * Pw.num, this.unit || Pw.unit)
        }
      }, {
        key: "divide",
        value: function(Pw) {
          return "" !== this.unit && "" !== Pw.unit && this.unit !== Pw.unit ? new ww(NaN, "") : new ww(this.num / Pw.num, this.unit || Pw.unit)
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
      }]) && hw(Pw.prototype, Uw), Fw && hw(Pw, Fw), Object.defineProperty(Pw, "prototype", {
        writable: !1
      }), Pw;
      var Pw, Uw, Fw
    }();

    function dw(ww) {
      if (ww.includes(Aw)) return Aw;
      for (var Pw = ww; Pw.includes("*") || Pw.includes("/");) {
        var Uw, Fw = ew(null !== (Uw = Zw.exec(Pw)) && void 0 !== Uw ? Uw : [], 4),
          Dw = Fw[1],
          uw = Fw[2],
          jw = Fw[3],
          pw = lw.parse(null !== Dw && void 0 !== Dw ? Dw : ""),
          ow = lw.parse(null !== jw && void 0 !== jw ? jw : ""),
          Lw = "*" === uw ? pw.multiply(ow) : pw.divide(ow);
        if (Lw.isNaN()) return Aw;
        Pw = Pw.replace(Zw, Lw.toString())
      }
      for (; Pw.includes("+") || /.-\d+(?:\.\d+)?/.test(Pw);) {
        var Kw, tw = ew(null !== (Kw = gw.exec(Pw)) && void 0 !== Kw ? Kw : [], 4),
          Qw = tw[1],
          hw = tw[2],
          Ew = tw[3],
          Ww = lw.parse(null !== Qw && void 0 !== Qw ? Qw : ""),
          nw = lw.parse(null !== Ew && void 0 !== Ew ? Ew : ""),
          sw = "+" === hw ? Ww.add(nw) : Ww.subtract(nw);
        if (sw.isNaN()) return Aw;
        Pw = Pw.replace(gw, sw.toString())
      }
      return Pw
    }
    var Hw = /\(([^()]*)\)/;

    function qw(ww) {
      var Pw = ww.replace(/\s+/g, "");
      return Pw = function(ww) {
        for (var Pw = ww; Pw.includes("(");) {
          var Uw = ew(Hw.exec(Pw), 2)[1];
          Pw = Pw.replace(Hw, dw(Uw))
        }
        return Pw
      }(Pw), Pw = dw(Pw)
    }

    function Mw(ww) {
      var Pw = function(ww) {
        try {
          return qw(ww)
        } catch (Pw) {
          return Aw
        }
      }(ww.slice(5, -1));
      return Pw === Aw ? "" : Pw
    }
    var mw = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      fw = ["dx", "dy", "angle", "className", "breakAll"];

    function Bw() {
      return Bw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Bw.apply(this, arguments)
    }

    function zw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Yw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Sw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Sw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Sw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var iw = /[ \f\n\r\t\v\u2028\u2029]+/,
      kw = function(ww) {
        var Pw = ww.children,
          Uw = ww.breakAll,
          Fw = ww.style;
        try {
          var Dw = [];
          return uw()(Pw) || (Dw = Uw ? Pw.toString().split("") : Pw.toString().split(iw)), {
            wordsWithComputedWidth: Dw.map((function(ww) {
              return {
                word: ww,
                width: (0, Kw.f)(ww, Fw).width
              }
            })),
            spaceWidth: Uw ? 0 : (0, Kw.f)("\xa0", Fw).width
          }
        } catch (jw) {
          return null
        }
      },
      xw = function(ww) {
        return [{
          words: uw()(ww) ? [] : ww.toString().split(iw)
        }]
      },
      Gw = function(ww) {
        var Pw = ww.width,
          Uw = ww.scaleToFit,
          Fw = ww.children,
          Dw = ww.style,
          uw = ww.breakAll,
          jw = ww.maxLines;
        if ((Pw || Uw) && !ow.b.isSsr) {
          var Lw = kw({
            breakAll: uw,
            children: Fw,
            style: Dw
          });
          return Lw ? function(ww, Pw, Uw, Fw, Dw) {
            var uw = ww.maxLines,
              jw = ww.children,
              ow = ww.style,
              Lw = ww.breakAll,
              Kw = (0, pw.B)(uw),
              tw = jw,
              ew = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ww, Pw) {
                  var uw = Pw.word,
                    jw = Pw.width,
                    pw = ww[ww.length - 1];
                  if (pw && (null == Fw || Dw || pw.width + jw + Uw < Number(Fw))) pw.words.push(uw), pw.width += jw + Uw;
                  else {
                    var ow = {
                      words: [uw],
                      width: jw
                    };
                    ww.push(ow)
                  }
                  return ww
                }), [])
              },
              Qw = ew(Pw);
            if (!Kw) return Qw;
            for (var hw, Ew = function(ww) {
                var Pw = tw.slice(0, ww),
                  Uw = kw({
                    breakAll: Lw,
                    style: ow,
                    children: Pw + "\u2026"
                  }).wordsWithComputedWidth,
                  Dw = ew(Uw),
                  jw = Dw.length > uw || function(ww) {
                    return ww.reduce((function(ww, Pw) {
                      return ww.width > Pw.width ? ww : Pw
                    }))
                  }(Dw).width > Number(Fw);
                return [jw, Dw]
              }, Zw = 0, gw = tw.length - 1, Ww = 0; Zw <= gw && Ww <= tw.length - 1;) {
              var nw = Math.floor((Zw + gw) / 2),
                sw = Yw(Ew(nw - 1), 2),
                aw = sw[0],
                Aw = sw[1],
                lw = Yw(Ew(nw), 1)[0];
              if (aw || lw || (Zw = nw + 1), aw && lw && (gw = nw - 1), !aw && lw) {
                hw = Aw;
                break
              }
              Ww++
            }
            return hw || Qw
          }({
            breakAll: uw,
            children: Fw,
            maxLines: jw,
            style: Dw
          }, Lw.wordsWithComputedWidth, Lw.spaceWidth, Pw, Uw) : xw(Fw)
        }
        return xw(Fw)
      },
      vw = "#808080",
      Cw = function(ww) {
        var Pw = ww.x,
          Uw = void 0 === Pw ? 0 : Pw,
          Dw = ww.y,
          uw = void 0 === Dw ? 0 : Dw,
          ow = ww.lineHeight,
          Kw = void 0 === ow ? "1em" : ow,
          tw = ww.capHeight,
          ew = void 0 === tw ? "0.71em" : tw,
          Qw = ww.scaleToFit,
          hw = void 0 !== Qw && Qw,
          Ew = ww.textAnchor,
          Zw = void 0 === Ew ? "start" : Ew,
          gw = ww.verticalAnchor,
          Ww = void 0 === gw ? "end" : gw,
          nw = ww.fill,
          sw = void 0 === nw ? vw : nw,
          aw = zw(ww, mw),
          Aw = (0, Fw.useMemo)((function() {
            return Gw({
              breakAll: aw.breakAll,
              children: aw.children,
              maxLines: aw.maxLines,
              scaleToFit: hw,
              style: aw.style,
              width: aw.width
            })
          }), [aw.breakAll, aw.children, aw.maxLines, hw, aw.style, aw.width]),
          lw = aw.dx,
          dw = aw.dy,
          Hw = aw.angle,
          qw = aw.className,
          Yw = aw.breakAll,
          Sw = zw(aw, fw);
        if (!(0, pw.y)(Uw) || !(0, pw.y)(uw)) return null;
        var iw, kw = Uw + ((0, pw.B)(lw) ? lw : 0),
          xw = uw + ((0, pw.B)(dw) ? dw : 0);
        switch (Ww) {
          case "start":
            iw = Mw("calc(".concat(ew, ")"));
            break;
          case "middle":
            iw = Mw("calc(".concat((Aw.length - 1) / 2, " * -").concat(Kw, " + (").concat(ew, " / 2))"));
            break;
          default:
            iw = Mw("calc(".concat(Aw.length - 1, " * -").concat(Kw, ")"))
        }
        var Cw = [];
        if (hw) {
          var yw = Aw[0].width,
            Rw = aw.width;
          Cw.push("scale(".concat(((0, pw.B)(Rw) ? Rw / yw : 1) / yw, ")"))
        }
        return Hw && Cw.push("rotate(".concat(Hw, ", ").concat(kw, ", ").concat(xw, ")")), Cw.length && (Sw.transform = Cw.join(" ")), Fw.createElement("text", Bw({}, (0, Lw.b)(Sw, !0), {
          x: kw,
          y: xw,
          className: (0, jw.e)("recharts-text", qw),
          textAnchor: Zw,
          fill: sw.includes("url") ? vw : sw
        }), Aw.map((function(ww, Pw) {
          var Uw = ww.words.join(Yw ? "" : " ");
          return Fw.createElement("tspan", {
            x: kw,
            dy: 0 === Pw ? iw : Kw,
            key: "".concat(Uw, "-").concat(Pw)
          }, Uw)
        })))
      }
  },
  8915: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Nw
    });
    var Fw = Uw(76),
      Dw = Uw(8478),
      uw = Uw.n(Dw),
      jw = Uw(8390),
      pw = Uw.n(jw),
      ow = Uw(8052),
      Lw = Uw(8143);

    function Kw(ww) {
      return Kw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Kw(ww)
    }

    function tw() {
      return tw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, tw.apply(this, arguments)
    }

    function ew(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Qw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Qw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function hw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Ew(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? hw(Object(Uw), !0).forEach((function(Pw) {
          Zw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : hw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Zw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Kw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Kw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Kw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function gw(ww) {
      return Array.isArray(ww) && (0, Lw.y)(ww[0]) && (0, Lw.y)(ww[1]) ? ww.join(" ~ ") : ww
    }
    var Ww = function(ww) {
      var Pw = ww.separator,
        Uw = void 0 === Pw ? " : " : Pw,
        Dw = ww.contentStyle,
        jw = void 0 === Dw ? {} : Dw,
        Kw = ww.itemStyle,
        Qw = void 0 === Kw ? {} : Kw,
        hw = ww.labelStyle,
        Zw = void 0 === hw ? {} : hw,
        Ww = ww.payload,
        nw = ww.formatter,
        sw = ww.itemSorter,
        aw = ww.wrapperClassName,
        Aw = ww.labelClassName,
        lw = ww.label,
        dw = ww.labelFormatter,
        Hw = ww.accessibilityLayer,
        qw = void 0 !== Hw && Hw,
        Mw = Ew({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, jw),
        mw = Ew({
          margin: 0
        }, Zw),
        fw = !pw()(lw),
        Bw = fw ? lw : "",
        zw = (0, ow.e)("recharts-default-tooltip", aw),
        Yw = (0, ow.e)("recharts-tooltip-label", Aw);
      fw && dw && void 0 !== Ww && null !== Ww && (Bw = dw(lw, Ww));
      var Sw = qw ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return Fw.createElement("div", tw({
        className: zw,
        style: Mw
      }, Sw), Fw.createElement("p", {
        className: Yw,
        style: mw
      }, Fw.isValidElement(Bw) ? Bw : "".concat(Bw)), function() {
        if (Ww && Ww.length) {
          var ww = (sw ? uw()(Ww, sw) : Ww).map((function(ww, Pw) {
            if ("none" === ww.type) return null;
            var Dw = Ew({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ww.color || "#000"
              }, Qw),
              uw = ww.formatter || nw || gw,
              jw = ww.value,
              pw = ww.name,
              ow = jw,
              Kw = pw;
            if (uw && null != ow && null != Kw) {
              var tw = uw(jw, pw, ww, Pw, Ww);
              if (Array.isArray(tw)) {
                var hw = ew(tw, 2);
                ow = hw[0], Kw = hw[1]
              } else ow = tw
            }
            return Fw.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(Pw),
              style: Dw
            }, (0, Lw.y)(Kw) ? Fw.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Kw) : null, (0, Lw.y)(Kw) ? Fw.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Uw) : null, Fw.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, ow), Fw.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ww.unit || ""))
          }));
          return Fw.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, ww)
        }
        return null
      }())
    };

    function nw(ww) {
      return nw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, nw(ww)
    }

    function sw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != nw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != nw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == nw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var aw = "recharts-tooltip-wrapper",
      Aw = {
        visibility: "hidden"
      };

    function lw(ww) {
      var Pw = ww.coordinate,
        Uw = ww.translateX,
        Fw = ww.translateY;
      return (0, ow.e)(aw, sw(sw(sw(sw({}, "".concat(aw, "-right"), (0, Lw.B)(Uw) && Pw && (0, Lw.B)(Pw.x) && Uw >= Pw.x), "".concat(aw, "-left"), (0, Lw.B)(Uw) && Pw && (0, Lw.B)(Pw.x) && Uw < Pw.x), "".concat(aw, "-bottom"), (0, Lw.B)(Fw) && Pw && (0, Lw.B)(Pw.y) && Fw >= Pw.y), "".concat(aw, "-top"), (0, Lw.B)(Fw) && Pw && (0, Lw.B)(Pw.y) && Fw < Pw.y))
    }

    function dw(ww) {
      var Pw = ww.allowEscapeViewBox,
        Uw = ww.coordinate,
        Fw = ww.key,
        Dw = ww.offsetTopLeft,
        uw = ww.position,
        jw = ww.reverseDirection,
        pw = ww.tooltipDimension,
        ow = ww.viewBox,
        Kw = ww.viewBoxDimension;
      if (uw && (0, Lw.B)(uw[Fw])) return uw[Fw];
      var tw = Uw[Fw] - pw - Dw,
        ew = Uw[Fw] + Dw;
      return Pw[Fw] ? jw[Fw] ? tw : ew : jw[Fw] ? tw < ow[Fw] ? Math.max(ew, ow[Fw]) : Math.max(tw, ow[Fw]) : ew + pw > ow[Fw] + Kw ? Math.max(tw, ow[Fw]) : Math.max(ew, ow[Fw])
    }

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }

    function qw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Mw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? qw(Object(Uw), !0).forEach((function(Pw) {
          Sw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : qw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function mw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, iw(Fw.key), Fw)
      }
    }

    function fw(ww, Pw, Uw) {
      return Pw = zw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === Hw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Bw() ? Reflect.construct(Pw, Uw || [], zw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Bw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Bw = function() {
        return !!ww
      })()
    }

    function zw(ww) {
      return zw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, zw(ww)
    }

    function Yw(ww, Pw) {
      return Yw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Yw(ww, Pw)
    }

    function Sw(ww, Pw, Uw) {
      return (Pw = iw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function iw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != Hw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != Hw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Hw(Pw) ? Pw : Pw + ""
    }
    var kw = function(ww) {
        function Pw() {
          var ww;
          ! function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, Pw);
          for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
          return Sw(ww = fw(this, Pw, [].concat(Fw)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), Sw(ww, "handleKeyDown", (function(Pw) {
            var Uw, Fw, Dw, uw;
            "Escape" === Pw.key && ww.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Uw = null === (Fw = ww.props.coordinate) || void 0 === Fw ? void 0 : Fw.x) && void 0 !== Uw ? Uw : 0,
                y: null !== (Dw = null === (uw = ww.props.coordinate) || void 0 === uw ? void 0 : uw.y) && void 0 !== Dw ? Dw : 0
              }
            })
          })), ww
        }
        return function(ww, Pw) {
          if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(Pw && Pw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), Pw && Yw(ww, Pw)
        }(Pw, ww), Uw = Pw, (Dw = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var ww = this.wrapperNode.getBoundingClientRect();
              (Math.abs(ww.width - this.state.lastBoundingBox.width) > 1 || Math.abs(ww.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: ww.width,
                  height: ww.height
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
            var ww, Pw;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ww = this.props.coordinate) || void 0 === ww ? void 0 : ww.x) === this.state.dismissedAtCoordinate.x && (null === (Pw = this.props.coordinate) || void 0 === Pw ? void 0 : Pw.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this,
              Pw = this.props,
              Uw = Pw.active,
              Dw = Pw.allowEscapeViewBox,
              uw = Pw.animationDuration,
              jw = Pw.animationEasing,
              pw = Pw.children,
              ow = Pw.coordinate,
              Lw = Pw.hasPayload,
              Kw = Pw.isAnimationActive,
              tw = Pw.offset,
              ew = Pw.position,
              Qw = Pw.reverseDirection,
              hw = Pw.useTranslate3d,
              Ew = Pw.viewBox,
              Zw = Pw.wrapperStyle,
              gw = function(ww) {
                var Pw, Uw, Fw = ww.allowEscapeViewBox,
                  Dw = ww.coordinate,
                  uw = ww.offsetTopLeft,
                  jw = ww.position,
                  pw = ww.reverseDirection,
                  ow = ww.tooltipBox,
                  Lw = ww.useTranslate3d,
                  Kw = ww.viewBox;
                return {
                  cssProperties: ow.height > 0 && ow.width > 0 && Dw ? function(ww) {
                    var Pw = ww.translateX,
                      Uw = ww.translateY;
                    return {
                      transform: ww.useTranslate3d ? "translate3d(".concat(Pw, "px, ").concat(Uw, "px, 0)") : "translate(".concat(Pw, "px, ").concat(Uw, "px)")
                    }
                  }({
                    translateX: Pw = dw({
                      allowEscapeViewBox: Fw,
                      coordinate: Dw,
                      key: "x",
                      offsetTopLeft: uw,
                      position: jw,
                      reverseDirection: pw,
                      tooltipDimension: ow.width,
                      viewBox: Kw,
                      viewBoxDimension: Kw.width
                    }),
                    translateY: Uw = dw({
                      allowEscapeViewBox: Fw,
                      coordinate: Dw,
                      key: "y",
                      offsetTopLeft: uw,
                      position: jw,
                      reverseDirection: pw,
                      tooltipDimension: ow.height,
                      viewBox: Kw,
                      viewBoxDimension: Kw.height
                    }),
                    useTranslate3d: Lw
                  }) : Aw,
                  cssClasses: lw({
                    translateX: Pw,
                    translateY: Uw,
                    coordinate: Dw
                  })
                }
              }({
                allowEscapeViewBox: Dw,
                coordinate: ow,
                offsetTopLeft: tw,
                position: ew,
                reverseDirection: Qw,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: hw,
                viewBox: Ew
              }),
              Ww = gw.cssClasses,
              nw = gw.cssProperties,
              sw = Mw(Mw({
                transition: Kw && Uw ? "transform ".concat(uw, "ms ").concat(jw) : void 0
              }, nw), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Uw && Lw ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Zw);
            return Fw.createElement("div", {
              tabIndex: -1,
              className: Ww,
              style: sw,
              ref: function(Pw) {
                ww.wrapperNode = Pw
              }
            }, pw)
          }
        }]) && mw(Uw.prototype, Dw), uw && mw(Uw, uw), Object.defineProperty(Uw, "prototype", {
          writable: !1
        }), Uw;
        var Uw, Dw, uw
      }(Fw.PureComponent),
      xw = Uw(8920),
      Gw = Uw(8922);

    function vw(ww) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, vw(ww)
    }

    function Cw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function yw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Cw(Object(Uw), !0).forEach((function(Pw) {
          rw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Cw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Rw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Iw(Fw.key), Fw)
      }
    }

    function Ow(ww, Pw, Uw) {
      return Pw = Jw(Pw),
        function(ww, Pw) {
          if (Pw && ("object" === vw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Tw() ? Reflect.construct(Pw, Uw || [], Jw(ww).constructor) : Pw.apply(ww, Uw))
    }

    function Tw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Tw = function() {
        return !!ww
      })()
    }

    function Jw(ww) {
      return Jw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Jw(ww)
    }

    function Vw(ww, Pw) {
      return Vw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Vw(ww, Pw)
    }

    function rw(ww, Pw, Uw) {
      return (Pw = Iw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Iw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != vw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != vw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == vw(Pw) ? Pw : Pw + ""
    }

    function Xw(ww) {
      return ww.dataKey
    }
    var Nw = function(ww) {
      function Pw() {
        return function(ww, Pw) {
          if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
        }(this, Pw), Ow(this, Pw, arguments)
      }
      return function(ww, Pw) {
        if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(Pw && Pw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), Pw && Vw(ww, Pw)
      }(Pw, ww), Uw = Pw, (Dw = [{
        key: "render",
        value: function() {
          var ww = this,
            Pw = this.props,
            Uw = Pw.active,
            Dw = Pw.allowEscapeViewBox,
            uw = Pw.animationDuration,
            jw = Pw.animationEasing,
            pw = Pw.content,
            ow = Pw.coordinate,
            Lw = Pw.filterNull,
            Kw = Pw.isAnimationActive,
            tw = Pw.offset,
            ew = Pw.payload,
            Qw = Pw.payloadUniqBy,
            hw = Pw.position,
            Ew = Pw.reverseDirection,
            Zw = Pw.useTranslate3d,
            gw = Pw.viewBox,
            nw = Pw.wrapperStyle,
            sw = null !== ew && void 0 !== ew ? ew : [];
          Lw && sw.length && (sw = (0, Gw.d)(ew.filter((function(Pw) {
            return null != Pw.value && (!0 !== Pw.hide || ww.props.includeHidden)
          })), Qw, Xw));
          var aw = sw.length > 0;
          return Fw.createElement(kw, {
            allowEscapeViewBox: Dw,
            animationDuration: uw,
            animationEasing: jw,
            isAnimationActive: Kw,
            active: Uw,
            coordinate: ow,
            hasPayload: aw,
            offset: tw,
            position: hw,
            reverseDirection: Ew,
            useTranslate3d: Zw,
            viewBox: gw,
            wrapperStyle: nw
          }, function(ww, Pw) {
            return Fw.isValidElement(ww) ? Fw.cloneElement(ww, Pw) : "function" === typeof ww ? Fw.createElement(ww, Pw) : Fw.createElement(Ww, Pw)
          }(pw, yw(yw({}, this.props), {}, {
            payload: sw
          })))
        }
      }]) && Rw(Uw.prototype, Dw), uw && Rw(Uw, uw), Object.defineProperty(Uw, "prototype", {
        writable: !1
      }), Uw;
      var Uw, Dw, uw
    }(Fw.PureComponent);
    rw(Nw, "displayName", "Tooltip"), rw(Nw, "defaultProps", {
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
      isAnimationActive: !xw.b.isSsr,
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
  8910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(8405),
      jw = ["children", "className"];

    function pw() {
      return pw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, pw.apply(this, arguments)
    }

    function ow(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var Lw = Fw.forwardRef((function(ww, Pw) {
      var Uw = ww.children,
        Lw = ww.className,
        Kw = ow(ww, jw),
        tw = (0, Dw.e)("recharts-layer", Lw);
      return Fw.createElement("g", pw({
        className: tw
      }, (0, uw.b)(Kw, !0), {
        ref: Pw
      }), Uw)
    }))
  },
  8903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(8405),
      jw = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function pw() {
      return pw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, pw.apply(this, arguments)
    }

    function ow(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Lw(ww) {
      var Pw = ww.children,
        Uw = ww.width,
        Lw = ww.height,
        Kw = ww.viewBox,
        tw = ww.className,
        ew = ww.style,
        Qw = ww.title,
        hw = ww.desc,
        Ew = ow(ww, jw),
        Zw = Kw || {
          width: Uw,
          height: Lw,
          x: 0,
          y: 0
        },
        gw = (0, Dw.e)("recharts-surface", tw);
      return Fw.createElement("svg", pw({}, (0, uw.b)(Ew, !0, "svg"), {
        className: gw,
        width: Uw,
        height: Lw,
        style: ew,
        viewBox: "".concat(Zw.x, " ").concat(Zw.y, " ").concat(Zw.width, " ").concat(Zw.height)
      }), Fw.createElement("title", null, Qw), Fw.createElement("desc", null, hw), Pw)
    }
  },
  9243: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => nw,
      f: () => Aw,
      i: () => mw,
      m: () => Mw,
      n: () => sw,
      p: () => qw,
      s: () => Hw,
      w: () => aw,
      A: () => dw,
      D: () => lw
    });
    var Fw = Uw(76),
      Dw = Uw(8898),
      uw = Uw(9249),
      jw = Uw.n(uw),
      pw = Uw(9166),
      ow = Uw.n(pw),
      Lw = Uw(8206),
      Kw = Uw.n(Lw)()((function(ww) {
        return {
          x: ww.left,
          y: ww.top,
          width: ww.width,
          height: ww.height
        }
      }), (function(ww) {
        return ["l", ww.left, "t", ww.top, "w", ww.width, "h", ww.height].join("")
      })),
      tw = Uw(8143);
    var ew = (0, Fw.createContext)(void 0),
      Qw = (0, Fw.createContext)(void 0),
      hw = (0, Fw.createContext)(void 0),
      Ew = (0, Fw.createContext)({}),
      Zw = (0, Fw.createContext)(void 0),
      gw = (0, Fw.createContext)(0),
      Ww = (0, Fw.createContext)(0),
      nw = function(ww) {
        var Pw = ww.state,
          Uw = Pw.xAxisMap,
          Dw = Pw.yAxisMap,
          uw = Pw.offset,
          jw = ww.clipPathId,
          pw = ww.children,
          ow = ww.width,
          Lw = ww.height,
          tw = Kw(uw);
        return Fw.createElement(ew.Provider, {
          value: Uw
        }, Fw.createElement(Qw.Provider, {
          value: Dw
        }, Fw.createElement(Ew.Provider, {
          value: uw
        }, Fw.createElement(hw.Provider, {
          value: tw
        }, Fw.createElement(Zw.Provider, {
          value: jw
        }, Fw.createElement(gw.Provider, {
          value: Lw
        }, Fw.createElement(Ww.Provider, {
          value: ow
        }, pw)))))))
      },
      sw = function() {
        return (0, Fw.useContext)(Zw)
      };
    var aw = function(ww) {
        var Pw = (0, Fw.useContext)(ew);
        null == Pw && (0, Dw.c)(!1);
        var Uw = Pw[ww];
        return null == Uw && (0, Dw.c)(!1), Uw
      },
      Aw = function() {
        var ww = (0, Fw.useContext)(ew);
        return (0, tw.h)(ww)
      },
      lw = function() {
        var ww = (0, Fw.useContext)(Qw);
        return jw()(ww, (function(ww) {
          return ow()(ww.domain, Number.isFinite)
        })) || (0, tw.h)(ww)
      },
      dw = function(ww) {
        var Pw = (0, Fw.useContext)(Qw);
        null == Pw && (0, Dw.c)(!1);
        var Uw = Pw[ww];
        return null == Uw && (0, Dw.c)(!1), Uw
      },
      Hw = function() {
        return (0, Fw.useContext)(hw)
      },
      qw = function() {
        return (0, Fw.useContext)(Ew)
      },
      Mw = function() {
        return (0, Fw.useContext)(Ww)
      },
      mw = function() {
        return (0, Fw.useContext)(gw)
      }
  },
  9264: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Xw
    });
    var Fw = Uw(76);

    function Dw() {}

    function uw(ww, Pw, Uw) {
      ww._context.bezierCurveTo((2 * ww._x0 + ww._x1) / 3, (2 * ww._y0 + ww._y1) / 3, (ww._x0 + 2 * ww._x1) / 3, (ww._y0 + 2 * ww._y1) / 3, (ww._x0 + 4 * ww._x1 + Pw) / 6, (ww._y0 + 4 * ww._y1 + Uw) / 6)
    }

    function jw(ww) {
      this._context = ww
    }

    function pw(ww) {
      this._context = ww
    }

    function ow(ww) {
      this._context = ww
    }
    jw.prototype = {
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
            uw(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, Pw) : this._context.moveTo(ww, Pw);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            uw(this, ww, Pw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = Pw
      }
    }, pw.prototype = {
      areaStart: Dw,
      areaEnd: Dw,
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
      point: function(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1, this._x2 = ww, this._y2 = Pw;
            break;
          case 1:
            this._point = 2, this._x3 = ww, this._y3 = Pw;
            break;
          case 2:
            this._point = 3, this._x4 = ww, this._y4 = Pw, this._context.moveTo((this._x0 + 4 * this._x1 + ww) / 6, (this._y0 + 4 * this._y1 + Pw) / 6);
            break;
          default:
            uw(this, ww, Pw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = Pw
      }
    }, ow.prototype = {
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
      point: function(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Uw = (this._x0 + 4 * this._x1 + ww) / 6,
              Fw = (this._y0 + 4 * this._y1 + Pw) / 6;
            this._line ? this._context.lineTo(Uw, Fw) : this._context.moveTo(Uw, Fw);
            break;
          case 3:
            this._point = 4;
          default:
            uw(this, ww, Pw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = Pw
      }
    };
    class Lw {
      constructor(ww, Pw) {
        this._context = ww, this._x = Pw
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
      point(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, Pw) : this._context.moveTo(ww, Pw);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ww) / 2, this._y0, this._x0, Pw, ww, Pw) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + Pw) / 2, ww, this._y0, ww, Pw)
        }
        this._x0 = ww, this._y0 = Pw
      }
    }

    function Kw(ww) {
      this._context = ww
    }

    function tw(ww) {
      this._context = ww
    }

    function ew(ww) {
      return new tw(ww)
    }

    function Qw(ww) {
      return ww < 0 ? -1 : 1
    }

    function hw(ww, Pw, Uw) {
      var Fw = ww._x1 - ww._x0,
        Dw = Pw - ww._x1,
        uw = (ww._y1 - ww._y0) / (Fw || Dw < 0 && -0),
        jw = (Uw - ww._y1) / (Dw || Fw < 0 && -0),
        pw = (uw * Dw + jw * Fw) / (Fw + Dw);
      return (Qw(uw) + Qw(jw)) * Math.min(Math.abs(uw), Math.abs(jw), .5 * Math.abs(pw)) || 0
    }

    function Ew(ww, Pw) {
      var Uw = ww._x1 - ww._x0;
      return Uw ? (3 * (ww._y1 - ww._y0) / Uw - Pw) / 2 : Pw
    }

    function Zw(ww, Pw, Uw) {
      var Fw = ww._x0,
        Dw = ww._y0,
        uw = ww._x1,
        jw = ww._y1,
        pw = (uw - Fw) / 3;
      ww._context.bezierCurveTo(Fw + pw, Dw + pw * Pw, uw - pw, jw - pw * Uw, uw, jw)
    }

    function gw(ww) {
      this._context = ww
    }

    function Ww(ww) {
      this._context = new nw(ww)
    }

    function nw(ww) {
      this._context = ww
    }

    function sw(ww) {
      this._context = ww
    }

    function aw(ww) {
      var Pw, Uw, Fw = ww.length - 1,
        Dw = new Array(Fw),
        uw = new Array(Fw),
        jw = new Array(Fw);
      for (Dw[0] = 0, uw[0] = 2, jw[0] = ww[0] + 2 * ww[1], Pw = 1; Pw < Fw - 1; ++Pw) Dw[Pw] = 1, uw[Pw] = 4, jw[Pw] = 4 * ww[Pw] + 2 * ww[Pw + 1];
      for (Dw[Fw - 1] = 2, uw[Fw - 1] = 7, jw[Fw - 1] = 8 * ww[Fw - 1] + ww[Fw], Pw = 1; Pw < Fw; ++Pw) Uw = Dw[Pw] / uw[Pw - 1], uw[Pw] -= Uw, jw[Pw] -= Uw * jw[Pw - 1];
      for (Dw[Fw - 1] = jw[Fw - 1] / uw[Fw - 1], Pw = Fw - 2; Pw >= 0; --Pw) Dw[Pw] = (jw[Pw] - Dw[Pw + 1]) / uw[Pw];
      for (uw[Fw - 1] = (ww[Fw] + Dw[Fw - 1]) / 2, Pw = 0; Pw < Fw - 1; ++Pw) uw[Pw] = 2 * ww[Pw + 1] - Dw[Pw + 1];
      return [Dw, uw]
    }

    function Aw(ww, Pw) {
      this._context = ww, this._t = Pw
    }
    Kw.prototype = {
      areaStart: Dw,
      areaEnd: Dw,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ww, Pw) {
        ww = +ww, Pw = +Pw, this._point ? this._context.lineTo(ww, Pw) : (this._point = 1, this._context.moveTo(ww, Pw))
      }
    }, tw.prototype = {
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
      point: function(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, Pw) : this._context.moveTo(ww, Pw);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ww, Pw)
        }
      }
    }, gw.prototype = {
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
            Zw(this, this._t0, Ew(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ww, Pw) {
        var Uw = NaN;
        if (Pw = +Pw, (ww = +ww) !== this._x1 || Pw !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ww, Pw) : this._context.moveTo(ww, Pw);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Zw(this, Ew(this, Uw = hw(this, ww, Pw)), Uw);
              break;
            default:
              Zw(this, this._t0, Uw = hw(this, ww, Pw))
          }
          this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = Pw, this._t0 = Uw
        }
      }
    }, (Ww.prototype = Object.create(gw.prototype)).point = function(ww, Pw) {
      gw.prototype.point.call(this, Pw, ww)
    }, nw.prototype = {
      moveTo: function(ww, Pw) {
        this._context.moveTo(Pw, ww)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ww, Pw) {
        this._context.lineTo(Pw, ww)
      },
      bezierCurveTo: function(ww, Pw, Uw, Fw, Dw, uw) {
        this._context.bezierCurveTo(Pw, ww, Fw, Uw, uw, Dw)
      }
    }, sw.prototype = {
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
        var ww = this._x,
          Pw = this._y,
          Uw = ww.length;
        if (Uw)
          if (this._line ? this._context.lineTo(ww[0], Pw[0]) : this._context.moveTo(ww[0], Pw[0]), 2 === Uw) this._context.lineTo(ww[1], Pw[1]);
          else
            for (var Fw = aw(ww), Dw = aw(Pw), uw = 0, jw = 1; jw < Uw; ++uw, ++jw) this._context.bezierCurveTo(Fw[0][uw], Dw[0][uw], Fw[1][uw], Dw[1][uw], ww[jw], Pw[jw]);
        (this._line || 0 !== this._line && 1 === Uw) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ww, Pw) {
        this._x.push(+ww), this._y.push(+Pw)
      }
    }, Aw.prototype = {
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
      point: function(ww, Pw) {
        switch (ww = +ww, Pw = +Pw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, Pw) : this._context.moveTo(ww, Pw);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, Pw), this._context.lineTo(ww, Pw);
            else {
              var Uw = this._x * (1 - this._t) + ww * this._t;
              this._context.lineTo(Uw, this._y), this._context.lineTo(Uw, Pw)
            }
        }
        this._x = ww, this._y = Pw
      }
    };
    var lw = Uw(9131),
      dw = Uw(9034),
      Hw = Uw(9042);

    function qw(ww) {
      return ww[0]
    }

    function Mw(ww) {
      return ww[1]
    }

    function mw(ww, Pw) {
      var Uw = (0, dw.d)(!0),
        Fw = null,
        Dw = ew,
        uw = null,
        jw = (0, Hw.c)(pw);

      function pw(pw) {
        var ow, Lw, Kw, tw = (pw = (0, lw.c)(pw)).length,
          ew = !1;
        for (null == Fw && (uw = Dw(Kw = jw())), ow = 0; ow <= tw; ++ow) !(ow < tw && Uw(Lw = pw[ow], ow, pw)) === ew && ((ew = !ew) ? uw.lineStart() : uw.lineEnd()), ew && uw.point(+ww(Lw, ow, pw), +Pw(Lw, ow, pw));
        if (Kw) return uw = null, Kw + "" || null
      }
      return ww = "function" === typeof ww ? ww : void 0 === ww ? qw : (0, dw.d)(ww), Pw = "function" === typeof Pw ? Pw : void 0 === Pw ? Mw : (0, dw.d)(Pw), pw.x = function(Pw) {
        return arguments.length ? (ww = "function" === typeof Pw ? Pw : (0, dw.d)(+Pw), pw) : ww
      }, pw.y = function(ww) {
        return arguments.length ? (Pw = "function" === typeof ww ? ww : (0, dw.d)(+ww), pw) : Pw
      }, pw.defined = function(ww) {
        return arguments.length ? (Uw = "function" === typeof ww ? ww : (0, dw.d)(!!ww), pw) : Uw
      }, pw.curve = function(ww) {
        return arguments.length ? (Dw = ww, null != Fw && (uw = Dw(Fw)), pw) : Dw
      }, pw.context = function(ww) {
        return arguments.length ? (null == ww ? Fw = uw = null : uw = Dw(Fw = ww), pw) : Fw
      }, pw
    }

    function fw(ww, Pw, Uw) {
      var Fw = null,
        Dw = (0, dw.d)(!0),
        uw = null,
        jw = ew,
        pw = null,
        ow = (0, Hw.c)(Lw);

      function Lw(Lw) {
        var Kw, tw, ew, Qw, hw, Ew = (Lw = (0, lw.c)(Lw)).length,
          Zw = !1,
          gw = new Array(Ew),
          Ww = new Array(Ew);
        for (null == uw && (pw = jw(hw = ow())), Kw = 0; Kw <= Ew; ++Kw) {
          if (!(Kw < Ew && Dw(Qw = Lw[Kw], Kw, Lw)) === Zw)
            if (Zw = !Zw) tw = Kw, pw.areaStart(), pw.lineStart();
            else {
              for (pw.lineEnd(), pw.lineStart(), ew = Kw - 1; ew >= tw; --ew) pw.point(gw[ew], Ww[ew]);
              pw.lineEnd(), pw.areaEnd()
            } Zw && (gw[Kw] = +ww(Qw, Kw, Lw), Ww[Kw] = +Pw(Qw, Kw, Lw), pw.point(Fw ? +Fw(Qw, Kw, Lw) : gw[Kw], Uw ? +Uw(Qw, Kw, Lw) : Ww[Kw]))
        }
        if (hw) return pw = null, hw + "" || null
      }

      function Kw() {
        return mw().defined(Dw).curve(jw).context(uw)
      }
      return ww = "function" === typeof ww ? ww : void 0 === ww ? qw : (0, dw.d)(+ww), Pw = "function" === typeof Pw ? Pw : void 0 === Pw ? (0, dw.d)(0) : (0, dw.d)(+Pw), Uw = "function" === typeof Uw ? Uw : void 0 === Uw ? Mw : (0, dw.d)(+Uw), Lw.x = function(Pw) {
        return arguments.length ? (ww = "function" === typeof Pw ? Pw : (0, dw.d)(+Pw), Fw = null, Lw) : ww
      }, Lw.x0 = function(Pw) {
        return arguments.length ? (ww = "function" === typeof Pw ? Pw : (0, dw.d)(+Pw), Lw) : ww
      }, Lw.x1 = function(ww) {
        return arguments.length ? (Fw = null == ww ? null : "function" === typeof ww ? ww : (0, dw.d)(+ww), Lw) : Fw
      }, Lw.y = function(ww) {
        return arguments.length ? (Pw = "function" === typeof ww ? ww : (0, dw.d)(+ww), Uw = null, Lw) : Pw
      }, Lw.y0 = function(ww) {
        return arguments.length ? (Pw = "function" === typeof ww ? ww : (0, dw.d)(+ww), Lw) : Pw
      }, Lw.y1 = function(ww) {
        return arguments.length ? (Uw = null == ww ? null : "function" === typeof ww ? ww : (0, dw.d)(+ww), Lw) : Uw
      }, Lw.lineX0 = Lw.lineY0 = function() {
        return Kw().x(ww).y(Pw)
      }, Lw.lineY1 = function() {
        return Kw().x(ww).y(Uw)
      }, Lw.lineX1 = function() {
        return Kw().x(Fw).y(Pw)
      }, Lw.defined = function(ww) {
        return arguments.length ? (Dw = "function" === typeof ww ? ww : (0, dw.d)(!!ww), Lw) : Dw
      }, Lw.curve = function(ww) {
        return arguments.length ? (jw = ww, null != uw && (pw = jw(uw)), Lw) : jw
      }, Lw.context = function(ww) {
        return arguments.length ? (null == ww ? uw = pw = null : pw = jw(uw = ww), Lw) : uw
      }, Lw
    }
    var Bw = Uw(8991),
      zw = Uw.n(Bw),
      Yw = Uw(8243),
      Sw = Uw.n(Yw),
      iw = Uw(8052),
      kw = Uw(8416),
      xw = Uw(8405),
      Gw = Uw(8143);

    function vw(ww) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, vw(ww)
    }

    function Cw() {
      return Cw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Cw.apply(this, arguments)
    }

    function yw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Rw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? yw(Object(Uw), !0).forEach((function(Pw) {
          Ow(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : yw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Ow(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != vw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != vw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == vw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var Tw = {
        curveBasisClosed: function(ww) {
          return new pw(ww)
        },
        curveBasisOpen: function(ww) {
          return new ow(ww)
        },
        curveBasis: function(ww) {
          return new jw(ww)
        },
        curveBumpX: function(ww) {
          return new Lw(ww, !0)
        },
        curveBumpY: function(ww) {
          return new Lw(ww, !1)
        },
        curveLinearClosed: function(ww) {
          return new Kw(ww)
        },
        curveLinear: ew,
        curveMonotoneX: function(ww) {
          return new gw(ww)
        },
        curveMonotoneY: function(ww) {
          return new Ww(ww)
        },
        curveNatural: function(ww) {
          return new sw(ww)
        },
        curveStep: function(ww) {
          return new Aw(ww, .5)
        },
        curveStepAfter: function(ww) {
          return new Aw(ww, 1)
        },
        curveStepBefore: function(ww) {
          return new Aw(ww, 0)
        }
      },
      Jw = function(ww) {
        return ww.x === +ww.x && ww.y === +ww.y
      },
      Vw = function(ww) {
        return ww.x
      },
      rw = function(ww) {
        return ww.y
      },
      Iw = function(ww) {
        var Pw, Uw = ww.type,
          Fw = void 0 === Uw ? "linear" : Uw,
          Dw = ww.points,
          uw = void 0 === Dw ? [] : Dw,
          jw = ww.baseLine,
          pw = ww.layout,
          ow = ww.connectNulls,
          Lw = void 0 !== ow && ow,
          Kw = function(ww, Pw) {
            if (Sw()(ww)) return ww;
            var Uw = "curve".concat(zw()(ww));
            return "curveMonotone" !== Uw && "curveBump" !== Uw || !Pw ? Tw[Uw] || ew : Tw["".concat(Uw).concat("vertical" === Pw ? "Y" : "X")]
          }(Fw, pw),
          tw = Lw ? uw.filter((function(ww) {
            return Jw(ww)
          })) : uw;
        if (Array.isArray(jw)) {
          var Qw = Lw ? jw.filter((function(ww) {
              return Jw(ww)
            })) : jw,
            hw = tw.map((function(ww, Pw) {
              return Rw(Rw({}, ww), {}, {
                base: Qw[Pw]
              })
            }));
          return (Pw = "vertical" === pw ? fw().y(rw).x1(Vw).x0((function(ww) {
            return ww.base.x
          })) : fw().x(Vw).y1(rw).y0((function(ww) {
            return ww.base.y
          }))).defined(Jw).curve(Kw), Pw(hw)
        }
        return (Pw = "vertical" === pw && (0, Gw.B)(jw) ? fw().y(rw).x1(Vw).x0(jw) : (0, Gw.B)(jw) ? fw().x(Vw).y1(rw).y0(jw) : mw().x(Vw).y(rw)).defined(Jw).curve(Kw), Pw(tw)
      },
      Xw = function(ww) {
        var Pw = ww.className,
          Uw = ww.points,
          Dw = ww.path,
          uw = ww.pathRef;
        if ((!Uw || !Uw.length) && !Dw) return null;
        var jw = Uw && Uw.length ? Iw(ww) : Dw;
        return Fw.createElement("path", Cw({}, (0, xw.b)(ww, !1), (0, kw.i)(ww), {
          className: (0, iw.e)("recharts-curve", Pw),
          d: jw,
          ref: uw
        }))
      }
  },
  9044: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(8416),
      jw = Uw(8405);

    function pw() {
      return pw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, pw.apply(this, arguments)
    }
    var ow = function(ww) {
      var Pw = ww.cx,
        Uw = ww.cy,
        ow = ww.r,
        Lw = ww.className,
        Kw = (0, Dw.e)("recharts-dot", Lw);
      return Pw === +Pw && Uw === +Uw && ow === +ow ? Fw.createElement("circle", pw({}, (0, jw.b)(ww, !1), (0, uw.i)(ww), {
        className: Kw,
        cx: Pw,
        cy: Uw,
        r: ow
      })) : null
    }
  },
  9049: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => gw,
      e: () => Ew
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(9057),
      jw = Uw(8405);

    function pw(ww) {
      return pw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, pw(ww)
    }

    function ow() {
      return ow = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, ow.apply(this, arguments)
    }

    function Lw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Kw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Kw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function tw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function ew(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? tw(Object(Uw), !0).forEach((function(Pw) {
          Qw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : tw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Qw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != pw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != pw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == pw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var hw = function(ww, Pw, Uw, Fw, Dw) {
        var uw, jw = Math.min(Math.abs(Uw) / 2, Math.abs(Fw) / 2),
          pw = Fw >= 0 ? 1 : -1,
          ow = Uw >= 0 ? 1 : -1,
          Lw = Fw >= 0 && Uw >= 0 || Fw < 0 && Uw < 0 ? 1 : 0;
        if (jw > 0 && Dw instanceof Array) {
          for (var Kw = [0, 0, 0, 0], tw = 0; tw < 4; tw++) Kw[tw] = Dw[tw] > jw ? jw : Dw[tw];
          uw = "M".concat(ww, ",").concat(Pw + pw * Kw[0]), Kw[0] > 0 && (uw += "A ".concat(Kw[0], ",").concat(Kw[0], ",0,0,").concat(Lw, ",").concat(ww + ow * Kw[0], ",").concat(Pw)), uw += "L ".concat(ww + Uw - ow * Kw[1], ",").concat(Pw), Kw[1] > 0 && (uw += "A ".concat(Kw[1], ",").concat(Kw[1], ",0,0,").concat(Lw, ",\n        ").concat(ww + Uw, ",").concat(Pw + pw * Kw[1])), uw += "L ".concat(ww + Uw, ",").concat(Pw + Fw - pw * Kw[2]), Kw[2] > 0 && (uw += "A ".concat(Kw[2], ",").concat(Kw[2], ",0,0,").concat(Lw, ",\n        ").concat(ww + Uw - ow * Kw[2], ",").concat(Pw + Fw)), uw += "L ".concat(ww + ow * Kw[3], ",").concat(Pw + Fw), Kw[3] > 0 && (uw += "A ".concat(Kw[3], ",").concat(Kw[3], ",0,0,").concat(Lw, ",\n        ").concat(ww, ",").concat(Pw + Fw - pw * Kw[3])), uw += "Z"
        } else if (jw > 0 && Dw === +Dw && Dw > 0) {
          var ew = Math.min(jw, Dw);
          uw = "M ".concat(ww, ",").concat(Pw + pw * ew, "\n            A ").concat(ew, ",").concat(ew, ",0,0,").concat(Lw, ",").concat(ww + ow * ew, ",").concat(Pw, "\n            L ").concat(ww + Uw - ow * ew, ",").concat(Pw, "\n            A ").concat(ew, ",").concat(ew, ",0,0,").concat(Lw, ",").concat(ww + Uw, ",").concat(Pw + pw * ew, "\n            L ").concat(ww + Uw, ",").concat(Pw + Fw - pw * ew, "\n            A ").concat(ew, ",").concat(ew, ",0,0,").concat(Lw, ",").concat(ww + Uw - ow * ew, ",").concat(Pw + Fw, "\n            L ").concat(ww + ow * ew, ",").concat(Pw + Fw, "\n            A ").concat(ew, ",").concat(ew, ",0,0,").concat(Lw, ",").concat(ww, ",").concat(Pw + Fw - pw * ew, " Z")
        } else uw = "M ".concat(ww, ",").concat(Pw, " h ").concat(Uw, " v ").concat(Fw, " h ").concat(-Uw, " Z");
        return uw
      },
      Ew = function(ww, Pw) {
        if (!ww || !Pw) return !1;
        var Uw = ww.x,
          Fw = ww.y,
          Dw = Pw.x,
          uw = Pw.y,
          jw = Pw.width,
          pw = Pw.height;
        if (Math.abs(jw) > 0 && Math.abs(pw) > 0) {
          var ow = Math.min(Dw, Dw + jw),
            Lw = Math.max(Dw, Dw + jw),
            Kw = Math.min(uw, uw + pw),
            tw = Math.max(uw, uw + pw);
          return Uw >= ow && Uw <= Lw && Fw >= Kw && Fw <= tw
        }
        return !1
      },
      Zw = {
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
      gw = function(ww) {
        var Pw = ew(ew({}, Zw), ww),
          Uw = (0, Fw.useRef)(),
          pw = Lw((0, Fw.useState)(-1), 2),
          Kw = pw[0],
          tw = pw[1];
        (0, Fw.useEffect)((function() {
          if (Uw.current && Uw.current.getTotalLength) try {
            var ww = Uw.current.getTotalLength();
            ww && tw(ww)
          } catch (Pw) {}
        }), []);
        var Qw = Pw.x,
          Ew = Pw.y,
          gw = Pw.width,
          Ww = Pw.height,
          nw = Pw.radius,
          sw = Pw.className,
          aw = Pw.animationEasing,
          Aw = Pw.animationDuration,
          lw = Pw.animationBegin,
          dw = Pw.isAnimationActive,
          Hw = Pw.isUpdateAnimationActive;
        if (Qw !== +Qw || Ew !== +Ew || gw !== +gw || Ww !== +Ww || 0 === gw || 0 === Ww) return null;
        var qw = (0, Dw.e)("recharts-rectangle", sw);
        return Hw ? Fw.createElement(uw.e, {
          canBegin: Kw > 0,
          from: {
            width: gw,
            height: Ww,
            x: Qw,
            y: Ew
          },
          to: {
            width: gw,
            height: Ww,
            x: Qw,
            y: Ew
          },
          duration: Aw,
          animationEasing: aw,
          isActive: Hw
        }, (function(ww) {
          var Dw = ww.width,
            pw = ww.height,
            Lw = ww.x,
            tw = ww.y;
          return Fw.createElement(uw.e, {
            canBegin: Kw > 0,
            from: "0px ".concat(-1 === Kw ? 1 : Kw, "px"),
            to: "".concat(Kw, "px 0px"),
            attributeName: "strokeDasharray",
            zt: lw,
            duration: Aw,
            isActive: dw,
            easing: aw
          }, Fw.createElement("path", ow({}, (0, jw.b)(Pw, !0), {
            className: qw,
            d: hw(Lw, tw, Dw, pw, nw),
            ref: Uw
          })))
        })) : Fw.createElement("path", ow({}, (0, jw.b)(Pw, !0), {
          className: qw,
          d: hw(Qw, Ew, gw, Ww, nw)
        }))
      }
  },
  9223: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(8052),
      uw = Uw(8405),
      jw = Uw(9140),
      pw = Uw(8143);

    function ow(ww) {
      return ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ow(ww)
    }

    function Lw() {
      return Lw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Lw.apply(this, arguments)
    }

    function Kw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function tw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Kw(Object(Uw), !0).forEach((function(Pw) {
          ew(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Kw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function ew(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != ow(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != ow(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == ow(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var Qw = function(ww) {
        var Pw = ww.cx,
          Uw = ww.cy,
          Fw = ww.radius,
          Dw = ww.angle,
          uw = ww.sign,
          pw = ww.isExternal,
          ow = ww.cornerRadius,
          Lw = ww.cornerIsExternal,
          Kw = ow * (pw ? 1 : -1) + Fw,
          tw = Math.asin(ow / Kw) / jw.d,
          ew = Lw ? Dw : Dw + uw * tw,
          Qw = Lw ? Dw - uw * tw : Dw;
        return {
          center: (0, jw.l)(Pw, Uw, Kw, ew),
          circleTangency: (0, jw.l)(Pw, Uw, Fw, ew),
          lineTangency: (0, jw.l)(Pw, Uw, Kw * Math.cos(tw * jw.d), Qw),
          Et: tw
        }
      },
      hw = function(ww) {
        var Pw = ww.cx,
          Uw = ww.cy,
          Fw = ww.innerRadius,
          Dw = ww.outerRadius,
          uw = ww.startAngle,
          ow = function(ww, Pw) {
            return (0, pw.F)(Pw - ww) * Math.min(Math.abs(Pw - ww), 359.999)
          }(uw, ww.endAngle),
          Lw = uw + ow,
          Kw = (0, jw.l)(Pw, Uw, Dw, uw),
          tw = (0, jw.l)(Pw, Uw, Dw, Lw),
          ew = "M ".concat(Kw.x, ",").concat(Kw.y, "\n    A ").concat(Dw, ",").concat(Dw, ",0,\n    ").concat(+(Math.abs(ow) > 180), ",").concat(+(uw > Lw), ",\n    ").concat(tw.x, ",").concat(tw.y, "\n  ");
        if (Fw > 0) {
          var Qw = (0, jw.l)(Pw, Uw, Fw, uw),
            hw = (0, jw.l)(Pw, Uw, Fw, Lw);
          ew += "L ".concat(hw.x, ",").concat(hw.y, "\n            A ").concat(Fw, ",").concat(Fw, ",0,\n            ").concat(+(Math.abs(ow) > 180), ",").concat(+(uw <= Lw), ",\n            ").concat(Qw.x, ",").concat(Qw.y, " Z")
        } else ew += "L ".concat(Pw, ",").concat(Uw, " Z");
        return ew
      },
      Ew = {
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
      Zw = function(ww) {
        var Pw = tw(tw({}, Ew), ww),
          Uw = Pw.cx,
          jw = Pw.cy,
          ow = Pw.innerRadius,
          Kw = Pw.outerRadius,
          ew = Pw.cornerRadius,
          Zw = Pw.forceCornerRadius,
          gw = Pw.cornerIsExternal,
          Ww = Pw.startAngle,
          nw = Pw.endAngle,
          sw = Pw.className;
        if (Kw < ow || Ww === nw) return null;
        var aw, Aw = (0, Dw.e)("recharts-sector", sw),
          lw = Kw - ow,
          dw = (0, pw.n)(ew, lw, 0, !0);
        return aw = dw > 0 && Math.abs(Ww - nw) < 360 ? function(ww) {
          var Pw = ww.cx,
            Uw = ww.cy,
            Fw = ww.innerRadius,
            Dw = ww.outerRadius,
            uw = ww.cornerRadius,
            jw = ww.forceCornerRadius,
            ow = ww.cornerIsExternal,
            Lw = ww.startAngle,
            Kw = ww.endAngle,
            tw = (0, pw.F)(Kw - Lw),
            ew = Qw({
              cx: Pw,
              cy: Uw,
              radius: Dw,
              angle: Lw,
              sign: tw,
              cornerRadius: uw,
              cornerIsExternal: ow
            }),
            Ew = ew.circleTangency,
            Zw = ew.lineTangency,
            gw = ew.Et,
            Ww = Qw({
              cx: Pw,
              cy: Uw,
              radius: Dw,
              angle: Kw,
              sign: -tw,
              cornerRadius: uw,
              cornerIsExternal: ow
            }),
            nw = Ww.circleTangency,
            sw = Ww.lineTangency,
            aw = Ww.Et,
            Aw = ow ? Math.abs(Lw - Kw) : Math.abs(Lw - Kw) - gw - aw;
          if (Aw < 0) return jw ? "M ".concat(Zw.x, ",").concat(Zw.y, "\n        a").concat(uw, ",").concat(uw, ",0,0,1,").concat(2 * uw, ",0\n        a").concat(uw, ",").concat(uw, ",0,0,1,").concat(2 * -uw, ",0\n      ") : hw({
            cx: Pw,
            cy: Uw,
            innerRadius: Fw,
            outerRadius: Dw,
            startAngle: Lw,
            endAngle: Kw
          });
          var lw = "M ".concat(Zw.x, ",").concat(Zw.y, "\n    A").concat(uw, ",").concat(uw, ",0,0,").concat(+(tw < 0), ",").concat(Ew.x, ",").concat(Ew.y, "\n    A").concat(Dw, ",").concat(Dw, ",0,").concat(+(Aw > 180), ",").concat(+(tw < 0), ",").concat(nw.x, ",").concat(nw.y, "\n    A").concat(uw, ",").concat(uw, ",0,0,").concat(+(tw < 0), ",").concat(sw.x, ",").concat(sw.y, "\n  ");
          if (Fw > 0) {
            var dw = Qw({
                cx: Pw,
                cy: Uw,
                radius: Fw,
                angle: Lw,
                sign: tw,
                isExternal: !0,
                cornerRadius: uw,
                cornerIsExternal: ow
              }),
              Hw = dw.circleTangency,
              qw = dw.lineTangency,
              Mw = dw.Et,
              mw = Qw({
                cx: Pw,
                cy: Uw,
                radius: Fw,
                angle: Kw,
                sign: -tw,
                isExternal: !0,
                cornerRadius: uw,
                cornerIsExternal: ow
              }),
              fw = mw.circleTangency,
              Bw = mw.lineTangency,
              zw = mw.Et,
              Yw = ow ? Math.abs(Lw - Kw) : Math.abs(Lw - Kw) - Mw - zw;
            if (Yw < 0 && 0 === uw) return "".concat(lw, "L").concat(Pw, ",").concat(Uw, "Z");
            lw += "L".concat(Bw.x, ",").concat(Bw.y, "\n      A").concat(uw, ",").concat(uw, ",0,0,").concat(+(tw < 0), ",").concat(fw.x, ",").concat(fw.y, "\n      A").concat(Fw, ",").concat(Fw, ",0,").concat(+(Yw > 180), ",").concat(+(tw > 0), ",").concat(Hw.x, ",").concat(Hw.y, "\n      A").concat(uw, ",").concat(uw, ",0,0,").concat(+(tw < 0), ",").concat(qw.x, ",").concat(qw.y, "Z")
          } else lw += "L".concat(Pw, ",").concat(Uw, "Z");
          return lw
        }({
          cx: Uw,
          cy: jw,
          innerRadius: ow,
          outerRadius: Kw,
          cornerRadius: Math.min(dw, lw / 2),
          forceCornerRadius: Zw,
          cornerIsExternal: gw,
          startAngle: Ww,
          endAngle: nw
        }) : hw({
          cx: Uw,
          cy: jw,
          innerRadius: ow,
          outerRadius: Kw,
          startAngle: Ww,
          endAngle: nw
        }), Fw.createElement("path", Lw({}, (0, uw.b)(Pw, !0), {
          className: Aw,
          d: aw,
          role: "img"
        }))
      }
  },
  8989: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Rw
    });
    var Fw = Uw(76),
      Dw = Uw(8991),
      uw = Uw.n(Dw);
    Math.abs, Math.atan2;
    const jw = Math.cos,
      pw = (Math.max, Math.min, Math.sin),
      ow = Math.sqrt,
      Lw = Math.PI,
      Kw = 2 * Lw;
    const tw = {
        draw(ww, Pw) {
          const Uw = ow(Pw / Lw);
          ww.moveTo(Uw, 0), ww.arc(0, 0, Uw, 0, Kw)
        }
      },
      ew = {
        draw(ww, Pw) {
          const Uw = ow(Pw / 5) / 2;
          ww.moveTo(-3 * Uw, -Uw), ww.lineTo(-Uw, -Uw), ww.lineTo(-Uw, -3 * Uw), ww.lineTo(Uw, -3 * Uw), ww.lineTo(Uw, -Uw), ww.lineTo(3 * Uw, -Uw), ww.lineTo(3 * Uw, Uw), ww.lineTo(Uw, Uw), ww.lineTo(Uw, 3 * Uw), ww.lineTo(-Uw, 3 * Uw), ww.lineTo(-Uw, Uw), ww.lineTo(-3 * Uw, Uw), ww.closePath()
        }
      },
      Qw = ow(1 / 3),
      hw = 2 * Qw,
      Ew = {
        draw(ww, Pw) {
          const Uw = ow(Pw / hw),
            Fw = Uw * Qw;
          ww.moveTo(0, -Uw), ww.lineTo(Fw, 0), ww.lineTo(0, Uw), ww.lineTo(-Fw, 0), ww.closePath()
        }
      },
      Zw = {
        draw(ww, Pw) {
          const Uw = ow(Pw),
            Fw = -Uw / 2;
          ww.rect(Fw, Fw, Uw, Uw)
        }
      },
      gw = pw(Lw / 10) / pw(7 * Lw / 10),
      Ww = pw(Kw / 10) * gw,
      nw = -jw(Kw / 10) * gw,
      sw = {
        draw(ww, Pw) {
          const Uw = ow(.8908130915292852 * Pw),
            Fw = Ww * Uw,
            Dw = nw * Uw;
          ww.moveTo(0, -Uw), ww.lineTo(Fw, Dw);
          for (let uw = 1; uw < 5; ++uw) {
            const Pw = Kw * uw / 5,
              ow = jw(Pw),
              Lw = pw(Pw);
            ww.lineTo(Lw * Uw, -ow * Uw), ww.lineTo(ow * Fw - Lw * Dw, Lw * Fw + ow * Dw)
          }
          ww.closePath()
        }
      },
      aw = ow(3),
      Aw = {
        draw(ww, Pw) {
          const Uw = -ow(Pw / (3 * aw));
          ww.moveTo(0, 2 * Uw), ww.lineTo(-aw * Uw, -Uw), ww.lineTo(aw * Uw, -Uw), ww.closePath()
        }
      },
      lw = -.5,
      dw = ow(3) / 2,
      Hw = 1 / ow(12),
      qw = 3 * (Hw / 2 + 1),
      Mw = {
        draw(ww, Pw) {
          const Uw = ow(Pw / qw),
            Fw = Uw / 2,
            Dw = Uw * Hw,
            uw = Fw,
            jw = Uw * Hw + Uw,
            pw = -uw,
            Lw = jw;
          ww.moveTo(Fw, Dw), ww.lineTo(uw, jw), ww.lineTo(pw, Lw), ww.lineTo(lw * Fw - dw * Dw, dw * Fw + lw * Dw), ww.lineTo(lw * uw - dw * jw, dw * uw + lw * jw), ww.lineTo(lw * pw - dw * Lw, dw * pw + lw * Lw), ww.lineTo(lw * Fw + dw * Dw, lw * Dw - dw * Fw), ww.lineTo(lw * uw + dw * jw, lw * jw - dw * uw), ww.lineTo(lw * pw + dw * Lw, lw * Lw - dw * pw), ww.closePath()
        }
      };
    var mw = Uw(9034),
      fw = Uw(9042);
    ow(3), ow(3);
    var Bw = Uw(8052),
      zw = Uw(8405);

    function Yw(ww) {
      return Yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Yw(ww)
    }
    var Sw = ["type", "size", "sizeType"];

    function iw() {
      return iw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, iw.apply(this, arguments)
    }

    function kw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function xw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? kw(Object(Uw), !0).forEach((function(Pw) {
          Gw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : kw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Gw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Yw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Yw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Yw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function vw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var Cw = {
        symbolCircle: tw,
        symbolCross: ew,
        symbolDiamond: Ew,
        symbolSquare: Zw,
        symbolStar: sw,
        symbolTriangle: Aw,
        symbolWye: Mw
      },
      yw = Math.PI / 180,
      Rw = function(ww) {
        var Pw = ww.type,
          Uw = void 0 === Pw ? "circle" : Pw,
          Dw = ww.size,
          jw = void 0 === Dw ? 64 : Dw,
          pw = ww.sizeType,
          ow = void 0 === pw ? "area" : pw,
          Lw = xw(xw({}, vw(ww, Sw)), {}, {
            type: Uw,
            size: jw,
            sizeType: ow
          }),
          Kw = Lw.className,
          ew = Lw.cx,
          Qw = Lw.cy,
          hw = (0, zw.b)(Lw, !0);
        return ew === +ew && Qw === +Qw && jw === +jw ? Fw.createElement("path", iw({}, hw, {
          className: (0, Bw.e)("recharts-symbols", Kw),
          transform: "translate(".concat(ew, ", ").concat(Qw, ")"),
          d: function() {
            var ww = function(ww) {
                var Pw = "symbol".concat(uw()(ww));
                return Cw[Pw] || tw
              }(Uw),
              Pw = function(ww, Pw) {
                let Uw = null,
                  Fw = (0, fw.c)(Dw);

                function Dw() {
                  let Dw;
                  if (Uw || (Uw = Dw = Fw()), ww.apply(this, arguments).draw(Uw, +Pw.apply(this, arguments)), Dw) return Uw = null, Dw + "" || null
                }
                return ww = "function" === typeof ww ? ww : (0, mw.d)(ww || tw), Pw = "function" === typeof Pw ? Pw : (0, mw.d)(void 0 === Pw ? 64 : +Pw), Dw.type = function(Pw) {
                  return arguments.length ? (ww = "function" === typeof Pw ? Pw : (0, mw.d)(Pw), Dw) : ww
                }, Dw.size = function(ww) {
                  return arguments.length ? (Pw = "function" === typeof ww ? ww : (0, mw.d)(+ww), Dw) : Pw
                }, Dw.context = function(ww) {
                  return arguments.length ? (Uw = null == ww ? null : ww, Dw) : Uw
                }, Dw
              }().type(ww).size(function(ww, Pw, Uw) {
                if ("area" === Pw) return ww;
                switch (Uw) {
                  case "cross":
                    return 5 * ww * ww / 9;
                  case "diamond":
                    return .5 * ww * ww / Math.sqrt(3);
                  case "square":
                    return ww * ww;
                  case "star":
                    var Fw = 18 * yw;
                    return 1.25 * ww * ww * (Math.tan(Fw) - Math.tan(2 * Fw) * Math.pow(Math.tan(Fw), 2));
                  case "triangle":
                    return Math.sqrt(3) * ww * ww / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ww * ww / 8;
                  default:
                    return Math.PI * ww * ww / 4
                }
              }(jw, ow, Uw));
            return Pw()
          }()
        })) : null
      };
    Rw.registerSymbol = function(ww, Pw) {
      Cw["symbol".concat(uw()(ww))] = Pw
    }
  },
  9203: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Gw,
      c: () => Jw,
      f: () => vw,
      h: () => Cw,
      l: () => yw
    });
    var Fw = Uw(76),
      Dw = Uw(8243),
      uw = Uw.n(Dw),
      jw = Uw(9208),
      pw = Uw.n(jw),
      ow = Uw(9220),
      Lw = Uw.n(ow),
      Kw = Uw(9114),
      tw = Uw.n(Kw),
      ew = Uw(9049),
      Qw = Uw(8052),
      hw = Uw(9057),
      Ew = Uw(8405);

    function Zw(ww) {
      return Zw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Zw(ww)
    }

    function gw() {
      return gw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw) Object.prototype.hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, gw.apply(this, arguments)
    }

    function Ww(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return nw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return nw(ww, Pw)
      }(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function sw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function aw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? sw(Object(Uw), !0).forEach((function(Pw) {
          Aw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : sw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Aw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Zw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Zw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Zw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var lw = function(ww, Pw, Uw, Fw, Dw) {
        var uw, jw = Uw - Fw;
        return uw = "M ".concat(ww, ",").concat(Pw), uw += "L ".concat(ww + Uw, ",").concat(Pw), uw += "L ".concat(ww + Uw - jw / 2, ",").concat(Pw + Dw), uw += "L ".concat(ww + Uw - jw / 2 - Fw, ",").concat(Pw + Dw), uw += "L ".concat(ww, ",").concat(Pw, " Z")
      },
      dw = {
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
      Hw = function(ww) {
        var Pw = aw(aw({}, dw), ww),
          Uw = (0, Fw.useRef)(),
          Dw = Ww((0, Fw.useState)(-1), 2),
          uw = Dw[0],
          jw = Dw[1];
        (0, Fw.useEffect)((function() {
          if (Uw.current && Uw.current.getTotalLength) try {
            var ww = Uw.current.getTotalLength();
            ww && jw(ww)
          } catch (Pw) {}
        }), []);
        var pw = Pw.x,
          ow = Pw.y,
          Lw = Pw.upperWidth,
          Kw = Pw.lowerWidth,
          tw = Pw.height,
          ew = Pw.className,
          Zw = Pw.animationEasing,
          nw = Pw.animationDuration,
          sw = Pw.animationBegin,
          Aw = Pw.isUpdateAnimationActive;
        if (pw !== +pw || ow !== +ow || Lw !== +Lw || Kw !== +Kw || tw !== +tw || 0 === Lw && 0 === Kw || 0 === tw) return null;
        var Hw = (0, Qw.e)("recharts-trapezoid", ew);
        return Aw ? Fw.createElement(hw.e, {
          canBegin: uw > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: tw,
            x: pw,
            y: ow
          },
          to: {
            upperWidth: Lw,
            lowerWidth: Kw,
            height: tw,
            x: pw,
            y: ow
          },
          duration: nw,
          animationEasing: Zw,
          isActive: Aw
        }, (function(ww) {
          var Dw = ww.upperWidth,
            jw = ww.lowerWidth,
            pw = ww.height,
            ow = ww.x,
            Lw = ww.y;
          return Fw.createElement(hw.e, {
            canBegin: uw > 0,
            from: "0px ".concat(-1 === uw ? 1 : uw, "px"),
            to: "".concat(uw, "px 0px"),
            attributeName: "strokeDasharray",
            zt: sw,
            duration: nw,
            easing: Zw
          }, Fw.createElement("path", gw({}, (0, Ew.b)(Pw, !0), {
            className: Hw,
            d: lw(ow, Lw, Dw, jw, pw),
            ref: Uw
          })))
        })) : Fw.createElement("g", null, Fw.createElement("path", gw({}, (0, Ew.b)(Pw, !0), {
          className: Hw,
          d: lw(pw, ow, Lw, Kw, tw)
        })))
      },
      qw = Uw(9223),
      Mw = Uw(8910),
      mw = Uw(8989),
      fw = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Bw(ww) {
      return Bw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Bw(ww)
    }

    function zw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Yw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Sw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Yw(Object(Uw), !0).forEach((function(Pw) {
          iw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Yw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function iw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Bw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Bw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Bw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function kw(ww, Pw) {
      return Sw(Sw({}, Pw), ww)
    }

    function xw(ww) {
      var Pw = ww.shapeType,
        Uw = ww.elementProps;
      switch (Pw) {
        case "rectangle":
          return Fw.createElement(ew.c, Uw);
        case "trapezoid":
          return Fw.createElement(Hw, Uw);
        case "sector":
          return Fw.createElement(qw.c, Uw);
        case "symbols":
          if (function(ww) {
              return "symbols" === ww
            }(Pw)) return Fw.createElement(mw.d, Uw);
          break;
        default:
          return null
      }
    }

    function Gw(ww) {
      var Pw, Uw = ww.option,
        Dw = ww.shapeType,
        jw = ww.propTransformer,
        ow = void 0 === jw ? kw : jw,
        Kw = ww.activeClassName,
        tw = void 0 === Kw ? "recharts-active-shape" : Kw,
        ew = ww.isActive,
        Qw = zw(ww, fw);
      if ((0, Fw.isValidElement)(Uw)) Pw = (0, Fw.cloneElement)(Uw, Sw(Sw({}, Qw), function(ww) {
        return (0, Fw.isValidElement)(ww) ? ww.props : ww
      }(Uw)));
      else if (uw()(Uw)) Pw = Uw(Qw);
      else if (pw()(Uw) && !Lw()(Uw)) {
        var hw = ow(Uw, Qw);
        Pw = Fw.createElement(xw, {
          shapeType: Dw,
          elementProps: hw
        })
      } else {
        var Ew = Qw;
        Pw = Fw.createElement(xw, {
          shapeType: Dw,
          elementProps: Ew
        })
      }
      return ew ? Fw.createElement(Mw.b, {
        className: tw
      }, Pw) : Pw
    }

    function vw(ww, Pw) {
      return null != Pw && "trapezoids" in ww.props
    }

    function Cw(ww, Pw) {
      return null != Pw && "sectors" in ww.props
    }

    function yw(ww, Pw) {
      return null != Pw && "points" in ww.props
    }

    function Rw(ww, Pw) {
      var Uw, Fw, Dw = ww.x === (null === Pw || void 0 === Pw || null === (Uw = Pw.labelViewBox) || void 0 === Uw ? void 0 : Uw.x) || ww.x === Pw.x,
        uw = ww.y === (null === Pw || void 0 === Pw || null === (Fw = Pw.labelViewBox) || void 0 === Fw ? void 0 : Fw.y) || ww.y === Pw.y;
      return Dw && uw
    }

    function Ow(ww, Pw) {
      var Uw = ww.endAngle === Pw.endAngle,
        Fw = ww.startAngle === Pw.startAngle;
      return Uw && Fw
    }

    function Tw(ww, Pw) {
      var Uw = ww.x === Pw.x,
        Fw = ww.y === Pw.y,
        Dw = ww.z === Pw.z;
      return Uw && Fw && Dw
    }

    function Jw(ww) {
      var Pw = ww.activeTooltipItem,
        Uw = ww.graphicalItem,
        Fw = ww.itemData,
        Dw = function(ww, Pw) {
          var Uw;
          return vw(ww, Pw) ? Uw = "trapezoids" : Cw(ww, Pw) ? Uw = "sectors" : yw(ww, Pw) && (Uw = "points"), Uw
        }(Uw, Pw),
        uw = function(ww, Pw) {
          var Uw, Fw;
          return vw(ww, Pw) ? null === (Uw = Pw.tooltipPayload) || void 0 === Uw || null === (Uw = Uw[0]) || void 0 === Uw || null === (Uw = Uw.payload) || void 0 === Uw ? void 0 : Uw.payload : Cw(ww, Pw) ? null === (Fw = Pw.tooltipPayload) || void 0 === Fw || null === (Fw = Fw[0]) || void 0 === Fw || null === (Fw = Fw.payload) || void 0 === Fw ? void 0 : Fw.payload : yw(ww, Pw) ? Pw.payload : {}
        }(Uw, Pw),
        jw = Fw.filter((function(ww, Fw) {
          var jw = tw()(uw, ww),
            pw = Uw.props[Dw].filter((function(ww) {
              var Fw = function(ww, Pw) {
                var Uw;
                return vw(ww, Pw) ? Uw = Rw : Cw(ww, Pw) ? Uw = Ow : yw(ww, Pw) && (Uw = Tw), Uw
              }(Uw, Pw);
              return Fw(ww, Pw)
            })),
            ow = Uw.props[Dw].indexOf(pw[pw.length - 1]);
          return jw && Fw === ow
        }));
      return Fw.indexOf(jw[jw.length - 1])
    }
  },
  9153: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => aw,
      d: () => gw,
      f: () => Aw,
      h: () => nw,
      i: () => Ww
    });
    var Fw = Uw(9156),
      Dw = Uw.n(Fw),
      uw = Uw(9166),
      jw = Uw.n(uw),
      pw = Uw(9064),
      ow = Uw(8405),
      Lw = Uw(8143),
      Kw = Uw(9179);

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }

    function ew(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Zw(Fw.key), Fw)
      }
    }

    function Qw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function hw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Qw(Object(Uw), !0).forEach((function(Pw) {
          Ew(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Qw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Ew(ww, Pw, Uw) {
      return (Pw = Zw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Zw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != tw(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != tw(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == tw(Pw) ? Pw : Pw + ""
    }
    var gw = function(ww, Pw, Uw, Fw, Dw) {
        var uw = ww.width,
          jw = ww.height,
          tw = ww.layout,
          ew = ww.children,
          Qw = Object.keys(Pw),
          Zw = {
            left: Uw.left,
            leftMirror: Uw.left,
            right: uw - Uw.right,
            rightMirror: uw - Uw.right,
            top: Uw.top,
            topMirror: Uw.top,
            bottom: jw - Uw.bottom,
            bottomMirror: jw - Uw.bottom
          },
          gw = !!(0, ow.f)(ew, Kw.d);
        return Qw.reduce((function(uw, jw) {
          var ow, Kw, ew, Qw, Ww, nw = Pw[jw],
            sw = nw.orientation,
            aw = nw.domain,
            Aw = nw.padding,
            lw = void 0 === Aw ? {} : Aw,
            dw = nw.mirror,
            Hw = nw.reversed,
            qw = "".concat(sw).concat(dw ? "Mirror" : "");
          if ("number" === nw.type && ("gap" === nw.padding || "no-gap" === nw.padding)) {
            var Mw = aw[1] - aw[0],
              mw = 1 / 0,
              fw = nw.categoricalDomain.sort(Lw.c);
            if (fw.forEach((function(ww, Pw) {
                Pw > 0 && (mw = Math.min((ww || 0) - (fw[Pw - 1] || 0), mw))
              })), Number.isFinite(mw)) {
              var Bw = mw / Mw,
                zw = "vertical" === nw.layout ? Uw.height : Uw.width;
              if ("gap" === nw.padding && (ow = Bw * zw / 2), "no-gap" === nw.padding) {
                var Yw = (0, Lw.n)(ww.barCategoryGap, Bw * zw),
                  Sw = Bw * zw / 2;
                ow = Sw - Yw - (Sw - Yw) / zw * Yw
              }
            }
          }
          Kw = "xAxis" === Fw ? [Uw.left + (lw.left || 0) + (ow || 0), Uw.left + Uw.width - (lw.right || 0) - (ow || 0)] : "yAxis" === Fw ? "horizontal" === tw ? [Uw.top + Uw.height - (lw.bottom || 0), Uw.top + (lw.top || 0)] : [Uw.top + (lw.top || 0) + (ow || 0), Uw.top + Uw.height - (lw.bottom || 0) - (ow || 0)] : nw.range, Hw && (Kw = [Kw[1], Kw[0]]);
          var iw = (0, pw.rb)(nw, Dw, gw),
            kw = iw.scale,
            xw = iw.realScaleType;
          kw.domain(aw).range(Kw), (0, pw.j)(kw);
          var Gw = (0, pw.bb)(kw, hw(hw({}, nw), {}, {
            realScaleType: xw
          }));
          "xAxis" === Fw ? (Ww = "top" === sw && !dw || "bottom" === sw && dw, ew = Uw.left, Qw = Zw[qw] - Ww * nw.height) : "yAxis" === Fw && (Ww = "left" === sw && !dw || "right" === sw && dw, ew = Zw[qw] - Ww * nw.width, Qw = Uw.top);
          var vw = hw(hw(hw({}, nw), Gw), {}, {
            realScaleType: xw,
            x: ew,
            y: Qw,
            scale: kw,
            width: "xAxis" === Fw ? Uw.width : nw.width,
            height: "yAxis" === Fw ? Uw.height : nw.height
          });
          return vw.bandSize = (0, pw.u)(vw, Gw), nw.hide || "xAxis" !== Fw ? nw.hide || (Zw[qw] += (Ww ? -1 : 1) * vw.width) : Zw[qw] += (Ww ? -1 : 1) * vw.height, hw(hw({}, uw), {}, Ew({}, jw, vw))
        }), {})
      },
      Ww = function(ww, Pw) {
        var Uw = ww.x,
          Fw = ww.y,
          Dw = Pw.x,
          uw = Pw.y;
        return {
          x: Math.min(Uw, Dw),
          y: Math.min(Fw, uw),
          width: Math.abs(Dw - Uw),
          height: Math.abs(uw - Fw)
        }
      },
      nw = function(ww) {
        var Pw = ww.x1,
          Uw = ww.y1,
          Fw = ww.x2,
          Dw = ww.y2;
        return Ww({
          x: Pw,
          y: Uw
        }, {
          x: Fw,
          y: Dw
        })
      },
      sw = function() {
        function ww(Pw) {
          ! function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, ww), this.scale = Pw
        }
        return Pw = ww, Uw = [{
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
          value: function(ww) {
            var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Uw = Pw.bandAware,
              Fw = Pw.position;
            if (void 0 !== ww) {
              if (Fw) switch (Fw) {
                case "start":
                default:
                  return this.scale(ww);
                case "middle":
                  var Dw = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ww) + Dw;
                case "end":
                  var uw = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ww) + uw
              }
              if (Uw) {
                var jw = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ww) + jw
              }
              return this.scale(ww)
            }
          }
        }, {
          key: "isInRange",
          value: function(ww) {
            var Pw = this.range(),
              Uw = Pw[0],
              Fw = Pw[Pw.length - 1];
            return Uw <= Fw ? ww >= Uw && ww <= Fw : ww >= Fw && ww <= Uw
          }
        }], Fw = [{
          key: "create",
          value: function(Pw) {
            return new ww(Pw)
          }
        }], Uw && ew(Pw.prototype, Uw), Fw && ew(Pw, Fw), Object.defineProperty(Pw, "prototype", {
          writable: !1
        }), Pw;
        var Pw, Uw, Fw
      }();
    Ew(sw, "EPS", 1e-4);
    var aw = function(ww) {
      var Pw = Object.keys(ww).reduce((function(Pw, Uw) {
        return hw(hw({}, Pw), {}, Ew({}, Uw, sw.create(ww[Uw])))
      }), {});
      return hw(hw({}, Pw), {}, {
        apply: function(ww) {
          var Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Fw = Uw.bandAware,
            uw = Uw.position;
          return Dw()(ww, (function(ww, Uw) {
            return Pw[Uw].apply(ww, {
              bandAware: Fw,
              position: uw
            })
          }))
        },
        isInRange: function(ww) {
          return jw()(ww, (function(ww, Uw) {
            return Pw[Uw].isInRange(ww)
          }))
        }
      })
    };
    var Aw = function(ww) {
      var Pw = ww.width,
        Uw = ww.height,
        Fw = function(ww) {
          return (ww % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        Dw = Fw * Math.PI / 180,
        uw = Math.atan(Uw / Pw),
        jw = Dw > uw && Dw < Math.PI - uw ? Uw / Math.sin(Dw) : Pw / Math.cos(Dw);
      return Math.abs(jw)
    }
  },
  9064: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Yj,
      g: () => mj,
      j: () => cj,
      m: () => yj,
      q: () => Tj,
      u: () => pp,
      y: () => zj,
      C: () => Bj,
      E: () => wp,
      G: () => bj,
      J: () => Nj,
      M: () => Gj,
      P: () => Mj,
      R: () => kj,
      S: () => Up,
      U: () => fj,
      X: () => Ij,
      Y: () => Pp,
      Z: () => vj,
      bb: () => Xj,
      db: () => Lp,
      eb: () => qj,
      hb: () => xj,
      jb: () => op,
      nb: () => ij,
      rb: () => Rj,
      tb: () => jp,
      ub: () => Jj
    });
    var Fw = {};
    Uw.r(Fw), Uw.d(Fw, {
      scaleBand: () => Dw.d,
      scaleDiverging: () => Lu,
      scaleDivergingLog: () => Ku,
      scaleDivergingPow: () => eu,
      scaleDivergingSqrt: () => Qu,
      scaleDivergingSymlog: () => tu,
      scaleIdentity: () => IP,
      scaleImplicit: () => KU.g,
      scaleLinear: () => rP,
      scaleLog: () => uU,
      scaleOrdinal: () => KU.e,
      scalePoint: () => Dw.g,
      scalePow: () => EU,
      scaleQuantile: () => MU,
      scaleQuantize: () => mU,
      scaleRadial: () => WU,
      scaleSequential: () => Uu,
      scaleSequentialLog: () => Fu,
      scaleSequentialPow: () => uu,
      scaleSequentialQuantile: () => pu,
      scaleSequentialSqrt: () => ju,
      scaleSequentialSymlog: () => Du,
      scaleSqrt: () => ZU,
      scaleSymlog: () => LU,
      scaleThreshold: () => fU,
      scaleTime: () => ND,
      scaleUtc: () => bD,
      tickFormat: () => JP
    });
    var Dw = Uw(9068);
    const uw = Math.sqrt(50),
      jw = Math.sqrt(10),
      pw = Math.sqrt(2);

    function ow(ww, Pw, Uw) {
      const Fw = (Pw - ww) / Math.max(0, Uw),
        Dw = Math.floor(Math.log10(Fw)),
        Lw = Fw / Math.pow(10, Dw),
        Kw = Lw >= uw ? 10 : Lw >= jw ? 5 : Lw >= pw ? 2 : 1;
      let tw, ew, Qw;
      return Dw < 0 ? (Qw = Math.pow(10, -Dw) / Kw, tw = Math.round(ww * Qw), ew = Math.round(Pw * Qw), tw / Qw < ww && ++tw, ew / Qw > Pw && --ew, Qw = -Qw) : (Qw = Math.pow(10, Dw) * Kw, tw = Math.round(ww / Qw), ew = Math.round(Pw / Qw), tw * Qw < ww && ++tw, ew * Qw > Pw && --ew), ew < tw && .5 <= Uw && Uw < 2 ? ow(ww, Pw, 2 * Uw) : [tw, ew, Qw]
    }

    function Lw(ww, Pw, Uw) {
      if (!((Uw = +Uw) > 0)) return [];
      if ((ww = +ww) === (Pw = +Pw)) return [ww];
      const Fw = Pw < ww,
        [Dw, uw, jw] = Fw ? ow(Pw, ww, Uw) : ow(ww, Pw, Uw);
      if (!(uw >= Dw)) return [];
      const pw = uw - Dw + 1,
        Lw = new Array(pw);
      if (Fw)
        if (jw < 0)
          for (let ow = 0; ow < pw; ++ow) Lw[ow] = (uw - ow) / -jw;
        else
          for (let ow = 0; ow < pw; ++ow) Lw[ow] = (uw - ow) * jw;
      else if (jw < 0)
        for (let ow = 0; ow < pw; ++ow) Lw[ow] = (Dw + ow) / -jw;
      else
        for (let ow = 0; ow < pw; ++ow) Lw[ow] = (Dw + ow) * jw;
      return Lw
    }

    function Kw(ww, Pw, Uw) {
      return ow(ww = +ww, Pw = +Pw, Uw = +Uw)[2]
    }

    function tw(ww, Pw, Uw) {
      Uw = +Uw;
      const Fw = (Pw = +Pw) < (ww = +ww),
        Dw = Fw ? Kw(Pw, ww, Uw) : Kw(ww, Pw, Uw);
      return (Fw ? -1 : 1) * (Dw < 0 ? 1 / -Dw : Dw)
    }

    function ew(ww, Pw) {
      return null == ww || null == Pw ? NaN : ww < Pw ? -1 : ww > Pw ? 1 : ww >= Pw ? 0 : NaN
    }

    function Qw(ww, Pw) {
      return null == ww || null == Pw ? NaN : Pw < ww ? -1 : Pw > ww ? 1 : Pw >= ww ? 0 : NaN
    }

    function hw(ww) {
      let Pw, Uw, Fw;

      function Dw(ww, Fw) {
        let Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length;
        if (Dw < uw) {
          if (0 !== Pw(Fw, Fw)) return uw;
          do {
            const Pw = Dw + uw >>> 1;
            Uw(ww[Pw], Fw) < 0 ? Dw = Pw + 1 : uw = Pw
          } while (Dw < uw)
        }
        return Dw
      }
      return 2 !== ww.length ? (Pw = ew, Uw = (Pw, Uw) => ew(ww(Pw), Uw), Fw = (Pw, Uw) => ww(Pw) - Uw) : (Pw = ww === ew || ww === Qw ? ww : Ew, Uw = ww, Fw = ww), {
        left: Dw,
        center: function(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const uw = Dw(ww, Pw, Uw, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length) - 1);
          return uw > Uw && Fw(ww[uw - 1], Pw) > -Fw(ww[uw], Pw) ? uw - 1 : uw
        },
        right: function(ww, Fw) {
          let Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            uw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length;
          if (Dw < uw) {
            if (0 !== Pw(Fw, Fw)) return uw;
            do {
              const Pw = Dw + uw >>> 1;
              Uw(ww[Pw], Fw) <= 0 ? Dw = Pw + 1 : uw = Pw
            } while (Dw < uw)
          }
          return Dw
        }
      }
    }

    function Ew() {
      return 0
    }

    function Zw(ww) {
      return null === ww ? NaN : +ww
    }
    const gw = hw(ew),
      Ww = gw.right,
      nw = (gw.left, hw(Zw).center, Ww);

    function sw(ww, Pw, Uw) {
      ww.prototype = Pw.prototype = Uw, Uw.constructor = ww
    }

    function aw(ww, Pw) {
      var Uw = Object.create(ww.prototype);
      for (var Fw in Pw) Uw[Fw] = Pw[Fw];
      return Uw
    }

    function Aw() {}
    var lw = .7,
      dw = 1 / lw,
      Hw = "\\s*([+-]?\\d+)\\s*",
      qw = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Mw = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      mw = /^#([0-9a-f]{3,8})$/,
      fw = new RegExp(`^rgb\\(${Hw},${Hw},${Hw}\\)$`),
      Bw = new RegExp(`^rgb\\(${Mw},${Mw},${Mw}\\)$`),
      zw = new RegExp(`^rgba\\(${Hw},${Hw},${Hw},${qw}\\)$`),
      Yw = new RegExp(`^rgba\\(${Mw},${Mw},${Mw},${qw}\\)$`),
      Sw = new RegExp(`^hsl\\(${qw},${Mw},${Mw}\\)$`),
      iw = new RegExp(`^hsla\\(${qw},${Mw},${Mw},${qw}\\)$`),
      kw = {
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

    function xw() {
      return this.rgb().formatHex()
    }

    function Gw() {
      return this.rgb().formatRgb()
    }

    function vw(ww) {
      var Pw, Uw;
      return ww = (ww + "").trim().toLowerCase(), (Pw = mw.exec(ww)) ? (Uw = Pw[1].length, Pw = parseInt(Pw[1], 16), 6 === Uw ? Cw(Pw) : 3 === Uw ? new Ow(Pw >> 8 & 15 | Pw >> 4 & 240, Pw >> 4 & 15 | 240 & Pw, (15 & Pw) << 4 | 15 & Pw, 1) : 8 === Uw ? yw(Pw >> 24 & 255, Pw >> 16 & 255, Pw >> 8 & 255, (255 & Pw) / 255) : 4 === Uw ? yw(Pw >> 12 & 15 | Pw >> 8 & 240, Pw >> 8 & 15 | Pw >> 4 & 240, Pw >> 4 & 15 | 240 & Pw, ((15 & Pw) << 4 | 15 & Pw) / 255) : null) : (Pw = fw.exec(ww)) ? new Ow(Pw[1], Pw[2], Pw[3], 1) : (Pw = Bw.exec(ww)) ? new Ow(255 * Pw[1] / 100, 255 * Pw[2] / 100, 255 * Pw[3] / 100, 1) : (Pw = zw.exec(ww)) ? yw(Pw[1], Pw[2], Pw[3], Pw[4]) : (Pw = Yw.exec(ww)) ? yw(255 * Pw[1] / 100, 255 * Pw[2] / 100, 255 * Pw[3] / 100, Pw[4]) : (Pw = Sw.exec(ww)) ? Xw(Pw[1], Pw[2] / 100, Pw[3] / 100, 1) : (Pw = iw.exec(ww)) ? Xw(Pw[1], Pw[2] / 100, Pw[3] / 100, Pw[4]) : kw.hasOwnProperty(ww) ? Cw(kw[ww]) : "transparent" === ww ? new Ow(NaN, NaN, NaN, 0) : null
    }

    function Cw(ww) {
      return new Ow(ww >> 16 & 255, ww >> 8 & 255, 255 & ww, 1)
    }

    function yw(ww, Pw, Uw, Fw) {
      return Fw <= 0 && (ww = Pw = Uw = NaN), new Ow(ww, Pw, Uw, Fw)
    }

    function Rw(ww, Pw, Uw, Fw) {
      return 1 === arguments.length ? ((Dw = ww) instanceof Aw || (Dw = vw(Dw)), Dw ? new Ow((Dw = Dw.rgb()).r, Dw.g, Dw.b, Dw.opacity) : new Ow) : new Ow(ww, Pw, Uw, null == Fw ? 1 : Fw);
      var Dw
    }

    function Ow(ww, Pw, Uw, Fw) {
      this.r = +ww, this.g = +Pw, this.b = +Uw, this.opacity = +Fw
    }

    function Tw() {
      return `#${Iw(this.r)}${Iw(this.g)}${Iw(this.b)}`
    }

    function Jw() {
      const ww = Vw(this.opacity);
      return `${1===ww?"rgb(":"rgba("}${rw(this.r)}, ${rw(this.g)}, ${rw(this.b)}${1===ww?")":`, ${ww})`}`
    }

    function Vw(ww) {
      return isNaN(ww) ? 1 : Math.max(0, Math.min(1, ww))
    }

    function rw(ww) {
      return Math.max(0, Math.min(255, Math.round(ww) || 0))
    }

    function Iw(ww) {
      return ((ww = rw(ww)) < 16 ? "0" : "") + ww.toString(16)
    }

    function Xw(ww, Pw, Uw, Fw) {
      return Fw <= 0 ? ww = Pw = Uw = NaN : Uw <= 0 || Uw >= 1 ? ww = Pw = NaN : Pw <= 0 && (ww = NaN), new bw(ww, Pw, Uw, Fw)
    }

    function Nw(ww) {
      if (ww instanceof bw) return new bw(ww.h, ww.s, ww.l, ww.opacity);
      if (ww instanceof Aw || (ww = vw(ww)), !ww) return new bw;
      if (ww instanceof bw) return ww;
      var Pw = (ww = ww.rgb()).r / 255,
        Uw = ww.g / 255,
        Fw = ww.b / 255,
        Dw = Math.min(Pw, Uw, Fw),
        uw = Math.max(Pw, Uw, Fw),
        jw = NaN,
        pw = uw - Dw,
        ow = (uw + Dw) / 2;
      return pw ? (jw = Pw === uw ? (Uw - Fw) / pw + 6 * (Uw < Fw) : Uw === uw ? (Fw - Pw) / pw + 2 : (Pw - Uw) / pw + 4, pw /= ow < .5 ? uw + Dw : 2 - uw - Dw, jw *= 60) : pw = ow > 0 && ow < 1 ? 0 : jw, new bw(jw, pw, ow, ww.opacity)
    }

    function bw(ww, Pw, Uw, Fw) {
      this.h = +ww, this.s = +Pw, this.l = +Uw, this.opacity = +Fw
    }

    function wP(ww) {
      return (ww = (ww || 0) % 360) < 0 ? ww + 360 : ww
    }

    function PP(ww) {
      return Math.max(0, Math.min(1, ww || 0))
    }

    function UP(ww, Pw, Uw) {
      return 255 * (ww < 60 ? Pw + (Uw - Pw) * ww / 60 : ww < 180 ? Uw : ww < 240 ? Pw + (Uw - Pw) * (240 - ww) / 60 : Pw)
    }

    function FP(ww, Pw, Uw, Fw, Dw) {
      var uw = ww * ww,
        jw = uw * ww;
      return ((1 - 3 * ww + 3 * uw - jw) * Pw + (4 - 6 * uw + 3 * jw) * Uw + (1 + 3 * ww + 3 * uw - 3 * jw) * Fw + jw * Dw) / 6
    }
    sw(Aw, vw, {
      copy(ww) {
        return Object.assign(new this.constructor, this, ww)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: xw,
      formatHex: xw,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Nw(this).formatHsl()
      },
      formatRgb: Gw,
      toString: Gw
    }), sw(Ow, Rw, aw(Aw, {
      brighter(ww) {
        return ww = null == ww ? dw : Math.pow(dw, ww), new Ow(this.r * ww, this.g * ww, this.b * ww, this.opacity)
      },
      darker(ww) {
        return ww = null == ww ? lw : Math.pow(lw, ww), new Ow(this.r * ww, this.g * ww, this.b * ww, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new Ow(rw(this.r), rw(this.g), rw(this.b), Vw(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Tw,
      formatHex: Tw,
      formatHex8: function() {
        return `#${Iw(this.r)}${Iw(this.g)}${Iw(this.b)}${Iw(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Jw,
      toString: Jw
    })), sw(bw, (function(ww, Pw, Uw, Fw) {
      return 1 === arguments.length ? Nw(ww) : new bw(ww, Pw, Uw, null == Fw ? 1 : Fw)
    }), aw(Aw, {
      brighter(ww) {
        return ww = null == ww ? dw : Math.pow(dw, ww), new bw(this.h, this.s, this.l * ww, this.opacity)
      },
      darker(ww) {
        return ww = null == ww ? lw : Math.pow(lw, ww), new bw(this.h, this.s, this.l * ww, this.opacity)
      },
      rgb() {
        var ww = this.h % 360 + 360 * (this.h < 0),
          Pw = isNaN(ww) || isNaN(this.s) ? 0 : this.s,
          Uw = this.l,
          Fw = Uw + (Uw < .5 ? Uw : 1 - Uw) * Pw,
          Dw = 2 * Uw - Fw;
        return new Ow(UP(ww >= 240 ? ww - 240 : ww + 120, Dw, Fw), UP(ww, Dw, Fw), UP(ww < 120 ? ww + 240 : ww - 120, Dw, Fw), this.opacity)
      },
      clamp() {
        return new bw(wP(this.h), PP(this.s), PP(this.l), Vw(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ww = Vw(this.opacity);
        return `${1===ww?"hsl(":"hsla("}${wP(this.h)}, ${100*PP(this.s)}%, ${100*PP(this.l)}%${1===ww?")":`, ${ww})`}`
      }
    }));
    const DP = ww => () => ww;

    function uP(ww, Pw) {
      return function(Uw) {
        return ww + Uw * Pw
      }
    }

    function jP(ww) {
      return 1 === (ww = +ww) ? pP : function(Pw, Uw) {
        return Uw - Pw ? function(ww, Pw, Uw) {
          return ww = Math.pow(ww, Uw), Pw = Math.pow(Pw, Uw) - ww, Uw = 1 / Uw,
            function(Fw) {
              return Math.pow(ww + Fw * Pw, Uw)
            }
        }(Pw, Uw, ww) : DP(isNaN(Pw) ? Uw : Pw)
      }
    }

    function pP(ww, Pw) {
      var Uw = Pw - ww;
      return Uw ? uP(ww, Uw) : DP(isNaN(ww) ? Pw : ww)
    }
    const oP = function ww(Pw) {
      var Uw = jP(Pw);

      function Fw(ww, Pw) {
        var Fw = Uw((ww = Rw(ww)).r, (Pw = Rw(Pw)).r),
          Dw = Uw(ww.g, Pw.g),
          uw = Uw(ww.b, Pw.b),
          jw = pP(ww.opacity, Pw.opacity);
        return function(Pw) {
          return ww.r = Fw(Pw), ww.g = Dw(Pw), ww.b = uw(Pw), ww.opacity = jw(Pw), ww + ""
        }
      }
      return Fw.gamma = ww, Fw
    }(1);

    function LP(ww) {
      return function(Pw) {
        var Uw, Fw, Dw = Pw.length,
          uw = new Array(Dw),
          jw = new Array(Dw),
          pw = new Array(Dw);
        for (Uw = 0; Uw < Dw; ++Uw) Fw = Rw(Pw[Uw]), uw[Uw] = Fw.r || 0, jw[Uw] = Fw.g || 0, pw[Uw] = Fw.b || 0;
        return uw = ww(uw), jw = ww(jw), pw = ww(pw), Fw.opacity = 1,
          function(ww) {
            return Fw.r = uw(ww), Fw.g = jw(ww), Fw.b = pw(ww), Fw + ""
          }
      }
    }
    LP((function(ww) {
      var Pw = ww.length - 1;
      return function(Uw) {
        var Fw = Uw <= 0 ? Uw = 0 : Uw >= 1 ? (Uw = 1, Pw - 1) : Math.floor(Uw * Pw),
          Dw = ww[Fw],
          uw = ww[Fw + 1],
          jw = Fw > 0 ? ww[Fw - 1] : 2 * Dw - uw,
          pw = Fw < Pw - 1 ? ww[Fw + 2] : 2 * uw - Dw;
        return FP((Uw - Fw / Pw) * Pw, jw, Dw, uw, pw)
      }
    })), LP((function(ww) {
      var Pw = ww.length;
      return function(Uw) {
        var Fw = Math.floor(((Uw %= 1) < 0 ? ++Uw : Uw) * Pw),
          Dw = ww[(Fw + Pw - 1) % Pw],
          uw = ww[Fw % Pw],
          jw = ww[(Fw + 1) % Pw],
          pw = ww[(Fw + 2) % Pw];
        return FP((Uw - Fw / Pw) * Pw, Dw, uw, jw, pw)
      }
    }));

    function KP(ww, Pw) {
      var Uw, Fw = Pw ? Pw.length : 0,
        Dw = ww ? Math.min(Fw, ww.length) : 0,
        uw = new Array(Dw),
        jw = new Array(Fw);
      for (Uw = 0; Uw < Dw; ++Uw) uw[Uw] = WP(ww[Uw], Pw[Uw]);
      for (; Uw < Fw; ++Uw) jw[Uw] = Pw[Uw];
      return function(ww) {
        for (Uw = 0; Uw < Dw; ++Uw) jw[Uw] = uw[Uw](ww);
        return jw
      }
    }

    function tP(ww, Pw) {
      var Uw = new Date;
      return ww = +ww, Pw = +Pw,
        function(Fw) {
          return Uw.setTime(ww * (1 - Fw) + Pw * Fw), Uw
        }
    }

    function eP(ww, Pw) {
      return ww = +ww, Pw = +Pw,
        function(Uw) {
          return ww * (1 - Uw) + Pw * Uw
        }
    }

    function QP(ww, Pw) {
      var Uw, Fw = {},
        Dw = {};
      for (Uw in null !== ww && "object" === typeof ww || (ww = {}), null !== Pw && "object" === typeof Pw || (Pw = {}), Pw) Uw in ww ? Fw[Uw] = WP(ww[Uw], Pw[Uw]) : Dw[Uw] = Pw[Uw];
      return function(ww) {
        for (Uw in Fw) Dw[Uw] = Fw[Uw](ww);
        return Dw
      }
    }
    var hP = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      EP = new RegExp(hP.source, "g");

    function ZP(ww, Pw) {
      var Uw, Fw, Dw, uw = hP.lastIndex = EP.lastIndex = 0,
        jw = -1,
        pw = [],
        ow = [];
      for (ww += "", Pw += "";
        (Uw = hP.exec(ww)) && (Fw = EP.exec(Pw));)(Dw = Fw.index) > uw && (Dw = Pw.slice(uw, Dw), pw[jw] ? pw[jw] += Dw : pw[++jw] = Dw), (Uw = Uw[0]) === (Fw = Fw[0]) ? pw[jw] ? pw[jw] += Fw : pw[++jw] = Fw : (pw[++jw] = null, ow.push({
        i: jw,
        x: eP(Uw, Fw)
      })), uw = EP.lastIndex;
      return uw < Pw.length && (Dw = Pw.slice(uw), pw[jw] ? pw[jw] += Dw : pw[++jw] = Dw), pw.length < 2 ? ow[0] ? function(ww) {
        return function(Pw) {
          return ww(Pw) + ""
        }
      }(ow[0].x) : function(ww) {
        return function() {
          return ww
        }
      }(Pw) : (Pw = ow.length, function(ww) {
        for (var Uw, Fw = 0; Fw < Pw; ++Fw) pw[(Uw = ow[Fw]).i] = Uw.x(ww);
        return pw.join("")
      })
    }

    function gP(ww, Pw) {
      Pw || (Pw = []);
      var Uw, Fw = ww ? Math.min(Pw.length, ww.length) : 0,
        Dw = Pw.slice();
      return function(uw) {
        for (Uw = 0; Uw < Fw; ++Uw) Dw[Uw] = ww[Uw] * (1 - uw) + Pw[Uw] * uw;
        return Dw
      }
    }

    function WP(ww, Pw) {
      var Uw, Fw, Dw = typeof Pw;
      return null == Pw || "boolean" === Dw ? DP(Pw) : ("number" === Dw ? eP : "string" === Dw ? (Uw = vw(Pw)) ? (Pw = Uw, oP) : ZP : Pw instanceof vw ? oP : Pw instanceof Date ? tP : (Fw = Pw, !ArrayBuffer.isView(Fw) || Fw instanceof DataView ? Array.isArray(Pw) ? KP : "function" !== typeof Pw.valueOf && "function" !== typeof Pw.toString || isNaN(Pw) ? QP : eP : gP))(ww, Pw)
    }

    function nP(ww, Pw) {
      return ww = +ww, Pw = +Pw,
        function(Uw) {
          return Math.round(ww * (1 - Uw) + Pw * Uw)
        }
    }

    function sP(ww) {
      return +ww
    }
    var aP = [0, 1];

    function AP(ww) {
      return ww
    }

    function lP(ww, Pw) {
      return (Pw -= ww = +ww) ? function(Uw) {
        return (Uw - ww) / Pw
      } : (Uw = isNaN(Pw) ? NaN : .5, function() {
        return Uw
      });
      var Uw
    }

    function dP(ww, Pw, Uw) {
      var Fw = ww[0],
        Dw = ww[1],
        uw = Pw[0],
        jw = Pw[1];
      return Dw < Fw ? (Fw = lP(Dw, Fw), uw = Uw(jw, uw)) : (Fw = lP(Fw, Dw), uw = Uw(uw, jw)),
        function(ww) {
          return uw(Fw(ww))
        }
    }

    function HP(ww, Pw, Uw) {
      var Fw = Math.min(ww.length, Pw.length) - 1,
        Dw = new Array(Fw),
        uw = new Array(Fw),
        jw = -1;
      for (ww[Fw] < ww[0] && (ww = ww.slice().reverse(), Pw = Pw.slice().reverse()); ++jw < Fw;) Dw[jw] = lP(ww[jw], ww[jw + 1]), uw[jw] = Uw(Pw[jw], Pw[jw + 1]);
      return function(Pw) {
        var Uw = nw(ww, Pw, 1, Fw) - 1;
        return uw[Uw](Dw[Uw](Pw))
      }
    }

    function qP(ww, Pw) {
      return Pw.domain(ww.domain()).range(ww.range()).interpolate(ww.interpolate()).clamp(ww.clamp()).unknown(ww.unknown())
    }

    function MP() {
      var ww, Pw, Uw, Fw, Dw, uw, jw = aP,
        pw = aP,
        ow = WP,
        Lw = AP;

      function Kw() {
        var ww = Math.min(jw.length, pw.length);
        return Lw !== AP && (Lw = function(ww, Pw) {
          var Uw;
          return ww > Pw && (Uw = ww, ww = Pw, Pw = Uw),
            function(Uw) {
              return Math.max(ww, Math.min(Pw, Uw))
            }
        }(jw[0], jw[ww - 1])), Fw = ww > 2 ? HP : dP, Dw = uw = null, tw
      }

      function tw(Pw) {
        return null == Pw || isNaN(Pw = +Pw) ? Uw : (Dw || (Dw = Fw(jw.map(ww), pw, ow)))(ww(Lw(Pw)))
      }
      return tw.invert = function(Uw) {
          return Lw(Pw((uw || (uw = Fw(pw, jw.map(ww), eP)))(Uw)))
        }, tw.domain = function(ww) {
          return arguments.length ? (jw = Array.from(ww, sP), Kw()) : jw.slice()
        }, tw.range = function(ww) {
          return arguments.length ? (pw = Array.from(ww), Kw()) : pw.slice()
        }, tw.rangeRound = function(ww) {
          return pw = Array.from(ww), ow = nP, Kw()
        }, tw.clamp = function(ww) {
          return arguments.length ? (Lw = !!ww || AP, Kw()) : Lw !== AP
        }, tw.interpolate = function(ww) {
          return arguments.length ? (ow = ww, Kw()) : ow
        }, tw.unknown = function(ww) {
          return arguments.length ? (Uw = ww, tw) : Uw
        },
        function(Uw, Fw) {
          return ww = Uw, Pw = Fw, Kw()
        }
    }

    function mP() {
      return MP()(AP, AP)
    }
    var fP, BP = Uw(9073),
      zP = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function YP(ww) {
      if (!(Pw = zP.exec(ww))) throw new Error("invalid format: " + ww);
      var Pw;
      return new SP({
        fill: Pw[1],
        align: Pw[2],
        sign: Pw[3],
        symbol: Pw[4],
        zero: Pw[5],
        width: Pw[6],
        comma: Pw[7],
        precision: Pw[8] && Pw[8].slice(1),
        trim: Pw[9],
        type: Pw[10]
      })
    }

    function SP(ww) {
      this.fill = void 0 === ww.fill ? " " : ww.fill + "", this.align = void 0 === ww.align ? ">" : ww.align + "", this.sign = void 0 === ww.sign ? "-" : ww.sign + "", this.symbol = void 0 === ww.symbol ? "" : ww.symbol + "", this.zero = !!ww.zero, this.width = void 0 === ww.width ? void 0 : +ww.width, this.comma = !!ww.comma, this.precision = void 0 === ww.precision ? void 0 : +ww.precision, this.trim = !!ww.trim, this.type = void 0 === ww.type ? "" : ww.type + ""
    }

    function iP(ww, Pw) {
      if (!isFinite(ww) || 0 === ww) return null;
      var Uw = (ww = Pw ? ww.toExponential(Pw - 1) : ww.toExponential()).indexOf("e"),
        Fw = ww.slice(0, Uw);
      return [Fw.length > 1 ? Fw[0] + Fw.slice(2) : Fw, +ww.slice(Uw + 1)]
    }

    function kP(ww) {
      return (ww = iP(Math.abs(ww))) ? ww[1] : NaN
    }

    function xP(ww, Pw) {
      var Uw = iP(ww, Pw);
      if (!Uw) return ww + "";
      var Fw = Uw[0],
        Dw = Uw[1];
      return Dw < 0 ? "0." + new Array(-Dw).join("0") + Fw : Fw.length > Dw + 1 ? Fw.slice(0, Dw + 1) + "." + Fw.slice(Dw + 1) : Fw + new Array(Dw - Fw.length + 2).join("0")
    }
    YP.prototype = SP.prototype, SP.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const GP = {
      "%": (ww, Pw) => (100 * ww).toFixed(Pw),
      b: ww => Math.round(ww).toString(2),
      c: ww => ww + "",
      d: function(ww) {
        return Math.abs(ww = Math.round(ww)) >= 1e21 ? ww.toLocaleString("en").replace(/,/g, "") : ww.toString(10)
      },
      e: (ww, Pw) => ww.toExponential(Pw),
      f: (ww, Pw) => ww.toFixed(Pw),
      g: (ww, Pw) => ww.toPrecision(Pw),
      o: ww => Math.round(ww).toString(8),
      p: (ww, Pw) => xP(100 * ww, Pw),
      r: xP,
      s: function(ww, Pw) {
        var Uw = iP(ww, Pw);
        if (!Uw) return fP = void 0, ww.toPrecision(Pw);
        var Fw = Uw[0],
          Dw = Uw[1],
          uw = Dw - (fP = 3 * Math.max(-8, Math.min(8, Math.floor(Dw / 3)))) + 1,
          jw = Fw.length;
        return uw === jw ? Fw : uw > jw ? Fw + new Array(uw - jw + 1).join("0") : uw > 0 ? Fw.slice(0, uw) + "." + Fw.slice(uw) : "0." + new Array(1 - uw).join("0") + iP(ww, Math.max(0, Pw + uw - 1))[0]
      },
      X: ww => Math.round(ww).toString(16).toUpperCase(),
      x: ww => Math.round(ww).toString(16)
    };

    function vP(ww) {
      return ww
    }
    var CP, yP, RP, OP = Array.prototype.map,
      cP = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function TP(ww) {
      var Pw, Uw, Fw = void 0 === ww.grouping || void 0 === ww.thousands ? vP : (Pw = OP.call(ww.grouping, Number), Uw = ww.thousands + "", function(ww, Fw) {
          for (var Dw = ww.length, uw = [], jw = 0, pw = Pw[0], ow = 0; Dw > 0 && pw > 0 && (ow + pw + 1 > Fw && (pw = Math.max(1, Fw - ow)), uw.push(ww.substring(Dw -= pw, Dw + pw)), !((ow += pw + 1) > Fw));) pw = Pw[jw = (jw + 1) % Pw.length];
          return uw.reverse().join(Uw)
        }),
        Dw = void 0 === ww.currency ? "" : ww.currency[0] + "",
        uw = void 0 === ww.currency ? "" : ww.currency[1] + "",
        jw = void 0 === ww.decimal ? "." : ww.decimal + "",
        pw = void 0 === ww.numerals ? vP : function(ww) {
          return function(Pw) {
            return Pw.replace(/[0-9]/g, (function(Pw) {
              return ww[+Pw]
            }))
          }
        }(OP.call(ww.numerals, String)),
        ow = void 0 === ww.percent ? "%" : ww.percent + "",
        Lw = void 0 === ww.minus ? "\u2212" : ww.minus + "",
        Kw = void 0 === ww.nan ? "NaN" : ww.nan + "";

      function tw(ww, Pw) {
        var Uw = (ww = YP(ww)).fill,
          tw = ww.align,
          ew = ww.sign,
          Qw = ww.symbol,
          hw = ww.zero,
          Ew = ww.width,
          Zw = ww.comma,
          gw = ww.precision,
          Ww = ww.trim,
          nw = ww.type;
        "n" === nw ? (Zw = !0, nw = "g") : GP[nw] || (void 0 === gw && (gw = 12), Ww = !0, nw = "g"), (hw || "0" === Uw && "=" === tw) && (hw = !0, Uw = "0", tw = "=");
        var sw = (Pw && void 0 !== Pw.prefix ? Pw.prefix : "") + ("$" === Qw ? Dw : "#" === Qw && /[boxX]/.test(nw) ? "0" + nw.toLowerCase() : ""),
          aw = ("$" === Qw ? uw : /[%p]/.test(nw) ? ow : "") + (Pw && void 0 !== Pw.suffix ? Pw.suffix : ""),
          Aw = GP[nw],
          lw = /[defgprs%]/.test(nw);

        function dw(ww) {
          var Pw, Dw, uw, ow = sw,
            Qw = aw;
          if ("c" === nw) Qw = Aw(ww) + Qw, ww = "";
          else {
            var dw = (ww = +ww) < 0 || 1 / ww < 0;
            if (ww = isNaN(ww) ? Kw : Aw(Math.abs(ww), gw), Ww && (ww = function(ww) {
                ww: for (var Pw, Uw = ww.length, Fw = 1, Dw = -1; Fw < Uw; ++Fw) switch (ww[Fw]) {
                  case ".":
                    Dw = Pw = Fw;
                    break;
                  case "0":
                    0 === Dw && (Dw = Fw), Pw = Fw;
                    break;
                  default:
                    if (!+ww[Fw]) break ww;
                    Dw > 0 && (Dw = 0)
                }
                return Dw > 0 ? ww.slice(0, Dw) + ww.slice(Pw + 1) : ww
              }(ww)), dw && 0 === +ww && "+" !== ew && (dw = !1), ow = (dw ? "(" === ew ? ew : Lw : "-" === ew || "(" === ew ? "" : ew) + ow, Qw = ("s" !== nw || isNaN(ww) || void 0 === fP ? "" : cP[8 + fP / 3]) + Qw + (dw && "(" === ew ? ")" : ""), lw)
              for (Pw = -1, Dw = ww.length; ++Pw < Dw;)
                if (48 > (uw = ww.charCodeAt(Pw)) || uw > 57) {
                  Qw = (46 === uw ? jw + ww.slice(Pw + 1) : ww.slice(Pw)) + Qw, ww = ww.slice(0, Pw);
                  break
                }
          }
          Zw && !hw && (ww = Fw(ww, 1 / 0));
          var Hw = ow.length + ww.length + Qw.length,
            qw = Hw < Ew ? new Array(Ew - Hw + 1).join(Uw) : "";
          switch (Zw && hw && (ww = Fw(qw + ww, qw.length ? Ew - Qw.length : 1 / 0), qw = ""), tw) {
            case "<":
              ww = ow + ww + Qw + qw;
              break;
            case "=":
              ww = ow + qw + ww + Qw;
              break;
            case "^":
              ww = qw.slice(0, Hw = qw.length >> 1) + ow + ww + Qw + qw.slice(Hw);
              break;
            default:
              ww = qw + ow + ww + Qw
          }
          return pw(ww)
        }
        return gw = void 0 === gw ? 6 : /[gprs]/.test(nw) ? Math.max(1, Math.min(21, gw)) : Math.max(0, Math.min(20, gw)), dw.toString = function() {
          return ww + ""
        }, dw
      }
      return {
        format: tw,
        formatPrefix: function(ww, Pw) {
          var Uw = 3 * Math.max(-8, Math.min(8, Math.floor(kP(Pw) / 3))),
            Fw = Math.pow(10, -Uw),
            Dw = tw(((ww = YP(ww)).type = "f", ww), {
              suffix: cP[8 + Uw / 3]
            });
          return function(ww) {
            return Dw(Fw * ww)
          }
        }
      }
    }

    function JP(ww, Pw, Uw, Fw) {
      var Dw, uw = tw(ww, Pw, Uw);
      switch ((Fw = YP(null == Fw ? ",f" : Fw)).type) {
        case "s":
          var jw = Math.max(Math.abs(ww), Math.abs(Pw));
          return null != Fw.precision || isNaN(Dw = function(ww, Pw) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(kP(Pw) / 3))) - kP(Math.abs(ww)))
          }(uw, jw)) || (Fw.precision = Dw), RP(Fw, jw);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != Fw.precision || isNaN(Dw = function(ww, Pw) {
            return ww = Math.abs(ww), Pw = Math.abs(Pw) - ww, Math.max(0, kP(Pw) - kP(ww)) + 1
          }(uw, Math.max(Math.abs(ww), Math.abs(Pw)))) || (Fw.precision = Dw - ("e" === Fw.type));
          break;
        case "f":
        case "%":
          null != Fw.precision || isNaN(Dw = function(ww) {
            return Math.max(0, -kP(Math.abs(ww)))
          }(uw)) || (Fw.precision = Dw - 2 * ("%" === Fw.type))
      }
      return yP(Fw)
    }

    function VP(ww) {
      var Pw = ww.domain;
      return ww.ticks = function(ww) {
        var Uw = Pw();
        return Lw(Uw[0], Uw[Uw.length - 1], null == ww ? 10 : ww)
      }, ww.tickFormat = function(ww, Uw) {
        var Fw = Pw();
        return JP(Fw[0], Fw[Fw.length - 1], null == ww ? 10 : ww, Uw)
      }, ww.nice = function(Uw) {
        null == Uw && (Uw = 10);
        var Fw, Dw, uw = Pw(),
          jw = 0,
          pw = uw.length - 1,
          ow = uw[jw],
          Lw = uw[pw],
          tw = 10;
        for (Lw < ow && (Dw = ow, ow = Lw, Lw = Dw, Dw = jw, jw = pw, pw = Dw); tw-- > 0;) {
          if ((Dw = Kw(ow, Lw, Uw)) === Fw) return uw[jw] = ow, uw[pw] = Lw, Pw(uw);
          if (Dw > 0) ow = Math.floor(ow / Dw) * Dw, Lw = Math.ceil(Lw / Dw) * Dw;
          else {
            if (!(Dw < 0)) break;
            ow = Math.ceil(ow * Dw) / Dw, Lw = Math.floor(Lw * Dw) / Dw
          }
          Fw = Dw
        }
        return ww
      }, ww
    }

    function rP() {
      var ww = mP();
      return ww.copy = function() {
        return qP(ww, rP())
      }, BP.e.apply(ww, arguments), VP(ww)
    }

    function IP(ww) {
      var Pw;

      function Uw(ww) {
        return null == ww || isNaN(ww = +ww) ? Pw : ww
      }
      return Uw.invert = Uw, Uw.domain = Uw.range = function(Pw) {
        return arguments.length ? (ww = Array.from(Pw, sP), Uw) : ww.slice()
      }, Uw.unknown = function(ww) {
        return arguments.length ? (Pw = ww, Uw) : Pw
      }, Uw.copy = function() {
        return IP(ww).unknown(Pw)
      }, ww = arguments.length ? Array.from(ww, sP) : [0, 1], VP(Uw)
    }

    function XP(ww, Pw) {
      var Uw, Fw = 0,
        Dw = (ww = ww.slice()).length - 1,
        uw = ww[Fw],
        jw = ww[Dw];
      return jw < uw && (Uw = Fw, Fw = Dw, Dw = Uw, Uw = uw, uw = jw, jw = Uw), ww[Fw] = Pw.floor(uw), ww[Dw] = Pw.ceil(jw), ww
    }

    function NP(ww) {
      return Math.log(ww)
    }

    function bP(ww) {
      return Math.exp(ww)
    }

    function wU(ww) {
      return -Math.log(-ww)
    }

    function PU(ww) {
      return -Math.exp(-ww)
    }

    function UU(ww) {
      return isFinite(ww) ? +("1e" + ww) : ww < 0 ? 0 : ww
    }

    function FU(ww) {
      return (Pw, Uw) => -ww(-Pw, Uw)
    }

    function DU(ww) {
      const Pw = ww(NP, bP),
        Uw = Pw.domain;
      let Fw, Dw, uw = 10;

      function jw() {
        return Fw = function(ww) {
          return ww === Math.E ? Math.log : 10 === ww && Math.log10 || 2 === ww && Math.log2 || (ww = Math.log(ww), Pw => Math.log(Pw) / ww)
        }(uw), Dw = function(ww) {
          return 10 === ww ? UU : ww === Math.E ? Math.exp : Pw => Math.pow(ww, Pw)
        }(uw), Uw()[0] < 0 ? (Fw = FU(Fw), Dw = FU(Dw), ww(wU, PU)) : ww(NP, bP), Pw
      }
      return Pw.base = function(ww) {
        return arguments.length ? (uw = +ww, jw()) : uw
      }, Pw.domain = function(ww) {
        return arguments.length ? (Uw(ww), jw()) : Uw()
      }, Pw.ticks = ww => {
        const Pw = Uw();
        let jw = Pw[0],
          pw = Pw[Pw.length - 1];
        const ow = pw < jw;
        ow && ([jw, pw] = [pw, jw]);
        let Kw, tw, ew = Fw(jw),
          Qw = Fw(pw);
        const hw = null == ww ? 10 : +ww;
        let Ew = [];
        if (!(uw % 1) && Qw - ew < hw) {
          if (ew = Math.floor(ew), Qw = Math.ceil(Qw), jw > 0) {
            for (; ew <= Qw; ++ew)
              for (Kw = 1; Kw < uw; ++Kw)
                if (tw = ew < 0 ? Kw / Dw(-ew) : Kw * Dw(ew), !(tw < jw)) {
                  if (tw > pw) break;
                  Ew.push(tw)
                }
          } else
            for (; ew <= Qw; ++ew)
              for (Kw = uw - 1; Kw >= 1; --Kw)
                if (tw = ew > 0 ? Kw / Dw(-ew) : Kw * Dw(ew), !(tw < jw)) {
                  if (tw > pw) break;
                  Ew.push(tw)
                } 2 * Ew.length < hw && (Ew = Lw(jw, pw, hw))
        } else Ew = Lw(ew, Qw, Math.min(Qw - ew, hw)).map(Dw);
        return ow ? Ew.reverse() : Ew
      }, Pw.tickFormat = (ww, Uw) => {
        if (null == ww && (ww = 10), null == Uw && (Uw = 10 === uw ? "s" : ","), "function" !== typeof Uw && (uw % 1 || null != (Uw = YP(Uw)).precision || (Uw.trim = !0), Uw = yP(Uw)), ww === 1 / 0) return Uw;
        const jw = Math.max(1, uw * ww / Pw.ticks().length);
        return ww => {
          let Pw = ww / Dw(Math.round(Fw(ww)));
          return Pw * uw < uw - .5 && (Pw *= uw), Pw <= jw ? Uw(ww) : ""
        }
      }, Pw.nice = () => Uw(XP(Uw(), {
        floor: ww => Dw(Math.floor(Fw(ww))),
        ceil: ww => Dw(Math.ceil(Fw(ww)))
      })), Pw
    }

    function uU() {
      const ww = DU(MP()).domain([1, 10]);
      return ww.copy = () => qP(ww, uU()).base(ww.base()), BP.e.apply(ww, arguments), ww
    }

    function jU(ww) {
      return function(Pw) {
        return Math.sign(Pw) * Math.log1p(Math.abs(Pw / ww))
      }
    }

    function pU(ww) {
      return function(Pw) {
        return Math.sign(Pw) * Math.expm1(Math.abs(Pw)) * ww
      }
    }

    function oU(ww) {
      var Pw = 1,
        Uw = ww(jU(Pw), pU(Pw));
      return Uw.constant = function(Uw) {
        return arguments.length ? ww(jU(Pw = +Uw), pU(Pw)) : Pw
      }, VP(Uw)
    }

    function LU() {
      var ww = oU(MP());
      return ww.copy = function() {
        return qP(ww, LU()).constant(ww.constant())
      }, BP.e.apply(ww, arguments)
    }
    CP = TP({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), yP = CP.format, RP = CP.formatPrefix;
    var KU = Uw(9075);

    function tU(ww) {
      return function(Pw) {
        return Pw < 0 ? -Math.pow(-Pw, ww) : Math.pow(Pw, ww)
      }
    }

    function eU(ww) {
      return ww < 0 ? -Math.sqrt(-ww) : Math.sqrt(ww)
    }

    function QU(ww) {
      return ww < 0 ? -ww * ww : ww * ww
    }

    function hU(ww) {
      var Pw = ww(AP, AP),
        Uw = 1;
      return Pw.exponent = function(Pw) {
        return arguments.length ? 1 === (Uw = +Pw) ? ww(AP, AP) : .5 === Uw ? ww(eU, QU) : ww(tU(Uw), tU(1 / Uw)) : Uw
      }, VP(Pw)
    }

    function EU() {
      var ww = hU(MP());
      return ww.copy = function() {
        return qP(ww, EU()).exponent(ww.exponent())
      }, BP.e.apply(ww, arguments), ww
    }

    function ZU() {
      return EU.apply(null, arguments).exponent(.5)
    }

    function gU(ww) {
      return Math.sign(ww) * ww * ww
    }

    function WU() {
      var ww, Pw = mP(),
        Uw = [0, 1],
        Fw = !1;

      function Dw(Uw) {
        var Dw = function(ww) {
          return Math.sign(ww) * Math.sqrt(Math.abs(ww))
        }(Pw(Uw));
        return isNaN(Dw) ? ww : Fw ? Math.round(Dw) : Dw
      }
      return Dw.invert = function(ww) {
        return Pw.invert(gU(ww))
      }, Dw.domain = function(ww) {
        return arguments.length ? (Pw.domain(ww), Dw) : Pw.domain()
      }, Dw.range = function(ww) {
        return arguments.length ? (Pw.range((Uw = Array.from(ww, sP)).map(gU)), Dw) : Uw.slice()
      }, Dw.rangeRound = function(ww) {
        return Dw.range(ww).round(!0)
      }, Dw.round = function(ww) {
        return arguments.length ? (Fw = !!ww, Dw) : Fw
      }, Dw.clamp = function(ww) {
        return arguments.length ? (Pw.clamp(ww), Dw) : Pw.clamp()
      }, Dw.unknown = function(Pw) {
        return arguments.length ? (ww = Pw, Dw) : ww
      }, Dw.copy = function() {
        return WU(Pw.domain(), Uw).round(Fw).clamp(Pw.clamp()).unknown(ww)
      }, BP.e.apply(Dw, arguments), VP(Dw)
    }

    function nU(ww, Pw) {
      let Uw;
      if (void 0 === Pw)
        for (const Fw of ww) null != Fw && (Uw < Fw || void 0 === Uw && Fw >= Fw) && (Uw = Fw);
      else {
        let Fw = -1;
        for (let Dw of ww) null != (Dw = Pw(Dw, ++Fw, ww)) && (Uw < Dw || void 0 === Uw && Dw >= Dw) && (Uw = Dw)
      }
      return Uw
    }

    function sU(ww, Pw) {
      let Uw;
      if (void 0 === Pw)
        for (const Fw of ww) null != Fw && (Uw > Fw || void 0 === Uw && Fw >= Fw) && (Uw = Fw);
      else {
        let Fw = -1;
        for (let Dw of ww) null != (Dw = Pw(Dw, ++Fw, ww)) && (Uw > Dw || void 0 === Uw && Dw >= Dw) && (Uw = Dw)
      }
      return Uw
    }

    function aU() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ew;
      if (ww === ew) return AU;
      if ("function" !== typeof ww) throw new TypeError("compare is not a function");
      return (Pw, Uw) => {
        const Fw = ww(Pw, Uw);
        return Fw || 0 === Fw ? Fw : (0 === ww(Uw, Uw)) - (0 === ww(Pw, Pw))
      }
    }

    function AU(ww, Pw) {
      return (null == ww || !(ww >= ww)) - (null == Pw || !(Pw >= Pw)) || (ww < Pw ? -1 : ww > Pw ? 1 : 0)
    }

    function lU(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        Dw = arguments.length > 4 ? arguments[4] : void 0;
      if (Pw = Math.floor(Pw), Uw = Math.floor(Math.max(0, Uw)), Fw = Math.floor(Math.min(ww.length - 1, Fw)), !(Uw <= Pw && Pw <= Fw)) return ww;
      for (Dw = void 0 === Dw ? AU : aU(Dw); Fw > Uw;) {
        if (Fw - Uw > 600) {
          const uw = Fw - Uw + 1,
            jw = Pw - Uw + 1,
            pw = Math.log(uw),
            ow = .5 * Math.exp(2 * pw / 3),
            Lw = .5 * Math.sqrt(pw * ow * (uw - ow) / uw) * (jw - uw / 2 < 0 ? -1 : 1);
          lU(ww, Pw, Math.max(Uw, Math.floor(Pw - jw * ow / uw + Lw)), Math.min(Fw, Math.floor(Pw + (uw - jw) * ow / uw + Lw)), Dw)
        }
        const uw = ww[Pw];
        let jw = Uw,
          pw = Fw;
        for (dU(ww, Uw, Pw), Dw(ww[Fw], uw) > 0 && dU(ww, Uw, Fw); jw < pw;) {
          for (dU(ww, jw, pw), ++jw, --pw; Dw(ww[jw], uw) < 0;) ++jw;
          for (; Dw(ww[pw], uw) > 0;) --pw
        }
        0 === Dw(ww[Uw], uw) ? dU(ww, Uw, pw) : (++pw, dU(ww, pw, Fw)), pw <= Pw && (Uw = pw + 1), Pw <= pw && (Fw = pw - 1)
      }
      return ww
    }

    function dU(ww, Pw, Uw) {
      const Fw = ww[Pw];
      ww[Pw] = ww[Uw], ww[Uw] = Fw
    }

    function HU(ww, Pw, Uw) {
      if (ww = Float64Array.from(function*(ww, Pw) {
          if (void 0 === Pw)
            for (let Uw of ww) null != Uw && (Uw = +Uw) >= Uw && (yield Uw);
          else {
            let Uw = -1;
            for (let Fw of ww) null != (Fw = Pw(Fw, ++Uw, ww)) && (Fw = +Fw) >= Fw && (yield Fw)
          }
        }(ww, Uw)), (Fw = ww.length) && !isNaN(Pw = +Pw)) {
        if (Pw <= 0 || Fw < 2) return sU(ww);
        if (Pw >= 1) return nU(ww);
        var Fw, Dw = (Fw - 1) * Pw,
          uw = Math.floor(Dw),
          jw = nU(lU(ww, uw).subarray(0, uw + 1));
        return jw + (sU(ww.subarray(uw + 1)) - jw) * (Dw - uw)
      }
    }

    function qU(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zw;
      if ((Fw = ww.length) && !isNaN(Pw = +Pw)) {
        if (Pw <= 0 || Fw < 2) return +Uw(ww[0], 0, ww);
        if (Pw >= 1) return +Uw(ww[Fw - 1], Fw - 1, ww);
        var Fw, Dw = (Fw - 1) * Pw,
          uw = Math.floor(Dw),
          jw = +Uw(ww[uw], uw, ww);
        return jw + (+Uw(ww[uw + 1], uw + 1, ww) - jw) * (Dw - uw)
      }
    }

    function MU() {
      var ww, Pw = [],
        Uw = [],
        Fw = [];

      function Dw() {
        var ww = 0,
          Dw = Math.max(1, Uw.length);
        for (Fw = new Array(Dw - 1); ++ww < Dw;) Fw[ww - 1] = qU(Pw, ww / Dw);
        return uw
      }

      function uw(Pw) {
        return null == Pw || isNaN(Pw = +Pw) ? ww : Uw[nw(Fw, Pw)]
      }
      return uw.invertExtent = function(ww) {
        var Dw = Uw.indexOf(ww);
        return Dw < 0 ? [NaN, NaN] : [Dw > 0 ? Fw[Dw - 1] : Pw[0], Dw < Fw.length ? Fw[Dw] : Pw[Pw.length - 1]]
      }, uw.domain = function(ww) {
        if (!arguments.length) return Pw.slice();
        Pw = [];
        for (let Uw of ww) null == Uw || isNaN(Uw = +Uw) || Pw.push(Uw);
        return Pw.sort(ew), Dw()
      }, uw.range = function(ww) {
        return arguments.length ? (Uw = Array.from(ww), Dw()) : Uw.slice()
      }, uw.unknown = function(Pw) {
        return arguments.length ? (ww = Pw, uw) : ww
      }, uw.quantiles = function() {
        return Fw.slice()
      }, uw.copy = function() {
        return MU().domain(Pw).range(Uw).unknown(ww)
      }, BP.e.apply(uw, arguments)
    }

    function mU() {
      var ww, Pw = 0,
        Uw = 1,
        Fw = 1,
        Dw = [.5],
        uw = [0, 1];

      function jw(Pw) {
        return null != Pw && Pw <= Pw ? uw[nw(Dw, Pw, 0, Fw)] : ww
      }

      function pw() {
        var ww = -1;
        for (Dw = new Array(Fw); ++ww < Fw;) Dw[ww] = ((ww + 1) * Uw - (ww - Fw) * Pw) / (Fw + 1);
        return jw
      }
      return jw.domain = function(ww) {
        return arguments.length ? ([Pw, Uw] = ww, Pw = +Pw, Uw = +Uw, pw()) : [Pw, Uw]
      }, jw.range = function(ww) {
        return arguments.length ? (Fw = (uw = Array.from(ww)).length - 1, pw()) : uw.slice()
      }, jw.invertExtent = function(ww) {
        var jw = uw.indexOf(ww);
        return jw < 0 ? [NaN, NaN] : jw < 1 ? [Pw, Dw[0]] : jw >= Fw ? [Dw[Fw - 1], Uw] : [Dw[jw - 1], Dw[jw]]
      }, jw.unknown = function(Pw) {
        return arguments.length ? (ww = Pw, jw) : jw
      }, jw.thresholds = function() {
        return Dw.slice()
      }, jw.copy = function() {
        return mU().domain([Pw, Uw]).range(uw).unknown(ww)
      }, BP.e.apply(VP(jw), arguments)
    }

    function fU() {
      var ww, Pw = [.5],
        Uw = [0, 1],
        Fw = 1;

      function Dw(Dw) {
        return null != Dw && Dw <= Dw ? Uw[nw(Pw, Dw, 0, Fw)] : ww
      }
      return Dw.domain = function(ww) {
        return arguments.length ? (Pw = Array.from(ww), Fw = Math.min(Pw.length, Uw.length - 1), Dw) : Pw.slice()
      }, Dw.range = function(ww) {
        return arguments.length ? (Uw = Array.from(ww), Fw = Math.min(Pw.length, Uw.length - 1), Dw) : Uw.slice()
      }, Dw.invertExtent = function(ww) {
        var Fw = Uw.indexOf(ww);
        return [Pw[Fw - 1], Pw[Fw]]
      }, Dw.unknown = function(Pw) {
        return arguments.length ? (ww = Pw, Dw) : ww
      }, Dw.copy = function() {
        return fU().domain(Pw).range(Uw).unknown(ww)
      }, BP.e.apply(Dw, arguments)
    }
    const BU = 1e3,
      zU = 6e4,
      YU = 36e5,
      SU = 864e5,
      iU = 6048e5,
      kU = 2592e6,
      xU = 31536e6,
      GU = new Date,
      vU = new Date;

    function CU(ww, Pw, Uw, Fw) {
      function Dw(Pw) {
        return ww(Pw = 0 === arguments.length ? new Date : new Date(+Pw)), Pw
      }
      return Dw.floor = Pw => (ww(Pw = new Date(+Pw)), Pw), Dw.ceil = Uw => (ww(Uw = new Date(Uw - 1)), Pw(Uw, 1), ww(Uw), Uw), Dw.round = ww => {
        const Pw = Dw(ww),
          Uw = Dw.ceil(ww);
        return ww - Pw < Uw - ww ? Pw : Uw
      }, Dw.offset = (ww, Uw) => (Pw(ww = new Date(+ww), null == Uw ? 1 : Math.floor(Uw)), ww), Dw.range = (Uw, Fw, uw) => {
        const jw = [];
        if (Uw = Dw.ceil(Uw), uw = null == uw ? 1 : Math.floor(uw), !(Uw < Fw) || !(uw > 0)) return jw;
        let pw;
        do {
          jw.push(pw = new Date(+Uw)), Pw(Uw, uw), ww(Uw)
        } while (pw < Uw && Uw < Fw);
        return jw
      }, Dw.filter = Uw => CU((Pw => {
        if (Pw >= Pw)
          for (; ww(Pw), !Uw(Pw);) Pw.setTime(Pw - 1)
      }), ((ww, Fw) => {
        if (ww >= ww)
          if (Fw < 0)
            for (; ++Fw <= 0;)
              for (; Pw(ww, -1), !Uw(ww););
          else
            for (; --Fw >= 0;)
              for (; Pw(ww, 1), !Uw(ww););
      })), Uw && (Dw.count = (Pw, Fw) => (GU.setTime(+Pw), vU.setTime(+Fw), ww(GU), ww(vU), Math.floor(Uw(GU, vU))), Dw.every = ww => (ww = Math.floor(ww), isFinite(ww) && ww > 0 ? ww > 1 ? Dw.filter(Fw ? Pw => Fw(Pw) % ww === 0 : Pw => Dw.count(0, Pw) % ww === 0) : Dw : null)), Dw
    }
    const yU = CU((() => {}), ((ww, Pw) => {
      ww.setTime(+ww + Pw)
    }), ((ww, Pw) => Pw - ww));
    yU.every = ww => (ww = Math.floor(ww), isFinite(ww) && ww > 0 ? ww > 1 ? CU((Pw => {
      Pw.setTime(Math.floor(Pw / ww) * ww)
    }), ((Pw, Uw) => {
      Pw.setTime(+Pw + Uw * ww)
    }), ((Pw, Uw) => (Uw - Pw) / ww)) : yU : null);
    yU.range;
    const RU = CU((ww => {
        ww.setTime(ww - ww.getMilliseconds())
      }), ((ww, Pw) => {
        ww.setTime(+ww + Pw * BU)
      }), ((ww, Pw) => (Pw - ww) / BU), (ww => ww.getUTCSeconds())),
      OU = (RU.range, CU((ww => {
        ww.setTime(ww - ww.getMilliseconds() - ww.getSeconds() * BU)
      }), ((ww, Pw) => {
        ww.setTime(+ww + Pw * zU)
      }), ((ww, Pw) => (Pw - ww) / zU), (ww => ww.getMinutes()))),
      cU = (OU.range, CU((ww => {
        ww.setUTCSeconds(0, 0)
      }), ((ww, Pw) => {
        ww.setTime(+ww + Pw * zU)
      }), ((ww, Pw) => (Pw - ww) / zU), (ww => ww.getUTCMinutes()))),
      TU = (cU.range, CU((ww => {
        ww.setTime(ww - ww.getMilliseconds() - ww.getSeconds() * BU - ww.getMinutes() * zU)
      }), ((ww, Pw) => {
        ww.setTime(+ww + Pw * YU)
      }), ((ww, Pw) => (Pw - ww) / YU), (ww => ww.getHours()))),
      JU = (TU.range, CU((ww => {
        ww.setUTCMinutes(0, 0, 0)
      }), ((ww, Pw) => {
        ww.setTime(+ww + Pw * YU)
      }), ((ww, Pw) => (Pw - ww) / YU), (ww => ww.getUTCHours()))),
      VU = (JU.range, CU((ww => ww.setHours(0, 0, 0, 0)), ((ww, Pw) => ww.setDate(ww.getDate() + Pw)), ((ww, Pw) => (Pw - ww - (Pw.getTimezoneOffset() - ww.getTimezoneOffset()) * zU) / SU), (ww => ww.getDate() - 1))),
      rU = (VU.range, CU((ww => {
        ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setUTCDate(ww.getUTCDate() + Pw)
      }), ((ww, Pw) => (Pw - ww) / SU), (ww => ww.getUTCDate() - 1))),
      IU = (rU.range, CU((ww => {
        ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setUTCDate(ww.getUTCDate() + Pw)
      }), ((ww, Pw) => (Pw - ww) / SU), (ww => Math.floor(ww / SU))));
    IU.range;

    function XU(ww) {
      return CU((Pw => {
        Pw.setDate(Pw.getDate() - (Pw.getDay() + 7 - ww) % 7), Pw.setHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setDate(ww.getDate() + 7 * Pw)
      }), ((ww, Pw) => (Pw - ww - (Pw.getTimezoneOffset() - ww.getTimezoneOffset()) * zU) / iU))
    }
    const NU = XU(0),
      bU = XU(1),
      wF = XU(2),
      PF = XU(3),
      UF = XU(4),
      FF = XU(5),
      DF = XU(6);
    NU.range, bU.range, wF.range, PF.range, UF.range, FF.range, DF.range;

    function uF(ww) {
      return CU((Pw => {
        Pw.setUTCDate(Pw.getUTCDate() - (Pw.getUTCDay() + 7 - ww) % 7), Pw.setUTCHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setUTCDate(ww.getUTCDate() + 7 * Pw)
      }), ((ww, Pw) => (Pw - ww) / iU))
    }
    const jF = uF(0),
      pF = uF(1),
      oF = uF(2),
      LF = uF(3),
      KF = uF(4),
      tF = uF(5),
      eF = uF(6),
      QF = (jF.range, pF.range, oF.range, LF.range, KF.range, tF.range, eF.range, CU((ww => {
        ww.setDate(1), ww.setHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setMonth(ww.getMonth() + Pw)
      }), ((ww, Pw) => Pw.getMonth() - ww.getMonth() + 12 * (Pw.getFullYear() - ww.getFullYear())), (ww => ww.getMonth()))),
      hF = (QF.range, CU((ww => {
        ww.setUTCDate(1), ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setUTCMonth(ww.getUTCMonth() + Pw)
      }), ((ww, Pw) => Pw.getUTCMonth() - ww.getUTCMonth() + 12 * (Pw.getUTCFullYear() - ww.getUTCFullYear())), (ww => ww.getUTCMonth()))),
      EF = (hF.range, CU((ww => {
        ww.setMonth(0, 1), ww.setHours(0, 0, 0, 0)
      }), ((ww, Pw) => {
        ww.setFullYear(ww.getFullYear() + Pw)
      }), ((ww, Pw) => Pw.getFullYear() - ww.getFullYear()), (ww => ww.getFullYear())));
    EF.every = ww => isFinite(ww = Math.floor(ww)) && ww > 0 ? CU((Pw => {
      Pw.setFullYear(Math.floor(Pw.getFullYear() / ww) * ww), Pw.setMonth(0, 1), Pw.setHours(0, 0, 0, 0)
    }), ((Pw, Uw) => {
      Pw.setFullYear(Pw.getFullYear() + Uw * ww)
    })) : null;
    EF.range;
    const ZF = CU((ww => {
      ww.setUTCMonth(0, 1), ww.setUTCHours(0, 0, 0, 0)
    }), ((ww, Pw) => {
      ww.setUTCFullYear(ww.getUTCFullYear() + Pw)
    }), ((ww, Pw) => Pw.getUTCFullYear() - ww.getUTCFullYear()), (ww => ww.getUTCFullYear()));
    ZF.every = ww => isFinite(ww = Math.floor(ww)) && ww > 0 ? CU((Pw => {
      Pw.setUTCFullYear(Math.floor(Pw.getUTCFullYear() / ww) * ww), Pw.setUTCMonth(0, 1), Pw.setUTCHours(0, 0, 0, 0)
    }), ((Pw, Uw) => {
      Pw.setUTCFullYear(Pw.getUTCFullYear() + Uw * ww)
    })) : null;
    ZF.range;

    function gF(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = [
        [RU, 1, BU],
        [RU, 5, 5e3],
        [RU, 15, 15e3],
        [RU, 30, 3e4],
        [uw, 1, zU],
        [uw, 5, 3e5],
        [uw, 15, 9e5],
        [uw, 30, 18e5],
        [Dw, 1, YU],
        [Dw, 3, 108e5],
        [Dw, 6, 216e5],
        [Dw, 12, 432e5],
        [Fw, 1, SU],
        [Fw, 2, 1728e5],
        [Uw, 1, iU],
        [Pw, 1, kU],
        [Pw, 3, 7776e6],
        [ww, 1, xU]
      ];

      function pw(Pw, Uw, Fw) {
        const Dw = Math.abs(Uw - Pw) / Fw,
          uw = hw((ww => {
            let [, , Pw] = ww;
            return Pw
          })).right(jw, Dw);
        if (uw === jw.length) return ww.every(tw(Pw / xU, Uw / xU, Fw));
        if (0 === uw) return yU.every(Math.max(tw(Pw, Uw, Fw), 1));
        const [pw, ow] = jw[Dw / jw[uw - 1][2] < jw[uw][2] / Dw ? uw - 1 : uw];
        return pw.every(ow)
      }
      return [function(ww, Pw, Uw) {
        const Fw = Pw < ww;
        Fw && ([ww, Pw] = [Pw, ww]);
        const Dw = Uw && "function" === typeof Uw.range ? Uw : pw(ww, Pw, Uw),
          uw = Dw ? Dw.range(ww, +Pw + 1) : [];
        return Fw ? uw.reverse() : uw
      }, pw]
    }
    const [WF, nF] = gF(ZF, hF, jF, IU, JU, cU), [sF, aF] = gF(EF, QF, NU, VU, TU, OU);

    function AF(ww) {
      if (0 <= ww.y && ww.y < 100) {
        var Pw = new Date(-1, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L);
        return Pw.setFullYear(ww.y), Pw
      }
      return new Date(ww.y, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L)
    }

    function lF(ww) {
      if (0 <= ww.y && ww.y < 100) {
        var Pw = new Date(Date.UTC(-1, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L));
        return Pw.setUTCFullYear(ww.y), Pw
      }
      return new Date(Date.UTC(ww.y, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L))
    }

    function dF(ww, Pw, Uw) {
      return {
        y: ww,
        m: Pw,
        d: Uw,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var HF, qF, MF, mF = {
        "-": "",
        _: " ",
        0: "0"
      },
      fF = /^\s*\d+/,
      BF = /^%/,
      zF = /[\\^$*+?|[\]().{}]/g;

    function YF(ww, Pw, Uw) {
      var Fw = ww < 0 ? "-" : "",
        Dw = (Fw ? -ww : ww) + "",
        uw = Dw.length;
      return Fw + (uw < Uw ? new Array(Uw - uw + 1).join(Pw) + Dw : Dw)
    }

    function SF(ww) {
      return ww.replace(zF, "\\$&")
    }

    function iF(ww) {
      return new RegExp("^(?:" + ww.map(SF).join("|") + ")", "i")
    }

    function kF(ww) {
      return new Map(ww.map(((ww, Pw) => [ww.toLowerCase(), Pw])))
    }

    function xF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 1));
      return Fw ? (ww.w = +Fw[0], Uw + Fw[0].length) : -1
    }

    function GF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 1));
      return Fw ? (ww.u = +Fw[0], Uw + Fw[0].length) : -1
    }

    function vF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.U = +Fw[0], Uw + Fw[0].length) : -1
    }

    function CF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.V = +Fw[0], Uw + Fw[0].length) : -1
    }

    function yF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.W = +Fw[0], Uw + Fw[0].length) : -1
    }

    function RF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 4));
      return Fw ? (ww.y = +Fw[0], Uw + Fw[0].length) : -1
    }

    function OF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.y = +Fw[0] + (+Fw[0] > 68 ? 1900 : 2e3), Uw + Fw[0].length) : -1
    }

    function cF(ww, Pw, Uw) {
      var Fw = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(Pw.slice(Uw, Uw + 6));
      return Fw ? (ww.Z = Fw[1] ? 0 : -(Fw[2] + (Fw[3] || "00")), Uw + Fw[0].length) : -1
    }

    function TF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 1));
      return Fw ? (ww.q = 3 * Fw[0] - 3, Uw + Fw[0].length) : -1
    }

    function JF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.m = Fw[0] - 1, Uw + Fw[0].length) : -1
    }

    function VF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.d = +Fw[0], Uw + Fw[0].length) : -1
    }

    function rF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 3));
      return Fw ? (ww.m = 0, ww.d = +Fw[0], Uw + Fw[0].length) : -1
    }

    function IF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.H = +Fw[0], Uw + Fw[0].length) : -1
    }

    function XF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.M = +Fw[0], Uw + Fw[0].length) : -1
    }

    function NF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 2));
      return Fw ? (ww.S = +Fw[0], Uw + Fw[0].length) : -1
    }

    function bF(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 3));
      return Fw ? (ww.L = +Fw[0], Uw + Fw[0].length) : -1
    }

    function wD(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw, Uw + 6));
      return Fw ? (ww.L = Math.floor(Fw[0] / 1e3), Uw + Fw[0].length) : -1
    }

    function PD(ww, Pw, Uw) {
      var Fw = BF.exec(Pw.slice(Uw, Uw + 1));
      return Fw ? Uw + Fw[0].length : -1
    }

    function UD(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw));
      return Fw ? (ww.Q = +Fw[0], Uw + Fw[0].length) : -1
    }

    function FD(ww, Pw, Uw) {
      var Fw = fF.exec(Pw.slice(Uw));
      return Fw ? (ww.s = +Fw[0], Uw + Fw[0].length) : -1
    }

    function DD(ww, Pw) {
      return YF(ww.getDate(), Pw, 2)
    }

    function uD(ww, Pw) {
      return YF(ww.getHours(), Pw, 2)
    }

    function jD(ww, Pw) {
      return YF(ww.getHours() % 12 || 12, Pw, 2)
    }

    function pD(ww, Pw) {
      return YF(1 + VU.count(EF(ww), ww), Pw, 3)
    }

    function oD(ww, Pw) {
      return YF(ww.getMilliseconds(), Pw, 3)
    }

    function LD(ww, Pw) {
      return oD(ww, Pw) + "000"
    }

    function KD(ww, Pw) {
      return YF(ww.getMonth() + 1, Pw, 2)
    }

    function tD(ww, Pw) {
      return YF(ww.getMinutes(), Pw, 2)
    }

    function eD(ww, Pw) {
      return YF(ww.getSeconds(), Pw, 2)
    }

    function QD(ww) {
      var Pw = ww.getDay();
      return 0 === Pw ? 7 : Pw
    }

    function hD(ww, Pw) {
      return YF(NU.count(EF(ww) - 1, ww), Pw, 2)
    }

    function ED(ww) {
      var Pw = ww.getDay();
      return Pw >= 4 || 0 === Pw ? UF(ww) : UF.ceil(ww)
    }

    function ZD(ww, Pw) {
      return ww = ED(ww), YF(UF.count(EF(ww), ww) + (4 === EF(ww).getDay()), Pw, 2)
    }

    function gD(ww) {
      return ww.getDay()
    }

    function WD(ww, Pw) {
      return YF(bU.count(EF(ww) - 1, ww), Pw, 2)
    }

    function nD(ww, Pw) {
      return YF(ww.getFullYear() % 100, Pw, 2)
    }

    function sD(ww, Pw) {
      return YF((ww = ED(ww)).getFullYear() % 100, Pw, 2)
    }

    function aD(ww, Pw) {
      return YF(ww.getFullYear() % 1e4, Pw, 4)
    }

    function AD(ww, Pw) {
      var Uw = ww.getDay();
      return YF((ww = Uw >= 4 || 0 === Uw ? UF(ww) : UF.ceil(ww)).getFullYear() % 1e4, Pw, 4)
    }

    function lD(ww) {
      var Pw = ww.getTimezoneOffset();
      return (Pw > 0 ? "-" : (Pw *= -1, "+")) + YF(Pw / 60 | 0, "0", 2) + YF(Pw % 60, "0", 2)
    }

    function dD(ww, Pw) {
      return YF(ww.getUTCDate(), Pw, 2)
    }

    function HD(ww, Pw) {
      return YF(ww.getUTCHours(), Pw, 2)
    }

    function qD(ww, Pw) {
      return YF(ww.getUTCHours() % 12 || 12, Pw, 2)
    }

    function MD(ww, Pw) {
      return YF(1 + rU.count(ZF(ww), ww), Pw, 3)
    }

    function mD(ww, Pw) {
      return YF(ww.getUTCMilliseconds(), Pw, 3)
    }

    function fD(ww, Pw) {
      return mD(ww, Pw) + "000"
    }

    function BD(ww, Pw) {
      return YF(ww.getUTCMonth() + 1, Pw, 2)
    }

    function zD(ww, Pw) {
      return YF(ww.getUTCMinutes(), Pw, 2)
    }

    function YD(ww, Pw) {
      return YF(ww.getUTCSeconds(), Pw, 2)
    }

    function SD(ww) {
      var Pw = ww.getUTCDay();
      return 0 === Pw ? 7 : Pw
    }

    function iD(ww, Pw) {
      return YF(jF.count(ZF(ww) - 1, ww), Pw, 2)
    }

    function kD(ww) {
      var Pw = ww.getUTCDay();
      return Pw >= 4 || 0 === Pw ? KF(ww) : KF.ceil(ww)
    }

    function xD(ww, Pw) {
      return ww = kD(ww), YF(KF.count(ZF(ww), ww) + (4 === ZF(ww).getUTCDay()), Pw, 2)
    }

    function GD(ww) {
      return ww.getUTCDay()
    }

    function vD(ww, Pw) {
      return YF(pF.count(ZF(ww) - 1, ww), Pw, 2)
    }

    function CD(ww, Pw) {
      return YF(ww.getUTCFullYear() % 100, Pw, 2)
    }

    function yD(ww, Pw) {
      return YF((ww = kD(ww)).getUTCFullYear() % 100, Pw, 2)
    }

    function RD(ww, Pw) {
      return YF(ww.getUTCFullYear() % 1e4, Pw, 4)
    }

    function OD(ww, Pw) {
      var Uw = ww.getUTCDay();
      return YF((ww = Uw >= 4 || 0 === Uw ? KF(ww) : KF.ceil(ww)).getUTCFullYear() % 1e4, Pw, 4)
    }

    function cD() {
      return "+0000"
    }

    function TD() {
      return "%"
    }

    function JD(ww) {
      return +ww
    }

    function VD(ww) {
      return Math.floor(+ww / 1e3)
    }

    function rD(ww) {
      return new Date(ww)
    }

    function ID(ww) {
      return ww instanceof Date ? +ww : +new Date(+ww)
    }

    function XD(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw) {
      var Kw = mP(),
        tw = Kw.invert,
        ew = Kw.domain,
        Qw = Lw(".%L"),
        hw = Lw(":%S"),
        Ew = Lw("%I:%M"),
        Zw = Lw("%I %p"),
        gw = Lw("%a %d"),
        Ww = Lw("%b %d"),
        nw = Lw("%B"),
        sw = Lw("%Y");

      function aw(ww) {
        return (ow(ww) < ww ? Qw : pw(ww) < ww ? hw : jw(ww) < ww ? Ew : uw(ww) < ww ? Zw : Fw(ww) < ww ? Dw(ww) < ww ? gw : Ww : Uw(ww) < ww ? nw : sw)(ww)
      }
      return Kw.invert = function(ww) {
        return new Date(tw(ww))
      }, Kw.domain = function(ww) {
        return arguments.length ? ew(Array.from(ww, ID)) : ew().map(rD)
      }, Kw.ticks = function(Pw) {
        var Uw = ew();
        return ww(Uw[0], Uw[Uw.length - 1], null == Pw ? 10 : Pw)
      }, Kw.tickFormat = function(ww, Pw) {
        return null == Pw ? aw : Lw(Pw)
      }, Kw.nice = function(ww) {
        var Uw = ew();
        return ww && "function" === typeof ww.range || (ww = Pw(Uw[0], Uw[Uw.length - 1], null == ww ? 10 : ww)), ww ? ew(XP(Uw, ww)) : Kw
      }, Kw.copy = function() {
        return qP(Kw, XD(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw))
      }, Kw
    }

    function ND() {
      return BP.e.apply(XD(sF, aF, EF, QF, NU, VU, TU, OU, RU, qF).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function bD() {
      return BP.e.apply(XD(WF, nF, ZF, hF, jF, rU, JU, cU, RU, MF).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function wu() {
      var ww, Pw, Uw, Fw, Dw, uw = 0,
        jw = 1,
        pw = AP,
        ow = !1;

      function Lw(Pw) {
        return null == Pw || isNaN(Pw = +Pw) ? Dw : pw(0 === Uw ? .5 : (Pw = (Fw(Pw) - ww) * Uw, ow ? Math.max(0, Math.min(1, Pw)) : Pw))
      }

      function Kw(ww) {
        return function(Pw) {
          var Uw, Fw;
          return arguments.length ? ([Uw, Fw] = Pw, pw = ww(Uw, Fw), Lw) : [pw(0), pw(1)]
        }
      }
      return Lw.domain = function(Dw) {
          return arguments.length ? ([uw, jw] = Dw, ww = Fw(uw = +uw), Pw = Fw(jw = +jw), Uw = ww === Pw ? 0 : 1 / (Pw - ww), Lw) : [uw, jw]
        }, Lw.clamp = function(ww) {
          return arguments.length ? (ow = !!ww, Lw) : ow
        }, Lw.interpolator = function(ww) {
          return arguments.length ? (pw = ww, Lw) : pw
        }, Lw.range = Kw(WP), Lw.rangeRound = Kw(nP), Lw.unknown = function(ww) {
          return arguments.length ? (Dw = ww, Lw) : Dw
        },
        function(Dw) {
          return Fw = Dw, ww = Dw(uw), Pw = Dw(jw), Uw = ww === Pw ? 0 : 1 / (Pw - ww), Lw
        }
    }

    function Pu(ww, Pw) {
      return Pw.domain(ww.domain()).interpolator(ww.interpolator()).clamp(ww.clamp()).unknown(ww.unknown())
    }

    function Uu() {
      var ww = VP(wu()(AP));
      return ww.copy = function() {
        return Pu(ww, Uu())
      }, BP.d.apply(ww, arguments)
    }

    function Fu() {
      var ww = DU(wu()).domain([1, 10]);
      return ww.copy = function() {
        return Pu(ww, Fu()).base(ww.base())
      }, BP.d.apply(ww, arguments)
    }

    function Du() {
      var ww = oU(wu());
      return ww.copy = function() {
        return Pu(ww, Du()).constant(ww.constant())
      }, BP.d.apply(ww, arguments)
    }

    function uu() {
      var ww = hU(wu());
      return ww.copy = function() {
        return Pu(ww, uu()).exponent(ww.exponent())
      }, BP.d.apply(ww, arguments)
    }

    function ju() {
      return uu.apply(null, arguments).exponent(.5)
    }

    function pu() {
      var ww = [],
        Pw = AP;

      function Uw(Uw) {
        if (null != Uw && !isNaN(Uw = +Uw)) return Pw((nw(ww, Uw, 1) - 1) / (ww.length - 1))
      }
      return Uw.domain = function(Pw) {
        if (!arguments.length) return ww.slice();
        ww = [];
        for (let Uw of Pw) null == Uw || isNaN(Uw = +Uw) || ww.push(Uw);
        return ww.sort(ew), Uw
      }, Uw.interpolator = function(ww) {
        return arguments.length ? (Pw = ww, Uw) : Pw
      }, Uw.range = function() {
        return ww.map(((Uw, Fw) => Pw(Fw / (ww.length - 1))))
      }, Uw.quantiles = function(Pw) {
        return Array.from({
          length: Pw + 1
        }, ((Uw, Fw) => HU(ww, Fw / Pw)))
      }, Uw.copy = function() {
        return pu(Pw).domain(ww)
      }, BP.d.apply(Uw, arguments)
    }

    function ou() {
      var ww, Pw, Uw, Fw, Dw, uw, jw, pw = 0,
        ow = .5,
        Lw = 1,
        Kw = 1,
        tw = AP,
        ew = !1;

      function Qw(ww) {
        return isNaN(ww = +ww) ? jw : (ww = .5 + ((ww = +uw(ww)) - Pw) * (Kw * ww < Kw * Pw ? Fw : Dw), tw(ew ? Math.max(0, Math.min(1, ww)) : ww))
      }

      function hw(ww) {
        return function(Pw) {
          var Uw, Fw, Dw;
          return arguments.length ? ([Uw, Fw, Dw] = Pw, tw = function(ww, Pw) {
            void 0 === Pw && (Pw = ww, ww = WP);
            for (var Uw = 0, Fw = Pw.length - 1, Dw = Pw[0], uw = new Array(Fw < 0 ? 0 : Fw); Uw < Fw;) uw[Uw] = ww(Dw, Dw = Pw[++Uw]);
            return function(ww) {
              var Pw = Math.max(0, Math.min(Fw - 1, Math.floor(ww *= Fw)));
              return uw[Pw](ww - Pw)
            }
          }(ww, [Uw, Fw, Dw]), Qw) : [tw(0), tw(.5), tw(1)]
        }
      }
      return Qw.domain = function(jw) {
          return arguments.length ? ([pw, ow, Lw] = jw, ww = uw(pw = +pw), Pw = uw(ow = +ow), Uw = uw(Lw = +Lw), Fw = ww === Pw ? 0 : .5 / (Pw - ww), Dw = Pw === Uw ? 0 : .5 / (Uw - Pw), Kw = Pw < ww ? -1 : 1, Qw) : [pw, ow, Lw]
        }, Qw.clamp = function(ww) {
          return arguments.length ? (ew = !!ww, Qw) : ew
        }, Qw.interpolator = function(ww) {
          return arguments.length ? (tw = ww, Qw) : tw
        }, Qw.range = hw(WP), Qw.rangeRound = hw(nP), Qw.unknown = function(ww) {
          return arguments.length ? (jw = ww, Qw) : jw
        },
        function(jw) {
          return uw = jw, ww = jw(pw), Pw = jw(ow), Uw = jw(Lw), Fw = ww === Pw ? 0 : .5 / (Pw - ww), Dw = Pw === Uw ? 0 : .5 / (Uw - Pw), Kw = Pw < ww ? -1 : 1, Qw
        }
    }

    function Lu() {
      var ww = VP(ou()(AP));
      return ww.copy = function() {
        return Pu(ww, Lu())
      }, BP.d.apply(ww, arguments)
    }

    function Ku() {
      var ww = DU(ou()).domain([.1, 1, 10]);
      return ww.copy = function() {
        return Pu(ww, Ku()).base(ww.base())
      }, BP.d.apply(ww, arguments)
    }

    function tu() {
      var ww = oU(ou());
      return ww.copy = function() {
        return Pu(ww, tu()).constant(ww.constant())
      }, BP.d.apply(ww, arguments)
    }

    function eu() {
      var ww = hU(ou());
      return ww.copy = function() {
        return Pu(ww, eu()).exponent(ww.exponent())
      }, BP.d.apply(ww, arguments)
    }

    function Qu() {
      return eu.apply(null, arguments).exponent(.5)
    }

    function hu(ww, Pw) {
      if ((Dw = ww.length) > 1)
        for (var Uw, Fw, Dw, uw = 1, jw = ww[Pw[0]], pw = jw.length; uw < Dw; ++uw)
          for (Fw = jw, jw = ww[Pw[uw]], Uw = 0; Uw < pw; ++Uw) jw[Uw][1] += jw[Uw][0] = isNaN(Fw[Uw][1]) ? Fw[Uw][0] : Fw[Uw][1]
    }! function(ww) {
      HF = function(ww) {
        var Pw = ww.dateTime,
          Uw = ww.date,
          Fw = ww.time,
          Dw = ww.periods,
          uw = ww.days,
          jw = ww.shortDays,
          pw = ww.months,
          ow = ww.shortMonths,
          Lw = iF(Dw),
          Kw = kF(Dw),
          tw = iF(uw),
          ew = kF(uw),
          Qw = iF(jw),
          hw = kF(jw),
          Ew = iF(pw),
          Zw = kF(pw),
          gw = iF(ow),
          Ww = kF(ow),
          nw = {
            a: function(ww) {
              return jw[ww.getDay()]
            },
            A: function(ww) {
              return uw[ww.getDay()]
            },
            b: function(ww) {
              return ow[ww.getMonth()]
            },
            B: function(ww) {
              return pw[ww.getMonth()]
            },
            c: null,
            d: DD,
            e: DD,
            f: LD,
            g: sD,
            G: AD,
            H: uD,
            I: jD,
            j: pD,
            L: oD,
            m: KD,
            M: tD,
            p: function(ww) {
              return Dw[+(ww.getHours() >= 12)]
            },
            q: function(ww) {
              return 1 + ~~(ww.getMonth() / 3)
            },
            Q: JD,
            s: VD,
            S: eD,
            u: QD,
            U: hD,
            V: ZD,
            w: gD,
            W: WD,
            x: null,
            X: null,
            y: nD,
            Y: aD,
            Z: lD,
            "%": TD
          },
          sw = {
            a: function(ww) {
              return jw[ww.getUTCDay()]
            },
            A: function(ww) {
              return uw[ww.getUTCDay()]
            },
            b: function(ww) {
              return ow[ww.getUTCMonth()]
            },
            B: function(ww) {
              return pw[ww.getUTCMonth()]
            },
            c: null,
            d: dD,
            e: dD,
            f: fD,
            g: yD,
            G: OD,
            H: HD,
            I: qD,
            j: MD,
            L: mD,
            m: BD,
            M: zD,
            p: function(ww) {
              return Dw[+(ww.getUTCHours() >= 12)]
            },
            q: function(ww) {
              return 1 + ~~(ww.getUTCMonth() / 3)
            },
            Q: JD,
            s: VD,
            S: YD,
            u: SD,
            U: iD,
            V: xD,
            w: GD,
            W: vD,
            x: null,
            X: null,
            y: CD,
            Y: RD,
            Z: cD,
            "%": TD
          },
          aw = {
            a: function(ww, Pw, Uw) {
              var Fw = Qw.exec(Pw.slice(Uw));
              return Fw ? (ww.w = hw.get(Fw[0].toLowerCase()), Uw + Fw[0].length) : -1
            },
            A: function(ww, Pw, Uw) {
              var Fw = tw.exec(Pw.slice(Uw));
              return Fw ? (ww.w = ew.get(Fw[0].toLowerCase()), Uw + Fw[0].length) : -1
            },
            b: function(ww, Pw, Uw) {
              var Fw = gw.exec(Pw.slice(Uw));
              return Fw ? (ww.m = Ww.get(Fw[0].toLowerCase()), Uw + Fw[0].length) : -1
            },
            B: function(ww, Pw, Uw) {
              var Fw = Ew.exec(Pw.slice(Uw));
              return Fw ? (ww.m = Zw.get(Fw[0].toLowerCase()), Uw + Fw[0].length) : -1
            },
            c: function(ww, Uw, Fw) {
              return dw(ww, Pw, Uw, Fw)
            },
            d: VF,
            e: VF,
            f: wD,
            g: OF,
            G: RF,
            H: IF,
            I: IF,
            j: rF,
            L: bF,
            m: JF,
            M: XF,
            p: function(ww, Pw, Uw) {
              var Fw = Lw.exec(Pw.slice(Uw));
              return Fw ? (ww.p = Kw.get(Fw[0].toLowerCase()), Uw + Fw[0].length) : -1
            },
            q: TF,
            Q: UD,
            s: FD,
            S: NF,
            u: GF,
            U: vF,
            V: CF,
            w: xF,
            W: yF,
            x: function(ww, Pw, Fw) {
              return dw(ww, Uw, Pw, Fw)
            },
            X: function(ww, Pw, Uw) {
              return dw(ww, Fw, Pw, Uw)
            },
            y: OF,
            Y: RF,
            Z: cF,
            "%": PD
          };

        function Aw(ww, Pw) {
          return function(Uw) {
            var Fw, Dw, uw, jw = [],
              pw = -1,
              ow = 0,
              Lw = ww.length;
            for (Uw instanceof Date || (Uw = new Date(+Uw)); ++pw < Lw;) 37 === ww.charCodeAt(pw) && (jw.push(ww.slice(ow, pw)), null != (Dw = mF[Fw = ww.charAt(++pw)]) ? Fw = ww.charAt(++pw) : Dw = "e" === Fw ? " " : "0", (uw = Pw[Fw]) && (Fw = uw(Uw, Dw)), jw.push(Fw), ow = pw + 1);
            return jw.push(ww.slice(ow, pw)), jw.join("")
          }
        }

        function lw(ww, Pw) {
          return function(Uw) {
            var Fw, Dw, uw = dF(1900, void 0, 1);
            if (dw(uw, ww, Uw += "", 0) != Uw.length) return null;
            if ("Q" in uw) return new Date(uw.Q);
            if ("s" in uw) return new Date(1e3 * uw.s + ("L" in uw ? uw.L : 0));
            if (Pw && !("Z" in uw) && (uw.Z = 0), "p" in uw && (uw.H = uw.H % 12 + 12 * uw.p), void 0 === uw.m && (uw.m = "q" in uw ? uw.q : 0), "V" in uw) {
              if (uw.V < 1 || uw.V > 53) return null;
              "w" in uw || (uw.w = 1), "Z" in uw ? (Dw = (Fw = lF(dF(uw.y, 0, 1))).getUTCDay(), Fw = Dw > 4 || 0 === Dw ? pF.ceil(Fw) : pF(Fw), Fw = rU.offset(Fw, 7 * (uw.V - 1)), uw.y = Fw.getUTCFullYear(), uw.m = Fw.getUTCMonth(), uw.d = Fw.getUTCDate() + (uw.w + 6) % 7) : (Dw = (Fw = AF(dF(uw.y, 0, 1))).getDay(), Fw = Dw > 4 || 0 === Dw ? bU.ceil(Fw) : bU(Fw), Fw = VU.offset(Fw, 7 * (uw.V - 1)), uw.y = Fw.getFullYear(), uw.m = Fw.getMonth(), uw.d = Fw.getDate() + (uw.w + 6) % 7)
            } else("W" in uw || "U" in uw) && ("w" in uw || (uw.w = "u" in uw ? uw.u % 7 : "W" in uw ? 1 : 0), Dw = "Z" in uw ? lF(dF(uw.y, 0, 1)).getUTCDay() : AF(dF(uw.y, 0, 1)).getDay(), uw.m = 0, uw.d = "W" in uw ? (uw.w + 6) % 7 + 7 * uw.W - (Dw + 5) % 7 : uw.w + 7 * uw.U - (Dw + 6) % 7);
            return "Z" in uw ? (uw.H += uw.Z / 100 | 0, uw.M += uw.Z % 100, lF(uw)) : AF(uw)
          }
        }

        function dw(ww, Pw, Uw, Fw) {
          for (var Dw, uw, jw = 0, pw = Pw.length, ow = Uw.length; jw < pw;) {
            if (Fw >= ow) return -1;
            if (37 === (Dw = Pw.charCodeAt(jw++))) {
              if (Dw = Pw.charAt(jw++), !(uw = aw[Dw in mF ? Pw.charAt(jw++) : Dw]) || (Fw = uw(ww, Uw, Fw)) < 0) return -1
            } else if (Dw != Uw.charCodeAt(Fw++)) return -1
          }
          return Fw
        }
        return nw.x = Aw(Uw, nw), nw.X = Aw(Fw, nw), nw.c = Aw(Pw, nw), sw.x = Aw(Uw, sw), sw.X = Aw(Fw, sw), sw.c = Aw(Pw, sw), {
          format: function(ww) {
            var Pw = Aw(ww += "", nw);
            return Pw.toString = function() {
              return ww
            }, Pw
          },
          parse: function(ww) {
            var Pw = lw(ww += "", !1);
            return Pw.toString = function() {
              return ww
            }, Pw
          },
          utcFormat: function(ww) {
            var Pw = Aw(ww += "", sw);
            return Pw.toString = function() {
              return ww
            }, Pw
          },
          utcParse: function(ww) {
            var Pw = lw(ww += "", !0);
            return Pw.toString = function() {
              return ww
            }, Pw
          }
        }
      }(ww), qF = HF.format, HF.parse, MF = HF.utcFormat, HF.utcParse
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
    var Eu = Uw(9131),
      Zu = Uw(9034);

    function gu(ww) {
      for (var Pw = ww.length, Uw = new Array(Pw); --Pw >= 0;) Uw[Pw] = Pw;
      return Uw
    }

    function Wu(ww, Pw) {
      return ww[Pw]
    }

    function nu(ww) {
      const Pw = [];
      return Pw.key = ww, Pw
    }
    var su = Uw(9079),
      au = Uw.n(su),
      Au = Uw(9092),
      lu = Uw.n(Au),
      du = Uw(8390),
      Hu = Uw.n(du),
      qu = Uw(8243),
      Mu = Uw.n(qu),
      mu = Uw(8147),
      fu = Uw.n(mu),
      Bu = Uw(8171),
      zu = Uw.n(Bu),
      Yu = Uw(9104),
      Su = Uw.n(Yu),
      iu = Uw(8158),
      ku = Uw.n(iu),
      xu = Uw(8991),
      Gu = Uw.n(xu),
      vu = Uw(9114),
      Cu = Uw.n(vu),
      yu = Uw(8478),
      Ru = Uw.n(yu),
      Ou = Uw(9117),
      cu = Uw.n(Ou);

    function Tu(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Ju(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ww)) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Ju(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Ju(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ju(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var Vu = function(ww) {
        return ww
      },
      ru = {
        "@@functional/placeholder": !0
      },
      Iu = function(ww) {
        return ww === ru
      },
      Xu = function(ww) {
        return function Pw() {
          return 0 === arguments.length || 1 === arguments.length && Iu(arguments.length <= 0 ? void 0 : arguments[0]) ? Pw : ww.apply(void 0, arguments)
        }
      },
      Nu = function ww(Pw, Uw) {
        return 1 === Pw ? Uw : Xu((function() {
          for (var Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
          var jw = Dw.filter((function(ww) {
            return ww !== ru
          })).length;
          return jw >= Pw ? Uw.apply(void 0, Dw) : ww(Pw - jw, Xu((function() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            var uw = Dw.map((function(ww) {
              return Iu(ww) ? Pw.shift() : ww
            }));
            return Uw.apply(void 0, Tu(uw).concat(Pw))
          })))
        }))
      },
      bu = function(ww) {
        return Nu(ww.length, ww)
      },
      wj = function(ww, Pw) {
        for (var Uw = [], Fw = ww; Fw < Pw; ++Fw) Uw[Fw - ww] = Fw;
        return Uw
      },
      Pj = bu((function(ww, Pw) {
        return Array.isArray(Pw) ? Pw.map(ww) : Object.keys(Pw).map((function(ww) {
          return Pw[ww]
        })).map(ww)
      })),
      Uj = function() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        if (!Pw.length) return Vu;
        var Fw = Pw.reverse(),
          Dw = Fw[0],
          uw = Fw.slice(1);
        return function() {
          return uw.reduce((function(ww, Pw) {
            return Pw(ww)
          }), Dw.apply(void 0, arguments))
        }
      },
      Fj = function(ww) {
        return Array.isArray(ww) ? ww.reverse() : ww.split("").reverse.join("")
      },
      Dj = function(ww) {
        var Pw = null,
          Uw = null;
        return function() {
          for (var Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
          return Pw && Dw.every((function(ww, Uw) {
            return ww === Pw[Uw]
          })) ? Uw : (Pw = Dw, Uw = ww.apply(void 0, Dw))
        }
      };
    const uj = {
      rangeStep: function(ww, Pw, Uw) {
        for (var Fw = new(cu())(ww), Dw = 0, uw = []; Fw.lt(Pw) && Dw < 1e5;) uw.push(Fw.toNumber()), Fw = Fw.add(Uw), Dw++;
        return uw
      },
      getDigitCount: function(ww) {
        return 0 === ww ? 1 : Math.floor(new(cu())(ww).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: bu((function(ww, Pw, Uw) {
        var Fw = +ww;
        return Fw + Uw * (+Pw - Fw)
      })),
      uninterpolateNumber: bu((function(ww, Pw, Uw) {
        var Fw = Pw - +ww;
        return (Uw - ww) / (Fw = Fw || 1 / 0)
      })),
      uninterpolateTruncation: bu((function(ww, Pw, Uw) {
        var Fw = Pw - +ww;
        return Fw = Fw || 1 / 0, Math.max(0, Math.min(1, (Uw - ww) / Fw))
      }))
    };

    function jj(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Lj(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ww)) return Array.from(ww)
      }(ww) || oj(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pj(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ww))) return;
        var Uw = [],
          Fw = !0,
          Dw = !1,
          uw = void 0;
        try {
          for (var jw, pw = ww[Symbol.iterator](); !(Fw = (jw = pw.next()).done) && (Uw.push(jw.value), !Pw || Uw.length !== Pw); Fw = !0);
        } catch (ow) {
          Dw = !0, uw = ow
        } finally {
          try {
            Fw || null == pw.return || pw.return()
          } finally {
            if (Dw) throw uw
          }
        }
        return Uw
      }(ww, Pw) || oj(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oj(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return Lj(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? Lj(ww, Pw) : void 0
      }
    }

    function Lj(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function Kj(ww) {
      var Pw = pj(ww, 2),
        Uw = Pw[0],
        Fw = Pw[1],
        Dw = Uw,
        uw = Fw;
      return Uw > Fw && (Dw = Fw, uw = Uw), [Dw, uw]
    }

    function tj(ww, Pw, Uw) {
      if (ww.lte(0)) return new(cu())(0);
      var Fw = uj.getDigitCount(ww.toNumber()),
        Dw = new(cu())(10).pow(Fw),
        uw = ww.div(Dw),
        jw = 1 !== Fw ? .05 : .1,
        pw = new(cu())(Math.ceil(uw.div(jw).toNumber())).add(Uw).mul(jw).mul(Dw);
      return Pw ? pw : new(cu())(Math.ceil(pw))
    }

    function ej(ww, Pw, Uw) {
      var Fw = 1,
        Dw = new(cu())(ww);
      if (!Dw.isint() && Uw) {
        var uw = Math.abs(ww);
        uw < 1 ? (Fw = new(cu())(10).pow(uj.getDigitCount(ww) - 1), Dw = new(cu())(Math.floor(Dw.div(Fw).toNumber())).mul(Fw)) : uw > 1 && (Dw = new(cu())(Math.floor(ww)))
      } else 0 === ww ? Dw = new(cu())(Math.floor((Pw - 1) / 2)) : Uw || (Dw = new(cu())(Math.floor(ww)));
      var jw = Math.floor((Pw - 1) / 2);
      return Uj(Pj((function(ww) {
        return Dw.add(new(cu())(ww - jw).mul(Fw)).toNumber()
      })), wj)(0, Pw)
    }

    function Qj(ww, Pw, Uw, Fw) {
      var Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((Pw - ww) / (Uw - 1))) return {
        step: new(cu())(0),
        tickMin: new(cu())(0),
        tickMax: new(cu())(0)
      };
      var uw, jw = tj(new(cu())(Pw).sub(ww).div(Uw - 1), Fw, Dw);
      uw = ww <= 0 && Pw >= 0 ? new(cu())(0) : (uw = new(cu())(ww).add(Pw).div(2)).sub(new(cu())(uw).mod(jw));
      var pw = Math.ceil(uw.sub(ww).div(jw).toNumber()),
        ow = Math.ceil(new(cu())(Pw).sub(uw).div(jw).toNumber()),
        Lw = pw + ow + 1;
      return Lw > Uw ? Qj(ww, Pw, Uw, Fw, Dw + 1) : (Lw < Uw && (ow = Pw > 0 ? ow + (Uw - Lw) : ow, pw = Pw > 0 ? pw : pw + (Uw - Lw)), {
        step: jw,
        tickMin: uw.sub(new(cu())(pw).mul(jw)),
        tickMax: uw.add(new(cu())(ow).mul(jw))
      })
    }
    var hj = Dj((function(ww) {
        var Pw = pj(ww, 2),
          Uw = Pw[0],
          Fw = Pw[1],
          Dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          jw = Math.max(Dw, 2),
          pw = pj(Kj([Uw, Fw]), 2),
          ow = pw[0],
          Lw = pw[1];
        if (ow === -1 / 0 || Lw === 1 / 0) {
          var Kw = Lw === 1 / 0 ? [ow].concat(jj(wj(0, Dw - 1).map((function() {
            return 1 / 0
          })))) : [].concat(jj(wj(0, Dw - 1).map((function() {
            return -1 / 0
          }))), [Lw]);
          return Uw > Fw ? Fj(Kw) : Kw
        }
        if (ow === Lw) return ej(ow, Dw, uw);
        var tw = Qj(ow, Lw, jw, uw),
          ew = tw.step,
          Qw = tw.tickMin,
          hw = tw.tickMax,
          Ew = uj.rangeStep(Qw, hw.add(new(cu())(.1).mul(ew)), ew);
        return Uw > Fw ? Fj(Ew) : Ew
      })),
      Ej = (Dj((function(ww) {
        var Pw = pj(ww, 2),
          Uw = Pw[0],
          Fw = Pw[1],
          Dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          jw = Math.max(Dw, 2),
          pw = pj(Kj([Uw, Fw]), 2),
          ow = pw[0],
          Lw = pw[1];
        if (ow === -1 / 0 || Lw === 1 / 0) return [Uw, Fw];
        if (ow === Lw) return ej(ow, Dw, uw);
        var Kw = tj(new(cu())(Lw).sub(ow).div(jw - 1), uw, 0),
          tw = Uj(Pj((function(ww) {
            return new(cu())(ow).add(new(cu())(ww).mul(Kw)).toNumber()
          })), wj)(0, jw).filter((function(ww) {
            return ww >= ow && ww <= Lw
          }));
        return Uw > Fw ? Fj(tw) : tw
      })), Dj((function(ww, Pw) {
        var Uw = pj(ww, 2),
          Fw = Uw[0],
          Dw = Uw[1],
          uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          jw = pj(Kj([Fw, Dw]), 2),
          pw = jw[0],
          ow = jw[1];
        if (pw === -1 / 0 || ow === 1 / 0) return [Fw, Dw];
        if (pw === ow) return [pw];
        var Lw = Math.max(Pw, 2),
          Kw = tj(new(cu())(ow).sub(pw).div(Lw - 1), uw, 0),
          tw = [].concat(jj(uj.rangeStep(new(cu())(pw), new(cu())(ow).sub(new(cu())(.99).mul(Kw)), Kw)), [ow]);
        return Fw > Dw ? Fj(tw) : tw
      }))),
      Zj = Uw(9120),
      gj = Uw(8143),
      Wj = Uw(8405),
      nj = Uw(9128);

    function sj(ww) {
      return sj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sj(ww)
    }

    function aj(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Aj(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, Pw) {
        if (!ww) return;
        if ("string" === typeof ww) return Aj(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
        if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
        if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Aj(ww, Pw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Aj(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function lj(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function dj(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? lj(Object(Uw), !0).forEach((function(Pw) {
          Hj(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : lj(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Hj(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != sj(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != sj(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == sj(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function qj(ww, Pw, Uw) {
      return Hu()(ww) || Hu()(Pw) ? Uw : (0, gj.y)(Pw) ? zu()(ww, Pw, Uw) : Mu()(Pw) ? Pw(ww) : Uw
    }

    function Mj(ww, Pw, Uw, Fw) {
      var Dw = Su()(ww, (function(ww) {
        return qj(ww, Pw)
      }));
      if ("number" === Uw) {
        var uw = Dw.filter((function(ww) {
          return (0, gj.B)(ww) || parseFloat(ww)
        }));
        return uw.length ? [lu()(uw), au()(uw)] : [1 / 0, -1 / 0]
      }
      return (Fw ? Dw.filter((function(ww) {
        return !Hu()(ww)
      })) : Dw).map((function(ww) {
        return (0, gj.y)(ww) || ww instanceof Date ? ww : ""
      }))
    }
    var mj = function(ww) {
        var Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Fw = arguments.length > 2 ? arguments[2] : void 0,
          Dw = arguments.length > 3 ? arguments[3] : void 0,
          uw = -1,
          jw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : 0;
        if (jw <= 1) return 0;
        if (Dw && "angleAxis" === Dw.axisType && Math.abs(Math.abs(Dw.range[1] - Dw.range[0]) - 360) <= 1e-6)
          for (var pw = Dw.range, ow = 0; ow < jw; ow++) {
            var Lw = ow > 0 ? Fw[ow - 1].coordinate : Fw[jw - 1].coordinate,
              Kw = Fw[ow].coordinate,
              tw = ow >= jw - 1 ? Fw[0].coordinate : Fw[ow + 1].coordinate,
              ew = void 0;
            if ((0, gj.F)(Kw - Lw) !== (0, gj.F)(tw - Kw)) {
              var Qw = [];
              if ((0, gj.F)(tw - Kw) === (0, gj.F)(pw[1] - pw[0])) {
                ew = tw;
                var hw = Kw + pw[1] - pw[0];
                Qw[0] = Math.min(hw, (hw + Lw) / 2), Qw[1] = Math.max(hw, (hw + Lw) / 2)
              } else {
                ew = Lw;
                var Ew = tw + pw[1] - pw[0];
                Qw[0] = Math.min(Kw, (Ew + Kw) / 2), Qw[1] = Math.max(Kw, (Ew + Kw) / 2)
              }
              var Zw = [Math.min(Kw, (ew + Kw) / 2), Math.max(Kw, (ew + Kw) / 2)];
              if (ww > Zw[0] && ww <= Zw[1] || ww >= Qw[0] && ww <= Qw[1]) {
                uw = Fw[ow].index;
                break
              }
            } else {
              var gw = Math.min(Lw, tw),
                Ww = Math.max(Lw, tw);
              if (ww > (gw + Kw) / 2 && ww <= (Ww + Kw) / 2) {
                uw = Fw[ow].index;
                break
              }
            }
          } else
            for (var nw = 0; nw < jw; nw++)
              if (0 === nw && ww <= (Uw[nw].coordinate + Uw[nw + 1].coordinate) / 2 || nw > 0 && nw < jw - 1 && ww > (Uw[nw].coordinate + Uw[nw - 1].coordinate) / 2 && ww <= (Uw[nw].coordinate + Uw[nw + 1].coordinate) / 2 || nw === jw - 1 && ww > (Uw[nw].coordinate + Uw[nw - 1].coordinate) / 2) {
                uw = Uw[nw].index;
                break
              } return uw
      },
      fj = function(ww) {
        var Pw, Uw, Fw = ww.type.displayName,
          Dw = null !== (Pw = ww.type) && void 0 !== Pw && Pw.defaultProps ? dj(dj({}, ww.type.defaultProps), ww.props) : ww.props,
          uw = Dw.stroke,
          jw = Dw.fill;
        switch (Fw) {
          case "Line":
            Uw = uw;
            break;
          case "Area":
          case "Radar":
            Uw = uw && "none" !== uw ? uw : jw;
            break;
          default:
            Uw = jw
        }
        return Uw
      },
      Bj = function(ww) {
        var Pw = ww.barSize,
          Uw = ww.totalSize,
          Fw = ww.stackGroups,
          Dw = void 0 === Fw ? {} : Fw;
        if (!Dw) return {};
        for (var uw = {}, jw = Object.keys(Dw), pw = 0, ow = jw.length; pw < ow; pw++)
          for (var Lw = Dw[jw[pw]].stackGroups, Kw = Object.keys(Lw), tw = 0, ew = Kw.length; tw < ew; tw++) {
            var Qw = Lw[Kw[tw]],
              hw = Qw.items,
              Ew = Qw.cateAxisId,
              Zw = hw.filter((function(ww) {
                return (0, Wj.i)(ww.type).indexOf("Bar") >= 0
              }));
            if (Zw && Zw.length) {
              var gw = Zw[0].type.defaultProps,
                Ww = void 0 !== gw ? dj(dj({}, gw), Zw[0].props) : Zw[0].props,
                nw = Ww.barSize,
                sw = Ww[Ew];
              uw[sw] || (uw[sw] = []);
              var aw = Hu()(nw) ? Pw : nw;
              uw[sw].push({
                item: Zw[0],
                stackList: Zw.slice(1),
                barSize: Hu()(aw) ? void 0 : (0, gj.n)(aw, Uw, 0)
              })
            }
          }
        return uw
      },
      zj = function(ww) {
        var Pw = ww.barGap,
          Uw = ww.barCategoryGap,
          Fw = ww.bandSize,
          Dw = ww.sizeList,
          uw = void 0 === Dw ? [] : Dw,
          jw = ww.maxBarSize,
          pw = uw.length;
        if (pw < 1) return null;
        var ow, Lw = (0, gj.n)(Pw, Fw, 0, !0),
          Kw = [];
        if (uw[0].barSize === +uw[0].barSize) {
          var tw = !1,
            ew = Fw / pw,
            Qw = uw.reduce((function(ww, Pw) {
              return ww + Pw.barSize || 0
            }), 0);
          (Qw += (pw - 1) * Lw) >= Fw && (Qw -= (pw - 1) * Lw, Lw = 0), Qw >= Fw && ew > 0 && (tw = !0, Qw = pw * (ew *= .9));
          var hw = {
            offset: ((Fw - Qw) / 2 | 0) - Lw,
            size: 0
          };
          ow = uw.reduce((function(ww, Pw) {
            var Uw = {
                item: Pw.item,
                position: {
                  offset: hw.offset + hw.size + Lw,
                  size: tw ? ew : Pw.barSize
                }
              },
              Fw = [].concat(aj(ww), [Uw]);
            return hw = Fw[Fw.length - 1].position, Pw.stackList && Pw.stackList.length && Pw.stackList.forEach((function(ww) {
              Fw.push({
                item: ww,
                position: hw
              })
            })), Fw
          }), Kw)
        } else {
          var Ew = (0, gj.n)(Uw, Fw, 0, !0);
          Fw - 2 * Ew - (pw - 1) * Lw <= 0 && (Lw = 0);
          var Zw = (Fw - 2 * Ew - (pw - 1) * Lw) / pw;
          Zw > 1 && (Zw >>= 0);
          var gw = jw === +jw ? Math.min(Zw, jw) : Zw;
          ow = uw.reduce((function(ww, Pw, Uw) {
            var Fw = [].concat(aj(ww), [{
              item: Pw.item,
              position: {
                offset: Ew + (Zw + Lw) * Uw + (Zw - gw) / 2,
                size: gw
              }
            }]);
            return Pw.stackList && Pw.stackList.length && Pw.stackList.forEach((function(ww) {
              Fw.push({
                item: ww,
                position: Fw[Fw.length - 1].position
              })
            })), Fw
          }), Kw)
        }
        return ow
      },
      Yj = function(ww, Pw, Uw, Fw) {
        var Dw = Uw.children,
          uw = Uw.width,
          jw = Uw.margin,
          pw = uw - (jw.left || 0) - (jw.right || 0),
          ow = (0, nj.e)({
            children: Dw,
            legendWidth: pw
          });
        if (ow) {
          var Lw = Fw || {},
            Kw = Lw.width,
            tw = Lw.height,
            ew = ow.align,
            Qw = ow.verticalAlign,
            hw = ow.layout;
          if (("vertical" === hw || "horizontal" === hw && "middle" === Qw) && "center" !== ew && (0, gj.B)(ww[ew])) return dj(dj({}, ww), {}, Hj({}, ew, ww[ew] + (Kw || 0)));
          if (("horizontal" === hw || "vertical" === hw && "center" === ew) && "middle" !== Qw && (0, gj.B)(ww[Qw])) return dj(dj({}, ww), {}, Hj({}, Qw, ww[Qw] + (tw || 0)))
        }
        return ww
      },
      Sj = function(ww, Pw, Uw, Fw, Dw) {
        var uw = Pw.props.children,
          jw = (0, Wj.c)(uw, Zj.c).filter((function(ww) {
            return function(ww, Pw, Uw) {
              return !!Hu()(Pw) || ("horizontal" === ww ? "yAxis" === Pw : "vertical" === ww || "x" === Uw ? "xAxis" === Pw : "y" !== Uw || "yAxis" === Pw)
            }(Fw, Dw, ww.props.direction)
          }));
        if (jw && jw.length) {
          var pw = jw.map((function(ww) {
            return ww.props.dataKey
          }));
          return ww.reduce((function(ww, Pw) {
            var Fw = qj(Pw, Uw);
            if (Hu()(Fw)) return ww;
            var Dw = Array.isArray(Fw) ? [lu()(Fw), au()(Fw)] : [Fw, Fw],
              uw = pw.reduce((function(ww, Uw) {
                var Fw = qj(Pw, Uw, 0),
                  uw = Dw[0] - Math.abs(Array.isArray(Fw) ? Fw[0] : Fw),
                  jw = Dw[1] + Math.abs(Array.isArray(Fw) ? Fw[1] : Fw);
                return [Math.min(uw, ww[0]), Math.max(jw, ww[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(uw[0], ww[0]), Math.max(uw[1], ww[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      ij = function(ww, Pw, Uw, Fw, Dw) {
        var uw = Pw.map((function(Pw) {
          return Sj(ww, Pw, Uw, Dw, Fw)
        })).filter((function(ww) {
          return !Hu()(ww)
        }));
        return uw && uw.length ? uw.reduce((function(ww, Pw) {
          return [Math.min(ww[0], Pw[0]), Math.max(ww[1], Pw[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      kj = function(ww, Pw, Uw, Fw, Dw) {
        var uw = Pw.map((function(Pw) {
          var uw = Pw.props.dataKey;
          return "number" === Uw && uw && Sj(ww, Pw, uw, Fw) || Mj(ww, uw, Uw, Dw)
        }));
        if ("number" === Uw) return uw.reduce((function(ww, Pw) {
          return [Math.min(ww[0], Pw[0]), Math.max(ww[1], Pw[1])]
        }), [1 / 0, -1 / 0]);
        var jw = {};
        return uw.reduce((function(ww, Pw) {
          for (var Uw = 0, Fw = Pw.length; Uw < Fw; Uw++) jw[Pw[Uw]] || (jw[Pw[Uw]] = !0, ww.push(Pw[Uw]));
          return ww
        }), [])
      },
      xj = function(ww, Pw) {
        return "horizontal" === ww && "xAxis" === Pw || "vertical" === ww && "yAxis" === Pw || "centric" === ww && "angleAxis" === Pw || "radial" === ww && "radiusAxis" === Pw
      },
      Gj = function(ww, Pw, Uw, Fw) {
        if (Fw) return ww.map((function(ww) {
          return ww.coordinate
        }));
        var Dw, uw, jw = ww.map((function(ww) {
          return ww.coordinate === Pw && (Dw = !0), ww.coordinate === Uw && (uw = !0), ww.coordinate
        }));
        return Dw || jw.push(Pw), uw || jw.push(Uw), jw
      },
      vj = function(ww, Pw, Uw) {
        if (!ww) return null;
        var Fw = ww.scale,
          Dw = ww.duplicateDomain,
          uw = ww.type,
          jw = ww.range,
          pw = "scaleBand" === ww.realScaleType ? Fw.bandwidth() / 2 : 2,
          ow = (Pw || Uw) && "category" === uw && Fw.bandwidth ? Fw.bandwidth() / pw : 0;
        return ow = "angleAxis" === ww.axisType && (null === jw || void 0 === jw ? void 0 : jw.length) >= 2 ? 2 * (0, gj.F)(jw[0] - jw[1]) * ow : ow, Pw && (ww.ticks || ww.niceTicks) ? (ww.ticks || ww.niceTicks).map((function(ww) {
          var Pw = Dw ? Dw.indexOf(ww) : ww;
          return {
            coordinate: Fw(Pw) + ow,
            value: ww,
            offset: ow
          }
        })).filter((function(ww) {
          return !ku()(ww.coordinate)
        })) : ww.isCategorical && ww.categoricalDomain ? ww.categoricalDomain.map((function(ww, Pw) {
          return {
            coordinate: Fw(ww) + ow,
            value: ww,
            index: Pw,
            offset: ow
          }
        })) : Fw.ticks && !Uw ? Fw.ticks(ww.tickCount).map((function(ww) {
          return {
            coordinate: Fw(ww) + ow,
            value: ww,
            offset: ow
          }
        })) : Fw.domain().map((function(ww, Pw) {
          return {
            coordinate: Fw(ww) + ow,
            value: Dw ? Dw[ww] : ww,
            index: Pw,
            offset: ow
          }
        }))
      },
      Cj = new WeakMap,
      yj = function(ww, Pw) {
        if ("function" !== typeof Pw) return ww;
        Cj.has(ww) || Cj.set(ww, new WeakMap);
        var Uw = Cj.get(ww);
        if (Uw.has(Pw)) return Uw.get(Pw);
        var Fw = function() {
          ww.apply(void 0, arguments), Pw.apply(void 0, arguments)
        };
        return Uw.set(Pw, Fw), Fw
      },
      Rj = function(ww, Pw, Uw) {
        var uw = ww.scale,
          jw = ww.type,
          pw = ww.layout,
          ow = ww.axisType;
        if ("auto" === uw) return "radial" === pw && "radiusAxis" === ow ? {
          scale: Dw.d(),
          realScaleType: "band"
        } : "radial" === pw && "angleAxis" === ow ? {
          scale: rP(),
          realScaleType: "linear"
        } : "category" === jw && Pw && (Pw.indexOf("LineChart") >= 0 || Pw.indexOf("AreaChart") >= 0 || Pw.indexOf("ComposedChart") >= 0 && !Uw) ? {
          scale: Dw.g(),
          realScaleType: "point"
        } : "category" === jw ? {
          scale: Dw.d(),
          realScaleType: "band"
        } : {
          scale: rP(),
          realScaleType: "linear"
        };
        if (fu()(uw)) {
          var Lw = "scale".concat(Gu()(uw));
          return {
            scale: (Fw[Lw] || Dw.g)(),
            realScaleType: Fw[Lw] ? Lw : "point"
          }
        }
        return Mu()(uw) ? {
          scale: uw
        } : {
          scale: Dw.g(),
          realScaleType: "point"
        }
      },
      Oj = 1e-4,
      cj = function(ww) {
        var Pw = ww.domain();
        if (Pw && !(Pw.length <= 2)) {
          var Uw = Pw.length,
            Fw = ww.range(),
            Dw = Math.min(Fw[0], Fw[1]) - Oj,
            uw = Math.max(Fw[0], Fw[1]) + Oj,
            jw = ww(Pw[0]),
            pw = ww(Pw[Uw - 1]);
          (jw < Dw || jw > uw || pw < Dw || pw > uw) && ww.domain([Pw[0], Pw[Uw - 1]])
        }
      },
      Tj = function(ww, Pw) {
        if (!ww) return null;
        for (var Uw = 0, Fw = ww.length; Uw < Fw; Uw++)
          if (ww[Uw].item === Pw) return ww[Uw].position;
        return null
      },
      Jj = function(ww, Pw) {
        if (!Pw || 2 !== Pw.length || !(0, gj.B)(Pw[0]) || !(0, gj.B)(Pw[1])) return ww;
        var Uw = Math.min(Pw[0], Pw[1]),
          Fw = Math.max(Pw[0], Pw[1]),
          Dw = [ww[0], ww[1]];
        return (!(0, gj.B)(ww[0]) || ww[0] < Uw) && (Dw[0] = Uw), (!(0, gj.B)(ww[1]) || ww[1] > Fw) && (Dw[1] = Fw), Dw[0] > Fw && (Dw[0] = Fw), Dw[1] < Uw && (Dw[1] = Uw), Dw
      },
      Vj = {
        sign: function(ww) {
          var Pw = ww.length;
          if (!(Pw <= 0))
            for (var Uw = 0, Fw = ww[0].length; Uw < Fw; ++Uw)
              for (var Dw = 0, uw = 0, jw = 0; jw < Pw; ++jw) {
                var pw = ku()(ww[jw][Uw][1]) ? ww[jw][Uw][0] : ww[jw][Uw][1];
                pw >= 0 ? (ww[jw][Uw][0] = Dw, ww[jw][Uw][1] = Dw + pw, Dw = ww[jw][Uw][1]) : (ww[jw][Uw][0] = uw, ww[jw][Uw][1] = uw + pw, uw = ww[jw][Uw][1])
              }
        },
        expand: function(ww, Pw) {
          if ((Fw = ww.length) > 0) {
            for (var Uw, Fw, Dw, uw = 0, jw = ww[0].length; uw < jw; ++uw) {
              for (Dw = Uw = 0; Uw < Fw; ++Uw) Dw += ww[Uw][uw][1] || 0;
              if (Dw)
                for (Uw = 0; Uw < Fw; ++Uw) ww[Uw][uw][1] /= Dw
            }
            hu(ww, Pw)
          }
        },
        none: hu,
        silhouette: function(ww, Pw) {
          if ((Uw = ww.length) > 0) {
            for (var Uw, Fw = 0, Dw = ww[Pw[0]], uw = Dw.length; Fw < uw; ++Fw) {
              for (var jw = 0, pw = 0; jw < Uw; ++jw) pw += ww[jw][Fw][1] || 0;
              Dw[Fw][1] += Dw[Fw][0] = -pw / 2
            }
            hu(ww, Pw)
          }
        },
        wiggle: function(ww, Pw) {
          if ((Dw = ww.length) > 0 && (Fw = (Uw = ww[Pw[0]]).length) > 0) {
            for (var Uw, Fw, Dw, uw = 0, jw = 1; jw < Fw; ++jw) {
              for (var pw = 0, ow = 0, Lw = 0; pw < Dw; ++pw) {
                for (var Kw = ww[Pw[pw]], tw = Kw[jw][1] || 0, ew = (tw - (Kw[jw - 1][1] || 0)) / 2, Qw = 0; Qw < pw; ++Qw) {
                  var hw = ww[Pw[Qw]];
                  ew += (hw[jw][1] || 0) - (hw[jw - 1][1] || 0)
                }
                ow += tw, Lw += ew * tw
              }
              Uw[jw - 1][1] += Uw[jw - 1][0] = uw, ow && (uw -= Lw / ow)
            }
            Uw[jw - 1][1] += Uw[jw - 1][0] = uw, hu(ww, Pw)
          }
        },
        positive: function(ww) {
          var Pw = ww.length;
          if (!(Pw <= 0))
            for (var Uw = 0, Fw = ww[0].length; Uw < Fw; ++Uw)
              for (var Dw = 0, uw = 0; uw < Pw; ++uw) {
                var jw = ku()(ww[uw][Uw][1]) ? ww[uw][Uw][0] : ww[uw][Uw][1];
                jw >= 0 ? (ww[uw][Uw][0] = Dw, ww[uw][Uw][1] = Dw + jw, Dw = ww[uw][Uw][1]) : (ww[uw][Uw][0] = 0, ww[uw][Uw][1] = 0)
              }
        }
      },
      rj = function(ww, Pw, Uw) {
        var Fw = Pw.map((function(ww) {
            return ww.props.dataKey
          })),
          Dw = Vj[Uw],
          uw = function() {
            var ww = (0, Zu.d)([]),
              Pw = gu,
              Uw = hu,
              Fw = Wu;

            function Dw(Dw) {
              var uw, jw, pw = Array.from(ww.apply(this, arguments), nu),
                ow = pw.length,
                Lw = -1;
              for (const ww of Dw)
                for (uw = 0, ++Lw; uw < ow; ++uw)(pw[uw][Lw] = [0, +Fw(ww, pw[uw].key, Lw, Dw)]).data = ww;
              for (uw = 0, jw = (0, Eu.c)(Pw(pw)); uw < ow; ++uw) pw[jw[uw]].index = uw;
              return Uw(pw, jw), pw
            }
            return Dw.keys = function(Pw) {
              return arguments.length ? (ww = "function" === typeof Pw ? Pw : (0, Zu.d)(Array.from(Pw)), Dw) : ww
            }, Dw.value = function(ww) {
              return arguments.length ? (Fw = "function" === typeof ww ? ww : (0, Zu.d)(+ww), Dw) : Fw
            }, Dw.order = function(ww) {
              return arguments.length ? (Pw = null == ww ? gu : "function" === typeof ww ? ww : (0, Zu.d)(Array.from(ww)), Dw) : Pw
            }, Dw.offset = function(ww) {
              return arguments.length ? (Uw = null == ww ? hu : ww, Dw) : Uw
            }, Dw
          }().keys(Fw).value((function(ww, Pw) {
            return +qj(ww, Pw, 0)
          })).order(gu).offset(Dw);
        return uw(ww)
      },
      Ij = function(ww, Pw, Uw, Fw, Dw, uw) {
        if (!ww) return null;
        var jw = (uw ? Pw.reverse() : Pw).reduce((function(ww, Pw) {
          var Dw, uw = null !== (Dw = Pw.type) && void 0 !== Dw && Dw.defaultProps ? dj(dj({}, Pw.type.defaultProps), Pw.props) : Pw.props,
            jw = uw.stackId;
          if (uw.hide) return ww;
          var pw = uw[Uw],
            ow = ww[pw] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, gj.y)(jw)) {
            var Lw = ow.stackGroups[jw] || {
              numericAxisId: Uw,
              cateAxisId: Fw,
              items: []
            };
            Lw.items.push(Pw), ow.hasStack = !0, ow.stackGroups[jw] = Lw
          } else ow.stackGroups[(0, gj.H)("_stackId_")] = {
            numericAxisId: Uw,
            cateAxisId: Fw,
            items: [Pw]
          };
          return dj(dj({}, ww), {}, Hj({}, pw, ow))
        }), {});
        return Object.keys(jw).reduce((function(Pw, uw) {
          var pw = jw[uw];
          if (pw.hasStack) {
            pw.stackGroups = Object.keys(pw.stackGroups).reduce((function(Pw, uw) {
              var jw = pw.stackGroups[uw];
              return dj(dj({}, Pw), {}, Hj({}, uw, {
                numericAxisId: Uw,
                cateAxisId: Fw,
                items: jw.items,
                stackedData: rj(ww, jw.items, Dw)
              }))
            }), {})
          }
          return dj(dj({}, Pw), {}, Hj({}, uw, pw))
        }), {})
      },
      Xj = function(ww, Pw) {
        var Uw = Pw.realScaleType,
          Fw = Pw.type,
          Dw = Pw.tickCount,
          uw = Pw.originalDomain,
          jw = Pw.allowDecimals,
          pw = Uw || Pw.scale;
        if ("auto" !== pw && "linear" !== pw) return null;
        if (Dw && "number" === Fw && uw && ("auto" === uw[0] || "auto" === uw[1])) {
          var ow = ww.domain();
          if (!ow.length) return null;
          var Lw = hj(ow, Dw, jw);
          return ww.domain([lu()(Lw), au()(Lw)]), {
            niceTicks: Lw
          }
        }
        if (Dw && "number" === Fw) {
          var Kw = ww.domain();
          return {
            niceTicks: Ej(Kw, Dw, jw)
          }
        }
        return null
      };

    function Nj(ww) {
      var Pw = ww.axis,
        Uw = ww.ticks,
        Fw = ww.bandSize,
        Dw = ww.entry,
        uw = ww.index,
        jw = ww.dataKey;
      if ("category" === Pw.type) {
        if (!Pw.allowDuplicatedCategory && Pw.dataKey && !Hu()(Dw[Pw.dataKey])) {
          var pw = (0, gj.e)(Uw, "value", Dw[Pw.dataKey]);
          if (pw) return pw.coordinate + Fw / 2
        }
        return Uw[uw] ? Uw[uw].coordinate + Fw / 2 : null
      }
      var ow = qj(Dw, Hu()(jw) ? Pw.dataKey : jw);
      return Hu()(ow) ? null : Pw.scale(ow)
    }
    var bj = function(ww) {
        var Pw = ww.axis,
          Uw = ww.ticks,
          Fw = ww.offset,
          Dw = ww.bandSize,
          uw = ww.entry,
          jw = ww.index;
        if ("category" === Pw.type) return Uw[jw] ? Uw[jw].coordinate + Fw : null;
        var pw = qj(uw, Pw.dataKey, Pw.domain[jw]);
        return Hu()(pw) ? null : Pw.scale(pw) - Dw / 2 + Fw
      },
      wp = function(ww) {
        var Pw = ww.numericAxis,
          Uw = Pw.scale.domain();
        if ("number" === Pw.type) {
          var Fw = Math.min(Uw[0], Uw[1]),
            Dw = Math.max(Uw[0], Uw[1]);
          return Fw <= 0 && Dw >= 0 ? 0 : Dw < 0 ? Dw : Fw
        }
        return Uw[0]
      },
      Pp = function(ww, Pw) {
        var Uw, Fw = (null !== (Uw = ww.type) && void 0 !== Uw && Uw.defaultProps ? dj(dj({}, ww.type.defaultProps), ww.props) : ww.props).stackId;
        if ((0, gj.y)(Fw)) {
          var Dw = Pw[Fw];
          if (Dw) {
            var uw = Dw.items.indexOf(ww);
            return uw >= 0 ? Dw.stackedData[uw] : null
          }
        }
        return null
      },
      Up = function(ww, Pw, Uw) {
        return Object.keys(ww).reduce((function(Fw, Dw) {
          var uw = ww[Dw].stackedData.reduce((function(ww, Fw) {
            var Dw = Fw.slice(Pw, Uw + 1).reduce((function(ww, Pw) {
              return [lu()(Pw.concat([ww[0]]).filter(gj.B)), au()(Pw.concat([ww[1]]).filter(gj.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ww[0], Dw[0]), Math.max(ww[1], Dw[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(uw[0], Fw[0]), Math.max(uw[1], Fw[1])]
        }), [1 / 0, -1 / 0]).map((function(ww) {
          return ww === 1 / 0 || ww === -1 / 0 ? 0 : ww
        }))
      },
      Fp = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Dp = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      jp = function(ww, Pw, Uw) {
        if (Mu()(ww)) return ww(Pw, Uw);
        if (!Array.isArray(ww)) return Pw;
        var Fw = [];
        if ((0, gj.B)(ww[0])) Fw[0] = Uw ? ww[0] : Math.min(ww[0], Pw[0]);
        else if (Fp.test(ww[0])) {
          var Dw = +Fp.exec(ww[0])[1];
          Fw[0] = Pw[0] - Dw
        } else Mu()(ww[0]) ? Fw[0] = ww[0](Pw[0]) : Fw[0] = Pw[0];
        if ((0, gj.B)(ww[1])) Fw[1] = Uw ? ww[1] : Math.max(ww[1], Pw[1]);
        else if (Dp.test(ww[1])) {
          var uw = +Dp.exec(ww[1])[1];
          Fw[1] = Pw[1] + uw
        } else Mu()(ww[1]) ? Fw[1] = ww[1](Pw[1]) : Fw[1] = Pw[1];
        return Fw
      },
      pp = function(ww, Pw, Uw) {
        if (ww && ww.scale && ww.scale.bandwidth) {
          var Fw = ww.scale.bandwidth();
          if (!Uw || Fw > 0) return Fw
        }
        if (ww && Pw && Pw.length >= 2) {
          for (var Dw = Ru()(Pw, (function(ww) {
              return ww.coordinate
            })), uw = 1 / 0, jw = 1, pw = Dw.length; jw < pw; jw++) {
            var ow = Dw[jw],
              Lw = Dw[jw - 1];
            uw = Math.min((ow.coordinate || 0) - (Lw.coordinate || 0), uw)
          }
          return uw === 1 / 0 ? 0 : uw
        }
        return Uw ? void 0 : 0
      },
      op = function(ww, Pw, Uw) {
        return ww && ww.length ? Cu()(ww, zu()(Uw, "type.defaultProps.domain")) ? Pw : ww : Pw
      },
      Lp = function(ww, Pw) {
        var Uw = ww.type.defaultProps ? dj(dj({}, ww.type.defaultProps), ww.props) : ww.props,
          Fw = Uw.dataKey,
          Dw = Uw.name,
          uw = Uw.unit,
          jw = Uw.formatter,
          pw = Uw.tooltipType,
          ow = Uw.chartType,
          Lw = Uw.hide;
        return dj(dj({}, (0, Wj.b)(ww, !1)), {}, {
          dataKey: Fw,
          unit: uw,
          formatter: jw,
          name: Dw || Fw,
          color: fj(ww),
          value: qj(Pw, Fw),
          type: pw,
          payload: Pw,
          chartType: ow,
          hide: Lw
        })
      }
  },
  9062: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew,
      f: () => tw
    });
    var Fw = Uw(8920);

    function Dw(ww) {
      return Dw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Dw(ww)
    }

    function uw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function jw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? uw(Object(Uw), !0).forEach((function(Pw) {
          pw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : uw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function pw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Dw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != Dw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Dw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var ow = {
        widthCache: {},
        cacheCount: 0
      },
      Lw = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Kw = "recharts_measurement_span";
    var tw = function(ww) {
        var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ww || null === ww || Fw.b.isSsr) return {
          width: 0,
          height: 0
        };
        var Uw = function(ww) {
            var Pw = jw({}, ww);
            return Object.keys(Pw).forEach((function(ww) {
              Pw[ww] || delete Pw[ww]
            })), Pw
          }(Pw),
          Dw = JSON.stringify({
            text: ww,
            copyStyle: Uw
          });
        if (ow.widthCache[Dw]) return ow.widthCache[Dw];
        try {
          var uw = document.getElementById(Kw);
          uw || ((uw = document.createElement("span")).setAttribute("id", Kw), uw.setAttribute("aria-hidden", "true"), document.body.appendChild(uw));
          var pw = jw(jw({}, Lw), Uw);
          Object.assign(uw.style, pw), uw.textContent = "".concat(ww);
          var tw = uw.getBoundingClientRect(),
            ew = {
              width: tw.width,
              height: tw.height
            };
          return ow.widthCache[Dw] = ew, ++ow.cacheCount > 2e3 && (ow.cacheCount = 0, ow.widthCache = {}), ew
        } catch (Qw) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      ew = function(ww) {
        return {
          top: ww.top + window.scrollY - document.documentElement.clientTop,
          left: ww.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8143: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => Ew,
      E: () => hw,
      F: () => Qw,
      H: () => nw,
      c: () => qw,
      e: () => dw,
      h: () => aw,
      k: () => Hw,
      n: () => sw,
      q: () => Aw,
      u: () => lw,
      v: () => Zw,
      y: () => gw
    });
    var Fw = Uw(8147),
      Dw = Uw.n(Fw),
      uw = Uw(8158),
      jw = Uw.n(uw),
      pw = Uw(8171),
      ow = Uw.n(pw),
      Lw = Uw(8164),
      Kw = Uw.n(Lw),
      tw = Uw(8390),
      ew = Uw.n(tw),
      Qw = function(ww) {
        return 0 === ww ? 0 : ww > 0 ? 1 : -1
      },
      hw = function(ww) {
        return Dw()(ww) && ww.indexOf("%") === ww.length - 1
      },
      Ew = function(ww) {
        return Kw()(ww) && !jw()(ww)
      },
      Zw = function(ww) {
        return ew()(ww)
      },
      gw = function(ww) {
        return Ew(ww) || Dw()(ww)
      },
      Ww = 0,
      nw = function(ww) {
        var Pw = ++Ww;
        return "".concat(ww || "").concat(Pw)
      },
      sw = function(ww, Pw) {
        var Uw, Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Ew(ww) && !Dw()(ww)) return Fw;
        if (hw(ww)) {
          var pw = ww.indexOf("%");
          Uw = Pw * parseFloat(ww.slice(0, pw)) / 100
        } else Uw = +ww;
        return jw()(Uw) && (Uw = Fw), uw && Uw > Pw && (Uw = Pw), Uw
      },
      aw = function(ww) {
        if (!ww) return null;
        var Pw = Object.keys(ww);
        return Pw && Pw.length ? ww[Pw[0]] : null
      },
      Aw = function(ww) {
        if (!Array.isArray(ww)) return !1;
        for (var Pw = ww.length, Uw = {}, Fw = 0; Fw < Pw; Fw++) {
          if (Uw[ww[Fw]]) return !0;
          Uw[ww[Fw]] = !0
        }
        return !1
      },
      lw = function(ww, Pw) {
        return Ew(ww) && Ew(Pw) ? function(Uw) {
          return ww + Uw * (Pw - ww)
        } : function() {
          return Pw
        }
      };

    function dw(ww, Pw, Uw) {
      return ww && ww.length ? ww.find((function(ww) {
        return ww && ("function" === typeof Pw ? Pw(ww) : ow()(ww, Pw)) === Uw
      })) : null
    }
    var Hw = function(ww) {
        if (!ww || !ww.length) return null;
        for (var Pw = ww.length, Uw = 0, Fw = 0, Dw = 0, uw = 0, jw = 1 / 0, pw = -1 / 0, ow = 0, Lw = 0, Kw = 0; Kw < Pw; Kw++) Uw += ow = ww[Kw].cx || 0, Fw += Lw = ww[Kw].cy || 0, Dw += ow * Lw, uw += ow * ow, jw = Math.min(jw, ow), pw = Math.max(pw, ow);
        var tw = Pw * uw !== Uw * Uw ? (Pw * Dw - Uw * Fw) / (Pw * uw - Uw * Uw) : 0;
        return {
          xmin: jw,
          xmax: pw,
          a: tw,
          b: (Fw - tw * Uw) / Pw
        }
      },
      qw = function(ww, Pw) {
        return Ew(ww) && Ew(Pw) ? ww - Pw : Dw()(ww) && Dw()(Pw) ? ww.localeCompare(Pw) : ww instanceof Date && Pw instanceof Date ? ww.getTime() - Pw.getTime() : String(ww).localeCompare(String(Pw))
      }
  },
  8920: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    var Fw = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ww) {
        return Fw[ww]
      },
      set: function(ww, Pw) {
        if ("string" === typeof ww) Fw[ww] = Pw;
        else {
          var Uw = Object.keys(ww);
          Uw && Uw.length && Uw.forEach((function(Pw) {
            Fw[Pw] = ww[Pw]
          }))
        }
      }
    }
  },
  9144: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    var Fw = function(ww, Pw) {
      var Uw = ww.alwaysShow,
        Fw = ww.ifOverflow;
      return Uw && (Fw = "extendDomain"), Fw === Pw
    }
  },
  8399: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    var Fw = function(ww, Pw) {
      for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw]
    }
  },
  9140: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ew,
      l: () => Lw
    });
    Uw(8390), Uw(76), Uw(8243);

    function Fw(ww) {
      return Fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Fw(ww)
    }

    function Dw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function uw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Dw(Object(Uw), !0).forEach((function(Pw) {
          jw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Dw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function jw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != Fw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Dw = Uw.call(ww, Pw || "default");
            if ("object" != Fw(Dw)) return Dw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Fw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var pw = Math.PI / 180,
      ow = function(ww) {
        return 180 * ww / Math.PI
      },
      Lw = function(ww, Pw, Uw, Fw) {
        return {
          x: ww + Math.cos(-pw * Fw) * Uw,
          y: Pw + Math.sin(-pw * Fw) * Uw
        }
      },
      Kw = function(ww, Pw) {
        var Uw = ww.x,
          Fw = ww.y,
          Dw = Pw.cx,
          uw = Pw.cy,
          jw = function(ww, Pw) {
            var Uw = ww.x,
              Fw = ww.y,
              Dw = Pw.x,
              uw = Pw.y;
            return Math.sqrt(Math.pow(Uw - Dw, 2) + Math.pow(Fw - uw, 2))
          }({
            x: Uw,
            y: Fw
          }, {
            x: Dw,
            y: uw
          });
        if (jw <= 0) return {
          radius: jw
        };
        var pw = (Uw - Dw) / jw,
          Lw = Math.acos(pw);
        return Fw > uw && (Lw = 2 * Math.PI - Lw), {
          radius: jw,
          angle: ow(Lw),
          angleInRadian: Lw
        }
      },
      tw = function(ww, Pw) {
        var Uw = Pw.startAngle,
          Fw = Pw.endAngle,
          Dw = Math.floor(Uw / 360),
          uw = Math.floor(Fw / 360);
        return ww + 360 * Math.min(Dw, uw)
      },
      ew = function(ww, Pw) {
        var Uw = ww.x,
          Fw = ww.y,
          Dw = Kw({
            x: Uw,
            y: Fw
          }, Pw),
          jw = Dw.radius,
          pw = Dw.angle,
          ow = Pw.innerRadius,
          Lw = Pw.outerRadius;
        if (jw < ow || jw > Lw) return !1;
        if (0 === jw) return !0;
        var ew, Qw = function(ww) {
            var Pw = ww.startAngle,
              Uw = ww.endAngle,
              Fw = Math.floor(Pw / 360),
              Dw = Math.floor(Uw / 360),
              uw = Math.min(Fw, Dw);
            return {
              startAngle: Pw - 360 * uw,
              endAngle: Uw - 360 * uw
            }
          }(Pw),
          hw = Qw.startAngle,
          Ew = Qw.endAngle,
          Zw = pw;
        if (hw <= Ew) {
          for (; Zw > Ew;) Zw -= 360;
          for (; Zw < hw;) Zw += 360;
          ew = Zw >= hw && Zw <= Ew
        } else {
          for (; Zw > hw;) Zw -= 360;
          for (; Zw < Ew;) Zw += 360;
          ew = Zw >= Ew && Zw <= hw
        }
        return ew ? uw(uw({}, Pw), {}, {
          radius: jw,
          angle: tw(Zw, Pw)
        }) : null
      }
  },
  8405: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Sw,
      c: () => Mw,
      f: () => mw,
      i: () => lw,
      l: () => Gw,
      n: () => Yw,
      p: () => iw,
      q: () => vw,
      u: () => xw,
      w: () => fw
    });
    var Fw = Uw(8171),
      Dw = Uw.n(Fw),
      uw = Uw(8390),
      jw = Uw.n(uw),
      pw = Uw(8147),
      ow = Uw.n(pw),
      Lw = Uw(8243),
      Kw = Uw.n(Lw),
      tw = Uw(8064),
      ew = Uw.n(tw),
      Qw = Uw(76),
      hw = Uw(8410),
      Ew = Uw(8143),
      Zw = Uw(8414),
      gw = Uw(8416),
      Ww = ["children"],
      nw = ["children"];

    function sw(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, Fw)) {
            if (Pw.indexOf(Fw) >= 0) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function aw(ww) {
      return aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, aw(ww)
    }
    var Aw = {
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
      lw = function(ww) {
        return "string" === typeof ww ? ww : ww ? ww.displayName || ww.name || "Component" : ""
      },
      dw = null,
      Hw = null,
      qw = function ww(Pw) {
        if (Pw === dw && Array.isArray(Hw)) return Hw;
        var Uw = [];
        return Qw.Children.forEach(Pw, (function(Pw) {
          jw()(Pw) || ((0, hw.isFragment)(Pw) ? Uw = Uw.concat(ww(Pw.props.children)) : Uw.push(Pw))
        })), Hw = Uw, dw = Pw, Uw
      };

    function Mw(ww, Pw) {
      var Uw = [],
        Fw = [];
      return Fw = Array.isArray(Pw) ? Pw.map((function(ww) {
        return lw(ww)
      })) : [lw(Pw)], qw(ww).forEach((function(ww) {
        var Pw = Dw()(ww, "type.displayName") || Dw()(ww, "type.name"); - 1 !== Fw.indexOf(Pw) && Uw.push(ww)
      })), Uw
    }

    function mw(ww, Pw) {
      var Uw = Mw(ww, Pw);
      return Uw && Uw[0]
    }
    var fw = function(ww) {
        if (!ww || !ww.props) return !1;
        var Pw = ww.props,
          Uw = Pw.width,
          Fw = Pw.height;
        return !(!(0, Ew.B)(Uw) || Uw <= 0 || !(0, Ew.B)(Fw) || Fw <= 0)
      },
      Bw = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      zw = function(ww) {
        return ww && ww.type && ow()(ww.type) && Bw.indexOf(ww.type) >= 0
      },
      Yw = function(ww) {
        return ww && "object" === aw(ww) && "clipDot" in ww
      },
      Sw = function(ww, Pw, Uw) {
        if (!ww || "function" === typeof ww || "boolean" === typeof ww) return null;
        var Fw = ww;
        if ((0, Qw.isValidElement)(ww) && (Fw = ww.props), !ew()(Fw)) return null;
        var Dw = {};
        return Object.keys(Fw).forEach((function(ww) {
          var uw;
          (function(ww, Pw, Uw, Fw) {
            var Dw, uw = null !== (Dw = null === gw.e || void 0 === gw.e ? void 0 : gw.e[Fw]) && void 0 !== Dw ? Dw : [];
            return Pw.startsWith("data-") || !Kw()(ww) && (Fw && uw.includes(Pw) || gw.h.includes(Pw)) || Uw && gw.c.includes(Pw)
          })(null === (uw = Fw) || void 0 === uw ? void 0 : uw[ww], ww, Pw, Uw) && (Dw[ww] = Fw[ww])
        })), Dw
      },
      iw = function ww(Pw, Uw) {
        if (Pw === Uw) return !0;
        var Fw = Qw.Children.count(Pw);
        if (Fw !== Qw.Children.count(Uw)) return !1;
        if (0 === Fw) return !0;
        if (1 === Fw) return kw(Array.isArray(Pw) ? Pw[0] : Pw, Array.isArray(Uw) ? Uw[0] : Uw);
        for (var Dw = 0; Dw < Fw; Dw++) {
          var uw = Pw[Dw],
            jw = Uw[Dw];
          if (Array.isArray(uw) || Array.isArray(jw)) {
            if (!ww(uw, jw)) return !1
          } else if (!kw(uw, jw)) return !1
        }
        return !0
      },
      kw = function(ww, Pw) {
        if (jw()(ww) && jw()(Pw)) return !0;
        if (!jw()(ww) && !jw()(Pw)) {
          var Uw = ww.props || {},
            Fw = Uw.children,
            Dw = sw(Uw, Ww),
            uw = Pw.props || {},
            pw = uw.children,
            ow = sw(uw, nw);
          return Fw && pw ? (0, Zw.c)(Dw, ow) && iw(Fw, pw) : !Fw && !pw && (0, Zw.c)(Dw, ow)
        }
        return !1
      },
      xw = function(ww, Pw) {
        var Uw = [],
          Fw = {};
        return qw(ww).forEach((function(ww, Dw) {
          if (zw(ww)) Uw.push(ww);
          else if (ww) {
            var uw = lw(ww.type),
              jw = Pw[uw] || {},
              pw = jw.handler,
              ow = jw.once;
            if (pw && (!ow || !Fw[uw])) {
              var Lw = pw(ww, uw, Dw);
              Uw.push(Lw), Fw[uw] = !0
            }
          }
        })), Uw
      },
      Gw = function(ww) {
        var Pw = ww && ww.type;
        return Pw && Aw[Pw] ? Aw[Pw] : null
      },
      vw = function(ww, Pw) {
        return qw(Pw).indexOf(ww)
      }
  },
  8414: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      for (var Uw in ww)
        if ({}.hasOwnProperty.call(ww, Uw) && (!{}.hasOwnProperty.call(Pw, Uw) || ww[Uw] !== Pw[Uw])) return !1;
      for (var Fw in Pw)
        if ({}.hasOwnProperty.call(Pw, Fw) && !{}.hasOwnProperty.call(ww, Fw)) return !1;
      return !0
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  9128: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw
    });
    var Fw = Uw(8983),
      Dw = Uw(9064),
      uw = Uw(8405);

    function jw(ww) {
      return jw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, jw(ww)
    }

    function pw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function ow(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? pw(Object(Uw), !0).forEach((function(Pw) {
          Lw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : pw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Lw(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != jw(ww) || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != jw(Fw)) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == jw(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var Kw = function(ww) {
      var Pw = ww.children,
        Uw = ww.formattedGraphicalItems,
        jw = ww.legendWidth,
        pw = ww.legendContent,
        Lw = (0, uw.f)(Pw, Fw.e);
      if (!Lw) return null;
      var Kw, tw = Fw.e.defaultProps,
        ew = void 0 !== tw ? ow(ow({}, tw), Lw.props) : {};
      return Kw = Lw.props && Lw.props.payload ? Lw.props && Lw.props.payload : "children" === pw ? (Uw || []).reduce((function(ww, Pw) {
        var Uw = Pw.item,
          Fw = Pw.props,
          Dw = Fw.sectors || Fw.data || [];
        return ww.concat(Dw.map((function(ww) {
          return {
            type: Lw.props.iconType || Uw.props.legendType,
            value: ww.name,
            color: ww.fill,
            payload: ww
          }
        })))
      }), []) : (Uw || []).map((function(ww) {
        var Pw = ww.item,
          Uw = Pw.type.defaultProps,
          Fw = void 0 !== Uw ? ow(ow({}, Uw), Pw.props) : {},
          uw = Fw.dataKey,
          jw = Fw.name,
          pw = Fw.legendType;
        return {
          inactive: Fw.hide,
          dataKey: uw,
          type: ew.iconType || pw || "square",
          color: (0, Dw.U)(Pw),
          value: jw || uw,
          payload: Fw
        }
      })), ow(ow(ow({}, ew), Fw.e.getWithHeight(Lw, jw)), {}, {
        payload: Kw,
        item: Lw
      })
    }
  },
  8922: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(8930),
      Dw = Uw.n(Fw),
      uw = Uw(8243),
      jw = Uw.n(uw);

    function pw(ww, Pw, Uw) {
      return !0 === Pw ? Dw()(ww, Uw) : jw()(Pw) ? Dw()(ww, Pw) : ww
    }
  },
  8416: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Kw,
      e: () => Lw,
      h: () => pw,
      i: () => tw,
      l: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(8064),
      uw = Uw.n(Dw);

    function jw(ww) {
      return jw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, jw(ww)
    }
    var pw = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "zt", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      ow = ["points", "pathLength"],
      Lw = {
        svg: ["viewBox", "children"],
        polygon: ow,
        polyline: ow
      },
      Kw = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      tw = function(ww, Pw) {
        if (!ww || "function" === typeof ww || "boolean" === typeof ww) return null;
        var Uw = ww;
        if ((0, Fw.isValidElement)(ww) && (Uw = ww.props), !uw()(Uw)) return null;
        var Dw = {};
        return Object.keys(Uw).forEach((function(ww) {
          Kw.includes(ww) && (Dw[ww] = Pw || function(Pw) {
            return Uw[ww](Uw, Pw)
          })
        })), Dw
      },
      ew = function(ww, Pw, Uw) {
        if (!uw()(ww) || "object" !== jw(ww)) return null;
        var Fw = null;
        return Object.keys(ww).forEach((function(Dw) {
          var uw = ww[Dw];
          Kw.includes(Dw) && "function" === typeof uw && (Fw || (Fw = {}), Fw[Dw] = function(ww, Pw, Uw) {
            return function(Fw) {
              return ww(Pw, Uw, Fw), null
            }
          }(uw, Pw, Uw))
        })), Fw
      }
  },
  8412: (ww, Pw) => {
    var Uw, Fw = Symbol.for("react.element"),
      Dw = Symbol.for("react.portal"),
      uw = Symbol.for("react.fragment"),
      jw = Symbol.for("react.strict_mode"),
      pw = Symbol.for("react.profiler"),
      ow = Symbol.for("react.provider"),
      Lw = Symbol.for("react.context"),
      Kw = Symbol.for("react.server_context"),
      tw = Symbol.for("react.forward_ref"),
      ew = Symbol.for("react.suspense"),
      Qw = Symbol.for("react.suspense_list"),
      hw = Symbol.for("react.memo"),
      Ew = Symbol.for("react.lazy"),
      Zw = Symbol.for("react.offscreen");

    function gw(ww) {
      if ("object" === typeof ww && null !== ww) {
        var Pw = ww.$$typeof;
        switch (Pw) {
          case Fw:
            switch (ww = ww.type) {
              case uw:
              case pw:
              case jw:
              case ew:
              case Qw:
                return ww;
              default:
                switch (ww = ww && ww.$$typeof) {
                  case Kw:
                  case Lw:
                  case tw:
                  case Ew:
                  case hw:
                  case ow:
                    return ww;
                  default:
                    return Pw
                }
            }
          case Dw:
            return Pw
        }
      }
    }
    Uw = Symbol.for("react.module.reference"), Pw.isFragment = function(ww) {
      return gw(ww) === uw
    }
  },
  8410: (ww, Pw, Uw) => {
    ww.exports = Uw(8412)
  },
  8052: (ww, Pw, Uw) => {
    function Fw(ww) {
      var Pw, Uw, Dw = "";
      if ("string" == typeof ww || "number" == typeof ww) Dw += ww;
      else if ("object" == typeof ww)
        if (Array.isArray(ww)) {
          var uw = ww.length;
          for (Pw = 0; Pw < uw; Pw++) ww[Pw] && (Uw = Fw(ww[Pw])) && (Dw && (Dw += " "), Dw += Uw)
        } else
          for (Uw in ww) ww[Uw] && (Dw && (Dw += " "), Dw += Uw);
      return Dw
    }
    Uw.d(Pw, {
      e: () => Dw
    });
    const Dw = function() {
      for (var ww, Pw, Uw = 0, Dw = "", uw = arguments.length; Uw < uw; Uw++)(ww = arguments[Uw]) && (Pw = Fw(ww)) && (Dw && (Dw += " "), Dw += Pw);
      return Dw
    }
  },
  9068: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => pw
    });
    var Fw = Uw(9073),
      Dw = Uw(9075);

    function uw() {
      var ww, Pw, Uw = (0, Dw.e)().unknown(void 0),
        jw = Uw.domain,
        pw = Uw.range,
        ow = 0,
        Lw = 1,
        Kw = !1,
        tw = 0,
        ew = 0,
        Qw = .5;

      function hw() {
        var Uw = jw().length,
          Fw = Lw < ow,
          Dw = Fw ? Lw : ow,
          uw = Fw ? ow : Lw;
        ww = (uw - Dw) / Math.max(1, Uw - tw + 2 * ew), Kw && (ww = Math.floor(ww)), Dw += (uw - Dw - ww * (Uw - tw)) * Qw, Pw = ww * (1 - tw), Kw && (Dw = Math.round(Dw), Pw = Math.round(Pw));
        var hw = function(ww, Pw, Uw) {
          ww = +ww, Pw = +Pw, Uw = (Dw = arguments.length) < 2 ? (Pw = ww, ww = 0, 1) : Dw < 3 ? 1 : +Uw;
          for (var Fw = -1, Dw = 0 | Math.max(0, Math.ceil((Pw - ww) / Uw)), uw = new Array(Dw); ++Fw < Dw;) uw[Fw] = ww + Fw * Uw;
          return uw
        }(Uw).map((function(Pw) {
          return Dw + ww * Pw
        }));
        return pw(Fw ? hw.reverse() : hw)
      }
      return delete Uw.unknown, Uw.domain = function(ww) {
        return arguments.length ? (jw(ww), hw()) : jw()
      }, Uw.range = function(ww) {
        return arguments.length ? ([ow, Lw] = ww, ow = +ow, Lw = +Lw, hw()) : [ow, Lw]
      }, Uw.rangeRound = function(ww) {
        return [ow, Lw] = ww, ow = +ow, Lw = +Lw, Kw = !0, hw()
      }, Uw.bandwidth = function() {
        return Pw
      }, Uw.step = function() {
        return ww
      }, Uw.round = function(ww) {
        return arguments.length ? (Kw = !!ww, hw()) : Kw
      }, Uw.padding = function(ww) {
        return arguments.length ? (tw = Math.min(1, ew = +ww), hw()) : tw
      }, Uw.paddingInner = function(ww) {
        return arguments.length ? (tw = Math.min(1, ww), hw()) : tw
      }, Uw.paddingOuter = function(ww) {
        return arguments.length ? (ew = +ww, hw()) : ew
      }, Uw.align = function(ww) {
        return arguments.length ? (Qw = Math.max(0, Math.min(1, ww)), hw()) : Qw
      }, Uw.copy = function() {
        return uw(jw(), [ow, Lw]).round(Kw).paddingInner(tw).paddingOuter(ew).align(Qw)
      }, Fw.e.apply(hw(), arguments)
    }

    function jw(ww) {
      var Pw = ww.copy;
      return ww.padding = ww.paddingOuter, delete ww.paddingInner, delete ww.paddingOuter, ww.copy = function() {
        return jw(Pw())
      }, ww
    }

    function pw() {
      return jw(uw.apply(null, arguments).paddingInner(1))
    }
  },
  9073: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ww);
          break;
        default:
          this.range(Pw).domain(ww)
      }
      return this
    }

    function Dw(ww, Pw) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ww ? this.interpolator(ww) : this.range(ww);
          break;
        default:
          this.domain(ww), "function" === typeof Pw ? this.interpolator(Pw) : this.range(Pw)
      }
      return this
    }
    Uw.d(Pw, {
      d: () => Dw,
      e: () => Fw
    })
  },
  9075: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => Lw
    });
    class Fw extends Map {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: Pw
            }
          }), null != ww)
          for (const [Uw, Fw] of ww) this.set(Uw, Fw)
      }
      get(ww) {
        return super.get(Dw(this, ww))
      }
      has(ww) {
        return super.has(Dw(this, ww))
      }
      set(ww, Pw) {
        return super.set(uw(this, ww), Pw)
      }
      delete(ww) {
        return super.delete(jw(this, ww))
      }
    }
    Set;

    function Dw(ww, Pw) {
      let {
        _intern: Uw,
        _key: Fw
      } = ww;
      const Dw = Fw(Pw);
      return Uw.has(Dw) ? Uw.get(Dw) : Pw
    }

    function uw(ww, Pw) {
      let {
        _intern: Uw,
        _key: Fw
      } = ww;
      const Dw = Fw(Pw);
      return Uw.has(Dw) ? Uw.get(Dw) : (Uw.set(Dw, Pw), Pw)
    }

    function jw(ww, Pw) {
      let {
        _intern: Uw,
        _key: Fw
      } = ww;
      const Dw = Fw(Pw);
      return Uw.has(Dw) && (Pw = Uw.get(Dw), Uw.delete(Dw)), Pw
    }

    function pw(ww) {
      return null !== ww && "object" === typeof ww ? ww.valueOf() : ww
    }
    var ow = Uw(9073);
    const Lw = Symbol("implicit");

    function Kw() {
      var ww = new Fw,
        Pw = [],
        Uw = [],
        Dw = Lw;

      function uw(Fw) {
        let uw = ww.get(Fw);
        if (void 0 === uw) {
          if (Dw !== Lw) return Dw;
          ww.set(Fw, uw = Pw.push(Fw) - 1)
        }
        return Uw[uw % Uw.length]
      }
      return uw.domain = function(Uw) {
        if (!arguments.length) return Pw.slice();
        Pw = [], ww = new Fw;
        for (const Fw of Uw) ww.has(Fw) || ww.set(Fw, Pw.push(Fw) - 1);
        return uw
      }, uw.range = function(ww) {
        return arguments.length ? (Uw = Array.from(ww), uw) : Uw.slice()
      }, uw.unknown = function(ww) {
        return arguments.length ? (Dw = ww, uw) : Dw
      }, uw.copy = function() {
        return Kw(Pw, Uw).unknown(Dw)
      }, ow.e.apply(uw, arguments), uw
    }
  },
  9131: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw
    });
    Array.prototype.slice;

    function Fw(ww) {
      return "object" === typeof ww && "length" in ww ? ww : Array.from(ww)
    }
  },
  9034: (ww, Pw, Uw) => {
    function Fw(ww) {
      return function() {
        return ww
      }
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  9042: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw
    });
    const Fw = Math.PI,
      Dw = 2 * Fw,
      uw = 1e-6,
      jw = Dw - uw;

    function pw(ww) {
      this._ += ww[0];
      for (let Pw = 1, Uw = ww.length; Pw < Uw; ++Pw) this._ += arguments[Pw] + ww[Pw]
    }
    class ow {
      constructor(ww) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ww ? pw : function(ww) {
          let Pw = Math.floor(ww);
          if (!(Pw >= 0)) throw new Error(`invalid digits: ${ww}`);
          if (Pw > 15) return pw;
          const Uw = 10 ** Pw;
          return function(ww) {
            this._ += ww[0];
            for (let Pw = 1, Fw = ww.length; Pw < Fw; ++Pw) this._ += Math.round(arguments[Pw] * Uw) / Uw + ww[Pw]
          }
        }(ww)
      }
      moveTo(ww, Pw) {
        this._append`M${this._x0=this._x1=+ww},${this._y0=this._y1=+Pw}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ww, Pw) {
        this._append`L${this._x1=+ww},${this._y1=+Pw}`
      }
      quadraticCurveTo(ww, Pw, Uw, Fw) {
        this._append`Q${+ww},${+Pw},${this._x1=+Uw},${this._y1=+Fw}`
      }
      bezierCurveTo(ww, Pw, Uw, Fw, Dw, uw) {
        this._append`C${+ww},${+Pw},${+Uw},${+Fw},${this._x1=+Dw},${this._y1=+uw}`
      }
      arcTo(ww, Pw, Uw, Dw, jw) {
        if (ww = +ww, Pw = +Pw, Uw = +Uw, Dw = +Dw, (jw = +jw) < 0) throw new Error(`negative radius: ${jw}`);
        let pw = this._x1,
          ow = this._y1,
          Lw = Uw - ww,
          Kw = Dw - Pw,
          tw = pw - ww,
          ew = ow - Pw,
          Qw = tw * tw + ew * ew;
        if (null === this._x1) this._append`M${this._x1=ww},${this._y1=Pw}`;
        else if (Qw > uw)
          if (Math.abs(ew * Lw - Kw * tw) > uw && jw) {
            let hw = Uw - pw,
              Ew = Dw - ow,
              Zw = Lw * Lw + Kw * Kw,
              gw = hw * hw + Ew * Ew,
              Ww = Math.sqrt(Zw),
              nw = Math.sqrt(Qw),
              sw = jw * Math.tan((Fw - Math.acos((Zw + Qw - gw) / (2 * Ww * nw))) / 2),
              aw = sw / nw,
              Aw = sw / Ww;
            Math.abs(aw - 1) > uw && this._append`L${ww+aw*tw},${Pw+aw*ew}`, this._append`A${jw},${jw},0,0,${+(ew*hw>tw*Ew)},${this._x1=ww+Aw*Lw},${this._y1=Pw+Aw*Kw}`
          } else this._append`L${this._x1=ww},${this._y1=Pw}`;
        else;
      }
      arc(ww, Pw, Uw, pw, ow, Lw) {
        if (ww = +ww, Pw = +Pw, Lw = !!Lw, (Uw = +Uw) < 0) throw new Error(`negative radius: ${Uw}`);
        let Kw = Uw * Math.cos(pw),
          tw = Uw * Math.sin(pw),
          ew = ww + Kw,
          Qw = Pw + tw,
          hw = 1 ^ Lw,
          Ew = Lw ? pw - ow : ow - pw;
        null === this._x1 ? this._append`M${ew},${Qw}` : (Math.abs(this._x1 - ew) > uw || Math.abs(this._y1 - Qw) > uw) && this._append`L${ew},${Qw}`, Uw && (Ew < 0 && (Ew = Ew % Dw + Dw), Ew > jw ? this._append`A${Uw},${Uw},0,1,${hw},${ww-Kw},${Pw-tw}A${Uw},${Uw},0,1,${hw},${this._x1=ew},${this._y1=Qw}` : Ew > uw && this._append`A${Uw},${Uw},0,${+(Ew>=Fw)},${hw},${this._x1=ww+Uw*Math.cos(ow)},${this._y1=Pw+Uw*Math.sin(ow)}`)
      }
      rect(ww, Pw, Uw, Fw) {
        this._append`M${this._x0=this._x1=+ww},${this._y0=this._y1=+Pw}h${Uw=+Uw}v${+Fw}h${-Uw}Z`
      }
      toString() {
        return this._
      }
    }

    function Lw(ww) {
      let Pw = 3;
      return ww.digits = function(Uw) {
        if (!arguments.length) return Pw;
        if (null == Uw) Pw = null;
        else {
          const ww = Math.floor(Uw);
          if (!(ww >= 0)) throw new RangeError(`invalid digits: ${Uw}`);
          Pw = ww
        }
        return ww
      }, () => new ow(Pw)
    }
    ow.prototype
  },
  8898: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = !0,
      Dw = "Invariant failed";

    function uw(ww, Pw) {
      if (!ww) {
        if (Fw) throw new Error(Dw);
        var Uw = "function" === typeof Pw ? Pw() : Pw,
          uw = Uw ? "".concat(Dw, ": ").concat(Uw) : Dw;
        throw new Error(uw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);