/*! For license information please see qj933q.135.12733b07.chunk.js.LICENSE.txt */
export const id = 135;
export const ids = [135];
export const modules = {
  7331: function(ss, Qs, fs) {
    var Ts;
    ! function() {
      var ws, Ds = 1e9,
        Ks = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        ls = !0,
        Fs = "[DecimalError] ",
        vs = Fs + "Invalid argument: ",
        Us = Fs + "Exponent out of range: ",
        Hs = Math.floor,
        as = Math.pow,
        Bs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Os = 1e7,
        As = 9007199254740991,
        Ms = Hs(1286742750677284.5),
        ys = {};

      function es(ss, Qs) {
        var fs, Ts, ws, Ds, Ks, Fs, vs, Us, Hs = ss.constructor,
          as = Hs.precision;
        if (!ss.s || !Qs.s) return Qs.s || (Qs = new Hs(ss)), ls ? ds(Qs, as) : Qs;
        if (vs = ss.d, Us = Qs.d, Ks = ss.e, ws = Qs.e, vs = vs.slice(), Ds = Ks - ws) {
          for (Ds < 0 ? (Ts = vs, Ds = -Ds, Fs = Us.length) : (Ts = Us, ws = Ks, Fs = vs.length), Ds > (Fs = (Ks = Math.ceil(as / 7)) > Fs ? Ks + 1 : Fs + 1) && (Ds = Fs, Ts.length = 1), Ts.reverse(); Ds--;) Ts.push(0);
          Ts.reverse()
        }
        for ((Fs = vs.length) - (Ds = Us.length) < 0 && (Ds = Fs, Ts = Us, Us = vs, vs = Ts), fs = 0; Ds;) fs = (vs[--Ds] = vs[Ds] + Us[Ds] + fs) / Os | 0, vs[Ds] %= Os;
        for (fs && (vs.unshift(fs), ++ws), Fs = vs.length; 0 == vs[--Fs];) vs.pop();
        return Qs.d = vs, Qs.e = ws, ls ? ds(Qs, as) : Qs
      }

      function ns(ss, Qs, fs) {
        if (ss !== ~~ss || ss < Qs || ss > fs) throw Error(vs + ss)
      }

      function Ns(ss) {
        var Qs, fs, Ts, ws = ss.length - 1,
          Ds = "",
          Ks = ss[0];
        if (ws > 0) {
          for (Ds += Ks, Qs = 1; Qs < ws; Qs++)(fs = 7 - (Ts = ss[Qs] + "").length) && (Ds += hs(fs)), Ds += Ts;
          (fs = 7 - (Ts = (Ks = ss[Qs]) + "").length) && (Ds += hs(fs))
        } else if (0 === Ks) return "0";
        for (; Ks % 10 === 0;) Ks /= 10;
        return Ds + Ks
      }
      ys.absoluteValue = ys.abs = function() {
        var ss = new this.constructor(this);
        return ss.s && (ss.s = 1), ss
      }, ys.comparedTo = ys.cmp = function(ss) {
        var Qs, fs, Ts, ws, Ds = this;
        if (ss = new Ds.constructor(ss), Ds.s !== ss.s) return Ds.s || -ss.s;
        if (Ds.e !== ss.e) return Ds.e > ss.e ^ Ds.s < 0 ? 1 : -1;
        for (Qs = 0, fs = (Ts = Ds.d.length) < (ws = ss.d.length) ? Ts : ws; Qs < fs; ++Qs)
          if (Ds.d[Qs] !== ss.d[Qs]) return Ds.d[Qs] > ss.d[Qs] ^ Ds.s < 0 ? 1 : -1;
        return Ts === ws ? 0 : Ts > ws ^ Ds.s < 0 ? 1 : -1
      }, ys.decimalPlaces = ys.dp = function() {
        var ss = this,
          Qs = ss.d.length - 1,
          fs = 7 * (Qs - ss.e);
        if (Qs = ss.d[Qs])
          for (; Qs % 10 == 0; Qs /= 10) fs--;
        return fs < 0 ? 0 : fs
      }, ys.dividedBy = ys.div = function(ss) {
        return cs(this, new this.constructor(ss))
      }, ys.dividedToIntegerBy = ys.idiv = function(ss) {
        var Qs = this.constructor;
        return ds(cs(this, new Qs(ss), 0, 1), Qs.precision)
      }, ys.equals = ys.eq = function(ss) {
        return !this.cmp(ss)
      }, ys.exponent = function() {
        return Cs(this)
      }, ys.greaterThan = ys.gt = function(ss) {
        return this.cmp(ss) > 0
      }, ys.greaterThanOrEqualTo = ys.gte = function(ss) {
        return this.cmp(ss) >= 0
      }, ys.isInteger = ys.isint = function() {
        return this.e > this.d.length - 2
      }, ys.isNegative = ys.isneg = function() {
        return this.s < 0
      }, ys.isPositive = ys.ispos = function() {
        return this.s > 0
      }, ys.isZero = function() {
        return 0 === this.s
      }, ys.lessThan = ys.lt = function(ss) {
        return this.cmp(ss) < 0
      }, ys.lessThanOrEqualTo = ys.lte = function(ss) {
        return this.cmp(ss) < 1
      }, ys.logarithm = ys.log = function(ss) {
        var Qs, fs = this,
          Ts = fs.constructor,
          Ds = Ts.precision,
          Ks = Ds + 5;
        if (void 0 === ss) ss = new Ts(10);
        else if ((ss = new Ts(ss)).s < 1 || ss.eq(ws)) throw Error(Fs + "NaN");
        if (fs.s < 1) throw Error(Fs + (fs.s ? "NaN" : "-Infinity"));
        return fs.eq(ws) ? new Ts(0) : (ls = !1, Qs = cs(Zs(fs, Ks), Zs(ss, Ks), Ks), ls = !0, ds(Qs, Ds))
      }, ys.minus = ys.sub = function(ss) {
        var Qs = this;
        return ss = new Qs.constructor(ss), Qs.s == ss.s ? ts(Qs, ss) : es(Qs, (ss.s = -ss.s, ss))
      }, ys.modulo = ys.mod = function(ss) {
        var Qs, fs = this,
          Ts = fs.constructor,
          ws = Ts.precision;
        if (!(ss = new Ts(ss)).s) throw Error(Fs + "NaN");
        return fs.s ? (ls = !1, Qs = cs(fs, ss, 0, 1).times(ss), ls = !0, fs.minus(Qs)) : ds(new Ts(fs), ws)
      }, ys.naturalExponential = ys.exp = function() {
        return Gs(this)
      }, ys.naturalLogarithm = ys.ln = function() {
        return Zs(this)
      }, ys.negated = ys.neg = function() {
        var ss = new this.constructor(this);
        return ss.s = -ss.s || 0, ss
      }, ys.plus = ys.add = function(ss) {
        var Qs = this;
        return ss = new Qs.constructor(ss), Qs.s == ss.s ? es(Qs, ss) : ts(Qs, (ss.s = -ss.s, ss))
      }, ys.precision = ys.sd = function(ss) {
        var Qs, fs, Ts, ws = this;
        if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(vs + ss);
        if (Qs = Cs(ws) + 1, fs = 7 * (Ts = ws.d.length - 1) + 1, Ts = ws.d[Ts]) {
          for (; Ts % 10 == 0; Ts /= 10) fs--;
          for (Ts = ws.d[0]; Ts >= 10; Ts /= 10) fs++
        }
        return ss && Qs > fs ? Qs : fs
      }, ys.squareRoot = ys.sqrt = function() {
        var ss, Qs, fs, Ts, ws, Ds, Ks, vs = this,
          Us = vs.constructor;
        if (vs.s < 1) {
          if (!vs.s) return new Us(0);
          throw Error(Fs + "NaN")
        }
        for (ss = Cs(vs), ls = !1, 0 == (ws = Math.sqrt(+vs)) || ws == 1 / 0 ? (((Qs = Ns(vs.d)).length + ss) % 2 == 0 && (Qs += "0"), ws = Math.sqrt(Qs), ss = Hs((ss + 1) / 2) - (ss < 0 || ss % 2), Ts = new Us(Qs = ws == 1 / 0 ? "1e" + ss : (Qs = ws.toExponential()).slice(0, Qs.indexOf("e") + 1) + ss)) : Ts = new Us(ws.toString()), ws = Ks = (fs = Us.precision) + 3;;)
          if (Ts = (Ds = Ts).plus(cs(vs, Ds, Ks + 2)).times(.5), Ns(Ds.d).slice(0, Ks) === (Qs = Ns(Ts.d)).slice(0, Ks)) {
            if (Qs = Qs.slice(Ks - 3, Ks + 1), ws == Ks && "4999" == Qs) {
              if (ds(Ds, fs + 1, 0), Ds.times(Ds).eq(vs)) {
                Ts = Ds;
                break
              }
            } else if ("9999" != Qs) break;
            Ks += 4
          } return ls = !0, ds(Ts, fs)
      }, ys.times = ys.mul = function(ss) {
        var Qs, fs, Ts, ws, Ds, Ks, Fs, vs, Us, Hs = this,
          as = Hs.constructor,
          Bs = Hs.d,
          As = (ss = new as(ss)).d;
        if (!Hs.s || !ss.s) return new as(0);
        for (ss.s *= Hs.s, fs = Hs.e + ss.e, (vs = Bs.length) < (Us = As.length) && (Ds = Bs, Bs = As, As = Ds, Ks = vs, vs = Us, Us = Ks), Ds = [], Ts = Ks = vs + Us; Ts--;) Ds.push(0);
        for (Ts = Us; --Ts >= 0;) {
          for (Qs = 0, ws = vs + Ts; ws > Ts;) Fs = Ds[ws] + As[Ts] * Bs[ws - Ts - 1] + Qs, Ds[ws--] = Fs % Os | 0, Qs = Fs / Os | 0;
          Ds[ws] = (Ds[ws] + Qs) % Os | 0
        }
        for (; !Ds[--Ks];) Ds.pop();
        return Qs ? ++fs : Ds.shift(), ss.d = Ds, ss.e = fs, ls ? ds(ss, as.precision) : ss
      }, ys.toDecimalPlaces = ys.todp = function(ss, Qs) {
        var fs = this,
          Ts = fs.constructor;
        return fs = new Ts(fs), void 0 === ss ? fs : (ns(ss, 0, Ds), void 0 === Qs ? Qs = Ts.rounding : ns(Qs, 0, 8), ds(fs, ss + Cs(fs) + 1, Qs))
      }, ys.toExponential = function(ss, Qs) {
        var fs, Ts = this,
          ws = Ts.constructor;
        return void 0 === ss ? fs = rs(Ts, !0) : (ns(ss, 0, Ds), void 0 === Qs ? Qs = ws.rounding : ns(Qs, 0, 8), fs = rs(Ts = ds(new ws(Ts), ss + 1, Qs), !0, ss + 1)), fs
      }, ys.toFixed = function(ss, Qs) {
        var fs, Ts, ws = this,
          Ks = ws.constructor;
        return void 0 === ss ? rs(ws) : (ns(ss, 0, Ds), void 0 === Qs ? Qs = Ks.rounding : ns(Qs, 0, 8), fs = rs((Ts = ds(new Ks(ws), ss + Cs(ws) + 1, Qs)).abs(), !1, ss + Cs(Ts) + 1), ws.isneg() && !ws.isZero() ? "-" + fs : fs)
      }, ys.toInteger = ys.toint = function() {
        var ss = this,
          Qs = ss.constructor;
        return ds(new Qs(ss), Cs(ss) + 1, Qs.rounding)
      }, ys.toNumber = function() {
        return +this
      }, ys.toPower = ys.pow = function(ss) {
        var Qs, fs, Ts, Ds, Ks, vs, Us = this,
          as = Us.constructor,
          Bs = +(ss = new as(ss));
        if (!ss.s) return new as(ws);
        if (!(Us = new as(Us)).s) {
          if (ss.s < 1) throw Error(Fs + "Infinity");
          return Us
        }
        if (Us.eq(ws)) return Us;
        if (Ts = as.precision, ss.eq(ws)) return ds(Us, Ts);
        if (vs = (Qs = ss.e) >= (fs = ss.d.length - 1), Ks = Us.s, vs) {
          if ((fs = Bs < 0 ? -Bs : Bs) <= As) {
            for (Ds = new as(ws), Qs = Math.ceil(Ts / 7 + 4), ls = !1; fs % 2 && us((Ds = Ds.times(Us)).d, Qs), 0 !== (fs = Hs(fs / 2));) us((Us = Us.times(Us)).d, Qs);
            return ls = !0, ss.s < 0 ? new as(ws).div(Ds) : ds(Ds, Ts)
          }
        } else if (Ks < 0) throw Error(Fs + "NaN");
        return Ks = Ks < 0 && 1 & ss.d[Math.max(Qs, fs)] ? -1 : 1, Us.s = 1, ls = !1, Ds = ss.times(Zs(Us, Ts + 12)), ls = !0, (Ds = Gs(Ds)).s = Ks, Ds
      }, ys.toPrecision = function(ss, Qs) {
        var fs, Ts, ws = this,
          Ks = ws.constructor;
        return void 0 === ss ? Ts = rs(ws, (fs = Cs(ws)) <= Ks.toExpNeg || fs >= Ks.toExpPos) : (ns(ss, 1, Ds), void 0 === Qs ? Qs = Ks.rounding : ns(Qs, 0, 8), Ts = rs(ws = ds(new Ks(ws), ss, Qs), ss <= (fs = Cs(ws)) || fs <= Ks.toExpNeg, ss)), Ts
      }, ys.toSignificantDigits = ys.tosd = function(ss, Qs) {
        var fs = this.constructor;
        return void 0 === ss ? (ss = fs.precision, Qs = fs.rounding) : (ns(ss, 1, Ds), void 0 === Qs ? Qs = fs.rounding : ns(Qs, 0, 8)), ds(new fs(this), ss, Qs)
      }, ys.toString = ys.valueOf = ys.val = ys.toJSON = function() {
        var ss = this,
          Qs = Cs(ss),
          fs = ss.constructor;
        return rs(ss, Qs <= fs.toExpNeg || Qs >= fs.toExpPos)
      };
      var cs = function() {
        function ss(ss, Qs) {
          var fs, Ts = 0,
            ws = ss.length;
          for (ss = ss.slice(); ws--;) fs = ss[ws] * Qs + Ts, ss[ws] = fs % Os | 0, Ts = fs / Os | 0;
          return Ts && ss.unshift(Ts), ss
        }

        function Qs(ss, Qs, fs, Ts) {
          var ws, Ds;
          if (fs != Ts) Ds = fs > Ts ? 1 : -1;
          else
            for (ws = Ds = 0; ws < fs; ws++)
              if (ss[ws] != Qs[ws]) {
                Ds = ss[ws] > Qs[ws] ? 1 : -1;
                break
              } return Ds
        }

        function fs(ss, Qs, fs) {
          for (var Ts = 0; fs--;) ss[fs] -= Ts, Ts = ss[fs] < Qs[fs] ? 1 : 0, ss[fs] = Ts * Os + ss[fs] - Qs[fs];
          for (; !ss[0] && ss.length > 1;) ss.shift()
        }
        return function(Ts, ws, Ds, Ks) {
          var ls, vs, Us, Hs, as, Bs, As, Ms, ys, es, ns, Ns, cs, Gs, ks, hs, Zs, Ls, ts = Ts.constructor,
            rs = Ts.s == ws.s ? 1 : -1,
            us = Ts.d,
            Is = ws.d;
          if (!Ts.s) return new ts(Ts);
          if (!ws.s) throw Error(Fs + "Division by zero");
          for (vs = Ts.e - ws.e, Zs = Is.length, ks = us.length, Ms = (As = new ts(rs)).d = [], Us = 0; Is[Us] == (us[Us] || 0);) ++Us;
          if (Is[Us] > (us[Us] || 0) && --vs, (Ns = null == Ds ? Ds = ts.precision : Ks ? Ds + (Cs(Ts) - Cs(ws)) + 1 : Ds) < 0) return new ts(0);
          if (Ns = Ns / 7 + 2 | 0, Us = 0, 1 == Zs)
            for (Hs = 0, Is = Is[0], Ns++;
              (Us < ks || Hs) && Ns--; Us++) cs = Hs * Os + (us[Us] || 0), Ms[Us] = cs / Is | 0, Hs = cs % Is | 0;
          else {
            for ((Hs = Os / (Is[0] + 1) | 0) > 1 && (Is = ss(Is, Hs), us = ss(us, Hs), Zs = Is.length, ks = us.length), Gs = Zs, es = (ys = us.slice(0, Zs)).length; es < Zs;) ys[es++] = 0;
            (Ls = Is.slice()).unshift(0), hs = Is[0], Is[1] >= Os / 2 && ++hs;
            do {
              Hs = 0, (ls = Qs(Is, ys, Zs, es)) < 0 ? (ns = ys[0], Zs != es && (ns = ns * Os + (ys[1] || 0)), (Hs = ns / hs | 0) > 1 ? (Hs >= Os && (Hs = Os - 1), 1 == (ls = Qs(as = ss(Is, Hs), ys, Bs = as.length, es = ys.length)) && (Hs--, fs(as, Zs < Bs ? Ls : Is, Bs))) : (0 == Hs && (ls = Hs = 1), as = Is.slice()), (Bs = as.length) < es && as.unshift(0), fs(ys, as, es), -1 == ls && (ls = Qs(Is, ys, Zs, es = ys.length)) < 1 && (Hs++, fs(ys, Zs < es ? Ls : Is, es)), es = ys.length) : 0 === ls && (Hs++, ys = [0]), Ms[Us++] = Hs, ls && ys[0] ? ys[es++] = us[Gs] || 0 : (ys = [us[Gs]], es = 1)
            } while ((Gs++ < ks || void 0 !== ys[0]) && Ns--)
          }
          return Ms[0] || Ms.shift(), As.e = vs, ds(As, Ks ? Ds + Cs(As) + 1 : Ds)
        }
      }();

      function Gs(ss, Qs) {
        var fs, Ts, Ds, Ks, Fs, vs = 0,
          Hs = 0,
          Bs = ss.constructor,
          Os = Bs.precision;
        if (Cs(ss) > 16) throw Error(Us + Cs(ss));
        if (!ss.s) return new Bs(ws);
        for (null == Qs ? (ls = !1, Fs = Os) : Fs = Qs, Ks = new Bs(.03125); ss.abs().gte(.1);) ss = ss.times(Ks), Hs += 5;
        for (Fs += Math.log(as(2, Hs)) / Math.LN10 * 2 + 5 | 0, fs = Ts = Ds = new Bs(ws), Bs.precision = Fs;;) {
          if (Ts = ds(Ts.times(ss), Fs), fs = fs.times(++vs), Ns((Ks = Ds.plus(cs(Ts, fs, Fs))).d).slice(0, Fs) === Ns(Ds.d).slice(0, Fs)) {
            for (; Hs--;) Ds = ds(Ds.times(Ds), Fs);
            return Bs.precision = Os, null == Qs ? (ls = !0, ds(Ds, Os)) : Ds
          }
          Ds = Ks
        }
      }

      function Cs(ss) {
        for (var Qs = 7 * ss.e, fs = ss.d[0]; fs >= 10; fs /= 10) Qs++;
        return Qs
      }

      function ks(ss, Qs, fs) {
        if (Qs > ss.LN10.sd()) throw ls = !0, fs && (ss.precision = fs), Error(Fs + "LN10 precision limit exceeded");
        return ds(new ss(ss.LN10), Qs)
      }

      function hs(ss) {
        for (var Qs = ""; ss--;) Qs += "0";
        return Qs
      }

      function Zs(ss, Qs) {
        var fs, Ts, Ds, Ks, vs, Us, Hs, as, Bs, Os = 1,
          As = ss,
          Ms = As.d,
          ys = As.constructor,
          es = ys.precision;
        if (As.s < 1) throw Error(Fs + (As.s ? "NaN" : "-Infinity"));
        if (As.eq(ws)) return new ys(0);
        if (null == Qs ? (ls = !1, as = es) : as = Qs, As.eq(10)) return null == Qs && (ls = !0), ks(ys, as);
        if (as += 10, ys.precision = as, Ts = (fs = Ns(Ms)).charAt(0), Ks = Cs(As), !(Math.abs(Ks) < 15e14)) return Hs = ks(ys, as + 2, es).times(Ks + ""), As = Zs(new ys(Ts + "." + fs.slice(1)), as - 10).plus(Hs), ys.precision = es, null == Qs ? (ls = !0, ds(As, es)) : As;
        for (; Ts < 7 && 1 != Ts || 1 == Ts && fs.charAt(1) > 3;) Ts = (fs = Ns((As = As.times(ss)).d)).charAt(0), Os++;
        for (Ks = Cs(As), Ts > 1 ? (As = new ys("0." + fs), Ks++) : As = new ys(Ts + "." + fs.slice(1)), Us = vs = As = cs(As.minus(ws), As.plus(ws), as), Bs = ds(As.times(As), as), Ds = 3;;) {
          if (vs = ds(vs.times(Bs), as), Ns((Hs = Us.plus(cs(vs, new ys(Ds), as))).d).slice(0, as) === Ns(Us.d).slice(0, as)) return Us = Us.times(2), 0 !== Ks && (Us = Us.plus(ks(ys, as + 2, es).times(Ks + ""))), Us = cs(Us, new ys(Os), as), ys.precision = es, null == Qs ? (ls = !0, ds(Us, es)) : Us;
          Us = Hs, Ds += 2
        }
      }

      function Ls(ss, Qs) {
        var fs, Ts, ws;
        for ((fs = Qs.indexOf(".")) > -1 && (Qs = Qs.replace(".", "")), (Ts = Qs.search(/e/i)) > 0 ? (fs < 0 && (fs = Ts), fs += +Qs.slice(Ts + 1), Qs = Qs.substring(0, Ts)) : fs < 0 && (fs = Qs.length), Ts = 0; 48 === Qs.charCodeAt(Ts);) ++Ts;
        for (ws = Qs.length; 48 === Qs.charCodeAt(ws - 1);) --ws;
        if (Qs = Qs.slice(Ts, ws)) {
          if (ws -= Ts, fs = fs - Ts - 1, ss.e = Hs(fs / 7), ss.d = [], Ts = (fs + 1) % 7, fs < 0 && (Ts += 7), Ts < ws) {
            for (Ts && ss.d.push(+Qs.slice(0, Ts)), ws -= 7; Ts < ws;) ss.d.push(+Qs.slice(Ts, Ts += 7));
            Ts = 7 - (Qs = Qs.slice(Ts)).length
          } else Ts -= ws;
          for (; Ts--;) Qs += "0";
          if (ss.d.push(+Qs), ls && (ss.e > Ms || ss.e < -Ms)) throw Error(Us + fs)
        } else ss.s = 0, ss.e = 0, ss.d = [0];
        return ss
      }

      function ds(ss, Qs, fs) {
        var Ts, ws, Ds, Ks, Fs, vs, Bs, As, ys = ss.d;
        for (Ks = 1, Ds = ys[0]; Ds >= 10; Ds /= 10) Ks++;
        if ((Ts = Qs - Ks) < 0) Ts += 7, ws = Qs, Bs = ys[As = 0];
        else {
          if ((As = Math.ceil((Ts + 1) / 7)) >= (Ds = ys.length)) return ss;
          for (Bs = Ds = ys[As], Ks = 1; Ds >= 10; Ds /= 10) Ks++;
          ws = (Ts %= 7) - 7 + Ks
        }
        if (void 0 !== fs && (Fs = Bs / (Ds = as(10, Ks - ws - 1)) % 10 | 0, vs = Qs < 0 || void 0 !== ys[As + 1] || Bs % Ds, vs = fs < 4 ? (Fs || vs) && (0 == fs || fs == (ss.s < 0 ? 3 : 2)) : Fs > 5 || 5 == Fs && (4 == fs || vs || 6 == fs && (Ts > 0 ? ws > 0 ? Bs / as(10, Ks - ws) : 0 : ys[As - 1]) % 10 & 1 || fs == (ss.s < 0 ? 8 : 7))), Qs < 1 || !ys[0]) return vs ? (Ds = Cs(ss), ys.length = 1, Qs = Qs - Ds - 1, ys[0] = as(10, (7 - Qs % 7) % 7), ss.e = Hs(-Qs / 7) || 0) : (ys.length = 1, ys[0] = ss.e = ss.s = 0), ss;
        if (0 == Ts ? (ys.length = As, Ds = 1, As--) : (ys.length = As + 1, Ds = as(10, 7 - Ts), ys[As] = ws > 0 ? (Bs / as(10, Ks - ws) % as(10, ws) | 0) * Ds : 0), vs)
          for (;;) {
            if (0 == As) {
              (ys[0] += Ds) == Os && (ys[0] = 1, ++ss.e);
              break
            }
            if (ys[As] += Ds, ys[As] != Os) break;
            ys[As--] = 0, Ds = 1
          }
        for (Ts = ys.length; 0 === ys[--Ts];) ys.pop();
        if (ls && (ss.e > Ms || ss.e < -Ms)) throw Error(Us + Cs(ss));
        return ss
      }

      function ts(ss, Qs) {
        var fs, Ts, ws, Ds, Ks, Fs, vs, Us, Hs, as, Bs = ss.constructor,
          As = Bs.precision;
        if (!ss.s || !Qs.s) return Qs.s ? Qs.s = -Qs.s : Qs = new Bs(ss), ls ? ds(Qs, As) : Qs;
        if (vs = ss.d, as = Qs.d, Ts = Qs.e, Us = ss.e, vs = vs.slice(), Ks = Us - Ts) {
          for ((Hs = Ks < 0) ? (fs = vs, Ks = -Ks, Fs = as.length) : (fs = as, Ts = Us, Fs = vs.length), Ks > (ws = Math.max(Math.ceil(As / 7), Fs) + 2) && (Ks = ws, fs.length = 1), fs.reverse(), ws = Ks; ws--;) fs.push(0);
          fs.reverse()
        } else {
          for ((Hs = (ws = vs.length) < (Fs = as.length)) && (Fs = ws), ws = 0; ws < Fs; ws++)
            if (vs[ws] != as[ws]) {
              Hs = vs[ws] < as[ws];
              break
            } Ks = 0
        }
        for (Hs && (fs = vs, vs = as, as = fs, Qs.s = -Qs.s), Fs = vs.length, ws = as.length - Fs; ws > 0; --ws) vs[Fs++] = 0;
        for (ws = as.length; ws > Ks;) {
          if (vs[--ws] < as[ws]) {
            for (Ds = ws; Ds && 0 === vs[--Ds];) vs[Ds] = Os - 1;
            --vs[Ds], vs[ws] += Os
          }
          vs[ws] -= as[ws]
        }
        for (; 0 === vs[--Fs];) vs.pop();
        for (; 0 === vs[0]; vs.shift()) --Ts;
        return vs[0] ? (Qs.d = vs, Qs.e = Ts, ls ? ds(Qs, As) : Qs) : new Bs(0)
      }

      function rs(ss, Qs, fs) {
        var Ts, ws = Cs(ss),
          Ds = Ns(ss.d),
          Ks = Ds.length;
        return Qs ? (fs && (Ts = fs - Ks) > 0 ? Ds = Ds.charAt(0) + "." + Ds.slice(1) + hs(Ts) : Ks > 1 && (Ds = Ds.charAt(0) + "." + Ds.slice(1)), Ds = Ds + (ws < 0 ? "e" : "e+") + ws) : ws < 0 ? (Ds = "0." + hs(-ws - 1) + Ds, fs && (Ts = fs - Ks) > 0 && (Ds += hs(Ts))) : ws >= Ks ? (Ds += hs(ws + 1 - Ks), fs && (Ts = fs - ws - 1) > 0 && (Ds = Ds + "." + hs(Ts))) : ((Ts = ws + 1) < Ks && (Ds = Ds.slice(0, Ts) + "." + Ds.slice(Ts)), fs && (Ts = fs - Ks) > 0 && (ws + 1 === Ks && (Ds += "."), Ds += hs(Ts))), ss.s < 0 ? "-" + Ds : Ds
      }

      function us(ss, Qs) {
        if (ss.length > Qs) return ss.length = Qs, !0
      }

      function Is(ss) {
        if (!ss || "object" !== typeof ss) throw Error(Fs + "Object expected");
        var Qs, fs, Ts, ws = ["precision", 1, Ds, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (Qs = 0; Qs < ws.length; Qs += 3)
          if (void 0 !== (Ts = ss[fs = ws[Qs]])) {
            if (!(Hs(Ts) === Ts && Ts >= ws[Qs + 1] && Ts <= ws[Qs + 2])) throw Error(vs + fs + ": " + Ts);
            this[fs] = Ts
          } if (void 0 !== (Ts = ss[fs = "LN10"])) {
          if (Ts != Math.LN10) throw Error(vs + fs + ": " + Ts);
          this[fs] = new this(Ts)
        }
        return this
      }
      Ks = function ss(Qs) {
        var fs, Ts, ws;

        function Ds(ss) {
          var Qs = this;
          if (!(Qs instanceof Ds)) return new Ds(ss);
          if (Qs.constructor = Ds, ss instanceof Ds) return Qs.s = ss.s, Qs.e = ss.e, void(Qs.d = (ss = ss.d) ? ss.slice() : ss);
          if ("number" === typeof ss) {
            if (0 * ss !== 0) throw Error(vs + ss);
            if (ss > 0) Qs.s = 1;
            else {
              if (!(ss < 0)) return Qs.s = 0, Qs.e = 0, void(Qs.d = [0]);
              ss = -ss, Qs.s = -1
            }
            return ss === ~~ss && ss < 1e7 ? (Qs.e = 0, void(Qs.d = [ss])) : Ls(Qs, ss.toString())
          }
          if ("string" !== typeof ss) throw Error(vs + ss);
          if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), Qs.s = -1) : Qs.s = 1, !Bs.test(ss)) throw Error(vs + ss);
          Ls(Qs, ss)
        }
        if (Ds.prototype = ys, Ds.ROUND_UP = 0, Ds.ROUND_DOWN = 1, Ds.ROUND_CEIL = 2, Ds.ROUND_FLOOR = 3, Ds.ROUND_HALF_UP = 4, Ds.ROUND_HALF_DOWN = 5, Ds.ROUND_HALF_EVEN = 6, Ds.ROUND_HALF_CEIL = 7, Ds.ROUND_HALF_FLOOR = 8, Ds.clone = ss, Ds.config = Ds.set = Is, void 0 === Qs && (Qs = {}), Qs)
          for (ws = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], fs = 0; fs < ws.length;) Qs.hasOwnProperty(Ts = ws[fs++]) || (Qs[Ts] = this[Ts]);
        return Ds.config(Qs), Ds
      }(Ks), Ks.default = Ks.Decimal = Ks, ws = new Ks(1), void 0 === (Ts = function() {
        return Ks
      }.call(Qs, fs, Qs, ss)) || (ss.exports = Ts)
    }()
  },
  6941: (ss, Qs, fs) => {
    var Ts = fs(6400)(fs(6245), "DataView");
    ss.exports = Ts
  },
  6388: (ss, Qs, fs) => {
    var Ts = fs(6392),
      ws = fs(6453),
      Ds = fs(6459),
      Ks = fs(6463),
      ls = fs(6469);

    function Fs(ss) {
      var Qs = -1,
        fs = null == ss ? 0 : ss.length;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }
    Fs.prototype.clear = Ts, Fs.prototype.delete = ws, Fs.prototype.get = Ds, Fs.prototype.has = Ks, Fs.prototype.set = ls, ss.exports = Fs
  },
  6475: (ss, Qs, fs) => {
    var Ts = fs(6478),
      ws = fs(6487),
      Ds = fs(6503),
      Ks = fs(6508),
      ls = fs(6513);

    function Fs(ss) {
      var Qs = -1,
        fs = null == ss ? 0 : ss.length;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }
    Fs.prototype.clear = Ts, Fs.prototype.delete = ws, Fs.prototype.get = Ds, Fs.prototype.has = Ks, Fs.prototype.set = ls, ss.exports = Fs
  },
  6520: (ss, Qs, fs) => {
    var Ts = fs(6400)(fs(6245), "Map");
    ss.exports = Ts
  },
  6376: (ss, Qs, fs) => {
    var Ts = fs(6379),
      ws = fs(6529),
      Ds = fs(6542),
      Ks = fs(6544),
      ls = fs(6549);

    function Fs(ss) {
      var Qs = -1,
        fs = null == ss ? 0 : ss.length;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }
    Fs.prototype.clear = Ts, Fs.prototype.delete = ws, Fs.prototype.get = Ds, Fs.prototype.has = Ks, Fs.prototype.set = ls, ss.exports = Fs
  },
  6950: (ss, Qs, fs) => {
    var Ts = fs(6400)(fs(6245), "Promise");
    ss.exports = Ts
  },
  6959: (ss, Qs, fs) => {
    var Ts = fs(6400)(fs(6245), "Set");
    ss.exports = Ts
  },
  6779: (ss, Qs, fs) => {
    var Ts = fs(6376),
      ws = fs(6785),
      Ds = fs(6788);

    function Ks(ss) {
      var Qs = -1,
        fs = null == ss ? 0 : ss.length;
      for (this.__data__ = new Ts; ++Qs < fs;) this.add(ss[Qs])
    }
    Ks.prototype.add = Ks.prototype.push = ws, Ks.prototype.has = Ds, ss.exports = Ks
  },
  6721: (ss, Qs, fs) => {
    var Ts = fs(6475),
      ws = fs(6729),
      Ds = fs(6736),
      Ks = fs(6745),
      ls = fs(6749),
      Fs = fs(6756);

    function vs(ss) {
      var Qs = this.__data__ = new Ts(ss);
      this.size = Qs.size
    }
    vs.prototype.clear = ws, vs.prototype.delete = Ds, vs.prototype.get = Ks, vs.prototype.has = ls, vs.prototype.set = Fs, ss.exports = vs
  },
  6281: (ss, Qs, fs) => {
    var Ts = fs(6245).Symbol;
    ss.exports = Ts
  },
  6807: (ss, Qs, fs) => {
    var Ts = fs(6245).Uint8Array;
    ss.exports = Ts
  },
  6962: (ss, Qs, fs) => {
    var Ts = fs(6400)(fs(6245), "WeakMap");
    ss.exports = Ts
  },
  7077: ss => {
    ss.exports = function(ss, Qs, fs) {
      switch (fs.length) {
        case 0:
          return ss.call(Qs);
        case 1:
          return ss.call(Qs, fs[0]);
        case 2:
          return ss.call(Qs, fs[0], fs[1]);
        case 3:
          return ss.call(Qs, fs[0], fs[1], fs[2])
      }
      return ss.apply(Qs, fs)
    }
  },
  7406: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = null == ss ? 0 : ss.length; ++fs < Ts;)
        if (!Qs(ss[fs], fs, ss)) return !1;
      return !0
    }
  },
  6842: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = null == ss ? 0 : ss.length, ws = 0, Ds = []; ++fs < Ts;) {
        var Ks = ss[fs];
        Qs(Ks, fs, ss) && (Ds[ws++] = Ks)
      }
      return Ds
    }
  },
  7141: (ss, Qs, fs) => {
    var Ts = fs(7149);
    ss.exports = function(ss, Qs) {
      return !!(null == ss ? 0 : ss.length) && Ts(ss, Qs, 0) > -1
    }
  },
  7159: ss => {
    ss.exports = function(ss, Qs, fs) {
      for (var Ts = -1, ws = null == ss ? 0 : ss.length; ++Ts < ws;)
        if (fs(Qs, ss[Ts])) return !0;
      return !1
    }
  },
  6865: (ss, Qs, fs) => {
    var Ts = fs(6870),
      ws = fs(6685),
      Ds = fs(6315),
      Ks = fs(6872),
      ls = fs(6655),
      Fs = fs(6886),
      vs = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, Qs) {
      var fs = Ds(ss),
        Us = !fs && ws(ss),
        Hs = !fs && !Us && Ks(ss),
        as = !fs && !Us && !Hs && Fs(ss),
        Bs = fs || Us || Hs || as,
        Os = Bs ? Ts(ss.length, String) : [],
        As = Os.length;
      for (var Ms in ss) !Qs && !vs.call(ss, Ms) || Bs && ("length" == Ms || Hs && ("offset" == Ms || "parent" == Ms) || as && ("buffer" == Ms || "byteLength" == Ms || "byteOffset" == Ms) || ls(Ms, As)) || Os.push(Ms);
      return Os
    }
  },
  6567: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = null == ss ? 0 : ss.length, ws = Array(Ts); ++fs < Ts;) ws[fs] = Qs(ss[fs], fs, ss);
      return ws
    }
  },
  6677: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = Qs.length, ws = ss.length; ++fs < Ts;) ss[ws + fs] = Qs[fs];
      return ss
    }
  },
  6794: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = null == ss ? 0 : ss.length; ++fs < Ts;)
        if (Qs(ss[fs], fs, ss)) return !0;
      return !1
    }
  },
  7219: ss => {
    ss.exports = function(ss) {
      return ss.split("")
    }
  },
  6492: (ss, Qs, fs) => {
    var Ts = fs(6501);
    ss.exports = function(ss, Qs) {
      for (var fs = ss.length; fs--;)
        if (Ts(ss[fs][0], Qs)) return fs;
      return -1
    }
  },
  7388: (ss, Qs, fs) => {
    var Ts = fs(7095);
    ss.exports = function(ss, Qs, fs) {
      "__proto__" == Qs && Ts ? Ts(ss, Qs, {
        configurable: !0,
        enumerable: !0,
        value: fs,
        writable: !0
      }) : ss[Qs] = fs
    }
  },
  7030: (ss, Qs, fs) => {
    var Ts = fs(7038),
      ws = fs(7052)(Ts);
    ss.exports = ws
  },
  7409: (ss, Qs, fs) => {
    var Ts = fs(7030);
    ss.exports = function(ss, Qs) {
      var fs = !0;
      return Ts(ss, (function(ss, Ts, ws) {
        return fs = !!Qs(ss, Ts, ws)
      })), fs
    }
  },
  7294: (ss, Qs, fs) => {
    var Ts = fs(6268);
    ss.exports = function(ss, Qs, fs) {
      for (var ws = -1, Ds = ss.length; ++ws < Ds;) {
        var Ks = ss[ws],
          ls = Qs(Ks);
        if (null != ls && (void 0 === Fs ? ls === ls && !Ts(ls) : fs(ls, Fs))) var Fs = ls,
          vs = Ks
      }
      return vs
    }
  },
  7151: ss => {
    ss.exports = function(ss, Qs, fs, Ts) {
      for (var ws = ss.length, Ds = fs + (Ts ? 1 : -1); Ts ? Ds-- : ++Ds < ws;)
        if (Qs(ss[Ds], Ds, ss)) return Ds;
      return -1
    }
  },
  6672: (ss, Qs, fs) => {
    var Ts = fs(6677),
      ws = fs(6681);
    ss.exports = function ss(Qs, fs, Ds, Ks, ls) {
      var Fs = -1,
        vs = Qs.length;
      for (Ds || (Ds = ws), ls || (ls = []); ++Fs < vs;) {
        var Us = Qs[Fs];
        fs > 0 && Ds(Us) ? fs > 1 ? ss(Us, fs - 1, Ds, Ks, ls) : Ts(ls, Us) : Ks || (ls[ls.length] = Us)
      }
      return ls
    }
  },
  7045: (ss, Qs, fs) => {
    var Ts = fs(7048)();
    ss.exports = Ts
  },
  7038: (ss, Qs, fs) => {
    var Ts = fs(7045),
      ws = fs(6857);
    ss.exports = function(ss, Qs) {
      return ss && Ts(ss, Qs, ws)
    }
  },
  6337: (ss, Qs, fs) => {
    var Ts = fs(6343),
      ws = fs(6570);
    ss.exports = function(ss, Qs) {
      for (var fs = 0, Ds = (Qs = Ts(Qs, ss)).length; null != ss && fs < Ds;) ss = ss[ws(Qs[fs++])];
      return fs && fs == Ds ? ss : void 0
    }
  },
  6829: (ss, Qs, fs) => {
    var Ts = fs(6677),
      ws = fs(6315);
    ss.exports = function(ss, Qs, fs) {
      var Ds = Qs(ss);
      return ws(ss) ? Ds : Ts(Ds, fs(ss))
    }
  },
  6276: (ss, Qs, fs) => {
    var Ts = fs(6281),
      ws = fs(6284),
      Ds = fs(6292),
      Ks = Ts ? Ts.toStringTag : void 0;
    ss.exports = function(ss) {
      return null == ss ? void 0 === ss ? "[object Undefined]" : "[object Null]" : Ks && Ks in Object(ss) ? ws(ss) : Ds(ss)
    }
  },
  7300: ss => {
    ss.exports = function(ss, Qs) {
      return ss > Qs
    }
  },
  6993: ss => {
    ss.exports = function(ss, Qs) {
      return null != ss && Qs in Object(ss)
    }
  },
  7149: (ss, Qs, fs) => {
    var Ts = fs(7151),
      ws = fs(7155),
      Ds = fs(7157);
    ss.exports = function(ss, Qs, fs) {
      return Qs === Qs ? Ds(ss, Qs, fs) : Ts(ss, ws, fs)
    }
  },
  6691: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6300);
    ss.exports = function(ss) {
      return ws(ss) && "[object Arguments]" == Ts(ss)
    }
  },
  6765: (ss, Qs, fs) => {
    var Ts = fs(6771),
      ws = fs(6300);
    ss.exports = function ss(Qs, fs, Ds, Ks, ls) {
      return Qs === fs || (null == Qs || null == fs || !ws(Qs) && !ws(fs) ? Qs !== Qs && fs !== fs : Ts(Qs, fs, Ds, Ks, ss, ls))
    }
  },
  6771: (ss, Qs, fs) => {
    var Ts = fs(6721),
      ws = fs(6773),
      Ds = fs(6802),
      Ks = fs(6821),
      ls = fs(6936),
      Fs = fs(6315),
      vs = fs(6872),
      Us = fs(6886),
      Hs = "[object Arguments]",
      as = "[object Array]",
      Bs = "[object Object]",
      Os = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, Qs, fs, As, Ms, ys) {
      var es = Fs(ss),
        ns = Fs(Qs),
        Ns = es ? as : ls(ss),
        cs = ns ? as : ls(Qs),
        Gs = (Ns = Ns == Hs ? Bs : Ns) == Bs,
        Cs = (cs = cs == Hs ? Bs : cs) == Bs,
        ks = Ns == cs;
      if (ks && vs(ss)) {
        if (!vs(Qs)) return !1;
        es = !0, Gs = !1
      }
      if (ks && !Gs) return ys || (ys = new Ts), es || Us(ss) ? ws(ss, Qs, fs, As, Ms, ys) : Ds(ss, Qs, Ns, fs, As, Ms, ys);
      if (!(1 & fs)) {
        var hs = Gs && Os.call(ss, "__wrapped__"),
          Zs = Cs && Os.call(Qs, "__wrapped__");
        if (hs || Zs) {
          var Ls = hs ? ss.value() : ss,
            ds = Zs ? Qs.value() : Qs;
          return ys || (ys = new Ts), Ms(Ls, ds, fs, As, ys)
        }
      }
      return !!ks && (ys || (ys = new Ts), Ks(ss, Qs, fs, As, Ms, ys))
    }
  },
  6715: (ss, Qs, fs) => {
    var Ts = fs(6721),
      ws = fs(6765);
    ss.exports = function(ss, Qs, fs, Ds) {
      var Ks = fs.length,
        ls = Ks,
        Fs = !Ds;
      if (null == ss) return !ls;
      for (ss = Object(ss); Ks--;) {
        var vs = fs[Ks];
        if (Fs && vs[2] ? vs[1] !== ss[vs[0]] : !(vs[0] in ss)) return !1
      }
      for (; ++Ks < ls;) {
        var Us = (vs = fs[Ks])[0],
          Hs = ss[Us],
          as = vs[1];
        if (Fs && vs[2]) {
          if (void 0 === Hs && !(Us in ss)) return !1
        } else {
          var Bs = new Ts;
          if (Ds) var Os = Ds(Hs, as, Us, ss, Qs, Bs);
          if (!(void 0 === Os ? ws(as, Hs, 3, Ds, Bs) : Os)) return !1
        }
      }
      return !0
    }
  },
  7155: ss => {
    ss.exports = function(ss) {
      return ss !== ss
    }
  },
  6408: (ss, Qs, fs) => {
    var Ts = fs(6416),
      ws = fs(6425),
      Ds = fs(6230),
      Ks = fs(6441),
      ls = /^\[object .+?Constructor\]$/,
      Fs = Function.prototype,
      vs = Object.prototype,
      Us = Fs.toString,
      Hs = vs.hasOwnProperty,
      as = RegExp("^" + Us.call(Hs).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ss.exports = function(ss) {
      return !(!Ds(ss) || ws(ss)) && (Ts(ss) ? as : ls).test(Ks(ss))
    }
  },
  6891: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6646),
      Ds = fs(6300),
      Ks = {};
    Ks["[object Float32Array]"] = Ks["[object Float64Array]"] = Ks["[object Int8Array]"] = Ks["[object Int16Array]"] = Ks["[object Int32Array]"] = Ks["[object Uint8Array]"] = Ks["[object Uint8ClampedArray]"] = Ks["[object Uint16Array]"] = Ks["[object Uint32Array]"] = !0, Ks["[object Arguments]"] = Ks["[object Array]"] = Ks["[object ArrayBuffer]"] = Ks["[object Boolean]"] = Ks["[object DataView]"] = Ks["[object Date]"] = Ks["[object Error]"] = Ks["[object Function]"] = Ks["[object Map]"] = Ks["[object Number]"] = Ks["[object Object]"] = Ks["[object RegExp]"] = Ks["[object Set]"] = Ks["[object String]"] = Ks["[object WeakMap]"] = !1, ss.exports = function(ss) {
      return Ds(ss) && ws(ss.length) && !!Ks[Ts(ss)]
    }
  },
  6704: (ss, Qs, fs) => {
    var Ts = fs(6706),
      ws = fs(6984),
      Ds = fs(7004),
      Ks = fs(6315),
      ls = fs(7009);
    ss.exports = function(ss) {
      return "function" == typeof ss ? ss : null == ss ? Ds : "object" == typeof ss ? Ks(ss) ? ws(ss[0], ss[1]) : Ts(ss) : ls(ss)
    }
  },
  6909: (ss, Qs, fs) => {
    var Ts = fs(6912),
      ws = fs(6920),
      Ds = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      if (!Ts(ss)) return ws(ss);
      var Qs = [];
      for (var fs in Object(ss)) Ds.call(ss, fs) && "constructor" != fs && Qs.push(fs);
      return Qs
    }
  },
  7315: ss => {
    ss.exports = function(ss, Qs) {
      return ss < Qs
    }
  },
  7023: (ss, Qs, fs) => {
    var Ts = fs(7030),
      ws = fs(6643);
    ss.exports = function(ss, Qs) {
      var fs = -1,
        Ds = ws(ss) ? Array(ss.length) : [];
      return Ts(ss, (function(ss, Ts, ws) {
        Ds[++fs] = Qs(ss, Ts, ws)
      })), Ds
    }
  },
  6706: (ss, Qs, fs) => {
    var Ts = fs(6715),
      ws = fs(6967),
      Ds = fs(6982);
    ss.exports = function(ss) {
      var Qs = ws(ss);
      return 1 == Qs.length && Qs[0][2] ? Ds(Qs[0][0], Qs[0][1]) : function(fs) {
        return fs === ss || Ts(fs, ss, Qs)
      }
    }
  },
  6984: (ss, Qs, fs) => {
    var Ts = fs(6765),
      ws = fs(6330),
      Ds = fs(6988),
      Ks = fs(6352),
      ls = fs(6974),
      Fs = fs(6982),
      vs = fs(6570);
    ss.exports = function(ss, Qs) {
      return Ks(ss) && ls(Qs) ? Fs(vs(ss), Qs) : function(fs) {
        var Ks = ws(fs, ss);
        return void 0 === Ks && Ks === Qs ? Ds(fs, ss) : Ts(Qs, Ks, 3)
      }
    }
  },
  6699: (ss, Qs, fs) => {
    var Ts = fs(6567),
      ws = fs(6337),
      Ds = fs(6704),
      Ks = fs(7023),
      ls = fs(7058),
      Fs = fs(6899),
      vs = fs(7065),
      Us = fs(7004),
      Hs = fs(6315);
    ss.exports = function(ss, Qs, fs) {
      Qs = Qs.length ? Ts(Qs, (function(ss) {
        return Hs(ss) ? function(Qs) {
          return ws(Qs, 1 === ss.length ? ss[0] : ss)
        } : ss
      })) : [Us];
      var as = -1;
      Qs = Ts(Qs, Fs(Ds));
      var Bs = Ks(ss, (function(ss, fs, ws) {
        return {
          criteria: Ts(Qs, (function(Qs) {
            return Qs(ss)
          })),
          index: ++as,
          value: ss
        }
      }));
      return ls(Bs, (function(ss, Qs) {
        return vs(ss, Qs, fs)
      }))
    }
  },
  7015: ss => {
    ss.exports = function(ss) {
      return function(Qs) {
        return null == Qs ? void 0 : Qs[ss]
      }
    }
  },
  7021: (ss, Qs, fs) => {
    var Ts = fs(6337);
    ss.exports = function(ss) {
      return function(Qs) {
        return Ts(Qs, ss)
      }
    }
  },
  6636: ss => {
    var Qs = Math.ceil,
      fs = Math.max;
    ss.exports = function(ss, Ts, ws, Ds) {
      for (var Ks = -1, ls = fs(Qs((Ts - ss) / (ws || 1)), 0), Fs = Array(ls); ls--;) Fs[Ds ? ls : ++Ks] = ss, ss += ws;
      return Fs
    }
  },
  7072: (ss, Qs, fs) => {
    var Ts = fs(7004),
      ws = fs(7075),
      Ds = fs(7080);
    ss.exports = function(ss, Qs) {
      return Ds(ws(ss, Qs, Ts), ss + "")
    }
  },
  7085: (ss, Qs, fs) => {
    var Ts = fs(7089),
      ws = fs(7095),
      Ds = fs(7004),
      Ks = ws ? function(ss, Qs) {
        return ws(ss, "toString", {
          configurable: !0,
          enumerable: !1,
          value: Ts(Qs),
          writable: !0
        })
      } : Ds;
    ss.exports = Ks
  },
  7208: ss => {
    ss.exports = function(ss, Qs, fs) {
      var Ts = -1,
        ws = ss.length;
      Qs < 0 && (Qs = -Qs > ws ? 0 : ws + Qs), (fs = fs > ws ? ws : fs) < 0 && (fs += ws), ws = Qs > fs ? 0 : fs - Qs >>> 0, Qs >>>= 0;
      for (var Ds = Array(ws); ++Ts < ws;) Ds[Ts] = ss[Ts + Qs];
      return Ds
    }
  },
  7472: (ss, Qs, fs) => {
    var Ts = fs(7030);
    ss.exports = function(ss, Qs) {
      var fs;
      return Ts(ss, (function(ss, Ts, ws) {
        return !(fs = Qs(ss, Ts, ws))
      })), !!fs
    }
  },
  7058: ss => {
    ss.exports = function(ss, Qs) {
      var fs = ss.length;
      for (ss.sort(Qs); fs--;) ss[fs] = ss[fs].value;
      return ss
    }
  },
  6870: ss => {
    ss.exports = function(ss, Qs) {
      for (var fs = -1, Ts = Array(ss); ++fs < ss;) Ts[fs] = Qs(fs);
      return Ts
    }
  },
  6559: (ss, Qs, fs) => {
    var Ts = fs(6281),
      ws = fs(6567),
      Ds = fs(6315),
      Ks = fs(6268),
      ls = Ts ? Ts.prototype : void 0,
      Fs = ls ? ls.toString : void 0;
    ss.exports = function ss(Qs) {
      if ("string" == typeof Qs) return Qs;
      if (Ds(Qs)) return ws(Qs, ss) + "";
      if (Ks(Qs)) return Fs ? Fs.call(Qs) : "";
      var fs = Qs + "";
      return "0" == fs && 1 / Qs == -1 / 0 ? "-0" : fs
    }
  },
  6257: (ss, Qs, fs) => {
    var Ts = fs(6266),
      ws = /^\s+/;
    ss.exports = function(ss) {
      return ss ? ss.slice(0, Ts(ss) + 1).replace(ws, "") : ss
    }
  },
  6899: ss => {
    ss.exports = function(ss) {
      return function(Qs) {
        return ss(Qs)
      }
    }
  },
  7136: (ss, Qs, fs) => {
    var Ts = fs(6779),
      ws = fs(7141),
      Ds = fs(7159),
      Ks = fs(6796),
      ls = fs(7167),
      Fs = fs(6816);
    ss.exports = function(ss, Qs, fs) {
      var vs = -1,
        Us = ws,
        Hs = ss.length,
        as = !0,
        Bs = [],
        Os = Bs;
      if (fs) as = !1, Us = Ds;
      else if (Hs >= 200) {
        var As = Qs ? null : ls(ss);
        if (As) return Fs(As);
        as = !1, Us = Ks, Os = new Ts
      } else Os = Qs ? [] : Bs;
      ss: for (; ++vs < Hs;) {
        var Ms = ss[vs],
          ys = Qs ? Qs(Ms) : Ms;
        if (Ms = fs || 0 !== Ms ? Ms : 0, as && ys === ys) {
          for (var es = Os.length; es--;)
            if (Os[es] === ys) continue ss;
          Qs && Os.push(ys), Bs.push(Ms)
        } else Us(Os, ys, fs) || (Os !== Bs && Os.push(ys), Bs.push(Ms))
      }
      return Bs
    }
  },
  6796: ss => {
    ss.exports = function(ss, Qs) {
      return ss.has(Qs)
    }
  },
  6343: (ss, Qs, fs) => {
    var Ts = fs(6315),
      ws = fs(6352),
      Ds = fs(6356),
      Ks = fs(6553);
    ss.exports = function(ss, Qs) {
      return Ts(ss) ? ss : ws(ss, Qs) ? [ss] : Ds(Ks(ss))
    }
  },
  7202: (ss, Qs, fs) => {
    var Ts = fs(7208);
    ss.exports = function(ss, Qs, fs) {
      var ws = ss.length;
      return fs = void 0 === fs ? ws : fs, !Qs && fs >= ws ? ss : Ts(ss, Qs, fs)
    }
  },
  7070: (ss, Qs, fs) => {
    var Ts = fs(6268);
    ss.exports = function(ss, Qs) {
      if (ss !== Qs) {
        var fs = void 0 !== ss,
          ws = null === ss,
          Ds = ss === ss,
          Ks = Ts(ss),
          ls = void 0 !== Qs,
          Fs = null === Qs,
          vs = Qs === Qs,
          Us = Ts(Qs);
        if (!Fs && !Us && !Ks && ss > Qs || Ks && ls && vs && !Fs && !Us || ws && ls && vs || !fs && vs || !Ds) return 1;
        if (!ws && !Ks && !Us && ss < Qs || Us && fs && Ds && !ws && !Ks || Fs && fs && Ds || !ls && Ds || !vs) return -1
      }
      return 0
    }
  },
  7065: (ss, Qs, fs) => {
    var Ts = fs(7070);
    ss.exports = function(ss, Qs, fs) {
      for (var ws = -1, Ds = ss.criteria, Ks = Qs.criteria, ls = Ds.length, Fs = fs.length; ++ws < ls;) {
        var vs = Ts(Ds[ws], Ks[ws]);
        if (vs) return ws >= Fs ? vs : vs * ("desc" == fs[ws] ? -1 : 1)
      }
      return ss.index - Qs.index
    }
  },
  6432: (ss, Qs, fs) => {
    var Ts = fs(6245)["__core-js_shared__"];
    ss.exports = Ts
  },
  7052: (ss, Qs, fs) => {
    var Ts = fs(6643);
    ss.exports = function(ss, Qs) {
      return function(fs, ws) {
        if (null == fs) return fs;
        if (!Ts(fs)) return ss(fs, ws);
        for (var Ds = fs.length, Ks = Qs ? Ds : -1, ls = Object(fs);
          (Qs ? Ks-- : ++Ks < Ds) && !1 !== ws(ls[Ks], Ks, ls););
        return fs
      }
    }
  },
  7048: ss => {
    ss.exports = function(ss) {
      return function(Qs, fs, Ts) {
        for (var ws = -1, Ds = Object(Qs), Ks = Ts(Qs), ls = Ks.length; ls--;) {
          var Fs = Ks[ss ? ls : ++ws];
          if (!1 === fs(Ds[Fs], Fs, Ds)) break
        }
        return Qs
      }
    }
  },
  7194: (ss, Qs, fs) => {
    var Ts = fs(7202),
      ws = fs(7212),
      Ds = fs(7216),
      Ks = fs(6553);
    ss.exports = function(ss) {
      return function(Qs) {
        Qs = Ks(Qs);
        var fs = ws(Qs) ? Ds(Qs) : void 0,
          ls = fs ? fs[0] : Qs.charAt(0),
          Fs = fs ? Ts(fs, 1).join("") : Qs.slice(1);
        return ls[ss]() + Fs
      }
    }
  },
  7486: (ss, Qs, fs) => {
    var Ts = fs(6704),
      ws = fs(6643),
      Ds = fs(6857);
    ss.exports = function(ss) {
      return function(Qs, fs, Ks) {
        var ls = Object(Qs);
        if (!ws(Qs)) {
          var Fs = Ts(fs, 3);
          Qs = Ds(Qs), fs = function(ss) {
            return Fs(ls[ss], ss, ls)
          }
        }
        var vs = ss(Qs, fs, Ks);
        return vs > -1 ? ls[Fs ? Qs[vs] : vs] : void 0
      }
    }
  },
  6632: (ss, Qs, fs) => {
    var Ts = fs(6636),
      ws = fs(6638),
      Ds = fs(6661);
    ss.exports = function(ss) {
      return function(Qs, fs, Ks) {
        return Ks && "number" != typeof Ks && ws(Qs, fs, Ks) && (fs = Ks = void 0), Qs = Ds(Qs), void 0 === fs ? (fs = Qs, Qs = 0) : fs = Ds(fs), Ks = void 0 === Ks ? Qs < fs ? 1 : -1 : Ds(Ks), Ts(Qs, fs, Ks, ss)
      }
    }
  },
  7167: (ss, Qs, fs) => {
    var Ts = fs(6959),
      ws = fs(7172),
      Ds = fs(6816),
      Ks = Ts && 1 / Ds(new Ts([, -0]))[1] == 1 / 0 ? function(ss) {
        return new Ts(ss)
      } : ws;
    ss.exports = Ks
  },
  7095: (ss, Qs, fs) => {
    var Ts = fs(6400),
      ws = function() {
        try {
          var ss = Ts(Object, "defineProperty");
          return ss({}, "", {}), ss
        } catch (Qs) {}
      }();
    ss.exports = ws
  },
  6773: (ss, Qs, fs) => {
    var Ts = fs(6779),
      ws = fs(6794),
      Ds = fs(6796);
    ss.exports = function(ss, Qs, fs, Ks, ls, Fs) {
      var vs = 1 & fs,
        Us = ss.length,
        Hs = Qs.length;
      if (Us != Hs && !(vs && Hs > Us)) return !1;
      var as = Fs.get(ss),
        Bs = Fs.get(Qs);
      if (as && Bs) return as == Qs && Bs == ss;
      var Os = -1,
        As = !0,
        Ms = 2 & fs ? new Ts : void 0;
      for (Fs.set(ss, Qs), Fs.set(Qs, ss); ++Os < Us;) {
        var ys = ss[Os],
          es = Qs[Os];
        if (Ks) var ns = vs ? Ks(es, ys, Os, Qs, ss, Fs) : Ks(ys, es, Os, ss, Qs, Fs);
        if (void 0 !== ns) {
          if (ns) continue;
          As = !1;
          break
        }
        if (Ms) {
          if (!ws(Qs, (function(ss, Qs) {
              if (!Ds(Ms, Qs) && (ys === ss || ls(ys, ss, fs, Ks, Fs))) return Ms.push(Qs)
            }))) {
            As = !1;
            break
          }
        } else if (ys !== es && !ls(ys, es, fs, Ks, Fs)) {
          As = !1;
          break
        }
      }
      return Fs.delete(ss), Fs.delete(Qs), As
    }
  },
  6802: (ss, Qs, fs) => {
    var Ts = fs(6281),
      ws = fs(6807),
      Ds = fs(6501),
      Ks = fs(6773),
      ls = fs(6812),
      Fs = fs(6816),
      vs = Ts ? Ts.prototype : void 0,
      Us = vs ? vs.valueOf : void 0;
    ss.exports = function(ss, Qs, fs, Ts, vs, Hs, as) {
      switch (fs) {
        case "[object DataView]":
          if (ss.byteLength != Qs.byteLength || ss.byteOffset != Qs.byteOffset) return !1;
          ss = ss.buffer, Qs = Qs.buffer;
        case "[object ArrayBuffer]":
          return !(ss.byteLength != Qs.byteLength || !Hs(new ws(ss), new ws(Qs)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Ds(+ss, +Qs);
        case "[object Error]":
          return ss.name == Qs.name && ss.message == Qs.message;
        case "[object RegExp]":
        case "[object String]":
          return ss == Qs + "";
        case "[object Map]":
          var Bs = ls;
        case "[object Set]":
          var Os = 1 & Ts;
          if (Bs || (Bs = Fs), ss.size != Qs.size && !Os) return !1;
          var As = as.get(ss);
          if (As) return As == Qs;
          Ts |= 2, as.set(ss, Qs);
          var Ms = Ks(Bs(ss), Bs(Qs), Ts, vs, Hs, as);
          return as.delete(ss), Ms;
        case "[object Symbol]":
          if (Us) return Us.call(ss) == Us.call(Qs)
      }
      return !1
    }
  },
  6821: (ss, Qs, fs) => {
    var Ts = fs(6826),
      ws = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, Qs, fs, Ds, Ks, ls) {
      var Fs = 1 & fs,
        vs = Ts(ss),
        Us = vs.length;
      if (Us != Ts(Qs).length && !Fs) return !1;
      for (var Hs = Us; Hs--;) {
        var as = vs[Hs];
        if (!(Fs ? as in Qs : ws.call(Qs, as))) return !1
      }
      var Bs = ls.get(ss),
        Os = ls.get(Qs);
      if (Bs && Os) return Bs == Qs && Os == ss;
      var As = !0;
      ls.set(ss, Qs), ls.set(Qs, ss);
      for (var Ms = Fs; ++Hs < Us;) {
        var ys = ss[as = vs[Hs]],
          es = Qs[as];
        if (Ds) var ns = Fs ? Ds(es, ys, as, Qs, ss, ls) : Ds(ys, es, as, ss, Qs, ls);
        if (!(void 0 === ns ? ys === es || Ks(ys, es, fs, Ds, ls) : ns)) {
          As = !1;
          break
        }
        Ms || (Ms = "constructor" == as)
      }
      if (As && !Ms) {
        var Ns = ss.constructor,
          cs = Qs.constructor;
        Ns == cs || !("constructor" in ss) || !("constructor" in Qs) || "function" == typeof Ns && Ns instanceof Ns && "function" == typeof cs && cs instanceof cs || (As = !1)
      }
      return ls.delete(ss), ls.delete(Qs), As
    }
  },
  6249: (ss, Qs, fs) => {
    var Ts = "object" == typeof fs.g && fs.g && fs.g.Object === Object && fs.g;
    ss.exports = Ts
  },
  6826: (ss, Qs, fs) => {
    var Ts = fs(6829),
      ws = fs(6835),
      Ds = fs(6857);
    ss.exports = function(ss) {
      return Ts(ss, Ds, ws)
    }
  },
  6533: (ss, Qs, fs) => {
    var Ts = fs(6539);
    ss.exports = function(ss, Qs) {
      var fs = ss.__data__;
      return Ts(Qs) ? fs["string" == typeof Qs ? "string" : "hash"] : fs.map
    }
  },
  6967: (ss, Qs, fs) => {
    var Ts = fs(6974),
      ws = fs(6857);
    ss.exports = function(ss) {
      for (var Qs = ws(ss), fs = Qs.length; fs--;) {
        var Ds = Qs[fs],
          Ks = ss[Ds];
        Qs[fs] = [Ds, Ks, Ts(Ks)]
      }
      return Qs
    }
  },
  6400: (ss, Qs, fs) => {
    var Ts = fs(6408),
      ws = fs(6450);
    ss.exports = function(ss, Qs) {
      var fs = ws(ss, Qs);
      return Ts(fs) ? fs : void 0
    }
  },
  7444: (ss, Qs, fs) => {
    var Ts = fs(6928)(Object.getPrototypeOf, Object);
    ss.exports = Ts
  },
  6284: (ss, Qs, fs) => {
    var Ts = fs(6281),
      ws = Object.prototype,
      Ds = ws.hasOwnProperty,
      Ks = ws.toString,
      ls = Ts ? Ts.toStringTag : void 0;
    ss.exports = function(ss) {
      var Qs = Ds.call(ss, ls),
        fs = ss[ls];
      try {
        ss[ls] = void 0;
        var Ts = !0
      } catch (Fs) {}
      var ws = Ks.call(ss);
      return Ts && (Qs ? ss[ls] = fs : delete ss[ls]), ws
    }
  },
  6835: (ss, Qs, fs) => {
    var Ts = fs(6842),
      ws = fs(6850),
      Ds = Object.prototype.propertyIsEnumerable,
      Ks = Object.getOwnPropertySymbols,
      ls = Ks ? function(ss) {
        return null == ss ? [] : (ss = Object(ss), Ts(Ks(ss), (function(Qs) {
          return Ds.call(ss, Qs)
        })))
      } : ws;
    ss.exports = ls
  },
  6936: (ss, Qs, fs) => {
    var Ts = fs(6941),
      ws = fs(6520),
      Ds = fs(6950),
      Ks = fs(6959),
      ls = fs(6962),
      Fs = fs(6276),
      vs = fs(6441),
      Us = "[object Map]",
      Hs = "[object Promise]",
      as = "[object Set]",
      Bs = "[object WeakMap]",
      Os = "[object DataView]",
      As = vs(Ts),
      Ms = vs(ws),
      ys = vs(Ds),
      es = vs(Ks),
      ns = vs(ls),
      Ns = Fs;
    (Ts && Ns(new Ts(new ArrayBuffer(1))) != Os || ws && Ns(new ws) != Us || Ds && Ns(Ds.resolve()) != Hs || Ks && Ns(new Ks) != as || ls && Ns(new ls) != Bs) && (Ns = function(ss) {
      var Qs = Fs(ss),
        fs = "[object Object]" == Qs ? ss.constructor : void 0,
        Ts = fs ? vs(fs) : "";
      if (Ts) switch (Ts) {
        case As:
          return Os;
        case Ms:
          return Us;
        case ys:
          return Hs;
        case es:
          return as;
        case ns:
          return Bs
      }
      return Qs
    }), ss.exports = Ns
  },
  6450: ss => {
    ss.exports = function(ss, Qs) {
      return null == ss ? void 0 : ss[Qs]
    }
  },
  6995: (ss, Qs, fs) => {
    var Ts = fs(6343),
      ws = fs(6685),
      Ds = fs(6315),
      Ks = fs(6655),
      ls = fs(6646),
      Fs = fs(6570);
    ss.exports = function(ss, Qs, fs) {
      for (var vs = -1, Us = (Qs = Ts(Qs, ss)).length, Hs = !1; ++vs < Us;) {
        var as = Fs(Qs[vs]);
        if (!(Hs = null != ss && fs(ss, as))) break;
        ss = ss[as]
      }
      return Hs || ++vs != Us ? Hs : !!(Us = null == ss ? 0 : ss.length) && ls(Us) && Ks(as, Us) && (Ds(ss) || ws(ss))
    }
  },
  7212: ss => {
    var Qs = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ss.exports = function(ss) {
      return Qs.test(ss)
    }
  },
  6392: (ss, Qs, fs) => {
    var Ts = fs(6398);
    ss.exports = function() {
      this.__data__ = Ts ? Ts(null) : {}, this.size = 0
    }
  },
  6453: ss => {
    ss.exports = function(ss) {
      var Qs = this.has(ss) && delete this.__data__[ss];
      return this.size -= Qs ? 1 : 0, Qs
    }
  },
  6459: (ss, Qs, fs) => {
    var Ts = fs(6398),
      ws = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      var Qs = this.__data__;
      if (Ts) {
        var fs = Qs[ss];
        return "__lodash_hash_undefined__" === fs ? void 0 : fs
      }
      return ws.call(Qs, ss) ? Qs[ss] : void 0
    }
  },
  6463: (ss, Qs, fs) => {
    var Ts = fs(6398),
      ws = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      var Qs = this.__data__;
      return Ts ? void 0 !== Qs[ss] : ws.call(Qs, ss)
    }
  },
  6469: (ss, Qs, fs) => {
    var Ts = fs(6398);
    ss.exports = function(ss, Qs) {
      var fs = this.__data__;
      return this.size += this.has(ss) ? 0 : 1, fs[ss] = Ts && void 0 === Qs ? "__lodash_hash_undefined__" : Qs, this
    }
  },
  6681: (ss, Qs, fs) => {
    var Ts = fs(6281),
      ws = fs(6685),
      Ds = fs(6315),
      Ks = Ts ? Ts.isConcatSpreadable : void 0;
    ss.exports = function(ss) {
      return Ds(ss) || ws(ss) || !!(Ks && ss && ss[Ks])
    }
  },
  6655: ss => {
    var Qs = /^(?:0|[1-9]\d*)$/;
    ss.exports = function(ss, fs) {
      var Ts = typeof ss;
      return !!(fs = null == fs ? 9007199254740991 : fs) && ("number" == Ts || "symbol" != Ts && Qs.test(ss)) && ss > -1 && ss % 1 == 0 && ss < fs
    }
  },
  6638: (ss, Qs, fs) => {
    var Ts = fs(6501),
      ws = fs(6643),
      Ds = fs(6655),
      Ks = fs(6230);
    ss.exports = function(ss, Qs, fs) {
      if (!Ks(fs)) return !1;
      var ls = typeof Qs;
      return !!("number" == ls ? ws(fs) && Ds(Qs, fs.length) : "string" == ls && Qs in fs) && Ts(fs[Qs], ss)
    }
  },
  6352: (ss, Qs, fs) => {
    var Ts = fs(6315),
      ws = fs(6268),
      Ds = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Ks = /^\w*$/;
    ss.exports = function(ss, Qs) {
      if (Ts(ss)) return !1;
      var fs = typeof ss;
      return !("number" != fs && "symbol" != fs && "boolean" != fs && null != ss && !ws(ss)) || (Ks.test(ss) || !Ds.test(ss) || null != Qs && ss in Object(Qs))
    }
  },
  6539: ss => {
    ss.exports = function(ss) {
      var Qs = typeof ss;
      return "string" == Qs || "number" == Qs || "symbol" == Qs || "boolean" == Qs ? "__proto__" !== ss : null === ss
    }
  },
  6425: (ss, Qs, fs) => {
    var Ts = fs(6432),
      ws = function() {
        var ss = /[^.]+$/.exec(Ts && Ts.keys && Ts.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }();
    ss.exports = function(ss) {
      return !!ws && ws in ss
    }
  },
  6912: ss => {
    var Qs = Object.prototype;
    ss.exports = function(ss) {
      var fs = ss && ss.constructor;
      return ss === ("function" == typeof fs && fs.prototype || Qs)
    }
  },
  6974: (ss, Qs, fs) => {
    var Ts = fs(6230);
    ss.exports = function(ss) {
      return ss === ss && !Ts(ss)
    }
  },
  6478: ss => {
    ss.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6487: (ss, Qs, fs) => {
    var Ts = fs(6492),
      ws = Array.prototype.splice;
    ss.exports = function(ss) {
      var Qs = this.__data__,
        fs = Ts(Qs, ss);
      return !(fs < 0) && (fs == Qs.length - 1 ? Qs.pop() : ws.call(Qs, fs, 1), --this.size, !0)
    }
  },
  6503: (ss, Qs, fs) => {
    var Ts = fs(6492);
    ss.exports = function(ss) {
      var Qs = this.__data__,
        fs = Ts(Qs, ss);
      return fs < 0 ? void 0 : Qs[fs][1]
    }
  },
  6508: (ss, Qs, fs) => {
    var Ts = fs(6492);
    ss.exports = function(ss) {
      return Ts(this.__data__, ss) > -1
    }
  },
  6513: (ss, Qs, fs) => {
    var Ts = fs(6492);
    ss.exports = function(ss, Qs) {
      var fs = this.__data__,
        ws = Ts(fs, ss);
      return ws < 0 ? (++this.size, fs.push([ss, Qs])) : fs[ws][1] = Qs, this
    }
  },
  6379: (ss, Qs, fs) => {
    var Ts = fs(6388),
      ws = fs(6475),
      Ds = fs(6520);
    ss.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new Ts,
        map: new(Ds || ws),
        string: new Ts
      }
    }
  },
  6529: (ss, Qs, fs) => {
    var Ts = fs(6533);
    ss.exports = function(ss) {
      var Qs = Ts(this, ss).delete(ss);
      return this.size -= Qs ? 1 : 0, Qs
    }
  },
  6542: (ss, Qs, fs) => {
    var Ts = fs(6533);
    ss.exports = function(ss) {
      return Ts(this, ss).get(ss)
    }
  },
  6544: (ss, Qs, fs) => {
    var Ts = fs(6533);
    ss.exports = function(ss) {
      return Ts(this, ss).has(ss)
    }
  },
  6549: (ss, Qs, fs) => {
    var Ts = fs(6533);
    ss.exports = function(ss, Qs) {
      var fs = Ts(this, ss),
        ws = fs.size;
      return fs.set(ss, Qs), this.size += fs.size == ws ? 0 : 1, this
    }
  },
  6812: ss => {
    ss.exports = function(ss) {
      var Qs = -1,
        fs = Array(ss.size);
      return ss.forEach((function(ss, Ts) {
        fs[++Qs] = [Ts, ss]
      })), fs
    }
  },
  6982: ss => {
    ss.exports = function(ss, Qs) {
      return function(fs) {
        return null != fs && (fs[ss] === Qs && (void 0 !== Qs || ss in Object(fs)))
      }
    }
  },
  6359: (ss, Qs, fs) => {
    var Ts = fs(6367);
    ss.exports = function(ss) {
      var Qs = Ts(ss, (function(ss) {
          return 500 === fs.size && fs.clear(), ss
        })),
        fs = Qs.cache;
      return Qs
    }
  },
  6398: (ss, Qs, fs) => {
    var Ts = fs(6400)(Object, "create");
    ss.exports = Ts
  },
  6920: (ss, Qs, fs) => {
    var Ts = fs(6928)(Object.keys, Object);
    ss.exports = Ts
  },
  6907: (ss, Qs, fs) => {
    ss = fs.nmd(ss);
    var Ts = fs(6249),
      ws = Qs && !Qs.nodeType && Qs,
      Ds = ws && ss && !ss.nodeType && ss,
      Ks = Ds && Ds.exports === ws && Ts.process,
      ls = function() {
        try {
          var ss = Ds && Ds.require && Ds.require("util").types;
          return ss || Ks && Ks.binding && Ks.binding("util")
        } catch (Qs) {}
      }();
    ss.exports = ls
  },
  6292: ss => {
    var Qs = Object.prototype.toString;
    ss.exports = function(ss) {
      return Qs.call(ss)
    }
  },
  6928: ss => {
    ss.exports = function(ss, Qs) {
      return function(fs) {
        return ss(Qs(fs))
      }
    }
  },
  7075: (ss, Qs, fs) => {
    var Ts = fs(7077),
      ws = Math.max;
    ss.exports = function(ss, Qs, fs) {
      return Qs = ws(void 0 === Qs ? ss.length - 1 : Qs, 0),
        function() {
          for (var Ds = arguments, Ks = -1, ls = ws(Ds.length - Qs, 0), Fs = Array(ls); ++Ks < ls;) Fs[Ks] = Ds[Qs + Ks];
          Ks = -1;
          for (var vs = Array(Qs + 1); ++Ks < Qs;) vs[Ks] = Ds[Ks];
          return vs[Qs] = fs(Fs), Ts(ss, this, vs)
        }
    }
  },
  6245: (ss, Qs, fs) => {
    var Ts = fs(6249),
      ws = "object" == typeof self && self && self.Object === Object && self,
      Ds = Ts || ws || Function("return this")();
    ss.exports = Ds
  },
  6785: ss => {
    ss.exports = function(ss) {
      return this.__data__.set(ss, "__lodash_hash_undefined__"), this
    }
  },
  6788: ss => {
    ss.exports = function(ss) {
      return this.__data__.has(ss)
    }
  },
  6816: ss => {
    ss.exports = function(ss) {
      var Qs = -1,
        fs = Array(ss.size);
      return ss.forEach((function(ss) {
        fs[++Qs] = ss
      })), fs
    }
  },
  7080: (ss, Qs, fs) => {
    var Ts = fs(7085),
      ws = fs(7102)(Ts);
    ss.exports = ws
  },
  7102: ss => {
    var Qs = Date.now;
    ss.exports = function(ss) {
      var fs = 0,
        Ts = 0;
      return function() {
        var ws = Qs(),
          Ds = 16 - (ws - Ts);
        if (Ts = ws, Ds > 0) {
          if (++fs >= 800) return arguments[0]
        } else fs = 0;
        return ss.apply(void 0, arguments)
      }
    }
  },
  6729: (ss, Qs, fs) => {
    var Ts = fs(6475);
    ss.exports = function() {
      this.__data__ = new Ts, this.size = 0
    }
  },
  6736: ss => {
    ss.exports = function(ss) {
      var Qs = this.__data__,
        fs = Qs.delete(ss);
      return this.size = Qs.size, fs
    }
  },
  6745: ss => {
    ss.exports = function(ss) {
      return this.__data__.get(ss)
    }
  },
  6749: ss => {
    ss.exports = function(ss) {
      return this.__data__.has(ss)
    }
  },
  6756: (ss, Qs, fs) => {
    var Ts = fs(6475),
      ws = fs(6520),
      Ds = fs(6376);
    ss.exports = function(ss, Qs) {
      var fs = this.__data__;
      if (fs instanceof Ts) {
        var Ks = fs.__data__;
        if (!ws || Ks.length < 199) return Ks.push([ss, Qs]), this.size = ++fs.size, this;
        fs = this.__data__ = new Ds(Ks)
      }
      return fs.set(ss, Qs), this.size = fs.size, this
    }
  },
  7157: ss => {
    ss.exports = function(ss, Qs, fs) {
      for (var Ts = fs - 1, ws = ss.length; ++Ts < ws;)
        if (ss[Ts] === Qs) return Ts;
      return -1
    }
  },
  7216: (ss, Qs, fs) => {
    var Ts = fs(7219),
      ws = fs(7212),
      Ds = fs(7223);
    ss.exports = function(ss) {
      return ws(ss) ? Ds(ss) : Ts(ss)
    }
  },
  6356: (ss, Qs, fs) => {
    var Ts = fs(6359),
      ws = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Ds = /\\(\\)?/g,
      Ks = Ts((function(ss) {
        var Qs = [];
        return 46 === ss.charCodeAt(0) && Qs.push(""), ss.replace(ws, (function(ss, fs, Ts, ws) {
          Qs.push(Ts ? ws.replace(Ds, "$1") : fs || ss)
        })), Qs
      }));
    ss.exports = Ks
  },
  6570: (ss, Qs, fs) => {
    var Ts = fs(6268);
    ss.exports = function(ss) {
      if ("string" == typeof ss || Ts(ss)) return ss;
      var Qs = ss + "";
      return "0" == Qs && 1 / ss == -1 / 0 ? "-0" : Qs
    }
  },
  6441: ss => {
    var Qs = Function.prototype.toString;
    ss.exports = function(ss) {
      if (null != ss) {
        try {
          return Qs.call(ss)
        } catch (fs) {}
        try {
          return ss + ""
        } catch (fs) {}
      }
      return ""
    }
  },
  6266: ss => {
    var Qs = /\s/;
    ss.exports = function(ss) {
      for (var fs = ss.length; fs-- && Qs.test(ss.charAt(fs)););
      return fs
    }
  },
  7223: ss => {
    var Qs = "\\ud800-\\udfff",
      fs = "[" + Qs + "]",
      Ts = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      ws = "\\ud83c[\\udffb-\\udfff]",
      Ds = "[^" + Qs + "]",
      Ks = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      ls = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Fs = "(?:" + Ts + "|" + ws + ")" + "?",
      vs = "[\\ufe0e\\ufe0f]?",
      Us = vs + Fs + ("(?:\\u200d(?:" + [Ds, Ks, ls].join("|") + ")" + vs + Fs + ")*"),
      Hs = "(?:" + [Ds + Ts + "?", Ts, Ks, ls, fs].join("|") + ")",
      as = RegExp(ws + "(?=" + ws + ")|" + Hs + Us, "g");
    ss.exports = function(ss) {
      return ss.match(as) || []
    }
  },
  7089: ss => {
    ss.exports = function(ss) {
      return function() {
        return ss
      }
    }
  },
  6226: (ss, Qs, fs) => {
    var Ts = fs(6230),
      ws = fs(6237),
      Ds = fs(6251),
      Ks = Math.max,
      ls = Math.min;
    ss.exports = function(ss, Qs, fs) {
      var Fs, vs, Us, Hs, as, Bs, Os = 0,
        As = !1,
        Ms = !1,
        ys = !0;
      if ("function" != typeof ss) throw new TypeError("Expected a function");

      function es(Qs) {
        var fs = Fs,
          Ts = vs;
        return Fs = vs = void 0, Os = Qs, Hs = ss.apply(Ts, fs)
      }

      function ns(ss) {
        var fs = ss - Bs;
        return void 0 === Bs || fs >= Qs || fs < 0 || Ms && ss - Os >= Us
      }

      function Ns() {
        var ss = ws();
        if (ns(ss)) return cs(ss);
        as = setTimeout(Ns, function(ss) {
          var fs = Qs - (ss - Bs);
          return Ms ? ls(fs, Us - (ss - Os)) : fs
        }(ss))
      }

      function cs(ss) {
        return as = void 0, ys && Fs ? es(ss) : (Fs = vs = void 0, Hs)
      }

      function Gs() {
        var ss = ws(),
          fs = ns(ss);
        if (Fs = arguments, vs = this, Bs = ss, fs) {
          if (void 0 === as) return function(ss) {
            return Os = ss, as = setTimeout(Ns, Qs), As ? es(ss) : Hs
          }(Bs);
          if (Ms) return clearTimeout(as), as = setTimeout(Ns, Qs), es(Bs)
        }
        return void 0 === as && (as = setTimeout(Ns, Qs)), Hs
      }
      return Qs = Ds(Qs) || 0, Ts(fs) && (As = !!fs.leading, Us = (Ms = "maxWait" in fs) ? Ks(Ds(fs.maxWait) || 0, Qs) : Us, ys = "trailing" in fs ? !!fs.trailing : ys), Gs.cancel = function() {
        void 0 !== as && clearTimeout(as), Os = 0, Fs = Bs = vs = as = void 0
      }, Gs.flush = function() {
        return void 0 === as ? Hs : cs(ws())
      }, Gs
    }
  },
  6501: ss => {
    ss.exports = function(ss, Qs) {
      return ss === Qs || ss !== ss && Qs !== Qs
    }
  },
  7397: (ss, Qs, fs) => {
    var Ts = fs(7406),
      ws = fs(7409),
      Ds = fs(6704),
      Ks = fs(6315),
      ls = fs(6638);
    ss.exports = function(ss, Qs, fs) {
      var Fs = Ks(ss) ? Ts : ws;
      return fs && ls(ss, Qs, fs) && (Qs = void 0), Fs(ss, Ds(Qs, 3))
    }
  },
  7483: (ss, Qs, fs) => {
    var Ts = fs(7486)(fs(7494));
    ss.exports = Ts
  },
  7494: (ss, Qs, fs) => {
    var Ts = fs(7151),
      ws = fs(6704),
      Ds = fs(7501),
      Ks = Math.max;
    ss.exports = function(ss, Qs, fs) {
      var ls = null == ss ? 0 : ss.length;
      if (!ls) return -1;
      var Fs = null == fs ? 0 : Ds(fs);
      return Fs < 0 && (Fs = Ks(ls + Fs, 0)), Ts(ss, ws(Qs, 3), Fs)
    }
  },
  7319: (ss, Qs, fs) => {
    var Ts = fs(6672),
      ws = fs(7325);
    ss.exports = function(ss, Qs) {
      return Ts(ws(ss, Qs), 1)
    }
  },
  6330: (ss, Qs, fs) => {
    var Ts = fs(6337);
    ss.exports = function(ss, Qs, fs) {
      var ws = null == ss ? void 0 : Ts(ss, Qs);
      return void 0 === ws ? fs : ws
    }
  },
  6988: (ss, Qs, fs) => {
    var Ts = fs(6993),
      ws = fs(6995);
    ss.exports = function(ss, Qs) {
      return null != ss && ws(ss, Qs, Ts)
    }
  },
  7004: ss => {
    ss.exports = function(ss) {
      return ss
    }
  },
  6685: (ss, Qs, fs) => {
    var Ts = fs(6691),
      ws = fs(6300),
      Ds = Object.prototype,
      Ks = Ds.hasOwnProperty,
      ls = Ds.propertyIsEnumerable,
      Fs = Ts(function() {
        return arguments
      }()) ? Ts : function(ss) {
        return ws(ss) && Ks.call(ss, "callee") && !ls.call(ss, "callee")
      };
    ss.exports = Fs
  },
  6315: ss => {
    var Qs = Array.isArray;
    ss.exports = Qs
  },
  6643: (ss, Qs, fs) => {
    var Ts = fs(6416),
      ws = fs(6646);
    ss.exports = function(ss) {
      return null != ss && ws(ss.length) && !Ts(ss)
    }
  },
  7451: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6300);
    ss.exports = function(ss) {
      return !0 === ss || !1 === ss || ws(ss) && "[object Boolean]" == Ts(ss)
    }
  },
  6872: (ss, Qs, fs) => {
    ss = fs.nmd(ss);
    var Ts = fs(6245),
      ws = fs(6879),
      Ds = Qs && !Qs.nodeType && Qs,
      Ks = Ds && ss && !ss.nodeType && ss,
      ls = Ks && Ks.exports === Ds ? Ts.SU : void 0,
      Fs = (ls ? ls.isBuffer : void 0) || ws;
    ss.exports = Fs
  },
  7327: (ss, Qs, fs) => {
    var Ts = fs(6765);
    ss.exports = function(ss, Qs) {
      return Ts(ss, Qs)
    }
  },
  6416: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6230);
    ss.exports = function(ss) {
      if (!ws(ss)) return !1;
      var Qs = Ts(ss);
      return "[object Function]" == Qs || "[object GeneratorFunction]" == Qs || "[object AsyncFunction]" == Qs || "[object Proxy]" == Qs
    }
  },
  6646: ss => {
    ss.exports = function(ss) {
      return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= 9007199254740991
    }
  },
  6317: (ss, Qs, fs) => {
    var Ts = fs(6321);
    ss.exports = function(ss) {
      return Ts(ss) && ss != +ss
    }
  },
  6577: ss => {
    ss.exports = function(ss) {
      return null == ss
    }
  },
  6321: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6300);
    ss.exports = function(ss) {
      return "number" == typeof ss || ws(ss) && "[object Number]" == Ts(ss)
    }
  },
  6230: ss => {
    ss.exports = function(ss) {
      var Qs = typeof ss;
      return null != ss && ("object" == Qs || "function" == Qs)
    }
  },
  6300: ss => {
    ss.exports = function(ss) {
      return null != ss && "object" == typeof ss
    }
  },
  7438: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(7444),
      Ds = fs(6300),
      Ks = Function.prototype,
      ls = Object.prototype,
      Fs = Ks.toString,
      vs = ls.hasOwnProperty,
      Us = Fs.call(Object);
    ss.exports = function(ss) {
      if (!Ds(ss) || "[object Object]" != Ts(ss)) return !1;
      var Qs = ws(ss);
      if (null === Qs) return !0;
      var fs = vs.call(Qs, "constructor") && Qs.constructor;
      return "function" == typeof fs && fs instanceof fs && Fs.call(fs) == Us
    }
  },
  6313: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6315),
      Ds = fs(6300);
    ss.exports = function(ss) {
      return "string" == typeof ss || !ws(ss) && Ds(ss) && "[object String]" == Ts(ss)
    }
  },
  6268: (ss, Qs, fs) => {
    var Ts = fs(6276),
      ws = fs(6300);
    ss.exports = function(ss) {
      return "symbol" == typeof ss || ws(ss) && "[object Symbol]" == Ts(ss)
    }
  },
  6886: (ss, Qs, fs) => {
    var Ts = fs(6891),
      ws = fs(6899),
      Ds = fs(6907),
      Ks = Ds && Ds.isTypedArray,
      ls = Ks ? ws(Ks) : Ts;
    ss.exports = ls
  },
  6857: (ss, Qs, fs) => {
    var Ts = fs(6865),
      ws = fs(6909),
      Ds = fs(6643);
    ss.exports = function(ss) {
      return Ds(ss) ? Ts(ss) : ws(ss)
    }
  },
  7430: ss => {
    ss.exports = function(ss) {
      var Qs = null == ss ? 0 : ss.length;
      return Qs ? ss[Qs - 1] : void 0
    }
  },
  7325: (ss, Qs, fs) => {
    var Ts = fs(6567),
      ws = fs(6704),
      Ds = fs(7023),
      Ks = fs(6315);
    ss.exports = function(ss, Qs) {
      return (Ks(ss) ? Ts : Ds)(ss, ws(Qs, 3))
    }
  },
  7380: (ss, Qs, fs) => {
    var Ts = fs(7388),
      ws = fs(7038),
      Ds = fs(6704);
    ss.exports = function(ss, Qs) {
      var fs = {};
      return Qs = Ds(Qs, 3), ws(ss, (function(ss, ws, Ds) {
        Ts(fs, ws, Qs(ss, ws, Ds))
      })), fs
    }
  },
  7285: (ss, Qs, fs) => {
    var Ts = fs(7294),
      ws = fs(7300),
      Ds = fs(7004);
    ss.exports = function(ss) {
      return ss && ss.length ? Ts(ss, Ds, ws) : void 0
    }
  },
  6367: (ss, Qs, fs) => {
    var Ts = fs(6376);

    function ws(ss, Qs) {
      if ("function" != typeof ss || null != Qs && "function" != typeof Qs) throw new TypeError("Expected a function");
      var fs = function() {
        var Ts = arguments,
          ws = Qs ? Qs.apply(this, Ts) : Ts[0],
          Ds = fs.cache;
        if (Ds.has(ws)) return Ds.get(ws);
        var Ks = ss.apply(this, Ts);
        return fs.cache = Ds.set(ws, Ks) || Ds, Ks
      };
      return fs.cache = new(ws.Cache || Ts), fs
    }
    ws.Cache = Ts, ss.exports = ws
  },
  7306: (ss, Qs, fs) => {
    var Ts = fs(7294),
      ws = fs(7315),
      Ds = fs(7004);
    ss.exports = function(ss) {
      return ss && ss.length ? Ts(ss, Ds, ws) : void 0
    }
  },
  7172: ss => {
    ss.exports = function() {}
  },
  6237: (ss, Qs, fs) => {
    var Ts = fs(6245);
    ss.exports = function() {
      return Ts.Date.now()
    }
  },
  7009: (ss, Qs, fs) => {
    var Ts = fs(7015),
      ws = fs(7021),
      Ds = fs(6352),
      Ks = fs(6570);
    ss.exports = function(ss) {
      return Ds(ss) ? Ts(Ks(ss)) : ws(ss)
    }
  },
  6629: (ss, Qs, fs) => {
    var Ts = fs(6632)();
    ss.exports = Ts
  },
  7469: (ss, Qs, fs) => {
    var Ts = fs(6794),
      ws = fs(6704),
      Ds = fs(7472),
      Ks = fs(6315),
      ls = fs(6638);
    ss.exports = function(ss, Qs, fs) {
      var Fs = Ks(ss) ? Ts : Ds;
      return fs && ls(ss, Qs, fs) && (Qs = void 0), Fs(ss, ws(Qs, 3))
    }
  },
  6666: (ss, Qs, fs) => {
    var Ts = fs(6672),
      ws = fs(6699),
      Ds = fs(7072),
      Ks = fs(6638),
      ls = Ds((function(ss, Qs) {
        if (null == ss) return [];
        var fs = Qs.length;
        return fs > 1 && Ks(ss, Qs[0], Qs[1]) ? Qs = [] : fs > 2 && Ks(Qs[0], Qs[1], Qs[2]) && (Qs = [Qs[0]]), ws(ss, Ts(Qs, 1), [])
      }));
    ss.exports = ls
  },
  6850: ss => {
    ss.exports = function() {
      return []
    }
  },
  6879: ss => {
    ss.exports = function() {
      return !1
    }
  },
  6222: (ss, Qs, fs) => {
    var Ts = fs(6226),
      ws = fs(6230);
    ss.exports = function(ss, Qs, fs) {
      var Ds = !0,
        Ks = !0;
      if ("function" != typeof ss) throw new TypeError("Expected a function");
      return ws(fs) && (Ds = "leading" in fs ? !!fs.leading : Ds, Ks = "trailing" in fs ? !!fs.trailing : Ks), Ts(ss, Qs, {
        leading: Ds,
        maxWait: Qs,
        trailing: Ks
      })
    }
  },
  6661: (ss, Qs, fs) => {
    var Ts = fs(6251),
      ws = 1 / 0;
    ss.exports = function(ss) {
      return ss ? (ss = Ts(ss)) === ws || ss === -1 / 0 ? 17976931348623157e292 * (ss < 0 ? -1 : 1) : ss === ss ? ss : 0 : 0 === ss ? ss : 0
    }
  },
  7501: (ss, Qs, fs) => {
    var Ts = fs(6661);
    ss.exports = function(ss) {
      var Qs = Ts(ss),
        fs = Qs % 1;
      return Qs === Qs ? fs ? Qs - fs : Qs : 0
    }
  },
  6251: (ss, Qs, fs) => {
    var Ts = fs(6257),
      ws = fs(6230),
      Ds = fs(6268),
      Ks = /^[-+]0x[0-9a-f]+$/i,
      ls = /^0b[01]+$/i,
      Fs = /^0o[0-7]+$/i,
      vs = parseInt;
    ss.exports = function(ss) {
      if ("number" == typeof ss) return ss;
      if (Ds(ss)) return NaN;
      if (ws(ss)) {
        var Qs = "function" == typeof ss.valueOf ? ss.valueOf() : ss;
        ss = ws(Qs) ? Qs + "" : Qs
      }
      if ("string" != typeof ss) return 0 === ss ? ss : +ss;
      ss = Ts(ss);
      var fs = ls.test(ss);
      return fs || Fs.test(ss) ? vs(ss.slice(2), fs ? 2 : 8) : Ks.test(ss) ? NaN : +ss
    }
  },
  6553: (ss, Qs, fs) => {
    var Ts = fs(6559);
    ss.exports = function(ss) {
      return null == ss ? "" : Ts(ss)
    }
  },
  7133: (ss, Qs, fs) => {
    var Ts = fs(6704),
      ws = fs(7136);
    ss.exports = function(ss, Qs) {
      return ss && ss.length ? ws(ss, Ts(Qs, 2)) : []
    }
  },
  7190: (ss, Qs, fs) => {
    var Ts = fs(7194)("toUpperCase");
    ss.exports = Ts
  },
  7249: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => qQ
    });
    var Ts = fs(53),
      ws = fs(6102),
      Ds = fs.n(ws);
    const {
      getOwnPropertyNames: Ks,
      getOwnPropertySymbols: ls
    } = Object, {
      hasOwnProperty: Fs
    } = Object.prototype;

    function vs(ss, Qs) {
      return function(fs, Ts, ws) {
        return ss(fs, Ts, ws) && Qs(fs, Ts, ws)
      }
    }

    function Us(ss) {
      return function(Qs, fs, Ts) {
        if (!Qs || !fs || "object" !== typeof Qs || "object" !== typeof fs) return ss(Qs, fs, Ts);
        const {
          cache: ws
        } = Ts, Ds = ws.get(Qs), Ks = ws.get(fs);
        if (Ds && Ks) return Ds === fs && Ks === Qs;
        ws.set(Qs, fs), ws.set(fs, Qs);
        const ls = ss(Qs, fs, Ts);
        return ws.delete(Qs), ws.delete(fs), ls
      }
    }

    function Hs(ss) {
      return Ks(ss).concat(ls(ss))
    }
    const as = Object.hasOwn || ((ss, Qs) => Fs.call(ss, Qs));

    function Bs(ss, Qs) {
      return ss === Qs || !ss && !Qs && ss !== ss && Qs !== Qs
    }
    const {
      getOwnPropertyDescriptor: Os,
      keys: As
    } = Object;

    function Ms(ss, Qs) {
      return ss.byteLength === Qs.byteLength && ts(new Uint8Array(ss), new Uint8Array(Qs))
    }

    function ys(ss, Qs, fs) {
      let Ts = ss.length;
      if (Qs.length !== Ts) return !1;
      for (; Ts-- > 0;)
        if (!fs.equals(ss[Ts], Qs[Ts], Ts, Ts, ss, Qs, fs)) return !1;
      return !0
    }

    function es(ss, Qs) {
      return ss.byteLength === Qs.byteLength && ts(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), new Uint8Array(Qs.buffer, Qs.byteOffset, Qs.byteLength))
    }

    function ns(ss, Qs) {
      return Bs(ss.getTime(), Qs.getTime())
    }

    function Ns(ss, Qs) {
      return ss.name === Qs.name && ss.message === Qs.message && ss.cause === Qs.cause && ss.stack === Qs.stack
    }

    function cs(ss, Qs) {
      return ss === Qs
    }

    function Gs(ss, Qs, fs) {
      const Ts = ss.size;
      if (Ts !== Qs.size) return !1;
      if (!Ts) return !0;
      const ws = new Array(Ts),
        Ds = ss.entries();
      let Ks, ls, Fs = 0;
      for (;
        (Ks = Ds.next()) && !Ks.done;) {
        const Ts = Qs.entries();
        let Ds = !1,
          vs = 0;
        for (;
          (ls = Ts.next()) && !ls.done;) {
          if (ws[vs]) {
            vs++;
            continue
          }
          const Ts = Ks.value,
            Us = ls.value;
          if (fs.equals(Ts[0], Us[0], Fs, vs, ss, Qs, fs) && fs.equals(Ts[1], Us[1], Ts[0], Us[0], ss, Qs, fs)) {
            Ds = ws[vs] = !0;
            break
          }
          vs++
        }
        if (!Ds) return !1;
        Fs++
      }
      return !0
    }
    const Cs = Bs;

    function ks(ss, Qs, fs) {
      const Ts = As(ss);
      let ws = Ts.length;
      if (As(Qs).length !== ws) return !1;
      for (; ws-- > 0;)
        if (!us(ss, Qs, fs, Ts[ws])) return !1;
      return !0
    }

    function hs(ss, Qs, fs) {
      const Ts = Hs(ss);
      let ws, Ds, Ks, ls = Ts.length;
      if (Hs(Qs).length !== ls) return !1;
      for (; ls-- > 0;) {
        if (ws = Ts[ls], !us(ss, Qs, fs, ws)) return !1;
        if (Ds = Os(ss, ws), Ks = Os(Qs, ws), (Ds || Ks) && (!Ds || !Ks || Ds.configurable !== Ks.configurable || Ds.enumerable !== Ks.enumerable || Ds.writable !== Ks.writable)) return !1
      }
      return !0
    }

    function Zs(ss, Qs) {
      return Bs(ss.valueOf(), Qs.valueOf())
    }

    function Ls(ss, Qs) {
      return ss.source === Qs.source && ss.flags === Qs.flags
    }

    function ds(ss, Qs, fs) {
      const Ts = ss.size;
      if (Ts !== Qs.size) return !1;
      if (!Ts) return !0;
      const ws = new Array(Ts),
        Ds = ss.values();
      let Ks, ls;
      for (;
        (Ks = Ds.next()) && !Ks.done;) {
        const Ts = Qs.values();
        let Ds = !1,
          Fs = 0;
        for (;
          (ls = Ts.next()) && !ls.done;) {
          if (!ws[Fs] && fs.equals(Ks.value, ls.value, Ks.value, ls.value, ss, Qs, fs)) {
            Ds = ws[Fs] = !0;
            break
          }
          Fs++
        }
        if (!Ds) return !1
      }
      return !0
    }

    function ts(ss, Qs) {
      let fs = ss.byteLength;
      if (Qs.byteLength !== fs || ss.byteOffset !== Qs.byteOffset) return !1;
      for (; fs-- > 0;)
        if (ss[fs] !== Qs[fs]) return !1;
      return !0
    }

    function rs(ss, Qs) {
      return ss.hostname === Qs.hostname && ss.pathname === Qs.pathname && ss.protocol === Qs.protocol && ss.port === Qs.port && ss.hash === Qs.hash && ss.username === Qs.username && ss.password === Qs.password
    }

    function us(ss, Qs, fs, Ts) {
      return !("_owner" !== Ts && "__o" !== Ts && "__v" !== Ts || !ss.$$typeof && !Qs.$$typeof) || as(Qs, Ts) && fs.equals(ss[Ts], Qs[Ts], Ts, Ts, ss, Qs, fs)
    }
    const Is = {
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
      ps = Object.prototype.toString;

    function xs(ss) {
      let {
        areArrayBuffersEqual: Qs,
        areArraysEqual: fs,
        areDataViewsEqual: Ts,
        areDatesEqual: ws,
        areErrorsEqual: Ds,
        areFunctionsEqual: Ks,
        areMapsEqual: ls,
        areNumbersEqual: Fs,
        areObjectsEqual: vs,
        arePrimitiveWrappersEqual: Us,
        areRegExpsEqual: Hs,
        areSetsEqual: as,
        areTypedArraysEqual: Bs,
        areUrlsEqual: Os,
        unknownTagComparators: As
      } = ss;
      return function(ss, Ms, ys) {
        if (ss === Ms) return !0;
        if (null == ss || null == Ms) return !1;
        const es = typeof ss;
        if (es !== typeof Ms) return !1;
        if ("object" !== es) return "number" === es ? Fs(ss, Ms, ys) : "function" === es && Ks(ss, Ms, ys);
        const ns = ss.constructor;
        if (ns !== Ms.constructor) return !1;
        if (ns === Object) return vs(ss, Ms, ys);
        if (Array.isArray(ss)) return fs(ss, Ms, ys);
        if (ns === Date) return ws(ss, Ms, ys);
        if (ns === RegExp) return Hs(ss, Ms, ys);
        if (ns === Map) return ls(ss, Ms, ys);
        if (ns === Set) return as(ss, Ms, ys);
        const Ns = ps.call(ss);
        if ("[object Date]" === Ns) return ws(ss, Ms, ys);
        if ("[object RegExp]" === Ns) return Hs(ss, Ms, ys);
        if ("[object Map]" === Ns) return ls(ss, Ms, ys);
        if ("[object Set]" === Ns) return as(ss, Ms, ys);
        if ("[object Object]" === Ns) return "function" !== typeof ss.then && "function" !== typeof Ms.then && vs(ss, Ms, ys);
        if ("[object URL]" === Ns) return Os(ss, Ms, ys);
        if ("[object Error]" === Ns) return Ds(ss, Ms, ys);
        if ("[object Arguments]" === Ns) return vs(ss, Ms, ys);
        if (Is[Ns]) return Bs(ss, Ms, ys);
        if ("[object ArrayBuffer]" === Ns) return Qs(ss, Ms, ys);
        if ("[object DataView]" === Ns) return Ts(ss, Ms, ys);
        if ("[object Boolean]" === Ns || "[object Number]" === Ns || "[object String]" === Ns) return Us(ss, Ms, ys);
        if (As) {
          let Qs = As[Ns];
          if (!Qs) {
            const fs = null != (cs = ss) ? cs[Symbol.toStringTag] : void 0;
            fs && (Qs = As[fs])
          }
          if (Qs) return Qs(ss, Ms, ys)
        }
        var cs;
        return !1
      }
    }
    const qs = ms();
    ms({
      strict: !0
    }), ms({
      circular: !0
    }), ms({
      circular: !0,
      strict: !0
    }), ms({
      createInternalComparator: () => Bs
    }), ms({
      strict: !0,
      createInternalComparator: () => Bs
    }), ms({
      circular: !0,
      createInternalComparator: () => Bs
    }), ms({
      circular: !0,
      createInternalComparator: () => Bs,
      strict: !0
    });

    function ms() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: Qs = !1,
        createInternalComparator: fs,
        createState: Ts,
        strict: ws = !1
      } = ss, Ds = function(ss) {
        let {
          circular: Qs,
          createCustomConfig: fs,
          strict: Ts
        } = ss, ws = {
          areArrayBuffersEqual: Ms,
          areArraysEqual: Ts ? hs : ys,
          areDataViewsEqual: es,
          areDatesEqual: ns,
          areErrorsEqual: Ns,
          areFunctionsEqual: cs,
          areMapsEqual: Ts ? vs(Gs, hs) : Gs,
          areNumbersEqual: Cs,
          areObjectsEqual: Ts ? hs : ks,
          arePrimitiveWrappersEqual: Zs,
          areRegExpsEqual: Ls,
          areSetsEqual: Ts ? vs(ds, hs) : ds,
          areTypedArraysEqual: Ts ? vs(ts, hs) : ts,
          areUrlsEqual: rs,
          unknownTagComparators: void 0
        };
        if (fs && (ws = Object.assign({}, ws, fs(ws))), Qs) {
          const ss = Us(ws.areArraysEqual),
            Qs = Us(ws.areMapsEqual),
            fs = Us(ws.areObjectsEqual),
            Ts = Us(ws.areSetsEqual);
          ws = Object.assign({}, ws, {
            areArraysEqual: ss,
            areMapsEqual: Qs,
            areObjectsEqual: fs,
            areSetsEqual: Ts
          })
        }
        return ws
      }(ss), Ks = xs(Ds);
      var ls;
      return function(ss) {
        let {
          circular: Qs,
          comparator: fs,
          createState: Ts,
          equals: ws,
          strict: Ds
        } = ss;
        if (Ts) return function(ss, Ks) {
          const {
            cache: ls = (Qs ? new WeakMap : void 0),
            meta: Fs
          } = Ts();
          return fs(ss, Ks, {
            cache: ls,
            equals: ws,
            meta: Fs,
            strict: Ds
          })
        };
        if (Qs) return function(ss, Qs) {
          return fs(ss, Qs, {
            cache: new WeakMap,
            equals: ws,
            meta: void 0,
            strict: Ds
          })
        };
        const Ks = {
          cache: void 0,
          equals: ws,
          meta: void 0,
          strict: Ds
        };
        return function(ss, Qs) {
          return fs(ss, Qs, Ks)
        }
      }({
        circular: Qs,
        comparator: Ks,
        createState: Ts,
        equals: fs ? fs(Ks) : (ls = Ks, function(ss, Qs, fs, Ts, ws, Ds, Ks) {
          return ls(ss, Qs, Ks)
        }),
        strict: ws
      })
    }

    function is(ss) {
      var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = -1;
      requestAnimationFrame((function Ts(ws) {
        fs < 0 && (fs = ws), ws - fs > Qs ? (ss(ws), fs = -1) : function(ss) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ss)
        }(Ts)
      }))
    }

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Es(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return zs(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return zs(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zs(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Ys() {
      var ss = function() {
          return null
        },
        Qs = !1,
        fs = function fs(Ts) {
          if (!Qs) {
            if (Array.isArray(Ts)) {
              if (!Ts.length) return;
              var ws = Es(Ts),
                Ds = ws[0],
                Ks = ws.slice(1);
              return "number" === typeof Ds ? void is(fs.bind(null, Ks), Ds) : (fs(Ds), void is(fs.bind(null, Ks)))
            }
            "object" === Vs(Ts) && ss(Ts), "function" === typeof Ts && Ts()
          }
        };
      return {
        stop: function() {
          Qs = !0
        },
        start: function(ss) {
          Qs = !1, fs(ss)
        },
        subscribe: function(Qs) {
          return ss = Qs,
            function() {
              ss = function() {
                return null
              }
            }
        }
      }
    }

    function gs(ss) {
      return gs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, gs(ss)
    }

    function bs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ws(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? bs(Object(fs), !0).forEach((function(Qs) {
          Xs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : bs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Xs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" !== gs(ss) || null === ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" !== gs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" === gs(Qs) ? Qs : String(Qs)
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Rs = function(ss) {
        return ss
      },
      Ps = function(ss, Qs) {
        return Object.keys(Qs).reduce((function(fs, Ts) {
          return Ws(Ws({}, fs), {}, Xs({}, Ts, ss(Ts, Qs[Ts])))
        }), {})
      },
      os = function(ss, Qs, fs) {
        return ss.map((function(ss) {
          return "".concat((Ts = ss, Ts.replace(/([A-Z])/g, (function(ss) {
            return "-".concat(ss.toLowerCase())
          }))), " ").concat(Qs, "ms ").concat(fs);
          var Ts
        })).join(",")
      };

    function Ss(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || QQ(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sQ(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return fQ(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || QQ(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QQ(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return fQ(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? fQ(ss, Qs) : void 0
      }
    }

    function fQ(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var TQ = 1e-4,
      wQ = function(ss, Qs) {
        return [0, 3 * ss, 3 * Qs - 6 * ss, 3 * ss - 3 * Qs + 1]
      },
      DQ = function(ss, Qs) {
        return ss.map((function(ss, fs) {
          return ss * Math.pow(Qs, fs)
        })).reduce((function(ss, Qs) {
          return ss + Qs
        }))
      },
      KQ = function(ss, Qs) {
        return function(fs) {
          var Ts = wQ(ss, Qs);
          return DQ(Ts, fs)
        }
      },
      lQ = function() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        var Ts = Qs[0],
          ws = Qs[1],
          Ds = Qs[2],
          Ks = Qs[3];
        if (1 === Qs.length) switch (Qs[0]) {
          case "linear":
            Ts = 0, ws = 0, Ds = 1, Ks = 1;
            break;
          case "ease":
            Ts = .25, ws = .1, Ds = .25, Ks = 1;
            break;
          case "ease-in":
            Ts = .42, ws = 0, Ds = 1, Ks = 1;
            break;
          case "ease-out":
            Ts = .42, ws = 0, Ds = .58, Ks = 1;
            break;
          case "ease-in-out":
            Ts = 0, ws = 0, Ds = .58, Ks = 1;
            break;
          default:
            var ls = Qs[0].split("(");
            if ("cubic-bezier" === ls[0] && 4 === ls[1].split(")")[0].split(",").length) {
              var Fs = Ss(ls[1].split(")")[0].split(",").map((function(ss) {
                return parseFloat(ss)
              })), 4);
              Ts = Fs[0], ws = Fs[1], Ds = Fs[2], Ks = Fs[3]
            }
        } [Ts, Ds, ws, Ks].every((function(ss) {
          return "number" === typeof ss && ss >= 0 && ss <= 1
        }));
        var vs, Us, Hs = KQ(Ts, Ds),
          as = KQ(ws, Ks),
          Bs = (vs = Ts, Us = Ds, function(ss) {
            var Qs = wQ(vs, Us),
              fs = [].concat(sQ(Qs.map((function(ss, Qs) {
                return ss * Qs
              })).slice(1)), [0]);
            return DQ(fs, ss)
          }),
          Os = function(ss) {
            for (var Qs, fs = ss > 1 ? 1 : ss, Ts = fs, ws = 0; ws < 8; ++ws) {
              var Ds = Hs(Ts) - fs,
                Ks = Bs(Ts);
              if (Math.abs(Ds - fs) < TQ || Ks < TQ) return as(Ts);
              Ts = (Qs = Ts - Ds / Ks) > 1 ? 1 : Qs < 0 ? 0 : Qs
            }
            return as(Ts)
          };
        return Os.isStepper = !1, Os
      },
      FQ = function() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        var Ts = Qs[0];
        if ("string" === typeof Ts) switch (Ts) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return lQ(Ts);
          case "spring":
            return function() {
              var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                Qs = ss.stiff,
                fs = void 0 === Qs ? 100 : Qs,
                Ts = ss.damping,
                ws = void 0 === Ts ? 8 : Ts,
                Ds = ss.dt,
                Ks = void 0 === Ds ? 17 : Ds,
                ls = function(ss, Qs, Ts) {
                  var Ds = Ts + (-(ss - Qs) * fs - Ts * ws) * Ks / 1e3,
                    ls = Ts * Ks / 1e3 + ss;
                  return Math.abs(ls - Qs) < TQ && Math.abs(Ds) < TQ ? [Qs, 0] : [ls, Ds]
                };
              return ls.isStepper = !0, ls.dt = Ks, ls
            }();
          default:
            if ("cubic-bezier" === Ts.split("(")[0]) return lQ(Ts)
        }
        return "function" === typeof Ts ? Ts : null
      };

    function vQ(ss) {
      return vQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, vQ(ss)
    }

    function UQ(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return MQ(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || AQ(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function aQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? HQ(Object(fs), !0).forEach((function(Qs) {
          BQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : HQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function BQ(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" !== vQ(ss) || null === ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" !== vQ(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" === vQ(Qs) ? Qs : String(Qs)
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function OQ(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || AQ(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AQ(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return MQ(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? MQ(ss, Qs) : void 0
      }
    }

    function MQ(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var yQ = function(ss, Qs, fs) {
        return ss + (Qs - ss) * fs
      },
      eQ = function(ss) {
        return ss.from !== ss.to
      },
      nQ = function ss(Qs, fs, Ts) {
        var ws = Ps((function(ss, fs) {
          if (eQ(fs)) {
            var Ts = OQ(Qs(fs.from, fs.to, fs.vM), 2),
              ws = Ts[0],
              Ds = Ts[1];
            return aQ(aQ({}, fs), {}, {
              from: ws,
              vM: Ds
            })
          }
          return fs
        }), fs);
        return Ts < 1 ? Ps((function(ss, Qs) {
          return eQ(Qs) ? aQ(aQ({}, Qs), {}, {
            vM: yQ(Qs.vM, ws[ss].vM, Ts),
            from: yQ(Qs.from, ws[ss].from, Ts)
          }) : Qs
        }), fs) : ss(Qs, ws, Ts - 1)
      };
    const NQ = function(ss, Qs, fs, Ts, ws) {
      var Ds, Ks, ls, Fs, vs = (Ds = ss, Ks = Qs, [Object.keys(Ds), Object.keys(Ks)].reduce((function(ss, Qs) {
          return ss.filter((function(ss) {
            return Qs.includes(ss)
          }))
        }))),
        Us = vs.reduce((function(fs, Ts) {
          return aQ(aQ({}, fs), {}, BQ({}, Ts, [ss[Ts], Qs[Ts]]))
        }), {}),
        Hs = vs.reduce((function(fs, Ts) {
          return aQ(aQ({}, fs), {}, BQ({}, Ts, {
            from: ss[Ts],
            vM: 0,
            to: Qs[Ts]
          }))
        }), {}),
        as = -1,
        Bs = function() {
          return null
        };
      return Bs = fs.isStepper ? function(Ts) {
          ls || (ls = Ts);
          var Ds = (Ts - ls) / fs.dt;
          Hs = nQ(fs, Hs, Ds), ws(aQ(aQ(aQ({}, ss), Qs), Ps((function(ss, Qs) {
            return Qs.from
          }), Hs))), ls = Ts, Object.values(Hs).filter(eQ).length && (as = requestAnimationFrame(Bs))
        } : function(Ds) {
          Fs || (Fs = Ds);
          var Ks = (Ds - Fs) / Ts,
            ls = Ps((function(ss, Qs) {
              return yQ.apply(void 0, UQ(Qs).concat([fs(Ks)]))
            }), Us);
          if (ws(aQ(aQ(aQ({}, ss), Qs), ls)), Ks < 1) as = requestAnimationFrame(Bs);
          else {
            var vs = Ps((function(ss, Qs) {
              return yQ.apply(void 0, UQ(Qs).concat([fs(1)]))
            }), Us);
            ws(aQ(aQ(aQ({}, ss), Qs), vs))
          }
        },
        function() {
          return requestAnimationFrame(Bs),
            function() {
              cancelAnimationFrame(as)
            }
        }
    };

    function cQ(ss) {
      return cQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, cQ(ss)
    }
    var GQ = ["children", "AH", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function jQ(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs, Ts, ws = {},
          Ds = Object.keys(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || (ws[fs] = ss[fs]);
        return ws
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function CQ(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return kQ(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return kQ(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return kQ(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kQ(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function hQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ZQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? hQ(Object(fs), !0).forEach((function(Qs) {
          LQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : hQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function LQ(ss, Qs, fs) {
      return (Qs = tQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function dQ(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, tQ(Ts.key), Ts)
      }
    }

    function tQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" !== cQ(ss) || null === ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" !== cQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" === cQ(Qs) ? Qs : String(Qs)
    }

    function JQ(ss, Qs) {
      return JQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, JQ(ss, Qs)
    }

    function rQ(ss) {
      var Qs = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ss) {
          return !1
        }
      }();
      return function() {
        var fs, Ts = pQ(ss);
        if (Qs) {
          var ws = pQ(this).constructor;
          fs = Reflect.construct(Ts, arguments, ws)
        } else fs = Ts.apply(this, arguments);
        return uQ(this, fs)
      }
    }

    function uQ(ss, Qs) {
      if (Qs && ("object" === cQ(Qs) || "function" === typeof Qs)) return Qs;
      if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
      return IQ(ss)
    }

    function IQ(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function pQ(ss) {
      return pQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, pQ(ss)
    }
    var xQ = function(ss) {
      ! function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && JQ(ss, Qs)
      }(Ks, ss);
      var Qs, fs, ws, Ds = rQ(Ks);

      function Ks(ss, Qs) {
        var fs;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Ks);
        var Ts = (fs = Ds.call(this, ss, Qs)).props,
          ws = Ts.isActive,
          ls = Ts.attributeName,
          Fs = Ts.from,
          vs = Ts.to,
          Us = Ts.steps,
          Hs = Ts.children,
          as = Ts.duration;
        if (fs.handleStyleChange = fs.handleStyleChange.bind(IQ(fs)), fs.changeStyle = fs.changeStyle.bind(IQ(fs)), !ws || as <= 0) return fs.state = {
          style: {}
        }, "function" === typeof Hs && (fs.state = {
          style: vs
        }), uQ(fs);
        if (Us && Us.length) fs.state = {
          style: Us[0].style
        };
        else if (Fs) {
          if ("function" === typeof Hs) return fs.state = {
            style: Fs
          }, uQ(fs);
          fs.state = {
            style: ls ? LQ({}, ls, Fs) : Fs
          }
        } else fs.state = {
          style: {}
        };
        return fs
      }
      return Qs = Ks, (fs = [{
        key: "componentDidMount",
        value: function() {
          var ss = this.props,
            Qs = ss.isActive,
            fs = ss.canBegin;
          this.mounted = !0, Qs && fs && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ss) {
          var Qs = this.props,
            fs = Qs.isActive,
            Ts = Qs.canBegin,
            ws = Qs.attributeName,
            Ds = Qs.shouldReAnimate,
            Ks = Qs.to,
            ls = Qs.from,
            Fs = this.state.style;
          if (Ts)
            if (fs) {
              if (!(qs(ss.to, Ks) && ss.canBegin && ss.isActive)) {
                var vs = !ss.canBegin || !ss.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Us = vs || Ds ? ls : ss.to;
                if (this.state && Fs) {
                  var Hs = {
                    style: ws ? LQ({}, ws, Us) : Us
                  };
                  (ws && Fs[ws] !== Us || !ws && Fs !== Us) && this.setState(Hs)
                }
                this.runAnimation(ZQ(ZQ({}, this.props), {}, {
                  from: Us,
                  AH: 0
                }))
              }
            } else {
              var as = {
                style: ws ? LQ({}, ws, Ks) : Ks
              };
              this.state && Fs && (ws && Fs[ws] !== Ks || !ws && Fs !== Ks) && this.setState(as)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var ss = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), ss && ss()
        }
      }, {
        key: "handleStyleChange",
        value: function(ss) {
          this.changeStyle(ss)
        }
      }, {
        key: "changeStyle",
        value: function(ss) {
          this.mounted && this.setState({
            style: ss
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(ss) {
          var Qs = this,
            fs = ss.from,
            Ts = ss.to,
            ws = ss.duration,
            Ds = ss.easing,
            Ks = ss.AH,
            ls = ss.onAnimationEnd,
            Fs = ss.onAnimationStart,
            vs = NQ(fs, Ts, FQ(Ds), ws, this.changeStyle);
          this.manager.start([Fs, Ks, function() {
            Qs.stopJSAnimation = vs()
          }, ws, ls])
        }
      }, {
        key: "runStepAnimation",
        value: function(ss) {
          var Qs = this,
            fs = ss.steps,
            Ts = ss.AH,
            ws = ss.onAnimationStart,
            Ds = fs[0],
            Ks = Ds.style,
            ls = Ds.duration,
            Fs = void 0 === ls ? 0 : ls;
          return this.manager.start([ws].concat(CQ(fs.reduce((function(ss, Ts, ws) {
            if (0 === ws) return ss;
            var Ds = Ts.duration,
              Ks = Ts.easing,
              ls = void 0 === Ks ? "ease" : Ks,
              Fs = Ts.style,
              vs = Ts.properties,
              Us = Ts.onAnimationEnd,
              Hs = ws > 0 ? fs[ws - 1] : Ts,
              as = vs || Object.keys(Fs);
            if ("function" === typeof ls || "spring" === ls) return [].concat(CQ(ss), [Qs.runJSAnimation.bind(Qs, {
              from: Hs.style,
              to: Fs,
              duration: Ds,
              easing: ls
            }), Ds]);
            var Bs = os(as, Ds, ls),
              Os = ZQ(ZQ(ZQ({}, Hs.style), Fs), {}, {
                transition: Bs
              });
            return [].concat(CQ(ss), [Os, Ds, Us]).filter(Rs)
          }), [Ks, Math.max(Fs, Ts)])), [ss.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ss) {
          this.manager || (this.manager = Ys());
          var Qs = ss.AH,
            fs = ss.duration,
            Ts = ss.attributeName,
            ws = ss.to,
            Ds = ss.easing,
            Ks = ss.onAnimationStart,
            ls = ss.onAnimationEnd,
            Fs = ss.steps,
            vs = ss.children,
            Us = this.manager;
          if (this.unSubscribe = Us.subscribe(this.handleStyleChange), "function" !== typeof Ds && "function" !== typeof vs && "spring" !== Ds)
            if (Fs.length > 1) this.runStepAnimation(ss);
            else {
              var Hs = Ts ? LQ({}, Ts, ws) : ws,
                as = os(Object.keys(Hs), fs, Ds);
              Us.start([Ks, Qs, ZQ(ZQ({}, Hs), {}, {
                transition: as
              }), fs, ls])
            }
          else this.runJSAnimation(ss)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            Qs = ss.children,
            fs = (ss.AH, ss.duration),
            ws = (ss.attributeName, ss.easing, ss.isActive),
            Ds = (ss.steps, ss.from, ss.to, ss.canBegin, ss.onAnimationEnd, ss.shouldReAnimate, ss.onAnimationReStart, jQ(ss, GQ)),
            Ks = Ts.Children.count(Qs),
            ls = this.state.style;
          if ("function" === typeof Qs) return Qs(ls);
          if (!ws || 0 === Ks || fs <= 0) return Qs;
          var Fs = function(ss) {
            var Qs = ss.props,
              fs = Qs.style,
              ws = void 0 === fs ? {} : fs,
              Ks = Qs.className;
            return (0, Ts.cloneElement)(ss, ZQ(ZQ({}, Ds), {}, {
              style: ZQ(ZQ({}, ws), ls),
              className: Ks
            }))
          };
          return 1 === Ks ? Fs(Ts.Children.only(Qs)) : Ts.createElement("div", null, Ts.Children.map(Qs, (function(ss) {
            return Fs(ss)
          })))
        }
      }]) && dQ(Qs.prototype, fs), ws && dQ(Qs, ws), Object.defineProperty(Qs, "prototype", {
        writable: !1
      }), Ks
    }(Ts.PureComponent);
    xQ.displayName = "Animate", xQ.defaultProps = {
      AH: 0,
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
    }, xQ.propTypes = {
      from: Ds().oneOfType([Ds().object, Ds().string]),
      to: Ds().oneOfType([Ds().object, Ds().string]),
      attributeName: Ds().string,
      duration: Ds().number,
      AH: Ds().number,
      easing: Ds().oneOfType([Ds().string, Ds().func]),
      steps: Ds().arrayOf(Ds().shape({
        duration: Ds().number.isRequired,
        style: Ds().object.isRequired,
        easing: Ds().oneOfType([Ds().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Ds().func]),
        properties: Ds().arrayOf("string"),
        onAnimationEnd: Ds().func
      })),
      children: Ds().oneOfType([Ds().node, Ds().func]),
      isActive: Ds().bool,
      canBegin: Ds().bool,
      onAnimationEnd: Ds().func,
      shouldReAnimate: Ds().bool,
      onAnimationStart: Ds().func,
      onAnimationReStart: Ds().func
    };
    const qQ = xQ
  },
  7512: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Es
    });
    var Ts, ws = fs(53),
      Ds = fs(6216),
      Ks = fs(7249),
      ls = fs(6416),
      Fs = fs.n(ls),
      vs = fs(7285),
      Us = fs.n(vs),
      Hs = fs(6577),
      as = fs.n(Hs),
      Bs = fs(6317),
      Os = fs.n(Bs),
      As = fs(7327),
      Ms = fs.n(As),
      ys = fs(7509),
      es = fs(7238),
      ns = fs(7113),
      Ns = fs(7425),
      cs = fs(7120),
      Gs = fs(6307),
      Cs = fs(7264),
      ks = fs(6590),
      hs = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Zs = ["key"];

    function Ls(ss) {
      return Ls = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ls(ss)
    }

    function ds(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function ts() {
      return ts = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ts.apply(this, arguments)
    }

    function rs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function us(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? rs(Object(fs), !0).forEach((function(Qs) {
          is(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : rs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Is(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Vs(Ts.key), Ts)
      }
    }

    function ps(ss, Qs, fs) {
      return Qs = qs(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Ls(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, xs() ? Reflect.construct(Qs, fs || [], qs(ss).constructor) : Qs.apply(ss, fs))
    }

    function xs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (xs = function() {
        return !!ss
      })()
    }

    function qs(ss) {
      return qs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, qs(ss)
    }

    function ms(ss, Qs) {
      return ms = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, ms(ss, Qs)
    }

    function is(ss, Qs, fs) {
      return (Qs = Vs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Vs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Ls(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Ls(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ls(Qs) ? Qs : Qs + ""
    }
    var Es = function(ss) {
      function Qs() {
        var ss;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs);
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        return is(ss = ps(this, Qs, [].concat(Ts)), "state", {
          isAnimationFinished: !0
        }), is(ss, "id", (0, Gs.K)("recharts-area-")), is(ss, "handleAnimationEnd", (function() {
          var Qs = ss.props.onAnimationEnd;
          ss.setState({
            isAnimationFinished: !0
          }), Fs()(Qs) && Qs()
        })), is(ss, "handleAnimationStart", (function() {
          var Qs = ss.props.onAnimationStart;
          ss.setState({
            isAnimationFinished: !1
          }), Fs()(Qs) && Qs()
        })), ss
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && ms(ss, Qs)
      }(Qs, ss), fs = Qs, Ts = [{
        key: "renderDots",
        value: function(ss, fs, Ts) {
          var Ds = this.props.isAnimationActive,
            Ks = this.state.isAnimationFinished;
          if (Ds && !Ks) return null;
          var ls = this.props,
            Fs = ls.dot,
            vs = ls.points,
            Us = ls.dataKey,
            Hs = (0, ks.b)(this.props, !1),
            as = (0, ks.b)(Fs, !0),
            Bs = vs.map((function(ss, fs) {
              var Ts = us(us(us({
                key: "dot-".concat(fs),
                r: 3
              }, Hs), as), {}, {
                index: fs,
                cx: ss.x,
                cy: ss.y,
                dataKey: Us,
                value: ss.value,
                payload: ss.payload,
                points: vs
              });
              return Qs.renderDotItem(Fs, Ts)
            })),
            Os = {
              clipPath: ss ? "url(#clipPath-".concat(fs ? "" : "dots-").concat(Ts, ")") : null
            };
          return ws.createElement(ns.e, ts({
            className: "recharts-area-dots"
          }, Os), Bs)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ss) {
          var Qs = this.props,
            fs = Qs.baseLine,
            Ts = Qs.points,
            Ds = Qs.strokeWidth,
            Ks = Ts[0].x,
            ls = Ts[Ts.length - 1].x,
            Fs = ss * Math.abs(Ks - ls),
            vs = Us()(Ts.map((function(ss) {
              return ss.y || 0
            })));
          return (0, Gs.B)(fs) && "number" === typeof fs ? vs = Math.max(fs, vs) : fs && Array.isArray(fs) && fs.length && (vs = Math.max(Us()(fs.map((function(ss) {
            return ss.y || 0
          }))), vs)), (0, Gs.B)(vs) ? ws.createElement("rect", {
            x: Ks < ls ? Ks : Ks - Fs,
            y: 0,
            width: Fs,
            height: Math.floor(vs + (Ds ? parseInt("".concat(Ds), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ss) {
          var Qs = this.props,
            fs = Qs.baseLine,
            Ts = Qs.points,
            Ds = Qs.strokeWidth,
            Ks = Ts[0].y,
            ls = Ts[Ts.length - 1].y,
            Fs = ss * Math.abs(Ks - ls),
            vs = Us()(Ts.map((function(ss) {
              return ss.x || 0
            })));
          return (0, Gs.B)(fs) && "number" === typeof fs ? vs = Math.max(fs, vs) : fs && Array.isArray(fs) && fs.length && (vs = Math.max(Us()(fs.map((function(ss) {
            return ss.x || 0
          }))), vs)), (0, Gs.B)(vs) ? ws.createElement("rect", {
            x: 0,
            y: Ks < ls ? Ks : Ks - Fs,
            width: vs + (Ds ? parseInt("".concat(Ds), 10) : 1),
            height: Math.floor(Fs)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ss) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ss) : this.renderHorizontalRect(ss)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ss, Qs, fs, Ts) {
          var Ds = this.props,
            Ks = Ds.layout,
            ls = Ds.type,
            Fs = Ds.stroke,
            vs = Ds.connectNulls,
            Us = Ds.isRange,
            Hs = (Ds.ref, ds(Ds, hs));
          return ws.createElement(ns.e, {
            clipPath: fs ? "url(#clipPath-".concat(Ts, ")") : null
          }, ws.createElement(ys.e, ts({}, (0, ks.b)(Hs, !0), {
            points: ss,
            connectNulls: vs,
            type: ls,
            baseLine: Qs,
            layout: Ks,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Fs && ws.createElement(ys.e, ts({}, (0, ks.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Ks,
            type: ls,
            connectNulls: vs,
            fill: "none",
            points: ss
          })), "none" !== Fs && Us && ws.createElement(ys.e, ts({}, (0, ks.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Ks,
            type: ls,
            connectNulls: vs,
            fill: "none",
            points: Qs
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ss, Qs) {
          var fs = this,
            Ts = this.props,
            Ds = Ts.points,
            ls = Ts.baseLine,
            Fs = Ts.isAnimationActive,
            vs = Ts.animationBegin,
            Us = Ts.animationDuration,
            Hs = Ts.animationEasing,
            Bs = Ts.animationId,
            As = this.state,
            Ms = As.prevPoints,
            ys = As.prevBaseLine;
          return ws.createElement(Ks.c, {
            AH: vs,
            duration: Us,
            isActive: Fs,
            easing: Hs,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Bs),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Ts) {
            var Ks = Ts.t;
            if (Ms) {
              var Fs, vs = Ms.length / Ds.length,
                Us = Ds.map((function(ss, Qs) {
                  var fs = Math.floor(Qs * vs);
                  if (Ms[fs]) {
                    var Ts = Ms[fs],
                      ws = (0, Gs.s)(Ts.x, ss.x),
                      Ds = (0, Gs.s)(Ts.y, ss.y);
                    return us(us({}, ss), {}, {
                      x: ws(Ks),
                      y: Ds(Ks)
                    })
                  }
                  return ss
                }));
              return Fs = (0, Gs.B)(ls) && "number" === typeof ls ? (0, Gs.s)(ys, ls)(Ks) : as()(ls) || Os()(ls) ? (0, Gs.s)(ys, 0)(Ks) : ls.map((function(ss, Qs) {
                var fs = Math.floor(Qs * vs);
                if (ys[fs]) {
                  var Ts = ys[fs],
                    ws = (0, Gs.s)(Ts.x, ss.x),
                    Ds = (0, Gs.s)(Ts.y, ss.y);
                  return us(us({}, ss), {}, {
                    x: ws(Ks),
                    y: Ds(Ks)
                  })
                }
                return ss
              })), fs.renderAreaStatically(Us, Fs, ss, Qs)
            }
            return ws.createElement(ns.e, null, ws.createElement("defs", null, ws.createElement("clipPath", {
              id: "animationClipPath-".concat(Qs)
            }, fs.renderClipRect(Ks))), ws.createElement(ns.e, {
              clipPath: "url(#animationClipPath-".concat(Qs, ")")
            }, fs.renderAreaStatically(Ds, ls, ss, Qs)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ss, Qs) {
          var fs = this.props,
            Ts = fs.points,
            ws = fs.baseLine,
            Ds = fs.isAnimationActive,
            Ks = this.state,
            ls = Ks.prevPoints,
            Fs = Ks.prevBaseLine,
            vs = Ks.totalLength;
          return Ds && Ts && Ts.length && (!ls && vs > 0 || !Ms()(ls, Ts) || !Ms()(Fs, ws)) ? this.renderAreaWithAnimation(ss, Qs) : this.renderAreaStatically(Ts, ws, ss, Qs)
        }
      }, {
        key: "render",
        value: function() {
          var ss, Qs = this.props,
            fs = Qs.hide,
            Ts = Qs.dot,
            Ks = Qs.points,
            ls = Qs.className,
            Fs = Qs.top,
            vs = Qs.left,
            Us = Qs.xAxis,
            Hs = Qs.yAxis,
            Bs = Qs.width,
            Os = Qs.height,
            As = Qs.isAnimationActive,
            Ms = Qs.id;
          if (fs || !Ks || !Ks.length) return null;
          var ys = this.state.isAnimationFinished,
            es = 1 === Ks.length,
            cs = (0, Ds.d)("recharts-area", ls),
            Gs = Us && Us.allowDataOverflow,
            Cs = Hs && Hs.allowDataOverflow,
            hs = Gs || Cs,
            Zs = as()(Ms) ? this.id : Ms,
            Ls = null !== (ss = (0, ks.b)(Ts, !1)) && void 0 !== ss ? ss : {
              r: 3,
              strokeWidth: 2
            },
            ds = Ls.r,
            ts = void 0 === ds ? 3 : ds,
            rs = Ls.strokeWidth,
            us = void 0 === rs ? 2 : rs,
            Is = ((0, ks.p)(Ts) ? Ts : {}).clipDot,
            ps = void 0 === Is || Is,
            xs = 2 * ts + us;
          return ws.createElement(ns.e, {
            className: cs
          }, Gs || Cs ? ws.createElement("defs", null, ws.createElement("clipPath", {
            id: "clipPath-".concat(Zs)
          }, ws.createElement("rect", {
            x: Gs ? vs : vs - Bs / 2,
            y: Cs ? Fs : Fs - Os / 2,
            width: Gs ? Bs : 2 * Bs,
            height: Cs ? Os : 2 * Os
          })), !ps && ws.createElement("clipPath", {
            id: "clipPath-dots-".concat(Zs)
          }, ws.createElement("rect", {
            x: vs - xs / 2,
            y: Fs - xs / 2,
            width: Bs + xs,
            height: Os + xs
          }))) : null, es ? null : this.renderArea(hs, Zs), (Ts || es) && this.renderDots(hs, ps, Zs), (!As || ys) && Ns.d.renderCallByParent(this.props, Ks))
        }
      }], ls = [{
        key: "getDerivedStateFromProps",
        value: function(ss, Qs) {
          return ss.animationId !== Qs.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            curBaseLine: ss.baseLine,
            prevPoints: Qs.curPoints,
            prevBaseLine: Qs.curBaseLine
          } : ss.points !== Qs.curPoints || ss.baseLine !== Qs.curBaseLine ? {
            curPoints: ss.points,
            curBaseLine: ss.baseLine
          } : null
        }
      }], Ts && Is(fs.prototype, Ts), ls && Is(fs, ls), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Ts, ls
    }(ws.PureComponent);
    Ts = Es, is(Es, "displayName", "Area"), is(Es, "defaultProps", {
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
      isAnimationActive: !cs.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), is(Es, "getBaseValue", (function(ss, Qs, fs, Ts) {
      var ws = ss.layout,
        Ds = ss.baseValue,
        Ks = Qs.props.baseValue,
        ls = null !== Ks && void 0 !== Ks ? Ks : Ds;
      if ((0, Gs.B)(ls) && "number" === typeof ls) return ls;
      var Fs = "horizontal" === ws ? Ts : fs,
        vs = Fs.scale.domain();
      if ("number" === Fs.type) {
        var Us = Math.max(vs[0], vs[1]),
          Hs = Math.min(vs[0], vs[1]);
        return "dataMin" === ls ? Hs : "dataMax" === ls || Us < 0 ? Us : Math.max(Math.min(vs[0], vs[1]), 0)
      }
      return "dataMin" === ls ? vs[0] : "dataMax" === ls ? vs[1] : vs[0]
    })), is(Es, "getComposedData", (function(ss) {
      var Qs, fs = ss.props,
        ws = ss.item,
        Ds = ss.xAxis,
        Ks = ss.yAxis,
        ls = ss.xAxisTicks,
        Fs = ss.yAxisTicks,
        vs = ss.bandSize,
        Us = ss.dataKey,
        Hs = ss.stackedData,
        as = ss.dataStartIndex,
        Bs = ss.displayedData,
        Os = ss.offset,
        As = fs.layout,
        Ms = Hs && Hs.length,
        ys = Ts.getBaseValue(fs, ws, Ds, Ks),
        es = "horizontal" === As,
        ns = !1,
        Ns = Bs.map((function(ss, Qs) {
          var fs;
          Ms ? fs = Hs[as + Qs] : (fs = (0, Cs._)(ss, Us), Array.isArray(fs) ? ns = !0 : fs = [ys, fs]);
          var Ts = null == fs[1] || Ms && null == (0, Cs._)(ss, Us);
          return es ? {
            x: (0, Cs.E)({
              axis: Ds,
              ticks: ls,
              bandSize: vs,
              entry: ss,
              index: Qs
            }),
            y: Ts ? null : Ks.scale(fs[1]),
            value: fs,
            payload: ss
          } : {
            x: Ts ? null : Ds.scale(fs[1]),
            y: (0, Cs.E)({
              axis: Ks,
              ticks: Fs,
              bandSize: vs,
              entry: ss,
              index: Qs
            }),
            value: fs,
            payload: ss
          }
        }));
      return Qs = Ms || ns ? Ns.map((function(ss) {
        var Qs = Array.isArray(ss.value) ? ss.value[0] : null;
        return es ? {
          x: ss.x,
          y: null != Qs && null != ss.y ? Ks.scale(Qs) : null
        } : {
          x: null != Qs ? Ds.scale(Qs) : null,
          y: ss.y
        }
      })) : es ? Ks.scale(ys) : Ds.scale(ys), us({
        points: Ns,
        baseLine: Qs,
        layout: As,
        isRange: ns
      }, Os)
    })), is(Es, "renderDotItem", (function(ss, Qs) {
      var fs;
      if (ws.isValidElement(ss)) fs = ws.cloneElement(ss, Qs);
      else if (Fs()(ss)) fs = ss(Qs);
      else {
        var Ts = (0, Ds.d)("recharts-area-dot", "boolean" !== typeof ss ? ss.className : ""),
          Ks = Qs.key,
          ls = ds(Qs, Zs);
        fs = ws.createElement(es.b, ts({}, ls, {
          key: Ks,
          className: Ts
        }))
      }
      return fs
    }))
  },
  7414: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ws
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(7249),
      Ks = fs(7327),
      ls = fs.n(Ks),
      Fs = fs(6577),
      vs = fs.n(Fs),
      Us = fs(7113),
      Hs = fs(7334),
      as = fs(7418),
      Bs = fs(7425),
      Os = fs(6307),
      As = fs(6590),
      Ms = fs(7120),
      ys = fs(7264),
      es = fs(6607),
      ns = fs(7107),
      Ns = fs(7434),
      cs = ["x", "y"];

    function Gs(ss) {
      return Gs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Gs(ss)
    }

    function Cs() {
      return Cs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Cs.apply(this, arguments)
    }

    function ks(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function hs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ks(Object(fs), !0).forEach((function(Qs) {
          Zs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ks(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Zs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Gs(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Gs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Gs(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ls(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function ds(ss, Qs) {
      var fs = ss.x,
        Ts = ss.y,
        ws = Ls(ss, cs),
        Ds = "".concat(fs),
        Ks = parseInt(Ds, 10),
        ls = "".concat(Ts),
        Fs = parseInt(ls, 10),
        vs = "".concat(Qs.height || ws.height),
        Us = parseInt(vs, 10),
        Hs = "".concat(Qs.width || ws.width),
        as = parseInt(Hs, 10);
      return hs(hs(hs(hs(hs({}, Qs), ws), Ks ? {
        x: Ks
      } : {}), Fs ? {
        y: Fs
      } : {}), {}, {
        height: Us,
        width: as,
        name: Qs.name,
        radius: Qs.radius
      })
    }

    function ts(ss) {
      return Ts.createElement(Ns.e, Cs({
        shapeType: "rectangle",
        propTransformer: ds,
        activeClassName: "recharts-active-bar"
      }, ss))
    }
    var rs, us = ["value", "background"];

    function Is(ss) {
      return Is = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Is(ss)
    }

    function ps(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function xs() {
      return xs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, xs.apply(this, arguments)
    }

    function qs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ms(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? qs(Object(fs), !0).forEach((function(Qs) {
          gs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : qs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function is(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, bs(Ts.key), Ts)
      }
    }

    function Vs(ss, Qs, fs) {
      return Qs = zs(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Is(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Es() ? Reflect.construct(Qs, fs || [], zs(ss).constructor) : Qs.apply(ss, fs))
    }

    function Es() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Es = function() {
        return !!ss
      })()
    }

    function zs(ss) {
      return zs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, zs(ss)
    }

    function Ys(ss, Qs) {
      return Ys = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Ys(ss, Qs)
    }

    function gs(ss, Qs, fs) {
      return (Qs = bs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function bs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Is(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Is(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Is(Qs) ? Qs : Qs + ""
    }
    var Ws = function(ss) {
      function Qs() {
        var ss;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs);
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        return gs(ss = Vs(this, Qs, [].concat(Ts)), "state", {
          isAnimationFinished: !1
        }), gs(ss, "id", (0, Os.K)("recharts-bar-")), gs(ss, "handleAnimationEnd", (function() {
          var Qs = ss.props.onAnimationEnd;
          ss.setState({
            isAnimationFinished: !0
          }), Qs && Qs()
        })), gs(ss, "handleAnimationStart", (function() {
          var Qs = ss.props.onAnimationStart;
          ss.setState({
            isAnimationFinished: !1
          }), Qs && Qs()
        })), ss
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && Ys(ss, Qs)
      }(Qs, ss), fs = Qs, Ks = [{
        key: "renderRectanglesStatically",
        value: function(ss) {
          var Qs = this,
            fs = this.props,
            ws = fs.shape,
            Ds = fs.dataKey,
            Ks = fs.activeIndex,
            ls = fs.activeBar,
            Fs = (0, As.b)(this.props, !1);
          return ss && ss.map((function(ss, fs) {
            var vs = fs === Ks,
              Hs = vs ? ls : ws,
              as = ms(ms(ms({}, Fs), ss), {}, {
                isActive: vs,
                option: Hs,
                index: fs,
                dataKey: Ds,
                onAnimationStart: Qs.handleAnimationStart,
                onAnimationEnd: Qs.handleAnimationEnd
              });
            return Ts.createElement(Us.e, xs({
              className: "recharts-bar-rectangle"
            }, (0, es.n)(Qs.props, ss, fs), {
              key: "rectangle-".concat(null === ss || void 0 === ss ? void 0 : ss.x, "-").concat(null === ss || void 0 === ss ? void 0 : ss.y, "-").concat(null === ss || void 0 === ss ? void 0 : ss.value, "-").concat(fs)
            }), Ts.createElement(ts, as))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.data,
            ws = Qs.layout,
            Ks = Qs.isAnimationActive,
            ls = Qs.animationBegin,
            Fs = Qs.animationDuration,
            vs = Qs.animationEasing,
            Hs = Qs.animationId,
            as = this.state.prevData;
          return Ts.createElement(Ds.c, {
            AH: ls,
            duration: Fs,
            isActive: Ks,
            easing: vs,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Hs),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Qs) {
            var Ds = Qs.t,
              Ks = fs.map((function(ss, Qs) {
                var fs = as && as[Qs];
                if (fs) {
                  var Ts = (0, Os.s)(fs.x, ss.x),
                    Ks = (0, Os.s)(fs.y, ss.y),
                    ls = (0, Os.s)(fs.width, ss.width),
                    Fs = (0, Os.s)(fs.height, ss.height);
                  return ms(ms({}, ss), {}, {
                    x: Ts(Ds),
                    y: Ks(Ds),
                    width: ls(Ds),
                    height: Fs(Ds)
                  })
                }
                if ("horizontal" === ws) {
                  var vs = (0, Os.s)(0, ss.height)(Ds);
                  return ms(ms({}, ss), {}, {
                    y: ss.y + ss.height - vs,
                    height: vs
                  })
                }
                var Us = (0, Os.s)(0, ss.width)(Ds);
                return ms(ms({}, ss), {}, {
                  width: Us
                })
              }));
            return Ts.createElement(Us.e, null, ss.renderRectanglesStatically(Ks))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ss = this.props,
            Qs = ss.data,
            fs = ss.isAnimationActive,
            Ts = this.state.prevData;
          return !(fs && Qs && Qs.length) || Ts && ls()(Ts, Qs) ? this.renderRectanglesStatically(Qs) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.data,
            ws = Qs.dataKey,
            Ds = Qs.activeIndex,
            Ks = (0, As.b)(this.props.background, !1);
          return fs.map((function(Qs, fs) {
            Qs.value;
            var ls = Qs.background,
              Fs = ps(Qs, us);
            if (!ls) return null;
            var vs = ms(ms(ms(ms(ms({}, Fs), {}, {
              fill: "#eee"
            }, ls), Ks), (0, es.n)(ss.props, Qs, fs)), {}, {
              onAnimationStart: ss.handleAnimationStart,
              onAnimationEnd: ss.handleAnimationEnd,
              dataKey: ws,
              index: fs,
              className: "recharts-bar-background-rectangle"
            });
            return Ts.createElement(ts, xs({
              key: "background-bar-".concat(fs),
              option: ss.props.background,
              isActive: fs === Ds
            }, vs))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ss, Qs) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var fs = this.props,
            ws = fs.data,
            Ds = fs.xAxis,
            Ks = fs.yAxis,
            ls = fs.layout,
            Fs = fs.children,
            vs = (0, As.f)(Fs, Hs.c);
          if (!vs) return null;
          var as = "vertical" === ls ? ws[0].height / 2 : ws[0].width / 2,
            Bs = function(ss, Qs) {
              var fs = Array.isArray(ss.value) ? ss.value[1] : ss.value;
              return {
                x: ss.x,
                y: ss.y,
                value: fs,
                errorVal: (0, ys._)(ss, Qs)
              }
            },
            Os = {
              clipPath: ss ? "url(#clipPath-".concat(Qs, ")") : null
            };
          return Ts.createElement(Us.e, Os, vs.map((function(ss) {
            return Ts.cloneElement(ss, {
              key: "error-bar-".concat(Qs, "-").concat(ss.props.dataKey),
              data: ws,
              xAxis: Ds,
              yAxis: Ks,
              layout: ls,
              offset: as,
              dataPointFormatter: Bs
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            Qs = ss.hide,
            fs = ss.data,
            Ds = ss.className,
            Ks = ss.xAxis,
            ls = ss.yAxis,
            Fs = ss.left,
            Hs = ss.top,
            as = ss.width,
            Os = ss.height,
            As = ss.isAnimationActive,
            Ms = ss.background,
            ys = ss.id;
          if (Qs || !fs || !fs.length) return null;
          var es = this.state.isAnimationFinished,
            ns = (0, ws.d)("recharts-bar", Ds),
            Ns = Ks && Ks.allowDataOverflow,
            cs = ls && ls.allowDataOverflow,
            Gs = Ns || cs,
            Cs = vs()(ys) ? this.id : ys;
          return Ts.createElement(Us.e, {
            className: ns
          }, Ns || cs ? Ts.createElement("defs", null, Ts.createElement("clipPath", {
            id: "clipPath-".concat(Cs)
          }, Ts.createElement("rect", {
            x: Ns ? Fs : Fs - as / 2,
            y: cs ? Hs : Hs - Os / 2,
            width: Ns ? as : 2 * as,
            height: cs ? Os : 2 * Os
          }))) : null, Ts.createElement(Us.e, {
            className: "recharts-bar-rectangles",
            clipPath: Gs ? "url(#clipPath-".concat(Cs, ")") : null
          }, Ms ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Gs, Cs), (!As || es) && Bs.d.renderCallByParent(this.props, fs))
        }
      }], Fs = [{
        key: "getDerivedStateFromProps",
        value: function(ss, Qs) {
          return ss.animationId !== Qs.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curData: ss.data,
            prevData: Qs.curData
          } : ss.data !== Qs.curData ? {
            curData: ss.data
          } : null
        }
      }], Ks && is(fs.prototype, Ks), Fs && is(fs, Fs), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Ks, Fs
    }(Ts.PureComponent);
    rs = Ws, gs(Ws, "displayName", "Bar"), gs(Ws, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Ms.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), gs(Ws, "getComposedData", (function(ss) {
      var Qs = ss.props,
        fs = ss.item,
        Ts = ss.barPosition,
        ws = ss.bandSize,
        Ds = ss.xAxis,
        Ks = ss.yAxis,
        ls = ss.xAxisTicks,
        Fs = ss.yAxisTicks,
        vs = ss.stackedData,
        Us = ss.dataStartIndex,
        Hs = ss.displayedData,
        Bs = ss.offset,
        Ms = (0, ys.m)(Ts, fs);
      if (!Ms) return null;
      var es = Qs.layout,
        Ns = fs.type.defaultProps,
        cs = void 0 !== Ns ? ms(ms({}, Ns), fs.props) : fs.props,
        Gs = cs.dataKey,
        Cs = cs.children,
        ks = cs.minPointSize,
        hs = "horizontal" === es ? Ks : Ds,
        Zs = vs ? hs.scale.domain() : null,
        Ls = (0, ys.x)({
          numericAxis: hs
        }),
        ds = (0, As.f)(Cs, as.d),
        ts = Hs.map((function(ss, Qs) {
          var Ts, Hs, as, Bs, As, Ns;
          vs ? Ts = (0, ys.ob)(vs[Us + Qs], Zs) : (Ts = (0, ys._)(ss, Gs), Array.isArray(Ts) || (Ts = [Ls, Ts]));
          var cs = function(ss) {
            var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(fs, Ts) {
              if ("number" === typeof ss) return ss;
              var ws = (0, Os.B)(fs) || (0, Os.w)(fs);
              return ws ? ss(fs, Ts) : (ws || (0, ns.c)(!1), Qs)
            }
          }(ks, rs.defaultProps.minPointSize)(Ts[1], Qs);
          if ("horizontal" === es) {
            var Cs, hs = [Ks.scale(Ts[0]), Ks.scale(Ts[1])],
              ts = hs[0],
              us = hs[1];
            Hs = (0, ys.A)({
              axis: Ds,
              ticks: ls,
              bandSize: ws,
              offset: Ms.offset,
              entry: ss,
              index: Qs
            }), as = null !== (Cs = null !== us && void 0 !== us ? us : ts) && void 0 !== Cs ? Cs : void 0, Bs = Ms.size;
            var Is = ts - us;
            if (As = Number.isNaN(Is) ? 0 : Is, Ns = {
                x: Hs,
                y: Ks.y,
                width: Bs,
                height: Ks.height
              }, Math.abs(cs) > 0 && Math.abs(As) < Math.abs(cs)) {
              var ps = (0, Os.G)(As || cs) * (Math.abs(cs) - Math.abs(As));
              as -= ps, As += ps
            }
          } else {
            var xs = [Ds.scale(Ts[0]), Ds.scale(Ts[1])],
              qs = xs[0],
              is = xs[1];
            if (Hs = qs, as = (0, ys.A)({
                axis: Ks,
                ticks: Fs,
                bandSize: ws,
                offset: Ms.offset,
                entry: ss,
                index: Qs
              }), Bs = is - qs, As = Ms.size, Ns = {
                x: Ds.x,
                y: as,
                width: Ds.width,
                height: As
              }, Math.abs(cs) > 0 && Math.abs(Bs) < Math.abs(cs)) Bs += (0, Os.G)(Bs || cs) * (Math.abs(cs) - Math.abs(Bs))
          }
          return ms(ms(ms({}, ss), {}, {
            x: Hs,
            y: as,
            width: Bs,
            height: As,
            value: vs ? Ts : Ts[1],
            payload: ss,
            background: Ns
          }, ds && ds[Qs] && ds[Qs].props), {}, {
            tooltipPayload: [(0, ys.X)(fs, ss)],
            tooltipPosition: {
              x: Hs + Bs / 2,
              y: as + As / 2
            }
          })
        }));
      return ms({
        data: ts,
        layout: es
      }, Bs)
    }))
  },
  7531: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Is
    });
    var Ts = fs(53),
      ws = fs(6416),
      Ds = fs.n(ws),
      Ks = fs(6330),
      ls = fs.n(Ks),
      Fs = fs(6216),
      vs = fs(6604),
      Us = fs(7113),
      Hs = fs(7255),
      as = fs(7356),
      Bs = fs(6307),
      Os = fs(6607),
      As = fs(6590),
      Ms = fs(7538),
      ys = ["viewBox"],
      es = ["viewBox"],
      ns = ["ticks"];

    function Ns(ss) {
      return Ns = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ns(ss)
    }

    function cs() {
      return cs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, cs.apply(this, arguments)
    }

    function Gs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Cs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Gs(Object(fs), !0).forEach((function(Qs) {
          rs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Gs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ks(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function hs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, us(Ts.key), Ts)
      }
    }

    function Zs(ss, Qs, fs) {
      return Qs = ds(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Ns(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ls() ? Reflect.construct(Qs, fs || [], ds(ss).constructor) : Qs.apply(ss, fs))
    }

    function Ls() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ls = function() {
        return !!ss
      })()
    }

    function ds(ss) {
      return ds = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ds(ss)
    }

    function ts(ss, Qs) {
      return ts = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, ts(ss, Qs)
    }

    function rs(ss, Qs, fs) {
      return (Qs = us(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function us(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Ns(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Ns(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ns(Qs) ? Qs : Qs + ""
    }
    var Is = function(ss) {
      function Qs(ss) {
        var fs;
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), (fs = Zs(this, Qs, [ss])).state = {
          fontSize: "",
          letterSpacing: ""
        }, fs
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && ts(ss, Qs)
      }(Qs, ss), fs = Qs, Ks = [{
        key: "renderTickItem",
        value: function(ss, Qs, fs) {
          var ws = (0, Fs.d)(Qs.className, "recharts-cartesian-axis-tick-value");
          return Ts.isValidElement(ss) ? Ts.cloneElement(ss, Cs(Cs({}, Qs), {}, {
            className: ws
          })) : Ds()(ss) ? ss(Cs(Cs({}, Qs), {}, {
            className: ws
          })) : Ts.createElement(Hs.c, cs({}, Qs, {
            className: "recharts-cartesian-axis-tick-value"
          }), fs)
        }
      }], (ws = [{
        key: "shouldComponentUpdate",
        value: function(ss, Qs) {
          var fs = ss.viewBox,
            Ts = ks(ss, ys),
            ws = this.props,
            Ds = ws.viewBox,
            Ks = ks(ws, es);
          return !(0, vs.d)(fs, Ds) || !(0, vs.d)(Ts, Ks) || !(0, vs.d)(Qs, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ss = this.layerReference;
          if (ss) {
            var Qs = ss.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            Qs && this.setState({
              fontSize: window.getComputedStyle(Qs).fontSize,
              letterSpacing: window.getComputedStyle(Qs).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ss) {
          var Qs, fs, Ts, ws, Ds, Ks, ls = this.props,
            Fs = ls.x,
            vs = ls.y,
            Us = ls.width,
            Hs = ls.height,
            as = ls.orientation,
            Os = ls.tickSize,
            As = ls.mirror,
            Ms = ls.tickMargin,
            ys = As ? -1 : 1,
            es = ss.tickSize || Os,
            ns = (0, Bs.B)(ss.tickCoord) ? ss.tickCoord : ss.coordinate;
          switch (as) {
            case "top":
              Qs = fs = ss.coordinate, Ks = (Ts = (ws = vs + +!As * Hs) - ys * es) - ys * Ms, Ds = ns;
              break;
            case "left":
              Ts = ws = ss.coordinate, Ds = (Qs = (fs = Fs + +!As * Us) - ys * es) - ys * Ms, Ks = ns;
              break;
            case "right":
              Ts = ws = ss.coordinate, Ds = (Qs = (fs = Fs + +As * Us) + ys * es) + ys * Ms, Ks = ns;
              break;
            default:
              Qs = fs = ss.coordinate, Ks = (Ts = (ws = vs + +As * Hs) + ys * es) + ys * Ms, Ds = ns
          }
          return {
            line: {
              x1: Qs,
              y1: Ts,
              x2: fs,
              y2: ws
            },
            kH: {
              x: Ds,
              y: Ks
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ss, Qs = this.props,
            fs = Qs.orientation,
            Ts = Qs.mirror;
          switch (fs) {
            case "left":
              ss = Ts ? "start" : "end";
              break;
            case "right":
              ss = Ts ? "end" : "start";
              break;
            default:
              ss = "middle"
          }
          return ss
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var ss = this.props,
            Qs = ss.orientation,
            fs = ss.mirror,
            Ts = "end";
          switch (Qs) {
            case "left":
            case "right":
              Ts = "middle";
              break;
            case "top":
              Ts = fs ? "start" : "end";
              break;
            default:
              Ts = fs ? "end" : "start"
          }
          return Ts
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ss = this.props,
            Qs = ss.x,
            fs = ss.y,
            ws = ss.width,
            Ds = ss.height,
            Ks = ss.orientation,
            vs = ss.mirror,
            Us = ss.axisLine,
            Hs = Cs(Cs(Cs({}, (0, As.b)(this.props, !1)), (0, As.b)(Us, !1)), {}, {
              fill: "none"
            });
          if ("top" === Ks || "bottom" === Ks) {
            var as = +("top" === Ks && !vs || "bottom" === Ks && vs);
            Hs = Cs(Cs({}, Hs), {}, {
              x1: Qs,
              y1: fs + as * Ds,
              x2: Qs + ws,
              y2: fs + as * Ds
            })
          } else {
            var Bs = +("left" === Ks && !vs || "right" === Ks && vs);
            Hs = Cs(Cs({}, Hs), {}, {
              x1: Qs + Bs * ws,
              y1: fs,
              x2: Qs + Bs * ws,
              y2: fs + Ds
            })
          }
          return Ts.createElement("line", cs({}, Hs, {
            className: (0, Fs.d)("recharts-cartesian-axis-line", ls()(Us, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ss, fs, ws) {
          var Ks = this,
            vs = this.props,
            Hs = vs.tickLine,
            as = vs.stroke,
            Bs = vs.kH,
            ys = vs.tickFormatter,
            es = vs.unit,
            ns = (0, Ms.c)(Cs(Cs({}, this.props), {}, {
              ticks: ss
            }), fs, ws),
            Ns = this.getTickTextAnchor(),
            Gs = this.getTickVerticalAnchor(),
            ks = (0, As.b)(this.props, !1),
            hs = (0, As.b)(Bs, !1),
            Zs = Cs(Cs({}, ks), {}, {
              fill: "none"
            }, (0, As.b)(Hs, !1)),
            Ls = ns.map((function(ss, fs) {
              var ws = Ks.getTickLineCoord(ss),
                vs = ws.line,
                As = ws.kH,
                Ms = Cs(Cs(Cs(Cs({
                  textAnchor: Ns,
                  verticalAnchor: Gs
                }, ks), {}, {
                  stroke: "none",
                  fill: as
                }, hs), As), {}, {
                  index: fs,
                  payload: ss,
                  visibleTicksCount: ns.length,
                  tickFormatter: ys
                });
              return Ts.createElement(Us.e, cs({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ss.value, "-").concat(ss.coordinate, "-").concat(ss.tickCoord)
              }, (0, Os.n)(Ks.props, ss, fs)), Hs && Ts.createElement("line", cs({}, Zs, vs, {
                className: (0, Fs.d)("recharts-cartesian-axis-tick-line", ls()(Hs, "className"))
              })), Bs && Qs.renderTickItem(Bs, Ms, "".concat(Ds()(ys) ? ys(ss.value, fs) : ss.value).concat(es || "")))
            }));
          return Ts.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Ls)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.axisLine,
            ws = Qs.width,
            Ks = Qs.height,
            ls = Qs.ticksGenerator,
            vs = Qs.className;
          if (Qs.hide) return null;
          var Hs = this.props,
            Bs = Hs.ticks,
            Os = ks(Hs, ns),
            As = Bs;
          return Ds()(ls) && (As = Bs && Bs.length > 0 ? ls(this.props) : ls(Os)), ws <= 0 || Ks <= 0 || !As || !As.length ? null : Ts.createElement(Us.e, {
            className: (0, Fs.d)("recharts-cartesian-axis", vs),
            ref: function(Qs) {
              ss.layerReference = Qs
            }
          }, fs && this.renderAxisLine(), this.renderTicks(As, this.state.fontSize, this.state.letterSpacing), as.b.renderCallByParent(this.props))
        }
      }]) && hs(fs.prototype, ws), Ks && hs(fs, Ks), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ks
    }(Ts.Component);
    rs(Is, "displayName", "CartesianAxis"), rs(Is, "defaultProps", {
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
      kH: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  7546: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => rs
    });
    var Ts = fs(53),
      ws = fs(6416),
      Ds = fs.n(ws),
      Ks = fs(6581),
      ls = fs(6307),
      Fs = fs(6590),
      vs = fs(7264),
      Us = fs(7538),
      Hs = fs(7531),
      as = fs(7474),
      Bs = ["x1", "y1", "x2", "y2", "key"],
      Os = ["offset"];

    function As(ss) {
      return As = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, As(ss)
    }

    function Ms(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ys(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ms(Object(fs), !0).forEach((function(Qs) {
          es(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ms(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function es(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != As(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != As(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == As(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function ns() {
      return ns = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ns.apply(this, arguments)
    }

    function Ns(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var cs = function(ss) {
      var Qs = ss.fill;
      if (!Qs || "none" === Qs) return null;
      var fs = ss.fillOpacity,
        ws = ss.x,
        Ds = ss.y,
        Ks = ss.width,
        ls = ss.height,
        Fs = ss.ry;
      return Ts.createElement("rect", {
        x: ws,
        y: Ds,
        ry: Fs,
        width: Ks,
        height: ls,
        stroke: "none",
        fill: Qs,
        fillOpacity: fs,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Gs(ss, Qs) {
      var fs;
      if (Ts.isValidElement(ss)) fs = Ts.cloneElement(ss, Qs);
      else if (Ds()(ss)) fs = ss(Qs);
      else {
        var ws = Qs.x1,
          Ks = Qs.y1,
          ls = Qs.x2,
          vs = Qs.y2,
          Us = Qs.key,
          Hs = Ns(Qs, Bs),
          as = (0, Fs.b)(Hs, !1),
          As = (as.offset, Ns(as, Os));
        fs = Ts.createElement("line", ns({}, As, {
          x1: ws,
          y1: Ks,
          x2: ls,
          y2: vs,
          fill: "none",
          key: Us
        }))
      }
      return fs
    }

    function Cs(ss) {
      var Qs = ss.x,
        fs = ss.width,
        ws = ss.horizontal,
        Ds = void 0 === ws || ws,
        Ks = ss.horizontalPoints;
      if (!Ds || !Ks || !Ks.length) return null;
      var ls = Ks.map((function(Ts, ws) {
        var Ks = ys(ys({}, ss), {}, {
          x1: Qs,
          y1: Ts,
          x2: Qs + fs,
          y2: Ts,
          key: "line-".concat(ws),
          index: ws
        });
        return Gs(Ds, Ks)
      }));
      return Ts.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, ls)
    }

    function ks(ss) {
      var Qs = ss.y,
        fs = ss.height,
        ws = ss.vertical,
        Ds = void 0 === ws || ws,
        Ks = ss.verticalPoints;
      if (!Ds || !Ks || !Ks.length) return null;
      var ls = Ks.map((function(Ts, ws) {
        var Ks = ys(ys({}, ss), {}, {
          x1: Ts,
          y1: Qs,
          x2: Ts,
          y2: Qs + fs,
          key: "line-".concat(ws),
          index: ws
        });
        return Gs(Ds, Ks)
      }));
      return Ts.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, ls)
    }

    function hs(ss) {
      var Qs = ss.horizontalFill,
        fs = ss.fillOpacity,
        ws = ss.x,
        Ds = ss.y,
        Ks = ss.width,
        ls = ss.height,
        Fs = ss.horizontalPoints,
        vs = ss.horizontal;
      if (!(void 0 === vs || vs) || !Qs || !Qs.length) return null;
      var Us = Fs.map((function(ss) {
        return Math.round(ss + Ds - Ds)
      })).sort((function(ss, Qs) {
        return ss - Qs
      }));
      Ds !== Us[0] && Us.unshift(0);
      var Hs = Us.map((function(ss, Fs) {
        var vs = !Us[Fs + 1] ? Ds + ls - ss : Us[Fs + 1] - ss;
        if (vs <= 0) return null;
        var Hs = Fs % Qs.length;
        return Ts.createElement("rect", {
          key: "react-".concat(Fs),
          y: ss,
          x: ws,
          height: vs,
          width: Ks,
          stroke: "none",
          fill: Qs[Hs],
          fillOpacity: fs,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Ts.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Hs)
    }

    function Zs(ss) {
      var Qs = ss.vertical,
        fs = void 0 === Qs || Qs,
        ws = ss.verticalFill,
        Ds = ss.fillOpacity,
        Ks = ss.x,
        ls = ss.y,
        Fs = ss.width,
        vs = ss.height,
        Us = ss.verticalPoints;
      if (!fs || !ws || !ws.length) return null;
      var Hs = Us.map((function(ss) {
        return Math.round(ss + Ks - Ks)
      })).sort((function(ss, Qs) {
        return ss - Qs
      }));
      Ks !== Hs[0] && Hs.unshift(0);
      var as = Hs.map((function(ss, Qs) {
        var fs = !Hs[Qs + 1] ? Ks + Fs - ss : Hs[Qs + 1] - ss;
        if (fs <= 0) return null;
        var Us = Qs % ws.length;
        return Ts.createElement("rect", {
          key: "react-".concat(Qs),
          x: ss,
          y: ls,
          width: fs,
          height: vs,
          stroke: "none",
          fill: ws[Us],
          fillOpacity: Ds,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Ts.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, as)
    }
    var Ls = function(ss, Qs) {
        var fs = ss.xAxis,
          Ts = ss.width,
          ws = ss.height,
          Ds = ss.offset;
        return (0, vs.F)((0, Us.c)(ys(ys(ys({}, Hs.d.defaultProps), fs), {}, {
          ticks: (0, vs.S)(fs, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Ts,
            height: ws
          }
        })), Ds.left, Ds.left + Ds.width, Qs)
      },
      ds = function(ss, Qs) {
        var fs = ss.yAxis,
          Ts = ss.width,
          ws = ss.height,
          Ds = ss.offset;
        return (0, vs.F)((0, Us.c)(ys(ys(ys({}, Hs.d.defaultProps), fs), {}, {
          ticks: (0, vs.S)(fs, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Ts,
            height: ws
          }
        })), Ds.top, Ds.top + Ds.height, Qs)
      },
      ts = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function rs(ss) {
      var Qs, fs, ws, Fs, vs, Us, Hs = (0, as.g)(),
        Bs = (0, as.f)(),
        Os = (0, as.l)(),
        Ms = ys(ys({}, ss), {}, {
          stroke: null !== (Qs = ss.stroke) && void 0 !== Qs ? Qs : ts.stroke,
          fill: null !== (fs = ss.fill) && void 0 !== fs ? fs : ts.fill,
          horizontal: null !== (ws = ss.horizontal) && void 0 !== ws ? ws : ts.horizontal,
          horizontalFill: null !== (Fs = ss.horizontalFill) && void 0 !== Fs ? Fs : ts.horizontalFill,
          vertical: null !== (vs = ss.vertical) && void 0 !== vs ? vs : ts.vertical,
          verticalFill: null !== (Us = ss.verticalFill) && void 0 !== Us ? Us : ts.verticalFill,
          x: (0, ls.B)(ss.x) ? ss.x : Os.left,
          y: (0, ls.B)(ss.y) ? ss.y : Os.top,
          width: (0, ls.B)(ss.width) ? ss.width : Os.width,
          height: (0, ls.B)(ss.height) ? ss.height : Os.height
        }),
        es = Ms.x,
        Ns = Ms.y,
        Gs = Ms.width,
        rs = Ms.height,
        us = Ms.syncWithTicks,
        Is = Ms.horizontalValues,
        ps = Ms.verticalValues,
        xs = (0, as.c)(),
        qs = (0, as.t)();
      if (!(0, ls.B)(Gs) || Gs <= 0 || !(0, ls.B)(rs) || rs <= 0 || !(0, ls.B)(es) || es !== +es || !(0, ls.B)(Ns) || Ns !== +Ns) return null;
      var ms = Ms.verticalCoordinatesGenerator || Ls,
        is = Ms.horizontalCoordinatesGenerator || ds,
        Vs = Ms.horizontalPoints,
        Es = Ms.verticalPoints;
      if ((!Vs || !Vs.length) && Ds()(is)) {
        var zs = Is && Is.length,
          Ys = is({
            yAxis: qs ? ys(ys({}, qs), {}, {
              ticks: zs ? Is : qs.ticks
            }) : void 0,
            width: Hs,
            height: Bs,
            offset: Os
          }, !!zs || us);
        (0, Ks.e)(Array.isArray(Ys), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(As(Ys), "]")), Array.isArray(Ys) && (Vs = Ys)
      }
      if ((!Es || !Es.length) && Ds()(ms)) {
        var gs = ps && ps.length,
          bs = ms({
            xAxis: xs ? ys(ys({}, xs), {}, {
              ticks: gs ? ps : xs.ticks
            }) : void 0,
            width: Hs,
            height: Bs,
            offset: Os
          }, !!gs || us);
        (0, Ks.e)(Array.isArray(bs), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(As(bs), "]")), Array.isArray(bs) && (Es = bs)
      }
      return Ts.createElement("g", {
        className: "recharts-cartesian-grid"
      }, Ts.createElement(cs, {
        fill: Ms.fill,
        fillOpacity: Ms.fillOpacity,
        x: Ms.x,
        y: Ms.y,
        width: Ms.width,
        height: Ms.height,
        ry: Ms.ry
      }), Ts.createElement(Cs, ns({}, Ms, {
        offset: Os,
        horizontalPoints: Vs,
        xAxis: xs,
        yAxis: qs
      })), Ts.createElement(ks, ns({}, Ms, {
        offset: Os,
        verticalPoints: Es,
        xAxis: xs,
        yAxis: qs
      })), Ts.createElement(hs, ns({}, Ms, {
        horizontalPoints: Vs
      })), Ts.createElement(Zs, ns({}, Ms, {
        verticalPoints: Es
      })))
    }
    rs.displayName = "CartesianGrid"
  },
  7334: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ns
    });
    var Ts = fs(53),
      ws = fs(7107),
      Ds = fs(7113),
      Ks = fs(6590),
      ls = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }

    function vs() {
      return vs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, vs.apply(this, arguments)
    }

    function Us(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return Hs(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Hs(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hs(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function as(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function Bs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, ns(Ts.key), Ts)
      }
    }

    function Os(ss, Qs, fs) {
      return Qs = Ms(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Fs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, As() ? Reflect.construct(Qs, fs || [], Ms(ss).constructor) : Qs.apply(ss, fs))
    }

    function As() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (As = function() {
        return !!ss
      })()
    }

    function Ms(ss) {
      return Ms = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ms(ss)
    }

    function ys(ss, Qs) {
      return ys = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, ys(ss, Qs)
    }

    function es(ss, Qs, fs) {
      return (Qs = ns(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function ns(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Fs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Fs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Fs(Qs) ? Qs : Qs + ""
    }
    var Ns = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), Os(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && ys(ss, Qs)
      }(Qs, ss), fs = Qs, (Fs = [{
        key: "render",
        value: function() {
          var ss = this.props,
            Qs = ss.offset,
            fs = ss.layout,
            Fs = ss.width,
            Hs = ss.dataKey,
            Bs = ss.data,
            Os = ss.dataPointFormatter,
            As = ss.xAxis,
            Ms = ss.yAxis,
            ys = as(ss, ls),
            es = (0, Ks.b)(ys, !1);
          "x" === this.props.direction && "number" !== As.type && (0, ws.c)(!1);
          var ns = Bs.map((function(ss) {
            var ws = Os(ss, Hs),
              Ks = ws.x,
              ls = ws.y,
              as = ws.value,
              Bs = ws.errorVal;
            if (!Bs) return null;
            var ys, ns, Ns = [];
            if (Array.isArray(Bs)) {
              var cs = Us(Bs, 2);
              ys = cs[0], ns = cs[1]
            } else ys = ns = Bs;
            if ("vertical" === fs) {
              var Gs = As.scale,
                Cs = ls + Qs,
                ks = Cs + Fs,
                hs = Cs - Fs,
                Zs = Gs(as - ys),
                Ls = Gs(as + ns);
              Ns.push({
                x1: Ls,
                y1: ks,
                x2: Ls,
                y2: hs
              }), Ns.push({
                x1: Zs,
                y1: Cs,
                x2: Ls,
                y2: Cs
              }), Ns.push({
                x1: Zs,
                y1: ks,
                x2: Zs,
                y2: hs
              })
            } else if ("horizontal" === fs) {
              var ds = Ms.scale,
                ts = Ks + Qs,
                rs = ts - Fs,
                us = ts + Fs,
                Is = ds(as - ys),
                ps = ds(as + ns);
              Ns.push({
                x1: rs,
                y1: ps,
                x2: us,
                y2: ps
              }), Ns.push({
                x1: ts,
                y1: Is,
                x2: ts,
                y2: ps
              }), Ns.push({
                x1: rs,
                y1: Is,
                x2: us,
                y2: Is
              })
            }
            return Ts.createElement(Ds.e, vs({
              className: "recharts-errorBar",
              key: "bar-".concat(Ns.map((function(ss) {
                return "".concat(ss.x1, "-").concat(ss.x2, "-").concat(ss.y1, "-").concat(ss.y2)
              })))
            }, es), Ns.map((function(ss) {
              return Ts.createElement("line", vs({}, ss, {
                key: "line-".concat(ss.x1, "-").concat(ss.x2, "-").concat(ss.y1, "-").concat(ss.y2)
              }))
            })))
          }));
          return Ts.createElement(Ds.e, {
            className: "recharts-errorBars"
          }, ns)
        }
      }]) && Bs(fs.prototype, Fs), Hs && Bs(fs, Hs), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Fs, Hs
    }(Ts.Component);
    es(Ns, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), es(Ns, "displayName", "ErrorBar")
  },
  7516: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => is
    });
    var Ts = fs(53),
      ws = fs(7249),
      Ds = fs(6416),
      Ks = fs.n(Ds),
      ls = fs(6577),
      Fs = fs.n(ls),
      vs = fs(7327),
      Us = fs.n(vs),
      Hs = fs(6216),
      as = fs(7509),
      Bs = fs(7238),
      Os = fs(7113),
      As = fs(7425),
      Ms = fs(7334),
      ys = fs(6307),
      es = fs(6590),
      ns = fs(7120),
      Ns = fs(7264),
      cs = ["type", "layout", "connectNulls", "ref"],
      Gs = ["key"];

    function Cs(ss) {
      return Cs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Cs(ss)
    }

    function ks(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function hs() {
      return hs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, hs.apply(this, arguments)
    }

    function Zs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ls(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Zs(Object(fs), !0).forEach((function(Qs) {
          qs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Zs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ds(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ts(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return ts(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return ts(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ts(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function rs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, ms(Ts.key), Ts)
      }
    }

    function us(ss, Qs, fs) {
      return Qs = ps(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Cs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Is() ? Reflect.construct(Qs, fs || [], ps(ss).constructor) : Qs.apply(ss, fs))
    }

    function Is() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Is = function() {
        return !!ss
      })()
    }

    function ps(ss) {
      return ps = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ps(ss)
    }

    function xs(ss, Qs) {
      return xs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, xs(ss, Qs)
    }

    function qs(ss, Qs, fs) {
      return (Qs = ms(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function ms(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Cs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Cs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Cs(Qs) ? Qs : Qs + ""
    }
    var is = function(ss) {
      function Qs() {
        var ss;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs);
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        return qs(ss = us(this, Qs, [].concat(Ts)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), qs(ss, "generateSimpleStrokeDasharray", (function(ss, Qs) {
          return "".concat(Qs, "px ").concat(ss - Qs, "px")
        })), qs(ss, "getStrokeDasharray", (function(fs, Ts, ws) {
          var Ds = ws.reduce((function(ss, Qs) {
            return ss + Qs
          }));
          if (!Ds) return ss.generateSimpleStrokeDasharray(Ts, fs);
          for (var Ks = Math.floor(fs / Ds), ls = fs % Ds, Fs = Ts - fs, vs = [], Us = 0, Hs = 0; Us < ws.length; Hs += ws[Us], ++Us)
            if (Hs + ws[Us] > ls) {
              vs = [].concat(ds(ws.slice(0, Us)), [ls - Hs]);
              break
            } var as = vs.length % 2 === 0 ? [0, Fs] : [Fs];
          return [].concat(ds(Qs.repeat(ws, Ks)), ds(vs), as).map((function(ss) {
            return "".concat(ss, "px")
          })).join(", ")
        })), qs(ss, "id", (0, ys.K)("recharts-line-")), qs(ss, "pathRef", (function(Qs) {
          ss.mainCurve = Qs
        })), qs(ss, "handleAnimationEnd", (function() {
          ss.setState({
            isAnimationFinished: !0
          }), ss.props.onAnimationEnd && ss.props.onAnimationEnd()
        })), qs(ss, "handleAnimationStart", (function() {
          ss.setState({
            isAnimationFinished: !1
          }), ss.props.onAnimationStart && ss.props.onAnimationStart()
        })), ss
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && xs(ss, Qs)
      }(Qs, ss), fs = Qs, Ds = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var ss = this.getTotalLength();
            this.setState({
              totalLength: ss
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var ss = this.getTotalLength();
            ss !== this.state.totalLength && this.setState({
              totalLength: ss
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var ss = this.mainCurve;
          try {
            return ss && ss.getTotalLength && ss.getTotalLength() || 0
          } catch (Qs) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ss, Qs) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var fs = this.props,
            ws = fs.points,
            Ds = fs.xAxis,
            Ks = fs.yAxis,
            ls = fs.layout,
            Fs = fs.children,
            vs = (0, es.f)(Fs, Ms.c);
          if (!vs) return null;
          var Us = function(ss, Qs) {
              return {
                x: ss.x,
                y: ss.y,
                value: ss.value,
                errorVal: (0, Ns._)(ss.payload, Qs)
              }
            },
            Hs = {
              clipPath: ss ? "url(#clipPath-".concat(Qs, ")") : null
            };
          return Ts.createElement(Os.e, Hs, vs.map((function(ss) {
            return Ts.cloneElement(ss, {
              key: "bar-".concat(ss.props.dataKey),
              data: ws,
              xAxis: Ds,
              yAxis: Ks,
              layout: ls,
              dataPointFormatter: Us
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ss, fs, ws) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Ds = this.props,
            Ks = Ds.dot,
            ls = Ds.points,
            Fs = Ds.dataKey,
            vs = (0, es.b)(this.props, !1),
            Us = (0, es.b)(Ks, !0),
            Hs = ls.map((function(ss, fs) {
              var Ts = Ls(Ls(Ls({
                key: "dot-".concat(fs),
                r: 3
              }, vs), Us), {}, {
                index: fs,
                cx: ss.x,
                cy: ss.y,
                value: ss.value,
                dataKey: Fs,
                payload: ss.payload,
                points: ls
              });
              return Qs.renderDotItem(Ks, Ts)
            })),
            as = {
              clipPath: ss ? "url(#clipPath-".concat(fs ? "" : "dots-").concat(ws, ")") : null
            };
          return Ts.createElement(Os.e, hs({
            className: "recharts-line-dots",
            key: "dots"
          }, as), Hs)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ss, Qs, fs, ws) {
          var Ds = this.props,
            Ks = Ds.type,
            ls = Ds.layout,
            Fs = Ds.connectNulls,
            vs = (Ds.ref, ks(Ds, cs)),
            Us = Ls(Ls(Ls({}, (0, es.b)(vs, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: Qs ? "url(#clipPath-".concat(fs, ")") : null,
              points: ss
            }, ws), {}, {
              type: Ks,
              layout: ls,
              connectNulls: Fs
            });
          return Ts.createElement(as.e, hs({}, Us, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ss, Qs) {
          var fs = this,
            Ds = this.props,
            Ks = Ds.points,
            ls = Ds.strokeDasharray,
            Fs = Ds.isAnimationActive,
            vs = Ds.animationBegin,
            Us = Ds.animationDuration,
            Hs = Ds.animationEasing,
            as = Ds.animationId,
            Bs = Ds.animateNewValues,
            Os = Ds.width,
            As = Ds.height,
            Ms = this.state,
            es = Ms.prevPoints,
            ns = Ms.totalLength;
          return Ts.createElement(ws.c, {
            AH: vs,
            duration: Us,
            isActive: Fs,
            easing: Hs,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(as),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Ts) {
            var ws = Ts.t;
            if (es) {
              var Ds = es.length / Ks.length,
                Fs = Ks.map((function(ss, Qs) {
                  var fs = Math.floor(Qs * Ds);
                  if (es[fs]) {
                    var Ts = es[fs],
                      Ks = (0, ys.s)(Ts.x, ss.x),
                      ls = (0, ys.s)(Ts.y, ss.y);
                    return Ls(Ls({}, ss), {}, {
                      x: Ks(ws),
                      y: ls(ws)
                    })
                  }
                  if (Bs) {
                    var Fs = (0, ys.s)(2 * Os, ss.x),
                      vs = (0, ys.s)(As / 2, ss.y);
                    return Ls(Ls({}, ss), {}, {
                      x: Fs(ws),
                      y: vs(ws)
                    })
                  }
                  return Ls(Ls({}, ss), {}, {
                    x: ss.x,
                    y: ss.y
                  })
                }));
              return fs.renderCurveStatically(Fs, ss, Qs)
            }
            var vs, Us = (0, ys.s)(0, ns)(ws);
            if (ls) {
              var Hs = "".concat(ls).split(/[,\s]+/gim).map((function(ss) {
                return parseFloat(ss)
              }));
              vs = fs.getStrokeDasharray(Us, ns, Hs)
            } else vs = fs.generateSimpleStrokeDasharray(ns, Us);
            return fs.renderCurveStatically(Ks, ss, Qs, {
              strokeDasharray: vs
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ss, Qs) {
          var fs = this.props,
            Ts = fs.points,
            ws = fs.isAnimationActive,
            Ds = this.state,
            Ks = Ds.prevPoints,
            ls = Ds.totalLength;
          return ws && Ts && Ts.length && (!Ks && ls > 0 || !Us()(Ks, Ts)) ? this.renderCurveWithAnimation(ss, Qs) : this.renderCurveStatically(Ts, ss, Qs)
        }
      }, {
        key: "render",
        value: function() {
          var ss, Qs = this.props,
            fs = Qs.hide,
            ws = Qs.dot,
            Ds = Qs.points,
            Ks = Qs.className,
            ls = Qs.xAxis,
            vs = Qs.yAxis,
            Us = Qs.top,
            as = Qs.left,
            Bs = Qs.width,
            Ms = Qs.height,
            ys = Qs.isAnimationActive,
            ns = Qs.id;
          if (fs || !Ds || !Ds.length) return null;
          var Ns = this.state.isAnimationFinished,
            cs = 1 === Ds.length,
            Gs = (0, Hs.d)("recharts-line", Ks),
            Cs = ls && ls.allowDataOverflow,
            ks = vs && vs.allowDataOverflow,
            hs = Cs || ks,
            Zs = Fs()(ns) ? this.id : ns,
            Ls = null !== (ss = (0, es.b)(ws, !1)) && void 0 !== ss ? ss : {
              r: 3,
              strokeWidth: 2
            },
            ds = Ls.r,
            ts = void 0 === ds ? 3 : ds,
            rs = Ls.strokeWidth,
            us = void 0 === rs ? 2 : rs,
            Is = ((0, es.p)(ws) ? ws : {}).clipDot,
            ps = void 0 === Is || Is,
            xs = 2 * ts + us;
          return Ts.createElement(Os.e, {
            className: Gs
          }, Cs || ks ? Ts.createElement("defs", null, Ts.createElement("clipPath", {
            id: "clipPath-".concat(Zs)
          }, Ts.createElement("rect", {
            x: Cs ? as : as - Bs / 2,
            y: ks ? Us : Us - Ms / 2,
            width: Cs ? Bs : 2 * Bs,
            height: ks ? Ms : 2 * Ms
          })), !ps && Ts.createElement("clipPath", {
            id: "clipPath-dots-".concat(Zs)
          }, Ts.createElement("rect", {
            x: as - xs / 2,
            y: Us - xs / 2,
            width: Bs + xs,
            height: Ms + xs
          }))) : null, !cs && this.renderCurve(hs, Zs), this.renderErrorBar(hs, Zs), (cs || ws) && this.renderDots(hs, ps, Zs), (!ys || Ns) && As.d.renderCallByParent(this.props, Ds))
        }
      }], ls = [{
        key: "getDerivedStateFromProps",
        value: function(ss, Qs) {
          return ss.animationId !== Qs.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            prevPoints: Qs.curPoints
          } : ss.points !== Qs.curPoints ? {
            curPoints: ss.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ss, Qs) {
          for (var fs = ss.length % 2 !== 0 ? [].concat(ds(ss), [0]) : ss, Ts = [], ws = 0; ws < Qs; ++ws) Ts = [].concat(ds(Ts), ds(fs));
          return Ts
        }
      }, {
        key: "renderDotItem",
        value: function(ss, Qs) {
          var fs;
          if (Ts.isValidElement(ss)) fs = Ts.cloneElement(ss, Qs);
          else if (Ks()(ss)) fs = ss(Qs);
          else {
            var ws = Qs.key,
              Ds = ks(Qs, Gs),
              ls = (0, Hs.d)("recharts-line-dot", "boolean" !== typeof ss ? ss.className : "");
            fs = Ts.createElement(Bs.b, hs({
              key: ws
            }, Ds, {
              className: ls
            }))
          }
          return fs
        }
      }], Ds && rs(fs.prototype, Ds), ls && rs(fs, ls), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Ds, ls
    }(Ts.PureComponent);
    qs(is, "displayName", "Line"), qs(is, "defaultProps", {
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
      isAnimationActive: !ns.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), qs(is, "getComposedData", (function(ss) {
      var Qs = ss.props,
        fs = ss.xAxis,
        Ts = ss.yAxis,
        ws = ss.xAxisTicks,
        Ds = ss.yAxisTicks,
        Ks = ss.dataKey,
        ls = ss.bandSize,
        vs = ss.displayedData,
        Us = ss.offset,
        Hs = Qs.layout;
      return Ls({
        points: vs.map((function(ss, Qs) {
          var vs = (0, Ns._)(ss, Ks);
          return "horizontal" === Hs ? {
            x: (0, Ns.E)({
              axis: fs,
              ticks: ws,
              bandSize: ls,
              entry: ss,
              index: Qs
            }),
            y: Fs()(vs) ? null : Ts.scale(vs),
            value: vs,
            payload: ss
          } : {
            x: Fs()(vs) ? null : fs.scale(vs),
            y: (0, Ns.E)({
              axis: Ts,
              ticks: Ds,
              bandSize: ls,
              entry: ss,
              index: Qs
            }),
            value: vs,
            payload: ss
          }
        })),
        layout: Hs
      }, Us)
    }))
  },
  7466: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => us
    });
    var Ts = fs(53),
      ws = fs(6416),
      Ds = fs.n(ws),
      Ks = fs(7469),
      ls = fs.n(Ks),
      Fs = fs(6216),
      vs = fs(7113),
      Us = fs(7356),
      Hs = fs(7368),
      as = fs(6307),
      Bs = fs(7375),
      Os = fs(6581),
      As = fs(6590),
      Ms = fs(7474);

    function ys(ss) {
      return ys = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ys(ss)
    }

    function es(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Zs(Ts.key), Ts)
      }
    }

    function ns(ss, Qs, fs) {
      return Qs = cs(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === ys(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ns() ? Reflect.construct(Qs, fs || [], cs(ss).constructor) : Qs.apply(ss, fs))
    }

    function Ns() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ns = function() {
        return !!ss
      })()
    }

    function cs(ss) {
      return cs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, cs(ss)
    }

    function Gs(ss, Qs) {
      return Gs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Gs(ss, Qs)
    }

    function Cs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ks(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Cs(Object(fs), !0).forEach((function(Qs) {
          hs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Cs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function hs(ss, Qs, fs) {
      return (Qs = Zs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Zs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != ys(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != ys(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == ys(Qs) ? Qs : Qs + ""
    }

    function Ls(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return ds(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return ds(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ds(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function ts() {
      return ts = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ts.apply(this, arguments)
    }

    function rs(ss) {
      var Qs = ss.x,
        fs = ss.y,
        ws = ss.segment,
        Ks = ss.xAxisId,
        ys = ss.yAxisId,
        es = ss.shape,
        ns = ss.className,
        Ns = ss.alwaysShow,
        cs = (0, Ms.i)(),
        Gs = (0, Ms.o)(Ks),
        Cs = (0, Ms.s)(ys),
        hs = (0, Ms.n)();
      if (!cs || !hs) return null;
      (0, Os.e)(void 0 === Ns, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Zs = function(ss, Qs, fs, Ts, ws, Ds, Ks, Fs, vs) {
        var Us = ws.x,
          as = ws.y,
          Bs = ws.width,
          Os = ws.height;
        if (fs) {
          var As = vs.y,
            Ms = ss.y.apply(As, {
              position: Ds
            });
          if ((0, Hs.c)(vs, "discard") && !ss.y.isInRange(Ms)) return null;
          var ys = [{
            x: Us + Bs,
            y: Ms
          }, {
            x: Us,
            y: Ms
          }];
          return "left" === Fs ? ys.reverse() : ys
        }
        if (Qs) {
          var es = vs.x,
            ns = ss.x.apply(es, {
              position: Ds
            });
          if ((0, Hs.c)(vs, "discard") && !ss.x.isInRange(ns)) return null;
          var Ns = [{
            x: ns,
            y: as + Os
          }, {
            x: ns,
            y: as
          }];
          return "top" === Ks ? Ns.reverse() : Ns
        }
        if (Ts) {
          var cs = vs.segment.map((function(Qs) {
            return ss.apply(Qs, {
              position: Ds
            })
          }));
          return (0, Hs.c)(vs, "discard") && ls()(cs, (function(Qs) {
            return !ss.isInRange(Qs)
          })) ? null : cs
        }
        return null
      }((0, Bs.e)({
        x: Gs.scale,
        y: Cs.scale
      }), (0, as.x)(Qs), (0, as.x)(fs), ws && 2 === ws.length, hs, ss.position, Gs.orientation, Cs.orientation, ss);
      if (!Zs) return null;
      var ds = Ls(Zs, 2),
        rs = ds[0],
        us = rs.x,
        Is = rs.y,
        ps = ds[1],
        xs = ps.x,
        qs = ps.y,
        ms = ks(ks({
          clipPath: (0, Hs.c)(ss, "hidden") ? "url(#".concat(cs, ")") : void 0
        }, (0, As.b)(ss, !0)), {}, {
          x1: us,
          y1: Is,
          x2: xs,
          y2: qs
        });
      return Ts.createElement(vs.e, {
        className: (0, Fs.d)("recharts-reference-line", ns)
      }, function(ss, Qs) {
        return Ts.isValidElement(ss) ? Ts.cloneElement(ss, Qs) : Ds()(ss) ? ss(Qs) : Ts.createElement("line", ts({}, Qs, {
          className: "recharts-reference-line-line"
        }))
      }(es, ms), Us.b.renderCallByParent(ss, (0, Bs.o)({
        x1: us,
        y1: Is,
        x2: xs,
        y2: qs
      })))
    }
    var us = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), ns(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && Gs(ss, Qs)
      }(Qs, ss), fs = Qs, (ws = [{
        key: "render",
        value: function() {
          return Ts.createElement(rs, this.props)
        }
      }]) && es(fs.prototype, ws), Ds && es(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.Component);
    hs(us, "displayName", "ReferenceLine"), hs(us, "defaultProps", {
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
  7523: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => es
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(7474),
      Ks = fs(7531),
      ls = fs(7264);

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }

    function vs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, As(Ts.key), Ts)
      }
    }

    function Us(ss, Qs, fs) {
      return Qs = as(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Fs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Hs() ? Reflect.construct(Qs, fs || [], as(ss).constructor) : Qs.apply(ss, fs))
    }

    function Hs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Hs = function() {
        return !!ss
      })()
    }

    function as(ss) {
      return as = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, as(ss)
    }

    function Bs(ss, Qs) {
      return Bs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Bs(ss, Qs)
    }

    function Os(ss, Qs, fs) {
      return (Qs = As(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function As(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Fs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Fs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Fs(Qs) ? Qs : Qs + ""
    }

    function Ms() {
      return Ms = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Ms.apply(this, arguments)
    }

    function ys(ss) {
      var Qs = ss.xAxisId,
        fs = (0, Ds.g)(),
        Fs = (0, Ds.f)(),
        vs = (0, Ds.o)(Qs);
      return null == vs ? null : Ts.createElement(Ks.d, Ms({}, vs, {
        className: (0, ws.d)("recharts-".concat(vs.axisType, " ").concat(vs.axisType), vs.className),
        viewBox: {
          x: 0,
          y: 0,
          width: fs,
          height: Fs
        },
        ticksGenerator: function(ss) {
          return (0, ls.S)(ss, !0)
        }
      }))
    }
    var es = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), Us(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && Bs(ss, Qs)
      }(Qs, ss), fs = Qs, (ws = [{
        key: "render",
        value: function() {
          return Ts.createElement(ys, this.props)
        }
      }]) && vs(fs.prototype, ws), Ds && vs(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.Component);
    Os(es, "displayName", "XAxis"), Os(es, "defaultProps", {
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
  7543: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => es
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(7474),
      Ks = fs(7531),
      ls = fs(7264);

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }

    function vs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, As(Ts.key), Ts)
      }
    }

    function Us(ss, Qs, fs) {
      return Qs = as(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Fs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Hs() ? Reflect.construct(Qs, fs || [], as(ss).constructor) : Qs.apply(ss, fs))
    }

    function Hs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Hs = function() {
        return !!ss
      })()
    }

    function as(ss) {
      return as = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, as(ss)
    }

    function Bs(ss, Qs) {
      return Bs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Bs(ss, Qs)
    }

    function Os(ss, Qs, fs) {
      return (Qs = As(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function As(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Fs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Fs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Fs(Qs) ? Qs : Qs + ""
    }

    function Ms() {
      return Ms = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Ms.apply(this, arguments)
    }
    var ys = function(ss) {
        var Qs = ss.yAxisId,
          fs = (0, Ds.g)(),
          Fs = (0, Ds.f)(),
          vs = (0, Ds.s)(Qs);
        return null == vs ? null : Ts.createElement(Ks.d, Ms({}, vs, {
          className: (0, ws.d)("recharts-".concat(vs.axisType, " ").concat(vs.axisType), vs.className),
          viewBox: {
            x: 0,
            y: 0,
            width: fs,
            height: Fs
          },
          ticksGenerator: function(ss) {
            return (0, ls.S)(ss, !0)
          }
        }))
      },
      es = function(ss) {
        function Qs() {
          return function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, Qs), Us(this, Qs, arguments)
        }
        return function(ss, Qs) {
          if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(Qs && Qs.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), Qs && Bs(ss, Qs)
        }(Qs, ss), fs = Qs, (ws = [{
          key: "render",
          value: function() {
            return Ts.createElement(ys, this.props)
          }
        }]) && vs(fs.prototype, ws), Ds && vs(fs, Ds), Object.defineProperty(fs, "prototype", {
          writable: !1
        }), fs;
        var fs, ws, Ds
      }(Ts.Component);
    Os(es, "displayName", "YAxis"), Os(es, "defaultProps", {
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
  7538: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As
    });
    var Ts = fs(6416),
      ws = fs.n(Ts),
      Ds = fs(6307),
      Ks = fs(7258),
      ls = fs(7120),
      Fs = fs(7375);

    function vs(ss, Qs, fs) {
      if (Qs < 1) return [];
      if (1 === Qs && void 0 === fs) return ss;
      for (var Ts = [], ws = 0; ws < ss.length; ws += Qs) {
        if (void 0 !== fs && !0 !== fs(ss[ws])) return;
        Ts.push(ss[ws])
      }
      return Ts
    }

    function Us(ss, Qs, fs, Ts, ws) {
      if (ss * Qs < ss * Ts || ss * Qs > ss * ws) return !1;
      var Ds = fs();
      return ss * (Qs - ss * Ds / 2 - Ts) >= 0 && ss * (Qs + ss * Ds / 2 - ws) <= 0
    }

    function Hs(ss) {
      return Hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Hs(ss)
    }

    function as(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Bs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? as(Object(fs), !0).forEach((function(Qs) {
          Os(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : as(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Os(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Hs(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Hs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Hs(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function As(ss, Qs, fs) {
      var Ts = ss.kH,
        Hs = ss.ticks,
        as = ss.viewBox,
        Os = ss.minTickGap,
        As = ss.orientation,
        Ms = ss.interval,
        ys = ss.tickFormatter,
        es = ss.unit,
        ns = ss.angle;
      if (!Hs || !Hs.length || !Ts) return [];
      if ((0, Ds.B)(Ms) || ls.d.isSsr) return function(ss, Qs) {
        return vs(ss, Qs + 1)
      }(Hs, "number" === typeof Ms && (0, Ds.B)(Ms) ? Ms : 0);
      var Ns = [],
        cs = "top" === As || "bottom" === As ? "width" : "height",
        Gs = es && "width" === cs ? (0, Ks.f)(es, {
          fontSize: Qs,
          letterSpacing: fs
        }) : {
          width: 0,
          height: 0
        },
        Cs = function(ss, Ts) {
          var Ds = ws()(ys) ? ys(ss.value, Ts) : ss.value;
          return "width" === cs ? function(ss, Qs, fs) {
            var Ts = {
              width: ss.width + Qs.width,
              height: ss.height + Qs.height
            };
            return (0, Fs.l)(Ts, fs)
          }((0, Ks.f)(Ds, {
            fontSize: Qs,
            letterSpacing: fs
          }), Gs, ns) : (0, Ks.f)(Ds, {
            fontSize: Qs,
            letterSpacing: fs
          })[cs]
        },
        ks = Hs.length >= 2 ? (0, Ds.G)(Hs[1].coordinate - Hs[0].coordinate) : 1,
        hs = function(ss, Qs, fs) {
          var Ts = "width" === fs,
            ws = ss.x,
            Ds = ss.y,
            Ks = ss.width,
            ls = ss.height;
          return 1 === Qs ? {
            start: Ts ? ws : Ds,
            end: Ts ? ws + Ks : Ds + ls
          } : {
            start: Ts ? ws + Ks : Ds + ls,
            end: Ts ? ws : Ds
          }
        }(as, ks, cs);
      return "equidistantPreserveStart" === Ms ? function(ss, Qs, fs, Ts, ws) {
        for (var Ds, Ks = (Ts || []).slice(), ls = Qs.start, Fs = Qs.end, Hs = 0, as = 1, Bs = ls, Os = function() {
            var Qs = null === Ts || void 0 === Ts ? void 0 : Ts[Hs];
            if (void 0 === Qs) return {
              v: vs(Ts, as)
            };
            var Ds, Ks = Hs,
              Os = function() {
                return void 0 === Ds && (Ds = fs(Qs, Ks)), Ds
              },
              As = Qs.coordinate,
              Ms = 0 === Hs || Us(ss, As, Os, Bs, Fs);
            Ms || (Hs = 0, Bs = ls, as += 1), Ms && (Bs = As + ss * (Os() / 2 + ws), Hs += as)
          }; as <= Ks.length;)
          if (Ds = Os()) return Ds.v;
        return []
      }(ks, hs, Cs, Hs, Os) : (Ns = "preserveStart" === Ms || "preserveStartEnd" === Ms ? function(ss, Qs, fs, Ts, ws, Ds) {
        var Ks = (Ts || []).slice(),
          ls = Ks.length,
          Fs = Qs.start,
          vs = Qs.end;
        if (Ds) {
          var Hs = Ts[ls - 1],
            as = fs(Hs, ls - 1),
            Os = ss * (Hs.coordinate + ss * as / 2 - vs);
          Ks[ls - 1] = Hs = Bs(Bs({}, Hs), {}, {
            tickCoord: Os > 0 ? Hs.coordinate - Os * ss : Hs.coordinate
          }), Us(ss, Hs.tickCoord, (function() {
            return as
          }), Fs, vs) && (vs = Hs.tickCoord - ss * (as / 2 + ws), Ks[ls - 1] = Bs(Bs({}, Hs), {}, {
            isShow: !0
          }))
        }
        for (var As = Ds ? ls - 1 : ls, Ms = function(Qs) {
            var Ts, Ds = Ks[Qs],
              ls = function() {
                return void 0 === Ts && (Ts = fs(Ds, Qs)), Ts
              };
            if (0 === Qs) {
              var Hs = ss * (Ds.coordinate - ss * ls() / 2 - Fs);
              Ks[Qs] = Ds = Bs(Bs({}, Ds), {}, {
                tickCoord: Hs < 0 ? Ds.coordinate - Hs * ss : Ds.coordinate
              })
            } else Ks[Qs] = Ds = Bs(Bs({}, Ds), {}, {
              tickCoord: Ds.coordinate
            });
            Us(ss, Ds.tickCoord, ls, Fs, vs) && (Fs = Ds.tickCoord + ss * (ls() / 2 + ws), Ks[Qs] = Bs(Bs({}, Ds), {}, {
              isShow: !0
            }))
          }, ys = 0; ys < As; ys++) Ms(ys);
        return Ks
      }(ks, hs, Cs, Hs, Os, "preserveStartEnd" === Ms) : function(ss, Qs, fs, Ts, ws) {
        for (var Ds = (Ts || []).slice(), Ks = Ds.length, ls = Qs.start, Fs = Qs.end, vs = function(Qs) {
            var Ts, vs = Ds[Qs],
              Hs = function() {
                return void 0 === Ts && (Ts = fs(vs, Qs)), Ts
              };
            if (Qs === Ks - 1) {
              var as = ss * (vs.coordinate + ss * Hs() / 2 - Fs);
              Ds[Qs] = vs = Bs(Bs({}, vs), {}, {
                tickCoord: as > 0 ? vs.coordinate - as * ss : vs.coordinate
              })
            } else Ds[Qs] = vs = Bs(Bs({}, vs), {}, {
              tickCoord: vs.coordinate
            });
            Us(ss, vs.tickCoord, Hs, ls, Fs) && (Fs = vs.tickCoord - ss * (Hs() / 2 + ws), Ds[Qs] = Bs(Bs({}, vs), {}, {
              isShow: !0
            }))
          }, Hs = Ks - 1; Hs >= 0; Hs--) vs(Hs);
        return Ds
      }(ks, hs, Cs, Hs, Os), Ns.filter((function(ss) {
        return ss.isShow
      })))
    }
  },
  7552: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(6621),
      ws = fs(7414),
      Ds = fs(7523),
      Ks = fs(7543),
      ls = fs(7375),
      Fs = (0, Ts.d)({
        chartName: "BarChart",
        GraphicalChild: ws.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Ds.e
        }, {
          axisType: "yAxis",
          AxisComp: Ks.c
        }],
        formatAxisMap: ls.i
      })
  },
  6613: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => KQ
    });
    var Ts = fs(6621),
      ws = fs(7512),
      Ds = fs(7414),
      Ks = fs(7516),
      ls = fs(53),
      Fs = fs(7249),
      vs = fs(6577),
      Us = fs.n(vs),
      Hs = fs(7327),
      as = fs.n(Hs),
      Bs = fs(6416),
      Os = fs.n(Bs),
      As = fs(6216),
      Ms = fs(7113),
      ys = fs(7425),
      es = fs(6590),
      ns = fs(7120);

    function Ns(ss) {
      return Ns = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ns(ss)
    }

    function cs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ls(Ts.key), Ts)
      }
    }

    function Gs(ss, Qs, fs) {
      return Qs = ks(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Ns(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Cs() ? Reflect.construct(Qs, fs || [], ks(ss).constructor) : Qs.apply(ss, fs))
    }

    function Cs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Cs = function() {
        return !!ss
      })()
    }

    function ks(ss) {
      return ks = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ks(ss)
    }

    function hs(ss, Qs) {
      return hs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, hs(ss, Qs)
    }

    function Zs(ss, Qs, fs) {
      return (Qs = Ls(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ls(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Ns(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Ns(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ns(Qs) ? Qs : Qs + ""
    }
    var ds = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), Gs(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && hs(ss, Qs)
      }(Qs, ss), fs = Qs, (Ts = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && cs(fs.prototype, Ts), ws && cs(fs, ws), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Ts, ws
    }(ls.Component);
    Zs(ds, "displayName", "ZAxis"), Zs(ds, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var ts = fs(7509),
      rs = fs(7334),
      us = fs(7418),
      Is = fs(6307),
      ps = fs(7264),
      xs = fs(6607),
      qs = fs(7182),
      ms = fs(7434),
      is = ["option", "isActive"];

    function Vs() {
      return Vs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Vs.apply(this, arguments)
    }

    function Es(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function zs(ss) {
      var Qs = ss.option,
        fs = ss.isActive,
        Ts = Es(ss, is);
      return "string" === typeof Qs ? ls.createElement(ms.e, Vs({
        option: ls.createElement(qs.e, Vs({
          type: Qs
        }, Ts)),
        isActive: fs,
        shapeType: "symbols"
      }, Ts)) : ls.createElement(ms.e, Vs({
        option: Qs,
        isActive: fs,
        shapeType: "symbols"
      }, Ts))
    }

    function Ys(ss) {
      return Ys = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ys(ss)
    }

    function gs() {
      return gs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, gs.apply(this, arguments)
    }

    function bs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ws(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? bs(Object(fs), !0).forEach((function(Qs) {
          sQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : bs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Xs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, QQ(Ts.key), Ts)
      }
    }

    function Rs(ss, Qs, fs) {
      return Qs = os(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Ys(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ps() ? Reflect.construct(Qs, fs || [], os(ss).constructor) : Qs.apply(ss, fs))
    }

    function Ps() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ps = function() {
        return !!ss
      })()
    }

    function os(ss) {
      return os = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, os(ss)
    }

    function Ss(ss, Qs) {
      return Ss = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Ss(ss, Qs)
    }

    function sQ(ss, Qs, fs) {
      return (Qs = QQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function QQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Ys(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Ys(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ys(Qs) ? Qs : Qs + ""
    }
    var fQ = function(ss) {
      function Qs() {
        var ss;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs);
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        return sQ(ss = Rs(this, Qs, [].concat(Ts)), "state", {
          isAnimationFinished: !1
        }), sQ(ss, "handleAnimationEnd", (function() {
          ss.setState({
            isAnimationFinished: !0
          })
        })), sQ(ss, "handleAnimationStart", (function() {
          ss.setState({
            isAnimationFinished: !1
          })
        })), sQ(ss, "id", (0, Is.K)("recharts-scatter-")), ss
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && Ss(ss, Qs)
      }(Qs, ss), fs = Qs, Ts = [{
        key: "renderSymbolsStatically",
        value: function(ss) {
          var Qs = this,
            fs = this.props,
            Ts = fs.shape,
            ws = fs.activeShape,
            Ds = fs.activeIndex,
            Ks = (0, es.b)(this.props, !1);
          return ss.map((function(ss, fs) {
            var Fs = Ds === fs,
              vs = Fs ? ws : Ts,
              Us = Ws(Ws({}, Ks), ss);
            return ls.createElement(Ms.e, gs({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ss || void 0 === ss ? void 0 : ss.cx, "-").concat(null === ss || void 0 === ss ? void 0 : ss.cy, "-").concat(null === ss || void 0 === ss ? void 0 : ss.size, "-").concat(fs)
            }, (0, xs.n)(Qs.props, ss, fs), {
              role: "img"
            }), ls.createElement(zs, gs({
              option: vs,
              isActive: Fs,
              key: "symbol-".concat(fs)
            }, Us)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.points,
            Ts = Qs.isAnimationActive,
            ws = Qs.animationBegin,
            Ds = Qs.animationDuration,
            Ks = Qs.animationEasing,
            vs = Qs.animationId,
            Us = this.state.prevPoints;
          return ls.createElement(Fs.c, {
            AH: ws,
            duration: Ds,
            isActive: Ts,
            easing: Ks,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(vs),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Qs) {
            var Ts = Qs.t,
              ws = fs.map((function(ss, Qs) {
                var fs = Us && Us[Qs];
                if (fs) {
                  var ws = (0, Is.s)(fs.cx, ss.cx),
                    Ds = (0, Is.s)(fs.cy, ss.cy),
                    Ks = (0, Is.s)(fs.size, ss.size);
                  return Ws(Ws({}, ss), {}, {
                    cx: ws(Ts),
                    cy: Ds(Ts),
                    size: Ks(Ts)
                  })
                }
                var ls = (0, Is.s)(0, ss.size);
                return Ws(Ws({}, ss), {}, {
                  size: ls(Ts)
                })
              }));
            return ls.createElement(Ms.e, null, ss.renderSymbolsStatically(ws))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ss = this.props,
            Qs = ss.points,
            fs = ss.isAnimationActive,
            Ts = this.state.prevPoints;
          return !(fs && Qs && Qs.length) || Ts && as()(Ts, Qs) ? this.renderSymbolsStatically(Qs) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ss = this.props,
            Qs = ss.points,
            fs = ss.xAxis,
            Ts = ss.yAxis,
            ws = ss.children,
            Ds = (0, es.f)(ws, rs.c);
          return Ds ? Ds.map((function(ss, ws) {
            var Ds = ss.props,
              Ks = Ds.direction,
              Fs = Ds.dataKey;
            return ls.cloneElement(ss, {
              key: "".concat(Ks, "-").concat(Fs, "-").concat(Qs[ws]),
              data: Qs,
              xAxis: fs,
              yAxis: Ts,
              layout: "x" === Ks ? "vertical" : "horizontal",
              dataPointFormatter: function(ss, Qs) {
                return {
                  x: ss.cx,
                  y: ss.cy,
                  value: "x" === Ks ? +ss.node.x : +ss.node.y,
                  errorVal: (0, ps._)(ss, Qs)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ss, Qs, fs = this.props,
            Ts = fs.points,
            ws = fs.line,
            Ds = fs.lineType,
            Ks = fs.lineJointType,
            Fs = (0, es.b)(this.props, !1),
            vs = (0, es.b)(ws, !1);
          if ("joint" === Ds) ss = Ts.map((function(ss) {
            return {
              x: ss.cx,
              y: ss.cy
            }
          }));
          else if ("fitting" === Ds) {
            var Us = (0, Is.i)(Ts),
              Hs = Us.xmin,
              as = Us.xmax,
              Bs = Us.a,
              As = Us.b,
              ys = function(ss) {
                return Bs * ss + As
              };
            ss = [{
              x: Hs,
              y: ys(Hs)
            }, {
              x: as,
              y: ys(as)
            }]
          }
          var ns = Ws(Ws(Ws({}, Fs), {}, {
            fill: "none",
            stroke: Fs && Fs.fill
          }, vs), {}, {
            points: ss
          });
          return Qs = ls.isValidElement(ws) ? ls.cloneElement(ws, ns) : Os()(ws) ? ws(ns) : ls.createElement(ts.e, gs({}, ns, {
            type: Ks
          })), ls.createElement(Ms.e, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, Qs)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            Qs = ss.hide,
            fs = ss.points,
            Ts = ss.line,
            ws = ss.className,
            Ds = ss.xAxis,
            Ks = ss.yAxis,
            Fs = ss.left,
            vs = ss.top,
            Hs = ss.width,
            as = ss.height,
            Bs = ss.id,
            Os = ss.isAnimationActive;
          if (Qs || !fs || !fs.length) return null;
          var es = this.state.isAnimationFinished,
            ns = (0, As.d)("recharts-scatter", ws),
            Ns = Ds && Ds.allowDataOverflow,
            cs = Ks && Ks.allowDataOverflow,
            Gs = Ns || cs,
            Cs = Us()(Bs) ? this.id : Bs;
          return ls.createElement(Ms.e, {
            className: ns,
            clipPath: Gs ? "url(#clipPath-".concat(Cs, ")") : null
          }, Ns || cs ? ls.createElement("defs", null, ls.createElement("clipPath", {
            id: "clipPath-".concat(Cs)
          }, ls.createElement("rect", {
            x: Ns ? Fs : Fs - Hs / 2,
            y: cs ? vs : vs - as / 2,
            width: Ns ? Hs : 2 * Hs,
            height: cs ? as : 2 * as
          }))) : null, Ts && this.renderLine(), this.renderErrorBar(), ls.createElement(Ms.e, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Os || es) && ys.d.renderCallByParent(this.props, fs))
        }
      }], ws = [{
        key: "getDerivedStateFromProps",
        value: function(ss, Qs) {
          return ss.animationId !== Qs.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            prevPoints: Qs.curPoints
          } : ss.points !== Qs.curPoints ? {
            curPoints: ss.points
          } : null
        }
      }], Ts && Xs(fs.prototype, Ts), ws && Xs(fs, ws), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, Ts, ws
    }(ls.PureComponent);
    sQ(fQ, "displayName", "Scatter"), sQ(fQ, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !ns.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), sQ(fQ, "getComposedData", (function(ss) {
      var Qs = ss.xAxis,
        fs = ss.yAxis,
        Ts = ss.zAxis,
        ws = ss.item,
        Ds = ss.displayedData,
        Ks = ss.xAxisTicks,
        ls = ss.yAxisTicks,
        Fs = ss.offset,
        vs = ws.props.tooltipType,
        Hs = (0, es.f)(ws.props.children, us.d),
        as = Us()(Qs.dataKey) ? ws.props.dataKey : Qs.dataKey,
        Bs = Us()(fs.dataKey) ? ws.props.dataKey : fs.dataKey,
        Os = Ts && Ts.dataKey,
        As = Ts ? Ts.range : ds.defaultProps.range,
        Ms = As && As[0],
        ys = Qs.scale.bandwidth ? Qs.scale.bandwidth() : 0,
        ns = fs.scale.bandwidth ? fs.scale.bandwidth() : 0,
        Ns = Ds.map((function(ss, Ds) {
          var Fs = (0, ps._)(ss, as),
            As = (0, ps._)(ss, Bs),
            es = !Us()(Os) && (0, ps._)(ss, Os) || "-",
            Ns = [{
              name: Us()(Qs.dataKey) ? ws.props.name : Qs.name || Qs.dataKey,
              unit: Qs.unit || "",
              value: Fs,
              payload: ss,
              dataKey: as,
              type: vs
            }, {
              name: Us()(fs.dataKey) ? ws.props.name : fs.name || fs.dataKey,
              unit: fs.unit || "",
              value: As,
              payload: ss,
              dataKey: Bs,
              type: vs
            }];
          "-" !== es && Ns.push({
            name: Ts.name || Ts.dataKey,
            unit: Ts.unit || "",
            value: es,
            payload: ss,
            dataKey: Os,
            type: vs
          });
          var cs = (0, ps.E)({
              axis: Qs,
              ticks: Ks,
              bandSize: ys,
              entry: ss,
              index: Ds,
              dataKey: as
            }),
            Gs = (0, ps.E)({
              axis: fs,
              ticks: ls,
              bandSize: ns,
              entry: ss,
              index: Ds,
              dataKey: Bs
            }),
            Cs = "-" !== es ? Ts.scale(es) : Ms,
            ks = Math.sqrt(Math.max(Cs, 0) / Math.PI);
          return Ws(Ws({}, ss), {}, {
            cx: cs,
            cy: Gs,
            x: cs - ks,
            y: Gs - ks,
            xAxis: Qs,
            yAxis: fs,
            zAxis: Ts,
            width: 2 * ks,
            height: 2 * ks,
            size: Cs,
            node: {
              x: Fs,
              y: As,
              z: es
            },
            tooltipPayload: Ns,
            tooltipPosition: {
              x: cs,
              y: Gs
            },
            payload: ss
          }, Hs && Hs[Ds] && Hs[Ds].props)
        }));
      return Ws({
        points: Ns
      }, Fs)
    }));
    var TQ = fs(7523),
      wQ = fs(7543),
      DQ = fs(7375),
      KQ = (0, Ts.d)({
        chartName: "ComposedChart",
        GraphicalChild: [Ks.e, ws.c, Ds.e, fQ],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: TQ.e
        }, {
          axisType: "yAxis",
          AxisComp: wQ.c
        }, {
          axisType: "zAxis",
          AxisComp: ds
        }],
        formatAxisMap: DQ.i
      })
  },
  6621: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => zf
    });
    var Ts = fs(53),
      ws = fs(6577),
      Ds = fs.n(ws),
      Ks = fs(6416),
      ls = fs.n(Ks),
      Fs = fs(6629),
      vs = fs.n(Fs),
      Us = fs(6330),
      Hs = fs.n(Us),
      as = fs(6666),
      Bs = fs.n(as),
      Os = fs(6222),
      As = fs.n(Os),
      Ms = fs(6216),
      ys = fs(7107),
      es = fs(7110),
      ns = fs(7113),
      Ns = fs(7117),
      cs = fs(7176),
      Gs = fs(7238),
      Cs = fs(7244),
      ks = fs(6590),
      hs = fs(7268),
      Zs = fs(7255),
      Ls = fs(7264),
      ds = fs(6307);

    function ts(ss) {
      return ts = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ts(ss)
    }

    function rs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function us(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? rs(Object(fs), !0).forEach((function(Qs) {
          Is(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : rs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Is(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != ts(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != ts(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ts(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var ps = ["Webkit", "Moz", "O", "ms"];

    function xs(ss) {
      return xs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, xs(ss)
    }

    function qs() {
      return qs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, qs.apply(this, arguments)
    }

    function ms(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function is(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ms(Object(fs), !0).forEach((function(Qs) {
          bs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ms(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Vs(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ws(Ts.key), Ts)
      }
    }

    function Es(ss, Qs, fs) {
      return Qs = Ys(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === xs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, zs() ? Reflect.construct(Qs, fs || [], Ys(ss).constructor) : Qs.apply(ss, fs))
    }

    function zs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (zs = function() {
        return !!ss
      })()
    }

    function Ys(ss) {
      return Ys = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ys(ss)
    }

    function gs(ss, Qs) {
      return gs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, gs(ss, Qs)
    }

    function bs(ss, Qs, fs) {
      return (Qs = Ws(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ws(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != xs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != xs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == xs(Qs) ? Qs : Qs + ""
    }
    var Xs = function(ss) {
        return ss.changedTouches && !!ss.changedTouches.length
      },
      Rs = function(ss) {
        function Qs(ss) {
          var fs;
          return function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, Qs), bs(fs = Es(this, Qs, [ss]), "handleDrag", (function(ss) {
            fs.leaveTimer && (clearTimeout(fs.leaveTimer), fs.leaveTimer = null), fs.state.isTravellerMoving ? fs.handleTravellerMove(ss) : fs.state.isSlideMoving && fs.handleSlideDrag(ss)
          })), bs(fs, "handleTouchMove", (function(ss) {
            null != ss.changedTouches && ss.changedTouches.length > 0 && fs.handleDrag(ss.changedTouches[0])
          })), bs(fs, "handleDragEnd", (function() {
            fs.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ss = fs.props,
                Qs = ss.endIndex,
                Ts = ss.onDragEnd,
                ws = ss.startIndex;
              null === Ts || void 0 === Ts || Ts({
                endIndex: Qs,
                startIndex: ws
              })
            })), fs.detachDragEndListener()
          })), bs(fs, "handleLeaveWrapper", (function() {
            (fs.state.isTravellerMoving || fs.state.isSlideMoving) && (fs.leaveTimer = window.setTimeout(fs.handleDragEnd, fs.props.leaveTimeOut))
          })), bs(fs, "handleEnterSlideOrTraveller", (function() {
            fs.setState({
              isTextActive: !0
            })
          })), bs(fs, "handleLeaveSlideOrTraveller", (function() {
            fs.setState({
              isTextActive: !1
            })
          })), bs(fs, "handleSlideDragStart", (function(ss) {
            var Qs = Xs(ss) ? ss.changedTouches[0] : ss;
            fs.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: Qs.pageX
            }), fs.attachDragEndListener()
          })), fs.travellerDragStartHandlers = {
            startX: fs.handleTravellerDragStart.bind(fs, "startX"),
            endX: fs.handleTravellerDragStart.bind(fs, "endX")
          }, fs.state = {}, fs
        }
        return function(ss, Qs) {
          if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(Qs && Qs.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), Qs && gs(ss, Qs)
        }(Qs, ss), fs = Qs, ws = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ss) {
            var fs = ss.startX,
              Ts = ss.endX,
              ws = this.state.scaleValues,
              Ds = this.props,
              Ks = Ds.gap,
              ls = Ds.data.length - 1,
              Fs = Math.min(fs, Ts),
              vs = Math.max(fs, Ts),
              Us = Qs.getIndexInRange(ws, Fs),
              Hs = Qs.getIndexInRange(ws, vs);
            return {
              startIndex: Us - Us % Ks,
              endIndex: Hs === ls ? ls : Hs - Hs % Ks
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ss) {
            var Qs = this.props,
              fs = Qs.data,
              Ts = Qs.tickFormatter,
              ws = Qs.dataKey,
              Ds = (0, Ls._)(fs[ss], ws, ss);
            return ls()(Ts) ? Ts(Ds, ss) : Ds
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
          value: function(ss) {
            var Qs = this.state,
              fs = Qs.slideMoveStartX,
              Ts = Qs.startX,
              ws = Qs.endX,
              Ds = this.props,
              Ks = Ds.x,
              ls = Ds.width,
              Fs = Ds.travellerWidth,
              vs = Ds.startIndex,
              Us = Ds.endIndex,
              Hs = Ds.onChange,
              as = ss.pageX - fs;
            as > 0 ? as = Math.min(as, Ks + ls - Fs - ws, Ks + ls - Fs - Ts) : as < 0 && (as = Math.max(as, Ks - Ts, Ks - ws));
            var Bs = this.getIndex({
              startX: Ts + as,
              endX: ws + as
            });
            Bs.startIndex === vs && Bs.endIndex === Us || !Hs || Hs(Bs), this.setState({
              startX: Ts + as,
              endX: ws + as,
              slideMoveStartX: ss.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ss, Qs) {
            var fs = Xs(Qs) ? Qs.changedTouches[0] : Qs;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ss,
              brushMoveStartX: fs.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ss) {
            var Qs = this.state,
              fs = Qs.brushMoveStartX,
              Ts = Qs.movingTravellerId,
              ws = Qs.endX,
              Ds = Qs.startX,
              Ks = this.state[Ts],
              ls = this.props,
              Fs = ls.x,
              vs = ls.width,
              Us = ls.travellerWidth,
              Hs = ls.onChange,
              as = ls.gap,
              Bs = ls.data,
              Os = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              As = ss.pageX - fs;
            As > 0 ? As = Math.min(As, Fs + vs - Us - Ks) : As < 0 && (As = Math.max(As, Fs - Ks)), Os[Ts] = Ks + As;
            var Ms = this.getIndex(Os),
              ys = Ms.startIndex,
              es = Ms.endIndex;
            this.setState(bs(bs({}, Ts, Ks + As), "brushMoveStartX", ss.pageX), (function() {
              Hs && function() {
                var ss = Bs.length - 1;
                return "startX" === Ts && (ws > Ds ? ys % as === 0 : es % as === 0) || ws < Ds && es === ss || "endX" === Ts && (ws > Ds ? es % as === 0 : ys % as === 0) || ws > Ds && es === ss
              }() && Hs(Ms)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ss, Qs) {
            var fs = this,
              Ts = this.state,
              ws = Ts.scaleValues,
              Ds = Ts.startX,
              Ks = Ts.endX,
              ls = this.state[Qs],
              Fs = ws.indexOf(ls);
            if (-1 !== Fs) {
              var vs = Fs + ss;
              if (!(-1 === vs || vs >= ws.length)) {
                var Us = ws[vs];
                "startX" === Qs && Us >= Ks || "endX" === Qs && Us <= Ds || this.setState(bs({}, Qs, Us), (function() {
                  fs.props.onChange(fs.getIndex({
                    startX: fs.state.startX,
                    endX: fs.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ss = this.props,
              Qs = ss.x,
              fs = ss.y,
              ws = ss.width,
              Ds = ss.height,
              Ks = ss.fill,
              ls = ss.stroke;
            return Ts.createElement("rect", {
              stroke: ls,
              fill: Ks,
              x: Qs,
              y: fs,
              width: ws,
              height: Ds
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ss = this.props,
              Qs = ss.x,
              fs = ss.y,
              ws = ss.width,
              Ds = ss.height,
              Ks = ss.data,
              ls = ss.children,
              Fs = ss.padding,
              vs = Ts.Children.only(ls);
            return vs ? Ts.cloneElement(vs, {
              x: Qs,
              y: fs,
              width: ws,
              height: Ds,
              margin: Fs,
              compact: !0,
              data: Ks
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ss, fs) {
            var ws, Ds, Ks = this,
              ls = this.props,
              Fs = ls.y,
              vs = ls.travellerWidth,
              Us = ls.height,
              Hs = ls.traveller,
              as = ls.ariaLabel,
              Bs = ls.data,
              Os = ls.startIndex,
              As = ls.endIndex,
              Ms = Math.max(ss, this.props.x),
              ys = is(is({}, (0, ks.b)(this.props, !1)), {}, {
                x: Ms,
                y: Fs,
                width: vs,
                height: Us
              }),
              es = as || "Min value: ".concat(null === (ws = Bs[Os]) || void 0 === ws ? void 0 : ws.name, ", Max value: ").concat(null === (Ds = Bs[As]) || void 0 === Ds ? void 0 : Ds.name);
            return Ts.createElement(ns.e, {
              tabIndex: 0,
              role: "slider",
              "aria-label": es,
              "aria-valuenow": ss,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[fs],
              onTouchStart: this.travellerDragStartHandlers[fs],
              onKeyDown: function(ss) {
                ["ArrowLeft", "ArrowRight"].includes(ss.key) && (ss.preventDefault(), ss.stopPropagation(), Ks.handleTravellerMoveKeyboard("ArrowRight" === ss.key ? 1 : -1, fs))
              },
              onFocus: function() {
                Ks.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Ks.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, Qs.renderTraveller(Hs, ys))
          }
        }, {
          key: "renderSlide",
          value: function(ss, Qs) {
            var fs = this.props,
              ws = fs.y,
              Ds = fs.height,
              Ks = fs.stroke,
              ls = fs.travellerWidth,
              Fs = Math.min(ss, Qs) + ls,
              vs = Math.max(Math.abs(Qs - ss) - ls, 0);
            return Ts.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Ks,
              fillOpacity: .2,
              x: Fs,
              y: ws,
              width: vs,
              height: Ds
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ss = this.props,
              Qs = ss.startIndex,
              fs = ss.endIndex,
              ws = ss.y,
              Ds = ss.height,
              Ks = ss.travellerWidth,
              ls = ss.stroke,
              Fs = this.state,
              vs = Fs.startX,
              Us = Fs.endX,
              Hs = {
                pointerEvents: "none",
                fill: ls
              };
            return Ts.createElement(ns.e, {
              className: "recharts-brush-texts"
            }, Ts.createElement(Zs.c, qs({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(vs, Us) - 5,
              y: ws + Ds / 2
            }, Hs), this.getTextOfTick(Qs)), Ts.createElement(Zs.c, qs({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(vs, Us) + Ks + 5,
              y: ws + Ds / 2
            }, Hs), this.getTextOfTick(fs)))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this.props,
              Qs = ss.data,
              fs = ss.className,
              ws = ss.children,
              Ds = ss.x,
              Ks = ss.y,
              ls = ss.width,
              Fs = ss.height,
              vs = ss.alwaysShowText,
              Us = this.state,
              Hs = Us.startX,
              as = Us.endX,
              Bs = Us.isTextActive,
              Os = Us.isSlideMoving,
              As = Us.isTravellerMoving,
              ys = Us.isTravellerFocused;
            if (!Qs || !Qs.length || !(0, ds.B)(Ds) || !(0, ds.B)(Ks) || !(0, ds.B)(ls) || !(0, ds.B)(Fs) || ls <= 0 || Fs <= 0) return null;
            var es = (0, Ms.d)("recharts-brush", fs),
              Ns = 1 === Ts.Children.count(ws),
              cs = function(ss, Qs) {
                if (!ss) return null;
                var fs = ss.replace(/(\w)/, (function(ss) {
                    return ss.toUpperCase()
                  })),
                  Ts = ps.reduce((function(ss, Ts) {
                    return us(us({}, ss), {}, Is({}, Ts + fs, Qs))
                  }), {});
                return Ts[ss] = Qs, Ts
              }("userSelect", "none");
            return Ts.createElement(ns.e, {
              className: es,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: cs
            }, this.renderBackground(), Ns && this.renderPanorama(), this.renderSlide(Hs, as), this.renderTravellerLayer(Hs, "startX"), this.renderTravellerLayer(as, "endX"), (Bs || Os || As || ys || vs) && this.renderText())
          }
        }], Ds = [{
          key: "renderDefaultTraveller",
          value: function(ss) {
            var Qs = ss.x,
              fs = ss.y,
              ws = ss.width,
              Ds = ss.height,
              Ks = ss.stroke,
              ls = Math.floor(fs + Ds / 2) - 1;
            return Ts.createElement(Ts.Fragment, null, Ts.createElement("rect", {
              x: Qs,
              y: fs,
              width: ws,
              height: Ds,
              fill: Ks,
              stroke: "none"
            }), Ts.createElement("line", {
              x1: Qs + 1,
              y1: ls,
              x2: Qs + ws - 1,
              y2: ls,
              fill: "none",
              stroke: "#fff"
            }), Ts.createElement("line", {
              x1: Qs + 1,
              y1: ls + 2,
              x2: Qs + ws - 1,
              y2: ls + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ss, fs) {
            return Ts.isValidElement(ss) ? Ts.cloneElement(ss, fs) : ls()(ss) ? ss(fs) : Qs.renderDefaultTraveller(fs)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ss, Qs) {
            var fs = ss.data,
              Ts = ss.width,
              ws = ss.x,
              Ds = ss.travellerWidth,
              Ks = ss.updateId,
              ls = ss.startIndex,
              Fs = ss.endIndex;
            if (fs !== Qs.prevData || Ks !== Qs.prevUpdateId) return is({
              prevData: fs,
              prevTravellerWidth: Ds,
              prevUpdateId: Ks,
              prevX: ws,
              prevWidth: Ts
            }, fs && fs.length ? function(ss) {
              var Qs = ss.data,
                fs = ss.startIndex,
                Ts = ss.endIndex,
                ws = ss.x,
                Ds = ss.width,
                Ks = ss.travellerWidth;
              if (!Qs || !Qs.length) return {};
              var ls = Qs.length,
                Fs = (0, hs.g)().domain(vs()(0, ls)).range([ws, ws + Ds - Ks]),
                Us = Fs.domain().map((function(ss) {
                  return Fs(ss)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Fs(fs),
                endX: Fs(Ts),
                scale: Fs,
                scaleValues: Us
              }
            }({
              data: fs,
              width: Ts,
              x: ws,
              travellerWidth: Ds,
              startIndex: ls,
              endIndex: Fs
            }) : {
              scale: null,
              scaleValues: null
            });
            if (Qs.scale && (Ts !== Qs.prevWidth || ws !== Qs.prevX || Ds !== Qs.prevTravellerWidth)) {
              Qs.scale.range([ws, ws + Ts - Ds]);
              var Us = Qs.scale.domain().map((function(ss) {
                return Qs.scale(ss)
              }));
              return {
                prevData: fs,
                prevTravellerWidth: Ds,
                prevUpdateId: Ks,
                prevX: ws,
                prevWidth: Ts,
                startX: Qs.scale(ss.startIndex),
                endX: Qs.scale(ss.endIndex),
                scaleValues: Us
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ss, Qs) {
            for (var fs = 0, Ts = ss.length - 1; Ts - fs > 1;) {
              var ws = Math.floor((fs + Ts) / 2);
              ss[ws] > Qs ? Ts = ws : fs = ws
            }
            return Qs >= ss[Ts] ? Ts : fs
          }
        }], ws && Vs(fs.prototype, ws), Ds && Vs(fs, Ds), Object.defineProperty(fs, "prototype", {
          writable: !1
        }), fs;
        var fs, ws, Ds
      }(Ts.PureComponent);
    bs(Rs, "displayName", "Brush"), bs(Rs, "defaultProps", {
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
    var Ps = fs(7258),
      os = fs(7342),
      Ss = fs(7356),
      sQ = fs(7368),
      QQ = fs(7375),
      fQ = fs(6581);

    function TQ() {
      return TQ = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, TQ.apply(this, arguments)
    }

    function wQ(ss) {
      return wQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, wQ(ss)
    }

    function DQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function KQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? DQ(Object(fs), !0).forEach((function(Qs) {
          aQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : DQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function lQ(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, BQ(Ts.key), Ts)
      }
    }

    function FQ(ss, Qs, fs) {
      return Qs = UQ(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === wQ(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, vQ() ? Reflect.construct(Qs, fs || [], UQ(ss).constructor) : Qs.apply(ss, fs))
    }

    function vQ() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (vQ = function() {
        return !!ss
      })()
    }

    function UQ(ss) {
      return UQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, UQ(ss)
    }

    function HQ(ss, Qs) {
      return HQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, HQ(ss, Qs)
    }

    function aQ(ss, Qs, fs) {
      return (Qs = BQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function BQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != wQ(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != wQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == wQ(Qs) ? Qs : Qs + ""
    }
    var OQ = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), FQ(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && HQ(ss, Qs)
      }(Qs, ss), fs = Qs, (ws = [{
        key: "render",
        value: function() {
          var ss = this.props,
            fs = ss.x,
            ws = ss.y,
            Ds = ss.r,
            Ks = ss.alwaysShow,
            ls = ss.clipPathId,
            Fs = (0, ds.x)(fs),
            vs = (0, ds.x)(ws);
          if ((0, fQ.e)(void 0 === Ks, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Fs || !vs) return null;
          var Us = function(ss) {
            var Qs = ss.x,
              fs = ss.y,
              Ts = ss.xAxis,
              ws = ss.yAxis,
              Ds = (0, QQ.e)({
                x: Ts.scale,
                y: ws.scale
              }),
              Ks = Ds.apply({
                x: Qs,
                y: fs
              }, {
                bandAware: !0
              });
            return (0, sQ.c)(ss, "discard") && !Ds.isInRange(Ks) ? null : Ks
          }(this.props);
          if (!Us) return null;
          var Hs = Us.x,
            as = Us.y,
            Bs = this.props,
            Os = Bs.shape,
            As = Bs.className,
            ys = KQ(KQ({
              clipPath: (0, sQ.c)(this.props, "hidden") ? "url(#".concat(ls, ")") : void 0
            }, (0, ks.b)(this.props, !0)), {}, {
              cx: Hs,
              cy: as
            });
          return Ts.createElement(ns.e, {
            className: (0, Ms.d)("recharts-reference-dot", As)
          }, Qs.renderDot(Os, ys), Ss.b.renderCallByParent(this.props, {
            x: Hs - Ds,
            y: as - Ds,
            width: 2 * Ds,
            height: 2 * Ds
          }))
        }
      }]) && lQ(fs.prototype, ws), Ds && lQ(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.Component);
    aQ(OQ, "displayName", "ReferenceDot"), aQ(OQ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), aQ(OQ, "renderDot", (function(ss, Qs) {
      return Ts.isValidElement(ss) ? Ts.cloneElement(ss, Qs) : ls()(ss) ? ss(Qs) : Ts.createElement(Gs.b, TQ({}, Qs, {
        cx: Qs.cx,
        cy: Qs.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var AQ = fs(7466);

    function MQ() {
      return MQ = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, MQ.apply(this, arguments)
    }

    function yQ(ss) {
      return yQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, yQ(ss)
    }

    function eQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function nQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? eQ(Object(fs), !0).forEach((function(Qs) {
          kQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : eQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function NQ(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, hQ(Ts.key), Ts)
      }
    }

    function cQ(ss, Qs, fs) {
      return Qs = jQ(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === yQ(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, GQ() ? Reflect.construct(Qs, fs || [], jQ(ss).constructor) : Qs.apply(ss, fs))
    }

    function GQ() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (GQ = function() {
        return !!ss
      })()
    }

    function jQ(ss) {
      return jQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, jQ(ss)
    }

    function CQ(ss, Qs) {
      return CQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, CQ(ss, Qs)
    }

    function kQ(ss, Qs, fs) {
      return (Qs = hQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function hQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != yQ(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != yQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == yQ(Qs) ? Qs : Qs + ""
    }
    var ZQ = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), cQ(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && CQ(ss, Qs)
      }(Qs, ss), fs = Qs, (ws = [{
        key: "render",
        value: function() {
          var ss = this.props,
            fs = ss.x1,
            ws = ss.x2,
            Ds = ss.y1,
            Ks = ss.y2,
            ls = ss.className,
            Fs = ss.alwaysShow,
            vs = ss.clipPathId;
          (0, fQ.e)(void 0 === Fs, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Us = (0, ds.x)(fs),
            Hs = (0, ds.x)(ws),
            as = (0, ds.x)(Ds),
            Bs = (0, ds.x)(Ks),
            Os = this.props.shape;
          if (!Us && !Hs && !as && !Bs && !Os) return null;
          var As = function(ss, Qs, fs, Ts, ws) {
            var Ds = ws.x1,
              Ks = ws.x2,
              ls = ws.y1,
              Fs = ws.y2,
              vs = ws.xAxis,
              Us = ws.yAxis;
            if (!vs || !Us) return null;
            var Hs = (0, QQ.e)({
                x: vs.scale,
                y: Us.scale
              }),
              as = {
                x: ss ? Hs.x.apply(Ds, {
                  position: "start"
                }) : Hs.x.rangeMin,
                y: fs ? Hs.y.apply(ls, {
                  position: "start"
                }) : Hs.y.rangeMin
              },
              Bs = {
                x: Qs ? Hs.x.apply(Ks, {
                  position: "end"
                }) : Hs.x.rangeMax,
                y: Ts ? Hs.y.apply(Fs, {
                  position: "end"
                }) : Hs.y.rangeMax
              };
            return !(0, sQ.c)(ws, "discard") || Hs.isInRange(as) && Hs.isInRange(Bs) ? (0, QQ.r)(as, Bs) : null
          }(Us, Hs, as, Bs, this.props);
          if (!As && !Os) return null;
          var ys = (0, sQ.c)(this.props, "hidden") ? "url(#".concat(vs, ")") : void 0;
          return Ts.createElement(ns.e, {
            className: (0, Ms.d)("recharts-reference-area", ls)
          }, Qs.renderRect(Os, nQ(nQ({
            clipPath: ys
          }, (0, ks.b)(this.props, !0)), As)), Ss.b.renderCallByParent(this.props, As))
        }
      }]) && NQ(fs.prototype, ws), Ds && NQ(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.Component);

    function LQ(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return dQ(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return dQ(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return dQ(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dQ(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    kQ(ZQ, "displayName", "ReferenceArea"), kQ(ZQ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), kQ(ZQ, "renderRect", (function(ss, Qs) {
      return Ts.isValidElement(ss) ? Ts.cloneElement(ss, Qs) : ls()(ss) ? ss(Qs) : Ts.createElement(Cs.d, MQ({}, Qs, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var tQ = function(ss, Qs, fs, Ts, ws) {
        var Ds = (0, ks.f)(ss, AQ.e),
          Ks = (0, ks.f)(ss, OQ),
          ls = [].concat(LQ(Ds), LQ(Ks)),
          Fs = (0, ks.f)(ss, ZQ),
          vs = "".concat(Ts, "Id"),
          Us = Ts[0],
          Hs = Qs;
        if (ls.length && (Hs = ls.reduce((function(ss, Qs) {
            if (Qs.props[vs] === fs && (0, sQ.c)(Qs.props, "extendDomain") && (0, ds.B)(Qs.props[Us])) {
              var Ts = Qs.props[Us];
              return [Math.min(ss[0], Ts), Math.max(ss[1], Ts)]
            }
            return ss
          }), Hs)), Fs.length) {
          var as = "".concat(Us, "1"),
            Bs = "".concat(Us, "2");
          Hs = Fs.reduce((function(ss, Qs) {
            if (Qs.props[vs] === fs && (0, sQ.c)(Qs.props, "extendDomain") && (0, ds.B)(Qs.props[as]) && (0, ds.B)(Qs.props[Bs])) {
              var Ts = Qs.props[as],
                ws = Qs.props[Bs];
              return [Math.min(ss[0], Ts, ws), Math.max(ss[1], Ts, ws)]
            }
            return ss
          }), Hs)
        }
        return ws && ws.length && (Hs = ws.reduce((function(ss, Qs) {
          return (0, ds.B)(Qs) ? [Math.min(ss[0], Qs), Math.max(ss[1], Qs)] : ss
        }), Hs)), Hs
      },
      JQ = fs(7360),
      rQ = fs(6604),
      uQ = fs(32),
      IQ = new(fs.n(uQ)()),
      pQ = "recharts.syncMouseEvents",
      xQ = fs(6607);

    function qQ(ss) {
      return qQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, qQ(ss)
    }

    function mQ(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, VQ(Ts.key), Ts)
      }
    }

    function iQ(ss, Qs, fs) {
      return (Qs = VQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function VQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != qQ(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != qQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == qQ(Qs) ? Qs : Qs + ""
    }
    var EQ = function() {
      return ss = function ss() {
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, ss), iQ(this, "activeIndex", 0), iQ(this, "coordinateList", []), iQ(this, "layout", "horizontal")
      }, (Qs = [{
        key: "setDetails",
        value: function(ss) {
          var Qs, fs = ss.coordinateList,
            Ts = void 0 === fs ? null : fs,
            ws = ss.container,
            Ds = void 0 === ws ? null : ws,
            Ks = ss.layout,
            ls = void 0 === Ks ? null : Ks,
            Fs = ss.offset,
            vs = void 0 === Fs ? null : Fs,
            Us = ss.mouseHandlerCallback,
            Hs = void 0 === Us ? null : Us;
          this.coordinateList = null !== (Qs = null !== Ts && void 0 !== Ts ? Ts : this.coordinateList) && void 0 !== Qs ? Qs : [], this.container = null !== Ds && void 0 !== Ds ? Ds : this.container, this.layout = null !== ls && void 0 !== ls ? ls : this.layout, this.offset = null !== vs && void 0 !== vs ? vs : this.offset, this.mouseHandlerCallback = null !== Hs && void 0 !== Hs ? Hs : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(ss) {
          if (0 !== this.coordinateList.length) switch (ss.key) {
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
        value: function(ss) {
          this.activeIndex = ss
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var ss, Qs;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var fs = this.container.getBoundingClientRect(),
              Ts = fs.x,
              ws = fs.y,
              Ds = fs.height,
              Ks = this.coordinateList[this.activeIndex].coordinate,
              ls = (null === (ss = window) || void 0 === ss ? void 0 : ss.scrollX) || 0,
              Fs = (null === (Qs = window) || void 0 === Qs ? void 0 : Qs.scrollY) || 0,
              vs = Ts + Ks + ls,
              Us = ws + this.offset.top + Ds / 2 + Fs;
            this.mouseHandlerCallback({
              pageX: vs,
              pageY: Us
            })
          }
        }
      }]) && mQ(ss.prototype, Qs), fs && mQ(ss, fs), Object.defineProperty(ss, "prototype", {
        writable: !1
      }), ss;
      var ss, Qs, fs
    }();
    var zQ = fs(7434),
      YQ = fs(7509);

    function gQ(ss) {
      return gQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, gQ(ss)
    }
    var bQ = ["x", "y", "top", "left", "width", "height", "className"];

    function WQ() {
      return WQ = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, WQ.apply(this, arguments)
    }

    function XQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function RQ(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != gQ(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != gQ(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == gQ(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function PQ(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var oQ = function(ss, Qs, fs, Ts, ws, Ds) {
        return "M".concat(ss, ",").concat(ws, "v").concat(Ts, "M").concat(Ds, ",").concat(Qs, "h").concat(fs)
      },
      SQ = function(ss) {
        var Qs = ss.x,
          fs = void 0 === Qs ? 0 : Qs,
          ws = ss.y,
          Ds = void 0 === ws ? 0 : ws,
          Ks = ss.top,
          ls = void 0 === Ks ? 0 : Ks,
          Fs = ss.left,
          vs = void 0 === Fs ? 0 : Fs,
          Us = ss.width,
          Hs = void 0 === Us ? 0 : Us,
          as = ss.height,
          Bs = void 0 === as ? 0 : as,
          Os = ss.className,
          As = function(ss) {
            for (var Qs = 1; Qs < arguments.length; Qs++) {
              var fs = null != arguments[Qs] ? arguments[Qs] : {};
              Qs % 2 ? XQ(Object(fs), !0).forEach((function(Qs) {
                RQ(ss, Qs, fs[Qs])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : XQ(Object(fs)).forEach((function(Qs) {
                Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
              }))
            }
            return ss
          }({
            x: fs,
            y: Ds,
            top: ls,
            left: vs,
            width: Hs,
            height: Bs
          }, PQ(ss, bQ));
        return (0, ds.B)(fs) && (0, ds.B)(Ds) && (0, ds.B)(Hs) && (0, ds.B)(Bs) && (0, ds.B)(ls) && (0, ds.B)(vs) ? Ts.createElement("path", WQ({}, (0, ks.b)(As, !0), {
          className: (0, Ms.d)("recharts-cross", Os),
          d: oQ(fs, Ds, Hs, Bs, ls, vs)
        })) : null
      };

    function sf(ss) {
      var Qs = ss.cx,
        fs = ss.cy,
        Ts = ss.radius,
        ws = ss.startAngle,
        Ds = ss.endAngle;
      return {
        points: [(0, JQ.e)(Qs, fs, Ts, ws), (0, JQ.e)(Qs, fs, Ts, Ds)],
        cx: Qs,
        cy: fs,
        radius: Ts,
        startAngle: ws,
        endAngle: Ds
      }
    }
    var Qf = fs(7457);

    function ff(ss, Qs, fs) {
      var Ts, ws, Ds, Ks;
      if ("horizontal" === ss) Ds = Ts = Qs.x, ws = fs.top, Ks = fs.top + fs.height;
      else if ("vertical" === ss) Ks = ws = Qs.y, Ts = fs.left, Ds = fs.left + fs.width;
      else if (null != Qs.cx && null != Qs.cy) {
        if ("centric" !== ss) return sf(Qs);
        var ls = Qs.cx,
          Fs = Qs.cy,
          vs = Qs.innerRadius,
          Us = Qs.outerRadius,
          Hs = Qs.angle,
          as = (0, JQ.e)(ls, Fs, vs, Hs),
          Bs = (0, JQ.e)(ls, Fs, Us, Hs);
        Ts = as.x, ws = as.y, Ds = Bs.x, Ks = Bs.y
      }
      return [{
        x: Ts,
        y: ws
      }, {
        x: Ds,
        y: Ks
      }]
    }

    function Tf(ss) {
      return Tf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Tf(ss)
    }

    function wf(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Df(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? wf(Object(fs), !0).forEach((function(Qs) {
          Kf(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : wf(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Kf(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Tf(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Tf(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Tf(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function lf(ss) {
      var Qs, fs, ws, Ds = ss.element,
        Ks = ss.tooltipEventType,
        ls = ss.isActive,
        Fs = ss.activeCoordinate,
        vs = ss.activePayload,
        Us = ss.offset,
        Hs = ss.activeTooltipIndex,
        as = ss.tooltipAxisBandSize,
        Bs = ss.layout,
        Os = ss.chartName,
        As = null !== (Qs = Ds.props.cursor) && void 0 !== Qs ? Qs : null === (fs = Ds.type.defaultProps) || void 0 === fs ? void 0 : fs.cursor;
      if (!Ds || !As || !ls || !Fs || "ScatterChart" !== Os && "axis" !== Ks) return null;
      var ys = YQ.e;
      if ("ScatterChart" === Os) ws = Fs, ys = SQ;
      else if ("BarChart" === Os) ws = function(ss, Qs, fs, Ts) {
        var ws = Ts / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ss ? Qs.x - ws : fs.left + .5,
          y: "horizontal" === ss ? fs.top + .5 : Qs.y - ws,
          width: "horizontal" === ss ? Ts : fs.width - 1,
          height: "horizontal" === ss ? fs.height - 1 : Ts
        }
      }(Bs, Fs, Us, as), ys = Cs.d;
      else if ("radial" === Bs) {
        var es = sf(Fs),
          ns = es.cx,
          Ns = es.cy,
          cs = es.radius;
        ws = {
          cx: ns,
          cy: Ns,
          startAngle: es.startAngle,
          endAngle: es.endAngle,
          innerRadius: cs,
          outerRadius: cs
        }, ys = Qf.d
      } else ws = {
        points: ff(Bs, Fs, Us)
      }, ys = YQ.e;
      var Gs = Df(Df(Df(Df({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Us), ws), (0, ks.b)(As, !1)), {}, {
        payload: vs,
        payloadIndex: Hs,
        className: (0, Ms.d)("recharts-tooltip-cursor", As.className)
      });
      return (0, Ts.isValidElement)(As) ? (0, Ts.cloneElement)(As, Gs) : (0, Ts.createElement)(ys, Gs)
    }
    var Ff = fs(7474),
      vf = ["item"],
      Uf = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function Hf(ss) {
      return Hf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Hf(ss)
    }

    function af() {
      return af = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, af.apply(this, arguments)
    }

    function Bf(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || Gf(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Of(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function Af(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Zf(Ts.key), Ts)
      }
    }

    function Mf(ss, Qs, fs) {
      return Qs = ef(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Hf(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, yf() ? Reflect.construct(Qs, fs || [], ef(ss).constructor) : Qs.apply(ss, fs))
    }

    function yf() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (yf = function() {
        return !!ss
      })()
    }

    function ef(ss) {
      return ef = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ef(ss)
    }

    function nf(ss, Qs) {
      return nf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, nf(ss, Qs)
    }

    function Nf(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return jf(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Gf(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gf(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return jf(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? jf(ss, Qs) : void 0
      }
    }

    function jf(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Cf(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function kf(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Cf(Object(fs), !0).forEach((function(Qs) {
          hf(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Cf(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function hf(ss, Qs, fs) {
      return (Qs = Zf(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Zf(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Hf(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Hf(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Hf(Qs) ? Qs : Qs + ""
    }
    var Lf = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      df = {
        width: "100%",
        height: "100%"
      },
      tf = {
        x: 0,
        y: 0
      };

    function Jf(ss) {
      return ss
    }
    var rf = function(ss, Qs) {
      var fs = Qs.graphicalItems,
        Ts = Qs.dataStartIndex,
        ws = Qs.dataEndIndex,
        Ds = (null !== fs && void 0 !== fs ? fs : []).reduce((function(ss, Qs) {
          var fs = Qs.props.data;
          return fs && fs.length ? [].concat(Nf(ss), Nf(fs)) : ss
        }), []);
      return Ds.length > 0 ? Ds : ss && ss.length && (0, ds.B)(Ts) && (0, ds.B)(ws) ? ss.slice(Ts, ws + 1) : []
    };

    function uf(ss) {
      return "number" === ss ? [0, "auto"] : void 0
    }
    var If = function(ss, Qs, fs, Ts) {
        var ws = ss.graphicalItems,
          Ds = ss.tooltipAxis,
          Ks = rf(Qs, ss);
        return fs < 0 || !ws || !ws.length || fs >= Ks.length ? null : ws.reduce((function(ws, ls) {
          var Fs, vs, Us = null !== (Fs = ls.props.data) && void 0 !== Fs ? Fs : Qs;
          if (Us && ss.dataStartIndex + ss.dataEndIndex !== 0 && ss.dataEndIndex - ss.dataStartIndex >= fs && (Us = Us.slice(ss.dataStartIndex, ss.dataEndIndex + 1)), Ds.dataKey && !Ds.allowDuplicatedCategory) {
            var Hs = void 0 === Us ? Ks : Us;
            vs = (0, ds.e)(Hs, Ds.dataKey, Ts)
          } else vs = Us && Us[fs] || Ks[fs];
          return vs ? [].concat(Nf(ws), [(0, Ls.X)(ls, vs)]) : ws
        }), [])
      },
      pf = function(ss, Qs, fs, Ts) {
        var ws = Ts || {
            x: ss.chartX,
            y: ss.chartY
          },
          Ds = function(ss, Qs) {
            return "horizontal" === Qs ? ss.x : "vertical" === Qs ? ss.y : "centric" === Qs ? ss.angle : ss.radius
          }(ws, fs),
          Ks = ss.orderedTooltipTicks,
          ls = ss.tooltipAxis,
          Fs = ss.tooltipTicks,
          vs = (0, Ls.d)(Ds, Ks, Fs, ls);
        if (vs >= 0 && Fs) {
          var Us = Fs[vs] && Fs[vs].value,
            Hs = If(ss, Qs, vs, Us),
            as = function(ss, Qs, fs, Ts) {
              var ws = Qs.find((function(ss) {
                return ss && ss.index === fs
              }));
              if (ws) {
                if ("horizontal" === ss) return {
                  x: ws.coordinate,
                  y: Ts.y
                };
                if ("vertical" === ss) return {
                  x: Ts.x,
                  y: ws.coordinate
                };
                if ("centric" === ss) {
                  var Ds = ws.coordinate,
                    Ks = Ts.radius;
                  return kf(kf(kf({}, Ts), (0, JQ.e)(Ts.cx, Ts.cy, Ks, Ds)), {}, {
                    angle: Ds,
                    radius: Ks
                  })
                }
                var ls = ws.coordinate,
                  Fs = Ts.angle;
                return kf(kf(kf({}, Ts), (0, JQ.e)(Ts.cx, Ts.cy, ls, Fs)), {}, {
                  angle: Fs,
                  radius: ls
                })
              }
              return tf
            }(fs, Ks, vs, ws);
          return {
            activeTooltipIndex: vs,
            activeLabel: Us,
            activePayload: Hs,
            activeCoordinate: as
          }
        }
        return null
      },
      xf = function(ss, Qs) {
        var fs = Qs.axes,
          Ts = Qs.graphicalItems,
          ws = Qs.axisType,
          Ks = Qs.axisIdKey,
          ls = Qs.stackGroups,
          Fs = Qs.dataStartIndex,
          Us = Qs.dataEndIndex,
          Hs = ss.layout,
          as = ss.children,
          Bs = ss.stackOffset,
          Os = (0, Ls.$)(Hs, ws);
        return fs.reduce((function(Qs, fs) {
          var As, Ms = void 0 !== fs.type.defaultProps ? kf(kf({}, fs.type.defaultProps), fs.props) : fs.props,
            ys = Ms.type,
            es = Ms.dataKey,
            ns = Ms.allowDataOverflow,
            Ns = Ms.allowDuplicatedCategory,
            cs = Ms.scale,
            Gs = Ms.ticks,
            Cs = Ms.includeHidden,
            ks = Ms[Ks];
          if (Qs[ks]) return Qs;
          var hs, Zs, ts, rs = rf(ss.data, {
              graphicalItems: Ts.filter((function(ss) {
                var Qs;
                return (Ks in ss.props ? ss.props[Ks] : null === (Qs = ss.type.defaultProps) || void 0 === Qs ? void 0 : Qs[Ks]) === ks
              })),
              dataStartIndex: Fs,
              dataEndIndex: Us
            }),
            us = rs.length;
          (function(ss, Qs, fs) {
            if ("number" === fs && !0 === Qs && Array.isArray(ss)) {
              var Ts = null === ss || void 0 === ss ? void 0 : ss[0],
                ws = null === ss || void 0 === ss ? void 0 : ss[1];
              if (Ts && ws && (0, ds.B)(Ts) && (0, ds.B)(ws)) return !0
            }
            return !1
          })(Ms.domain, ns, ys) && (hs = (0, Ls.lb)(Ms.domain, null, ns), !Os || "number" !== ys && "auto" === cs || (ts = (0, Ls.H)(rs, es, "category")));
          var Is = uf(ys);
          if (!hs || 0 === hs.length) {
            var ps, xs = null !== (ps = Ms.domain) && void 0 !== ps ? ps : Is;
            if (es) {
              if (hs = (0, Ls.H)(rs, es, ys), "category" === ys && Os) {
                var qs = (0, ds.o)(hs);
                Ns && qs ? (Zs = hs, hs = vs()(0, us)) : Ns || (hs = (0, Ls.cb)(xs, hs, fs).reduce((function(ss, Qs) {
                  return ss.indexOf(Qs) >= 0 ? ss : [].concat(Nf(ss), [Qs])
                }), []))
              } else if ("category" === ys) hs = Ns ? hs.filter((function(ss) {
                return "" !== ss && !Ds()(ss)
              })) : (0, Ls.cb)(xs, hs, fs).reduce((function(ss, Qs) {
                return ss.indexOf(Qs) >= 0 || "" === Qs || Ds()(Qs) ? ss : [].concat(Nf(ss), [Qs])
              }), []);
              else if ("number" === ys) {
                var ms = (0, Ls.eb)(rs, Ts.filter((function(ss) {
                  var Qs, fs, Ts = Ks in ss.props ? ss.props[Ks] : null === (Qs = ss.type.defaultProps) || void 0 === Qs ? void 0 : Qs[Ks],
                    ws = "hide" in ss.props ? ss.props.hide : null === (fs = ss.type.defaultProps) || void 0 === fs ? void 0 : fs.hide;
                  return Ts === ks && (Cs || !ws)
                })), es, ws, Hs);
                ms && (hs = ms)
              }!Os || "number" !== ys && "auto" === cs || (ts = (0, Ls.H)(rs, es, "category"))
            } else hs = Os ? vs()(0, us) : ls && ls[ks] && ls[ks].hasStack && "number" === ys ? "expand" === Bs ? [0, 1] : (0, Ls.N)(ls[ks].stackGroups, Fs, Us) : (0, Ls.J)(rs, Ts.filter((function(ss) {
              var Qs = Ks in ss.props ? ss.props[Ks] : ss.type.defaultProps[Ks],
                fs = "hide" in ss.props ? ss.props.hide : ss.type.defaultProps.hide;
              return Qs === ks && (Cs || !fs)
            })), ys, Hs, !0);
            if ("number" === ys) hs = tQ(as, hs, ks, ws, Gs), xs && (hs = (0, Ls.lb)(xs, hs, ns));
            else if ("category" === ys && xs) {
              var is = xs;
              hs.every((function(ss) {
                return is.indexOf(ss) >= 0
              })) && (hs = is)
            }
          }
          return kf(kf({}, Qs), {}, hf({}, ks, kf(kf({}, Ms), {}, {
            axisType: ws,
            domain: hs,
            categoricalDomain: ts,
            duplicateDomain: Zs,
            originalDomain: null !== (As = Ms.domain) && void 0 !== As ? As : Is,
            isCategorical: Os,
            layout: Hs
          })))
        }), {})
      },
      qf = function(ss, Qs) {
        var fs = Qs.axisType,
          Ts = void 0 === fs ? "xAxis" : fs,
          ws = Qs.AxisComp,
          Ds = Qs.graphicalItems,
          Ks = Qs.stackGroups,
          ls = Qs.dataStartIndex,
          Fs = Qs.dataEndIndex,
          Us = ss.children,
          as = "".concat(Ts, "Id"),
          Bs = (0, ks.f)(Us, ws),
          Os = {};
        return Bs && Bs.length ? Os = xf(ss, {
          axes: Bs,
          graphicalItems: Ds,
          axisType: Ts,
          axisIdKey: as,
          stackGroups: Ks,
          dataStartIndex: ls,
          dataEndIndex: Fs
        }) : Ds && Ds.length && (Os = function(ss, Qs) {
          var fs = Qs.graphicalItems,
            Ts = Qs.Axis,
            ws = Qs.axisType,
            Ds = Qs.axisIdKey,
            Ks = Qs.stackGroups,
            ls = Qs.dataStartIndex,
            Fs = Qs.dataEndIndex,
            Us = ss.layout,
            as = ss.children,
            Bs = rf(ss.data, {
              graphicalItems: fs,
              dataStartIndex: ls,
              dataEndIndex: Fs
            }),
            Os = Bs.length,
            As = (0, Ls.$)(Us, ws),
            Ms = -1;
          return fs.reduce((function(ss, Qs) {
            var ys, es = (void 0 !== Qs.type.defaultProps ? kf(kf({}, Qs.type.defaultProps), Qs.props) : Qs.props)[Ds],
              ns = uf("number");
            return ss[es] ? ss : (Ms++, As ? ys = vs()(0, Os) : Ks && Ks[es] && Ks[es].hasStack ? (ys = (0, Ls.N)(Ks[es].stackGroups, ls, Fs), ys = tQ(as, ys, es, ws)) : (ys = (0, Ls.lb)(ns, (0, Ls.J)(Bs, fs.filter((function(ss) {
              var Qs, fs, Ts = Ds in ss.props ? ss.props[Ds] : null === (Qs = ss.type.defaultProps) || void 0 === Qs ? void 0 : Qs[Ds],
                ws = "hide" in ss.props ? ss.props.hide : null === (fs = ss.type.defaultProps) || void 0 === fs ? void 0 : fs.hide;
              return Ts === es && !ws
            })), "number", Us), Ts.defaultProps.allowDataOverflow), ys = tQ(as, ys, es, ws)), kf(kf({}, ss), {}, hf({}, es, kf(kf({
              axisType: ws
            }, Ts.defaultProps), {}, {
              hide: !0,
              orientation: Hs()(Lf, "".concat(ws, ".").concat(Ms % 2), null),
              domain: ys,
              originalDomain: ns,
              isCategorical: As,
              layout: Us
            }))))
          }), {})
        }(ss, {
          Axis: ws,
          graphicalItems: Ds,
          axisType: Ts,
          axisIdKey: as,
          stackGroups: Ks,
          dataStartIndex: ls,
          dataEndIndex: Fs
        })), Os
      },
      mf = function(ss) {
        var Qs = ss.children,
          fs = ss.defaultShowTooltip,
          Ts = (0, ks.i)(Qs, Rs),
          ws = 0,
          Ds = 0;
        return ss.data && 0 !== ss.data.length && (Ds = ss.data.length - 1), Ts && Ts.props && (Ts.props.startIndex >= 0 && (ws = Ts.props.startIndex), Ts.props.endIndex >= 0 && (Ds = Ts.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: ws,
          dataEndIndex: Ds,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(fs)
        }
      },
      Vf = function(ss) {
        return "horizontal" === ss ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === ss ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === ss ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      Ef = function(ss, Qs) {
        return "xAxis" === Qs ? ss[Qs].width : "yAxis" === Qs ? ss[Qs].height : void 0
      },
      zf = function(ss) {
        var Qs = ss.chartName,
          fs = ss.GraphicalChild,
          ws = ss.defaultTooltipEventType,
          Ks = void 0 === ws ? "axis" : ws,
          Fs = ss.validateTooltipEventTypes,
          vs = void 0 === Fs ? ["axis"] : Fs,
          Us = ss.axisComponents,
          as = ss.legendContent,
          Os = ss.formatAxisMap,
          hs = ss.defaultProps,
          Zs = function(ss, Qs) {
            var fs = Qs.graphicalItems,
              Ts = Qs.stackGroups,
              ws = Qs.offset,
              Ks = Qs.updateId,
              ls = Qs.dataStartIndex,
              Fs = Qs.dataEndIndex,
              vs = ss.barSize,
              Hs = ss.layout,
              as = ss.barGap,
              Bs = ss.barCategoryGap,
              Os = ss.maxBarSize,
              As = Vf(Hs),
              Ms = As.numericAxisName,
              es = As.cateAxisName,
              ns = function(ss) {
                return !(!ss || !ss.length) && ss.some((function(ss) {
                  var Qs = (0, ks.k)(ss && ss.type);
                  return Qs && Qs.indexOf("Bar") >= 0
                }))
              }(fs),
              Ns = [];
            return fs.forEach((function(fs, As) {
              var cs = rf(ss.data, {
                  graphicalItems: [fs],
                  dataStartIndex: ls,
                  dataEndIndex: Fs
                }),
                Gs = void 0 !== fs.type.defaultProps ? kf(kf({}, fs.type.defaultProps), fs.props) : fs.props,
                Cs = Gs.dataKey,
                hs = Gs.maxBarSize,
                Zs = Gs["".concat(Ms, "Id")],
                ds = Gs["".concat(es, "Id")],
                ts = Us.reduce((function(ss, fs) {
                  var Ts = Qs["".concat(fs.axisType, "Map")],
                    ws = Gs["".concat(fs.axisType, "Id")];
                  Ts && Ts[ws] || "zAxis" === fs.axisType || (0, ys.c)(!1);
                  var Ds = Ts[ws];
                  return kf(kf({}, ss), {}, hf(hf({}, fs.axisType, Ds), "".concat(fs.axisType, "Ticks"), (0, Ls.S)(Ds)))
                }), {}),
                rs = ts[es],
                us = ts["".concat(es, "Ticks")],
                Is = Ts && Ts[Zs] && Ts[Zs].hasStack && (0, Ls.R)(fs, Ts[Zs].stackGroups),
                ps = (0, ks.k)(fs.type).indexOf("Bar") >= 0,
                xs = (0, Ls.p)(rs, us),
                qs = [],
                ms = ns && (0, Ls.u)({
                  barSize: vs,
                  stackGroups: Ts,
                  totalSize: Ef(ts, es)
                });
              if (ps) {
                var is, Vs, Es = Ds()(hs) ? Os : hs,
                  zs = null !== (is = null !== (Vs = (0, Ls.p)(rs, us, !0)) && void 0 !== Vs ? Vs : Es) && void 0 !== is ? is : 0;
                qs = (0, Ls.q)({
                  barGap: as,
                  barCategoryGap: Bs,
                  bandSize: zs !== xs ? zs : xs,
                  sizeList: ms[ds],
                  maxBarSize: Es
                }), zs !== xs && (qs = qs.map((function(ss) {
                  return kf(kf({}, ss), {}, {
                    position: kf(kf({}, ss.position), {}, {
                      offset: ss.position.offset - zs / 2
                    })
                  })
                })))
              }
              var Ys = fs && fs.type && fs.type.getComposedData;
              Ys && Ns.push({
                props: kf(kf({}, Ys(kf(kf({}, ts), {}, {
                  displayedData: cs,
                  props: ss,
                  dataKey: Cs,
                  item: fs,
                  bandSize: xs,
                  barPosition: qs,
                  offset: ws,
                  stackedData: Is,
                  layout: Hs,
                  dataStartIndex: ls,
                  dataEndIndex: Fs
                }))), {}, hf(hf(hf({
                  key: fs.key || "item-".concat(As)
                }, Ms, ts[Ms]), es, ts[es]), "animationId", Ks)),
                childIndex: (0, ks.w)(fs, ss.children),
                item: fs
              })
            })), Ns
          },
          ts = function(ss, Ts) {
            var ws = ss.props,
              Ds = ss.dataStartIndex,
              Ks = ss.dataEndIndex,
              ls = ss.updateId;
            if (!(0, ks.B)({
                props: ws
              })) return null;
            var Fs = ws.children,
              vs = ws.layout,
              as = ws.stackOffset,
              As = ws.data,
              Ms = ws.reverseStackOrder,
              ys = Vf(vs),
              es = ys.numericAxisName,
              ns = ys.cateAxisName,
              Ns = (0, ks.f)(Fs, fs),
              Gs = (0, Ls.P)(As, Ns, "".concat(es, "Id"), "".concat(ns, "Id"), as, Ms),
              Cs = Us.reduce((function(ss, Qs) {
                var fs = "".concat(Qs.axisType, "Map");
                return kf(kf({}, ss), {}, hf({}, fs, qf(ws, kf(kf({}, Qs), {}, {
                  graphicalItems: Ns,
                  stackGroups: Qs.axisType === es && Gs,
                  dataStartIndex: Ds,
                  dataEndIndex: Ks
                }))))
              }), {}),
              hs = function(ss, Qs) {
                var fs = ss.props,
                  Ts = ss.graphicalItems,
                  ws = ss.xAxisMap,
                  Ds = void 0 === ws ? {} : ws,
                  Ks = ss.yAxisMap,
                  ls = void 0 === Ks ? {} : Ks,
                  Fs = fs.width,
                  vs = fs.height,
                  Us = fs.children,
                  as = fs.margin || {},
                  Bs = (0, ks.i)(Us, Rs),
                  Os = (0, ks.i)(Us, cs.c),
                  As = Object.keys(ls).reduce((function(ss, Qs) {
                    var fs = ls[Qs],
                      Ts = fs.orientation;
                    return fs.mirror || fs.hide ? ss : kf(kf({}, ss), {}, hf({}, Ts, ss[Ts] + fs.width))
                  }), {
                    left: as.left || 0,
                    right: as.right || 0
                  }),
                  Ms = Object.keys(Ds).reduce((function(ss, Qs) {
                    var fs = Ds[Qs],
                      Ts = fs.orientation;
                    return fs.mirror || fs.hide ? ss : kf(kf({}, ss), {}, hf({}, Ts, Hs()(ss, "".concat(Ts)) + fs.height))
                  }), {
                    top: as.top || 0,
                    bottom: as.bottom || 0
                  }),
                  ys = kf(kf({}, Ms), As),
                  es = ys.bottom;
                Bs && (ys.bottom += Bs.props.height || Rs.defaultProps.height), Os && Qs && (ys = (0, Ls.b)(ys, Ts, fs, Qs));
                var ns = Fs - ys.left - ys.right,
                  Ns = vs - ys.top - ys.bottom;
                return kf(kf({
                  brushBottom: es
                }, ys), {}, {
                  width: Math.max(ns, 0),
                  height: Math.max(Ns, 0)
                })
              }(kf(kf({}, Cs), {}, {
                props: ws,
                graphicalItems: Ns
              }), null === Ts || void 0 === Ts ? void 0 : Ts.legendBBox);
            Object.keys(Cs).forEach((function(ss) {
              Cs[ss] = Os(ws, Cs[ss], hs, ss.replace("Map", ""), Qs)
            }));
            var ts = function(ss) {
                var Qs = (0, ds.g)(ss),
                  fs = (0, Ls.S)(Qs, !1, !0);
                return {
                  tooltipTicks: fs,
                  orderedTooltipTicks: Bs()(fs, (function(ss) {
                    return ss.coordinate
                  })),
                  tooltipAxis: Qs,
                  tooltipAxisBandSize: (0, Ls.p)(Qs, fs)
                }
              }(Cs["".concat(ns, "Map")]),
              rs = Zs(ws, kf(kf({}, Cs), {}, {
                dataStartIndex: Ds,
                dataEndIndex: Ks,
                updateId: ls,
                graphicalItems: Ns,
                stackGroups: Gs,
                offset: hs
              }));
            return kf(kf({
              formattedGraphicalItems: rs,
              graphicalItems: Ns,
              offset: hs,
              stackGroups: Gs
            }, ts), Cs)
          },
          rs = function(ss) {
            function fs(ss) {
              var ws, Ks, Fs;
              return function(ss, Qs) {
                if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
              }(this, fs), hf(Fs = Mf(this, fs, [ss]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), hf(Fs, "accessibilityManager", new EQ), hf(Fs, "handleLegendBBoxUpdate", (function(ss) {
                if (ss) {
                  var Qs = Fs.state,
                    fs = Qs.dataStartIndex,
                    Ts = Qs.dataEndIndex,
                    ws = Qs.updateId;
                  Fs.setState(kf({
                    legendBBox: ss
                  }, ts({
                    props: Fs.props,
                    dataStartIndex: fs,
                    dataEndIndex: Ts,
                    updateId: ws
                  }, kf(kf({}, Fs.state), {}, {
                    legendBBox: ss
                  }))))
                }
              })), hf(Fs, "handleReceiveSyncEvent", (function(ss, Qs, fs) {
                if (Fs.props.syncId === ss) {
                  if (fs === Fs.eventEmitterSymbol && "function" !== typeof Fs.props.syncMethod) return;
                  Fs.applySyncEvent(Qs)
                }
              })), hf(Fs, "handleBrushChange", (function(ss) {
                var Qs = ss.startIndex,
                  fs = ss.endIndex;
                if (Qs !== Fs.state.dataStartIndex || fs !== Fs.state.dataEndIndex) {
                  var Ts = Fs.state.updateId;
                  Fs.setState((function() {
                    return kf({
                      dataStartIndex: Qs,
                      dataEndIndex: fs
                    }, ts({
                      props: Fs.props,
                      dataStartIndex: Qs,
                      dataEndIndex: fs,
                      updateId: Ts
                    }, Fs.state))
                  })), Fs.triggerSyncEvent({
                    dataStartIndex: Qs,
                    dataEndIndex: fs
                  })
                }
              })), hf(Fs, "handleMouseEnter", (function(ss) {
                var Qs = Fs.getMouseInfo(ss);
                if (Qs) {
                  var fs = kf(kf({}, Qs), {}, {
                    isTooltipActive: !0
                  });
                  Fs.setState(fs), Fs.triggerSyncEvent(fs);
                  var Ts = Fs.props.onMouseEnter;
                  ls()(Ts) && Ts(fs, ss)
                }
              })), hf(Fs, "triggeredAfterMouseMove", (function(ss) {
                var Qs = Fs.getMouseInfo(ss),
                  fs = Qs ? kf(kf({}, Qs), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Fs.setState(fs), Fs.triggerSyncEvent(fs);
                var Ts = Fs.props.onMouseMove;
                ls()(Ts) && Ts(fs, ss)
              })), hf(Fs, "handleItemMouseEnter", (function(ss) {
                Fs.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: ss,
                    activePayload: ss.tooltipPayload,
                    activeCoordinate: ss.tooltipPosition || {
                      x: ss.cx,
                      y: ss.cy
                    }
                  }
                }))
              })), hf(Fs, "handleItemMouseLeave", (function() {
                Fs.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), hf(Fs, "handleMouseMove", (function(ss) {
                ss.persist(), Fs.throttleTriggeredAfterMouseMove(ss)
              })), hf(Fs, "handleMouseLeave", (function(ss) {
                Fs.throttleTriggeredAfterMouseMove.cancel();
                var Qs = {
                  isTooltipActive: !1
                };
                Fs.setState(Qs), Fs.triggerSyncEvent(Qs);
                var fs = Fs.props.onMouseLeave;
                ls()(fs) && fs(Qs, ss)
              })), hf(Fs, "handleOuterEvent", (function(ss) {
                var Qs, fs = (0, ks.m)(ss),
                  Ts = Hs()(Fs.props, "".concat(fs));
                fs && ls()(Ts) && Ts(null !== (Qs = /.*touch.*/i.test(fs) ? Fs.getMouseInfo(ss.changedTouches[0]) : Fs.getMouseInfo(ss)) && void 0 !== Qs ? Qs : {}, ss)
              })), hf(Fs, "handleClick", (function(ss) {
                var Qs = Fs.getMouseInfo(ss);
                if (Qs) {
                  var fs = kf(kf({}, Qs), {}, {
                    isTooltipActive: !0
                  });
                  Fs.setState(fs), Fs.triggerSyncEvent(fs);
                  var Ts = Fs.props.onClick;
                  ls()(Ts) && Ts(fs, ss)
                }
              })), hf(Fs, "handleMouseDown", (function(ss) {
                var Qs = Fs.props.onMouseDown;
                ls()(Qs) && Qs(Fs.getMouseInfo(ss), ss)
              })), hf(Fs, "handleMouseUp", (function(ss) {
                var Qs = Fs.props.onMouseUp;
                ls()(Qs) && Qs(Fs.getMouseInfo(ss), ss)
              })), hf(Fs, "handleTouchMove", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && Fs.throttleTriggeredAfterMouseMove(ss.changedTouches[0])
              })), hf(Fs, "handleTouchStart", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && Fs.handleMouseDown(ss.changedTouches[0])
              })), hf(Fs, "handleTouchEnd", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && Fs.handleMouseUp(ss.changedTouches[0])
              })), hf(Fs, "handleDoubleClick", (function(ss) {
                var Qs = Fs.props.onDoubleClick;
                ls()(Qs) && Qs(Fs.getMouseInfo(ss), ss)
              })), hf(Fs, "handleContextMenu", (function(ss) {
                var Qs = Fs.props.onContextMenu;
                ls()(Qs) && Qs(Fs.getMouseInfo(ss), ss)
              })), hf(Fs, "triggerSyncEvent", (function(ss) {
                void 0 !== Fs.props.syncId && IQ.emit(pQ, Fs.props.syncId, ss, Fs.eventEmitterSymbol)
              })), hf(Fs, "applySyncEvent", (function(ss) {
                var Qs = Fs.props,
                  fs = Qs.layout,
                  Ts = Qs.syncMethod,
                  ws = Fs.state.updateId,
                  Ds = ss.dataStartIndex,
                  Ks = ss.dataEndIndex;
                if (void 0 !== ss.dataStartIndex || void 0 !== ss.dataEndIndex) Fs.setState(kf({
                  dataStartIndex: Ds,
                  dataEndIndex: Ks
                }, ts({
                  props: Fs.props,
                  dataStartIndex: Ds,
                  dataEndIndex: Ks,
                  updateId: ws
                }, Fs.state)));
                else if (void 0 !== ss.activeTooltipIndex) {
                  var ls = ss.chartX,
                    vs = ss.chartY,
                    Us = ss.activeTooltipIndex,
                    Hs = Fs.state,
                    as = Hs.offset,
                    Bs = Hs.tooltipTicks;
                  if (!as) return;
                  if ("function" === typeof Ts) Us = Ts(Bs, ss);
                  else if ("value" === Ts) {
                    Us = -1;
                    for (var Os = 0; Os < Bs.length; Os++)
                      if (Bs[Os].value === ss.activeLabel) {
                        Us = Os;
                        break
                      }
                  }
                  var As = kf(kf({}, as), {}, {
                      x: as.left,
                      y: as.top
                    }),
                    Ms = Math.min(ls, As.x + As.width),
                    ys = Math.min(vs, As.y + As.height),
                    es = Bs[Us] && Bs[Us].value,
                    ns = If(Fs.state, Fs.props.data, Us),
                    Ns = Bs[Us] ? {
                      x: "horizontal" === fs ? Bs[Us].coordinate : Ms,
                      y: "horizontal" === fs ? ys : Bs[Us].coordinate
                    } : tf;
                  Fs.setState(kf(kf({}, ss), {}, {
                    activeLabel: es,
                    activeCoordinate: Ns,
                    activePayload: ns,
                    activeTooltipIndex: Us
                  }))
                } else Fs.setState(ss)
              })), hf(Fs, "renderCursor", (function(ss) {
                var fs, ws = Fs.state,
                  Ds = ws.isTooltipActive,
                  Ks = ws.activeCoordinate,
                  ls = ws.activePayload,
                  vs = ws.offset,
                  Us = ws.activeTooltipIndex,
                  Hs = ws.tooltipAxisBandSize,
                  as = Fs.getTooltipEventType(),
                  Bs = null !== (fs = ss.props.active) && void 0 !== fs ? fs : Ds,
                  Os = Fs.props.layout,
                  As = ss.key || "_recharts-cursor";
                return Ts.createElement(lf, {
                  key: As,
                  activeCoordinate: Ks,
                  activePayload: ls,
                  activeTooltipIndex: Us,
                  chartName: Qs,
                  element: ss,
                  isActive: Bs,
                  layout: Os,
                  offset: vs,
                  tooltipAxisBandSize: Hs,
                  tooltipEventType: as
                })
              })), hf(Fs, "renderPolarAxis", (function(ss, Qs, fs) {
                var ws = Hs()(ss, "type.axisType"),
                  Ds = Hs()(Fs.state, "".concat(ws, "Map")),
                  Ks = ss.type.defaultProps,
                  ls = void 0 !== Ks ? kf(kf({}, Ks), ss.props) : ss.props,
                  vs = Ds && Ds[ls["".concat(ws, "Id")]];
                return (0, Ts.cloneElement)(ss, kf(kf({}, vs), {}, {
                  className: (0, Ms.d)(ws, vs.className),
                  key: ss.key || "".concat(Qs, "-").concat(fs),
                  ticks: (0, Ls.S)(vs, !0)
                }))
              })), hf(Fs, "renderPolarGrid", (function(ss) {
                var Qs = ss.props,
                  fs = Qs.radialLines,
                  ws = Qs.polarAngles,
                  Ds = Qs.polarRadius,
                  Ks = Fs.state,
                  ls = Ks.radiusAxisMap,
                  vs = Ks.angleAxisMap,
                  Us = (0, ds.g)(ls),
                  Hs = (0, ds.g)(vs),
                  as = Hs.cx,
                  Bs = Hs.cy,
                  Os = Hs.innerRadius,
                  As = Hs.outerRadius;
                return (0, Ts.cloneElement)(ss, {
                  polarAngles: Array.isArray(ws) ? ws : (0, Ls.S)(Hs, !0).map((function(ss) {
                    return ss.coordinate
                  })),
                  polarRadius: Array.isArray(Ds) ? Ds : (0, Ls.S)(Us, !0).map((function(ss) {
                    return ss.coordinate
                  })),
                  cx: as,
                  cy: Bs,
                  innerRadius: Os,
                  outerRadius: As,
                  key: ss.key || "polar-grid",
                  radialLines: fs
                })
              })), hf(Fs, "renderLegend", (function() {
                var ss = Fs.state.formattedGraphicalItems,
                  Qs = Fs.props,
                  fs = Qs.children,
                  ws = Qs.width,
                  Ds = Qs.height,
                  Ks = Fs.props.margin || {},
                  ls = ws - (Ks.left || 0) - (Ks.right || 0),
                  vs = (0, os.e)({
                    children: fs,
                    formattedGraphicalItems: ss,
                    legendWidth: ls,
                    legendContent: as
                  });
                if (!vs) return null;
                var Us = vs.item,
                  Hs = Of(vs, vf);
                return (0, Ts.cloneElement)(Us, kf(kf({}, Hs), {}, {
                  chartWidth: ws,
                  chartHeight: Ds,
                  margin: Ks,
                  onBBoxUpdate: Fs.handleLegendBBoxUpdate
                }))
              })), hf(Fs, "renderTooltip", (function() {
                var ss, Qs = Fs.props,
                  fs = Qs.children,
                  ws = Qs.accessibilityLayer,
                  Ds = (0, ks.i)(fs, Ns.e);
                if (!Ds) return null;
                var Ks = Fs.state,
                  ls = Ks.isTooltipActive,
                  vs = Ks.activeCoordinate,
                  Us = Ks.activePayload,
                  Hs = Ks.activeLabel,
                  as = Ks.offset,
                  Bs = null !== (ss = Ds.props.active) && void 0 !== ss ? ss : ls;
                return (0, Ts.cloneElement)(Ds, {
                  viewBox: kf(kf({}, as), {}, {
                    x: as.left,
                    y: as.top
                  }),
                  active: Bs,
                  label: Hs,
                  payload: Bs ? Us : [],
                  coordinate: vs,
                  accessibilityLayer: ws
                })
              })), hf(Fs, "renderBrush", (function(ss) {
                var Qs = Fs.props,
                  fs = Qs.margin,
                  ws = Qs.data,
                  Ds = Fs.state,
                  Ks = Ds.offset,
                  ls = Ds.dataStartIndex,
                  vs = Ds.dataEndIndex,
                  Us = Ds.updateId;
                return (0, Ts.cloneElement)(ss, {
                  key: ss.key || "_recharts-brush",
                  onChange: (0, Ls.l)(Fs.handleBrushChange, ss.props.onChange),
                  data: ws,
                  x: (0, ds.B)(ss.props.x) ? ss.props.x : Ks.left,
                  y: (0, ds.B)(ss.props.y) ? ss.props.y : Ks.top + Ks.height + Ks.brushBottom - (fs.bottom || 0),
                  width: (0, ds.B)(ss.props.width) ? ss.props.width : Ks.width,
                  startIndex: ls,
                  endIndex: vs,
                  updateId: "brush-".concat(Us)
                })
              })), hf(Fs, "renderReferenceElement", (function(ss, Qs, fs) {
                if (!ss) return null;
                var ws = Fs.clipPathId,
                  Ds = Fs.state,
                  Ks = Ds.xAxisMap,
                  ls = Ds.yAxisMap,
                  vs = Ds.offset,
                  Us = ss.type.defaultProps || {},
                  Hs = ss.props,
                  as = Hs.xAxisId,
                  Bs = void 0 === as ? Us.xAxisId : as,
                  Os = Hs.yAxisId,
                  As = void 0 === Os ? Us.yAxisId : Os;
                return (0, Ts.cloneElement)(ss, {
                  key: ss.key || "".concat(Qs, "-").concat(fs),
                  xAxis: Ks[Bs],
                  yAxis: ls[As],
                  viewBox: {
                    x: vs.left,
                    y: vs.top,
                    width: vs.width,
                    height: vs.height
                  },
                  clipPathId: ws
                })
              })), hf(Fs, "renderActivePoints", (function(ss) {
                var Qs = ss.item,
                  Ts = ss.activePoint,
                  ws = ss.basePoint,
                  Ds = ss.childIndex,
                  Ks = ss.isRange,
                  ls = [],
                  Fs = Qs.props.key,
                  vs = void 0 !== Qs.item.type.defaultProps ? kf(kf({}, Qs.item.type.defaultProps), Qs.item.props) : Qs.item.props,
                  Us = vs.activeDot,
                  Hs = kf(kf({
                    index: Ds,
                    dataKey: vs.dataKey,
                    cx: Ts.x,
                    cy: Ts.y,
                    r: 4,
                    fill: (0, Ls.O)(Qs.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: Ts.payload,
                    value: Ts.value
                  }, (0, ks.b)(Us, !1)), (0, xQ.l)(Us));
                return ls.push(fs.renderActiveDot(Us, Hs, "".concat(Fs, "-activePoint-").concat(Ds))), ws ? ls.push(fs.renderActiveDot(Us, kf(kf({}, Hs), {}, {
                  cx: ws.x,
                  cy: ws.y
                }), "".concat(Fs, "-basePoint-").concat(Ds))) : Ks && ls.push(null), ls
              })), hf(Fs, "renderGraphicChild", (function(ss, Qs, fs) {
                var ws = Fs.filterFormatItem(ss, Qs, fs);
                if (!ws) return null;
                var Ks = Fs.getTooltipEventType(),
                  ls = Fs.state,
                  vs = ls.isTooltipActive,
                  Us = ls.tooltipAxis,
                  Hs = ls.activeTooltipIndex,
                  as = ls.activeLabel,
                  Bs = Fs.props.children,
                  Os = (0, ks.i)(Bs, Ns.e),
                  As = ws.props,
                  Ms = As.points,
                  ys = As.isRange,
                  es = As.baseLine,
                  ns = void 0 !== ws.item.type.defaultProps ? kf(kf({}, ws.item.type.defaultProps), ws.item.props) : ws.item.props,
                  cs = ns.activeDot,
                  Gs = ns.hide,
                  Cs = ns.activeBar,
                  hs = ns.activeShape,
                  Zs = Boolean(!Gs && vs && Os && (cs || Cs || hs)),
                  ts = {};
                "axis" !== Ks && Os && "click" === Os.props.trigger ? ts = {
                  onClick: (0, Ls.l)(Fs.handleItemMouseEnter, ss.props.onClick)
                } : "axis" !== Ks && (ts = {
                  onMouseLeave: (0, Ls.l)(Fs.handleItemMouseLeave, ss.props.onMouseLeave),
                  onMouseEnter: (0, Ls.l)(Fs.handleItemMouseEnter, ss.props.onMouseEnter)
                });
                var rs = (0, Ts.cloneElement)(ss, kf(kf({}, ws.props), ts));
                if (Zs) {
                  if (!(Hs >= 0)) {
                    var us, Is = (null !== (us = Fs.getItemByXY(Fs.state.activeCoordinate)) && void 0 !== us ? us : {
                        graphicalItem: rs
                      }).graphicalItem,
                      ps = Is.item,
                      xs = void 0 === ps ? ss : ps,
                      qs = Is.childIndex,
                      ms = kf(kf(kf({}, ws.props), ts), {}, {
                        activeIndex: qs
                      });
                    return [(0, Ts.cloneElement)(xs, ms), null, null]
                  }
                  var is, Vs;
                  if (Us.dataKey && !Us.allowDuplicatedCategory) {
                    var Es = "function" === typeof Us.dataKey ? function(ss) {
                      return "function" === typeof Us.dataKey ? Us.dataKey(ss.payload) : null
                    } : "payload.".concat(Us.dataKey.toString());
                    is = (0, ds.e)(Ms, Es, as), Vs = ys && es && (0, ds.e)(es, Es, as)
                  } else is = null === Ms || void 0 === Ms ? void 0 : Ms[Hs], Vs = ys && es && es[Hs];
                  if (hs || Cs) {
                    var zs = void 0 !== ss.props.activeIndex ? ss.props.activeIndex : Hs;
                    return [(0, Ts.cloneElement)(ss, kf(kf(kf({}, ws.props), ts), {}, {
                      activeIndex: zs
                    })), null, null]
                  }
                  if (!Ds()(is)) return [rs].concat(Nf(Fs.renderActivePoints({
                    item: ws,
                    activePoint: is,
                    basePoint: Vs,
                    childIndex: Hs,
                    isRange: ys
                  })))
                }
                return ys ? [rs, null, null] : [rs, null]
              })), hf(Fs, "renderCustomized", (function(ss, Qs, fs) {
                return (0, Ts.cloneElement)(ss, kf(kf({
                  key: "recharts-customized-".concat(fs)
                }, Fs.props), Fs.state))
              })), hf(Fs, "renderMap", {
                CartesianGrid: {
                  handler: Jf,
                  once: !0
                },
                ReferenceArea: {
                  handler: Fs.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Jf
                },
                ReferenceDot: {
                  handler: Fs.renderReferenceElement
                },
                XAxis: {
                  handler: Jf
                },
                YAxis: {
                  handler: Jf
                },
                Brush: {
                  handler: Fs.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Fs.renderGraphicChild
                },
                Line: {
                  handler: Fs.renderGraphicChild
                },
                Area: {
                  handler: Fs.renderGraphicChild
                },
                Radar: {
                  handler: Fs.renderGraphicChild
                },
                RadialBar: {
                  handler: Fs.renderGraphicChild
                },
                Scatter: {
                  handler: Fs.renderGraphicChild
                },
                Pie: {
                  handler: Fs.renderGraphicChild
                },
                Funnel: {
                  handler: Fs.renderGraphicChild
                },
                Tooltip: {
                  handler: Fs.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Fs.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Fs.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Fs.renderPolarAxis
                },
                Customized: {
                  handler: Fs.renderCustomized
                }
              }), Fs.clipPathId = "".concat(null !== (ws = ss.id) && void 0 !== ws ? ws : (0, ds.K)("recharts"), "-clip"), Fs.throttleTriggeredAfterMouseMove = As()(Fs.triggeredAfterMouseMove, null !== (Ks = ss.throttleDelay) && void 0 !== Ks ? Ks : 1e3 / 60), Fs.state = {}, Fs
            }
            return function(ss, Qs) {
              if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
              ss.prototype = Object.create(Qs && Qs.prototype, {
                constructor: {
                  value: ss,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ss, "prototype", {
                writable: !1
              }), Qs && nf(ss, Qs)
            }(fs, ss), ws = fs, Fs = [{
              key: "componentDidMount",
              value: function() {
                var ss, Qs;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ss = this.props.margin.left) && void 0 !== ss ? ss : 0,
                    top: null !== (Qs = this.props.margin.top) && void 0 !== Qs ? Qs : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var ss = this.props,
                  Qs = ss.children,
                  fs = ss.data,
                  Ts = ss.height,
                  ws = ss.layout,
                  Ds = (0, ks.i)(Qs, Ns.e);
                if (Ds) {
                  var Ks = Ds.props.defaultIndex;
                  if (!("number" !== typeof Ks || Ks < 0 || Ks > this.state.tooltipTicks.length - 1)) {
                    var ls = this.state.tooltipTicks[Ks] && this.state.tooltipTicks[Ks].value,
                      Fs = If(this.state, fs, Ks, ls),
                      vs = this.state.tooltipTicks[Ks].coordinate,
                      Us = (this.state.offset.top + Ts) / 2,
                      Hs = "horizontal" === ws ? {
                        x: vs,
                        y: Us
                      } : {
                        y: vs,
                        x: Us
                      },
                      as = this.state.formattedGraphicalItems.find((function(ss) {
                        return "Scatter" === ss.item.type.name
                      }));
                    as && (Hs = kf(kf({}, Hs), as.props.points[Ks].tooltipPosition), Fs = as.props.points[Ks].tooltipPayload);
                    var Bs = {
                      activeTooltipIndex: Ks,
                      isTooltipActive: !0,
                      activeLabel: ls,
                      activePayload: Fs,
                      activeCoordinate: Hs
                    };
                    this.setState(Bs), this.renderCursor(Ds), this.accessibilityManager.setIndex(Ks)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ss, Qs) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== Qs.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ss.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ss.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (fs = this.props.margin.left) && void 0 !== fs ? fs : 0,
                    top: null !== (Ts = this.props.margin.top) && void 0 !== Ts ? Ts : 0
                  }
                }), null) : null;
                var fs, Ts
              }
            }, {
              key: "componentDidUpdate",
              value: function(ss) {
                (0, ks.s)([(0, ks.i)(ss.children, Ns.e)], [(0, ks.i)(this.props.children, Ns.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ss = (0, ks.i)(this.props.children, Ns.e);
                if (ss && "boolean" === typeof ss.props.shared) {
                  var Qs = ss.props.shared ? "axis" : "item";
                  return vs.indexOf(Qs) >= 0 ? Qs : Ks
                }
                return Ks
              }
            }, {
              key: "getMouseInfo",
              value: function(ss) {
                if (!this.container) return null;
                var Qs = this.container,
                  fs = Qs.getBoundingClientRect(),
                  Ts = (0, Ps.b)(fs),
                  ws = {
                    chartX: Math.round(ss.pageX - Ts.left),
                    chartY: Math.round(ss.pageY - Ts.top)
                  },
                  Ds = fs.width / Qs.offsetWidth || 1,
                  Ks = this.inRange(ws.chartX, ws.chartY, Ds);
                if (!Ks) return null;
                var ls = this.state,
                  Fs = ls.xAxisMap,
                  vs = ls.yAxisMap,
                  Us = this.getTooltipEventType(),
                  Hs = pf(this.state, this.props.data, this.props.layout, Ks);
                if ("axis" !== Us && Fs && vs) {
                  var as = (0, ds.g)(Fs).scale,
                    Bs = (0, ds.g)(vs).scale,
                    Os = as && as.invert ? as.invert(ws.chartX) : null,
                    As = Bs && Bs.invert ? Bs.invert(ws.chartY) : null;
                  return kf(kf({}, ws), {}, {
                    xValue: Os,
                    yValue: As
                  }, Hs)
                }
                return Hs ? kf(kf({}, ws), Hs) : null
              }
            }, {
              key: "inRange",
              value: function(ss, Qs) {
                var fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  Ts = this.props.layout,
                  ws = ss / fs,
                  Ds = Qs / fs;
                if ("horizontal" === Ts || "vertical" === Ts) {
                  var Ks = this.state.offset;
                  return ws >= Ks.left && ws <= Ks.left + Ks.width && Ds >= Ks.top && Ds <= Ks.top + Ks.height ? {
                    x: ws,
                    y: Ds
                  } : null
                }
                var ls = this.state,
                  Fs = ls.angleAxisMap,
                  vs = ls.radiusAxisMap;
                if (Fs && vs) {
                  var Us = (0, ds.g)(Fs);
                  return (0, JQ.d)({
                    x: ws,
                    y: Ds
                  }, Us)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ss = this.props.children,
                  Qs = this.getTooltipEventType(),
                  fs = (0, ks.i)(ss, Ns.e),
                  Ts = {};
                return fs && "axis" === Qs && (Ts = "click" === fs.props.trigger ? {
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
                }), kf(kf({}, (0, xQ.l)(this.props, this.handleOuterEvent)), Ts)
              }
            }, {
              key: "addListener",
              value: function() {
                IQ.on(pQ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                IQ.removeListener(pQ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ss, Qs, fs) {
                for (var Ts = this.state.formattedGraphicalItems, ws = 0, Ds = Ts.length; ws < Ds; ws++) {
                  var Ks = Ts[ws];
                  if (Ks.item === ss || Ks.props.key === ss.key || Qs === (0, ks.k)(Ks.item.type) && fs === Ks.childIndex) return Ks
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ss = this.clipPathId,
                  Qs = this.state.offset,
                  fs = Qs.left,
                  ws = Qs.top,
                  Ds = Qs.height,
                  Ks = Qs.width;
                return Ts.createElement("defs", null, Ts.createElement("clipPath", {
                  id: ss
                }, Ts.createElement("rect", {
                  x: fs,
                  y: ws,
                  height: Ds,
                  width: Ks
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ss = this.state.xAxisMap;
                return ss ? Object.entries(ss).reduce((function(ss, Qs) {
                  var fs = Bf(Qs, 2),
                    Ts = fs[0],
                    ws = fs[1];
                  return kf(kf({}, ss), {}, hf({}, Ts, ws.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ss = this.state.yAxisMap;
                return ss ? Object.entries(ss).reduce((function(ss, Qs) {
                  var fs = Bf(Qs, 2),
                    Ts = fs[0],
                    ws = fs[1];
                  return kf(kf({}, ss), {}, hf({}, Ts, ws.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ss) {
                var Qs;
                return null === (Qs = this.state.xAxisMap) || void 0 === Qs || null === (Qs = Qs[ss]) || void 0 === Qs ? void 0 : Qs.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ss) {
                var Qs;
                return null === (Qs = this.state.yAxisMap) || void 0 === Qs || null === (Qs = Qs[ss]) || void 0 === Qs ? void 0 : Qs.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ss) {
                var Qs = this.state,
                  fs = Qs.formattedGraphicalItems,
                  Ts = Qs.activeItem;
                if (fs && fs.length)
                  for (var ws = 0, Ds = fs.length; ws < Ds; ws++) {
                    var Ks = fs[ws],
                      ls = Ks.props,
                      Fs = Ks.item,
                      vs = void 0 !== Fs.type.defaultProps ? kf(kf({}, Fs.type.defaultProps), Fs.props) : Fs.props,
                      Us = (0, ks.k)(Fs.type);
                    if ("Bar" === Us) {
                      var Hs = (ls.data || []).find((function(Qs) {
                        return (0, Cs.e)(ss, Qs)
                      }));
                      if (Hs) return {
                        graphicalItem: Ks,
                        payload: Hs
                      }
                    } else if ("RadialBar" === Us) {
                      var as = (ls.data || []).find((function(Qs) {
                        return (0, JQ.d)(ss, Qs)
                      }));
                      if (as) return {
                        graphicalItem: Ks,
                        payload: as
                      }
                    } else if ((0, zQ.k)(Ks, Ts) || (0, zQ.l)(Ks, Ts) || (0, zQ.n)(Ks, Ts)) {
                      var Bs = (0, zQ.i)({
                          graphicalItem: Ks,
                          activeTooltipItem: Ts,
                          itemData: vs.data
                        }),
                        Os = void 0 === vs.activeIndex ? Bs : vs.activeIndex;
                      return {
                        graphicalItem: kf(kf({}, Ks), {}, {
                          childIndex: Os
                        }),
                        payload: (0, zQ.n)(Ks, Ts) ? vs.data[Bs] : Ks.props.data[Bs]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ss = this;
                if (!(0, ks.B)(this)) return null;
                var Qs, fs, ws = this.props,
                  Ds = ws.children,
                  Ks = ws.className,
                  ls = ws.width,
                  Fs = ws.height,
                  vs = ws.style,
                  Us = ws.compact,
                  Hs = ws.title,
                  as = ws.desc,
                  Bs = Of(ws, Uf),
                  Os = (0, ks.b)(Bs, !1);
                if (Us) return Ts.createElement(Ff.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Ts.createElement(es.e, af({}, Os, {
                  width: ls,
                  height: Fs,
                  title: Hs,
                  desc: as
                }), this.renderClipPath(), (0, ks.x)(Ds, this.renderMap)));
                this.props.accessibilityLayer && (Os.tabIndex = null !== (Qs = this.props.tabIndex) && void 0 !== Qs ? Qs : 0, Os.role = null !== (fs = this.props.role) && void 0 !== fs ? fs : "application", Os.onKeyDown = function(Qs) {
                  ss.accessibilityManager.keyboardEvent(Qs)
                }, Os.onFocus = function() {
                  ss.accessibilityManager.focus()
                });
                var As = this.parseEventsOfWrapper();
                return Ts.createElement(Ff.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Ts.createElement("div", af({
                  className: (0, Ms.d)("recharts-wrapper", Ks),
                  style: kf({
                    position: "relative",
                    cursor: "default",
                    width: ls,
                    height: Fs
                  }, vs)
                }, As, {
                  ref: function(Qs) {
                    ss.container = Qs
                  }
                }), Ts.createElement(es.e, af({}, Os, {
                  width: ls,
                  height: Fs,
                  title: Hs,
                  desc: as,
                  style: df
                }), this.renderClipPath(), (0, ks.x)(Ds, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Fs && Af(ws.prototype, Fs), Us && Af(ws, Us), Object.defineProperty(ws, "prototype", {
              writable: !1
            }), ws;
            var ws, Fs, Us
          }(Ts.Component);
        hf(rs, "displayName", Qs), hf(rs, "defaultProps", kf({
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
        }, hs)), hf(rs, "getDerivedStateFromProps", (function(ss, Qs) {
          var fs = ss.dataKey,
            Ts = ss.data,
            ws = ss.children,
            Ks = ss.width,
            ls = ss.height,
            Fs = ss.layout,
            vs = ss.stackOffset,
            Us = ss.margin,
            Hs = Qs.dataStartIndex,
            as = Qs.dataEndIndex;
          if (void 0 === Qs.updateId) {
            var Bs = mf(ss);
            return kf(kf(kf({}, Bs), {}, {
              updateId: 0
            }, ts(kf(kf({
              props: ss
            }, Bs), {}, {
              updateId: 0
            }), Qs)), {}, {
              prevDataKey: fs,
              prevData: Ts,
              prevWidth: Ks,
              prevHeight: ls,
              prevLayout: Fs,
              prevStackOffset: vs,
              prevMargin: Us,
              prevChildren: ws
            })
          }
          if (fs !== Qs.prevDataKey || Ts !== Qs.prevData || Ks !== Qs.prevWidth || ls !== Qs.prevHeight || Fs !== Qs.prevLayout || vs !== Qs.prevStackOffset || !(0, rQ.d)(Us, Qs.prevMargin)) {
            var Os = mf(ss),
              As = {
                chartX: Qs.chartX,
                chartY: Qs.chartY,
                isTooltipActive: Qs.isTooltipActive
              },
              Ms = kf(kf({}, pf(Qs, Ts, Fs)), {}, {
                updateId: Qs.updateId + 1
              }),
              ys = kf(kf(kf({}, Os), As), Ms);
            return kf(kf(kf({}, ys), ts(kf({
              props: ss
            }, ys), Qs)), {}, {
              prevDataKey: fs,
              prevData: Ts,
              prevWidth: Ks,
              prevHeight: ls,
              prevLayout: Fs,
              prevStackOffset: vs,
              prevMargin: Us,
              prevChildren: ws
            })
          }
          if (!(0, ks.s)(ws, Qs.prevChildren)) {
            var es, ns, Ns, cs, Gs = (0, ks.i)(ws, Rs),
              Cs = Gs && null !== (es = null === (ns = Gs.props) || void 0 === ns ? void 0 : ns.startIndex) && void 0 !== es ? es : Hs,
              hs = Gs && null !== (Ns = null === (cs = Gs.props) || void 0 === cs ? void 0 : cs.endIndex) && void 0 !== Ns ? Ns : as,
              Zs = Cs !== Hs || hs !== as,
              Ls = !Ds()(Ts) && !Zs ? Qs.updateId : Qs.updateId + 1;
            return kf(kf({
              updateId: Ls
            }, ts(kf(kf({
              props: ss
            }, Qs), {}, {
              updateId: Ls,
              dataStartIndex: Cs,
              dataEndIndex: hs
            }), Qs)), {}, {
              prevChildren: ws,
              dataStartIndex: Cs,
              dataEndIndex: hs
            })
          }
          return null
        })), hf(rs, "renderActiveDot", (function(ss, Qs, fs) {
          var ws;
          return ws = (0, Ts.isValidElement)(ss) ? (0, Ts.cloneElement)(ss, Qs) : ls()(ss) ? ss(Qs) : Ts.createElement(Gs.b, Qs), Ts.createElement(ns.e, {
            className: "recharts-active-dot",
            key: fs
          }, ws)
        }));
        var us = (0, Ts.forwardRef)((function(ss, Qs) {
          return Ts.createElement(rs, af({}, ss, {
            ref: Qs
          }))
        }));
        return us.displayName = rs.displayName, us
      }
  },
  7418: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    var Ts = function(ss) {
      return null
    };
    Ts.displayName = "Cell"
  },
  7356: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ts
    });
    var Ts = fs(53),
      ws = fs(6577),
      Ds = fs.n(ws),
      Ks = fs(6416),
      ls = fs.n(Ks),
      Fs = fs(6230),
      vs = fs.n(Fs),
      Us = fs(6216),
      Hs = fs(7255),
      as = fs(6590),
      Bs = fs(6307),
      Os = fs(7360);

    function As(ss) {
      return As = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, As(ss)
    }
    var Ms = ["offset"];

    function ys(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return es(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return es(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return es(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function es(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function ns(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function Ns(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function cs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ns(Object(fs), !0).forEach((function(Qs) {
          Gs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ns(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Gs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != As(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != As(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == As(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Cs() {
      return Cs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Cs.apply(this, arguments)
    }
    var ks = function(ss) {
        var Qs = ss.value,
          fs = ss.formatter,
          Ts = Ds()(ss.children) ? Qs : ss.children;
        return ls()(fs) ? fs(Ts) : Ts
      },
      hs = function(ss, Qs, fs) {
        var ws, Ks, ls = ss.position,
          Fs = ss.viewBox,
          vs = ss.offset,
          Hs = ss.className,
          as = Fs,
          As = as.cx,
          Ms = as.cy,
          ys = as.innerRadius,
          es = as.outerRadius,
          ns = as.startAngle,
          Ns = as.endAngle,
          cs = as.clockWise,
          Gs = (ys + es) / 2,
          ks = function(ss, Qs) {
            return (0, Bs.G)(Qs - ss) * Math.min(Math.abs(Qs - ss), 360)
          }(ns, Ns),
          hs = ks >= 0 ? 1 : -1;
        "insideStart" === ls ? (ws = ns + hs * vs, Ks = cs) : "insideEnd" === ls ? (ws = Ns - hs * vs, Ks = !cs) : "end" === ls && (ws = Ns + hs * vs, Ks = cs), Ks = ks <= 0 ? Ks : !Ks;
        var Zs = (0, Os.e)(As, Ms, Gs, ws),
          Ls = (0, Os.e)(As, Ms, Gs, ws + 359 * (Ks ? 1 : -1)),
          ds = "M".concat(Zs.x, ",").concat(Zs.y, "\n    A").concat(Gs, ",").concat(Gs, ",0,1,").concat(Ks ? 0 : 1, ",\n    ").concat(Ls.x, ",").concat(Ls.y),
          ts = Ds()(ss.id) ? (0, Bs.K)("recharts-radial-line-") : ss.id;
        return Ts.createElement("text", Cs({}, fs, {
          dominantBaseline: "central",
          className: (0, Us.d)("recharts-radial-bar-label", Hs)
        }), Ts.createElement("defs", null, Ts.createElement("path", {
          id: ts,
          d: ds
        })), Ts.createElement("textPath", {
          xlinkHref: "#".concat(ts)
        }, Qs))
      },
      Zs = function(ss) {
        var Qs = ss.viewBox,
          fs = ss.offset,
          Ts = ss.position,
          ws = Qs,
          Ds = ws.cx,
          Ks = ws.cy,
          ls = ws.innerRadius,
          Fs = ws.outerRadius,
          vs = (ws.startAngle + ws.endAngle) / 2;
        if ("outside" === Ts) {
          var Us = (0, Os.e)(Ds, Ks, Fs + fs, vs),
            Hs = Us.x;
          return {
            x: Hs,
            y: Us.y,
            textAnchor: Hs >= Ds ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === Ts) return {
          x: Ds,
          y: Ks,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === Ts) return {
          x: Ds,
          y: Ks,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === Ts) return {
          x: Ds,
          y: Ks,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var as = (ls + Fs) / 2,
          Bs = (0, Os.e)(Ds, Ks, as, vs);
        return {
          x: Bs.x,
          y: Bs.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Ls = function(ss) {
        var Qs = ss.viewBox,
          fs = ss.parentViewBox,
          Ts = ss.offset,
          ws = ss.position,
          Ds = Qs,
          Ks = Ds.x,
          ls = Ds.y,
          Fs = Ds.width,
          Us = Ds.height,
          Hs = Us >= 0 ? 1 : -1,
          as = Hs * Ts,
          Os = Hs > 0 ? "end" : "start",
          As = Hs > 0 ? "start" : "end",
          Ms = Fs >= 0 ? 1 : -1,
          ys = Ms * Ts,
          es = Ms > 0 ? "end" : "start",
          ns = Ms > 0 ? "start" : "end";
        if ("top" === ws) return cs(cs({}, {
          x: Ks + Fs / 2,
          y: ls - Hs * Ts,
          textAnchor: "middle",
          verticalAnchor: Os
        }), fs ? {
          height: Math.max(ls - fs.y, 0),
          width: Fs
        } : {});
        if ("bottom" === ws) return cs(cs({}, {
          x: Ks + Fs / 2,
          y: ls + Us + as,
          textAnchor: "middle",
          verticalAnchor: As
        }), fs ? {
          height: Math.max(fs.y + fs.height - (ls + Us), 0),
          width: Fs
        } : {});
        if ("left" === ws) {
          var Ns = {
            x: Ks - ys,
            y: ls + Us / 2,
            textAnchor: es,
            verticalAnchor: "middle"
          };
          return cs(cs({}, Ns), fs ? {
            width: Math.max(Ns.x - fs.x, 0),
            height: Us
          } : {})
        }
        if ("right" === ws) {
          var Gs = {
            x: Ks + Fs + ys,
            y: ls + Us / 2,
            textAnchor: ns,
            verticalAnchor: "middle"
          };
          return cs(cs({}, Gs), fs ? {
            width: Math.max(fs.x + fs.width - Gs.x, 0),
            height: Us
          } : {})
        }
        var Cs = fs ? {
          width: Fs,
          height: Us
        } : {};
        return "insideLeft" === ws ? cs({
          x: Ks + ys,
          y: ls + Us / 2,
          textAnchor: ns,
          verticalAnchor: "middle"
        }, Cs) : "insideRight" === ws ? cs({
          x: Ks + Fs - ys,
          y: ls + Us / 2,
          textAnchor: es,
          verticalAnchor: "middle"
        }, Cs) : "insideTop" === ws ? cs({
          x: Ks + Fs / 2,
          y: ls + as,
          textAnchor: "middle",
          verticalAnchor: As
        }, Cs) : "insideBottom" === ws ? cs({
          x: Ks + Fs / 2,
          y: ls + Us - as,
          textAnchor: "middle",
          verticalAnchor: Os
        }, Cs) : "insideTopLeft" === ws ? cs({
          x: Ks + ys,
          y: ls + as,
          textAnchor: ns,
          verticalAnchor: As
        }, Cs) : "insideTopRight" === ws ? cs({
          x: Ks + Fs - ys,
          y: ls + as,
          textAnchor: es,
          verticalAnchor: As
        }, Cs) : "insideBottomLeft" === ws ? cs({
          x: Ks + ys,
          y: ls + Us - as,
          textAnchor: ns,
          verticalAnchor: Os
        }, Cs) : "insideBottomRight" === ws ? cs({
          x: Ks + Fs - ys,
          y: ls + Us - as,
          textAnchor: es,
          verticalAnchor: Os
        }, Cs) : vs()(ws) && ((0, Bs.B)(ws.x) || (0, Bs.D)(ws.x)) && ((0, Bs.B)(ws.y) || (0, Bs.D)(ws.y)) ? cs({
          x: Ks + (0, Bs.l)(ws.x, Fs),
          y: ls + (0, Bs.l)(ws.y, Us),
          textAnchor: "end",
          verticalAnchor: "end"
        }, Cs) : cs({
          x: Ks + Fs / 2,
          y: ls + Us / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, Cs)
      },
      ds = function(ss) {
        return "cx" in ss && (0, Bs.B)(ss.cx)
      };

    function ts(ss) {
      var Qs, fs = ss.offset,
        ws = cs({
          offset: void 0 === fs ? 5 : fs
        }, ns(ss, Ms)),
        Ks = ws.viewBox,
        Fs = ws.position,
        vs = ws.value,
        Bs = ws.children,
        Os = ws.content,
        As = ws.className,
        ys = void 0 === As ? "" : As,
        es = ws.textBreakAll;
      if (!Ks || Ds()(vs) && Ds()(Bs) && !(0, Ts.isValidElement)(Os) && !ls()(Os)) return null;
      if ((0, Ts.isValidElement)(Os)) return (0, Ts.cloneElement)(Os, ws);
      if (ls()(Os)) {
        if (Qs = (0, Ts.createElement)(Os, ws), (0, Ts.isValidElement)(Qs)) return Qs
      } else Qs = ks(ws);
      var Ns = ds(Ks),
        Gs = (0, as.b)(ws, !0);
      if (Ns && ("insideStart" === Fs || "insideEnd" === Fs || "end" === Fs)) return hs(ws, Qs, Gs);
      var ts = Ns ? Zs(ws) : Ls(ws);
      return Ts.createElement(Hs.c, Cs({
        className: (0, Us.d)("recharts-label", ys)
      }, Gs, ts, {
        breakAll: es
      }), Qs)
    }
    ts.displayName = "Label";
    var rs = function(ss) {
      var Qs = ss.cx,
        fs = ss.cy,
        Ts = ss.angle,
        ws = ss.startAngle,
        Ds = ss.endAngle,
        Ks = ss.r,
        ls = ss.radius,
        Fs = ss.innerRadius,
        vs = ss.outerRadius,
        Us = ss.x,
        Hs = ss.y,
        as = ss.top,
        Os = ss.left,
        As = ss.width,
        Ms = ss.height,
        ys = ss.clockWise,
        es = ss.labelViewBox;
      if (es) return es;
      if ((0, Bs.B)(As) && (0, Bs.B)(Ms)) {
        if ((0, Bs.B)(Us) && (0, Bs.B)(Hs)) return {
          x: Us,
          y: Hs,
          width: As,
          height: Ms
        };
        if ((0, Bs.B)(as) && (0, Bs.B)(Os)) return {
          x: as,
          y: Os,
          width: As,
          height: Ms
        }
      }
      return (0, Bs.B)(Us) && (0, Bs.B)(Hs) ? {
        x: Us,
        y: Hs,
        width: 0,
        height: 0
      } : (0, Bs.B)(Qs) && (0, Bs.B)(fs) ? {
        cx: Qs,
        cy: fs,
        startAngle: ws || Ts || 0,
        endAngle: Ds || Ts || 0,
        innerRadius: Fs || 0,
        outerRadius: vs || ls || Ks || 0,
        clockWise: ys
      } : ss.viewBox ? ss.viewBox : {}
    };
    ts.parseViewBox = rs, ts.renderCallByParent = function(ss, Qs) {
      var fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ss || !ss.children && fs && !ss.label) return null;
      var ws = ss.children,
        Ds = rs(ss),
        Ks = (0, as.f)(ws, ts).map((function(ss, fs) {
          return (0, Ts.cloneElement)(ss, {
            viewBox: Qs || Ds,
            key: "label-".concat(fs)
          })
        }));
      if (!fs) return Ks;
      var Fs = function(ss, Qs) {
        return ss ? !0 === ss ? Ts.createElement(ts, {
          key: "label-implicit",
          viewBox: Qs
        }) : (0, Bs.x)(ss) ? Ts.createElement(ts, {
          key: "label-implicit",
          viewBox: Qs,
          value: ss
        }) : (0, Ts.isValidElement)(ss) ? ss.type === ts ? (0, Ts.cloneElement)(ss, {
          key: "label-implicit",
          viewBox: Qs
        }) : Ts.createElement(ts, {
          key: "label-implicit",
          content: ss,
          viewBox: Qs
        }) : ls()(ss) ? Ts.createElement(ts, {
          key: "label-implicit",
          content: ss,
          viewBox: Qs
        }) : vs()(ss) ? Ts.createElement(ts, Cs({
          viewBox: Qs
        }, ss, {
          key: "label-implicit"
        })) : null : null
      }(ss.label, Qs || Ds);
      return [Fs].concat(ys(Ks))
    }
  },
  7425: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ls
    });
    var Ts = fs(53),
      ws = fs(6577),
      Ds = fs.n(ws),
      Ks = fs(6230),
      ls = fs.n(Ks),
      Fs = fs(6416),
      vs = fs.n(Fs),
      Us = fs(7430),
      Hs = fs.n(Us),
      as = fs(7356),
      Bs = fs(7113),
      Os = fs(6590),
      As = fs(7264);

    function Ms(ss) {
      return Ms = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ms(ss)
    }
    var ys = ["valueAccessor"],
      es = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function ns(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Ns(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return Ns(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Ns(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ns(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function cs() {
      return cs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, cs.apply(this, arguments)
    }

    function Gs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Cs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Gs(Object(fs), !0).forEach((function(Qs) {
          ks(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Gs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ks(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Ms(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Ms(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ms(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function hs(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var Zs = function(ss) {
      return Array.isArray(ss.value) ? Hs()(ss.value) : ss.value
    };

    function Ls(ss) {
      var Qs = ss.valueAccessor,
        fs = void 0 === Qs ? Zs : Qs,
        ws = hs(ss, ys),
        Ks = ws.data,
        ls = ws.dataKey,
        Fs = ws.clockWise,
        vs = ws.id,
        Us = ws.textBreakAll,
        Hs = hs(ws, es);
      return Ks && Ks.length ? Ts.createElement(Bs.e, {
        className: "recharts-label-list"
      }, Ks.map((function(ss, Qs) {
        var ws = Ds()(ls) ? fs(ss, Qs) : (0, As._)(ss && ss.payload, ls),
          Ks = Ds()(vs) ? {} : {
            id: "".concat(vs, "-").concat(Qs)
          };
        return Ts.createElement(as.b, cs({}, (0, Os.b)(ss, !0), Hs, Ks, {
          parentViewBox: ss.parentViewBox,
          value: ws,
          textBreakAll: Us,
          viewBox: as.b.parseViewBox(Ds()(Fs) ? ss : Cs(Cs({}, ss), {}, {
            clockWise: Fs
          })),
          key: "label-".concat(Qs),
          index: Qs
        }))
      }))) : null
    }
    Ls.displayName = "LabelList", Ls.renderCallByParent = function(ss, Qs) {
      var fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ss || !ss.children && fs && !ss.label) return null;
      var ws = ss.children,
        Ds = (0, Os.f)(ws, Ls).map((function(ss, fs) {
          return (0, Ts.cloneElement)(ss, {
            data: Qs,
            key: "labelList-".concat(fs)
          })
        }));
      return fs ? [function(ss, Qs) {
        return ss ? !0 === ss ? Ts.createElement(Ls, {
          key: "labelList-implicit",
          data: Qs
        }) : Ts.isValidElement(ss) || vs()(ss) ? Ts.createElement(Ls, {
          key: "labelList-implicit",
          data: Qs,
          content: ss
        }) : ls()(ss) ? Ts.createElement(Ls, cs({
          data: Qs
        }, ss, {
          key: "labelList-implicit"
        })) : null : null
      }(ss.label, Qs)].concat(ns(Ds)) : Ds
    }
  },
  7176: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Vs
    });
    var Ts = fs(53),
      ws = fs(6416),
      Ds = fs.n(ws),
      Ks = fs(6216),
      ls = fs(6581),
      Fs = fs(7110),
      vs = fs(7182),
      Us = fs(6607);

    function Hs(ss) {
      return Hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Hs(ss)
    }

    function as() {
      return as = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, as.apply(this, arguments)
    }

    function Bs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Os(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ns(Ts.key), Ts)
      }
    }

    function As(ss, Qs, fs) {
      return Qs = ys(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Hs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ms() ? Reflect.construct(Qs, fs || [], ys(ss).constructor) : Qs.apply(ss, fs))
    }

    function Ms() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ms = function() {
        return !!ss
      })()
    }

    function ys(ss) {
      return ys = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ys(ss)
    }

    function es(ss, Qs) {
      return es = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, es(ss, Qs)
    }

    function ns(ss, Qs, fs) {
      return (Qs = Ns(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ns(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Hs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Hs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Hs(Qs) ? Qs : Qs + ""
    }
    var cs = 32,
      Gs = function(ss) {
        function Qs() {
          return function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, Qs), As(this, Qs, arguments)
        }
        return function(ss, Qs) {
          if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(Qs && Qs.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), Qs && es(ss, Qs)
        }(Qs, ss), fs = Qs, ws = [{
          key: "renderIcon",
          value: function(ss) {
            var Qs = this.props.inactiveColor,
              fs = 16,
              ws = cs / 6,
              Ds = cs / 3,
              Ks = ss.inactive ? Qs : ss.color;
            if ("plainline" === ss.type) return Ts.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Ks,
              strokeDasharray: ss.payload.strokeDasharray,
              x1: 0,
              y1: fs,
              x2: cs,
              y2: fs,
              className: "recharts-legend-icon"
            });
            if ("line" === ss.type) return Ts.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Ks,
              d: "M0,".concat(fs, "h").concat(Ds, "\n            A").concat(ws, ",").concat(ws, ",0,1,1,").concat(2 * Ds, ",").concat(fs, "\n            H").concat(cs, "M").concat(2 * Ds, ",").concat(fs, "\n            A").concat(ws, ",").concat(ws, ",0,1,1,").concat(Ds, ",").concat(fs),
              className: "recharts-legend-icon"
            });
            if ("rect" === ss.type) return Ts.createElement("path", {
              stroke: "none",
              fill: Ks,
              d: "M0,".concat(4, "h").concat(cs, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (Ts.isValidElement(ss.legendIcon)) {
              var ls = function(ss) {
                for (var Qs = 1; Qs < arguments.length; Qs++) {
                  var fs = null != arguments[Qs] ? arguments[Qs] : {};
                  Qs % 2 ? Bs(Object(fs), !0).forEach((function(Qs) {
                    ns(ss, Qs, fs[Qs])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Bs(Object(fs)).forEach((function(Qs) {
                    Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
                  }))
                }
                return ss
              }({}, ss);
              return delete ls.legendIcon, Ts.cloneElement(ss.legendIcon, ls)
            }
            return Ts.createElement(vs.e, {
              fill: Ks,
              cx: fs,
              cy: fs,
              size: cs,
              sizeType: "diameter",
              type: ss.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ss = this,
              Qs = this.props,
              fs = Qs.payload,
              ws = Qs.iconSize,
              vs = Qs.layout,
              Hs = Qs.formatter,
              Bs = Qs.inactiveColor,
              Os = {
                x: 0,
                y: 0,
                width: cs,
                height: cs
              },
              As = {
                display: "horizontal" === vs ? "inline-block" : "block",
                marginRight: 10
              },
              Ms = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return fs.map((function(Qs, fs) {
              var vs = Qs.formatter || Hs,
                ys = (0, Ks.d)(ns(ns({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(fs), !0), "inactive", Qs.inactive));
              if ("none" === Qs.type) return null;
              var es = Ds()(Qs.value) ? null : Qs.value;
              (0, ls.e)(!Ds()(Qs.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var Ns = Qs.inactive ? Bs : Qs.color;
              return Ts.createElement("li", as({
                className: ys,
                style: As,
                key: "legend-item-".concat(fs)
              }, (0, Us.n)(ss.props, Qs, fs)), Ts.createElement(Fs.e, {
                width: ws,
                height: ws,
                viewBox: Os,
                style: Ms
              }, ss.renderIcon(Qs)), Ts.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: Ns
                }
              }, vs ? vs(es, Qs, fs) : es))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this.props,
              Qs = ss.payload,
              fs = ss.layout,
              ws = ss.align;
            if (!Qs || !Qs.length) return null;
            var Ds = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === fs ? ws : "left"
            };
            return Ts.createElement("ul", {
              className: "recharts-default-legend",
              style: Ds
            }, this.renderItems())
          }
        }], ws && Os(fs.prototype, ws), Hs && Os(fs, Hs), Object.defineProperty(fs, "prototype", {
          writable: !1
        }), fs;
        var fs, ws, Hs
      }(Ts.PureComponent);
    ns(Gs, "displayName", "Legend"), ns(Gs, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var Cs = fs(6307),
      ks = fs(7125);

    function hs(ss) {
      return hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, hs(ss)
    }
    var Zs = ["ref"];

    function Ls(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ds(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ls(Object(fs), !0).forEach((function(Qs) {
          xs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ls(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ts(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, qs(Ts.key), Ts)
      }
    }

    function rs(ss, Qs, fs) {
      return Qs = Is(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === hs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, us() ? Reflect.construct(Qs, fs || [], Is(ss).constructor) : Qs.apply(ss, fs))
    }

    function us() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (us = function() {
        return !!ss
      })()
    }

    function Is(ss) {
      return Is = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Is(ss)
    }

    function ps(ss, Qs) {
      return ps = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, ps(ss, Qs)
    }

    function xs(ss, Qs, fs) {
      return (Qs = qs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function qs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != hs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != hs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == hs(Qs) ? Qs : Qs + ""
    }

    function ms(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function is(ss) {
      return ss.value
    }
    var Vs = function(ss) {
      function Qs() {
        var ss;
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs);
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        return xs(ss = rs(this, Qs, [].concat(Ts)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ss
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && ps(ss, Qs)
      }(Qs, ss), fs = Qs, Ds = [{
        key: "getWithHeight",
        value: function(ss, Qs) {
          var fs = ds(ds({}, this.defaultProps), ss.props).layout;
          return "vertical" === fs && (0, Cs.B)(ss.props.height) ? {
            height: ss.props.height
          } : "horizontal" === fs ? {
            width: ss.props.width || Qs
          } : null
        }
      }], (ws = [{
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
            var ss = this.wrapperNode.getBoundingClientRect();
            return ss.height = this.wrapperNode.offsetHeight, ss.width = this.wrapperNode.offsetWidth, ss
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var ss = this.props.onBBoxUpdate,
            Qs = this.getBBox();
          Qs ? (Math.abs(Qs.width - this.lastBoundingBox.width) > 1 || Math.abs(Qs.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = Qs.width, this.lastBoundingBox.height = Qs.height, ss && ss(Qs)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ss && ss(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? ds({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ss) {
          var Qs, fs, Ts = this.props,
            ws = Ts.layout,
            Ds = Ts.align,
            Ks = Ts.verticalAlign,
            ls = Ts.margin,
            Fs = Ts.chartWidth,
            vs = Ts.chartHeight;
          return ss && (void 0 !== ss.left && null !== ss.left || void 0 !== ss.right && null !== ss.right) || (Qs = "center" === Ds && "vertical" === ws ? {
            left: ((Fs || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Ds ? {
            right: ls && ls.right || 0
          } : {
            left: ls && ls.left || 0
          }), ss && (void 0 !== ss.top && null !== ss.top || void 0 !== ss.bottom && null !== ss.bottom) || (fs = "middle" === Ks ? {
            top: ((vs || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Ks ? {
            bottom: ls && ls.bottom || 0
          } : {
            top: ls && ls.top || 0
          }), ds(ds({}, Qs), fs)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.content,
            ws = Qs.width,
            Ds = Qs.height,
            Ks = Qs.wrapperStyle,
            ls = Qs.payloadUniqBy,
            Fs = Qs.payload,
            vs = ds(ds({
              position: "absolute",
              width: ws || "auto",
              height: Ds || "auto"
            }, this.getDefaultPosition(Ks)), Ks);
          return Ts.createElement("div", {
            className: "recharts-legend-wrapper",
            style: vs,
            ref: function(Qs) {
              ss.wrapperNode = Qs
            }
          }, function(ss, Qs) {
            if (Ts.isValidElement(ss)) return Ts.cloneElement(ss, Qs);
            if ("function" === typeof ss) return Ts.createElement(ss, Qs);
            Qs.ref;
            var fs = ms(Qs, Zs);
            return Ts.createElement(Gs, fs)
          }(fs, ds(ds({}, this.props), {}, {
            payload: (0, ks.d)(Fs, ls, is)
          })))
        }
      }]) && ts(fs.prototype, ws), Ds && ts(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.PureComponent);
    xs(Vs, "displayName", "Legend"), xs(Vs, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6207: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ms
    });
    var Ts = fs(6216),
      ws = fs(53),
      Ds = fs(6222),
      Ks = fs.n(Ds),
      ls = fs(6307),
      Fs = fs(6581),
      vs = fs(6590);

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Hs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function as(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Hs(Object(fs), !0).forEach((function(Qs) {
          Bs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Hs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Bs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Us(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Us(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Us(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Os(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return As(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return As(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function As(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var Ms = (0, ws.forwardRef)((function(ss, Qs) {
      var fs = ss.aspect,
        Ds = ss.initialDimension,
        Us = void 0 === Ds ? {
          width: -1,
          height: -1
        } : Ds,
        Hs = ss.width,
        Bs = void 0 === Hs ? "100%" : Hs,
        As = ss.height,
        Ms = void 0 === As ? "100%" : As,
        ys = ss.minWidth,
        es = void 0 === ys ? 0 : ys,
        ns = ss.minHeight,
        Ns = ss.maxHeight,
        cs = ss.children,
        Gs = ss.debounce,
        Cs = void 0 === Gs ? 0 : Gs,
        ks = ss.id,
        hs = ss.className,
        Zs = ss.hN,
        Ls = ss.style,
        ds = void 0 === Ls ? {} : Ls,
        ts = (0, ws.useRef)(null),
        rs = (0, ws.useRef)();
      rs.current = Zs, (0, ws.useImperativeHandle)(Qs, (function() {
        return Object.defineProperty(ts.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), ts.current
          },
          configurable: !0
        })
      }));
      var us = Os((0, ws.useState)({
          containerWidth: Us.width,
          containerHeight: Us.height
        }), 2),
        Is = us[0],
        ps = us[1],
        xs = (0, ws.useCallback)((function(ss, Qs) {
          ps((function(fs) {
            var Ts = Math.round(ss),
              ws = Math.round(Qs);
            return fs.containerWidth === Ts && fs.containerHeight === ws ? fs : {
              containerWidth: Ts,
              containerHeight: ws
            }
          }))
        }), []);
      (0, ws.useEffect)((function() {
        var ss = function(ss) {
          var Qs, fs = ss[0].contentRect,
            Ts = fs.width,
            ws = fs.height;
          xs(Ts, ws), null === (Qs = rs.current) || void 0 === Qs || Qs.call(rs, Ts, ws)
        };
        Cs > 0 && (ss = Ks()(ss, Cs, {
          trailing: !0,
          leading: !1
        }));
        var Qs = new ResizeObserver(ss),
          fs = ts.current.getBoundingClientRect(),
          Ts = fs.width,
          ws = fs.height;
        return xs(Ts, ws), Qs.observe(ts.current),
          function() {
            Qs.disconnect()
          }
      }), [xs, Cs]);
      var qs = (0, ws.useMemo)((function() {
        var ss = Is.containerWidth,
          Qs = Is.containerHeight;
        if (ss < 0 || Qs < 0) return null;
        (0, Fs.e)((0, ls.D)(Bs) || (0, ls.D)(Ms), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Bs, Ms), (0, Fs.e)(!fs || fs > 0, "The aspect(%s) must be greater than zero.", fs);
        var Ts = (0, ls.D)(Bs) ? ss : Bs,
          Ds = (0, ls.D)(Ms) ? Qs : Ms;
        fs && fs > 0 && (Ts ? Ds = Ts / fs : Ds && (Ts = Ds * fs), Ns && Ds > Ns && (Ds = Ns)), (0, Fs.e)(Ts > 0 || Ds > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", Ts, Ds, Bs, Ms, es, ns, fs);
        var Ks = !Array.isArray(cs) && (0, vs.k)(cs.type).endsWith("Chart");
        return ws.Children.map(cs, (function(ss) {
          return ws.isValidElement(ss) ? (0, ws.cloneElement)(ss, as({
            width: Ts,
            height: Ds
          }, Ks ? {
            style: as({
              height: "100%",
              width: "100%",
              maxHeight: Ds,
              maxWidth: Ts
            }, ss.props.style)
          } : {})) : ss
        }))
      }), [fs, cs, Ms, Ns, ns, es, Is, Bs]);
      return ws.createElement("div", {
        id: ks ? "".concat(ks) : void 0,
        className: (0, Ts.d)("recharts-responsive-container", hs),
        style: as(as({}, ds), {}, {
          width: Bs,
          height: Ms,
          minWidth: es,
          minHeight: ns,
          maxHeight: Ns
        }),
        ref: ts
      }, qs)
    }))
  },
  7255: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Es
    });
    var Ts = fs(53),
      ws = fs(6577),
      Ds = fs.n(ws),
      Ks = fs(6216),
      ls = fs(6307),
      Fs = fs(7120),
      vs = fs(6590),
      Us = fs(7258);

    function Hs(ss) {
      return Hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Hs(ss)
    }

    function as(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return Bs(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Bs(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Bs(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Os(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, As(Ts.key), Ts)
      }
    }

    function As(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Hs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Hs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Hs(Qs) ? Qs : Qs + ""
    }
    var Ms = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      ys = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      es = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      ns = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      Ns = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      cs = Object.keys(Ns),
      Gs = "NaN";
    var Cs = function() {
      function ss(Qs, fs) {
        ! function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, ss), this.num = Qs, this.unit = fs, this.num = Qs, this.unit = fs, Number.isNaN(Qs) && (this.unit = ""), "" === fs || es.test(fs) || (this.num = NaN, this.unit = ""), cs.includes(fs) && (this.num = function(ss, Qs) {
          return ss * Ns[Qs]
        }(Qs, fs), this.unit = "px")
      }
      return Qs = ss, Ts = [{
        key: "parse",
        value: function(Qs) {
          var fs, Ts = as(null !== (fs = ns.exec(Qs)) && void 0 !== fs ? fs : [], 3),
            ws = Ts[1],
            Ds = Ts[2];
          return new ss(parseFloat(ws), null !== Ds && void 0 !== Ds ? Ds : "")
        }
      }], (fs = [{
        key: "add",
        value: function(Qs) {
          return this.unit !== Qs.unit ? new ss(NaN, "") : new ss(this.num + Qs.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(Qs) {
          return this.unit !== Qs.unit ? new ss(NaN, "") : new ss(this.num - Qs.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(Qs) {
          return "" !== this.unit && "" !== Qs.unit && this.unit !== Qs.unit ? new ss(NaN, "") : new ss(this.num * Qs.num, this.unit || Qs.unit)
        }
      }, {
        key: "divide",
        value: function(Qs) {
          return "" !== this.unit && "" !== Qs.unit && this.unit !== Qs.unit ? new ss(NaN, "") : new ss(this.num / Qs.num, this.unit || Qs.unit)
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
      }]) && Os(Qs.prototype, fs), Ts && Os(Qs, Ts), Object.defineProperty(Qs, "prototype", {
        writable: !1
      }), Qs;
      var Qs, fs, Ts
    }();

    function ks(ss) {
      if (ss.includes(Gs)) return Gs;
      for (var Qs = ss; Qs.includes("*") || Qs.includes("/");) {
        var fs, Ts = as(null !== (fs = Ms.exec(Qs)) && void 0 !== fs ? fs : [], 4),
          ws = Ts[1],
          Ds = Ts[2],
          Ks = Ts[3],
          ls = Cs.parse(null !== ws && void 0 !== ws ? ws : ""),
          Fs = Cs.parse(null !== Ks && void 0 !== Ks ? Ks : ""),
          vs = "*" === Ds ? ls.multiply(Fs) : ls.divide(Fs);
        if (vs.isNaN()) return Gs;
        Qs = Qs.replace(Ms, vs.toString())
      }
      for (; Qs.includes("+") || /.-\d+(?:\.\d+)?/.test(Qs);) {
        var Us, Hs = as(null !== (Us = ys.exec(Qs)) && void 0 !== Us ? Us : [], 4),
          Bs = Hs[1],
          Os = Hs[2],
          As = Hs[3],
          es = Cs.parse(null !== Bs && void 0 !== Bs ? Bs : ""),
          ns = Cs.parse(null !== As && void 0 !== As ? As : ""),
          Ns = "+" === Os ? es.add(ns) : es.subtract(ns);
        if (Ns.isNaN()) return Gs;
        Qs = Qs.replace(ys, Ns.toString())
      }
      return Qs
    }
    var hs = /\(([^()]*)\)/;

    function Zs(ss) {
      var Qs = ss.replace(/\s+/g, "");
      return Qs = function(ss) {
        for (var Qs = ss; Qs.includes("(");) {
          var fs = as(hs.exec(Qs), 2)[1];
          Qs = Qs.replace(hs, ks(fs))
        }
        return Qs
      }(Qs), Qs = ks(Qs)
    }

    function Ls(ss) {
      var Qs = function(ss) {
        try {
          return Zs(ss)
        } catch (Qs) {
          return Gs
        }
      }(ss.slice(5, -1));
      return Qs === Gs ? "" : Qs
    }
    var ds = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      ts = ["dx", "dy", "angle", "className", "breakAll"];

    function rs() {
      return rs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, rs.apply(this, arguments)
    }

    function us(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function Is(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return ps(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return ps(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ps(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var xs = /[ \f\n\r\t\v\u2028\u2029]+/,
      qs = function(ss) {
        var Qs = ss.children,
          fs = ss.breakAll,
          Ts = ss.style;
        try {
          var ws = [];
          return Ds()(Qs) || (ws = fs ? Qs.toString().split("") : Qs.toString().split(xs)), {
            wordsWithComputedWidth: ws.map((function(ss) {
              return {
                word: ss,
                width: (0, Us.f)(ss, Ts).width
              }
            })),
            spaceWidth: fs ? 0 : (0, Us.f)("\xa0", Ts).width
          }
        } catch (Ks) {
          return null
        }
      },
      ms = function(ss) {
        return [{
          words: Ds()(ss) ? [] : ss.toString().split(xs)
        }]
      },
      is = function(ss) {
        var Qs = ss.width,
          fs = ss.scaleToFit,
          Ts = ss.children,
          ws = ss.style,
          Ds = ss.breakAll,
          Ks = ss.maxLines;
        if ((Qs || fs) && !Fs.d.isSsr) {
          var vs = qs({
            breakAll: Ds,
            children: Ts,
            style: ws
          });
          return vs ? function(ss, Qs, fs, Ts, ws) {
            var Ds = ss.maxLines,
              Ks = ss.children,
              Fs = ss.style,
              vs = ss.breakAll,
              Us = (0, ls.B)(Ds),
              Hs = Ks,
              as = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ss, Qs) {
                  var Ds = Qs.word,
                    Ks = Qs.width,
                    ls = ss[ss.length - 1];
                  if (ls && (null == Ts || ws || ls.width + Ks + fs < Number(Ts))) ls.words.push(Ds), ls.width += Ks + fs;
                  else {
                    var Fs = {
                      words: [Ds],
                      width: Ks
                    };
                    ss.push(Fs)
                  }
                  return ss
                }), [])
              },
              Bs = as(Qs);
            if (!Us) return Bs;
            for (var Os, As = function(ss) {
                var Qs = Hs.slice(0, ss),
                  fs = qs({
                    breakAll: vs,
                    style: Fs,
                    children: Qs + "\u2026"
                  }).wordsWithComputedWidth,
                  ws = as(fs),
                  Ks = ws.length > Ds || function(ss) {
                    return ss.reduce((function(ss, Qs) {
                      return ss.width > Qs.width ? ss : Qs
                    }))
                  }(ws).width > Number(Ts);
                return [Ks, ws]
              }, Ms = 0, ys = Hs.length - 1, es = 0; Ms <= ys && es <= Hs.length - 1;) {
              var ns = Math.floor((Ms + ys) / 2),
                Ns = Is(As(ns - 1), 2),
                cs = Ns[0],
                Gs = Ns[1],
                Cs = Is(As(ns), 1)[0];
              if (cs || Cs || (Ms = ns + 1), cs && Cs && (ys = ns - 1), !cs && Cs) {
                Os = Gs;
                break
              }
              es++
            }
            return Os || Bs
          }({
            breakAll: Ds,
            children: Ts,
            maxLines: Ks,
            style: ws
          }, vs.wordsWithComputedWidth, vs.spaceWidth, Qs, fs) : ms(Ts)
        }
        return ms(Ts)
      },
      Vs = "#808080",
      Es = function(ss) {
        var Qs = ss.x,
          fs = void 0 === Qs ? 0 : Qs,
          ws = ss.y,
          Ds = void 0 === ws ? 0 : ws,
          Fs = ss.lineHeight,
          Us = void 0 === Fs ? "1em" : Fs,
          Hs = ss.capHeight,
          as = void 0 === Hs ? "0.71em" : Hs,
          Bs = ss.scaleToFit,
          Os = void 0 !== Bs && Bs,
          As = ss.textAnchor,
          Ms = void 0 === As ? "start" : As,
          ys = ss.verticalAnchor,
          es = void 0 === ys ? "end" : ys,
          ns = ss.fill,
          Ns = void 0 === ns ? Vs : ns,
          cs = us(ss, ds),
          Gs = (0, Ts.useMemo)((function() {
            return is({
              breakAll: cs.breakAll,
              children: cs.children,
              maxLines: cs.maxLines,
              scaleToFit: Os,
              style: cs.style,
              width: cs.width
            })
          }), [cs.breakAll, cs.children, cs.maxLines, Os, cs.style, cs.width]),
          Cs = cs.dx,
          ks = cs.dy,
          hs = cs.angle,
          Zs = cs.className,
          Is = cs.breakAll,
          ps = us(cs, ts);
        if (!(0, ls.x)(fs) || !(0, ls.x)(Ds)) return null;
        var xs, qs = fs + ((0, ls.B)(Cs) ? Cs : 0),
          ms = Ds + ((0, ls.B)(ks) ? ks : 0);
        switch (es) {
          case "start":
            xs = Ls("calc(".concat(as, ")"));
            break;
          case "middle":
            xs = Ls("calc(".concat((Gs.length - 1) / 2, " * -").concat(Us, " + (").concat(as, " / 2))"));
            break;
          default:
            xs = Ls("calc(".concat(Gs.length - 1, " * -").concat(Us, ")"))
        }
        var Es = [];
        if (Os) {
          var zs = Gs[0].width,
            Ys = cs.width;
          Es.push("scale(".concat(((0, ls.B)(Ys) ? Ys / zs : 1) / zs, ")"))
        }
        return hs && Es.push("rotate(".concat(hs, ", ").concat(qs, ", ").concat(ms, ")")), Es.length && (ps.transform = Es.join(" ")), Ts.createElement("text", rs({}, (0, vs.b)(ps, !0), {
          x: qs,
          y: ms,
          className: (0, Ks.d)("recharts-text", Zs),
          textAnchor: Ms,
          fill: Ns.includes("url") ? Vs : Ns
        }), Gs.map((function(ss, Qs) {
          var fs = ss.words.join(Is ? "" : " ");
          return Ts.createElement("tspan", {
            x: qs,
            dy: 0 === Qs ? xs : Us,
            key: "".concat(fs, "-").concat(Qs)
          }, fs)
        })))
      }
  },
  7117: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ss
    });
    var Ts = fs(53),
      ws = fs(6666),
      Ds = fs.n(ws),
      Ks = fs(6577),
      ls = fs.n(Ks),
      Fs = fs(6216),
      vs = fs(6307);

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Hs() {
      return Hs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Hs.apply(this, arguments)
    }

    function as(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return Bs(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Bs(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Bs(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Os(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function As(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Os(Object(fs), !0).forEach((function(Qs) {
          Ms(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Os(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Ms(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Us(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Us(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Us(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function ys(ss) {
      return Array.isArray(ss) && (0, vs.x)(ss[0]) && (0, vs.x)(ss[1]) ? ss.join(" ~ ") : ss
    }
    var es = function(ss) {
      var Qs = ss.separator,
        fs = void 0 === Qs ? " : " : Qs,
        ws = ss.contentStyle,
        Ks = void 0 === ws ? {} : ws,
        Us = ss.itemStyle,
        Bs = void 0 === Us ? {} : Us,
        Os = ss.labelStyle,
        Ms = void 0 === Os ? {} : Os,
        es = ss.payload,
        ns = ss.formatter,
        Ns = ss.itemSorter,
        cs = ss.wrapperClassName,
        Gs = ss.labelClassName,
        Cs = ss.label,
        ks = ss.labelFormatter,
        hs = ss.accessibilityLayer,
        Zs = void 0 !== hs && hs,
        Ls = As({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Ks),
        ds = As({
          margin: 0
        }, Ms),
        ts = !ls()(Cs),
        rs = ts ? Cs : "",
        us = (0, Fs.d)("recharts-default-tooltip", cs),
        Is = (0, Fs.d)("recharts-tooltip-label", Gs);
      ts && ks && void 0 !== es && null !== es && (rs = ks(Cs, es));
      var ps = Zs ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return Ts.createElement("div", Hs({
        className: us,
        style: Ls
      }, ps), Ts.createElement("p", {
        className: Is,
        style: ds
      }, Ts.isValidElement(rs) ? rs : "".concat(rs)), function() {
        if (es && es.length) {
          var ss = (Ns ? Ds()(es, Ns) : es).map((function(ss, Qs) {
            if ("none" === ss.type) return null;
            var ws = As({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ss.color || "#000"
              }, Bs),
              Ds = ss.formatter || ns || ys,
              Ks = ss.value,
              ls = ss.name,
              Fs = Ks,
              Us = ls;
            if (Ds && null != Fs && null != Us) {
              var Hs = Ds(Ks, ls, ss, Qs, es);
              if (Array.isArray(Hs)) {
                var Os = as(Hs, 2);
                Fs = Os[0], Us = Os[1]
              } else Fs = Hs
            }
            return Ts.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(Qs),
              style: ws
            }, (0, vs.x)(Us) ? Ts.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Us) : null, (0, vs.x)(Us) ? Ts.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, fs) : null, Ts.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Fs), Ts.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ss.unit || ""))
          }));
          return Ts.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, ss)
        }
        return null
      }())
    };

    function ns(ss) {
      return ns = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ns(ss)
    }

    function Ns(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != ns(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != ns(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ns(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var cs = "recharts-tooltip-wrapper",
      Gs = {
        visibility: "hidden"
      };

    function Cs(ss) {
      var Qs = ss.coordinate,
        fs = ss.translateX,
        Ts = ss.translateY;
      return (0, Fs.d)(cs, Ns(Ns(Ns(Ns({}, "".concat(cs, "-right"), (0, vs.B)(fs) && Qs && (0, vs.B)(Qs.x) && fs >= Qs.x), "".concat(cs, "-left"), (0, vs.B)(fs) && Qs && (0, vs.B)(Qs.x) && fs < Qs.x), "".concat(cs, "-bottom"), (0, vs.B)(Ts) && Qs && (0, vs.B)(Qs.y) && Ts >= Qs.y), "".concat(cs, "-top"), (0, vs.B)(Ts) && Qs && (0, vs.B)(Qs.y) && Ts < Qs.y))
    }

    function ks(ss) {
      var Qs = ss.allowEscapeViewBox,
        fs = ss.coordinate,
        Ts = ss.key,
        ws = ss.offsetTopLeft,
        Ds = ss.position,
        Ks = ss.reverseDirection,
        ls = ss.tooltipDimension,
        Fs = ss.viewBox,
        Us = ss.viewBoxDimension;
      if (Ds && (0, vs.B)(Ds[Ts])) return Ds[Ts];
      var Hs = fs[Ts] - ls - ws,
        as = fs[Ts] + ws;
      return Qs[Ts] ? Ks[Ts] ? Hs : as : Ks[Ts] ? Hs < Fs[Ts] ? Math.max(as, Fs[Ts]) : Math.max(Hs, Fs[Ts]) : as + ls > Fs[Ts] + Us ? Math.max(Hs, Fs[Ts]) : Math.max(as, Fs[Ts])
    }

    function hs(ss) {
      return hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, hs(ss)
    }

    function Zs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ls(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Zs(Object(fs), !0).forEach((function(Qs) {
          ps(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Zs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ds(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, xs(Ts.key), Ts)
      }
    }

    function ts(ss, Qs, fs) {
      return Qs = us(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === hs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, rs() ? Reflect.construct(Qs, fs || [], us(ss).constructor) : Qs.apply(ss, fs))
    }

    function rs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (rs = function() {
        return !!ss
      })()
    }

    function us(ss) {
      return us = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, us(ss)
    }

    function Is(ss, Qs) {
      return Is = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Is(ss, Qs)
    }

    function ps(ss, Qs, fs) {
      return (Qs = xs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function xs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != hs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != hs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == hs(Qs) ? Qs : Qs + ""
    }
    var qs = function(ss) {
        function Qs() {
          var ss;
          ! function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, Qs);
          for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
          return ps(ss = ts(this, Qs, [].concat(Ts)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), ps(ss, "handleKeyDown", (function(Qs) {
            var fs, Ts, ws, Ds;
            "Escape" === Qs.key && ss.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (fs = null === (Ts = ss.props.coordinate) || void 0 === Ts ? void 0 : Ts.x) && void 0 !== fs ? fs : 0,
                y: null !== (ws = null === (Ds = ss.props.coordinate) || void 0 === Ds ? void 0 : Ds.y) && void 0 !== ws ? ws : 0
              }
            })
          })), ss
        }
        return function(ss, Qs) {
          if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(Qs && Qs.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), Qs && Is(ss, Qs)
        }(Qs, ss), fs = Qs, (ws = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var ss = this.wrapperNode.getBoundingClientRect();
              (Math.abs(ss.width - this.state.lastBoundingBox.width) > 1 || Math.abs(ss.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: ss.width,
                  height: ss.height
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
            var ss, Qs;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ss = this.props.coordinate) || void 0 === ss ? void 0 : ss.x) === this.state.dismissedAtCoordinate.x && (null === (Qs = this.props.coordinate) || void 0 === Qs ? void 0 : Qs.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              Qs = this.props,
              fs = Qs.active,
              ws = Qs.allowEscapeViewBox,
              Ds = Qs.animationDuration,
              Ks = Qs.animationEasing,
              ls = Qs.children,
              Fs = Qs.coordinate,
              vs = Qs.hasPayload,
              Us = Qs.isAnimationActive,
              Hs = Qs.offset,
              as = Qs.position,
              Bs = Qs.reverseDirection,
              Os = Qs.useTranslate3d,
              As = Qs.viewBox,
              Ms = Qs.wrapperStyle,
              ys = function(ss) {
                var Qs, fs, Ts = ss.allowEscapeViewBox,
                  ws = ss.coordinate,
                  Ds = ss.offsetTopLeft,
                  Ks = ss.position,
                  ls = ss.reverseDirection,
                  Fs = ss.tooltipBox,
                  vs = ss.useTranslate3d,
                  Us = ss.viewBox;
                return {
                  cssProperties: Fs.height > 0 && Fs.width > 0 && ws ? function(ss) {
                    var Qs = ss.translateX,
                      fs = ss.translateY;
                    return {
                      transform: ss.useTranslate3d ? "translate3d(".concat(Qs, "px, ").concat(fs, "px, 0)") : "translate(".concat(Qs, "px, ").concat(fs, "px)")
                    }
                  }({
                    translateX: Qs = ks({
                      allowEscapeViewBox: Ts,
                      coordinate: ws,
                      key: "x",
                      offsetTopLeft: Ds,
                      position: Ks,
                      reverseDirection: ls,
                      tooltipDimension: Fs.width,
                      viewBox: Us,
                      viewBoxDimension: Us.width
                    }),
                    translateY: fs = ks({
                      allowEscapeViewBox: Ts,
                      coordinate: ws,
                      key: "y",
                      offsetTopLeft: Ds,
                      position: Ks,
                      reverseDirection: ls,
                      tooltipDimension: Fs.height,
                      viewBox: Us,
                      viewBoxDimension: Us.height
                    }),
                    useTranslate3d: vs
                  }) : Gs,
                  cssClasses: Cs({
                    translateX: Qs,
                    translateY: fs,
                    coordinate: ws
                  })
                }
              }({
                allowEscapeViewBox: ws,
                coordinate: Fs,
                offsetTopLeft: Hs,
                position: as,
                reverseDirection: Bs,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Os,
                viewBox: As
              }),
              es = ys.cssClasses,
              ns = ys.cssProperties,
              Ns = Ls(Ls({
                transition: Us && fs ? "transform ".concat(Ds, "ms ").concat(Ks) : void 0
              }, ns), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && fs && vs ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Ms);
            return Ts.createElement("div", {
              tabIndex: -1,
              className: es,
              style: Ns,
              ref: function(Qs) {
                ss.wrapperNode = Qs
              }
            }, ls)
          }
        }]) && ds(fs.prototype, ws), Ds && ds(fs, Ds), Object.defineProperty(fs, "prototype", {
          writable: !1
        }), fs;
        var fs, ws, Ds
      }(Ts.PureComponent),
      ms = fs(7120),
      is = fs(7125);

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Es(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function zs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Es(Object(fs), !0).forEach((function(Qs) {
          Rs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Es(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Ys(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ps(Ts.key), Ts)
      }
    }

    function gs(ss, Qs, fs) {
      return Qs = Ws(Qs),
        function(ss, Qs) {
          if (Qs && ("object" === Vs(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, bs() ? Reflect.construct(Qs, fs || [], Ws(ss).constructor) : Qs.apply(ss, fs))
    }

    function bs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (bs = function() {
        return !!ss
      })()
    }

    function Ws(ss) {
      return Ws = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ws(ss)
    }

    function Xs(ss, Qs) {
      return Xs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, Xs(ss, Qs)
    }

    function Rs(ss, Qs, fs) {
      return (Qs = Ps(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ps(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Vs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Vs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Vs(Qs) ? Qs : Qs + ""
    }

    function os(ss) {
      return ss.dataKey
    }
    var Ss = function(ss) {
      function Qs() {
        return function(ss, Qs) {
          if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
        }(this, Qs), gs(this, Qs, arguments)
      }
      return function(ss, Qs) {
        if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(Qs && Qs.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), Qs && Xs(ss, Qs)
      }(Qs, ss), fs = Qs, (ws = [{
        key: "render",
        value: function() {
          var ss = this,
            Qs = this.props,
            fs = Qs.active,
            ws = Qs.allowEscapeViewBox,
            Ds = Qs.animationDuration,
            Ks = Qs.animationEasing,
            ls = Qs.content,
            Fs = Qs.coordinate,
            vs = Qs.filterNull,
            Us = Qs.isAnimationActive,
            Hs = Qs.offset,
            as = Qs.payload,
            Bs = Qs.payloadUniqBy,
            Os = Qs.position,
            As = Qs.reverseDirection,
            Ms = Qs.useTranslate3d,
            ys = Qs.viewBox,
            ns = Qs.wrapperStyle,
            Ns = null !== as && void 0 !== as ? as : [];
          vs && Ns.length && (Ns = (0, is.d)(as.filter((function(Qs) {
            return null != Qs.value && (!0 !== Qs.hide || ss.props.includeHidden)
          })), Bs, os));
          var cs = Ns.length > 0;
          return Ts.createElement(qs, {
            allowEscapeViewBox: ws,
            animationDuration: Ds,
            animationEasing: Ks,
            isAnimationActive: Us,
            active: fs,
            coordinate: Fs,
            hasPayload: cs,
            offset: Hs,
            position: Os,
            reverseDirection: As,
            useTranslate3d: Ms,
            viewBox: ys,
            wrapperStyle: ns
          }, function(ss, Qs) {
            return Ts.isValidElement(ss) ? Ts.cloneElement(ss, Qs) : "function" === typeof ss ? Ts.createElement(ss, Qs) : Ts.createElement(es, Qs)
          }(ls, zs(zs({}, this.props), {}, {
            payload: Ns
          })))
        }
      }]) && Ys(fs.prototype, ws), Ds && Ys(fs, Ds), Object.defineProperty(fs, "prototype", {
        writable: !1
      }), fs;
      var fs, ws, Ds
    }(Ts.PureComponent);
    Rs(Ss, "displayName", "Tooltip"), Rs(Ss, "defaultProps", {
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
      isAnimationActive: !ms.d.isSsr,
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
  7113: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(6590),
      Ks = ["children", "className"];

    function ls() {
      return ls = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ls.apply(this, arguments)
    }

    function Fs(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var vs = Ts.forwardRef((function(ss, Qs) {
      var fs = ss.children,
        vs = ss.className,
        Us = Fs(ss, Ks),
        Hs = (0, ws.d)("recharts-layer", vs);
      return Ts.createElement("g", ls({
        className: Hs
      }, (0, Ds.b)(Us, !0), {
        ref: Qs
      }), fs)
    }))
  },
  7110: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(6590),
      Ks = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function ls() {
      return ls = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ls.apply(this, arguments)
    }

    function Fs(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function vs(ss) {
      var Qs = ss.children,
        fs = ss.width,
        vs = ss.height,
        Us = ss.viewBox,
        Hs = ss.className,
        as = ss.style,
        Bs = ss.title,
        Os = ss.desc,
        As = Fs(ss, Ks),
        Ms = Us || {
          width: fs,
          height: vs,
          x: 0,
          y: 0
        },
        ys = (0, ws.d)("recharts-surface", Hs);
      return Ts.createElement("svg", ls({}, (0, Ds.b)(As, !0, "svg"), {
        className: ys,
        width: fs,
        height: vs,
        style: as,
        viewBox: "".concat(Ms.x, " ").concat(Ms.y, " ").concat(Ms.width, " ").concat(Ms.height)
      }), Ts.createElement("title", null, Bs), Ts.createElement("desc", null, Os), Qs)
    }
  },
  7474: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ns,
      c: () => Gs,
      f: () => ds,
      g: () => Ls,
      i: () => Ns,
      l: () => Zs,
      n: () => hs,
      o: () => cs,
      s: () => ks,
      t: () => Cs
    });
    var Ts = fs(53),
      ws = fs(7107),
      Ds = fs(7483),
      Ks = fs.n(Ds),
      ls = fs(7397),
      Fs = fs.n(ls),
      vs = fs(6367),
      Us = fs.n(vs)()((function(ss) {
        return {
          x: ss.left,
          y: ss.top,
          width: ss.width,
          height: ss.height
        }
      }), (function(ss) {
        return ["l", ss.left, "t", ss.top, "w", ss.width, "h", ss.height].join("")
      })),
      Hs = fs(6307);
    var as = (0, Ts.createContext)(void 0),
      Bs = (0, Ts.createContext)(void 0),
      Os = (0, Ts.createContext)(void 0),
      As = (0, Ts.createContext)({}),
      Ms = (0, Ts.createContext)(void 0),
      ys = (0, Ts.createContext)(0),
      es = (0, Ts.createContext)(0),
      ns = function(ss) {
        var Qs = ss.state,
          fs = Qs.xAxisMap,
          ws = Qs.yAxisMap,
          Ds = Qs.offset,
          Ks = ss.clipPathId,
          ls = ss.children,
          Fs = ss.width,
          vs = ss.height,
          Hs = Us(Ds);
        return Ts.createElement(as.Provider, {
          value: fs
        }, Ts.createElement(Bs.Provider, {
          value: ws
        }, Ts.createElement(As.Provider, {
          value: Ds
        }, Ts.createElement(Os.Provider, {
          value: Hs
        }, Ts.createElement(Ms.Provider, {
          value: Ks
        }, Ts.createElement(ys.Provider, {
          value: vs
        }, Ts.createElement(es.Provider, {
          value: Fs
        }, ls)))))))
      },
      Ns = function() {
        return (0, Ts.useContext)(Ms)
      };
    var cs = function(ss) {
        var Qs = (0, Ts.useContext)(as);
        null == Qs && (0, ws.c)(!1);
        var fs = Qs[ss];
        return null == fs && (0, ws.c)(!1), fs
      },
      Gs = function() {
        var ss = (0, Ts.useContext)(as);
        return (0, Hs.g)(ss)
      },
      Cs = function() {
        var ss = (0, Ts.useContext)(Bs);
        return Ks()(ss, (function(ss) {
          return Fs()(ss.domain, Number.isFinite)
        })) || (0, Hs.g)(ss)
      },
      ks = function(ss) {
        var Qs = (0, Ts.useContext)(Bs);
        null == Qs && (0, ws.c)(!1);
        var fs = Qs[ss];
        return null == fs && (0, ws.c)(!1), fs
      },
      hs = function() {
        return (0, Ts.useContext)(Os)
      },
      Zs = function() {
        return (0, Ts.useContext)(As)
      },
      Ls = function() {
        return (0, Ts.useContext)(es)
      },
      ds = function() {
        return (0, Ts.useContext)(ys)
      }
  },
  7509: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => os
    });
    var Ts = fs(53);

    function ws() {}

    function Ds(ss, Qs, fs) {
      ss._context.bezierCurveTo((2 * ss._x0 + ss._x1) / 3, (2 * ss._y0 + ss._y1) / 3, (ss._x0 + 2 * ss._x1) / 3, (ss._y0 + 2 * ss._y1) / 3, (ss._x0 + 4 * ss._x1 + Qs) / 6, (ss._y0 + 4 * ss._y1 + fs) / 6)
    }

    function Ks(ss) {
      this._context = ss
    }

    function ls(ss) {
      this._context = ss
    }

    function Fs(ss) {
      this._context = ss
    }
    Ks.prototype = {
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
            Ds(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, Qs) : this._context.moveTo(ss, Qs);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Ds(this, ss, Qs)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = Qs
      }
    }, ls.prototype = {
      areaStart: ws,
      areaEnd: ws,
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
      point: function(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1, this._x2 = ss, this._y2 = Qs;
            break;
          case 1:
            this._point = 2, this._x3 = ss, this._y3 = Qs;
            break;
          case 2:
            this._point = 3, this._x4 = ss, this._y4 = Qs, this._context.moveTo((this._x0 + 4 * this._x1 + ss) / 6, (this._y0 + 4 * this._y1 + Qs) / 6);
            break;
          default:
            Ds(this, ss, Qs)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = Qs
      }
    }, Fs.prototype = {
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
      point: function(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var fs = (this._x0 + 4 * this._x1 + ss) / 6,
              Ts = (this._y0 + 4 * this._y1 + Qs) / 6;
            this._line ? this._context.lineTo(fs, Ts) : this._context.moveTo(fs, Ts);
            break;
          case 3:
            this._point = 4;
          default:
            Ds(this, ss, Qs)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = Qs
      }
    };
    class vs {
      constructor(ss, Qs) {
        this._context = ss, this._x = Qs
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
      point(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, Qs) : this._context.moveTo(ss, Qs);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ss) / 2, this._y0, this._x0, Qs, ss, Qs) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + Qs) / 2, ss, this._y0, ss, Qs)
        }
        this._x0 = ss, this._y0 = Qs
      }
    }

    function Us(ss) {
      this._context = ss
    }

    function Hs(ss) {
      this._context = ss
    }

    function as(ss) {
      return new Hs(ss)
    }

    function Bs(ss) {
      return ss < 0 ? -1 : 1
    }

    function Os(ss, Qs, fs) {
      var Ts = ss._x1 - ss._x0,
        ws = Qs - ss._x1,
        Ds = (ss._y1 - ss._y0) / (Ts || ws < 0 && -0),
        Ks = (fs - ss._y1) / (ws || Ts < 0 && -0),
        ls = (Ds * ws + Ks * Ts) / (Ts + ws);
      return (Bs(Ds) + Bs(Ks)) * Math.min(Math.abs(Ds), Math.abs(Ks), .5 * Math.abs(ls)) || 0
    }

    function As(ss, Qs) {
      var fs = ss._x1 - ss._x0;
      return fs ? (3 * (ss._y1 - ss._y0) / fs - Qs) / 2 : Qs
    }

    function Ms(ss, Qs, fs) {
      var Ts = ss._x0,
        ws = ss._y0,
        Ds = ss._x1,
        Ks = ss._y1,
        ls = (Ds - Ts) / 3;
      ss._context.bezierCurveTo(Ts + ls, ws + ls * Qs, Ds - ls, Ks - ls * fs, Ds, Ks)
    }

    function ys(ss) {
      this._context = ss
    }

    function es(ss) {
      this._context = new ns(ss)
    }

    function ns(ss) {
      this._context = ss
    }

    function Ns(ss) {
      this._context = ss
    }

    function cs(ss) {
      var Qs, fs, Ts = ss.length - 1,
        ws = new Array(Ts),
        Ds = new Array(Ts),
        Ks = new Array(Ts);
      for (ws[0] = 0, Ds[0] = 2, Ks[0] = ss[0] + 2 * ss[1], Qs = 1; Qs < Ts - 1; ++Qs) ws[Qs] = 1, Ds[Qs] = 4, Ks[Qs] = 4 * ss[Qs] + 2 * ss[Qs + 1];
      for (ws[Ts - 1] = 2, Ds[Ts - 1] = 7, Ks[Ts - 1] = 8 * ss[Ts - 1] + ss[Ts], Qs = 1; Qs < Ts; ++Qs) fs = ws[Qs] / Ds[Qs - 1], Ds[Qs] -= fs, Ks[Qs] -= fs * Ks[Qs - 1];
      for (ws[Ts - 1] = Ks[Ts - 1] / Ds[Ts - 1], Qs = Ts - 2; Qs >= 0; --Qs) ws[Qs] = (Ks[Qs] - ws[Qs + 1]) / Ds[Qs];
      for (Ds[Ts - 1] = (ss[Ts] + ws[Ts - 1]) / 2, Qs = 0; Qs < Ts - 1; ++Qs) Ds[Qs] = 2 * ss[Qs + 1] - ws[Qs + 1];
      return [ws, Ds]
    }

    function Gs(ss, Qs) {
      this._context = ss, this._t = Qs
    }
    Us.prototype = {
      areaStart: ws,
      areaEnd: ws,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ss, Qs) {
        ss = +ss, Qs = +Qs, this._point ? this._context.lineTo(ss, Qs) : (this._point = 1, this._context.moveTo(ss, Qs))
      }
    }, Hs.prototype = {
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
      point: function(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, Qs) : this._context.moveTo(ss, Qs);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ss, Qs)
        }
      }
    }, ys.prototype = {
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
            Ms(this, this._t0, As(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ss, Qs) {
        var fs = NaN;
        if (Qs = +Qs, (ss = +ss) !== this._x1 || Qs !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ss, Qs) : this._context.moveTo(ss, Qs);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Ms(this, As(this, fs = Os(this, ss, Qs)), fs);
              break;
            default:
              Ms(this, this._t0, fs = Os(this, ss, Qs))
          }
          this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = Qs, this._t0 = fs
        }
      }
    }, (es.prototype = Object.create(ys.prototype)).point = function(ss, Qs) {
      ys.prototype.point.call(this, Qs, ss)
    }, ns.prototype = {
      moveTo: function(ss, Qs) {
        this._context.moveTo(Qs, ss)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ss, Qs) {
        this._context.lineTo(Qs, ss)
      },
      bezierCurveTo: function(ss, Qs, fs, Ts, ws, Ds) {
        this._context.bezierCurveTo(Qs, ss, Ts, fs, Ds, ws)
      }
    }, Ns.prototype = {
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
        var ss = this._x,
          Qs = this._y,
          fs = ss.length;
        if (fs)
          if (this._line ? this._context.lineTo(ss[0], Qs[0]) : this._context.moveTo(ss[0], Qs[0]), 2 === fs) this._context.lineTo(ss[1], Qs[1]);
          else
            for (var Ts = cs(ss), ws = cs(Qs), Ds = 0, Ks = 1; Ks < fs; ++Ds, ++Ks) this._context.bezierCurveTo(Ts[0][Ds], ws[0][Ds], Ts[1][Ds], ws[1][Ds], ss[Ks], Qs[Ks]);
        (this._line || 0 !== this._line && 1 === fs) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ss, Qs) {
        this._x.push(+ss), this._y.push(+Qs)
      }
    }, Gs.prototype = {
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
      point: function(ss, Qs) {
        switch (ss = +ss, Qs = +Qs, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, Qs) : this._context.moveTo(ss, Qs);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, Qs), this._context.lineTo(ss, Qs);
            else {
              var fs = this._x * (1 - this._t) + ss * this._t;
              this._context.lineTo(fs, this._y), this._context.lineTo(fs, Qs)
            }
        }
        this._x = ss, this._y = Qs
      }
    };
    var Cs = fs(7349),
      ks = fs(7225),
      hs = fs(7232);

    function Zs(ss) {
      return ss[0]
    }

    function Ls(ss) {
      return ss[1]
    }

    function ds(ss, Qs) {
      var fs = (0, ks.e)(!0),
        Ts = null,
        ws = as,
        Ds = null,
        Ks = (0, hs.e)(ls);

      function ls(ls) {
        var Fs, vs, Us, Hs = (ls = (0, Cs.c)(ls)).length,
          as = !1;
        for (null == Ts && (Ds = ws(Us = Ks())), Fs = 0; Fs <= Hs; ++Fs) !(Fs < Hs && fs(vs = ls[Fs], Fs, ls)) === as && ((as = !as) ? Ds.lineStart() : Ds.lineEnd()), as && Ds.point(+ss(vs, Fs, ls), +Qs(vs, Fs, ls));
        if (Us) return Ds = null, Us + "" || null
      }
      return ss = "function" === typeof ss ? ss : void 0 === ss ? Zs : (0, ks.e)(ss), Qs = "function" === typeof Qs ? Qs : void 0 === Qs ? Ls : (0, ks.e)(Qs), ls.x = function(Qs) {
        return arguments.length ? (ss = "function" === typeof Qs ? Qs : (0, ks.e)(+Qs), ls) : ss
      }, ls.y = function(ss) {
        return arguments.length ? (Qs = "function" === typeof ss ? ss : (0, ks.e)(+ss), ls) : Qs
      }, ls.defined = function(ss) {
        return arguments.length ? (fs = "function" === typeof ss ? ss : (0, ks.e)(!!ss), ls) : fs
      }, ls.curve = function(ss) {
        return arguments.length ? (ws = ss, null != Ts && (Ds = ws(Ts)), ls) : ws
      }, ls.context = function(ss) {
        return arguments.length ? (null == ss ? Ts = Ds = null : Ds = ws(Ts = ss), ls) : Ts
      }, ls
    }

    function ts(ss, Qs, fs) {
      var Ts = null,
        ws = (0, ks.e)(!0),
        Ds = null,
        Ks = as,
        ls = null,
        Fs = (0, hs.e)(vs);

      function vs(vs) {
        var Us, Hs, as, Bs, Os, As = (vs = (0, Cs.c)(vs)).length,
          Ms = !1,
          ys = new Array(As),
          es = new Array(As);
        for (null == Ds && (ls = Ks(Os = Fs())), Us = 0; Us <= As; ++Us) {
          if (!(Us < As && ws(Bs = vs[Us], Us, vs)) === Ms)
            if (Ms = !Ms) Hs = Us, ls.areaStart(), ls.lineStart();
            else {
              for (ls.lineEnd(), ls.lineStart(), as = Us - 1; as >= Hs; --as) ls.point(ys[as], es[as]);
              ls.lineEnd(), ls.areaEnd()
            } Ms && (ys[Us] = +ss(Bs, Us, vs), es[Us] = +Qs(Bs, Us, vs), ls.point(Ts ? +Ts(Bs, Us, vs) : ys[Us], fs ? +fs(Bs, Us, vs) : es[Us]))
        }
        if (Os) return ls = null, Os + "" || null
      }

      function Us() {
        return ds().defined(ws).curve(Ks).context(Ds)
      }
      return ss = "function" === typeof ss ? ss : void 0 === ss ? Zs : (0, ks.e)(+ss), Qs = "function" === typeof Qs ? Qs : void 0 === Qs ? (0, ks.e)(0) : (0, ks.e)(+Qs), fs = "function" === typeof fs ? fs : void 0 === fs ? Ls : (0, ks.e)(+fs), vs.x = function(Qs) {
        return arguments.length ? (ss = "function" === typeof Qs ? Qs : (0, ks.e)(+Qs), Ts = null, vs) : ss
      }, vs.x0 = function(Qs) {
        return arguments.length ? (ss = "function" === typeof Qs ? Qs : (0, ks.e)(+Qs), vs) : ss
      }, vs.x1 = function(ss) {
        return arguments.length ? (Ts = null == ss ? null : "function" === typeof ss ? ss : (0, ks.e)(+ss), vs) : Ts
      }, vs.y = function(ss) {
        return arguments.length ? (Qs = "function" === typeof ss ? ss : (0, ks.e)(+ss), fs = null, vs) : Qs
      }, vs.y0 = function(ss) {
        return arguments.length ? (Qs = "function" === typeof ss ? ss : (0, ks.e)(+ss), vs) : Qs
      }, vs.y1 = function(ss) {
        return arguments.length ? (fs = null == ss ? null : "function" === typeof ss ? ss : (0, ks.e)(+ss), vs) : fs
      }, vs.lineX0 = vs.lineY0 = function() {
        return Us().x(ss).y(Qs)
      }, vs.lineY1 = function() {
        return Us().x(ss).y(fs)
      }, vs.lineX1 = function() {
        return Us().x(Ts).y(Qs)
      }, vs.defined = function(ss) {
        return arguments.length ? (ws = "function" === typeof ss ? ss : (0, ks.e)(!!ss), vs) : ws
      }, vs.curve = function(ss) {
        return arguments.length ? (Ks = ss, null != Ds && (ls = Ks(Ds)), vs) : Ks
      }, vs.context = function(ss) {
        return arguments.length ? (null == ss ? Ds = ls = null : ls = Ks(Ds = ss), vs) : Ds
      }, vs
    }
    var rs = fs(7190),
      us = fs.n(rs),
      Is = fs(6416),
      ps = fs.n(Is),
      xs = fs(6216),
      qs = fs(6607),
      ms = fs(6590),
      is = fs(6307);

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Es() {
      return Es = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Es.apply(this, arguments)
    }

    function zs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ys(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? zs(Object(fs), !0).forEach((function(Qs) {
          gs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : zs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function gs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Vs(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Vs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Vs(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var bs = {
        curveBasisClosed: function(ss) {
          return new ls(ss)
        },
        curveBasisOpen: function(ss) {
          return new Fs(ss)
        },
        curveBasis: function(ss) {
          return new Ks(ss)
        },
        curveBumpX: function(ss) {
          return new vs(ss, !0)
        },
        curveBumpY: function(ss) {
          return new vs(ss, !1)
        },
        curveLinearClosed: function(ss) {
          return new Us(ss)
        },
        curveLinear: as,
        curveMonotoneX: function(ss) {
          return new ys(ss)
        },
        curveMonotoneY: function(ss) {
          return new es(ss)
        },
        curveNatural: function(ss) {
          return new Ns(ss)
        },
        curveStep: function(ss) {
          return new Gs(ss, .5)
        },
        curveStepAfter: function(ss) {
          return new Gs(ss, 1)
        },
        curveStepBefore: function(ss) {
          return new Gs(ss, 0)
        }
      },
      Ws = function(ss) {
        return ss.x === +ss.x && ss.y === +ss.y
      },
      Xs = function(ss) {
        return ss.x
      },
      Rs = function(ss) {
        return ss.y
      },
      Ps = function(ss) {
        var Qs, fs = ss.type,
          Ts = void 0 === fs ? "linear" : fs,
          ws = ss.points,
          Ds = void 0 === ws ? [] : ws,
          Ks = ss.baseLine,
          ls = ss.layout,
          Fs = ss.connectNulls,
          vs = void 0 !== Fs && Fs,
          Us = function(ss, Qs) {
            if (ps()(ss)) return ss;
            var fs = "curve".concat(us()(ss));
            return "curveMonotone" !== fs && "curveBump" !== fs || !Qs ? bs[fs] || as : bs["".concat(fs).concat("vertical" === Qs ? "Y" : "X")]
          }(Ts, ls),
          Hs = vs ? Ds.filter((function(ss) {
            return Ws(ss)
          })) : Ds;
        if (Array.isArray(Ks)) {
          var Bs = vs ? Ks.filter((function(ss) {
              return Ws(ss)
            })) : Ks,
            Os = Hs.map((function(ss, Qs) {
              return Ys(Ys({}, ss), {}, {
                base: Bs[Qs]
              })
            }));
          return (Qs = "vertical" === ls ? ts().y(Rs).x1(Xs).x0((function(ss) {
            return ss.base.x
          })) : ts().x(Xs).y1(Rs).y0((function(ss) {
            return ss.base.y
          }))).defined(Ws).curve(Us), Qs(Os)
        }
        return (Qs = "vertical" === ls && (0, is.B)(Ks) ? ts().y(Rs).x1(Xs).x0(Ks) : (0, is.B)(Ks) ? ts().x(Xs).y1(Rs).y0(Ks) : ds().x(Xs).y(Rs)).defined(Ws).curve(Us), Qs(Hs)
      },
      os = function(ss) {
        var Qs = ss.className,
          fs = ss.points,
          ws = ss.path,
          Ds = ss.pathRef;
        if ((!fs || !fs.length) && !ws) return null;
        var Ks = fs && fs.length ? Ps(ss) : ws;
        return Ts.createElement("path", Es({}, (0, ms.b)(ss, !1), (0, qs.l)(ss), {
          className: (0, xs.d)("recharts-curve", Qs),
          d: Ks,
          ref: Ds
        }))
      }
  },
  7238: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(6607),
      Ks = fs(6590);

    function ls() {
      return ls = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ls.apply(this, arguments)
    }
    var Fs = function(ss) {
      var Qs = ss.cx,
        fs = ss.cy,
        Fs = ss.r,
        vs = ss.className,
        Us = (0, ws.d)("recharts-dot", vs);
      return Qs === +Qs && fs === +fs && Fs === +Fs ? Ts.createElement("circle", ls({}, (0, Ks.b)(ss, !1), (0, Ds.l)(ss), {
        className: Us,
        cx: Qs,
        cy: fs,
        r: Fs
      })) : null
    }
  },
  7244: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ys,
      e: () => As
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(7249),
      Ks = fs(6590);

    function ls(ss) {
      return ls = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ls(ss)
    }

    function Fs() {
      return Fs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Fs.apply(this, arguments)
    }

    function vs(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return Us(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Us(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Us(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Hs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function as(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Hs(Object(fs), !0).forEach((function(Qs) {
          Bs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Hs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Bs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != ls(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != ls(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ls(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Os = function(ss, Qs, fs, Ts, ws) {
        var Ds, Ks = Math.min(Math.abs(fs) / 2, Math.abs(Ts) / 2),
          ls = Ts >= 0 ? 1 : -1,
          Fs = fs >= 0 ? 1 : -1,
          vs = Ts >= 0 && fs >= 0 || Ts < 0 && fs < 0 ? 1 : 0;
        if (Ks > 0 && ws instanceof Array) {
          for (var Us = [0, 0, 0, 0], Hs = 0; Hs < 4; Hs++) Us[Hs] = ws[Hs] > Ks ? Ks : ws[Hs];
          Ds = "M".concat(ss, ",").concat(Qs + ls * Us[0]), Us[0] > 0 && (Ds += "A ".concat(Us[0], ",").concat(Us[0], ",0,0,").concat(vs, ",").concat(ss + Fs * Us[0], ",").concat(Qs)), Ds += "L ".concat(ss + fs - Fs * Us[1], ",").concat(Qs), Us[1] > 0 && (Ds += "A ".concat(Us[1], ",").concat(Us[1], ",0,0,").concat(vs, ",\n        ").concat(ss + fs, ",").concat(Qs + ls * Us[1])), Ds += "L ".concat(ss + fs, ",").concat(Qs + Ts - ls * Us[2]), Us[2] > 0 && (Ds += "A ".concat(Us[2], ",").concat(Us[2], ",0,0,").concat(vs, ",\n        ").concat(ss + fs - Fs * Us[2], ",").concat(Qs + Ts)), Ds += "L ".concat(ss + Fs * Us[3], ",").concat(Qs + Ts), Us[3] > 0 && (Ds += "A ".concat(Us[3], ",").concat(Us[3], ",0,0,").concat(vs, ",\n        ").concat(ss, ",").concat(Qs + Ts - ls * Us[3])), Ds += "Z"
        } else if (Ks > 0 && ws === +ws && ws > 0) {
          var as = Math.min(Ks, ws);
          Ds = "M ".concat(ss, ",").concat(Qs + ls * as, "\n            A ").concat(as, ",").concat(as, ",0,0,").concat(vs, ",").concat(ss + Fs * as, ",").concat(Qs, "\n            L ").concat(ss + fs - Fs * as, ",").concat(Qs, "\n            A ").concat(as, ",").concat(as, ",0,0,").concat(vs, ",").concat(ss + fs, ",").concat(Qs + ls * as, "\n            L ").concat(ss + fs, ",").concat(Qs + Ts - ls * as, "\n            A ").concat(as, ",").concat(as, ",0,0,").concat(vs, ",").concat(ss + fs - Fs * as, ",").concat(Qs + Ts, "\n            L ").concat(ss + Fs * as, ",").concat(Qs + Ts, "\n            A ").concat(as, ",").concat(as, ",0,0,").concat(vs, ",").concat(ss, ",").concat(Qs + Ts - ls * as, " Z")
        } else Ds = "M ".concat(ss, ",").concat(Qs, " h ").concat(fs, " v ").concat(Ts, " h ").concat(-fs, " Z");
        return Ds
      },
      As = function(ss, Qs) {
        if (!ss || !Qs) return !1;
        var fs = ss.x,
          Ts = ss.y,
          ws = Qs.x,
          Ds = Qs.y,
          Ks = Qs.width,
          ls = Qs.height;
        if (Math.abs(Ks) > 0 && Math.abs(ls) > 0) {
          var Fs = Math.min(ws, ws + Ks),
            vs = Math.max(ws, ws + Ks),
            Us = Math.min(Ds, Ds + ls),
            Hs = Math.max(Ds, Ds + ls);
          return fs >= Fs && fs <= vs && Ts >= Us && Ts <= Hs
        }
        return !1
      },
      Ms = {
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
      ys = function(ss) {
        var Qs = as(as({}, Ms), ss),
          fs = (0, Ts.useRef)(),
          ls = vs((0, Ts.useState)(-1), 2),
          Us = ls[0],
          Hs = ls[1];
        (0, Ts.useEffect)((function() {
          if (fs.current && fs.current.getTotalLength) try {
            var ss = fs.current.getTotalLength();
            ss && Hs(ss)
          } catch (Qs) {}
        }), []);
        var Bs = Qs.x,
          As = Qs.y,
          ys = Qs.width,
          es = Qs.height,
          ns = Qs.radius,
          Ns = Qs.className,
          cs = Qs.animationEasing,
          Gs = Qs.animationDuration,
          Cs = Qs.animationBegin,
          ks = Qs.isAnimationActive,
          hs = Qs.isUpdateAnimationActive;
        if (Bs !== +Bs || As !== +As || ys !== +ys || es !== +es || 0 === ys || 0 === es) return null;
        var Zs = (0, ws.d)("recharts-rectangle", Ns);
        return hs ? Ts.createElement(Ds.c, {
          canBegin: Us > 0,
          from: {
            width: ys,
            height: es,
            x: Bs,
            y: As
          },
          to: {
            width: ys,
            height: es,
            x: Bs,
            y: As
          },
          duration: Gs,
          animationEasing: cs,
          isActive: hs
        }, (function(ss) {
          var ws = ss.width,
            ls = ss.height,
            vs = ss.x,
            Hs = ss.y;
          return Ts.createElement(Ds.c, {
            canBegin: Us > 0,
            from: "0px ".concat(-1 === Us ? 1 : Us, "px"),
            to: "".concat(Us, "px 0px"),
            attributeName: "strokeDasharray",
            AH: Cs,
            duration: Gs,
            isActive: ks,
            easing: cs
          }, Ts.createElement("path", Fs({}, (0, Ks.b)(Qs, !0), {
            className: Zs,
            d: Os(vs, Hs, ws, ls, ns),
            ref: fs
          })))
        })) : Ts.createElement("path", Fs({}, (0, Ks.b)(Qs, !0), {
          className: Zs,
          d: Os(Bs, As, ys, es, ns)
        }))
      }
  },
  7457: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ms
    });
    var Ts = fs(53),
      ws = fs(6216),
      Ds = fs(6590),
      Ks = fs(7360),
      ls = fs(6307);

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }

    function vs() {
      return vs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, vs.apply(this, arguments)
    }

    function Us(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Hs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Us(Object(fs), !0).forEach((function(Qs) {
          as(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Us(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function as(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Fs(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Fs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Fs(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Bs = function(ss) {
        var Qs = ss.cx,
          fs = ss.cy,
          Ts = ss.radius,
          ws = ss.angle,
          Ds = ss.sign,
          ls = ss.isExternal,
          Fs = ss.cornerRadius,
          vs = ss.cornerIsExternal,
          Us = Fs * (ls ? 1 : -1) + Ts,
          Hs = Math.asin(Fs / Us) / Ks.c,
          as = vs ? ws : ws + Ds * Hs,
          Bs = vs ? ws - Ds * Hs : ws;
        return {
          center: (0, Ks.e)(Qs, fs, Us, as),
          circleTangency: (0, Ks.e)(Qs, fs, Ts, as),
          lineTangency: (0, Ks.e)(Qs, fs, Us * Math.cos(Hs * Ks.c), Bs),
          TH: Hs
        }
      },
      Os = function(ss) {
        var Qs = ss.cx,
          fs = ss.cy,
          Ts = ss.innerRadius,
          ws = ss.outerRadius,
          Ds = ss.startAngle,
          Fs = function(ss, Qs) {
            return (0, ls.G)(Qs - ss) * Math.min(Math.abs(Qs - ss), 359.999)
          }(Ds, ss.endAngle),
          vs = Ds + Fs,
          Us = (0, Ks.e)(Qs, fs, ws, Ds),
          Hs = (0, Ks.e)(Qs, fs, ws, vs),
          as = "M ".concat(Us.x, ",").concat(Us.y, "\n    A ").concat(ws, ",").concat(ws, ",0,\n    ").concat(+(Math.abs(Fs) > 180), ",").concat(+(Ds > vs), ",\n    ").concat(Hs.x, ",").concat(Hs.y, "\n  ");
        if (Ts > 0) {
          var Bs = (0, Ks.e)(Qs, fs, Ts, Ds),
            Os = (0, Ks.e)(Qs, fs, Ts, vs);
          as += "L ".concat(Os.x, ",").concat(Os.y, "\n            A ").concat(Ts, ",").concat(Ts, ",0,\n            ").concat(+(Math.abs(Fs) > 180), ",").concat(+(Ds <= vs), ",\n            ").concat(Bs.x, ",").concat(Bs.y, " Z")
        } else as += "L ".concat(Qs, ",").concat(fs, " Z");
        return as
      },
      As = {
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
      Ms = function(ss) {
        var Qs = Hs(Hs({}, As), ss),
          fs = Qs.cx,
          Ks = Qs.cy,
          Fs = Qs.innerRadius,
          Us = Qs.outerRadius,
          as = Qs.cornerRadius,
          Ms = Qs.forceCornerRadius,
          ys = Qs.cornerIsExternal,
          es = Qs.startAngle,
          ns = Qs.endAngle,
          Ns = Qs.className;
        if (Us < Fs || es === ns) return null;
        var cs, Gs = (0, ws.d)("recharts-sector", Ns),
          Cs = Us - Fs,
          ks = (0, ls.l)(as, Cs, 0, !0);
        return cs = ks > 0 && Math.abs(es - ns) < 360 ? function(ss) {
          var Qs = ss.cx,
            fs = ss.cy,
            Ts = ss.innerRadius,
            ws = ss.outerRadius,
            Ds = ss.cornerRadius,
            Ks = ss.forceCornerRadius,
            Fs = ss.cornerIsExternal,
            vs = ss.startAngle,
            Us = ss.endAngle,
            Hs = (0, ls.G)(Us - vs),
            as = Bs({
              cx: Qs,
              cy: fs,
              radius: ws,
              angle: vs,
              sign: Hs,
              cornerRadius: Ds,
              cornerIsExternal: Fs
            }),
            As = as.circleTangency,
            Ms = as.lineTangency,
            ys = as.TH,
            es = Bs({
              cx: Qs,
              cy: fs,
              radius: ws,
              angle: Us,
              sign: -Hs,
              cornerRadius: Ds,
              cornerIsExternal: Fs
            }),
            ns = es.circleTangency,
            Ns = es.lineTangency,
            cs = es.TH,
            Gs = Fs ? Math.abs(vs - Us) : Math.abs(vs - Us) - ys - cs;
          if (Gs < 0) return Ks ? "M ".concat(Ms.x, ",").concat(Ms.y, "\n        a").concat(Ds, ",").concat(Ds, ",0,0,1,").concat(2 * Ds, ",0\n        a").concat(Ds, ",").concat(Ds, ",0,0,1,").concat(2 * -Ds, ",0\n      ") : Os({
            cx: Qs,
            cy: fs,
            innerRadius: Ts,
            outerRadius: ws,
            startAngle: vs,
            endAngle: Us
          });
          var Cs = "M ".concat(Ms.x, ",").concat(Ms.y, "\n    A").concat(Ds, ",").concat(Ds, ",0,0,").concat(+(Hs < 0), ",").concat(As.x, ",").concat(As.y, "\n    A").concat(ws, ",").concat(ws, ",0,").concat(+(Gs > 180), ",").concat(+(Hs < 0), ",").concat(ns.x, ",").concat(ns.y, "\n    A").concat(Ds, ",").concat(Ds, ",0,0,").concat(+(Hs < 0), ",").concat(Ns.x, ",").concat(Ns.y, "\n  ");
          if (Ts > 0) {
            var ks = Bs({
                cx: Qs,
                cy: fs,
                radius: Ts,
                angle: vs,
                sign: Hs,
                isExternal: !0,
                cornerRadius: Ds,
                cornerIsExternal: Fs
              }),
              hs = ks.circleTangency,
              Zs = ks.lineTangency,
              Ls = ks.TH,
              ds = Bs({
                cx: Qs,
                cy: fs,
                radius: Ts,
                angle: Us,
                sign: -Hs,
                isExternal: !0,
                cornerRadius: Ds,
                cornerIsExternal: Fs
              }),
              ts = ds.circleTangency,
              rs = ds.lineTangency,
              us = ds.TH,
              Is = Fs ? Math.abs(vs - Us) : Math.abs(vs - Us) - Ls - us;
            if (Is < 0 && 0 === Ds) return "".concat(Cs, "L").concat(Qs, ",").concat(fs, "Z");
            Cs += "L".concat(rs.x, ",").concat(rs.y, "\n      A").concat(Ds, ",").concat(Ds, ",0,0,").concat(+(Hs < 0), ",").concat(ts.x, ",").concat(ts.y, "\n      A").concat(Ts, ",").concat(Ts, ",0,").concat(+(Is > 180), ",").concat(+(Hs > 0), ",").concat(hs.x, ",").concat(hs.y, "\n      A").concat(Ds, ",").concat(Ds, ",0,0,").concat(+(Hs < 0), ",").concat(Zs.x, ",").concat(Zs.y, "Z")
          } else Cs += "L".concat(Qs, ",").concat(fs, "Z");
          return Cs
        }({
          cx: fs,
          cy: Ks,
          innerRadius: Fs,
          outerRadius: Us,
          cornerRadius: Math.min(ks, Cs / 2),
          forceCornerRadius: Ms,
          cornerIsExternal: ys,
          startAngle: es,
          endAngle: ns
        }) : Os({
          cx: fs,
          cy: Ks,
          innerRadius: Fs,
          outerRadius: Us,
          startAngle: es,
          endAngle: ns
        }), Ts.createElement("path", vs({}, (0, Ds.b)(Qs, !0), {
          className: Gs,
          d: cs,
          role: "img"
        }))
      }
  },
  7182: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ys
    });
    var Ts = fs(53),
      ws = fs(7190),
      Ds = fs.n(ws);
    Math.abs, Math.atan2;
    const Ks = Math.cos,
      ls = (Math.max, Math.min, Math.sin),
      Fs = Math.sqrt,
      vs = Math.PI,
      Us = 2 * vs;
    const Hs = {
        draw(ss, Qs) {
          const fs = Fs(Qs / vs);
          ss.moveTo(fs, 0), ss.arc(0, 0, fs, 0, Us)
        }
      },
      as = {
        draw(ss, Qs) {
          const fs = Fs(Qs / 5) / 2;
          ss.moveTo(-3 * fs, -fs), ss.lineTo(-fs, -fs), ss.lineTo(-fs, -3 * fs), ss.lineTo(fs, -3 * fs), ss.lineTo(fs, -fs), ss.lineTo(3 * fs, -fs), ss.lineTo(3 * fs, fs), ss.lineTo(fs, fs), ss.lineTo(fs, 3 * fs), ss.lineTo(-fs, 3 * fs), ss.lineTo(-fs, fs), ss.lineTo(-3 * fs, fs), ss.closePath()
        }
      },
      Bs = Fs(1 / 3),
      Os = 2 * Bs,
      As = {
        draw(ss, Qs) {
          const fs = Fs(Qs / Os),
            Ts = fs * Bs;
          ss.moveTo(0, -fs), ss.lineTo(Ts, 0), ss.lineTo(0, fs), ss.lineTo(-Ts, 0), ss.closePath()
        }
      },
      Ms = {
        draw(ss, Qs) {
          const fs = Fs(Qs),
            Ts = -fs / 2;
          ss.rect(Ts, Ts, fs, fs)
        }
      },
      ys = ls(vs / 10) / ls(7 * vs / 10),
      es = ls(Us / 10) * ys,
      ns = -Ks(Us / 10) * ys,
      Ns = {
        draw(ss, Qs) {
          const fs = Fs(.8908130915292852 * Qs),
            Ts = es * fs,
            ws = ns * fs;
          ss.moveTo(0, -fs), ss.lineTo(Ts, ws);
          for (let Ds = 1; Ds < 5; ++Ds) {
            const Qs = Us * Ds / 5,
              Fs = Ks(Qs),
              vs = ls(Qs);
            ss.lineTo(vs * fs, -Fs * fs), ss.lineTo(Fs * Ts - vs * ws, vs * Ts + Fs * ws)
          }
          ss.closePath()
        }
      },
      cs = Fs(3),
      Gs = {
        draw(ss, Qs) {
          const fs = -Fs(Qs / (3 * cs));
          ss.moveTo(0, 2 * fs), ss.lineTo(-cs * fs, -fs), ss.lineTo(cs * fs, -fs), ss.closePath()
        }
      },
      Cs = -.5,
      ks = Fs(3) / 2,
      hs = 1 / Fs(12),
      Zs = 3 * (hs / 2 + 1),
      Ls = {
        draw(ss, Qs) {
          const fs = Fs(Qs / Zs),
            Ts = fs / 2,
            ws = fs * hs,
            Ds = Ts,
            Ks = fs * hs + fs,
            ls = -Ds,
            vs = Ks;
          ss.moveTo(Ts, ws), ss.lineTo(Ds, Ks), ss.lineTo(ls, vs), ss.lineTo(Cs * Ts - ks * ws, ks * Ts + Cs * ws), ss.lineTo(Cs * Ds - ks * Ks, ks * Ds + Cs * Ks), ss.lineTo(Cs * ls - ks * vs, ks * ls + Cs * vs), ss.lineTo(Cs * Ts + ks * ws, Cs * ws - ks * Ts), ss.lineTo(Cs * Ds + ks * Ks, Cs * Ks - ks * Ds), ss.lineTo(Cs * ls + ks * vs, Cs * vs - ks * ls), ss.closePath()
        }
      };
    var ds = fs(7225),
      ts = fs(7232);
    Fs(3), Fs(3);
    var rs = fs(6216),
      us = fs(6590);

    function Is(ss) {
      return Is = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Is(ss)
    }
    var ps = ["type", "size", "sizeType"];

    function xs() {
      return xs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, xs.apply(this, arguments)
    }

    function qs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ms(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? qs(Object(fs), !0).forEach((function(Qs) {
          is(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : qs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function is(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Is(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Is(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Is(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Vs(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var Es = {
        symbolCircle: Hs,
        symbolCross: as,
        symbolDiamond: As,
        symbolSquare: Ms,
        symbolStar: Ns,
        symbolTriangle: Gs,
        symbolWye: Ls
      },
      zs = Math.PI / 180,
      Ys = function(ss) {
        var Qs = ss.type,
          fs = void 0 === Qs ? "circle" : Qs,
          ws = ss.size,
          Ks = void 0 === ws ? 64 : ws,
          ls = ss.sizeType,
          Fs = void 0 === ls ? "area" : ls,
          vs = ms(ms({}, Vs(ss, ps)), {}, {
            type: fs,
            size: Ks,
            sizeType: Fs
          }),
          Us = vs.className,
          as = vs.cx,
          Bs = vs.cy,
          Os = (0, us.b)(vs, !0);
        return as === +as && Bs === +Bs && Ks === +Ks ? Ts.createElement("path", xs({}, Os, {
          className: (0, rs.d)("recharts-symbols", Us),
          transform: "translate(".concat(as, ", ").concat(Bs, ")"),
          d: function() {
            var ss = function(ss) {
                var Qs = "symbol".concat(Ds()(ss));
                return Es[Qs] || Hs
              }(fs),
              Qs = function(ss, Qs) {
                let fs = null,
                  Ts = (0, ts.e)(ws);

                function ws() {
                  let ws;
                  if (fs || (fs = ws = Ts()), ss.apply(this, arguments).draw(fs, +Qs.apply(this, arguments)), ws) return fs = null, ws + "" || null
                }
                return ss = "function" === typeof ss ? ss : (0, ds.e)(ss || Hs), Qs = "function" === typeof Qs ? Qs : (0, ds.e)(void 0 === Qs ? 64 : +Qs), ws.type = function(Qs) {
                  return arguments.length ? (ss = "function" === typeof Qs ? Qs : (0, ds.e)(Qs), ws) : ss
                }, ws.size = function(ss) {
                  return arguments.length ? (Qs = "function" === typeof ss ? ss : (0, ds.e)(+ss), ws) : Qs
                }, ws.context = function(ss) {
                  return arguments.length ? (fs = null == ss ? null : ss, ws) : fs
                }, ws
              }().type(ss).size(function(ss, Qs, fs) {
                if ("area" === Qs) return ss;
                switch (fs) {
                  case "cross":
                    return 5 * ss * ss / 9;
                  case "diamond":
                    return .5 * ss * ss / Math.sqrt(3);
                  case "square":
                    return ss * ss;
                  case "star":
                    var Ts = 18 * zs;
                    return 1.25 * ss * ss * (Math.tan(Ts) - Math.tan(2 * Ts) * Math.pow(Math.tan(Ts), 2));
                  case "triangle":
                    return Math.sqrt(3) * ss * ss / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ss * ss / 8;
                  default:
                    return Math.PI * ss * ss / 4
                }
              }(Ks, Fs, fs));
            return Qs()
          }()
        })) : null
      };
    Ys.registerSymbol = function(ss, Qs) {
      Es["symbol".concat(Ds()(ss))] = Qs
    }
  },
  7434: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => is,
      i: () => Ws,
      k: () => Vs,
      l: () => Es,
      n: () => zs
    });
    var Ts = fs(53),
      ws = fs(6416),
      Ds = fs.n(ws),
      Ks = fs(7438),
      ls = fs.n(Ks),
      Fs = fs(7451),
      vs = fs.n(Fs),
      Us = fs(7327),
      Hs = fs.n(Us),
      as = fs(7244),
      Bs = fs(6216),
      Os = fs(7249),
      As = fs(6590);

    function Ms(ss) {
      return Ms = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ms(ss)
    }

    function ys() {
      return ys = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs) Object.prototype.hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, ys.apply(this, arguments)
    }

    function es(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return ns(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return ns(ss, Qs)
      }(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ns(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Ns(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function cs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ns(Object(fs), !0).forEach((function(Qs) {
          Gs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ns(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Gs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Ms(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Ms(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ms(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Cs = function(ss, Qs, fs, Ts, ws) {
        var Ds, Ks = fs - Ts;
        return Ds = "M ".concat(ss, ",").concat(Qs), Ds += "L ".concat(ss + fs, ",").concat(Qs), Ds += "L ".concat(ss + fs - Ks / 2, ",").concat(Qs + ws), Ds += "L ".concat(ss + fs - Ks / 2 - Ts, ",").concat(Qs + ws), Ds += "L ".concat(ss, ",").concat(Qs, " Z")
      },
      ks = {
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
      hs = function(ss) {
        var Qs = cs(cs({}, ks), ss),
          fs = (0, Ts.useRef)(),
          ws = es((0, Ts.useState)(-1), 2),
          Ds = ws[0],
          Ks = ws[1];
        (0, Ts.useEffect)((function() {
          if (fs.current && fs.current.getTotalLength) try {
            var ss = fs.current.getTotalLength();
            ss && Ks(ss)
          } catch (Qs) {}
        }), []);
        var ls = Qs.x,
          Fs = Qs.y,
          vs = Qs.upperWidth,
          Us = Qs.lowerWidth,
          Hs = Qs.height,
          as = Qs.className,
          Ms = Qs.animationEasing,
          ns = Qs.animationDuration,
          Ns = Qs.animationBegin,
          Gs = Qs.isUpdateAnimationActive;
        if (ls !== +ls || Fs !== +Fs || vs !== +vs || Us !== +Us || Hs !== +Hs || 0 === vs && 0 === Us || 0 === Hs) return null;
        var hs = (0, Bs.d)("recharts-trapezoid", as);
        return Gs ? Ts.createElement(Os.c, {
          canBegin: Ds > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Hs,
            x: ls,
            y: Fs
          },
          to: {
            upperWidth: vs,
            lowerWidth: Us,
            height: Hs,
            x: ls,
            y: Fs
          },
          duration: ns,
          animationEasing: Ms,
          isActive: Gs
        }, (function(ss) {
          var ws = ss.upperWidth,
            Ks = ss.lowerWidth,
            ls = ss.height,
            Fs = ss.x,
            vs = ss.y;
          return Ts.createElement(Os.c, {
            canBegin: Ds > 0,
            from: "0px ".concat(-1 === Ds ? 1 : Ds, "px"),
            to: "".concat(Ds, "px 0px"),
            attributeName: "strokeDasharray",
            AH: Ns,
            duration: ns,
            easing: Ms
          }, Ts.createElement("path", ys({}, (0, As.b)(Qs, !0), {
            className: hs,
            d: Cs(Fs, vs, ws, Ks, ls),
            ref: fs
          })))
        })) : Ts.createElement("g", null, Ts.createElement("path", ys({}, (0, As.b)(Qs, !0), {
          className: hs,
          d: Cs(ls, Fs, vs, Us, Hs)
        })))
      },
      Zs = fs(7457),
      Ls = fs(7113),
      ds = fs(7182),
      ts = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function rs(ss) {
      return rs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, rs(ss)
    }

    function us(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function Is(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ps(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Is(Object(fs), !0).forEach((function(Qs) {
          xs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Is(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function xs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != rs(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != rs(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == rs(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function qs(ss, Qs) {
      return ps(ps({}, Qs), ss)
    }

    function ms(ss) {
      var Qs = ss.shapeType,
        fs = ss.elementProps;
      switch (Qs) {
        case "rectangle":
          return Ts.createElement(as.d, fs);
        case "trapezoid":
          return Ts.createElement(hs, fs);
        case "sector":
          return Ts.createElement(Zs.d, fs);
        case "symbols":
          if (function(ss) {
              return "symbols" === ss
            }(Qs)) return Ts.createElement(ds.e, fs);
          break;
        default:
          return null
      }
    }

    function is(ss) {
      var Qs, fs = ss.option,
        ws = ss.shapeType,
        Ks = ss.propTransformer,
        Fs = void 0 === Ks ? qs : Ks,
        Us = ss.activeClassName,
        Hs = void 0 === Us ? "recharts-active-shape" : Us,
        as = ss.isActive,
        Bs = us(ss, ts);
      if ((0, Ts.isValidElement)(fs)) Qs = (0, Ts.cloneElement)(fs, ps(ps({}, Bs), function(ss) {
        return (0, Ts.isValidElement)(ss) ? ss.props : ss
      }(fs)));
      else if (Ds()(fs)) Qs = fs(Bs);
      else if (ls()(fs) && !vs()(fs)) {
        var Os = Fs(fs, Bs);
        Qs = Ts.createElement(ms, {
          shapeType: ws,
          elementProps: Os
        })
      } else {
        var As = Bs;
        Qs = Ts.createElement(ms, {
          shapeType: ws,
          elementProps: As
        })
      }
      return as ? Ts.createElement(Ls.e, {
        className: Hs
      }, Qs) : Qs
    }

    function Vs(ss, Qs) {
      return null != Qs && "trapezoids" in ss.props
    }

    function Es(ss, Qs) {
      return null != Qs && "sectors" in ss.props
    }

    function zs(ss, Qs) {
      return null != Qs && "points" in ss.props
    }

    function Ys(ss, Qs) {
      var fs, Ts, ws = ss.x === (null === Qs || void 0 === Qs || null === (fs = Qs.labelViewBox) || void 0 === fs ? void 0 : fs.x) || ss.x === Qs.x,
        Ds = ss.y === (null === Qs || void 0 === Qs || null === (Ts = Qs.labelViewBox) || void 0 === Ts ? void 0 : Ts.y) || ss.y === Qs.y;
      return ws && Ds
    }

    function gs(ss, Qs) {
      var fs = ss.endAngle === Qs.endAngle,
        Ts = ss.startAngle === Qs.startAngle;
      return fs && Ts
    }

    function bs(ss, Qs) {
      var fs = ss.x === Qs.x,
        Ts = ss.y === Qs.y,
        ws = ss.z === Qs.z;
      return fs && Ts && ws
    }

    function Ws(ss) {
      var Qs = ss.activeTooltipItem,
        fs = ss.graphicalItem,
        Ts = ss.itemData,
        ws = function(ss, Qs) {
          var fs;
          return Vs(ss, Qs) ? fs = "trapezoids" : Es(ss, Qs) ? fs = "sectors" : zs(ss, Qs) && (fs = "points"), fs
        }(fs, Qs),
        Ds = function(ss, Qs) {
          var fs, Ts;
          return Vs(ss, Qs) ? null === (fs = Qs.tooltipPayload) || void 0 === fs || null === (fs = fs[0]) || void 0 === fs || null === (fs = fs.payload) || void 0 === fs ? void 0 : fs.payload : Es(ss, Qs) ? null === (Ts = Qs.tooltipPayload) || void 0 === Ts || null === (Ts = Ts[0]) || void 0 === Ts || null === (Ts = Ts.payload) || void 0 === Ts ? void 0 : Ts.payload : zs(ss, Qs) ? Qs.payload : {}
        }(fs, Qs),
        Ks = Ts.filter((function(ss, Ts) {
          var Ks = Hs()(Ds, ss),
            ls = fs.props[ws].filter((function(ss) {
              var Ts = function(ss, Qs) {
                var fs;
                return Vs(ss, Qs) ? fs = Ys : Es(ss, Qs) ? fs = gs : zs(ss, Qs) && (fs = bs), fs
              }(fs, Qs);
              return Ts(ss, Qs)
            })),
            Fs = fs.props[ws].indexOf(ls[ls.length - 1]);
          return Ks && Ts === Fs
        }));
      return Ts.indexOf(Ks[Ks.length - 1])
    }
  },
  7375: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => cs,
      i: () => ys,
      l: () => Gs,
      o: () => ns,
      r: () => es
    });
    var Ts = fs(7380),
      ws = fs.n(Ts),
      Ds = fs(7397),
      Ks = fs.n(Ds),
      ls = fs(7264),
      Fs = fs(6590),
      vs = fs(6307),
      Us = fs(7414);

    function Hs(ss) {
      return Hs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Hs(ss)
    }

    function as(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ms(Ts.key), Ts)
      }
    }

    function Bs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Os(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Bs(Object(fs), !0).forEach((function(Qs) {
          As(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Bs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function As(ss, Qs, fs) {
      return (Qs = Ms(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Ms(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != Hs(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != Hs(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Hs(Qs) ? Qs : Qs + ""
    }
    var ys = function(ss, Qs, fs, Ts, ws) {
        var Ds = ss.width,
          Ks = ss.height,
          Hs = ss.layout,
          as = ss.children,
          Bs = Object.keys(Qs),
          Ms = {
            left: fs.left,
            leftMirror: fs.left,
            right: Ds - fs.right,
            rightMirror: Ds - fs.right,
            top: fs.top,
            topMirror: fs.top,
            bottom: Ks - fs.bottom,
            bottomMirror: Ks - fs.bottom
          },
          ys = !!(0, Fs.i)(as, Us.e);
        return Bs.reduce((function(Ds, Ks) {
          var Fs, Us, as, Bs, es, ns = Qs[Ks],
            Ns = ns.orientation,
            cs = ns.domain,
            Gs = ns.padding,
            Cs = void 0 === Gs ? {} : Gs,
            ks = ns.mirror,
            hs = ns.reversed,
            Zs = "".concat(Ns).concat(ks ? "Mirror" : "");
          if ("number" === ns.type && ("gap" === ns.padding || "no-gap" === ns.padding)) {
            var Ls = cs[1] - cs[0],
              ds = 1 / 0,
              ts = ns.categoricalDomain.sort(vs.d);
            if (ts.forEach((function(ss, Qs) {
                Qs > 0 && (ds = Math.min((ss || 0) - (ts[Qs - 1] || 0), ds))
              })), Number.isFinite(ds)) {
              var rs = ds / Ls,
                us = "vertical" === ns.layout ? fs.height : fs.width;
              if ("gap" === ns.padding && (Fs = rs * us / 2), "no-gap" === ns.padding) {
                var Is = (0, vs.l)(ss.barCategoryGap, rs * us),
                  ps = rs * us / 2;
                Fs = ps - Is - (ps - Is) / us * Is
              }
            }
          }
          Us = "xAxis" === Ts ? [fs.left + (Cs.left || 0) + (Fs || 0), fs.left + fs.width - (Cs.right || 0) - (Fs || 0)] : "yAxis" === Ts ? "horizontal" === Hs ? [fs.top + fs.height - (Cs.bottom || 0), fs.top + (Cs.top || 0)] : [fs.top + (Cs.top || 0) + (Fs || 0), fs.top + fs.height - (Cs.bottom || 0) - (Fs || 0)] : ns.range, hs && (Us = [Us[1], Us[0]]);
          var xs = (0, ls.hb)(ns, ws, ys),
            qs = xs.scale,
            ms = xs.realScaleType;
          qs.domain(cs).range(Us), (0, ls.h)(qs);
          var is = (0, ls.W)(qs, Os(Os({}, ns), {}, {
            realScaleType: ms
          }));
          "xAxis" === Ts ? (es = "top" === Ns && !ks || "bottom" === Ns && ks, as = fs.left, Bs = Ms[Zs] - es * ns.height) : "yAxis" === Ts && (es = "left" === Ns && !ks || "right" === Ns && ks, as = Ms[Zs] - es * ns.width, Bs = fs.top);
          var Vs = Os(Os(Os({}, ns), is), {}, {
            realScaleType: ms,
            x: as,
            y: Bs,
            scale: qs,
            width: "xAxis" === Ts ? fs.width : ns.width,
            height: "yAxis" === Ts ? fs.height : ns.height
          });
          return Vs.bandSize = (0, ls.p)(Vs, is), ns.hide || "xAxis" !== Ts ? ns.hide || (Ms[Zs] += (es ? -1 : 1) * Vs.width) : Ms[Zs] += (es ? -1 : 1) * Vs.height, Os(Os({}, Ds), {}, As({}, Ks, Vs))
        }), {})
      },
      es = function(ss, Qs) {
        var fs = ss.x,
          Ts = ss.y,
          ws = Qs.x,
          Ds = Qs.y;
        return {
          x: Math.min(fs, ws),
          y: Math.min(Ts, Ds),
          width: Math.abs(ws - fs),
          height: Math.abs(Ds - Ts)
        }
      },
      ns = function(ss) {
        var Qs = ss.x1,
          fs = ss.y1,
          Ts = ss.x2,
          ws = ss.y2;
        return es({
          x: Qs,
          y: fs
        }, {
          x: Ts,
          y: ws
        })
      },
      Ns = function() {
        function ss(Qs) {
          ! function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.scale = Qs
        }
        return Qs = ss, fs = [{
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
          value: function(ss) {
            var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              fs = Qs.bandAware,
              Ts = Qs.position;
            if (void 0 !== ss) {
              if (Ts) switch (Ts) {
                case "start":
                default:
                  return this.scale(ss);
                case "middle":
                  var ws = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ss) + ws;
                case "end":
                  var Ds = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ss) + Ds
              }
              if (fs) {
                var Ks = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ss) + Ks
              }
              return this.scale(ss)
            }
          }
        }, {
          key: "isInRange",
          value: function(ss) {
            var Qs = this.range(),
              fs = Qs[0],
              Ts = Qs[Qs.length - 1];
            return fs <= Ts ? ss >= fs && ss <= Ts : ss >= Ts && ss <= fs
          }
        }], Ts = [{
          key: "create",
          value: function(Qs) {
            return new ss(Qs)
          }
        }], fs && as(Qs.prototype, fs), Ts && as(Qs, Ts), Object.defineProperty(Qs, "prototype", {
          writable: !1
        }), Qs;
        var Qs, fs, Ts
      }();
    As(Ns, "EPS", 1e-4);
    var cs = function(ss) {
      var Qs = Object.keys(ss).reduce((function(Qs, fs) {
        return Os(Os({}, Qs), {}, As({}, fs, Ns.create(ss[fs])))
      }), {});
      return Os(Os({}, Qs), {}, {
        apply: function(ss) {
          var fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ts = fs.bandAware,
            Ds = fs.position;
          return ws()(ss, (function(ss, fs) {
            return Qs[fs].apply(ss, {
              bandAware: Ts,
              position: Ds
            })
          }))
        },
        isInRange: function(ss) {
          return Ks()(ss, (function(ss, fs) {
            return Qs[fs].isInRange(ss)
          }))
        }
      })
    };
    var Gs = function(ss) {
      var Qs = ss.width,
        fs = ss.height,
        Ts = function(ss) {
          return (ss % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        ws = Ts * Math.PI / 180,
        Ds = Math.atan(fs / Qs),
        Ks = ws > Ds && ws < Math.PI - Ds ? fs / Math.sin(ws) : Qs / Math.cos(ws);
      return Math.abs(Ks)
    }
  },
  7264: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => xK,
      d: () => rK,
      h: () => XK,
      l: () => gK,
      m: () => RK,
      p: () => Ul,
      q: () => pK,
      u: () => IK,
      x: () => wl,
      A: () => Tl,
      E: () => fl,
      F: () => EK,
      H: () => JK,
      J: () => iK,
      N: () => Kl,
      O: () => uK,
      P: () => sl,
      R: () => Dl,
      S: () => zK,
      W: () => Ql,
      X: () => al,
      _: () => tK,
      $: () => VK,
      cb: () => Hl,
      eb: () => mK,
      hb: () => bK,
      lb: () => vl,
      ob: () => PK
    });
    var Ts = {};
    fs.r(Ts), fs.d(Ts, {
      scaleBand: () => ws.d,
      scaleDiverging: () => BD,
      scaleDivergingLog: () => OD,
      scaleDivergingPow: () => MD,
      scaleDivergingSqrt: () => yD,
      scaleDivergingSymlog: () => AD,
      scaleIdentity: () => PQ,
      scaleImplicit: () => Hf.d,
      scaleLinear: () => RQ,
      scaleLog: () => Kf,
      scaleOrdinal: () => Hf.b,
      scalePoint: () => ws.g,
      scalePow: () => Mf,
      scaleQuantile: () => df,
      scaleQuantize: () => tf,
      scaleRadial: () => nf,
      scaleSequential: () => KD,
      scaleSequentialLog: () => lD,
      scaleSequentialPow: () => vD,
      scaleSequentialQuantile: () => HD,
      scaleSequentialSqrt: () => UD,
      scaleSequentialSymlog: () => FD,
      scaleSqrt: () => yf,
      scaleSymlog: () => Uf,
      scaleThreshold: () => Jf,
      scaleTime: () => fD,
      scaleUtc: () => TD,
      tickFormat: () => WQ
    });
    var ws = fs(7268);
    const Ds = Math.sqrt(50),
      Ks = Math.sqrt(10),
      ls = Math.sqrt(2);

    function Fs(ss, Qs, fs) {
      const Ts = (Qs - ss) / Math.max(0, fs),
        ws = Math.floor(Math.log10(Ts)),
        vs = Ts / Math.pow(10, ws),
        Us = vs >= Ds ? 10 : vs >= Ks ? 5 : vs >= ls ? 2 : 1;
      let Hs, as, Bs;
      return ws < 0 ? (Bs = Math.pow(10, -ws) / Us, Hs = Math.round(ss * Bs), as = Math.round(Qs * Bs), Hs / Bs < ss && ++Hs, as / Bs > Qs && --as, Bs = -Bs) : (Bs = Math.pow(10, ws) * Us, Hs = Math.round(ss / Bs), as = Math.round(Qs / Bs), Hs * Bs < ss && ++Hs, as * Bs > Qs && --as), as < Hs && .5 <= fs && fs < 2 ? Fs(ss, Qs, 2 * fs) : [Hs, as, Bs]
    }

    function vs(ss, Qs, fs) {
      if (!((fs = +fs) > 0)) return [];
      if ((ss = +ss) === (Qs = +Qs)) return [ss];
      const Ts = Qs < ss,
        [ws, Ds, Ks] = Ts ? Fs(Qs, ss, fs) : Fs(ss, Qs, fs);
      if (!(Ds >= ws)) return [];
      const ls = Ds - ws + 1,
        vs = new Array(ls);
      if (Ts)
        if (Ks < 0)
          for (let Fs = 0; Fs < ls; ++Fs) vs[Fs] = (Ds - Fs) / -Ks;
        else
          for (let Fs = 0; Fs < ls; ++Fs) vs[Fs] = (Ds - Fs) * Ks;
      else if (Ks < 0)
        for (let Fs = 0; Fs < ls; ++Fs) vs[Fs] = (ws + Fs) / -Ks;
      else
        for (let Fs = 0; Fs < ls; ++Fs) vs[Fs] = (ws + Fs) * Ks;
      return vs
    }

    function Us(ss, Qs, fs) {
      return Fs(ss = +ss, Qs = +Qs, fs = +fs)[2]
    }

    function Hs(ss, Qs, fs) {
      fs = +fs;
      const Ts = (Qs = +Qs) < (ss = +ss),
        ws = Ts ? Us(Qs, ss, fs) : Us(ss, Qs, fs);
      return (Ts ? -1 : 1) * (ws < 0 ? 1 / -ws : ws)
    }

    function as(ss, Qs) {
      return null == ss || null == Qs ? NaN : ss < Qs ? -1 : ss > Qs ? 1 : ss >= Qs ? 0 : NaN
    }

    function Bs(ss, Qs) {
      return null == ss || null == Qs ? NaN : Qs < ss ? -1 : Qs > ss ? 1 : Qs >= ss ? 0 : NaN
    }

    function Os(ss) {
      let Qs, fs, Ts;

      function ws(ss, Ts) {
        let ws = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
        if (ws < Ds) {
          if (0 !== Qs(Ts, Ts)) return Ds;
          do {
            const Qs = ws + Ds >>> 1;
            fs(ss[Qs], Ts) < 0 ? ws = Qs + 1 : Ds = Qs
          } while (ws < Ds)
        }
        return ws
      }
      return 2 !== ss.length ? (Qs = as, fs = (Qs, fs) => as(ss(Qs), fs), Ts = (Qs, fs) => ss(Qs) - fs) : (Qs = ss === as || ss === Bs ? ss : As, fs = ss, Ts = ss), {
        left: ws,
        center: function(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Ds = ws(ss, Qs, fs, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length) - 1);
          return Ds > fs && Ts(ss[Ds - 1], Qs) > -Ts(ss[Ds], Qs) ? Ds - 1 : Ds
        },
        right: function(ss, Ts) {
          let ws = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          if (ws < Ds) {
            if (0 !== Qs(Ts, Ts)) return Ds;
            do {
              const Qs = ws + Ds >>> 1;
              fs(ss[Qs], Ts) <= 0 ? ws = Qs + 1 : Ds = Qs
            } while (ws < Ds)
          }
          return ws
        }
      }
    }

    function As() {
      return 0
    }

    function Ms(ss) {
      return null === ss ? NaN : +ss
    }
    const ys = Os(as),
      es = ys.right,
      ns = (ys.left, Os(Ms).center, es);

    function Ns(ss, Qs, fs) {
      ss.prototype = Qs.prototype = fs, fs.constructor = ss
    }

    function cs(ss, Qs) {
      var fs = Object.create(ss.prototype);
      for (var Ts in Qs) fs[Ts] = Qs[Ts];
      return fs
    }

    function Gs() {}
    var Cs = .7,
      ks = 1 / Cs,
      hs = "\\s*([+-]?\\d+)\\s*",
      Zs = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Ls = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      ds = /^#([0-9a-f]{3,8})$/,
      ts = new RegExp(`^rgb\\(${hs},${hs},${hs}\\)$`),
      rs = new RegExp(`^rgb\\(${Ls},${Ls},${Ls}\\)$`),
      us = new RegExp(`^rgba\\(${hs},${hs},${hs},${Zs}\\)$`),
      Is = new RegExp(`^rgba\\(${Ls},${Ls},${Ls},${Zs}\\)$`),
      ps = new RegExp(`^hsl\\(${Zs},${Ls},${Ls}\\)$`),
      xs = new RegExp(`^hsla\\(${Zs},${Ls},${Ls},${Zs}\\)$`),
      qs = {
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

    function ms() {
      return this.rgb().formatHex()
    }

    function is() {
      return this.rgb().formatRgb()
    }

    function Vs(ss) {
      var Qs, fs;
      return ss = (ss + "").trim().toLowerCase(), (Qs = ds.exec(ss)) ? (fs = Qs[1].length, Qs = parseInt(Qs[1], 16), 6 === fs ? Es(Qs) : 3 === fs ? new gs(Qs >> 8 & 15 | Qs >> 4 & 240, Qs >> 4 & 15 | 240 & Qs, (15 & Qs) << 4 | 15 & Qs, 1) : 8 === fs ? zs(Qs >> 24 & 255, Qs >> 16 & 255, Qs >> 8 & 255, (255 & Qs) / 255) : 4 === fs ? zs(Qs >> 12 & 15 | Qs >> 8 & 240, Qs >> 8 & 15 | Qs >> 4 & 240, Qs >> 4 & 15 | 240 & Qs, ((15 & Qs) << 4 | 15 & Qs) / 255) : null) : (Qs = ts.exec(ss)) ? new gs(Qs[1], Qs[2], Qs[3], 1) : (Qs = rs.exec(ss)) ? new gs(255 * Qs[1] / 100, 255 * Qs[2] / 100, 255 * Qs[3] / 100, 1) : (Qs = us.exec(ss)) ? zs(Qs[1], Qs[2], Qs[3], Qs[4]) : (Qs = Is.exec(ss)) ? zs(255 * Qs[1] / 100, 255 * Qs[2] / 100, 255 * Qs[3] / 100, Qs[4]) : (Qs = ps.exec(ss)) ? os(Qs[1], Qs[2] / 100, Qs[3] / 100, 1) : (Qs = xs.exec(ss)) ? os(Qs[1], Qs[2] / 100, Qs[3] / 100, Qs[4]) : qs.hasOwnProperty(ss) ? Es(qs[ss]) : "transparent" === ss ? new gs(NaN, NaN, NaN, 0) : null
    }

    function Es(ss) {
      return new gs(ss >> 16 & 255, ss >> 8 & 255, 255 & ss, 1)
    }

    function zs(ss, Qs, fs, Ts) {
      return Ts <= 0 && (ss = Qs = fs = NaN), new gs(ss, Qs, fs, Ts)
    }

    function Ys(ss, Qs, fs, Ts) {
      return 1 === arguments.length ? ((ws = ss) instanceof Gs || (ws = Vs(ws)), ws ? new gs((ws = ws.rgb()).r, ws.g, ws.b, ws.opacity) : new gs) : new gs(ss, Qs, fs, null == Ts ? 1 : Ts);
      var ws
    }

    function gs(ss, Qs, fs, Ts) {
      this.r = +ss, this.g = +Qs, this.b = +fs, this.opacity = +Ts
    }

    function bs() {
      return `#${Ps(this.r)}${Ps(this.g)}${Ps(this.b)}`
    }

    function Ws() {
      const ss = Xs(this.opacity);
      return `${1===ss?"rgb(":"rgba("}${Rs(this.r)}, ${Rs(this.g)}, ${Rs(this.b)}${1===ss?")":`, ${ss})`}`
    }

    function Xs(ss) {
      return isNaN(ss) ? 1 : Math.max(0, Math.min(1, ss))
    }

    function Rs(ss) {
      return Math.max(0, Math.min(255, Math.round(ss) || 0))
    }

    function Ps(ss) {
      return ((ss = Rs(ss)) < 16 ? "0" : "") + ss.toString(16)
    }

    function os(ss, Qs, fs, Ts) {
      return Ts <= 0 ? ss = Qs = fs = NaN : fs <= 0 || fs >= 1 ? ss = Qs = NaN : Qs <= 0 && (ss = NaN), new sQ(ss, Qs, fs, Ts)
    }

    function Ss(ss) {
      if (ss instanceof sQ) return new sQ(ss.h, ss.s, ss.l, ss.opacity);
      if (ss instanceof Gs || (ss = Vs(ss)), !ss) return new sQ;
      if (ss instanceof sQ) return ss;
      var Qs = (ss = ss.rgb()).r / 255,
        fs = ss.g / 255,
        Ts = ss.b / 255,
        ws = Math.min(Qs, fs, Ts),
        Ds = Math.max(Qs, fs, Ts),
        Ks = NaN,
        ls = Ds - ws,
        Fs = (Ds + ws) / 2;
      return ls ? (Ks = Qs === Ds ? (fs - Ts) / ls + 6 * (fs < Ts) : fs === Ds ? (Ts - Qs) / ls + 2 : (Qs - fs) / ls + 4, ls /= Fs < .5 ? Ds + ws : 2 - Ds - ws, Ks *= 60) : ls = Fs > 0 && Fs < 1 ? 0 : Ks, new sQ(Ks, ls, Fs, ss.opacity)
    }

    function sQ(ss, Qs, fs, Ts) {
      this.h = +ss, this.s = +Qs, this.l = +fs, this.opacity = +Ts
    }

    function QQ(ss) {
      return (ss = (ss || 0) % 360) < 0 ? ss + 360 : ss
    }

    function fQ(ss) {
      return Math.max(0, Math.min(1, ss || 0))
    }

    function TQ(ss, Qs, fs) {
      return 255 * (ss < 60 ? Qs + (fs - Qs) * ss / 60 : ss < 180 ? fs : ss < 240 ? Qs + (fs - Qs) * (240 - ss) / 60 : Qs)
    }

    function wQ(ss, Qs, fs, Ts, ws) {
      var Ds = ss * ss,
        Ks = Ds * ss;
      return ((1 - 3 * ss + 3 * Ds - Ks) * Qs + (4 - 6 * Ds + 3 * Ks) * fs + (1 + 3 * ss + 3 * Ds - 3 * Ks) * Ts + Ks * ws) / 6
    }
    Ns(Gs, Vs, {
      copy(ss) {
        return Object.assign(new this.constructor, this, ss)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: ms,
      formatHex: ms,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Ss(this).formatHsl()
      },
      formatRgb: is,
      toString: is
    }), Ns(gs, Ys, cs(Gs, {
      brighter(ss) {
        return ss = null == ss ? ks : Math.pow(ks, ss), new gs(this.r * ss, this.g * ss, this.b * ss, this.opacity)
      },
      darker(ss) {
        return ss = null == ss ? Cs : Math.pow(Cs, ss), new gs(this.r * ss, this.g * ss, this.b * ss, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new gs(Rs(this.r), Rs(this.g), Rs(this.b), Xs(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: bs,
      formatHex: bs,
      formatHex8: function() {
        return `#${Ps(this.r)}${Ps(this.g)}${Ps(this.b)}${Ps(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Ws,
      toString: Ws
    })), Ns(sQ, (function(ss, Qs, fs, Ts) {
      return 1 === arguments.length ? Ss(ss) : new sQ(ss, Qs, fs, null == Ts ? 1 : Ts)
    }), cs(Gs, {
      brighter(ss) {
        return ss = null == ss ? ks : Math.pow(ks, ss), new sQ(this.h, this.s, this.l * ss, this.opacity)
      },
      darker(ss) {
        return ss = null == ss ? Cs : Math.pow(Cs, ss), new sQ(this.h, this.s, this.l * ss, this.opacity)
      },
      rgb() {
        var ss = this.h % 360 + 360 * (this.h < 0),
          Qs = isNaN(ss) || isNaN(this.s) ? 0 : this.s,
          fs = this.l,
          Ts = fs + (fs < .5 ? fs : 1 - fs) * Qs,
          ws = 2 * fs - Ts;
        return new gs(TQ(ss >= 240 ? ss - 240 : ss + 120, ws, Ts), TQ(ss, ws, Ts), TQ(ss < 120 ? ss + 240 : ss - 120, ws, Ts), this.opacity)
      },
      clamp() {
        return new sQ(QQ(this.h), fQ(this.s), fQ(this.l), Xs(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ss = Xs(this.opacity);
        return `${1===ss?"hsl(":"hsla("}${QQ(this.h)}, ${100*fQ(this.s)}%, ${100*fQ(this.l)}%${1===ss?")":`, ${ss})`}`
      }
    }));
    const DQ = ss => () => ss;

    function KQ(ss, Qs) {
      return function(fs) {
        return ss + fs * Qs
      }
    }

    function lQ(ss) {
      return 1 === (ss = +ss) ? FQ : function(Qs, fs) {
        return fs - Qs ? function(ss, Qs, fs) {
          return ss = Math.pow(ss, fs), Qs = Math.pow(Qs, fs) - ss, fs = 1 / fs,
            function(Ts) {
              return Math.pow(ss + Ts * Qs, fs)
            }
        }(Qs, fs, ss) : DQ(isNaN(Qs) ? fs : Qs)
      }
    }

    function FQ(ss, Qs) {
      var fs = Qs - ss;
      return fs ? KQ(ss, fs) : DQ(isNaN(ss) ? Qs : ss)
    }
    const vQ = function ss(Qs) {
      var fs = lQ(Qs);

      function Ts(ss, Qs) {
        var Ts = fs((ss = Ys(ss)).r, (Qs = Ys(Qs)).r),
          ws = fs(ss.g, Qs.g),
          Ds = fs(ss.b, Qs.b),
          Ks = FQ(ss.opacity, Qs.opacity);
        return function(Qs) {
          return ss.r = Ts(Qs), ss.g = ws(Qs), ss.b = Ds(Qs), ss.opacity = Ks(Qs), ss + ""
        }
      }
      return Ts.gamma = ss, Ts
    }(1);

    function UQ(ss) {
      return function(Qs) {
        var fs, Ts, ws = Qs.length,
          Ds = new Array(ws),
          Ks = new Array(ws),
          ls = new Array(ws);
        for (fs = 0; fs < ws; ++fs) Ts = Ys(Qs[fs]), Ds[fs] = Ts.r || 0, Ks[fs] = Ts.g || 0, ls[fs] = Ts.b || 0;
        return Ds = ss(Ds), Ks = ss(Ks), ls = ss(ls), Ts.opacity = 1,
          function(ss) {
            return Ts.r = Ds(ss), Ts.g = Ks(ss), Ts.b = ls(ss), Ts + ""
          }
      }
    }
    UQ((function(ss) {
      var Qs = ss.length - 1;
      return function(fs) {
        var Ts = fs <= 0 ? fs = 0 : fs >= 1 ? (fs = 1, Qs - 1) : Math.floor(fs * Qs),
          ws = ss[Ts],
          Ds = ss[Ts + 1],
          Ks = Ts > 0 ? ss[Ts - 1] : 2 * ws - Ds,
          ls = Ts < Qs - 1 ? ss[Ts + 2] : 2 * Ds - ws;
        return wQ((fs - Ts / Qs) * Qs, Ks, ws, Ds, ls)
      }
    })), UQ((function(ss) {
      var Qs = ss.length;
      return function(fs) {
        var Ts = Math.floor(((fs %= 1) < 0 ? ++fs : fs) * Qs),
          ws = ss[(Ts + Qs - 1) % Qs],
          Ds = ss[Ts % Qs],
          Ks = ss[(Ts + 1) % Qs],
          ls = ss[(Ts + 2) % Qs];
        return wQ((fs - Ts / Qs) * Qs, ws, Ds, Ks, ls)
      }
    }));

    function HQ(ss, Qs) {
      var fs, Ts = Qs ? Qs.length : 0,
        ws = ss ? Math.min(Ts, ss.length) : 0,
        Ds = new Array(ws),
        Ks = new Array(Ts);
      for (fs = 0; fs < ws; ++fs) Ds[fs] = nQ(ss[fs], Qs[fs]);
      for (; fs < Ts; ++fs) Ks[fs] = Qs[fs];
      return function(ss) {
        for (fs = 0; fs < ws; ++fs) Ks[fs] = Ds[fs](ss);
        return Ks
      }
    }

    function aQ(ss, Qs) {
      var fs = new Date;
      return ss = +ss, Qs = +Qs,
        function(Ts) {
          return fs.setTime(ss * (1 - Ts) + Qs * Ts), fs
        }
    }

    function BQ(ss, Qs) {
      return ss = +ss, Qs = +Qs,
        function(fs) {
          return ss * (1 - fs) + Qs * fs
        }
    }

    function OQ(ss, Qs) {
      var fs, Ts = {},
        ws = {};
      for (fs in null !== ss && "object" === typeof ss || (ss = {}), null !== Qs && "object" === typeof Qs || (Qs = {}), Qs) fs in ss ? Ts[fs] = nQ(ss[fs], Qs[fs]) : ws[fs] = Qs[fs];
      return function(ss) {
        for (fs in Ts) ws[fs] = Ts[fs](ss);
        return ws
      }
    }
    var AQ = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      MQ = new RegExp(AQ.source, "g");

    function yQ(ss, Qs) {
      var fs, Ts, ws, Ds = AQ.lastIndex = MQ.lastIndex = 0,
        Ks = -1,
        ls = [],
        Fs = [];
      for (ss += "", Qs += "";
        (fs = AQ.exec(ss)) && (Ts = MQ.exec(Qs));)(ws = Ts.index) > Ds && (ws = Qs.slice(Ds, ws), ls[Ks] ? ls[Ks] += ws : ls[++Ks] = ws), (fs = fs[0]) === (Ts = Ts[0]) ? ls[Ks] ? ls[Ks] += Ts : ls[++Ks] = Ts : (ls[++Ks] = null, Fs.push({
        i: Ks,
        x: BQ(fs, Ts)
      })), Ds = MQ.lastIndex;
      return Ds < Qs.length && (ws = Qs.slice(Ds), ls[Ks] ? ls[Ks] += ws : ls[++Ks] = ws), ls.length < 2 ? Fs[0] ? function(ss) {
        return function(Qs) {
          return ss(Qs) + ""
        }
      }(Fs[0].x) : function(ss) {
        return function() {
          return ss
        }
      }(Qs) : (Qs = Fs.length, function(ss) {
        for (var fs, Ts = 0; Ts < Qs; ++Ts) ls[(fs = Fs[Ts]).i] = fs.x(ss);
        return ls.join("")
      })
    }

    function eQ(ss, Qs) {
      Qs || (Qs = []);
      var fs, Ts = ss ? Math.min(Qs.length, ss.length) : 0,
        ws = Qs.slice();
      return function(Ds) {
        for (fs = 0; fs < Ts; ++fs) ws[fs] = ss[fs] * (1 - Ds) + Qs[fs] * Ds;
        return ws
      }
    }

    function nQ(ss, Qs) {
      var fs, Ts, ws = typeof Qs;
      return null == Qs || "boolean" === ws ? DQ(Qs) : ("number" === ws ? BQ : "string" === ws ? (fs = Vs(Qs)) ? (Qs = fs, vQ) : yQ : Qs instanceof Vs ? vQ : Qs instanceof Date ? aQ : (Ts = Qs, !ArrayBuffer.isView(Ts) || Ts instanceof DataView ? Array.isArray(Qs) ? HQ : "function" !== typeof Qs.valueOf && "function" !== typeof Qs.toString || isNaN(Qs) ? OQ : BQ : eQ))(ss, Qs)
    }

    function NQ(ss, Qs) {
      return ss = +ss, Qs = +Qs,
        function(fs) {
          return Math.round(ss * (1 - fs) + Qs * fs)
        }
    }

    function cQ(ss) {
      return +ss
    }
    var GQ = [0, 1];

    function jQ(ss) {
      return ss
    }

    function CQ(ss, Qs) {
      return (Qs -= ss = +ss) ? function(fs) {
        return (fs - ss) / Qs
      } : (fs = isNaN(Qs) ? NaN : .5, function() {
        return fs
      });
      var fs
    }

    function kQ(ss, Qs, fs) {
      var Ts = ss[0],
        ws = ss[1],
        Ds = Qs[0],
        Ks = Qs[1];
      return ws < Ts ? (Ts = CQ(ws, Ts), Ds = fs(Ks, Ds)) : (Ts = CQ(Ts, ws), Ds = fs(Ds, Ks)),
        function(ss) {
          return Ds(Ts(ss))
        }
    }

    function hQ(ss, Qs, fs) {
      var Ts = Math.min(ss.length, Qs.length) - 1,
        ws = new Array(Ts),
        Ds = new Array(Ts),
        Ks = -1;
      for (ss[Ts] < ss[0] && (ss = ss.slice().reverse(), Qs = Qs.slice().reverse()); ++Ks < Ts;) ws[Ks] = CQ(ss[Ks], ss[Ks + 1]), Ds[Ks] = fs(Qs[Ks], Qs[Ks + 1]);
      return function(Qs) {
        var fs = ns(ss, Qs, 1, Ts) - 1;
        return Ds[fs](ws[fs](Qs))
      }
    }

    function ZQ(ss, Qs) {
      return Qs.domain(ss.domain()).range(ss.range()).interpolate(ss.interpolate()).clamp(ss.clamp()).unknown(ss.unknown())
    }

    function LQ() {
      var ss, Qs, fs, Ts, ws, Ds, Ks = GQ,
        ls = GQ,
        Fs = nQ,
        vs = jQ;

      function Us() {
        var ss = Math.min(Ks.length, ls.length);
        return vs !== jQ && (vs = function(ss, Qs) {
          var fs;
          return ss > Qs && (fs = ss, ss = Qs, Qs = fs),
            function(fs) {
              return Math.max(ss, Math.min(Qs, fs))
            }
        }(Ks[0], Ks[ss - 1])), Ts = ss > 2 ? hQ : kQ, ws = Ds = null, Hs
      }

      function Hs(Qs) {
        return null == Qs || isNaN(Qs = +Qs) ? fs : (ws || (ws = Ts(Ks.map(ss), ls, Fs)))(ss(vs(Qs)))
      }
      return Hs.invert = function(fs) {
          return vs(Qs((Ds || (Ds = Ts(ls, Ks.map(ss), BQ)))(fs)))
        }, Hs.domain = function(ss) {
          return arguments.length ? (Ks = Array.from(ss, cQ), Us()) : Ks.slice()
        }, Hs.range = function(ss) {
          return arguments.length ? (ls = Array.from(ss), Us()) : ls.slice()
        }, Hs.rangeRound = function(ss) {
          return ls = Array.from(ss), Fs = NQ, Us()
        }, Hs.clamp = function(ss) {
          return arguments.length ? (vs = !!ss || jQ, Us()) : vs !== jQ
        }, Hs.interpolate = function(ss) {
          return arguments.length ? (Fs = ss, Us()) : Fs
        }, Hs.unknown = function(ss) {
          return arguments.length ? (fs = ss, Hs) : fs
        },
        function(fs, Ts) {
          return ss = fs, Qs = Ts, Us()
        }
    }

    function dQ() {
      return LQ()(jQ, jQ)
    }
    var tQ, JQ = fs(7272),
      rQ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function uQ(ss) {
      if (!(Qs = rQ.exec(ss))) throw new Error("invalid format: " + ss);
      var Qs;
      return new IQ({
        fill: Qs[1],
        align: Qs[2],
        sign: Qs[3],
        symbol: Qs[4],
        zero: Qs[5],
        width: Qs[6],
        comma: Qs[7],
        precision: Qs[8] && Qs[8].slice(1),
        trim: Qs[9],
        type: Qs[10]
      })
    }

    function IQ(ss) {
      this.fill = void 0 === ss.fill ? " " : ss.fill + "", this.align = void 0 === ss.align ? ">" : ss.align + "", this.sign = void 0 === ss.sign ? "-" : ss.sign + "", this.symbol = void 0 === ss.symbol ? "" : ss.symbol + "", this.zero = !!ss.zero, this.width = void 0 === ss.width ? void 0 : +ss.width, this.comma = !!ss.comma, this.precision = void 0 === ss.precision ? void 0 : +ss.precision, this.trim = !!ss.trim, this.type = void 0 === ss.type ? "" : ss.type + ""
    }

    function pQ(ss, Qs) {
      if (!isFinite(ss) || 0 === ss) return null;
      var fs = (ss = Qs ? ss.toExponential(Qs - 1) : ss.toExponential()).indexOf("e"),
        Ts = ss.slice(0, fs);
      return [Ts.length > 1 ? Ts[0] + Ts.slice(2) : Ts, +ss.slice(fs + 1)]
    }

    function xQ(ss) {
      return (ss = pQ(Math.abs(ss))) ? ss[1] : NaN
    }

    function qQ(ss, Qs) {
      var fs = pQ(ss, Qs);
      if (!fs) return ss + "";
      var Ts = fs[0],
        ws = fs[1];
      return ws < 0 ? "0." + new Array(-ws).join("0") + Ts : Ts.length > ws + 1 ? Ts.slice(0, ws + 1) + "." + Ts.slice(ws + 1) : Ts + new Array(ws - Ts.length + 2).join("0")
    }
    uQ.prototype = IQ.prototype, IQ.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const mQ = {
      "%": (ss, Qs) => (100 * ss).toFixed(Qs),
      b: ss => Math.round(ss).toString(2),
      c: ss => ss + "",
      d: function(ss) {
        return Math.abs(ss = Math.round(ss)) >= 1e21 ? ss.toLocaleString("en").replace(/,/g, "") : ss.toString(10)
      },
      e: (ss, Qs) => ss.toExponential(Qs),
      f: (ss, Qs) => ss.toFixed(Qs),
      g: (ss, Qs) => ss.toPrecision(Qs),
      o: ss => Math.round(ss).toString(8),
      p: (ss, Qs) => qQ(100 * ss, Qs),
      r: qQ,
      s: function(ss, Qs) {
        var fs = pQ(ss, Qs);
        if (!fs) return tQ = void 0, ss.toPrecision(Qs);
        var Ts = fs[0],
          ws = fs[1],
          Ds = ws - (tQ = 3 * Math.max(-8, Math.min(8, Math.floor(ws / 3)))) + 1,
          Ks = Ts.length;
        return Ds === Ks ? Ts : Ds > Ks ? Ts + new Array(Ds - Ks + 1).join("0") : Ds > 0 ? Ts.slice(0, Ds) + "." + Ts.slice(Ds) : "0." + new Array(1 - Ds).join("0") + pQ(ss, Math.max(0, Qs + Ds - 1))[0]
      },
      X: ss => Math.round(ss).toString(16).toUpperCase(),
      x: ss => Math.round(ss).toString(16)
    };

    function iQ(ss) {
      return ss
    }
    var VQ, EQ, zQ, YQ = Array.prototype.map,
      gQ = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function bQ(ss) {
      var Qs, fs, Ts = void 0 === ss.grouping || void 0 === ss.thousands ? iQ : (Qs = YQ.call(ss.grouping, Number), fs = ss.thousands + "", function(ss, Ts) {
          for (var ws = ss.length, Ds = [], Ks = 0, ls = Qs[0], Fs = 0; ws > 0 && ls > 0 && (Fs + ls + 1 > Ts && (ls = Math.max(1, Ts - Fs)), Ds.push(ss.substring(ws -= ls, ws + ls)), !((Fs += ls + 1) > Ts));) ls = Qs[Ks = (Ks + 1) % Qs.length];
          return Ds.reverse().join(fs)
        }),
        ws = void 0 === ss.currency ? "" : ss.currency[0] + "",
        Ds = void 0 === ss.currency ? "" : ss.currency[1] + "",
        Ks = void 0 === ss.decimal ? "." : ss.decimal + "",
        ls = void 0 === ss.numerals ? iQ : function(ss) {
          return function(Qs) {
            return Qs.replace(/[0-9]/g, (function(Qs) {
              return ss[+Qs]
            }))
          }
        }(YQ.call(ss.numerals, String)),
        Fs = void 0 === ss.percent ? "%" : ss.percent + "",
        vs = void 0 === ss.minus ? "\u2212" : ss.minus + "",
        Us = void 0 === ss.nan ? "NaN" : ss.nan + "";

      function Hs(ss, Qs) {
        var fs = (ss = uQ(ss)).fill,
          Hs = ss.align,
          as = ss.sign,
          Bs = ss.symbol,
          Os = ss.zero,
          As = ss.width,
          Ms = ss.comma,
          ys = ss.precision,
          es = ss.trim,
          ns = ss.type;
        "n" === ns ? (Ms = !0, ns = "g") : mQ[ns] || (void 0 === ys && (ys = 12), es = !0, ns = "g"), (Os || "0" === fs && "=" === Hs) && (Os = !0, fs = "0", Hs = "=");
        var Ns = (Qs && void 0 !== Qs.prefix ? Qs.prefix : "") + ("$" === Bs ? ws : "#" === Bs && /[boxX]/.test(ns) ? "0" + ns.toLowerCase() : ""),
          cs = ("$" === Bs ? Ds : /[%p]/.test(ns) ? Fs : "") + (Qs && void 0 !== Qs.suffix ? Qs.suffix : ""),
          Gs = mQ[ns],
          Cs = /[defgprs%]/.test(ns);

        function ks(ss) {
          var Qs, ws, Ds, Fs = Ns,
            Bs = cs;
          if ("c" === ns) Bs = Gs(ss) + Bs, ss = "";
          else {
            var ks = (ss = +ss) < 0 || 1 / ss < 0;
            if (ss = isNaN(ss) ? Us : Gs(Math.abs(ss), ys), es && (ss = function(ss) {
                ss: for (var Qs, fs = ss.length, Ts = 1, ws = -1; Ts < fs; ++Ts) switch (ss[Ts]) {
                  case ".":
                    ws = Qs = Ts;
                    break;
                  case "0":
                    0 === ws && (ws = Ts), Qs = Ts;
                    break;
                  default:
                    if (!+ss[Ts]) break ss;
                    ws > 0 && (ws = 0)
                }
                return ws > 0 ? ss.slice(0, ws) + ss.slice(Qs + 1) : ss
              }(ss)), ks && 0 === +ss && "+" !== as && (ks = !1), Fs = (ks ? "(" === as ? as : vs : "-" === as || "(" === as ? "" : as) + Fs, Bs = ("s" !== ns || isNaN(ss) || void 0 === tQ ? "" : gQ[8 + tQ / 3]) + Bs + (ks && "(" === as ? ")" : ""), Cs)
              for (Qs = -1, ws = ss.length; ++Qs < ws;)
                if (48 > (Ds = ss.charCodeAt(Qs)) || Ds > 57) {
                  Bs = (46 === Ds ? Ks + ss.slice(Qs + 1) : ss.slice(Qs)) + Bs, ss = ss.slice(0, Qs);
                  break
                }
          }
          Ms && !Os && (ss = Ts(ss, 1 / 0));
          var hs = Fs.length + ss.length + Bs.length,
            Zs = hs < As ? new Array(As - hs + 1).join(fs) : "";
          switch (Ms && Os && (ss = Ts(Zs + ss, Zs.length ? As - Bs.length : 1 / 0), Zs = ""), Hs) {
            case "<":
              ss = Fs + ss + Bs + Zs;
              break;
            case "=":
              ss = Fs + Zs + ss + Bs;
              break;
            case "^":
              ss = Zs.slice(0, hs = Zs.length >> 1) + Fs + ss + Bs + Zs.slice(hs);
              break;
            default:
              ss = Zs + Fs + ss + Bs
          }
          return ls(ss)
        }
        return ys = void 0 === ys ? 6 : /[gprs]/.test(ns) ? Math.max(1, Math.min(21, ys)) : Math.max(0, Math.min(20, ys)), ks.toString = function() {
          return ss + ""
        }, ks
      }
      return {
        format: Hs,
        formatPrefix: function(ss, Qs) {
          var fs = 3 * Math.max(-8, Math.min(8, Math.floor(xQ(Qs) / 3))),
            Ts = Math.pow(10, -fs),
            ws = Hs(((ss = uQ(ss)).type = "f", ss), {
              suffix: gQ[8 + fs / 3]
            });
          return function(ss) {
            return ws(Ts * ss)
          }
        }
      }
    }

    function WQ(ss, Qs, fs, Ts) {
      var ws, Ds = Hs(ss, Qs, fs);
      switch ((Ts = uQ(null == Ts ? ",f" : Ts)).type) {
        case "s":
          var Ks = Math.max(Math.abs(ss), Math.abs(Qs));
          return null != Ts.precision || isNaN(ws = function(ss, Qs) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(xQ(Qs) / 3))) - xQ(Math.abs(ss)))
          }(Ds, Ks)) || (Ts.precision = ws), zQ(Ts, Ks);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != Ts.precision || isNaN(ws = function(ss, Qs) {
            return ss = Math.abs(ss), Qs = Math.abs(Qs) - ss, Math.max(0, xQ(Qs) - xQ(ss)) + 1
          }(Ds, Math.max(Math.abs(ss), Math.abs(Qs)))) || (Ts.precision = ws - ("e" === Ts.type));
          break;
        case "f":
        case "%":
          null != Ts.precision || isNaN(ws = function(ss) {
            return Math.max(0, -xQ(Math.abs(ss)))
          }(Ds)) || (Ts.precision = ws - 2 * ("%" === Ts.type))
      }
      return EQ(Ts)
    }

    function XQ(ss) {
      var Qs = ss.domain;
      return ss.ticks = function(ss) {
        var fs = Qs();
        return vs(fs[0], fs[fs.length - 1], null == ss ? 10 : ss)
      }, ss.tickFormat = function(ss, fs) {
        var Ts = Qs();
        return WQ(Ts[0], Ts[Ts.length - 1], null == ss ? 10 : ss, fs)
      }, ss.nice = function(fs) {
        null == fs && (fs = 10);
        var Ts, ws, Ds = Qs(),
          Ks = 0,
          ls = Ds.length - 1,
          Fs = Ds[Ks],
          vs = Ds[ls],
          Hs = 10;
        for (vs < Fs && (ws = Fs, Fs = vs, vs = ws, ws = Ks, Ks = ls, ls = ws); Hs-- > 0;) {
          if ((ws = Us(Fs, vs, fs)) === Ts) return Ds[Ks] = Fs, Ds[ls] = vs, Qs(Ds);
          if (ws > 0) Fs = Math.floor(Fs / ws) * ws, vs = Math.ceil(vs / ws) * ws;
          else {
            if (!(ws < 0)) break;
            Fs = Math.ceil(Fs * ws) / ws, vs = Math.floor(vs * ws) / ws
          }
          Ts = ws
        }
        return ss
      }, ss
    }

    function RQ() {
      var ss = dQ();
      return ss.copy = function() {
        return ZQ(ss, RQ())
      }, JQ.f.apply(ss, arguments), XQ(ss)
    }

    function PQ(ss) {
      var Qs;

      function fs(ss) {
        return null == ss || isNaN(ss = +ss) ? Qs : ss
      }
      return fs.invert = fs, fs.domain = fs.range = function(Qs) {
        return arguments.length ? (ss = Array.from(Qs, cQ), fs) : ss.slice()
      }, fs.unknown = function(ss) {
        return arguments.length ? (Qs = ss, fs) : Qs
      }, fs.copy = function() {
        return PQ(ss).unknown(Qs)
      }, ss = arguments.length ? Array.from(ss, cQ) : [0, 1], XQ(fs)
    }

    function oQ(ss, Qs) {
      var fs, Ts = 0,
        ws = (ss = ss.slice()).length - 1,
        Ds = ss[Ts],
        Ks = ss[ws];
      return Ks < Ds && (fs = Ts, Ts = ws, ws = fs, fs = Ds, Ds = Ks, Ks = fs), ss[Ts] = Qs.floor(Ds), ss[ws] = Qs.ceil(Ks), ss
    }

    function SQ(ss) {
      return Math.log(ss)
    }

    function sf(ss) {
      return Math.exp(ss)
    }

    function Qf(ss) {
      return -Math.log(-ss)
    }

    function ff(ss) {
      return -Math.exp(-ss)
    }

    function Tf(ss) {
      return isFinite(ss) ? +("1e" + ss) : ss < 0 ? 0 : ss
    }

    function wf(ss) {
      return (Qs, fs) => -ss(-Qs, fs)
    }

    function Df(ss) {
      const Qs = ss(SQ, sf),
        fs = Qs.domain;
      let Ts, ws, Ds = 10;

      function Ks() {
        return Ts = function(ss) {
          return ss === Math.E ? Math.log : 10 === ss && Math.log10 || 2 === ss && Math.log2 || (ss = Math.log(ss), Qs => Math.log(Qs) / ss)
        }(Ds), ws = function(ss) {
          return 10 === ss ? Tf : ss === Math.E ? Math.exp : Qs => Math.pow(ss, Qs)
        }(Ds), fs()[0] < 0 ? (Ts = wf(Ts), ws = wf(ws), ss(Qf, ff)) : ss(SQ, sf), Qs
      }
      return Qs.base = function(ss) {
        return arguments.length ? (Ds = +ss, Ks()) : Ds
      }, Qs.domain = function(ss) {
        return arguments.length ? (fs(ss), Ks()) : fs()
      }, Qs.ticks = ss => {
        const Qs = fs();
        let Ks = Qs[0],
          ls = Qs[Qs.length - 1];
        const Fs = ls < Ks;
        Fs && ([Ks, ls] = [ls, Ks]);
        let Us, Hs, as = Ts(Ks),
          Bs = Ts(ls);
        const Os = null == ss ? 10 : +ss;
        let As = [];
        if (!(Ds % 1) && Bs - as < Os) {
          if (as = Math.floor(as), Bs = Math.ceil(Bs), Ks > 0) {
            for (; as <= Bs; ++as)
              for (Us = 1; Us < Ds; ++Us)
                if (Hs = as < 0 ? Us / ws(-as) : Us * ws(as), !(Hs < Ks)) {
                  if (Hs > ls) break;
                  As.push(Hs)
                }
          } else
            for (; as <= Bs; ++as)
              for (Us = Ds - 1; Us >= 1; --Us)
                if (Hs = as > 0 ? Us / ws(-as) : Us * ws(as), !(Hs < Ks)) {
                  if (Hs > ls) break;
                  As.push(Hs)
                } 2 * As.length < Os && (As = vs(Ks, ls, Os))
        } else As = vs(as, Bs, Math.min(Bs - as, Os)).map(ws);
        return Fs ? As.reverse() : As
      }, Qs.tickFormat = (ss, fs) => {
        if (null == ss && (ss = 10), null == fs && (fs = 10 === Ds ? "s" : ","), "function" !== typeof fs && (Ds % 1 || null != (fs = uQ(fs)).precision || (fs.trim = !0), fs = EQ(fs)), ss === 1 / 0) return fs;
        const Ks = Math.max(1, Ds * ss / Qs.ticks().length);
        return ss => {
          let Qs = ss / ws(Math.round(Ts(ss)));
          return Qs * Ds < Ds - .5 && (Qs *= Ds), Qs <= Ks ? fs(ss) : ""
        }
      }, Qs.nice = () => fs(oQ(fs(), {
        floor: ss => ws(Math.floor(Ts(ss))),
        ceil: ss => ws(Math.ceil(Ts(ss)))
      })), Qs
    }

    function Kf() {
      const ss = Df(LQ()).domain([1, 10]);
      return ss.copy = () => ZQ(ss, Kf()).base(ss.base()), JQ.f.apply(ss, arguments), ss
    }

    function lf(ss) {
      return function(Qs) {
        return Math.sign(Qs) * Math.log1p(Math.abs(Qs / ss))
      }
    }

    function Ff(ss) {
      return function(Qs) {
        return Math.sign(Qs) * Math.expm1(Math.abs(Qs)) * ss
      }
    }

    function vf(ss) {
      var Qs = 1,
        fs = ss(lf(Qs), Ff(Qs));
      return fs.constant = function(fs) {
        return arguments.length ? ss(lf(Qs = +fs), Ff(Qs)) : Qs
      }, XQ(fs)
    }

    function Uf() {
      var ss = vf(LQ());
      return ss.copy = function() {
        return ZQ(ss, Uf()).constant(ss.constant())
      }, JQ.f.apply(ss, arguments)
    }
    VQ = bQ({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), EQ = VQ.format, zQ = VQ.formatPrefix;
    var Hf = fs(7279);

    function af(ss) {
      return function(Qs) {
        return Qs < 0 ? -Math.pow(-Qs, ss) : Math.pow(Qs, ss)
      }
    }

    function Bf(ss) {
      return ss < 0 ? -Math.sqrt(-ss) : Math.sqrt(ss)
    }

    function Of(ss) {
      return ss < 0 ? -ss * ss : ss * ss
    }

    function Af(ss) {
      var Qs = ss(jQ, jQ),
        fs = 1;
      return Qs.exponent = function(Qs) {
        return arguments.length ? 1 === (fs = +Qs) ? ss(jQ, jQ) : .5 === fs ? ss(Bf, Of) : ss(af(fs), af(1 / fs)) : fs
      }, XQ(Qs)
    }

    function Mf() {
      var ss = Af(LQ());
      return ss.copy = function() {
        return ZQ(ss, Mf()).exponent(ss.exponent())
      }, JQ.f.apply(ss, arguments), ss
    }

    function yf() {
      return Mf.apply(null, arguments).exponent(.5)
    }

    function ef(ss) {
      return Math.sign(ss) * ss * ss
    }

    function nf() {
      var ss, Qs = dQ(),
        fs = [0, 1],
        Ts = !1;

      function ws(fs) {
        var ws = function(ss) {
          return Math.sign(ss) * Math.sqrt(Math.abs(ss))
        }(Qs(fs));
        return isNaN(ws) ? ss : Ts ? Math.round(ws) : ws
      }
      return ws.invert = function(ss) {
        return Qs.invert(ef(ss))
      }, ws.domain = function(ss) {
        return arguments.length ? (Qs.domain(ss), ws) : Qs.domain()
      }, ws.range = function(ss) {
        return arguments.length ? (Qs.range((fs = Array.from(ss, cQ)).map(ef)), ws) : fs.slice()
      }, ws.rangeRound = function(ss) {
        return ws.range(ss).round(!0)
      }, ws.round = function(ss) {
        return arguments.length ? (Ts = !!ss, ws) : Ts
      }, ws.clamp = function(ss) {
        return arguments.length ? (Qs.clamp(ss), ws) : Qs.clamp()
      }, ws.unknown = function(Qs) {
        return arguments.length ? (ss = Qs, ws) : ss
      }, ws.copy = function() {
        return nf(Qs.domain(), fs).round(Ts).clamp(Qs.clamp()).unknown(ss)
      }, JQ.f.apply(ws, arguments), XQ(ws)
    }

    function Nf(ss, Qs) {
      let fs;
      if (void 0 === Qs)
        for (const Ts of ss) null != Ts && (fs < Ts || void 0 === fs && Ts >= Ts) && (fs = Ts);
      else {
        let Ts = -1;
        for (let ws of ss) null != (ws = Qs(ws, ++Ts, ss)) && (fs < ws || void 0 === fs && ws >= ws) && (fs = ws)
      }
      return fs
    }

    function Gf(ss, Qs) {
      let fs;
      if (void 0 === Qs)
        for (const Ts of ss) null != Ts && (fs > Ts || void 0 === fs && Ts >= Ts) && (fs = Ts);
      else {
        let Ts = -1;
        for (let ws of ss) null != (ws = Qs(ws, ++Ts, ss)) && (fs > ws || void 0 === fs && ws >= ws) && (fs = ws)
      }
      return fs
    }

    function jf() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : as;
      if (ss === as) return Cf;
      if ("function" !== typeof ss) throw new TypeError("compare is not a function");
      return (Qs, fs) => {
        const Ts = ss(Qs, fs);
        return Ts || 0 === Ts ? Ts : (0 === ss(fs, fs)) - (0 === ss(Qs, Qs))
      }
    }

    function Cf(ss, Qs) {
      return (null == ss || !(ss >= ss)) - (null == Qs || !(Qs >= Qs)) || (ss < Qs ? -1 : ss > Qs ? 1 : 0)
    }

    function kf(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        ws = arguments.length > 4 ? arguments[4] : void 0;
      if (Qs = Math.floor(Qs), fs = Math.floor(Math.max(0, fs)), Ts = Math.floor(Math.min(ss.length - 1, Ts)), !(fs <= Qs && Qs <= Ts)) return ss;
      for (ws = void 0 === ws ? Cf : jf(ws); Ts > fs;) {
        if (Ts - fs > 600) {
          const Ds = Ts - fs + 1,
            Ks = Qs - fs + 1,
            ls = Math.log(Ds),
            Fs = .5 * Math.exp(2 * ls / 3),
            vs = .5 * Math.sqrt(ls * Fs * (Ds - Fs) / Ds) * (Ks - Ds / 2 < 0 ? -1 : 1);
          kf(ss, Qs, Math.max(fs, Math.floor(Qs - Ks * Fs / Ds + vs)), Math.min(Ts, Math.floor(Qs + (Ds - Ks) * Fs / Ds + vs)), ws)
        }
        const Ds = ss[Qs];
        let Ks = fs,
          ls = Ts;
        for (hf(ss, fs, Qs), ws(ss[Ts], Ds) > 0 && hf(ss, fs, Ts); Ks < ls;) {
          for (hf(ss, Ks, ls), ++Ks, --ls; ws(ss[Ks], Ds) < 0;) ++Ks;
          for (; ws(ss[ls], Ds) > 0;) --ls
        }
        0 === ws(ss[fs], Ds) ? hf(ss, fs, ls) : (++ls, hf(ss, ls, Ts)), ls <= Qs && (fs = ls + 1), Qs <= ls && (Ts = ls - 1)
      }
      return ss
    }

    function hf(ss, Qs, fs) {
      const Ts = ss[Qs];
      ss[Qs] = ss[fs], ss[fs] = Ts
    }

    function Zf(ss, Qs, fs) {
      if (ss = Float64Array.from(function*(ss, Qs) {
          if (void 0 === Qs)
            for (let fs of ss) null != fs && (fs = +fs) >= fs && (yield fs);
          else {
            let fs = -1;
            for (let Ts of ss) null != (Ts = Qs(Ts, ++fs, ss)) && (Ts = +Ts) >= Ts && (yield Ts)
          }
        }(ss, fs)), (Ts = ss.length) && !isNaN(Qs = +Qs)) {
        if (Qs <= 0 || Ts < 2) return Gf(ss);
        if (Qs >= 1) return Nf(ss);
        var Ts, ws = (Ts - 1) * Qs,
          Ds = Math.floor(ws),
          Ks = Nf(kf(ss, Ds).subarray(0, Ds + 1));
        return Ks + (Gf(ss.subarray(Ds + 1)) - Ks) * (ws - Ds)
      }
    }

    function Lf(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms;
      if ((Ts = ss.length) && !isNaN(Qs = +Qs)) {
        if (Qs <= 0 || Ts < 2) return +fs(ss[0], 0, ss);
        if (Qs >= 1) return +fs(ss[Ts - 1], Ts - 1, ss);
        var Ts, ws = (Ts - 1) * Qs,
          Ds = Math.floor(ws),
          Ks = +fs(ss[Ds], Ds, ss);
        return Ks + (+fs(ss[Ds + 1], Ds + 1, ss) - Ks) * (ws - Ds)
      }
    }

    function df() {
      var ss, Qs = [],
        fs = [],
        Ts = [];

      function ws() {
        var ss = 0,
          ws = Math.max(1, fs.length);
        for (Ts = new Array(ws - 1); ++ss < ws;) Ts[ss - 1] = Lf(Qs, ss / ws);
        return Ds
      }

      function Ds(Qs) {
        return null == Qs || isNaN(Qs = +Qs) ? ss : fs[ns(Ts, Qs)]
      }
      return Ds.invertExtent = function(ss) {
        var ws = fs.indexOf(ss);
        return ws < 0 ? [NaN, NaN] : [ws > 0 ? Ts[ws - 1] : Qs[0], ws < Ts.length ? Ts[ws] : Qs[Qs.length - 1]]
      }, Ds.domain = function(ss) {
        if (!arguments.length) return Qs.slice();
        Qs = [];
        for (let fs of ss) null == fs || isNaN(fs = +fs) || Qs.push(fs);
        return Qs.sort(as), ws()
      }, Ds.range = function(ss) {
        return arguments.length ? (fs = Array.from(ss), ws()) : fs.slice()
      }, Ds.unknown = function(Qs) {
        return arguments.length ? (ss = Qs, Ds) : ss
      }, Ds.quantiles = function() {
        return Ts.slice()
      }, Ds.copy = function() {
        return df().domain(Qs).range(fs).unknown(ss)
      }, JQ.f.apply(Ds, arguments)
    }

    function tf() {
      var ss, Qs = 0,
        fs = 1,
        Ts = 1,
        ws = [.5],
        Ds = [0, 1];

      function Ks(Qs) {
        return null != Qs && Qs <= Qs ? Ds[ns(ws, Qs, 0, Ts)] : ss
      }

      function ls() {
        var ss = -1;
        for (ws = new Array(Ts); ++ss < Ts;) ws[ss] = ((ss + 1) * fs - (ss - Ts) * Qs) / (Ts + 1);
        return Ks
      }
      return Ks.domain = function(ss) {
        return arguments.length ? ([Qs, fs] = ss, Qs = +Qs, fs = +fs, ls()) : [Qs, fs]
      }, Ks.range = function(ss) {
        return arguments.length ? (Ts = (Ds = Array.from(ss)).length - 1, ls()) : Ds.slice()
      }, Ks.invertExtent = function(ss) {
        var Ks = Ds.indexOf(ss);
        return Ks < 0 ? [NaN, NaN] : Ks < 1 ? [Qs, ws[0]] : Ks >= Ts ? [ws[Ts - 1], fs] : [ws[Ks - 1], ws[Ks]]
      }, Ks.unknown = function(Qs) {
        return arguments.length ? (ss = Qs, Ks) : Ks
      }, Ks.thresholds = function() {
        return ws.slice()
      }, Ks.copy = function() {
        return tf().domain([Qs, fs]).range(Ds).unknown(ss)
      }, JQ.f.apply(XQ(Ks), arguments)
    }

    function Jf() {
      var ss, Qs = [.5],
        fs = [0, 1],
        Ts = 1;

      function ws(ws) {
        return null != ws && ws <= ws ? fs[ns(Qs, ws, 0, Ts)] : ss
      }
      return ws.domain = function(ss) {
        return arguments.length ? (Qs = Array.from(ss), Ts = Math.min(Qs.length, fs.length - 1), ws) : Qs.slice()
      }, ws.range = function(ss) {
        return arguments.length ? (fs = Array.from(ss), Ts = Math.min(Qs.length, fs.length - 1), ws) : fs.slice()
      }, ws.invertExtent = function(ss) {
        var Ts = fs.indexOf(ss);
        return [Qs[Ts - 1], Qs[Ts]]
      }, ws.unknown = function(Qs) {
        return arguments.length ? (ss = Qs, ws) : ss
      }, ws.copy = function() {
        return Jf().domain(Qs).range(fs).unknown(ss)
      }, JQ.f.apply(ws, arguments)
    }
    const rf = 1e3,
      uf = 6e4,
      If = 36e5,
      pf = 864e5,
      xf = 6048e5,
      qf = 2592e6,
      mf = 31536e6,
      Vf = new Date,
      Ef = new Date;

    function zf(ss, Qs, fs, Ts) {
      function ws(Qs) {
        return ss(Qs = 0 === arguments.length ? new Date : new Date(+Qs)), Qs
      }
      return ws.floor = Qs => (ss(Qs = new Date(+Qs)), Qs), ws.ceil = fs => (ss(fs = new Date(fs - 1)), Qs(fs, 1), ss(fs), fs), ws.round = ss => {
        const Qs = ws(ss),
          fs = ws.ceil(ss);
        return ss - Qs < fs - ss ? Qs : fs
      }, ws.offset = (ss, fs) => (Qs(ss = new Date(+ss), null == fs ? 1 : Math.floor(fs)), ss), ws.range = (fs, Ts, Ds) => {
        const Ks = [];
        if (fs = ws.ceil(fs), Ds = null == Ds ? 1 : Math.floor(Ds), !(fs < Ts) || !(Ds > 0)) return Ks;
        let ls;
        do {
          Ks.push(ls = new Date(+fs)), Qs(fs, Ds), ss(fs)
        } while (ls < fs && fs < Ts);
        return Ks
      }, ws.filter = fs => zf((Qs => {
        if (Qs >= Qs)
          for (; ss(Qs), !fs(Qs);) Qs.setTime(Qs - 1)
      }), ((ss, Ts) => {
        if (ss >= ss)
          if (Ts < 0)
            for (; ++Ts <= 0;)
              for (; Qs(ss, -1), !fs(ss););
          else
            for (; --Ts >= 0;)
              for (; Qs(ss, 1), !fs(ss););
      })), fs && (ws.count = (Qs, Ts) => (Vf.setTime(+Qs), Ef.setTime(+Ts), ss(Vf), ss(Ef), Math.floor(fs(Vf, Ef))), ws.every = ss => (ss = Math.floor(ss), isFinite(ss) && ss > 0 ? ss > 1 ? ws.filter(Ts ? Qs => Ts(Qs) % ss === 0 : Qs => ws.count(0, Qs) % ss === 0) : ws : null)), ws
    }
    const Yf = zf((() => {}), ((ss, Qs) => {
      ss.setTime(+ss + Qs)
    }), ((ss, Qs) => Qs - ss));
    Yf.every = ss => (ss = Math.floor(ss), isFinite(ss) && ss > 0 ? ss > 1 ? zf((Qs => {
      Qs.setTime(Math.floor(Qs / ss) * ss)
    }), ((Qs, fs) => {
      Qs.setTime(+Qs + fs * ss)
    }), ((Qs, fs) => (fs - Qs) / ss)) : Yf : null);
    Yf.range;
    const gf = zf((ss => {
        ss.setTime(ss - ss.getMilliseconds())
      }), ((ss, Qs) => {
        ss.setTime(+ss + Qs * rf)
      }), ((ss, Qs) => (Qs - ss) / rf), (ss => ss.getUTCSeconds())),
      bf = (gf.range, zf((ss => {
        ss.setTime(ss - ss.getMilliseconds() - ss.getSeconds() * rf)
      }), ((ss, Qs) => {
        ss.setTime(+ss + Qs * uf)
      }), ((ss, Qs) => (Qs - ss) / uf), (ss => ss.getMinutes()))),
      Wf = (bf.range, zf((ss => {
        ss.setUTCSeconds(0, 0)
      }), ((ss, Qs) => {
        ss.setTime(+ss + Qs * uf)
      }), ((ss, Qs) => (Qs - ss) / uf), (ss => ss.getUTCMinutes()))),
      Xf = (Wf.range, zf((ss => {
        ss.setTime(ss - ss.getMilliseconds() - ss.getSeconds() * rf - ss.getMinutes() * uf)
      }), ((ss, Qs) => {
        ss.setTime(+ss + Qs * If)
      }), ((ss, Qs) => (Qs - ss) / If), (ss => ss.getHours()))),
      Rf = (Xf.range, zf((ss => {
        ss.setUTCMinutes(0, 0, 0)
      }), ((ss, Qs) => {
        ss.setTime(+ss + Qs * If)
      }), ((ss, Qs) => (Qs - ss) / If), (ss => ss.getUTCHours()))),
      Pf = (Rf.range, zf((ss => ss.setHours(0, 0, 0, 0)), ((ss, Qs) => ss.setDate(ss.getDate() + Qs)), ((ss, Qs) => (Qs - ss - (Qs.getTimezoneOffset() - ss.getTimezoneOffset()) * uf) / pf), (ss => ss.getDate() - 1))),
      of = (Pf.range, zf((ss => {
        ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setUTCDate(ss.getUTCDate() + Qs)
      }), ((ss, Qs) => (Qs - ss) / pf), (ss => ss.getUTCDate() - 1))),
      Sf = (of.range, zf((ss => {
        ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setUTCDate(ss.getUTCDate() + Qs)
      }), ((ss, Qs) => (Qs - ss) / pf), (ss => Math.floor(ss / pf))));
    Sf.range;

    function sT(ss) {
      return zf((Qs => {
        Qs.setDate(Qs.getDate() - (Qs.getDay() + 7 - ss) % 7), Qs.setHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setDate(ss.getDate() + 7 * Qs)
      }), ((ss, Qs) => (Qs - ss - (Qs.getTimezoneOffset() - ss.getTimezoneOffset()) * uf) / xf))
    }
    const QT = sT(0),
      fT = sT(1),
      TT = sT(2),
      wT = sT(3),
      DT = sT(4),
      KT = sT(5),
      lT = sT(6);
    QT.range, fT.range, TT.range, wT.range, DT.range, KT.range, lT.range;

    function FT(ss) {
      return zf((Qs => {
        Qs.setUTCDate(Qs.getUTCDate() - (Qs.getUTCDay() + 7 - ss) % 7), Qs.setUTCHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setUTCDate(ss.getUTCDate() + 7 * Qs)
      }), ((ss, Qs) => (Qs - ss) / xf))
    }
    const vT = FT(0),
      UT = FT(1),
      HT = FT(2),
      aT = FT(3),
      BT = FT(4),
      OT = FT(5),
      AT = FT(6),
      MT = (vT.range, UT.range, HT.range, aT.range, BT.range, OT.range, AT.range, zf((ss => {
        ss.setDate(1), ss.setHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setMonth(ss.getMonth() + Qs)
      }), ((ss, Qs) => Qs.getMonth() - ss.getMonth() + 12 * (Qs.getFullYear() - ss.getFullYear())), (ss => ss.getMonth()))),
      yT = (MT.range, zf((ss => {
        ss.setUTCDate(1), ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setUTCMonth(ss.getUTCMonth() + Qs)
      }), ((ss, Qs) => Qs.getUTCMonth() - ss.getUTCMonth() + 12 * (Qs.getUTCFullYear() - ss.getUTCFullYear())), (ss => ss.getUTCMonth()))),
      eT = (yT.range, zf((ss => {
        ss.setMonth(0, 1), ss.setHours(0, 0, 0, 0)
      }), ((ss, Qs) => {
        ss.setFullYear(ss.getFullYear() + Qs)
      }), ((ss, Qs) => Qs.getFullYear() - ss.getFullYear()), (ss => ss.getFullYear())));
    eT.every = ss => isFinite(ss = Math.floor(ss)) && ss > 0 ? zf((Qs => {
      Qs.setFullYear(Math.floor(Qs.getFullYear() / ss) * ss), Qs.setMonth(0, 1), Qs.setHours(0, 0, 0, 0)
    }), ((Qs, fs) => {
      Qs.setFullYear(Qs.getFullYear() + fs * ss)
    })) : null;
    eT.range;
    const nT = zf((ss => {
      ss.setUTCMonth(0, 1), ss.setUTCHours(0, 0, 0, 0)
    }), ((ss, Qs) => {
      ss.setUTCFullYear(ss.getUTCFullYear() + Qs)
    }), ((ss, Qs) => Qs.getUTCFullYear() - ss.getUTCFullYear()), (ss => ss.getUTCFullYear()));
    nT.every = ss => isFinite(ss = Math.floor(ss)) && ss > 0 ? zf((Qs => {
      Qs.setUTCFullYear(Math.floor(Qs.getUTCFullYear() / ss) * ss), Qs.setUTCMonth(0, 1), Qs.setUTCHours(0, 0, 0, 0)
    }), ((Qs, fs) => {
      Qs.setUTCFullYear(Qs.getUTCFullYear() + fs * ss)
    })) : null;
    nT.range;

    function NT(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = [
        [gf, 1, rf],
        [gf, 5, 5e3],
        [gf, 15, 15e3],
        [gf, 30, 3e4],
        [Ds, 1, uf],
        [Ds, 5, 3e5],
        [Ds, 15, 9e5],
        [Ds, 30, 18e5],
        [ws, 1, If],
        [ws, 3, 108e5],
        [ws, 6, 216e5],
        [ws, 12, 432e5],
        [Ts, 1, pf],
        [Ts, 2, 1728e5],
        [fs, 1, xf],
        [Qs, 1, qf],
        [Qs, 3, 7776e6],
        [ss, 1, mf]
      ];

      function ls(Qs, fs, Ts) {
        const ws = Math.abs(fs - Qs) / Ts,
          Ds = Os((ss => {
            let [, , Qs] = ss;
            return Qs
          })).right(Ks, ws);
        if (Ds === Ks.length) return ss.every(Hs(Qs / mf, fs / mf, Ts));
        if (0 === Ds) return Yf.every(Math.max(Hs(Qs, fs, Ts), 1));
        const [ls, Fs] = Ks[ws / Ks[Ds - 1][2] < Ks[Ds][2] / ws ? Ds - 1 : Ds];
        return ls.every(Fs)
      }
      return [function(ss, Qs, fs) {
        const Ts = Qs < ss;
        Ts && ([ss, Qs] = [Qs, ss]);
        const ws = fs && "function" === typeof fs.range ? fs : ls(ss, Qs, fs),
          Ds = ws ? ws.range(ss, +Qs + 1) : [];
        return Ts ? Ds.reverse() : Ds
      }, ls]
    }
    const [cT, GT] = NT(nT, yT, vT, Sf, Rf, Wf), [jT, CT] = NT(eT, MT, QT, Pf, Xf, bf);

    function kT(ss) {
      if (0 <= ss.y && ss.y < 100) {
        var Qs = new Date(-1, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L);
        return Qs.setFullYear(ss.y), Qs
      }
      return new Date(ss.y, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L)
    }

    function hT(ss) {
      if (0 <= ss.y && ss.y < 100) {
        var Qs = new Date(Date.UTC(-1, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L));
        return Qs.setUTCFullYear(ss.y), Qs
      }
      return new Date(Date.UTC(ss.y, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L))
    }

    function ZT(ss, Qs, fs) {
      return {
        y: ss,
        m: Qs,
        d: fs,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var LT, dT, tT, JT = {
        "-": "",
        _: " ",
        0: "0"
      },
      rT = /^\s*\d+/,
      uT = /^%/,
      IT = /[\\^$*+?|[\]().{}]/g;

    function pT(ss, Qs, fs) {
      var Ts = ss < 0 ? "-" : "",
        ws = (Ts ? -ss : ss) + "",
        Ds = ws.length;
      return Ts + (Ds < fs ? new Array(fs - Ds + 1).join(Qs) + ws : ws)
    }

    function xT(ss) {
      return ss.replace(IT, "\\$&")
    }

    function qT(ss) {
      return new RegExp("^(?:" + ss.map(xT).join("|") + ")", "i")
    }

    function mT(ss) {
      return new Map(ss.map(((ss, Qs) => [ss.toLowerCase(), Qs])))
    }

    function iT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 1));
      return Ts ? (ss.w = +Ts[0], fs + Ts[0].length) : -1
    }

    function VT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 1));
      return Ts ? (ss.u = +Ts[0], fs + Ts[0].length) : -1
    }

    function ET(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.U = +Ts[0], fs + Ts[0].length) : -1
    }

    function zT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.V = +Ts[0], fs + Ts[0].length) : -1
    }

    function YT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.W = +Ts[0], fs + Ts[0].length) : -1
    }

    function gT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 4));
      return Ts ? (ss.y = +Ts[0], fs + Ts[0].length) : -1
    }

    function bT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.y = +Ts[0] + (+Ts[0] > 68 ? 1900 : 2e3), fs + Ts[0].length) : -1
    }

    function WT(ss, Qs, fs) {
      var Ts = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(Qs.slice(fs, fs + 6));
      return Ts ? (ss.Z = Ts[1] ? 0 : -(Ts[2] + (Ts[3] || "00")), fs + Ts[0].length) : -1
    }

    function XT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 1));
      return Ts ? (ss.q = 3 * Ts[0] - 3, fs + Ts[0].length) : -1
    }

    function RT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.m = Ts[0] - 1, fs + Ts[0].length) : -1
    }

    function PT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.d = +Ts[0], fs + Ts[0].length) : -1
    }

    function oT(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 3));
      return Ts ? (ss.m = 0, ss.d = +Ts[0], fs + Ts[0].length) : -1
    }

    function ST(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.H = +Ts[0], fs + Ts[0].length) : -1
    }

    function sw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.M = +Ts[0], fs + Ts[0].length) : -1
    }

    function Qw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 2));
      return Ts ? (ss.S = +Ts[0], fs + Ts[0].length) : -1
    }

    function fw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 3));
      return Ts ? (ss.L = +Ts[0], fs + Ts[0].length) : -1
    }

    function Tw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs, fs + 6));
      return Ts ? (ss.L = Math.floor(Ts[0] / 1e3), fs + Ts[0].length) : -1
    }

    function ww(ss, Qs, fs) {
      var Ts = uT.exec(Qs.slice(fs, fs + 1));
      return Ts ? fs + Ts[0].length : -1
    }

    function Dw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs));
      return Ts ? (ss.Q = +Ts[0], fs + Ts[0].length) : -1
    }

    function Kw(ss, Qs, fs) {
      var Ts = rT.exec(Qs.slice(fs));
      return Ts ? (ss.s = +Ts[0], fs + Ts[0].length) : -1
    }

    function lw(ss, Qs) {
      return pT(ss.getDate(), Qs, 2)
    }

    function Fw(ss, Qs) {
      return pT(ss.getHours(), Qs, 2)
    }

    function vw(ss, Qs) {
      return pT(ss.getHours() % 12 || 12, Qs, 2)
    }

    function Uw(ss, Qs) {
      return pT(1 + Pf.count(eT(ss), ss), Qs, 3)
    }

    function Hw(ss, Qs) {
      return pT(ss.getMilliseconds(), Qs, 3)
    }

    function aw(ss, Qs) {
      return Hw(ss, Qs) + "000"
    }

    function Bw(ss, Qs) {
      return pT(ss.getMonth() + 1, Qs, 2)
    }

    function Ow(ss, Qs) {
      return pT(ss.getMinutes(), Qs, 2)
    }

    function Aw(ss, Qs) {
      return pT(ss.getSeconds(), Qs, 2)
    }

    function Mw(ss) {
      var Qs = ss.getDay();
      return 0 === Qs ? 7 : Qs
    }

    function yw(ss, Qs) {
      return pT(QT.count(eT(ss) - 1, ss), Qs, 2)
    }

    function ew(ss) {
      var Qs = ss.getDay();
      return Qs >= 4 || 0 === Qs ? DT(ss) : DT.ceil(ss)
    }

    function nw(ss, Qs) {
      return ss = ew(ss), pT(DT.count(eT(ss), ss) + (4 === eT(ss).getDay()), Qs, 2)
    }

    function Nw(ss) {
      return ss.getDay()
    }

    function Gw(ss, Qs) {
      return pT(fT.count(eT(ss) - 1, ss), Qs, 2)
    }

    function jw(ss, Qs) {
      return pT(ss.getFullYear() % 100, Qs, 2)
    }

    function Cw(ss, Qs) {
      return pT((ss = ew(ss)).getFullYear() % 100, Qs, 2)
    }

    function kw(ss, Qs) {
      return pT(ss.getFullYear() % 1e4, Qs, 4)
    }

    function hw(ss, Qs) {
      var fs = ss.getDay();
      return pT((ss = fs >= 4 || 0 === fs ? DT(ss) : DT.ceil(ss)).getFullYear() % 1e4, Qs, 4)
    }

    function Zw(ss) {
      var Qs = ss.getTimezoneOffset();
      return (Qs > 0 ? "-" : (Qs *= -1, "+")) + pT(Qs / 60 | 0, "0", 2) + pT(Qs % 60, "0", 2)
    }

    function Lw(ss, Qs) {
      return pT(ss.getUTCDate(), Qs, 2)
    }

    function dw(ss, Qs) {
      return pT(ss.getUTCHours(), Qs, 2)
    }

    function tw(ss, Qs) {
      return pT(ss.getUTCHours() % 12 || 12, Qs, 2)
    }

    function Jw(ss, Qs) {
      return pT(1 + of.count(nT(ss), ss), Qs, 3)
    }

    function rw(ss, Qs) {
      return pT(ss.getUTCMilliseconds(), Qs, 3)
    }

    function uw(ss, Qs) {
      return rw(ss, Qs) + "000"
    }

    function Iw(ss, Qs) {
      return pT(ss.getUTCMonth() + 1, Qs, 2)
    }

    function pw(ss, Qs) {
      return pT(ss.getUTCMinutes(), Qs, 2)
    }

    function xw(ss, Qs) {
      return pT(ss.getUTCSeconds(), Qs, 2)
    }

    function qw(ss) {
      var Qs = ss.getUTCDay();
      return 0 === Qs ? 7 : Qs
    }

    function mw(ss, Qs) {
      return pT(vT.count(nT(ss) - 1, ss), Qs, 2)
    }

    function iw(ss) {
      var Qs = ss.getUTCDay();
      return Qs >= 4 || 0 === Qs ? BT(ss) : BT.ceil(ss)
    }

    function Vw(ss, Qs) {
      return ss = iw(ss), pT(BT.count(nT(ss), ss) + (4 === nT(ss).getUTCDay()), Qs, 2)
    }

    function Ew(ss) {
      return ss.getUTCDay()
    }

    function zw(ss, Qs) {
      return pT(UT.count(nT(ss) - 1, ss), Qs, 2)
    }

    function Yw(ss, Qs) {
      return pT(ss.getUTCFullYear() % 100, Qs, 2)
    }

    function gw(ss, Qs) {
      return pT((ss = iw(ss)).getUTCFullYear() % 100, Qs, 2)
    }

    function bw(ss, Qs) {
      return pT(ss.getUTCFullYear() % 1e4, Qs, 4)
    }

    function Ww(ss, Qs) {
      var fs = ss.getUTCDay();
      return pT((ss = fs >= 4 || 0 === fs ? BT(ss) : BT.ceil(ss)).getUTCFullYear() % 1e4, Qs, 4)
    }

    function Xw() {
      return "+0000"
    }

    function Rw() {
      return "%"
    }

    function Pw(ss) {
      return +ss
    }

    function ow(ss) {
      return Math.floor(+ss / 1e3)
    }

    function Sw(ss) {
      return new Date(ss)
    }

    function sD(ss) {
      return ss instanceof Date ? +ss : +new Date(+ss)
    }

    function QD(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
      var Us = dQ(),
        Hs = Us.invert,
        as = Us.domain,
        Bs = vs(".%L"),
        Os = vs(":%S"),
        As = vs("%I:%M"),
        Ms = vs("%I %p"),
        ys = vs("%a %d"),
        es = vs("%b %d"),
        ns = vs("%B"),
        Ns = vs("%Y");

      function cs(ss) {
        return (Fs(ss) < ss ? Bs : ls(ss) < ss ? Os : Ks(ss) < ss ? As : Ds(ss) < ss ? Ms : Ts(ss) < ss ? ws(ss) < ss ? ys : es : fs(ss) < ss ? ns : Ns)(ss)
      }
      return Us.invert = function(ss) {
        return new Date(Hs(ss))
      }, Us.domain = function(ss) {
        return arguments.length ? as(Array.from(ss, sD)) : as().map(Sw)
      }, Us.ticks = function(Qs) {
        var fs = as();
        return ss(fs[0], fs[fs.length - 1], null == Qs ? 10 : Qs)
      }, Us.tickFormat = function(ss, Qs) {
        return null == Qs ? cs : vs(Qs)
      }, Us.nice = function(ss) {
        var fs = as();
        return ss && "function" === typeof ss.range || (ss = Qs(fs[0], fs[fs.length - 1], null == ss ? 10 : ss)), ss ? as(oQ(fs, ss)) : Us
      }, Us.copy = function() {
        return ZQ(Us, QD(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs))
      }, Us
    }

    function fD() {
      return JQ.f.apply(QD(jT, CT, eT, MT, QT, Pf, Xf, bf, gf, dT).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function TD() {
      return JQ.f.apply(QD(cT, GT, nT, yT, vT, of, Rf, Wf, gf, tT).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function wD() {
      var ss, Qs, fs, Ts, ws, Ds = 0,
        Ks = 1,
        ls = jQ,
        Fs = !1;

      function vs(Qs) {
        return null == Qs || isNaN(Qs = +Qs) ? ws : ls(0 === fs ? .5 : (Qs = (Ts(Qs) - ss) * fs, Fs ? Math.max(0, Math.min(1, Qs)) : Qs))
      }

      function Us(ss) {
        return function(Qs) {
          var fs, Ts;
          return arguments.length ? ([fs, Ts] = Qs, ls = ss(fs, Ts), vs) : [ls(0), ls(1)]
        }
      }
      return vs.domain = function(ws) {
          return arguments.length ? ([Ds, Ks] = ws, ss = Ts(Ds = +Ds), Qs = Ts(Ks = +Ks), fs = ss === Qs ? 0 : 1 / (Qs - ss), vs) : [Ds, Ks]
        }, vs.clamp = function(ss) {
          return arguments.length ? (Fs = !!ss, vs) : Fs
        }, vs.interpolator = function(ss) {
          return arguments.length ? (ls = ss, vs) : ls
        }, vs.range = Us(nQ), vs.rangeRound = Us(NQ), vs.unknown = function(ss) {
          return arguments.length ? (ws = ss, vs) : ws
        },
        function(ws) {
          return Ts = ws, ss = ws(Ds), Qs = ws(Ks), fs = ss === Qs ? 0 : 1 / (Qs - ss), vs
        }
    }

    function DD(ss, Qs) {
      return Qs.domain(ss.domain()).interpolator(ss.interpolator()).clamp(ss.clamp()).unknown(ss.unknown())
    }

    function KD() {
      var ss = XQ(wD()(jQ));
      return ss.copy = function() {
        return DD(ss, KD())
      }, JQ.b.apply(ss, arguments)
    }

    function lD() {
      var ss = Df(wD()).domain([1, 10]);
      return ss.copy = function() {
        return DD(ss, lD()).base(ss.base())
      }, JQ.b.apply(ss, arguments)
    }

    function FD() {
      var ss = vf(wD());
      return ss.copy = function() {
        return DD(ss, FD()).constant(ss.constant())
      }, JQ.b.apply(ss, arguments)
    }

    function vD() {
      var ss = Af(wD());
      return ss.copy = function() {
        return DD(ss, vD()).exponent(ss.exponent())
      }, JQ.b.apply(ss, arguments)
    }

    function UD() {
      return vD.apply(null, arguments).exponent(.5)
    }

    function HD() {
      var ss = [],
        Qs = jQ;

      function fs(fs) {
        if (null != fs && !isNaN(fs = +fs)) return Qs((ns(ss, fs, 1) - 1) / (ss.length - 1))
      }
      return fs.domain = function(Qs) {
        if (!arguments.length) return ss.slice();
        ss = [];
        for (let fs of Qs) null == fs || isNaN(fs = +fs) || ss.push(fs);
        return ss.sort(as), fs
      }, fs.interpolator = function(ss) {
        return arguments.length ? (Qs = ss, fs) : Qs
      }, fs.range = function() {
        return ss.map(((fs, Ts) => Qs(Ts / (ss.length - 1))))
      }, fs.quantiles = function(Qs) {
        return Array.from({
          length: Qs + 1
        }, ((fs, Ts) => Zf(ss, Ts / Qs)))
      }, fs.copy = function() {
        return HD(Qs).domain(ss)
      }, JQ.b.apply(fs, arguments)
    }

    function aD() {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls = 0,
        Fs = .5,
        vs = 1,
        Us = 1,
        Hs = jQ,
        as = !1;

      function Bs(ss) {
        return isNaN(ss = +ss) ? Ks : (ss = .5 + ((ss = +Ds(ss)) - Qs) * (Us * ss < Us * Qs ? Ts : ws), Hs(as ? Math.max(0, Math.min(1, ss)) : ss))
      }

      function Os(ss) {
        return function(Qs) {
          var fs, Ts, ws;
          return arguments.length ? ([fs, Ts, ws] = Qs, Hs = function(ss, Qs) {
            void 0 === Qs && (Qs = ss, ss = nQ);
            for (var fs = 0, Ts = Qs.length - 1, ws = Qs[0], Ds = new Array(Ts < 0 ? 0 : Ts); fs < Ts;) Ds[fs] = ss(ws, ws = Qs[++fs]);
            return function(ss) {
              var Qs = Math.max(0, Math.min(Ts - 1, Math.floor(ss *= Ts)));
              return Ds[Qs](ss - Qs)
            }
          }(ss, [fs, Ts, ws]), Bs) : [Hs(0), Hs(.5), Hs(1)]
        }
      }
      return Bs.domain = function(Ks) {
          return arguments.length ? ([ls, Fs, vs] = Ks, ss = Ds(ls = +ls), Qs = Ds(Fs = +Fs), fs = Ds(vs = +vs), Ts = ss === Qs ? 0 : .5 / (Qs - ss), ws = Qs === fs ? 0 : .5 / (fs - Qs), Us = Qs < ss ? -1 : 1, Bs) : [ls, Fs, vs]
        }, Bs.clamp = function(ss) {
          return arguments.length ? (as = !!ss, Bs) : as
        }, Bs.interpolator = function(ss) {
          return arguments.length ? (Hs = ss, Bs) : Hs
        }, Bs.range = Os(nQ), Bs.rangeRound = Os(NQ), Bs.unknown = function(ss) {
          return arguments.length ? (Ks = ss, Bs) : Ks
        },
        function(Ks) {
          return Ds = Ks, ss = Ks(ls), Qs = Ks(Fs), fs = Ks(vs), Ts = ss === Qs ? 0 : .5 / (Qs - ss), ws = Qs === fs ? 0 : .5 / (fs - Qs), Us = Qs < ss ? -1 : 1, Bs
        }
    }

    function BD() {
      var ss = XQ(aD()(jQ));
      return ss.copy = function() {
        return DD(ss, BD())
      }, JQ.b.apply(ss, arguments)
    }

    function OD() {
      var ss = Df(aD()).domain([.1, 1, 10]);
      return ss.copy = function() {
        return DD(ss, OD()).base(ss.base())
      }, JQ.b.apply(ss, arguments)
    }

    function AD() {
      var ss = vf(aD());
      return ss.copy = function() {
        return DD(ss, AD()).constant(ss.constant())
      }, JQ.b.apply(ss, arguments)
    }

    function MD() {
      var ss = Af(aD());
      return ss.copy = function() {
        return DD(ss, MD()).exponent(ss.exponent())
      }, JQ.b.apply(ss, arguments)
    }

    function yD() {
      return MD.apply(null, arguments).exponent(.5)
    }

    function eD(ss, Qs) {
      if ((ws = ss.length) > 1)
        for (var fs, Ts, ws, Ds = 1, Ks = ss[Qs[0]], ls = Ks.length; Ds < ws; ++Ds)
          for (Ts = Ks, Ks = ss[Qs[Ds]], fs = 0; fs < ls; ++fs) Ks[fs][1] += Ks[fs][0] = isNaN(Ts[fs][1]) ? Ts[fs][0] : Ts[fs][1]
    }! function(ss) {
      LT = function(ss) {
        var Qs = ss.dateTime,
          fs = ss.date,
          Ts = ss.time,
          ws = ss.periods,
          Ds = ss.days,
          Ks = ss.shortDays,
          ls = ss.months,
          Fs = ss.shortMonths,
          vs = qT(ws),
          Us = mT(ws),
          Hs = qT(Ds),
          as = mT(Ds),
          Bs = qT(Ks),
          Os = mT(Ks),
          As = qT(ls),
          Ms = mT(ls),
          ys = qT(Fs),
          es = mT(Fs),
          ns = {
            a: function(ss) {
              return Ks[ss.getDay()]
            },
            A: function(ss) {
              return Ds[ss.getDay()]
            },
            b: function(ss) {
              return Fs[ss.getMonth()]
            },
            B: function(ss) {
              return ls[ss.getMonth()]
            },
            c: null,
            d: lw,
            e: lw,
            f: aw,
            g: Cw,
            G: hw,
            H: Fw,
            I: vw,
            j: Uw,
            L: Hw,
            m: Bw,
            M: Ow,
            p: function(ss) {
              return ws[+(ss.getHours() >= 12)]
            },
            q: function(ss) {
              return 1 + ~~(ss.getMonth() / 3)
            },
            Q: Pw,
            s: ow,
            S: Aw,
            u: Mw,
            U: yw,
            V: nw,
            w: Nw,
            W: Gw,
            x: null,
            X: null,
            y: jw,
            Y: kw,
            Z: Zw,
            "%": Rw
          },
          Ns = {
            a: function(ss) {
              return Ks[ss.getUTCDay()]
            },
            A: function(ss) {
              return Ds[ss.getUTCDay()]
            },
            b: function(ss) {
              return Fs[ss.getUTCMonth()]
            },
            B: function(ss) {
              return ls[ss.getUTCMonth()]
            },
            c: null,
            d: Lw,
            e: Lw,
            f: uw,
            g: gw,
            G: Ww,
            H: dw,
            I: tw,
            j: Jw,
            L: rw,
            m: Iw,
            M: pw,
            p: function(ss) {
              return ws[+(ss.getUTCHours() >= 12)]
            },
            q: function(ss) {
              return 1 + ~~(ss.getUTCMonth() / 3)
            },
            Q: Pw,
            s: ow,
            S: xw,
            u: qw,
            U: mw,
            V: Vw,
            w: Ew,
            W: zw,
            x: null,
            X: null,
            y: Yw,
            Y: bw,
            Z: Xw,
            "%": Rw
          },
          cs = {
            a: function(ss, Qs, fs) {
              var Ts = Bs.exec(Qs.slice(fs));
              return Ts ? (ss.w = Os.get(Ts[0].toLowerCase()), fs + Ts[0].length) : -1
            },
            A: function(ss, Qs, fs) {
              var Ts = Hs.exec(Qs.slice(fs));
              return Ts ? (ss.w = as.get(Ts[0].toLowerCase()), fs + Ts[0].length) : -1
            },
            b: function(ss, Qs, fs) {
              var Ts = ys.exec(Qs.slice(fs));
              return Ts ? (ss.m = es.get(Ts[0].toLowerCase()), fs + Ts[0].length) : -1
            },
            B: function(ss, Qs, fs) {
              var Ts = As.exec(Qs.slice(fs));
              return Ts ? (ss.m = Ms.get(Ts[0].toLowerCase()), fs + Ts[0].length) : -1
            },
            c: function(ss, fs, Ts) {
              return ks(ss, Qs, fs, Ts)
            },
            d: PT,
            e: PT,
            f: Tw,
            g: bT,
            G: gT,
            H: ST,
            I: ST,
            j: oT,
            L: fw,
            m: RT,
            M: sw,
            p: function(ss, Qs, fs) {
              var Ts = vs.exec(Qs.slice(fs));
              return Ts ? (ss.p = Us.get(Ts[0].toLowerCase()), fs + Ts[0].length) : -1
            },
            q: XT,
            Q: Dw,
            s: Kw,
            S: Qw,
            u: VT,
            U: ET,
            V: zT,
            w: iT,
            W: YT,
            x: function(ss, Qs, Ts) {
              return ks(ss, fs, Qs, Ts)
            },
            X: function(ss, Qs, fs) {
              return ks(ss, Ts, Qs, fs)
            },
            y: bT,
            Y: gT,
            Z: WT,
            "%": ww
          };

        function Gs(ss, Qs) {
          return function(fs) {
            var Ts, ws, Ds, Ks = [],
              ls = -1,
              Fs = 0,
              vs = ss.length;
            for (fs instanceof Date || (fs = new Date(+fs)); ++ls < vs;) 37 === ss.charCodeAt(ls) && (Ks.push(ss.slice(Fs, ls)), null != (ws = JT[Ts = ss.charAt(++ls)]) ? Ts = ss.charAt(++ls) : ws = "e" === Ts ? " " : "0", (Ds = Qs[Ts]) && (Ts = Ds(fs, ws)), Ks.push(Ts), Fs = ls + 1);
            return Ks.push(ss.slice(Fs, ls)), Ks.join("")
          }
        }

        function Cs(ss, Qs) {
          return function(fs) {
            var Ts, ws, Ds = ZT(1900, void 0, 1);
            if (ks(Ds, ss, fs += "", 0) != fs.length) return null;
            if ("Q" in Ds) return new Date(Ds.Q);
            if ("s" in Ds) return new Date(1e3 * Ds.s + ("L" in Ds ? Ds.L : 0));
            if (Qs && !("Z" in Ds) && (Ds.Z = 0), "p" in Ds && (Ds.H = Ds.H % 12 + 12 * Ds.p), void 0 === Ds.m && (Ds.m = "q" in Ds ? Ds.q : 0), "V" in Ds) {
              if (Ds.V < 1 || Ds.V > 53) return null;
              "w" in Ds || (Ds.w = 1), "Z" in Ds ? (ws = (Ts = hT(ZT(Ds.y, 0, 1))).getUTCDay(), Ts = ws > 4 || 0 === ws ? UT.ceil(Ts) : UT(Ts), Ts = of.offset(Ts, 7 * (Ds.V - 1)), Ds.y = Ts.getUTCFullYear(), Ds.m = Ts.getUTCMonth(), Ds.d = Ts.getUTCDate() + (Ds.w + 6) % 7) : (ws = (Ts = kT(ZT(Ds.y, 0, 1))).getDay(), Ts = ws > 4 || 0 === ws ? fT.ceil(Ts) : fT(Ts), Ts = Pf.offset(Ts, 7 * (Ds.V - 1)), Ds.y = Ts.getFullYear(), Ds.m = Ts.getMonth(), Ds.d = Ts.getDate() + (Ds.w + 6) % 7)
            } else("W" in Ds || "U" in Ds) && ("w" in Ds || (Ds.w = "u" in Ds ? Ds.u % 7 : "W" in Ds ? 1 : 0), ws = "Z" in Ds ? hT(ZT(Ds.y, 0, 1)).getUTCDay() : kT(ZT(Ds.y, 0, 1)).getDay(), Ds.m = 0, Ds.d = "W" in Ds ? (Ds.w + 6) % 7 + 7 * Ds.W - (ws + 5) % 7 : Ds.w + 7 * Ds.U - (ws + 6) % 7);
            return "Z" in Ds ? (Ds.H += Ds.Z / 100 | 0, Ds.M += Ds.Z % 100, hT(Ds)) : kT(Ds)
          }
        }

        function ks(ss, Qs, fs, Ts) {
          for (var ws, Ds, Ks = 0, ls = Qs.length, Fs = fs.length; Ks < ls;) {
            if (Ts >= Fs) return -1;
            if (37 === (ws = Qs.charCodeAt(Ks++))) {
              if (ws = Qs.charAt(Ks++), !(Ds = cs[ws in JT ? Qs.charAt(Ks++) : ws]) || (Ts = Ds(ss, fs, Ts)) < 0) return -1
            } else if (ws != fs.charCodeAt(Ts++)) return -1
          }
          return Ts
        }
        return ns.x = Gs(fs, ns), ns.X = Gs(Ts, ns), ns.c = Gs(Qs, ns), Ns.x = Gs(fs, Ns), Ns.X = Gs(Ts, Ns), Ns.c = Gs(Qs, Ns), {
          format: function(ss) {
            var Qs = Gs(ss += "", ns);
            return Qs.toString = function() {
              return ss
            }, Qs
          },
          parse: function(ss) {
            var Qs = Cs(ss += "", !1);
            return Qs.toString = function() {
              return ss
            }, Qs
          },
          utcFormat: function(ss) {
            var Qs = Gs(ss += "", Ns);
            return Qs.toString = function() {
              return ss
            }, Qs
          },
          utcParse: function(ss) {
            var Qs = Cs(ss += "", !0);
            return Qs.toString = function() {
              return ss
            }, Qs
          }
        }
      }(ss), dT = LT.format, LT.parse, tT = LT.utcFormat, LT.utcParse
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
    var nD = fs(7349),
      ND = fs(7225);

    function cD(ss) {
      for (var Qs = ss.length, fs = new Array(Qs); --Qs >= 0;) fs[Qs] = Qs;
      return fs
    }

    function GD(ss, Qs) {
      return ss[Qs]
    }

    function jD(ss) {
      const Qs = [];
      return Qs.key = ss, Qs
    }
    var CD = fs(7285),
      kD = fs.n(CD),
      hD = fs(7306),
      ZD = fs.n(hD),
      LD = fs(6577),
      dD = fs.n(LD),
      tD = fs(6416),
      JD = fs.n(tD),
      rD = fs(6313),
      uD = fs.n(rD),
      ID = fs(6330),
      pD = fs.n(ID),
      xD = fs(7319),
      qD = fs.n(xD),
      mD = fs(6317),
      iD = fs.n(mD),
      VD = fs(7190),
      ED = fs.n(VD),
      zD = fs(7327),
      YD = fs.n(zD),
      gD = fs(6666),
      bD = fs.n(gD),
      WD = fs(7331),
      XD = fs.n(WD);

    function RD(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return PD(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ss)) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return PD(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return PD(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PD(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var oD = function(ss) {
        return ss
      },
      SD = {
        "@@functional/placeholder": !0
      },
      sK = function(ss) {
        return ss === SD
      },
      QK = function(ss) {
        return function Qs() {
          return 0 === arguments.length || 1 === arguments.length && sK(arguments.length <= 0 ? void 0 : arguments[0]) ? Qs : ss.apply(void 0, arguments)
        }
      },
      fK = function ss(Qs, fs) {
        return 1 === Qs ? fs : QK((function() {
          for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
          var Ks = ws.filter((function(ss) {
            return ss !== SD
          })).length;
          return Ks >= Qs ? fs.apply(void 0, ws) : ss(Qs - Ks, QK((function() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            var Ds = ws.map((function(ss) {
              return sK(ss) ? Qs.shift() : ss
            }));
            return fs.apply(void 0, RD(Ds).concat(Qs))
          })))
        }))
      },
      TK = function(ss) {
        return fK(ss.length, ss)
      },
      wK = function(ss, Qs) {
        for (var fs = [], Ts = ss; Ts < Qs; ++Ts) fs[Ts - ss] = Ts;
        return fs
      },
      DK = TK((function(ss, Qs) {
        return Array.isArray(Qs) ? Qs.map(ss) : Object.keys(Qs).map((function(ss) {
          return Qs[ss]
        })).map(ss)
      })),
      KK = function() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        if (!Qs.length) return oD;
        var Ts = Qs.reverse(),
          ws = Ts[0],
          Ds = Ts.slice(1);
        return function() {
          return Ds.reduce((function(ss, Qs) {
            return Qs(ss)
          }), ws.apply(void 0, arguments))
        }
      },
      lK = function(ss) {
        return Array.isArray(ss) ? ss.reverse() : ss.split("").reverse.join("")
      },
      FK = function(ss) {
        var Qs = null,
          fs = null;
        return function() {
          for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
          return Qs && ws.every((function(ss, fs) {
            return ss === Qs[fs]
          })) ? fs : (Qs = ws, fs = ss.apply(void 0, ws))
        }
      };
    const vK = {
      rangeStep: function(ss, Qs, fs) {
        for (var Ts = new(XD())(ss), ws = 0, Ds = []; Ts.lt(Qs) && ws < 1e5;) Ds.push(Ts.toNumber()), Ts = Ts.add(fs), ws++;
        return Ds
      },
      getDigitCount: function(ss) {
        return 0 === ss ? 1 : Math.floor(new(XD())(ss).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: TK((function(ss, Qs, fs) {
        var Ts = +ss;
        return Ts + fs * (+Qs - Ts)
      })),
      uninterpolateNumber: TK((function(ss, Qs, fs) {
        var Ts = Qs - +ss;
        return (fs - ss) / (Ts = Ts || 1 / 0)
      })),
      uninterpolateTruncation: TK((function(ss, Qs, fs) {
        var Ts = Qs - +ss;
        return Ts = Ts || 1 / 0, Math.max(0, Math.min(1, (fs - ss) / Ts))
      }))
    };

    function UK(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return BK(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ss)) return Array.from(ss)
      }(ss) || aK(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HK(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ss))) return;
        var fs = [],
          Ts = !0,
          ws = !1,
          Ds = void 0;
        try {
          for (var Ks, ls = ss[Symbol.iterator](); !(Ts = (Ks = ls.next()).done) && (fs.push(Ks.value), !Qs || fs.length !== Qs); Ts = !0);
        } catch (Fs) {
          ws = !0, Ds = Fs
        } finally {
          try {
            Ts || null == ls.return || ls.return()
          } finally {
            if (ws) throw Ds
          }
        }
        return fs
      }(ss, Qs) || aK(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aK(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return BK(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? BK(ss, Qs) : void 0
      }
    }

    function BK(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function OK(ss) {
      var Qs = HK(ss, 2),
        fs = Qs[0],
        Ts = Qs[1],
        ws = fs,
        Ds = Ts;
      return fs > Ts && (ws = Ts, Ds = fs), [ws, Ds]
    }

    function AK(ss, Qs, fs) {
      if (ss.lte(0)) return new(XD())(0);
      var Ts = vK.getDigitCount(ss.toNumber()),
        ws = new(XD())(10).pow(Ts),
        Ds = ss.div(ws),
        Ks = 1 !== Ts ? .05 : .1,
        ls = new(XD())(Math.ceil(Ds.div(Ks).toNumber())).add(fs).mul(Ks).mul(ws);
      return Qs ? ls : new(XD())(Math.ceil(ls))
    }

    function MK(ss, Qs, fs) {
      var Ts = 1,
        ws = new(XD())(ss);
      if (!ws.isint() && fs) {
        var Ds = Math.abs(ss);
        Ds < 1 ? (Ts = new(XD())(10).pow(vK.getDigitCount(ss) - 1), ws = new(XD())(Math.floor(ws.div(Ts).toNumber())).mul(Ts)) : Ds > 1 && (ws = new(XD())(Math.floor(ss)))
      } else 0 === ss ? ws = new(XD())(Math.floor((Qs - 1) / 2)) : fs || (ws = new(XD())(Math.floor(ss)));
      var Ks = Math.floor((Qs - 1) / 2);
      return KK(DK((function(ss) {
        return ws.add(new(XD())(ss - Ks).mul(Ts)).toNumber()
      })), wK)(0, Qs)
    }

    function yK(ss, Qs, fs, Ts) {
      var ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((Qs - ss) / (fs - 1))) return {
        step: new(XD())(0),
        tickMin: new(XD())(0),
        tickMax: new(XD())(0)
      };
      var Ds, Ks = AK(new(XD())(Qs).sub(ss).div(fs - 1), Ts, ws);
      Ds = ss <= 0 && Qs >= 0 ? new(XD())(0) : (Ds = new(XD())(ss).add(Qs).div(2)).sub(new(XD())(Ds).mod(Ks));
      var ls = Math.ceil(Ds.sub(ss).div(Ks).toNumber()),
        Fs = Math.ceil(new(XD())(Qs).sub(Ds).div(Ks).toNumber()),
        vs = ls + Fs + 1;
      return vs > fs ? yK(ss, Qs, fs, Ts, ws + 1) : (vs < fs && (Fs = Qs > 0 ? Fs + (fs - vs) : Fs, ls = Qs > 0 ? ls : ls + (fs - vs)), {
        step: Ks,
        tickMin: Ds.sub(new(XD())(ls).mul(Ks)),
        tickMax: Ds.add(new(XD())(Fs).mul(Ks))
      })
    }
    var eK = FK((function(ss) {
        var Qs = HK(ss, 2),
          fs = Qs[0],
          Ts = Qs[1],
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Ds = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ks = Math.max(ws, 2),
          ls = HK(OK([fs, Ts]), 2),
          Fs = ls[0],
          vs = ls[1];
        if (Fs === -1 / 0 || vs === 1 / 0) {
          var Us = vs === 1 / 0 ? [Fs].concat(UK(wK(0, ws - 1).map((function() {
            return 1 / 0
          })))) : [].concat(UK(wK(0, ws - 1).map((function() {
            return -1 / 0
          }))), [vs]);
          return fs > Ts ? lK(Us) : Us
        }
        if (Fs === vs) return MK(Fs, ws, Ds);
        var Hs = yK(Fs, vs, Ks, Ds),
          as = Hs.step,
          Bs = Hs.tickMin,
          Os = Hs.tickMax,
          As = vK.rangeStep(Bs, Os.add(new(XD())(.1).mul(as)), as);
        return fs > Ts ? lK(As) : As
      })),
      nK = (FK((function(ss) {
        var Qs = HK(ss, 2),
          fs = Qs[0],
          Ts = Qs[1],
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Ds = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ks = Math.max(ws, 2),
          ls = HK(OK([fs, Ts]), 2),
          Fs = ls[0],
          vs = ls[1];
        if (Fs === -1 / 0 || vs === 1 / 0) return [fs, Ts];
        if (Fs === vs) return MK(Fs, ws, Ds);
        var Us = AK(new(XD())(vs).sub(Fs).div(Ks - 1), Ds, 0),
          Hs = KK(DK((function(ss) {
            return new(XD())(Fs).add(new(XD())(ss).mul(Us)).toNumber()
          })), wK)(0, Ks).filter((function(ss) {
            return ss >= Fs && ss <= vs
          }));
        return fs > Ts ? lK(Hs) : Hs
      })), FK((function(ss, Qs) {
        var fs = HK(ss, 2),
          Ts = fs[0],
          ws = fs[1],
          Ds = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ks = HK(OK([Ts, ws]), 2),
          ls = Ks[0],
          Fs = Ks[1];
        if (ls === -1 / 0 || Fs === 1 / 0) return [Ts, ws];
        if (ls === Fs) return [ls];
        var vs = Math.max(Qs, 2),
          Us = AK(new(XD())(Fs).sub(ls).div(vs - 1), Ds, 0),
          Hs = [].concat(UK(vK.rangeStep(new(XD())(ls), new(XD())(Fs).sub(new(XD())(.99).mul(Us)), Us)), [Fs]);
        return Ts > ws ? lK(Hs) : Hs
      }))),
      NK = fs(7334),
      cK = fs(6307),
      GK = fs(6590),
      jK = fs(7342);

    function CK(ss) {
      return CK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, CK(ss)
    }

    function kK(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return hK(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, Qs) {
        if (!ss) return;
        if ("string" === typeof ss) return hK(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === fs && ss.constructor && (fs = ss.constructor.name);
        if ("Map" === fs || "Set" === fs) return Array.from(ss);
        if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return hK(ss, Qs)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hK(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function ZK(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function LK(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ZK(Object(fs), !0).forEach((function(Qs) {
          dK(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ZK(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function dK(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != CK(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != CK(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == CK(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function tK(ss, Qs, fs) {
      return dD()(ss) || dD()(Qs) ? fs : (0, cK.x)(Qs) ? pD()(ss, Qs, fs) : JD()(Qs) ? Qs(ss) : fs
    }

    function JK(ss, Qs, fs, Ts) {
      var ws = qD()(ss, (function(ss) {
        return tK(ss, Qs)
      }));
      if ("number" === fs) {
        var Ds = ws.filter((function(ss) {
          return (0, cK.B)(ss) || parseFloat(ss)
        }));
        return Ds.length ? [ZD()(Ds), kD()(Ds)] : [1 / 0, -1 / 0]
      }
      return (Ts ? ws.filter((function(ss) {
        return !dD()(ss)
      })) : ws).map((function(ss) {
        return (0, cK.x)(ss) || ss instanceof Date ? ss : ""
      }))
    }
    var rK = function(ss) {
        var Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ts = arguments.length > 2 ? arguments[2] : void 0,
          ws = arguments.length > 3 ? arguments[3] : void 0,
          Ds = -1,
          Ks = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.length) && void 0 !== Qs ? Qs : 0;
        if (Ks <= 1) return 0;
        if (ws && "angleAxis" === ws.axisType && Math.abs(Math.abs(ws.range[1] - ws.range[0]) - 360) <= 1e-6)
          for (var ls = ws.range, Fs = 0; Fs < Ks; Fs++) {
            var vs = Fs > 0 ? Ts[Fs - 1].coordinate : Ts[Ks - 1].coordinate,
              Us = Ts[Fs].coordinate,
              Hs = Fs >= Ks - 1 ? Ts[0].coordinate : Ts[Fs + 1].coordinate,
              as = void 0;
            if ((0, cK.G)(Us - vs) !== (0, cK.G)(Hs - Us)) {
              var Bs = [];
              if ((0, cK.G)(Hs - Us) === (0, cK.G)(ls[1] - ls[0])) {
                as = Hs;
                var Os = Us + ls[1] - ls[0];
                Bs[0] = Math.min(Os, (Os + vs) / 2), Bs[1] = Math.max(Os, (Os + vs) / 2)
              } else {
                as = vs;
                var As = Hs + ls[1] - ls[0];
                Bs[0] = Math.min(Us, (As + Us) / 2), Bs[1] = Math.max(Us, (As + Us) / 2)
              }
              var Ms = [Math.min(Us, (as + Us) / 2), Math.max(Us, (as + Us) / 2)];
              if (ss > Ms[0] && ss <= Ms[1] || ss >= Bs[0] && ss <= Bs[1]) {
                Ds = Ts[Fs].index;
                break
              }
            } else {
              var ys = Math.min(vs, Hs),
                es = Math.max(vs, Hs);
              if (ss > (ys + Us) / 2 && ss <= (es + Us) / 2) {
                Ds = Ts[Fs].index;
                break
              }
            }
          } else
            for (var ns = 0; ns < Ks; ns++)
              if (0 === ns && ss <= (fs[ns].coordinate + fs[ns + 1].coordinate) / 2 || ns > 0 && ns < Ks - 1 && ss > (fs[ns].coordinate + fs[ns - 1].coordinate) / 2 && ss <= (fs[ns].coordinate + fs[ns + 1].coordinate) / 2 || ns === Ks - 1 && ss > (fs[ns].coordinate + fs[ns - 1].coordinate) / 2) {
                Ds = fs[ns].index;
                break
              } return Ds
      },
      uK = function(ss) {
        var Qs, fs, Ts = ss.type.displayName,
          ws = null !== (Qs = ss.type) && void 0 !== Qs && Qs.defaultProps ? LK(LK({}, ss.type.defaultProps), ss.props) : ss.props,
          Ds = ws.stroke,
          Ks = ws.fill;
        switch (Ts) {
          case "Line":
            fs = Ds;
            break;
          case "Area":
          case "Radar":
            fs = Ds && "none" !== Ds ? Ds : Ks;
            break;
          default:
            fs = Ks
        }
        return fs
      },
      IK = function(ss) {
        var Qs = ss.barSize,
          fs = ss.totalSize,
          Ts = ss.stackGroups,
          ws = void 0 === Ts ? {} : Ts;
        if (!ws) return {};
        for (var Ds = {}, Ks = Object.keys(ws), ls = 0, Fs = Ks.length; ls < Fs; ls++)
          for (var vs = ws[Ks[ls]].stackGroups, Us = Object.keys(vs), Hs = 0, as = Us.length; Hs < as; Hs++) {
            var Bs = vs[Us[Hs]],
              Os = Bs.items,
              As = Bs.cateAxisId,
              Ms = Os.filter((function(ss) {
                return (0, GK.k)(ss.type).indexOf("Bar") >= 0
              }));
            if (Ms && Ms.length) {
              var ys = Ms[0].type.defaultProps,
                es = void 0 !== ys ? LK(LK({}, ys), Ms[0].props) : Ms[0].props,
                ns = es.barSize,
                Ns = es[As];
              Ds[Ns] || (Ds[Ns] = []);
              var cs = dD()(ns) ? Qs : ns;
              Ds[Ns].push({
                item: Ms[0],
                stackList: Ms.slice(1),
                barSize: dD()(cs) ? void 0 : (0, cK.l)(cs, fs, 0)
              })
            }
          }
        return Ds
      },
      pK = function(ss) {
        var Qs = ss.barGap,
          fs = ss.barCategoryGap,
          Ts = ss.bandSize,
          ws = ss.sizeList,
          Ds = void 0 === ws ? [] : ws,
          Ks = ss.maxBarSize,
          ls = Ds.length;
        if (ls < 1) return null;
        var Fs, vs = (0, cK.l)(Qs, Ts, 0, !0),
          Us = [];
        if (Ds[0].barSize === +Ds[0].barSize) {
          var Hs = !1,
            as = Ts / ls,
            Bs = Ds.reduce((function(ss, Qs) {
              return ss + Qs.barSize || 0
            }), 0);
          (Bs += (ls - 1) * vs) >= Ts && (Bs -= (ls - 1) * vs, vs = 0), Bs >= Ts && as > 0 && (Hs = !0, Bs = ls * (as *= .9));
          var Os = {
            offset: ((Ts - Bs) / 2 | 0) - vs,
            size: 0
          };
          Fs = Ds.reduce((function(ss, Qs) {
            var fs = {
                item: Qs.item,
                position: {
                  offset: Os.offset + Os.size + vs,
                  size: Hs ? as : Qs.barSize
                }
              },
              Ts = [].concat(kK(ss), [fs]);
            return Os = Ts[Ts.length - 1].position, Qs.stackList && Qs.stackList.length && Qs.stackList.forEach((function(ss) {
              Ts.push({
                item: ss,
                position: Os
              })
            })), Ts
          }), Us)
        } else {
          var As = (0, cK.l)(fs, Ts, 0, !0);
          Ts - 2 * As - (ls - 1) * vs <= 0 && (vs = 0);
          var Ms = (Ts - 2 * As - (ls - 1) * vs) / ls;
          Ms > 1 && (Ms >>= 0);
          var ys = Ks === +Ks ? Math.min(Ms, Ks) : Ms;
          Fs = Ds.reduce((function(ss, Qs, fs) {
            var Ts = [].concat(kK(ss), [{
              item: Qs.item,
              position: {
                offset: As + (Ms + vs) * fs + (Ms - ys) / 2,
                size: ys
              }
            }]);
            return Qs.stackList && Qs.stackList.length && Qs.stackList.forEach((function(ss) {
              Ts.push({
                item: ss,
                position: Ts[Ts.length - 1].position
              })
            })), Ts
          }), Us)
        }
        return Fs
      },
      xK = function(ss, Qs, fs, Ts) {
        var ws = fs.children,
          Ds = fs.width,
          Ks = fs.margin,
          ls = Ds - (Ks.left || 0) - (Ks.right || 0),
          Fs = (0, jK.e)({
            children: ws,
            legendWidth: ls
          });
        if (Fs) {
          var vs = Ts || {},
            Us = vs.width,
            Hs = vs.height,
            as = Fs.align,
            Bs = Fs.verticalAlign,
            Os = Fs.layout;
          if (("vertical" === Os || "horizontal" === Os && "middle" === Bs) && "center" !== as && (0, cK.B)(ss[as])) return LK(LK({}, ss), {}, dK({}, as, ss[as] + (Us || 0)));
          if (("horizontal" === Os || "vertical" === Os && "center" === as) && "middle" !== Bs && (0, cK.B)(ss[Bs])) return LK(LK({}, ss), {}, dK({}, Bs, ss[Bs] + (Hs || 0)))
        }
        return ss
      },
      qK = function(ss, Qs, fs, Ts, ws) {
        var Ds = Qs.props.children,
          Ks = (0, GK.f)(Ds, NK.c).filter((function(ss) {
            return function(ss, Qs, fs) {
              return !!dD()(Qs) || ("horizontal" === ss ? "yAxis" === Qs : "vertical" === ss || "x" === fs ? "xAxis" === Qs : "y" !== fs || "yAxis" === Qs)
            }(Ts, ws, ss.props.direction)
          }));
        if (Ks && Ks.length) {
          var ls = Ks.map((function(ss) {
            return ss.props.dataKey
          }));
          return ss.reduce((function(ss, Qs) {
            var Ts = tK(Qs, fs);
            if (dD()(Ts)) return ss;
            var ws = Array.isArray(Ts) ? [ZD()(Ts), kD()(Ts)] : [Ts, Ts],
              Ds = ls.reduce((function(ss, fs) {
                var Ts = tK(Qs, fs, 0),
                  Ds = ws[0] - Math.abs(Array.isArray(Ts) ? Ts[0] : Ts),
                  Ks = ws[1] + Math.abs(Array.isArray(Ts) ? Ts[1] : Ts);
                return [Math.min(Ds, ss[0]), Math.max(Ks, ss[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Ds[0], ss[0]), Math.max(Ds[1], ss[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      mK = function(ss, Qs, fs, Ts, ws) {
        var Ds = Qs.map((function(Qs) {
          return qK(ss, Qs, fs, ws, Ts)
        })).filter((function(ss) {
          return !dD()(ss)
        }));
        return Ds && Ds.length ? Ds.reduce((function(ss, Qs) {
          return [Math.min(ss[0], Qs[0]), Math.max(ss[1], Qs[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      iK = function(ss, Qs, fs, Ts, ws) {
        var Ds = Qs.map((function(Qs) {
          var Ds = Qs.props.dataKey;
          return "number" === fs && Ds && qK(ss, Qs, Ds, Ts) || JK(ss, Ds, fs, ws)
        }));
        if ("number" === fs) return Ds.reduce((function(ss, Qs) {
          return [Math.min(ss[0], Qs[0]), Math.max(ss[1], Qs[1])]
        }), [1 / 0, -1 / 0]);
        var Ks = {};
        return Ds.reduce((function(ss, Qs) {
          for (var fs = 0, Ts = Qs.length; fs < Ts; fs++) Ks[Qs[fs]] || (Ks[Qs[fs]] = !0, ss.push(Qs[fs]));
          return ss
        }), [])
      },
      VK = function(ss, Qs) {
        return "horizontal" === ss && "xAxis" === Qs || "vertical" === ss && "yAxis" === Qs || "centric" === ss && "angleAxis" === Qs || "radial" === ss && "radiusAxis" === Qs
      },
      EK = function(ss, Qs, fs, Ts) {
        if (Ts) return ss.map((function(ss) {
          return ss.coordinate
        }));
        var ws, Ds, Ks = ss.map((function(ss) {
          return ss.coordinate === Qs && (ws = !0), ss.coordinate === fs && (Ds = !0), ss.coordinate
        }));
        return ws || Ks.push(Qs), Ds || Ks.push(fs), Ks
      },
      zK = function(ss, Qs, fs) {
        if (!ss) return null;
        var Ts = ss.scale,
          ws = ss.duplicateDomain,
          Ds = ss.type,
          Ks = ss.range,
          ls = "scaleBand" === ss.realScaleType ? Ts.bandwidth() / 2 : 2,
          Fs = (Qs || fs) && "category" === Ds && Ts.bandwidth ? Ts.bandwidth() / ls : 0;
        return Fs = "angleAxis" === ss.axisType && (null === Ks || void 0 === Ks ? void 0 : Ks.length) >= 2 ? 2 * (0, cK.G)(Ks[0] - Ks[1]) * Fs : Fs, Qs && (ss.ticks || ss.niceTicks) ? (ss.ticks || ss.niceTicks).map((function(ss) {
          var Qs = ws ? ws.indexOf(ss) : ss;
          return {
            coordinate: Ts(Qs) + Fs,
            value: ss,
            offset: Fs
          }
        })).filter((function(ss) {
          return !iD()(ss.coordinate)
        })) : ss.isCategorical && ss.categoricalDomain ? ss.categoricalDomain.map((function(ss, Qs) {
          return {
            coordinate: Ts(ss) + Fs,
            value: ss,
            index: Qs,
            offset: Fs
          }
        })) : Ts.ticks && !fs ? Ts.ticks(ss.tickCount).map((function(ss) {
          return {
            coordinate: Ts(ss) + Fs,
            value: ss,
            offset: Fs
          }
        })) : Ts.domain().map((function(ss, Qs) {
          return {
            coordinate: Ts(ss) + Fs,
            value: ws ? ws[ss] : ss,
            index: Qs,
            offset: Fs
          }
        }))
      },
      YK = new WeakMap,
      gK = function(ss, Qs) {
        if ("function" !== typeof Qs) return ss;
        YK.has(ss) || YK.set(ss, new WeakMap);
        var fs = YK.get(ss);
        if (fs.has(Qs)) return fs.get(Qs);
        var Ts = function() {
          ss.apply(void 0, arguments), Qs.apply(void 0, arguments)
        };
        return fs.set(Qs, Ts), Ts
      },
      bK = function(ss, Qs, fs) {
        var Ds = ss.scale,
          Ks = ss.type,
          ls = ss.layout,
          Fs = ss.axisType;
        if ("auto" === Ds) return "radial" === ls && "radiusAxis" === Fs ? {
          scale: ws.d(),
          realScaleType: "band"
        } : "radial" === ls && "angleAxis" === Fs ? {
          scale: RQ(),
          realScaleType: "linear"
        } : "category" === Ks && Qs && (Qs.indexOf("LineChart") >= 0 || Qs.indexOf("AreaChart") >= 0 || Qs.indexOf("ComposedChart") >= 0 && !fs) ? {
          scale: ws.g(),
          realScaleType: "point"
        } : "category" === Ks ? {
          scale: ws.d(),
          realScaleType: "band"
        } : {
          scale: RQ(),
          realScaleType: "linear"
        };
        if (uD()(Ds)) {
          var vs = "scale".concat(ED()(Ds));
          return {
            scale: (Ts[vs] || ws.g)(),
            realScaleType: Ts[vs] ? vs : "point"
          }
        }
        return JD()(Ds) ? {
          scale: Ds
        } : {
          scale: ws.g(),
          realScaleType: "point"
        }
      },
      WK = 1e-4,
      XK = function(ss) {
        var Qs = ss.domain();
        if (Qs && !(Qs.length <= 2)) {
          var fs = Qs.length,
            Ts = ss.range(),
            ws = Math.min(Ts[0], Ts[1]) - WK,
            Ds = Math.max(Ts[0], Ts[1]) + WK,
            Ks = ss(Qs[0]),
            ls = ss(Qs[fs - 1]);
          (Ks < ws || Ks > Ds || ls < ws || ls > Ds) && ss.domain([Qs[0], Qs[fs - 1]])
        }
      },
      RK = function(ss, Qs) {
        if (!ss) return null;
        for (var fs = 0, Ts = ss.length; fs < Ts; fs++)
          if (ss[fs].item === Qs) return ss[fs].position;
        return null
      },
      PK = function(ss, Qs) {
        if (!Qs || 2 !== Qs.length || !(0, cK.B)(Qs[0]) || !(0, cK.B)(Qs[1])) return ss;
        var fs = Math.min(Qs[0], Qs[1]),
          Ts = Math.max(Qs[0], Qs[1]),
          ws = [ss[0], ss[1]];
        return (!(0, cK.B)(ss[0]) || ss[0] < fs) && (ws[0] = fs), (!(0, cK.B)(ss[1]) || ss[1] > Ts) && (ws[1] = Ts), ws[0] > Ts && (ws[0] = Ts), ws[1] < fs && (ws[1] = fs), ws
      },
      oK = {
        sign: function(ss) {
          var Qs = ss.length;
          if (!(Qs <= 0))
            for (var fs = 0, Ts = ss[0].length; fs < Ts; ++fs)
              for (var ws = 0, Ds = 0, Ks = 0; Ks < Qs; ++Ks) {
                var ls = iD()(ss[Ks][fs][1]) ? ss[Ks][fs][0] : ss[Ks][fs][1];
                ls >= 0 ? (ss[Ks][fs][0] = ws, ss[Ks][fs][1] = ws + ls, ws = ss[Ks][fs][1]) : (ss[Ks][fs][0] = Ds, ss[Ks][fs][1] = Ds + ls, Ds = ss[Ks][fs][1])
              }
        },
        expand: function(ss, Qs) {
          if ((Ts = ss.length) > 0) {
            for (var fs, Ts, ws, Ds = 0, Ks = ss[0].length; Ds < Ks; ++Ds) {
              for (ws = fs = 0; fs < Ts; ++fs) ws += ss[fs][Ds][1] || 0;
              if (ws)
                for (fs = 0; fs < Ts; ++fs) ss[fs][Ds][1] /= ws
            }
            eD(ss, Qs)
          }
        },
        none: eD,
        silhouette: function(ss, Qs) {
          if ((fs = ss.length) > 0) {
            for (var fs, Ts = 0, ws = ss[Qs[0]], Ds = ws.length; Ts < Ds; ++Ts) {
              for (var Ks = 0, ls = 0; Ks < fs; ++Ks) ls += ss[Ks][Ts][1] || 0;
              ws[Ts][1] += ws[Ts][0] = -ls / 2
            }
            eD(ss, Qs)
          }
        },
        wiggle: function(ss, Qs) {
          if ((ws = ss.length) > 0 && (Ts = (fs = ss[Qs[0]]).length) > 0) {
            for (var fs, Ts, ws, Ds = 0, Ks = 1; Ks < Ts; ++Ks) {
              for (var ls = 0, Fs = 0, vs = 0; ls < ws; ++ls) {
                for (var Us = ss[Qs[ls]], Hs = Us[Ks][1] || 0, as = (Hs - (Us[Ks - 1][1] || 0)) / 2, Bs = 0; Bs < ls; ++Bs) {
                  var Os = ss[Qs[Bs]];
                  as += (Os[Ks][1] || 0) - (Os[Ks - 1][1] || 0)
                }
                Fs += Hs, vs += as * Hs
              }
              fs[Ks - 1][1] += fs[Ks - 1][0] = Ds, Fs && (Ds -= vs / Fs)
            }
            fs[Ks - 1][1] += fs[Ks - 1][0] = Ds, eD(ss, Qs)
          }
        },
        positive: function(ss) {
          var Qs = ss.length;
          if (!(Qs <= 0))
            for (var fs = 0, Ts = ss[0].length; fs < Ts; ++fs)
              for (var ws = 0, Ds = 0; Ds < Qs; ++Ds) {
                var Ks = iD()(ss[Ds][fs][1]) ? ss[Ds][fs][0] : ss[Ds][fs][1];
                Ks >= 0 ? (ss[Ds][fs][0] = ws, ss[Ds][fs][1] = ws + Ks, ws = ss[Ds][fs][1]) : (ss[Ds][fs][0] = 0, ss[Ds][fs][1] = 0)
              }
        }
      },
      SK = function(ss, Qs, fs) {
        var Ts = Qs.map((function(ss) {
            return ss.props.dataKey
          })),
          ws = oK[fs],
          Ds = function() {
            var ss = (0, ND.e)([]),
              Qs = cD,
              fs = eD,
              Ts = GD;

            function ws(ws) {
              var Ds, Ks, ls = Array.from(ss.apply(this, arguments), jD),
                Fs = ls.length,
                vs = -1;
              for (const ss of ws)
                for (Ds = 0, ++vs; Ds < Fs; ++Ds)(ls[Ds][vs] = [0, +Ts(ss, ls[Ds].key, vs, ws)]).data = ss;
              for (Ds = 0, Ks = (0, nD.c)(Qs(ls)); Ds < Fs; ++Ds) ls[Ks[Ds]].index = Ds;
              return fs(ls, Ks), ls
            }
            return ws.keys = function(Qs) {
              return arguments.length ? (ss = "function" === typeof Qs ? Qs : (0, ND.e)(Array.from(Qs)), ws) : ss
            }, ws.value = function(ss) {
              return arguments.length ? (Ts = "function" === typeof ss ? ss : (0, ND.e)(+ss), ws) : Ts
            }, ws.order = function(ss) {
              return arguments.length ? (Qs = null == ss ? cD : "function" === typeof ss ? ss : (0, ND.e)(Array.from(ss)), ws) : Qs
            }, ws.offset = function(ss) {
              return arguments.length ? (fs = null == ss ? eD : ss, ws) : fs
            }, ws
          }().keys(Ts).value((function(ss, Qs) {
            return +tK(ss, Qs, 0)
          })).order(cD).offset(ws);
        return Ds(ss)
      },
      sl = function(ss, Qs, fs, Ts, ws, Ds) {
        if (!ss) return null;
        var Ks = (Ds ? Qs.reverse() : Qs).reduce((function(ss, Qs) {
          var ws, Ds = null !== (ws = Qs.type) && void 0 !== ws && ws.defaultProps ? LK(LK({}, Qs.type.defaultProps), Qs.props) : Qs.props,
            Ks = Ds.stackId;
          if (Ds.hide) return ss;
          var ls = Ds[fs],
            Fs = ss[ls] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, cK.x)(Ks)) {
            var vs = Fs.stackGroups[Ks] || {
              numericAxisId: fs,
              cateAxisId: Ts,
              items: []
            };
            vs.items.push(Qs), Fs.hasStack = !0, Fs.stackGroups[Ks] = vs
          } else Fs.stackGroups[(0, cK.K)("_stackId_")] = {
            numericAxisId: fs,
            cateAxisId: Ts,
            items: [Qs]
          };
          return LK(LK({}, ss), {}, dK({}, ls, Fs))
        }), {});
        return Object.keys(Ks).reduce((function(Qs, Ds) {
          var ls = Ks[Ds];
          if (ls.hasStack) {
            ls.stackGroups = Object.keys(ls.stackGroups).reduce((function(Qs, Ds) {
              var Ks = ls.stackGroups[Ds];
              return LK(LK({}, Qs), {}, dK({}, Ds, {
                numericAxisId: fs,
                cateAxisId: Ts,
                items: Ks.items,
                stackedData: SK(ss, Ks.items, ws)
              }))
            }), {})
          }
          return LK(LK({}, Qs), {}, dK({}, Ds, ls))
        }), {})
      },
      Ql = function(ss, Qs) {
        var fs = Qs.realScaleType,
          Ts = Qs.type,
          ws = Qs.tickCount,
          Ds = Qs.originalDomain,
          Ks = Qs.allowDecimals,
          ls = fs || Qs.scale;
        if ("auto" !== ls && "linear" !== ls) return null;
        if (ws && "number" === Ts && Ds && ("auto" === Ds[0] || "auto" === Ds[1])) {
          var Fs = ss.domain();
          if (!Fs.length) return null;
          var vs = eK(Fs, ws, Ks);
          return ss.domain([ZD()(vs), kD()(vs)]), {
            niceTicks: vs
          }
        }
        if (ws && "number" === Ts) {
          var Us = ss.domain();
          return {
            niceTicks: nK(Us, ws, Ks)
          }
        }
        return null
      };

    function fl(ss) {
      var Qs = ss.axis,
        fs = ss.ticks,
        Ts = ss.bandSize,
        ws = ss.entry,
        Ds = ss.index,
        Ks = ss.dataKey;
      if ("category" === Qs.type) {
        if (!Qs.allowDuplicatedCategory && Qs.dataKey && !dD()(ws[Qs.dataKey])) {
          var ls = (0, cK.e)(fs, "value", ws[Qs.dataKey]);
          if (ls) return ls.coordinate + Ts / 2
        }
        return fs[Ds] ? fs[Ds].coordinate + Ts / 2 : null
      }
      var Fs = tK(ws, dD()(Ks) ? Qs.dataKey : Ks);
      return dD()(Fs) ? null : Qs.scale(Fs)
    }
    var Tl = function(ss) {
        var Qs = ss.axis,
          fs = ss.ticks,
          Ts = ss.offset,
          ws = ss.bandSize,
          Ds = ss.entry,
          Ks = ss.index;
        if ("category" === Qs.type) return fs[Ks] ? fs[Ks].coordinate + Ts : null;
        var ls = tK(Ds, Qs.dataKey, Qs.domain[Ks]);
        return dD()(ls) ? null : Qs.scale(ls) - ws / 2 + Ts
      },
      wl = function(ss) {
        var Qs = ss.numericAxis,
          fs = Qs.scale.domain();
        if ("number" === Qs.type) {
          var Ts = Math.min(fs[0], fs[1]),
            ws = Math.max(fs[0], fs[1]);
          return Ts <= 0 && ws >= 0 ? 0 : ws < 0 ? ws : Ts
        }
        return fs[0]
      },
      Dl = function(ss, Qs) {
        var fs, Ts = (null !== (fs = ss.type) && void 0 !== fs && fs.defaultProps ? LK(LK({}, ss.type.defaultProps), ss.props) : ss.props).stackId;
        if ((0, cK.x)(Ts)) {
          var ws = Qs[Ts];
          if (ws) {
            var Ds = ws.items.indexOf(ss);
            return Ds >= 0 ? ws.stackedData[Ds] : null
          }
        }
        return null
      },
      Kl = function(ss, Qs, fs) {
        return Object.keys(ss).reduce((function(Ts, ws) {
          var Ds = ss[ws].stackedData.reduce((function(ss, Ts) {
            var ws = Ts.slice(Qs, fs + 1).reduce((function(ss, Qs) {
              return [ZD()(Qs.concat([ss[0]]).filter(cK.B)), kD()(Qs.concat([ss[1]]).filter(cK.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ss[0], ws[0]), Math.max(ss[1], ws[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Ds[0], Ts[0]), Math.max(Ds[1], Ts[1])]
        }), [1 / 0, -1 / 0]).map((function(ss) {
          return ss === 1 / 0 || ss === -1 / 0 ? 0 : ss
        }))
      },
      ll = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Fl = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      vl = function(ss, Qs, fs) {
        if (JD()(ss)) return ss(Qs, fs);
        if (!Array.isArray(ss)) return Qs;
        var Ts = [];
        if ((0, cK.B)(ss[0])) Ts[0] = fs ? ss[0] : Math.min(ss[0], Qs[0]);
        else if (ll.test(ss[0])) {
          var ws = +ll.exec(ss[0])[1];
          Ts[0] = Qs[0] - ws
        } else JD()(ss[0]) ? Ts[0] = ss[0](Qs[0]) : Ts[0] = Qs[0];
        if ((0, cK.B)(ss[1])) Ts[1] = fs ? ss[1] : Math.max(ss[1], Qs[1]);
        else if (Fl.test(ss[1])) {
          var Ds = +Fl.exec(ss[1])[1];
          Ts[1] = Qs[1] + Ds
        } else JD()(ss[1]) ? Ts[1] = ss[1](Qs[1]) : Ts[1] = Qs[1];
        return Ts
      },
      Ul = function(ss, Qs, fs) {
        if (ss && ss.scale && ss.scale.bandwidth) {
          var Ts = ss.scale.bandwidth();
          if (!fs || Ts > 0) return Ts
        }
        if (ss && Qs && Qs.length >= 2) {
          for (var ws = bD()(Qs, (function(ss) {
              return ss.coordinate
            })), Ds = 1 / 0, Ks = 1, ls = ws.length; Ks < ls; Ks++) {
            var Fs = ws[Ks],
              vs = ws[Ks - 1];
            Ds = Math.min((Fs.coordinate || 0) - (vs.coordinate || 0), Ds)
          }
          return Ds === 1 / 0 ? 0 : Ds
        }
        return fs ? void 0 : 0
      },
      Hl = function(ss, Qs, fs) {
        return ss && ss.length ? YD()(ss, pD()(fs, "type.defaultProps.domain")) ? Qs : ss : Qs
      },
      al = function(ss, Qs) {
        var fs = ss.type.defaultProps ? LK(LK({}, ss.type.defaultProps), ss.props) : ss.props,
          Ts = fs.dataKey,
          ws = fs.name,
          Ds = fs.unit,
          Ks = fs.formatter,
          ls = fs.tooltipType,
          Fs = fs.chartType,
          vs = fs.hide;
        return LK(LK({}, (0, GK.b)(ss, !1)), {}, {
          dataKey: Ts,
          unit: Ds,
          formatter: Ks,
          name: ws || Ts,
          color: uK(ss),
          value: tK(Qs, Ts),
          type: ls,
          payload: Qs,
          chartType: Fs,
          hide: vs
        })
      }
  },
  7258: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      f: () => Hs
    });
    var Ts = fs(7120);

    function ws(ss) {
      return ws = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ws(ss)
    }

    function Ds(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ks(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ds(Object(fs), !0).forEach((function(Qs) {
          ls(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ds(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ls(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != ws(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != ws(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ws(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Fs = {
        widthCache: {},
        cacheCount: 0
      },
      vs = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Us = "recharts_measurement_span";
    var Hs = function(ss) {
        var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ss || null === ss || Ts.d.isSsr) return {
          width: 0,
          height: 0
        };
        var fs = function(ss) {
            var Qs = Ks({}, ss);
            return Object.keys(Qs).forEach((function(ss) {
              Qs[ss] || delete Qs[ss]
            })), Qs
          }(Qs),
          ws = JSON.stringify({
            text: ss,
            copyStyle: fs
          });
        if (Fs.widthCache[ws]) return Fs.widthCache[ws];
        try {
          var Ds = document.getElementById(Us);
          Ds || ((Ds = document.createElement("span")).setAttribute("id", Us), Ds.setAttribute("aria-hidden", "true"), document.body.appendChild(Ds));
          var ls = Ks(Ks({}, vs), fs);
          Object.assign(Ds.style, ls), Ds.textContent = "".concat(ss);
          var Hs = Ds.getBoundingClientRect(),
            as = {
              width: Hs.width,
              height: Hs.height
            };
          return Fs.widthCache[ws] = as, ++Fs.cacheCount > 2e3 && (Fs.cacheCount = 0, Fs.widthCache = {}), as
        } catch (Bs) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      as = function(ss) {
        return {
          top: ss.top + window.scrollY - document.documentElement.clientTop,
          left: ss.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6307: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => As,
      D: () => Os,
      G: () => Bs,
      K: () => ns,
      d: () => Zs,
      e: () => ks,
      g: () => cs,
      i: () => hs,
      l: () => Ns,
      o: () => Gs,
      s: () => Cs,
      w: () => Ms,
      x: () => ys
    });
    var Ts = fs(6313),
      ws = fs.n(Ts),
      Ds = fs(6317),
      Ks = fs.n(Ds),
      ls = fs(6330),
      Fs = fs.n(ls),
      vs = fs(6321),
      Us = fs.n(vs),
      Hs = fs(6577),
      as = fs.n(Hs),
      Bs = function(ss) {
        return 0 === ss ? 0 : ss > 0 ? 1 : -1
      },
      Os = function(ss) {
        return ws()(ss) && ss.indexOf("%") === ss.length - 1
      },
      As = function(ss) {
        return Us()(ss) && !Ks()(ss)
      },
      Ms = function(ss) {
        return as()(ss)
      },
      ys = function(ss) {
        return As(ss) || ws()(ss)
      },
      es = 0,
      ns = function(ss) {
        var Qs = ++es;
        return "".concat(ss || "").concat(Qs)
      },
      Ns = function(ss, Qs) {
        var fs, Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ds = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!As(ss) && !ws()(ss)) return Ts;
        if (Os(ss)) {
          var ls = ss.indexOf("%");
          fs = Qs * parseFloat(ss.slice(0, ls)) / 100
        } else fs = +ss;
        return Ks()(fs) && (fs = Ts), Ds && fs > Qs && (fs = Qs), fs
      },
      cs = function(ss) {
        if (!ss) return null;
        var Qs = Object.keys(ss);
        return Qs && Qs.length ? ss[Qs[0]] : null
      },
      Gs = function(ss) {
        if (!Array.isArray(ss)) return !1;
        for (var Qs = ss.length, fs = {}, Ts = 0; Ts < Qs; Ts++) {
          if (fs[ss[Ts]]) return !0;
          fs[ss[Ts]] = !0
        }
        return !1
      },
      Cs = function(ss, Qs) {
        return As(ss) && As(Qs) ? function(fs) {
          return ss + fs * (Qs - ss)
        } : function() {
          return Qs
        }
      };

    function ks(ss, Qs, fs) {
      return ss && ss.length ? ss.find((function(ss) {
        return ss && ("function" === typeof Qs ? Qs(ss) : Fs()(ss, Qs)) === fs
      })) : null
    }
    var hs = function(ss) {
        if (!ss || !ss.length) return null;
        for (var Qs = ss.length, fs = 0, Ts = 0, ws = 0, Ds = 0, Ks = 1 / 0, ls = -1 / 0, Fs = 0, vs = 0, Us = 0; Us < Qs; Us++) fs += Fs = ss[Us].cx || 0, Ts += vs = ss[Us].cy || 0, ws += Fs * vs, Ds += Fs * Fs, Ks = Math.min(Ks, Fs), ls = Math.max(ls, Fs);
        var Hs = Qs * Ds !== fs * fs ? (Qs * ws - fs * Ts) / (Qs * Ds - fs * fs) : 0;
        return {
          xmin: Ks,
          xmax: ls,
          a: Hs,
          b: (Ts - Hs * fs) / Qs
        }
      },
      Zs = function(ss, Qs) {
        return As(ss) && As(Qs) ? ss - Qs : ws()(ss) && ws()(Qs) ? ss.localeCompare(Qs) : ss instanceof Date && Qs instanceof Date ? ss.getTime() - Qs.getTime() : String(ss).localeCompare(String(Qs))
      }
  },
  7120: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    var Ts = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ss) {
        return Ts[ss]
      },
      set: function(ss, Qs) {
        if ("string" === typeof ss) Ts[ss] = Qs;
        else {
          var fs = Object.keys(ss);
          fs && fs.length && fs.forEach((function(Qs) {
            Ts[Qs] = ss[Qs]
          }))
        }
      }
    }
  },
  7368: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    var Ts = function(ss, Qs) {
      var fs = ss.alwaysShow,
        Ts = ss.ifOverflow;
      return fs && (Ts = "extendDomain"), Ts === Qs
    }
  },
  6581: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    var Ts = function(ss, Qs) {
      for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws]
    }
  },
  7360: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => as,
      e: () => vs
    });
    fs(6577), fs(53), fs(6416);

    function Ts(ss) {
      return Ts = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ts(ss)
    }

    function ws(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Ds(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ws(Object(fs), !0).forEach((function(Qs) {
          Ks(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ws(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Ks(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Ts(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var ws = fs.call(ss, Qs || "default");
            if ("object" != Ts(ws)) return ws;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ts(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var ls = Math.PI / 180,
      Fs = function(ss) {
        return 180 * ss / Math.PI
      },
      vs = function(ss, Qs, fs, Ts) {
        return {
          x: ss + Math.cos(-ls * Ts) * fs,
          y: Qs + Math.sin(-ls * Ts) * fs
        }
      },
      Us = function(ss, Qs) {
        var fs = ss.x,
          Ts = ss.y,
          ws = Qs.cx,
          Ds = Qs.cy,
          Ks = function(ss, Qs) {
            var fs = ss.x,
              Ts = ss.y,
              ws = Qs.x,
              Ds = Qs.y;
            return Math.sqrt(Math.pow(fs - ws, 2) + Math.pow(Ts - Ds, 2))
          }({
            x: fs,
            y: Ts
          }, {
            x: ws,
            y: Ds
          });
        if (Ks <= 0) return {
          radius: Ks
        };
        var ls = (fs - ws) / Ks,
          vs = Math.acos(ls);
        return Ts > Ds && (vs = 2 * Math.PI - vs), {
          radius: Ks,
          angle: Fs(vs),
          angleInRadian: vs
        }
      },
      Hs = function(ss, Qs) {
        var fs = Qs.startAngle,
          Ts = Qs.endAngle,
          ws = Math.floor(fs / 360),
          Ds = Math.floor(Ts / 360);
        return ss + 360 * Math.min(ws, Ds)
      },
      as = function(ss, Qs) {
        var fs = ss.x,
          Ts = ss.y,
          ws = Us({
            x: fs,
            y: Ts
          }, Qs),
          Ks = ws.radius,
          ls = ws.angle,
          Fs = Qs.innerRadius,
          vs = Qs.outerRadius;
        if (Ks < Fs || Ks > vs) return !1;
        if (0 === Ks) return !0;
        var as, Bs = function(ss) {
            var Qs = ss.startAngle,
              fs = ss.endAngle,
              Ts = Math.floor(Qs / 360),
              ws = Math.floor(fs / 360),
              Ds = Math.min(Ts, ws);
            return {
              startAngle: Qs - 360 * Ds,
              endAngle: fs - 360 * Ds
            }
          }(Qs),
          Os = Bs.startAngle,
          As = Bs.endAngle,
          Ms = ls;
        if (Os <= As) {
          for (; Ms > As;) Ms -= 360;
          for (; Ms < Os;) Ms += 360;
          as = Ms >= Os && Ms <= As
        } else {
          for (; Ms > Os;) Ms -= 360;
          for (; Ms < As;) Ms += 360;
          as = Ms >= As && Ms <= Os
        }
        return as ? Ds(Ds({}, Qs), {}, {
          radius: Ks,
          angle: Hs(Ms, Qs)
        }) : null
      }
  },
  6590: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => ts,
      b: () => ps,
      f: () => Ls,
      i: () => ds,
      k: () => Cs,
      m: () => is,
      p: () => Is,
      s: () => xs,
      w: () => Vs,
      x: () => ms
    });
    var Ts = fs(6330),
      ws = fs.n(Ts),
      Ds = fs(6577),
      Ks = fs.n(Ds),
      ls = fs(6313),
      Fs = fs.n(ls),
      vs = fs(6416),
      Us = fs.n(vs),
      Hs = fs(6230),
      as = fs.n(Hs),
      Bs = fs(53),
      Os = fs(6592),
      As = fs(6307),
      Ms = fs(6604),
      ys = fs(6607),
      es = ["children"],
      ns = ["children"];

    function Ns(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ts)) {
            if (Qs.indexOf(Ts) >= 0) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function cs(ss) {
      return cs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, cs(ss)
    }
    var Gs = {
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
      Cs = function(ss) {
        return "string" === typeof ss ? ss : ss ? ss.displayName || ss.name || "Component" : ""
      },
      ks = null,
      hs = null,
      Zs = function ss(Qs) {
        if (Qs === ks && Array.isArray(hs)) return hs;
        var fs = [];
        return Bs.Children.forEach(Qs, (function(Qs) {
          Ks()(Qs) || ((0, Os.isFragment)(Qs) ? fs = fs.concat(ss(Qs.props.children)) : fs.push(Qs))
        })), hs = fs, ks = Qs, fs
      };

    function Ls(ss, Qs) {
      var fs = [],
        Ts = [];
      return Ts = Array.isArray(Qs) ? Qs.map((function(ss) {
        return Cs(ss)
      })) : [Cs(Qs)], Zs(ss).forEach((function(ss) {
        var Qs = ws()(ss, "type.displayName") || ws()(ss, "type.name"); - 1 !== Ts.indexOf(Qs) && fs.push(ss)
      })), fs
    }

    function ds(ss, Qs) {
      var fs = Ls(ss, Qs);
      return fs && fs[0]
    }
    var ts = function(ss) {
        if (!ss || !ss.props) return !1;
        var Qs = ss.props,
          fs = Qs.width,
          Ts = Qs.height;
        return !(!(0, As.B)(fs) || fs <= 0 || !(0, As.B)(Ts) || Ts <= 0)
      },
      rs = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      us = function(ss) {
        return ss && ss.type && Fs()(ss.type) && rs.indexOf(ss.type) >= 0
      },
      Is = function(ss) {
        return ss && "object" === cs(ss) && "clipDot" in ss
      },
      ps = function(ss, Qs, fs) {
        if (!ss || "function" === typeof ss || "boolean" === typeof ss) return null;
        var Ts = ss;
        if ((0, Bs.isValidElement)(ss) && (Ts = ss.props), !as()(Ts)) return null;
        var ws = {};
        return Object.keys(Ts).forEach((function(ss) {
          var Ds;
          (function(ss, Qs, fs, Ts) {
            var ws, Ds = null !== (ws = null === ys.h || void 0 === ys.h ? void 0 : ys.h[Ts]) && void 0 !== ws ? ws : [];
            return Qs.startsWith("data-") || !Us()(ss) && (Ts && Ds.includes(Qs) || ys.j.includes(Qs)) || fs && ys.d.includes(Qs)
          })(null === (Ds = Ts) || void 0 === Ds ? void 0 : Ds[ss], ss, Qs, fs) && (ws[ss] = Ts[ss])
        })), ws
      },
      xs = function ss(Qs, fs) {
        if (Qs === fs) return !0;
        var Ts = Bs.Children.count(Qs);
        if (Ts !== Bs.Children.count(fs)) return !1;
        if (0 === Ts) return !0;
        if (1 === Ts) return qs(Array.isArray(Qs) ? Qs[0] : Qs, Array.isArray(fs) ? fs[0] : fs);
        for (var ws = 0; ws < Ts; ws++) {
          var Ds = Qs[ws],
            Ks = fs[ws];
          if (Array.isArray(Ds) || Array.isArray(Ks)) {
            if (!ss(Ds, Ks)) return !1
          } else if (!qs(Ds, Ks)) return !1
        }
        return !0
      },
      qs = function(ss, Qs) {
        if (Ks()(ss) && Ks()(Qs)) return !0;
        if (!Ks()(ss) && !Ks()(Qs)) {
          var fs = ss.props || {},
            Ts = fs.children,
            ws = Ns(fs, es),
            Ds = Qs.props || {},
            ls = Ds.children,
            Fs = Ns(Ds, ns);
          return Ts && ls ? (0, Ms.d)(ws, Fs) && xs(Ts, ls) : !Ts && !ls && (0, Ms.d)(ws, Fs)
        }
        return !1
      },
      ms = function(ss, Qs) {
        var fs = [],
          Ts = {};
        return Zs(ss).forEach((function(ss, ws) {
          if (us(ss)) fs.push(ss);
          else if (ss) {
            var Ds = Cs(ss.type),
              Ks = Qs[Ds] || {},
              ls = Ks.handler,
              Fs = Ks.once;
            if (ls && (!Fs || !Ts[Ds])) {
              var vs = ls(ss, Ds, ws);
              fs.push(vs), Ts[Ds] = !0
            }
          }
        })), fs
      },
      is = function(ss) {
        var Qs = ss && ss.type;
        return Qs && Gs[Qs] ? Gs[Qs] : null
      },
      Vs = function(ss, Qs) {
        return Zs(Qs).indexOf(ss)
      }
  },
  6604: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      for (var fs in ss)
        if ({}.hasOwnProperty.call(ss, fs) && (!{}.hasOwnProperty.call(Qs, fs) || ss[fs] !== Qs[fs])) return !1;
      for (var Ts in Qs)
        if ({}.hasOwnProperty.call(Qs, Ts) && !{}.hasOwnProperty.call(ss, Ts)) return !1;
      return !0
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  7342: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us
    });
    var Ts = fs(7176),
      ws = fs(7264),
      Ds = fs(6590);

    function Ks(ss) {
      return Ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ks(ss)
    }

    function ls(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Fs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ls(Object(fs), !0).forEach((function(Qs) {
          vs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ls(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function vs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != Ks(ss) || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != Ks(Ts)) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ks(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Us = function(ss) {
      var Qs = ss.children,
        fs = ss.formattedGraphicalItems,
        Ks = ss.legendWidth,
        ls = ss.legendContent,
        vs = (0, Ds.i)(Qs, Ts.c);
      if (!vs) return null;
      var Us, Hs = Ts.c.defaultProps,
        as = void 0 !== Hs ? Fs(Fs({}, Hs), vs.props) : {};
      return Us = vs.props && vs.props.payload ? vs.props && vs.props.payload : "children" === ls ? (fs || []).reduce((function(ss, Qs) {
        var fs = Qs.item,
          Ts = Qs.props,
          ws = Ts.sectors || Ts.data || [];
        return ss.concat(ws.map((function(ss) {
          return {
            type: vs.props.iconType || fs.props.legendType,
            value: ss.name,
            color: ss.fill,
            payload: ss
          }
        })))
      }), []) : (fs || []).map((function(ss) {
        var Qs = ss.item,
          fs = Qs.type.defaultProps,
          Ts = void 0 !== fs ? Fs(Fs({}, fs), Qs.props) : {},
          Ds = Ts.dataKey,
          Ks = Ts.name,
          ls = Ts.legendType;
        return {
          inactive: Ts.hide,
          dataKey: Ds,
          type: as.iconType || ls || "square",
          color: (0, ws.O)(Qs),
          value: Ks || Ds,
          payload: Ts
        }
      })), Fs(Fs(Fs({}, as), Ts.c.getWithHeight(vs, Ks)), {}, {
        payload: Us,
        item: vs
      })
    }
  },
  7125: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls
    });
    var Ts = fs(7133),
      ws = fs.n(Ts),
      Ds = fs(6416),
      Ks = fs.n(Ds);

    function ls(ss, Qs, fs) {
      return !0 === Qs ? ws()(ss, fs) : Ks()(Qs) ? ws()(ss, Qs) : ss
    }
  },
  6607: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      h: () => vs,
      j: () => ls,
      l: () => Hs,
      n: () => as
    });
    var Ts = fs(53),
      ws = fs(6230),
      Ds = fs.n(ws);

    function Ks(ss) {
      return Ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ks(ss)
    }
    var ls = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "AH", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Fs = ["points", "pathLength"],
      vs = {
        svg: ["viewBox", "children"],
        polygon: Fs,
        polyline: Fs
      },
      Us = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Hs = function(ss, Qs) {
        if (!ss || "function" === typeof ss || "boolean" === typeof ss) return null;
        var fs = ss;
        if ((0, Ts.isValidElement)(ss) && (fs = ss.props), !Ds()(fs)) return null;
        var ws = {};
        return Object.keys(fs).forEach((function(ss) {
          Us.includes(ss) && (ws[ss] = Qs || function(Qs) {
            return fs[ss](fs, Qs)
          })
        })), ws
      },
      as = function(ss, Qs, fs) {
        if (!Ds()(ss) || "object" !== Ks(ss)) return null;
        var Ts = null;
        return Object.keys(ss).forEach((function(ws) {
          var Ds = ss[ws];
          Us.includes(ws) && "function" === typeof Ds && (Ts || (Ts = {}), Ts[ws] = function(ss, Qs, fs) {
            return function(Ts) {
              return ss(Qs, fs, Ts), null
            }
          }(Ds, Qs, fs))
        })), Ts
      }
  },
  6599: (ss, Qs) => {
    var fs, Ts = Symbol.for("react.element"),
      ws = Symbol.for("react.portal"),
      Ds = Symbol.for("react.fragment"),
      Ks = Symbol.for("react.strict_mode"),
      ls = Symbol.for("react.profiler"),
      Fs = Symbol.for("react.provider"),
      vs = Symbol.for("react.context"),
      Us = Symbol.for("react.server_context"),
      Hs = Symbol.for("react.forward_ref"),
      as = Symbol.for("react.suspense"),
      Bs = Symbol.for("react.suspense_list"),
      Os = Symbol.for("react.memo"),
      As = Symbol.for("react.lazy"),
      Ms = Symbol.for("react.offscreen");

    function ys(ss) {
      if ("object" === typeof ss && null !== ss) {
        var Qs = ss.$$typeof;
        switch (Qs) {
          case Ts:
            switch (ss = ss.type) {
              case Ds:
              case ls:
              case Ks:
              case as:
              case Bs:
                return ss;
              default:
                switch (ss = ss && ss.$$typeof) {
                  case Us:
                  case vs:
                  case Hs:
                  case As:
                  case Os:
                  case Fs:
                    return ss;
                  default:
                    return Qs
                }
            }
          case ws:
            return Qs
        }
      }
    }
    fs = Symbol.for("react.module.reference"), Qs.isFragment = function(ss) {
      return ys(ss) === Ds
    }
  },
  6592: (ss, Qs, fs) => {
    ss.exports = fs(6599)
  },
  6216: (ss, Qs, fs) => {
    function Ts(ss) {
      var Qs, fs, ws = "";
      if ("string" == typeof ss || "number" == typeof ss) ws += ss;
      else if ("object" == typeof ss)
        if (Array.isArray(ss)) {
          var Ds = ss.length;
          for (Qs = 0; Qs < Ds; Qs++) ss[Qs] && (fs = Ts(ss[Qs])) && (ws && (ws += " "), ws += fs)
        } else
          for (fs in ss) ss[fs] && (ws && (ws += " "), ws += fs);
      return ws
    }
    fs.d(Qs, {
      d: () => ws
    });
    const ws = function() {
      for (var ss, Qs, fs = 0, ws = "", Ds = arguments.length; fs < Ds; fs++)(ss = arguments[fs]) && (Qs = Ts(ss)) && (ws && (ws += " "), ws += Qs);
      return ws
    }
  },
  7268: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ls
    });
    var Ts = fs(7272),
      ws = fs(7279);

    function Ds() {
      var ss, Qs, fs = (0, ws.b)().unknown(void 0),
        Ks = fs.domain,
        ls = fs.range,
        Fs = 0,
        vs = 1,
        Us = !1,
        Hs = 0,
        as = 0,
        Bs = .5;

      function Os() {
        var fs = Ks().length,
          Ts = vs < Fs,
          ws = Ts ? vs : Fs,
          Ds = Ts ? Fs : vs;
        ss = (Ds - ws) / Math.max(1, fs - Hs + 2 * as), Us && (ss = Math.floor(ss)), ws += (Ds - ws - ss * (fs - Hs)) * Bs, Qs = ss * (1 - Hs), Us && (ws = Math.round(ws), Qs = Math.round(Qs));
        var Os = function(ss, Qs, fs) {
          ss = +ss, Qs = +Qs, fs = (ws = arguments.length) < 2 ? (Qs = ss, ss = 0, 1) : ws < 3 ? 1 : +fs;
          for (var Ts = -1, ws = 0 | Math.max(0, Math.ceil((Qs - ss) / fs)), Ds = new Array(ws); ++Ts < ws;) Ds[Ts] = ss + Ts * fs;
          return Ds
        }(fs).map((function(Qs) {
          return ws + ss * Qs
        }));
        return ls(Ts ? Os.reverse() : Os)
      }
      return delete fs.unknown, fs.domain = function(ss) {
        return arguments.length ? (Ks(ss), Os()) : Ks()
      }, fs.range = function(ss) {
        return arguments.length ? ([Fs, vs] = ss, Fs = +Fs, vs = +vs, Os()) : [Fs, vs]
      }, fs.rangeRound = function(ss) {
        return [Fs, vs] = ss, Fs = +Fs, vs = +vs, Us = !0, Os()
      }, fs.bandwidth = function() {
        return Qs
      }, fs.step = function() {
        return ss
      }, fs.round = function(ss) {
        return arguments.length ? (Us = !!ss, Os()) : Us
      }, fs.padding = function(ss) {
        return arguments.length ? (Hs = Math.min(1, as = +ss), Os()) : Hs
      }, fs.paddingInner = function(ss) {
        return arguments.length ? (Hs = Math.min(1, ss), Os()) : Hs
      }, fs.paddingOuter = function(ss) {
        return arguments.length ? (as = +ss, Os()) : as
      }, fs.align = function(ss) {
        return arguments.length ? (Bs = Math.max(0, Math.min(1, ss)), Os()) : Bs
      }, fs.copy = function() {
        return Ds(Ks(), [Fs, vs]).round(Us).paddingInner(Hs).paddingOuter(as).align(Bs)
      }, Ts.f.apply(Os(), arguments)
    }

    function Ks(ss) {
      var Qs = ss.copy;
      return ss.padding = ss.paddingOuter, delete ss.paddingInner, delete ss.paddingOuter, ss.copy = function() {
        return Ks(Qs())
      }, ss
    }

    function ls() {
      return Ks(Ds.apply(null, arguments).paddingInner(1))
    }
  },
  7272: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ss);
          break;
        default:
          this.range(Qs).domain(ss)
      }
      return this
    }

    function ws(ss, Qs) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ss ? this.interpolator(ss) : this.range(ss);
          break;
        default:
          this.domain(ss), "function" === typeof Qs ? this.interpolator(Qs) : this.range(Qs)
      }
      return this
    }
    fs.d(Qs, {
      b: () => ws,
      f: () => Ts
    })
  },
  7279: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      d: () => vs
    });
    class Ts extends Map {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ls;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: Qs
            }
          }), null != ss)
          for (const [fs, Ts] of ss) this.set(fs, Ts)
      }
      get(ss) {
        return super.get(ws(this, ss))
      }
      has(ss) {
        return super.has(ws(this, ss))
      }
      set(ss, Qs) {
        return super.set(Ds(this, ss), Qs)
      }
      delete(ss) {
        return super.delete(Ks(this, ss))
      }
    }
    Set;

    function ws(ss, Qs) {
      let {
        _intern: fs,
        _key: Ts
      } = ss;
      const ws = Ts(Qs);
      return fs.has(ws) ? fs.get(ws) : Qs
    }

    function Ds(ss, Qs) {
      let {
        _intern: fs,
        _key: Ts
      } = ss;
      const ws = Ts(Qs);
      return fs.has(ws) ? fs.get(ws) : (fs.set(ws, Qs), Qs)
    }

    function Ks(ss, Qs) {
      let {
        _intern: fs,
        _key: Ts
      } = ss;
      const ws = Ts(Qs);
      return fs.has(ws) && (Qs = fs.get(ws), fs.delete(ws)), Qs
    }

    function ls(ss) {
      return null !== ss && "object" === typeof ss ? ss.valueOf() : ss
    }
    var Fs = fs(7272);
    const vs = Symbol("implicit");

    function Us() {
      var ss = new Ts,
        Qs = [],
        fs = [],
        ws = vs;

      function Ds(Ts) {
        let Ds = ss.get(Ts);
        if (void 0 === Ds) {
          if (ws !== vs) return ws;
          ss.set(Ts, Ds = Qs.push(Ts) - 1)
        }
        return fs[Ds % fs.length]
      }
      return Ds.domain = function(fs) {
        if (!arguments.length) return Qs.slice();
        Qs = [], ss = new Ts;
        for (const Ts of fs) ss.has(Ts) || ss.set(Ts, Qs.push(Ts) - 1);
        return Ds
      }, Ds.range = function(ss) {
        return arguments.length ? (fs = Array.from(ss), Ds) : fs.slice()
      }, Ds.unknown = function(ss) {
        return arguments.length ? (ws = ss, Ds) : ws
      }, Ds.copy = function() {
        return Us(Qs, fs).unknown(ws)
      }, Fs.f.apply(Ds, arguments), Ds
    }
  },
  7349: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    Array.prototype.slice;

    function Ts(ss) {
      return "object" === typeof ss && "length" in ss ? ss : Array.from(ss)
    }
  },
  7225: (ss, Qs, fs) => {
    function Ts(ss) {
      return function() {
        return ss
      }
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  7232: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    const Ts = Math.PI,
      ws = 2 * Ts,
      Ds = 1e-6,
      Ks = ws - Ds;

    function ls(ss) {
      this._ += ss[0];
      for (let Qs = 1, fs = ss.length; Qs < fs; ++Qs) this._ += arguments[Qs] + ss[Qs]
    }
    class Fs {
      constructor(ss) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ss ? ls : function(ss) {
          let Qs = Math.floor(ss);
          if (!(Qs >= 0)) throw new Error(`invalid digits: ${ss}`);
          if (Qs > 15) return ls;
          const fs = 10 ** Qs;
          return function(ss) {
            this._ += ss[0];
            for (let Qs = 1, Ts = ss.length; Qs < Ts; ++Qs) this._ += Math.round(arguments[Qs] * fs) / fs + ss[Qs]
          }
        }(ss)
      }
      moveTo(ss, Qs) {
        this._append`M${this._x0=this._x1=+ss},${this._y0=this._y1=+Qs}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ss, Qs) {
        this._append`L${this._x1=+ss},${this._y1=+Qs}`
      }
      quadraticCurveTo(ss, Qs, fs, Ts) {
        this._append`Q${+ss},${+Qs},${this._x1=+fs},${this._y1=+Ts}`
      }
      bezierCurveTo(ss, Qs, fs, Ts, ws, Ds) {
        this._append`C${+ss},${+Qs},${+fs},${+Ts},${this._x1=+ws},${this._y1=+Ds}`
      }
      arcTo(ss, Qs, fs, ws, Ks) {
        if (ss = +ss, Qs = +Qs, fs = +fs, ws = +ws, (Ks = +Ks) < 0) throw new Error(`negative radius: ${Ks}`);
        let ls = this._x1,
          Fs = this._y1,
          vs = fs - ss,
          Us = ws - Qs,
          Hs = ls - ss,
          as = Fs - Qs,
          Bs = Hs * Hs + as * as;
        if (null === this._x1) this._append`M${this._x1=ss},${this._y1=Qs}`;
        else if (Bs > Ds)
          if (Math.abs(as * vs - Us * Hs) > Ds && Ks) {
            let Os = fs - ls,
              As = ws - Fs,
              Ms = vs * vs + Us * Us,
              ys = Os * Os + As * As,
              es = Math.sqrt(Ms),
              ns = Math.sqrt(Bs),
              Ns = Ks * Math.tan((Ts - Math.acos((Ms + Bs - ys) / (2 * es * ns))) / 2),
              cs = Ns / ns,
              Gs = Ns / es;
            Math.abs(cs - 1) > Ds && this._append`L${ss+cs*Hs},${Qs+cs*as}`, this._append`A${Ks},${Ks},0,0,${+(as*Os>Hs*As)},${this._x1=ss+Gs*vs},${this._y1=Qs+Gs*Us}`
          } else this._append`L${this._x1=ss},${this._y1=Qs}`;
        else;
      }
      arc(ss, Qs, fs, ls, Fs, vs) {
        if (ss = +ss, Qs = +Qs, vs = !!vs, (fs = +fs) < 0) throw new Error(`negative radius: ${fs}`);
        let Us = fs * Math.cos(ls),
          Hs = fs * Math.sin(ls),
          as = ss + Us,
          Bs = Qs + Hs,
          Os = 1 ^ vs,
          As = vs ? ls - Fs : Fs - ls;
        null === this._x1 ? this._append`M${as},${Bs}` : (Math.abs(this._x1 - as) > Ds || Math.abs(this._y1 - Bs) > Ds) && this._append`L${as},${Bs}`, fs && (As < 0 && (As = As % ws + ws), As > Ks ? this._append`A${fs},${fs},0,1,${Os},${ss-Us},${Qs-Hs}A${fs},${fs},0,1,${Os},${this._x1=as},${this._y1=Bs}` : As > Ds && this._append`A${fs},${fs},0,${+(As>=Ts)},${Os},${this._x1=ss+fs*Math.cos(Fs)},${this._y1=Qs+fs*Math.sin(Fs)}`)
      }
      rect(ss, Qs, fs, Ts) {
        this._append`M${this._x0=this._x1=+ss},${this._y0=this._y1=+Qs}h${fs=+fs}v${+Ts}h${-fs}Z`
      }
      toString() {
        return this._
      }
    }

    function vs(ss) {
      let Qs = 3;
      return ss.digits = function(fs) {
        if (!arguments.length) return Qs;
        if (null == fs) Qs = null;
        else {
          const ss = Math.floor(fs);
          if (!(ss >= 0)) throw new RangeError(`invalid digits: ${fs}`);
          Qs = ss
        }
        return ss
      }, () => new Fs(Qs)
    }
    Fs.prototype
  },
  7107: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = !0,
      ws = "Invariant failed";

    function Ds(ss, Qs) {
      if (!ss) {
        if (Ts) throw new Error(ws);
        var fs = "function" === typeof Qs ? Qs() : Qs,
          Ds = fs ? "".concat(ws, ": ").concat(fs) : ws;
        throw new Error(Ds)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);