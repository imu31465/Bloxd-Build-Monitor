/*! For license information please see usu52f.143.69830a6c.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8441: function(ss, ws, Gs) {
    var us;
    ! function() {
      var ns, cs = 1e9,
        Es = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        Ks = !0,
        bs = "[DecimalError] ",
        os = bs + "Invalid argument: ",
        Zs = bs + "Exponent out of range: ",
        Us = Math.floor,
        Ps = Math.pow,
        xs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        qs = 1e7,
        ks = 9007199254740991,
        Qs = Us(1286742750677284.5),
        Ms = {};

      function ls(ss, ws) {
        var Gs, us, ns, cs, Es, bs, os, Zs, Us = ss.constructor,
          Ps = Us.precision;
        if (!ss.s || !ws.s) return ws.s || (ws = new Us(ss)), Ks ? Is(ws, Ps) : ws;
        if (os = ss.d, Zs = ws.d, Es = ss.e, ns = ws.e, os = os.slice(), cs = Es - ns) {
          for (cs < 0 ? (us = os, cs = -cs, bs = Zs.length) : (us = Zs, ns = Es, bs = os.length), cs > (bs = (Es = Math.ceil(Ps / 7)) > bs ? Es + 1 : bs + 1) && (cs = bs, us.length = 1), us.reverse(); cs--;) us.push(0);
          us.reverse()
        }
        for ((bs = os.length) - (cs = Zs.length) < 0 && (cs = bs, us = Zs, Zs = os, os = us), Gs = 0; cs;) Gs = (os[--cs] = os[cs] + Zs[cs] + Gs) / qs | 0, os[cs] %= qs;
        for (Gs && (os.unshift(Gs), ++ns), bs = os.length; 0 == os[--bs];) os.pop();
        return ws.d = os, ws.e = ns, Ks ? Is(ws, Ps) : ws
      }

      function Cs(ss, ws, Gs) {
        if (ss !== ~~ss || ss < ws || ss > Gs) throw Error(os + ss)
      }

      function ms(ss) {
        var ws, Gs, us, ns = ss.length - 1,
          cs = "",
          Es = ss[0];
        if (ns > 0) {
          for (cs += Es, ws = 1; ws < ns; ws++)(Gs = 7 - (us = ss[ws] + "").length) && (cs += Fs(Gs)), cs += us;
          (Gs = 7 - (us = (Es = ss[ws]) + "").length) && (cs += Fs(Gs))
        } else if (0 === Es) return "0";
        for (; Es % 10 === 0;) Es /= 10;
        return cs + Es
      }
      Ms.absoluteValue = Ms.abs = function() {
        var ss = new this.constructor(this);
        return ss.s && (ss.s = 1), ss
      }, Ms.comparedTo = Ms.cmp = function(ss) {
        var ws, Gs, us, ns, cs = this;
        if (ss = new cs.constructor(ss), cs.s !== ss.s) return cs.s || -ss.s;
        if (cs.e !== ss.e) return cs.e > ss.e ^ cs.s < 0 ? 1 : -1;
        for (ws = 0, Gs = (us = cs.d.length) < (ns = ss.d.length) ? us : ns; ws < Gs; ++ws)
          if (cs.d[ws] !== ss.d[ws]) return cs.d[ws] > ss.d[ws] ^ cs.s < 0 ? 1 : -1;
        return us === ns ? 0 : us > ns ^ cs.s < 0 ? 1 : -1
      }, Ms.decimalPlaces = Ms.dp = function() {
        var ss = this,
          ws = ss.d.length - 1,
          Gs = 7 * (ws - ss.e);
        if (ws = ss.d[ws])
          for (; ws % 10 == 0; ws /= 10) Gs--;
        return Gs < 0 ? 0 : Gs
      }, Ms.dividedBy = Ms.div = function(ss) {
        return gs(this, new this.constructor(ss))
      }, Ms.dividedToIntegerBy = Ms.idiv = function(ss) {
        var ws = this.constructor;
        return Is(gs(this, new ws(ss), 0, 1), ws.precision)
      }, Ms.equals = Ms.eq = function(ss) {
        return !this.cmp(ss)
      }, Ms.exponent = function() {
        return Ds(this)
      }, Ms.greaterThan = Ms.gt = function(ss) {
        return this.cmp(ss) > 0
      }, Ms.greaterThanOrEqualTo = Ms.gte = function(ss) {
        return this.cmp(ss) >= 0
      }, Ms.isInteger = Ms.isint = function() {
        return this.e > this.d.length - 2
      }, Ms.isNegative = Ms.isneg = function() {
        return this.s < 0
      }, Ms.isPositive = Ms.ispos = function() {
        return this.s > 0
      }, Ms.isZero = function() {
        return 0 === this.s
      }, Ms.lessThan = Ms.lt = function(ss) {
        return this.cmp(ss) < 0
      }, Ms.lessThanOrEqualTo = Ms.lte = function(ss) {
        return this.cmp(ss) < 1
      }, Ms.logarithm = Ms.log = function(ss) {
        var ws, Gs = this,
          us = Gs.constructor,
          cs = us.precision,
          Es = cs + 5;
        if (void 0 === ss) ss = new us(10);
        else if ((ss = new us(ss)).s < 1 || ss.eq(ns)) throw Error(bs + "NaN");
        if (Gs.s < 1) throw Error(bs + (Gs.s ? "NaN" : "-Infinity"));
        return Gs.eq(ns) ? new us(0) : (Ks = !1, ws = gs(zs(Gs, Es), zs(ss, Es), Es), Ks = !0, Is(ws, cs))
      }, Ms.minus = Ms.sub = function(ss) {
        var ws = this;
        return ss = new ws.constructor(ss), ws.s == ss.s ? es(ws, ss) : ls(ws, (ss.s = -ss.s, ss))
      }, Ms.modulo = Ms.mod = function(ss) {
        var ws, Gs = this,
          us = Gs.constructor,
          ns = us.precision;
        if (!(ss = new us(ss)).s) throw Error(bs + "NaN");
        return Gs.s ? (Ks = !1, ws = gs(Gs, ss, 0, 1).times(ss), Ks = !0, Gs.minus(ws)) : Is(new us(Gs), ns)
      }, Ms.naturalExponential = Ms.exp = function() {
        return rs(this)
      }, Ms.naturalLogarithm = Ms.ln = function() {
        return zs(this)
      }, Ms.negated = Ms.neg = function() {
        var ss = new this.constructor(this);
        return ss.s = -ss.s || 0, ss
      }, Ms.plus = Ms.add = function(ss) {
        var ws = this;
        return ss = new ws.constructor(ss), ws.s == ss.s ? ls(ws, ss) : es(ws, (ss.s = -ss.s, ss))
      }, Ms.precision = Ms.sd = function(ss) {
        var ws, Gs, us, ns = this;
        if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(os + ss);
        if (ws = Ds(ns) + 1, Gs = 7 * (us = ns.d.length - 1) + 1, us = ns.d[us]) {
          for (; us % 10 == 0; us /= 10) Gs--;
          for (us = ns.d[0]; us >= 10; us /= 10) Gs++
        }
        return ss && ws > Gs ? ws : Gs
      }, Ms.squareRoot = Ms.sqrt = function() {
        var ss, ws, Gs, us, ns, cs, Es, os = this,
          Zs = os.constructor;
        if (os.s < 1) {
          if (!os.s) return new Zs(0);
          throw Error(bs + "NaN")
        }
        for (ss = Ds(os), Ks = !1, 0 == (ns = Math.sqrt(+os)) || ns == 1 / 0 ? (((ws = ms(os.d)).length + ss) % 2 == 0 && (ws += "0"), ns = Math.sqrt(ws), ss = Us((ss + 1) / 2) - (ss < 0 || ss % 2), us = new Zs(ws = ns == 1 / 0 ? "1e" + ss : (ws = ns.toExponential()).slice(0, ws.indexOf("e") + 1) + ss)) : us = new Zs(ns.toString()), ns = Es = (Gs = Zs.precision) + 3;;)
          if (us = (cs = us).plus(gs(os, cs, Es + 2)).times(.5), ms(cs.d).slice(0, Es) === (ws = ms(us.d)).slice(0, Es)) {
            if (ws = ws.slice(Es - 3, Es + 1), ns == Es && "4999" == ws) {
              if (Is(cs, Gs + 1, 0), cs.times(cs).eq(os)) {
                us = cs;
                break
              }
            } else if ("9999" != ws) break;
            Es += 4
          } return Ks = !0, Is(us, Gs)
      }, Ms.times = Ms.mul = function(ss) {
        var ws, Gs, us, ns, cs, Es, bs, os, Zs, Us = this,
          Ps = Us.constructor,
          xs = Us.d,
          ks = (ss = new Ps(ss)).d;
        if (!Us.s || !ss.s) return new Ps(0);
        for (ss.s *= Us.s, Gs = Us.e + ss.e, (os = xs.length) < (Zs = ks.length) && (cs = xs, xs = ks, ks = cs, Es = os, os = Zs, Zs = Es), cs = [], us = Es = os + Zs; us--;) cs.push(0);
        for (us = Zs; --us >= 0;) {
          for (ws = 0, ns = os + us; ns > us;) bs = cs[ns] + ks[us] * xs[ns - us - 1] + ws, cs[ns--] = bs % qs | 0, ws = bs / qs | 0;
          cs[ns] = (cs[ns] + ws) % qs | 0
        }
        for (; !cs[--Es];) cs.pop();
        return ws ? ++Gs : cs.shift(), ss.d = cs, ss.e = Gs, Ks ? Is(ss, Ps.precision) : ss
      }, Ms.toDecimalPlaces = Ms.todp = function(ss, ws) {
        var Gs = this,
          us = Gs.constructor;
        return Gs = new us(Gs), void 0 === ss ? Gs : (Cs(ss, 0, cs), void 0 === ws ? ws = us.rounding : Cs(ws, 0, 8), Is(Gs, ss + Ds(Gs) + 1, ws))
      }, Ms.toExponential = function(ss, ws) {
        var Gs, us = this,
          ns = us.constructor;
        return void 0 === ss ? Gs = Bs(us, !0) : (Cs(ss, 0, cs), void 0 === ws ? ws = ns.rounding : Cs(ws, 0, 8), Gs = Bs(us = Is(new ns(us), ss + 1, ws), !0, ss + 1)), Gs
      }, Ms.toFixed = function(ss, ws) {
        var Gs, us, ns = this,
          Es = ns.constructor;
        return void 0 === ss ? Bs(ns) : (Cs(ss, 0, cs), void 0 === ws ? ws = Es.rounding : Cs(ws, 0, 8), Gs = Bs((us = Is(new Es(ns), ss + Ds(ns) + 1, ws)).abs(), !1, ss + Ds(us) + 1), ns.isneg() && !ns.isZero() ? "-" + Gs : Gs)
      }, Ms.toInteger = Ms.toint = function() {
        var ss = this,
          ws = ss.constructor;
        return Is(new ws(ss), Ds(ss) + 1, ws.rounding)
      }, Ms.toNumber = function() {
        return +this
      }, Ms.toPower = Ms.pow = function(ss) {
        var ws, Gs, us, cs, Es, os, Zs = this,
          Ps = Zs.constructor,
          xs = +(ss = new Ps(ss));
        if (!ss.s) return new Ps(ns);
        if (!(Zs = new Ps(Zs)).s) {
          if (ss.s < 1) throw Error(bs + "Infinity");
          return Zs
        }
        if (Zs.eq(ns)) return Zs;
        if (us = Ps.precision, ss.eq(ns)) return Is(Zs, us);
        if (os = (ws = ss.e) >= (Gs = ss.d.length - 1), Es = Zs.s, os) {
          if ((Gs = xs < 0 ? -xs : xs) <= ks) {
            for (cs = new Ps(ns), ws = Math.ceil(us / 7 + 4), Ks = !1; Gs % 2 && Hs((cs = cs.times(Zs)).d, ws), 0 !== (Gs = Us(Gs / 2));) Hs((Zs = Zs.times(Zs)).d, ws);
            return Ks = !0, ss.s < 0 ? new Ps(ns).div(cs) : Is(cs, us)
          }
        } else if (Es < 0) throw Error(bs + "NaN");
        return Es = Es < 0 && 1 & ss.d[Math.max(ws, Gs)] ? -1 : 1, Zs.s = 1, Ks = !1, cs = ss.times(zs(Zs, us + 12)), Ks = !0, (cs = rs(cs)).s = Es, cs
      }, Ms.toPrecision = function(ss, ws) {
        var Gs, us, ns = this,
          Es = ns.constructor;
        return void 0 === ss ? us = Bs(ns, (Gs = Ds(ns)) <= Es.toExpNeg || Gs >= Es.toExpPos) : (Cs(ss, 1, cs), void 0 === ws ? ws = Es.rounding : Cs(ws, 0, 8), us = Bs(ns = Is(new Es(ns), ss, ws), ss <= (Gs = Ds(ns)) || Gs <= Es.toExpNeg, ss)), us
      }, Ms.toSignificantDigits = Ms.tosd = function(ss, ws) {
        var Gs = this.constructor;
        return void 0 === ss ? (ss = Gs.precision, ws = Gs.rounding) : (Cs(ss, 1, cs), void 0 === ws ? ws = Gs.rounding : Cs(ws, 0, 8)), Is(new Gs(this), ss, ws)
      }, Ms.toString = Ms.valueOf = Ms.val = Ms.toJSON = function() {
        var ss = this,
          ws = Ds(ss),
          Gs = ss.constructor;
        return Bs(ss, ws <= Gs.toExpNeg || ws >= Gs.toExpPos)
      };
      var gs = function() {
        function ss(ss, ws) {
          var Gs, us = 0,
            ns = ss.length;
          for (ss = ss.slice(); ns--;) Gs = ss[ns] * ws + us, ss[ns] = Gs % qs | 0, us = Gs / qs | 0;
          return us && ss.unshift(us), ss
        }

        function ws(ss, ws, Gs, us) {
          var ns, cs;
          if (Gs != us) cs = Gs > us ? 1 : -1;
          else
            for (ns = cs = 0; ns < Gs; ns++)
              if (ss[ns] != ws[ns]) {
                cs = ss[ns] > ws[ns] ? 1 : -1;
                break
              } return cs
        }

        function Gs(ss, ws, Gs) {
          for (var us = 0; Gs--;) ss[Gs] -= us, us = ss[Gs] < ws[Gs] ? 1 : 0, ss[Gs] = us * qs + ss[Gs] - ws[Gs];
          for (; !ss[0] && ss.length > 1;) ss.shift()
        }
        return function(us, ns, cs, Es) {
          var Ks, os, Zs, Us, Ps, xs, ks, Qs, Ms, ls, Cs, ms, gs, rs, ys, Fs, zs, Os, es = us.constructor,
            Bs = us.s == ns.s ? 1 : -1,
            Hs = us.d,
            Ts = ns.d;
          if (!us.s) return new es(us);
          if (!ns.s) throw Error(bs + "Division by zero");
          for (os = us.e - ns.e, zs = Ts.length, ys = Hs.length, Qs = (ks = new es(Bs)).d = [], Zs = 0; Ts[Zs] == (Hs[Zs] || 0);) ++Zs;
          if (Ts[Zs] > (Hs[Zs] || 0) && --os, (ms = null == cs ? cs = es.precision : Es ? cs + (Ds(us) - Ds(ns)) + 1 : cs) < 0) return new es(0);
          if (ms = ms / 7 + 2 | 0, Zs = 0, 1 == zs)
            for (Us = 0, Ts = Ts[0], ms++;
              (Zs < ys || Us) && ms--; Zs++) gs = Us * qs + (Hs[Zs] || 0), Qs[Zs] = gs / Ts | 0, Us = gs % Ts | 0;
          else {
            for ((Us = qs / (Ts[0] + 1) | 0) > 1 && (Ts = ss(Ts, Us), Hs = ss(Hs, Us), zs = Ts.length, ys = Hs.length), rs = zs, ls = (Ms = Hs.slice(0, zs)).length; ls < zs;) Ms[ls++] = 0;
            (Os = Ts.slice()).unshift(0), Fs = Ts[0], Ts[1] >= qs / 2 && ++Fs;
            do {
              Us = 0, (Ks = ws(Ts, Ms, zs, ls)) < 0 ? (Cs = Ms[0], zs != ls && (Cs = Cs * qs + (Ms[1] || 0)), (Us = Cs / Fs | 0) > 1 ? (Us >= qs && (Us = qs - 1), 1 == (Ks = ws(Ps = ss(Ts, Us), Ms, xs = Ps.length, ls = Ms.length)) && (Us--, Gs(Ps, zs < xs ? Os : Ts, xs))) : (0 == Us && (Ks = Us = 1), Ps = Ts.slice()), (xs = Ps.length) < ls && Ps.unshift(0), Gs(Ms, Ps, ls), -1 == Ks && (Ks = ws(Ts, Ms, zs, ls = Ms.length)) < 1 && (Us++, Gs(Ms, zs < ls ? Os : Ts, ls)), ls = Ms.length) : 0 === Ks && (Us++, Ms = [0]), Qs[Zs++] = Us, Ks && Ms[0] ? Ms[ls++] = Hs[rs] || 0 : (Ms = [Hs[rs]], ls = 1)
            } while ((rs++ < ys || void 0 !== Ms[0]) && ms--)
          }
          return Qs[0] || Qs.shift(), ks.e = os, Is(ks, Es ? cs + Ds(ks) + 1 : cs)
        }
      }();

      function rs(ss, ws) {
        var Gs, us, cs, Es, bs, os = 0,
          Us = 0,
          xs = ss.constructor,
          qs = xs.precision;
        if (Ds(ss) > 16) throw Error(Zs + Ds(ss));
        if (!ss.s) return new xs(ns);
        for (null == ws ? (Ks = !1, bs = qs) : bs = ws, Es = new xs(.03125); ss.abs().gte(.1);) ss = ss.times(Es), Us += 5;
        for (bs += Math.log(Ps(2, Us)) / Math.LN10 * 2 + 5 | 0, Gs = us = cs = new xs(ns), xs.precision = bs;;) {
          if (us = Is(us.times(ss), bs), Gs = Gs.times(++os), ms((Es = cs.plus(gs(us, Gs, bs))).d).slice(0, bs) === ms(cs.d).slice(0, bs)) {
            for (; Us--;) cs = Is(cs.times(cs), bs);
            return xs.precision = qs, null == ws ? (Ks = !0, Is(cs, qs)) : cs
          }
          cs = Es
        }
      }

      function Ds(ss) {
        for (var ws = 7 * ss.e, Gs = ss.d[0]; Gs >= 10; Gs /= 10) ws++;
        return ws
      }

      function ys(ss, ws, Gs) {
        if (ws > ss.LN10.sd()) throw Ks = !0, Gs && (ss.precision = Gs), Error(bs + "LN10 precision limit exceeded");
        return Is(new ss(ss.LN10), ws)
      }

      function Fs(ss) {
        for (var ws = ""; ss--;) ws += "0";
        return ws
      }

      function zs(ss, ws) {
        var Gs, us, cs, Es, os, Zs, Us, Ps, xs, qs = 1,
          ks = ss,
          Qs = ks.d,
          Ms = ks.constructor,
          ls = Ms.precision;
        if (ks.s < 1) throw Error(bs + (ks.s ? "NaN" : "-Infinity"));
        if (ks.eq(ns)) return new Ms(0);
        if (null == ws ? (Ks = !1, Ps = ls) : Ps = ws, ks.eq(10)) return null == ws && (Ks = !0), ys(Ms, Ps);
        if (Ps += 10, Ms.precision = Ps, us = (Gs = ms(Qs)).charAt(0), Es = Ds(ks), !(Math.abs(Es) < 15e14)) return Us = ys(Ms, Ps + 2, ls).times(Es + ""), ks = zs(new Ms(us + "." + Gs.slice(1)), Ps - 10).plus(Us), Ms.precision = ls, null == ws ? (Ks = !0, Is(ks, ls)) : ks;
        for (; us < 7 && 1 != us || 1 == us && Gs.charAt(1) > 3;) us = (Gs = ms((ks = ks.times(ss)).d)).charAt(0), qs++;
        for (Es = Ds(ks), us > 1 ? (ks = new Ms("0." + Gs), Es++) : ks = new Ms(us + "." + Gs.slice(1)), Zs = os = ks = gs(ks.minus(ns), ks.plus(ns), Ps), xs = Is(ks.times(ks), Ps), cs = 3;;) {
          if (os = Is(os.times(xs), Ps), ms((Us = Zs.plus(gs(os, new Ms(cs), Ps))).d).slice(0, Ps) === ms(Zs.d).slice(0, Ps)) return Zs = Zs.times(2), 0 !== Es && (Zs = Zs.plus(ys(Ms, Ps + 2, ls).times(Es + ""))), Zs = gs(Zs, new Ms(qs), Ps), Ms.precision = ls, null == ws ? (Ks = !0, Is(Zs, ls)) : Zs;
          Zs = Us, cs += 2
        }
      }

      function Os(ss, ws) {
        var Gs, us, ns;
        for ((Gs = ws.indexOf(".")) > -1 && (ws = ws.replace(".", "")), (us = ws.search(/e/i)) > 0 ? (Gs < 0 && (Gs = us), Gs += +ws.slice(us + 1), ws = ws.substring(0, us)) : Gs < 0 && (Gs = ws.length), us = 0; 48 === ws.charCodeAt(us);) ++us;
        for (ns = ws.length; 48 === ws.charCodeAt(ns - 1);) --ns;
        if (ws = ws.slice(us, ns)) {
          if (ns -= us, Gs = Gs - us - 1, ss.e = Us(Gs / 7), ss.d = [], us = (Gs + 1) % 7, Gs < 0 && (us += 7), us < ns) {
            for (us && ss.d.push(+ws.slice(0, us)), ns -= 7; us < ns;) ss.d.push(+ws.slice(us, us += 7));
            us = 7 - (ws = ws.slice(us)).length
          } else us -= ns;
          for (; us--;) ws += "0";
          if (ss.d.push(+ws), Ks && (ss.e > Qs || ss.e < -Qs)) throw Error(Zs + Gs)
        } else ss.s = 0, ss.e = 0, ss.d = [0];
        return ss
      }

      function Is(ss, ws, Gs) {
        var us, ns, cs, Es, bs, os, xs, ks, Ms = ss.d;
        for (Es = 1, cs = Ms[0]; cs >= 10; cs /= 10) Es++;
        if ((us = ws - Es) < 0) us += 7, ns = ws, xs = Ms[ks = 0];
        else {
          if ((ks = Math.ceil((us + 1) / 7)) >= (cs = Ms.length)) return ss;
          for (xs = cs = Ms[ks], Es = 1; cs >= 10; cs /= 10) Es++;
          ns = (us %= 7) - 7 + Es
        }
        if (void 0 !== Gs && (bs = xs / (cs = Ps(10, Es - ns - 1)) % 10 | 0, os = ws < 0 || void 0 !== Ms[ks + 1] || xs % cs, os = Gs < 4 ? (bs || os) && (0 == Gs || Gs == (ss.s < 0 ? 3 : 2)) : bs > 5 || 5 == bs && (4 == Gs || os || 6 == Gs && (us > 0 ? ns > 0 ? xs / Ps(10, Es - ns) : 0 : Ms[ks - 1]) % 10 & 1 || Gs == (ss.s < 0 ? 8 : 7))), ws < 1 || !Ms[0]) return os ? (cs = Ds(ss), Ms.length = 1, ws = ws - cs - 1, Ms[0] = Ps(10, (7 - ws % 7) % 7), ss.e = Us(-ws / 7) || 0) : (Ms.length = 1, Ms[0] = ss.e = ss.s = 0), ss;
        if (0 == us ? (Ms.length = ks, cs = 1, ks--) : (Ms.length = ks + 1, cs = Ps(10, 7 - us), Ms[ks] = ns > 0 ? (xs / Ps(10, Es - ns) % Ps(10, ns) | 0) * cs : 0), os)
          for (;;) {
            if (0 == ks) {
              (Ms[0] += cs) == qs && (Ms[0] = 1, ++ss.e);
              break
            }
            if (Ms[ks] += cs, Ms[ks] != qs) break;
            Ms[ks--] = 0, cs = 1
          }
        for (us = Ms.length; 0 === Ms[--us];) Ms.pop();
        if (Ks && (ss.e > Qs || ss.e < -Qs)) throw Error(Zs + Ds(ss));
        return ss
      }

      function es(ss, ws) {
        var Gs, us, ns, cs, Es, bs, os, Zs, Us, Ps, xs = ss.constructor,
          ks = xs.precision;
        if (!ss.s || !ws.s) return ws.s ? ws.s = -ws.s : ws = new xs(ss), Ks ? Is(ws, ks) : ws;
        if (os = ss.d, Ps = ws.d, us = ws.e, Zs = ss.e, os = os.slice(), Es = Zs - us) {
          for ((Us = Es < 0) ? (Gs = os, Es = -Es, bs = Ps.length) : (Gs = Ps, us = Zs, bs = os.length), Es > (ns = Math.max(Math.ceil(ks / 7), bs) + 2) && (Es = ns, Gs.length = 1), Gs.reverse(), ns = Es; ns--;) Gs.push(0);
          Gs.reverse()
        } else {
          for ((Us = (ns = os.length) < (bs = Ps.length)) && (bs = ns), ns = 0; ns < bs; ns++)
            if (os[ns] != Ps[ns]) {
              Us = os[ns] < Ps[ns];
              break
            } Es = 0
        }
        for (Us && (Gs = os, os = Ps, Ps = Gs, ws.s = -ws.s), bs = os.length, ns = Ps.length - bs; ns > 0; --ns) os[bs++] = 0;
        for (ns = Ps.length; ns > Es;) {
          if (os[--ns] < Ps[ns]) {
            for (cs = ns; cs && 0 === os[--cs];) os[cs] = qs - 1;
            --os[cs], os[ns] += qs
          }
          os[ns] -= Ps[ns]
        }
        for (; 0 === os[--bs];) os.pop();
        for (; 0 === os[0]; os.shift()) --us;
        return os[0] ? (ws.d = os, ws.e = us, Ks ? Is(ws, ks) : ws) : new xs(0)
      }

      function Bs(ss, ws, Gs) {
        var us, ns = Ds(ss),
          cs = ms(ss.d),
          Es = cs.length;
        return ws ? (Gs && (us = Gs - Es) > 0 ? cs = cs.charAt(0) + "." + cs.slice(1) + Fs(us) : Es > 1 && (cs = cs.charAt(0) + "." + cs.slice(1)), cs = cs + (ns < 0 ? "e" : "e+") + ns) : ns < 0 ? (cs = "0." + Fs(-ns - 1) + cs, Gs && (us = Gs - Es) > 0 && (cs += Fs(us))) : ns >= Es ? (cs += Fs(ns + 1 - Es), Gs && (us = Gs - ns - 1) > 0 && (cs = cs + "." + Fs(us))) : ((us = ns + 1) < Es && (cs = cs.slice(0, us) + "." + cs.slice(us)), Gs && (us = Gs - Es) > 0 && (ns + 1 === Es && (cs += "."), cs += Fs(us))), ss.s < 0 ? "-" + cs : cs
      }

      function Hs(ss, ws) {
        if (ss.length > ws) return ss.length = ws, !0
      }

      function Ts(ss) {
        if (!ss || "object" !== typeof ss) throw Error(bs + "Object expected");
        var ws, Gs, us, ns = ["precision", 1, cs, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (ws = 0; ws < ns.length; ws += 3)
          if (void 0 !== (us = ss[Gs = ns[ws]])) {
            if (!(Us(us) === us && us >= ns[ws + 1] && us <= ns[ws + 2])) throw Error(os + Gs + ": " + us);
            this[Gs] = us
          } if (void 0 !== (us = ss[Gs = "LN10"])) {
          if (us != Math.LN10) throw Error(os + Gs + ": " + us);
          this[Gs] = new this(us)
        }
        return this
      }
      Es = function ss(ws) {
        var Gs, us, ns;

        function cs(ss) {
          var ws = this;
          if (!(ws instanceof cs)) return new cs(ss);
          if (ws.constructor = cs, ss instanceof cs) return ws.s = ss.s, ws.e = ss.e, void(ws.d = (ss = ss.d) ? ss.slice() : ss);
          if ("number" === typeof ss) {
            if (0 * ss !== 0) throw Error(os + ss);
            if (ss > 0) ws.s = 1;
            else {
              if (!(ss < 0)) return ws.s = 0, ws.e = 0, void(ws.d = [0]);
              ss = -ss, ws.s = -1
            }
            return ss === ~~ss && ss < 1e7 ? (ws.e = 0, void(ws.d = [ss])) : Os(ws, ss.toString())
          }
          if ("string" !== typeof ss) throw Error(os + ss);
          if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), ws.s = -1) : ws.s = 1, !xs.test(ss)) throw Error(os + ss);
          Os(ws, ss)
        }
        if (cs.prototype = Ms, cs.ROUND_UP = 0, cs.ROUND_DOWN = 1, cs.ROUND_CEIL = 2, cs.ROUND_FLOOR = 3, cs.ROUND_HALF_UP = 4, cs.ROUND_HALF_DOWN = 5, cs.ROUND_HALF_EVEN = 6, cs.ROUND_HALF_CEIL = 7, cs.ROUND_HALF_FLOOR = 8, cs.clone = ss, cs.config = cs.set = Ts, void 0 === ws && (ws = {}), ws)
          for (ns = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Gs = 0; Gs < ns.length;) ws.hasOwnProperty(us = ns[Gs++]) || (ws[us] = this[us]);
        return cs.config(ws), cs
      }(Es), Es.default = Es.Decimal = Es, ns = new Es(1), void 0 === (us = function() {
        return Es
      }.call(ws, Gs, ws, ss)) || (ss.exports = us)
    }()
  },
  8031: (ss, ws, Gs) => {
    var us = Gs(7536)(Gs(7379), "DataView");
    ss.exports = us
  },
  7519: (ss, ws, Gs) => {
    var us = Gs(7524),
      ns = Gs(7583),
      cs = Gs(7590),
      Es = Gs(7599),
      Ks = Gs(7607);

    function bs(ss) {
      var ws = -1,
        Gs = null == ss ? 0 : ss.length;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }
    bs.prototype.clear = us, bs.prototype.delete = ns, bs.prototype.get = cs, bs.prototype.has = Es, bs.prototype.set = Ks, ss.exports = bs
  },
  7611: (ss, ws, Gs) => {
    var us = Gs(7618),
      ns = Gs(7627),
      cs = Gs(7642),
      Es = Gs(7651),
      Ks = Gs(7656);

    function bs(ss) {
      var ws = -1,
        Gs = null == ss ? 0 : ss.length;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }
    bs.prototype.clear = us, bs.prototype.delete = ns, bs.prototype.get = cs, bs.prototype.has = Es, bs.prototype.set = Ks, ss.exports = bs
  },
  7658: (ss, ws, Gs) => {
    var us = Gs(7536)(Gs(7379), "Map");
    ss.exports = us
  },
  7511: (ss, ws, Gs) => {
    var us = Gs(7515),
      ns = Gs(7662),
      cs = Gs(7680),
      Es = Gs(7688),
      Ks = Gs(7694);

    function bs(ss) {
      var ws = -1,
        Gs = null == ss ? 0 : ss.length;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }
    bs.prototype.clear = us, bs.prototype.delete = ns, bs.prototype.get = cs, bs.prototype.has = Es, bs.prototype.set = Ks, ss.exports = bs
  },
  8036: (ss, ws, Gs) => {
    var us = Gs(7536)(Gs(7379), "Promise");
    ss.exports = us
  },
  8040: (ss, ws, Gs) => {
    var us = Gs(7536)(Gs(7379), "Set");
    ss.exports = us
  },
  7905: (ss, ws, Gs) => {
    var us = Gs(7511),
      ns = Gs(7908),
      cs = Gs(7910);

    function Es(ss) {
      var ws = -1,
        Gs = null == ss ? 0 : ss.length;
      for (this.__data__ = new us; ++ws < Gs;) this.add(ss[ws])
    }
    Es.prototype.add = Es.prototype.push = ns, Es.prototype.has = cs, ss.exports = Es
  },
  7862: (ss, ws, Gs) => {
    var us = Gs(7611),
      ns = Gs(7864),
      cs = Gs(7869),
      Es = Gs(7873),
      Ks = Gs(7877),
      bs = Gs(7884);

    function os(ss) {
      var ws = this.__data__ = new us(ss);
      this.size = ws.size
    }
    os.prototype.clear = ns, os.prototype.delete = cs, os.prototype.get = Es, os.prototype.has = Ks, os.prototype.set = bs, ss.exports = os
  },
  7423: (ss, ws, Gs) => {
    var us = Gs(7379).Symbol;
    ss.exports = us
  },
  7926: (ss, ws, Gs) => {
    var us = Gs(7379).Uint8Array;
    ss.exports = us
  },
  8044: (ss, ws, Gs) => {
    var us = Gs(7536)(Gs(7379), "WeakMap");
    ss.exports = us
  },
  8152: ss => {
    ss.exports = function(ss, ws, Gs) {
      switch (Gs.length) {
        case 0:
          return ss.call(ws);
        case 1:
          return ss.call(ws, Gs[0]);
        case 2:
          return ss.call(ws, Gs[0], Gs[1]);
        case 3:
          return ss.call(ws, Gs[0], Gs[1], Gs[2])
      }
      return ss.apply(ws, Gs)
    }
  },
  8501: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = null == ss ? 0 : ss.length; ++Gs < us;)
        if (!ws(ss[Gs], Gs, ss)) return !1;
      return !0
    }
  },
  7960: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = null == ss ? 0 : ss.length, ns = 0, cs = []; ++Gs < us;) {
        var Es = ss[Gs];
        ws(Es, Gs, ss) && (cs[ns++] = Es)
      }
      return cs
    }
  },
  8233: (ss, ws, Gs) => {
    var us = Gs(8240);
    ss.exports = function(ss, ws) {
      return !!(null == ss ? 0 : ss.length) && us(ss, ws, 0) > -1
    }
  },
  8258: ss => {
    ss.exports = function(ss, ws, Gs) {
      for (var us = -1, ns = null == ss ? 0 : ss.length; ++us < ns;)
        if (Gs(ws, ss[us])) return !0;
      return !1
    }
  },
  7970: (ss, ws, Gs) => {
    var us = Gs(7976),
      ns = Gs(7826),
      cs = Gs(7451),
      Es = Gs(7978),
      Ks = Gs(7792),
      bs = Gs(7993),
      os = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, ws) {
      var Gs = cs(ss),
        Zs = !Gs && ns(ss),
        Us = !Gs && !Zs && Es(ss),
        Ps = !Gs && !Zs && !Us && bs(ss),
        xs = Gs || Zs || Us || Ps,
        qs = xs ? us(ss.length, String) : [],
        ks = qs.length;
      for (var Qs in ss) !ws && !os.call(ss, Qs) || xs && ("length" == Qs || Us && ("offset" == Qs || "parent" == Qs) || Ps && ("buffer" == Qs || "byteLength" == Qs || "byteOffset" == Qs) || Ks(Qs, ks)) || qs.push(Qs);
      return qs
    }
  },
  7710: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = null == ss ? 0 : ss.length, ns = Array(us); ++Gs < us;) ns[Gs] = ws(ss[Gs], Gs, ss);
      return ns
    }
  },
  7815: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = ws.length, ns = ss.length; ++Gs < us;) ss[ns + Gs] = ws[Gs];
      return ss
    }
  },
  7912: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = null == ss ? 0 : ss.length; ++Gs < us;)
        if (ws(ss[Gs], Gs, ss)) return !0;
      return !1
    }
  },
  8311: ss => {
    ss.exports = function(ss) {
      return ss.split("")
    }
  },
  7629: (ss, ws, Gs) => {
    var us = Gs(7637);
    ss.exports = function(ss, ws) {
      for (var Gs = ss.length; Gs--;)
        if (us(ss[Gs][0], ws)) return Gs;
      return -1
    }
  },
  8490: (ss, ws, Gs) => {
    var us = Gs(8173);
    ss.exports = function(ss, ws, Gs) {
      "__proto__" == ws && us ? us(ss, ws, {
        configurable: !0,
        enumerable: !0,
        value: Gs,
        writable: !0
      }) : ss[ws] = Gs
    }
  },
  8097: (ss, ws, Gs) => {
    var us = Gs(8106),
      ns = Gs(8121)(us);
    ss.exports = ns
  },
  8503: (ss, ws, Gs) => {
    var us = Gs(8097);
    ss.exports = function(ss, ws) {
      var Gs = !0;
      return us(ss, (function(ss, us, ns) {
        return Gs = !!ws(ss, us, ns)
      })), Gs
    }
  },
  8393: (ss, ws, Gs) => {
    var us = Gs(7409);
    ss.exports = function(ss, ws, Gs) {
      for (var ns = -1, cs = ss.length; ++ns < cs;) {
        var Es = ss[ns],
          Ks = ws(Es);
        if (null != Ks && (void 0 === bs ? Ks === Ks && !us(Ks) : Gs(Ks, bs))) var bs = Ks,
          os = Es
      }
      return os
    }
  },
  8245: ss => {
    ss.exports = function(ss, ws, Gs, us) {
      for (var ns = ss.length, cs = Gs + (us ? 1 : -1); us ? cs-- : ++cs < ns;)
        if (ws(ss[cs], cs, ss)) return cs;
      return -1
    }
  },
  7807: (ss, ws, Gs) => {
    var us = Gs(7815),
      ns = Gs(7821);
    ss.exports = function ss(ws, Gs, cs, Es, Ks) {
      var bs = -1,
        os = ws.length;
      for (cs || (cs = ns), Ks || (Ks = []); ++bs < os;) {
        var Zs = ws[bs];
        Gs > 0 && cs(Zs) ? Gs > 1 ? ss(Zs, Gs - 1, cs, Es, Ks) : us(Ks, Zs) : Es || (Ks[Ks.length] = Zs)
      }
      return Ks
    }
  },
  8110: (ss, ws, Gs) => {
    var us = Gs(8115)();
    ss.exports = us
  },
  8106: (ss, ws, Gs) => {
    var us = Gs(8110),
      ns = Gs(7964);
    ss.exports = function(ss, ws) {
      return ss && us(ss, ws, ns)
    }
  },
  7477: (ss, ws, Gs) => {
    var us = Gs(7481),
      ns = Gs(7715);
    ss.exports = function(ss, ws) {
      for (var Gs = 0, cs = (ws = us(ws, ss)).length; null != ss && Gs < cs;) ss = ss[ns(ws[Gs++])];
      return Gs && Gs == cs ? ss : void 0
    }
  },
  7947: (ss, ws, Gs) => {
    var us = Gs(7815),
      ns = Gs(7451);
    ss.exports = function(ss, ws, Gs) {
      var cs = ws(ss);
      return ns(ss) ? cs : us(cs, Gs(ss))
    }
  },
  7415: (ss, ws, Gs) => {
    var us = Gs(7423),
      ns = Gs(7425),
      cs = Gs(7431),
      Es = us ? us.toStringTag : void 0;
    ss.exports = function(ss) {
      return null == ss ? void 0 === ss ? "[object Undefined]" : "[object Null]" : Es && Es in Object(ss) ? ns(ss) : cs(ss)
    }
  },
  8401: ss => {
    ss.exports = function(ss, ws) {
      return ss > ws
    }
  },
  8073: ss => {
    ss.exports = function(ss, ws) {
      return null != ss && ws in Object(ss)
    }
  },
  8240: (ss, ws, Gs) => {
    var us = Gs(8245),
      ns = Gs(8247),
      cs = Gs(8249);
    ss.exports = function(ss, ws, Gs) {
      return ws === ws ? cs(ss, ws, Gs) : us(ss, ns, Gs)
    }
  },
  7835: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7438);
    ss.exports = function(ss) {
      return ns(ss) && "[object Arguments]" == us(ss)
    }
  },
  7887: (ss, ws, Gs) => {
    var us = Gs(7894),
      ns = Gs(7438);
    ss.exports = function ss(ws, Gs, cs, Es, Ks) {
      return ws === Gs || (null == ws || null == Gs || !ns(ws) && !ns(Gs) ? ws !== ws && Gs !== Gs : us(ws, Gs, cs, Es, ss, Ks))
    }
  },
  7894: (ss, ws, Gs) => {
    var us = Gs(7862),
      ns = Gs(7897),
      cs = Gs(7919),
      Es = Gs(7940),
      Ks = Gs(8028),
      bs = Gs(7451),
      os = Gs(7978),
      Zs = Gs(7993),
      Us = "[object Arguments]",
      Ps = "[object Array]",
      xs = "[object Object]",
      qs = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, ws, Gs, ks, Qs, Ms) {
      var ls = bs(ss),
        Cs = bs(ws),
        ms = ls ? Ps : Ks(ss),
        gs = Cs ? Ps : Ks(ws),
        rs = (ms = ms == Us ? xs : ms) == xs,
        Ds = (gs = gs == Us ? xs : gs) == xs,
        ys = ms == gs;
      if (ys && os(ss)) {
        if (!os(ws)) return !1;
        ls = !0, rs = !1
      }
      if (ys && !rs) return Ms || (Ms = new us), ls || Zs(ss) ? ns(ss, ws, Gs, ks, Qs, Ms) : cs(ss, ws, ms, Gs, ks, Qs, Ms);
      if (!(1 & Gs)) {
        var Fs = rs && qs.call(ss, "__wrapped__"),
          zs = Ds && qs.call(ws, "__wrapped__");
        if (Fs || zs) {
          var Os = Fs ? ss.value() : ss,
            Is = zs ? ws.value() : ws;
          return Ms || (Ms = new us), Qs(Os, Is, Gs, ks, Ms)
        }
      }
      return !!ys && (Ms || (Ms = new us), Es(ss, ws, Gs, ks, Qs, Ms))
    }
  },
  7860: (ss, ws, Gs) => {
    var us = Gs(7862),
      ns = Gs(7887);
    ss.exports = function(ss, ws, Gs, cs) {
      var Es = Gs.length,
        Ks = Es,
        bs = !cs;
      if (null == ss) return !Ks;
      for (ss = Object(ss); Es--;) {
        var os = Gs[Es];
        if (bs && os[2] ? os[1] !== ss[os[0]] : !(os[0] in ss)) return !1
      }
      for (; ++Es < Ks;) {
        var Zs = (os = Gs[Es])[0],
          Us = ss[Zs],
          Ps = os[1];
        if (bs && os[2]) {
          if (void 0 === Us && !(Zs in ss)) return !1
        } else {
          var xs = new us;
          if (cs) var qs = cs(Us, Ps, Zs, ss, ws, xs);
          if (!(void 0 === qs ? ns(Ps, Us, 3, cs, xs) : qs)) return !1
        }
      }
      return !0
    }
  },
  8247: ss => {
    ss.exports = function(ss) {
      return ss !== ss
    }
  },
  7539: (ss, ws, Gs) => {
    var us = Gs(7547),
      ns = Gs(7554),
      cs = Gs(7369),
      Es = Gs(7568),
      Ks = /^\[object .+?Constructor\]$/,
      bs = Function.prototype,
      os = Object.prototype,
      Zs = bs.toString,
      Us = os.hasOwnProperty,
      Ps = RegExp("^" + Zs.call(Us).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ss.exports = function(ss) {
      return !(!cs(ss) || ns(ss)) && (us(ss) ? Ps : Ks).test(Es(ss))
    }
  },
  8001: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7786),
      cs = Gs(7438),
      Es = {};
    Es["[object Float32Array]"] = Es["[object Float64Array]"] = Es["[object Int8Array]"] = Es["[object Int16Array]"] = Es["[object Int32Array]"] = Es["[object Uint8Array]"] = Es["[object Uint8ClampedArray]"] = Es["[object Uint16Array]"] = Es["[object Uint32Array]"] = !0, Es["[object Arguments]"] = Es["[object Array]"] = Es["[object ArrayBuffer]"] = Es["[object Boolean]"] = Es["[object DataView]"] = Es["[object Date]"] = Es["[object Error]"] = Es["[object Function]"] = Es["[object Map]"] = Es["[object Number]"] = Es["[object Object]"] = Es["[object RegExp]"] = Es["[object Set]"] = Es["[object String]"] = Es["[object WeakMap]"] = !1, ss.exports = function(ss) {
      return cs(ss) && ns(ss.length) && !!Es[us(ss)]
    }
  },
  7846: (ss, ws, Gs) => {
    var us = Gs(7854),
      ns = Gs(8065),
      cs = Gs(8081),
      Es = Gs(7451),
      Ks = Gs(8083);
    ss.exports = function(ss) {
      return "function" == typeof ss ? ss : null == ss ? cs : "object" == typeof ss ? Es(ss) ? ns(ss[0], ss[1]) : us(ss) : Ks(ss)
    }
  },
  8014: (ss, ws, Gs) => {
    var us = Gs(8016),
      ns = Gs(8019),
      cs = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      if (!us(ss)) return ns(ss);
      var ws = [];
      for (var Gs in Object(ss)) cs.call(ss, Gs) && "constructor" != Gs && ws.push(Gs);
      return ws
    }
  },
  8416: ss => {
    ss.exports = function(ss, ws) {
      return ss < ws
    }
  },
  8095: (ss, ws, Gs) => {
    var us = Gs(8097),
      ns = Gs(7777);
    ss.exports = function(ss, ws) {
      var Gs = -1,
        cs = ns(ss) ? Array(ss.length) : [];
      return us(ss, (function(ss, us, ns) {
        cs[++Gs] = ws(ss, us, ns)
      })), cs
    }
  },
  7854: (ss, ws, Gs) => {
    var us = Gs(7860),
      ns = Gs(8047),
      cs = Gs(8058);
    ss.exports = function(ss) {
      var ws = ns(ss);
      return 1 == ws.length && ws[0][2] ? cs(ws[0][0], ws[0][1]) : function(Gs) {
        return Gs === ss || us(Gs, ss, ws)
      }
    }
  },
  8065: (ss, ws, Gs) => {
    var us = Gs(7887),
      ns = Gs(7469),
      cs = Gs(8071),
      Es = Gs(7483),
      Ks = Gs(8050),
      bs = Gs(8058),
      os = Gs(7715);
    ss.exports = function(ss, ws) {
      return Es(ss) && Ks(ws) ? bs(os(ss), ws) : function(Gs) {
        var Es = ns(Gs, ss);
        return void 0 === Es && Es === ws ? cs(Gs, ss) : us(ws, Es, 3)
      }
    }
  },
  7840: (ss, ws, Gs) => {
    var us = Gs(7710),
      ns = Gs(7477),
      cs = Gs(7846),
      Es = Gs(8095),
      Ks = Gs(8123),
      bs = Gs(8005),
      os = Gs(8129),
      Zs = Gs(8081),
      Us = Gs(7451);
    ss.exports = function(ss, ws, Gs) {
      ws = ws.length ? us(ws, (function(ss) {
        return Us(ss) ? function(ws) {
          return ns(ws, 1 === ss.length ? ss[0] : ss)
        } : ss
      })) : [Zs];
      var Ps = -1;
      ws = us(ws, bs(cs));
      var xs = Es(ss, (function(ss, Gs, ns) {
        return {
          criteria: us(ws, (function(ws) {
            return ws(ss)
          })),
          index: ++Ps,
          value: ss
        }
      }));
      return Ks(xs, (function(ss, ws) {
        return os(ss, ws, Gs)
      }))
    }
  },
  8085: ss => {
    ss.exports = function(ss) {
      return function(ws) {
        return null == ws ? void 0 : ws[ss]
      }
    }
  },
  8091: (ss, ws, Gs) => {
    var us = Gs(7477);
    ss.exports = function(ss) {
      return function(ws) {
        return us(ws, ss)
      }
    }
  },
  7767: ss => {
    var ws = Math.ceil,
      Gs = Math.max;
    ss.exports = function(ss, us, ns, cs) {
      for (var Es = -1, Ks = Gs(ws((us - ss) / (ns || 1)), 0), bs = Array(Ks); Ks--;) bs[cs ? Ks : ++Es] = ss, ss += ns;
      return bs
    }
  },
  8140: (ss, ws, Gs) => {
    var us = Gs(8081),
      ns = Gs(8146),
      cs = Gs(8159);
    ss.exports = function(ss, ws) {
      return cs(ns(ss, ws, us), ss + "")
    }
  },
  8165: (ss, ws, Gs) => {
    var us = Gs(8171),
      ns = Gs(8173),
      cs = Gs(8081),
      Es = ns ? function(ss, ws) {
        return ns(ss, "toString", {
          configurable: !0,
          enumerable: !1,
          value: us(ws),
          writable: !0
        })
      } : cs;
    ss.exports = Es
  },
  8293: ss => {
    ss.exports = function(ss, ws, Gs) {
      var us = -1,
        ns = ss.length;
      ws < 0 && (ws = -ws > ns ? 0 : ns + ws), (Gs = Gs > ns ? ns : Gs) < 0 && (Gs += ns), ns = ws > Gs ? 0 : Gs - ws >>> 0, ws >>>= 0;
      for (var cs = Array(ns); ++us < ns;) cs[us] = ss[us + ws];
      return cs
    }
  },
  8577: (ss, ws, Gs) => {
    var us = Gs(8097);
    ss.exports = function(ss, ws) {
      var Gs;
      return us(ss, (function(ss, us, ns) {
        return !(Gs = ws(ss, us, ns))
      })), !!Gs
    }
  },
  8123: ss => {
    ss.exports = function(ss, ws) {
      var Gs = ss.length;
      for (ss.sort(ws); Gs--;) ss[Gs] = ss[Gs].value;
      return ss
    }
  },
  7976: ss => {
    ss.exports = function(ss, ws) {
      for (var Gs = -1, us = Array(ss); ++Gs < ss;) us[Gs] = ws(Gs);
      return us
    }
  },
  7702: (ss, ws, Gs) => {
    var us = Gs(7423),
      ns = Gs(7710),
      cs = Gs(7451),
      Es = Gs(7409),
      Ks = us ? us.prototype : void 0,
      bs = Ks ? Ks.toString : void 0;
    ss.exports = function ss(ws) {
      if ("string" == typeof ws) return ws;
      if (cs(ws)) return ns(ws, ss) + "";
      if (Es(ws)) return bs ? bs.call(ws) : "";
      var Gs = ws + "";
      return "0" == Gs && 1 / ws == -1 / 0 ? "-0" : Gs
    }
  },
  7398: (ss, ws, Gs) => {
    var us = Gs(7404),
      ns = /^\s+/;
    ss.exports = function(ss) {
      return ss ? ss.slice(0, us(ss) + 1).replace(ns, "") : ss
    }
  },
  8005: ss => {
    ss.exports = function(ss) {
      return function(ws) {
        return ss(ws)
      }
    }
  },
  8224: (ss, ws, Gs) => {
    var us = Gs(7905),
      ns = Gs(8233),
      cs = Gs(8258),
      Es = Gs(7917),
      Ks = Gs(8260),
      bs = Gs(7938);
    ss.exports = function(ss, ws, Gs) {
      var os = -1,
        Zs = ns,
        Us = ss.length,
        Ps = !0,
        xs = [],
        qs = xs;
      if (Gs) Ps = !1, Zs = cs;
      else if (Us >= 200) {
        var ks = ws ? null : Ks(ss);
        if (ks) return bs(ks);
        Ps = !1, Zs = Es, qs = new us
      } else qs = ws ? [] : xs;
      ss: for (; ++os < Us;) {
        var Qs = ss[os],
          Ms = ws ? ws(Qs) : Qs;
        if (Qs = Gs || 0 !== Qs ? Qs : 0, Ps && Ms === Ms) {
          for (var ls = qs.length; ls--;)
            if (qs[ls] === Ms) continue ss;
          ws && qs.push(Ms), xs.push(Qs)
        } else Zs(qs, Ms, Gs) || (qs !== xs && qs.push(Ms), xs.push(Qs))
      }
      return xs
    }
  },
  7917: ss => {
    ss.exports = function(ss, ws) {
      return ss.has(ws)
    }
  },
  7481: (ss, ws, Gs) => {
    var us = Gs(7451),
      ns = Gs(7483),
      cs = Gs(7487),
      Es = Gs(7698);
    ss.exports = function(ss, ws) {
      return us(ss) ? ss : ns(ss, ws) ? [ss] : cs(Es(ss))
    }
  },
  8284: (ss, ws, Gs) => {
    var us = Gs(8293);
    ss.exports = function(ss, ws, Gs) {
      var ns = ss.length;
      return Gs = void 0 === Gs ? ns : Gs, !ws && Gs >= ns ? ss : us(ss, ws, Gs)
    }
  },
  8132: (ss, ws, Gs) => {
    var us = Gs(7409);
    ss.exports = function(ss, ws) {
      if (ss !== ws) {
        var Gs = void 0 !== ss,
          ns = null === ss,
          cs = ss === ss,
          Es = us(ss),
          Ks = void 0 !== ws,
          bs = null === ws,
          os = ws === ws,
          Zs = us(ws);
        if (!bs && !Zs && !Es && ss > ws || Es && Ks && os && !bs && !Zs || ns && Ks && os || !Gs && os || !cs) return 1;
        if (!ns && !Es && !Zs && ss < ws || Zs && Gs && cs && !ns && !Es || bs && Gs && cs || !Ks && cs || !os) return -1
      }
      return 0
    }
  },
  8129: (ss, ws, Gs) => {
    var us = Gs(8132);
    ss.exports = function(ss, ws, Gs) {
      for (var ns = -1, cs = ss.criteria, Es = ws.criteria, Ks = cs.length, bs = Gs.length; ++ns < Ks;) {
        var os = us(cs[ns], Es[ns]);
        if (os) return ns >= bs ? os : os * ("desc" == Gs[ns] ? -1 : 1)
      }
      return ss.index - ws.index
    }
  },
  7561: (ss, ws, Gs) => {
    var us = Gs(7379)["__core-js_shared__"];
    ss.exports = us
  },
  8121: (ss, ws, Gs) => {
    var us = Gs(7777);
    ss.exports = function(ss, ws) {
      return function(Gs, ns) {
        if (null == Gs) return Gs;
        if (!us(Gs)) return ss(Gs, ns);
        for (var cs = Gs.length, Es = ws ? cs : -1, Ks = Object(Gs);
          (ws ? Es-- : ++Es < cs) && !1 !== ns(Ks[Es], Es, Ks););
        return Gs
      }
    }
  },
  8115: ss => {
    ss.exports = function(ss) {
      return function(ws, Gs, us) {
        for (var ns = -1, cs = Object(ws), Es = us(ws), Ks = Es.length; Ks--;) {
          var bs = Es[ss ? Ks : ++ns];
          if (!1 === Gs(cs[bs], bs, cs)) break
        }
        return ws
      }
    }
  },
  8282: (ss, ws, Gs) => {
    var us = Gs(8284),
      ns = Gs(8295),
      cs = Gs(8303),
      Es = Gs(7698);
    ss.exports = function(ss) {
      return function(ws) {
        ws = Es(ws);
        var Gs = ns(ws) ? cs(ws) : void 0,
          Ks = Gs ? Gs[0] : ws.charAt(0),
          bs = Gs ? us(Gs, 1).join("") : ws.slice(1);
        return Ks[ss]() + bs
      }
    }
  },
  8589: (ss, ws, Gs) => {
    var us = Gs(7846),
      ns = Gs(7777),
      cs = Gs(7964);
    ss.exports = function(ss) {
      return function(ws, Gs, Es) {
        var Ks = Object(ws);
        if (!ns(ws)) {
          var bs = us(Gs, 3);
          ws = cs(ws), Gs = function(ss) {
            return bs(Ks[ss], ss, Ks)
          }
        }
        var os = ss(ws, Gs, Es);
        return os > -1 ? Ks[bs ? ws[os] : os] : void 0
      }
    }
  },
  7763: (ss, ws, Gs) => {
    var us = Gs(7767),
      ns = Gs(7775),
      cs = Gs(7800);
    ss.exports = function(ss) {
      return function(ws, Gs, Es) {
        return Es && "number" != typeof Es && ns(ws, Gs, Es) && (Gs = Es = void 0), ws = cs(ws), void 0 === Gs ? (Gs = ws, ws = 0) : Gs = cs(Gs), Es = void 0 === Es ? ws < Gs ? 1 : -1 : cs(Es), us(ws, Gs, Es, ss)
      }
    }
  },
  8260: (ss, ws, Gs) => {
    var us = Gs(8040),
      ns = Gs(8263),
      cs = Gs(7938),
      Es = us && 1 / cs(new us([, -0]))[1] == 1 / 0 ? function(ss) {
        return new us(ss)
      } : ns;
    ss.exports = Es
  },
  8173: (ss, ws, Gs) => {
    var us = Gs(7536),
      ns = function() {
        try {
          var ss = us(Object, "defineProperty");
          return ss({}, "", {}), ss
        } catch (ws) {}
      }();
    ss.exports = ns
  },
  7897: (ss, ws, Gs) => {
    var us = Gs(7905),
      ns = Gs(7912),
      cs = Gs(7917);
    ss.exports = function(ss, ws, Gs, Es, Ks, bs) {
      var os = 1 & Gs,
        Zs = ss.length,
        Us = ws.length;
      if (Zs != Us && !(os && Us > Zs)) return !1;
      var Ps = bs.get(ss),
        xs = bs.get(ws);
      if (Ps && xs) return Ps == ws && xs == ss;
      var qs = -1,
        ks = !0,
        Qs = 2 & Gs ? new us : void 0;
      for (bs.set(ss, ws), bs.set(ws, ss); ++qs < Zs;) {
        var Ms = ss[qs],
          ls = ws[qs];
        if (Es) var Cs = os ? Es(ls, Ms, qs, ws, ss, bs) : Es(Ms, ls, qs, ss, ws, bs);
        if (void 0 !== Cs) {
          if (Cs) continue;
          ks = !1;
          break
        }
        if (Qs) {
          if (!ns(ws, (function(ss, ws) {
              if (!cs(Qs, ws) && (Ms === ss || Ks(Ms, ss, Gs, Es, bs))) return Qs.push(ws)
            }))) {
            ks = !1;
            break
          }
        } else if (Ms !== ls && !Ks(Ms, ls, Gs, Es, bs)) {
          ks = !1;
          break
        }
      }
      return bs.delete(ss), bs.delete(ws), ks
    }
  },
  7919: (ss, ws, Gs) => {
    var us = Gs(7423),
      ns = Gs(7926),
      cs = Gs(7637),
      Es = Gs(7897),
      Ks = Gs(7933),
      bs = Gs(7938),
      os = us ? us.prototype : void 0,
      Zs = os ? os.valueOf : void 0;
    ss.exports = function(ss, ws, Gs, us, os, Us, Ps) {
      switch (Gs) {
        case "[object DataView]":
          if (ss.byteLength != ws.byteLength || ss.byteOffset != ws.byteOffset) return !1;
          ss = ss.buffer, ws = ws.buffer;
        case "[object ArrayBuffer]":
          return !(ss.byteLength != ws.byteLength || !Us(new ns(ss), new ns(ws)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return cs(+ss, +ws);
        case "[object Error]":
          return ss.name == ws.name && ss.message == ws.message;
        case "[object RegExp]":
        case "[object String]":
          return ss == ws + "";
        case "[object Map]":
          var xs = Ks;
        case "[object Set]":
          var qs = 1 & us;
          if (xs || (xs = bs), ss.size != ws.size && !qs) return !1;
          var ks = Ps.get(ss);
          if (ks) return ks == ws;
          us |= 2, Ps.set(ss, ws);
          var Qs = Es(xs(ss), xs(ws), us, os, Us, Ps);
          return Ps.delete(ss), Qs;
        case "[object Symbol]":
          if (Zs) return Zs.call(ss) == Zs.call(ws)
      }
      return !1
    }
  },
  7940: (ss, ws, Gs) => {
    var us = Gs(7943),
      ns = Object.prototype.hasOwnProperty;
    ss.exports = function(ss, ws, Gs, cs, Es, Ks) {
      var bs = 1 & Gs,
        os = us(ss),
        Zs = os.length;
      if (Zs != us(ws).length && !bs) return !1;
      for (var Us = Zs; Us--;) {
        var Ps = os[Us];
        if (!(bs ? Ps in ws : ns.call(ws, Ps))) return !1
      }
      var xs = Ks.get(ss),
        qs = Ks.get(ws);
      if (xs && qs) return xs == ws && qs == ss;
      var ks = !0;
      Ks.set(ss, ws), Ks.set(ws, ss);
      for (var Qs = bs; ++Us < Zs;) {
        var Ms = ss[Ps = os[Us]],
          ls = ws[Ps];
        if (cs) var Cs = bs ? cs(ls, Ms, Ps, ws, ss, Ks) : cs(Ms, ls, Ps, ss, ws, Ks);
        if (!(void 0 === Cs ? Ms === ls || Es(Ms, ls, Gs, cs, Ks) : Cs)) {
          ks = !1;
          break
        }
        Qs || (Qs = "constructor" == Ps)
      }
      if (ks && !Qs) {
        var ms = ss.constructor,
          gs = ws.constructor;
        ms == gs || !("constructor" in ss) || !("constructor" in ws) || "function" == typeof ms && ms instanceof ms && "function" == typeof gs && gs instanceof gs || (ks = !1)
      }
      return Ks.delete(ss), Ks.delete(ws), ks
    }
  },
  7387: (ss, ws, Gs) => {
    var us = "object" == typeof Gs.g && Gs.g && Gs.g.Object === Object && Gs.g;
    ss.exports = us
  },
  7943: (ss, ws, Gs) => {
    var us = Gs(7947),
      ns = Gs(7951),
      cs = Gs(7964);
    ss.exports = function(ss) {
      return us(ss, cs, ns)
    }
  },
  7664: (ss, ws, Gs) => {
    var us = Gs(7673);
    ss.exports = function(ss, ws) {
      var Gs = ss.__data__;
      return us(ws) ? Gs["string" == typeof ws ? "string" : "hash"] : Gs.map
    }
  },
  8047: (ss, ws, Gs) => {
    var us = Gs(8050),
      ns = Gs(7964);
    ss.exports = function(ss) {
      for (var ws = ns(ss), Gs = ws.length; Gs--;) {
        var cs = ws[Gs],
          Es = ss[cs];
        ws[Gs] = [cs, Es, us(Es)]
      }
      return ws
    }
  },
  7536: (ss, ws, Gs) => {
    var us = Gs(7539),
      ns = Gs(7577);
    ss.exports = function(ss, ws) {
      var Gs = ns(ss, ws);
      return us(Gs) ? Gs : void 0
    }
  },
  8549: (ss, ws, Gs) => {
    var us = Gs(8024)(Object.getPrototypeOf, Object);
    ss.exports = us
  },
  7425: (ss, ws, Gs) => {
    var us = Gs(7423),
      ns = Object.prototype,
      cs = ns.hasOwnProperty,
      Es = ns.toString,
      Ks = us ? us.toStringTag : void 0;
    ss.exports = function(ss) {
      var ws = cs.call(ss, Ks),
        Gs = ss[Ks];
      try {
        ss[Ks] = void 0;
        var us = !0
      } catch (bs) {}
      var ns = Es.call(ss);
      return us && (ws ? ss[Ks] = Gs : delete ss[Ks]), ns
    }
  },
  7951: (ss, ws, Gs) => {
    var us = Gs(7960),
      ns = Gs(7962),
      cs = Object.prototype.propertyIsEnumerable,
      Es = Object.getOwnPropertySymbols,
      Ks = Es ? function(ss) {
        return null == ss ? [] : (ss = Object(ss), us(Es(ss), (function(ws) {
          return cs.call(ss, ws)
        })))
      } : ns;
    ss.exports = Ks
  },
  8028: (ss, ws, Gs) => {
    var us = Gs(8031),
      ns = Gs(7658),
      cs = Gs(8036),
      Es = Gs(8040),
      Ks = Gs(8044),
      bs = Gs(7415),
      os = Gs(7568),
      Zs = "[object Map]",
      Us = "[object Promise]",
      Ps = "[object Set]",
      xs = "[object WeakMap]",
      qs = "[object DataView]",
      ks = os(us),
      Qs = os(ns),
      Ms = os(cs),
      ls = os(Es),
      Cs = os(Ks),
      ms = bs;
    (us && ms(new us(new ArrayBuffer(1))) != qs || ns && ms(new ns) != Zs || cs && ms(cs.resolve()) != Us || Es && ms(new Es) != Ps || Ks && ms(new Ks) != xs) && (ms = function(ss) {
      var ws = bs(ss),
        Gs = "[object Object]" == ws ? ss.constructor : void 0,
        us = Gs ? os(Gs) : "";
      if (us) switch (us) {
        case ks:
          return qs;
        case Qs:
          return Zs;
        case Ms:
          return Us;
        case ls:
          return Ps;
        case Cs:
          return xs
      }
      return ws
    }), ss.exports = ms
  },
  7577: ss => {
    ss.exports = function(ss, ws) {
      return null == ss ? void 0 : ss[ws]
    }
  },
  8075: (ss, ws, Gs) => {
    var us = Gs(7481),
      ns = Gs(7826),
      cs = Gs(7451),
      Es = Gs(7792),
      Ks = Gs(7786),
      bs = Gs(7715);
    ss.exports = function(ss, ws, Gs) {
      for (var os = -1, Zs = (ws = us(ws, ss)).length, Us = !1; ++os < Zs;) {
        var Ps = bs(ws[os]);
        if (!(Us = null != ss && Gs(ss, Ps))) break;
        ss = ss[Ps]
      }
      return Us || ++os != Zs ? Us : !!(Zs = null == ss ? 0 : ss.length) && Ks(Zs) && Es(Ps, Zs) && (cs(ss) || ns(ss))
    }
  },
  8295: ss => {
    var ws = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ss.exports = function(ss) {
      return ws.test(ss)
    }
  },
  7524: (ss, ws, Gs) => {
    var us = Gs(7533);
    ss.exports = function() {
      this.__data__ = us ? us(null) : {}, this.size = 0
    }
  },
  7583: ss => {
    ss.exports = function(ss) {
      var ws = this.has(ss) && delete this.__data__[ss];
      return this.size -= ws ? 1 : 0, ws
    }
  },
  7590: (ss, ws, Gs) => {
    var us = Gs(7533),
      ns = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      var ws = this.__data__;
      if (us) {
        var Gs = ws[ss];
        return "__lodash_hash_undefined__" === Gs ? void 0 : Gs
      }
      return ns.call(ws, ss) ? ws[ss] : void 0
    }
  },
  7599: (ss, ws, Gs) => {
    var us = Gs(7533),
      ns = Object.prototype.hasOwnProperty;
    ss.exports = function(ss) {
      var ws = this.__data__;
      return us ? void 0 !== ws[ss] : ns.call(ws, ss)
    }
  },
  7607: (ss, ws, Gs) => {
    var us = Gs(7533);
    ss.exports = function(ss, ws) {
      var Gs = this.__data__;
      return this.size += this.has(ss) ? 0 : 1, Gs[ss] = us && void 0 === ws ? "__lodash_hash_undefined__" : ws, this
    }
  },
  7821: (ss, ws, Gs) => {
    var us = Gs(7423),
      ns = Gs(7826),
      cs = Gs(7451),
      Es = us ? us.isConcatSpreadable : void 0;
    ss.exports = function(ss) {
      return cs(ss) || ns(ss) || !!(Es && ss && ss[Es])
    }
  },
  7792: ss => {
    var ws = /^(?:0|[1-9]\d*)$/;
    ss.exports = function(ss, Gs) {
      var us = typeof ss;
      return !!(Gs = null == Gs ? 9007199254740991 : Gs) && ("number" == us || "symbol" != us && ws.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Gs
    }
  },
  7775: (ss, ws, Gs) => {
    var us = Gs(7637),
      ns = Gs(7777),
      cs = Gs(7792),
      Es = Gs(7369);
    ss.exports = function(ss, ws, Gs) {
      if (!Es(Gs)) return !1;
      var Ks = typeof ws;
      return !!("number" == Ks ? ns(Gs) && cs(ws, Gs.length) : "string" == Ks && ws in Gs) && us(Gs[ws], ss)
    }
  },
  7483: (ss, ws, Gs) => {
    var us = Gs(7451),
      ns = Gs(7409),
      cs = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Es = /^\w*$/;
    ss.exports = function(ss, ws) {
      if (us(ss)) return !1;
      var Gs = typeof ss;
      return !("number" != Gs && "symbol" != Gs && "boolean" != Gs && null != ss && !ns(ss)) || (Es.test(ss) || !cs.test(ss) || null != ws && ss in Object(ws))
    }
  },
  7673: ss => {
    ss.exports = function(ss) {
      var ws = typeof ss;
      return "string" == ws || "number" == ws || "symbol" == ws || "boolean" == ws ? "__proto__" !== ss : null === ss
    }
  },
  7554: (ss, ws, Gs) => {
    var us = Gs(7561),
      ns = function() {
        var ss = /[^.]+$/.exec(us && us.keys && us.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }();
    ss.exports = function(ss) {
      return !!ns && ns in ss
    }
  },
  8016: ss => {
    var ws = Object.prototype;
    ss.exports = function(ss) {
      var Gs = ss && ss.constructor;
      return ss === ("function" == typeof Gs && Gs.prototype || ws)
    }
  },
  8050: (ss, ws, Gs) => {
    var us = Gs(7369);
    ss.exports = function(ss) {
      return ss === ss && !us(ss)
    }
  },
  7618: ss => {
    ss.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7627: (ss, ws, Gs) => {
    var us = Gs(7629),
      ns = Array.prototype.splice;
    ss.exports = function(ss) {
      var ws = this.__data__,
        Gs = us(ws, ss);
      return !(Gs < 0) && (Gs == ws.length - 1 ? ws.pop() : ns.call(ws, Gs, 1), --this.size, !0)
    }
  },
  7642: (ss, ws, Gs) => {
    var us = Gs(7629);
    ss.exports = function(ss) {
      var ws = this.__data__,
        Gs = us(ws, ss);
      return Gs < 0 ? void 0 : ws[Gs][1]
    }
  },
  7651: (ss, ws, Gs) => {
    var us = Gs(7629);
    ss.exports = function(ss) {
      return us(this.__data__, ss) > -1
    }
  },
  7656: (ss, ws, Gs) => {
    var us = Gs(7629);
    ss.exports = function(ss, ws) {
      var Gs = this.__data__,
        ns = us(Gs, ss);
      return ns < 0 ? (++this.size, Gs.push([ss, ws])) : Gs[ns][1] = ws, this
    }
  },
  7515: (ss, ws, Gs) => {
    var us = Gs(7519),
      ns = Gs(7611),
      cs = Gs(7658);
    ss.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new us,
        map: new(cs || ns),
        string: new us
      }
    }
  },
  7662: (ss, ws, Gs) => {
    var us = Gs(7664);
    ss.exports = function(ss) {
      var ws = us(this, ss).delete(ss);
      return this.size -= ws ? 1 : 0, ws
    }
  },
  7680: (ss, ws, Gs) => {
    var us = Gs(7664);
    ss.exports = function(ss) {
      return us(this, ss).get(ss)
    }
  },
  7688: (ss, ws, Gs) => {
    var us = Gs(7664);
    ss.exports = function(ss) {
      return us(this, ss).has(ss)
    }
  },
  7694: (ss, ws, Gs) => {
    var us = Gs(7664);
    ss.exports = function(ss, ws) {
      var Gs = us(this, ss),
        ns = Gs.size;
      return Gs.set(ss, ws), this.size += Gs.size == ns ? 0 : 1, this
    }
  },
  7933: ss => {
    ss.exports = function(ss) {
      var ws = -1,
        Gs = Array(ss.size);
      return ss.forEach((function(ss, us) {
        Gs[++ws] = [us, ss]
      })), Gs
    }
  },
  8058: ss => {
    ss.exports = function(ss, ws) {
      return function(Gs) {
        return null != Gs && (Gs[ss] === ws && (void 0 !== ws || ss in Object(Gs)))
      }
    }
  },
  7496: (ss, ws, Gs) => {
    var us = Gs(7504);
    ss.exports = function(ss) {
      var ws = us(ss, (function(ss) {
          return 500 === Gs.size && Gs.clear(), ss
        })),
        Gs = ws.cache;
      return ws
    }
  },
  7533: (ss, ws, Gs) => {
    var us = Gs(7536)(Object, "create");
    ss.exports = us
  },
  8019: (ss, ws, Gs) => {
    var us = Gs(8024)(Object.keys, Object);
    ss.exports = us
  },
  8008: (ss, ws, Gs) => {
    ss = Gs.nmd(ss);
    var us = Gs(7387),
      ns = ws && !ws.nodeType && ws,
      cs = ns && ss && !ss.nodeType && ss,
      Es = cs && cs.exports === ns && us.process,
      Ks = function() {
        try {
          var ss = cs && cs.require && cs.require("util").types;
          return ss || Es && Es.binding && Es.binding("util")
        } catch (ws) {}
      }();
    ss.exports = Ks
  },
  7431: ss => {
    var ws = Object.prototype.toString;
    ss.exports = function(ss) {
      return ws.call(ss)
    }
  },
  8024: ss => {
    ss.exports = function(ss, ws) {
      return function(Gs) {
        return ss(ws(Gs))
      }
    }
  },
  8146: (ss, ws, Gs) => {
    var us = Gs(8152),
      ns = Math.max;
    ss.exports = function(ss, ws, Gs) {
      return ws = ns(void 0 === ws ? ss.length - 1 : ws, 0),
        function() {
          for (var cs = arguments, Es = -1, Ks = ns(cs.length - ws, 0), bs = Array(Ks); ++Es < Ks;) bs[Es] = cs[ws + Es];
          Es = -1;
          for (var os = Array(ws + 1); ++Es < ws;) os[Es] = cs[Es];
          return os[ws] = Gs(bs), us(ss, this, os)
        }
    }
  },
  7379: (ss, ws, Gs) => {
    var us = Gs(7387),
      ns = "object" == typeof self && self && self.Object === Object && self,
      cs = us || ns || Function("return this")();
    ss.exports = cs
  },
  7908: ss => {
    ss.exports = function(ss) {
      return this.__data__.set(ss, "__lodash_hash_undefined__"), this
    }
  },
  7910: ss => {
    ss.exports = function(ss) {
      return this.__data__.has(ss)
    }
  },
  7938: ss => {
    ss.exports = function(ss) {
      var ws = -1,
        Gs = Array(ss.size);
      return ss.forEach((function(ss) {
        Gs[++ws] = ss
      })), Gs
    }
  },
  8159: (ss, ws, Gs) => {
    var us = Gs(8165),
      ns = Gs(8179)(us);
    ss.exports = ns
  },
  8179: ss => {
    var ws = Date.now;
    ss.exports = function(ss) {
      var Gs = 0,
        us = 0;
      return function() {
        var ns = ws(),
          cs = 16 - (ns - us);
        if (us = ns, cs > 0) {
          if (++Gs >= 800) return arguments[0]
        } else Gs = 0;
        return ss.apply(void 0, arguments)
      }
    }
  },
  7864: (ss, ws, Gs) => {
    var us = Gs(7611);
    ss.exports = function() {
      this.__data__ = new us, this.size = 0
    }
  },
  7869: ss => {
    ss.exports = function(ss) {
      var ws = this.__data__,
        Gs = ws.delete(ss);
      return this.size = ws.size, Gs
    }
  },
  7873: ss => {
    ss.exports = function(ss) {
      return this.__data__.get(ss)
    }
  },
  7877: ss => {
    ss.exports = function(ss) {
      return this.__data__.has(ss)
    }
  },
  7884: (ss, ws, Gs) => {
    var us = Gs(7611),
      ns = Gs(7658),
      cs = Gs(7511);
    ss.exports = function(ss, ws) {
      var Gs = this.__data__;
      if (Gs instanceof us) {
        var Es = Gs.__data__;
        if (!ns || Es.length < 199) return Es.push([ss, ws]), this.size = ++Gs.size, this;
        Gs = this.__data__ = new cs(Es)
      }
      return Gs.set(ss, ws), this.size = Gs.size, this
    }
  },
  8249: ss => {
    ss.exports = function(ss, ws, Gs) {
      for (var us = Gs - 1, ns = ss.length; ++us < ns;)
        if (ss[us] === ws) return us;
      return -1
    }
  },
  8303: (ss, ws, Gs) => {
    var us = Gs(8311),
      ns = Gs(8295),
      cs = Gs(8317);
    ss.exports = function(ss) {
      return ns(ss) ? cs(ss) : us(ss)
    }
  },
  7487: (ss, ws, Gs) => {
    var us = Gs(7496),
      ns = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      cs = /\\(\\)?/g,
      Es = us((function(ss) {
        var ws = [];
        return 46 === ss.charCodeAt(0) && ws.push(""), ss.replace(ns, (function(ss, Gs, us, ns) {
          ws.push(us ? ns.replace(cs, "$1") : Gs || ss)
        })), ws
      }));
    ss.exports = Es
  },
  7715: (ss, ws, Gs) => {
    var us = Gs(7409);
    ss.exports = function(ss) {
      if ("string" == typeof ss || us(ss)) return ss;
      var ws = ss + "";
      return "0" == ws && 1 / ss == -1 / 0 ? "-0" : ws
    }
  },
  7568: ss => {
    var ws = Function.prototype.toString;
    ss.exports = function(ss) {
      if (null != ss) {
        try {
          return ws.call(ss)
        } catch (Gs) {}
        try {
          return ss + ""
        } catch (Gs) {}
      }
      return ""
    }
  },
  7404: ss => {
    var ws = /\s/;
    ss.exports = function(ss) {
      for (var Gs = ss.length; Gs-- && ws.test(ss.charAt(Gs)););
      return Gs
    }
  },
  8317: ss => {
    var ws = "\\ud800-\\udfff",
      Gs = "[" + ws + "]",
      us = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      ns = "\\ud83c[\\udffb-\\udfff]",
      cs = "[^" + ws + "]",
      Es = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Ks = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      bs = "(?:" + us + "|" + ns + ")" + "?",
      os = "[\\ufe0e\\ufe0f]?",
      Zs = os + bs + ("(?:\\u200d(?:" + [cs, Es, Ks].join("|") + ")" + os + bs + ")*"),
      Us = "(?:" + [cs + us + "?", us, Es, Ks, Gs].join("|") + ")",
      Ps = RegExp(ns + "(?=" + ns + ")|" + Us + Zs, "g");
    ss.exports = function(ss) {
      return ss.match(Ps) || []
    }
  },
  8171: ss => {
    ss.exports = function(ss) {
      return function() {
        return ss
      }
    }
  },
  7360: (ss, ws, Gs) => {
    var us = Gs(7369),
      ns = Gs(7377),
      cs = Gs(7393),
      Es = Math.max,
      Ks = Math.min;
    ss.exports = function(ss, ws, Gs) {
      var bs, os, Zs, Us, Ps, xs, qs = 0,
        ks = !1,
        Qs = !1,
        Ms = !0;
      if ("function" != typeof ss) throw new TypeError("Expected a function");

      function ls(ws) {
        var Gs = bs,
          us = os;
        return bs = os = void 0, qs = ws, Us = ss.apply(us, Gs)
      }

      function Cs(ss) {
        var Gs = ss - xs;
        return void 0 === xs || Gs >= ws || Gs < 0 || Qs && ss - qs >= Zs
      }

      function ms() {
        var ss = ns();
        if (Cs(ss)) return gs(ss);
        Ps = setTimeout(ms, function(ss) {
          var Gs = ws - (ss - xs);
          return Qs ? Ks(Gs, Zs - (ss - qs)) : Gs
        }(ss))
      }

      function gs(ss) {
        return Ps = void 0, Ms && bs ? ls(ss) : (bs = os = void 0, Us)
      }

      function rs() {
        var ss = ns(),
          Gs = Cs(ss);
        if (bs = arguments, os = this, xs = ss, Gs) {
          if (void 0 === Ps) return function(ss) {
            return qs = ss, Ps = setTimeout(ms, ws), ks ? ls(ss) : Us
          }(xs);
          if (Qs) return clearTimeout(Ps), Ps = setTimeout(ms, ws), ls(xs)
        }
        return void 0 === Ps && (Ps = setTimeout(ms, ws)), Us
      }
      return ws = cs(ws) || 0, us(Gs) && (ks = !!Gs.leading, Zs = (Qs = "maxWait" in Gs) ? Es(cs(Gs.maxWait) || 0, ws) : Zs, Ms = "trailing" in Gs ? !!Gs.trailing : Ms), rs.cancel = function() {
        void 0 !== Ps && clearTimeout(Ps), qs = 0, bs = xs = os = Ps = void 0
      }, rs.flush = function() {
        return void 0 === Ps ? Us : gs(ns())
      }, rs
    }
  },
  7637: ss => {
    ss.exports = function(ss, ws) {
      return ss === ws || ss !== ss && ws !== ws
    }
  },
  8492: (ss, ws, Gs) => {
    var us = Gs(8501),
      ns = Gs(8503),
      cs = Gs(7846),
      Es = Gs(7451),
      Ks = Gs(7775);
    ss.exports = function(ss, ws, Gs) {
      var bs = Es(ss) ? us : ns;
      return Gs && Ks(ss, ws, Gs) && (ws = void 0), bs(ss, cs(ws, 3))
    }
  },
  8587: (ss, ws, Gs) => {
    var us = Gs(8589)(Gs(8591));
    ss.exports = us
  },
  8591: (ss, ws, Gs) => {
    var us = Gs(8245),
      ns = Gs(7846),
      cs = Gs(8593),
      Es = Math.max;
    ss.exports = function(ss, ws, Gs) {
      var Ks = null == ss ? 0 : ss.length;
      if (!Ks) return -1;
      var bs = null == Gs ? 0 : cs(Gs);
      return bs < 0 && (bs = Es(Ks + bs, 0)), us(ss, ns(ws, 3), bs)
    }
  },
  8424: (ss, ws, Gs) => {
    var us = Gs(7807),
      ns = Gs(8429);
    ss.exports = function(ss, ws) {
      return us(ns(ss, ws), 1)
    }
  },
  7469: (ss, ws, Gs) => {
    var us = Gs(7477);
    ss.exports = function(ss, ws, Gs) {
      var ns = null == ss ? void 0 : us(ss, ws);
      return void 0 === ns ? Gs : ns
    }
  },
  8071: (ss, ws, Gs) => {
    var us = Gs(8073),
      ns = Gs(8075);
    ss.exports = function(ss, ws) {
      return null != ss && ns(ss, ws, us)
    }
  },
  8081: ss => {
    ss.exports = function(ss) {
      return ss
    }
  },
  7826: (ss, ws, Gs) => {
    var us = Gs(7835),
      ns = Gs(7438),
      cs = Object.prototype,
      Es = cs.hasOwnProperty,
      Ks = cs.propertyIsEnumerable,
      bs = us(function() {
        return arguments
      }()) ? us : function(ss) {
        return ns(ss) && Es.call(ss, "callee") && !Ks.call(ss, "callee")
      };
    ss.exports = bs
  },
  7451: ss => {
    var ws = Array.isArray;
    ss.exports = ws
  },
  7777: (ss, ws, Gs) => {
    var us = Gs(7547),
      ns = Gs(7786);
    ss.exports = function(ss) {
      return null != ss && ns(ss.length) && !us(ss)
    }
  },
  8552: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7438);
    ss.exports = function(ss) {
      return !0 === ss || !1 === ss || ns(ss) && "[object Boolean]" == us(ss)
    }
  },
  7978: (ss, ws, Gs) => {
    ss = Gs.nmd(ss);
    var us = Gs(7379),
      ns = Gs(7985),
      cs = ws && !ws.nodeType && ws,
      Es = cs && ss && !ss.nodeType && ss,
      Ks = Es && Es.exports === cs ? us.oo : void 0,
      bs = (Ks ? Ks.isBuffer : void 0) || ns;
    ss.exports = bs
  },
  8436: (ss, ws, Gs) => {
    var us = Gs(7887);
    ss.exports = function(ss, ws) {
      return us(ss, ws)
    }
  },
  7547: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7369);
    ss.exports = function(ss) {
      if (!ns(ss)) return !1;
      var ws = us(ss);
      return "[object Function]" == ws || "[object GeneratorFunction]" == ws || "[object AsyncFunction]" == ws || "[object Proxy]" == ws
    }
  },
  7786: ss => {
    ss.exports = function(ss) {
      return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= 9007199254740991
    }
  },
  7458: (ss, ws, Gs) => {
    var us = Gs(7462);
    ss.exports = function(ss) {
      return us(ss) && ss != +ss
    }
  },
  7718: ss => {
    ss.exports = function(ss) {
      return null == ss
    }
  },
  7462: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7438);
    ss.exports = function(ss) {
      return "number" == typeof ss || ns(ss) && "[object Number]" == us(ss)
    }
  },
  7369: ss => {
    ss.exports = function(ss) {
      var ws = typeof ss;
      return null != ss && ("object" == ws || "function" == ws)
    }
  },
  7438: ss => {
    ss.exports = function(ss) {
      return null != ss && "object" == typeof ss
    }
  },
  8543: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(8549),
      cs = Gs(7438),
      Es = Function.prototype,
      Ks = Object.prototype,
      bs = Es.toString,
      os = Ks.hasOwnProperty,
      Zs = bs.call(Object);
    ss.exports = function(ss) {
      if (!cs(ss) || "[object Object]" != us(ss)) return !1;
      var ws = ns(ss);
      if (null === ws) return !0;
      var Gs = os.call(ws, "constructor") && ws.constructor;
      return "function" == typeof Gs && Gs instanceof Gs && bs.call(Gs) == Zs
    }
  },
  7446: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7451),
      cs = Gs(7438);
    ss.exports = function(ss) {
      return "string" == typeof ss || !ns(ss) && cs(ss) && "[object String]" == us(ss)
    }
  },
  7409: (ss, ws, Gs) => {
    var us = Gs(7415),
      ns = Gs(7438);
    ss.exports = function(ss) {
      return "symbol" == typeof ss || ns(ss) && "[object Symbol]" == us(ss)
    }
  },
  7993: (ss, ws, Gs) => {
    var us = Gs(8001),
      ns = Gs(8005),
      cs = Gs(8008),
      Es = cs && cs.isTypedArray,
      Ks = Es ? ns(Es) : us;
    ss.exports = Ks
  },
  7964: (ss, ws, Gs) => {
    var us = Gs(7970),
      ns = Gs(8014),
      cs = Gs(7777);
    ss.exports = function(ss) {
      return cs(ss) ? us(ss) : ns(ss)
    }
  },
  8531: ss => {
    ss.exports = function(ss) {
      var ws = null == ss ? 0 : ss.length;
      return ws ? ss[ws - 1] : void 0
    }
  },
  8429: (ss, ws, Gs) => {
    var us = Gs(7710),
      ns = Gs(7846),
      cs = Gs(8095),
      Es = Gs(7451);
    ss.exports = function(ss, ws) {
      return (Es(ss) ? us : cs)(ss, ns(ws, 3))
    }
  },
  8482: (ss, ws, Gs) => {
    var us = Gs(8490),
      ns = Gs(8106),
      cs = Gs(7846);
    ss.exports = function(ss, ws) {
      var Gs = {};
      return ws = cs(ws, 3), ns(ss, (function(ss, ns, cs) {
        us(Gs, ns, ws(ss, ns, cs))
      })), Gs
    }
  },
  8390: (ss, ws, Gs) => {
    var us = Gs(8393),
      ns = Gs(8401),
      cs = Gs(8081);
    ss.exports = function(ss) {
      return ss && ss.length ? us(ss, cs, ns) : void 0
    }
  },
  7504: (ss, ws, Gs) => {
    var us = Gs(7511);

    function ns(ss, ws) {
      if ("function" != typeof ss || null != ws && "function" != typeof ws) throw new TypeError("Expected a function");
      var Gs = function() {
        var us = arguments,
          ns = ws ? ws.apply(this, us) : us[0],
          cs = Gs.cache;
        if (cs.has(ns)) return cs.get(ns);
        var Es = ss.apply(this, us);
        return Gs.cache = cs.set(ns, Es) || cs, Es
      };
      return Gs.cache = new(ns.Cache || us), Gs
    }
    ns.Cache = us, ss.exports = ns
  },
  8408: (ss, ws, Gs) => {
    var us = Gs(8393),
      ns = Gs(8416),
      cs = Gs(8081);
    ss.exports = function(ss) {
      return ss && ss.length ? us(ss, cs, ns) : void 0
    }
  },
  8263: ss => {
    ss.exports = function() {}
  },
  7377: (ss, ws, Gs) => {
    var us = Gs(7379);
    ss.exports = function() {
      return us.Date.now()
    }
  },
  8083: (ss, ws, Gs) => {
    var us = Gs(8085),
      ns = Gs(8091),
      cs = Gs(7483),
      Es = Gs(7715);
    ss.exports = function(ss) {
      return cs(ss) ? us(Es(ss)) : ns(ss)
    }
  },
  7754: (ss, ws, Gs) => {
    var us = Gs(7763)();
    ss.exports = us
  },
  8568: (ss, ws, Gs) => {
    var us = Gs(7912),
      ns = Gs(7846),
      cs = Gs(8577),
      Es = Gs(7451),
      Ks = Gs(7775);
    ss.exports = function(ss, ws, Gs) {
      var bs = Es(ss) ? us : cs;
      return Gs && Ks(ss, ws, Gs) && (ws = void 0), bs(ss, ns(ws, 3))
    }
  },
  7802: (ss, ws, Gs) => {
    var us = Gs(7807),
      ns = Gs(7840),
      cs = Gs(8140),
      Es = Gs(7775),
      Ks = cs((function(ss, ws) {
        if (null == ss) return [];
        var Gs = ws.length;
        return Gs > 1 && Es(ss, ws[0], ws[1]) ? ws = [] : Gs > 2 && Es(ws[0], ws[1], ws[2]) && (ws = [ws[0]]), ns(ss, us(ws, 1), [])
      }));
    ss.exports = Ks
  },
  7962: ss => {
    ss.exports = function() {
      return []
    }
  },
  7985: ss => {
    ss.exports = function() {
      return !1
    }
  },
  7358: (ss, ws, Gs) => {
    var us = Gs(7360),
      ns = Gs(7369);
    ss.exports = function(ss, ws, Gs) {
      var cs = !0,
        Es = !0;
      if ("function" != typeof ss) throw new TypeError("Expected a function");
      return ns(Gs) && (cs = "leading" in Gs ? !!Gs.leading : cs, Es = "trailing" in Gs ? !!Gs.trailing : Es), us(ss, ws, {
        leading: cs,
        maxWait: ws,
        trailing: Es
      })
    }
  },
  7800: (ss, ws, Gs) => {
    var us = Gs(7393),
      ns = 1 / 0;
    ss.exports = function(ss) {
      return ss ? (ss = us(ss)) === ns || ss === -1 / 0 ? 17976931348623157e292 * (ss < 0 ? -1 : 1) : ss === ss ? ss : 0 : 0 === ss ? ss : 0
    }
  },
  8593: (ss, ws, Gs) => {
    var us = Gs(7800);
    ss.exports = function(ss) {
      var ws = us(ss),
        Gs = ws % 1;
      return ws === ws ? Gs ? ws - Gs : ws : 0
    }
  },
  7393: (ss, ws, Gs) => {
    var us = Gs(7398),
      ns = Gs(7369),
      cs = Gs(7409),
      Es = /^[-+]0x[0-9a-f]+$/i,
      Ks = /^0b[01]+$/i,
      bs = /^0o[0-7]+$/i,
      os = parseInt;
    ss.exports = function(ss) {
      if ("number" == typeof ss) return ss;
      if (cs(ss)) return NaN;
      if (ns(ss)) {
        var ws = "function" == typeof ss.valueOf ? ss.valueOf() : ss;
        ss = ns(ws) ? ws + "" : ws
      }
      if ("string" != typeof ss) return 0 === ss ? ss : +ss;
      ss = us(ss);
      var Gs = Ks.test(ss);
      return Gs || bs.test(ss) ? os(ss.slice(2), Gs ? 2 : 8) : Es.test(ss) ? NaN : +ss
    }
  },
  7698: (ss, ws, Gs) => {
    var us = Gs(7702);
    ss.exports = function(ss) {
      return null == ss ? "" : us(ss)
    }
  },
  8215: (ss, ws, Gs) => {
    var us = Gs(7846),
      ns = Gs(8224);
    ss.exports = function(ss, ws) {
      return ss && ss.length ? ns(ss, us(ws, 2)) : []
    }
  },
  8278: (ss, ws, Gs) => {
    var us = Gs(8282)("toUpperCase");
    ss.exports = us
  },
  8344: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Rw
    });
    var us = Gs(67),
      ns = Gs(7244),
      cs = Gs.n(ns);
    const {
      getOwnPropertyNames: Es,
      getOwnPropertySymbols: Ks
    } = Object, {
      hasOwnProperty: bs
    } = Object.prototype;

    function os(ss, ws) {
      return function(Gs, us, ns) {
        return ss(Gs, us, ns) && ws(Gs, us, ns)
      }
    }

    function Zs(ss) {
      return function(ws, Gs, us) {
        if (!ws || !Gs || "object" !== typeof ws || "object" !== typeof Gs) return ss(ws, Gs, us);
        const {
          cache: ns
        } = us, cs = ns.get(ws), Es = ns.get(Gs);
        if (cs && Es) return cs === Gs && Es === ws;
        ns.set(ws, Gs), ns.set(Gs, ws);
        const Ks = ss(ws, Gs, us);
        return ns.delete(ws), ns.delete(Gs), Ks
      }
    }

    function Us(ss) {
      return Es(ss).concat(Ks(ss))
    }
    const Ps = Object.hasOwn || ((ss, ws) => bs.call(ss, ws));

    function xs(ss, ws) {
      return ss === ws || !ss && !ws && ss !== ss && ws !== ws
    }
    const {
      getOwnPropertyDescriptor: qs,
      keys: ks
    } = Object;

    function Qs(ss, ws) {
      return ss.byteLength === ws.byteLength && es(new Uint8Array(ss), new Uint8Array(ws))
    }

    function Ms(ss, ws, Gs) {
      let us = ss.length;
      if (ws.length !== us) return !1;
      for (; us-- > 0;)
        if (!Gs.equals(ss[us], ws[us], us, us, ss, ws, Gs)) return !1;
      return !0
    }

    function ls(ss, ws) {
      return ss.byteLength === ws.byteLength && es(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), new Uint8Array(ws.buffer, ws.byteOffset, ws.byteLength))
    }

    function Cs(ss, ws) {
      return xs(ss.getTime(), ws.getTime())
    }

    function ms(ss, ws) {
      return ss.name === ws.name && ss.message === ws.message && ss.cause === ws.cause && ss.stack === ws.stack
    }

    function gs(ss, ws) {
      return ss === ws
    }

    function rs(ss, ws, Gs) {
      const us = ss.size;
      if (us !== ws.size) return !1;
      if (!us) return !0;
      const ns = new Array(us),
        cs = ss.entries();
      let Es, Ks, bs = 0;
      for (;
        (Es = cs.next()) && !Es.done;) {
        const us = ws.entries();
        let cs = !1,
          os = 0;
        for (;
          (Ks = us.next()) && !Ks.done;) {
          if (ns[os]) {
            os++;
            continue
          }
          const us = Es.value,
            Zs = Ks.value;
          if (Gs.equals(us[0], Zs[0], bs, os, ss, ws, Gs) && Gs.equals(us[1], Zs[1], us[0], Zs[0], ss, ws, Gs)) {
            cs = ns[os] = !0;
            break
          }
          os++
        }
        if (!cs) return !1;
        bs++
      }
      return !0
    }
    const Ds = xs;

    function ys(ss, ws, Gs) {
      const us = ks(ss);
      let ns = us.length;
      if (ks(ws).length !== ns) return !1;
      for (; ns-- > 0;)
        if (!Hs(ss, ws, Gs, us[ns])) return !1;
      return !0
    }

    function Fs(ss, ws, Gs) {
      const us = Us(ss);
      let ns, cs, Es, Ks = us.length;
      if (Us(ws).length !== Ks) return !1;
      for (; Ks-- > 0;) {
        if (ns = us[Ks], !Hs(ss, ws, Gs, ns)) return !1;
        if (cs = qs(ss, ns), Es = qs(ws, ns), (cs || Es) && (!cs || !Es || cs.configurable !== Es.configurable || cs.enumerable !== Es.enumerable || cs.writable !== Es.writable)) return !1
      }
      return !0
    }

    function zs(ss, ws) {
      return xs(ss.valueOf(), ws.valueOf())
    }

    function Os(ss, ws) {
      return ss.source === ws.source && ss.flags === ws.flags
    }

    function Is(ss, ws, Gs) {
      const us = ss.size;
      if (us !== ws.size) return !1;
      if (!us) return !0;
      const ns = new Array(us),
        cs = ss.values();
      let Es, Ks;
      for (;
        (Es = cs.next()) && !Es.done;) {
        const us = ws.values();
        let cs = !1,
          bs = 0;
        for (;
          (Ks = us.next()) && !Ks.done;) {
          if (!ns[bs] && Gs.equals(Es.value, Ks.value, Es.value, Ks.value, ss, ws, Gs)) {
            cs = ns[bs] = !0;
            break
          }
          bs++
        }
        if (!cs) return !1
      }
      return !0
    }

    function es(ss, ws) {
      let Gs = ss.byteLength;
      if (ws.byteLength !== Gs || ss.byteOffset !== ws.byteOffset) return !1;
      for (; Gs-- > 0;)
        if (ss[Gs] !== ws[Gs]) return !1;
      return !0
    }

    function Bs(ss, ws) {
      return ss.hostname === ws.hostname && ss.pathname === ws.pathname && ss.protocol === ws.protocol && ss.port === ws.port && ss.hash === ws.hash && ss.username === ws.username && ss.password === ws.password
    }

    function Hs(ss, ws, Gs, us) {
      return !("_owner" !== us && "__o" !== us && "__v" !== us || !ss.$$typeof && !ws.$$typeof) || Ps(ws, us) && Gs.equals(ss[us], ws[us], us, us, ss, ws, Gs)
    }
    const Ts = {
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
      hs = Object.prototype.toString;

    function Ss(ss) {
      let {
        areArrayBuffersEqual: ws,
        areArraysEqual: Gs,
        areDataViewsEqual: us,
        areDatesEqual: ns,
        areErrorsEqual: cs,
        areFunctionsEqual: Es,
        areMapsEqual: Ks,
        areNumbersEqual: bs,
        areObjectsEqual: os,
        arePrimitiveWrappersEqual: Zs,
        areRegExpsEqual: Us,
        areSetsEqual: Ps,
        areTypedArraysEqual: xs,
        areUrlsEqual: qs,
        unknownTagComparators: ks
      } = ss;
      return function(ss, Qs, Ms) {
        if (ss === Qs) return !0;
        if (null == ss || null == Qs) return !1;
        const ls = typeof ss;
        if (ls !== typeof Qs) return !1;
        if ("object" !== ls) return "number" === ls ? bs(ss, Qs, Ms) : "function" === ls && Es(ss, Qs, Ms);
        const Cs = ss.constructor;
        if (Cs !== Qs.constructor) return !1;
        if (Cs === Object) return os(ss, Qs, Ms);
        if (Array.isArray(ss)) return Gs(ss, Qs, Ms);
        if (Cs === Date) return ns(ss, Qs, Ms);
        if (Cs === RegExp) return Us(ss, Qs, Ms);
        if (Cs === Map) return Ks(ss, Qs, Ms);
        if (Cs === Set) return Ps(ss, Qs, Ms);
        const ms = hs.call(ss);
        if ("[object Date]" === ms) return ns(ss, Qs, Ms);
        if ("[object RegExp]" === ms) return Us(ss, Qs, Ms);
        if ("[object Map]" === ms) return Ks(ss, Qs, Ms);
        if ("[object Set]" === ms) return Ps(ss, Qs, Ms);
        if ("[object Object]" === ms) return "function" !== typeof ss.then && "function" !== typeof Qs.then && os(ss, Qs, Ms);
        if ("[object URL]" === ms) return qs(ss, Qs, Ms);
        if ("[object Error]" === ms) return cs(ss, Qs, Ms);
        if ("[object Arguments]" === ms) return os(ss, Qs, Ms);
        if (Ts[ms]) return xs(ss, Qs, Ms);
        if ("[object ArrayBuffer]" === ms) return ws(ss, Qs, Ms);
        if ("[object DataView]" === ms) return us(ss, Qs, Ms);
        if ("[object Boolean]" === ms || "[object Number]" === ms || "[object String]" === ms) return Zs(ss, Qs, Ms);
        if (ks) {
          let ws = ks[ms];
          if (!ws) {
            const Gs = null != (gs = ss) ? gs[Symbol.toStringTag] : void 0;
            Gs && (ws = ks[Gs])
          }
          if (ws) return ws(ss, Qs, Ms)
        }
        var gs;
        return !1
      }
    }
    const ts = Rs();
    Rs({
      strict: !0
    }), Rs({
      circular: !0
    }), Rs({
      circular: !0,
      strict: !0
    }), Rs({
      createInternalComparator: () => xs
    }), Rs({
      strict: !0,
      createInternalComparator: () => xs
    }), Rs({
      circular: !0,
      createInternalComparator: () => xs
    }), Rs({
      circular: !0,
      createInternalComparator: () => xs,
      strict: !0
    });

    function Rs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: ws = !1,
        createInternalComparator: Gs,
        createState: us,
        strict: ns = !1
      } = ss, cs = function(ss) {
        let {
          circular: ws,
          createCustomConfig: Gs,
          strict: us
        } = ss, ns = {
          areArrayBuffersEqual: Qs,
          areArraysEqual: us ? Fs : Ms,
          areDataViewsEqual: ls,
          areDatesEqual: Cs,
          areErrorsEqual: ms,
          areFunctionsEqual: gs,
          areMapsEqual: us ? os(rs, Fs) : rs,
          areNumbersEqual: Ds,
          areObjectsEqual: us ? Fs : ys,
          arePrimitiveWrappersEqual: zs,
          areRegExpsEqual: Os,
          areSetsEqual: us ? os(Is, Fs) : Is,
          areTypedArraysEqual: us ? os(es, Fs) : es,
          areUrlsEqual: Bs,
          unknownTagComparators: void 0
        };
        if (Gs && (ns = Object.assign({}, ns, Gs(ns))), ws) {
          const ss = Zs(ns.areArraysEqual),
            ws = Zs(ns.areMapsEqual),
            Gs = Zs(ns.areObjectsEqual),
            us = Zs(ns.areSetsEqual);
          ns = Object.assign({}, ns, {
            areArraysEqual: ss,
            areMapsEqual: ws,
            areObjectsEqual: Gs,
            areSetsEqual: us
          })
        }
        return ns
      }(ss), Es = Ss(cs);
      var Ks;
      return function(ss) {
        let {
          circular: ws,
          comparator: Gs,
          createState: us,
          equals: ns,
          strict: cs
        } = ss;
        if (us) return function(ss, Es) {
          const {
            cache: Ks = (ws ? new WeakMap : void 0),
            meta: bs
          } = us();
          return Gs(ss, Es, {
            cache: Ks,
            equals: ns,
            meta: bs,
            strict: cs
          })
        };
        if (ws) return function(ss, ws) {
          return Gs(ss, ws, {
            cache: new WeakMap,
            equals: ns,
            meta: void 0,
            strict: cs
          })
        };
        const Es = {
          cache: void 0,
          equals: ns,
          meta: void 0,
          strict: cs
        };
        return function(ss, ws) {
          return Gs(ss, ws, Es)
        }
      }({
        circular: ws,
        comparator: Es,
        createState: us,
        equals: Gs ? Gs(Es) : (Ks = Es, function(ss, ws, Gs, us, ns, cs, Es) {
          return Ks(ss, ws, Es)
        }),
        strict: ns
      })
    }

    function Ws(ss) {
      var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = -1;
      requestAnimationFrame((function us(ns) {
        Gs < 0 && (Gs = ns), ns - Gs > ws ? (ss(ns), Gs = -1) : function(ss) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ss)
        }(us)
      }))
    }

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Ls(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return ps(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return ps(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ps(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function vs() {
      var ss = function() {
          return null
        },
        ws = !1,
        Gs = function Gs(us) {
          if (!ws) {
            if (Array.isArray(us)) {
              if (!us.length) return;
              var ns = Ls(us),
                cs = ns[0],
                Es = ns.slice(1);
              return "number" === typeof cs ? void Ws(Gs.bind(null, Es), cs) : (Gs(cs), void Ws(Gs.bind(null, Es)))
            }
            "object" === Vs(us) && ss(us), "function" === typeof us && us()
          }
        };
      return {
        stop: function() {
          ws = !0
        },
        start: function(ss) {
          ws = !1, Gs(ss)
        },
        subscribe: function(ws) {
          return ss = ws,
            function() {
              ss = function() {
                return null
              }
            }
        }
      }
    }

    function Ys(ss) {
      return Ys = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ys(ss)
    }

    function as(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function fs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? as(Object(Gs), !0).forEach((function(ws) {
          Ns(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : as(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ns(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" !== Ys(ss) || null === ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" !== Ys(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" === Ys(ws) ? ws : String(ws)
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var Xs = function(ss) {
        return ss
      },
      As = function(ss, ws) {
        return Object.keys(ws).reduce((function(Gs, us) {
          return fs(fs({}, Gs), {}, Ns({}, us, ss(us, ws[us])))
        }), {})
      },
      ds = function(ss, ws, Gs) {
        return ss.map((function(ss) {
          return "".concat((us = ss, us.replace(/([A-Z])/g, (function(ss) {
            return "-".concat(ss.toLowerCase())
          }))), " ").concat(ws, "ms ").concat(Gs);
          var us
        })).join(",")
      };

    function is(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || ww(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sw(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Gw(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || ww(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ww(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return Gw(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Gw(ss, ws) : void 0
      }
    }

    function Gw(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var uw = 1e-4,
      nw = function(ss, ws) {
        return [0, 3 * ss, 3 * ws - 6 * ss, 3 * ss - 3 * ws + 1]
      },
      Ew = function(ss, ws) {
        return ss.map((function(ss, Gs) {
          return ss * Math.pow(ws, Gs)
        })).reduce((function(ss, ws) {
          return ss + ws
        }))
      },
      Jw = function(ss, ws) {
        return function(Gs) {
          var us = nw(ss, ws);
          return Ew(us, Gs)
        }
      },
      Kw = function() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        var us = ws[0],
          ns = ws[1],
          cs = ws[2],
          Es = ws[3];
        if (1 === ws.length) switch (ws[0]) {
          case "linear":
            us = 0, ns = 0, cs = 1, Es = 1;
            break;
          case "ease":
            us = .25, ns = .1, cs = .25, Es = 1;
            break;
          case "ease-in":
            us = .42, ns = 0, cs = 1, Es = 1;
            break;
          case "ease-out":
            us = .42, ns = 0, cs = .58, Es = 1;
            break;
          case "ease-in-out":
            us = 0, ns = 0, cs = .58, Es = 1;
            break;
          default:
            var Ks = ws[0].split("(");
            if ("cubic-bezier" === Ks[0] && 4 === Ks[1].split(")")[0].split(",").length) {
              var bs = is(Ks[1].split(")")[0].split(",").map((function(ss) {
                return parseFloat(ss)
              })), 4);
              us = bs[0], ns = bs[1], cs = bs[2], Es = bs[3]
            }
        } [us, cs, ns, Es].every((function(ss) {
          return "number" === typeof ss && ss >= 0 && ss <= 1
        }));
        var os, Zs, Us = Jw(us, cs),
          Ps = Jw(ns, Es),
          xs = (os = us, Zs = cs, function(ss) {
            var ws = nw(os, Zs),
              Gs = [].concat(sw(ws.map((function(ss, ws) {
                return ss * ws
              })).slice(1)), [0]);
            return Ew(Gs, ss)
          }),
          qs = function(ss) {
            for (var ws, Gs = ss > 1 ? 1 : ss, us = Gs, ns = 0; ns < 8; ++ns) {
              var cs = Us(us) - Gs,
                Es = xs(us);
              if (Math.abs(cs - Gs) < uw || Es < uw) return Ps(us);
              us = (ws = us - cs / Es) > 1 ? 1 : ws < 0 ? 0 : ws
            }
            return Ps(us)
          };
        return qs.isStepper = !1, qs
      },
      jw = function() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        var us = ws[0];
        if ("string" === typeof us) switch (us) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Kw(us);
          case "spring":
            return function() {
              var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                ws = ss.stiff,
                Gs = void 0 === ws ? 100 : ws,
                us = ss.damping,
                ns = void 0 === us ? 8 : us,
                cs = ss.dt,
                Es = void 0 === cs ? 17 : cs,
                Ks = function(ss, ws, us) {
                  var cs = us + (-(ss - ws) * Gs - us * ns) * Es / 1e3,
                    Ks = us * Es / 1e3 + ss;
                  return Math.abs(Ks - ws) < uw && Math.abs(cs) < uw ? [ws, 0] : [Ks, cs]
                };
              return Ks.isStepper = !0, Ks.dt = Es, Ks
            }();
          default:
            if ("cubic-bezier" === us.split("(")[0]) return Kw(us)
        }
        return "function" === typeof us ? us : null
      };

    function bw(ss) {
      return bw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, bw(ss)
    }

    function ow(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return kw(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || qw(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Uw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Zw(Object(Gs), !0).forEach((function(ws) {
          Pw(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Zw(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Pw(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" !== bw(ss) || null === ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" !== bw(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" === bw(ws) ? ws : String(ws)
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function xw(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || qw(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qw(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return kw(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? kw(ss, ws) : void 0
      }
    }

    function kw(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var Qw = function(ss, ws, Gs) {
        return ss + (ws - ss) * Gs
      },
      Mw = function(ss) {
        return ss.from !== ss.to
      },
      lw = function ss(ws, Gs, us) {
        var ns = As((function(ss, Gs) {
          if (Mw(Gs)) {
            var us = xw(ws(Gs.from, Gs.to, Gs.Vq), 2),
              ns = us[0],
              cs = us[1];
            return Uw(Uw({}, Gs), {}, {
              from: ns,
              Vq: cs
            })
          }
          return Gs
        }), Gs);
        return us < 1 ? As((function(ss, ws) {
          return Mw(ws) ? Uw(Uw({}, ws), {}, {
            Vq: Qw(ws.Vq, ns[ss].Vq, us),
            from: Qw(ws.from, ns[ss].from, us)
          }) : ws
        }), Gs) : ss(ws, ns, us - 1)
      };
    const Cw = function(ss, ws, Gs, us, ns) {
      var cs, Es, Ks, bs, os = (cs = ss, Es = ws, [Object.keys(cs), Object.keys(Es)].reduce((function(ss, ws) {
          return ss.filter((function(ss) {
            return ws.includes(ss)
          }))
        }))),
        Zs = os.reduce((function(Gs, us) {
          return Uw(Uw({}, Gs), {}, Pw({}, us, [ss[us], ws[us]]))
        }), {}),
        Us = os.reduce((function(Gs, us) {
          return Uw(Uw({}, Gs), {}, Pw({}, us, {
            from: ss[us],
            Vq: 0,
            to: ws[us]
          }))
        }), {}),
        Ps = -1,
        xs = function() {
          return null
        };
      return xs = Gs.isStepper ? function(us) {
          Ks || (Ks = us);
          var cs = (us - Ks) / Gs.dt;
          Us = lw(Gs, Us, cs), ns(Uw(Uw(Uw({}, ss), ws), As((function(ss, ws) {
            return ws.from
          }), Us))), Ks = us, Object.values(Us).filter(Mw).length && (Ps = requestAnimationFrame(xs))
        } : function(cs) {
          bs || (bs = cs);
          var Es = (cs - bs) / us,
            Ks = As((function(ss, ws) {
              return Qw.apply(void 0, ow(ws).concat([Gs(Es)]))
            }), Zs);
          if (ns(Uw(Uw(Uw({}, ss), ws), Ks)), Es < 1) Ps = requestAnimationFrame(xs);
          else {
            var os = As((function(ss, ws) {
              return Qw.apply(void 0, ow(ws).concat([Gs(1)]))
            }), Zs);
            ns(Uw(Uw(Uw({}, ss), ws), os))
          }
        },
        function() {
          return requestAnimationFrame(xs),
            function() {
              cancelAnimationFrame(Ps)
            }
        }
    };

    function mw(ss) {
      return mw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, mw(ss)
    }
    var gw = ["children", "Io", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function rw(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs, us, ns = {},
          cs = Object.keys(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || (ns[Gs] = ss[Gs]);
        return ns
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Dw(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return yw(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return yw(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return yw(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yw(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function Fw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function zw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Fw(Object(Gs), !0).forEach((function(ws) {
          Ow(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Fw(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ow(ss, ws, Gs) {
      return (ws = ew(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Iw(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ew(us.key), us)
      }
    }

    function ew(ss) {
      var ws = function(ss, ws) {
        if ("object" !== mw(ss) || null === ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" !== mw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" === mw(ws) ? ws : String(ws)
    }

    function Bw(ss, ws) {
      return Bw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Bw(ss, ws)
    }

    function Hw(ss) {
      var ws = function() {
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
        var Gs, us = Sw(ss);
        if (ws) {
          var ns = Sw(this).constructor;
          Gs = Reflect.construct(us, arguments, ns)
        } else Gs = us.apply(this, arguments);
        return Tw(this, Gs)
      }
    }

    function Tw(ss, ws) {
      if (ws && ("object" === mw(ws) || "function" === typeof ws)) return ws;
      if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
      return hw(ss)
    }

    function hw(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function Sw(ss) {
      return Sw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Sw(ss)
    }
    var tw = function(ss) {
      ! function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Bw(ss, ws)
      }(Es, ss);
      var ws, Gs, ns, cs = Hw(Es);

      function Es(ss, ws) {
        var Gs;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, Es);
        var us = (Gs = cs.call(this, ss, ws)).props,
          ns = us.isActive,
          Ks = us.attributeName,
          bs = us.from,
          os = us.to,
          Zs = us.steps,
          Us = us.children,
          Ps = us.duration;
        if (Gs.handleStyleChange = Gs.handleStyleChange.bind(hw(Gs)), Gs.changeStyle = Gs.changeStyle.bind(hw(Gs)), !ns || Ps <= 0) return Gs.state = {
          style: {}
        }, "function" === typeof Us && (Gs.state = {
          style: os
        }), Tw(Gs);
        if (Zs && Zs.length) Gs.state = {
          style: Zs[0].style
        };
        else if (bs) {
          if ("function" === typeof Us) return Gs.state = {
            style: bs
          }, Tw(Gs);
          Gs.state = {
            style: Ks ? Ow({}, Ks, bs) : bs
          }
        } else Gs.state = {
          style: {}
        };
        return Gs
      }
      return ws = Es, (Gs = [{
        key: "componentDidMount",
        value: function() {
          var ss = this.props,
            ws = ss.isActive,
            Gs = ss.canBegin;
          this.mounted = !0, ws && Gs && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ss) {
          var ws = this.props,
            Gs = ws.isActive,
            us = ws.canBegin,
            ns = ws.attributeName,
            cs = ws.shouldReAnimate,
            Es = ws.to,
            Ks = ws.from,
            bs = this.state.style;
          if (us)
            if (Gs) {
              if (!(ts(ss.to, Es) && ss.canBegin && ss.isActive)) {
                var os = !ss.canBegin || !ss.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Zs = os || cs ? Ks : ss.to;
                if (this.state && bs) {
                  var Us = {
                    style: ns ? Ow({}, ns, Zs) : Zs
                  };
                  (ns && bs[ns] !== Zs || !ns && bs !== Zs) && this.setState(Us)
                }
                this.runAnimation(zw(zw({}, this.props), {}, {
                  from: Zs,
                  Io: 0
                }))
              }
            } else {
              var Ps = {
                style: ns ? Ow({}, ns, Es) : Es
              };
              this.state && bs && (ns && bs[ns] !== Es || !ns && bs !== Es) && this.setState(Ps)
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
          var ws = this,
            Gs = ss.from,
            us = ss.to,
            ns = ss.duration,
            cs = ss.easing,
            Es = ss.Io,
            Ks = ss.onAnimationEnd,
            bs = ss.onAnimationStart,
            os = Cw(Gs, us, jw(cs), ns, this.changeStyle);
          this.manager.start([bs, Es, function() {
            ws.stopJSAnimation = os()
          }, ns, Ks])
        }
      }, {
        key: "runStepAnimation",
        value: function(ss) {
          var ws = this,
            Gs = ss.steps,
            us = ss.Io,
            ns = ss.onAnimationStart,
            cs = Gs[0],
            Es = cs.style,
            Ks = cs.duration,
            bs = void 0 === Ks ? 0 : Ks;
          return this.manager.start([ns].concat(Dw(Gs.reduce((function(ss, us, ns) {
            if (0 === ns) return ss;
            var cs = us.duration,
              Es = us.easing,
              Ks = void 0 === Es ? "ease" : Es,
              bs = us.style,
              os = us.properties,
              Zs = us.onAnimationEnd,
              Us = ns > 0 ? Gs[ns - 1] : us,
              Ps = os || Object.keys(bs);
            if ("function" === typeof Ks || "spring" === Ks) return [].concat(Dw(ss), [ws.runJSAnimation.bind(ws, {
              from: Us.style,
              to: bs,
              duration: cs,
              easing: Ks
            }), cs]);
            var xs = ds(Ps, cs, Ks),
              qs = zw(zw(zw({}, Us.style), bs), {}, {
                transition: xs
              });
            return [].concat(Dw(ss), [qs, cs, Zs]).filter(Xs)
          }), [Es, Math.max(bs, us)])), [ss.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ss) {
          this.manager || (this.manager = vs());
          var ws = ss.Io,
            Gs = ss.duration,
            us = ss.attributeName,
            ns = ss.to,
            cs = ss.easing,
            Es = ss.onAnimationStart,
            Ks = ss.onAnimationEnd,
            bs = ss.steps,
            os = ss.children,
            Zs = this.manager;
          if (this.unSubscribe = Zs.subscribe(this.handleStyleChange), "function" !== typeof cs && "function" !== typeof os && "spring" !== cs)
            if (bs.length > 1) this.runStepAnimation(ss);
            else {
              var Us = us ? Ow({}, us, ns) : ns,
                Ps = ds(Object.keys(Us), Gs, cs);
              Zs.start([Es, ws, zw(zw({}, Us), {}, {
                transition: Ps
              }), Gs, Ks])
            }
          else this.runJSAnimation(ss)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            ws = ss.children,
            Gs = (ss.Io, ss.duration),
            ns = (ss.attributeName, ss.easing, ss.isActive),
            cs = (ss.steps, ss.from, ss.to, ss.canBegin, ss.onAnimationEnd, ss.shouldReAnimate, ss.onAnimationReStart, rw(ss, gw)),
            Es = us.Children.count(ws),
            Ks = this.state.style;
          if ("function" === typeof ws) return ws(Ks);
          if (!ns || 0 === Es || Gs <= 0) return ws;
          var bs = function(ss) {
            var ws = ss.props,
              Gs = ws.style,
              ns = void 0 === Gs ? {} : Gs,
              Es = ws.className;
            return (0, us.cloneElement)(ss, zw(zw({}, cs), {}, {
              style: zw(zw({}, ns), Ks),
              className: Es
            }))
          };
          return 1 === Es ? bs(us.Children.only(ws)) : us.createElement("div", null, us.Children.map(ws, (function(ss) {
            return bs(ss)
          })))
        }
      }]) && Iw(ws.prototype, Gs), ns && Iw(ws, ns), Object.defineProperty(ws, "prototype", {
        writable: !1
      }), Es
    }(us.PureComponent);
    tw.displayName = "Animate", tw.defaultProps = {
      Io: 0,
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
    }, tw.propTypes = {
      from: cs().oneOfType([cs().object, cs().string]),
      to: cs().oneOfType([cs().object, cs().string]),
      attributeName: cs().string,
      duration: cs().number,
      Io: cs().number,
      easing: cs().oneOfType([cs().string, cs().func]),
      steps: cs().arrayOf(cs().shape({
        duration: cs().number.isRequired,
        style: cs().object.isRequired,
        easing: cs().oneOfType([cs().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), cs().func]),
        properties: cs().arrayOf("string"),
        onAnimationEnd: cs().func
      })),
      children: cs().oneOfType([cs().node, cs().func]),
      isActive: cs().bool,
      canBegin: cs().bool,
      onAnimationEnd: cs().func,
      shouldReAnimate: cs().bool,
      onAnimationStart: cs().func,
      onAnimationReStart: cs().func
    };
    const Rw = tw
  },
  8605: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ls
    });
    var us, ns = Gs(67),
      cs = Gs(7353),
      Es = Gs(8344),
      Ks = Gs(7547),
      bs = Gs.n(Ks),
      os = Gs(8390),
      Zs = Gs.n(os),
      Us = Gs(7718),
      Ps = Gs.n(Us),
      xs = Gs(7458),
      qs = Gs.n(xs),
      ks = Gs(8436),
      Qs = Gs.n(ks),
      Ms = Gs(8596),
      ls = Gs(8335),
      Cs = Gs(8195),
      ms = Gs(8526),
      gs = Gs(8206),
      rs = Gs(7443),
      Ds = Gs(8364),
      ys = Gs(7728),
      Fs = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      zs = ["key"];

    function Os(ss) {
      return Os = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Os(ss)
    }

    function Is(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function es() {
      return es = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, es.apply(this, arguments)
    }

    function Bs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Hs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Bs(Object(Gs), !0).forEach((function(ws) {
          Ws(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Bs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ts(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Vs(us.key), us)
      }
    }

    function hs(ss, ws, Gs) {
      return ws = ts(ws),
        function(ss, ws) {
          if (ws && ("object" === Os(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ss() ? Reflect.construct(ws, Gs || [], ts(ss).constructor) : ws.apply(ss, Gs))
    }

    function Ss() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ss = function() {
        return !!ss
      })()
    }

    function ts(ss) {
      return ts = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ts(ss)
    }

    function Rs(ss, ws) {
      return Rs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Rs(ss, ws)
    }

    function Ws(ss, ws, Gs) {
      return (ws = Vs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Vs(ss) {
      var ws = function(ss, ws) {
        if ("object" != Os(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Os(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Os(ws) ? ws : ws + ""
    }
    var Ls = function(ss) {
      function ws() {
        var ss;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws);
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        return Ws(ss = hs(this, ws, [].concat(us)), "state", {
          isAnimationFinished: !0
        }), Ws(ss, "id", (0, rs.I)("recharts-area-")), Ws(ss, "handleAnimationEnd", (function() {
          var ws = ss.props.onAnimationEnd;
          ss.setState({
            isAnimationFinished: !0
          }), bs()(ws) && ws()
        })), Ws(ss, "handleAnimationStart", (function() {
          var ws = ss.props.onAnimationStart;
          ss.setState({
            isAnimationFinished: !1
          }), bs()(ws) && ws()
        })), ss
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Rs(ss, ws)
      }(ws, ss), Gs = ws, us = [{
        key: "renderDots",
        value: function(ss, Gs, us) {
          var cs = this.props.isAnimationActive,
            Es = this.state.isAnimationFinished;
          if (cs && !Es) return null;
          var Ks = this.props,
            bs = Ks.dot,
            os = Ks.points,
            Zs = Ks.dataKey,
            Us = (0, ys.c)(this.props, !1),
            Ps = (0, ys.c)(bs, !0),
            xs = os.map((function(ss, Gs) {
              var us = Hs(Hs(Hs({
                key: "dot-".concat(Gs),
                r: 3
              }, Us), Ps), {}, {
                index: Gs,
                cx: ss.x,
                cy: ss.y,
                dataKey: Zs,
                value: ss.value,
                payload: ss.payload,
                points: os
              });
              return ws.renderDotItem(bs, us)
            })),
            qs = {
              clipPath: ss ? "url(#clipPath-".concat(Gs ? "" : "dots-").concat(us, ")") : null
            };
          return ns.createElement(Cs.d, es({
            className: "recharts-area-dots"
          }, qs), xs)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ss) {
          var ws = this.props,
            Gs = ws.baseLine,
            us = ws.points,
            cs = ws.strokeWidth,
            Es = us[0].x,
            Ks = us[us.length - 1].x,
            bs = ss * Math.abs(Es - Ks),
            os = Zs()(us.map((function(ss) {
              return ss.y || 0
            })));
          return (0, rs.z)(Gs) && "number" === typeof Gs ? os = Math.max(Gs, os) : Gs && Array.isArray(Gs) && Gs.length && (os = Math.max(Zs()(Gs.map((function(ss) {
            return ss.y || 0
          }))), os)), (0, rs.z)(os) ? ns.createElement("rect", {
            x: Es < Ks ? Es : Es - bs,
            y: 0,
            width: bs,
            height: Math.floor(os + (cs ? parseInt("".concat(cs), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ss) {
          var ws = this.props,
            Gs = ws.baseLine,
            us = ws.points,
            cs = ws.strokeWidth,
            Es = us[0].y,
            Ks = us[us.length - 1].y,
            bs = ss * Math.abs(Es - Ks),
            os = Zs()(us.map((function(ss) {
              return ss.x || 0
            })));
          return (0, rs.z)(Gs) && "number" === typeof Gs ? os = Math.max(Gs, os) : Gs && Array.isArray(Gs) && Gs.length && (os = Math.max(Zs()(Gs.map((function(ss) {
            return ss.x || 0
          }))), os)), (0, rs.z)(os) ? ns.createElement("rect", {
            x: 0,
            y: Es < Ks ? Es : Es - bs,
            width: os + (cs ? parseInt("".concat(cs), 10) : 1),
            height: Math.floor(bs)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ss) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ss) : this.renderHorizontalRect(ss)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ss, ws, Gs, us) {
          var cs = this.props,
            Es = cs.layout,
            Ks = cs.type,
            bs = cs.stroke,
            os = cs.connectNulls,
            Zs = cs.isRange,
            Us = (cs.ref, Is(cs, Fs));
          return ns.createElement(Cs.d, {
            clipPath: Gs ? "url(#clipPath-".concat(us, ")") : null
          }, ns.createElement(Ms.b, es({}, (0, ys.c)(Us, !0), {
            points: ss,
            connectNulls: os,
            type: Ks,
            baseLine: ws,
            layout: Es,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== bs && ns.createElement(Ms.b, es({}, (0, ys.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Es,
            type: Ks,
            connectNulls: os,
            fill: "none",
            points: ss
          })), "none" !== bs && Zs && ns.createElement(Ms.b, es({}, (0, ys.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Es,
            type: Ks,
            connectNulls: os,
            fill: "none",
            points: ws
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ss, ws) {
          var Gs = this,
            us = this.props,
            cs = us.points,
            Ks = us.baseLine,
            bs = us.isAnimationActive,
            os = us.animationBegin,
            Zs = us.animationDuration,
            Us = us.animationEasing,
            xs = us.animationId,
            ks = this.state,
            Qs = ks.prevPoints,
            Ms = ks.prevBaseLine;
          return ns.createElement(Es.b, {
            Io: os,
            duration: Zs,
            isActive: bs,
            easing: Us,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(xs),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(us) {
            var Es = us.t;
            if (Qs) {
              var bs, os = Qs.length / cs.length,
                Zs = cs.map((function(ss, ws) {
                  var Gs = Math.floor(ws * os);
                  if (Qs[Gs]) {
                    var us = Qs[Gs],
                      ns = (0, rs.s)(us.x, ss.x),
                      cs = (0, rs.s)(us.y, ss.y);
                    return Hs(Hs({}, ss), {}, {
                      x: ns(Es),
                      y: cs(Es)
                    })
                  }
                  return ss
                }));
              return bs = (0, rs.z)(Ks) && "number" === typeof Ks ? (0, rs.s)(Ms, Ks)(Es) : Ps()(Ks) || qs()(Ks) ? (0, rs.s)(Ms, 0)(Es) : Ks.map((function(ss, ws) {
                var Gs = Math.floor(ws * os);
                if (Ms[Gs]) {
                  var us = Ms[Gs],
                    ns = (0, rs.s)(us.x, ss.x),
                    cs = (0, rs.s)(us.y, ss.y);
                  return Hs(Hs({}, ss), {}, {
                    x: ns(Es),
                    y: cs(Es)
                  })
                }
                return ss
              })), Gs.renderAreaStatically(Zs, bs, ss, ws)
            }
            return ns.createElement(Cs.d, null, ns.createElement("defs", null, ns.createElement("clipPath", {
              id: "animationClipPath-".concat(ws)
            }, Gs.renderClipRect(Es))), ns.createElement(Cs.d, {
              clipPath: "url(#animationClipPath-".concat(ws, ")")
            }, Gs.renderAreaStatically(cs, Ks, ss, ws)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ss, ws) {
          var Gs = this.props,
            us = Gs.points,
            ns = Gs.baseLine,
            cs = Gs.isAnimationActive,
            Es = this.state,
            Ks = Es.prevPoints,
            bs = Es.prevBaseLine,
            os = Es.totalLength;
          return cs && us && us.length && (!Ks && os > 0 || !Qs()(Ks, us) || !Qs()(bs, ns)) ? this.renderAreaWithAnimation(ss, ws) : this.renderAreaStatically(us, ns, ss, ws)
        }
      }, {
        key: "render",
        value: function() {
          var ss, ws = this.props,
            Gs = ws.hide,
            us = ws.dot,
            Es = ws.points,
            Ks = ws.className,
            bs = ws.top,
            os = ws.left,
            Zs = ws.xAxis,
            Us = ws.yAxis,
            xs = ws.width,
            qs = ws.height,
            ks = ws.isAnimationActive,
            Qs = ws.id;
          if (Gs || !Es || !Es.length) return null;
          var Ms = this.state.isAnimationFinished,
            ls = 1 === Es.length,
            gs = (0, cs.b)("recharts-area", Ks),
            rs = Zs && Zs.allowDataOverflow,
            Ds = Us && Us.allowDataOverflow,
            Fs = rs || Ds,
            zs = Ps()(Qs) ? this.id : Qs,
            Os = null !== (ss = (0, ys.c)(us, !1)) && void 0 !== ss ? ss : {
              r: 3,
              strokeWidth: 2
            },
            Is = Os.r,
            es = void 0 === Is ? 3 : Is,
            Bs = Os.strokeWidth,
            Hs = void 0 === Bs ? 2 : Bs,
            Ts = ((0, ys.p)(us) ? us : {}).clipDot,
            hs = void 0 === Ts || Ts,
            Ss = 2 * es + Hs;
          return ns.createElement(Cs.d, {
            className: gs
          }, rs || Ds ? ns.createElement("defs", null, ns.createElement("clipPath", {
            id: "clipPath-".concat(zs)
          }, ns.createElement("rect", {
            x: rs ? os : os - xs / 2,
            y: Ds ? bs : bs - qs / 2,
            width: rs ? xs : 2 * xs,
            height: Ds ? qs : 2 * qs
          })), !hs && ns.createElement("clipPath", {
            id: "clipPath-dots-".concat(zs)
          }, ns.createElement("rect", {
            x: os - Ss / 2,
            y: bs - Ss / 2,
            width: xs + Ss,
            height: qs + Ss
          }))) : null, ls ? null : this.renderArea(Fs, zs), (us || ls) && this.renderDots(Fs, hs, zs), (!ks || Ms) && ms.d.renderCallByParent(this.props, Es))
        }
      }], Ks = [{
        key: "getDerivedStateFromProps",
        value: function(ss, ws) {
          return ss.animationId !== ws.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            curBaseLine: ss.baseLine,
            prevPoints: ws.curPoints,
            prevBaseLine: ws.curBaseLine
          } : ss.points !== ws.curPoints || ss.baseLine !== ws.curBaseLine ? {
            curPoints: ss.points,
            curBaseLine: ss.baseLine
          } : null
        }
      }], us && Ts(Gs.prototype, us), Ks && Ts(Gs, Ks), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, us, Ks
    }(ns.PureComponent);
    us = Ls, Ws(Ls, "displayName", "Area"), Ws(Ls, "defaultProps", {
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
      isAnimationActive: !gs.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), Ws(Ls, "getBaseValue", (function(ss, ws, Gs, us) {
      var ns = ss.layout,
        cs = ss.baseValue,
        Es = ws.props.baseValue,
        Ks = null !== Es && void 0 !== Es ? Es : cs;
      if ((0, rs.z)(Ks) && "number" === typeof Ks) return Ks;
      var bs = "horizontal" === ns ? us : Gs,
        os = bs.scale.domain();
      if ("number" === bs.type) {
        var Zs = Math.max(os[0], os[1]),
          Us = Math.min(os[0], os[1]);
        return "dataMin" === Ks ? Us : "dataMax" === Ks || Zs < 0 ? Zs : Math.max(Math.min(os[0], os[1]), 0)
      }
      return "dataMin" === Ks ? os[0] : "dataMax" === Ks ? os[1] : os[0]
    })), Ws(Ls, "getComposedData", (function(ss) {
      var ws, Gs = ss.props,
        ns = ss.item,
        cs = ss.xAxis,
        Es = ss.yAxis,
        Ks = ss.xAxisTicks,
        bs = ss.yAxisTicks,
        os = ss.bandSize,
        Zs = ss.dataKey,
        Us = ss.stackedData,
        Ps = ss.dataStartIndex,
        xs = ss.displayedData,
        qs = ss.offset,
        ks = Gs.layout,
        Qs = Us && Us.length,
        Ms = us.getBaseValue(Gs, ns, cs, Es),
        ls = "horizontal" === ks,
        Cs = !1,
        ms = xs.map((function(ss, ws) {
          var Gs;
          Qs ? Gs = Us[Ps + ws] : (Gs = (0, Ds.fb)(ss, Zs), Array.isArray(Gs) ? Cs = !0 : Gs = [Ms, Gs]);
          var us = null == Gs[1] || Qs && null == (0, Ds.fb)(ss, Zs);
          return ls ? {
            x: (0, Ds.I)({
              axis: cs,
              ticks: Ks,
              bandSize: os,
              entry: ss,
              index: ws
            }),
            y: us ? null : Es.scale(Gs[1]),
            value: Gs,
            payload: ss
          } : {
            x: us ? null : cs.scale(Gs[1]),
            y: (0, Ds.I)({
              axis: Es,
              ticks: bs,
              bandSize: os,
              entry: ss,
              index: ws
            }),
            value: Gs,
            payload: ss
          }
        }));
      return ws = Qs || Cs ? ms.map((function(ss) {
        var ws = Array.isArray(ss.value) ? ss.value[0] : null;
        return ls ? {
          x: ss.x,
          y: null != ws && null != ss.y ? Es.scale(ws) : null
        } : {
          x: null != ws ? cs.scale(ws) : null,
          y: ss.y
        }
      })) : ls ? Es.scale(Ms) : cs.scale(Ms), Hs({
        points: ms,
        baseLine: ws,
        layout: ks,
        isRange: Cs
      }, qs)
    })), Ws(Ls, "renderDotItem", (function(ss, ws) {
      var Gs;
      if (ns.isValidElement(ss)) Gs = ns.cloneElement(ss, ws);
      else if (bs()(ss)) Gs = ss(ws);
      else {
        var us = (0, cs.b)("recharts-area-dot", "boolean" !== typeof ss ? ss.className : ""),
          Es = ws.key,
          Ks = Is(ws, zs);
        Gs = ns.createElement(ls.d, es({}, Ks, {
          key: Es,
          className: us
        }))
      }
      return Gs
    }))
  },
  8512: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => fs
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(8344),
      Es = Gs(8436),
      Ks = Gs.n(Es),
      bs = Gs(7718),
      os = Gs.n(bs),
      Zs = Gs(8195),
      Us = Gs(8443),
      Ps = Gs(8518),
      xs = Gs(8526),
      qs = Gs(7443),
      ks = Gs(7728),
      Qs = Gs(8206),
      Ms = Gs(8364),
      ls = Gs(7741),
      Cs = Gs(8186),
      ms = Gs(8535),
      gs = ["x", "y"];

    function rs(ss) {
      return rs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, rs(ss)
    }

    function Ds() {
      return Ds = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ds.apply(this, arguments)
    }

    function ys(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Fs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ys(Object(Gs), !0).forEach((function(ws) {
          zs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ys(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function zs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != rs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != rs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == rs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Os(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Is(ss, ws) {
      var Gs = ss.x,
        us = ss.y,
        ns = Os(ss, gs),
        cs = "".concat(Gs),
        Es = parseInt(cs, 10),
        Ks = "".concat(us),
        bs = parseInt(Ks, 10),
        os = "".concat(ws.height || ns.height),
        Zs = parseInt(os, 10),
        Us = "".concat(ws.width || ns.width),
        Ps = parseInt(Us, 10);
      return Fs(Fs(Fs(Fs(Fs({}, ws), ns), Es ? {
        x: Es
      } : {}), bs ? {
        y: bs
      } : {}), {}, {
        height: Zs,
        width: Ps,
        name: ws.name,
        radius: ws.radius
      })
    }

    function es(ss) {
      return us.createElement(ms.d, Ds({
        shapeType: "rectangle",
        propTransformer: Is,
        activeClassName: "recharts-active-bar"
      }, ss))
    }
    var Bs, Hs = ["value", "background"];

    function Ts(ss) {
      return Ts = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ts(ss)
    }

    function hs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Ss() {
      return Ss = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ss.apply(this, arguments)
    }

    function ts(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Rs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ts(Object(Gs), !0).forEach((function(ws) {
          Ys(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ts(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ws(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, as(us.key), us)
      }
    }

    function Vs(ss, ws, Gs) {
      return ws = ps(ws),
        function(ss, ws) {
          if (ws && ("object" === Ts(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ls() ? Reflect.construct(ws, Gs || [], ps(ss).constructor) : ws.apply(ss, Gs))
    }

    function Ls() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ls = function() {
        return !!ss
      })()
    }

    function ps(ss) {
      return ps = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ps(ss)
    }

    function vs(ss, ws) {
      return vs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, vs(ss, ws)
    }

    function Ys(ss, ws, Gs) {
      return (ws = as(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function as(ss) {
      var ws = function(ss, ws) {
        if ("object" != Ts(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Ts(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ts(ws) ? ws : ws + ""
    }
    var fs = function(ss) {
      function ws() {
        var ss;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws);
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        return Ys(ss = Vs(this, ws, [].concat(us)), "state", {
          isAnimationFinished: !1
        }), Ys(ss, "id", (0, qs.I)("recharts-bar-")), Ys(ss, "handleAnimationEnd", (function() {
          var ws = ss.props.onAnimationEnd;
          ss.setState({
            isAnimationFinished: !0
          }), ws && ws()
        })), Ys(ss, "handleAnimationStart", (function() {
          var ws = ss.props.onAnimationStart;
          ss.setState({
            isAnimationFinished: !1
          }), ws && ws()
        })), ss
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && vs(ss, ws)
      }(ws, ss), Gs = ws, Es = [{
        key: "renderRectanglesStatically",
        value: function(ss) {
          var ws = this,
            Gs = this.props,
            ns = Gs.shape,
            cs = Gs.dataKey,
            Es = Gs.activeIndex,
            Ks = Gs.activeBar,
            bs = (0, ks.c)(this.props, !1);
          return ss && ss.map((function(ss, Gs) {
            var os = Gs === Es,
              Us = os ? Ks : ns,
              Ps = Rs(Rs(Rs({}, bs), ss), {}, {
                isActive: os,
                option: Us,
                index: Gs,
                dataKey: cs,
                onAnimationStart: ws.handleAnimationStart,
                onAnimationEnd: ws.handleAnimationEnd
              });
            return us.createElement(Zs.d, Ss({
              className: "recharts-bar-rectangle"
            }, (0, ls.m)(ws.props, ss, Gs), {
              key: "rectangle-".concat(null === ss || void 0 === ss ? void 0 : ss.x, "-").concat(null === ss || void 0 === ss ? void 0 : ss.y, "-").concat(null === ss || void 0 === ss ? void 0 : ss.value, "-").concat(Gs)
            }), us.createElement(es, Ps))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.data,
            ns = ws.layout,
            Es = ws.isAnimationActive,
            Ks = ws.animationBegin,
            bs = ws.animationDuration,
            os = ws.animationEasing,
            Us = ws.animationId,
            Ps = this.state.prevData;
          return us.createElement(cs.b, {
            Io: Ks,
            duration: bs,
            isActive: Es,
            easing: os,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Us),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ws) {
            var cs = ws.t,
              Es = Gs.map((function(ss, ws) {
                var Gs = Ps && Ps[ws];
                if (Gs) {
                  var us = (0, qs.s)(Gs.x, ss.x),
                    Es = (0, qs.s)(Gs.y, ss.y),
                    Ks = (0, qs.s)(Gs.width, ss.width),
                    bs = (0, qs.s)(Gs.height, ss.height);
                  return Rs(Rs({}, ss), {}, {
                    x: us(cs),
                    y: Es(cs),
                    width: Ks(cs),
                    height: bs(cs)
                  })
                }
                if ("horizontal" === ns) {
                  var os = (0, qs.s)(0, ss.height)(cs);
                  return Rs(Rs({}, ss), {}, {
                    y: ss.y + ss.height - os,
                    height: os
                  })
                }
                var Zs = (0, qs.s)(0, ss.width)(cs);
                return Rs(Rs({}, ss), {}, {
                  width: Zs
                })
              }));
            return us.createElement(Zs.d, null, ss.renderRectanglesStatically(Es))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ss = this.props,
            ws = ss.data,
            Gs = ss.isAnimationActive,
            us = this.state.prevData;
          return !(Gs && ws && ws.length) || us && Ks()(us, ws) ? this.renderRectanglesStatically(ws) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.data,
            ns = ws.dataKey,
            cs = ws.activeIndex,
            Es = (0, ks.c)(this.props.background, !1);
          return Gs.map((function(ws, Gs) {
            ws.value;
            var Ks = ws.background,
              bs = hs(ws, Hs);
            if (!Ks) return null;
            var os = Rs(Rs(Rs(Rs(Rs({}, bs), {}, {
              fill: "#eee"
            }, Ks), Es), (0, ls.m)(ss.props, ws, Gs)), {}, {
              onAnimationStart: ss.handleAnimationStart,
              onAnimationEnd: ss.handleAnimationEnd,
              dataKey: ns,
              index: Gs,
              className: "recharts-bar-background-rectangle"
            });
            return us.createElement(es, Ss({
              key: "background-bar-".concat(Gs),
              option: ss.props.background,
              isActive: Gs === cs
            }, os))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ss, ws) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Gs = this.props,
            ns = Gs.data,
            cs = Gs.xAxis,
            Es = Gs.yAxis,
            Ks = Gs.layout,
            bs = Gs.children,
            os = (0, ks.e)(bs, Us.b);
          if (!os) return null;
          var Ps = "vertical" === Ks ? ns[0].height / 2 : ns[0].width / 2,
            xs = function(ss, ws) {
              var Gs = Array.isArray(ss.value) ? ss.value[1] : ss.value;
              return {
                x: ss.x,
                y: ss.y,
                value: Gs,
                errorVal: (0, Ms.fb)(ss, ws)
              }
            },
            qs = {
              clipPath: ss ? "url(#clipPath-".concat(ws, ")") : null
            };
          return us.createElement(Zs.d, qs, os.map((function(ss) {
            return us.cloneElement(ss, {
              key: "error-bar-".concat(ws, "-").concat(ss.props.dataKey),
              data: ns,
              xAxis: cs,
              yAxis: Es,
              layout: Ks,
              offset: Ps,
              dataPointFormatter: xs
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            ws = ss.hide,
            Gs = ss.data,
            cs = ss.className,
            Es = ss.xAxis,
            Ks = ss.yAxis,
            bs = ss.left,
            Us = ss.top,
            Ps = ss.width,
            qs = ss.height,
            ks = ss.isAnimationActive,
            Qs = ss.background,
            Ms = ss.id;
          if (ws || !Gs || !Gs.length) return null;
          var ls = this.state.isAnimationFinished,
            Cs = (0, ns.b)("recharts-bar", cs),
            ms = Es && Es.allowDataOverflow,
            gs = Ks && Ks.allowDataOverflow,
            rs = ms || gs,
            Ds = os()(Ms) ? this.id : Ms;
          return us.createElement(Zs.d, {
            className: Cs
          }, ms || gs ? us.createElement("defs", null, us.createElement("clipPath", {
            id: "clipPath-".concat(Ds)
          }, us.createElement("rect", {
            x: ms ? bs : bs - Ps / 2,
            y: gs ? Us : Us - qs / 2,
            width: ms ? Ps : 2 * Ps,
            height: gs ? qs : 2 * qs
          }))) : null, us.createElement(Zs.d, {
            className: "recharts-bar-rectangles",
            clipPath: rs ? "url(#clipPath-".concat(Ds, ")") : null
          }, Qs ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(rs, Ds), (!ks || ls) && xs.d.renderCallByParent(this.props, Gs))
        }
      }], bs = [{
        key: "getDerivedStateFromProps",
        value: function(ss, ws) {
          return ss.animationId !== ws.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curData: ss.data,
            prevData: ws.curData
          } : ss.data !== ws.curData ? {
            curData: ss.data
          } : null
        }
      }], Es && Ws(Gs.prototype, Es), bs && Ws(Gs, bs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, Es, bs
    }(us.PureComponent);
    Bs = fs, Ys(fs, "displayName", "Bar"), Ys(fs, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Qs.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), Ys(fs, "getComposedData", (function(ss) {
      var ws = ss.props,
        Gs = ss.item,
        us = ss.barPosition,
        ns = ss.bandSize,
        cs = ss.xAxis,
        Es = ss.yAxis,
        Ks = ss.xAxisTicks,
        bs = ss.yAxisTicks,
        os = ss.stackedData,
        Zs = ss.dataStartIndex,
        Us = ss.displayedData,
        xs = ss.offset,
        Qs = (0, Ms.q)(us, Gs);
      if (!Qs) return null;
      var ls = ws.layout,
        ms = Gs.type.defaultProps,
        gs = void 0 !== ms ? Rs(Rs({}, ms), Gs.props) : Gs.props,
        rs = gs.dataKey,
        Ds = gs.children,
        ys = gs.minPointSize,
        Fs = "horizontal" === ls ? Es : cs,
        zs = os ? Fs.scale.domain() : null,
        Os = (0, Ms.D)({
          numericAxis: Fs
        }),
        Is = (0, ks.e)(Ds, Ps.b),
        es = Us.map((function(ss, ws) {
          var us, Us, Ps, xs, ks, ms;
          os ? us = (0, Ms.wb)(os[Zs + ws], zs) : (us = (0, Ms.fb)(ss, rs), Array.isArray(us) || (us = [Os, us]));
          var gs = function(ss) {
            var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Gs, us) {
              if ("number" === typeof ss) return ss;
              var ns = (0, qs.z)(Gs) || (0, qs.v)(Gs);
              return ns ? ss(Gs, us) : (ns || (0, Cs.e)(!1), ws)
            }
          }(ys, Bs.defaultProps.minPointSize)(us[1], ws);
          if ("horizontal" === ls) {
            var Ds, Fs = [Es.scale(us[0]), Es.scale(us[1])],
              es = Fs[0],
              Hs = Fs[1];
            Us = (0, Ms.G)({
              axis: cs,
              ticks: Ks,
              bandSize: ns,
              offset: Qs.offset,
              entry: ss,
              index: ws
            }), Ps = null !== (Ds = null !== Hs && void 0 !== Hs ? Hs : es) && void 0 !== Ds ? Ds : void 0, xs = Qs.size;
            var Ts = es - Hs;
            if (ks = Number.isNaN(Ts) ? 0 : Ts, ms = {
                x: Us,
                y: Es.y,
                width: xs,
                height: Es.height
              }, Math.abs(gs) > 0 && Math.abs(ks) < Math.abs(gs)) {
              var hs = (0, qs.E)(ks || gs) * (Math.abs(gs) - Math.abs(ks));
              Ps -= hs, ks += hs
            }
          } else {
            var Ss = [cs.scale(us[0]), cs.scale(us[1])],
              ts = Ss[0],
              Ws = Ss[1];
            if (Us = ts, Ps = (0, Ms.G)({
                axis: Es,
                ticks: bs,
                bandSize: ns,
                offset: Qs.offset,
                entry: ss,
                index: ws
              }), xs = Ws - ts, ks = Qs.size, ms = {
                x: cs.x,
                y: Ps,
                width: cs.width,
                height: ks
              }, Math.abs(gs) > 0 && Math.abs(xs) < Math.abs(gs)) xs += (0, qs.E)(xs || gs) * (Math.abs(gs) - Math.abs(xs))
          }
          return Rs(Rs(Rs({}, ss), {}, {
            x: Us,
            y: Ps,
            width: xs,
            height: ks,
            value: os ? us : us[1],
            payload: ss,
            background: ms
          }, Is && Is[ws] && Is[ws].props), {}, {
            tooltipPayload: [(0, Ms.eb)(Gs, ss)],
            tooltipPosition: {
              x: Us + xs / 2,
              y: Ps + ks / 2
            }
          })
        }));
      return Rs({
        data: es,
        layout: ls
      }, xs)
    }))
  },
  8623: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ts
    });
    var us = Gs(67),
      ns = Gs(7547),
      cs = Gs.n(ns),
      Es = Gs(7469),
      Ks = Gs.n(Es),
      bs = Gs(7353),
      os = Gs(7738),
      Zs = Gs(8195),
      Us = Gs(8352),
      Ps = Gs(8465),
      xs = Gs(7443),
      qs = Gs(7741),
      ks = Gs(7728),
      Qs = Gs(8625),
      Ms = ["viewBox"],
      ls = ["viewBox"],
      Cs = ["ticks"];

    function ms(ss) {
      return ms = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ms(ss)
    }

    function gs() {
      return gs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, gs.apply(this, arguments)
    }

    function rs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ds(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? rs(Object(Gs), !0).forEach((function(ws) {
          Bs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : rs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function ys(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Fs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Hs(us.key), us)
      }
    }

    function zs(ss, ws, Gs) {
      return ws = Is(ws),
        function(ss, ws) {
          if (ws && ("object" === ms(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Os() ? Reflect.construct(ws, Gs || [], Is(ss).constructor) : ws.apply(ss, Gs))
    }

    function Os() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Os = function() {
        return !!ss
      })()
    }

    function Is(ss) {
      return Is = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Is(ss)
    }

    function es(ss, ws) {
      return es = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, es(ss, ws)
    }

    function Bs(ss, ws, Gs) {
      return (ws = Hs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Hs(ss) {
      var ws = function(ss, ws) {
        if ("object" != ms(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != ms(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == ms(ws) ? ws : ws + ""
    }
    var Ts = function(ss) {
      function ws(ss) {
        var Gs;
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), (Gs = zs(this, ws, [ss])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Gs
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && es(ss, ws)
      }(ws, ss), Gs = ws, Es = [{
        key: "renderTickItem",
        value: function(ss, ws, Gs) {
          var ns = (0, bs.b)(ws.className, "recharts-cartesian-axis-tick-value");
          return us.isValidElement(ss) ? us.cloneElement(ss, Ds(Ds({}, ws), {}, {
            className: ns
          })) : cs()(ss) ? ss(Ds(Ds({}, ws), {}, {
            className: ns
          })) : us.createElement(Us.b, gs({}, ws, {
            className: "recharts-cartesian-axis-tick-value"
          }), Gs)
        }
      }], (ns = [{
        key: "shouldComponentUpdate",
        value: function(ss, ws) {
          var Gs = ss.viewBox,
            us = ys(ss, Ms),
            ns = this.props,
            cs = ns.viewBox,
            Es = ys(ns, ls);
          return !(0, os.c)(Gs, cs) || !(0, os.c)(us, Es) || !(0, os.c)(ws, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ss = this.layerReference;
          if (ss) {
            var ws = ss.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            ws && this.setState({
              fontSize: window.getComputedStyle(ws).fontSize,
              letterSpacing: window.getComputedStyle(ws).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ss) {
          var ws, Gs, us, ns, cs, Es, Ks = this.props,
            bs = Ks.x,
            os = Ks.y,
            Zs = Ks.width,
            Us = Ks.height,
            Ps = Ks.orientation,
            qs = Ks.tickSize,
            ks = Ks.mirror,
            Qs = Ks.tickMargin,
            Ms = ks ? -1 : 1,
            ls = ss.tickSize || qs,
            Cs = (0, xs.z)(ss.tickCoord) ? ss.tickCoord : ss.coordinate;
          switch (Ps) {
            case "top":
              ws = Gs = ss.coordinate, Es = (us = (ns = os + +!ks * Us) - Ms * ls) - Ms * Qs, cs = Cs;
              break;
            case "left":
              us = ns = ss.coordinate, cs = (ws = (Gs = bs + +!ks * Zs) - Ms * ls) - Ms * Qs, Es = Cs;
              break;
            case "right":
              us = ns = ss.coordinate, cs = (ws = (Gs = bs + +ks * Zs) + Ms * ls) + Ms * Qs, Es = Cs;
              break;
            default:
              ws = Gs = ss.coordinate, Es = (us = (ns = os + +ks * Us) + Ms * ls) + Ms * Qs, cs = Cs
          }
          return {
            line: {
              x1: ws,
              y1: us,
              x2: Gs,
              y2: ns
            },
            vo: {
              x: cs,
              y: Es
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ss, ws = this.props,
            Gs = ws.orientation,
            us = ws.mirror;
          switch (Gs) {
            case "left":
              ss = us ? "start" : "end";
              break;
            case "right":
              ss = us ? "end" : "start";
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
            ws = ss.orientation,
            Gs = ss.mirror,
            us = "end";
          switch (ws) {
            case "left":
            case "right":
              us = "middle";
              break;
            case "top":
              us = Gs ? "start" : "end";
              break;
            default:
              us = Gs ? "end" : "start"
          }
          return us
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ss = this.props,
            ws = ss.x,
            Gs = ss.y,
            ns = ss.width,
            cs = ss.height,
            Es = ss.orientation,
            os = ss.mirror,
            Zs = ss.axisLine,
            Us = Ds(Ds(Ds({}, (0, ks.c)(this.props, !1)), (0, ks.c)(Zs, !1)), {}, {
              fill: "none"
            });
          if ("top" === Es || "bottom" === Es) {
            var Ps = +("top" === Es && !os || "bottom" === Es && os);
            Us = Ds(Ds({}, Us), {}, {
              x1: ws,
              y1: Gs + Ps * cs,
              x2: ws + ns,
              y2: Gs + Ps * cs
            })
          } else {
            var xs = +("left" === Es && !os || "right" === Es && os);
            Us = Ds(Ds({}, Us), {}, {
              x1: ws + xs * ns,
              y1: Gs,
              x2: ws + xs * ns,
              y2: Gs + cs
            })
          }
          return us.createElement("line", gs({}, Us, {
            className: (0, bs.b)("recharts-cartesian-axis-line", Ks()(Zs, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ss, Gs, ns) {
          var Es = this,
            os = this.props,
            Us = os.tickLine,
            Ps = os.stroke,
            xs = os.vo,
            Ms = os.tickFormatter,
            ls = os.unit,
            Cs = (0, Qs.b)(Ds(Ds({}, this.props), {}, {
              ticks: ss
            }), Gs, ns),
            ms = this.getTickTextAnchor(),
            rs = this.getTickVerticalAnchor(),
            ys = (0, ks.c)(this.props, !1),
            Fs = (0, ks.c)(xs, !1),
            zs = Ds(Ds({}, ys), {}, {
              fill: "none"
            }, (0, ks.c)(Us, !1)),
            Os = Cs.map((function(ss, Gs) {
              var ns = Es.getTickLineCoord(ss),
                os = ns.line,
                ks = ns.vo,
                Qs = Ds(Ds(Ds(Ds({
                  textAnchor: ms,
                  verticalAnchor: rs
                }, ys), {}, {
                  stroke: "none",
                  fill: Ps
                }, Fs), ks), {}, {
                  index: Gs,
                  payload: ss,
                  visibleTicksCount: Cs.length,
                  tickFormatter: Ms
                });
              return us.createElement(Zs.d, gs({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ss.value, "-").concat(ss.coordinate, "-").concat(ss.tickCoord)
              }, (0, qs.m)(Es.props, ss, Gs)), Us && us.createElement("line", gs({}, zs, os, {
                className: (0, bs.b)("recharts-cartesian-axis-tick-line", Ks()(Us, "className"))
              })), xs && ws.renderTickItem(xs, Qs, "".concat(cs()(Ms) ? Ms(ss.value, Gs) : ss.value).concat(ls || "")))
            }));
          return us.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Os)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.axisLine,
            ns = ws.width,
            Es = ws.height,
            Ks = ws.ticksGenerator,
            os = ws.className;
          if (ws.hide) return null;
          var Us = this.props,
            xs = Us.ticks,
            qs = ys(Us, Cs),
            ks = xs;
          return cs()(Ks) && (ks = xs && xs.length > 0 ? Ks(this.props) : Ks(qs)), ns <= 0 || Es <= 0 || !ks || !ks.length ? null : us.createElement(Zs.d, {
            className: (0, bs.b)("recharts-cartesian-axis", os),
            ref: function(ws) {
              ss.layerReference = ws
            }
          }, Gs && this.renderAxisLine(), this.renderTicks(ks, this.state.fontSize, this.state.letterSpacing), Ps.c.renderCallByParent(this.props))
        }
      }]) && Fs(Gs.prototype, ns), Es && Fs(Gs, Es), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, Es
    }(us.Component);
    Bs(Ts, "displayName", "CartesianAxis"), Bs(Ts, "defaultProps", {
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
      vo: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8635: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Bs
    });
    var us = Gs(67),
      ns = Gs(7547),
      cs = Gs.n(ns),
      Es = Gs(7723),
      Ks = Gs(7443),
      bs = Gs(7728),
      os = Gs(8364),
      Zs = Gs(8625),
      Us = Gs(8623),
      Ps = Gs(8580),
      xs = ["x1", "y1", "x2", "y2", "key"],
      qs = ["offset"];

    function ks(ss) {
      return ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ks(ss)
    }

    function Qs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ms(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Qs(Object(Gs), !0).forEach((function(ws) {
          ls(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Qs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function ls(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != ks(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != ks(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ks(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Cs() {
      return Cs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Cs.apply(this, arguments)
    }

    function ms(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var gs = function(ss) {
      var ws = ss.fill;
      if (!ws || "none" === ws) return null;
      var Gs = ss.fillOpacity,
        ns = ss.x,
        cs = ss.y,
        Es = ss.width,
        Ks = ss.height,
        bs = ss.ry;
      return us.createElement("rect", {
        x: ns,
        y: cs,
        ry: bs,
        width: Es,
        height: Ks,
        stroke: "none",
        fill: ws,
        fillOpacity: Gs,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function rs(ss, ws) {
      var Gs;
      if (us.isValidElement(ss)) Gs = us.cloneElement(ss, ws);
      else if (cs()(ss)) Gs = ss(ws);
      else {
        var ns = ws.x1,
          Es = ws.y1,
          Ks = ws.x2,
          os = ws.y2,
          Zs = ws.key,
          Us = ms(ws, xs),
          Ps = (0, bs.c)(Us, !1),
          ks = (Ps.offset, ms(Ps, qs));
        Gs = us.createElement("line", Cs({}, ks, {
          x1: ns,
          y1: Es,
          x2: Ks,
          y2: os,
          fill: "none",
          key: Zs
        }))
      }
      return Gs
    }

    function Ds(ss) {
      var ws = ss.x,
        Gs = ss.width,
        ns = ss.horizontal,
        cs = void 0 === ns || ns,
        Es = ss.horizontalPoints;
      if (!cs || !Es || !Es.length) return null;
      var Ks = Es.map((function(us, ns) {
        var Es = Ms(Ms({}, ss), {}, {
          x1: ws,
          y1: us,
          x2: ws + Gs,
          y2: us,
          key: "line-".concat(ns),
          index: ns
        });
        return rs(cs, Es)
      }));
      return us.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, Ks)
    }

    function ys(ss) {
      var ws = ss.y,
        Gs = ss.height,
        ns = ss.vertical,
        cs = void 0 === ns || ns,
        Es = ss.verticalPoints;
      if (!cs || !Es || !Es.length) return null;
      var Ks = Es.map((function(us, ns) {
        var Es = Ms(Ms({}, ss), {}, {
          x1: us,
          y1: ws,
          x2: us,
          y2: ws + Gs,
          key: "line-".concat(ns),
          index: ns
        });
        return rs(cs, Es)
      }));
      return us.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, Ks)
    }

    function Fs(ss) {
      var ws = ss.horizontalFill,
        Gs = ss.fillOpacity,
        ns = ss.x,
        cs = ss.y,
        Es = ss.width,
        Ks = ss.height,
        bs = ss.horizontalPoints,
        os = ss.horizontal;
      if (!(void 0 === os || os) || !ws || !ws.length) return null;
      var Zs = bs.map((function(ss) {
        return Math.round(ss + cs - cs)
      })).sort((function(ss, ws) {
        return ss - ws
      }));
      cs !== Zs[0] && Zs.unshift(0);
      var Us = Zs.map((function(ss, bs) {
        var os = !Zs[bs + 1] ? cs + Ks - ss : Zs[bs + 1] - ss;
        if (os <= 0) return null;
        var Us = bs % ws.length;
        return us.createElement("rect", {
          key: "react-".concat(bs),
          y: ss,
          x: ns,
          height: os,
          width: Es,
          stroke: "none",
          fill: ws[Us],
          fillOpacity: Gs,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return us.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Us)
    }

    function zs(ss) {
      var ws = ss.vertical,
        Gs = void 0 === ws || ws,
        ns = ss.verticalFill,
        cs = ss.fillOpacity,
        Es = ss.x,
        Ks = ss.y,
        bs = ss.width,
        os = ss.height,
        Zs = ss.verticalPoints;
      if (!Gs || !ns || !ns.length) return null;
      var Us = Zs.map((function(ss) {
        return Math.round(ss + Es - Es)
      })).sort((function(ss, ws) {
        return ss - ws
      }));
      Es !== Us[0] && Us.unshift(0);
      var Ps = Us.map((function(ss, ws) {
        var Gs = !Us[ws + 1] ? Es + bs - ss : Us[ws + 1] - ss;
        if (Gs <= 0) return null;
        var Zs = ws % ns.length;
        return us.createElement("rect", {
          key: "react-".concat(ws),
          x: ss,
          y: Ks,
          width: Gs,
          height: os,
          stroke: "none",
          fill: ns[Zs],
          fillOpacity: cs,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return us.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, Ps)
    }
    var Os = function(ss, ws) {
        var Gs = ss.xAxis,
          us = ss.width,
          ns = ss.height,
          cs = ss.offset;
        return (0, os.M)((0, Zs.b)(Ms(Ms(Ms({}, Us.c.defaultProps), Gs), {}, {
          ticks: (0, os.bb)(Gs, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: us,
            height: ns
          }
        })), cs.left, cs.left + cs.width, ws)
      },
      Is = function(ss, ws) {
        var Gs = ss.yAxis,
          us = ss.width,
          ns = ss.height,
          cs = ss.offset;
        return (0, os.M)((0, Zs.b)(Ms(Ms(Ms({}, Us.c.defaultProps), Gs), {}, {
          ticks: (0, os.bb)(Gs, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: us,
            height: ns
          }
        })), cs.top, cs.top + cs.height, ws)
      },
      es = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Bs(ss) {
      var ws, Gs, ns, bs, os, Zs, Us = (0, Ps.g)(),
        xs = (0, Ps.d)(),
        qs = (0, Ps.m)(),
        Qs = Ms(Ms({}, ss), {}, {
          stroke: null !== (ws = ss.stroke) && void 0 !== ws ? ws : es.stroke,
          fill: null !== (Gs = ss.fill) && void 0 !== Gs ? Gs : es.fill,
          horizontal: null !== (ns = ss.horizontal) && void 0 !== ns ? ns : es.horizontal,
          horizontalFill: null !== (bs = ss.horizontalFill) && void 0 !== bs ? bs : es.horizontalFill,
          vertical: null !== (os = ss.vertical) && void 0 !== os ? os : es.vertical,
          verticalFill: null !== (Zs = ss.verticalFill) && void 0 !== Zs ? Zs : es.verticalFill,
          x: (0, Ks.z)(ss.x) ? ss.x : qs.left,
          y: (0, Ks.z)(ss.y) ? ss.y : qs.top,
          width: (0, Ks.z)(ss.width) ? ss.width : qs.width,
          height: (0, Ks.z)(ss.height) ? ss.height : qs.height
        }),
        ls = Qs.x,
        ms = Qs.y,
        rs = Qs.width,
        Bs = Qs.height,
        Hs = Qs.syncWithTicks,
        Ts = Qs.horizontalValues,
        hs = Qs.verticalValues,
        Ss = (0, Ps.c)(),
        ts = (0, Ps.u)();
      if (!(0, Ks.z)(rs) || rs <= 0 || !(0, Ks.z)(Bs) || Bs <= 0 || !(0, Ks.z)(ls) || ls !== +ls || !(0, Ks.z)(ms) || ms !== +ms) return null;
      var Rs = Qs.verticalCoordinatesGenerator || Os,
        Ws = Qs.horizontalCoordinatesGenerator || Is,
        Vs = Qs.horizontalPoints,
        Ls = Qs.verticalPoints;
      if ((!Vs || !Vs.length) && cs()(Ws)) {
        var ps = Ts && Ts.length,
          vs = Ws({
            yAxis: ts ? Ms(Ms({}, ts), {}, {
              ticks: ps ? Ts : ts.ticks
            }) : void 0,
            width: Us,
            height: xs,
            offset: qs
          }, !!ps || Hs);
        (0, Es.b)(Array.isArray(vs), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(ks(vs), "]")), Array.isArray(vs) && (Vs = vs)
      }
      if ((!Ls || !Ls.length) && cs()(Rs)) {
        var Ys = hs && hs.length,
          as = Rs({
            xAxis: Ss ? Ms(Ms({}, Ss), {}, {
              ticks: Ys ? hs : Ss.ticks
            }) : void 0,
            width: Us,
            height: xs,
            offset: qs
          }, !!Ys || Hs);
        (0, Es.b)(Array.isArray(as), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(ks(as), "]")), Array.isArray(as) && (Ls = as)
      }
      return us.createElement("g", {
        className: "recharts-cartesian-grid"
      }, us.createElement(gs, {
        fill: Qs.fill,
        fillOpacity: Qs.fillOpacity,
        x: Qs.x,
        y: Qs.y,
        width: Qs.width,
        height: Qs.height,
        ry: Qs.ry
      }), us.createElement(Ds, Cs({}, Qs, {
        offset: qs,
        horizontalPoints: Vs,
        xAxis: Ss,
        yAxis: ts
      })), us.createElement(ys, Cs({}, Qs, {
        offset: qs,
        verticalPoints: Ls,
        xAxis: Ss,
        yAxis: ts
      })), us.createElement(Fs, Cs({}, Qs, {
        horizontalPoints: Vs
      })), us.createElement(zs, Cs({}, Qs, {
        verticalPoints: Ls
      })))
    }
    Bs.displayName = "CartesianGrid"
  },
  8443: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ms
    });
    var us = Gs(67),
      ns = Gs(8186),
      cs = Gs(8195),
      Es = Gs(7728),
      Ks = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function bs(ss) {
      return bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, bs(ss)
    }

    function os() {
      return os = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, os.apply(this, arguments)
    }

    function Zs(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return Us(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return Us(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Us(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function Ps(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function xs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Cs(us.key), us)
      }
    }

    function qs(ss, ws, Gs) {
      return ws = Qs(ws),
        function(ss, ws) {
          if (ws && ("object" === bs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, ks() ? Reflect.construct(ws, Gs || [], Qs(ss).constructor) : ws.apply(ss, Gs))
    }

    function ks() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (ks = function() {
        return !!ss
      })()
    }

    function Qs(ss) {
      return Qs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Qs(ss)
    }

    function Ms(ss, ws) {
      return Ms = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Ms(ss, ws)
    }

    function ls(ss, ws, Gs) {
      return (ws = Cs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Cs(ss) {
      var ws = function(ss, ws) {
        if ("object" != bs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != bs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == bs(ws) ? ws : ws + ""
    }
    var ms = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), qs(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Ms(ss, ws)
      }(ws, ss), Gs = ws, (bs = [{
        key: "render",
        value: function() {
          var ss = this.props,
            ws = ss.offset,
            Gs = ss.layout,
            bs = ss.width,
            Us = ss.dataKey,
            xs = ss.data,
            qs = ss.dataPointFormatter,
            ks = ss.xAxis,
            Qs = ss.yAxis,
            Ms = Ps(ss, Ks),
            ls = (0, Es.c)(Ms, !1);
          "x" === this.props.direction && "number" !== ks.type && (0, ns.e)(!1);
          var Cs = xs.map((function(ss) {
            var ns = qs(ss, Us),
              Es = ns.x,
              Ks = ns.y,
              Ps = ns.value,
              xs = ns.errorVal;
            if (!xs) return null;
            var Ms, Cs, ms = [];
            if (Array.isArray(xs)) {
              var gs = Zs(xs, 2);
              Ms = gs[0], Cs = gs[1]
            } else Ms = Cs = xs;
            if ("vertical" === Gs) {
              var rs = ks.scale,
                Ds = Ks + ws,
                ys = Ds + bs,
                Fs = Ds - bs,
                zs = rs(Ps - Ms),
                Os = rs(Ps + Cs);
              ms.push({
                x1: Os,
                y1: ys,
                x2: Os,
                y2: Fs
              }), ms.push({
                x1: zs,
                y1: Ds,
                x2: Os,
                y2: Ds
              }), ms.push({
                x1: zs,
                y1: ys,
                x2: zs,
                y2: Fs
              })
            } else if ("horizontal" === Gs) {
              var Is = Qs.scale,
                es = Es + ws,
                Bs = es - bs,
                Hs = es + bs,
                Ts = Is(Ps - Ms),
                hs = Is(Ps + Cs);
              ms.push({
                x1: Bs,
                y1: hs,
                x2: Hs,
                y2: hs
              }), ms.push({
                x1: es,
                y1: Ts,
                x2: es,
                y2: hs
              }), ms.push({
                x1: Bs,
                y1: Ts,
                x2: Hs,
                y2: Ts
              })
            }
            return us.createElement(cs.d, os({
              className: "recharts-errorBar",
              key: "bar-".concat(ms.map((function(ss) {
                return "".concat(ss.x1, "-").concat(ss.x2, "-").concat(ss.y1, "-").concat(ss.y2)
              })))
            }, ls), ms.map((function(ss) {
              return us.createElement("line", os({}, ss, {
                key: "line-".concat(ss.x1, "-").concat(ss.x2, "-").concat(ss.y1, "-").concat(ss.y2)
              }))
            })))
          }));
          return us.createElement(cs.d, {
            className: "recharts-errorBars"
          }, Cs)
        }
      }]) && xs(Gs.prototype, bs), Us && xs(Gs, Us), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, bs, Us
    }(us.Component);
    ls(ms, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), ls(ms, "displayName", "ErrorBar")
  },
  8614: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ws
    });
    var us = Gs(67),
      ns = Gs(8344),
      cs = Gs(7547),
      Es = Gs.n(cs),
      Ks = Gs(7718),
      bs = Gs.n(Ks),
      os = Gs(8436),
      Zs = Gs.n(os),
      Us = Gs(7353),
      Ps = Gs(8596),
      xs = Gs(8335),
      qs = Gs(8195),
      ks = Gs(8526),
      Qs = Gs(8443),
      Ms = Gs(7443),
      ls = Gs(7728),
      Cs = Gs(8206),
      ms = Gs(8364),
      gs = ["type", "layout", "connectNulls", "ref"],
      rs = ["key"];

    function Ds(ss) {
      return Ds = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ds(ss)
    }

    function ys(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Fs() {
      return Fs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Fs.apply(this, arguments)
    }

    function zs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Os(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? zs(Object(Gs), !0).forEach((function(ws) {
          ts(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : zs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Is(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return es(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return es(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return es(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function es(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function Bs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Rs(us.key), us)
      }
    }

    function Hs(ss, ws, Gs) {
      return ws = hs(ws),
        function(ss, ws) {
          if (ws && ("object" === Ds(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ts() ? Reflect.construct(ws, Gs || [], hs(ss).constructor) : ws.apply(ss, Gs))
    }

    function Ts() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ts = function() {
        return !!ss
      })()
    }

    function hs(ss) {
      return hs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, hs(ss)
    }

    function Ss(ss, ws) {
      return Ss = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Ss(ss, ws)
    }

    function ts(ss, ws, Gs) {
      return (ws = Rs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Rs(ss) {
      var ws = function(ss, ws) {
        if ("object" != Ds(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Ds(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ds(ws) ? ws : ws + ""
    }
    var Ws = function(ss) {
      function ws() {
        var ss;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws);
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        return ts(ss = Hs(this, ws, [].concat(us)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), ts(ss, "generateSimpleStrokeDasharray", (function(ss, ws) {
          return "".concat(ws, "px ").concat(ss - ws, "px")
        })), ts(ss, "getStrokeDasharray", (function(Gs, us, ns) {
          var cs = ns.reduce((function(ss, ws) {
            return ss + ws
          }));
          if (!cs) return ss.generateSimpleStrokeDasharray(us, Gs);
          for (var Es = Math.floor(Gs / cs), Ks = Gs % cs, bs = us - Gs, os = [], Zs = 0, Us = 0; Zs < ns.length; Us += ns[Zs], ++Zs)
            if (Us + ns[Zs] > Ks) {
              os = [].concat(Is(ns.slice(0, Zs)), [Ks - Us]);
              break
            } var Ps = os.length % 2 === 0 ? [0, bs] : [bs];
          return [].concat(Is(ws.repeat(ns, Es)), Is(os), Ps).map((function(ss) {
            return "".concat(ss, "px")
          })).join(", ")
        })), ts(ss, "id", (0, Ms.I)("recharts-line-")), ts(ss, "pathRef", (function(ws) {
          ss.mainCurve = ws
        })), ts(ss, "handleAnimationEnd", (function() {
          ss.setState({
            isAnimationFinished: !0
          }), ss.props.onAnimationEnd && ss.props.onAnimationEnd()
        })), ts(ss, "handleAnimationStart", (function() {
          ss.setState({
            isAnimationFinished: !1
          }), ss.props.onAnimationStart && ss.props.onAnimationStart()
        })), ss
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Ss(ss, ws)
      }(ws, ss), Gs = ws, cs = [{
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
          } catch (ws) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ss, ws) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Gs = this.props,
            ns = Gs.points,
            cs = Gs.xAxis,
            Es = Gs.yAxis,
            Ks = Gs.layout,
            bs = Gs.children,
            os = (0, ls.e)(bs, Qs.b);
          if (!os) return null;
          var Zs = function(ss, ws) {
              return {
                x: ss.x,
                y: ss.y,
                value: ss.value,
                errorVal: (0, ms.fb)(ss.payload, ws)
              }
            },
            Us = {
              clipPath: ss ? "url(#clipPath-".concat(ws, ")") : null
            };
          return us.createElement(qs.d, Us, os.map((function(ss) {
            return us.cloneElement(ss, {
              key: "bar-".concat(ss.props.dataKey),
              data: ns,
              xAxis: cs,
              yAxis: Es,
              layout: Ks,
              dataPointFormatter: Zs
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ss, Gs, ns) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var cs = this.props,
            Es = cs.dot,
            Ks = cs.points,
            bs = cs.dataKey,
            os = (0, ls.c)(this.props, !1),
            Zs = (0, ls.c)(Es, !0),
            Us = Ks.map((function(ss, Gs) {
              var us = Os(Os(Os({
                key: "dot-".concat(Gs),
                r: 3
              }, os), Zs), {}, {
                index: Gs,
                cx: ss.x,
                cy: ss.y,
                value: ss.value,
                dataKey: bs,
                payload: ss.payload,
                points: Ks
              });
              return ws.renderDotItem(Es, us)
            })),
            Ps = {
              clipPath: ss ? "url(#clipPath-".concat(Gs ? "" : "dots-").concat(ns, ")") : null
            };
          return us.createElement(qs.d, Fs({
            className: "recharts-line-dots",
            key: "dots"
          }, Ps), Us)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ss, ws, Gs, ns) {
          var cs = this.props,
            Es = cs.type,
            Ks = cs.layout,
            bs = cs.connectNulls,
            os = (cs.ref, ys(cs, gs)),
            Zs = Os(Os(Os({}, (0, ls.c)(os, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: ws ? "url(#clipPath-".concat(Gs, ")") : null,
              points: ss
            }, ns), {}, {
              type: Es,
              layout: Ks,
              connectNulls: bs
            });
          return us.createElement(Ps.b, Fs({}, Zs, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ss, ws) {
          var Gs = this,
            cs = this.props,
            Es = cs.points,
            Ks = cs.strokeDasharray,
            bs = cs.isAnimationActive,
            os = cs.animationBegin,
            Zs = cs.animationDuration,
            Us = cs.animationEasing,
            Ps = cs.animationId,
            xs = cs.animateNewValues,
            qs = cs.width,
            ks = cs.height,
            Qs = this.state,
            ls = Qs.prevPoints,
            Cs = Qs.totalLength;
          return us.createElement(ns.b, {
            Io: os,
            duration: Zs,
            isActive: bs,
            easing: Us,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(Ps),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(us) {
            var ns = us.t;
            if (ls) {
              var cs = ls.length / Es.length,
                bs = Es.map((function(ss, ws) {
                  var Gs = Math.floor(ws * cs);
                  if (ls[Gs]) {
                    var us = ls[Gs],
                      Es = (0, Ms.s)(us.x, ss.x),
                      Ks = (0, Ms.s)(us.y, ss.y);
                    return Os(Os({}, ss), {}, {
                      x: Es(ns),
                      y: Ks(ns)
                    })
                  }
                  if (xs) {
                    var bs = (0, Ms.s)(2 * qs, ss.x),
                      os = (0, Ms.s)(ks / 2, ss.y);
                    return Os(Os({}, ss), {}, {
                      x: bs(ns),
                      y: os(ns)
                    })
                  }
                  return Os(Os({}, ss), {}, {
                    x: ss.x,
                    y: ss.y
                  })
                }));
              return Gs.renderCurveStatically(bs, ss, ws)
            }
            var os, Zs = (0, Ms.s)(0, Cs)(ns);
            if (Ks) {
              var Us = "".concat(Ks).split(/[,\s]+/gim).map((function(ss) {
                return parseFloat(ss)
              }));
              os = Gs.getStrokeDasharray(Zs, Cs, Us)
            } else os = Gs.generateSimpleStrokeDasharray(Cs, Zs);
            return Gs.renderCurveStatically(Es, ss, ws, {
              strokeDasharray: os
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ss, ws) {
          var Gs = this.props,
            us = Gs.points,
            ns = Gs.isAnimationActive,
            cs = this.state,
            Es = cs.prevPoints,
            Ks = cs.totalLength;
          return ns && us && us.length && (!Es && Ks > 0 || !Zs()(Es, us)) ? this.renderCurveWithAnimation(ss, ws) : this.renderCurveStatically(us, ss, ws)
        }
      }, {
        key: "render",
        value: function() {
          var ss, ws = this.props,
            Gs = ws.hide,
            ns = ws.dot,
            cs = ws.points,
            Es = ws.className,
            Ks = ws.xAxis,
            os = ws.yAxis,
            Zs = ws.top,
            Ps = ws.left,
            xs = ws.width,
            Qs = ws.height,
            Ms = ws.isAnimationActive,
            Cs = ws.id;
          if (Gs || !cs || !cs.length) return null;
          var ms = this.state.isAnimationFinished,
            gs = 1 === cs.length,
            rs = (0, Us.b)("recharts-line", Es),
            Ds = Ks && Ks.allowDataOverflow,
            ys = os && os.allowDataOverflow,
            Fs = Ds || ys,
            zs = bs()(Cs) ? this.id : Cs,
            Os = null !== (ss = (0, ls.c)(ns, !1)) && void 0 !== ss ? ss : {
              r: 3,
              strokeWidth: 2
            },
            Is = Os.r,
            es = void 0 === Is ? 3 : Is,
            Bs = Os.strokeWidth,
            Hs = void 0 === Bs ? 2 : Bs,
            Ts = ((0, ls.p)(ns) ? ns : {}).clipDot,
            hs = void 0 === Ts || Ts,
            Ss = 2 * es + Hs;
          return us.createElement(qs.d, {
            className: rs
          }, Ds || ys ? us.createElement("defs", null, us.createElement("clipPath", {
            id: "clipPath-".concat(zs)
          }, us.createElement("rect", {
            x: Ds ? Ps : Ps - xs / 2,
            y: ys ? Zs : Zs - Qs / 2,
            width: Ds ? xs : 2 * xs,
            height: ys ? Qs : 2 * Qs
          })), !hs && us.createElement("clipPath", {
            id: "clipPath-dots-".concat(zs)
          }, us.createElement("rect", {
            x: Ps - Ss / 2,
            y: Zs - Ss / 2,
            width: xs + Ss,
            height: Qs + Ss
          }))) : null, !gs && this.renderCurve(Fs, zs), this.renderErrorBar(Fs, zs), (gs || ns) && this.renderDots(Fs, hs, zs), (!Ms || ms) && ks.d.renderCallByParent(this.props, cs))
        }
      }], Ks = [{
        key: "getDerivedStateFromProps",
        value: function(ss, ws) {
          return ss.animationId !== ws.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            prevPoints: ws.curPoints
          } : ss.points !== ws.curPoints ? {
            curPoints: ss.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ss, ws) {
          for (var Gs = ss.length % 2 !== 0 ? [].concat(Is(ss), [0]) : ss, us = [], ns = 0; ns < ws; ++ns) us = [].concat(Is(us), Is(Gs));
          return us
        }
      }, {
        key: "renderDotItem",
        value: function(ss, ws) {
          var Gs;
          if (us.isValidElement(ss)) Gs = us.cloneElement(ss, ws);
          else if (Es()(ss)) Gs = ss(ws);
          else {
            var ns = ws.key,
              cs = ys(ws, rs),
              Ks = (0, Us.b)("recharts-line-dot", "boolean" !== typeof ss ? ss.className : "");
            Gs = us.createElement(xs.d, Fs({
              key: ns
            }, cs, {
              className: Ks
            }))
          }
          return Gs
        }
      }], cs && Bs(Gs.prototype, cs), Ks && Bs(Gs, Ks), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, cs, Ks
    }(us.PureComponent);
    ts(Ws, "displayName", "Line"), ts(Ws, "defaultProps", {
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
      isAnimationActive: !Cs.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), ts(Ws, "getComposedData", (function(ss) {
      var ws = ss.props,
        Gs = ss.xAxis,
        us = ss.yAxis,
        ns = ss.xAxisTicks,
        cs = ss.yAxisTicks,
        Es = ss.dataKey,
        Ks = ss.bandSize,
        os = ss.displayedData,
        Zs = ss.offset,
        Us = ws.layout;
      return Os({
        points: os.map((function(ss, ws) {
          var os = (0, ms.fb)(ss, Es);
          return "horizontal" === Us ? {
            x: (0, ms.I)({
              axis: Gs,
              ticks: ns,
              bandSize: Ks,
              entry: ss,
              index: ws
            }),
            y: bs()(os) ? null : us.scale(os),
            value: os,
            payload: ss
          } : {
            x: bs()(os) ? null : Gs.scale(os),
            y: (0, ms.I)({
              axis: us,
              ticks: cs,
              bandSize: Ks,
              entry: ss,
              index: ws
            }),
            value: os,
            payload: ss
          }
        })),
        layout: Us
      }, Zs)
    }))
  },
  8562: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Hs
    });
    var us = Gs(67),
      ns = Gs(7547),
      cs = Gs.n(ns),
      Es = Gs(8568),
      Ks = Gs.n(Es),
      bs = Gs(7353),
      os = Gs(8195),
      Zs = Gs(8465),
      Us = Gs(8476),
      Ps = Gs(7443),
      xs = Gs(8478),
      qs = Gs(7723),
      ks = Gs(7728),
      Qs = Gs(8580);

    function Ms(ss) {
      return Ms = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ms(ss)
    }

    function ls(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, zs(us.key), us)
      }
    }

    function Cs(ss, ws, Gs) {
      return ws = gs(ws),
        function(ss, ws) {
          if (ws && ("object" === Ms(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, ms() ? Reflect.construct(ws, Gs || [], gs(ss).constructor) : ws.apply(ss, Gs))
    }

    function ms() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (ms = function() {
        return !!ss
      })()
    }

    function gs(ss) {
      return gs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, gs(ss)
    }

    function rs(ss, ws) {
      return rs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, rs(ss, ws)
    }

    function Ds(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function ys(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ds(Object(Gs), !0).forEach((function(ws) {
          Fs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ds(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Fs(ss, ws, Gs) {
      return (ws = zs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function zs(ss) {
      var ws = function(ss, ws) {
        if ("object" != Ms(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Ms(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ms(ws) ? ws : ws + ""
    }

    function Os(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return Is(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return Is(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Is(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function es() {
      return es = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, es.apply(this, arguments)
    }

    function Bs(ss) {
      var ws = ss.x,
        Gs = ss.y,
        ns = ss.segment,
        Es = ss.xAxisId,
        Ms = ss.yAxisId,
        ls = ss.shape,
        Cs = ss.className,
        ms = ss.alwaysShow,
        gs = (0, Qs.i)(),
        rs = (0, Qs.p)(Es),
        Ds = (0, Qs.q)(Ms),
        Fs = (0, Qs.n)();
      if (!gs || !Fs) return null;
      (0, qs.b)(void 0 === ms, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var zs = function(ss, ws, Gs, us, ns, cs, Es, bs, os) {
        var Zs = ns.x,
          Ps = ns.y,
          xs = ns.width,
          qs = ns.height;
        if (Gs) {
          var ks = os.y,
            Qs = ss.y.apply(ks, {
              position: cs
            });
          if ((0, Us.c)(os, "discard") && !ss.y.isInRange(Qs)) return null;
          var Ms = [{
            x: Zs + xs,
            y: Qs
          }, {
            x: Zs,
            y: Qs
          }];
          return "left" === bs ? Ms.reverse() : Ms
        }
        if (ws) {
          var ls = os.x,
            Cs = ss.x.apply(ls, {
              position: cs
            });
          if ((0, Us.c)(os, "discard") && !ss.x.isInRange(Cs)) return null;
          var ms = [{
            x: Cs,
            y: Ps + qs
          }, {
            x: Cs,
            y: Ps
          }];
          return "top" === Es ? ms.reverse() : ms
        }
        if (us) {
          var gs = os.segment.map((function(ws) {
            return ss.apply(ws, {
              position: cs
            })
          }));
          return (0, Us.c)(os, "discard") && Ks()(gs, (function(ws) {
            return !ss.isInRange(ws)
          })) ? null : gs
        }
        return null
      }((0, xs.d)({
        x: rs.scale,
        y: Ds.scale
      }), (0, Ps.x)(ws), (0, Ps.x)(Gs), ns && 2 === ns.length, Fs, ss.position, rs.orientation, Ds.orientation, ss);
      if (!zs) return null;
      var Is = Os(zs, 2),
        Bs = Is[0],
        Hs = Bs.x,
        Ts = Bs.y,
        hs = Is[1],
        Ss = hs.x,
        ts = hs.y,
        Rs = ys(ys({
          clipPath: (0, Us.c)(ss, "hidden") ? "url(#".concat(gs, ")") : void 0
        }, (0, ks.c)(ss, !0)), {}, {
          x1: Hs,
          y1: Ts,
          x2: Ss,
          y2: ts
        });
      return us.createElement(os.d, {
        className: (0, bs.b)("recharts-reference-line", Cs)
      }, function(ss, ws) {
        return us.isValidElement(ss) ? us.cloneElement(ss, ws) : cs()(ss) ? ss(ws) : us.createElement("line", es({}, ws, {
          className: "recharts-reference-line-line"
        }))
      }(ls, Rs), Zs.c.renderCallByParent(ss, (0, xs.o)({
        x1: Hs,
        y1: Ts,
        x2: Ss,
        y2: ts
      })))
    }
    var Hs = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), Cs(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && rs(ss, ws)
      }(ws, ss), Gs = ws, (ns = [{
        key: "render",
        value: function() {
          return us.createElement(Bs, this.props)
        }
      }]) && ls(Gs.prototype, ns), cs && ls(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.Component);
    Fs(Hs, "displayName", "ReferenceLine"), Fs(Hs, "defaultProps", {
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
  8619: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ls
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(8580),
      Es = Gs(8623),
      Ks = Gs(8364);

    function bs(ss) {
      return bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, bs(ss)
    }

    function os(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ks(us.key), us)
      }
    }

    function Zs(ss, ws, Gs) {
      return ws = Ps(ws),
        function(ss, ws) {
          if (ws && ("object" === bs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Us() ? Reflect.construct(ws, Gs || [], Ps(ss).constructor) : ws.apply(ss, Gs))
    }

    function Us() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Us = function() {
        return !!ss
      })()
    }

    function Ps(ss) {
      return Ps = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ps(ss)
    }

    function xs(ss, ws) {
      return xs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, xs(ss, ws)
    }

    function qs(ss, ws, Gs) {
      return (ws = ks(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ks(ss) {
      var ws = function(ss, ws) {
        if ("object" != bs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != bs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == bs(ws) ? ws : ws + ""
    }

    function Qs() {
      return Qs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Qs.apply(this, arguments)
    }

    function Ms(ss) {
      var ws = ss.xAxisId,
        Gs = (0, cs.g)(),
        bs = (0, cs.d)(),
        os = (0, cs.p)(ws);
      return null == os ? null : us.createElement(Es.c, Qs({}, os, {
        className: (0, ns.b)("recharts-".concat(os.axisType, " ").concat(os.axisType), os.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Gs,
          height: bs
        },
        ticksGenerator: function(ss) {
          return (0, Ks.bb)(ss, !0)
        }
      }))
    }
    var ls = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), Zs(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && xs(ss, ws)
      }(ws, ss), Gs = ws, (ns = [{
        key: "render",
        value: function() {
          return us.createElement(Ms, this.props)
        }
      }]) && os(Gs.prototype, ns), cs && os(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.Component);
    qs(ls, "displayName", "XAxis"), qs(ls, "defaultProps", {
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
  8630: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ls
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(8580),
      Es = Gs(8623),
      Ks = Gs(8364);

    function bs(ss) {
      return bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, bs(ss)
    }

    function os(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ks(us.key), us)
      }
    }

    function Zs(ss, ws, Gs) {
      return ws = Ps(ws),
        function(ss, ws) {
          if (ws && ("object" === bs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Us() ? Reflect.construct(ws, Gs || [], Ps(ss).constructor) : ws.apply(ss, Gs))
    }

    function Us() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Us = function() {
        return !!ss
      })()
    }

    function Ps(ss) {
      return Ps = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ps(ss)
    }

    function xs(ss, ws) {
      return xs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, xs(ss, ws)
    }

    function qs(ss, ws, Gs) {
      return (ws = ks(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ks(ss) {
      var ws = function(ss, ws) {
        if ("object" != bs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != bs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == bs(ws) ? ws : ws + ""
    }

    function Qs() {
      return Qs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Qs.apply(this, arguments)
    }
    var Ms = function(ss) {
        var ws = ss.yAxisId,
          Gs = (0, cs.g)(),
          bs = (0, cs.d)(),
          os = (0, cs.q)(ws);
        return null == os ? null : us.createElement(Es.c, Qs({}, os, {
          className: (0, ns.b)("recharts-".concat(os.axisType, " ").concat(os.axisType), os.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Gs,
            height: bs
          },
          ticksGenerator: function(ss) {
            return (0, Ks.bb)(ss, !0)
          }
        }))
      },
      ls = function(ss) {
        function ws() {
          return function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ws), Zs(this, ws, arguments)
        }
        return function(ss, ws) {
          if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(ws && ws.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ws && xs(ss, ws)
        }(ws, ss), Gs = ws, (ns = [{
          key: "render",
          value: function() {
            return us.createElement(Ms, this.props)
          }
        }]) && os(Gs.prototype, ns), cs && os(Gs, cs), Object.defineProperty(Gs, "prototype", {
          writable: !1
        }), Gs;
        var Gs, ns, cs
      }(us.Component);
    qs(ls, "displayName", "YAxis"), qs(ls, "defaultProps", {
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
  8625: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks
    });
    var us = Gs(7547),
      ns = Gs.n(us),
      cs = Gs(7443),
      Es = Gs(8358),
      Ks = Gs(8206),
      bs = Gs(8478);

    function os(ss, ws, Gs) {
      if (ws < 1) return [];
      if (1 === ws && void 0 === Gs) return ss;
      for (var us = [], ns = 0; ns < ss.length; ns += ws) {
        if (void 0 !== Gs && !0 !== Gs(ss[ns])) return;
        us.push(ss[ns])
      }
      return us
    }

    function Zs(ss, ws, Gs, us, ns) {
      if (ss * ws < ss * us || ss * ws > ss * ns) return !1;
      var cs = Gs();
      return ss * (ws - ss * cs / 2 - us) >= 0 && ss * (ws + ss * cs / 2 - ns) <= 0
    }

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Ps(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function xs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ps(Object(Gs), !0).forEach((function(ws) {
          qs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ps(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function qs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Us(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Us(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Us(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ks(ss, ws, Gs) {
      var us = ss.vo,
        Us = ss.ticks,
        Ps = ss.viewBox,
        qs = ss.minTickGap,
        ks = ss.orientation,
        Qs = ss.interval,
        Ms = ss.tickFormatter,
        ls = ss.unit,
        Cs = ss.angle;
      if (!Us || !Us.length || !us) return [];
      if ((0, cs.z)(Qs) || Ks.d.isSsr) return function(ss, ws) {
        return os(ss, ws + 1)
      }(Us, "number" === typeof Qs && (0, cs.z)(Qs) ? Qs : 0);
      var ms = [],
        gs = "top" === ks || "bottom" === ks ? "width" : "height",
        rs = ls && "width" === gs ? (0, Es.h)(ls, {
          fontSize: ws,
          letterSpacing: Gs
        }) : {
          width: 0,
          height: 0
        },
        Ds = function(ss, us) {
          var cs = ns()(Ms) ? Ms(ss.value, us) : ss.value;
          return "width" === gs ? function(ss, ws, Gs) {
            var us = {
              width: ss.width + ws.width,
              height: ss.height + ws.height
            };
            return (0, bs.k)(us, Gs)
          }((0, Es.h)(cs, {
            fontSize: ws,
            letterSpacing: Gs
          }), rs, Cs) : (0, Es.h)(cs, {
            fontSize: ws,
            letterSpacing: Gs
          })[gs]
        },
        ys = Us.length >= 2 ? (0, cs.E)(Us[1].coordinate - Us[0].coordinate) : 1,
        Fs = function(ss, ws, Gs) {
          var us = "width" === Gs,
            ns = ss.x,
            cs = ss.y,
            Es = ss.width,
            Ks = ss.height;
          return 1 === ws ? {
            start: us ? ns : cs,
            end: us ? ns + Es : cs + Ks
          } : {
            start: us ? ns + Es : cs + Ks,
            end: us ? ns : cs
          }
        }(Ps, ys, gs);
      return "equidistantPreserveStart" === Qs ? function(ss, ws, Gs, us, ns) {
        for (var cs, Es = (us || []).slice(), Ks = ws.start, bs = ws.end, Us = 0, Ps = 1, xs = Ks, qs = function() {
            var ws = null === us || void 0 === us ? void 0 : us[Us];
            if (void 0 === ws) return {
              v: os(us, Ps)
            };
            var cs, Es = Us,
              qs = function() {
                return void 0 === cs && (cs = Gs(ws, Es)), cs
              },
              ks = ws.coordinate,
              Qs = 0 === Us || Zs(ss, ks, qs, xs, bs);
            Qs || (Us = 0, xs = Ks, Ps += 1), Qs && (xs = ks + ss * (qs() / 2 + ns), Us += Ps)
          }; Ps <= Es.length;)
          if (cs = qs()) return cs.v;
        return []
      }(ys, Fs, Ds, Us, qs) : (ms = "preserveStart" === Qs || "preserveStartEnd" === Qs ? function(ss, ws, Gs, us, ns, cs) {
        var Es = (us || []).slice(),
          Ks = Es.length,
          bs = ws.start,
          os = ws.end;
        if (cs) {
          var Us = us[Ks - 1],
            Ps = Gs(Us, Ks - 1),
            qs = ss * (Us.coordinate + ss * Ps / 2 - os);
          Es[Ks - 1] = Us = xs(xs({}, Us), {}, {
            tickCoord: qs > 0 ? Us.coordinate - qs * ss : Us.coordinate
          }), Zs(ss, Us.tickCoord, (function() {
            return Ps
          }), bs, os) && (os = Us.tickCoord - ss * (Ps / 2 + ns), Es[Ks - 1] = xs(xs({}, Us), {}, {
            isShow: !0
          }))
        }
        for (var ks = cs ? Ks - 1 : Ks, Qs = function(ws) {
            var us, cs = Es[ws],
              Ks = function() {
                return void 0 === us && (us = Gs(cs, ws)), us
              };
            if (0 === ws) {
              var Us = ss * (cs.coordinate - ss * Ks() / 2 - bs);
              Es[ws] = cs = xs(xs({}, cs), {}, {
                tickCoord: Us < 0 ? cs.coordinate - Us * ss : cs.coordinate
              })
            } else Es[ws] = cs = xs(xs({}, cs), {}, {
              tickCoord: cs.coordinate
            });
            Zs(ss, cs.tickCoord, Ks, bs, os) && (bs = cs.tickCoord + ss * (Ks() / 2 + ns), Es[ws] = xs(xs({}, cs), {}, {
              isShow: !0
            }))
          }, Ms = 0; Ms < ks; Ms++) Qs(Ms);
        return Es
      }(ys, Fs, Ds, Us, qs, "preserveStartEnd" === Qs) : function(ss, ws, Gs, us, ns) {
        for (var cs = (us || []).slice(), Es = cs.length, Ks = ws.start, bs = ws.end, os = function(ws) {
            var us, os = cs[ws],
              Us = function() {
                return void 0 === us && (us = Gs(os, ws)), us
              };
            if (ws === Es - 1) {
              var Ps = ss * (os.coordinate + ss * Us() / 2 - bs);
              cs[ws] = os = xs(xs({}, os), {}, {
                tickCoord: Ps > 0 ? os.coordinate - Ps * ss : os.coordinate
              })
            } else cs[ws] = os = xs(xs({}, os), {}, {
              tickCoord: os.coordinate
            });
            Zs(ss, os.tickCoord, Us, Ks, bs) && (bs = os.tickCoord - ss * (Us() / 2 + ns), cs[ws] = xs(xs({}, os), {}, {
              isShow: !0
            }))
          }, Us = Es - 1; Us >= 0; Us--) os(Us);
        return cs
      }(ys, Fs, Ds, Us, qs), ms.filter((function(ss) {
        return ss.isShow
      })))
    }
  },
  8642: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(7748),
      ns = Gs(8512),
      cs = Gs(8619),
      Es = Gs(8630),
      Ks = Gs(8478),
      bs = (0, us.e)({
        chartName: "BarChart",
        GraphicalChild: ns.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: cs.e
        }, {
          axisType: "yAxis",
          AxisComp: Es.b
        }],
        formatAxisMap: Ks.h
      })
  },
  7746: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Jw
    });
    var us = Gs(7748),
      ns = Gs(8605),
      cs = Gs(8512),
      Es = Gs(8614),
      Ks = Gs(67),
      bs = Gs(8344),
      os = Gs(7718),
      Zs = Gs.n(os),
      Us = Gs(8436),
      Ps = Gs.n(Us),
      xs = Gs(7547),
      qs = Gs.n(xs),
      ks = Gs(7353),
      Qs = Gs(8195),
      Ms = Gs(8526),
      ls = Gs(7728),
      Cs = Gs(8206);

    function ms(ss) {
      return ms = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ms(ss)
    }

    function gs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Os(us.key), us)
      }
    }

    function rs(ss, ws, Gs) {
      return ws = ys(ws),
        function(ss, ws) {
          if (ws && ("object" === ms(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Ds() ? Reflect.construct(ws, Gs || [], ys(ss).constructor) : ws.apply(ss, Gs))
    }

    function Ds() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Ds = function() {
        return !!ss
      })()
    }

    function ys(ss) {
      return ys = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ys(ss)
    }

    function Fs(ss, ws) {
      return Fs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Fs(ss, ws)
    }

    function zs(ss, ws, Gs) {
      return (ws = Os(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Os(ss) {
      var ws = function(ss, ws) {
        if ("object" != ms(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != ms(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == ms(ws) ? ws : ws + ""
    }
    var Is = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), rs(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Fs(ss, ws)
      }(ws, ss), Gs = ws, (us = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && gs(Gs.prototype, us), ns && gs(Gs, ns), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, us, ns
    }(Ks.Component);
    zs(Is, "displayName", "ZAxis"), zs(Is, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var es = Gs(8596),
      Bs = Gs(8443),
      Hs = Gs(8518),
      Ts = Gs(7443),
      hs = Gs(8364),
      Ss = Gs(7741),
      ts = Gs(8270),
      Rs = Gs(8535),
      Ws = ["option", "isActive"];

    function Vs() {
      return Vs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Vs.apply(this, arguments)
    }

    function Ls(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function ps(ss) {
      var ws = ss.option,
        Gs = ss.isActive,
        us = Ls(ss, Ws);
      return "string" === typeof ws ? Ks.createElement(Rs.d, Vs({
        option: Ks.createElement(ts.e, Vs({
          type: ws
        }, us)),
        isActive: Gs,
        shapeType: "symbols"
      }, us)) : Ks.createElement(Rs.d, Vs({
        option: ws,
        isActive: Gs,
        shapeType: "symbols"
      }, us))
    }

    function vs(ss) {
      return vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, vs(ss)
    }

    function Ys() {
      return Ys = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ys.apply(this, arguments)
    }

    function as(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function fs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? as(Object(Gs), !0).forEach((function(ws) {
          sw(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : as(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ns(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ww(us.key), us)
      }
    }

    function Xs(ss, ws, Gs) {
      return ws = ds(ws),
        function(ss, ws) {
          if (ws && ("object" === vs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, As() ? Reflect.construct(ws, Gs || [], ds(ss).constructor) : ws.apply(ss, Gs))
    }

    function As() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (As = function() {
        return !!ss
      })()
    }

    function ds(ss) {
      return ds = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ds(ss)
    }

    function is(ss, ws) {
      return is = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, is(ss, ws)
    }

    function sw(ss, ws, Gs) {
      return (ws = ww(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ww(ss) {
      var ws = function(ss, ws) {
        if ("object" != vs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != vs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == vs(ws) ? ws : ws + ""
    }
    var Gw = function(ss) {
      function ws() {
        var ss;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws);
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        return sw(ss = Xs(this, ws, [].concat(us)), "state", {
          isAnimationFinished: !1
        }), sw(ss, "handleAnimationEnd", (function() {
          ss.setState({
            isAnimationFinished: !0
          })
        })), sw(ss, "handleAnimationStart", (function() {
          ss.setState({
            isAnimationFinished: !1
          })
        })), sw(ss, "id", (0, Ts.I)("recharts-scatter-")), ss
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && is(ss, ws)
      }(ws, ss), Gs = ws, us = [{
        key: "renderSymbolsStatically",
        value: function(ss) {
          var ws = this,
            Gs = this.props,
            us = Gs.shape,
            ns = Gs.activeShape,
            cs = Gs.activeIndex,
            Es = (0, ls.c)(this.props, !1);
          return ss.map((function(ss, Gs) {
            var bs = cs === Gs,
              os = bs ? ns : us,
              Zs = fs(fs({}, Es), ss);
            return Ks.createElement(Qs.d, Ys({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ss || void 0 === ss ? void 0 : ss.cx, "-").concat(null === ss || void 0 === ss ? void 0 : ss.cy, "-").concat(null === ss || void 0 === ss ? void 0 : ss.size, "-").concat(Gs)
            }, (0, Ss.m)(ws.props, ss, Gs), {
              role: "img"
            }), Ks.createElement(ps, Ys({
              option: os,
              isActive: bs,
              key: "symbol-".concat(Gs)
            }, Zs)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.points,
            us = ws.isAnimationActive,
            ns = ws.animationBegin,
            cs = ws.animationDuration,
            Es = ws.animationEasing,
            os = ws.animationId,
            Zs = this.state.prevPoints;
          return Ks.createElement(bs.b, {
            Io: ns,
            duration: cs,
            isActive: us,
            easing: Es,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(os),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ws) {
            var us = ws.t,
              ns = Gs.map((function(ss, ws) {
                var Gs = Zs && Zs[ws];
                if (Gs) {
                  var ns = (0, Ts.s)(Gs.cx, ss.cx),
                    cs = (0, Ts.s)(Gs.cy, ss.cy),
                    Es = (0, Ts.s)(Gs.size, ss.size);
                  return fs(fs({}, ss), {}, {
                    cx: ns(us),
                    cy: cs(us),
                    size: Es(us)
                  })
                }
                var Ks = (0, Ts.s)(0, ss.size);
                return fs(fs({}, ss), {}, {
                  size: Ks(us)
                })
              }));
            return Ks.createElement(Qs.d, null, ss.renderSymbolsStatically(ns))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ss = this.props,
            ws = ss.points,
            Gs = ss.isAnimationActive,
            us = this.state.prevPoints;
          return !(Gs && ws && ws.length) || us && Ps()(us, ws) ? this.renderSymbolsStatically(ws) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ss = this.props,
            ws = ss.points,
            Gs = ss.xAxis,
            us = ss.yAxis,
            ns = ss.children,
            cs = (0, ls.e)(ns, Bs.b);
          return cs ? cs.map((function(ss, ns) {
            var cs = ss.props,
              Es = cs.direction,
              bs = cs.dataKey;
            return Ks.cloneElement(ss, {
              key: "".concat(Es, "-").concat(bs, "-").concat(ws[ns]),
              data: ws,
              xAxis: Gs,
              yAxis: us,
              layout: "x" === Es ? "vertical" : "horizontal",
              dataPointFormatter: function(ss, ws) {
                return {
                  x: ss.cx,
                  y: ss.cy,
                  value: "x" === Es ? +ss.node.x : +ss.node.y,
                  errorVal: (0, hs.fb)(ss, ws)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ss, ws, Gs = this.props,
            us = Gs.points,
            ns = Gs.line,
            cs = Gs.lineType,
            Es = Gs.lineJointType,
            bs = (0, ls.c)(this.props, !1),
            os = (0, ls.c)(ns, !1);
          if ("joint" === cs) ss = us.map((function(ss) {
            return {
              x: ss.cx,
              y: ss.cy
            }
          }));
          else if ("fitting" === cs) {
            var Zs = (0, Ts.k)(us),
              Us = Zs.xmin,
              Ps = Zs.xmax,
              xs = Zs.a,
              ks = Zs.b,
              Ms = function(ss) {
                return xs * ss + ks
              };
            ss = [{
              x: Us,
              y: Ms(Us)
            }, {
              x: Ps,
              y: Ms(Ps)
            }]
          }
          var Cs = fs(fs(fs({}, bs), {}, {
            fill: "none",
            stroke: bs && bs.fill
          }, os), {}, {
            points: ss
          });
          return ws = Ks.isValidElement(ns) ? Ks.cloneElement(ns, Cs) : qs()(ns) ? ns(Cs) : Ks.createElement(es.b, Ys({}, Cs, {
            type: Es
          })), Ks.createElement(Qs.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, ws)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this.props,
            ws = ss.hide,
            Gs = ss.points,
            us = ss.line,
            ns = ss.className,
            cs = ss.xAxis,
            Es = ss.yAxis,
            bs = ss.left,
            os = ss.top,
            Us = ss.width,
            Ps = ss.height,
            xs = ss.id,
            qs = ss.isAnimationActive;
          if (ws || !Gs || !Gs.length) return null;
          var ls = this.state.isAnimationFinished,
            Cs = (0, ks.b)("recharts-scatter", ns),
            ms = cs && cs.allowDataOverflow,
            gs = Es && Es.allowDataOverflow,
            rs = ms || gs,
            Ds = Zs()(xs) ? this.id : xs;
          return Ks.createElement(Qs.d, {
            className: Cs,
            clipPath: rs ? "url(#clipPath-".concat(Ds, ")") : null
          }, ms || gs ? Ks.createElement("defs", null, Ks.createElement("clipPath", {
            id: "clipPath-".concat(Ds)
          }, Ks.createElement("rect", {
            x: ms ? bs : bs - Us / 2,
            y: gs ? os : os - Ps / 2,
            width: ms ? Us : 2 * Us,
            height: gs ? Ps : 2 * Ps
          }))) : null, us && this.renderLine(), this.renderErrorBar(), Ks.createElement(Qs.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!qs || ls) && Ms.d.renderCallByParent(this.props, Gs))
        }
      }], ns = [{
        key: "getDerivedStateFromProps",
        value: function(ss, ws) {
          return ss.animationId !== ws.prevAnimationId ? {
            prevAnimationId: ss.animationId,
            curPoints: ss.points,
            prevPoints: ws.curPoints
          } : ss.points !== ws.curPoints ? {
            curPoints: ss.points
          } : null
        }
      }], us && Ns(Gs.prototype, us), ns && Ns(Gs, ns), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, us, ns
    }(Ks.PureComponent);
    sw(Gw, "displayName", "Scatter"), sw(Gw, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Cs.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), sw(Gw, "getComposedData", (function(ss) {
      var ws = ss.xAxis,
        Gs = ss.yAxis,
        us = ss.zAxis,
        ns = ss.item,
        cs = ss.displayedData,
        Es = ss.xAxisTicks,
        Ks = ss.yAxisTicks,
        bs = ss.offset,
        os = ns.props.tooltipType,
        Us = (0, ls.e)(ns.props.children, Hs.b),
        Ps = Zs()(ws.dataKey) ? ns.props.dataKey : ws.dataKey,
        xs = Zs()(Gs.dataKey) ? ns.props.dataKey : Gs.dataKey,
        qs = us && us.dataKey,
        ks = us ? us.range : Is.defaultProps.range,
        Qs = ks && ks[0],
        Ms = ws.scale.bandwidth ? ws.scale.bandwidth() : 0,
        Cs = Gs.scale.bandwidth ? Gs.scale.bandwidth() : 0,
        ms = cs.map((function(ss, cs) {
          var bs = (0, hs.fb)(ss, Ps),
            ks = (0, hs.fb)(ss, xs),
            ls = !Zs()(qs) && (0, hs.fb)(ss, qs) || "-",
            ms = [{
              name: Zs()(ws.dataKey) ? ns.props.name : ws.name || ws.dataKey,
              unit: ws.unit || "",
              value: bs,
              payload: ss,
              dataKey: Ps,
              type: os
            }, {
              name: Zs()(Gs.dataKey) ? ns.props.name : Gs.name || Gs.dataKey,
              unit: Gs.unit || "",
              value: ks,
              payload: ss,
              dataKey: xs,
              type: os
            }];
          "-" !== ls && ms.push({
            name: us.name || us.dataKey,
            unit: us.unit || "",
            value: ls,
            payload: ss,
            dataKey: qs,
            type: os
          });
          var gs = (0, hs.I)({
              axis: ws,
              ticks: Es,
              bandSize: Ms,
              entry: ss,
              index: cs,
              dataKey: Ps
            }),
            rs = (0, hs.I)({
              axis: Gs,
              ticks: Ks,
              bandSize: Cs,
              entry: ss,
              index: cs,
              dataKey: xs
            }),
            Ds = "-" !== ls ? us.scale(ls) : Qs,
            ys = Math.sqrt(Math.max(Ds, 0) / Math.PI);
          return fs(fs({}, ss), {}, {
            cx: gs,
            cy: rs,
            x: gs - ys,
            y: rs - ys,
            xAxis: ws,
            yAxis: Gs,
            zAxis: us,
            width: 2 * ys,
            height: 2 * ys,
            size: Ds,
            node: {
              x: bs,
              y: ks,
              z: ls
            },
            tooltipPayload: ms,
            tooltipPosition: {
              x: gs,
              y: rs
            },
            payload: ss
          }, Us && Us[cs] && Us[cs].props)
        }));
      return fs({
        points: ms
      }, bs)
    }));
    var uw = Gs(8619),
      nw = Gs(8630),
      Ew = Gs(8478),
      Jw = (0, us.e)({
        chartName: "ComposedChart",
        GraphicalChild: [Es.d, ns.d, cs.d, Gw],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: uw.e
        }, {
          axisType: "yAxis",
          AxisComp: nw.b
        }, {
          axisType: "zAxis",
          AxisComp: Is
        }],
        formatAxisMap: Ew.h
      })
  },
  7748: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => LG
    });
    var us = Gs(67),
      ns = Gs(7718),
      cs = Gs.n(ns),
      Es = Gs(7547),
      Ks = Gs.n(Es),
      bs = Gs(7754),
      os = Gs.n(bs),
      Zs = Gs(7469),
      Us = Gs.n(Zs),
      Ps = Gs(7802),
      xs = Gs.n(Ps),
      qs = Gs(7358),
      ks = Gs.n(qs),
      Qs = Gs(7353),
      Ms = Gs(8186),
      ls = Gs(8192),
      Cs = Gs(8195),
      ms = Gs(8200),
      gs = Gs(8267),
      rs = Gs(8335),
      Ds = Gs(8337),
      ys = Gs(7728),
      Fs = Gs(8371),
      zs = Gs(8352),
      Os = Gs(8364),
      Is = Gs(7443);

    function es(ss) {
      return es = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, es(ss)
    }

    function Bs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Hs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Bs(Object(Gs), !0).forEach((function(ws) {
          Ts(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Bs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ts(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != es(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != es(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == es(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var hs = ["Webkit", "Moz", "O", "ms"];

    function Ss(ss) {
      return Ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ss(ss)
    }

    function ts() {
      return ts = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, ts.apply(this, arguments)
    }

    function Rs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ws(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Rs(Object(Gs), !0).forEach((function(ws) {
          as(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Rs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Vs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, fs(us.key), us)
      }
    }

    function Ls(ss, ws, Gs) {
      return ws = vs(ws),
        function(ss, ws) {
          if (ws && ("object" === Ss(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, ps() ? Reflect.construct(ws, Gs || [], vs(ss).constructor) : ws.apply(ss, Gs))
    }

    function ps() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (ps = function() {
        return !!ss
      })()
    }

    function vs(ss) {
      return vs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, vs(ss)
    }

    function Ys(ss, ws) {
      return Ys = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Ys(ss, ws)
    }

    function as(ss, ws, Gs) {
      return (ws = fs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function fs(ss) {
      var ws = function(ss, ws) {
        if ("object" != Ss(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Ss(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Ss(ws) ? ws : ws + ""
    }
    var Ns = function(ss) {
        return ss.changedTouches && !!ss.changedTouches.length
      },
      Xs = function(ss) {
        function ws(ss) {
          var Gs;
          return function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ws), as(Gs = Ls(this, ws, [ss]), "handleDrag", (function(ss) {
            Gs.leaveTimer && (clearTimeout(Gs.leaveTimer), Gs.leaveTimer = null), Gs.state.isTravellerMoving ? Gs.handleTravellerMove(ss) : Gs.state.isSlideMoving && Gs.handleSlideDrag(ss)
          })), as(Gs, "handleTouchMove", (function(ss) {
            null != ss.changedTouches && ss.changedTouches.length > 0 && Gs.handleDrag(ss.changedTouches[0])
          })), as(Gs, "handleDragEnd", (function() {
            Gs.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ss = Gs.props,
                ws = ss.endIndex,
                us = ss.onDragEnd,
                ns = ss.startIndex;
              null === us || void 0 === us || us({
                endIndex: ws,
                startIndex: ns
              })
            })), Gs.detachDragEndListener()
          })), as(Gs, "handleLeaveWrapper", (function() {
            (Gs.state.isTravellerMoving || Gs.state.isSlideMoving) && (Gs.leaveTimer = window.setTimeout(Gs.handleDragEnd, Gs.props.leaveTimeOut))
          })), as(Gs, "handleEnterSlideOrTraveller", (function() {
            Gs.setState({
              isTextActive: !0
            })
          })), as(Gs, "handleLeaveSlideOrTraveller", (function() {
            Gs.setState({
              isTextActive: !1
            })
          })), as(Gs, "handleSlideDragStart", (function(ss) {
            var ws = Ns(ss) ? ss.changedTouches[0] : ss;
            Gs.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: ws.pageX
            }), Gs.attachDragEndListener()
          })), Gs.travellerDragStartHandlers = {
            startX: Gs.handleTravellerDragStart.bind(Gs, "startX"),
            endX: Gs.handleTravellerDragStart.bind(Gs, "endX")
          }, Gs.state = {}, Gs
        }
        return function(ss, ws) {
          if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(ws && ws.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ws && Ys(ss, ws)
        }(ws, ss), Gs = ws, ns = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ss) {
            var Gs = ss.startX,
              us = ss.endX,
              ns = this.state.scaleValues,
              cs = this.props,
              Es = cs.gap,
              Ks = cs.data.length - 1,
              bs = Math.min(Gs, us),
              os = Math.max(Gs, us),
              Zs = ws.getIndexInRange(ns, bs),
              Us = ws.getIndexInRange(ns, os);
            return {
              startIndex: Zs - Zs % Es,
              endIndex: Us === Ks ? Ks : Us - Us % Es
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ss) {
            var ws = this.props,
              Gs = ws.data,
              us = ws.tickFormatter,
              ns = ws.dataKey,
              cs = (0, Os.fb)(Gs[ss], ns, ss);
            return Ks()(us) ? us(cs, ss) : cs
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
            var ws = this.state,
              Gs = ws.slideMoveStartX,
              us = ws.startX,
              ns = ws.endX,
              cs = this.props,
              Es = cs.x,
              Ks = cs.width,
              bs = cs.travellerWidth,
              os = cs.startIndex,
              Zs = cs.endIndex,
              Us = cs.onChange,
              Ps = ss.pageX - Gs;
            Ps > 0 ? Ps = Math.min(Ps, Es + Ks - bs - ns, Es + Ks - bs - us) : Ps < 0 && (Ps = Math.max(Ps, Es - us, Es - ns));
            var xs = this.getIndex({
              startX: us + Ps,
              endX: ns + Ps
            });
            xs.startIndex === os && xs.endIndex === Zs || !Us || Us(xs), this.setState({
              startX: us + Ps,
              endX: ns + Ps,
              slideMoveStartX: ss.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ss, ws) {
            var Gs = Ns(ws) ? ws.changedTouches[0] : ws;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ss,
              brushMoveStartX: Gs.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ss) {
            var ws = this.state,
              Gs = ws.brushMoveStartX,
              us = ws.movingTravellerId,
              ns = ws.endX,
              cs = ws.startX,
              Es = this.state[us],
              Ks = this.props,
              bs = Ks.x,
              os = Ks.width,
              Zs = Ks.travellerWidth,
              Us = Ks.onChange,
              Ps = Ks.gap,
              xs = Ks.data,
              qs = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              ks = ss.pageX - Gs;
            ks > 0 ? ks = Math.min(ks, bs + os - Zs - Es) : ks < 0 && (ks = Math.max(ks, bs - Es)), qs[us] = Es + ks;
            var Qs = this.getIndex(qs),
              Ms = Qs.startIndex,
              ls = Qs.endIndex;
            this.setState(as(as({}, us, Es + ks), "brushMoveStartX", ss.pageX), (function() {
              Us && function() {
                var ss = xs.length - 1;
                return "startX" === us && (ns > cs ? Ms % Ps === 0 : ls % Ps === 0) || ns < cs && ls === ss || "endX" === us && (ns > cs ? ls % Ps === 0 : Ms % Ps === 0) || ns > cs && ls === ss
              }() && Us(Qs)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ss, ws) {
            var Gs = this,
              us = this.state,
              ns = us.scaleValues,
              cs = us.startX,
              Es = us.endX,
              Ks = this.state[ws],
              bs = ns.indexOf(Ks);
            if (-1 !== bs) {
              var os = bs + ss;
              if (!(-1 === os || os >= ns.length)) {
                var Zs = ns[os];
                "startX" === ws && Zs >= Es || "endX" === ws && Zs <= cs || this.setState(as({}, ws, Zs), (function() {
                  Gs.props.onChange(Gs.getIndex({
                    startX: Gs.state.startX,
                    endX: Gs.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ss = this.props,
              ws = ss.x,
              Gs = ss.y,
              ns = ss.width,
              cs = ss.height,
              Es = ss.fill,
              Ks = ss.stroke;
            return us.createElement("rect", {
              stroke: Ks,
              fill: Es,
              x: ws,
              y: Gs,
              width: ns,
              height: cs
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ss = this.props,
              ws = ss.x,
              Gs = ss.y,
              ns = ss.width,
              cs = ss.height,
              Es = ss.data,
              Ks = ss.children,
              bs = ss.padding,
              os = us.Children.only(Ks);
            return os ? us.cloneElement(os, {
              x: ws,
              y: Gs,
              width: ns,
              height: cs,
              margin: bs,
              compact: !0,
              data: Es
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ss, Gs) {
            var ns, cs, Es = this,
              Ks = this.props,
              bs = Ks.y,
              os = Ks.travellerWidth,
              Zs = Ks.height,
              Us = Ks.traveller,
              Ps = Ks.ariaLabel,
              xs = Ks.data,
              qs = Ks.startIndex,
              ks = Ks.endIndex,
              Qs = Math.max(ss, this.props.x),
              Ms = Ws(Ws({}, (0, ys.c)(this.props, !1)), {}, {
                x: Qs,
                y: bs,
                width: os,
                height: Zs
              }),
              ls = Ps || "Min value: ".concat(null === (ns = xs[qs]) || void 0 === ns ? void 0 : ns.name, ", Max value: ").concat(null === (cs = xs[ks]) || void 0 === cs ? void 0 : cs.name);
            return us.createElement(Cs.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": ls,
              "aria-valuenow": ss,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Gs],
              onTouchStart: this.travellerDragStartHandlers[Gs],
              onKeyDown: function(ss) {
                ["ArrowLeft", "ArrowRight"].includes(ss.key) && (ss.preventDefault(), ss.stopPropagation(), Es.handleTravellerMoveKeyboard("ArrowRight" === ss.key ? 1 : -1, Gs))
              },
              onFocus: function() {
                Es.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Es.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, ws.renderTraveller(Us, Ms))
          }
        }, {
          key: "renderSlide",
          value: function(ss, ws) {
            var Gs = this.props,
              ns = Gs.y,
              cs = Gs.height,
              Es = Gs.stroke,
              Ks = Gs.travellerWidth,
              bs = Math.min(ss, ws) + Ks,
              os = Math.max(Math.abs(ws - ss) - Ks, 0);
            return us.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Es,
              fillOpacity: .2,
              x: bs,
              y: ns,
              width: os,
              height: cs
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ss = this.props,
              ws = ss.startIndex,
              Gs = ss.endIndex,
              ns = ss.y,
              cs = ss.height,
              Es = ss.travellerWidth,
              Ks = ss.stroke,
              bs = this.state,
              os = bs.startX,
              Zs = bs.endX,
              Us = {
                pointerEvents: "none",
                fill: Ks
              };
            return us.createElement(Cs.d, {
              className: "recharts-brush-texts"
            }, us.createElement(zs.b, ts({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(os, Zs) - 5,
              y: ns + cs / 2
            }, Us), this.getTextOfTick(ws)), us.createElement(zs.b, ts({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(os, Zs) + Es + 5,
              y: ns + cs / 2
            }, Us), this.getTextOfTick(Gs)))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this.props,
              ws = ss.data,
              Gs = ss.className,
              ns = ss.children,
              cs = ss.x,
              Es = ss.y,
              Ks = ss.width,
              bs = ss.height,
              os = ss.alwaysShowText,
              Zs = this.state,
              Us = Zs.startX,
              Ps = Zs.endX,
              xs = Zs.isTextActive,
              qs = Zs.isSlideMoving,
              ks = Zs.isTravellerMoving,
              Ms = Zs.isTravellerFocused;
            if (!ws || !ws.length || !(0, Is.z)(cs) || !(0, Is.z)(Es) || !(0, Is.z)(Ks) || !(0, Is.z)(bs) || Ks <= 0 || bs <= 0) return null;
            var ls = (0, Qs.b)("recharts-brush", Gs),
              ms = 1 === us.Children.count(ns),
              gs = function(ss, ws) {
                if (!ss) return null;
                var Gs = ss.replace(/(\w)/, (function(ss) {
                    return ss.toUpperCase()
                  })),
                  us = hs.reduce((function(ss, us) {
                    return Hs(Hs({}, ss), {}, Ts({}, us + Gs, ws))
                  }), {});
                return us[ss] = ws, us
              }("userSelect", "none");
            return us.createElement(Cs.d, {
              className: ls,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: gs
            }, this.renderBackground(), ms && this.renderPanorama(), this.renderSlide(Us, Ps), this.renderTravellerLayer(Us, "startX"), this.renderTravellerLayer(Ps, "endX"), (xs || qs || ks || Ms || os) && this.renderText())
          }
        }], cs = [{
          key: "renderDefaultTraveller",
          value: function(ss) {
            var ws = ss.x,
              Gs = ss.y,
              ns = ss.width,
              cs = ss.height,
              Es = ss.stroke,
              Ks = Math.floor(Gs + cs / 2) - 1;
            return us.createElement(us.Fragment, null, us.createElement("rect", {
              x: ws,
              y: Gs,
              width: ns,
              height: cs,
              fill: Es,
              stroke: "none"
            }), us.createElement("line", {
              x1: ws + 1,
              y1: Ks,
              x2: ws + ns - 1,
              y2: Ks,
              fill: "none",
              stroke: "#fff"
            }), us.createElement("line", {
              x1: ws + 1,
              y1: Ks + 2,
              x2: ws + ns - 1,
              y2: Ks + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ss, Gs) {
            return us.isValidElement(ss) ? us.cloneElement(ss, Gs) : Ks()(ss) ? ss(Gs) : ws.renderDefaultTraveller(Gs)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ss, ws) {
            var Gs = ss.data,
              us = ss.width,
              ns = ss.x,
              cs = ss.travellerWidth,
              Es = ss.updateId,
              Ks = ss.startIndex,
              bs = ss.endIndex;
            if (Gs !== ws.prevData || Es !== ws.prevUpdateId) return Ws({
              prevData: Gs,
              prevTravellerWidth: cs,
              prevUpdateId: Es,
              prevX: ns,
              prevWidth: us
            }, Gs && Gs.length ? function(ss) {
              var ws = ss.data,
                Gs = ss.startIndex,
                us = ss.endIndex,
                ns = ss.x,
                cs = ss.width,
                Es = ss.travellerWidth;
              if (!ws || !ws.length) return {};
              var Ks = ws.length,
                bs = (0, Fs.f)().domain(os()(0, Ks)).range([ns, ns + cs - Es]),
                Zs = bs.domain().map((function(ss) {
                  return bs(ss)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: bs(Gs),
                endX: bs(us),
                scale: bs,
                scaleValues: Zs
              }
            }({
              data: Gs,
              width: us,
              x: ns,
              travellerWidth: cs,
              startIndex: Ks,
              endIndex: bs
            }) : {
              scale: null,
              scaleValues: null
            });
            if (ws.scale && (us !== ws.prevWidth || ns !== ws.prevX || cs !== ws.prevTravellerWidth)) {
              ws.scale.range([ns, ns + us - cs]);
              var Zs = ws.scale.domain().map((function(ss) {
                return ws.scale(ss)
              }));
              return {
                prevData: Gs,
                prevTravellerWidth: cs,
                prevUpdateId: Es,
                prevX: ns,
                prevWidth: us,
                startX: ws.scale(ss.startIndex),
                endX: ws.scale(ss.endIndex),
                scaleValues: Zs
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ss, ws) {
            for (var Gs = 0, us = ss.length - 1; us - Gs > 1;) {
              var ns = Math.floor((Gs + us) / 2);
              ss[ns] > ws ? us = ns : Gs = ns
            }
            return ws >= ss[us] ? us : Gs
          }
        }], ns && Vs(Gs.prototype, ns), cs && Vs(Gs, cs), Object.defineProperty(Gs, "prototype", {
          writable: !1
        }), Gs;
        var Gs, ns, cs
      }(us.PureComponent);
    as(Xs, "displayName", "Brush"), as(Xs, "defaultProps", {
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
    var As = Gs(8358),
      ds = Gs(8448),
      is = Gs(8465),
      sw = Gs(8476),
      ww = Gs(8478),
      Gw = Gs(7723);

    function uw() {
      return uw = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, uw.apply(this, arguments)
    }

    function nw(ss) {
      return nw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, nw(ss)
    }

    function Ew(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Jw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ew(Object(Gs), !0).forEach((function(ws) {
          Uw(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ew(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Kw(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Pw(us.key), us)
      }
    }

    function jw(ss, ws, Gs) {
      return ws = ow(ws),
        function(ss, ws) {
          if (ws && ("object" === nw(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, bw() ? Reflect.construct(ws, Gs || [], ow(ss).constructor) : ws.apply(ss, Gs))
    }

    function bw() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (bw = function() {
        return !!ss
      })()
    }

    function ow(ss) {
      return ow = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ow(ss)
    }

    function Zw(ss, ws) {
      return Zw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Zw(ss, ws)
    }

    function Uw(ss, ws, Gs) {
      return (ws = Pw(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Pw(ss) {
      var ws = function(ss, ws) {
        if ("object" != nw(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != nw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == nw(ws) ? ws : ws + ""
    }
    var xw = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), jw(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Zw(ss, ws)
      }(ws, ss), Gs = ws, (ns = [{
        key: "render",
        value: function() {
          var ss = this.props,
            Gs = ss.x,
            ns = ss.y,
            cs = ss.r,
            Es = ss.alwaysShow,
            Ks = ss.clipPathId,
            bs = (0, Is.x)(Gs),
            os = (0, Is.x)(ns);
          if ((0, Gw.b)(void 0 === Es, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !bs || !os) return null;
          var Zs = function(ss) {
            var ws = ss.x,
              Gs = ss.y,
              us = ss.xAxis,
              ns = ss.yAxis,
              cs = (0, ww.d)({
                x: us.scale,
                y: ns.scale
              }),
              Es = cs.apply({
                x: ws,
                y: Gs
              }, {
                bandAware: !0
              });
            return (0, sw.c)(ss, "discard") && !cs.isInRange(Es) ? null : Es
          }(this.props);
          if (!Zs) return null;
          var Us = Zs.x,
            Ps = Zs.y,
            xs = this.props,
            qs = xs.shape,
            ks = xs.className,
            Ms = Jw(Jw({
              clipPath: (0, sw.c)(this.props, "hidden") ? "url(#".concat(Ks, ")") : void 0
            }, (0, ys.c)(this.props, !0)), {}, {
              cx: Us,
              cy: Ps
            });
          return us.createElement(Cs.d, {
            className: (0, Qs.b)("recharts-reference-dot", ks)
          }, ws.renderDot(qs, Ms), is.c.renderCallByParent(this.props, {
            x: Us - cs,
            y: Ps - cs,
            width: 2 * cs,
            height: 2 * cs
          }))
        }
      }]) && Kw(Gs.prototype, ns), cs && Kw(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.Component);
    Uw(xw, "displayName", "ReferenceDot"), Uw(xw, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Uw(xw, "renderDot", (function(ss, ws) {
      return us.isValidElement(ss) ? us.cloneElement(ss, ws) : Ks()(ss) ? ss(ws) : us.createElement(rs.d, uw({}, ws, {
        cx: ws.cx,
        cy: ws.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var qw = Gs(8562);

    function kw() {
      return kw = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, kw.apply(this, arguments)
    }

    function Qw(ss) {
      return Qw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Qw(ss)
    }

    function Mw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function lw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Mw(Object(Gs), !0).forEach((function(ws) {
          yw(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Mw(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Cw(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Fw(us.key), us)
      }
    }

    function mw(ss, ws, Gs) {
      return ws = rw(ws),
        function(ss, ws) {
          if (ws && ("object" === Qw(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, gw() ? Reflect.construct(ws, Gs || [], rw(ss).constructor) : ws.apply(ss, Gs))
    }

    function gw() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (gw = function() {
        return !!ss
      })()
    }

    function rw(ss) {
      return rw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, rw(ss)
    }

    function Dw(ss, ws) {
      return Dw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Dw(ss, ws)
    }

    function yw(ss, ws, Gs) {
      return (ws = Fw(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Fw(ss) {
      var ws = function(ss, ws) {
        if ("object" != Qw(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Qw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Qw(ws) ? ws : ws + ""
    }
    var zw = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), mw(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Dw(ss, ws)
      }(ws, ss), Gs = ws, (ns = [{
        key: "render",
        value: function() {
          var ss = this.props,
            Gs = ss.x1,
            ns = ss.x2,
            cs = ss.y1,
            Es = ss.y2,
            Ks = ss.className,
            bs = ss.alwaysShow,
            os = ss.clipPathId;
          (0, Gw.b)(void 0 === bs, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Zs = (0, Is.x)(Gs),
            Us = (0, Is.x)(ns),
            Ps = (0, Is.x)(cs),
            xs = (0, Is.x)(Es),
            qs = this.props.shape;
          if (!Zs && !Us && !Ps && !xs && !qs) return null;
          var ks = function(ss, ws, Gs, us, ns) {
            var cs = ns.x1,
              Es = ns.x2,
              Ks = ns.y1,
              bs = ns.y2,
              os = ns.xAxis,
              Zs = ns.yAxis;
            if (!os || !Zs) return null;
            var Us = (0, ww.d)({
                x: os.scale,
                y: Zs.scale
              }),
              Ps = {
                x: ss ? Us.x.apply(cs, {
                  position: "start"
                }) : Us.x.rangeMin,
                y: Gs ? Us.y.apply(Ks, {
                  position: "start"
                }) : Us.y.rangeMin
              },
              xs = {
                x: ws ? Us.x.apply(Es, {
                  position: "end"
                }) : Us.x.rangeMax,
                y: us ? Us.y.apply(bs, {
                  position: "end"
                }) : Us.y.rangeMax
              };
            return !(0, sw.c)(ns, "discard") || Us.isInRange(Ps) && Us.isInRange(xs) ? (0, ww.p)(Ps, xs) : null
          }(Zs, Us, Ps, xs, this.props);
          if (!ks && !qs) return null;
          var Ms = (0, sw.c)(this.props, "hidden") ? "url(#".concat(os, ")") : void 0;
          return us.createElement(Cs.d, {
            className: (0, Qs.b)("recharts-reference-area", Ks)
          }, ws.renderRect(qs, lw(lw({
            clipPath: Ms
          }, (0, ys.c)(this.props, !0)), ks)), is.c.renderCallByParent(this.props, ks))
        }
      }]) && Cw(Gs.prototype, ns), cs && Cw(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.Component);

    function Ow(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Iw(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return Iw(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return Iw(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Iw(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    yw(zw, "displayName", "ReferenceArea"), yw(zw, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), yw(zw, "renderRect", (function(ss, ws) {
      return us.isValidElement(ss) ? us.cloneElement(ss, ws) : Ks()(ss) ? ss(ws) : us.createElement(Ds.e, kw({}, ws, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var ew = function(ss, ws, Gs, us, ns) {
        var cs = (0, ys.e)(ss, qw.c),
          Es = (0, ys.e)(ss, xw),
          Ks = [].concat(Ow(cs), Ow(Es)),
          bs = (0, ys.e)(ss, zw),
          os = "".concat(us, "Id"),
          Zs = us[0],
          Us = ws;
        if (Ks.length && (Us = Ks.reduce((function(ss, ws) {
            if (ws.props[os] === Gs && (0, sw.c)(ws.props, "extendDomain") && (0, Is.z)(ws.props[Zs])) {
              var us = ws.props[Zs];
              return [Math.min(ss[0], us), Math.max(ss[1], us)]
            }
            return ss
          }), Us)), bs.length) {
          var Ps = "".concat(Zs, "1"),
            xs = "".concat(Zs, "2");
          Us = bs.reduce((function(ss, ws) {
            if (ws.props[os] === Gs && (0, sw.c)(ws.props, "extendDomain") && (0, Is.z)(ws.props[Ps]) && (0, Is.z)(ws.props[xs])) {
              var us = ws.props[Ps],
                ns = ws.props[xs];
              return [Math.min(ss[0], us, ns), Math.max(ss[1], us, ns)]
            }
            return ss
          }), Us)
        }
        return ns && ns.length && (Us = ns.reduce((function(ss, ws) {
          return (0, Is.z)(ws) ? [Math.min(ss[0], ws), Math.max(ss[1], ws)] : ss
        }), Us)), Us
      },
      Bw = Gs(8469),
      Hw = Gs(7738),
      Tw = Gs(33),
      hw = new(Gs.n(Tw)()),
      Sw = "recharts.syncMouseEvents",
      tw = Gs(7741);

    function Rw(ss) {
      return Rw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Rw(ss)
    }

    function Ww(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Lw(us.key), us)
      }
    }

    function Vw(ss, ws, Gs) {
      return (ws = Lw(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Lw(ss) {
      var ws = function(ss, ws) {
        if ("object" != Rw(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Rw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Rw(ws) ? ws : ws + ""
    }
    var pw = function() {
      return ss = function ss() {
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ss), Vw(this, "activeIndex", 0), Vw(this, "coordinateList", []), Vw(this, "layout", "horizontal")
      }, (ws = [{
        key: "setDetails",
        value: function(ss) {
          var ws, Gs = ss.coordinateList,
            us = void 0 === Gs ? null : Gs,
            ns = ss.container,
            cs = void 0 === ns ? null : ns,
            Es = ss.layout,
            Ks = void 0 === Es ? null : Es,
            bs = ss.offset,
            os = void 0 === bs ? null : bs,
            Zs = ss.mouseHandlerCallback,
            Us = void 0 === Zs ? null : Zs;
          this.coordinateList = null !== (ws = null !== us && void 0 !== us ? us : this.coordinateList) && void 0 !== ws ? ws : [], this.container = null !== cs && void 0 !== cs ? cs : this.container, this.layout = null !== Ks && void 0 !== Ks ? Ks : this.layout, this.offset = null !== os && void 0 !== os ? os : this.offset, this.mouseHandlerCallback = null !== Us && void 0 !== Us ? Us : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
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
          var ss, ws;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Gs = this.container.getBoundingClientRect(),
              us = Gs.x,
              ns = Gs.y,
              cs = Gs.height,
              Es = this.coordinateList[this.activeIndex].coordinate,
              Ks = (null === (ss = window) || void 0 === ss ? void 0 : ss.scrollX) || 0,
              bs = (null === (ws = window) || void 0 === ws ? void 0 : ws.scrollY) || 0,
              os = us + Es + Ks,
              Zs = ns + this.offset.top + cs / 2 + bs;
            this.mouseHandlerCallback({
              pageX: os,
              pageY: Zs
            })
          }
        }
      }]) && Ww(ss.prototype, ws), Gs && Ww(ss, Gs), Object.defineProperty(ss, "prototype", {
        writable: !1
      }), ss;
      var ss, ws, Gs
    }();
    var vw = Gs(8535),
      Yw = Gs(8596);

    function aw(ss) {
      return aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, aw(ss)
    }
    var fw = ["x", "y", "top", "left", "width", "height", "className"];

    function Nw() {
      return Nw = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Nw.apply(this, arguments)
    }

    function Xw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Aw(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != aw(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != aw(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == aw(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function dw(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var iw = function(ss, ws, Gs, us, ns, cs) {
        return "M".concat(ss, ",").concat(ns, "v").concat(us, "M").concat(cs, ",").concat(ws, "h").concat(Gs)
      },
      sG = function(ss) {
        var ws = ss.x,
          Gs = void 0 === ws ? 0 : ws,
          ns = ss.y,
          cs = void 0 === ns ? 0 : ns,
          Es = ss.top,
          Ks = void 0 === Es ? 0 : Es,
          bs = ss.left,
          os = void 0 === bs ? 0 : bs,
          Zs = ss.width,
          Us = void 0 === Zs ? 0 : Zs,
          Ps = ss.height,
          xs = void 0 === Ps ? 0 : Ps,
          qs = ss.className,
          ks = function(ss) {
            for (var ws = 1; ws < arguments.length; ws++) {
              var Gs = null != arguments[ws] ? arguments[ws] : {};
              ws % 2 ? Xw(Object(Gs), !0).forEach((function(ws) {
                Aw(ss, ws, Gs[ws])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Xw(Object(Gs)).forEach((function(ws) {
                Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
              }))
            }
            return ss
          }({
            x: Gs,
            y: cs,
            top: Ks,
            left: os,
            width: Us,
            height: xs
          }, dw(ss, fw));
        return (0, Is.z)(Gs) && (0, Is.z)(cs) && (0, Is.z)(Us) && (0, Is.z)(xs) && (0, Is.z)(Ks) && (0, Is.z)(os) ? us.createElement("path", Nw({}, (0, ys.c)(ks, !0), {
          className: (0, Qs.b)("recharts-cross", qs),
          d: iw(Gs, cs, Us, xs, Ks, os)
        })) : null
      };

    function wG(ss) {
      var ws = ss.cx,
        Gs = ss.cy,
        us = ss.radius,
        ns = ss.startAngle,
        cs = ss.endAngle;
      return {
        points: [(0, Bw.j)(ws, Gs, us, ns), (0, Bw.j)(ws, Gs, us, cs)],
        cx: ws,
        cy: Gs,
        radius: us,
        startAngle: ns,
        endAngle: cs
      }
    }
    var GG = Gs(8558);

    function uG(ss, ws, Gs) {
      var us, ns, cs, Es;
      if ("horizontal" === ss) cs = us = ws.x, ns = Gs.top, Es = Gs.top + Gs.height;
      else if ("vertical" === ss) Es = ns = ws.y, us = Gs.left, cs = Gs.left + Gs.width;
      else if (null != ws.cx && null != ws.cy) {
        if ("centric" !== ss) return wG(ws);
        var Ks = ws.cx,
          bs = ws.cy,
          os = ws.innerRadius,
          Zs = ws.outerRadius,
          Us = ws.angle,
          Ps = (0, Bw.j)(Ks, bs, os, Us),
          xs = (0, Bw.j)(Ks, bs, Zs, Us);
        us = Ps.x, ns = Ps.y, cs = xs.x, Es = xs.y
      }
      return [{
        x: us,
        y: ns
      }, {
        x: cs,
        y: Es
      }]
    }

    function nG(ss) {
      return nG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, nG(ss)
    }

    function cG(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function EG(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? cG(Object(Gs), !0).forEach((function(ws) {
          JG(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : cG(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function JG(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != nG(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != nG(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == nG(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function KG(ss) {
      var ws, Gs, ns, cs = ss.element,
        Es = ss.tooltipEventType,
        Ks = ss.isActive,
        bs = ss.activeCoordinate,
        os = ss.activePayload,
        Zs = ss.offset,
        Us = ss.activeTooltipIndex,
        Ps = ss.tooltipAxisBandSize,
        xs = ss.layout,
        qs = ss.chartName,
        ks = null !== (ws = cs.props.cursor) && void 0 !== ws ? ws : null === (Gs = cs.type.defaultProps) || void 0 === Gs ? void 0 : Gs.cursor;
      if (!cs || !ks || !Ks || !bs || "ScatterChart" !== qs && "axis" !== Es) return null;
      var Ms = Yw.b;
      if ("ScatterChart" === qs) ns = bs, Ms = sG;
      else if ("BarChart" === qs) ns = function(ss, ws, Gs, us) {
        var ns = us / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ss ? ws.x - ns : Gs.left + .5,
          y: "horizontal" === ss ? Gs.top + .5 : ws.y - ns,
          width: "horizontal" === ss ? us : Gs.width - 1,
          height: "horizontal" === ss ? Gs.height - 1 : us
        }
      }(xs, bs, Zs, Ps), Ms = Ds.e;
      else if ("radial" === xs) {
        var ls = wG(bs),
          Cs = ls.cx,
          ms = ls.cy,
          gs = ls.radius;
        ns = {
          cx: Cs,
          cy: ms,
          startAngle: ls.startAngle,
          endAngle: ls.endAngle,
          innerRadius: gs,
          outerRadius: gs
        }, Ms = GG.b
      } else ns = {
        points: uG(xs, bs, Zs)
      }, Ms = Yw.b;
      var rs = EG(EG(EG(EG({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Zs), ns), (0, ys.c)(ks, !1)), {}, {
        payload: os,
        payloadIndex: Us,
        className: (0, Qs.b)("recharts-tooltip-cursor", ks.className)
      });
      return (0, us.isValidElement)(ks) ? (0, us.cloneElement)(ks, rs) : (0, us.createElement)(Ms, rs)
    }
    var jG = Gs(8580),
      bG = ["item"],
      oG = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function ZG(ss) {
      return ZG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ZG(ss)
    }

    function UG() {
      return UG = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, UG.apply(this, arguments)
    }

    function PG(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || mG(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xG(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function qG(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, FG(us.key), us)
      }
    }

    function kG(ss, ws, Gs) {
      return ws = MG(ws),
        function(ss, ws) {
          if (ws && ("object" === ZG(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, QG() ? Reflect.construct(ws, Gs || [], MG(ss).constructor) : ws.apply(ss, Gs))
    }

    function QG() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (QG = function() {
        return !!ss
      })()
    }

    function MG(ss) {
      return MG = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, MG(ss)
    }

    function lG(ss, ws) {
      return lG = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, lG(ss, ws)
    }

    function CG(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return gG(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || mG(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mG(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return gG(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? gG(ss, ws) : void 0
      }
    }

    function gG(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function rG(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function DG(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? rG(Object(Gs), !0).forEach((function(ws) {
          yG(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : rG(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function yG(ss, ws, Gs) {
      return (ws = FG(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function FG(ss) {
      var ws = function(ss, ws) {
        if ("object" != ZG(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != ZG(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == ZG(ws) ? ws : ws + ""
    }
    var zG = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      OG = {
        width: "100%",
        height: "100%"
      },
      IG = {
        x: 0,
        y: 0
      };

    function eG(ss) {
      return ss
    }
    var BG = function(ss, ws) {
      var Gs = ws.graphicalItems,
        us = ws.dataStartIndex,
        ns = ws.dataEndIndex,
        cs = (null !== Gs && void 0 !== Gs ? Gs : []).reduce((function(ss, ws) {
          var Gs = ws.props.data;
          return Gs && Gs.length ? [].concat(CG(ss), CG(Gs)) : ss
        }), []);
      return cs.length > 0 ? cs : ss && ss.length && (0, Is.z)(us) && (0, Is.z)(ns) ? ss.slice(us, ns + 1) : []
    };

    function HG(ss) {
      return "number" === ss ? [0, "auto"] : void 0
    }
    var TG = function(ss, ws, Gs, us) {
        var ns = ss.graphicalItems,
          cs = ss.tooltipAxis,
          Es = BG(ws, ss);
        return Gs < 0 || !ns || !ns.length || Gs >= Es.length ? null : ns.reduce((function(ns, Ks) {
          var bs, os, Zs = null !== (bs = Ks.props.data) && void 0 !== bs ? bs : ws;
          if (Zs && ss.dataStartIndex + ss.dataEndIndex !== 0 && ss.dataEndIndex - ss.dataStartIndex >= Gs && (Zs = Zs.slice(ss.dataStartIndex, ss.dataEndIndex + 1)), cs.dataKey && !cs.allowDuplicatedCategory) {
            var Us = void 0 === Zs ? Es : Zs;
            os = (0, Is.d)(Us, cs.dataKey, us)
          } else os = Zs && Zs[Gs] || Es[Gs];
          return os ? [].concat(CG(ns), [(0, Os.eb)(Ks, os)]) : ns
        }), [])
      },
      hG = function(ss, ws, Gs, us) {
        var ns = us || {
            x: ss.chartX,
            y: ss.chartY
          },
          cs = function(ss, ws) {
            return "horizontal" === ws ? ss.x : "vertical" === ws ? ss.y : "centric" === ws ? ss.angle : ss.radius
          }(ns, Gs),
          Es = ss.orderedTooltipTicks,
          Ks = ss.tooltipAxis,
          bs = ss.tooltipTicks,
          os = (0, Os.h)(cs, Es, bs, Ks);
        if (os >= 0 && bs) {
          var Zs = bs[os] && bs[os].value,
            Us = TG(ss, ws, os, Zs),
            Ps = function(ss, ws, Gs, us) {
              var ns = ws.find((function(ss) {
                return ss && ss.index === Gs
              }));
              if (ns) {
                if ("horizontal" === ss) return {
                  x: ns.coordinate,
                  y: us.y
                };
                if ("vertical" === ss) return {
                  x: us.x,
                  y: ns.coordinate
                };
                if ("centric" === ss) {
                  var cs = ns.coordinate,
                    Es = us.radius;
                  return DG(DG(DG({}, us), (0, Bw.j)(us.cx, us.cy, Es, cs)), {}, {
                    angle: cs,
                    radius: Es
                  })
                }
                var Ks = ns.coordinate,
                  bs = us.angle;
                return DG(DG(DG({}, us), (0, Bw.j)(us.cx, us.cy, Ks, bs)), {}, {
                  angle: bs,
                  radius: Ks
                })
              }
              return IG
            }(Gs, Es, os, ns);
          return {
            activeTooltipIndex: os,
            activeLabel: Zs,
            activePayload: Us,
            activeCoordinate: Ps
          }
        }
        return null
      },
      SG = function(ss, ws) {
        var Gs = ws.axes,
          us = ws.graphicalItems,
          ns = ws.axisType,
          Es = ws.axisIdKey,
          Ks = ws.stackGroups,
          bs = ws.dataStartIndex,
          Zs = ws.dataEndIndex,
          Us = ss.layout,
          Ps = ss.children,
          xs = ss.stackOffset,
          qs = (0, Os.jb)(Us, ns);
        return Gs.reduce((function(ws, Gs) {
          var ks, Qs = void 0 !== Gs.type.defaultProps ? DG(DG({}, Gs.type.defaultProps), Gs.props) : Gs.props,
            Ms = Qs.type,
            ls = Qs.dataKey,
            Cs = Qs.allowDataOverflow,
            ms = Qs.allowDuplicatedCategory,
            gs = Qs.scale,
            rs = Qs.ticks,
            Ds = Qs.includeHidden,
            ys = Qs[Es];
          if (ws[ys]) return ws;
          var Fs, zs, es, Bs = BG(ss.data, {
              graphicalItems: us.filter((function(ss) {
                var ws;
                return (Es in ss.props ? ss.props[Es] : null === (ws = ss.type.defaultProps) || void 0 === ws ? void 0 : ws[Es]) === ys
              })),
              dataStartIndex: bs,
              dataEndIndex: Zs
            }),
            Hs = Bs.length;
          (function(ss, ws, Gs) {
            if ("number" === Gs && !0 === ws && Array.isArray(ss)) {
              var us = null === ss || void 0 === ss ? void 0 : ss[0],
                ns = null === ss || void 0 === ss ? void 0 : ss[1];
              if (us && ns && (0, Is.z)(us) && (0, Is.z)(ns)) return !0
            }
            return !1
          })(Qs.domain, Cs, Ms) && (Fs = (0, Os.tb)(Qs.domain, null, Cs), !qs || "number" !== Ms && "auto" === gs || (es = (0, Os.Q)(Bs, ls, "category")));
          var Ts = HG(Ms);
          if (!Fs || 0 === Fs.length) {
            var hs, Ss = null !== (hs = Qs.domain) && void 0 !== hs ? hs : Ts;
            if (ls) {
              if (Fs = (0, Os.Q)(Bs, ls, Ms), "category" === Ms && qs) {
                var ts = (0, Is.o)(Fs);
                ms && ts ? (zs = Fs, Fs = os()(0, Hs)) : ms || (Fs = (0, Os.nb)(Ss, Fs, Gs).reduce((function(ss, ws) {
                  return ss.indexOf(ws) >= 0 ? ss : [].concat(CG(ss), [ws])
                }), []))
              } else if ("category" === Ms) Fs = ms ? Fs.filter((function(ss) {
                return "" !== ss && !cs()(ss)
              })) : (0, Os.nb)(Ss, Fs, Gs).reduce((function(ss, ws) {
                return ss.indexOf(ws) >= 0 || "" === ws || cs()(ws) ? ss : [].concat(CG(ss), [ws])
              }), []);
              else if ("number" === Ms) {
                var Rs = (0, Os.qb)(Bs, us.filter((function(ss) {
                  var ws, Gs, us = Es in ss.props ? ss.props[Es] : null === (ws = ss.type.defaultProps) || void 0 === ws ? void 0 : ws[Es],
                    ns = "hide" in ss.props ? ss.props.hide : null === (Gs = ss.type.defaultProps) || void 0 === Gs ? void 0 : Gs.hide;
                  return us === ys && (Ds || !ns)
                })), ls, ns, Us);
                Rs && (Fs = Rs)
              }!qs || "number" !== Ms && "auto" === gs || (es = (0, Os.Q)(Bs, ls, "category"))
            } else Fs = qs ? os()(0, Hs) : Ks && Ks[ys] && Ks[ys].hasStack && "number" === Ms ? "expand" === xs ? [0, 1] : (0, Os.W)(Ks[ys].stackGroups, bs, Zs) : (0, Os.U)(Bs, us.filter((function(ss) {
              var ws = Es in ss.props ? ss.props[Es] : ss.type.defaultProps[Es],
                Gs = "hide" in ss.props ? ss.props.hide : ss.type.defaultProps.hide;
              return ws === ys && (Ds || !Gs)
            })), Ms, Us, !0);
            if ("number" === Ms) Fs = ew(Ps, Fs, ys, ns, rs), Ss && (Fs = (0, Os.tb)(Ss, Fs, Cs));
            else if ("category" === Ms && Ss) {
              var Ws = Ss;
              Fs.every((function(ss) {
                return Ws.indexOf(ss) >= 0
              })) && (Fs = Ws)
            }
          }
          return DG(DG({}, ws), {}, yG({}, ys, DG(DG({}, Qs), {}, {
            axisType: ns,
            domain: Fs,
            categoricalDomain: es,
            duplicateDomain: zs,
            originalDomain: null !== (ks = Qs.domain) && void 0 !== ks ? ks : Ts,
            isCategorical: qs,
            layout: Us
          })))
        }), {})
      },
      tG = function(ss, ws) {
        var Gs = ws.axisType,
          us = void 0 === Gs ? "xAxis" : Gs,
          ns = ws.AxisComp,
          cs = ws.graphicalItems,
          Es = ws.stackGroups,
          Ks = ws.dataStartIndex,
          bs = ws.dataEndIndex,
          Zs = ss.children,
          Ps = "".concat(us, "Id"),
          xs = (0, ys.e)(Zs, ns),
          qs = {};
        return xs && xs.length ? qs = SG(ss, {
          axes: xs,
          graphicalItems: cs,
          axisType: us,
          axisIdKey: Ps,
          stackGroups: Es,
          dataStartIndex: Ks,
          dataEndIndex: bs
        }) : cs && cs.length && (qs = function(ss, ws) {
          var Gs = ws.graphicalItems,
            us = ws.Axis,
            ns = ws.axisType,
            cs = ws.axisIdKey,
            Es = ws.stackGroups,
            Ks = ws.dataStartIndex,
            bs = ws.dataEndIndex,
            Zs = ss.layout,
            Ps = ss.children,
            xs = BG(ss.data, {
              graphicalItems: Gs,
              dataStartIndex: Ks,
              dataEndIndex: bs
            }),
            qs = xs.length,
            ks = (0, Os.jb)(Zs, ns),
            Qs = -1;
          return Gs.reduce((function(ss, ws) {
            var Ms, ls = (void 0 !== ws.type.defaultProps ? DG(DG({}, ws.type.defaultProps), ws.props) : ws.props)[cs],
              Cs = HG("number");
            return ss[ls] ? ss : (Qs++, ks ? Ms = os()(0, qs) : Es && Es[ls] && Es[ls].hasStack ? (Ms = (0, Os.W)(Es[ls].stackGroups, Ks, bs), Ms = ew(Ps, Ms, ls, ns)) : (Ms = (0, Os.tb)(Cs, (0, Os.U)(xs, Gs.filter((function(ss) {
              var ws, Gs, us = cs in ss.props ? ss.props[cs] : null === (ws = ss.type.defaultProps) || void 0 === ws ? void 0 : ws[cs],
                ns = "hide" in ss.props ? ss.props.hide : null === (Gs = ss.type.defaultProps) || void 0 === Gs ? void 0 : Gs.hide;
              return us === ls && !ns
            })), "number", Zs), us.defaultProps.allowDataOverflow), Ms = ew(Ps, Ms, ls, ns)), DG(DG({}, ss), {}, yG({}, ls, DG(DG({
              axisType: ns
            }, us.defaultProps), {}, {
              hide: !0,
              orientation: Us()(zG, "".concat(ns, ".").concat(Qs % 2), null),
              domain: Ms,
              originalDomain: Cs,
              isCategorical: ks,
              layout: Zs
            }))))
          }), {})
        }(ss, {
          Axis: ns,
          graphicalItems: cs,
          axisType: us,
          axisIdKey: Ps,
          stackGroups: Es,
          dataStartIndex: Ks,
          dataEndIndex: bs
        })), qs
      },
      RG = function(ss) {
        var ws = ss.children,
          Gs = ss.defaultShowTooltip,
          us = (0, ys.i)(ws, Xs),
          ns = 0,
          cs = 0;
        return ss.data && 0 !== ss.data.length && (cs = ss.data.length - 1), us && us.props && (us.props.startIndex >= 0 && (ns = us.props.startIndex), us.props.endIndex >= 0 && (cs = us.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: ns,
          dataEndIndex: cs,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Gs)
        }
      },
      WG = function(ss) {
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
      VG = function(ss, ws) {
        return "xAxis" === ws ? ss[ws].width : "yAxis" === ws ? ss[ws].height : void 0
      },
      LG = function(ss) {
        var ws = ss.chartName,
          Gs = ss.GraphicalChild,
          ns = ss.defaultTooltipEventType,
          Es = void 0 === ns ? "axis" : ns,
          bs = ss.validateTooltipEventTypes,
          os = void 0 === bs ? ["axis"] : bs,
          Zs = ss.axisComponents,
          Ps = ss.legendContent,
          qs = ss.formatAxisMap,
          Fs = ss.defaultProps,
          zs = function(ss, ws) {
            var Gs = ws.graphicalItems,
              us = ws.stackGroups,
              ns = ws.offset,
              Es = ws.updateId,
              Ks = ws.dataStartIndex,
              bs = ws.dataEndIndex,
              os = ss.barSize,
              Us = ss.layout,
              Ps = ss.barGap,
              xs = ss.barCategoryGap,
              qs = ss.maxBarSize,
              ks = WG(Us),
              Qs = ks.numericAxisName,
              ls = ks.cateAxisName,
              Cs = function(ss) {
                return !(!ss || !ss.length) && ss.some((function(ss) {
                  var ws = (0, ys.l)(ss && ss.type);
                  return ws && ws.indexOf("Bar") >= 0
                }))
              }(Gs),
              ms = [];
            return Gs.forEach((function(Gs, ks) {
              var gs = BG(ss.data, {
                  graphicalItems: [Gs],
                  dataStartIndex: Ks,
                  dataEndIndex: bs
                }),
                rs = void 0 !== Gs.type.defaultProps ? DG(DG({}, Gs.type.defaultProps), Gs.props) : Gs.props,
                Ds = rs.dataKey,
                Fs = rs.maxBarSize,
                zs = rs["".concat(Qs, "Id")],
                Is = rs["".concat(ls, "Id")],
                es = Zs.reduce((function(ss, Gs) {
                  var us = ws["".concat(Gs.axisType, "Map")],
                    ns = rs["".concat(Gs.axisType, "Id")];
                  us && us[ns] || "zAxis" === Gs.axisType || (0, Ms.e)(!1);
                  var cs = us[ns];
                  return DG(DG({}, ss), {}, yG(yG({}, Gs.axisType, cs), "".concat(Gs.axisType, "Ticks"), (0, Os.bb)(cs)))
                }), {}),
                Bs = es[ls],
                Hs = es["".concat(ls, "Ticks")],
                Ts = us && us[zs] && us[zs].hasStack && (0, Os.$)(Gs, us[zs].stackGroups),
                hs = (0, ys.l)(Gs.type).indexOf("Bar") >= 0,
                Ss = (0, Os.u)(Bs, Hs),
                ts = [],
                Rs = Cs && (0, Os.A)({
                  barSize: os,
                  stackGroups: us,
                  totalSize: VG(es, ls)
                });
              if (hs) {
                var Ws, Vs, Ls = cs()(Fs) ? qs : Fs,
                  ps = null !== (Ws = null !== (Vs = (0, Os.u)(Bs, Hs, !0)) && void 0 !== Vs ? Vs : Ls) && void 0 !== Ws ? Ws : 0;
                ts = (0, Os.x)({
                  barGap: Ps,
                  barCategoryGap: xs,
                  bandSize: ps !== Ss ? ps : Ss,
                  sizeList: Rs[Is],
                  maxBarSize: Ls
                }), ps !== Ss && (ts = ts.map((function(ss) {
                  return DG(DG({}, ss), {}, {
                    position: DG(DG({}, ss.position), {}, {
                      offset: ss.position.offset - ps / 2
                    })
                  })
                })))
              }
              var vs = Gs && Gs.type && Gs.type.getComposedData;
              vs && ms.push({
                props: DG(DG({}, vs(DG(DG({}, es), {}, {
                  displayedData: gs,
                  props: ss,
                  dataKey: Ds,
                  item: Gs,
                  bandSize: Ss,
                  barPosition: ts,
                  offset: ns,
                  stackedData: Ts,
                  layout: Us,
                  dataStartIndex: Ks,
                  dataEndIndex: bs
                }))), {}, yG(yG(yG({
                  key: Gs.key || "item-".concat(ks)
                }, Qs, es[Qs]), ls, es[ls]), "animationId", Es)),
                childIndex: (0, ys.u)(Gs, ss.children),
                item: Gs
              })
            })), ms
          },
          es = function(ss, us) {
            var ns = ss.props,
              cs = ss.dataStartIndex,
              Es = ss.dataEndIndex,
              Ks = ss.updateId;
            if (!(0, ys.B)({
                props: ns
              })) return null;
            var bs = ns.children,
              os = ns.layout,
              Ps = ns.stackOffset,
              ks = ns.data,
              Qs = ns.reverseStackOrder,
              Ms = WG(os),
              ls = Ms.numericAxisName,
              Cs = Ms.cateAxisName,
              ms = (0, ys.e)(bs, Gs),
              rs = (0, Os.Z)(ks, ms, "".concat(ls, "Id"), "".concat(Cs, "Id"), Ps, Qs),
              Ds = Zs.reduce((function(ss, ws) {
                var Gs = "".concat(ws.axisType, "Map");
                return DG(DG({}, ss), {}, yG({}, Gs, tG(ns, DG(DG({}, ws), {}, {
                  graphicalItems: ms,
                  stackGroups: ws.axisType === ls && rs,
                  dataStartIndex: cs,
                  dataEndIndex: Es
                }))))
              }), {}),
              Fs = function(ss, ws) {
                var Gs = ss.props,
                  us = ss.graphicalItems,
                  ns = ss.xAxisMap,
                  cs = void 0 === ns ? {} : ns,
                  Es = ss.yAxisMap,
                  Ks = void 0 === Es ? {} : Es,
                  bs = Gs.width,
                  os = Gs.height,
                  Zs = Gs.children,
                  Ps = Gs.margin || {},
                  xs = (0, ys.i)(Zs, Xs),
                  qs = (0, ys.i)(Zs, gs.c),
                  ks = Object.keys(Ks).reduce((function(ss, ws) {
                    var Gs = Ks[ws],
                      us = Gs.orientation;
                    return Gs.mirror || Gs.hide ? ss : DG(DG({}, ss), {}, yG({}, us, ss[us] + Gs.width))
                  }), {
                    left: Ps.left || 0,
                    right: Ps.right || 0
                  }),
                  Qs = Object.keys(cs).reduce((function(ss, ws) {
                    var Gs = cs[ws],
                      us = Gs.orientation;
                    return Gs.mirror || Gs.hide ? ss : DG(DG({}, ss), {}, yG({}, us, Us()(ss, "".concat(us)) + Gs.height))
                  }), {
                    top: Ps.top || 0,
                    bottom: Ps.bottom || 0
                  }),
                  Ms = DG(DG({}, Qs), ks),
                  ls = Ms.bottom;
                xs && (Ms.bottom += xs.props.height || Xs.defaultProps.height), qs && ws && (Ms = (0, Os.e)(Ms, us, Gs, ws));
                var Cs = bs - Ms.left - Ms.right,
                  ms = os - Ms.top - Ms.bottom;
                return DG(DG({
                  brushBottom: ls
                }, Ms), {}, {
                  width: Math.max(Cs, 0),
                  height: Math.max(ms, 0)
                })
              }(DG(DG({}, Ds), {}, {
                props: ns,
                graphicalItems: ms
              }), null === us || void 0 === us ? void 0 : us.legendBBox);
            Object.keys(Ds).forEach((function(ss) {
              Ds[ss] = qs(ns, Ds[ss], Fs, ss.replace("Map", ""), ws)
            }));
            var es = function(ss) {
                var ws = (0, Is.h)(ss),
                  Gs = (0, Os.bb)(ws, !1, !0);
                return {
                  tooltipTicks: Gs,
                  orderedTooltipTicks: xs()(Gs, (function(ss) {
                    return ss.coordinate
                  })),
                  tooltipAxis: ws,
                  tooltipAxisBandSize: (0, Os.u)(ws, Gs)
                }
              }(Ds["".concat(Cs, "Map")]),
              Bs = zs(ns, DG(DG({}, Ds), {}, {
                dataStartIndex: cs,
                dataEndIndex: Es,
                updateId: Ks,
                graphicalItems: ms,
                stackGroups: rs,
                offset: Fs
              }));
            return DG(DG({
              formattedGraphicalItems: Bs,
              graphicalItems: ms,
              offset: Fs,
              stackGroups: rs
            }, es), Ds)
          },
          Bs = function(ss) {
            function Gs(ss) {
              var ns, Es, bs;
              return function(ss, ws) {
                if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
              }(this, Gs), yG(bs = kG(this, Gs, [ss]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), yG(bs, "accessibilityManager", new pw), yG(bs, "handleLegendBBoxUpdate", (function(ss) {
                if (ss) {
                  var ws = bs.state,
                    Gs = ws.dataStartIndex,
                    us = ws.dataEndIndex,
                    ns = ws.updateId;
                  bs.setState(DG({
                    legendBBox: ss
                  }, es({
                    props: bs.props,
                    dataStartIndex: Gs,
                    dataEndIndex: us,
                    updateId: ns
                  }, DG(DG({}, bs.state), {}, {
                    legendBBox: ss
                  }))))
                }
              })), yG(bs, "handleReceiveSyncEvent", (function(ss, ws, Gs) {
                if (bs.props.syncId === ss) {
                  if (Gs === bs.eventEmitterSymbol && "function" !== typeof bs.props.syncMethod) return;
                  bs.applySyncEvent(ws)
                }
              })), yG(bs, "handleBrushChange", (function(ss) {
                var ws = ss.startIndex,
                  Gs = ss.endIndex;
                if (ws !== bs.state.dataStartIndex || Gs !== bs.state.dataEndIndex) {
                  var us = bs.state.updateId;
                  bs.setState((function() {
                    return DG({
                      dataStartIndex: ws,
                      dataEndIndex: Gs
                    }, es({
                      props: bs.props,
                      dataStartIndex: ws,
                      dataEndIndex: Gs,
                      updateId: us
                    }, bs.state))
                  })), bs.triggerSyncEvent({
                    dataStartIndex: ws,
                    dataEndIndex: Gs
                  })
                }
              })), yG(bs, "handleMouseEnter", (function(ss) {
                var ws = bs.getMouseInfo(ss);
                if (ws) {
                  var Gs = DG(DG({}, ws), {}, {
                    isTooltipActive: !0
                  });
                  bs.setState(Gs), bs.triggerSyncEvent(Gs);
                  var us = bs.props.onMouseEnter;
                  Ks()(us) && us(Gs, ss)
                }
              })), yG(bs, "triggeredAfterMouseMove", (function(ss) {
                var ws = bs.getMouseInfo(ss),
                  Gs = ws ? DG(DG({}, ws), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                bs.setState(Gs), bs.triggerSyncEvent(Gs);
                var us = bs.props.onMouseMove;
                Ks()(us) && us(Gs, ss)
              })), yG(bs, "handleItemMouseEnter", (function(ss) {
                bs.setState((function() {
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
              })), yG(bs, "handleItemMouseLeave", (function() {
                bs.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), yG(bs, "handleMouseMove", (function(ss) {
                ss.persist(), bs.throttleTriggeredAfterMouseMove(ss)
              })), yG(bs, "handleMouseLeave", (function(ss) {
                bs.throttleTriggeredAfterMouseMove.cancel();
                var ws = {
                  isTooltipActive: !1
                };
                bs.setState(ws), bs.triggerSyncEvent(ws);
                var Gs = bs.props.onMouseLeave;
                Ks()(Gs) && Gs(ws, ss)
              })), yG(bs, "handleOuterEvent", (function(ss) {
                var ws, Gs = (0, ys.m)(ss),
                  us = Us()(bs.props, "".concat(Gs));
                Gs && Ks()(us) && us(null !== (ws = /.*touch.*/i.test(Gs) ? bs.getMouseInfo(ss.changedTouches[0]) : bs.getMouseInfo(ss)) && void 0 !== ws ? ws : {}, ss)
              })), yG(bs, "handleClick", (function(ss) {
                var ws = bs.getMouseInfo(ss);
                if (ws) {
                  var Gs = DG(DG({}, ws), {}, {
                    isTooltipActive: !0
                  });
                  bs.setState(Gs), bs.triggerSyncEvent(Gs);
                  var us = bs.props.onClick;
                  Ks()(us) && us(Gs, ss)
                }
              })), yG(bs, "handleMouseDown", (function(ss) {
                var ws = bs.props.onMouseDown;
                Ks()(ws) && ws(bs.getMouseInfo(ss), ss)
              })), yG(bs, "handleMouseUp", (function(ss) {
                var ws = bs.props.onMouseUp;
                Ks()(ws) && ws(bs.getMouseInfo(ss), ss)
              })), yG(bs, "handleTouchMove", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && bs.throttleTriggeredAfterMouseMove(ss.changedTouches[0])
              })), yG(bs, "handleTouchStart", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && bs.handleMouseDown(ss.changedTouches[0])
              })), yG(bs, "handleTouchEnd", (function(ss) {
                null != ss.changedTouches && ss.changedTouches.length > 0 && bs.handleMouseUp(ss.changedTouches[0])
              })), yG(bs, "handleDoubleClick", (function(ss) {
                var ws = bs.props.onDoubleClick;
                Ks()(ws) && ws(bs.getMouseInfo(ss), ss)
              })), yG(bs, "handleContextMenu", (function(ss) {
                var ws = bs.props.onContextMenu;
                Ks()(ws) && ws(bs.getMouseInfo(ss), ss)
              })), yG(bs, "triggerSyncEvent", (function(ss) {
                void 0 !== bs.props.syncId && hw.emit(Sw, bs.props.syncId, ss, bs.eventEmitterSymbol)
              })), yG(bs, "applySyncEvent", (function(ss) {
                var ws = bs.props,
                  Gs = ws.layout,
                  us = ws.syncMethod,
                  ns = bs.state.updateId,
                  cs = ss.dataStartIndex,
                  Es = ss.dataEndIndex;
                if (void 0 !== ss.dataStartIndex || void 0 !== ss.dataEndIndex) bs.setState(DG({
                  dataStartIndex: cs,
                  dataEndIndex: Es
                }, es({
                  props: bs.props,
                  dataStartIndex: cs,
                  dataEndIndex: Es,
                  updateId: ns
                }, bs.state)));
                else if (void 0 !== ss.activeTooltipIndex) {
                  var Ks = ss.chartX,
                    os = ss.chartY,
                    Zs = ss.activeTooltipIndex,
                    Us = bs.state,
                    Ps = Us.offset,
                    xs = Us.tooltipTicks;
                  if (!Ps) return;
                  if ("function" === typeof us) Zs = us(xs, ss);
                  else if ("value" === us) {
                    Zs = -1;
                    for (var qs = 0; qs < xs.length; qs++)
                      if (xs[qs].value === ss.activeLabel) {
                        Zs = qs;
                        break
                      }
                  }
                  var ks = DG(DG({}, Ps), {}, {
                      x: Ps.left,
                      y: Ps.top
                    }),
                    Qs = Math.min(Ks, ks.x + ks.width),
                    Ms = Math.min(os, ks.y + ks.height),
                    ls = xs[Zs] && xs[Zs].value,
                    Cs = TG(bs.state, bs.props.data, Zs),
                    ms = xs[Zs] ? {
                      x: "horizontal" === Gs ? xs[Zs].coordinate : Qs,
                      y: "horizontal" === Gs ? Ms : xs[Zs].coordinate
                    } : IG;
                  bs.setState(DG(DG({}, ss), {}, {
                    activeLabel: ls,
                    activeCoordinate: ms,
                    activePayload: Cs,
                    activeTooltipIndex: Zs
                  }))
                } else bs.setState(ss)
              })), yG(bs, "renderCursor", (function(ss) {
                var Gs, ns = bs.state,
                  cs = ns.isTooltipActive,
                  Es = ns.activeCoordinate,
                  Ks = ns.activePayload,
                  os = ns.offset,
                  Zs = ns.activeTooltipIndex,
                  Us = ns.tooltipAxisBandSize,
                  Ps = bs.getTooltipEventType(),
                  xs = null !== (Gs = ss.props.active) && void 0 !== Gs ? Gs : cs,
                  qs = bs.props.layout,
                  ks = ss.key || "_recharts-cursor";
                return us.createElement(KG, {
                  key: ks,
                  activeCoordinate: Es,
                  activePayload: Ks,
                  activeTooltipIndex: Zs,
                  chartName: ws,
                  element: ss,
                  isActive: xs,
                  layout: qs,
                  offset: os,
                  tooltipAxisBandSize: Us,
                  tooltipEventType: Ps
                })
              })), yG(bs, "renderPolarAxis", (function(ss, ws, Gs) {
                var ns = Us()(ss, "type.axisType"),
                  cs = Us()(bs.state, "".concat(ns, "Map")),
                  Es = ss.type.defaultProps,
                  Ks = void 0 !== Es ? DG(DG({}, Es), ss.props) : ss.props,
                  os = cs && cs[Ks["".concat(ns, "Id")]];
                return (0, us.cloneElement)(ss, DG(DG({}, os), {}, {
                  className: (0, Qs.b)(ns, os.className),
                  key: ss.key || "".concat(ws, "-").concat(Gs),
                  ticks: (0, Os.bb)(os, !0)
                }))
              })), yG(bs, "renderPolarGrid", (function(ss) {
                var ws = ss.props,
                  Gs = ws.radialLines,
                  ns = ws.polarAngles,
                  cs = ws.polarRadius,
                  Es = bs.state,
                  Ks = Es.radiusAxisMap,
                  os = Es.angleAxisMap,
                  Zs = (0, Is.h)(Ks),
                  Us = (0, Is.h)(os),
                  Ps = Us.cx,
                  xs = Us.cy,
                  qs = Us.innerRadius,
                  ks = Us.outerRadius;
                return (0, us.cloneElement)(ss, {
                  polarAngles: Array.isArray(ns) ? ns : (0, Os.bb)(Us, !0).map((function(ss) {
                    return ss.coordinate
                  })),
                  polarRadius: Array.isArray(cs) ? cs : (0, Os.bb)(Zs, !0).map((function(ss) {
                    return ss.coordinate
                  })),
                  cx: Ps,
                  cy: xs,
                  innerRadius: qs,
                  outerRadius: ks,
                  key: ss.key || "polar-grid",
                  radialLines: Gs
                })
              })), yG(bs, "renderLegend", (function() {
                var ss = bs.state.formattedGraphicalItems,
                  ws = bs.props,
                  Gs = ws.children,
                  ns = ws.width,
                  cs = ws.height,
                  Es = bs.props.margin || {},
                  Ks = ns - (Es.left || 0) - (Es.right || 0),
                  os = (0, ds.b)({
                    children: Gs,
                    formattedGraphicalItems: ss,
                    legendWidth: Ks,
                    legendContent: Ps
                  });
                if (!os) return null;
                var Zs = os.item,
                  Us = xG(os, bG);
                return (0, us.cloneElement)(Zs, DG(DG({}, Us), {}, {
                  chartWidth: ns,
                  chartHeight: cs,
                  margin: Es,
                  onBBoxUpdate: bs.handleLegendBBoxUpdate
                }))
              })), yG(bs, "renderTooltip", (function() {
                var ss, ws = bs.props,
                  Gs = ws.children,
                  ns = ws.accessibilityLayer,
                  cs = (0, ys.i)(Gs, ms.b);
                if (!cs) return null;
                var Es = bs.state,
                  Ks = Es.isTooltipActive,
                  os = Es.activeCoordinate,
                  Zs = Es.activePayload,
                  Us = Es.activeLabel,
                  Ps = Es.offset,
                  xs = null !== (ss = cs.props.active) && void 0 !== ss ? ss : Ks;
                return (0, us.cloneElement)(cs, {
                  viewBox: DG(DG({}, Ps), {}, {
                    x: Ps.left,
                    y: Ps.top
                  }),
                  active: xs,
                  label: Us,
                  payload: xs ? Zs : [],
                  coordinate: os,
                  accessibilityLayer: ns
                })
              })), yG(bs, "renderBrush", (function(ss) {
                var ws = bs.props,
                  Gs = ws.margin,
                  ns = ws.data,
                  cs = bs.state,
                  Es = cs.offset,
                  Ks = cs.dataStartIndex,
                  os = cs.dataEndIndex,
                  Zs = cs.updateId;
                return (0, us.cloneElement)(ss, {
                  key: ss.key || "_recharts-brush",
                  onChange: (0, Os.n)(bs.handleBrushChange, ss.props.onChange),
                  data: ns,
                  x: (0, Is.z)(ss.props.x) ? ss.props.x : Es.left,
                  y: (0, Is.z)(ss.props.y) ? ss.props.y : Es.top + Es.height + Es.brushBottom - (Gs.bottom || 0),
                  width: (0, Is.z)(ss.props.width) ? ss.props.width : Es.width,
                  startIndex: Ks,
                  endIndex: os,
                  updateId: "brush-".concat(Zs)
                })
              })), yG(bs, "renderReferenceElement", (function(ss, ws, Gs) {
                if (!ss) return null;
                var ns = bs.clipPathId,
                  cs = bs.state,
                  Es = cs.xAxisMap,
                  Ks = cs.yAxisMap,
                  os = cs.offset,
                  Zs = ss.type.defaultProps || {},
                  Us = ss.props,
                  Ps = Us.xAxisId,
                  xs = void 0 === Ps ? Zs.xAxisId : Ps,
                  qs = Us.yAxisId,
                  ks = void 0 === qs ? Zs.yAxisId : qs;
                return (0, us.cloneElement)(ss, {
                  key: ss.key || "".concat(ws, "-").concat(Gs),
                  xAxis: Es[xs],
                  yAxis: Ks[ks],
                  viewBox: {
                    x: os.left,
                    y: os.top,
                    width: os.width,
                    height: os.height
                  },
                  clipPathId: ns
                })
              })), yG(bs, "renderActivePoints", (function(ss) {
                var ws = ss.item,
                  us = ss.activePoint,
                  ns = ss.basePoint,
                  cs = ss.childIndex,
                  Es = ss.isRange,
                  Ks = [],
                  bs = ws.props.key,
                  os = void 0 !== ws.item.type.defaultProps ? DG(DG({}, ws.item.type.defaultProps), ws.item.props) : ws.item.props,
                  Zs = os.activeDot,
                  Us = DG(DG({
                    index: cs,
                    dataKey: os.dataKey,
                    cx: us.x,
                    cy: us.y,
                    r: 4,
                    fill: (0, Os.X)(ws.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: us.payload,
                    value: us.value
                  }, (0, ys.c)(Zs, !1)), (0, tw.l)(Zs));
                return Ks.push(Gs.renderActiveDot(Zs, Us, "".concat(bs, "-activePoint-").concat(cs))), ns ? Ks.push(Gs.renderActiveDot(Zs, DG(DG({}, Us), {}, {
                  cx: ns.x,
                  cy: ns.y
                }), "".concat(bs, "-basePoint-").concat(cs))) : Es && Ks.push(null), Ks
              })), yG(bs, "renderGraphicChild", (function(ss, ws, Gs) {
                var ns = bs.filterFormatItem(ss, ws, Gs);
                if (!ns) return null;
                var Es = bs.getTooltipEventType(),
                  Ks = bs.state,
                  os = Ks.isTooltipActive,
                  Zs = Ks.tooltipAxis,
                  Us = Ks.activeTooltipIndex,
                  Ps = Ks.activeLabel,
                  xs = bs.props.children,
                  qs = (0, ys.i)(xs, ms.b),
                  ks = ns.props,
                  Qs = ks.points,
                  Ms = ks.isRange,
                  ls = ks.baseLine,
                  Cs = void 0 !== ns.item.type.defaultProps ? DG(DG({}, ns.item.type.defaultProps), ns.item.props) : ns.item.props,
                  gs = Cs.activeDot,
                  rs = Cs.hide,
                  Ds = Cs.activeBar,
                  Fs = Cs.activeShape,
                  zs = Boolean(!rs && os && qs && (gs || Ds || Fs)),
                  es = {};
                "axis" !== Es && qs && "click" === qs.props.trigger ? es = {
                  onClick: (0, Os.n)(bs.handleItemMouseEnter, ss.props.onClick)
                } : "axis" !== Es && (es = {
                  onMouseLeave: (0, Os.n)(bs.handleItemMouseLeave, ss.props.onMouseLeave),
                  onMouseEnter: (0, Os.n)(bs.handleItemMouseEnter, ss.props.onMouseEnter)
                });
                var Bs = (0, us.cloneElement)(ss, DG(DG({}, ns.props), es));
                if (zs) {
                  if (!(Us >= 0)) {
                    var Hs, Ts = (null !== (Hs = bs.getItemByXY(bs.state.activeCoordinate)) && void 0 !== Hs ? Hs : {
                        graphicalItem: Bs
                      }).graphicalItem,
                      hs = Ts.item,
                      Ss = void 0 === hs ? ss : hs,
                      ts = Ts.childIndex,
                      Rs = DG(DG(DG({}, ns.props), es), {}, {
                        activeIndex: ts
                      });
                    return [(0, us.cloneElement)(Ss, Rs), null, null]
                  }
                  var Ws, Vs;
                  if (Zs.dataKey && !Zs.allowDuplicatedCategory) {
                    var Ls = "function" === typeof Zs.dataKey ? function(ss) {
                      return "function" === typeof Zs.dataKey ? Zs.dataKey(ss.payload) : null
                    } : "payload.".concat(Zs.dataKey.toString());
                    Ws = (0, Is.d)(Qs, Ls, Ps), Vs = Ms && ls && (0, Is.d)(ls, Ls, Ps)
                  } else Ws = null === Qs || void 0 === Qs ? void 0 : Qs[Us], Vs = Ms && ls && ls[Us];
                  if (Fs || Ds) {
                    var ps = void 0 !== ss.props.activeIndex ? ss.props.activeIndex : Us;
                    return [(0, us.cloneElement)(ss, DG(DG(DG({}, ns.props), es), {}, {
                      activeIndex: ps
                    })), null, null]
                  }
                  if (!cs()(Ws)) return [Bs].concat(CG(bs.renderActivePoints({
                    item: ns,
                    activePoint: Ws,
                    basePoint: Vs,
                    childIndex: Us,
                    isRange: Ms
                  })))
                }
                return Ms ? [Bs, null, null] : [Bs, null]
              })), yG(bs, "renderCustomized", (function(ss, ws, Gs) {
                return (0, us.cloneElement)(ss, DG(DG({
                  key: "recharts-customized-".concat(Gs)
                }, bs.props), bs.state))
              })), yG(bs, "renderMap", {
                CartesianGrid: {
                  handler: eG,
                  once: !0
                },
                ReferenceArea: {
                  handler: bs.renderReferenceElement
                },
                ReferenceLine: {
                  handler: eG
                },
                ReferenceDot: {
                  handler: bs.renderReferenceElement
                },
                XAxis: {
                  handler: eG
                },
                YAxis: {
                  handler: eG
                },
                Brush: {
                  handler: bs.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: bs.renderGraphicChild
                },
                Line: {
                  handler: bs.renderGraphicChild
                },
                Area: {
                  handler: bs.renderGraphicChild
                },
                Radar: {
                  handler: bs.renderGraphicChild
                },
                RadialBar: {
                  handler: bs.renderGraphicChild
                },
                Scatter: {
                  handler: bs.renderGraphicChild
                },
                Pie: {
                  handler: bs.renderGraphicChild
                },
                Funnel: {
                  handler: bs.renderGraphicChild
                },
                Tooltip: {
                  handler: bs.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: bs.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: bs.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: bs.renderPolarAxis
                },
                Customized: {
                  handler: bs.renderCustomized
                }
              }), bs.clipPathId = "".concat(null !== (ns = ss.id) && void 0 !== ns ? ns : (0, Is.I)("recharts"), "-clip"), bs.throttleTriggeredAfterMouseMove = ks()(bs.triggeredAfterMouseMove, null !== (Es = ss.throttleDelay) && void 0 !== Es ? Es : 1e3 / 60), bs.state = {}, bs
            }
            return function(ss, ws) {
              if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
              ss.prototype = Object.create(ws && ws.prototype, {
                constructor: {
                  value: ss,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ss, "prototype", {
                writable: !1
              }), ws && lG(ss, ws)
            }(Gs, ss), ns = Gs, bs = [{
              key: "componentDidMount",
              value: function() {
                var ss, ws;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ss = this.props.margin.left) && void 0 !== ss ? ss : 0,
                    top: null !== (ws = this.props.margin.top) && void 0 !== ws ? ws : 0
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
                  ws = ss.children,
                  Gs = ss.data,
                  us = ss.height,
                  ns = ss.layout,
                  cs = (0, ys.i)(ws, ms.b);
                if (cs) {
                  var Es = cs.props.defaultIndex;
                  if (!("number" !== typeof Es || Es < 0 || Es > this.state.tooltipTicks.length - 1)) {
                    var Ks = this.state.tooltipTicks[Es] && this.state.tooltipTicks[Es].value,
                      bs = TG(this.state, Gs, Es, Ks),
                      os = this.state.tooltipTicks[Es].coordinate,
                      Zs = (this.state.offset.top + us) / 2,
                      Us = "horizontal" === ns ? {
                        x: os,
                        y: Zs
                      } : {
                        y: os,
                        x: Zs
                      },
                      Ps = this.state.formattedGraphicalItems.find((function(ss) {
                        return "Scatter" === ss.item.type.name
                      }));
                    Ps && (Us = DG(DG({}, Us), Ps.props.points[Es].tooltipPosition), bs = Ps.props.points[Es].tooltipPayload);
                    var xs = {
                      activeTooltipIndex: Es,
                      isTooltipActive: !0,
                      activeLabel: Ks,
                      activePayload: bs,
                      activeCoordinate: Us
                    };
                    this.setState(xs), this.renderCursor(cs), this.accessibilityManager.setIndex(Es)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ss, ws) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== ws.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ss.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ss.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Gs = this.props.margin.left) && void 0 !== Gs ? Gs : 0,
                    top: null !== (us = this.props.margin.top) && void 0 !== us ? us : 0
                  }
                }), null) : null;
                var Gs, us
              }
            }, {
              key: "componentDidUpdate",
              value: function(ss) {
                (0, ys.r)([(0, ys.i)(ss.children, ms.b)], [(0, ys.i)(this.props.children, ms.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ss = (0, ys.i)(this.props.children, ms.b);
                if (ss && "boolean" === typeof ss.props.shared) {
                  var ws = ss.props.shared ? "axis" : "item";
                  return os.indexOf(ws) >= 0 ? ws : Es
                }
                return Es
              }
            }, {
              key: "getMouseInfo",
              value: function(ss) {
                if (!this.container) return null;
                var ws = this.container,
                  Gs = ws.getBoundingClientRect(),
                  us = (0, As.d)(Gs),
                  ns = {
                    chartX: Math.round(ss.pageX - us.left),
                    chartY: Math.round(ss.pageY - us.top)
                  },
                  cs = Gs.width / ws.offsetWidth || 1,
                  Es = this.inRange(ns.chartX, ns.chartY, cs);
                if (!Es) return null;
                var Ks = this.state,
                  bs = Ks.xAxisMap,
                  os = Ks.yAxisMap,
                  Zs = this.getTooltipEventType(),
                  Us = hG(this.state, this.props.data, this.props.layout, Es);
                if ("axis" !== Zs && bs && os) {
                  var Ps = (0, Is.h)(bs).scale,
                    xs = (0, Is.h)(os).scale,
                    qs = Ps && Ps.invert ? Ps.invert(ns.chartX) : null,
                    ks = xs && xs.invert ? xs.invert(ns.chartY) : null;
                  return DG(DG({}, ns), {}, {
                    xValue: qs,
                    yValue: ks
                  }, Us)
                }
                return Us ? DG(DG({}, ns), Us) : null
              }
            }, {
              key: "inRange",
              value: function(ss, ws) {
                var Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  us = this.props.layout,
                  ns = ss / Gs,
                  cs = ws / Gs;
                if ("horizontal" === us || "vertical" === us) {
                  var Es = this.state.offset;
                  return ns >= Es.left && ns <= Es.left + Es.width && cs >= Es.top && cs <= Es.top + Es.height ? {
                    x: ns,
                    y: cs
                  } : null
                }
                var Ks = this.state,
                  bs = Ks.angleAxisMap,
                  os = Ks.radiusAxisMap;
                if (bs && os) {
                  var Zs = (0, Is.h)(bs);
                  return (0, Bw.h)({
                    x: ns,
                    y: cs
                  }, Zs)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ss = this.props.children,
                  ws = this.getTooltipEventType(),
                  Gs = (0, ys.i)(ss, ms.b),
                  us = {};
                return Gs && "axis" === ws && (us = "click" === Gs.props.trigger ? {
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
                }), DG(DG({}, (0, tw.l)(this.props, this.handleOuterEvent)), us)
              }
            }, {
              key: "addListener",
              value: function() {
                hw.on(Sw, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                hw.removeListener(Sw, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ss, ws, Gs) {
                for (var us = this.state.formattedGraphicalItems, ns = 0, cs = us.length; ns < cs; ns++) {
                  var Es = us[ns];
                  if (Es.item === ss || Es.props.key === ss.key || ws === (0, ys.l)(Es.item.type) && Gs === Es.childIndex) return Es
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ss = this.clipPathId,
                  ws = this.state.offset,
                  Gs = ws.left,
                  ns = ws.top,
                  cs = ws.height,
                  Es = ws.width;
                return us.createElement("defs", null, us.createElement("clipPath", {
                  id: ss
                }, us.createElement("rect", {
                  x: Gs,
                  y: ns,
                  height: cs,
                  width: Es
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ss = this.state.xAxisMap;
                return ss ? Object.entries(ss).reduce((function(ss, ws) {
                  var Gs = PG(ws, 2),
                    us = Gs[0],
                    ns = Gs[1];
                  return DG(DG({}, ss), {}, yG({}, us, ns.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ss = this.state.yAxisMap;
                return ss ? Object.entries(ss).reduce((function(ss, ws) {
                  var Gs = PG(ws, 2),
                    us = Gs[0],
                    ns = Gs[1];
                  return DG(DG({}, ss), {}, yG({}, us, ns.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ss) {
                var ws;
                return null === (ws = this.state.xAxisMap) || void 0 === ws || null === (ws = ws[ss]) || void 0 === ws ? void 0 : ws.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ss) {
                var ws;
                return null === (ws = this.state.yAxisMap) || void 0 === ws || null === (ws = ws[ss]) || void 0 === ws ? void 0 : ws.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ss) {
                var ws = this.state,
                  Gs = ws.formattedGraphicalItems,
                  us = ws.activeItem;
                if (Gs && Gs.length)
                  for (var ns = 0, cs = Gs.length; ns < cs; ns++) {
                    var Es = Gs[ns],
                      Ks = Es.props,
                      bs = Es.item,
                      os = void 0 !== bs.type.defaultProps ? DG(DG({}, bs.type.defaultProps), bs.props) : bs.props,
                      Zs = (0, ys.l)(bs.type);
                    if ("Bar" === Zs) {
                      var Us = (Ks.data || []).find((function(ws) {
                        return (0, Ds.i)(ss, ws)
                      }));
                      if (Us) return {
                        graphicalItem: Es,
                        payload: Us
                      }
                    } else if ("RadialBar" === Zs) {
                      var Ps = (Ks.data || []).find((function(ws) {
                        return (0, Bw.h)(ss, ws)
                      }));
                      if (Ps) return {
                        graphicalItem: Es,
                        payload: Ps
                      }
                    } else if ((0, vw.i)(Es, us) || (0, vw.k)(Es, us) || (0, vw.n)(Es, us)) {
                      var xs = (0, vw.f)({
                          graphicalItem: Es,
                          activeTooltipItem: us,
                          itemData: os.data
                        }),
                        qs = void 0 === os.activeIndex ? xs : os.activeIndex;
                      return {
                        graphicalItem: DG(DG({}, Es), {}, {
                          childIndex: qs
                        }),
                        payload: (0, vw.n)(Es, us) ? os.data[xs] : Es.props.data[xs]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ss = this;
                if (!(0, ys.B)(this)) return null;
                var ws, Gs, ns = this.props,
                  cs = ns.children,
                  Es = ns.className,
                  Ks = ns.width,
                  bs = ns.height,
                  os = ns.style,
                  Zs = ns.compact,
                  Us = ns.title,
                  Ps = ns.desc,
                  xs = xG(ns, oG),
                  qs = (0, ys.c)(xs, !1);
                if (Zs) return us.createElement(jG.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, us.createElement(ls.b, UG({}, qs, {
                  width: Ks,
                  height: bs,
                  title: Us,
                  desc: Ps
                }), this.renderClipPath(), (0, ys.x)(cs, this.renderMap)));
                this.props.accessibilityLayer && (qs.tabIndex = null !== (ws = this.props.tabIndex) && void 0 !== ws ? ws : 0, qs.role = null !== (Gs = this.props.role) && void 0 !== Gs ? Gs : "application", qs.onKeyDown = function(ws) {
                  ss.accessibilityManager.keyboardEvent(ws)
                }, qs.onFocus = function() {
                  ss.accessibilityManager.focus()
                });
                var ks = this.parseEventsOfWrapper();
                return us.createElement(jG.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, us.createElement("div", UG({
                  className: (0, Qs.b)("recharts-wrapper", Es),
                  style: DG({
                    position: "relative",
                    cursor: "default",
                    width: Ks,
                    height: bs
                  }, os)
                }, ks, {
                  ref: function(ws) {
                    ss.container = ws
                  }
                }), us.createElement(ls.b, UG({}, qs, {
                  width: Ks,
                  height: bs,
                  title: Us,
                  desc: Ps,
                  style: OG
                }), this.renderClipPath(), (0, ys.x)(cs, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], bs && qG(ns.prototype, bs), Zs && qG(ns, Zs), Object.defineProperty(ns, "prototype", {
              writable: !1
            }), ns;
            var ns, bs, Zs
          }(us.Component);
        yG(Bs, "displayName", ws), yG(Bs, "defaultProps", DG({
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
        }, Fs)), yG(Bs, "getDerivedStateFromProps", (function(ss, ws) {
          var Gs = ss.dataKey,
            us = ss.data,
            ns = ss.children,
            Es = ss.width,
            Ks = ss.height,
            bs = ss.layout,
            os = ss.stackOffset,
            Zs = ss.margin,
            Us = ws.dataStartIndex,
            Ps = ws.dataEndIndex;
          if (void 0 === ws.updateId) {
            var xs = RG(ss);
            return DG(DG(DG({}, xs), {}, {
              updateId: 0
            }, es(DG(DG({
              props: ss
            }, xs), {}, {
              updateId: 0
            }), ws)), {}, {
              prevDataKey: Gs,
              prevData: us,
              prevWidth: Es,
              prevHeight: Ks,
              prevLayout: bs,
              prevStackOffset: os,
              prevMargin: Zs,
              prevChildren: ns
            })
          }
          if (Gs !== ws.prevDataKey || us !== ws.prevData || Es !== ws.prevWidth || Ks !== ws.prevHeight || bs !== ws.prevLayout || os !== ws.prevStackOffset || !(0, Hw.c)(Zs, ws.prevMargin)) {
            var qs = RG(ss),
              ks = {
                chartX: ws.chartX,
                chartY: ws.chartY,
                isTooltipActive: ws.isTooltipActive
              },
              Qs = DG(DG({}, hG(ws, us, bs)), {}, {
                updateId: ws.updateId + 1
              }),
              Ms = DG(DG(DG({}, qs), ks), Qs);
            return DG(DG(DG({}, Ms), es(DG({
              props: ss
            }, Ms), ws)), {}, {
              prevDataKey: Gs,
              prevData: us,
              prevWidth: Es,
              prevHeight: Ks,
              prevLayout: bs,
              prevStackOffset: os,
              prevMargin: Zs,
              prevChildren: ns
            })
          }
          if (!(0, ys.r)(ns, ws.prevChildren)) {
            var ls, Cs, ms, gs, rs = (0, ys.i)(ns, Xs),
              Ds = rs && null !== (ls = null === (Cs = rs.props) || void 0 === Cs ? void 0 : Cs.startIndex) && void 0 !== ls ? ls : Us,
              Fs = rs && null !== (ms = null === (gs = rs.props) || void 0 === gs ? void 0 : gs.endIndex) && void 0 !== ms ? ms : Ps,
              zs = Ds !== Us || Fs !== Ps,
              Os = !cs()(us) && !zs ? ws.updateId : ws.updateId + 1;
            return DG(DG({
              updateId: Os
            }, es(DG(DG({
              props: ss
            }, ws), {}, {
              updateId: Os,
              dataStartIndex: Ds,
              dataEndIndex: Fs
            }), ws)), {}, {
              prevChildren: ns,
              dataStartIndex: Ds,
              dataEndIndex: Fs
            })
          }
          return null
        })), yG(Bs, "renderActiveDot", (function(ss, ws, Gs) {
          var ns;
          return ns = (0, us.isValidElement)(ss) ? (0, us.cloneElement)(ss, ws) : Ks()(ss) ? ss(ws) : us.createElement(rs.d, ws), us.createElement(Cs.d, {
            className: "recharts-active-dot",
            key: Gs
          }, ns)
        }));
        var Hs = (0, us.forwardRef)((function(ss, ws) {
          return us.createElement(Bs, UG({}, ss, {
            ref: ws
          }))
        }));
        return Hs.displayName = Bs.displayName, Hs
      }
  },
  8518: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    var us = function(ss) {
      return null
    };
    us.displayName = "Cell"
  },
  8465: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => es
    });
    var us = Gs(67),
      ns = Gs(7718),
      cs = Gs.n(ns),
      Es = Gs(7547),
      Ks = Gs.n(Es),
      bs = Gs(7369),
      os = Gs.n(bs),
      Zs = Gs(7353),
      Us = Gs(8352),
      Ps = Gs(7728),
      xs = Gs(7443),
      qs = Gs(8469);

    function ks(ss) {
      return ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ks(ss)
    }
    var Qs = ["offset"];

    function Ms(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ls(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return ls(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return ls(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ls(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function Cs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function ms(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function gs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ms(Object(Gs), !0).forEach((function(ws) {
          rs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ms(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function rs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != ks(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != ks(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ks(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Ds() {
      return Ds = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ds.apply(this, arguments)
    }
    var ys = function(ss) {
        var ws = ss.value,
          Gs = ss.formatter,
          us = cs()(ss.children) ? ws : ss.children;
        return Ks()(Gs) ? Gs(us) : us
      },
      Fs = function(ss, ws, Gs) {
        var ns, Es, Ks = ss.position,
          bs = ss.viewBox,
          os = ss.offset,
          Us = ss.className,
          Ps = bs,
          ks = Ps.cx,
          Qs = Ps.cy,
          Ms = Ps.innerRadius,
          ls = Ps.outerRadius,
          Cs = Ps.startAngle,
          ms = Ps.endAngle,
          gs = Ps.clockWise,
          rs = (Ms + ls) / 2,
          ys = function(ss, ws) {
            return (0, xs.E)(ws - ss) * Math.min(Math.abs(ws - ss), 360)
          }(Cs, ms),
          Fs = ys >= 0 ? 1 : -1;
        "insideStart" === Ks ? (ns = Cs + Fs * os, Es = gs) : "insideEnd" === Ks ? (ns = ms - Fs * os, Es = !gs) : "end" === Ks && (ns = ms + Fs * os, Es = gs), Es = ys <= 0 ? Es : !Es;
        var zs = (0, qs.j)(ks, Qs, rs, ns),
          Os = (0, qs.j)(ks, Qs, rs, ns + 359 * (Es ? 1 : -1)),
          Is = "M".concat(zs.x, ",").concat(zs.y, "\n    A").concat(rs, ",").concat(rs, ",0,1,").concat(Es ? 0 : 1, ",\n    ").concat(Os.x, ",").concat(Os.y),
          es = cs()(ss.id) ? (0, xs.I)("recharts-radial-line-") : ss.id;
        return us.createElement("text", Ds({}, Gs, {
          dominantBaseline: "central",
          className: (0, Zs.b)("recharts-radial-bar-label", Us)
        }), us.createElement("defs", null, us.createElement("path", {
          id: es,
          d: Is
        })), us.createElement("textPath", {
          xlinkHref: "#".concat(es)
        }, ws))
      },
      zs = function(ss) {
        var ws = ss.viewBox,
          Gs = ss.offset,
          us = ss.position,
          ns = ws,
          cs = ns.cx,
          Es = ns.cy,
          Ks = ns.innerRadius,
          bs = ns.outerRadius,
          os = (ns.startAngle + ns.endAngle) / 2;
        if ("outside" === us) {
          var Zs = (0, qs.j)(cs, Es, bs + Gs, os),
            Us = Zs.x;
          return {
            x: Us,
            y: Zs.y,
            textAnchor: Us >= cs ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === us) return {
          x: cs,
          y: Es,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === us) return {
          x: cs,
          y: Es,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === us) return {
          x: cs,
          y: Es,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var Ps = (Ks + bs) / 2,
          xs = (0, qs.j)(cs, Es, Ps, os);
        return {
          x: xs.x,
          y: xs.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Os = function(ss) {
        var ws = ss.viewBox,
          Gs = ss.parentViewBox,
          us = ss.offset,
          ns = ss.position,
          cs = ws,
          Es = cs.x,
          Ks = cs.y,
          bs = cs.width,
          Zs = cs.height,
          Us = Zs >= 0 ? 1 : -1,
          Ps = Us * us,
          qs = Us > 0 ? "end" : "start",
          ks = Us > 0 ? "start" : "end",
          Qs = bs >= 0 ? 1 : -1,
          Ms = Qs * us,
          ls = Qs > 0 ? "end" : "start",
          Cs = Qs > 0 ? "start" : "end";
        if ("top" === ns) return gs(gs({}, {
          x: Es + bs / 2,
          y: Ks - Us * us,
          textAnchor: "middle",
          verticalAnchor: qs
        }), Gs ? {
          height: Math.max(Ks - Gs.y, 0),
          width: bs
        } : {});
        if ("bottom" === ns) return gs(gs({}, {
          x: Es + bs / 2,
          y: Ks + Zs + Ps,
          textAnchor: "middle",
          verticalAnchor: ks
        }), Gs ? {
          height: Math.max(Gs.y + Gs.height - (Ks + Zs), 0),
          width: bs
        } : {});
        if ("left" === ns) {
          var ms = {
            x: Es - Ms,
            y: Ks + Zs / 2,
            textAnchor: ls,
            verticalAnchor: "middle"
          };
          return gs(gs({}, ms), Gs ? {
            width: Math.max(ms.x - Gs.x, 0),
            height: Zs
          } : {})
        }
        if ("right" === ns) {
          var rs = {
            x: Es + bs + Ms,
            y: Ks + Zs / 2,
            textAnchor: Cs,
            verticalAnchor: "middle"
          };
          return gs(gs({}, rs), Gs ? {
            width: Math.max(Gs.x + Gs.width - rs.x, 0),
            height: Zs
          } : {})
        }
        var Ds = Gs ? {
          width: bs,
          height: Zs
        } : {};
        return "insideLeft" === ns ? gs({
          x: Es + Ms,
          y: Ks + Zs / 2,
          textAnchor: Cs,
          verticalAnchor: "middle"
        }, Ds) : "insideRight" === ns ? gs({
          x: Es + bs - Ms,
          y: Ks + Zs / 2,
          textAnchor: ls,
          verticalAnchor: "middle"
        }, Ds) : "insideTop" === ns ? gs({
          x: Es + bs / 2,
          y: Ks + Ps,
          textAnchor: "middle",
          verticalAnchor: ks
        }, Ds) : "insideBottom" === ns ? gs({
          x: Es + bs / 2,
          y: Ks + Zs - Ps,
          textAnchor: "middle",
          verticalAnchor: qs
        }, Ds) : "insideTopLeft" === ns ? gs({
          x: Es + Ms,
          y: Ks + Ps,
          textAnchor: Cs,
          verticalAnchor: ks
        }, Ds) : "insideTopRight" === ns ? gs({
          x: Es + bs - Ms,
          y: Ks + Ps,
          textAnchor: ls,
          verticalAnchor: ks
        }, Ds) : "insideBottomLeft" === ns ? gs({
          x: Es + Ms,
          y: Ks + Zs - Ps,
          textAnchor: Cs,
          verticalAnchor: qs
        }, Ds) : "insideBottomRight" === ns ? gs({
          x: Es + bs - Ms,
          y: Ks + Zs - Ps,
          textAnchor: ls,
          verticalAnchor: qs
        }, Ds) : os()(ns) && ((0, xs.z)(ns.x) || (0, xs.B)(ns.x)) && ((0, xs.z)(ns.y) || (0, xs.B)(ns.y)) ? gs({
          x: Es + (0, xs.l)(ns.x, bs),
          y: Ks + (0, xs.l)(ns.y, Zs),
          textAnchor: "end",
          verticalAnchor: "end"
        }, Ds) : gs({
          x: Es + bs / 2,
          y: Ks + Zs / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, Ds)
      },
      Is = function(ss) {
        return "cx" in ss && (0, xs.z)(ss.cx)
      };

    function es(ss) {
      var ws, Gs = ss.offset,
        ns = gs({
          offset: void 0 === Gs ? 5 : Gs
        }, Cs(ss, Qs)),
        Es = ns.viewBox,
        bs = ns.position,
        os = ns.value,
        xs = ns.children,
        qs = ns.content,
        ks = ns.className,
        Ms = void 0 === ks ? "" : ks,
        ls = ns.textBreakAll;
      if (!Es || cs()(os) && cs()(xs) && !(0, us.isValidElement)(qs) && !Ks()(qs)) return null;
      if ((0, us.isValidElement)(qs)) return (0, us.cloneElement)(qs, ns);
      if (Ks()(qs)) {
        if (ws = (0, us.createElement)(qs, ns), (0, us.isValidElement)(ws)) return ws
      } else ws = ys(ns);
      var ms = Is(Es),
        rs = (0, Ps.c)(ns, !0);
      if (ms && ("insideStart" === bs || "insideEnd" === bs || "end" === bs)) return Fs(ns, ws, rs);
      var es = ms ? zs(ns) : Os(ns);
      return us.createElement(Us.b, Ds({
        className: (0, Zs.b)("recharts-label", Ms)
      }, rs, es, {
        breakAll: ls
      }), ws)
    }
    es.displayName = "Label";
    var Bs = function(ss) {
      var ws = ss.cx,
        Gs = ss.cy,
        us = ss.angle,
        ns = ss.startAngle,
        cs = ss.endAngle,
        Es = ss.r,
        Ks = ss.radius,
        bs = ss.innerRadius,
        os = ss.outerRadius,
        Zs = ss.x,
        Us = ss.y,
        Ps = ss.top,
        qs = ss.left,
        ks = ss.width,
        Qs = ss.height,
        Ms = ss.clockWise,
        ls = ss.labelViewBox;
      if (ls) return ls;
      if ((0, xs.z)(ks) && (0, xs.z)(Qs)) {
        if ((0, xs.z)(Zs) && (0, xs.z)(Us)) return {
          x: Zs,
          y: Us,
          width: ks,
          height: Qs
        };
        if ((0, xs.z)(Ps) && (0, xs.z)(qs)) return {
          x: Ps,
          y: qs,
          width: ks,
          height: Qs
        }
      }
      return (0, xs.z)(Zs) && (0, xs.z)(Us) ? {
        x: Zs,
        y: Us,
        width: 0,
        height: 0
      } : (0, xs.z)(ws) && (0, xs.z)(Gs) ? {
        cx: ws,
        cy: Gs,
        startAngle: ns || us || 0,
        endAngle: cs || us || 0,
        innerRadius: bs || 0,
        outerRadius: os || Ks || Es || 0,
        clockWise: Ms
      } : ss.viewBox ? ss.viewBox : {}
    };
    es.parseViewBox = Bs, es.renderCallByParent = function(ss, ws) {
      var Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ss || !ss.children && Gs && !ss.label) return null;
      var ns = ss.children,
        cs = Bs(ss),
        Es = (0, Ps.e)(ns, es).map((function(ss, Gs) {
          return (0, us.cloneElement)(ss, {
            viewBox: ws || cs,
            key: "label-".concat(Gs)
          })
        }));
      if (!Gs) return Es;
      var bs = function(ss, ws) {
        return ss ? !0 === ss ? us.createElement(es, {
          key: "label-implicit",
          viewBox: ws
        }) : (0, xs.x)(ss) ? us.createElement(es, {
          key: "label-implicit",
          viewBox: ws,
          value: ss
        }) : (0, us.isValidElement)(ss) ? ss.type === es ? (0, us.cloneElement)(ss, {
          key: "label-implicit",
          viewBox: ws
        }) : us.createElement(es, {
          key: "label-implicit",
          content: ss,
          viewBox: ws
        }) : Ks()(ss) ? us.createElement(es, {
          key: "label-implicit",
          content: ss,
          viewBox: ws
        }) : os()(ss) ? us.createElement(es, Ds({
          viewBox: ws
        }, ss, {
          key: "label-implicit"
        })) : null : null
      }(ss.label, ws || cs);
      return [bs].concat(Ms(Es))
    }
  },
  8526: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Os
    });
    var us = Gs(67),
      ns = Gs(7718),
      cs = Gs.n(ns),
      Es = Gs(7369),
      Ks = Gs.n(Es),
      bs = Gs(7547),
      os = Gs.n(bs),
      Zs = Gs(8531),
      Us = Gs.n(Zs),
      Ps = Gs(8465),
      xs = Gs(8195),
      qs = Gs(7728),
      ks = Gs(8364);

    function Qs(ss) {
      return Qs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Qs(ss)
    }
    var Ms = ["valueAccessor"],
      ls = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Cs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ms(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return ms(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return ms(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ms(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function gs() {
      return gs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, gs.apply(this, arguments)
    }

    function rs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ds(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? rs(Object(Gs), !0).forEach((function(ws) {
          ys(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : rs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function ys(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Qs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Qs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Qs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Fs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var zs = function(ss) {
      return Array.isArray(ss.value) ? Us()(ss.value) : ss.value
    };

    function Os(ss) {
      var ws = ss.valueAccessor,
        Gs = void 0 === ws ? zs : ws,
        ns = Fs(ss, Ms),
        Es = ns.data,
        Ks = ns.dataKey,
        bs = ns.clockWise,
        os = ns.id,
        Zs = ns.textBreakAll,
        Us = Fs(ns, ls);
      return Es && Es.length ? us.createElement(xs.d, {
        className: "recharts-label-list"
      }, Es.map((function(ss, ws) {
        var ns = cs()(Ks) ? Gs(ss, ws) : (0, ks.fb)(ss && ss.payload, Ks),
          Es = cs()(os) ? {} : {
            id: "".concat(os, "-").concat(ws)
          };
        return us.createElement(Ps.c, gs({}, (0, qs.c)(ss, !0), Us, Es, {
          parentViewBox: ss.parentViewBox,
          value: ns,
          textBreakAll: Zs,
          viewBox: Ps.c.parseViewBox(cs()(bs) ? ss : Ds(Ds({}, ss), {}, {
            clockWise: bs
          })),
          key: "label-".concat(ws),
          index: ws
        }))
      }))) : null
    }
    Os.displayName = "LabelList", Os.renderCallByParent = function(ss, ws) {
      var Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ss || !ss.children && Gs && !ss.label) return null;
      var ns = ss.children,
        cs = (0, qs.e)(ns, Os).map((function(ss, Gs) {
          return (0, us.cloneElement)(ss, {
            data: ws,
            key: "labelList-".concat(Gs)
          })
        }));
      return Gs ? [function(ss, ws) {
        return ss ? !0 === ss ? us.createElement(Os, {
          key: "labelList-implicit",
          data: ws
        }) : us.isValidElement(ss) || os()(ss) ? us.createElement(Os, {
          key: "labelList-implicit",
          data: ws,
          content: ss
        }) : Ks()(ss) ? us.createElement(Os, gs({
          data: ws
        }, ss, {
          key: "labelList-implicit"
        })) : null : null
      }(ss.label, ws)].concat(Cs(cs)) : cs
    }
  },
  8267: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Vs
    });
    var us = Gs(67),
      ns = Gs(7547),
      cs = Gs.n(ns),
      Es = Gs(7353),
      Ks = Gs(7723),
      bs = Gs(8192),
      os = Gs(8270),
      Zs = Gs(7741);

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Ps() {
      return Ps = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ps.apply(this, arguments)
    }

    function xs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function qs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ms(us.key), us)
      }
    }

    function ks(ss, ws, Gs) {
      return ws = Ms(ws),
        function(ss, ws) {
          if (ws && ("object" === Us(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Qs() ? Reflect.construct(ws, Gs || [], Ms(ss).constructor) : ws.apply(ss, Gs))
    }

    function Qs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Qs = function() {
        return !!ss
      })()
    }

    function Ms(ss) {
      return Ms = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ms(ss)
    }

    function ls(ss, ws) {
      return ls = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, ls(ss, ws)
    }

    function Cs(ss, ws, Gs) {
      return (ws = ms(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ms(ss) {
      var ws = function(ss, ws) {
        if ("object" != Us(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Us(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Us(ws) ? ws : ws + ""
    }
    var gs = 32,
      rs = function(ss) {
        function ws() {
          return function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ws), ks(this, ws, arguments)
        }
        return function(ss, ws) {
          if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(ws && ws.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ws && ls(ss, ws)
        }(ws, ss), Gs = ws, ns = [{
          key: "renderIcon",
          value: function(ss) {
            var ws = this.props.inactiveColor,
              Gs = 16,
              ns = gs / 6,
              cs = gs / 3,
              Es = ss.inactive ? ws : ss.color;
            if ("plainline" === ss.type) return us.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Es,
              strokeDasharray: ss.payload.strokeDasharray,
              x1: 0,
              y1: Gs,
              x2: gs,
              y2: Gs,
              className: "recharts-legend-icon"
            });
            if ("line" === ss.type) return us.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Es,
              d: "M0,".concat(Gs, "h").concat(cs, "\n            A").concat(ns, ",").concat(ns, ",0,1,1,").concat(2 * cs, ",").concat(Gs, "\n            H").concat(gs, "M").concat(2 * cs, ",").concat(Gs, "\n            A").concat(ns, ",").concat(ns, ",0,1,1,").concat(cs, ",").concat(Gs),
              className: "recharts-legend-icon"
            });
            if ("rect" === ss.type) return us.createElement("path", {
              stroke: "none",
              fill: Es,
              d: "M0,".concat(4, "h").concat(gs, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (us.isValidElement(ss.legendIcon)) {
              var Ks = function(ss) {
                for (var ws = 1; ws < arguments.length; ws++) {
                  var Gs = null != arguments[ws] ? arguments[ws] : {};
                  ws % 2 ? xs(Object(Gs), !0).forEach((function(ws) {
                    Cs(ss, ws, Gs[ws])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : xs(Object(Gs)).forEach((function(ws) {
                    Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
                  }))
                }
                return ss
              }({}, ss);
              return delete Ks.legendIcon, us.cloneElement(ss.legendIcon, Ks)
            }
            return us.createElement(os.e, {
              fill: Es,
              cx: Gs,
              cy: Gs,
              size: gs,
              sizeType: "diameter",
              type: ss.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ss = this,
              ws = this.props,
              Gs = ws.payload,
              ns = ws.iconSize,
              os = ws.layout,
              Us = ws.formatter,
              xs = ws.inactiveColor,
              qs = {
                x: 0,
                y: 0,
                width: gs,
                height: gs
              },
              ks = {
                display: "horizontal" === os ? "inline-block" : "block",
                marginRight: 10
              },
              Qs = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Gs.map((function(ws, Gs) {
              var os = ws.formatter || Us,
                Ms = (0, Es.b)(Cs(Cs({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Gs), !0), "inactive", ws.inactive));
              if ("none" === ws.type) return null;
              var ls = cs()(ws.value) ? null : ws.value;
              (0, Ks.b)(!cs()(ws.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var ms = ws.inactive ? xs : ws.color;
              return us.createElement("li", Ps({
                className: Ms,
                style: ks,
                key: "legend-item-".concat(Gs)
              }, (0, Zs.m)(ss.props, ws, Gs)), us.createElement(bs.b, {
                width: ns,
                height: ns,
                viewBox: qs,
                style: Qs
              }, ss.renderIcon(ws)), us.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: ms
                }
              }, os ? os(ls, ws, Gs) : ls))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this.props,
              ws = ss.payload,
              Gs = ss.layout,
              ns = ss.align;
            if (!ws || !ws.length) return null;
            var cs = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Gs ? ns : "left"
            };
            return us.createElement("ul", {
              className: "recharts-default-legend",
              style: cs
            }, this.renderItems())
          }
        }], ns && qs(Gs.prototype, ns), Us && qs(Gs, Us), Object.defineProperty(Gs, "prototype", {
          writable: !1
        }), Gs;
        var Gs, ns, Us
      }(us.PureComponent);
    Cs(rs, "displayName", "Legend"), Cs(rs, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var Ds = Gs(7443),
      ys = Gs(8210);

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }
    var zs = ["ref"];

    function Os(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Is(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Os(Object(Gs), !0).forEach((function(ws) {
          Ss(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Os(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function es(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ts(us.key), us)
      }
    }

    function Bs(ss, ws, Gs) {
      return ws = Ts(ws),
        function(ss, ws) {
          if (ws && ("object" === Fs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Hs() ? Reflect.construct(ws, Gs || [], Ts(ss).constructor) : ws.apply(ss, Gs))
    }

    function Hs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Hs = function() {
        return !!ss
      })()
    }

    function Ts(ss) {
      return Ts = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Ts(ss)
    }

    function hs(ss, ws) {
      return hs = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, hs(ss, ws)
    }

    function Ss(ss, ws, Gs) {
      return (ws = ts(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ts(ss) {
      var ws = function(ss, ws) {
        if ("object" != Fs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Fs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Fs(ws) ? ws : ws + ""
    }

    function Rs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Ws(ss) {
      return ss.value
    }
    var Vs = function(ss) {
      function ws() {
        var ss;
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws);
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        return Ss(ss = Bs(this, ws, [].concat(us)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ss
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && hs(ss, ws)
      }(ws, ss), Gs = ws, cs = [{
        key: "getWithHeight",
        value: function(ss, ws) {
          var Gs = Is(Is({}, this.defaultProps), ss.props).layout;
          return "vertical" === Gs && (0, Ds.z)(ss.props.height) ? {
            height: ss.props.height
          } : "horizontal" === Gs ? {
            width: ss.props.width || ws
          } : null
        }
      }], (ns = [{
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
            ws = this.getBBox();
          ws ? (Math.abs(ws.width - this.lastBoundingBox.width) > 1 || Math.abs(ws.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = ws.width, this.lastBoundingBox.height = ws.height, ss && ss(ws)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ss && ss(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? Is({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ss) {
          var ws, Gs, us = this.props,
            ns = us.layout,
            cs = us.align,
            Es = us.verticalAlign,
            Ks = us.margin,
            bs = us.chartWidth,
            os = us.chartHeight;
          return ss && (void 0 !== ss.left && null !== ss.left || void 0 !== ss.right && null !== ss.right) || (ws = "center" === cs && "vertical" === ns ? {
            left: ((bs || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === cs ? {
            right: Ks && Ks.right || 0
          } : {
            left: Ks && Ks.left || 0
          }), ss && (void 0 !== ss.top && null !== ss.top || void 0 !== ss.bottom && null !== ss.bottom) || (Gs = "middle" === Es ? {
            top: ((os || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Es ? {
            bottom: Ks && Ks.bottom || 0
          } : {
            top: Ks && Ks.top || 0
          }), Is(Is({}, ws), Gs)
        }
      }, {
        key: "render",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.content,
            ns = ws.width,
            cs = ws.height,
            Es = ws.wrapperStyle,
            Ks = ws.payloadUniqBy,
            bs = ws.payload,
            os = Is(Is({
              position: "absolute",
              width: ns || "auto",
              height: cs || "auto"
            }, this.getDefaultPosition(Es)), Es);
          return us.createElement("div", {
            className: "recharts-legend-wrapper",
            style: os,
            ref: function(ws) {
              ss.wrapperNode = ws
            }
          }, function(ss, ws) {
            if (us.isValidElement(ss)) return us.cloneElement(ss, ws);
            if ("function" === typeof ss) return us.createElement(ss, ws);
            ws.ref;
            var Gs = Rs(ws, zs);
            return us.createElement(rs, Gs)
          }(Gs, Is(Is({}, this.props), {}, {
            payload: (0, ys.e)(bs, Ks, Ws)
          })))
        }
      }]) && es(Gs.prototype, ns), cs && es(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.PureComponent);
    Ss(Vs, "displayName", "Legend"), Ss(Vs, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7351: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs
    });
    var us = Gs(7353),
      ns = Gs(67),
      cs = Gs(7358),
      Es = Gs.n(cs),
      Ks = Gs(7443),
      bs = Gs(7723),
      os = Gs(7728);

    function Zs(ss) {
      return Zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Zs(ss)
    }

    function Us(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ps(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Us(Object(Gs), !0).forEach((function(ws) {
          xs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Us(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function xs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Zs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Zs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Zs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function qs(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return ks(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return ks(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ks(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var Qs = (0, ns.forwardRef)((function(ss, ws) {
      var Gs = ss.aspect,
        cs = ss.initialDimension,
        Zs = void 0 === cs ? {
          width: -1,
          height: -1
        } : cs,
        Us = ss.width,
        xs = void 0 === Us ? "100%" : Us,
        ks = ss.height,
        Qs = void 0 === ks ? "100%" : ks,
        Ms = ss.minWidth,
        ls = void 0 === Ms ? 0 : Ms,
        Cs = ss.minHeight,
        ms = ss.maxHeight,
        gs = ss.children,
        rs = ss.debounce,
        Ds = void 0 === rs ? 0 : rs,
        ys = ss.id,
        Fs = ss.className,
        zs = ss.ZC,
        Os = ss.style,
        Is = void 0 === Os ? {} : Os,
        es = (0, ns.useRef)(null),
        Bs = (0, ns.useRef)();
      Bs.current = zs, (0, ns.useImperativeHandle)(ws, (function() {
        return Object.defineProperty(es.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), es.current
          },
          configurable: !0
        })
      }));
      var Hs = qs((0, ns.useState)({
          containerWidth: Zs.width,
          containerHeight: Zs.height
        }), 2),
        Ts = Hs[0],
        hs = Hs[1],
        Ss = (0, ns.useCallback)((function(ss, ws) {
          hs((function(Gs) {
            var us = Math.round(ss),
              ns = Math.round(ws);
            return Gs.containerWidth === us && Gs.containerHeight === ns ? Gs : {
              containerWidth: us,
              containerHeight: ns
            }
          }))
        }), []);
      (0, ns.useEffect)((function() {
        var ss = function(ss) {
          var ws, Gs = ss[0].contentRect,
            us = Gs.width,
            ns = Gs.height;
          Ss(us, ns), null === (ws = Bs.current) || void 0 === ws || ws.call(Bs, us, ns)
        };
        Ds > 0 && (ss = Es()(ss, Ds, {
          trailing: !0,
          leading: !1
        }));
        var ws = new ResizeObserver(ss),
          Gs = es.current.getBoundingClientRect(),
          us = Gs.width,
          ns = Gs.height;
        return Ss(us, ns), ws.observe(es.current),
          function() {
            ws.disconnect()
          }
      }), [Ss, Ds]);
      var ts = (0, ns.useMemo)((function() {
        var ss = Ts.containerWidth,
          ws = Ts.containerHeight;
        if (ss < 0 || ws < 0) return null;
        (0, bs.b)((0, Ks.B)(xs) || (0, Ks.B)(Qs), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", xs, Qs), (0, bs.b)(!Gs || Gs > 0, "The aspect(%s) must be greater than zero.", Gs);
        var us = (0, Ks.B)(xs) ? ss : xs,
          cs = (0, Ks.B)(Qs) ? ws : Qs;
        Gs && Gs > 0 && (us ? cs = us / Gs : cs && (us = cs * Gs), ms && cs > ms && (cs = ms)), (0, bs.b)(us > 0 || cs > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", us, cs, xs, Qs, ls, Cs, Gs);
        var Es = !Array.isArray(gs) && (0, os.l)(gs.type).endsWith("Chart");
        return ns.Children.map(gs, (function(ss) {
          return ns.isValidElement(ss) ? (0, ns.cloneElement)(ss, Ps({
            width: us,
            height: cs
          }, Es ? {
            style: Ps({
              height: "100%",
              width: "100%",
              maxHeight: cs,
              maxWidth: us
            }, ss.props.style)
          } : {})) : ss
        }))
      }), [Gs, gs, Qs, ms, Cs, ls, Ts, xs]);
      return ns.createElement("div", {
        id: ys ? "".concat(ys) : void 0,
        className: (0, us.b)("recharts-responsive-container", Fs),
        style: Ps(Ps({}, Is), {}, {
          width: xs,
          height: Qs,
          minWidth: ls,
          minHeight: Cs,
          maxHeight: ms
        }),
        ref: es
      }, ts)
    }))
  },
  8352: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ls
    });
    var us = Gs(67),
      ns = Gs(7718),
      cs = Gs.n(ns),
      Es = Gs(7353),
      Ks = Gs(7443),
      bs = Gs(8206),
      os = Gs(7728),
      Zs = Gs(8358);

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Ps(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return xs(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return xs(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function qs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, ks(us.key), us)
      }
    }

    function ks(ss) {
      var ws = function(ss, ws) {
        if ("object" != Us(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Us(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Us(ws) ? ws : ws + ""
    }
    var Qs = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Ms = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      ls = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Cs = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      ms = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      gs = Object.keys(ms),
      rs = "NaN";
    var Ds = function() {
      function ss(ws, Gs) {
        ! function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ss), this.num = ws, this.unit = Gs, this.num = ws, this.unit = Gs, Number.isNaN(ws) && (this.unit = ""), "" === Gs || ls.test(Gs) || (this.num = NaN, this.unit = ""), gs.includes(Gs) && (this.num = function(ss, ws) {
          return ss * ms[ws]
        }(ws, Gs), this.unit = "px")
      }
      return ws = ss, us = [{
        key: "parse",
        value: function(ws) {
          var Gs, us = Ps(null !== (Gs = Cs.exec(ws)) && void 0 !== Gs ? Gs : [], 3),
            ns = us[1],
            cs = us[2];
          return new ss(parseFloat(ns), null !== cs && void 0 !== cs ? cs : "")
        }
      }], (Gs = [{
        key: "add",
        value: function(ws) {
          return this.unit !== ws.unit ? new ss(NaN, "") : new ss(this.num + ws.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(ws) {
          return this.unit !== ws.unit ? new ss(NaN, "") : new ss(this.num - ws.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(ws) {
          return "" !== this.unit && "" !== ws.unit && this.unit !== ws.unit ? new ss(NaN, "") : new ss(this.num * ws.num, this.unit || ws.unit)
        }
      }, {
        key: "divide",
        value: function(ws) {
          return "" !== this.unit && "" !== ws.unit && this.unit !== ws.unit ? new ss(NaN, "") : new ss(this.num / ws.num, this.unit || ws.unit)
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
      }]) && qs(ws.prototype, Gs), us && qs(ws, us), Object.defineProperty(ws, "prototype", {
        writable: !1
      }), ws;
      var ws, Gs, us
    }();

    function ys(ss) {
      if (ss.includes(rs)) return rs;
      for (var ws = ss; ws.includes("*") || ws.includes("/");) {
        var Gs, us = Ps(null !== (Gs = Qs.exec(ws)) && void 0 !== Gs ? Gs : [], 4),
          ns = us[1],
          cs = us[2],
          Es = us[3],
          Ks = Ds.parse(null !== ns && void 0 !== ns ? ns : ""),
          bs = Ds.parse(null !== Es && void 0 !== Es ? Es : ""),
          os = "*" === cs ? Ks.multiply(bs) : Ks.divide(bs);
        if (os.isNaN()) return rs;
        ws = ws.replace(Qs, os.toString())
      }
      for (; ws.includes("+") || /.-\d+(?:\.\d+)?/.test(ws);) {
        var Zs, Us = Ps(null !== (Zs = Ms.exec(ws)) && void 0 !== Zs ? Zs : [], 4),
          xs = Us[1],
          qs = Us[2],
          ks = Us[3],
          ls = Ds.parse(null !== xs && void 0 !== xs ? xs : ""),
          Cs = Ds.parse(null !== ks && void 0 !== ks ? ks : ""),
          ms = "+" === qs ? ls.add(Cs) : ls.subtract(Cs);
        if (ms.isNaN()) return rs;
        ws = ws.replace(Ms, ms.toString())
      }
      return ws
    }
    var Fs = /\(([^()]*)\)/;

    function zs(ss) {
      var ws = ss.replace(/\s+/g, "");
      return ws = function(ss) {
        for (var ws = ss; ws.includes("(");) {
          var Gs = Ps(Fs.exec(ws), 2)[1];
          ws = ws.replace(Fs, ys(Gs))
        }
        return ws
      }(ws), ws = ys(ws)
    }

    function Os(ss) {
      var ws = function(ss) {
        try {
          return zs(ss)
        } catch (ws) {
          return rs
        }
      }(ss.slice(5, -1));
      return ws === rs ? "" : ws
    }
    var Is = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      es = ["dx", "dy", "angle", "className", "breakAll"];

    function Bs() {
      return Bs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Bs.apply(this, arguments)
    }

    function Hs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Ts(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return hs(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return hs(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var Ss = /[ \f\n\r\t\v\u2028\u2029]+/,
      ts = function(ss) {
        var ws = ss.children,
          Gs = ss.breakAll,
          us = ss.style;
        try {
          var ns = [];
          return cs()(ws) || (ns = Gs ? ws.toString().split("") : ws.toString().split(Ss)), {
            wordsWithComputedWidth: ns.map((function(ss) {
              return {
                word: ss,
                width: (0, Zs.h)(ss, us).width
              }
            })),
            spaceWidth: Gs ? 0 : (0, Zs.h)("\xa0", us).width
          }
        } catch (Es) {
          return null
        }
      },
      Rs = function(ss) {
        return [{
          words: cs()(ss) ? [] : ss.toString().split(Ss)
        }]
      },
      Ws = function(ss) {
        var ws = ss.width,
          Gs = ss.scaleToFit,
          us = ss.children,
          ns = ss.style,
          cs = ss.breakAll,
          Es = ss.maxLines;
        if ((ws || Gs) && !bs.d.isSsr) {
          var os = ts({
            breakAll: cs,
            children: us,
            style: ns
          });
          return os ? function(ss, ws, Gs, us, ns) {
            var cs = ss.maxLines,
              Es = ss.children,
              bs = ss.style,
              os = ss.breakAll,
              Zs = (0, Ks.z)(cs),
              Us = Es,
              Ps = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ss, ws) {
                  var cs = ws.word,
                    Es = ws.width,
                    Ks = ss[ss.length - 1];
                  if (Ks && (null == us || ns || Ks.width + Es + Gs < Number(us))) Ks.words.push(cs), Ks.width += Es + Gs;
                  else {
                    var bs = {
                      words: [cs],
                      width: Es
                    };
                    ss.push(bs)
                  }
                  return ss
                }), [])
              },
              xs = Ps(ws);
            if (!Zs) return xs;
            for (var qs, ks = function(ss) {
                var ws = Us.slice(0, ss),
                  Gs = ts({
                    breakAll: os,
                    style: bs,
                    children: ws + "\u2026"
                  }).wordsWithComputedWidth,
                  ns = Ps(Gs),
                  Es = ns.length > cs || function(ss) {
                    return ss.reduce((function(ss, ws) {
                      return ss.width > ws.width ? ss : ws
                    }))
                  }(ns).width > Number(us);
                return [Es, ns]
              }, Qs = 0, Ms = Us.length - 1, ls = 0; Qs <= Ms && ls <= Us.length - 1;) {
              var Cs = Math.floor((Qs + Ms) / 2),
                ms = Ts(ks(Cs - 1), 2),
                gs = ms[0],
                rs = ms[1],
                Ds = Ts(ks(Cs), 1)[0];
              if (gs || Ds || (Qs = Cs + 1), gs && Ds && (Ms = Cs - 1), !gs && Ds) {
                qs = rs;
                break
              }
              ls++
            }
            return qs || xs
          }({
            breakAll: cs,
            children: us,
            maxLines: Es,
            style: ns
          }, os.wordsWithComputedWidth, os.spaceWidth, ws, Gs) : Rs(us)
        }
        return Rs(us)
      },
      Vs = "#808080",
      Ls = function(ss) {
        var ws = ss.x,
          Gs = void 0 === ws ? 0 : ws,
          ns = ss.y,
          cs = void 0 === ns ? 0 : ns,
          bs = ss.lineHeight,
          Zs = void 0 === bs ? "1em" : bs,
          Us = ss.capHeight,
          Ps = void 0 === Us ? "0.71em" : Us,
          xs = ss.scaleToFit,
          qs = void 0 !== xs && xs,
          ks = ss.textAnchor,
          Qs = void 0 === ks ? "start" : ks,
          Ms = ss.verticalAnchor,
          ls = void 0 === Ms ? "end" : Ms,
          Cs = ss.fill,
          ms = void 0 === Cs ? Vs : Cs,
          gs = Hs(ss, Is),
          rs = (0, us.useMemo)((function() {
            return Ws({
              breakAll: gs.breakAll,
              children: gs.children,
              maxLines: gs.maxLines,
              scaleToFit: qs,
              style: gs.style,
              width: gs.width
            })
          }), [gs.breakAll, gs.children, gs.maxLines, qs, gs.style, gs.width]),
          Ds = gs.dx,
          ys = gs.dy,
          Fs = gs.angle,
          zs = gs.className,
          Ts = gs.breakAll,
          hs = Hs(gs, es);
        if (!(0, Ks.x)(Gs) || !(0, Ks.x)(cs)) return null;
        var Ss, ts = Gs + ((0, Ks.z)(Ds) ? Ds : 0),
          Rs = cs + ((0, Ks.z)(ys) ? ys : 0);
        switch (ls) {
          case "start":
            Ss = Os("calc(".concat(Ps, ")"));
            break;
          case "middle":
            Ss = Os("calc(".concat((rs.length - 1) / 2, " * -").concat(Zs, " + (").concat(Ps, " / 2))"));
            break;
          default:
            Ss = Os("calc(".concat(rs.length - 1, " * -").concat(Zs, ")"))
        }
        var Ls = [];
        if (qs) {
          var ps = rs[0].width,
            vs = gs.width;
          Ls.push("scale(".concat(((0, Ks.z)(vs) ? vs / ps : 1) / ps, ")"))
        }
        return Fs && Ls.push("rotate(".concat(Fs, ", ").concat(ts, ", ").concat(Rs, ")")), Ls.length && (hs.transform = Ls.join(" ")), us.createElement("text", Bs({}, (0, os.c)(hs, !0), {
          x: ts,
          y: Rs,
          className: (0, Es.b)("recharts-text", zs),
          textAnchor: Qs,
          fill: ms.includes("url") ? Vs : ms
        }), rs.map((function(ss, ws) {
          var Gs = ss.words.join(Ts ? "" : " ");
          return us.createElement("tspan", {
            x: ts,
            dy: 0 === ws ? Ss : Zs,
            key: "".concat(Gs, "-").concat(ws)
          }, Gs)
        })))
      }
  },
  8200: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => is
    });
    var us = Gs(67),
      ns = Gs(7802),
      cs = Gs.n(ns),
      Es = Gs(7718),
      Ks = Gs.n(Es),
      bs = Gs(7353),
      os = Gs(7443);

    function Zs(ss) {
      return Zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Zs(ss)
    }

    function Us() {
      return Us = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Us.apply(this, arguments)
    }

    function Ps(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return xs(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return xs(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function qs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function ks(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? qs(Object(Gs), !0).forEach((function(ws) {
          Qs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : qs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Qs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Zs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Zs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Zs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Ms(ss) {
      return Array.isArray(ss) && (0, os.x)(ss[0]) && (0, os.x)(ss[1]) ? ss.join(" ~ ") : ss
    }
    var ls = function(ss) {
      var ws = ss.separator,
        Gs = void 0 === ws ? " : " : ws,
        ns = ss.contentStyle,
        Es = void 0 === ns ? {} : ns,
        Zs = ss.itemStyle,
        xs = void 0 === Zs ? {} : Zs,
        qs = ss.labelStyle,
        Qs = void 0 === qs ? {} : qs,
        ls = ss.payload,
        Cs = ss.formatter,
        ms = ss.itemSorter,
        gs = ss.wrapperClassName,
        rs = ss.labelClassName,
        Ds = ss.label,
        ys = ss.labelFormatter,
        Fs = ss.accessibilityLayer,
        zs = void 0 !== Fs && Fs,
        Os = ks({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Es),
        Is = ks({
          margin: 0
        }, Qs),
        es = !Ks()(Ds),
        Bs = es ? Ds : "",
        Hs = (0, bs.b)("recharts-default-tooltip", gs),
        Ts = (0, bs.b)("recharts-tooltip-label", rs);
      es && ys && void 0 !== ls && null !== ls && (Bs = ys(Ds, ls));
      var hs = zs ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return us.createElement("div", Us({
        className: Hs,
        style: Os
      }, hs), us.createElement("p", {
        className: Ts,
        style: Is
      }, us.isValidElement(Bs) ? Bs : "".concat(Bs)), function() {
        if (ls && ls.length) {
          var ss = (ms ? cs()(ls, ms) : ls).map((function(ss, ws) {
            if ("none" === ss.type) return null;
            var ns = ks({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ss.color || "#000"
              }, xs),
              cs = ss.formatter || Cs || Ms,
              Es = ss.value,
              Ks = ss.name,
              bs = Es,
              Zs = Ks;
            if (cs && null != bs && null != Zs) {
              var Us = cs(Es, Ks, ss, ws, ls);
              if (Array.isArray(Us)) {
                var qs = Ps(Us, 2);
                bs = qs[0], Zs = qs[1]
              } else bs = Us
            }
            return us.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(ws),
              style: ns
            }, (0, os.x)(Zs) ? us.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Zs) : null, (0, os.x)(Zs) ? us.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Gs) : null, us.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, bs), us.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ss.unit || ""))
          }));
          return us.createElement("ul", {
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

    function Cs(ss) {
      return Cs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Cs(ss)
    }

    function ms(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Cs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Cs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Cs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var gs = "recharts-tooltip-wrapper",
      rs = {
        visibility: "hidden"
      };

    function Ds(ss) {
      var ws = ss.coordinate,
        Gs = ss.translateX,
        us = ss.translateY;
      return (0, bs.b)(gs, ms(ms(ms(ms({}, "".concat(gs, "-right"), (0, os.z)(Gs) && ws && (0, os.z)(ws.x) && Gs >= ws.x), "".concat(gs, "-left"), (0, os.z)(Gs) && ws && (0, os.z)(ws.x) && Gs < ws.x), "".concat(gs, "-bottom"), (0, os.z)(us) && ws && (0, os.z)(ws.y) && us >= ws.y), "".concat(gs, "-top"), (0, os.z)(us) && ws && (0, os.z)(ws.y) && us < ws.y))
    }

    function ys(ss) {
      var ws = ss.allowEscapeViewBox,
        Gs = ss.coordinate,
        us = ss.key,
        ns = ss.offsetTopLeft,
        cs = ss.position,
        Es = ss.reverseDirection,
        Ks = ss.tooltipDimension,
        bs = ss.viewBox,
        Zs = ss.viewBoxDimension;
      if (cs && (0, os.z)(cs[us])) return cs[us];
      var Us = Gs[us] - Ks - ns,
        Ps = Gs[us] + ns;
      return ws[us] ? Es[us] ? Us : Ps : Es[us] ? Us < bs[us] ? Math.max(Ps, bs[us]) : Math.max(Us, bs[us]) : Ps + Ks > bs[us] + Zs ? Math.max(Us, bs[us]) : Math.max(Ps, bs[us])
    }

    function Fs(ss) {
      return Fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Fs(ss)
    }

    function zs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Os(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? zs(Object(Gs), !0).forEach((function(ws) {
          hs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : zs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Is(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Ss(us.key), us)
      }
    }

    function es(ss, ws, Gs) {
      return ws = Hs(ws),
        function(ss, ws) {
          if (ws && ("object" === Fs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, Bs() ? Reflect.construct(ws, Gs || [], Hs(ss).constructor) : ws.apply(ss, Gs))
    }

    function Bs() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (Bs = function() {
        return !!ss
      })()
    }

    function Hs(ss) {
      return Hs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Hs(ss)
    }

    function Ts(ss, ws) {
      return Ts = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Ts(ss, ws)
    }

    function hs(ss, ws, Gs) {
      return (ws = Ss(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Ss(ss) {
      var ws = function(ss, ws) {
        if ("object" != Fs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Fs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Fs(ws) ? ws : ws + ""
    }
    var ts = function(ss) {
        function ws() {
          var ss;
          ! function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ws);
          for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
          return hs(ss = es(this, ws, [].concat(us)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), hs(ss, "handleKeyDown", (function(ws) {
            var Gs, us, ns, cs;
            "Escape" === ws.key && ss.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Gs = null === (us = ss.props.coordinate) || void 0 === us ? void 0 : us.x) && void 0 !== Gs ? Gs : 0,
                y: null !== (ns = null === (cs = ss.props.coordinate) || void 0 === cs ? void 0 : cs.y) && void 0 !== ns ? ns : 0
              }
            })
          })), ss
        }
        return function(ss, ws) {
          if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
          ss.prototype = Object.create(ws && ws.prototype, {
            constructor: {
              value: ss,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ws && Ts(ss, ws)
        }(ws, ss), Gs = ws, (ns = [{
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
            var ss, ws;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ss = this.props.coordinate) || void 0 === ss ? void 0 : ss.x) === this.state.dismissedAtCoordinate.x && (null === (ws = this.props.coordinate) || void 0 === ws ? void 0 : ws.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              ws = this.props,
              Gs = ws.active,
              ns = ws.allowEscapeViewBox,
              cs = ws.animationDuration,
              Es = ws.animationEasing,
              Ks = ws.children,
              bs = ws.coordinate,
              os = ws.hasPayload,
              Zs = ws.isAnimationActive,
              Us = ws.offset,
              Ps = ws.position,
              xs = ws.reverseDirection,
              qs = ws.useTranslate3d,
              ks = ws.viewBox,
              Qs = ws.wrapperStyle,
              Ms = function(ss) {
                var ws, Gs, us = ss.allowEscapeViewBox,
                  ns = ss.coordinate,
                  cs = ss.offsetTopLeft,
                  Es = ss.position,
                  Ks = ss.reverseDirection,
                  bs = ss.tooltipBox,
                  os = ss.useTranslate3d,
                  Zs = ss.viewBox;
                return {
                  cssProperties: bs.height > 0 && bs.width > 0 && ns ? function(ss) {
                    var ws = ss.translateX,
                      Gs = ss.translateY;
                    return {
                      transform: ss.useTranslate3d ? "translate3d(".concat(ws, "px, ").concat(Gs, "px, 0)") : "translate(".concat(ws, "px, ").concat(Gs, "px)")
                    }
                  }({
                    translateX: ws = ys({
                      allowEscapeViewBox: us,
                      coordinate: ns,
                      key: "x",
                      offsetTopLeft: cs,
                      position: Es,
                      reverseDirection: Ks,
                      tooltipDimension: bs.width,
                      viewBox: Zs,
                      viewBoxDimension: Zs.width
                    }),
                    translateY: Gs = ys({
                      allowEscapeViewBox: us,
                      coordinate: ns,
                      key: "y",
                      offsetTopLeft: cs,
                      position: Es,
                      reverseDirection: Ks,
                      tooltipDimension: bs.height,
                      viewBox: Zs,
                      viewBoxDimension: Zs.height
                    }),
                    useTranslate3d: os
                  }) : rs,
                  cssClasses: Ds({
                    translateX: ws,
                    translateY: Gs,
                    coordinate: ns
                  })
                }
              }({
                allowEscapeViewBox: ns,
                coordinate: bs,
                offsetTopLeft: Us,
                position: Ps,
                reverseDirection: xs,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: qs,
                viewBox: ks
              }),
              ls = Ms.cssClasses,
              Cs = Ms.cssProperties,
              ms = Os(Os({
                transition: Zs && Gs ? "transform ".concat(cs, "ms ").concat(Es) : void 0
              }, Cs), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Gs && os ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Qs);
            return us.createElement("div", {
              tabIndex: -1,
              className: ls,
              style: ms,
              ref: function(ws) {
                ss.wrapperNode = ws
              }
            }, Ks)
          }
        }]) && Is(Gs.prototype, ns), cs && Is(Gs, cs), Object.defineProperty(Gs, "prototype", {
          writable: !1
        }), Gs;
        var Gs, ns, cs
      }(us.PureComponent),
      Rs = Gs(8206),
      Ws = Gs(8210);

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Ls(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function ps(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ls(Object(Gs), !0).forEach((function(ws) {
          Xs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ls(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function vs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, As(us.key), us)
      }
    }

    function Ys(ss, ws, Gs) {
      return ws = fs(ws),
        function(ss, ws) {
          if (ws && ("object" === Vs(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ss) {
            if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ss
          }(ss)
        }(ss, as() ? Reflect.construct(ws, Gs || [], fs(ss).constructor) : ws.apply(ss, Gs))
    }

    function as() {
      try {
        var ss = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ss) {}
      return (as = function() {
        return !!ss
      })()
    }

    function fs(ss) {
      return fs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, fs(ss)
    }

    function Ns(ss, ws) {
      return Ns = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, Ns(ss, ws)
    }

    function Xs(ss, ws, Gs) {
      return (ws = As(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function As(ss) {
      var ws = function(ss, ws) {
        if ("object" != Vs(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Vs(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Vs(ws) ? ws : ws + ""
    }

    function ds(ss) {
      return ss.dataKey
    }
    var is = function(ss) {
      function ws() {
        return function(ss, ws) {
          if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
        }(this, ws), Ys(this, ws, arguments)
      }
      return function(ss, ws) {
        if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
        ss.prototype = Object.create(ws && ws.prototype, {
          constructor: {
            value: ss,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ss, "prototype", {
          writable: !1
        }), ws && Ns(ss, ws)
      }(ws, ss), Gs = ws, (ns = [{
        key: "render",
        value: function() {
          var ss = this,
            ws = this.props,
            Gs = ws.active,
            ns = ws.allowEscapeViewBox,
            cs = ws.animationDuration,
            Es = ws.animationEasing,
            Ks = ws.content,
            bs = ws.coordinate,
            os = ws.filterNull,
            Zs = ws.isAnimationActive,
            Us = ws.offset,
            Ps = ws.payload,
            xs = ws.payloadUniqBy,
            qs = ws.position,
            ks = ws.reverseDirection,
            Qs = ws.useTranslate3d,
            Ms = ws.viewBox,
            Cs = ws.wrapperStyle,
            ms = null !== Ps && void 0 !== Ps ? Ps : [];
          os && ms.length && (ms = (0, Ws.e)(Ps.filter((function(ws) {
            return null != ws.value && (!0 !== ws.hide || ss.props.includeHidden)
          })), xs, ds));
          var gs = ms.length > 0;
          return us.createElement(ts, {
            allowEscapeViewBox: ns,
            animationDuration: cs,
            animationEasing: Es,
            isAnimationActive: Zs,
            active: Gs,
            coordinate: bs,
            hasPayload: gs,
            offset: Us,
            position: qs,
            reverseDirection: ks,
            useTranslate3d: Qs,
            viewBox: Ms,
            wrapperStyle: Cs
          }, function(ss, ws) {
            return us.isValidElement(ss) ? us.cloneElement(ss, ws) : "function" === typeof ss ? us.createElement(ss, ws) : us.createElement(ls, ws)
          }(Ks, ps(ps({}, this.props), {}, {
            payload: ms
          })))
        }
      }]) && vs(Gs.prototype, ns), cs && vs(Gs, cs), Object.defineProperty(Gs, "prototype", {
        writable: !1
      }), Gs;
      var Gs, ns, cs
    }(us.PureComponent);
    Xs(is, "displayName", "Tooltip"), Xs(is, "defaultProps", {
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
      isAnimationActive: !Rs.d.isSsr,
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
  8195: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(7728),
      Es = ["children", "className"];

    function Ks() {
      return Ks = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ks.apply(this, arguments)
    }

    function bs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var os = us.forwardRef((function(ss, ws) {
      var Gs = ss.children,
        os = ss.className,
        Zs = bs(ss, Es),
        Us = (0, ns.b)("recharts-layer", os);
      return us.createElement("g", Ks({
        className: Us
      }, (0, cs.c)(Zs, !0), {
        ref: ws
      }), Gs)
    }))
  },
  8192: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(7728),
      Es = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function Ks() {
      return Ks = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ks.apply(this, arguments)
    }

    function bs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function os(ss) {
      var ws = ss.children,
        Gs = ss.width,
        os = ss.height,
        Zs = ss.viewBox,
        Us = ss.className,
        Ps = ss.style,
        xs = ss.title,
        qs = ss.desc,
        ks = bs(ss, Es),
        Qs = Zs || {
          width: Gs,
          height: os,
          x: 0,
          y: 0
        },
        Ms = (0, ns.b)("recharts-surface", Us);
      return us.createElement("svg", Ks({}, (0, cs.c)(ks, !0, "svg"), {
        className: Ms,
        width: Gs,
        height: os,
        style: Ps,
        viewBox: "".concat(Qs.x, " ").concat(Qs.y, " ").concat(Qs.width, " ").concat(Qs.height)
      }), us.createElement("title", null, xs), us.createElement("desc", null, qs), ws)
    }
  },
  8580: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Cs,
      c: () => rs,
      d: () => Is,
      g: () => Os,
      i: () => ms,
      m: () => zs,
      n: () => Fs,
      p: () => gs,
      q: () => ys,
      u: () => Ds
    });
    var us = Gs(67),
      ns = Gs(8186),
      cs = Gs(8587),
      Es = Gs.n(cs),
      Ks = Gs(8492),
      bs = Gs.n(Ks),
      os = Gs(7504),
      Zs = Gs.n(os)()((function(ss) {
        return {
          x: ss.left,
          y: ss.top,
          width: ss.width,
          height: ss.height
        }
      }), (function(ss) {
        return ["l", ss.left, "t", ss.top, "w", ss.width, "h", ss.height].join("")
      })),
      Us = Gs(7443);
    var Ps = (0, us.createContext)(void 0),
      xs = (0, us.createContext)(void 0),
      qs = (0, us.createContext)(void 0),
      ks = (0, us.createContext)({}),
      Qs = (0, us.createContext)(void 0),
      Ms = (0, us.createContext)(0),
      ls = (0, us.createContext)(0),
      Cs = function(ss) {
        var ws = ss.state,
          Gs = ws.xAxisMap,
          ns = ws.yAxisMap,
          cs = ws.offset,
          Es = ss.clipPathId,
          Ks = ss.children,
          bs = ss.width,
          os = ss.height,
          Us = Zs(cs);
        return us.createElement(Ps.Provider, {
          value: Gs
        }, us.createElement(xs.Provider, {
          value: ns
        }, us.createElement(ks.Provider, {
          value: cs
        }, us.createElement(qs.Provider, {
          value: Us
        }, us.createElement(Qs.Provider, {
          value: Es
        }, us.createElement(Ms.Provider, {
          value: os
        }, us.createElement(ls.Provider, {
          value: bs
        }, Ks)))))))
      },
      ms = function() {
        return (0, us.useContext)(Qs)
      };
    var gs = function(ss) {
        var ws = (0, us.useContext)(Ps);
        null == ws && (0, ns.e)(!1);
        var Gs = ws[ss];
        return null == Gs && (0, ns.e)(!1), Gs
      },
      rs = function() {
        var ss = (0, us.useContext)(Ps);
        return (0, Us.h)(ss)
      },
      Ds = function() {
        var ss = (0, us.useContext)(xs);
        return Es()(ss, (function(ss) {
          return bs()(ss.domain, Number.isFinite)
        })) || (0, Us.h)(ss)
      },
      ys = function(ss) {
        var ws = (0, us.useContext)(xs);
        null == ws && (0, ns.e)(!1);
        var Gs = ws[ss];
        return null == Gs && (0, ns.e)(!1), Gs
      },
      Fs = function() {
        return (0, us.useContext)(qs)
      },
      zs = function() {
        return (0, us.useContext)(ks)
      },
      Os = function() {
        return (0, us.useContext)(ls)
      },
      Is = function() {
        return (0, us.useContext)(Ms)
      }
  },
  8596: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ds
    });
    var us = Gs(67);

    function ns() {}

    function cs(ss, ws, Gs) {
      ss._context.bezierCurveTo((2 * ss._x0 + ss._x1) / 3, (2 * ss._y0 + ss._y1) / 3, (ss._x0 + 2 * ss._x1) / 3, (ss._y0 + 2 * ss._y1) / 3, (ss._x0 + 4 * ss._x1 + ws) / 6, (ss._y0 + 4 * ss._y1 + Gs) / 6)
    }

    function Es(ss) {
      this._context = ss
    }

    function Ks(ss) {
      this._context = ss
    }

    function bs(ss) {
      this._context = ss
    }
    Es.prototype = {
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
            cs(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, ws) : this._context.moveTo(ss, ws);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            cs(this, ss, ws)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = ws
      }
    }, Ks.prototype = {
      areaStart: ns,
      areaEnd: ns,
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
      point: function(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1, this._x2 = ss, this._y2 = ws;
            break;
          case 1:
            this._point = 2, this._x3 = ss, this._y3 = ws;
            break;
          case 2:
            this._point = 3, this._x4 = ss, this._y4 = ws, this._context.moveTo((this._x0 + 4 * this._x1 + ss) / 6, (this._y0 + 4 * this._y1 + ws) / 6);
            break;
          default:
            cs(this, ss, ws)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = ws
      }
    }, bs.prototype = {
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
      point: function(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Gs = (this._x0 + 4 * this._x1 + ss) / 6,
              us = (this._y0 + 4 * this._y1 + ws) / 6;
            this._line ? this._context.lineTo(Gs, us) : this._context.moveTo(Gs, us);
            break;
          case 3:
            this._point = 4;
          default:
            cs(this, ss, ws)
        }
        this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = ws
      }
    };
    class os {
      constructor(ss, ws) {
        this._context = ss, this._x = ws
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
      point(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, ws) : this._context.moveTo(ss, ws);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ss) / 2, this._y0, this._x0, ws, ss, ws) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + ws) / 2, ss, this._y0, ss, ws)
        }
        this._x0 = ss, this._y0 = ws
      }
    }

    function Zs(ss) {
      this._context = ss
    }

    function Us(ss) {
      this._context = ss
    }

    function Ps(ss) {
      return new Us(ss)
    }

    function xs(ss) {
      return ss < 0 ? -1 : 1
    }

    function qs(ss, ws, Gs) {
      var us = ss._x1 - ss._x0,
        ns = ws - ss._x1,
        cs = (ss._y1 - ss._y0) / (us || ns < 0 && -0),
        Es = (Gs - ss._y1) / (ns || us < 0 && -0),
        Ks = (cs * ns + Es * us) / (us + ns);
      return (xs(cs) + xs(Es)) * Math.min(Math.abs(cs), Math.abs(Es), .5 * Math.abs(Ks)) || 0
    }

    function ks(ss, ws) {
      var Gs = ss._x1 - ss._x0;
      return Gs ? (3 * (ss._y1 - ss._y0) / Gs - ws) / 2 : ws
    }

    function Qs(ss, ws, Gs) {
      var us = ss._x0,
        ns = ss._y0,
        cs = ss._x1,
        Es = ss._y1,
        Ks = (cs - us) / 3;
      ss._context.bezierCurveTo(us + Ks, ns + Ks * ws, cs - Ks, Es - Ks * Gs, cs, Es)
    }

    function Ms(ss) {
      this._context = ss
    }

    function ls(ss) {
      this._context = new Cs(ss)
    }

    function Cs(ss) {
      this._context = ss
    }

    function ms(ss) {
      this._context = ss
    }

    function gs(ss) {
      var ws, Gs, us = ss.length - 1,
        ns = new Array(us),
        cs = new Array(us),
        Es = new Array(us);
      for (ns[0] = 0, cs[0] = 2, Es[0] = ss[0] + 2 * ss[1], ws = 1; ws < us - 1; ++ws) ns[ws] = 1, cs[ws] = 4, Es[ws] = 4 * ss[ws] + 2 * ss[ws + 1];
      for (ns[us - 1] = 2, cs[us - 1] = 7, Es[us - 1] = 8 * ss[us - 1] + ss[us], ws = 1; ws < us; ++ws) Gs = ns[ws] / cs[ws - 1], cs[ws] -= Gs, Es[ws] -= Gs * Es[ws - 1];
      for (ns[us - 1] = Es[us - 1] / cs[us - 1], ws = us - 2; ws >= 0; --ws) ns[ws] = (Es[ws] - ns[ws + 1]) / cs[ws];
      for (cs[us - 1] = (ss[us] + ns[us - 1]) / 2, ws = 0; ws < us - 1; ++ws) cs[ws] = 2 * ss[ws + 1] - ns[ws + 1];
      return [ns, cs]
    }

    function rs(ss, ws) {
      this._context = ss, this._t = ws
    }
    Zs.prototype = {
      areaStart: ns,
      areaEnd: ns,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ss, ws) {
        ss = +ss, ws = +ws, this._point ? this._context.lineTo(ss, ws) : (this._point = 1, this._context.moveTo(ss, ws))
      }
    }, Us.prototype = {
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
      point: function(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, ws) : this._context.moveTo(ss, ws);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ss, ws)
        }
      }
    }, Ms.prototype = {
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
            Qs(this, this._t0, ks(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ss, ws) {
        var Gs = NaN;
        if (ws = +ws, (ss = +ss) !== this._x1 || ws !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ss, ws) : this._context.moveTo(ss, ws);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Qs(this, ks(this, Gs = qs(this, ss, ws)), Gs);
              break;
            default:
              Qs(this, this._t0, Gs = qs(this, ss, ws))
          }
          this._x0 = this._x1, this._x1 = ss, this._y0 = this._y1, this._y1 = ws, this._t0 = Gs
        }
      }
    }, (ls.prototype = Object.create(Ms.prototype)).point = function(ss, ws) {
      Ms.prototype.point.call(this, ws, ss)
    }, Cs.prototype = {
      moveTo: function(ss, ws) {
        this._context.moveTo(ws, ss)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ss, ws) {
        this._context.lineTo(ws, ss)
      },
      bezierCurveTo: function(ss, ws, Gs, us, ns, cs) {
        this._context.bezierCurveTo(ws, ss, us, Gs, cs, ns)
      }
    }, ms.prototype = {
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
          ws = this._y,
          Gs = ss.length;
        if (Gs)
          if (this._line ? this._context.lineTo(ss[0], ws[0]) : this._context.moveTo(ss[0], ws[0]), 2 === Gs) this._context.lineTo(ss[1], ws[1]);
          else
            for (var us = gs(ss), ns = gs(ws), cs = 0, Es = 1; Es < Gs; ++cs, ++Es) this._context.bezierCurveTo(us[0][cs], ns[0][cs], us[1][cs], ns[1][cs], ss[Es], ws[Es]);
        (this._line || 0 !== this._line && 1 === Gs) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ss, ws) {
        this._x.push(+ss), this._y.push(+ws)
      }
    }, rs.prototype = {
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
      point: function(ss, ws) {
        switch (ss = +ss, ws = +ws, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ss, ws) : this._context.moveTo(ss, ws);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, ws), this._context.lineTo(ss, ws);
            else {
              var Gs = this._x * (1 - this._t) + ss * this._t;
              this._context.lineTo(Gs, this._y), this._context.lineTo(Gs, ws)
            }
        }
        this._x = ss, this._y = ws
      }
    };
    var Ds = Gs(8457),
      ys = Gs(8320),
      Fs = Gs(8328);

    function zs(ss) {
      return ss[0]
    }

    function Os(ss) {
      return ss[1]
    }

    function Is(ss, ws) {
      var Gs = (0, ys.b)(!0),
        us = null,
        ns = Ps,
        cs = null,
        Es = (0, Fs.e)(Ks);

      function Ks(Ks) {
        var bs, os, Zs, Us = (Ks = (0, Ds.e)(Ks)).length,
          Ps = !1;
        for (null == us && (cs = ns(Zs = Es())), bs = 0; bs <= Us; ++bs) !(bs < Us && Gs(os = Ks[bs], bs, Ks)) === Ps && ((Ps = !Ps) ? cs.lineStart() : cs.lineEnd()), Ps && cs.point(+ss(os, bs, Ks), +ws(os, bs, Ks));
        if (Zs) return cs = null, Zs + "" || null
      }
      return ss = "function" === typeof ss ? ss : void 0 === ss ? zs : (0, ys.b)(ss), ws = "function" === typeof ws ? ws : void 0 === ws ? Os : (0, ys.b)(ws), Ks.x = function(ws) {
        return arguments.length ? (ss = "function" === typeof ws ? ws : (0, ys.b)(+ws), Ks) : ss
      }, Ks.y = function(ss) {
        return arguments.length ? (ws = "function" === typeof ss ? ss : (0, ys.b)(+ss), Ks) : ws
      }, Ks.defined = function(ss) {
        return arguments.length ? (Gs = "function" === typeof ss ? ss : (0, ys.b)(!!ss), Ks) : Gs
      }, Ks.curve = function(ss) {
        return arguments.length ? (ns = ss, null != us && (cs = ns(us)), Ks) : ns
      }, Ks.context = function(ss) {
        return arguments.length ? (null == ss ? us = cs = null : cs = ns(us = ss), Ks) : us
      }, Ks
    }

    function es(ss, ws, Gs) {
      var us = null,
        ns = (0, ys.b)(!0),
        cs = null,
        Es = Ps,
        Ks = null,
        bs = (0, Fs.e)(os);

      function os(os) {
        var Zs, Us, Ps, xs, qs, ks = (os = (0, Ds.e)(os)).length,
          Qs = !1,
          Ms = new Array(ks),
          ls = new Array(ks);
        for (null == cs && (Ks = Es(qs = bs())), Zs = 0; Zs <= ks; ++Zs) {
          if (!(Zs < ks && ns(xs = os[Zs], Zs, os)) === Qs)
            if (Qs = !Qs) Us = Zs, Ks.areaStart(), Ks.lineStart();
            else {
              for (Ks.lineEnd(), Ks.lineStart(), Ps = Zs - 1; Ps >= Us; --Ps) Ks.point(Ms[Ps], ls[Ps]);
              Ks.lineEnd(), Ks.areaEnd()
            } Qs && (Ms[Zs] = +ss(xs, Zs, os), ls[Zs] = +ws(xs, Zs, os), Ks.point(us ? +us(xs, Zs, os) : Ms[Zs], Gs ? +Gs(xs, Zs, os) : ls[Zs]))
        }
        if (qs) return Ks = null, qs + "" || null
      }

      function Zs() {
        return Is().defined(ns).curve(Es).context(cs)
      }
      return ss = "function" === typeof ss ? ss : void 0 === ss ? zs : (0, ys.b)(+ss), ws = "function" === typeof ws ? ws : void 0 === ws ? (0, ys.b)(0) : (0, ys.b)(+ws), Gs = "function" === typeof Gs ? Gs : void 0 === Gs ? Os : (0, ys.b)(+Gs), os.x = function(ws) {
        return arguments.length ? (ss = "function" === typeof ws ? ws : (0, ys.b)(+ws), us = null, os) : ss
      }, os.x0 = function(ws) {
        return arguments.length ? (ss = "function" === typeof ws ? ws : (0, ys.b)(+ws), os) : ss
      }, os.x1 = function(ss) {
        return arguments.length ? (us = null == ss ? null : "function" === typeof ss ? ss : (0, ys.b)(+ss), os) : us
      }, os.y = function(ss) {
        return arguments.length ? (ws = "function" === typeof ss ? ss : (0, ys.b)(+ss), Gs = null, os) : ws
      }, os.y0 = function(ss) {
        return arguments.length ? (ws = "function" === typeof ss ? ss : (0, ys.b)(+ss), os) : ws
      }, os.y1 = function(ss) {
        return arguments.length ? (Gs = null == ss ? null : "function" === typeof ss ? ss : (0, ys.b)(+ss), os) : Gs
      }, os.lineX0 = os.lineY0 = function() {
        return Zs().x(ss).y(ws)
      }, os.lineY1 = function() {
        return Zs().x(ss).y(Gs)
      }, os.lineX1 = function() {
        return Zs().x(us).y(ws)
      }, os.defined = function(ss) {
        return arguments.length ? (ns = "function" === typeof ss ? ss : (0, ys.b)(!!ss), os) : ns
      }, os.curve = function(ss) {
        return arguments.length ? (Es = ss, null != cs && (Ks = Es(cs)), os) : Es
      }, os.context = function(ss) {
        return arguments.length ? (null == ss ? cs = Ks = null : Ks = Es(cs = ss), os) : cs
      }, os
    }
    var Bs = Gs(8278),
      Hs = Gs.n(Bs),
      Ts = Gs(7547),
      hs = Gs.n(Ts),
      Ss = Gs(7353),
      ts = Gs(7741),
      Rs = Gs(7728),
      Ws = Gs(7443);

    function Vs(ss) {
      return Vs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Vs(ss)
    }

    function Ls() {
      return Ls = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ls.apply(this, arguments)
    }

    function ps(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function vs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ps(Object(Gs), !0).forEach((function(ws) {
          Ys(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ps(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ys(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Vs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Vs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Vs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var as = {
        curveBasisClosed: function(ss) {
          return new Ks(ss)
        },
        curveBasisOpen: function(ss) {
          return new bs(ss)
        },
        curveBasis: function(ss) {
          return new Es(ss)
        },
        curveBumpX: function(ss) {
          return new os(ss, !0)
        },
        curveBumpY: function(ss) {
          return new os(ss, !1)
        },
        curveLinearClosed: function(ss) {
          return new Zs(ss)
        },
        curveLinear: Ps,
        curveMonotoneX: function(ss) {
          return new Ms(ss)
        },
        curveMonotoneY: function(ss) {
          return new ls(ss)
        },
        curveNatural: function(ss) {
          return new ms(ss)
        },
        curveStep: function(ss) {
          return new rs(ss, .5)
        },
        curveStepAfter: function(ss) {
          return new rs(ss, 1)
        },
        curveStepBefore: function(ss) {
          return new rs(ss, 0)
        }
      },
      fs = function(ss) {
        return ss.x === +ss.x && ss.y === +ss.y
      },
      Ns = function(ss) {
        return ss.x
      },
      Xs = function(ss) {
        return ss.y
      },
      As = function(ss) {
        var ws, Gs = ss.type,
          us = void 0 === Gs ? "linear" : Gs,
          ns = ss.points,
          cs = void 0 === ns ? [] : ns,
          Es = ss.baseLine,
          Ks = ss.layout,
          bs = ss.connectNulls,
          os = void 0 !== bs && bs,
          Zs = function(ss, ws) {
            if (hs()(ss)) return ss;
            var Gs = "curve".concat(Hs()(ss));
            return "curveMonotone" !== Gs && "curveBump" !== Gs || !ws ? as[Gs] || Ps : as["".concat(Gs).concat("vertical" === ws ? "Y" : "X")]
          }(us, Ks),
          Us = os ? cs.filter((function(ss) {
            return fs(ss)
          })) : cs;
        if (Array.isArray(Es)) {
          var xs = os ? Es.filter((function(ss) {
              return fs(ss)
            })) : Es,
            qs = Us.map((function(ss, ws) {
              return vs(vs({}, ss), {}, {
                base: xs[ws]
              })
            }));
          return (ws = "vertical" === Ks ? es().y(Xs).x1(Ns).x0((function(ss) {
            return ss.base.x
          })) : es().x(Ns).y1(Xs).y0((function(ss) {
            return ss.base.y
          }))).defined(fs).curve(Zs), ws(qs)
        }
        return (ws = "vertical" === Ks && (0, Ws.z)(Es) ? es().y(Xs).x1(Ns).x0(Es) : (0, Ws.z)(Es) ? es().x(Ns).y1(Xs).y0(Es) : Is().x(Ns).y(Xs)).defined(fs).curve(Zs), ws(Us)
      },
      ds = function(ss) {
        var ws = ss.className,
          Gs = ss.points,
          ns = ss.path,
          cs = ss.pathRef;
        if ((!Gs || !Gs.length) && !ns) return null;
        var Es = Gs && Gs.length ? As(ss) : ns;
        return us.createElement("path", Ls({}, (0, Rs.c)(ss, !1), (0, ts.l)(ss), {
          className: (0, Ss.b)("recharts-curve", ws),
          d: Es,
          ref: cs
        }))
      }
  },
  8335: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(7741),
      Es = Gs(7728);

    function Ks() {
      return Ks = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ks.apply(this, arguments)
    }
    var bs = function(ss) {
      var ws = ss.cx,
        Gs = ss.cy,
        bs = ss.r,
        os = ss.className,
        Zs = (0, ns.b)("recharts-dot", os);
      return ws === +ws && Gs === +Gs && bs === +bs ? us.createElement("circle", Ks({}, (0, Es.c)(ss, !1), (0, cs.l)(ss), {
        className: Zs,
        cx: ws,
        cy: Gs,
        r: bs
      })) : null
    }
  },
  8337: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms,
      i: () => ks
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(8344),
      Es = Gs(7728);

    function Ks(ss) {
      return Ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ks(ss)
    }

    function bs() {
      return bs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, bs.apply(this, arguments)
    }

    function os(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return Zs(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return Zs(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function Us(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Ps(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Us(Object(Gs), !0).forEach((function(ws) {
          xs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Us(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function xs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Ks(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Ks(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ks(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var qs = function(ss, ws, Gs, us, ns) {
        var cs, Es = Math.min(Math.abs(Gs) / 2, Math.abs(us) / 2),
          Ks = us >= 0 ? 1 : -1,
          bs = Gs >= 0 ? 1 : -1,
          os = us >= 0 && Gs >= 0 || us < 0 && Gs < 0 ? 1 : 0;
        if (Es > 0 && ns instanceof Array) {
          for (var Zs = [0, 0, 0, 0], Us = 0; Us < 4; Us++) Zs[Us] = ns[Us] > Es ? Es : ns[Us];
          cs = "M".concat(ss, ",").concat(ws + Ks * Zs[0]), Zs[0] > 0 && (cs += "A ".concat(Zs[0], ",").concat(Zs[0], ",0,0,").concat(os, ",").concat(ss + bs * Zs[0], ",").concat(ws)), cs += "L ".concat(ss + Gs - bs * Zs[1], ",").concat(ws), Zs[1] > 0 && (cs += "A ".concat(Zs[1], ",").concat(Zs[1], ",0,0,").concat(os, ",\n        ").concat(ss + Gs, ",").concat(ws + Ks * Zs[1])), cs += "L ".concat(ss + Gs, ",").concat(ws + us - Ks * Zs[2]), Zs[2] > 0 && (cs += "A ".concat(Zs[2], ",").concat(Zs[2], ",0,0,").concat(os, ",\n        ").concat(ss + Gs - bs * Zs[2], ",").concat(ws + us)), cs += "L ".concat(ss + bs * Zs[3], ",").concat(ws + us), Zs[3] > 0 && (cs += "A ".concat(Zs[3], ",").concat(Zs[3], ",0,0,").concat(os, ",\n        ").concat(ss, ",").concat(ws + us - Ks * Zs[3])), cs += "Z"
        } else if (Es > 0 && ns === +ns && ns > 0) {
          var Ps = Math.min(Es, ns);
          cs = "M ".concat(ss, ",").concat(ws + Ks * Ps, "\n            A ").concat(Ps, ",").concat(Ps, ",0,0,").concat(os, ",").concat(ss + bs * Ps, ",").concat(ws, "\n            L ").concat(ss + Gs - bs * Ps, ",").concat(ws, "\n            A ").concat(Ps, ",").concat(Ps, ",0,0,").concat(os, ",").concat(ss + Gs, ",").concat(ws + Ks * Ps, "\n            L ").concat(ss + Gs, ",").concat(ws + us - Ks * Ps, "\n            A ").concat(Ps, ",").concat(Ps, ",0,0,").concat(os, ",").concat(ss + Gs - bs * Ps, ",").concat(ws + us, "\n            L ").concat(ss + bs * Ps, ",").concat(ws + us, "\n            A ").concat(Ps, ",").concat(Ps, ",0,0,").concat(os, ",").concat(ss, ",").concat(ws + us - Ks * Ps, " Z")
        } else cs = "M ".concat(ss, ",").concat(ws, " h ").concat(Gs, " v ").concat(us, " h ").concat(-Gs, " Z");
        return cs
      },
      ks = function(ss, ws) {
        if (!ss || !ws) return !1;
        var Gs = ss.x,
          us = ss.y,
          ns = ws.x,
          cs = ws.y,
          Es = ws.width,
          Ks = ws.height;
        if (Math.abs(Es) > 0 && Math.abs(Ks) > 0) {
          var bs = Math.min(ns, ns + Es),
            os = Math.max(ns, ns + Es),
            Zs = Math.min(cs, cs + Ks),
            Us = Math.max(cs, cs + Ks);
          return Gs >= bs && Gs <= os && us >= Zs && us <= Us
        }
        return !1
      },
      Qs = {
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
      Ms = function(ss) {
        var ws = Ps(Ps({}, Qs), ss),
          Gs = (0, us.useRef)(),
          Ks = os((0, us.useState)(-1), 2),
          Zs = Ks[0],
          Us = Ks[1];
        (0, us.useEffect)((function() {
          if (Gs.current && Gs.current.getTotalLength) try {
            var ss = Gs.current.getTotalLength();
            ss && Us(ss)
          } catch (ws) {}
        }), []);
        var xs = ws.x,
          ks = ws.y,
          Ms = ws.width,
          ls = ws.height,
          Cs = ws.radius,
          ms = ws.className,
          gs = ws.animationEasing,
          rs = ws.animationDuration,
          Ds = ws.animationBegin,
          ys = ws.isAnimationActive,
          Fs = ws.isUpdateAnimationActive;
        if (xs !== +xs || ks !== +ks || Ms !== +Ms || ls !== +ls || 0 === Ms || 0 === ls) return null;
        var zs = (0, ns.b)("recharts-rectangle", ms);
        return Fs ? us.createElement(cs.b, {
          canBegin: Zs > 0,
          from: {
            width: Ms,
            height: ls,
            x: xs,
            y: ks
          },
          to: {
            width: Ms,
            height: ls,
            x: xs,
            y: ks
          },
          duration: rs,
          animationEasing: gs,
          isActive: Fs
        }, (function(ss) {
          var ns = ss.width,
            Ks = ss.height,
            os = ss.x,
            Us = ss.y;
          return us.createElement(cs.b, {
            canBegin: Zs > 0,
            from: "0px ".concat(-1 === Zs ? 1 : Zs, "px"),
            to: "".concat(Zs, "px 0px"),
            attributeName: "strokeDasharray",
            Io: Ds,
            duration: rs,
            isActive: ys,
            easing: gs
          }, us.createElement("path", bs({}, (0, Es.c)(ws, !0), {
            className: zs,
            d: qs(os, Us, ns, Ks, Cs),
            ref: Gs
          })))
        })) : us.createElement("path", bs({}, (0, Es.c)(ws, !0), {
          className: zs,
          d: qs(xs, ks, Ms, ls, Cs)
        }))
      }
  },
  8558: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs
    });
    var us = Gs(67),
      ns = Gs(7353),
      cs = Gs(7728),
      Es = Gs(8469),
      Ks = Gs(7443);

    function bs(ss) {
      return bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, bs(ss)
    }

    function os() {
      return os = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, os.apply(this, arguments)
    }

    function Zs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Us(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Zs(Object(Gs), !0).forEach((function(ws) {
          Ps(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Zs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ps(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != bs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != bs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == bs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var xs = function(ss) {
        var ws = ss.cx,
          Gs = ss.cy,
          us = ss.radius,
          ns = ss.angle,
          cs = ss.sign,
          Ks = ss.isExternal,
          bs = ss.cornerRadius,
          os = ss.cornerIsExternal,
          Zs = bs * (Ks ? 1 : -1) + us,
          Us = Math.asin(bs / Zs) / Es.d,
          Ps = os ? ns : ns + cs * Us,
          xs = os ? ns - cs * Us : ns;
        return {
          center: (0, Es.j)(ws, Gs, Zs, Ps),
          circleTangency: (0, Es.j)(ws, Gs, us, Ps),
          lineTangency: (0, Es.j)(ws, Gs, Zs * Math.cos(Us * Es.d), xs),
          xo: Us
        }
      },
      qs = function(ss) {
        var ws = ss.cx,
          Gs = ss.cy,
          us = ss.innerRadius,
          ns = ss.outerRadius,
          cs = ss.startAngle,
          bs = function(ss, ws) {
            return (0, Ks.E)(ws - ss) * Math.min(Math.abs(ws - ss), 359.999)
          }(cs, ss.endAngle),
          os = cs + bs,
          Zs = (0, Es.j)(ws, Gs, ns, cs),
          Us = (0, Es.j)(ws, Gs, ns, os),
          Ps = "M ".concat(Zs.x, ",").concat(Zs.y, "\n    A ").concat(ns, ",").concat(ns, ",0,\n    ").concat(+(Math.abs(bs) > 180), ",").concat(+(cs > os), ",\n    ").concat(Us.x, ",").concat(Us.y, "\n  ");
        if (us > 0) {
          var xs = (0, Es.j)(ws, Gs, us, cs),
            qs = (0, Es.j)(ws, Gs, us, os);
          Ps += "L ".concat(qs.x, ",").concat(qs.y, "\n            A ").concat(us, ",").concat(us, ",0,\n            ").concat(+(Math.abs(bs) > 180), ",").concat(+(cs <= os), ",\n            ").concat(xs.x, ",").concat(xs.y, " Z")
        } else Ps += "L ".concat(ws, ",").concat(Gs, " Z");
        return Ps
      },
      ks = {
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
      Qs = function(ss) {
        var ws = Us(Us({}, ks), ss),
          Gs = ws.cx,
          Es = ws.cy,
          bs = ws.innerRadius,
          Zs = ws.outerRadius,
          Ps = ws.cornerRadius,
          Qs = ws.forceCornerRadius,
          Ms = ws.cornerIsExternal,
          ls = ws.startAngle,
          Cs = ws.endAngle,
          ms = ws.className;
        if (Zs < bs || ls === Cs) return null;
        var gs, rs = (0, ns.b)("recharts-sector", ms),
          Ds = Zs - bs,
          ys = (0, Ks.l)(Ps, Ds, 0, !0);
        return gs = ys > 0 && Math.abs(ls - Cs) < 360 ? function(ss) {
          var ws = ss.cx,
            Gs = ss.cy,
            us = ss.innerRadius,
            ns = ss.outerRadius,
            cs = ss.cornerRadius,
            Es = ss.forceCornerRadius,
            bs = ss.cornerIsExternal,
            os = ss.startAngle,
            Zs = ss.endAngle,
            Us = (0, Ks.E)(Zs - os),
            Ps = xs({
              cx: ws,
              cy: Gs,
              radius: ns,
              angle: os,
              sign: Us,
              cornerRadius: cs,
              cornerIsExternal: bs
            }),
            ks = Ps.circleTangency,
            Qs = Ps.lineTangency,
            Ms = Ps.xo,
            ls = xs({
              cx: ws,
              cy: Gs,
              radius: ns,
              angle: Zs,
              sign: -Us,
              cornerRadius: cs,
              cornerIsExternal: bs
            }),
            Cs = ls.circleTangency,
            ms = ls.lineTangency,
            gs = ls.xo,
            rs = bs ? Math.abs(os - Zs) : Math.abs(os - Zs) - Ms - gs;
          if (rs < 0) return Es ? "M ".concat(Qs.x, ",").concat(Qs.y, "\n        a").concat(cs, ",").concat(cs, ",0,0,1,").concat(2 * cs, ",0\n        a").concat(cs, ",").concat(cs, ",0,0,1,").concat(2 * -cs, ",0\n      ") : qs({
            cx: ws,
            cy: Gs,
            innerRadius: us,
            outerRadius: ns,
            startAngle: os,
            endAngle: Zs
          });
          var Ds = "M ".concat(Qs.x, ",").concat(Qs.y, "\n    A").concat(cs, ",").concat(cs, ",0,0,").concat(+(Us < 0), ",").concat(ks.x, ",").concat(ks.y, "\n    A").concat(ns, ",").concat(ns, ",0,").concat(+(rs > 180), ",").concat(+(Us < 0), ",").concat(Cs.x, ",").concat(Cs.y, "\n    A").concat(cs, ",").concat(cs, ",0,0,").concat(+(Us < 0), ",").concat(ms.x, ",").concat(ms.y, "\n  ");
          if (us > 0) {
            var ys = xs({
                cx: ws,
                cy: Gs,
                radius: us,
                angle: os,
                sign: Us,
                isExternal: !0,
                cornerRadius: cs,
                cornerIsExternal: bs
              }),
              Fs = ys.circleTangency,
              zs = ys.lineTangency,
              Os = ys.xo,
              Is = xs({
                cx: ws,
                cy: Gs,
                radius: us,
                angle: Zs,
                sign: -Us,
                isExternal: !0,
                cornerRadius: cs,
                cornerIsExternal: bs
              }),
              es = Is.circleTangency,
              Bs = Is.lineTangency,
              Hs = Is.xo,
              Ts = bs ? Math.abs(os - Zs) : Math.abs(os - Zs) - Os - Hs;
            if (Ts < 0 && 0 === cs) return "".concat(Ds, "L").concat(ws, ",").concat(Gs, "Z");
            Ds += "L".concat(Bs.x, ",").concat(Bs.y, "\n      A").concat(cs, ",").concat(cs, ",0,0,").concat(+(Us < 0), ",").concat(es.x, ",").concat(es.y, "\n      A").concat(us, ",").concat(us, ",0,").concat(+(Ts > 180), ",").concat(+(Us > 0), ",").concat(Fs.x, ",").concat(Fs.y, "\n      A").concat(cs, ",").concat(cs, ",0,0,").concat(+(Us < 0), ",").concat(zs.x, ",").concat(zs.y, "Z")
          } else Ds += "L".concat(ws, ",").concat(Gs, "Z");
          return Ds
        }({
          cx: Gs,
          cy: Es,
          innerRadius: bs,
          outerRadius: Zs,
          cornerRadius: Math.min(ys, Ds / 2),
          forceCornerRadius: Qs,
          cornerIsExternal: Ms,
          startAngle: ls,
          endAngle: Cs
        }) : qs({
          cx: Gs,
          cy: Es,
          innerRadius: bs,
          outerRadius: Zs,
          startAngle: ls,
          endAngle: Cs
        }), us.createElement("path", os({}, (0, cs.c)(ws, !0), {
          className: rs,
          d: gs,
          role: "img"
        }))
      }
  },
  8270: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => vs
    });
    var us = Gs(67),
      ns = Gs(8278),
      cs = Gs.n(ns);
    Math.abs, Math.atan2;
    const Es = Math.cos,
      Ks = (Math.max, Math.min, Math.sin),
      bs = Math.sqrt,
      os = Math.PI,
      Zs = 2 * os;
    const Us = {
        draw(ss, ws) {
          const Gs = bs(ws / os);
          ss.moveTo(Gs, 0), ss.arc(0, 0, Gs, 0, Zs)
        }
      },
      Ps = {
        draw(ss, ws) {
          const Gs = bs(ws / 5) / 2;
          ss.moveTo(-3 * Gs, -Gs), ss.lineTo(-Gs, -Gs), ss.lineTo(-Gs, -3 * Gs), ss.lineTo(Gs, -3 * Gs), ss.lineTo(Gs, -Gs), ss.lineTo(3 * Gs, -Gs), ss.lineTo(3 * Gs, Gs), ss.lineTo(Gs, Gs), ss.lineTo(Gs, 3 * Gs), ss.lineTo(-Gs, 3 * Gs), ss.lineTo(-Gs, Gs), ss.lineTo(-3 * Gs, Gs), ss.closePath()
        }
      },
      xs = bs(1 / 3),
      qs = 2 * xs,
      ks = {
        draw(ss, ws) {
          const Gs = bs(ws / qs),
            us = Gs * xs;
          ss.moveTo(0, -Gs), ss.lineTo(us, 0), ss.lineTo(0, Gs), ss.lineTo(-us, 0), ss.closePath()
        }
      },
      Qs = {
        draw(ss, ws) {
          const Gs = bs(ws),
            us = -Gs / 2;
          ss.rect(us, us, Gs, Gs)
        }
      },
      Ms = Ks(os / 10) / Ks(7 * os / 10),
      ls = Ks(Zs / 10) * Ms,
      Cs = -Es(Zs / 10) * Ms,
      ms = {
        draw(ss, ws) {
          const Gs = bs(.8908130915292852 * ws),
            us = ls * Gs,
            ns = Cs * Gs;
          ss.moveTo(0, -Gs), ss.lineTo(us, ns);
          for (let cs = 1; cs < 5; ++cs) {
            const ws = Zs * cs / 5,
              bs = Es(ws),
              os = Ks(ws);
            ss.lineTo(os * Gs, -bs * Gs), ss.lineTo(bs * us - os * ns, os * us + bs * ns)
          }
          ss.closePath()
        }
      },
      gs = bs(3),
      rs = {
        draw(ss, ws) {
          const Gs = -bs(ws / (3 * gs));
          ss.moveTo(0, 2 * Gs), ss.lineTo(-gs * Gs, -Gs), ss.lineTo(gs * Gs, -Gs), ss.closePath()
        }
      },
      Ds = -.5,
      ys = bs(3) / 2,
      Fs = 1 / bs(12),
      zs = 3 * (Fs / 2 + 1),
      Os = {
        draw(ss, ws) {
          const Gs = bs(ws / zs),
            us = Gs / 2,
            ns = Gs * Fs,
            cs = us,
            Es = Gs * Fs + Gs,
            Ks = -cs,
            os = Es;
          ss.moveTo(us, ns), ss.lineTo(cs, Es), ss.lineTo(Ks, os), ss.lineTo(Ds * us - ys * ns, ys * us + Ds * ns), ss.lineTo(Ds * cs - ys * Es, ys * cs + Ds * Es), ss.lineTo(Ds * Ks - ys * os, ys * Ks + Ds * os), ss.lineTo(Ds * us + ys * ns, Ds * ns - ys * us), ss.lineTo(Ds * cs + ys * Es, Ds * Es - ys * cs), ss.lineTo(Ds * Ks + ys * os, Ds * os - ys * Ks), ss.closePath()
        }
      };
    var Is = Gs(8320),
      es = Gs(8328);
    bs(3), bs(3);
    var Bs = Gs(7353),
      Hs = Gs(7728);

    function Ts(ss) {
      return Ts = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ts(ss)
    }
    var hs = ["type", "size", "sizeType"];

    function Ss() {
      return Ss = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ss.apply(this, arguments)
    }

    function ts(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Rs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ts(Object(Gs), !0).forEach((function(ws) {
          Ws(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ts(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ws(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Ts(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Ts(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Ts(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Vs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var Ls = {
        symbolCircle: Us,
        symbolCross: Ps,
        symbolDiamond: ks,
        symbolSquare: Qs,
        symbolStar: ms,
        symbolTriangle: rs,
        symbolWye: Os
      },
      ps = Math.PI / 180,
      vs = function(ss) {
        var ws = ss.type,
          Gs = void 0 === ws ? "circle" : ws,
          ns = ss.size,
          Es = void 0 === ns ? 64 : ns,
          Ks = ss.sizeType,
          bs = void 0 === Ks ? "area" : Ks,
          os = Rs(Rs({}, Vs(ss, hs)), {}, {
            type: Gs,
            size: Es,
            sizeType: bs
          }),
          Zs = os.className,
          Ps = os.cx,
          xs = os.cy,
          qs = (0, Hs.c)(os, !0);
        return Ps === +Ps && xs === +xs && Es === +Es ? us.createElement("path", Ss({}, qs, {
          className: (0, Bs.b)("recharts-symbols", Zs),
          transform: "translate(".concat(Ps, ", ").concat(xs, ")"),
          d: function() {
            var ss = function(ss) {
                var ws = "symbol".concat(cs()(ss));
                return Ls[ws] || Us
              }(Gs),
              ws = function(ss, ws) {
                let Gs = null,
                  us = (0, es.e)(ns);

                function ns() {
                  let ns;
                  if (Gs || (Gs = ns = us()), ss.apply(this, arguments).draw(Gs, +ws.apply(this, arguments)), ns) return Gs = null, ns + "" || null
                }
                return ss = "function" === typeof ss ? ss : (0, Is.b)(ss || Us), ws = "function" === typeof ws ? ws : (0, Is.b)(void 0 === ws ? 64 : +ws), ns.type = function(ws) {
                  return arguments.length ? (ss = "function" === typeof ws ? ws : (0, Is.b)(ws), ns) : ss
                }, ns.size = function(ss) {
                  return arguments.length ? (ws = "function" === typeof ss ? ss : (0, Is.b)(+ss), ns) : ws
                }, ns.context = function(ss) {
                  return arguments.length ? (Gs = null == ss ? null : ss, ns) : Gs
                }, ns
              }().type(ss).size(function(ss, ws, Gs) {
                if ("area" === ws) return ss;
                switch (Gs) {
                  case "cross":
                    return 5 * ss * ss / 9;
                  case "diamond":
                    return .5 * ss * ss / Math.sqrt(3);
                  case "square":
                    return ss * ss;
                  case "star":
                    var us = 18 * ps;
                    return 1.25 * ss * ss * (Math.tan(us) - Math.tan(2 * us) * Math.pow(Math.tan(us), 2));
                  case "triangle":
                    return Math.sqrt(3) * ss * ss / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ss * ss / 8;
                  default:
                    return Math.PI * ss * ss / 4
                }
              }(Es, bs, Gs));
            return ws()
          }()
        })) : null
      };
    vs.registerSymbol = function(ss, ws) {
      Ls["symbol".concat(cs()(ss))] = ws
    }
  },
  8535: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ws,
      f: () => fs,
      i: () => Vs,
      k: () => Ls,
      n: () => ps
    });
    var us = Gs(67),
      ns = Gs(7547),
      cs = Gs.n(ns),
      Es = Gs(8543),
      Ks = Gs.n(Es),
      bs = Gs(8552),
      os = Gs.n(bs),
      Zs = Gs(8436),
      Us = Gs.n(Zs),
      Ps = Gs(8337),
      xs = Gs(7353),
      qs = Gs(8344),
      ks = Gs(7728);

    function Qs(ss) {
      return Qs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Qs(ss)
    }

    function Ms() {
      return Ms = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs) Object.prototype.hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, Ms.apply(this, arguments)
    }

    function ls(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return Cs(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return Cs(ss, ws)
      }(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function ms(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function gs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ms(Object(Gs), !0).forEach((function(ws) {
          rs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ms(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function rs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Qs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Qs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Qs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var Ds = function(ss, ws, Gs, us, ns) {
        var cs, Es = Gs - us;
        return cs = "M ".concat(ss, ",").concat(ws), cs += "L ".concat(ss + Gs, ",").concat(ws), cs += "L ".concat(ss + Gs - Es / 2, ",").concat(ws + ns), cs += "L ".concat(ss + Gs - Es / 2 - us, ",").concat(ws + ns), cs += "L ".concat(ss, ",").concat(ws, " Z")
      },
      ys = {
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
      Fs = function(ss) {
        var ws = gs(gs({}, ys), ss),
          Gs = (0, us.useRef)(),
          ns = ls((0, us.useState)(-1), 2),
          cs = ns[0],
          Es = ns[1];
        (0, us.useEffect)((function() {
          if (Gs.current && Gs.current.getTotalLength) try {
            var ss = Gs.current.getTotalLength();
            ss && Es(ss)
          } catch (ws) {}
        }), []);
        var Ks = ws.x,
          bs = ws.y,
          os = ws.upperWidth,
          Zs = ws.lowerWidth,
          Us = ws.height,
          Ps = ws.className,
          Qs = ws.animationEasing,
          Cs = ws.animationDuration,
          ms = ws.animationBegin,
          rs = ws.isUpdateAnimationActive;
        if (Ks !== +Ks || bs !== +bs || os !== +os || Zs !== +Zs || Us !== +Us || 0 === os && 0 === Zs || 0 === Us) return null;
        var Fs = (0, xs.b)("recharts-trapezoid", Ps);
        return rs ? us.createElement(qs.b, {
          canBegin: cs > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Us,
            x: Ks,
            y: bs
          },
          to: {
            upperWidth: os,
            lowerWidth: Zs,
            height: Us,
            x: Ks,
            y: bs
          },
          duration: Cs,
          animationEasing: Qs,
          isActive: rs
        }, (function(ss) {
          var ns = ss.upperWidth,
            Es = ss.lowerWidth,
            Ks = ss.height,
            bs = ss.x,
            os = ss.y;
          return us.createElement(qs.b, {
            canBegin: cs > 0,
            from: "0px ".concat(-1 === cs ? 1 : cs, "px"),
            to: "".concat(cs, "px 0px"),
            attributeName: "strokeDasharray",
            Io: ms,
            duration: Cs,
            easing: Qs
          }, us.createElement("path", Ms({}, (0, ks.c)(ws, !0), {
            className: Fs,
            d: Ds(bs, os, ns, Es, Ks),
            ref: Gs
          })))
        })) : us.createElement("g", null, us.createElement("path", Ms({}, (0, ks.c)(ws, !0), {
          className: Fs,
          d: Ds(Ks, bs, os, Zs, Us)
        })))
      },
      zs = Gs(8558),
      Os = Gs(8195),
      Is = Gs(8270),
      es = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Bs(ss) {
      return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Bs(ss)
    }

    function Hs(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Ts(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function hs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ts(Object(Gs), !0).forEach((function(ws) {
          Ss(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ts(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ss(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Bs(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Bs(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Bs(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function ts(ss, ws) {
      return hs(hs({}, ws), ss)
    }

    function Rs(ss) {
      var ws = ss.shapeType,
        Gs = ss.elementProps;
      switch (ws) {
        case "rectangle":
          return us.createElement(Ps.e, Gs);
        case "trapezoid":
          return us.createElement(Fs, Gs);
        case "sector":
          return us.createElement(zs.b, Gs);
        case "symbols":
          if (function(ss) {
              return "symbols" === ss
            }(ws)) return us.createElement(Is.e, Gs);
          break;
        default:
          return null
      }
    }

    function Ws(ss) {
      var ws, Gs = ss.option,
        ns = ss.shapeType,
        Es = ss.propTransformer,
        bs = void 0 === Es ? ts : Es,
        Zs = ss.activeClassName,
        Us = void 0 === Zs ? "recharts-active-shape" : Zs,
        Ps = ss.isActive,
        xs = Hs(ss, es);
      if ((0, us.isValidElement)(Gs)) ws = (0, us.cloneElement)(Gs, hs(hs({}, xs), function(ss) {
        return (0, us.isValidElement)(ss) ? ss.props : ss
      }(Gs)));
      else if (cs()(Gs)) ws = Gs(xs);
      else if (Ks()(Gs) && !os()(Gs)) {
        var qs = bs(Gs, xs);
        ws = us.createElement(Rs, {
          shapeType: ns,
          elementProps: qs
        })
      } else {
        var ks = xs;
        ws = us.createElement(Rs, {
          shapeType: ns,
          elementProps: ks
        })
      }
      return Ps ? us.createElement(Os.d, {
        className: Us
      }, ws) : ws
    }

    function Vs(ss, ws) {
      return null != ws && "trapezoids" in ss.props
    }

    function Ls(ss, ws) {
      return null != ws && "sectors" in ss.props
    }

    function ps(ss, ws) {
      return null != ws && "points" in ss.props
    }

    function vs(ss, ws) {
      var Gs, us, ns = ss.x === (null === ws || void 0 === ws || null === (Gs = ws.labelViewBox) || void 0 === Gs ? void 0 : Gs.x) || ss.x === ws.x,
        cs = ss.y === (null === ws || void 0 === ws || null === (us = ws.labelViewBox) || void 0 === us ? void 0 : us.y) || ss.y === ws.y;
      return ns && cs
    }

    function Ys(ss, ws) {
      var Gs = ss.endAngle === ws.endAngle,
        us = ss.startAngle === ws.startAngle;
      return Gs && us
    }

    function as(ss, ws) {
      var Gs = ss.x === ws.x,
        us = ss.y === ws.y,
        ns = ss.z === ws.z;
      return Gs && us && ns
    }

    function fs(ss) {
      var ws = ss.activeTooltipItem,
        Gs = ss.graphicalItem,
        us = ss.itemData,
        ns = function(ss, ws) {
          var Gs;
          return Vs(ss, ws) ? Gs = "trapezoids" : Ls(ss, ws) ? Gs = "sectors" : ps(ss, ws) && (Gs = "points"), Gs
        }(Gs, ws),
        cs = function(ss, ws) {
          var Gs, us;
          return Vs(ss, ws) ? null === (Gs = ws.tooltipPayload) || void 0 === Gs || null === (Gs = Gs[0]) || void 0 === Gs || null === (Gs = Gs.payload) || void 0 === Gs ? void 0 : Gs.payload : Ls(ss, ws) ? null === (us = ws.tooltipPayload) || void 0 === us || null === (us = us[0]) || void 0 === us || null === (us = us.payload) || void 0 === us ? void 0 : us.payload : ps(ss, ws) ? ws.payload : {}
        }(Gs, ws),
        Es = us.filter((function(ss, us) {
          var Es = Us()(cs, ss),
            Ks = Gs.props[ns].filter((function(ss) {
              var us = function(ss, ws) {
                var Gs;
                return Vs(ss, ws) ? Gs = vs : Ls(ss, ws) ? Gs = Ys : ps(ss, ws) && (Gs = as), Gs
              }(Gs, ws);
              return us(ss, ws)
            })),
            bs = Gs.props[ns].indexOf(Ks[Ks.length - 1]);
          return Es && us === bs
        }));
      return us.indexOf(Es[Es.length - 1])
    }
  },
  8478: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => gs,
      h: () => Ms,
      k: () => rs,
      o: () => Cs,
      p: () => ls
    });
    var us = Gs(8482),
      ns = Gs.n(us),
      cs = Gs(8492),
      Es = Gs.n(cs),
      Ks = Gs(8364),
      bs = Gs(7728),
      os = Gs(7443),
      Zs = Gs(8512);

    function Us(ss) {
      return Us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Us(ss)
    }

    function Ps(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Qs(us.key), us)
      }
    }

    function xs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function qs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? xs(Object(Gs), !0).forEach((function(ws) {
          ks(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : xs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function ks(ss, ws, Gs) {
      return (ws = Qs(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Qs(ss) {
      var ws = function(ss, ws) {
        if ("object" != Us(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Us(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Us(ws) ? ws : ws + ""
    }
    var Ms = function(ss, ws, Gs, us, ns) {
        var cs = ss.width,
          Es = ss.height,
          Us = ss.layout,
          Ps = ss.children,
          xs = Object.keys(ws),
          Qs = {
            left: Gs.left,
            leftMirror: Gs.left,
            right: cs - Gs.right,
            rightMirror: cs - Gs.right,
            top: Gs.top,
            topMirror: Gs.top,
            bottom: Es - Gs.bottom,
            bottomMirror: Es - Gs.bottom
          },
          Ms = !!(0, bs.i)(Ps, Zs.d);
        return xs.reduce((function(cs, Es) {
          var bs, Zs, Ps, xs, ls, Cs = ws[Es],
            ms = Cs.orientation,
            gs = Cs.domain,
            rs = Cs.padding,
            Ds = void 0 === rs ? {} : rs,
            ys = Cs.mirror,
            Fs = Cs.reversed,
            zs = "".concat(ms).concat(ys ? "Mirror" : "");
          if ("number" === Cs.type && ("gap" === Cs.padding || "no-gap" === Cs.padding)) {
            var Os = gs[1] - gs[0],
              Is = 1 / 0,
              es = Cs.categoricalDomain.sort(os.b);
            if (es.forEach((function(ss, ws) {
                ws > 0 && (Is = Math.min((ss || 0) - (es[ws - 1] || 0), Is))
              })), Number.isFinite(Is)) {
              var Bs = Is / Os,
                Hs = "vertical" === Cs.layout ? Gs.height : Gs.width;
              if ("gap" === Cs.padding && (bs = Bs * Hs / 2), "no-gap" === Cs.padding) {
                var Ts = (0, os.l)(ss.barCategoryGap, Bs * Hs),
                  hs = Bs * Hs / 2;
                bs = hs - Ts - (hs - Ts) / Hs * Ts
              }
            }
          }
          Zs = "xAxis" === us ? [Gs.left + (Ds.left || 0) + (bs || 0), Gs.left + Gs.width - (Ds.right || 0) - (bs || 0)] : "yAxis" === us ? "horizontal" === Us ? [Gs.top + Gs.height - (Ds.bottom || 0), Gs.top + (Ds.top || 0)] : [Gs.top + (Ds.top || 0) + (bs || 0), Gs.top + Gs.height - (Ds.bottom || 0) - (bs || 0)] : Cs.range, Fs && (Zs = [Zs[1], Zs[0]]);
          var Ss = (0, Ks.rb)(Cs, ns, Ms),
            ts = Ss.scale,
            Rs = Ss.realScaleType;
          ts.domain(gs).range(Zs), (0, Ks.j)(ts);
          var Ws = (0, Ks.db)(ts, qs(qs({}, Cs), {}, {
            realScaleType: Rs
          }));
          "xAxis" === us ? (ls = "top" === ms && !ys || "bottom" === ms && ys, Ps = Gs.left, xs = Qs[zs] - ls * Cs.height) : "yAxis" === us && (ls = "left" === ms && !ys || "right" === ms && ys, Ps = Qs[zs] - ls * Cs.width, xs = Gs.top);
          var Vs = qs(qs(qs({}, Cs), Ws), {}, {
            realScaleType: Rs,
            x: Ps,
            y: xs,
            scale: ts,
            width: "xAxis" === us ? Gs.width : Cs.width,
            height: "yAxis" === us ? Gs.height : Cs.height
          });
          return Vs.bandSize = (0, Ks.u)(Vs, Ws), Cs.hide || "xAxis" !== us ? Cs.hide || (Qs[zs] += (ls ? -1 : 1) * Vs.width) : Qs[zs] += (ls ? -1 : 1) * Vs.height, qs(qs({}, cs), {}, ks({}, Es, Vs))
        }), {})
      },
      ls = function(ss, ws) {
        var Gs = ss.x,
          us = ss.y,
          ns = ws.x,
          cs = ws.y;
        return {
          x: Math.min(Gs, ns),
          y: Math.min(us, cs),
          width: Math.abs(ns - Gs),
          height: Math.abs(cs - us)
        }
      },
      Cs = function(ss) {
        var ws = ss.x1,
          Gs = ss.y1,
          us = ss.x2,
          ns = ss.y2;
        return ls({
          x: ws,
          y: Gs
        }, {
          x: us,
          y: ns
        })
      },
      ms = function() {
        function ss(ws) {
          ! function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.scale = ws
        }
        return ws = ss, Gs = [{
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
            var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Gs = ws.bandAware,
              us = ws.position;
            if (void 0 !== ss) {
              if (us) switch (us) {
                case "start":
                default:
                  return this.scale(ss);
                case "middle":
                  var ns = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ss) + ns;
                case "end":
                  var cs = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ss) + cs
              }
              if (Gs) {
                var Es = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ss) + Es
              }
              return this.scale(ss)
            }
          }
        }, {
          key: "isInRange",
          value: function(ss) {
            var ws = this.range(),
              Gs = ws[0],
              us = ws[ws.length - 1];
            return Gs <= us ? ss >= Gs && ss <= us : ss >= us && ss <= Gs
          }
        }], us = [{
          key: "create",
          value: function(ws) {
            return new ss(ws)
          }
        }], Gs && Ps(ws.prototype, Gs), us && Ps(ws, us), Object.defineProperty(ws, "prototype", {
          writable: !1
        }), ws;
        var ws, Gs, us
      }();
    ks(ms, "EPS", 1e-4);
    var gs = function(ss) {
      var ws = Object.keys(ss).reduce((function(ws, Gs) {
        return qs(qs({}, ws), {}, ks({}, Gs, ms.create(ss[Gs])))
      }), {});
      return qs(qs({}, ws), {}, {
        apply: function(ss) {
          var Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            us = Gs.bandAware,
            cs = Gs.position;
          return ns()(ss, (function(ss, Gs) {
            return ws[Gs].apply(ss, {
              bandAware: us,
              position: cs
            })
          }))
        },
        isInRange: function(ss) {
          return Es()(ss, (function(ss, Gs) {
            return ws[Gs].isInRange(ss)
          }))
        }
      })
    };
    var rs = function(ss) {
      var ws = ss.width,
        Gs = ss.height,
        us = function(ss) {
          return (ss % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        ns = us * Math.PI / 180,
        cs = Math.atan(Gs / ws),
        Es = ns > cs && ns < Math.PI - cs ? Gs / Math.sin(ns) : ws / Math.cos(ns);
      return Math.abs(Es)
    }
  },
  8364: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => tE,
      h: () => HE,
      j: () => XE,
      n: () => aE,
      q: () => AE,
      u: () => oJ,
      x: () => SE,
      A: () => hE,
      D: () => cJ,
      G: () => nJ,
      I: () => uJ,
      M: () => pE,
      Q: () => BE,
      U: () => VE,
      W: () => JJ,
      X: () => TE,
      Z: () => wJ,
      $: () => EJ,
      bb: () => vE,
      db: () => GJ,
      eb: () => UJ,
      fb: () => eE,
      jb: () => LE,
      nb: () => ZJ,
      qb: () => WE,
      rb: () => fE,
      tb: () => bJ,
      wb: () => dE
    });
    var us = {};
    Gs.r(us), Gs.d(us, {
      scaleBand: () => ns.e,
      scaleDiverging: () => Pc,
      scaleDivergingLog: () => xc,
      scaleDivergingPow: () => kc,
      scaleDivergingSqrt: () => Qc,
      scaleDivergingSymlog: () => qc,
      scaleIdentity: () => dw,
      scaleImplicit: () => ZG.g,
      scaleLinear: () => Aw,
      scaleLog: () => JG,
      scaleOrdinal: () => ZG.e,
      scalePoint: () => ns.f,
      scalePow: () => kG,
      scaleQuantile: () => OG,
      scaleQuantize: () => IG,
      scaleRadial: () => lG,
      scaleSequential: () => Jc,
      scaleSequentialLog: () => Kc,
      scaleSequentialPow: () => bc,
      scaleSequentialQuantile: () => Zc,
      scaleSequentialSqrt: () => oc,
      scaleSequentialSymlog: () => jc,
      scaleSqrt: () => QG,
      scaleSymlog: () => oG,
      scaleThreshold: () => eG,
      scaleTime: () => uc,
      scaleUtc: () => nc,
      tickFormat: () => Nw
    });
    var ns = Gs(8371);
    const cs = Math.sqrt(50),
      Es = Math.sqrt(10),
      Ks = Math.sqrt(2);

    function bs(ss, ws, Gs) {
      const us = (ws - ss) / Math.max(0, Gs),
        ns = Math.floor(Math.log10(us)),
        os = us / Math.pow(10, ns),
        Zs = os >= cs ? 10 : os >= Es ? 5 : os >= Ks ? 2 : 1;
      let Us, Ps, xs;
      return ns < 0 ? (xs = Math.pow(10, -ns) / Zs, Us = Math.round(ss * xs), Ps = Math.round(ws * xs), Us / xs < ss && ++Us, Ps / xs > ws && --Ps, xs = -xs) : (xs = Math.pow(10, ns) * Zs, Us = Math.round(ss / xs), Ps = Math.round(ws / xs), Us * xs < ss && ++Us, Ps * xs > ws && --Ps), Ps < Us && .5 <= Gs && Gs < 2 ? bs(ss, ws, 2 * Gs) : [Us, Ps, xs]
    }

    function os(ss, ws, Gs) {
      if (!((Gs = +Gs) > 0)) return [];
      if ((ss = +ss) === (ws = +ws)) return [ss];
      const us = ws < ss,
        [ns, cs, Es] = us ? bs(ws, ss, Gs) : bs(ss, ws, Gs);
      if (!(cs >= ns)) return [];
      const Ks = cs - ns + 1,
        os = new Array(Ks);
      if (us)
        if (Es < 0)
          for (let bs = 0; bs < Ks; ++bs) os[bs] = (cs - bs) / -Es;
        else
          for (let bs = 0; bs < Ks; ++bs) os[bs] = (cs - bs) * Es;
      else if (Es < 0)
        for (let bs = 0; bs < Ks; ++bs) os[bs] = (ns + bs) / -Es;
      else
        for (let bs = 0; bs < Ks; ++bs) os[bs] = (ns + bs) * Es;
      return os
    }

    function Zs(ss, ws, Gs) {
      return bs(ss = +ss, ws = +ws, Gs = +Gs)[2]
    }

    function Us(ss, ws, Gs) {
      Gs = +Gs;
      const us = (ws = +ws) < (ss = +ss),
        ns = us ? Zs(ws, ss, Gs) : Zs(ss, ws, Gs);
      return (us ? -1 : 1) * (ns < 0 ? 1 / -ns : ns)
    }

    function Ps(ss, ws) {
      return null == ss || null == ws ? NaN : ss < ws ? -1 : ss > ws ? 1 : ss >= ws ? 0 : NaN
    }

    function xs(ss, ws) {
      return null == ss || null == ws ? NaN : ws < ss ? -1 : ws > ss ? 1 : ws >= ss ? 0 : NaN
    }

    function qs(ss) {
      let ws, Gs, us;

      function ns(ss, us) {
        let ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
        if (ns < cs) {
          if (0 !== ws(us, us)) return cs;
          do {
            const ws = ns + cs >>> 1;
            Gs(ss[ws], us) < 0 ? ns = ws + 1 : cs = ws
          } while (ns < cs)
        }
        return ns
      }
      return 2 !== ss.length ? (ws = Ps, Gs = (ws, Gs) => Ps(ss(ws), Gs), us = (ws, Gs) => ss(ws) - Gs) : (ws = ss === Ps || ss === xs ? ss : ks, Gs = ss, us = ss), {
        left: ns,
        center: function(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const cs = ns(ss, ws, Gs, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length) - 1);
          return cs > Gs && us(ss[cs - 1], ws) > -us(ss[cs], ws) ? cs - 1 : cs
        },
        right: function(ss, us) {
          let ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          if (ns < cs) {
            if (0 !== ws(us, us)) return cs;
            do {
              const ws = ns + cs >>> 1;
              Gs(ss[ws], us) <= 0 ? ns = ws + 1 : cs = ws
            } while (ns < cs)
          }
          return ns
        }
      }
    }

    function ks() {
      return 0
    }

    function Qs(ss) {
      return null === ss ? NaN : +ss
    }
    const Ms = qs(Ps),
      ls = Ms.right,
      Cs = (Ms.left, qs(Qs).center, ls);

    function ms(ss, ws, Gs) {
      ss.prototype = ws.prototype = Gs, Gs.constructor = ss
    }

    function gs(ss, ws) {
      var Gs = Object.create(ss.prototype);
      for (var us in ws) Gs[us] = ws[us];
      return Gs
    }

    function rs() {}
    var Ds = .7,
      ys = 1 / Ds,
      Fs = "\\s*([+-]?\\d+)\\s*",
      zs = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Os = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      Is = /^#([0-9a-f]{3,8})$/,
      es = new RegExp(`^rgb\\(${Fs},${Fs},${Fs}\\)$`),
      Bs = new RegExp(`^rgb\\(${Os},${Os},${Os}\\)$`),
      Hs = new RegExp(`^rgba\\(${Fs},${Fs},${Fs},${zs}\\)$`),
      Ts = new RegExp(`^rgba\\(${Os},${Os},${Os},${zs}\\)$`),
      hs = new RegExp(`^hsl\\(${zs},${Os},${Os}\\)$`),
      Ss = new RegExp(`^hsla\\(${zs},${Os},${Os},${zs}\\)$`),
      ts = {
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

    function Rs() {
      return this.rgb().formatHex()
    }

    function Ws() {
      return this.rgb().formatRgb()
    }

    function Vs(ss) {
      var ws, Gs;
      return ss = (ss + "").trim().toLowerCase(), (ws = Is.exec(ss)) ? (Gs = ws[1].length, ws = parseInt(ws[1], 16), 6 === Gs ? Ls(ws) : 3 === Gs ? new Ys(ws >> 8 & 15 | ws >> 4 & 240, ws >> 4 & 15 | 240 & ws, (15 & ws) << 4 | 15 & ws, 1) : 8 === Gs ? ps(ws >> 24 & 255, ws >> 16 & 255, ws >> 8 & 255, (255 & ws) / 255) : 4 === Gs ? ps(ws >> 12 & 15 | ws >> 8 & 240, ws >> 8 & 15 | ws >> 4 & 240, ws >> 4 & 15 | 240 & ws, ((15 & ws) << 4 | 15 & ws) / 255) : null) : (ws = es.exec(ss)) ? new Ys(ws[1], ws[2], ws[3], 1) : (ws = Bs.exec(ss)) ? new Ys(255 * ws[1] / 100, 255 * ws[2] / 100, 255 * ws[3] / 100, 1) : (ws = Hs.exec(ss)) ? ps(ws[1], ws[2], ws[3], ws[4]) : (ws = Ts.exec(ss)) ? ps(255 * ws[1] / 100, 255 * ws[2] / 100, 255 * ws[3] / 100, ws[4]) : (ws = hs.exec(ss)) ? ds(ws[1], ws[2] / 100, ws[3] / 100, 1) : (ws = Ss.exec(ss)) ? ds(ws[1], ws[2] / 100, ws[3] / 100, ws[4]) : ts.hasOwnProperty(ss) ? Ls(ts[ss]) : "transparent" === ss ? new Ys(NaN, NaN, NaN, 0) : null
    }

    function Ls(ss) {
      return new Ys(ss >> 16 & 255, ss >> 8 & 255, 255 & ss, 1)
    }

    function ps(ss, ws, Gs, us) {
      return us <= 0 && (ss = ws = Gs = NaN), new Ys(ss, ws, Gs, us)
    }

    function vs(ss, ws, Gs, us) {
      return 1 === arguments.length ? ((ns = ss) instanceof rs || (ns = Vs(ns)), ns ? new Ys((ns = ns.rgb()).r, ns.g, ns.b, ns.opacity) : new Ys) : new Ys(ss, ws, Gs, null == us ? 1 : us);
      var ns
    }

    function Ys(ss, ws, Gs, us) {
      this.r = +ss, this.g = +ws, this.b = +Gs, this.opacity = +us
    }

    function as() {
      return `#${As(this.r)}${As(this.g)}${As(this.b)}`
    }

    function fs() {
      const ss = Ns(this.opacity);
      return `${1===ss?"rgb(":"rgba("}${Xs(this.r)}, ${Xs(this.g)}, ${Xs(this.b)}${1===ss?")":`, ${ss})`}`
    }

    function Ns(ss) {
      return isNaN(ss) ? 1 : Math.max(0, Math.min(1, ss))
    }

    function Xs(ss) {
      return Math.max(0, Math.min(255, Math.round(ss) || 0))
    }

    function As(ss) {
      return ((ss = Xs(ss)) < 16 ? "0" : "") + ss.toString(16)
    }

    function ds(ss, ws, Gs, us) {
      return us <= 0 ? ss = ws = Gs = NaN : Gs <= 0 || Gs >= 1 ? ss = ws = NaN : ws <= 0 && (ss = NaN), new sw(ss, ws, Gs, us)
    }

    function is(ss) {
      if (ss instanceof sw) return new sw(ss.h, ss.s, ss.l, ss.opacity);
      if (ss instanceof rs || (ss = Vs(ss)), !ss) return new sw;
      if (ss instanceof sw) return ss;
      var ws = (ss = ss.rgb()).r / 255,
        Gs = ss.g / 255,
        us = ss.b / 255,
        ns = Math.min(ws, Gs, us),
        cs = Math.max(ws, Gs, us),
        Es = NaN,
        Ks = cs - ns,
        bs = (cs + ns) / 2;
      return Ks ? (Es = ws === cs ? (Gs - us) / Ks + 6 * (Gs < us) : Gs === cs ? (us - ws) / Ks + 2 : (ws - Gs) / Ks + 4, Ks /= bs < .5 ? cs + ns : 2 - cs - ns, Es *= 60) : Ks = bs > 0 && bs < 1 ? 0 : Es, new sw(Es, Ks, bs, ss.opacity)
    }

    function sw(ss, ws, Gs, us) {
      this.h = +ss, this.s = +ws, this.l = +Gs, this.opacity = +us
    }

    function ww(ss) {
      return (ss = (ss || 0) % 360) < 0 ? ss + 360 : ss
    }

    function Gw(ss) {
      return Math.max(0, Math.min(1, ss || 0))
    }

    function uw(ss, ws, Gs) {
      return 255 * (ss < 60 ? ws + (Gs - ws) * ss / 60 : ss < 180 ? Gs : ss < 240 ? ws + (Gs - ws) * (240 - ss) / 60 : ws)
    }

    function nw(ss, ws, Gs, us, ns) {
      var cs = ss * ss,
        Es = cs * ss;
      return ((1 - 3 * ss + 3 * cs - Es) * ws + (4 - 6 * cs + 3 * Es) * Gs + (1 + 3 * ss + 3 * cs - 3 * Es) * us + Es * ns) / 6
    }
    ms(rs, Vs, {
      copy(ss) {
        return Object.assign(new this.constructor, this, ss)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: Rs,
      formatHex: Rs,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return is(this).formatHsl()
      },
      formatRgb: Ws,
      toString: Ws
    }), ms(Ys, vs, gs(rs, {
      brighter(ss) {
        return ss = null == ss ? ys : Math.pow(ys, ss), new Ys(this.r * ss, this.g * ss, this.b * ss, this.opacity)
      },
      darker(ss) {
        return ss = null == ss ? Ds : Math.pow(Ds, ss), new Ys(this.r * ss, this.g * ss, this.b * ss, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new Ys(Xs(this.r), Xs(this.g), Xs(this.b), Ns(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: as,
      formatHex: as,
      formatHex8: function() {
        return `#${As(this.r)}${As(this.g)}${As(this.b)}${As(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: fs,
      toString: fs
    })), ms(sw, (function(ss, ws, Gs, us) {
      return 1 === arguments.length ? is(ss) : new sw(ss, ws, Gs, null == us ? 1 : us)
    }), gs(rs, {
      brighter(ss) {
        return ss = null == ss ? ys : Math.pow(ys, ss), new sw(this.h, this.s, this.l * ss, this.opacity)
      },
      darker(ss) {
        return ss = null == ss ? Ds : Math.pow(Ds, ss), new sw(this.h, this.s, this.l * ss, this.opacity)
      },
      rgb() {
        var ss = this.h % 360 + 360 * (this.h < 0),
          ws = isNaN(ss) || isNaN(this.s) ? 0 : this.s,
          Gs = this.l,
          us = Gs + (Gs < .5 ? Gs : 1 - Gs) * ws,
          ns = 2 * Gs - us;
        return new Ys(uw(ss >= 240 ? ss - 240 : ss + 120, ns, us), uw(ss, ns, us), uw(ss < 120 ? ss + 240 : ss - 120, ns, us), this.opacity)
      },
      clamp() {
        return new sw(ww(this.h), Gw(this.s), Gw(this.l), Ns(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ss = Ns(this.opacity);
        return `${1===ss?"hsl(":"hsla("}${ww(this.h)}, ${100*Gw(this.s)}%, ${100*Gw(this.l)}%${1===ss?")":`, ${ss})`}`
      }
    }));
    const Ew = ss => () => ss;

    function Jw(ss, ws) {
      return function(Gs) {
        return ss + Gs * ws
      }
    }

    function Kw(ss) {
      return 1 === (ss = +ss) ? jw : function(ws, Gs) {
        return Gs - ws ? function(ss, ws, Gs) {
          return ss = Math.pow(ss, Gs), ws = Math.pow(ws, Gs) - ss, Gs = 1 / Gs,
            function(us) {
              return Math.pow(ss + us * ws, Gs)
            }
        }(ws, Gs, ss) : Ew(isNaN(ws) ? Gs : ws)
      }
    }

    function jw(ss, ws) {
      var Gs = ws - ss;
      return Gs ? Jw(ss, Gs) : Ew(isNaN(ss) ? ws : ss)
    }
    const bw = function ss(ws) {
      var Gs = Kw(ws);

      function us(ss, ws) {
        var us = Gs((ss = vs(ss)).r, (ws = vs(ws)).r),
          ns = Gs(ss.g, ws.g),
          cs = Gs(ss.b, ws.b),
          Es = jw(ss.opacity, ws.opacity);
        return function(ws) {
          return ss.r = us(ws), ss.g = ns(ws), ss.b = cs(ws), ss.opacity = Es(ws), ss + ""
        }
      }
      return us.gamma = ss, us
    }(1);

    function ow(ss) {
      return function(ws) {
        var Gs, us, ns = ws.length,
          cs = new Array(ns),
          Es = new Array(ns),
          Ks = new Array(ns);
        for (Gs = 0; Gs < ns; ++Gs) us = vs(ws[Gs]), cs[Gs] = us.r || 0, Es[Gs] = us.g || 0, Ks[Gs] = us.b || 0;
        return cs = ss(cs), Es = ss(Es), Ks = ss(Ks), us.opacity = 1,
          function(ss) {
            return us.r = cs(ss), us.g = Es(ss), us.b = Ks(ss), us + ""
          }
      }
    }
    ow((function(ss) {
      var ws = ss.length - 1;
      return function(Gs) {
        var us = Gs <= 0 ? Gs = 0 : Gs >= 1 ? (Gs = 1, ws - 1) : Math.floor(Gs * ws),
          ns = ss[us],
          cs = ss[us + 1],
          Es = us > 0 ? ss[us - 1] : 2 * ns - cs,
          Ks = us < ws - 1 ? ss[us + 2] : 2 * cs - ns;
        return nw((Gs - us / ws) * ws, Es, ns, cs, Ks)
      }
    })), ow((function(ss) {
      var ws = ss.length;
      return function(Gs) {
        var us = Math.floor(((Gs %= 1) < 0 ? ++Gs : Gs) * ws),
          ns = ss[(us + ws - 1) % ws],
          cs = ss[us % ws],
          Es = ss[(us + 1) % ws],
          Ks = ss[(us + 2) % ws];
        return nw((Gs - us / ws) * ws, ns, cs, Es, Ks)
      }
    }));

    function Zw(ss, ws) {
      var Gs, us = ws ? ws.length : 0,
        ns = ss ? Math.min(us, ss.length) : 0,
        cs = new Array(ns),
        Es = new Array(us);
      for (Gs = 0; Gs < ns; ++Gs) cs[Gs] = lw(ss[Gs], ws[Gs]);
      for (; Gs < us; ++Gs) Es[Gs] = ws[Gs];
      return function(ss) {
        for (Gs = 0; Gs < ns; ++Gs) Es[Gs] = cs[Gs](ss);
        return Es
      }
    }

    function Uw(ss, ws) {
      var Gs = new Date;
      return ss = +ss, ws = +ws,
        function(us) {
          return Gs.setTime(ss * (1 - us) + ws * us), Gs
        }
    }

    function Pw(ss, ws) {
      return ss = +ss, ws = +ws,
        function(Gs) {
          return ss * (1 - Gs) + ws * Gs
        }
    }

    function xw(ss, ws) {
      var Gs, us = {},
        ns = {};
      for (Gs in null !== ss && "object" === typeof ss || (ss = {}), null !== ws && "object" === typeof ws || (ws = {}), ws) Gs in ss ? us[Gs] = lw(ss[Gs], ws[Gs]) : ns[Gs] = ws[Gs];
      return function(ss) {
        for (Gs in us) ns[Gs] = us[Gs](ss);
        return ns
      }
    }
    var qw = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      kw = new RegExp(qw.source, "g");

    function Qw(ss, ws) {
      var Gs, us, ns, cs = qw.lastIndex = kw.lastIndex = 0,
        Es = -1,
        Ks = [],
        bs = [];
      for (ss += "", ws += "";
        (Gs = qw.exec(ss)) && (us = kw.exec(ws));)(ns = us.index) > cs && (ns = ws.slice(cs, ns), Ks[Es] ? Ks[Es] += ns : Ks[++Es] = ns), (Gs = Gs[0]) === (us = us[0]) ? Ks[Es] ? Ks[Es] += us : Ks[++Es] = us : (Ks[++Es] = null, bs.push({
        i: Es,
        x: Pw(Gs, us)
      })), cs = kw.lastIndex;
      return cs < ws.length && (ns = ws.slice(cs), Ks[Es] ? Ks[Es] += ns : Ks[++Es] = ns), Ks.length < 2 ? bs[0] ? function(ss) {
        return function(ws) {
          return ss(ws) + ""
        }
      }(bs[0].x) : function(ss) {
        return function() {
          return ss
        }
      }(ws) : (ws = bs.length, function(ss) {
        for (var Gs, us = 0; us < ws; ++us) Ks[(Gs = bs[us]).i] = Gs.x(ss);
        return Ks.join("")
      })
    }

    function Mw(ss, ws) {
      ws || (ws = []);
      var Gs, us = ss ? Math.min(ws.length, ss.length) : 0,
        ns = ws.slice();
      return function(cs) {
        for (Gs = 0; Gs < us; ++Gs) ns[Gs] = ss[Gs] * (1 - cs) + ws[Gs] * cs;
        return ns
      }
    }

    function lw(ss, ws) {
      var Gs, us, ns = typeof ws;
      return null == ws || "boolean" === ns ? Ew(ws) : ("number" === ns ? Pw : "string" === ns ? (Gs = Vs(ws)) ? (ws = Gs, bw) : Qw : ws instanceof Vs ? bw : ws instanceof Date ? Uw : (us = ws, !ArrayBuffer.isView(us) || us instanceof DataView ? Array.isArray(ws) ? Zw : "function" !== typeof ws.valueOf && "function" !== typeof ws.toString || isNaN(ws) ? xw : Pw : Mw))(ss, ws)
    }

    function Cw(ss, ws) {
      return ss = +ss, ws = +ws,
        function(Gs) {
          return Math.round(ss * (1 - Gs) + ws * Gs)
        }
    }

    function mw(ss) {
      return +ss
    }
    var gw = [0, 1];

    function rw(ss) {
      return ss
    }

    function Dw(ss, ws) {
      return (ws -= ss = +ss) ? function(Gs) {
        return (Gs - ss) / ws
      } : (Gs = isNaN(ws) ? NaN : .5, function() {
        return Gs
      });
      var Gs
    }

    function yw(ss, ws, Gs) {
      var us = ss[0],
        ns = ss[1],
        cs = ws[0],
        Es = ws[1];
      return ns < us ? (us = Dw(ns, us), cs = Gs(Es, cs)) : (us = Dw(us, ns), cs = Gs(cs, Es)),
        function(ss) {
          return cs(us(ss))
        }
    }

    function Fw(ss, ws, Gs) {
      var us = Math.min(ss.length, ws.length) - 1,
        ns = new Array(us),
        cs = new Array(us),
        Es = -1;
      for (ss[us] < ss[0] && (ss = ss.slice().reverse(), ws = ws.slice().reverse()); ++Es < us;) ns[Es] = Dw(ss[Es], ss[Es + 1]), cs[Es] = Gs(ws[Es], ws[Es + 1]);
      return function(ws) {
        var Gs = Cs(ss, ws, 1, us) - 1;
        return cs[Gs](ns[Gs](ws))
      }
    }

    function zw(ss, ws) {
      return ws.domain(ss.domain()).range(ss.range()).interpolate(ss.interpolate()).clamp(ss.clamp()).unknown(ss.unknown())
    }

    function Ow() {
      var ss, ws, Gs, us, ns, cs, Es = gw,
        Ks = gw,
        bs = lw,
        os = rw;

      function Zs() {
        var ss = Math.min(Es.length, Ks.length);
        return os !== rw && (os = function(ss, ws) {
          var Gs;
          return ss > ws && (Gs = ss, ss = ws, ws = Gs),
            function(Gs) {
              return Math.max(ss, Math.min(ws, Gs))
            }
        }(Es[0], Es[ss - 1])), us = ss > 2 ? Fw : yw, ns = cs = null, Us
      }

      function Us(ws) {
        return null == ws || isNaN(ws = +ws) ? Gs : (ns || (ns = us(Es.map(ss), Ks, bs)))(ss(os(ws)))
      }
      return Us.invert = function(Gs) {
          return os(ws((cs || (cs = us(Ks, Es.map(ss), Pw)))(Gs)))
        }, Us.domain = function(ss) {
          return arguments.length ? (Es = Array.from(ss, mw), Zs()) : Es.slice()
        }, Us.range = function(ss) {
          return arguments.length ? (Ks = Array.from(ss), Zs()) : Ks.slice()
        }, Us.rangeRound = function(ss) {
          return Ks = Array.from(ss), bs = Cw, Zs()
        }, Us.clamp = function(ss) {
          return arguments.length ? (os = !!ss || rw, Zs()) : os !== rw
        }, Us.interpolate = function(ss) {
          return arguments.length ? (bs = ss, Zs()) : bs
        }, Us.unknown = function(ss) {
          return arguments.length ? (Gs = ss, Us) : Gs
        },
        function(Gs, us) {
          return ss = Gs, ws = us, Zs()
        }
    }

    function Iw() {
      return Ow()(rw, rw)
    }
    var ew, Bw = Gs(8378),
      Hw = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Tw(ss) {
      if (!(ws = Hw.exec(ss))) throw new Error("invalid format: " + ss);
      var ws;
      return new hw({
        fill: ws[1],
        align: ws[2],
        sign: ws[3],
        symbol: ws[4],
        zero: ws[5],
        width: ws[6],
        comma: ws[7],
        precision: ws[8] && ws[8].slice(1),
        trim: ws[9],
        type: ws[10]
      })
    }

    function hw(ss) {
      this.fill = void 0 === ss.fill ? " " : ss.fill + "", this.align = void 0 === ss.align ? ">" : ss.align + "", this.sign = void 0 === ss.sign ? "-" : ss.sign + "", this.symbol = void 0 === ss.symbol ? "" : ss.symbol + "", this.zero = !!ss.zero, this.width = void 0 === ss.width ? void 0 : +ss.width, this.comma = !!ss.comma, this.precision = void 0 === ss.precision ? void 0 : +ss.precision, this.trim = !!ss.trim, this.type = void 0 === ss.type ? "" : ss.type + ""
    }

    function Sw(ss, ws) {
      if (!isFinite(ss) || 0 === ss) return null;
      var Gs = (ss = ws ? ss.toExponential(ws - 1) : ss.toExponential()).indexOf("e"),
        us = ss.slice(0, Gs);
      return [us.length > 1 ? us[0] + us.slice(2) : us, +ss.slice(Gs + 1)]
    }

    function tw(ss) {
      return (ss = Sw(Math.abs(ss))) ? ss[1] : NaN
    }

    function Rw(ss, ws) {
      var Gs = Sw(ss, ws);
      if (!Gs) return ss + "";
      var us = Gs[0],
        ns = Gs[1];
      return ns < 0 ? "0." + new Array(-ns).join("0") + us : us.length > ns + 1 ? us.slice(0, ns + 1) + "." + us.slice(ns + 1) : us + new Array(ns - us.length + 2).join("0")
    }
    Tw.prototype = hw.prototype, hw.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Ww = {
      "%": (ss, ws) => (100 * ss).toFixed(ws),
      b: ss => Math.round(ss).toString(2),
      c: ss => ss + "",
      d: function(ss) {
        return Math.abs(ss = Math.round(ss)) >= 1e21 ? ss.toLocaleString("en").replace(/,/g, "") : ss.toString(10)
      },
      e: (ss, ws) => ss.toExponential(ws),
      f: (ss, ws) => ss.toFixed(ws),
      g: (ss, ws) => ss.toPrecision(ws),
      o: ss => Math.round(ss).toString(8),
      p: (ss, ws) => Rw(100 * ss, ws),
      r: Rw,
      s: function(ss, ws) {
        var Gs = Sw(ss, ws);
        if (!Gs) return ew = void 0, ss.toPrecision(ws);
        var us = Gs[0],
          ns = Gs[1],
          cs = ns - (ew = 3 * Math.max(-8, Math.min(8, Math.floor(ns / 3)))) + 1,
          Es = us.length;
        return cs === Es ? us : cs > Es ? us + new Array(cs - Es + 1).join("0") : cs > 0 ? us.slice(0, cs) + "." + us.slice(cs) : "0." + new Array(1 - cs).join("0") + Sw(ss, Math.max(0, ws + cs - 1))[0]
      },
      X: ss => Math.round(ss).toString(16).toUpperCase(),
      x: ss => Math.round(ss).toString(16)
    };

    function Vw(ss) {
      return ss
    }
    var Lw, pw, vw, Yw = Array.prototype.map,
      aw = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function fw(ss) {
      var ws, Gs, us = void 0 === ss.grouping || void 0 === ss.thousands ? Vw : (ws = Yw.call(ss.grouping, Number), Gs = ss.thousands + "", function(ss, us) {
          for (var ns = ss.length, cs = [], Es = 0, Ks = ws[0], bs = 0; ns > 0 && Ks > 0 && (bs + Ks + 1 > us && (Ks = Math.max(1, us - bs)), cs.push(ss.substring(ns -= Ks, ns + Ks)), !((bs += Ks + 1) > us));) Ks = ws[Es = (Es + 1) % ws.length];
          return cs.reverse().join(Gs)
        }),
        ns = void 0 === ss.currency ? "" : ss.currency[0] + "",
        cs = void 0 === ss.currency ? "" : ss.currency[1] + "",
        Es = void 0 === ss.decimal ? "." : ss.decimal + "",
        Ks = void 0 === ss.numerals ? Vw : function(ss) {
          return function(ws) {
            return ws.replace(/[0-9]/g, (function(ws) {
              return ss[+ws]
            }))
          }
        }(Yw.call(ss.numerals, String)),
        bs = void 0 === ss.percent ? "%" : ss.percent + "",
        os = void 0 === ss.minus ? "\u2212" : ss.minus + "",
        Zs = void 0 === ss.nan ? "NaN" : ss.nan + "";

      function Us(ss, ws) {
        var Gs = (ss = Tw(ss)).fill,
          Us = ss.align,
          Ps = ss.sign,
          xs = ss.symbol,
          qs = ss.zero,
          ks = ss.width,
          Qs = ss.comma,
          Ms = ss.precision,
          ls = ss.trim,
          Cs = ss.type;
        "n" === Cs ? (Qs = !0, Cs = "g") : Ww[Cs] || (void 0 === Ms && (Ms = 12), ls = !0, Cs = "g"), (qs || "0" === Gs && "=" === Us) && (qs = !0, Gs = "0", Us = "=");
        var ms = (ws && void 0 !== ws.prefix ? ws.prefix : "") + ("$" === xs ? ns : "#" === xs && /[boxX]/.test(Cs) ? "0" + Cs.toLowerCase() : ""),
          gs = ("$" === xs ? cs : /[%p]/.test(Cs) ? bs : "") + (ws && void 0 !== ws.suffix ? ws.suffix : ""),
          rs = Ww[Cs],
          Ds = /[defgprs%]/.test(Cs);

        function ys(ss) {
          var ws, ns, cs, bs = ms,
            xs = gs;
          if ("c" === Cs) xs = rs(ss) + xs, ss = "";
          else {
            var ys = (ss = +ss) < 0 || 1 / ss < 0;
            if (ss = isNaN(ss) ? Zs : rs(Math.abs(ss), Ms), ls && (ss = function(ss) {
                ss: for (var ws, Gs = ss.length, us = 1, ns = -1; us < Gs; ++us) switch (ss[us]) {
                  case ".":
                    ns = ws = us;
                    break;
                  case "0":
                    0 === ns && (ns = us), ws = us;
                    break;
                  default:
                    if (!+ss[us]) break ss;
                    ns > 0 && (ns = 0)
                }
                return ns > 0 ? ss.slice(0, ns) + ss.slice(ws + 1) : ss
              }(ss)), ys && 0 === +ss && "+" !== Ps && (ys = !1), bs = (ys ? "(" === Ps ? Ps : os : "-" === Ps || "(" === Ps ? "" : Ps) + bs, xs = ("s" !== Cs || isNaN(ss) || void 0 === ew ? "" : aw[8 + ew / 3]) + xs + (ys && "(" === Ps ? ")" : ""), Ds)
              for (ws = -1, ns = ss.length; ++ws < ns;)
                if (48 > (cs = ss.charCodeAt(ws)) || cs > 57) {
                  xs = (46 === cs ? Es + ss.slice(ws + 1) : ss.slice(ws)) + xs, ss = ss.slice(0, ws);
                  break
                }
          }
          Qs && !qs && (ss = us(ss, 1 / 0));
          var Fs = bs.length + ss.length + xs.length,
            zs = Fs < ks ? new Array(ks - Fs + 1).join(Gs) : "";
          switch (Qs && qs && (ss = us(zs + ss, zs.length ? ks - xs.length : 1 / 0), zs = ""), Us) {
            case "<":
              ss = bs + ss + xs + zs;
              break;
            case "=":
              ss = bs + zs + ss + xs;
              break;
            case "^":
              ss = zs.slice(0, Fs = zs.length >> 1) + bs + ss + xs + zs.slice(Fs);
              break;
            default:
              ss = zs + bs + ss + xs
          }
          return Ks(ss)
        }
        return Ms = void 0 === Ms ? 6 : /[gprs]/.test(Cs) ? Math.max(1, Math.min(21, Ms)) : Math.max(0, Math.min(20, Ms)), ys.toString = function() {
          return ss + ""
        }, ys
      }
      return {
        format: Us,
        formatPrefix: function(ss, ws) {
          var Gs = 3 * Math.max(-8, Math.min(8, Math.floor(tw(ws) / 3))),
            us = Math.pow(10, -Gs),
            ns = Us(((ss = Tw(ss)).type = "f", ss), {
              suffix: aw[8 + Gs / 3]
            });
          return function(ss) {
            return ns(us * ss)
          }
        }
      }
    }

    function Nw(ss, ws, Gs, us) {
      var ns, cs = Us(ss, ws, Gs);
      switch ((us = Tw(null == us ? ",f" : us)).type) {
        case "s":
          var Es = Math.max(Math.abs(ss), Math.abs(ws));
          return null != us.precision || isNaN(ns = function(ss, ws) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(tw(ws) / 3))) - tw(Math.abs(ss)))
          }(cs, Es)) || (us.precision = ns), vw(us, Es);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != us.precision || isNaN(ns = function(ss, ws) {
            return ss = Math.abs(ss), ws = Math.abs(ws) - ss, Math.max(0, tw(ws) - tw(ss)) + 1
          }(cs, Math.max(Math.abs(ss), Math.abs(ws)))) || (us.precision = ns - ("e" === us.type));
          break;
        case "f":
        case "%":
          null != us.precision || isNaN(ns = function(ss) {
            return Math.max(0, -tw(Math.abs(ss)))
          }(cs)) || (us.precision = ns - 2 * ("%" === us.type))
      }
      return pw(us)
    }

    function Xw(ss) {
      var ws = ss.domain;
      return ss.ticks = function(ss) {
        var Gs = ws();
        return os(Gs[0], Gs[Gs.length - 1], null == ss ? 10 : ss)
      }, ss.tickFormat = function(ss, Gs) {
        var us = ws();
        return Nw(us[0], us[us.length - 1], null == ss ? 10 : ss, Gs)
      }, ss.nice = function(Gs) {
        null == Gs && (Gs = 10);
        var us, ns, cs = ws(),
          Es = 0,
          Ks = cs.length - 1,
          bs = cs[Es],
          os = cs[Ks],
          Us = 10;
        for (os < bs && (ns = bs, bs = os, os = ns, ns = Es, Es = Ks, Ks = ns); Us-- > 0;) {
          if ((ns = Zs(bs, os, Gs)) === us) return cs[Es] = bs, cs[Ks] = os, ws(cs);
          if (ns > 0) bs = Math.floor(bs / ns) * ns, os = Math.ceil(os / ns) * ns;
          else {
            if (!(ns < 0)) break;
            bs = Math.ceil(bs * ns) / ns, os = Math.floor(os * ns) / ns
          }
          us = ns
        }
        return ss
      }, ss
    }

    function Aw() {
      var ss = Iw();
      return ss.copy = function() {
        return zw(ss, Aw())
      }, Bw.f.apply(ss, arguments), Xw(ss)
    }

    function dw(ss) {
      var ws;

      function Gs(ss) {
        return null == ss || isNaN(ss = +ss) ? ws : ss
      }
      return Gs.invert = Gs, Gs.domain = Gs.range = function(ws) {
        return arguments.length ? (ss = Array.from(ws, mw), Gs) : ss.slice()
      }, Gs.unknown = function(ss) {
        return arguments.length ? (ws = ss, Gs) : ws
      }, Gs.copy = function() {
        return dw(ss).unknown(ws)
      }, ss = arguments.length ? Array.from(ss, mw) : [0, 1], Xw(Gs)
    }

    function iw(ss, ws) {
      var Gs, us = 0,
        ns = (ss = ss.slice()).length - 1,
        cs = ss[us],
        Es = ss[ns];
      return Es < cs && (Gs = us, us = ns, ns = Gs, Gs = cs, cs = Es, Es = Gs), ss[us] = ws.floor(cs), ss[ns] = ws.ceil(Es), ss
    }

    function sG(ss) {
      return Math.log(ss)
    }

    function wG(ss) {
      return Math.exp(ss)
    }

    function GG(ss) {
      return -Math.log(-ss)
    }

    function uG(ss) {
      return -Math.exp(-ss)
    }

    function nG(ss) {
      return isFinite(ss) ? +("1e" + ss) : ss < 0 ? 0 : ss
    }

    function cG(ss) {
      return (ws, Gs) => -ss(-ws, Gs)
    }

    function EG(ss) {
      const ws = ss(sG, wG),
        Gs = ws.domain;
      let us, ns, cs = 10;

      function Es() {
        return us = function(ss) {
          return ss === Math.E ? Math.log : 10 === ss && Math.log10 || 2 === ss && Math.log2 || (ss = Math.log(ss), ws => Math.log(ws) / ss)
        }(cs), ns = function(ss) {
          return 10 === ss ? nG : ss === Math.E ? Math.exp : ws => Math.pow(ss, ws)
        }(cs), Gs()[0] < 0 ? (us = cG(us), ns = cG(ns), ss(GG, uG)) : ss(sG, wG), ws
      }
      return ws.base = function(ss) {
        return arguments.length ? (cs = +ss, Es()) : cs
      }, ws.domain = function(ss) {
        return arguments.length ? (Gs(ss), Es()) : Gs()
      }, ws.ticks = ss => {
        const ws = Gs();
        let Es = ws[0],
          Ks = ws[ws.length - 1];
        const bs = Ks < Es;
        bs && ([Es, Ks] = [Ks, Es]);
        let Zs, Us, Ps = us(Es),
          xs = us(Ks);
        const qs = null == ss ? 10 : +ss;
        let ks = [];
        if (!(cs % 1) && xs - Ps < qs) {
          if (Ps = Math.floor(Ps), xs = Math.ceil(xs), Es > 0) {
            for (; Ps <= xs; ++Ps)
              for (Zs = 1; Zs < cs; ++Zs)
                if (Us = Ps < 0 ? Zs / ns(-Ps) : Zs * ns(Ps), !(Us < Es)) {
                  if (Us > Ks) break;
                  ks.push(Us)
                }
          } else
            for (; Ps <= xs; ++Ps)
              for (Zs = cs - 1; Zs >= 1; --Zs)
                if (Us = Ps > 0 ? Zs / ns(-Ps) : Zs * ns(Ps), !(Us < Es)) {
                  if (Us > Ks) break;
                  ks.push(Us)
                } 2 * ks.length < qs && (ks = os(Es, Ks, qs))
        } else ks = os(Ps, xs, Math.min(xs - Ps, qs)).map(ns);
        return bs ? ks.reverse() : ks
      }, ws.tickFormat = (ss, Gs) => {
        if (null == ss && (ss = 10), null == Gs && (Gs = 10 === cs ? "s" : ","), "function" !== typeof Gs && (cs % 1 || null != (Gs = Tw(Gs)).precision || (Gs.trim = !0), Gs = pw(Gs)), ss === 1 / 0) return Gs;
        const Es = Math.max(1, cs * ss / ws.ticks().length);
        return ss => {
          let ws = ss / ns(Math.round(us(ss)));
          return ws * cs < cs - .5 && (ws *= cs), ws <= Es ? Gs(ss) : ""
        }
      }, ws.nice = () => Gs(iw(Gs(), {
        floor: ss => ns(Math.floor(us(ss))),
        ceil: ss => ns(Math.ceil(us(ss)))
      })), ws
    }

    function JG() {
      const ss = EG(Ow()).domain([1, 10]);
      return ss.copy = () => zw(ss, JG()).base(ss.base()), Bw.f.apply(ss, arguments), ss
    }

    function KG(ss) {
      return function(ws) {
        return Math.sign(ws) * Math.log1p(Math.abs(ws / ss))
      }
    }

    function jG(ss) {
      return function(ws) {
        return Math.sign(ws) * Math.expm1(Math.abs(ws)) * ss
      }
    }

    function bG(ss) {
      var ws = 1,
        Gs = ss(KG(ws), jG(ws));
      return Gs.constant = function(Gs) {
        return arguments.length ? ss(KG(ws = +Gs), jG(ws)) : ws
      }, Xw(Gs)
    }

    function oG() {
      var ss = bG(Ow());
      return ss.copy = function() {
        return zw(ss, oG()).constant(ss.constant())
      }, Bw.f.apply(ss, arguments)
    }
    Lw = fw({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), pw = Lw.format, vw = Lw.formatPrefix;
    var ZG = Gs(8381);

    function UG(ss) {
      return function(ws) {
        return ws < 0 ? -Math.pow(-ws, ss) : Math.pow(ws, ss)
      }
    }

    function PG(ss) {
      return ss < 0 ? -Math.sqrt(-ss) : Math.sqrt(ss)
    }

    function xG(ss) {
      return ss < 0 ? -ss * ss : ss * ss
    }

    function qG(ss) {
      var ws = ss(rw, rw),
        Gs = 1;
      return ws.exponent = function(ws) {
        return arguments.length ? 1 === (Gs = +ws) ? ss(rw, rw) : .5 === Gs ? ss(PG, xG) : ss(UG(Gs), UG(1 / Gs)) : Gs
      }, Xw(ws)
    }

    function kG() {
      var ss = qG(Ow());
      return ss.copy = function() {
        return zw(ss, kG()).exponent(ss.exponent())
      }, Bw.f.apply(ss, arguments), ss
    }

    function QG() {
      return kG.apply(null, arguments).exponent(.5)
    }

    function MG(ss) {
      return Math.sign(ss) * ss * ss
    }

    function lG() {
      var ss, ws = Iw(),
        Gs = [0, 1],
        us = !1;

      function ns(Gs) {
        var ns = function(ss) {
          return Math.sign(ss) * Math.sqrt(Math.abs(ss))
        }(ws(Gs));
        return isNaN(ns) ? ss : us ? Math.round(ns) : ns
      }
      return ns.invert = function(ss) {
        return ws.invert(MG(ss))
      }, ns.domain = function(ss) {
        return arguments.length ? (ws.domain(ss), ns) : ws.domain()
      }, ns.range = function(ss) {
        return arguments.length ? (ws.range((Gs = Array.from(ss, mw)).map(MG)), ns) : Gs.slice()
      }, ns.rangeRound = function(ss) {
        return ns.range(ss).round(!0)
      }, ns.round = function(ss) {
        return arguments.length ? (us = !!ss, ns) : us
      }, ns.clamp = function(ss) {
        return arguments.length ? (ws.clamp(ss), ns) : ws.clamp()
      }, ns.unknown = function(ws) {
        return arguments.length ? (ss = ws, ns) : ss
      }, ns.copy = function() {
        return lG(ws.domain(), Gs).round(us).clamp(ws.clamp()).unknown(ss)
      }, Bw.f.apply(ns, arguments), Xw(ns)
    }

    function CG(ss, ws) {
      let Gs;
      if (void 0 === ws)
        for (const us of ss) null != us && (Gs < us || void 0 === Gs && us >= us) && (Gs = us);
      else {
        let us = -1;
        for (let ns of ss) null != (ns = ws(ns, ++us, ss)) && (Gs < ns || void 0 === Gs && ns >= ns) && (Gs = ns)
      }
      return Gs
    }

    function mG(ss, ws) {
      let Gs;
      if (void 0 === ws)
        for (const us of ss) null != us && (Gs > us || void 0 === Gs && us >= us) && (Gs = us);
      else {
        let us = -1;
        for (let ns of ss) null != (ns = ws(ns, ++us, ss)) && (Gs > ns || void 0 === Gs && ns >= ns) && (Gs = ns)
      }
      return Gs
    }

    function gG() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps;
      if (ss === Ps) return rG;
      if ("function" !== typeof ss) throw new TypeError("compare is not a function");
      return (ws, Gs) => {
        const us = ss(ws, Gs);
        return us || 0 === us ? us : (0 === ss(Gs, Gs)) - (0 === ss(ws, ws))
      }
    }

    function rG(ss, ws) {
      return (null == ss || !(ss >= ss)) - (null == ws || !(ws >= ws)) || (ss < ws ? -1 : ss > ws ? 1 : 0)
    }

    function DG(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        ns = arguments.length > 4 ? arguments[4] : void 0;
      if (ws = Math.floor(ws), Gs = Math.floor(Math.max(0, Gs)), us = Math.floor(Math.min(ss.length - 1, us)), !(Gs <= ws && ws <= us)) return ss;
      for (ns = void 0 === ns ? rG : gG(ns); us > Gs;) {
        if (us - Gs > 600) {
          const cs = us - Gs + 1,
            Es = ws - Gs + 1,
            Ks = Math.log(cs),
            bs = .5 * Math.exp(2 * Ks / 3),
            os = .5 * Math.sqrt(Ks * bs * (cs - bs) / cs) * (Es - cs / 2 < 0 ? -1 : 1);
          DG(ss, ws, Math.max(Gs, Math.floor(ws - Es * bs / cs + os)), Math.min(us, Math.floor(ws + (cs - Es) * bs / cs + os)), ns)
        }
        const cs = ss[ws];
        let Es = Gs,
          Ks = us;
        for (yG(ss, Gs, ws), ns(ss[us], cs) > 0 && yG(ss, Gs, us); Es < Ks;) {
          for (yG(ss, Es, Ks), ++Es, --Ks; ns(ss[Es], cs) < 0;) ++Es;
          for (; ns(ss[Ks], cs) > 0;) --Ks
        }
        0 === ns(ss[Gs], cs) ? yG(ss, Gs, Ks) : (++Ks, yG(ss, Ks, us)), Ks <= ws && (Gs = Ks + 1), ws <= Ks && (us = Ks - 1)
      }
      return ss
    }

    function yG(ss, ws, Gs) {
      const us = ss[ws];
      ss[ws] = ss[Gs], ss[Gs] = us
    }

    function FG(ss, ws, Gs) {
      if (ss = Float64Array.from(function*(ss, ws) {
          if (void 0 === ws)
            for (let Gs of ss) null != Gs && (Gs = +Gs) >= Gs && (yield Gs);
          else {
            let Gs = -1;
            for (let us of ss) null != (us = ws(us, ++Gs, ss)) && (us = +us) >= us && (yield us)
          }
        }(ss, Gs)), (us = ss.length) && !isNaN(ws = +ws)) {
        if (ws <= 0 || us < 2) return mG(ss);
        if (ws >= 1) return CG(ss);
        var us, ns = (us - 1) * ws,
          cs = Math.floor(ns),
          Es = CG(DG(ss, cs).subarray(0, cs + 1));
        return Es + (mG(ss.subarray(cs + 1)) - Es) * (ns - cs)
      }
    }

    function zG(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs;
      if ((us = ss.length) && !isNaN(ws = +ws)) {
        if (ws <= 0 || us < 2) return +Gs(ss[0], 0, ss);
        if (ws >= 1) return +Gs(ss[us - 1], us - 1, ss);
        var us, ns = (us - 1) * ws,
          cs = Math.floor(ns),
          Es = +Gs(ss[cs], cs, ss);
        return Es + (+Gs(ss[cs + 1], cs + 1, ss) - Es) * (ns - cs)
      }
    }

    function OG() {
      var ss, ws = [],
        Gs = [],
        us = [];

      function ns() {
        var ss = 0,
          ns = Math.max(1, Gs.length);
        for (us = new Array(ns - 1); ++ss < ns;) us[ss - 1] = zG(ws, ss / ns);
        return cs
      }

      function cs(ws) {
        return null == ws || isNaN(ws = +ws) ? ss : Gs[Cs(us, ws)]
      }
      return cs.invertExtent = function(ss) {
        var ns = Gs.indexOf(ss);
        return ns < 0 ? [NaN, NaN] : [ns > 0 ? us[ns - 1] : ws[0], ns < us.length ? us[ns] : ws[ws.length - 1]]
      }, cs.domain = function(ss) {
        if (!arguments.length) return ws.slice();
        ws = [];
        for (let Gs of ss) null == Gs || isNaN(Gs = +Gs) || ws.push(Gs);
        return ws.sort(Ps), ns()
      }, cs.range = function(ss) {
        return arguments.length ? (Gs = Array.from(ss), ns()) : Gs.slice()
      }, cs.unknown = function(ws) {
        return arguments.length ? (ss = ws, cs) : ss
      }, cs.quantiles = function() {
        return us.slice()
      }, cs.copy = function() {
        return OG().domain(ws).range(Gs).unknown(ss)
      }, Bw.f.apply(cs, arguments)
    }

    function IG() {
      var ss, ws = 0,
        Gs = 1,
        us = 1,
        ns = [.5],
        cs = [0, 1];

      function Es(ws) {
        return null != ws && ws <= ws ? cs[Cs(ns, ws, 0, us)] : ss
      }

      function Ks() {
        var ss = -1;
        for (ns = new Array(us); ++ss < us;) ns[ss] = ((ss + 1) * Gs - (ss - us) * ws) / (us + 1);
        return Es
      }
      return Es.domain = function(ss) {
        return arguments.length ? ([ws, Gs] = ss, ws = +ws, Gs = +Gs, Ks()) : [ws, Gs]
      }, Es.range = function(ss) {
        return arguments.length ? (us = (cs = Array.from(ss)).length - 1, Ks()) : cs.slice()
      }, Es.invertExtent = function(ss) {
        var Es = cs.indexOf(ss);
        return Es < 0 ? [NaN, NaN] : Es < 1 ? [ws, ns[0]] : Es >= us ? [ns[us - 1], Gs] : [ns[Es - 1], ns[Es]]
      }, Es.unknown = function(ws) {
        return arguments.length ? (ss = ws, Es) : Es
      }, Es.thresholds = function() {
        return ns.slice()
      }, Es.copy = function() {
        return IG().domain([ws, Gs]).range(cs).unknown(ss)
      }, Bw.f.apply(Xw(Es), arguments)
    }

    function eG() {
      var ss, ws = [.5],
        Gs = [0, 1],
        us = 1;

      function ns(ns) {
        return null != ns && ns <= ns ? Gs[Cs(ws, ns, 0, us)] : ss
      }
      return ns.domain = function(ss) {
        return arguments.length ? (ws = Array.from(ss), us = Math.min(ws.length, Gs.length - 1), ns) : ws.slice()
      }, ns.range = function(ss) {
        return arguments.length ? (Gs = Array.from(ss), us = Math.min(ws.length, Gs.length - 1), ns) : Gs.slice()
      }, ns.invertExtent = function(ss) {
        var us = Gs.indexOf(ss);
        return [ws[us - 1], ws[us]]
      }, ns.unknown = function(ws) {
        return arguments.length ? (ss = ws, ns) : ss
      }, ns.copy = function() {
        return eG().domain(ws).range(Gs).unknown(ss)
      }, Bw.f.apply(ns, arguments)
    }
    const BG = 1e3,
      HG = 6e4,
      TG = 36e5,
      hG = 864e5,
      SG = 6048e5,
      tG = 2592e6,
      RG = 31536e6,
      WG = new Date,
      VG = new Date;

    function LG(ss, ws, Gs, us) {
      function ns(ws) {
        return ss(ws = 0 === arguments.length ? new Date : new Date(+ws)), ws
      }
      return ns.floor = ws => (ss(ws = new Date(+ws)), ws), ns.ceil = Gs => (ss(Gs = new Date(Gs - 1)), ws(Gs, 1), ss(Gs), Gs), ns.round = ss => {
        const ws = ns(ss),
          Gs = ns.ceil(ss);
        return ss - ws < Gs - ss ? ws : Gs
      }, ns.offset = (ss, Gs) => (ws(ss = new Date(+ss), null == Gs ? 1 : Math.floor(Gs)), ss), ns.range = (Gs, us, cs) => {
        const Es = [];
        if (Gs = ns.ceil(Gs), cs = null == cs ? 1 : Math.floor(cs), !(Gs < us) || !(cs > 0)) return Es;
        let Ks;
        do {
          Es.push(Ks = new Date(+Gs)), ws(Gs, cs), ss(Gs)
        } while (Ks < Gs && Gs < us);
        return Es
      }, ns.filter = Gs => LG((ws => {
        if (ws >= ws)
          for (; ss(ws), !Gs(ws);) ws.setTime(ws - 1)
      }), ((ss, us) => {
        if (ss >= ss)
          if (us < 0)
            for (; ++us <= 0;)
              for (; ws(ss, -1), !Gs(ss););
          else
            for (; --us >= 0;)
              for (; ws(ss, 1), !Gs(ss););
      })), Gs && (ns.count = (ws, us) => (WG.setTime(+ws), VG.setTime(+us), ss(WG), ss(VG), Math.floor(Gs(WG, VG))), ns.every = ss => (ss = Math.floor(ss), isFinite(ss) && ss > 0 ? ss > 1 ? ns.filter(us ? ws => us(ws) % ss === 0 : ws => ns.count(0, ws) % ss === 0) : ns : null)), ns
    }
    const pG = LG((() => {}), ((ss, ws) => {
      ss.setTime(+ss + ws)
    }), ((ss, ws) => ws - ss));
    pG.every = ss => (ss = Math.floor(ss), isFinite(ss) && ss > 0 ? ss > 1 ? LG((ws => {
      ws.setTime(Math.floor(ws / ss) * ss)
    }), ((ws, Gs) => {
      ws.setTime(+ws + Gs * ss)
    }), ((ws, Gs) => (Gs - ws) / ss)) : pG : null);
    pG.range;
    const vG = LG((ss => {
        ss.setTime(ss - ss.getMilliseconds())
      }), ((ss, ws) => {
        ss.setTime(+ss + ws * BG)
      }), ((ss, ws) => (ws - ss) / BG), (ss => ss.getUTCSeconds())),
      YG = (vG.range, LG((ss => {
        ss.setTime(ss - ss.getMilliseconds() - ss.getSeconds() * BG)
      }), ((ss, ws) => {
        ss.setTime(+ss + ws * HG)
      }), ((ss, ws) => (ws - ss) / HG), (ss => ss.getMinutes()))),
      aG = (YG.range, LG((ss => {
        ss.setUTCSeconds(0, 0)
      }), ((ss, ws) => {
        ss.setTime(+ss + ws * HG)
      }), ((ss, ws) => (ws - ss) / HG), (ss => ss.getUTCMinutes()))),
      fG = (aG.range, LG((ss => {
        ss.setTime(ss - ss.getMilliseconds() - ss.getSeconds() * BG - ss.getMinutes() * HG)
      }), ((ss, ws) => {
        ss.setTime(+ss + ws * TG)
      }), ((ss, ws) => (ws - ss) / TG), (ss => ss.getHours()))),
      NG = (fG.range, LG((ss => {
        ss.setUTCMinutes(0, 0, 0)
      }), ((ss, ws) => {
        ss.setTime(+ss + ws * TG)
      }), ((ss, ws) => (ws - ss) / TG), (ss => ss.getUTCHours()))),
      XG = (NG.range, LG((ss => ss.setHours(0, 0, 0, 0)), ((ss, ws) => ss.setDate(ss.getDate() + ws)), ((ss, ws) => (ws - ss - (ws.getTimezoneOffset() - ss.getTimezoneOffset()) * HG) / hG), (ss => ss.getDate() - 1))),
      AG = (XG.range, LG((ss => {
        ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setUTCDate(ss.getUTCDate() + ws)
      }), ((ss, ws) => (ws - ss) / hG), (ss => ss.getUTCDate() - 1))),
      dG = (AG.range, LG((ss => {
        ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setUTCDate(ss.getUTCDate() + ws)
      }), ((ss, ws) => (ws - ss) / hG), (ss => Math.floor(ss / hG))));
    dG.range;

    function iG(ss) {
      return LG((ws => {
        ws.setDate(ws.getDate() - (ws.getDay() + 7 - ss) % 7), ws.setHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setDate(ss.getDate() + 7 * ws)
      }), ((ss, ws) => (ws - ss - (ws.getTimezoneOffset() - ss.getTimezoneOffset()) * HG) / SG))
    }
    const su = iG(0),
      wu = iG(1),
      Gu = iG(2),
      uu = iG(3),
      nu = iG(4),
      cu = iG(5),
      Eu = iG(6);
    su.range, wu.range, Gu.range, uu.range, nu.range, cu.range, Eu.range;

    function Ju(ss) {
      return LG((ws => {
        ws.setUTCDate(ws.getUTCDate() - (ws.getUTCDay() + 7 - ss) % 7), ws.setUTCHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setUTCDate(ss.getUTCDate() + 7 * ws)
      }), ((ss, ws) => (ws - ss) / SG))
    }
    const Ku = Ju(0),
      ju = Ju(1),
      bu = Ju(2),
      ou = Ju(3),
      Zu = Ju(4),
      Uu = Ju(5),
      Pu = Ju(6),
      xu = (Ku.range, ju.range, bu.range, ou.range, Zu.range, Uu.range, Pu.range, LG((ss => {
        ss.setDate(1), ss.setHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setMonth(ss.getMonth() + ws)
      }), ((ss, ws) => ws.getMonth() - ss.getMonth() + 12 * (ws.getFullYear() - ss.getFullYear())), (ss => ss.getMonth()))),
      qu = (xu.range, LG((ss => {
        ss.setUTCDate(1), ss.setUTCHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setUTCMonth(ss.getUTCMonth() + ws)
      }), ((ss, ws) => ws.getUTCMonth() - ss.getUTCMonth() + 12 * (ws.getUTCFullYear() - ss.getUTCFullYear())), (ss => ss.getUTCMonth()))),
      ku = (qu.range, LG((ss => {
        ss.setMonth(0, 1), ss.setHours(0, 0, 0, 0)
      }), ((ss, ws) => {
        ss.setFullYear(ss.getFullYear() + ws)
      }), ((ss, ws) => ws.getFullYear() - ss.getFullYear()), (ss => ss.getFullYear())));
    ku.every = ss => isFinite(ss = Math.floor(ss)) && ss > 0 ? LG((ws => {
      ws.setFullYear(Math.floor(ws.getFullYear() / ss) * ss), ws.setMonth(0, 1), ws.setHours(0, 0, 0, 0)
    }), ((ws, Gs) => {
      ws.setFullYear(ws.getFullYear() + Gs * ss)
    })) : null;
    ku.range;
    const Qu = LG((ss => {
      ss.setUTCMonth(0, 1), ss.setUTCHours(0, 0, 0, 0)
    }), ((ss, ws) => {
      ss.setUTCFullYear(ss.getUTCFullYear() + ws)
    }), ((ss, ws) => ws.getUTCFullYear() - ss.getUTCFullYear()), (ss => ss.getUTCFullYear()));
    Qu.every = ss => isFinite(ss = Math.floor(ss)) && ss > 0 ? LG((ws => {
      ws.setUTCFullYear(Math.floor(ws.getUTCFullYear() / ss) * ss), ws.setUTCMonth(0, 1), ws.setUTCHours(0, 0, 0, 0)
    }), ((ws, Gs) => {
      ws.setUTCFullYear(ws.getUTCFullYear() + Gs * ss)
    })) : null;
    Qu.range;

    function Mu(ss, ws, Gs, us, ns, cs) {
      const Es = [
        [vG, 1, BG],
        [vG, 5, 5e3],
        [vG, 15, 15e3],
        [vG, 30, 3e4],
        [cs, 1, HG],
        [cs, 5, 3e5],
        [cs, 15, 9e5],
        [cs, 30, 18e5],
        [ns, 1, TG],
        [ns, 3, 108e5],
        [ns, 6, 216e5],
        [ns, 12, 432e5],
        [us, 1, hG],
        [us, 2, 1728e5],
        [Gs, 1, SG],
        [ws, 1, tG],
        [ws, 3, 7776e6],
        [ss, 1, RG]
      ];

      function Ks(ws, Gs, us) {
        const ns = Math.abs(Gs - ws) / us,
          cs = qs((ss => {
            let [, , ws] = ss;
            return ws
          })).right(Es, ns);
        if (cs === Es.length) return ss.every(Us(ws / RG, Gs / RG, us));
        if (0 === cs) return pG.every(Math.max(Us(ws, Gs, us), 1));
        const [Ks, bs] = Es[ns / Es[cs - 1][2] < Es[cs][2] / ns ? cs - 1 : cs];
        return Ks.every(bs)
      }
      return [function(ss, ws, Gs) {
        const us = ws < ss;
        us && ([ss, ws] = [ws, ss]);
        const ns = Gs && "function" === typeof Gs.range ? Gs : Ks(ss, ws, Gs),
          cs = ns ? ns.range(ss, +ws + 1) : [];
        return us ? cs.reverse() : cs
      }, Ks]
    }
    const [lu, Cu] = Mu(Qu, qu, Ku, dG, NG, aG), [mu, gu] = Mu(ku, xu, su, XG, fG, YG);

    function ru(ss) {
      if (0 <= ss.y && ss.y < 100) {
        var ws = new Date(-1, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L);
        return ws.setFullYear(ss.y), ws
      }
      return new Date(ss.y, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L)
    }

    function Du(ss) {
      if (0 <= ss.y && ss.y < 100) {
        var ws = new Date(Date.UTC(-1, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L));
        return ws.setUTCFullYear(ss.y), ws
      }
      return new Date(Date.UTC(ss.y, ss.m, ss.d, ss.H, ss.M, ss.S, ss.L))
    }

    function yu(ss, ws, Gs) {
      return {
        y: ss,
        m: ws,
        d: Gs,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Fu, zu, Ou, Iu = {
        "-": "",
        _: " ",
        0: "0"
      },
      eu = /^\s*\d+/,
      Bu = /^%/,
      Hu = /[\\^$*+?|[\]().{}]/g;

    function Tu(ss, ws, Gs) {
      var us = ss < 0 ? "-" : "",
        ns = (us ? -ss : ss) + "",
        cs = ns.length;
      return us + (cs < Gs ? new Array(Gs - cs + 1).join(ws) + ns : ns)
    }

    function hu(ss) {
      return ss.replace(Hu, "\\$&")
    }

    function Su(ss) {
      return new RegExp("^(?:" + ss.map(hu).join("|") + ")", "i")
    }

    function tu(ss) {
      return new Map(ss.map(((ss, ws) => [ss.toLowerCase(), ws])))
    }

    function Ru(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 1));
      return us ? (ss.w = +us[0], Gs + us[0].length) : -1
    }

    function Wu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 1));
      return us ? (ss.u = +us[0], Gs + us[0].length) : -1
    }

    function Vu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.U = +us[0], Gs + us[0].length) : -1
    }

    function Lu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.V = +us[0], Gs + us[0].length) : -1
    }

    function pu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.W = +us[0], Gs + us[0].length) : -1
    }

    function vu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 4));
      return us ? (ss.y = +us[0], Gs + us[0].length) : -1
    }

    function Yu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.y = +us[0] + (+us[0] > 68 ? 1900 : 2e3), Gs + us[0].length) : -1
    }

    function au(ss, ws, Gs) {
      var us = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(ws.slice(Gs, Gs + 6));
      return us ? (ss.Z = us[1] ? 0 : -(us[2] + (us[3] || "00")), Gs + us[0].length) : -1
    }

    function fu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 1));
      return us ? (ss.q = 3 * us[0] - 3, Gs + us[0].length) : -1
    }

    function Nu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.m = us[0] - 1, Gs + us[0].length) : -1
    }

    function Xu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.d = +us[0], Gs + us[0].length) : -1
    }

    function Au(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 3));
      return us ? (ss.m = 0, ss.d = +us[0], Gs + us[0].length) : -1
    }

    function du(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.H = +us[0], Gs + us[0].length) : -1
    }

    function iu(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.M = +us[0], Gs + us[0].length) : -1
    }

    function sn(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 2));
      return us ? (ss.S = +us[0], Gs + us[0].length) : -1
    }

    function wn(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 3));
      return us ? (ss.L = +us[0], Gs + us[0].length) : -1
    }

    function Gn(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs, Gs + 6));
      return us ? (ss.L = Math.floor(us[0] / 1e3), Gs + us[0].length) : -1
    }

    function un(ss, ws, Gs) {
      var us = Bu.exec(ws.slice(Gs, Gs + 1));
      return us ? Gs + us[0].length : -1
    }

    function nn(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs));
      return us ? (ss.Q = +us[0], Gs + us[0].length) : -1
    }

    function cn(ss, ws, Gs) {
      var us = eu.exec(ws.slice(Gs));
      return us ? (ss.s = +us[0], Gs + us[0].length) : -1
    }

    function En(ss, ws) {
      return Tu(ss.getDate(), ws, 2)
    }

    function Jn(ss, ws) {
      return Tu(ss.getHours(), ws, 2)
    }

    function Kn(ss, ws) {
      return Tu(ss.getHours() % 12 || 12, ws, 2)
    }

    function jn(ss, ws) {
      return Tu(1 + XG.count(ku(ss), ss), ws, 3)
    }

    function bn(ss, ws) {
      return Tu(ss.getMilliseconds(), ws, 3)
    }

    function Zn(ss, ws) {
      return bn(ss, ws) + "000"
    }

    function Un(ss, ws) {
      return Tu(ss.getMonth() + 1, ws, 2)
    }

    function Pn(ss, ws) {
      return Tu(ss.getMinutes(), ws, 2)
    }

    function xn(ss, ws) {
      return Tu(ss.getSeconds(), ws, 2)
    }

    function qn(ss) {
      var ws = ss.getDay();
      return 0 === ws ? 7 : ws
    }

    function kn(ss, ws) {
      return Tu(su.count(ku(ss) - 1, ss), ws, 2)
    }

    function Qn(ss) {
      var ws = ss.getDay();
      return ws >= 4 || 0 === ws ? nu(ss) : nu.ceil(ss)
    }

    function Mn(ss, ws) {
      return ss = Qn(ss), Tu(nu.count(ku(ss), ss) + (4 === ku(ss).getDay()), ws, 2)
    }

    function Cn(ss) {
      return ss.getDay()
    }

    function mn(ss, ws) {
      return Tu(wu.count(ku(ss) - 1, ss), ws, 2)
    }

    function gn(ss, ws) {
      return Tu(ss.getFullYear() % 100, ws, 2)
    }

    function rn(ss, ws) {
      return Tu((ss = Qn(ss)).getFullYear() % 100, ws, 2)
    }

    function Dn(ss, ws) {
      return Tu(ss.getFullYear() % 1e4, ws, 4)
    }

    function yn(ss, ws) {
      var Gs = ss.getDay();
      return Tu((ss = Gs >= 4 || 0 === Gs ? nu(ss) : nu.ceil(ss)).getFullYear() % 1e4, ws, 4)
    }

    function Fn(ss) {
      var ws = ss.getTimezoneOffset();
      return (ws > 0 ? "-" : (ws *= -1, "+")) + Tu(ws / 60 | 0, "0", 2) + Tu(ws % 60, "0", 2)
    }

    function zn(ss, ws) {
      return Tu(ss.getUTCDate(), ws, 2)
    }

    function On(ss, ws) {
      return Tu(ss.getUTCHours(), ws, 2)
    }

    function In(ss, ws) {
      return Tu(ss.getUTCHours() % 12 || 12, ws, 2)
    }

    function en(ss, ws) {
      return Tu(1 + AG.count(Qu(ss), ss), ws, 3)
    }

    function Bn(ss, ws) {
      return Tu(ss.getUTCMilliseconds(), ws, 3)
    }

    function Hn(ss, ws) {
      return Bn(ss, ws) + "000"
    }

    function Tn(ss, ws) {
      return Tu(ss.getUTCMonth() + 1, ws, 2)
    }

    function hn(ss, ws) {
      return Tu(ss.getUTCMinutes(), ws, 2)
    }

    function Sn(ss, ws) {
      return Tu(ss.getUTCSeconds(), ws, 2)
    }

    function tn(ss) {
      var ws = ss.getUTCDay();
      return 0 === ws ? 7 : ws
    }

    function Rn(ss, ws) {
      return Tu(Ku.count(Qu(ss) - 1, ss), ws, 2)
    }

    function Wn(ss) {
      var ws = ss.getUTCDay();
      return ws >= 4 || 0 === ws ? Zu(ss) : Zu.ceil(ss)
    }

    function Vn(ss, ws) {
      return ss = Wn(ss), Tu(Zu.count(Qu(ss), ss) + (4 === Qu(ss).getUTCDay()), ws, 2)
    }

    function Ln(ss) {
      return ss.getUTCDay()
    }

    function pn(ss, ws) {
      return Tu(ju.count(Qu(ss) - 1, ss), ws, 2)
    }

    function vn(ss, ws) {
      return Tu(ss.getUTCFullYear() % 100, ws, 2)
    }

    function Yn(ss, ws) {
      return Tu((ss = Wn(ss)).getUTCFullYear() % 100, ws, 2)
    }

    function an(ss, ws) {
      return Tu(ss.getUTCFullYear() % 1e4, ws, 4)
    }

    function fn(ss, ws) {
      var Gs = ss.getUTCDay();
      return Tu((ss = Gs >= 4 || 0 === Gs ? Zu(ss) : Zu.ceil(ss)).getUTCFullYear() % 1e4, ws, 4)
    }

    function Nn() {
      return "+0000"
    }

    function Xn() {
      return "%"
    }

    function An(ss) {
      return +ss
    }

    function dn(ss) {
      return Math.floor(+ss / 1e3)
    }

    function sc(ss) {
      return new Date(ss)
    }

    function wc(ss) {
      return ss instanceof Date ? +ss : +new Date(+ss)
    }

    function Gc(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
      var Zs = Iw(),
        Us = Zs.invert,
        Ps = Zs.domain,
        xs = os(".%L"),
        qs = os(":%S"),
        ks = os("%I:%M"),
        Qs = os("%I %p"),
        Ms = os("%a %d"),
        ls = os("%b %d"),
        Cs = os("%B"),
        ms = os("%Y");

      function gs(ss) {
        return (bs(ss) < ss ? xs : Ks(ss) < ss ? qs : Es(ss) < ss ? ks : cs(ss) < ss ? Qs : us(ss) < ss ? ns(ss) < ss ? Ms : ls : Gs(ss) < ss ? Cs : ms)(ss)
      }
      return Zs.invert = function(ss) {
        return new Date(Us(ss))
      }, Zs.domain = function(ss) {
        return arguments.length ? Ps(Array.from(ss, wc)) : Ps().map(sc)
      }, Zs.ticks = function(ws) {
        var Gs = Ps();
        return ss(Gs[0], Gs[Gs.length - 1], null == ws ? 10 : ws)
      }, Zs.tickFormat = function(ss, ws) {
        return null == ws ? gs : os(ws)
      }, Zs.nice = function(ss) {
        var Gs = Ps();
        return ss && "function" === typeof ss.range || (ss = ws(Gs[0], Gs[Gs.length - 1], null == ss ? 10 : ss)), ss ? Ps(iw(Gs, ss)) : Zs
      }, Zs.copy = function() {
        return zw(Zs, Gc(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os))
      }, Zs
    }

    function uc() {
      return Bw.f.apply(Gc(mu, gu, ku, xu, su, XG, fG, YG, vG, zu).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function nc() {
      return Bw.f.apply(Gc(lu, Cu, Qu, qu, Ku, AG, NG, aG, vG, Ou).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function cc() {
      var ss, ws, Gs, us, ns, cs = 0,
        Es = 1,
        Ks = rw,
        bs = !1;

      function os(ws) {
        return null == ws || isNaN(ws = +ws) ? ns : Ks(0 === Gs ? .5 : (ws = (us(ws) - ss) * Gs, bs ? Math.max(0, Math.min(1, ws)) : ws))
      }

      function Zs(ss) {
        return function(ws) {
          var Gs, us;
          return arguments.length ? ([Gs, us] = ws, Ks = ss(Gs, us), os) : [Ks(0), Ks(1)]
        }
      }
      return os.domain = function(ns) {
          return arguments.length ? ([cs, Es] = ns, ss = us(cs = +cs), ws = us(Es = +Es), Gs = ss === ws ? 0 : 1 / (ws - ss), os) : [cs, Es]
        }, os.clamp = function(ss) {
          return arguments.length ? (bs = !!ss, os) : bs
        }, os.interpolator = function(ss) {
          return arguments.length ? (Ks = ss, os) : Ks
        }, os.range = Zs(lw), os.rangeRound = Zs(Cw), os.unknown = function(ss) {
          return arguments.length ? (ns = ss, os) : ns
        },
        function(ns) {
          return us = ns, ss = ns(cs), ws = ns(Es), Gs = ss === ws ? 0 : 1 / (ws - ss), os
        }
    }

    function Ec(ss, ws) {
      return ws.domain(ss.domain()).interpolator(ss.interpolator()).clamp(ss.clamp()).unknown(ss.unknown())
    }

    function Jc() {
      var ss = Xw(cc()(rw));
      return ss.copy = function() {
        return Ec(ss, Jc())
      }, Bw.d.apply(ss, arguments)
    }

    function Kc() {
      var ss = EG(cc()).domain([1, 10]);
      return ss.copy = function() {
        return Ec(ss, Kc()).base(ss.base())
      }, Bw.d.apply(ss, arguments)
    }

    function jc() {
      var ss = bG(cc());
      return ss.copy = function() {
        return Ec(ss, jc()).constant(ss.constant())
      }, Bw.d.apply(ss, arguments)
    }

    function bc() {
      var ss = qG(cc());
      return ss.copy = function() {
        return Ec(ss, bc()).exponent(ss.exponent())
      }, Bw.d.apply(ss, arguments)
    }

    function oc() {
      return bc.apply(null, arguments).exponent(.5)
    }

    function Zc() {
      var ss = [],
        ws = rw;

      function Gs(Gs) {
        if (null != Gs && !isNaN(Gs = +Gs)) return ws((Cs(ss, Gs, 1) - 1) / (ss.length - 1))
      }
      return Gs.domain = function(ws) {
        if (!arguments.length) return ss.slice();
        ss = [];
        for (let Gs of ws) null == Gs || isNaN(Gs = +Gs) || ss.push(Gs);
        return ss.sort(Ps), Gs
      }, Gs.interpolator = function(ss) {
        return arguments.length ? (ws = ss, Gs) : ws
      }, Gs.range = function() {
        return ss.map(((Gs, us) => ws(us / (ss.length - 1))))
      }, Gs.quantiles = function(ws) {
        return Array.from({
          length: ws + 1
        }, ((Gs, us) => FG(ss, us / ws)))
      }, Gs.copy = function() {
        return Zc(ws).domain(ss)
      }, Bw.d.apply(Gs, arguments)
    }

    function Uc() {
      var ss, ws, Gs, us, ns, cs, Es, Ks = 0,
        bs = .5,
        os = 1,
        Zs = 1,
        Us = rw,
        Ps = !1;

      function xs(ss) {
        return isNaN(ss = +ss) ? Es : (ss = .5 + ((ss = +cs(ss)) - ws) * (Zs * ss < Zs * ws ? us : ns), Us(Ps ? Math.max(0, Math.min(1, ss)) : ss))
      }

      function qs(ss) {
        return function(ws) {
          var Gs, us, ns;
          return arguments.length ? ([Gs, us, ns] = ws, Us = function(ss, ws) {
            void 0 === ws && (ws = ss, ss = lw);
            for (var Gs = 0, us = ws.length - 1, ns = ws[0], cs = new Array(us < 0 ? 0 : us); Gs < us;) cs[Gs] = ss(ns, ns = ws[++Gs]);
            return function(ss) {
              var ws = Math.max(0, Math.min(us - 1, Math.floor(ss *= us)));
              return cs[ws](ss - ws)
            }
          }(ss, [Gs, us, ns]), xs) : [Us(0), Us(.5), Us(1)]
        }
      }
      return xs.domain = function(Es) {
          return arguments.length ? ([Ks, bs, os] = Es, ss = cs(Ks = +Ks), ws = cs(bs = +bs), Gs = cs(os = +os), us = ss === ws ? 0 : .5 / (ws - ss), ns = ws === Gs ? 0 : .5 / (Gs - ws), Zs = ws < ss ? -1 : 1, xs) : [Ks, bs, os]
        }, xs.clamp = function(ss) {
          return arguments.length ? (Ps = !!ss, xs) : Ps
        }, xs.interpolator = function(ss) {
          return arguments.length ? (Us = ss, xs) : Us
        }, xs.range = qs(lw), xs.rangeRound = qs(Cw), xs.unknown = function(ss) {
          return arguments.length ? (Es = ss, xs) : Es
        },
        function(Es) {
          return cs = Es, ss = Es(Ks), ws = Es(bs), Gs = Es(os), us = ss === ws ? 0 : .5 / (ws - ss), ns = ws === Gs ? 0 : .5 / (Gs - ws), Zs = ws < ss ? -1 : 1, xs
        }
    }

    function Pc() {
      var ss = Xw(Uc()(rw));
      return ss.copy = function() {
        return Ec(ss, Pc())
      }, Bw.d.apply(ss, arguments)
    }

    function xc() {
      var ss = EG(Uc()).domain([.1, 1, 10]);
      return ss.copy = function() {
        return Ec(ss, xc()).base(ss.base())
      }, Bw.d.apply(ss, arguments)
    }

    function qc() {
      var ss = bG(Uc());
      return ss.copy = function() {
        return Ec(ss, qc()).constant(ss.constant())
      }, Bw.d.apply(ss, arguments)
    }

    function kc() {
      var ss = qG(Uc());
      return ss.copy = function() {
        return Ec(ss, kc()).exponent(ss.exponent())
      }, Bw.d.apply(ss, arguments)
    }

    function Qc() {
      return kc.apply(null, arguments).exponent(.5)
    }

    function Mc(ss, ws) {
      if ((ns = ss.length) > 1)
        for (var Gs, us, ns, cs = 1, Es = ss[ws[0]], Ks = Es.length; cs < ns; ++cs)
          for (us = Es, Es = ss[ws[cs]], Gs = 0; Gs < Ks; ++Gs) Es[Gs][1] += Es[Gs][0] = isNaN(us[Gs][1]) ? us[Gs][0] : us[Gs][1]
    }! function(ss) {
      Fu = function(ss) {
        var ws = ss.dateTime,
          Gs = ss.date,
          us = ss.time,
          ns = ss.periods,
          cs = ss.days,
          Es = ss.shortDays,
          Ks = ss.months,
          bs = ss.shortMonths,
          os = Su(ns),
          Zs = tu(ns),
          Us = Su(cs),
          Ps = tu(cs),
          xs = Su(Es),
          qs = tu(Es),
          ks = Su(Ks),
          Qs = tu(Ks),
          Ms = Su(bs),
          ls = tu(bs),
          Cs = {
            a: function(ss) {
              return Es[ss.getDay()]
            },
            A: function(ss) {
              return cs[ss.getDay()]
            },
            b: function(ss) {
              return bs[ss.getMonth()]
            },
            B: function(ss) {
              return Ks[ss.getMonth()]
            },
            c: null,
            d: En,
            e: En,
            f: Zn,
            g: rn,
            G: yn,
            H: Jn,
            I: Kn,
            j: jn,
            L: bn,
            m: Un,
            M: Pn,
            p: function(ss) {
              return ns[+(ss.getHours() >= 12)]
            },
            q: function(ss) {
              return 1 + ~~(ss.getMonth() / 3)
            },
            Q: An,
            s: dn,
            S: xn,
            u: qn,
            U: kn,
            V: Mn,
            w: Cn,
            W: mn,
            x: null,
            X: null,
            y: gn,
            Y: Dn,
            Z: Fn,
            "%": Xn
          },
          ms = {
            a: function(ss) {
              return Es[ss.getUTCDay()]
            },
            A: function(ss) {
              return cs[ss.getUTCDay()]
            },
            b: function(ss) {
              return bs[ss.getUTCMonth()]
            },
            B: function(ss) {
              return Ks[ss.getUTCMonth()]
            },
            c: null,
            d: zn,
            e: zn,
            f: Hn,
            g: Yn,
            G: fn,
            H: On,
            I: In,
            j: en,
            L: Bn,
            m: Tn,
            M: hn,
            p: function(ss) {
              return ns[+(ss.getUTCHours() >= 12)]
            },
            q: function(ss) {
              return 1 + ~~(ss.getUTCMonth() / 3)
            },
            Q: An,
            s: dn,
            S: Sn,
            u: tn,
            U: Rn,
            V: Vn,
            w: Ln,
            W: pn,
            x: null,
            X: null,
            y: vn,
            Y: an,
            Z: Nn,
            "%": Xn
          },
          gs = {
            a: function(ss, ws, Gs) {
              var us = xs.exec(ws.slice(Gs));
              return us ? (ss.w = qs.get(us[0].toLowerCase()), Gs + us[0].length) : -1
            },
            A: function(ss, ws, Gs) {
              var us = Us.exec(ws.slice(Gs));
              return us ? (ss.w = Ps.get(us[0].toLowerCase()), Gs + us[0].length) : -1
            },
            b: function(ss, ws, Gs) {
              var us = Ms.exec(ws.slice(Gs));
              return us ? (ss.m = ls.get(us[0].toLowerCase()), Gs + us[0].length) : -1
            },
            B: function(ss, ws, Gs) {
              var us = ks.exec(ws.slice(Gs));
              return us ? (ss.m = Qs.get(us[0].toLowerCase()), Gs + us[0].length) : -1
            },
            c: function(ss, Gs, us) {
              return ys(ss, ws, Gs, us)
            },
            d: Xu,
            e: Xu,
            f: Gn,
            g: Yu,
            G: vu,
            H: du,
            I: du,
            j: Au,
            L: wn,
            m: Nu,
            M: iu,
            p: function(ss, ws, Gs) {
              var us = os.exec(ws.slice(Gs));
              return us ? (ss.p = Zs.get(us[0].toLowerCase()), Gs + us[0].length) : -1
            },
            q: fu,
            Q: nn,
            s: cn,
            S: sn,
            u: Wu,
            U: Vu,
            V: Lu,
            w: Ru,
            W: pu,
            x: function(ss, ws, us) {
              return ys(ss, Gs, ws, us)
            },
            X: function(ss, ws, Gs) {
              return ys(ss, us, ws, Gs)
            },
            y: Yu,
            Y: vu,
            Z: au,
            "%": un
          };

        function rs(ss, ws) {
          return function(Gs) {
            var us, ns, cs, Es = [],
              Ks = -1,
              bs = 0,
              os = ss.length;
            for (Gs instanceof Date || (Gs = new Date(+Gs)); ++Ks < os;) 37 === ss.charCodeAt(Ks) && (Es.push(ss.slice(bs, Ks)), null != (ns = Iu[us = ss.charAt(++Ks)]) ? us = ss.charAt(++Ks) : ns = "e" === us ? " " : "0", (cs = ws[us]) && (us = cs(Gs, ns)), Es.push(us), bs = Ks + 1);
            return Es.push(ss.slice(bs, Ks)), Es.join("")
          }
        }

        function Ds(ss, ws) {
          return function(Gs) {
            var us, ns, cs = yu(1900, void 0, 1);
            if (ys(cs, ss, Gs += "", 0) != Gs.length) return null;
            if ("Q" in cs) return new Date(cs.Q);
            if ("s" in cs) return new Date(1e3 * cs.s + ("L" in cs ? cs.L : 0));
            if (ws && !("Z" in cs) && (cs.Z = 0), "p" in cs && (cs.H = cs.H % 12 + 12 * cs.p), void 0 === cs.m && (cs.m = "q" in cs ? cs.q : 0), "V" in cs) {
              if (cs.V < 1 || cs.V > 53) return null;
              "w" in cs || (cs.w = 1), "Z" in cs ? (ns = (us = Du(yu(cs.y, 0, 1))).getUTCDay(), us = ns > 4 || 0 === ns ? ju.ceil(us) : ju(us), us = AG.offset(us, 7 * (cs.V - 1)), cs.y = us.getUTCFullYear(), cs.m = us.getUTCMonth(), cs.d = us.getUTCDate() + (cs.w + 6) % 7) : (ns = (us = ru(yu(cs.y, 0, 1))).getDay(), us = ns > 4 || 0 === ns ? wu.ceil(us) : wu(us), us = XG.offset(us, 7 * (cs.V - 1)), cs.y = us.getFullYear(), cs.m = us.getMonth(), cs.d = us.getDate() + (cs.w + 6) % 7)
            } else("W" in cs || "U" in cs) && ("w" in cs || (cs.w = "u" in cs ? cs.u % 7 : "W" in cs ? 1 : 0), ns = "Z" in cs ? Du(yu(cs.y, 0, 1)).getUTCDay() : ru(yu(cs.y, 0, 1)).getDay(), cs.m = 0, cs.d = "W" in cs ? (cs.w + 6) % 7 + 7 * cs.W - (ns + 5) % 7 : cs.w + 7 * cs.U - (ns + 6) % 7);
            return "Z" in cs ? (cs.H += cs.Z / 100 | 0, cs.M += cs.Z % 100, Du(cs)) : ru(cs)
          }
        }

        function ys(ss, ws, Gs, us) {
          for (var ns, cs, Es = 0, Ks = ws.length, bs = Gs.length; Es < Ks;) {
            if (us >= bs) return -1;
            if (37 === (ns = ws.charCodeAt(Es++))) {
              if (ns = ws.charAt(Es++), !(cs = gs[ns in Iu ? ws.charAt(Es++) : ns]) || (us = cs(ss, Gs, us)) < 0) return -1
            } else if (ns != Gs.charCodeAt(us++)) return -1
          }
          return us
        }
        return Cs.x = rs(Gs, Cs), Cs.X = rs(us, Cs), Cs.c = rs(ws, Cs), ms.x = rs(Gs, ms), ms.X = rs(us, ms), ms.c = rs(ws, ms), {
          format: function(ss) {
            var ws = rs(ss += "", Cs);
            return ws.toString = function() {
              return ss
            }, ws
          },
          parse: function(ss) {
            var ws = Ds(ss += "", !1);
            return ws.toString = function() {
              return ss
            }, ws
          },
          utcFormat: function(ss) {
            var ws = rs(ss += "", ms);
            return ws.toString = function() {
              return ss
            }, ws
          },
          utcParse: function(ss) {
            var ws = Ds(ss += "", !0);
            return ws.toString = function() {
              return ss
            }, ws
          }
        }
      }(ss), zu = Fu.format, Fu.parse, Ou = Fu.utcFormat, Fu.utcParse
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
    var lc = Gs(8457),
      Cc = Gs(8320);

    function mc(ss) {
      for (var ws = ss.length, Gs = new Array(ws); --ws >= 0;) Gs[ws] = ws;
      return Gs
    }

    function gc(ss, ws) {
      return ss[ws]
    }

    function rc(ss) {
      const ws = [];
      return ws.key = ss, ws
    }
    var Dc = Gs(8390),
      yc = Gs.n(Dc),
      Fc = Gs(8408),
      zc = Gs.n(Fc),
      Oc = Gs(7718),
      Ic = Gs.n(Oc),
      ec = Gs(7547),
      Bc = Gs.n(ec),
      Hc = Gs(7446),
      Tc = Gs.n(Hc),
      hc = Gs(7469),
      Sc = Gs.n(hc),
      tc = Gs(8424),
      Rc = Gs.n(tc),
      Wc = Gs(7458),
      Vc = Gs.n(Wc),
      Lc = Gs(8278),
      pc = Gs.n(Lc),
      vc = Gs(8436),
      Yc = Gs.n(vc),
      ac = Gs(7802),
      fc = Gs.n(ac),
      Nc = Gs(8441),
      Xc = Gs.n(Nc);

    function Ac(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return dc(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ss)) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return dc(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return dc(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dc(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var ic = function(ss) {
        return ss
      },
      sE = {
        "@@functional/placeholder": !0
      },
      wE = function(ss) {
        return ss === sE
      },
      GE = function(ss) {
        return function ws() {
          return 0 === arguments.length || 1 === arguments.length && wE(arguments.length <= 0 ? void 0 : arguments[0]) ? ws : ss.apply(void 0, arguments)
        }
      },
      uE = function ss(ws, Gs) {
        return 1 === ws ? Gs : GE((function() {
          for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
          var Es = ns.filter((function(ss) {
            return ss !== sE
          })).length;
          return Es >= ws ? Gs.apply(void 0, ns) : ss(ws - Es, GE((function() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            var cs = ns.map((function(ss) {
              return wE(ss) ? ws.shift() : ss
            }));
            return Gs.apply(void 0, Ac(cs).concat(ws))
          })))
        }))
      },
      nE = function(ss) {
        return uE(ss.length, ss)
      },
      cE = function(ss, ws) {
        for (var Gs = [], us = ss; us < ws; ++us) Gs[us - ss] = us;
        return Gs
      },
      EE = nE((function(ss, ws) {
        return Array.isArray(ws) ? ws.map(ss) : Object.keys(ws).map((function(ss) {
          return ws[ss]
        })).map(ss)
      })),
      JE = function() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        if (!ws.length) return ic;
        var us = ws.reverse(),
          ns = us[0],
          cs = us.slice(1);
        return function() {
          return cs.reduce((function(ss, ws) {
            return ws(ss)
          }), ns.apply(void 0, arguments))
        }
      },
      KE = function(ss) {
        return Array.isArray(ss) ? ss.reverse() : ss.split("").reverse.join("")
      },
      jE = function(ss) {
        var ws = null,
          Gs = null;
        return function() {
          for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
          return ws && ns.every((function(ss, Gs) {
            return ss === ws[Gs]
          })) ? Gs : (ws = ns, Gs = ss.apply(void 0, ns))
        }
      };
    const bE = {
      rangeStep: function(ss, ws, Gs) {
        for (var us = new(Xc())(ss), ns = 0, cs = []; us.lt(ws) && ns < 1e5;) cs.push(us.toNumber()), us = us.add(Gs), ns++;
        return cs
      },
      getDigitCount: function(ss) {
        return 0 === ss ? 1 : Math.floor(new(Xc())(ss).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: nE((function(ss, ws, Gs) {
        var us = +ss;
        return us + Gs * (+ws - us)
      })),
      uninterpolateNumber: nE((function(ss, ws, Gs) {
        var us = ws - +ss;
        return (Gs - ss) / (us = us || 1 / 0)
      })),
      uninterpolateTruncation: nE((function(ss, ws, Gs) {
        var us = ws - +ss;
        return us = us || 1 / 0, Math.max(0, Math.min(1, (Gs - ss) / us))
      }))
    };

    function oE(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return PE(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ss)) return Array.from(ss)
      }(ss) || UE(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZE(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ss))) return;
        var Gs = [],
          us = !0,
          ns = !1,
          cs = void 0;
        try {
          for (var Es, Ks = ss[Symbol.iterator](); !(us = (Es = Ks.next()).done) && (Gs.push(Es.value), !ws || Gs.length !== ws); us = !0);
        } catch (bs) {
          ns = !0, cs = bs
        } finally {
          try {
            us || null == Ks.return || Ks.return()
          } finally {
            if (ns) throw cs
          }
        }
        return Gs
      }(ss, ws) || UE(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UE(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return PE(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? PE(ss, ws) : void 0
      }
    }

    function PE(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function xE(ss) {
      var ws = ZE(ss, 2),
        Gs = ws[0],
        us = ws[1],
        ns = Gs,
        cs = us;
      return Gs > us && (ns = us, cs = Gs), [ns, cs]
    }

    function qE(ss, ws, Gs) {
      if (ss.lte(0)) return new(Xc())(0);
      var us = bE.getDigitCount(ss.toNumber()),
        ns = new(Xc())(10).pow(us),
        cs = ss.div(ns),
        Es = 1 !== us ? .05 : .1,
        Ks = new(Xc())(Math.ceil(cs.div(Es).toNumber())).add(Gs).mul(Es).mul(ns);
      return ws ? Ks : new(Xc())(Math.ceil(Ks))
    }

    function kE(ss, ws, Gs) {
      var us = 1,
        ns = new(Xc())(ss);
      if (!ns.isint() && Gs) {
        var cs = Math.abs(ss);
        cs < 1 ? (us = new(Xc())(10).pow(bE.getDigitCount(ss) - 1), ns = new(Xc())(Math.floor(ns.div(us).toNumber())).mul(us)) : cs > 1 && (ns = new(Xc())(Math.floor(ss)))
      } else 0 === ss ? ns = new(Xc())(Math.floor((ws - 1) / 2)) : Gs || (ns = new(Xc())(Math.floor(ss)));
      var Es = Math.floor((ws - 1) / 2);
      return JE(EE((function(ss) {
        return ns.add(new(Xc())(ss - Es).mul(us)).toNumber()
      })), cE)(0, ws)
    }

    function QE(ss, ws, Gs, us) {
      var ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((ws - ss) / (Gs - 1))) return {
        step: new(Xc())(0),
        tickMin: new(Xc())(0),
        tickMax: new(Xc())(0)
      };
      var cs, Es = qE(new(Xc())(ws).sub(ss).div(Gs - 1), us, ns);
      cs = ss <= 0 && ws >= 0 ? new(Xc())(0) : (cs = new(Xc())(ss).add(ws).div(2)).sub(new(Xc())(cs).mod(Es));
      var Ks = Math.ceil(cs.sub(ss).div(Es).toNumber()),
        bs = Math.ceil(new(Xc())(ws).sub(cs).div(Es).toNumber()),
        os = Ks + bs + 1;
      return os > Gs ? QE(ss, ws, Gs, us, ns + 1) : (os < Gs && (bs = ws > 0 ? bs + (Gs - os) : bs, Ks = ws > 0 ? Ks : Ks + (Gs - os)), {
        step: Es,
        tickMin: cs.sub(new(Xc())(Ks).mul(Es)),
        tickMax: cs.add(new(Xc())(bs).mul(Es))
      })
    }
    var ME = jE((function(ss) {
        var ws = ZE(ss, 2),
          Gs = ws[0],
          us = ws[1],
          ns = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          cs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Es = Math.max(ns, 2),
          Ks = ZE(xE([Gs, us]), 2),
          bs = Ks[0],
          os = Ks[1];
        if (bs === -1 / 0 || os === 1 / 0) {
          var Zs = os === 1 / 0 ? [bs].concat(oE(cE(0, ns - 1).map((function() {
            return 1 / 0
          })))) : [].concat(oE(cE(0, ns - 1).map((function() {
            return -1 / 0
          }))), [os]);
          return Gs > us ? KE(Zs) : Zs
        }
        if (bs === os) return kE(bs, ns, cs);
        var Us = QE(bs, os, Es, cs),
          Ps = Us.step,
          xs = Us.tickMin,
          qs = Us.tickMax,
          ks = bE.rangeStep(xs, qs.add(new(Xc())(.1).mul(Ps)), Ps);
        return Gs > us ? KE(ks) : ks
      })),
      lE = (jE((function(ss) {
        var ws = ZE(ss, 2),
          Gs = ws[0],
          us = ws[1],
          ns = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          cs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Es = Math.max(ns, 2),
          Ks = ZE(xE([Gs, us]), 2),
          bs = Ks[0],
          os = Ks[1];
        if (bs === -1 / 0 || os === 1 / 0) return [Gs, us];
        if (bs === os) return kE(bs, ns, cs);
        var Zs = qE(new(Xc())(os).sub(bs).div(Es - 1), cs, 0),
          Us = JE(EE((function(ss) {
            return new(Xc())(bs).add(new(Xc())(ss).mul(Zs)).toNumber()
          })), cE)(0, Es).filter((function(ss) {
            return ss >= bs && ss <= os
          }));
        return Gs > us ? KE(Us) : Us
      })), jE((function(ss, ws) {
        var Gs = ZE(ss, 2),
          us = Gs[0],
          ns = Gs[1],
          cs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Es = ZE(xE([us, ns]), 2),
          Ks = Es[0],
          bs = Es[1];
        if (Ks === -1 / 0 || bs === 1 / 0) return [us, ns];
        if (Ks === bs) return [Ks];
        var os = Math.max(ws, 2),
          Zs = qE(new(Xc())(bs).sub(Ks).div(os - 1), cs, 0),
          Us = [].concat(oE(bE.rangeStep(new(Xc())(Ks), new(Xc())(bs).sub(new(Xc())(.99).mul(Zs)), Zs)), [bs]);
        return us > ns ? KE(Us) : Us
      }))),
      CE = Gs(8443),
      mE = Gs(7443),
      gE = Gs(7728),
      rE = Gs(8448);

    function DE(ss) {
      return DE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, DE(ss)
    }

    function yE(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return FE(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || function(ss, ws) {
        if (!ss) return;
        if ("string" === typeof ss) return FE(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
        if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
        if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return FE(ss, ws)
      }(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FE(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function zE(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function OE(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? zE(Object(Gs), !0).forEach((function(ws) {
          IE(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : zE(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function IE(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != DE(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != DE(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == DE(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function eE(ss, ws, Gs) {
      return Ic()(ss) || Ic()(ws) ? Gs : (0, mE.x)(ws) ? Sc()(ss, ws, Gs) : Bc()(ws) ? ws(ss) : Gs
    }

    function BE(ss, ws, Gs, us) {
      var ns = Rc()(ss, (function(ss) {
        return eE(ss, ws)
      }));
      if ("number" === Gs) {
        var cs = ns.filter((function(ss) {
          return (0, mE.z)(ss) || parseFloat(ss)
        }));
        return cs.length ? [zc()(cs), yc()(cs)] : [1 / 0, -1 / 0]
      }
      return (us ? ns.filter((function(ss) {
        return !Ic()(ss)
      })) : ns).map((function(ss) {
        return (0, mE.x)(ss) || ss instanceof Date ? ss : ""
      }))
    }
    var HE = function(ss) {
        var ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          us = arguments.length > 2 ? arguments[2] : void 0,
          ns = arguments.length > 3 ? arguments[3] : void 0,
          cs = -1,
          Es = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : 0;
        if (Es <= 1) return 0;
        if (ns && "angleAxis" === ns.axisType && Math.abs(Math.abs(ns.range[1] - ns.range[0]) - 360) <= 1e-6)
          for (var Ks = ns.range, bs = 0; bs < Es; bs++) {
            var os = bs > 0 ? us[bs - 1].coordinate : us[Es - 1].coordinate,
              Zs = us[bs].coordinate,
              Us = bs >= Es - 1 ? us[0].coordinate : us[bs + 1].coordinate,
              Ps = void 0;
            if ((0, mE.E)(Zs - os) !== (0, mE.E)(Us - Zs)) {
              var xs = [];
              if ((0, mE.E)(Us - Zs) === (0, mE.E)(Ks[1] - Ks[0])) {
                Ps = Us;
                var qs = Zs + Ks[1] - Ks[0];
                xs[0] = Math.min(qs, (qs + os) / 2), xs[1] = Math.max(qs, (qs + os) / 2)
              } else {
                Ps = os;
                var ks = Us + Ks[1] - Ks[0];
                xs[0] = Math.min(Zs, (ks + Zs) / 2), xs[1] = Math.max(Zs, (ks + Zs) / 2)
              }
              var Qs = [Math.min(Zs, (Ps + Zs) / 2), Math.max(Zs, (Ps + Zs) / 2)];
              if (ss > Qs[0] && ss <= Qs[1] || ss >= xs[0] && ss <= xs[1]) {
                cs = us[bs].index;
                break
              }
            } else {
              var Ms = Math.min(os, Us),
                ls = Math.max(os, Us);
              if (ss > (Ms + Zs) / 2 && ss <= (ls + Zs) / 2) {
                cs = us[bs].index;
                break
              }
            }
          } else
            for (var Cs = 0; Cs < Es; Cs++)
              if (0 === Cs && ss <= (Gs[Cs].coordinate + Gs[Cs + 1].coordinate) / 2 || Cs > 0 && Cs < Es - 1 && ss > (Gs[Cs].coordinate + Gs[Cs - 1].coordinate) / 2 && ss <= (Gs[Cs].coordinate + Gs[Cs + 1].coordinate) / 2 || Cs === Es - 1 && ss > (Gs[Cs].coordinate + Gs[Cs - 1].coordinate) / 2) {
                cs = Gs[Cs].index;
                break
              } return cs
      },
      TE = function(ss) {
        var ws, Gs, us = ss.type.displayName,
          ns = null !== (ws = ss.type) && void 0 !== ws && ws.defaultProps ? OE(OE({}, ss.type.defaultProps), ss.props) : ss.props,
          cs = ns.stroke,
          Es = ns.fill;
        switch (us) {
          case "Line":
            Gs = cs;
            break;
          case "Area":
          case "Radar":
            Gs = cs && "none" !== cs ? cs : Es;
            break;
          default:
            Gs = Es
        }
        return Gs
      },
      hE = function(ss) {
        var ws = ss.barSize,
          Gs = ss.totalSize,
          us = ss.stackGroups,
          ns = void 0 === us ? {} : us;
        if (!ns) return {};
        for (var cs = {}, Es = Object.keys(ns), Ks = 0, bs = Es.length; Ks < bs; Ks++)
          for (var os = ns[Es[Ks]].stackGroups, Zs = Object.keys(os), Us = 0, Ps = Zs.length; Us < Ps; Us++) {
            var xs = os[Zs[Us]],
              qs = xs.items,
              ks = xs.cateAxisId,
              Qs = qs.filter((function(ss) {
                return (0, gE.l)(ss.type).indexOf("Bar") >= 0
              }));
            if (Qs && Qs.length) {
              var Ms = Qs[0].type.defaultProps,
                ls = void 0 !== Ms ? OE(OE({}, Ms), Qs[0].props) : Qs[0].props,
                Cs = ls.barSize,
                ms = ls[ks];
              cs[ms] || (cs[ms] = []);
              var gs = Ic()(Cs) ? ws : Cs;
              cs[ms].push({
                item: Qs[0],
                stackList: Qs.slice(1),
                barSize: Ic()(gs) ? void 0 : (0, mE.l)(gs, Gs, 0)
              })
            }
          }
        return cs
      },
      SE = function(ss) {
        var ws = ss.barGap,
          Gs = ss.barCategoryGap,
          us = ss.bandSize,
          ns = ss.sizeList,
          cs = void 0 === ns ? [] : ns,
          Es = ss.maxBarSize,
          Ks = cs.length;
        if (Ks < 1) return null;
        var bs, os = (0, mE.l)(ws, us, 0, !0),
          Zs = [];
        if (cs[0].barSize === +cs[0].barSize) {
          var Us = !1,
            Ps = us / Ks,
            xs = cs.reduce((function(ss, ws) {
              return ss + ws.barSize || 0
            }), 0);
          (xs += (Ks - 1) * os) >= us && (xs -= (Ks - 1) * os, os = 0), xs >= us && Ps > 0 && (Us = !0, xs = Ks * (Ps *= .9));
          var qs = {
            offset: ((us - xs) / 2 | 0) - os,
            size: 0
          };
          bs = cs.reduce((function(ss, ws) {
            var Gs = {
                item: ws.item,
                position: {
                  offset: qs.offset + qs.size + os,
                  size: Us ? Ps : ws.barSize
                }
              },
              us = [].concat(yE(ss), [Gs]);
            return qs = us[us.length - 1].position, ws.stackList && ws.stackList.length && ws.stackList.forEach((function(ss) {
              us.push({
                item: ss,
                position: qs
              })
            })), us
          }), Zs)
        } else {
          var ks = (0, mE.l)(Gs, us, 0, !0);
          us - 2 * ks - (Ks - 1) * os <= 0 && (os = 0);
          var Qs = (us - 2 * ks - (Ks - 1) * os) / Ks;
          Qs > 1 && (Qs >>= 0);
          var Ms = Es === +Es ? Math.min(Qs, Es) : Qs;
          bs = cs.reduce((function(ss, ws, Gs) {
            var us = [].concat(yE(ss), [{
              item: ws.item,
              position: {
                offset: ks + (Qs + os) * Gs + (Qs - Ms) / 2,
                size: Ms
              }
            }]);
            return ws.stackList && ws.stackList.length && ws.stackList.forEach((function(ss) {
              us.push({
                item: ss,
                position: us[us.length - 1].position
              })
            })), us
          }), Zs)
        }
        return bs
      },
      tE = function(ss, ws, Gs, us) {
        var ns = Gs.children,
          cs = Gs.width,
          Es = Gs.margin,
          Ks = cs - (Es.left || 0) - (Es.right || 0),
          bs = (0, rE.b)({
            children: ns,
            legendWidth: Ks
          });
        if (bs) {
          var os = us || {},
            Zs = os.width,
            Us = os.height,
            Ps = bs.align,
            xs = bs.verticalAlign,
            qs = bs.layout;
          if (("vertical" === qs || "horizontal" === qs && "middle" === xs) && "center" !== Ps && (0, mE.z)(ss[Ps])) return OE(OE({}, ss), {}, IE({}, Ps, ss[Ps] + (Zs || 0)));
          if (("horizontal" === qs || "vertical" === qs && "center" === Ps) && "middle" !== xs && (0, mE.z)(ss[xs])) return OE(OE({}, ss), {}, IE({}, xs, ss[xs] + (Us || 0)))
        }
        return ss
      },
      RE = function(ss, ws, Gs, us, ns) {
        var cs = ws.props.children,
          Es = (0, gE.e)(cs, CE.b).filter((function(ss) {
            return function(ss, ws, Gs) {
              return !!Ic()(ws) || ("horizontal" === ss ? "yAxis" === ws : "vertical" === ss || "x" === Gs ? "xAxis" === ws : "y" !== Gs || "yAxis" === ws)
            }(us, ns, ss.props.direction)
          }));
        if (Es && Es.length) {
          var Ks = Es.map((function(ss) {
            return ss.props.dataKey
          }));
          return ss.reduce((function(ss, ws) {
            var us = eE(ws, Gs);
            if (Ic()(us)) return ss;
            var ns = Array.isArray(us) ? [zc()(us), yc()(us)] : [us, us],
              cs = Ks.reduce((function(ss, Gs) {
                var us = eE(ws, Gs, 0),
                  cs = ns[0] - Math.abs(Array.isArray(us) ? us[0] : us),
                  Es = ns[1] + Math.abs(Array.isArray(us) ? us[1] : us);
                return [Math.min(cs, ss[0]), Math.max(Es, ss[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(cs[0], ss[0]), Math.max(cs[1], ss[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      WE = function(ss, ws, Gs, us, ns) {
        var cs = ws.map((function(ws) {
          return RE(ss, ws, Gs, ns, us)
        })).filter((function(ss) {
          return !Ic()(ss)
        }));
        return cs && cs.length ? cs.reduce((function(ss, ws) {
          return [Math.min(ss[0], ws[0]), Math.max(ss[1], ws[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      VE = function(ss, ws, Gs, us, ns) {
        var cs = ws.map((function(ws) {
          var cs = ws.props.dataKey;
          return "number" === Gs && cs && RE(ss, ws, cs, us) || BE(ss, cs, Gs, ns)
        }));
        if ("number" === Gs) return cs.reduce((function(ss, ws) {
          return [Math.min(ss[0], ws[0]), Math.max(ss[1], ws[1])]
        }), [1 / 0, -1 / 0]);
        var Es = {};
        return cs.reduce((function(ss, ws) {
          for (var Gs = 0, us = ws.length; Gs < us; Gs++) Es[ws[Gs]] || (Es[ws[Gs]] = !0, ss.push(ws[Gs]));
          return ss
        }), [])
      },
      LE = function(ss, ws) {
        return "horizontal" === ss && "xAxis" === ws || "vertical" === ss && "yAxis" === ws || "centric" === ss && "angleAxis" === ws || "radial" === ss && "radiusAxis" === ws
      },
      pE = function(ss, ws, Gs, us) {
        if (us) return ss.map((function(ss) {
          return ss.coordinate
        }));
        var ns, cs, Es = ss.map((function(ss) {
          return ss.coordinate === ws && (ns = !0), ss.coordinate === Gs && (cs = !0), ss.coordinate
        }));
        return ns || Es.push(ws), cs || Es.push(Gs), Es
      },
      vE = function(ss, ws, Gs) {
        if (!ss) return null;
        var us = ss.scale,
          ns = ss.duplicateDomain,
          cs = ss.type,
          Es = ss.range,
          Ks = "scaleBand" === ss.realScaleType ? us.bandwidth() / 2 : 2,
          bs = (ws || Gs) && "category" === cs && us.bandwidth ? us.bandwidth() / Ks : 0;
        return bs = "angleAxis" === ss.axisType && (null === Es || void 0 === Es ? void 0 : Es.length) >= 2 ? 2 * (0, mE.E)(Es[0] - Es[1]) * bs : bs, ws && (ss.ticks || ss.niceTicks) ? (ss.ticks || ss.niceTicks).map((function(ss) {
          var ws = ns ? ns.indexOf(ss) : ss;
          return {
            coordinate: us(ws) + bs,
            value: ss,
            offset: bs
          }
        })).filter((function(ss) {
          return !Vc()(ss.coordinate)
        })) : ss.isCategorical && ss.categoricalDomain ? ss.categoricalDomain.map((function(ss, ws) {
          return {
            coordinate: us(ss) + bs,
            value: ss,
            index: ws,
            offset: bs
          }
        })) : us.ticks && !Gs ? us.ticks(ss.tickCount).map((function(ss) {
          return {
            coordinate: us(ss) + bs,
            value: ss,
            offset: bs
          }
        })) : us.domain().map((function(ss, ws) {
          return {
            coordinate: us(ss) + bs,
            value: ns ? ns[ss] : ss,
            index: ws,
            offset: bs
          }
        }))
      },
      YE = new WeakMap,
      aE = function(ss, ws) {
        if ("function" !== typeof ws) return ss;
        YE.has(ss) || YE.set(ss, new WeakMap);
        var Gs = YE.get(ss);
        if (Gs.has(ws)) return Gs.get(ws);
        var us = function() {
          ss.apply(void 0, arguments), ws.apply(void 0, arguments)
        };
        return Gs.set(ws, us), us
      },
      fE = function(ss, ws, Gs) {
        var cs = ss.scale,
          Es = ss.type,
          Ks = ss.layout,
          bs = ss.axisType;
        if ("auto" === cs) return "radial" === Ks && "radiusAxis" === bs ? {
          scale: ns.e(),
          realScaleType: "band"
        } : "radial" === Ks && "angleAxis" === bs ? {
          scale: Aw(),
          realScaleType: "linear"
        } : "category" === Es && ws && (ws.indexOf("LineChart") >= 0 || ws.indexOf("AreaChart") >= 0 || ws.indexOf("ComposedChart") >= 0 && !Gs) ? {
          scale: ns.f(),
          realScaleType: "point"
        } : "category" === Es ? {
          scale: ns.e(),
          realScaleType: "band"
        } : {
          scale: Aw(),
          realScaleType: "linear"
        };
        if (Tc()(cs)) {
          var os = "scale".concat(pc()(cs));
          return {
            scale: (us[os] || ns.f)(),
            realScaleType: us[os] ? os : "point"
          }
        }
        return Bc()(cs) ? {
          scale: cs
        } : {
          scale: ns.f(),
          realScaleType: "point"
        }
      },
      NE = 1e-4,
      XE = function(ss) {
        var ws = ss.domain();
        if (ws && !(ws.length <= 2)) {
          var Gs = ws.length,
            us = ss.range(),
            ns = Math.min(us[0], us[1]) - NE,
            cs = Math.max(us[0], us[1]) + NE,
            Es = ss(ws[0]),
            Ks = ss(ws[Gs - 1]);
          (Es < ns || Es > cs || Ks < ns || Ks > cs) && ss.domain([ws[0], ws[Gs - 1]])
        }
      },
      AE = function(ss, ws) {
        if (!ss) return null;
        for (var Gs = 0, us = ss.length; Gs < us; Gs++)
          if (ss[Gs].item === ws) return ss[Gs].position;
        return null
      },
      dE = function(ss, ws) {
        if (!ws || 2 !== ws.length || !(0, mE.z)(ws[0]) || !(0, mE.z)(ws[1])) return ss;
        var Gs = Math.min(ws[0], ws[1]),
          us = Math.max(ws[0], ws[1]),
          ns = [ss[0], ss[1]];
        return (!(0, mE.z)(ss[0]) || ss[0] < Gs) && (ns[0] = Gs), (!(0, mE.z)(ss[1]) || ss[1] > us) && (ns[1] = us), ns[0] > us && (ns[0] = us), ns[1] < Gs && (ns[1] = Gs), ns
      },
      iE = {
        sign: function(ss) {
          var ws = ss.length;
          if (!(ws <= 0))
            for (var Gs = 0, us = ss[0].length; Gs < us; ++Gs)
              for (var ns = 0, cs = 0, Es = 0; Es < ws; ++Es) {
                var Ks = Vc()(ss[Es][Gs][1]) ? ss[Es][Gs][0] : ss[Es][Gs][1];
                Ks >= 0 ? (ss[Es][Gs][0] = ns, ss[Es][Gs][1] = ns + Ks, ns = ss[Es][Gs][1]) : (ss[Es][Gs][0] = cs, ss[Es][Gs][1] = cs + Ks, cs = ss[Es][Gs][1])
              }
        },
        expand: function(ss, ws) {
          if ((us = ss.length) > 0) {
            for (var Gs, us, ns, cs = 0, Es = ss[0].length; cs < Es; ++cs) {
              for (ns = Gs = 0; Gs < us; ++Gs) ns += ss[Gs][cs][1] || 0;
              if (ns)
                for (Gs = 0; Gs < us; ++Gs) ss[Gs][cs][1] /= ns
            }
            Mc(ss, ws)
          }
        },
        none: Mc,
        silhouette: function(ss, ws) {
          if ((Gs = ss.length) > 0) {
            for (var Gs, us = 0, ns = ss[ws[0]], cs = ns.length; us < cs; ++us) {
              for (var Es = 0, Ks = 0; Es < Gs; ++Es) Ks += ss[Es][us][1] || 0;
              ns[us][1] += ns[us][0] = -Ks / 2
            }
            Mc(ss, ws)
          }
        },
        wiggle: function(ss, ws) {
          if ((ns = ss.length) > 0 && (us = (Gs = ss[ws[0]]).length) > 0) {
            for (var Gs, us, ns, cs = 0, Es = 1; Es < us; ++Es) {
              for (var Ks = 0, bs = 0, os = 0; Ks < ns; ++Ks) {
                for (var Zs = ss[ws[Ks]], Us = Zs[Es][1] || 0, Ps = (Us - (Zs[Es - 1][1] || 0)) / 2, xs = 0; xs < Ks; ++xs) {
                  var qs = ss[ws[xs]];
                  Ps += (qs[Es][1] || 0) - (qs[Es - 1][1] || 0)
                }
                bs += Us, os += Ps * Us
              }
              Gs[Es - 1][1] += Gs[Es - 1][0] = cs, bs && (cs -= os / bs)
            }
            Gs[Es - 1][1] += Gs[Es - 1][0] = cs, Mc(ss, ws)
          }
        },
        positive: function(ss) {
          var ws = ss.length;
          if (!(ws <= 0))
            for (var Gs = 0, us = ss[0].length; Gs < us; ++Gs)
              for (var ns = 0, cs = 0; cs < ws; ++cs) {
                var Es = Vc()(ss[cs][Gs][1]) ? ss[cs][Gs][0] : ss[cs][Gs][1];
                Es >= 0 ? (ss[cs][Gs][0] = ns, ss[cs][Gs][1] = ns + Es, ns = ss[cs][Gs][1]) : (ss[cs][Gs][0] = 0, ss[cs][Gs][1] = 0)
              }
        }
      },
      sJ = function(ss, ws, Gs) {
        var us = ws.map((function(ss) {
            return ss.props.dataKey
          })),
          ns = iE[Gs],
          cs = function() {
            var ss = (0, Cc.b)([]),
              ws = mc,
              Gs = Mc,
              us = gc;

            function ns(ns) {
              var cs, Es, Ks = Array.from(ss.apply(this, arguments), rc),
                bs = Ks.length,
                os = -1;
              for (const ss of ns)
                for (cs = 0, ++os; cs < bs; ++cs)(Ks[cs][os] = [0, +us(ss, Ks[cs].key, os, ns)]).data = ss;
              for (cs = 0, Es = (0, lc.e)(ws(Ks)); cs < bs; ++cs) Ks[Es[cs]].index = cs;
              return Gs(Ks, Es), Ks
            }
            return ns.keys = function(ws) {
              return arguments.length ? (ss = "function" === typeof ws ? ws : (0, Cc.b)(Array.from(ws)), ns) : ss
            }, ns.value = function(ss) {
              return arguments.length ? (us = "function" === typeof ss ? ss : (0, Cc.b)(+ss), ns) : us
            }, ns.order = function(ss) {
              return arguments.length ? (ws = null == ss ? mc : "function" === typeof ss ? ss : (0, Cc.b)(Array.from(ss)), ns) : ws
            }, ns.offset = function(ss) {
              return arguments.length ? (Gs = null == ss ? Mc : ss, ns) : Gs
            }, ns
          }().keys(us).value((function(ss, ws) {
            return +eE(ss, ws, 0)
          })).order(mc).offset(ns);
        return cs(ss)
      },
      wJ = function(ss, ws, Gs, us, ns, cs) {
        if (!ss) return null;
        var Es = (cs ? ws.reverse() : ws).reduce((function(ss, ws) {
          var ns, cs = null !== (ns = ws.type) && void 0 !== ns && ns.defaultProps ? OE(OE({}, ws.type.defaultProps), ws.props) : ws.props,
            Es = cs.stackId;
          if (cs.hide) return ss;
          var Ks = cs[Gs],
            bs = ss[Ks] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, mE.x)(Es)) {
            var os = bs.stackGroups[Es] || {
              numericAxisId: Gs,
              cateAxisId: us,
              items: []
            };
            os.items.push(ws), bs.hasStack = !0, bs.stackGroups[Es] = os
          } else bs.stackGroups[(0, mE.I)("_stackId_")] = {
            numericAxisId: Gs,
            cateAxisId: us,
            items: [ws]
          };
          return OE(OE({}, ss), {}, IE({}, Ks, bs))
        }), {});
        return Object.keys(Es).reduce((function(ws, cs) {
          var Ks = Es[cs];
          if (Ks.hasStack) {
            Ks.stackGroups = Object.keys(Ks.stackGroups).reduce((function(ws, cs) {
              var Es = Ks.stackGroups[cs];
              return OE(OE({}, ws), {}, IE({}, cs, {
                numericAxisId: Gs,
                cateAxisId: us,
                items: Es.items,
                stackedData: sJ(ss, Es.items, ns)
              }))
            }), {})
          }
          return OE(OE({}, ws), {}, IE({}, cs, Ks))
        }), {})
      },
      GJ = function(ss, ws) {
        var Gs = ws.realScaleType,
          us = ws.type,
          ns = ws.tickCount,
          cs = ws.originalDomain,
          Es = ws.allowDecimals,
          Ks = Gs || ws.scale;
        if ("auto" !== Ks && "linear" !== Ks) return null;
        if (ns && "number" === us && cs && ("auto" === cs[0] || "auto" === cs[1])) {
          var bs = ss.domain();
          if (!bs.length) return null;
          var os = ME(bs, ns, Es);
          return ss.domain([zc()(os), yc()(os)]), {
            niceTicks: os
          }
        }
        if (ns && "number" === us) {
          var Zs = ss.domain();
          return {
            niceTicks: lE(Zs, ns, Es)
          }
        }
        return null
      };

    function uJ(ss) {
      var ws = ss.axis,
        Gs = ss.ticks,
        us = ss.bandSize,
        ns = ss.entry,
        cs = ss.index,
        Es = ss.dataKey;
      if ("category" === ws.type) {
        if (!ws.allowDuplicatedCategory && ws.dataKey && !Ic()(ns[ws.dataKey])) {
          var Ks = (0, mE.d)(Gs, "value", ns[ws.dataKey]);
          if (Ks) return Ks.coordinate + us / 2
        }
        return Gs[cs] ? Gs[cs].coordinate + us / 2 : null
      }
      var bs = eE(ns, Ic()(Es) ? ws.dataKey : Es);
      return Ic()(bs) ? null : ws.scale(bs)
    }
    var nJ = function(ss) {
        var ws = ss.axis,
          Gs = ss.ticks,
          us = ss.offset,
          ns = ss.bandSize,
          cs = ss.entry,
          Es = ss.index;
        if ("category" === ws.type) return Gs[Es] ? Gs[Es].coordinate + us : null;
        var Ks = eE(cs, ws.dataKey, ws.domain[Es]);
        return Ic()(Ks) ? null : ws.scale(Ks) - ns / 2 + us
      },
      cJ = function(ss) {
        var ws = ss.numericAxis,
          Gs = ws.scale.domain();
        if ("number" === ws.type) {
          var us = Math.min(Gs[0], Gs[1]),
            ns = Math.max(Gs[0], Gs[1]);
          return us <= 0 && ns >= 0 ? 0 : ns < 0 ? ns : us
        }
        return Gs[0]
      },
      EJ = function(ss, ws) {
        var Gs, us = (null !== (Gs = ss.type) && void 0 !== Gs && Gs.defaultProps ? OE(OE({}, ss.type.defaultProps), ss.props) : ss.props).stackId;
        if ((0, mE.x)(us)) {
          var ns = ws[us];
          if (ns) {
            var cs = ns.items.indexOf(ss);
            return cs >= 0 ? ns.stackedData[cs] : null
          }
        }
        return null
      },
      JJ = function(ss, ws, Gs) {
        return Object.keys(ss).reduce((function(us, ns) {
          var cs = ss[ns].stackedData.reduce((function(ss, us) {
            var ns = us.slice(ws, Gs + 1).reduce((function(ss, ws) {
              return [zc()(ws.concat([ss[0]]).filter(mE.z)), yc()(ws.concat([ss[1]]).filter(mE.z))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ss[0], ns[0]), Math.max(ss[1], ns[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(cs[0], us[0]), Math.max(cs[1], us[1])]
        }), [1 / 0, -1 / 0]).map((function(ss) {
          return ss === 1 / 0 || ss === -1 / 0 ? 0 : ss
        }))
      },
      KJ = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      jJ = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      bJ = function(ss, ws, Gs) {
        if (Bc()(ss)) return ss(ws, Gs);
        if (!Array.isArray(ss)) return ws;
        var us = [];
        if ((0, mE.z)(ss[0])) us[0] = Gs ? ss[0] : Math.min(ss[0], ws[0]);
        else if (KJ.test(ss[0])) {
          var ns = +KJ.exec(ss[0])[1];
          us[0] = ws[0] - ns
        } else Bc()(ss[0]) ? us[0] = ss[0](ws[0]) : us[0] = ws[0];
        if ((0, mE.z)(ss[1])) us[1] = Gs ? ss[1] : Math.max(ss[1], ws[1]);
        else if (jJ.test(ss[1])) {
          var cs = +jJ.exec(ss[1])[1];
          us[1] = ws[1] + cs
        } else Bc()(ss[1]) ? us[1] = ss[1](ws[1]) : us[1] = ws[1];
        return us
      },
      oJ = function(ss, ws, Gs) {
        if (ss && ss.scale && ss.scale.bandwidth) {
          var us = ss.scale.bandwidth();
          if (!Gs || us > 0) return us
        }
        if (ss && ws && ws.length >= 2) {
          for (var ns = fc()(ws, (function(ss) {
              return ss.coordinate
            })), cs = 1 / 0, Es = 1, Ks = ns.length; Es < Ks; Es++) {
            var bs = ns[Es],
              os = ns[Es - 1];
            cs = Math.min((bs.coordinate || 0) - (os.coordinate || 0), cs)
          }
          return cs === 1 / 0 ? 0 : cs
        }
        return Gs ? void 0 : 0
      },
      ZJ = function(ss, ws, Gs) {
        return ss && ss.length ? Yc()(ss, Sc()(Gs, "type.defaultProps.domain")) ? ws : ss : ws
      },
      UJ = function(ss, ws) {
        var Gs = ss.type.defaultProps ? OE(OE({}, ss.type.defaultProps), ss.props) : ss.props,
          us = Gs.dataKey,
          ns = Gs.name,
          cs = Gs.unit,
          Es = Gs.formatter,
          Ks = Gs.tooltipType,
          bs = Gs.chartType,
          os = Gs.hide;
        return OE(OE({}, (0, gE.c)(ss, !1)), {}, {
          dataKey: us,
          unit: cs,
          formatter: Es,
          name: ns || us,
          color: TE(ss),
          value: eE(ws, us),
          type: Ks,
          payload: ws,
          chartType: bs,
          hide: os
        })
      }
  },
  8358: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      h: () => Us
    });
    var us = Gs(8206);

    function ns(ss) {
      return ns = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ns(ss)
    }

    function cs(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Es(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? cs(Object(Gs), !0).forEach((function(ws) {
          Ks(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : cs(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Ks(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != ns(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != ns(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == ns(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var bs = {
        widthCache: {},
        cacheCount: 0
      },
      os = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Zs = "recharts_measurement_span";
    var Us = function(ss) {
        var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ss || null === ss || us.d.isSsr) return {
          width: 0,
          height: 0
        };
        var Gs = function(ss) {
            var ws = Es({}, ss);
            return Object.keys(ws).forEach((function(ss) {
              ws[ss] || delete ws[ss]
            })), ws
          }(ws),
          ns = JSON.stringify({
            text: ss,
            copyStyle: Gs
          });
        if (bs.widthCache[ns]) return bs.widthCache[ns];
        try {
          var cs = document.getElementById(Zs);
          cs || ((cs = document.createElement("span")).setAttribute("id", Zs), cs.setAttribute("aria-hidden", "true"), document.body.appendChild(cs));
          var Ks = Es(Es({}, os), Gs);
          Object.assign(cs.style, Ks), cs.textContent = "".concat(ss);
          var Us = cs.getBoundingClientRect(),
            Ps = {
              width: Us.width,
              height: Us.height
            };
          return bs.widthCache[ns] = Ps, ++bs.cacheCount > 2e3 && (bs.cacheCount = 0, bs.widthCache = {}), Ps
        } catch (xs) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      Ps = function(ss) {
        return {
          top: ss.top + window.scrollY - document.documentElement.clientTop,
          left: ss.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7443: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => qs,
      E: () => xs,
      I: () => Cs,
      b: () => zs,
      d: () => ys,
      h: () => gs,
      k: () => Fs,
      l: () => ms,
      o: () => rs,
      s: () => Ds,
      v: () => Qs,
      x: () => Ms,
      z: () => ks
    });
    var us = Gs(7446),
      ns = Gs.n(us),
      cs = Gs(7458),
      Es = Gs.n(cs),
      Ks = Gs(7469),
      bs = Gs.n(Ks),
      os = Gs(7462),
      Zs = Gs.n(os),
      Us = Gs(7718),
      Ps = Gs.n(Us),
      xs = function(ss) {
        return 0 === ss ? 0 : ss > 0 ? 1 : -1
      },
      qs = function(ss) {
        return ns()(ss) && ss.indexOf("%") === ss.length - 1
      },
      ks = function(ss) {
        return Zs()(ss) && !Es()(ss)
      },
      Qs = function(ss) {
        return Ps()(ss)
      },
      Ms = function(ss) {
        return ks(ss) || ns()(ss)
      },
      ls = 0,
      Cs = function(ss) {
        var ws = ++ls;
        return "".concat(ss || "").concat(ws)
      },
      ms = function(ss, ws) {
        var Gs, us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ks(ss) && !ns()(ss)) return us;
        if (qs(ss)) {
          var Ks = ss.indexOf("%");
          Gs = ws * parseFloat(ss.slice(0, Ks)) / 100
        } else Gs = +ss;
        return Es()(Gs) && (Gs = us), cs && Gs > ws && (Gs = ws), Gs
      },
      gs = function(ss) {
        if (!ss) return null;
        var ws = Object.keys(ss);
        return ws && ws.length ? ss[ws[0]] : null
      },
      rs = function(ss) {
        if (!Array.isArray(ss)) return !1;
        for (var ws = ss.length, Gs = {}, us = 0; us < ws; us++) {
          if (Gs[ss[us]]) return !0;
          Gs[ss[us]] = !0
        }
        return !1
      },
      Ds = function(ss, ws) {
        return ks(ss) && ks(ws) ? function(Gs) {
          return ss + Gs * (ws - ss)
        } : function() {
          return ws
        }
      };

    function ys(ss, ws, Gs) {
      return ss && ss.length ? ss.find((function(ss) {
        return ss && ("function" === typeof ws ? ws(ss) : bs()(ss, ws)) === Gs
      })) : null
    }
    var Fs = function(ss) {
        if (!ss || !ss.length) return null;
        for (var ws = ss.length, Gs = 0, us = 0, ns = 0, cs = 0, Es = 1 / 0, Ks = -1 / 0, bs = 0, os = 0, Zs = 0; Zs < ws; Zs++) Gs += bs = ss[Zs].cx || 0, us += os = ss[Zs].cy || 0, ns += bs * os, cs += bs * bs, Es = Math.min(Es, bs), Ks = Math.max(Ks, bs);
        var Us = ws * cs !== Gs * Gs ? (ws * ns - Gs * us) / (ws * cs - Gs * Gs) : 0;
        return {
          xmin: Es,
          xmax: Ks,
          a: Us,
          b: (us - Us * Gs) / ws
        }
      },
      zs = function(ss, ws) {
        return ks(ss) && ks(ws) ? ss - ws : ns()(ss) && ns()(ws) ? ss.localeCompare(ws) : ss instanceof Date && ws instanceof Date ? ss.getTime() - ws.getTime() : String(ss).localeCompare(String(ws))
      }
  },
  8206: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    var us = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ss) {
        return us[ss]
      },
      set: function(ss, ws) {
        if ("string" === typeof ss) us[ss] = ws;
        else {
          var Gs = Object.keys(ss);
          Gs && Gs.length && Gs.forEach((function(ws) {
            us[ws] = ss[ws]
          }))
        }
      }
    }
  },
  8476: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    var us = function(ss, ws) {
      var Gs = ss.alwaysShow,
        us = ss.ifOverflow;
      return Gs && (us = "extendDomain"), us === ws
    }
  },
  7723: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    var us = function(ss, ws) {
      for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns]
    }
  },
  8469: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => Ps,
      j: () => os
    });
    Gs(7718), Gs(67), Gs(7547);

    function us(ss) {
      return us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, us(ss)
    }

    function ns(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function cs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? ns(Object(Gs), !0).forEach((function(ws) {
          Es(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : ns(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Es(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != us(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var ns = Gs.call(ss, ws || "default");
            if ("object" != us(ns)) return ns;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == us(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var Ks = Math.PI / 180,
      bs = function(ss) {
        return 180 * ss / Math.PI
      },
      os = function(ss, ws, Gs, us) {
        return {
          x: ss + Math.cos(-Ks * us) * Gs,
          y: ws + Math.sin(-Ks * us) * Gs
        }
      },
      Zs = function(ss, ws) {
        var Gs = ss.x,
          us = ss.y,
          ns = ws.cx,
          cs = ws.cy,
          Es = function(ss, ws) {
            var Gs = ss.x,
              us = ss.y,
              ns = ws.x,
              cs = ws.y;
            return Math.sqrt(Math.pow(Gs - ns, 2) + Math.pow(us - cs, 2))
          }({
            x: Gs,
            y: us
          }, {
            x: ns,
            y: cs
          });
        if (Es <= 0) return {
          radius: Es
        };
        var Ks = (Gs - ns) / Es,
          os = Math.acos(Ks);
        return us > cs && (os = 2 * Math.PI - os), {
          radius: Es,
          angle: bs(os),
          angleInRadian: os
        }
      },
      Us = function(ss, ws) {
        var Gs = ws.startAngle,
          us = ws.endAngle,
          ns = Math.floor(Gs / 360),
          cs = Math.floor(us / 360);
        return ss + 360 * Math.min(ns, cs)
      },
      Ps = function(ss, ws) {
        var Gs = ss.x,
          us = ss.y,
          ns = Zs({
            x: Gs,
            y: us
          }, ws),
          Es = ns.radius,
          Ks = ns.angle,
          bs = ws.innerRadius,
          os = ws.outerRadius;
        if (Es < bs || Es > os) return !1;
        if (0 === Es) return !0;
        var Ps, xs = function(ss) {
            var ws = ss.startAngle,
              Gs = ss.endAngle,
              us = Math.floor(ws / 360),
              ns = Math.floor(Gs / 360),
              cs = Math.min(us, ns);
            return {
              startAngle: ws - 360 * cs,
              endAngle: Gs - 360 * cs
            }
          }(ws),
          qs = xs.startAngle,
          ks = xs.endAngle,
          Qs = Ks;
        if (qs <= ks) {
          for (; Qs > ks;) Qs -= 360;
          for (; Qs < qs;) Qs += 360;
          Ps = Qs >= qs && Qs <= ks
        } else {
          for (; Qs > qs;) Qs -= 360;
          for (; Qs < ks;) Qs += 360;
          Ps = Qs >= ks && Qs <= qs
        }
        return Ps ? cs(cs({}, ws), {}, {
          radius: Es,
          angle: Us(Qs, ws)
        }) : null
      }
  },
  7728: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => es,
      c: () => hs,
      e: () => Os,
      i: () => Is,
      l: () => Ds,
      m: () => Ws,
      p: () => Ts,
      r: () => Ss,
      u: () => Vs,
      x: () => Rs
    });
    var us = Gs(7469),
      ns = Gs.n(us),
      cs = Gs(7718),
      Es = Gs.n(cs),
      Ks = Gs(7446),
      bs = Gs.n(Ks),
      os = Gs(7547),
      Zs = Gs.n(os),
      Us = Gs(7369),
      Ps = Gs.n(Us),
      xs = Gs(67),
      qs = Gs(7732),
      ks = Gs(7443),
      Qs = Gs(7738),
      Ms = Gs(7741),
      ls = ["children"],
      Cs = ["children"];

    function ms(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if (Object.prototype.hasOwnProperty.call(ss, us)) {
            if (ws.indexOf(us) >= 0) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function gs(ss) {
      return gs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, gs(ss)
    }
    var rs = {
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
      Ds = function(ss) {
        return "string" === typeof ss ? ss : ss ? ss.displayName || ss.name || "Component" : ""
      },
      ys = null,
      Fs = null,
      zs = function ss(ws) {
        if (ws === ys && Array.isArray(Fs)) return Fs;
        var Gs = [];
        return xs.Children.forEach(ws, (function(ws) {
          Es()(ws) || ((0, qs.isFragment)(ws) ? Gs = Gs.concat(ss(ws.props.children)) : Gs.push(ws))
        })), Fs = Gs, ys = ws, Gs
      };

    function Os(ss, ws) {
      var Gs = [],
        us = [];
      return us = Array.isArray(ws) ? ws.map((function(ss) {
        return Ds(ss)
      })) : [Ds(ws)], zs(ss).forEach((function(ss) {
        var ws = ns()(ss, "type.displayName") || ns()(ss, "type.name"); - 1 !== us.indexOf(ws) && Gs.push(ss)
      })), Gs
    }

    function Is(ss, ws) {
      var Gs = Os(ss, ws);
      return Gs && Gs[0]
    }
    var es = function(ss) {
        if (!ss || !ss.props) return !1;
        var ws = ss.props,
          Gs = ws.width,
          us = ws.height;
        return !(!(0, ks.z)(Gs) || Gs <= 0 || !(0, ks.z)(us) || us <= 0)
      },
      Bs = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Hs = function(ss) {
        return ss && ss.type && bs()(ss.type) && Bs.indexOf(ss.type) >= 0
      },
      Ts = function(ss) {
        return ss && "object" === gs(ss) && "clipDot" in ss
      },
      hs = function(ss, ws, Gs) {
        if (!ss || "function" === typeof ss || "boolean" === typeof ss) return null;
        var us = ss;
        if ((0, xs.isValidElement)(ss) && (us = ss.props), !Ps()(us)) return null;
        var ns = {};
        return Object.keys(us).forEach((function(ss) {
          var cs;
          (function(ss, ws, Gs, us) {
            var ns, cs = null !== (ns = null === Ms.g || void 0 === Ms.g ? void 0 : Ms.g[us]) && void 0 !== ns ? ns : [];
            return ws.startsWith("data-") || !Zs()(ss) && (us && cs.includes(ws) || Ms.k.includes(ws)) || Gs && Ms.c.includes(ws)
          })(null === (cs = us) || void 0 === cs ? void 0 : cs[ss], ss, ws, Gs) && (ns[ss] = us[ss])
        })), ns
      },
      Ss = function ss(ws, Gs) {
        if (ws === Gs) return !0;
        var us = xs.Children.count(ws);
        if (us !== xs.Children.count(Gs)) return !1;
        if (0 === us) return !0;
        if (1 === us) return ts(Array.isArray(ws) ? ws[0] : ws, Array.isArray(Gs) ? Gs[0] : Gs);
        for (var ns = 0; ns < us; ns++) {
          var cs = ws[ns],
            Es = Gs[ns];
          if (Array.isArray(cs) || Array.isArray(Es)) {
            if (!ss(cs, Es)) return !1
          } else if (!ts(cs, Es)) return !1
        }
        return !0
      },
      ts = function(ss, ws) {
        if (Es()(ss) && Es()(ws)) return !0;
        if (!Es()(ss) && !Es()(ws)) {
          var Gs = ss.props || {},
            us = Gs.children,
            ns = ms(Gs, ls),
            cs = ws.props || {},
            Ks = cs.children,
            bs = ms(cs, Cs);
          return us && Ks ? (0, Qs.c)(ns, bs) && Ss(us, Ks) : !us && !Ks && (0, Qs.c)(ns, bs)
        }
        return !1
      },
      Rs = function(ss, ws) {
        var Gs = [],
          us = {};
        return zs(ss).forEach((function(ss, ns) {
          if (Hs(ss)) Gs.push(ss);
          else if (ss) {
            var cs = Ds(ss.type),
              Es = ws[cs] || {},
              Ks = Es.handler,
              bs = Es.once;
            if (Ks && (!bs || !us[cs])) {
              var os = Ks(ss, cs, ns);
              Gs.push(os), us[cs] = !0
            }
          }
        })), Gs
      },
      Ws = function(ss) {
        var ws = ss && ss.type;
        return ws && rs[ws] ? rs[ws] : null
      },
      Vs = function(ss, ws) {
        return zs(ws).indexOf(ss)
      }
  },
  7738: (ss, ws, Gs) => {
    function us(ss, ws) {
      for (var Gs in ss)
        if ({}.hasOwnProperty.call(ss, Gs) && (!{}.hasOwnProperty.call(ws, Gs) || ss[Gs] !== ws[Gs])) return !1;
      for (var us in ws)
        if ({}.hasOwnProperty.call(ws, us) && !{}.hasOwnProperty.call(ss, us)) return !1;
      return !0
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  8448: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs
    });
    var us = Gs(8267),
      ns = Gs(8364),
      cs = Gs(7728);

    function Es(ss) {
      return Es = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Es(ss)
    }

    function Ks(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function bs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ks(Object(Gs), !0).forEach((function(ws) {
          os(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ks(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function os(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != Es(ss) || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != Es(us)) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == Es(ws) ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var Zs = function(ss) {
      var ws = ss.children,
        Gs = ss.formattedGraphicalItems,
        Es = ss.legendWidth,
        Ks = ss.legendContent,
        os = (0, cs.i)(ws, us.c);
      if (!os) return null;
      var Zs, Us = us.c.defaultProps,
        Ps = void 0 !== Us ? bs(bs({}, Us), os.props) : {};
      return Zs = os.props && os.props.payload ? os.props && os.props.payload : "children" === Ks ? (Gs || []).reduce((function(ss, ws) {
        var Gs = ws.item,
          us = ws.props,
          ns = us.sectors || us.data || [];
        return ss.concat(ns.map((function(ss) {
          return {
            type: os.props.iconType || Gs.props.legendType,
            value: ss.name,
            color: ss.fill,
            payload: ss
          }
        })))
      }), []) : (Gs || []).map((function(ss) {
        var ws = ss.item,
          Gs = ws.type.defaultProps,
          us = void 0 !== Gs ? bs(bs({}, Gs), ws.props) : {},
          cs = us.dataKey,
          Es = us.name,
          Ks = us.legendType;
        return {
          inactive: us.hide,
          dataKey: cs,
          type: Ps.iconType || Ks || "square",
          color: (0, ns.X)(ws),
          value: Es || cs,
          payload: us
        }
      })), bs(bs(bs({}, Ps), us.c.getWithHeight(os, Es)), {}, {
        payload: Zs,
        item: os
      })
    }
  },
  8210: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks
    });
    var us = Gs(8215),
      ns = Gs.n(us),
      cs = Gs(7547),
      Es = Gs.n(cs);

    function Ks(ss, ws, Gs) {
      return !0 === ws ? ns()(ss, Gs) : Es()(ws) ? ns()(ss, ws) : ss
    }
  },
  7741: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => os,
      k: () => Ks,
      l: () => Us,
      m: () => Ps
    });
    var us = Gs(67),
      ns = Gs(7369),
      cs = Gs.n(ns);

    function Es(ss) {
      return Es = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Es(ss)
    }
    var Ks = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Io", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      bs = ["points", "pathLength"],
      os = {
        svg: ["viewBox", "children"],
        polygon: bs,
        polyline: bs
      },
      Zs = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Us = function(ss, ws) {
        if (!ss || "function" === typeof ss || "boolean" === typeof ss) return null;
        var Gs = ss;
        if ((0, us.isValidElement)(ss) && (Gs = ss.props), !cs()(Gs)) return null;
        var ns = {};
        return Object.keys(Gs).forEach((function(ss) {
          Zs.includes(ss) && (ns[ss] = ws || function(ws) {
            return Gs[ss](Gs, ws)
          })
        })), ns
      },
      Ps = function(ss, ws, Gs) {
        if (!cs()(ss) || "object" !== Es(ss)) return null;
        var us = null;
        return Object.keys(ss).forEach((function(ns) {
          var cs = ss[ns];
          Zs.includes(ns) && "function" === typeof cs && (us || (us = {}), us[ns] = function(ss, ws, Gs) {
            return function(us) {
              return ss(ws, Gs, us), null
            }
          }(cs, ws, Gs))
        })), us
      }
  },
  7736: (ss, ws) => {
    var Gs, us = Symbol.for("react.element"),
      ns = Symbol.for("react.portal"),
      cs = Symbol.for("react.fragment"),
      Es = Symbol.for("react.strict_mode"),
      Ks = Symbol.for("react.profiler"),
      bs = Symbol.for("react.provider"),
      os = Symbol.for("react.context"),
      Zs = Symbol.for("react.server_context"),
      Us = Symbol.for("react.forward_ref"),
      Ps = Symbol.for("react.suspense"),
      xs = Symbol.for("react.suspense_list"),
      qs = Symbol.for("react.memo"),
      ks = Symbol.for("react.lazy"),
      Qs = Symbol.for("react.offscreen");

    function Ms(ss) {
      if ("object" === typeof ss && null !== ss) {
        var ws = ss.$$typeof;
        switch (ws) {
          case us:
            switch (ss = ss.type) {
              case cs:
              case Ks:
              case Es:
              case Ps:
              case xs:
                return ss;
              default:
                switch (ss = ss && ss.$$typeof) {
                  case Zs:
                  case os:
                  case Us:
                  case ks:
                  case qs:
                  case bs:
                    return ss;
                  default:
                    return ws
                }
            }
          case ns:
            return ws
        }
      }
    }
    Gs = Symbol.for("react.module.reference"), ws.isFragment = function(ss) {
      return Ms(ss) === cs
    }
  },
  7732: (ss, ws, Gs) => {
    ss.exports = Gs(7736)
  },
  7353: (ss, ws, Gs) => {
    function us(ss) {
      var ws, Gs, ns = "";
      if ("string" == typeof ss || "number" == typeof ss) ns += ss;
      else if ("object" == typeof ss)
        if (Array.isArray(ss)) {
          var cs = ss.length;
          for (ws = 0; ws < cs; ws++) ss[ws] && (Gs = us(ss[ws])) && (ns && (ns += " "), ns += Gs)
        } else
          for (Gs in ss) ss[Gs] && (ns && (ns += " "), ns += Gs);
      return ns
    }
    Gs.d(ws, {
      b: () => ns
    });
    const ns = function() {
      for (var ss, ws, Gs = 0, ns = "", cs = arguments.length; Gs < cs; Gs++)(ss = arguments[Gs]) && (ws = us(ss)) && (ns && (ns += " "), ns += ws);
      return ns
    }
  },
  8371: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => Ks
    });
    var us = Gs(8378),
      ns = Gs(8381);

    function cs() {
      var ss, ws, Gs = (0, ns.e)().unknown(void 0),
        Es = Gs.domain,
        Ks = Gs.range,
        bs = 0,
        os = 1,
        Zs = !1,
        Us = 0,
        Ps = 0,
        xs = .5;

      function qs() {
        var Gs = Es().length,
          us = os < bs,
          ns = us ? os : bs,
          cs = us ? bs : os;
        ss = (cs - ns) / Math.max(1, Gs - Us + 2 * Ps), Zs && (ss = Math.floor(ss)), ns += (cs - ns - ss * (Gs - Us)) * xs, ws = ss * (1 - Us), Zs && (ns = Math.round(ns), ws = Math.round(ws));
        var qs = function(ss, ws, Gs) {
          ss = +ss, ws = +ws, Gs = (ns = arguments.length) < 2 ? (ws = ss, ss = 0, 1) : ns < 3 ? 1 : +Gs;
          for (var us = -1, ns = 0 | Math.max(0, Math.ceil((ws - ss) / Gs)), cs = new Array(ns); ++us < ns;) cs[us] = ss + us * Gs;
          return cs
        }(Gs).map((function(ws) {
          return ns + ss * ws
        }));
        return Ks(us ? qs.reverse() : qs)
      }
      return delete Gs.unknown, Gs.domain = function(ss) {
        return arguments.length ? (Es(ss), qs()) : Es()
      }, Gs.range = function(ss) {
        return arguments.length ? ([bs, os] = ss, bs = +bs, os = +os, qs()) : [bs, os]
      }, Gs.rangeRound = function(ss) {
        return [bs, os] = ss, bs = +bs, os = +os, Zs = !0, qs()
      }, Gs.bandwidth = function() {
        return ws
      }, Gs.step = function() {
        return ss
      }, Gs.round = function(ss) {
        return arguments.length ? (Zs = !!ss, qs()) : Zs
      }, Gs.padding = function(ss) {
        return arguments.length ? (Us = Math.min(1, Ps = +ss), qs()) : Us
      }, Gs.paddingInner = function(ss) {
        return arguments.length ? (Us = Math.min(1, ss), qs()) : Us
      }, Gs.paddingOuter = function(ss) {
        return arguments.length ? (Ps = +ss, qs()) : Ps
      }, Gs.align = function(ss) {
        return arguments.length ? (xs = Math.max(0, Math.min(1, ss)), qs()) : xs
      }, Gs.copy = function() {
        return cs(Es(), [bs, os]).round(Zs).paddingInner(Us).paddingOuter(Ps).align(xs)
      }, us.f.apply(qs(), arguments)
    }

    function Es(ss) {
      var ws = ss.copy;
      return ss.padding = ss.paddingOuter, delete ss.paddingInner, delete ss.paddingOuter, ss.copy = function() {
        return Es(ws())
      }, ss
    }

    function Ks() {
      return Es(cs.apply(null, arguments).paddingInner(1))
    }
  },
  8378: (ss, ws, Gs) => {
    function us(ss, ws) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ss);
          break;
        default:
          this.range(ws).domain(ss)
      }
      return this
    }

    function ns(ss, ws) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ss ? this.interpolator(ss) : this.range(ss);
          break;
        default:
          this.domain(ss), "function" === typeof ws ? this.interpolator(ws) : this.range(ws)
      }
      return this
    }
    Gs.d(ws, {
      d: () => ns,
      f: () => us
    })
  },
  8381: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => os
    });
    class us extends Map {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: ws
            }
          }), null != ss)
          for (const [Gs, us] of ss) this.set(Gs, us)
      }
      get(ss) {
        return super.get(ns(this, ss))
      }
      has(ss) {
        return super.has(ns(this, ss))
      }
      set(ss, ws) {
        return super.set(cs(this, ss), ws)
      }
      delete(ss) {
        return super.delete(Es(this, ss))
      }
    }
    Set;

    function ns(ss, ws) {
      let {
        _intern: Gs,
        _key: us
      } = ss;
      const ns = us(ws);
      return Gs.has(ns) ? Gs.get(ns) : ws
    }

    function cs(ss, ws) {
      let {
        _intern: Gs,
        _key: us
      } = ss;
      const ns = us(ws);
      return Gs.has(ns) ? Gs.get(ns) : (Gs.set(ns, ws), ws)
    }

    function Es(ss, ws) {
      let {
        _intern: Gs,
        _key: us
      } = ss;
      const ns = us(ws);
      return Gs.has(ns) && (ws = Gs.get(ns), Gs.delete(ns)), ws
    }

    function Ks(ss) {
      return null !== ss && "object" === typeof ss ? ss.valueOf() : ss
    }
    var bs = Gs(8378);
    const os = Symbol("implicit");

    function Zs() {
      var ss = new us,
        ws = [],
        Gs = [],
        ns = os;

      function cs(us) {
        let cs = ss.get(us);
        if (void 0 === cs) {
          if (ns !== os) return ns;
          ss.set(us, cs = ws.push(us) - 1)
        }
        return Gs[cs % Gs.length]
      }
      return cs.domain = function(Gs) {
        if (!arguments.length) return ws.slice();
        ws = [], ss = new us;
        for (const us of Gs) ss.has(us) || ss.set(us, ws.push(us) - 1);
        return cs
      }, cs.range = function(ss) {
        return arguments.length ? (Gs = Array.from(ss), cs) : Gs.slice()
      }, cs.unknown = function(ss) {
        return arguments.length ? (ns = ss, cs) : ns
      }, cs.copy = function() {
        return Zs(ws, Gs).unknown(ns)
      }, bs.f.apply(cs, arguments), cs
    }
  },
  8457: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    Array.prototype.slice;

    function us(ss) {
      return "object" === typeof ss && "length" in ss ? ss : Array.from(ss)
    }
  },
  8320: (ss, ws, Gs) => {
    function us(ss) {
      return function() {
        return ss
      }
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  8328: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    const us = Math.PI,
      ns = 2 * us,
      cs = 1e-6,
      Es = ns - cs;

    function Ks(ss) {
      this._ += ss[0];
      for (let ws = 1, Gs = ss.length; ws < Gs; ++ws) this._ += arguments[ws] + ss[ws]
    }
    class bs {
      constructor(ss) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ss ? Ks : function(ss) {
          let ws = Math.floor(ss);
          if (!(ws >= 0)) throw new Error(`invalid digits: ${ss}`);
          if (ws > 15) return Ks;
          const Gs = 10 ** ws;
          return function(ss) {
            this._ += ss[0];
            for (let ws = 1, us = ss.length; ws < us; ++ws) this._ += Math.round(arguments[ws] * Gs) / Gs + ss[ws]
          }
        }(ss)
      }
      moveTo(ss, ws) {
        this._append`M${this._x0=this._x1=+ss},${this._y0=this._y1=+ws}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ss, ws) {
        this._append`L${this._x1=+ss},${this._y1=+ws}`
      }
      quadraticCurveTo(ss, ws, Gs, us) {
        this._append`Q${+ss},${+ws},${this._x1=+Gs},${this._y1=+us}`
      }
      bezierCurveTo(ss, ws, Gs, us, ns, cs) {
        this._append`C${+ss},${+ws},${+Gs},${+us},${this._x1=+ns},${this._y1=+cs}`
      }
      arcTo(ss, ws, Gs, ns, Es) {
        if (ss = +ss, ws = +ws, Gs = +Gs, ns = +ns, (Es = +Es) < 0) throw new Error(`negative radius: ${Es}`);
        let Ks = this._x1,
          bs = this._y1,
          os = Gs - ss,
          Zs = ns - ws,
          Us = Ks - ss,
          Ps = bs - ws,
          xs = Us * Us + Ps * Ps;
        if (null === this._x1) this._append`M${this._x1=ss},${this._y1=ws}`;
        else if (xs > cs)
          if (Math.abs(Ps * os - Zs * Us) > cs && Es) {
            let qs = Gs - Ks,
              ks = ns - bs,
              Qs = os * os + Zs * Zs,
              Ms = qs * qs + ks * ks,
              ls = Math.sqrt(Qs),
              Cs = Math.sqrt(xs),
              ms = Es * Math.tan((us - Math.acos((Qs + xs - Ms) / (2 * ls * Cs))) / 2),
              gs = ms / Cs,
              rs = ms / ls;
            Math.abs(gs - 1) > cs && this._append`L${ss+gs*Us},${ws+gs*Ps}`, this._append`A${Es},${Es},0,0,${+(Ps*qs>Us*ks)},${this._x1=ss+rs*os},${this._y1=ws+rs*Zs}`
          } else this._append`L${this._x1=ss},${this._y1=ws}`;
        else;
      }
      arc(ss, ws, Gs, Ks, bs, os) {
        if (ss = +ss, ws = +ws, os = !!os, (Gs = +Gs) < 0) throw new Error(`negative radius: ${Gs}`);
        let Zs = Gs * Math.cos(Ks),
          Us = Gs * Math.sin(Ks),
          Ps = ss + Zs,
          xs = ws + Us,
          qs = 1 ^ os,
          ks = os ? Ks - bs : bs - Ks;
        null === this._x1 ? this._append`M${Ps},${xs}` : (Math.abs(this._x1 - Ps) > cs || Math.abs(this._y1 - xs) > cs) && this._append`L${Ps},${xs}`, Gs && (ks < 0 && (ks = ks % ns + ns), ks > Es ? this._append`A${Gs},${Gs},0,1,${qs},${ss-Zs},${ws-Us}A${Gs},${Gs},0,1,${qs},${this._x1=Ps},${this._y1=xs}` : ks > cs && this._append`A${Gs},${Gs},0,${+(ks>=us)},${qs},${this._x1=ss+Gs*Math.cos(bs)},${this._y1=ws+Gs*Math.sin(bs)}`)
      }
      rect(ss, ws, Gs, us) {
        this._append`M${this._x0=this._x1=+ss},${this._y0=this._y1=+ws}h${Gs=+Gs}v${+us}h${-Gs}Z`
      }
      toString() {
        return this._
      }
    }

    function os(ss) {
      let ws = 3;
      return ss.digits = function(Gs) {
        if (!arguments.length) return ws;
        if (null == Gs) ws = null;
        else {
          const ss = Math.floor(Gs);
          if (!(ss >= 0)) throw new RangeError(`invalid digits: ${Gs}`);
          ws = ss
        }
        return ss
      }, () => new bs(ws)
    }
    bs.prototype
  },
  8186: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = !0,
      ns = "Invariant failed";

    function cs(ss, ws) {
      if (!ss) {
        if (us) throw new Error(ns);
        var Gs = "function" === typeof ws ? ws() : ws,
          cs = Gs ? "".concat(ns, ": ").concat(Gs) : ns;
        throw new Error(cs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);